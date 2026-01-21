import Mux from "@mux/mux-node";

if (!process.env.MUX_TOKEN_ID || !process.env.MUX_TOKEN_SECRET) {
    throw new Error("Mux environment variables are not set");
}

const mux = new Mux({
    tokenId: process.env.MUX_TOKEN_ID,
    tokenSecret: process.env.MUX_TOKEN_SECRET,
});

export async function createLiveStream(options: {
    playbackPolicy: "public" | "signed";
    newAssetSettings?: {
        playbackPolicy: "public" | "signed";
    };
}) {
    const liveStream = await mux.video.liveStreams.create({
        playback_policy: [options.playbackPolicy],
        new_asset_settings: options.newAssetSettings
            ? { playback_policy: [options.newAssetSettings.playbackPolicy] }
            : undefined,
        reconnect_window: 60, // Allow reconnection within 60 seconds
        reduced_latency: true, // Enable low-latency streaming
    });

    return {
        id: liveStream.id,
        streamKey: liveStream.stream_key,
        playbackId: liveStream.playback_ids?.[0]?.id,
        status: liveStream.status,
    };
}

export async function getLiveStream(liveStreamId: string) {
    const liveStream = await mux.video.liveStreams.retrieve(liveStreamId);

    return {
        id: liveStream.id,
        streamKey: liveStream.stream_key,
        playbackId: liveStream.playback_ids?.[0]?.id,
        status: liveStream.status,
        isActive: liveStream.status === "active",
    };
}

export async function deleteLiveStream(liveStreamId: string) {
    await mux.video.liveStreams.delete(liveStreamId);
}

export async function createSimulcastTarget(
    liveStreamId: string,
    url: string,
    streamKey: string
) {
    const target = await mux.video.liveStreams.createSimulcastTarget(liveStreamId, {
        url,
        stream_key: streamKey,
        passthrough: "simulcast-target",
    });

    return target;
}

export async function getPlaybackUrl(playbackId: string, type: "hls" | "thumbnail" = "hls") {
    if (type === "hls") {
        return `https://stream.mux.com/${playbackId}.m3u8`;
    }

    return `https://image.mux.com/${playbackId}/thumbnail.jpg`;
}

export async function getAsset(assetId: string) {
    const asset = await mux.video.assets.retrieve(assetId);

    return {
        id: asset.id,
        status: asset.status,
        playbackId: asset.playback_ids?.[0]?.id,
        duration: asset.duration,
    };
}

export { mux };
