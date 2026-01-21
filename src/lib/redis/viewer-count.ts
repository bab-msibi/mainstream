import { redis } from "./client";

const VIEWER_KEY_PREFIX = "viewer:";
const VIEWER_EXPIRY = 30; // 30 seconds - if no heartbeat, consider viewer gone

export async function incrementViewerCount(streamId: string, viewerId: string): Promise<number> {
    const key = `${VIEWER_KEY_PREFIX}${streamId}`;
    const viewerKey = `${key}:${viewerId}`;

    // Set viewer presence with expiry
    await redis.setex(viewerKey, VIEWER_EXPIRY, "1");

    // Get all viewer keys for this stream
    const keys = await redis.keys(`${key}:*`);
    return keys.length;
}

export async function decrementViewerCount(streamId: string, viewerId: string): Promise<number> {
    const key = `${VIEWER_KEY_PREFIX}${streamId}`;
    const viewerKey = `${key}:${viewerId}`;

    // Remove viewer
    await redis.del(viewerKey);

    // Get remaining viewers
    const keys = await redis.keys(`${key}:*`);
    return keys.length;
}

export async function getViewerCount(streamId: string): Promise<number> {
    const key = `${VIEWER_KEY_PREFIX}${streamId}`;
    const keys = await redis.keys(`${key}:*`);
    return keys.length;
}

export async function sendViewerHeartbeat(streamId: string, viewerId: string): Promise<void> {
    const key = `${VIEWER_KEY_PREFIX}${streamId}`;
    const viewerKey = `${key}:${viewerId}`;

    // Refresh viewer presence
    await redis.setex(viewerKey, VIEWER_EXPIRY, "1");
}

export async function clearStreamViewers(streamId: string): Promise<void> {
    const key = `${VIEWER_KEY_PREFIX}${streamId}`;
    const keys = await redis.keys(`${key}:*`);

    if (keys.length > 0) {
        await redis.del(...keys);
    }
}
