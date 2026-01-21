import { db } from "@/db";
import { channels, streams, schedules } from "@/db/schema";
import { eq, and, gte, lte, or } from "drizzle-orm";
import { CHANNELS, SLOT_STATUS, STREAM_STATUS } from "@/lib/utils/constants";
import { NotFoundError, ConflictError } from "@/lib/utils/errors";

export async function getChannelByNumber(channelNumber: number) {
    const channel = await db.query.channels.findFirst({
        where: eq(channels.channelNumber, channelNumber),
    });

    if (!channel) {
        throw new NotFoundError(`Channel ${channelNumber}`);
    }

    return channel;
}

export async function getAllChannels() {
    return db.query.channels.findMany({
        where: eq(channels.isActive, true),
        orderBy: (channels, { asc }) => [asc(channels.channelNumber)],
    });
}

export async function getChannelWithCurrentStream(channelId: string) {
    const now = new Date();

    // Find active stream for this channel
    const activeStream = await db.query.streams.findFirst({
        where: and(
            eq(streams.channelId, channelId),
            or(
                eq(streams.status, STREAM_STATUS.LIVE),
                eq(streams.status, STREAM_STATUS.PREPARING)
            ),
            lte(streams.scheduledStartTime, now),
            gte(streams.scheduledEndTime, now)
        ),
        with: {
            streamer: true,
        },
    });

    const channel = await db.query.channels.findFirst({
        where: eq(channels.id, channelId),
    });

    return {
        channel,
        currentStream: activeStream || null,
    };
}

export async function getChannelUpcomingStreams(channelId: string, limit: number = 10) {
    const now = new Date();

    return db.query.streams.findMany({
        where: and(
            eq(streams.channelId, channelId),
            eq(streams.status, STREAM_STATUS.SCHEDULED),
            gte(streams.scheduledStartTime, now)
        ),
        orderBy: (streams, { asc }) => [asc(streams.scheduledStartTime)],
        limit,
        with: {
            streamer: true,
        },
    });
}

export async function isChannelAvailable(
    channelId: string,
    startTime: Date,
    endTime: Date,
    excludeScheduleId?: string
): Promise<boolean> {
    // Check for overlapping schedules
    const overlappingSchedules = await db.query.schedules.findMany({
        where: and(
            eq(schedules.channelId, channelId),
            or(
                // New slot starts during existing slot
                and(gte(schedules.startTime, startTime), lte(schedules.startTime, endTime)),
                // New slot ends during existing slot
                and(gte(schedules.endTime, startTime), lte(schedules.endTime, endTime)),
                // New slot completely contains existing slot
                and(lte(schedules.startTime, startTime), gte(schedules.endTime, endTime))
            ),
            // Exclude cancelled and expired slots
            or(
                eq(schedules.status, SLOT_STATUS.PENDING),
                eq(schedules.status, SLOT_STATUS.APPROVED),
                eq(schedules.status, SLOT_STATUS.ACTIVE)
            )
        ),
    });

    // If excluding a specific schedule (for updates), filter it out
    const conflicts = excludeScheduleId
        ? overlappingSchedules.filter((s) => s.id !== excludeScheduleId)
        : overlappingSchedules;

    return conflicts.length === 0;
}

export async function initializeChannels() {
    // Create Channel 101 and 102 if they don't exist
    const existingChannels = await db.query.channels.findMany();

    if (existingChannels.length === 0) {
        await db.insert(channels).values([
            {
                channelNumber: CHANNELS.CHANNEL_101,
                name: "Channel 101",
                description: "Premier gaming channel for live streams",
                isActive: true,
            },
            {
                channelNumber: CHANNELS.CHANNEL_102,
                name: "Channel 102",
                description: "Secondary gaming channel for live streams",
                isActive: true,
            },
        ]);

        console.log("✅ Initialized channels 101 and 102");
    }
}
