import Link from "next/link";
import { Tv2, Calendar, User, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
    return (
        <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto px-4">
                <div className="flex h-16 items-center justify-between">
                    <div className="flex items-center gap-8">
                        <Link href="/" className="flex items-center gap-2">
                            <Tv2 className="h-6 w-6 text-primary" />
                            <span className="text-xl font-bold">mainstream.com</span>
                        </Link>

                        <div className="hidden md:flex items-center gap-6">
                            <Link
                                href="/"
                                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                            >
                                Live Now
                            </Link>
                            <Link
                                href="/schedule"
                                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                            >
                                Schedule
                            </Link>
                            <Link
                                href="/channels"
                                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                            >
                                Channels
                            </Link>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <Button variant="ghost" size="icon">
                            <Bell className="h-5 w-5" />
                        </Button>

                        <Button variant="outline" size="sm" asChild>
                            <Link href="/dashboard">
                                <Calendar className="h-4 w-4 mr-2" />
                                Book Slot
                            </Link>
                        </Button>

                        <Button size="sm" asChild>
                            <Link href="/auth/login">
                                <User className="h-4 w-4 mr-2" />
                                Sign In
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
