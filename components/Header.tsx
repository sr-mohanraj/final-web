"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import clsx from "clsx";
import { NAV_LINKS } from "@/lib/site";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { MobileMenu } from "./MobileMenu";
import { TopBar } from "./TopBar";
import { Button } from "./ui/Button";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    let ticking = false;
    // Hysteresis (collapse past 32px, only re-expand back below 8px) stops the
    // transition from retriggering mid-flight when scroll position hovers near
    // a single threshold - that retriggering is what reads as "lag" between the
    // two bars, since each retrigger restarts the 300ms animation from wherever
    // it currently was.
    const evaluate = () => {
      setScrolled((prev) => (prev ? window.scrollY > 8 : window.scrollY > 32));
      ticking = false;
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(evaluate);
    };
    evaluate();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isHome = pathname === "/";
  // The homepage's hero has its own full-bleed photo for the nav to sit over while at the
  // very top of the page; every other page has plain content up there with no image behind
  // it, so only the homepage gets the fully-transparent glass treatment - elsewhere this would
  // just be invisible white-on-white text.
  const transparentOverHero = isHome && !scrolled;

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <header className={clsx(transparentOverHero ? "fixed" : "sticky", "top-0 z-30 w-full")}>
        {!isHome && (
          <div
            className={clsx(
              "overflow-hidden bg-navy-900 transition-[max-height,opacity] duration-300 ease-in-out",
              scrolled ? "max-h-0 opacity-0" : "max-h-10 opacity-100"
            )}
          >
            <TopBar />
          </div>
        )}
        <div
          className={clsx(
            "transition-[padding] duration-300 ease-in-out",
            scrolled ? "px-2 py-2 sm:px-4 sm:py-3" : "px-3 py-3 sm:px-6 sm:py-4"
          )}
        >
          {/* Floating glass pill: the nav content lives in its own rounded, blurred bar
              inset from the viewport edge, rather than a flush full-width color band. */}
          <div
            className={clsx(
              "mx-auto w-full max-w-8xl rounded-2xl transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 ease-in-out",
              transparentOverHero
                ? "border border-white/10 bg-white/[0.07] backdrop-blur-md"
                : "border border-white/10 bg-navy-900/85 shadow-card-hover backdrop-blur-xl"
            )}
          >
            <div className="flex items-center justify-between gap-4 px-4 py-2 sm:px-6">
              <Logo inverted />

              <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
                {NAV_LINKS.map((link) => {
                  const active = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={clsx(
                        "focus-ring whitespace-nowrap rounded-full px-3 py-2.5 font-mono text-[13px] font-medium uppercase tracking-wide transition-colors duration-150 xl:px-3.5 xl:text-sm",
                        active ? "bg-white/10 text-seafoam-200" : "text-white/85 hover:text-white"
                      )}
                      aria-current={active ? "page" : undefined}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="flex items-center gap-1.5 sm:gap-2">
                <ThemeToggle inverted className="hidden sm:flex" />
                <Button href="/contact?intent=quote" className="hidden lg:inline-flex">
                  Request a Quote
                </Button>
                <button
                  type="button"
                  onClick={() => setMenuOpen(true)}
                  className="focus-ring flex h-11 w-11 items-center justify-center rounded-full text-white hover:bg-white/15 lg:hidden"
                  aria-label="Open menu"
                  aria-haspopup="dialog"
                  aria-expanded={menuOpen}
                >
                  <Menu className="h-6 w-6" aria-hidden />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
