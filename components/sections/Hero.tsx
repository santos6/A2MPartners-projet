import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Guilloche } from "@/components/ui/Guilloche";
import { hero } from "@/lib/content";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-ink text-cloud"
    >
      {/* Fond — signature guilloché + halo champagne + dégradé de fondu */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <Guilloche className="absolute left-1/2 top-1/2 h-[130%] w-[130%] -translate-x-1/2 -translate-y-1/2 opacity-[0.15]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_50%_18%,rgba(201,168,106,0.12),transparent_60%)]" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <Container>
        <div className="flex min-h-[90vh] flex-col justify-center pb-24 pt-36 lg:pt-44">
          <div className="max-w-3xl">
            <div className="rise">
              <Eyebrow tone="dark">{hero.eyebrow}</Eyebrow>
            </div>

            <h1
              id="hero-title"
              className="mt-7 font-display text-[clamp(2.75rem,6vw,4.75rem)] leading-[1.05] text-ivory"
            >
              <span className="rise block" style={{ animationDelay: "0.08s" }}>
                {hero.titleLine1}
              </span>
              <span
                className="rise block text-champagne"
                style={{ animationDelay: "0.18s" }}
              >
                {hero.titleLine2}
              </span>
            </h1>

            <p
              className="rise mt-7 max-w-xl text-lg leading-relaxed text-mist-dark"
              style={{ animationDelay: "0.3s" }}
            >
              {hero.subtitle}
            </p>

            <div
              className="rise mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
              style={{ animationDelay: "0.42s" }}
            >
              <Button href={hero.primaryCta.href} variant="primary">
                {hero.primaryCta.label}
                <ArrowRight
                  size={18}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover/btn:translate-x-0.5"
                />
              </Button>
              <a
                href={hero.secondaryCta.href}
                className="group/link inline-flex items-center gap-2 px-1 py-2 text-sm font-medium text-cloud transition-colors hover:text-champagne"
              >
                <span className="link-underline">{hero.secondaryCta.label}</span>
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover/link:translate-x-0.5"
                />
              </a>
            </div>
          </div>

          <div
            className="rise mt-16 border-t border-white/10 pt-8"
            style={{ animationDelay: "0.55s" }}
          >
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-mist-dark">
              {hero.trustLabel}
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
              {hero.sectors.map((sector) => (
                <li
                  key={sector}
                  className="text-sm font-medium text-cloud/70"
                >
                  {sector}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
