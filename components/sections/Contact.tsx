"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, ArrowRight, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { brand, contact } from "@/lib/content";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success";
type Errors = Partial<Record<"name" | "email" | "message", string>>;

const fieldClass =
  "w-full rounded-md border border-hairline bg-canvas px-4 py-3 text-charcoal placeholder:text-mist/70 transition-colors focus:border-champagne-deep focus:bg-surface focus-visible:outline-none";
const labelClass =
  "mb-2 block font-mono text-xs uppercase tracking-[0.14em] text-mist";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const next: Errors = {};
    if (!name) next.name = "Veuillez indiquer votre nom.";
    if (!email) next.email = "Veuillez indiquer votre email professionnel.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      next.email = "Cette adresse email semble invalide.";
    if (!message) next.message = "Décrivez en quelques mots votre besoin.";

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    // Soumission simulée côté client.
    // ⚠️ À brancher sur un Route Handler `app/api/contact/route.ts`
    //    relié à un service email (Resend, Formspree, etc.).
    setStatus("submitting");
    window.setTimeout(() => {
      setStatus("success");
      form.reset();
    }, 600);
  }

  return (
    <Section id="contact" labelledBy="contact-title" tone="wash">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Colonne information */}
          <div>
            <Eyebrow>{contact.eyebrow}</Eyebrow>
            <h2
              id="contact-title"
              className="mt-6 font-display text-[clamp(2rem,4vw,3.1rem)] leading-[1.1] text-charcoal"
            >
              {contact.title}
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-slate">
              {contact.lead}
            </p>

            <ul className="mt-10 space-y-5">
              <li>
                <a
                  href={`mailto:${brand.email}`}
                  className="group inline-flex items-center gap-3 text-slate transition-colors hover:text-champagne-deep"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface text-champagne-deep ring-1 ring-hairline">
                    <Mail size={18} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  {brand.email}
                </a>
              </li>
              <li className="flex items-center gap-3 text-slate">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface text-champagne-deep ring-1 ring-hairline">
                  <Phone size={18} strokeWidth={1.5} aria-hidden="true" />
                </span>
                {brand.phone}
              </li>
              <li className="flex items-center gap-3 text-slate">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface text-champagne-deep ring-1 ring-hairline">
                  <MapPin size={18} strokeWidth={1.5} aria-hidden="true" />
                </span>
                {brand.address}
              </li>
            </ul>
          </div>

          {/* Colonne formulaire */}
          <div className="rounded-2xl border border-hairline bg-surface p-6 shadow-[0_28px_70px_-44px_rgba(27,30,36,0.3)] sm:p-8">
            {status === "success" ? (
              <div
                role="status"
                aria-live="polite"
                className="flex h-full min-h-[20rem] flex-col items-center justify-center text-center"
              >
                <CheckCircle2
                  size={48}
                  strokeWidth={1.25}
                  aria-hidden="true"
                  className="text-champagne-deep"
                />
                <h3 className="mt-5 font-display text-2xl text-charcoal">
                  Message envoyé.
                </h3>
                <p className="mt-3 max-w-sm text-mist">
                  Merci de votre confiance. Nos équipes reviennent vers vous sous
                  48 heures ouvrées.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="link-underline mt-6 text-sm font-medium text-champagne-deep"
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className={labelClass}>
                      Nom complet
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Jeanne Dupont"
                      aria-required="true"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      className={cn(fieldClass, errors.name && "border-red-500")}
                    />
                    {errors.name && (
                      <p id="name-error" className="mt-2 text-sm text-red-600">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className={labelClass}>
                      Email professionnel
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="jeanne@entreprise.com"
                      aria-required="true"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      className={cn(fieldClass, errors.email && "border-red-500")}
                    />
                    {errors.email && (
                      <p id="email-error" className="mt-2 text-sm text-red-600">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="company" className={labelClass}>
                      Société
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      placeholder="Nom de votre organisation"
                      className={fieldClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className={labelClass}>
                      Sujet
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      defaultValue={contact.subjects[0]}
                      className={fieldClass}
                    >
                      {contact.subjects.map((subject) => (
                        <option
                          key={subject}
                          value={subject}
                          className="bg-surface text-charcoal"
                        >
                          {subject}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-5">
                  <label htmlFor="message" className={labelClass}>
                    Votre besoin
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Décrivez votre contexte et vos enjeux…"
                    aria-required="true"
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    className={cn(
                      fieldClass,
                      "resize-y",
                      errors.message && "border-red-500",
                    )}
                  />
                  {errors.message && (
                    <p id="message-error" className="mt-2 text-sm text-red-600">
                      {errors.message}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  disabled={status === "submitting"}
                  className="mt-6 w-full sm:w-auto"
                >
                  {status === "submitting" ? "Envoi en cours…" : "Envoyer le message"}
                  <ArrowRight
                    size={18}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover/btn:translate-x-0.5"
                  />
                </Button>

                <p className="mt-4 text-xs leading-relaxed text-mist">
                  En envoyant ce formulaire, vous acceptez d’être recontacté par
                  A2M Partners. Vos données restent strictement confidentielles.
                </p>
              </form>
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
}
