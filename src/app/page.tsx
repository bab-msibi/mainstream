import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ChannelCard } from "@/components/home/channel-card";
import { Tv2 } from "lucide-react";

// Mock data for demo (remove when database is set up)
const mockChannels = [
  {
    channel: {
      id: "1",
      channelNumber: 101,
      name: "Channel 101",
      description: "Premier gaming channel for live streams",
    },
    currentStream: null,
    nextStream: {
      title: "Epic Gaming Session",
      scheduledStartTime: new Date(Date.now() + 3600000), // 1 hour from now
      streamer: {
        name: "ProGamer123",
      },
    },
  },
  {
    channel: {
      id: "2",
      channelNumber: 102,
      name: "Channel 102",
      description: "Secondary gaming channel for live streams",
    },
    currentStream: null,
    nextStream: null,
  },
];

export default async function HomePage() {
  // TODO: Uncomment when database is set up
  // const channels = await getAllChannels();
  // const channelsWithStreams = await Promise.all(...);

  const channelsWithStreams = mockChannels;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-purple-500/10 to-background py-16">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-6">
                <Tv2 className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">TV-Style Live Gaming</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Watch Live Gaming
                <br />
                Like Never Before
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                2 channels, scheduled streams, 90-minute time slots. Experience gaming broadcasts
                like traditional TV.
              </p>
            </div>
          </div>
        </section>

        {/* Channels Grid */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold mb-2">Live Channels</h2>
                <p className="text-muted-foreground">
                  Watch live streams or see what's coming up next
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {channelsWithStreams.map(({ channel, currentStream, nextStream }) => (
                <ChannelCard
                  key={channel.id}
                  channel={channel}
                  currentStream={currentStream}
                  nextStream={nextStream}
                />
              ))}
            </div>

            {channelsWithStreams.length === 0 && (
              <div className="text-center py-12">
                <Tv2 className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">No Channels Available</h3>
                <p className="text-muted-foreground">
                  Channels will appear here once they're set up.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Stream?</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Book a time slot on Channel 101 or 102 and start streaming to your audience.
              Each slot is up to 90 minutes.
            </p>
            <div className="flex gap-4 justify-center">
              <a
                href="/dashboard/streams/new"
                className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-3 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 transition-colors"
              >
                Book a Slot
              </a>
              <a
                href="/schedule"
                className="inline-flex items-center justify-center rounded-md border border-input bg-background px-8 py-3 text-sm font-medium shadow-sm hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                View Schedule
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
