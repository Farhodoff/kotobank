import Link from "next/link"
import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SettingsModal } from "@/components/settings-modal"
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs"

export function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/50 backdrop-blur-xl">
            <div className="container flex h-16 items-center px-4">
                <div className="mr-4 flex">
                    <Link href="/" className="mr-6 flex items-center space-x-2">
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-blue-500">
                            JISHOUZ
                        </span>
                    </Link>
                    <nav className="flex items-center space-x-6 text-sm font-medium">
                        <Link href="/" className="transition-colors hover:text-primary">Home</Link>
                        <Link href="/flashcards" className="transition-colors hover:text-primary text-muted-foreground">Flashcards</Link>
                        <Link href="/grammar" className="transition-colors hover:text-primary text-muted-foreground">Grammar</Link>
                        <Link href="/about" className="transition-colors hover:text-primary text-muted-foreground">About</Link>
                    </nav>
                </div>
                <div className="ml-auto flex items-center space-x-4">
                    <div className="relative">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <input
                            type="search"
                            placeholder="So\'zni qidiring..."
                            className="h-9 w-64 rounded-full bg-secondary/50 pl-9 pr-4 text-sm outline-none placeholder:text-muted-foreground focus:ring-1 focus:ring-primary"
                        />
                    </div>
                    <SettingsModal />

                    <SignedIn>
                        <Link href="/profile">
                            <UserButton
                                appearance={{
                                    elements: {
                                        avatarBox: "w-9 h-9 border-2 border-pink-500/50"
                                    }
                                }}
                            />
                        </Link>
                    </SignedIn>

                    <SignedOut>
                        <SignInButton mode="modal">
                            <Button variant="glow" size="sm" className="rounded-full px-6">
                                Kirish
                            </Button>
                        </SignInButton>
                    </SignedOut>
                </div>
            </div>
        </header>
    )
}
