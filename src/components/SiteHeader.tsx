import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Phone, Clock, Instagram, Facebook, ShoppingCart, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { navLinks } from "@/data/cafe";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="bg-cafe-topbar text-cafe-topbar-foreground">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-2.5 text-xs sm:flex-row sm:text-sm">
          <div className="flex items-center gap-4">
            <a href="tel:+11234567890" className="flex items-center gap-1.5 hover:text-cafe-tan">
              <Phone className="size-3.5" />
              <span>(123) 456-7890</span>
            </a>
            <span className="flex items-center gap-1.5">
              <Clock className="size-3.5" />
              <span>Now open until 10:00 pm</span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden md:inline">Good coffee, great food, better together.</span>
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <Instagram className="size-4 hover:text-cafe-tan" />
              </a>
              <a
                href="https://facebook.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
              >
                <Facebook className="size-4 hover:text-cafe-tan" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-full bg-primary font-serif text-lg font-bold text-primary-foreground">
              B
            </span>
            <span className="font-serif text-base font-semibold tracking-tight sm:text-xl">
              Brewista Coffee &amp; Eatery
            </span>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                activeOptions={{ exact: link.href === "/" }}
                activeProps={{ className: "text-cafe-brown" }}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              aria-label="Cart"
              className="flex size-9 items-center justify-center rounded-full text-foreground transition-colors hover:bg-accent"
            >
              <ShoppingCart className="size-5" />
            </button>
            <Button variant="cafe" size="sm" className="hidden sm:inline-flex" asChild>
              <Link to="/reservation">Book a table</Link>
            </Button>
            <button
              type="button"
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
              className="flex size-9 items-center justify-center rounded-full text-foreground transition-colors hover:bg-accent lg:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {open && (
          <nav className="border-t border-border/60 bg-background px-4 py-4 lg:hidden">
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="mt-2">
                <Button variant="cafe" className="w-full" asChild>
                  <Link to="/reservation" onClick={() => setOpen(false)}>
                    Book a table
                  </Link>
                </Button>
              </li>
            </ul>
          </nav>
        )}
      </header>
    </>
  );
}