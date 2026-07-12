import Link from "next/link"
import { ThemeSelector } from "@/components/theme-selector"

export function Navbar() {
  return (
    <header className="absolute top-0 z-50 w-full bg-transparent">
      <div className="container mx-auto flex h-24 items-center justify-between px-6 lg:px-8">
        <div className="flex">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-bold tracking-tight text-foreground transition-colors hover:text-primary">
              StartupCard.io
            </span>
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <ThemeSelector />
        </div>
      </div>
    </header>
  )
}