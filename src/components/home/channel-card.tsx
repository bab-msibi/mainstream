import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Play, Users, Clock } from "lucide-react";
import { formatTime, formatRelativeTime } from "@/lib/utils/date";
import { formatDuration } from "@/lib/utils";

interface ChannelCardProps {
    channel: {
        id: string;
        channelNumber: number;
        name: string;
        description: string | null;
    };
    currentStream?: {
        id: string;
        title: string;
        game: string | null;
        streamer: {
            name: string;
            username: string | null;
        };
        scheduledStartTime: Date;
        durationMinutes: number;
        peakViewers: number | null;
    } | null;
    nextStream?: {
        title: string;
        scheduledStartTime: Date;
        streamer: {
            name: string;
        };
    } | null;
}

export function ChannelCard({ channel, currentStream, nextStream }: ChannelCardProps) {
    const isLive = !!currentStream;

    return (
        <Card className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative aspect-video bg-gradient-to-br from-purple-500/20 to-blue-500/20">
                {isLive ? (
                    <>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <Play className="h-16 w-16 text-white/80" />
                        </div>
                        <Badge variant="destructive" className="absolute top-4 left-4">
                            <span className="animate-pulse mr-1">●</span> LIVE
                        </Badge>
                        {currentStream.peakViewers !== null && (
                            <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-2">
                                <Users className="h-4 w-4 text-white" />
                                <span className="text-sm font-medium text-white">
                                    {currentStream.peakViewers.toLocaleString()}
                                </span>
                            </div>
                        )}
                    </>
                ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                            <Clock className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                            <p className="text-sm text-muted-foreground">Offline</p>
                        </div>
                    </div>
                )}
            </div>

            <CardHeader>
                <div className="flex items-start justify-between">
                    <div className="flex-1">
                        <CardTitle className="text-lg">Channel {channel.channelNumber}</CardTitle>
                        <p className="text-sm text-muted-foreground mt-1">{channel.name}</p>
                    </div>
                </div>
            </CardHeader>

            <CardContent className="space-y-4">
                {isLive && currentStream ? (
                    <div>
                        <h4 className="font-semibold mb-1">{currentStream.title}</h4>
                        <p className="text-sm text-muted-foreground">
                            {currentStream.streamer.name}
                            {currentStream.game && ` • ${currentStream.game}`}
                        </p>
                        <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            <span>
                                Started {formatRelativeTime(currentStream.scheduledStartTime)} •{" "}
                                {formatDuration(currentStream.durationMinutes)}
                            </span>
                        </div>
                        <Button className="w-full mt-4" size="sm">
                            <Play className="h-4 w-4 mr-2" />
                            Watch Live
                        </Button>
                    </div>
                ) : nextStream ? (
                    <div>
                        <h4 className="font-semibold mb-1 text-sm">Up Next</h4>
                        <p className="text-sm text-muted-foreground mb-1">{nextStream.title}</p>
                        <p className="text-xs text-muted-foreground">
                            {nextStream.streamer.name} •{" "}
                            {formatTime(nextStream.scheduledStartTime)}
                        </p>
                        <Button className="w-full mt-4" variant="outline" size="sm">
                            Set Reminder
                        </Button>
                    </div>
                ) : (
                    <div className="text-center py-4">
                        <p className="text-sm text-muted-foreground">No upcoming streams</p>
                        <Button className="w-full mt-4" variant="outline" size="sm">
                            Book This Slot
                        </Button>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
