import { Quote } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { StatCounter } from "@/components/ui/StatCounter";
import { proof } from "@/lib/content";

export function Proof() {
  return (
    <Section id="resultats" labelledBy="proof-title" tone="surface">
      <Container>
        <div className="max-w-2xl">
          <Reveal>
            <Eyebrow>{proof.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2
              id="proof-title"
              className="mt-6 font-display text-[clamp(2rem,4vw,3.1rem)] leading-[1.1] text-charcoal"
            >
              {proof.title}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-lg leading-relaxed text-mist">
              {proof.lead}
            </p>
          </Reveal>
        </div>

        {/* Statistiques */}
        <Reveal delay={0.1}>
          <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-hairline bg-hairline md:grid-cols-4">
            {proof.stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-canvas px-6 py-10 text-center"
              >
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block font-display text-[clamp(2.5rem,5vw,3.5rem)] leading-none text-charcoal">
                    <StatCounter
                      value={stat.value}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                    />
                  </span>
                  <span className="mt-3 block font-mono text-xs uppercase tracking-[0.14em] text-mist">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* Témoignages */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {proof.testimonials.map((testimonial, i) => (
            <Reveal key={testimonial.author} delay={i * 0.08} className="h-full">
              <figure className="flex h-full flex-col rounded-xl border border-hairline bg-paper p-8">
                <Quote
                  size={28}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="text-champagne-deep"
                />
                <blockquote className="mt-5 flex-1 font-display text-lg leading-relaxed text-charcoal">
                  « {testimonial.quote} »
                </blockquote>
                <figcaption className="mt-6 border-t border-hairline pt-5">
                  <div className="font-medium text-charcoal">
                    {testimonial.author}
                  </div>
                  <div className="text-sm text-mist">{testimonial.role}</div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
