import { Mail, MapPin, Linkedin, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { brand, services, footer } from "@/lib/content";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink-deep text-cloud">
      <Container>
        <div className="grid gap-12 py-16 sm:py-20 lg:grid-cols-12 lg:gap-8">
          {/* Marque */}
          <div className="lg:col-span-4">
            <Logo tone="dark" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-mist-dark">
              {brand.baseline}
            </p>
            <a
              href={brand.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-md border border-white/15 px-4 py-2 text-sm text-cloud transition-colors hover:border-champagne/50 hover:text-champagne"
            >
              <Linkedin size={16} strokeWidth={1.5} aria-hidden="true" />
              LinkedIn
            </a>
          </div>

          {/* Expertises */}
          <nav aria-label="Expertises" className="lg:col-span-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-champagne">
              Expertises
            </h2>
            <ul className="mt-5 space-y-3">
              {services.map((service) => (
                <li key={service.id}>
                  <a
                    href="#expertises"
                    className="text-sm text-mist-dark transition-colors hover:text-cloud"
                  >
                    {service.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Cabinet */}
          <nav aria-label="Le cabinet" className="lg:col-span-2">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-champagne">
              Cabinet
            </h2>
            <ul className="mt-5 space-y-3">
              {footer.cabinet.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-mist-dark transition-colors hover:text-cloud"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-champagne">
              Contact
            </h2>
            <ul className="mt-5 space-y-4 text-sm text-mist-dark">
              <li>
                <a
                  href={`mailto:${brand.email}`}
                  className="group inline-flex items-center gap-2.5 transition-colors hover:text-cloud"
                >
                  <Mail size={16} strokeWidth={1.5} aria-hidden="true" />
                  {brand.email}
                  <ArrowUpRight
                    size={14}
                    aria-hidden="true"
                    className="opacity-0 transition-opacity group-hover:opacity-100"
                  />
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin size={16} strokeWidth={1.5} aria-hidden="true" />
                {brand.address}
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-8 text-sm text-mist-dark sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {brand.name}. Tous droits réservés.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {footer.legal.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="transition-colors hover:text-cloud"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
