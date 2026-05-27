# Design Spec: Global Refriauto
> Synthesis of **Tesla** (showroom restraint, dark hero, photo-led) + **Stripe** (structured cards, technical depth, conversion clarity)
> Tailored to: Auto AC repair specialist — premium-accesible, Dominican Spanish, blue palette
> Stack: Next.js + Tailwind + shadcn/ui
> Date: 2026-05-27

---

## 1. Design Philosophy

Refriauto's site mixes two opposing principles into one coherent experience:

- **Tesla layer** — the *emotional* surface: full-viewport dark hero with real workshop footage, near-zero UI chrome, photography as the entire emotional payload. Whitespace as luxury signal. Cool, confident, automotive.
- **Stripe layer** — the *technical* surface: tightly-padded cards for services and case studies, hairline-bordered service cards on a near-white canvas, tabular figures for service metrics (presión PSI, tiempo, precio), the Diagnóstico → Causa → Solución → Resultado flow rendered as structured panels.

The user enters through Tesla (emotional pull, "este taller se ve serio") and stays for Stripe (technical authority, "saben lo que hacen, y puedo reservar en 2 clicks"). The reservation block is the *closing*: Stripe-clean form on dark surface, Tesla-direct CTA.

---

## 2. Color Tokens (Final)

### Brand
| Token | Hex | Usage |
|---|---|---|
| `brand-navy` | `#1B3C5E` | Logo color · headline emphasis on light · button-on-dark fill · footer band |
| `brand-steel` | `#3D7AB3` | Mid-tone blue · link emphasis · service-card hover border |
| `brand-frost` | `#A8D0E6` | **Primary CTA accent** ("Reservar chequeo") · iconography for "cool/air" · gradient stops |

### Surface
| Token | Hex | Usage |
|---|---|---|
| `surface-canvas` | `#FFFFFF` | Page default · card fill |
| `surface-soft` | `#F4F7FB` | Service-band offset · subtle section separation (Stripe canvas-soft tinted cooler/blue) |
| `surface-dark` | `#0F1419` | Hero background · booking band · dark mode |
| `surface-dark-elev` | `#1A1F25` | Cards on dark · dashboard mockups · footer |
| `hairline` | `#E3E8EE` | 1px borders on light cards (lifted from Stripe) |
| `hairline-dark` | `#243038` | 1px borders on dark cards |

### Text
| Token | Hex | Usage |
|---|---|---|
| `ink-primary` | `#0B1220` | Body text on light (slightly warmer than pure black) |
| `ink-secondary` | `#3A4759` | Secondary text |
| `ink-mute` | `#6B7A8F` | Captions, helper text, labels |
| `ink-on-dark` | `#FFFFFF` | Text on dark surfaces |
| `ink-on-dark-mute` | `#A8B5C6` | Muted text on dark |

### Accent (sparse)
| Token | Hex | Usage |
|---|---|---|
| `accent-cool` | `#A8D0E6` | Frost — primary CTA · "AC working" success state |
| `accent-warm` | `#F5C84B` | One-time accent for urgency callouts ("temporada caliente — el taller se llena") · sparingly |

**Discipline rule (Tesla):** primary CTA color appears only on the reservation button. Service-list buttons and nav links use ink colors with subtle blue hovers — not frost.

---

## 3. Typography

### Family
- **Display + UI:** `Inter Variable` (Google Fonts) — geometric sans, modern, technical. Tesla-style restraint at headings.
- **Monospace:** `Geist Mono` (or `JetBrains Mono`) — for technical labels: "PRESIÓN: 32 PSI", "TIEMPO: 2H", shortcodes, case-study eyebrows.

Apply `font-feature-settings: "ss01", "cv11"` globally on Inter for a more humanist `a` and clean numerals.

### Hierarchy

| Role | Size | Weight | Line | Tracking | Use |
|---|---|---|---|---|---|
| `display-hero` | 64px → 88px (clamp) | 700 | 1.05 | -0.02em | Hero headline ("Aire frío. Sin esperas.") |
| `display-xl` | 48px | 700 | 1.1 | -0.02em | Section opener |
| `display-lg` | 36px | 600 | 1.15 | -0.015em | Service card title · case-study title |
| `heading-md` | 24px | 600 | 1.25 | -0.01em | Subsection heading |
| `heading-sm` | 18px | 600 | 1.4 | 0 | Card title |
| `body-lg` | 18px | 400 | 1.5 | 0 | Hero subtitle · lead paragraphs |
| `body-md` | 16px | 400 | 1.55 | 0 | Default body |
| `body-sm` | 14px | 400 | 1.5 | 0 | Helper text |
| `eyebrow-mono` | 13px | 500 | 1.2 | 0.08em | Mono uppercase label ("DIAGNÓSTICO", "01 / 04") |
| `button` | 16px | 600 | 1 | 0 | CTA label |
| `tabular` | 15px | 500 | 1.4 | 0 | Numbers (precios, PSI, tiempos) — apply `tnum` |

### Principles
- **Bold display (NOT Stripe-thin).** Refriauto is a workshop — confidence reads as weight, not air. Display tiers at 600-700, not 300.
- **Negative tracking on display only.** -0.02em for hero, scaling to 0 by 18px.
- **Tabular figures for numbers.** Prices, PSI readings, hours, dates — all `font-variant-numeric: tabular-nums`.
- **Mono eyebrows** are the brand's technical signal — every case-study section, every step in the Diagnóstico→Resultado flow opens with a mono uppercase label.

---

## 4. Spacing & Layout

### Base
- **Unit:** 4px. Tokens: 4, 8, 12, 16, 20, 24, 32, 48, 64, 96, 128.
- **Section padding (vertical):** 96px desktop / 64px tablet / 48px mobile.
- **Card internal padding:** 32px (Stripe-standard).
- **Container max-width:** 1200px (Stripe-standard, not Tesla's edge-bleed for non-hero sections).

### Grid
- **Hero:** edge-to-edge, 100vh (Tesla).
- **Services:** 3-up grid desktop → 2-up tablet → 1-up mobile. 24px gap.
- **Gallery (the 5 IG posts):** asymmetric grid — viral reel (28k likes) takes 2 columns, others 1 column each. Custom layout, NOT a generic carousel.
- **Case study (Porsche):** dedicated section with 12-col grid — image-mosaic on left (6 col), text breakdown on right (6 col).
- **Reservation:** single-column centered, max 640px form width on dark band.

### Whitespace
Generous on hero (Tesla). Tighter on technical sections (Stripe). The shift from "loose hero → dense services → loose gallery → dense booking" creates rhythm.

---

## 5. Components

### Buttons

| Variant | Style |
|---|---|
| **`button-primary`** (Reserve) | bg `accent-cool` (`#A8D0E6`) · text `ink-primary` (`#0B1220`) · radius 4px · padding 14px 28px · weight 600 · transition 0.33s · hover: bg darkens 6%, subtle scale 1.01 |
| **`button-secondary-dark`** | bg transparent · text `ink-on-dark` · 1px solid `ink-on-dark` · radius 4px · same padding · used on dark hero |
| **`button-secondary-light`** | bg `surface-canvas` · text `brand-navy` · 1px solid `hairline` · radius 4px |
| **`button-ghost-link`** | text `brand-steel` · underline on hover · used for "ver más" / "ver caso completo" |
| **`button-whatsapp`** | bg `#25D366` (whatsapp green, one-time exception) · text white · radius 4px · used only in contact section |

**Tesla rule applied:** 4px radius across the board (NOT Stripe pill). Tesla's technical sharpness > Stripe's transactional softness — this is a workshop, not a payment processor.

### Cards

**`service-card`** (light surface, Stripe-style)
- bg `surface-canvas` · 1px `hairline` · radius 12px · padding 32px
- Mono eyebrow on top (`eyebrow-mono`) → display-lg title → body-md description → ghost link "ver detalles"
- Hover: border shifts to `brand-steel`, subtle Level 1 shadow

**`case-study-card`** (Porsche Cayenne — featured)
- bg `surface-soft` · radius 16px · padding 48px
- Layout: image mosaic 6 col + structured text 6 col
- Inside text: 4 sub-cards stacked vertically, each with mono eyebrow (DIAGNÓSTICO / CAUSA / SOLUCIÓN / RESULTADO) and body
- 1px hairline separators between sub-blocks

**`gallery-tile`** (IG posts)
- bg dark (`surface-dark-elev`) · radius 12px · overflow hidden
- 16:9 image/video poster with play indicator if reel
- Caption snippet at bottom with mono eyebrow "REEL · 28K LIKES"
- Click → opens lightbox modal with full video

**`booking-card`** (the form container)
- bg `surface-dark-elev` · radius 16px · padding 48px · 1px `hairline-dark`
- Sits inside dark booking band
- Form inside: stacked fields with `hairline-dark` borders, focus border = `brand-frost`

### Inputs

- bg `surface-canvas` (or `surface-dark-elev` on dark band)
- text `ink-primary` (or `ink-on-dark`)
- 1px `hairline` (or `hairline-dark`) · radius 8px · padding 12px 16px
- Focus: border `brand-steel` (or `brand-frost` on dark) · subtle 2px ring

### Navigation

- **Desktop:** logo left · 4-5 nav links center (`Servicios`, `Casos`, `Galería`, `Contacto`) · WhatsApp + primary "Reservar" CTA on right
- **Background:** transparent over hero, transitions to `surface-canvas` on scroll (Tesla frosted-glass on scroll, but with simpler opaque white for non-hero sections)
- **Mobile:** hamburger drawer (right slide-in, dark `surface-dark` panel)
- No shadow under nav — hairline `hairline` 1px border-bottom on scroll instead

### Hero

- Full-viewport (`100vh`, min 600px)
- Background: dark `surface-dark` overlay (60% opacity) over **muted background video loop** of the workshop (use one of the reel covers as poster, or the viral reel's first 8 seconds muted/looped). If no video, static photo from `DYXPj5hGvUG.jpg` (presenter + workshop).
- Content: centered or left-aligned
  - Mono eyebrow: `TALLER ESPECIALIZADO · AIRE ACONDICIONADO AUTOMOTRIZ`
  - Display-hero: `Aire frío. Sin esperas.` (or similar — final copy to confirm with client)
  - Body-lg subtitle (1 line, max 65 chars)
  - 2 CTAs: primary `Reservar chequeo` (frost) + secondary `Ver casos` (outline)
- Trust strip at bottom of hero: "Servimos desde guaguas hasta Porsche · +X años · República Dominicana"

### Booking Section

- Dark band (`surface-dark`), 96px vertical padding
- Heading on left ("Reserva tu chequeo en 2 minutos") + body explaining what happens after submit
- `booking-card` on right with Cal.com/Calendly iframe embed (dummy for now)
- Below the embed: small WhatsApp fallback link ("¿Prefieres por WhatsApp? Escríbenos.")

### Footer

- `surface-dark` · padding 64px 24px
- 4 columns: brand block (logo + tagline) · servicios · contacto · síguenos
- Bottom row: copyright + small print
- Single `brand-frost` link color throughout

---

## 6. Page Structure (single-page scrollable)

```
┌─ Hero (100vh, dark, video bg)
│   └─ logo nav + presenter footage + dual CTA
├─ Trust strip (logos / phrases — clientes notables)
├─ Servicios (3-up grid on surface-canvas)
├─ Caso destacado: Porsche Cayenne (12-col mosaic + structured breakdown)
├─ Galería (5 IG reels — asymmetric grid, viral one featured)
├─ Reserva (dark band + form/embed)
├─ Contacto (location, WhatsApp, hours)
└─ Footer (dark)
```

---

## 7. Motion

- **Universal timing:** `0.33s cubic-bezier(0.5, 0, 0, 0.75)` (Tesla's signature easing).
- **Hover states:** color transitions only on buttons and links — NO scale/translate transforms (Tesla rule).
- **Section reveals:** subtle fade + 8px upward translate on scroll-into-view (intersection observer). Stagger 80ms between adjacent elements.
- **Hero video:** auto-play, muted, loop. Fallback to static poster on mobile to save data.
- **Nav scroll transition:** background opacity 0 → 1 over 200ms when scrolled past 100px.

---

## 8. Do's & Don'ts

### Do
- Let workshop footage carry the hero — the actual taller is the product visual.
- Use frost blue ONLY for the primary "Reservar" CTA (Tesla discipline).
- Render service prices and PSI/numeric data with tabular nums + mono labels.
- Keep the Porsche case study as a featured block — it's the strongest sales asset on the brand.
- Match Spanish dominicano voice from captions ("guagua", "los mejores", emojis where natural).
- Use mono uppercase eyebrows on every section opener (DIAGNÓSTICO, CASOS, RESERVA).

### Don't
- Don't use thin display weights — Refriauto is a workshop, not a fintech.
- Don't introduce orange/red/green outside the documented accent uses (warm only for urgency callout, WhatsApp green only on its button).
- Don't use pill buttons — 4px radius across the board.
- Don't pad sections to 64px+ on mobile — feels lazy. Cap at 48px mobile.
- Don't fake testimonials — if no real ones exist yet, skip the section entirely.
- Don't make the gallery a generic 4-up grid — the viral reel deserves its own emphasis.

---

## 9. Responsive Behavior

| Breakpoint | Behavior |
|---|---|
| `<640px` | Hero `min-h: 92vh` · display-hero clamps to 48px · CTAs stack · nav drawer · services 1-up · case study image+text stack · gallery 1-up (viral still featured taller) · booking form full-width |
| `640-1024px` | Hero stays 100vh · display-hero ~64px · CTAs side-by-side · services 2-up · case study image left / text right (still 6/6) · gallery 2-up |
| `>1024px` | Full spec as documented |

---

## 10. Notes for ui-ux-pro-max

- Build as **single-page Next.js** (`app/page.tsx`) — no need for multi-route. All anchors with smooth scroll.
- Use **shadcn/ui** for: Button, Input, Form, Sheet (mobile drawer nav), Dialog (gallery lightbox).
- Hero video: use `<video>` with `playsinline` + `muted` + `autoplay` + `loop`. Source from `uploads/instagram/DYXPj5hGvUG.mp4` (viral reel) with first ~10s as the loop — re-encode if needed for web.
- Logo placeholder: render `uploads/logo/profile_pic.jpg` upscaled with a soft mask while we wait for the high-res file. Add a TODO comment.
- Calendar embed: insert a Cal.com placeholder `<iframe src="https://cal.com/example" />` with a comment to replace.
- Booking form fallback (in case Cal.com embed is the only path): native form with fields `nombre, teléfono, marca + modelo + año del vehículo, fecha preferida, hora preferida, síntoma del AC` posting to a placeholder action.
- Currency/numerics: ensure `font-variant-numeric: tabular-nums` on every `<span>` rendering numbers.
- Accessibility: ensure dark text on dark hero meets WCAG AA contrast — primary CTA must be reachable by keyboard, focus ring visible (2px `brand-frost` outline).
- Open Graph: prepare `og:image` from the viral reel poster + logo overlay.

---

## 11. Open Items (to confirm before final build)

- [ ] High-res logo (vectorial preferable)
- [ ] Teléfono / WhatsApp / dirección / horario
- [ ] Lista final de servicios (¿con precios o "desde"?)
- [ ] Texto final del hero headline
- [ ] Cuenta real de Cal.com/Calendly o seguimos con dummy
- [ ] ¿Multi-idioma? (asumimos solo español dominicano por ahora)
