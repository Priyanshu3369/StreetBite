import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { MapPin } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-6 md:gap-10">
          <Link href="/" className="flex items-center space-x-2">
            <MapPin className="h-6 w-6 text-primary" />
            <span className="inline-block font-bold text-xl tracking-tight text-primary">
              StreetBite
            </span>
          </Link>
          <nav className="hidden md:flex gap-6">
            <Link
              href="/explore"
              className="flex items-center text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Explore
            </Link>
            <Link
              href="/trails"
              className="flex items-center text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Foodie Trails
            </Link>
            <Link
              href="/events"
              className="flex items-center text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Events
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/auth/login" className="hidden sm:block text-sm font-medium text-muted-foreground hover:text-foreground">
            Login
          </Link>
          <Link 
            href="/vendor/register" 
            className={cn(buttonVariants({ variant: "default" }), "font-semibold shadow-md")}
          >
            List Your Stall
          </Link>
        </div>
      </div>
    </header>
  );
}
