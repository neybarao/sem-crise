# Sem Crise - Website Implementation

A fully-built Next.js website for **Sem Crise**, a crisis communications consultancy. This project implements the high-fidelity design system from `design_handoff/` using React, TypeScript, and Tailwind CSS.

## Quick Start

### Prerequisites
- Node.js 18+ and npm 9+

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```
Visit `http://localhost:3000` in your browser.

### Production Build
```bash
npm run build
npm start
```

### Linting
```bash
npm run lint
```

---

## Project Structure

```
/Users/neybarao/Local Sites/sem-crise/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout with fonts and metadata
│   ├── page.tsx                 # Homepage (main entry point)
│   └── globals.css              # Global styles (Tailwind)
├── src/
│   ├── components/              # React components
│   │   ├── Button.tsx           # Primary & ghost button variants
│   │   ├── Card.tsx             # Interactive card component
│   │   ├── Badge.tsx            # Tag/badge variants (entrada, essencial, premium)
│   │   ├── Input.tsx            # Form input field
│   │   ├── Logo.tsx             # Logo with SVG motif
│   │   ├── Nav.tsx              # Fixed navigation (scroll-aware)
│   │   ├── Hero.tsx             # Hero + shortcuts by crisis moment
│   │   ├── HeroPhoto.tsx        # Hero photo with gentle zoom on scroll
│   │   ├── PillLink.tsx         # Arrow pill, the site's main button
│   │   ├── Metodo.tsx           # 3-step methodology section
│   │   ├── Produtos.tsx         # Product/service cards with pricing
│   │   ├── Isca.tsx             # Lead magnet (free resources)
│   │   ├── Principio.tsx        # Brand principle statement
│   │   ├── EmailForm.tsx        # Shared email form (validation, sending, success, failure)
│   │   ├── Reveal.tsx           # Scroll entrance (400ms, once)
│   │   ├── Newsletter.tsx       # Email subscription form
│   │   ├── Footer.tsx           # Footer with links
│   │   └── index.ts             # Component exports
│   └── lib/
│       ├── fonts.ts             # Local font configuration
│       └── site.ts              # Contact email, form endpoint, nav links
├── public/
│   └── fonts/                   # Variable fonts (sources in design_handoff/fonts)
│       ├── Lora-VariableFont_wght.woff2
│       ├── Lora-Italic-VariableFont_wght.woff2
│       ├── Geist-VariableFont_wght.woff2
│       ├── JetBrainsMono-VariableFont_wght.ttf
│       └── JetBrainsMono-Italic-VariableFont_wght.ttf
├── design_handoff/              # Original design reference
│   ├── site/index.html          # Full prototype
│   ├── preview/                 # Component examples
│   ├── assets/                  # Logo files
│   ├── fonts/                   # Font sources
│   ├── colors_and_type.css      # Design tokens
│   ├── brand_guidelines.md      # Brand voice & rules
│   └── README.md                # Implementation guide
├── tailwind.config.js           # Tailwind configuration with design tokens
├── tsconfig.json                # TypeScript configuration
├── next.config.js               # Next.js configuration
├── postcss.config.js            # PostCSS configuration
├── package.json                 # Dependencies and scripts
├── .eslintrc.json               # ESLint configuration
├── .gitignore                   # Git ignore rules
├── CLAUDE.md                    # Claude Code guidance
└── README.md                    # This file
```

---

## Design System

### Colors
All colors are defined as Tailwind CSS custom utilities:

| Token | Value | Usage |
|-------|-------|-------|
| `navy` | `#0F1B2D` | Primary dark background |
| `off-white` | `#F4F1EA` | Primary light background & text on dark |
| `creme` | `#EEE8DE` | Secondary light background |
| `grafite` | `#0C0C0A` | Text on light backgrounds |
| `laranja` | `#EB3F00` | Accent & CTAs |
| `laranja-hover` | `#C93500` | Hover state for orange |
| `mostarda` | `#E8AD3B` | Secondary accent |
| `dark-footer` | `#080F1A` | Footer background |

### Typography
- **Display:** Lora (serif) — Headlines, quotes, prices, numbers
- **Body:** Geist (sans-serif) — Body text, UI labels, navigation
- **Mono:** JetBrains Mono — Technical content

Font sizes use `clamp()` for fluid scaling:
- Hero H1: `clamp(48px, 6.5vw, 88px)`

### Spacing
Base unit: 4px
Scale: 1 (4px) → 2 (8px) → 3 (12px) → 4 (16px) → 6 (24px) → ... → 26 (104px)

### Animations
- Default duration: 250ms
- Default easing: `cubic-bezier(0.25, 0, 0.1, 1)` (smooth)
- Button active state: `scale(0.97)`

---

## Components

### Button
```tsx
import { Button } from '@/src/components';

<Button variant="primary" size="md">Solicitar proposta</Button>
<Button variant="ghost">Ver metodologia</Button>
```
**Variants:** `primary` (orange) | `ghost` (bordered)
**Sizes:** `sm` | `md` | `lg`

### Card
```tsx
<Card interactive>Content</Card>
```
**Props:** `interactive` (hover effects)

### Badge
```tsx
<Badge variant="entrada">Entrada</Badge>
<Badge variant="essencial">Essencial</Badge>
<Badge variant="premium">Premium</Badge>
```

### Input
```tsx
<Input
  type="email"
  placeholder="seu@email.com"
  variant="light"
  label="Email"
/>
```

### Logo
```tsx
<Logo size="md" variant="light" showText={true} />
```
**Sizes:** `sm` | `md` | `lg`
**Variants:** `light` | `dark`

---

## Sections & Features

The site uses a black and white visual language (December 2026) that replaces the navy and orange
palette in `design_handoff/`. The current tokens are at the top of `app/globals.css`.

### 1. Navigation
- Fixed header (68px height)
- Transparent at top, opaque on scroll (40px threshold)
- Backdrop blur effect when scrolled
- Smooth navigation to sections

### 2. Hero
- Full viewport height
- Rounded photo panel with a notch at the base for the shortcuts
- Shortcuts by moment: prepare, crisis started, worst is over
- Two CTA buttons
- Responsive typography with `clamp()`

### 3. Método (Method)
- 2-column layout (text + steps)
- 3 phase cards, with the decisive one in black
- Light background

### 4. Produtos (Products)
- 3-column grid of service cards
- Grouped by need, with price and one action per product
- Premium card spans 2 columns
- Interactive hover effects

### 5. Isca (Lead Magnet)
- Email capture form
- 4 free resources preview
- Confirmation only after the endpoint accepts the email

### 6. Princípio
- Brand principle in large type

### 7. Newsletter
- Email subscription form
- Centered layout
- Confirmation message

### 8. Footer
- Logo and branding
- Footer navigation links
- Copyright notice

---

## Adding Features

### Email Integration (Isca & Newsletter)
Both forms use `EmailForm.tsx`, which sends `POST { email, lista }` as JSON to
`NEXT_PUBLIC_LEAD_ENDPOINT` (`lista` is `materiais` or `newsletter`).

The site is a static export, so the endpoint must be public and accept requests from
`semcrise.com.br` (CORS). Never put a MailerLite or Brevo API key in a `NEXT_PUBLIC_`
variable: it would be visible to every visitor. Keep the key in a small serverless function.

While the variable is empty, the form says the sign-up failed and shows the contact email.

### SEO and guides
- `src/lib/seo.ts` builds page metadata and JSON-LD. The brand is anonymous: never add founder or team data.
- To add a guide: add an entry to `src/lib/guides.ts`, write the content in `src/guides/`, and map it in
  `app/guias/[slug]/page.tsx`. The guide list and `sitemap.xml` update on their own.
- `Product` structured data appears only for products with `checkoutUrl`.

### Product Checkout Integration
In `Produtos.tsx`, set `checkoutUrl` on a product. The button changes from an email request to "Comprar".

---

## Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

Environment variables:
```env
NEXT_PUBLIC_LEAD_ENDPOINT=https://...
NEXT_PUBLIC_GA_ID=your_ga_id
```

### Other Platforms
- **Netlify:** Works with static export or serverless functions
- **AWS Amplify:** Native Next.js support
- **Docker:** Create `Dockerfile` and deploy to any container registry

---

## Performance

- **Bundle size:** ~105 KB (First Load JS)
- **Static generation:** All pages pre-rendered at build time
- **Optimized fonts:** Variable fonts reduce font files by 60%
- **Image optimization:** Ready for `next/image` integration

---

## Accessibility

- Semantic HTML structure
- ARIA labels on interactive elements
- Visible focus outline
- Keyboard navigation support
- Sufficient color contrast (WCAG AA)

---

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

---

## Environment Variables

`.env.local` (optional):
```env
NEXT_PUBLIC_SITE_URL=https://semcrise.com.br
NEXT_PUBLIC_ANALYTICS_ID=
NEXT_PUBLIC_LEAD_ENDPOINT=
```

---

## Troubleshooting

### Fonts not loading
- Ensure fonts are in `public/fonts/` (already included)
- Check browser DevTools → Network tab for font requests

### Build errors
```bash
npm run build
```
Check for TypeScript errors: `npm run lint`

### Slow dev server
Clear cache and node_modules:
```bash
rm -rf node_modules .next package-lock.json
npm install
```

---

## Next Steps

1. **Email integration:** Connect MailerLite or Brevo API
2. **Analytics:** Add Google Analytics 4 and Meta Pixel
3. **Domain:** Register `semcrise.com.br` and point DNS
4. **CMS (optional):** Add Contentful or Sanity for dynamic content
5. **Testing:** Add Playwright or Cypress for end-to-end tests
6. **Monitoring:** Set up Sentry for error tracking

---

## References

- **Design System:** See `design_handoff/README.md` and `design_handoff/brand_guidelines.md`
- **Component Examples:** Open `design_handoff/preview/*.html` in browser
- **Full Prototype:** Open `design_handoff/site/index.html` for reference

---

## Support

For questions about the codebase, refer to:
- `CLAUDE.md` — Claude Code guidance
- `design_handoff/README.md` — Implementation specifications
- TypeScript types in component files for API documentation

---

**Status:** ✅ Ready for development and integration
**Last Updated:** 2026-04-24
