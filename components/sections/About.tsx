import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { about } from "@/lib/content";

export function About() {
  return (
    <Section id="a-propos" labelledBy="about-title" tone="surface">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>{about.eyebrow}</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2
                id="about-title"
                className="mt-6 font-display text-[clamp(2rem,4vw,3.1rem)] leading-[1.1] text-charcoal"
              >
                {about.title}
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal delay={0.1}>
              <p className="text-xl leading-relaxed text-charcoal">{about.lead}</p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-5 text-lg leading-relaxed text-mist">
                {about.body}
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-16 grid gap-px overflow-hidden rounded-xl border border-hairline bg-hairline sm:grid-cols-3">
            {about.pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.label}
                  className="flex h-full flex-col bg-canvas p-8"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-wash text-champagne-deep ring-1 ring-champagne-deep/15">
                    <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-xl text-charcoal">
                    {pillar.label}
                  </h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-mist">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
