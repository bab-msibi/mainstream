import { format, formatDistanceToNow, isPast, isFuture, addMinutes } from "date-fns";

export function formatDate(date: Date | string, formatStr: string = "PPP"): string {
    const dateObj = typeof date === "string" ? new Date(date) : date;
    return format(dateObj, formatStr);
}

export function formatTime(date: Date | string): string {
    const dateObj = typeof date === "string" ? new Date(date) : date;
    return format(dateObj, "HH:mm");
}

export function formatDateTime(date: Date | string): string {
    const dateObj = typeof date === "string" ? new Date(date) : date;
    return format(dateObj, "PPP 'at' HH:mm");
}

export function formatRelativeTime(date: Date | string): string {
    const dateObj = typeof date === "string" ? new Date(date) : date;
    return formatDistanceToNow(dateObj, { addSuffix: true });
}

export function isSlotActive(startTime: Date, durationMinutes: number): boolean {
    const now = new Date();
    const endTime = addMinutes(startTime, durationMinutes);
    return isPast(startTime) && isFuture(endTime);
}

export function isSlotUpcoming(startTime: Date): boolean {
    return isFuture(startTime);
}

export function isSlotPast(startTime: Date, durationMinutes: number): boolean {
    const endTime = addMinutes(startTime, durationMinutes);
    return isPast(endTime);
}

export function getSlotEndTime(startTime: Date, durationMinutes: number): Date {
    return addMinutes(startTime, durationMinutes);
}

export function getTimeUntilSlot(startTime: Date): number {
    const now = new Date();
    return startTime.getTime() - now.getTime();
}

export function getMinutesUntilSlot(startTime: Date): number {
    return Math.floor(getTimeUntilSlot(startTime) / (1000 * 60));
}
