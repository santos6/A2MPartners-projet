"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { navLinks } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  // Verrouillage du scroll + Échap + piège à focus quand le menu est ouvert.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeMenu();
        return;
      }
      if (e.key !== "Tab") return;
      const focusables = panelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      if (!focusables || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    panelRef.current?.querySelector<HTMLElement>("a, button")?.focus();

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, closeMenu]);

  const onDark = !scrolled && !open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-hairline bg-ivory/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <Container>
        <div className="flex h-18 items-center justify-between py-4">
          <a
            href="#top"
            aria-label="A2M Partners — accueil"
            className="rounded-sm"
          >
            <Logo tone={onDark ? "dark" : "light"} />
          </a>

          {/* Navigation bureau */}
          <nav aria-label="Navigation principale" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={cn(
                      "link-underline text-sm font-medium transition-colors",
                      onDark
                        ? "text-cloud/80 hover:text-ivory"
                        : "text-slate/80 hover:text-ink",
                    )}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden lg:block">
            <Button
              href="#contact"
              variant={onDark ? "outline-dark" : "primary"}
            >
              Prendre rendez-vous
            </Button>
          </div>

          {/* Déclencheur mobile */}
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Ouvrir le menu"
            aria-expanded={open}
            aria-controls="menu-mobile"
            className={cn(
              "inline-flex h-11 w-11 items-center justify-center rounded-md transition-colors lg:hidden",
              onDark ? "text-ivory hover:bg-white/10" : "text-ink hover:bg-ink/5",
            )}
          >
            <Menu size={24} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </Container>

      {/* Tiroir mobile */}
      {open && (
        <div
          id="menu-mobile"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navigation"
          className="fixed inset-0 z-50 flex flex-col bg-ink text-cloud lg:hidden"
        >
          <Container>
            <div className="flex h-18 items-center justify-between py-4">
              <Logo tone="dark" />
              <button
                type="button"
                onClick={closeMenu}
                aria-label="Fermer le menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ivory transition-colors hover:bg-white/10"
              >
                <X size={24} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
          </Container>

          <Container className="flex flex-1 flex-col justify-between pb-12 pt-8">
            <nav aria-label="Navigation mobile">
              <ul className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={closeMenu}
                      className="block border-b border-white/10 py-4 font-display text-2xl text-ivory transition-colors hover:text-champagne"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <Button
              href="#contact"
              variant="primary"
              onClick={closeMenu}
              className="mt-10 w-full"
            >
              Prendre rendez-vous
            </Button>
          </Container>
        </div>
      )}
    </header>
  );
}
