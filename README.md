# Global Refriauto

Sitio web del taller especializado en aire acondicionado automotriz [@globalrefriauto](https://instagram.com/globalrefriauto) (República Dominicana).

## Estructura

```
.
├── branding.md          # Identidad de marca extraída de Instagram
├── design-spec.md       # Spec de diseño (Tesla × Stripe adaptado)
├── build-prompt.md      # Prompt consolidado para ui-ux-pro-max
├── references/          # Design systems de referencia (Tesla, Stripe)
├── uploads/             # Assets scrapeados de Instagram (logo + 5 reels)
├── scripts/             # Scripts Python para scraping IG
└── site/                # Aplicación Next.js (este es el sitio)
```

## Stack del sitio

- Next.js 16 (App Router) + Turbopack
- React 19
- Tailwind CSS v4
- TypeScript
- Lucide icons
- Fuentes: Inter + JetBrains Mono (Google Fonts)

## Desarrollo

```bash
cd site
npm install
npm run dev
```

Abre http://localhost:3000

## Sistema de reservas

El componente `BookingForm` (`site/components/booking-form.tsx`) recibe los datos del cliente (fecha, hora, vehículo, contacto) y al confirmar abre **WhatsApp** o **correo** con el mensaje formateado listo para enviar al taller.

**Placeholders a reemplazar** (cuando el cliente provea datos reales):

- `site/components/booking-form.tsx`:
  - `WHATSAPP_NUMBER` — número real del taller
  - `EMAIL` — correo real del taller
- `site/app/page.tsx`:
  - Dirección, horario, teléfono en sección Contacto
  - Logo en alta resolución (actualmente usando avatar IG de 150px)

## Pipeline usado para crear este sitio

1. `instagram-scraper` → bajar perfil + posts seleccionados
2. `brand-extractor` → generar `branding.md`
3. `awesome-design-md` → traer specs de Tesla + Stripe a `references/`
4. Composición manual → `design-spec.md`
5. `prompt-combiner` → `build-prompt.md`
6. `ui-ux-pro-max` (manual) → código en `site/`

## Licencia

Privado. Todos los derechos reservados a Global Refriauto.
