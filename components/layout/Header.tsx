"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { brand, navLinks } from "@/lib/content";
import { cn } from "@/lib/utils";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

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

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-500",
          scrolled
            ? "border-b border-hairline bg-canvas/85 backdrop-blur-md"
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
              <Logo />
            </a>

            {/* Navigation bureau */}
            <nav aria-label="Navigation principale" className="hidden lg:block">
              <ul className="flex items-center gap-9">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="link-underline text-sm font-medium text-slate/80 transition-colors hover:text-charcoal"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="hidden lg:block">
              <Button href="#contact" variant="primary">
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
              className="inline-flex h-11 w-11 items-center justify-center rounded-md text-charcoal transition-colors hover:bg-charcoal/5 lg:hidden"
            >
              <Menu size={24} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>

      {/*
        Tiroir mobile — rendu HORS du <header> : un parent avec backdrop-filter
        deviendrait le bloc conteneur des éléments `position: fixed`, ce qui
        empêchait le panneau de couvrir tout l'écran une fois scrollé.
      */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="menu-mobile"
            id="menu-mobile"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navigation"
            initial={{ opacity: 0, y: reduce ? 0 : -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : -8 }}
            transition={{ duration: reduce ? 0 : 0.3, ease: EASE }}
            className="fixed inset-0 z-50 flex flex-col overflow-y-auto overscroll-contain bg-canvas text-charcoal lg:hidden"
          >
            {/* Halo champagne discret en fond */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_45%_at_50%_0%,rgba(201,168,106,0.1),transparent_60%)]"
            />

            <Container>
              <div className="flex h-18 items-center justify-between py-4">
                <Logo />
                <button
                  type="button"
                  onClick={closeMenu}
                  aria-label="Fermer le menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-md text-charcoal transition-colors hover:bg-charcoal/5"
                >
                  <X size={24} strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
            </Container>

            <Container className="relative flex flex-1 flex-col pb-10 pt-4">
              <motion.nav
                aria-label="Navigation mobile"
                initial="hidden"
                animate="show"
                variants={{
                  show: {
                    transition: {
                      staggerChildren: reduce ? 0 : 0.06,
                      delayChildren: reduce ? 0 : 0.12,
                    },
                  },
                }}
              >
                <ul className="flex flex-col">
                  {navLinks.map((link, i) => (
                    <motion.li
                      key={link.href}
                      variants={{
                        hidden: { opacity: 0, y: reduce ? 0 : 18 },
                        show: {
                          opacity: 1,
                          y: 0,
                          transition: { duration: reduce ? 0 : 0.45, ease: EASE },
                        },
                      }}
                      className="border-b border-hairline"
                    >
                      <a
                        href={link.href}
                        onClick={closeMenu}
                        className="group flex items-center justify-between gap-4 py-5 hover:text-champagne-deep"
                      >
                        <span className="flex items-baseline gap-4">
                          <span className="font-mono text-xs text-champagne-deep">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className="font-display text-3xl text-charcoal transition-colors group-hover:text-champagne-deep">
                            {link.label}
                          </span>
                        </span>
                        <ArrowUpRight
                          size={22}
                          strokeWidth={1.5}
                          aria-hidden="true"
                          className="shrink-0 text-mist transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-champagne-deep"
                        />
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </motion.nav>

              <motion.div
                className="mt-10"
                initial={{ opacity: 0, y: reduce ? 0 : 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reduce ? 0 : 0.45,
                  delay: reduce ? 0 : 0.12 + navLinks.length * 0.06,
                  ease: EASE,
                }}
              >
                <Button
                  href="#contact"
                  variant="primary"
                  onClick={closeMenu}
                  className="w-full"
                >
                  Prendre rendez-vous
                </Button>
                <a
                  href={`mailto:${brand.email}`}
                  onClick={closeMenu}
                  className="mt-6 block text-center text-sm text-slate transition-colors hover:text-charcoal"
                >
                  {brand.email}
                </a>
              </motion.div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
