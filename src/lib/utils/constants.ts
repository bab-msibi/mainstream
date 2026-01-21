// App-wide constants
export const APP_NAME = "mainstream.com";
export const APP_DESCRIPTION = "Live Gaming Platform - TV-Style Broadcasting";

// Channel Configuration
export const CHANNELS = {
    CHANNEL_101: 101,
    CHANNEL_102: 102,
} as const;

export const CHANNEL_NUMBERS = Object.values(CHANNELS);

// Slot Duration Limits (in minutes)
export const SLOT_DURATION = {
    MIN: 15,
    MAX: 90, // Maximum 90 minutes (like a soccer match)
    DEFAULT: 60,
} as const;

// Slot Booking Rules
export const SLOT_BOOKING = {
    MIN_ADVANCE_HOURS: 1, // Must book at least 1 hour in advance
    MAX_ADVANCE_DAYS: 30, // Can book up to 30 days in advance
    GRACE_PERIOD_MINUTES: 5, // Grace period before slot starts
} as const;

// Stream Cutoff
export const STREAM_CUTOFF = {
    WARNING_MINUTES: 5, // Warn streamer 5 minutes before cutoff
    GRACE_PERIOD_SECONDS: 30, // 30 seconds grace period after cutoff
} as const;

// User Roles
export const USER_ROLES = {
    USER: "USER",
    STREAMER: "STREAMER",
    ADMIN: "ADMIN",
} as const;

export type UserRole = (typeof USER_ROLES)[keyof typeof USER_ROLES];

// Stream Status
export const STREAM_STATUS = {
    SCHEDULED: "scheduled",
    PREPARING: "preparing",
    LIVE: "live",
    ENDING: "ending",
    ENDED: "ended",
    FAILED: "failed",
    CANCELLED: "cancelled",
} as const;

export type StreamStatus = (typeof STREAM_STATUS)[keyof typeof STREAM_STATUS];

// Slot Status
export const SLOT_STATUS = {
    PENDING: "pending",
    APPROVED: "approved",
    ACTIVE: "active",
    COMPLETED: "completed",
    CANCELLED: "cancelled",
    EXPIRED: "expired",
} as const;

export type SlotStatus = (typeof SLOT_STATUS)[keyof typeof SLOT_STATUS];

// Notification Types
export const NOTIFICATION_TYPES = {
    STREAM_STARTING: "stream_starting", // 15 min before
    STREAM_LIVE: "stream_live",
    STREAM_ENDING: "stream_ending", // 5 min warning
    STREAM_ENDED: "stream_ended",
    SLOT_APPROVED: "slot_approved",
    SLOT_REJECTED: "slot_rejected",
    SLOT_CANCELLED: "slot_cancelled",
} as const;

export type NotificationType = (typeof NOTIFICATION_TYPES)[keyof typeof NOTIFICATION_TYPES];

// Rate Limiting
export const RATE_LIMITS = {
    API_REQUESTS_PER_MINUTE: 60,
    SLOT_BOOKINGS_PER_DAY: 10,
    STREAM_STARTS_PER_DAY: 5,
} as const;

// Pagination
export const PAGINATION = {
    DEFAULT_PAGE_SIZE: 20,
    MAX_PAGE_SIZE: 100,
} as const;
