import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { services } from "@/lib/content";
import { cn } from "@/lib/utils";

// Hiérarchie intentionnelle : « Conseil & Stratégie » en carte phare (plus large),
// puis une grille équilibrée 2 + 3.
const spans: Record<string, string> = {
  "conseil-strategie": "sm:col-span-2 lg:col-span-3",
  leadership: "lg:col-span-3",
  ai: "lg:col-span-2",
  cybersecurite: "lg:col-span-2",
  blockchain: "lg:col-span-2",
};

export function Services() {
  return (
    <Section id="expertises" labelledBy="services-title" tone="canvas">
      <Container>
        <div className="max-w-2xl">
          <Reveal>
            <Eyebrow>Nos expertises</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2
              id="services-title"
              className="mt-6 font-display text-[clamp(2rem,4vw,3.1rem)] leading-[1.1] text-charcoal"
            >
              Cinq expertises, un seul niveau d’exigence.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-lg leading-relaxed text-mist">
              Du conseil de direction aux technologies les plus critiques, nos
              équipes interviennent là où les enjeux sont les plus élevés.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {services.map((service, i) => (
            <Reveal
              key={service.id}
              delay={i * 0.06}
              className={cn(spans[service.id], "h-full")}
            >
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
