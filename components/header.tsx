import { ChefHat, Sparkles } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="container mx-auto px-4 flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <ChefHat className="h-8 w-8 text-primary" />
          <span className="font-bold text-xl">Smart Recipe Explorer</span>
        </Link>
        <nav className="flex items-center gap-4">
          <Link href="/ai-assistant">
            <Button variant="outline" className="gap-2 bg-transparent">
              <Sparkles className="h-4 w-4" />
              <span className="hidden sm:inline">AI Assistant</span>
            </Button>
          </Link>
        </nav>
      </div>
    </header>
  )
}
