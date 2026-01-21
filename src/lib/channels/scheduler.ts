import { db } from "@/db";
import { schedules, streams } from "@/db/schema";
import { eq, and, gte, lte, or } from "drizzle-orm";
import { addMinutes } from "date-fns";
import {
    SLOT_DURATION,
    SLOT_BOOKING,
    SLOT_STATUS,
    STREAM_STATUS,
} from "@/lib/utils/constants";
import { ValidationError, ConflictError } from "@/lib/utils/errors";
import { isChannelAvailable } from "./manager";

interface CreateSlotParams {
    streamerId: string;
    channelId: string;
    startTime: Date;
    durationMinutes: number;
    requiresApproval?: boolean;
    notes?: string;
}

export async function createSlot(params: CreateSlotParams) {
    const { streamerId, channelId, startTime, durationMinutes, requiresApproval, notes } = params;

    // Validate duration
    if (durationMinutes < SLOT_DURATION.MIN || durationMinutes > SLOT_DURATION.MAX) {
        throw new ValidationError(
            `Slot duration must be between ${SLOT_DURATION.MIN} and ${SLOT_DURATION.MAX} minutes`
        );
    }

    // Validate advance booking
    const now = new Date();
    const hoursUntilStart = (startTime.getTime() - now.getTime()) / (1000 * 60 * 60);

    if (hoursUntilStart < SLOT_BOOKING.MIN_ADVANCE_HOURS) {
        throw new ValidationError(
            `Slots must be booked at least ${SLOT_BOOKING.MIN_ADVANCE_HOURS} hour(s) in advance`
        );
    }

    const daysUntilStart = hoursUntilStart / 24;
    if (daysUntilStart > SLOT_BOOKING.MAX_ADVANCE_DAYS) {
        throw new ValidationError(
            `Slots can only be booked up to ${SLOT_BOOKING.MAX_ADVANCE_DAYS} days in advance`
        );
    }

    // Calculate end time
    const endTime = addMinutes(startTime, durationMinutes);

    // Check for conflicts
    const available = await isChannelAvailable(channelId, startTime, endTime);

    if (!available) {
        throw new ConflictError(
            "This time slot overlaps with an existing booking. Please choose a different time."
        );
    }

    // Create the schedule
    const [schedule] = await db
        .insert(schedules)
        .values({
            streamerId,
            channelId,
            startTime,
            endTime,
            durationMinutes,
            status: requiresApproval ? SLOT_STATUS.PENDING : SLOT_STATUS.APPROVED,
            requiresApproval: requiresApproval || false,
            notes,
        })
        .returning();

    return schedule;
}

export async function updateSlot(
    scheduleId: string,
    updates: Partial<CreateSlotParams>
) {
    const schedule = await db.query.schedules.findFirst({
        where: eq(schedules.id, scheduleId),
    });

    if (!schedule) {
        throw new ValidationError("Schedule not found");
    }

    // Can't update active or completed slots
    if (
        schedule.status === SLOT_STATUS.ACTIVE ||
        schedule.status === SLOT_STATUS.COMPLETED
    ) {
        throw new ValidationError("Cannot update active or completed slots");
    }

    // If updating time or duration, check for conflicts
    if (updates.startTime || updates.durationMinutes) {
        const newStartTime = updates.startTime || schedule.startTime;
        const newDuration = updates.durationMinutes || schedule.durationMinutes;
        const newEndTime = addMinutes(newStartTime, newDuration);

        const available = await isChannelAvailable(
            schedule.channelId,
            newStartTime,
            newEndTime,
            scheduleId
        );

        if (!available) {
            throw new ConflictError("Updated time slot conflicts with existing booking");
        }

        updates.startTime = newStartTime;
        updates.durationMinutes = newDuration;
    }

    const [updated] = await db
        .update(schedules)
        .set({
            ...updates,
            endTime: updates.startTime
                ? addMinutes(updates.startTime, updates.durationMinutes || schedule.durationMinutes)
                : schedule.endTime,
            updatedAt: new Date(),
        })
        .where(eq(schedules.id, scheduleId))
        .returning();

    return updated;
}

export async function cancelSlot(scheduleId: string) {
    const [cancelled] = await db
        .update(schedules)
        .set({
            status: SLOT_STATUS.CANCELLED,
            updatedAt: new Date(),
        })
        .where(eq(schedules.id, scheduleId))
        .returning();

    return cancelled;
}

export async function approveSlot(scheduleId: string, approvedBy: string) {
    const [approved] = await db
        .update(schedules)
        .set({
            status: SLOT_STATUS.APPROVED,
            approvedBy,
            approvedAt: new Date(),
            updatedAt: new Date(),
        })
        .where(eq(schedules.id, scheduleId))
        .returning();

    return approved;
}

export async function rejectSlot(scheduleId: string, reason: string) {
    const [rejected] = await db
        .update(schedules)
        .set({
            status: SLOT_STATUS.CANCELLED,
            rejectionReason: reason,
            updatedAt: new Date(),
        })
        .where(eq(schedules.id, scheduleId))
        .returning();

    return rejected;
}

export async function getUpcomingSlots(channelId?: string, limit: number = 20) {
    const now = new Date();

    return db.query.schedules.findMany({
        where: and(
            channelId ? eq(schedules.channelId, channelId) : undefined,
            gte(schedules.startTime, now),
            eq(schedules.status, SLOT_STATUS.APPROVED)
        ),
        orderBy: (schedules, { asc }) => [asc(schedules.startTime)],
        limit,
        with: {
            streamer: true,
            channel: true,
        },
    });
}

export async function getActiveSlots() {
    const now = new Date();

    return db.query.schedules.findMany({
        where: and(
            lte(schedules.startTime, now),
            gte(schedules.endTime, now),
            eq(schedules.status, SLOT_STATUS.ACTIVE)
        ),
        with: {
            streamer: true,
            channel: true,
            stream: true,
        },
    });
}

export async function expireOldSlots() {
    const now = new Date();

    // Mark past pending/approved slots as expired
    await db
        .update(schedules)
        .set({
            status: SLOT_STATUS.EXPIRED,
            updatedAt: now,
        })
        .where(
            and(
                lte(schedules.endTime, now),
                or(eq(schedules.status, SLOT_STATUS.PENDING), eq(schedules.status, SLOT_STATUS.APPROVED))
            )
        );
}
