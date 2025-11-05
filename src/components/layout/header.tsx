"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/farmers", label: "Farmers" },
  { href: "/buyers", label: "Buyers" },
  { href: "/about", label: "About Us" },
];

export default function Header() {
  const [isSheetOpen, setSheetOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="bg-white/80 backdrop-blur-sm shadow-sm sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center p-4">
        <div className="logo">
          <Link href="/" className="text-xl font-bold text-primary flex items-center gap-2">
            <Leaf />
            Shashamura
          </Link>
        </div>
        
        <nav className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.label} 
              href={link.href} 
              className={cn(
                "font-semibold text-foreground/80 relative py-2 transition-colors hover:text-foreground group",
                pathname === link.href && "text-primary"
              )}
            >
              {link.label}
              <span className={cn(
                "absolute bottom-1.5 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full",
                pathname === link.href && "w-full"
              )}></span>
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <Button variant="ghost" asChild>
            <Link href="/login">Log In</Link>
          </Button>
          <Button asChild>
            <Link href="/signup">Partner with Us</Link>
          </Button>
        </div>

        <div className="md:hidden">
          <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Toggle navigation menu">
                <Menu className="h-6 w-6 text-primary" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <div className="p-4">
                <div className="logo mb-8">
                  <Link href="/" className="text-xl font-bold text-primary flex items-center gap-2" onClick={() => setSheetOpen(false)}>
                    <Leaf />
                    Shashamura
                  </Link>
                </div>
                <nav className="flex flex-col gap-6">
                  {navLinks.map((link) => (
                    <Link 
                      key={link.label} 
                      href={link.href} 
                      className={cn(
                        "font-semibold text-lg",
                        pathname === link.href && "text-primary"
                      )} 
                      onClick={() => setSheetOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                   <Link href="#" className="font-semibold text-lg" onClick={() => setSheetOpen(false)}>Contact</Link>
                </nav>
                <div className="mt-8 pt-6 border-t border-border flex flex-col gap-4">
                  <Button variant="ghost" asChild>
                    <Link href="/login" onClick={() => setSheetOpen(false)}>Log In</Link>
                  </Button>
                  <Button asChild>
                    <Link href="/signup" onClick={() => setSheetOpen(false)}>Partner with Us</Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
