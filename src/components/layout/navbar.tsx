"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/lib/site";
import { PROFILE } from "@/data/profile";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme-toggle";

const linkBase =
  "relative py-1 text-[13px] font-semibold uppercase tracking-[0.12em] text-white/85 transition-colors hover:text-steel focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

// Pages whose first section sits behind the transparent header. About and Experience start on light bands, so their headers stay solid.
const OVER_HERO = ["/", "/projects", "/contact"];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // The page heroes sit behind the header, so the header is transparent there until the user scrolls.
  const overHero = OVER_HERO.includes(pathname) && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the route changes.
  useEffect(() => setOpen(false), [pathname]);

  // Escape closes the menu, and the page stops scrolling underneath it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  const linkClass = (href: string) =>
    cn(
      linkBase,
      isActive(href) &&
        "text-white after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:rounded-full after:bg-steel"
    );

  return (
    <header
      className={cn(
        "sticky top-0 z-50 text-white transition-colors duration-300",
        overHero ? "bg-transparent" : "bg-navy/95 shadow-lg backdrop-blur-md"
      )}
    >
      <nav aria-label="Main" className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-6">
        <Link
          href="/"
          aria-label={`${PROFILE.name}, home`}
          className="group flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <span className="relative grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-xl border border-steel/60 bg-navy-deep font-mono text-[13px] font-bold tracking-[-0.12em] text-steel shadow-[0_0_18px_rgba(151,201,210,0.18)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-steel group-hover:shadow-[0_0_22px_rgba(151,201,210,0.32)]">
            <span aria-hidden className="absolute inset-1 rounded-lg border border-white/10" />
            <span aria-hidden className="absolute left-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-steel shadow-[0_0_8px_rgba(151,201,210,0.9)]" />
            <span aria-hidden className="absolute bottom-1.5 right-1.5 h-px w-3 bg-steel/70" />
            <span className="relative">JBK</span>
          </span>
          <span className="whitespace-nowrap text-[11px] font-semibold tracking-tight text-white transition-colors group-hover:text-steel sm:text-sm">
            {PROFILE.name}
          </span>
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          <ul className="flex items-center gap-7">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={isActive(item.href) ? "page" : undefined} className={linkClass(item.href)}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <ThemeToggle className="text-white hover:bg-white/10 hover:text-white" />
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle className="text-white hover:bg-white/10 hover:text-white" />
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full text-white hover:bg-white/10"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-white/10 bg-navy lg:hidden">
          <ul className="mx-auto flex max-w-7xl flex-col px-6 py-4">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "block border-b border-white/10 py-3 text-base font-semibold uppercase tracking-[0.12em]",
                    isActive(item.href) ? "text-steel" : "text-white/80 hover:text-white"
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
