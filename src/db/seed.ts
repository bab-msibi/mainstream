import { db } from "@/db";
import { initializeChannels } from "@/lib/channels/manager";

async function seed() {
    console.log("🌱 Seeding database...");

    try {
        // Initialize channels (101 and 102)
        await initializeChannels();

        console.log("✅ Database seeded successfully!");
    } catch (error) {
        console.error("❌ Error seeding database:", error);
        process.exit(1);
    }

    process.exit(0);
}

seed();
