import Link from "next/link";

export function Footer() {
    return (
        <footer className="border-t bg-background">
            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="font-semibold mb-4">mainstream.com</h3>
                        <p className="text-sm text-muted-foreground">
                            Live gaming platform with TV-style broadcasting
                        </p>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4 text-sm">Platform</h4>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link href="/" className="text-muted-foreground hover:text-foreground">
                                    Live Streams
                                </Link>
                            </li>
                            <li>
                                <Link href="/schedule" className="text-muted-foreground hover:text-foreground">
                                    Schedule
                                </Link>
                            </li>
                            <li>
                                <Link href="/channels" className="text-muted-foreground hover:text-foreground">
                                    Channels
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4 text-sm">Streamers</h4>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link href="/dashboard" className="text-muted-foreground hover:text-foreground">
                                    Dashboard
                                </Link>
                            </li>
                            <li>
                                <Link href="/dashboard/streams/new" className="text-muted-foreground hover:text-foreground">
                                    Book a Slot
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4 text-sm">Legal</h4>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link href="/privacy" className="text-muted-foreground hover:text-foreground">
                                    Privacy Policy
                                </Link>
                            </li>
                            <li>
                                <Link href="/terms" className="text-muted-foreground hover:text-foreground">
                                    Terms of Service
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
                    <p>&copy; {new Date().getFullYear()} mainstream.com. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
