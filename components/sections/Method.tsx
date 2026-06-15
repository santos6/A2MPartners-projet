import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { method } from "@/lib/content";

export function Method() {
  return (
    <Section id="approche" labelledBy="method-title" tone="ink-deep">
      <Container>
        <div className="max-w-2xl">
          <Reveal>
            <Eyebrow tone="dark">{method.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2
              id="method-title"
              className="mt-6 font-display text-[clamp(2rem,4vw,3.1rem)] leading-[1.1] text-ivory"
            >
              {method.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-lg leading-relaxed text-mist-dark">
              {method.lead}
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <ol className="mt-16 grid gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {method.steps.map((step) => (
              <li key={step.index} className="relative">
                <div className="flex items-center gap-4">
                  <span className="font-mono text-sm font-medium tracking-[0.1em] text-champagne">
                    {step.index}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-px flex-1 bg-gradient-to-r from-champagne/40 to-white/5"
                  />
                </div>
                <h3 className="mt-6 font-display text-2xl text-ivory">
                  {step.title}
                </h3>
                <p className="mt-3 leading-relaxed text-mist-dark">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>
      </Container>
    </Section>
  );
}
