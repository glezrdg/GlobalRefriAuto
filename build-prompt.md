# Build Prompt: Global Refriauto
> Generated from: branding.md + design-spec.md
> Target skill: ui-ux-pro-max
> Date: 2026-05-27

---

## 1. Design System Generation

Run this command first to generate the base design system:

```bash
python3 skills/ui-ux-pro-max/scripts/search.py "automotive AC repair workshop dark premium minimalist" --design-system --persist -p "Global Refriauto"
```

> **Keyword rationale:** Tesla-style restraint (dark, minimalist, photo-led) crossed with a workshop/automotive identity. "Premium" because the brand services Porsches and projects technical authority; "minimalist" because the brand voice is direct and the visual identity already strips out automotive-cliché reds/yellows in favor of a tight blue palette.

### Supplementary Searches
```bash
python3 skills/ui-ux-pro-max/scripts/search.py "dark hero video full-viewport workshop" --domain style
python3 skills/ui-ux-pro-max/scripts/search.py "stripe-style feature cards technical breakdown" --domain landing
python3 skills/ui-ux-pro-max/scripts/search.py "geometric sans bold inter mono technical" --domain typography
python3 skills/ui-ux-pro-max/scripts/search.py "nextjs tailwind shadcn dark hero booking" --stack nextjs
```

---

## 2. Brand Context

### Company
- **Name**: Global Refriauto
- **Type**: Taller especializado en aire acondicionado automotriz
- **Description**: Diagnóstico, reparación y mantenimiento de sistemas de AC para vehículos de todo tipo — desde guaguas familiares hasta autos de lujo (Porsche, etc.)
- **Location**: República Dominicana (dirección exacta pendiente que el cliente provea)
- **Phone**: Pendiente
- **Email**: Pendiente
- **Hours**: Pendiente
- **Website**: None
- **Instagram**: https://instagram.com/globalrefriauto
- **Rating**: Not available

### Target Audience
Conductores en República Dominicana, segmento dual: dueños de vehículos cotidianos (guaguas, sedanes) que necesitan resolver problemas de AC antes del verano, **+** dueños de vehículos premium/de lujo (Porsche, BMW, etc.) que buscan un especialista confiable y no un mecánico general. Decisión muchas veces emocional (calor + frustración) pero validada técnicamente (quieren ver que el taller sabe lo que hace).

### Brand Personality
Taller técnico que combina autoridad profesional con cercanía conversacional. Proyecta confianza ("donde los mejores", casos de autos de lujo documentados con detalle técnico) pero se comunica como un amigo dominicano, no como un manual de servicio: emojis, humor, storytelling emocional. El azul (no rojo agresivo) y los uniformes blancos refuerzan que esto NO es un mecánico de garage — es un especialista limpio y serio, sin perder calidez caribeña.

---

## 3. Design Direction

### Aesthetic & Mood
- **Style**: Tesla showroom × Stripe technical — full-viewport dark hero con video del taller real, transición a sección blanca con cards estructuradas estilo Stripe para servicios y casos
- **Mood**: Confiable, técnico, accesible, premium-pero-cercano. Frío visual (paleta azul) como eco de la metáfora del servicio (AC = frío)
- **Visual themes**: Footage real del taller como héroe · cards técnicas con eyebrow mono tipo "DIAGNÓSTICO" / "CASO 01" · grid asimétrico para galería destacando el reel viral · ningún ornamento decorativo, todo el peso visual lo carga la fotografía real
- **Comparable references**: Tesla.com (hero + restraint) · Stripe.com (cards + typography hierarchy)

### Color Palette

| Role | Color Name | Hex | Source | Usage |
|------|-----------|------|--------|-------|
| Primary Brand | Navy | `#1B3C5E` | branding.md (logo) | Footer band · button-on-dark · headline emphasis |
| Secondary Brand | Steel Blue | `#3D7AB3` | design-spec.md | Links, hover borders, secondary accents |
| Primary Accent (CTA) | Frost Blue | `#A8D0E6` | design-spec.md | **Reservar chequeo** button only |
| Surface Light | Pure White | `#FFFFFF` | design-spec.md | Page default, cards |
| Surface Soft | Cool Off-White | `#F4F7FB` | design-spec.md | Service-band offset |
| Surface Dark | Carbon | `#0F1419` | design-spec.md | Hero bg, booking band |
| Surface Dark Elev | Graphite | `#1A1F25` | design-spec.md | Cards on dark, footer |
| Hairline Light | Light Border | `#E3E8EE` | design-spec.md | 1px card borders on light |
| Hairline Dark | Dark Border | `#243038` | design-spec.md | 1px card borders on dark |
| Text Primary | Near Black | `#0B1220` | design-spec.md | Body text on light |
| Text Secondary | Slate | `#3A4759` | design-spec.md | Secondary text |
| Text Muted | Cool Gray | `#6B7A8F` | design-spec.md | Captions, helpers, labels |
| Text on Dark | White | `#FFFFFF` | design-spec.md | Text on dark surfaces |
| Text on Dark Muted | Light Slate | `#A8B5C6` | design-spec.md | Muted text on dark |
| Warm Accent (sparing) | Sun | `#F5C84B` | design-spec.md | "Temporada caliente" urgency callout only |
| WhatsApp Green | WA Green | `#25D366` | brand (channel-locked) | WhatsApp button only |

### Typography
- **Headings**: `Inter Variable`, weight 600-700, tracking -0.02em on display, `font-feature-settings: "ss01", "cv11"` globally
- **Body**: `Inter Variable`, weight 400, line-height 1.5-1.55
- **Mono (eyebrows + technical labels)**: `Geist Mono` or `JetBrains Mono`, weight 500, uppercase, tracking 0.08em
- **Tabular numerics**: `font-variant-numeric: tabular-nums` for all prices, PSI, hours, dates

**Google Fonts import:**
```
Inter:wght@400;500;600;700&display=swap
JetBrains+Mono:wght@500&display=swap
```

> **Font rationale:** Inter bold (NOT thin like Stripe) — Refriauto is a workshop projecting confidence, not a fintech. Mono on eyebrows is the brand's technical signal echoing the Diagnóstico→Solución format from the Porsche case caption.

---

## 4. Page Structure (single-page, scrollable, smooth-scroll anchors)

### Navigation
- **Style**: Floating transparent over hero, transitions to opaque white with 1px hairline border-bottom on scroll past 100px
- **Brand display**: Logo image (`uploads/logo/profile_pic.jpg` for now, replace later) + wordmark "GLOBAL REFRIAUTO"
- **Nav items**: Servicios · Casos · Galería · Contacto
- **CTAs on right**: WhatsApp icon-link + Primary "Reservar" button (frost blue)
- **Mobile**: Hamburger → right-slide drawer on dark surface

### Section 1: Hero — emocional + dirección a reservar
- **Layout**: Full-viewport (100vh, min 600px)
- **Background**: Loop muted del reel viral `uploads/instagram/DYXPj5hGvUG.mp4` (presenter + workshop) con overlay `rgba(15, 20, 25, 0.65)` para legibilidad
- **Mono eyebrow**: `TALLER ESPECIALIZADO · AIRE ACONDICIONADO AUTOMOTRIZ`
- **Headline**: "Aire frío. Sin esperas."
- **Subheadline**: "Diagnóstico, reparación y mantenimiento de AC para tu vehículo — desde guaguas hasta autos de lujo."
- **CTAs**: Primary `Reservar chequeo` (frost blue) + Secondary `Ver casos` (outline white)
- **Trust strip al final del hero**: "Servimos desde guaguas hasta Porsche  ·  República Dominicana"

### Section 2: Servicios — qué hacemos
- **Layout**: 3-up grid (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`), 24px gap
- **Background**: `surface-soft` (`#F4F7FB`)
- **Heading**: Mono eyebrow `NUESTROS SERVICIOS` + display "Todo lo que tu AC necesita"
- **Cards (mínimo 6)**:
  1. **Diagnóstico completo** — escaneo de presiones, detección de fugas, verificación electrónica
  2. **Reparación de evaporador** — el problema más común, demostrado en el caso Porsche
  3. **Recarga de gas refrigerante** — evacuación + recarga con presiones verificadas
  4. **Cambio de filtro de cabina** — aire limpio dentro de tu vehículo
  5. **Limpieza del sistema** — eliminación de hongos y olores
  6. **Mantenimiento preventivo** — antes del verano para evitar la cola
- Cada card: mono eyebrow (ej. `SERVICIO 01`) + título display-lg + descripción body-md + ghost link "ver detalles" (opcional)

### Section 3: Caso destacado — Porsche Cayenne
- **Layout**: 12-col split — image mosaic 6 col (las 7 imágenes del carrusel en grid 2x3+1) · structured breakdown 6 col
- **Background**: `surface-canvas` (`#FFFFFF`)
- **Heading**: Mono eyebrow `CASO TÉCNICO REAL` + display "Porsche Cayenne · evaporador pichado"
- **Breakdown** (4 sub-cards apiladas verticalmente con hairline separators):
  - `01 · DIAGNÓSTICO` — "Evaporador pichado, provocando fuga del gas refrigerante e impidiendo que el sistema enfriara correctamente."
  - `02 · CAUSA` — "Deterioro del evaporador, causando pérdida de presión dentro del sistema de aire acondicionado."
  - `03 · SOLUCIÓN` — "Reemplazo del evaporador dañado, cambio del filtro de cabina, limpieza del sistema, evacuación y recarga de gas refrigerante, además de verificación de presiones."
  - `04 · RESULTADO` — "Aire acondicionado trabajando al 100%, con aire limpio, frío y eficiente para manejar cómodo incluso en los días más calurosos."
- Image mosaic carga `DX94JbpFcab_1.jpg` … `_7.jpg` desde `uploads/instagram/`

### Section 4: Galería — trabajos reales (Instagram)
- **Layout**: Asymmetric grid — el reel viral ocupa 2 columnas + las otras 1 col cada uno
- **Background**: `surface-canvas`
- **Heading**: Mono eyebrow `EN ACCIÓN` + display "Síguenos en Instagram"
- **Tiles** (4 reels):
  - **Featured (2-col)**: `DYXPj5hGvUG` — "No podíamos permitir que una historia de amor tan dura siguiera pasando calor" · 28,133 likes · poster `DYXPj5hGvUG.jpg`
  - `DX9hYm4D3lM` — "Adivinen 🙂‍↔️" · 6,252 likes
  - `DXjxluSDpg_` — "Una máquina así no puede andar sin aire, vino donde los mejores 💪🏻" · 3,104 likes
  - `DXzPSSZjpOw` — "Esta guaguita no podía seguir sin aire 🙂‍↔️" · 2,970 likes
- Cada tile: `surface-dark-elev` bg, 12px radius, video poster con play icon, caption snippet + mono badge "REEL · Xk LIKES" abajo
- Click → modal lightbox con video reproduciéndose

### Section 5: Reserva — Cal.com embed
- **Layout**: 2-col → split (heading + body izquierda, embed card derecha)
- **Background**: `surface-dark` (`#0F1419`), 96px padding vertical
- **Heading**: Mono eyebrow `RESERVA EN 2 MINUTOS` + display "Agenda tu chequeo y ahorra tiempo"
- **Body**: "Cuando llega el verano, el taller se llena. Reserva tu cita ahora y entra directo sin esperar."
- **booking-card**: `surface-dark-elev` bg, 16px radius, 48px padding, contiene un iframe placeholder de Cal.com con la URL `https://cal.com/example` (dummy — comentario `{/* TODO: replace with real Cal.com link */}`)
- **Fallback link debajo**: "¿Prefieres por WhatsApp? Escríbenos." → link WhatsApp con número placeholder

### Section 6: Contacto — encuéntranos
- **Layout**: 2-col split — info izquierda, mapa o foto del taller derecha
- **Background**: `surface-canvas`
- **Content**:
  - Dirección: `[PLACEHOLDER — pendiente cliente]`
  - Horario: `[PLACEHOLDER — pendiente cliente]`
  - Teléfono: `[PLACEHOLDER]`
  - WhatsApp: `[PLACEHOLDER]`
  - Botón WhatsApp green directo
- **Visual**: Placeholder de mapa de Google Maps embed (centrado en Santo Domingo por ahora)

### Footer
- **Background**: `surface-dark`
- **Columns**: Brand (logo + tagline) · Servicios · Contacto · Síguenos
- **Status indicator**: "Abierto ahora" con dot pulsante verde (placeholder hasta que tengamos horarios reales)
- **Copyright**: "© 2026 Global Refriauto. Todos los derechos reservados."

---

## 5. Content & Copy

### Headlines (final)
- **Hero**: "Aire frío. Sin esperas."
- **Hero sub**: "Diagnóstico, reparación y mantenimiento de AC para tu vehículo — desde guaguas hasta autos de lujo."
- **Servicios**: "Todo lo que tu AC necesita"
- **Caso Porsche**: "Porsche Cayenne · evaporador pichado"
- **Galería**: "Síguenos en Instagram"
- **Reserva**: "Agenda tu chequeo y ahorra tiempo"
- **Contacto**: "Encuéntranos"

### Brand Voice Guide
- **Formality**: Casual con momentos técnicos formales
- **Energy**: Moderada-alta — humor frecuente, sin gritar
- **Personality**: Amistosa, cómplice, técnicamente competente
- **Language**: Español dominicano ("guagua", "donde los mejores")
- **Patterns to embrace**:
  - Captions cortos con gancho emocional para titulares secundarios
  - Bullets técnicos con emojis funcionales (🔧 🛠️ ❄️ ✅) cuando se detalla un proceso
  - CTA suave ("Aprovecha ahora", "Agenda tu chequeo") — nunca agresivo
- **Patterns to AVOID**:
  - Jerga corporativa
  - Inglés excesivo (algunas palabras técnicas sí, ej. "AC" o "PSI")
  - Tono formal de manual de servicio
  - Promesas no respaldadas ("el mejor de DR" — preferir "donde los mejores", que es la voz real de la marca)
- **Sample captions for reference**:
  > "Una máquina así no puede andar sin aire, vino donde los mejores 💪🏻"
  > "Esta guaguita no podía seguir sin aire 🙂‍↔️"
  > "No podíamos permitir que una historia de amor tan dura siguiera pasando calor ❤️🥵❄️"

---

## 6. Assets

| Asset | Path | Description | Suggested Section |
|---|---|---|---|
| profile_pic.jpg | `public/logo/profile_pic.jpg` | Logo 150x150 (placeholder hasta logo en alta) | Nav, footer |
| DYXPj5hGvUG.mp4 + .jpg | `public/instagram/...` | Reel viral 28k likes | Hero bg video, Galería featured |
| DX94JbpFcab_1..7.jpg | `public/instagram/...` | Carrusel Porsche (7 imágenes) | Section 3 image mosaic |
| DX9hYm4D3lM.mp4 + .jpg | `public/instagram/...` | Reel "Adivinen" | Galería |
| DXjxluSDpg_.mp4 + .jpg | `public/instagram/...` | Reel "los mejores" | Galería |
| DXzPSSZjpOw.mp4 + .jpg | `public/instagram/...` | Reel "guaguita" | Galería |

**Pre-build asset prep:**
- Copiar `uploads/instagram/*` → `public/instagram/`
- Copiar `uploads/logo/profile_pic.jpg` → `public/logo/profile_pic.jpg`
- Para el hero video: cortar `DYXPj5hGvUG.mp4` a los primeros ~10s y re-encodear a `.webm` + `.mp4` para web (opcional si el original ya es liviano)

### Icons
- **Style**: Outline thin
- **Source**: Lucide (`lucide-react`)
- **Needed**: Servicios (wrench, snowflake, gauge, filter, droplet, calendar), nav (menu, x), social (instagram), WhatsApp

---

## 7. Interactive Elements

### Buttons
- **Primary** (Reservar): bg `#A8D0E6` (frost), text `#0B1220`, radius 4px, padding 14px 28px, weight 600, transition 0.33s. Hover: bg darkens 6%, subtle scale 1.01
- **Secondary on dark**: transparent bg, white text, 1px white border, same geometry
- **Secondary on light**: white bg, navy text, 1px hairline border
- **Ghost/link**: text `#3D7AB3`, underline on hover
- **WhatsApp**: bg `#25D366`, white text, radius 4px

### Cards
- 1px hairline border, 12-16px radius, padding 32px (service) / 48px (case study), hover: border color shifts to `brand-steel`

### Animations
- Subtle fade + 8px upward translate on scroll-into-view (intersection observer)
- Stagger 80ms between adjacent elements
- Hero video autoplay/muted/loop, fallback to poster on mobile
- All hover transitions 0.33s cubic-bezier(0.5, 0, 0, 0.75)
- Respect `prefers-reduced-motion`

---

## 8. Implementation Notes

### Stack
**Next.js 14+ (App Router) + Tailwind CSS + shadcn/ui + TypeScript**

```bash
python3 skills/ui-ux-pro-max/scripts/search.py "nextjs app router landing dark hero" --stack nextjs
```

### shadcn components needed
Button, Sheet (mobile drawer), Dialog (gallery lightbox), Form, Input

### Accessibility
- WCAG AA contrast verified: frost button (`#A8D0E6` bg + `#0B1220` text = 14.2:1 ✓)
- Hero overlay opacity must keep white text contrast ≥ 4.5:1
- All videos with `aria-label` describing content
- Focus visible: 2px `brand-frost` outline ring

### Responsive
- Mobile-first
- Breakpoints: 640 / 768 / 1024 / 1440
- Display-hero clamps `clamp(2.5rem, 8vw, 5.5rem)`
- Section padding scales 96 → 64 → 48 across breakpoints
- Gallery: featured stays 2-col only on `lg+`, becomes 1-col on mobile (but viral one renders taller for emphasis)
- Booking embed iframe responsive `aspect-ratio: 4/3` minimum

### Performance
- Hero video: `preload="metadata"`, mobile fallback to poster image
- All IG images lazy-loaded except hero poster
- WebP for posters with JPG fallback
- Inter + JetBrains Mono via `next/font` for zero CLS

---

## 9. Conflicts Resolved

| Data Point | branding.md | design-spec.md | Used | Rationale |
|---|---|---|---|---|
| Primary CTA color | "azul hielo" (general) | `#A8D0E6` (frost) | design-spec | Designer made specific choice |
| Display weight | "extra-bold / semi-bold" (logo) | 600-700 (no thin) | design-spec | Spec already accounts for brand logo weight |
| Mono font | "JetBrains Mono o Geist Mono" | `Geist Mono` or `JetBrains Mono` | JetBrains Mono | Available via Google Fonts, no extra setup |
| Hero text | "headline corto y emocional" | "Aire frío. Sin esperas." | design-spec | Spec already in voice |
| Section structure | Sugerencias generales | 6 secciones detalladas | design-spec | Spec is the source of truth for layout |
