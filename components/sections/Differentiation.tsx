import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Guilloche } from "@/components/ui/Guilloche";
import { differentiation } from "@/lib/content";

export function Differentiation() {
  return (
    <Section labelledBy="diff-title" tone="ink" className="isolate overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06]"
        aria-hidden="true"
      >
        <Guilloche className="absolute -right-1/4 top-1/2 h-[140%] w-[80%] -translate-y-1/2" />
      </div>

      <Container>
        <div className="relative max-w-2xl">
          <Reveal>
            <Eyebrow tone="dark">{differentiation.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2
              id="diff-title"
              className="mt-6 font-display text-[clamp(2rem,4vw,3.1rem)] leading-[1.1] text-ivory"
            >
              {differentiation.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-lg leading-relaxed text-mist-dark">
              {differentiation.lead}
            </p>
          </Reveal>
        </div>

        <div className="relative mt-14 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-4">
          {differentiation.items.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={i * 0.08}>
                <div className="flex h-full flex-col border-t border-white/15 pt-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-white/[0.06] text-champagne ring-1 ring-white/10">
                    <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-xl text-ivory">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-mist-dark">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
