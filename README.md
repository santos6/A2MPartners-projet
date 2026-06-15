# A2M Partners — Site vitrine premium

Site corporate haut de gamme du cabinet **A2M Partners** : conseil & stratégie,
leadership, intelligence artificielle, cybersécurité et blockchain.

Direction artistique **« Encre & Champagne »** (bleu nuit profond + accent doré),
signature visuelle **guilloché** (gravure de sécurité = pont entre prestige du
conseil et confiance numérique).

## Stack

- **Next.js 15** (App Router) · **React 19** · **TypeScript**
- **Tailwind CSS v4** (tokens via `@theme` dans `app/globals.css`)
- **Framer Motion** — révélations discrètes au scroll, compteurs
- **lucide-react** — icônes
- Polices **auto-hébergées** (aucun appel réseau au build) :
  - Titrage : **Fraunces Variable** (`@fontsource-variable/fraunces`)
  - Corps / UI : **Geist Sans** · Données / labels : **Geist Mono** (`geist`)

## Mise en route

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de production
npm run start    # sert le build de production
```

## Structure

```
app/
  layout.tsx     # polices, metadata SEO/OpenGraph, <html lang="fr">, skip-link
  page.tsx       # assemble les sections
  globals.css    # design system : tokens, guilloché, animations, reduced-motion
  icon.svg       # favicon (sceau A2M)
components/
  layout/        # Header (nav + menu mobile accessible), Footer
  sections/      # Hero, About, Services, Differentiation, Method, Proof, Contact
  ui/            # Container, Section, Eyebrow, Button, Reveal, Logo,
                 # Guilloche, ServiceCard, StatCounter
lib/
  content.ts     # ★ TOUT le contenu éditorial centralisé
  utils.ts       # helper cn()
```

## Contenu à personnaliser

Tout le texte vit dans **`lib/content.ts`**. Les éléments suivants sont des
**placeholders crédibles à remplacer** par les données réelles (repérés par `⚠️`) :

- `brand` — email, téléphone, adresse, LinkedIn
- `proof.stats` — chiffres clés (missions, secteurs, etc.)
- `proof.testimonials` — témoignages clients

## Brancher le formulaire de contact

Le formulaire (`components/sections/Contact.tsx`) valide les champs côté client et
simule l'envoi. Pour le rendre fonctionnel, créer un Route Handler
`app/api/contact/route.ts` relié à un service email (ex. **Resend**, **Formspree**)
et appeler `fetch("/api/contact", …)` à la place du `setTimeout` de simulation.

## Accessibilité & performance

- HTML sémantique, landmarks, `lang="fr"`, skip-link, focus visibles (champagne)
- Contrastes AA (champagne foncé pour le texte sur fond clair)
- Menu mobile : piège à focus + touche Échap + verrouillage du scroll
- Formulaire : labels liés, `aria-invalid`, messages d'erreur, statut `aria-live`
- `prefers-reduced-motion` : toutes les animations sont neutralisées
- Page d'accueil **statique** (SSG), polices auto-hébergées (zéro CLS)

---

© A2M Partners — Le conseil de direction, augmenté par la technologie de confiance.
