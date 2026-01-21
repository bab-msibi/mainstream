import { Redis } from "@upstash/redis";

if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) {
    throw new Error("Upstash Redis environment variables are not set");
}

export const redis = new Redis({
    url: process.env.UPSTASH_REDIS_REST_URL,
    token: process.env.UPSTASH_REDIS_REST_TOKEN,
});

// Helper functions
export async function setWithExpiry(key: string, value: any, expirySeconds: number) {
    return redis.setex(key, expirySeconds, JSON.stringify(value));
}

export async function get<T>(key: string): Promise<T | null> {
    const value = await redis.get(key);
    if (!value) return null;
    return JSON.parse(value as string) as T;
}

export async function del(key: string) {
    return redis.del(key);
}

export async function exists(key: string): Promise<boolean> {
    const result = await redis.exists(key);
    return result === 1;
}
