import { redis } from "./client";
import { RateLimitError } from "@/lib/utils/errors";

const RATE_LIMIT_PREFIX = "ratelimit:";

interface RateLimitConfig {
    maxRequests: number;
    windowSeconds: number;
}

export async function checkRateLimit(
    identifier: string,
    config: RateLimitConfig
): Promise<{ allowed: boolean; remaining: number; resetAt: number }> {
    const key = `${RATE_LIMIT_PREFIX}${identifier}`;
    const now = Date.now();
    const windowStart = now - config.windowSeconds * 1000;

    // Remove old entries
    await redis.zremrangebyscore(key, 0, windowStart);

    // Count requests in current window
    const count = await redis.zcard(key);

    if (count >= config.maxRequests) {
        const oldestEntry = await redis.zrange(key, 0, 0, { withScores: true });
        const resetAt = oldestEntry.length > 0
            ? Number(oldestEntry[1]) + config.windowSeconds * 1000
            : now + config.windowSeconds * 1000;

        return {
            allowed: false,
            remaining: 0,
            resetAt,
        };
    }

    // Add current request
    await redis.zadd(key, { score: now, member: `${now}:${Math.random()}` });
    await redis.expire(key, config.windowSeconds);

    return {
        allowed: true,
        remaining: config.maxRequests - count - 1,
        resetAt: now + config.windowSeconds * 1000,
    };
}

export async function enforceRateLimit(
    identifier: string,
    config: RateLimitConfig
): Promise<void> {
    const result = await checkRateLimit(identifier, config);

    if (!result.allowed) {
        const resetIn = Math.ceil((result.resetAt - Date.now()) / 1000);
        throw new RateLimitError(`Rate limit exceeded. Try again in ${resetIn} seconds.`);
    }
}

// Preset rate limit configurations
export const RATE_LIMITS = {
    API: { maxRequests: 60, windowSeconds: 60 }, // 60 requests per minute
    SLOT_BOOKING: { maxRequests: 10, windowSeconds: 86400 }, // 10 bookings per day
    STREAM_START: { maxRequests: 5, windowSeconds: 86400 }, // 5 stream starts per day
};
