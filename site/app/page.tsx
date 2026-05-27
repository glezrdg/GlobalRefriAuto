import Image from "next/image";
import {
  Wrench,
  Snowflake,
  Gauge,
  Filter,
  Droplet,
  CalendarCheck,
  MapPin,
  Clock,
  Phone,
  Instagram,
} from "lucide-react";
import { Nav } from "@/components/nav";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { BookingForm } from "@/components/booking-form";

const services = [
  {
    n: "01",
    icon: Gauge,
    title: "Diagnóstico completo",
    body: "Escaneo de presiones, detección de fugas y verificación electrónica del sistema completo de AC.",
  },
  {
    n: "02",
    icon: Wrench,
    title: "Reparación de evaporador",
    body: "El problema más común — lo solucionamos con piezas originales y verificación de presiones post-reparación.",
  },
  {
    n: "03",
    icon: Snowflake,
    title: "Recarga de gas refrigerante",
    body: "Evacuación completa del sistema y recarga con presiones medidas para máxima eficiencia de enfriamiento.",
  },
  {
    n: "04",
    icon: Filter,
    title: "Cambio de filtro de cabina",
    body: "Aire limpio dentro de tu vehículo — adiós a los olores y al polvo. Cambio en minutos.",
  },
  {
    n: "05",
    icon: Droplet,
    title: "Limpieza del sistema",
    body: "Eliminación de hongos, bacterias y olores acumulados en el evaporador y los conductos de cabina.",
  },
  {
    n: "06",
    icon: CalendarCheck,
    title: "Mantenimiento preventivo",
    body: "Antes del verano. Reserva ahora y evita la cola cuando el calor aprieta y el taller se llena.",
  },
];

const caseSteps = [
  {
    n: "01",
    label: "Diagnóstico",
    body: "Evaporador pichado, provocando fuga del gas refrigerante e impidiendo que el sistema enfriara correctamente.",
  },
  {
    n: "02",
    label: "Causa",
    body: "Deterioro del evaporador, causando pérdida de presión dentro del sistema de aire acondicionado.",
  },
  {
    n: "03",
    label: "Solución",
    body: "Reemplazo del evaporador dañado, cambio del filtro de cabina, limpieza del sistema, evacuación y recarga de gas refrigerante, además de verificación de presiones.",
  },
  {
    n: "04",
    label: "Resultado",
    body: "Aire acondicionado trabajando al 100%, con aire limpio, frío y eficiente para manejar cómodo incluso en los días más calurosos.",
  },
];

const reels = [
  {
    id: "DYXPj5hGvUG",
    poster: "/instagram/DYXPj5hGvUG.jpg",
    video: "/instagram/DYXPj5hGvUG.mp4",
    likes: "28.1K",
    caption:
      "No podíamos permitir que una historia de amor tan dura siguiera pasando calor",
    featured: true,
  },
  {
    id: "DX9hYm4D3lM",
    poster: "/instagram/DX9hYm4D3lM.jpg",
    video: "/instagram/DX9hYm4D3lM.mp4",
    likes: "6.2K",
    caption: "Adivinen 🙂‍↔️",
  },
  {
    id: "DXjxluSDpg_",
    poster: "/instagram/DXjxluSDpg_.jpg",
    video: "/instagram/DXjxluSDpg_.mp4",
    likes: "3.1K",
    caption: "Una máquina así no puede andar sin aire, vino donde los mejores",
  },
  {
    id: "DXzPSSZjpOw",
    poster: "/instagram/DXzPSSZjpOw.jpg",
    video: "/instagram/DXzPSSZjpOw.mp4",
    likes: "2.9K",
    caption: "Esta guaguita no podía seguir sin aire",
  },
];

const porscheImages = [
  "/instagram/DX94JbpFcab_1.jpg",
  "/instagram/DX94JbpFcab_2.jpg",
  "/instagram/DX94JbpFcab_3.jpg",
  "/instagram/DX94JbpFcab_4.jpg",
  "/instagram/DX94JbpFcab_6.jpg",
  "/instagram/DX94JbpFcab_7.jpg",
];

export default function Page() {
  return (
    <main id="top">
      <Nav />

      {/* HERO */}
      <section className="relative h-[100svh] min-h-[680px] w-full overflow-hidden bg-dark">
        {/* Background video */}
        <video
          className="hero-video absolute inset-0 h-full w-full"
          autoPlay
          muted
          loop
          playsInline
          poster="/instagram/DYXPj5hGvUG.jpg"
          aria-label="Taller Global Refriauto en operación"
        >
          <source src="/instagram/DYXPj5hGvUG.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-dark/70" />
        <div className="absolute inset-0 bg-gradient-to-tr from-dark via-dark/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent" />

        {/* Vertical brand rail — desktop only */}
        <div className="hidden lg:flex absolute left-6 top-0 bottom-20 items-center pointer-events-none z-10">
          <span className="vertical-rail font-mono text-[11px] font-medium uppercase text-ink-on-dark-mute/70">
            Global Refriauto · Santo Domingo · A/C Especialistas
          </span>
        </div>

        {/* Top status bar */}
        <div className="absolute top-0 inset-x-0 z-10 pt-24 lg:pt-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-20">
            <Reveal className="flex items-center gap-6 flex-wrap">
              <span className="flex items-center gap-2.5">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-wa opacity-60 animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-wa" />
                </span>
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-ink-on-dark">
                  Taller operando · Santo Domingo, RD
                </span>
              </span>
              <span className="hidden sm:inline-block h-3 w-px bg-ink-on-dark-mute/30" />
              <span className="hero-stamp text-[11px] font-medium uppercase tracking-[0.18em] text-ink-on-dark-mute">
                EST. 2018 · 30+ marcas servidas
              </span>
            </Reveal>
          </div>
        </div>

        {/* Number index — top right large */}
        <div className="absolute top-24 lg:top-32 right-6 lg:right-20 z-10 text-right pointer-events-none">
          <Reveal delay={200}>
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-ink-on-dark-mute">
              N°
            </p>
            <p className="hero-stamp text-5xl lg:text-7xl font-light text-ink-on-dark/90 leading-none mt-1">
              001
            </p>
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-ink-on-dark-mute mt-2">
              Especialistas en A/C
            </p>
          </Reveal>
        </div>

        {/* Main hero content — bottom-aligned, asymmetric */}
        <div className="absolute inset-x-0 bottom-0 z-10 pb-28 lg:pb-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end">
              <div className="lg:col-span-8">
                <Reveal delay={120}>
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-brand-frost">
                    → No más calor adentro del carro
                  </p>
                </Reveal>
                <Reveal delay={220} className="mt-6">
                  <h1 className="display-hero text-ink-on-dark">
                    No dejes a tu carro
                    <br />
                    <span className="italic font-light text-brand-frost">
                      pasando calor.
                    </span>
                  </h1>
                </Reveal>
                <Reveal delay={340} className="mt-7 max-w-xl">
                  <p className="text-base sm:text-lg text-ink-on-dark-mute leading-relaxed">
                    Especialistas en aire acondicionado automotriz. Diagnóstico,
                    reparación y mantenimiento — desde guaguas hasta autos de
                    lujo.
                  </p>
                </Reveal>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-stretch">
                <Reveal delay={460} className="flex-1">
                  <Button variant="primary" asChild className="w-full">
                    <a href="#reserva">Reservar chequeo →</a>
                  </Button>
                </Reveal>
                <Reveal delay={540} className="flex-1">
                  <Button variant="secondaryDark" asChild className="w-full">
                    <a href="#caso">Ver caso Porsche</a>
                  </Button>
                </Reveal>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom marquee — last cases ticker */}
        <div className="absolute bottom-0 inset-x-0 z-10 border-t border-ink-on-dark-mute/15 bg-dark/55 backdrop-blur-sm overflow-hidden">
          <div className="flex animate-marquee whitespace-nowrap py-3.5">
            {[...Array(2)].map((_, dup) => (
              <div
                key={dup}
                className="flex items-center gap-10 px-6 shrink-0"
                aria-hidden={dup === 1}
              >
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-ink-on-dark-mute">
                  <span className="text-brand-frost">●</span>{" "}
                  <span className="text-ink-on-dark">Caso 28</span> · Porsche
                  Cayenne · evaporador resuelto
                </span>
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-ink-on-dark-mute">
                  <span className="text-brand-frost">●</span>{" "}
                  <span className="text-ink-on-dark">Caso 27</span> · Honda CR-V
                  · recarga de gas refrigerante
                </span>
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-ink-on-dark-mute">
                  <span className="text-brand-frost">●</span>{" "}
                  <span className="text-ink-on-dark">Caso 26</span> · Toyota
                  Corolla · cambio de filtro y limpieza
                </span>
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-ink-on-dark-mute">
                  <span className="text-brand-frost">●</span>{" "}
                  <span className="text-ink-on-dark">Caso 25</span> · Hyundai
                  Tucson · diagnóstico completo
                </span>
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-ink-on-dark-mute">
                  <span className="text-brand-frost">●</span>{" "}
                  <span className="text-ink-on-dark">Caso 24</span> · Honda Pilot
                  · reparación de compresor
                </span>
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-ink-on-dark-mute">
                  <span className="text-brand-frost">●</span>{" "}
                  <span className="text-ink-on-dark">Caso 23</span> · Mazda CX-5
                  · mantenimiento preventivo
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICIOS */}
      <section
        id="servicios"
        className="bg-canvas-soft py-24 lg:py-32 scroll-mt-20"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <p className="font-mono-eyebrow">Nuestros servicios</p>
          </Reveal>
          <Reveal delay={100} className="mt-4 max-w-3xl">
            <h2 className="display-xl text-ink">Todo lo que tu AC necesita</h2>
          </Reveal>
          <Reveal delay={200} className="mt-4 max-w-2xl">
            <p className="text-lg text-ink-2">
              Trabajamos con todas las marcas y modelos. Diagnóstico honesto,
              presiones verificadas y aire frío al salir del taller.
            </p>
          </Reveal>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal key={s.n} delay={i * 60}>
                  <article className="group h-full p-8 bg-canvas border border-hairline rounded-[12px] transition-all duration-300 ease-[var(--ease-tesla)] hover:border-brand-steel hover:shadow-[0_8px_24px_-12px_rgba(27,60,94,0.18)]">
                    <div className="flex items-center justify-between">
                      <span className="font-mono-eyebrow tabular">
                        Servicio {s.n}
                      </span>
                      <Icon
                        className="h-5 w-5 text-brand-steel"
                        strokeWidth={1.5}
                      />
                    </div>
                    <h3 className="display-lg text-ink mt-6">{s.title}</h3>
                    <p className="mt-3 text-ink-2 leading-relaxed">{s.body}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CASO PORSCHE */}
      <section id="caso" className="bg-canvas py-24 lg:py-32 scroll-mt-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <p className="font-mono-eyebrow">Caso técnico real</p>
          </Reveal>
          <Reveal delay={100} className="mt-4 max-w-3xl">
            <h2 className="display-xl text-ink">
              Porsche Cayenne · evaporador pichado
            </h2>
          </Reveal>
          <Reveal delay={200} className="mt-4 max-w-2xl">
            <p className="text-lg text-ink-2">
              El cliente llegó con el AC sin enfriar. Hicimos el diagnóstico, la
              reparación y entregamos el sistema trabajando al 100%.
            </p>
          </Reveal>

          <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-7 grid grid-cols-2 gap-3 auto-rows-[180px] sm:auto-rows-[220px]">
              <Reveal className="col-span-2 sm:col-span-1 row-span-2 overflow-hidden rounded-[12px]">
                <Image
                  src={porscheImages[0]}
                  alt="Porsche Cayenne ingresa al taller"
                  width={800}
                  height={1000}
                  className="h-full w-full object-cover"
                />
              </Reveal>
              {porscheImages.slice(1, 5).map((src, i) => (
                <Reveal
                  key={src}
                  delay={(i + 1) * 80}
                  className="overflow-hidden rounded-[12px]"
                >
                  <Image
                    src={src}
                    alt={`Detalle del trabajo en Porsche Cayenne ${i + 2}`}
                    width={600}
                    height={600}
                    className="h-full w-full object-cover"
                  />
                </Reveal>
              ))}
              <Reveal
                delay={400}
                className="col-span-2 overflow-hidden rounded-[12px]"
              >
                <Image
                  src={porscheImages[5]}
                  alt="Porsche Cayenne entregado con AC reparado"
                  width={1200}
                  height={600}
                  className="h-full w-full object-cover"
                />
              </Reveal>
            </div>

            <div className="lg:col-span-5 flex flex-col">
              <div className="rounded-[16px] bg-canvas-soft border border-hairline overflow-hidden">
                {caseSteps.map((step, i) => (
                  <Reveal
                    key={step.n}
                    delay={i * 80}
                    className={
                      i !== caseSteps.length - 1
                        ? "border-b border-hairline"
                        : ""
                    }
                  >
                    <div className="p-8">
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono-eyebrow tabular text-brand-steel">
                          {step.n}
                        </span>
                        <span className="font-mono-eyebrow">{step.label}</span>
                      </div>
                      <p className="mt-3 text-ink leading-relaxed">
                        {step.body}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GALERÍA */}
      <section
        id="galeria"
        className="bg-canvas-soft py-24 lg:py-32 scroll-mt-20"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex items-end justify-between flex-wrap gap-6">
            <div>
              <Reveal>
                <p className="font-mono-eyebrow">En acción</p>
              </Reveal>
              <Reveal delay={100} className="mt-4 max-w-2xl">
                <h2 className="display-xl text-ink">Síguenos en Instagram</h2>
              </Reveal>
            </div>
            <Reveal delay={200}>
              <a
                href="https://instagram.com/globalrefriauto"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-brand-steel hover:underline underline-offset-4"
              >
                <Instagram className="h-4 w-4" />
                @globalrefriauto
              </a>
            </Reveal>
          </div>

          <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-5">
            {reels.map((r, i) => (
              <Reveal
                key={r.id}
                delay={i * 80}
                className={r.featured ? "lg:col-span-2 lg:row-span-1" : ""}
              >
                <a
                  href={`https://instagram.com/p/${r.id}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block overflow-hidden rounded-[12px] bg-dark-elev aspect-[4/5] lg:aspect-[4/5]"
                >
                  {r.featured ? (
                    <video
                      className="absolute inset-0 h-full w-full object-cover"
                      autoPlay
                      muted
                      loop
                      playsInline
                      poster={r.poster}
                    >
                      <source src={r.video} type="video/mp4" />
                    </video>
                  ) : (
                    <Image
                      src={r.poster}
                      alt={r.caption}
                      fill
                      sizes="(min-width: 1024px) 33vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-[var(--ease-tesla)] group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <div className="flex items-center gap-3">
                      <span className="font-mono-eyebrow-dark">
                        Reel · {r.likes} likes
                      </span>
                    </div>
                    <p className="mt-2 text-ink-on-dark text-base sm:text-lg font-medium leading-snug line-clamp-3">
                      {r.caption}
                    </p>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* RESERVA */}
      <section id="reserva" className="bg-dark py-24 lg:py-32 scroll-mt-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="font-mono-eyebrow-dark">Reserva en 2 minutos</p>
              </Reveal>
              <Reveal delay={100} className="mt-4">
                <h2 className="display-xl text-ink-on-dark">
                  Agenda tu chequeo y ahorra tiempo.
                </h2>
              </Reveal>
              <Reveal delay={200} className="mt-6">
                <p className="text-lg text-ink-on-dark-mute leading-relaxed">
                  Cuando llega el verano, el taller se llena. Reserva tu cita
                  ahora y entra directo, sin esperar en cola.
                </p>
              </Reveal>
              <Reveal delay={300} className="mt-10 space-y-3">
                <div className="flex items-start gap-3 text-ink-on-dark">
                  <CalendarCheck
                    className="h-5 w-5 text-brand-frost mt-1"
                    strokeWidth={1.5}
                  />
                  <div>
                    <p className="font-semibold">Elige fecha y hora</p>
                    <p className="text-sm text-ink-on-dark-mute">
                      Verás disponibilidad real del taller
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 text-ink-on-dark">
                  <Wrench
                    className="h-5 w-5 text-brand-frost mt-1"
                    strokeWidth={1.5}
                  />
                  <div>
                    <p className="font-semibold">Recibe confirmación</p>
                    <p className="text-sm text-ink-on-dark-mute">
                      Te llega por correo y recordatorio antes de la cita
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 text-ink-on-dark">
                  <Snowflake
                    className="h-5 w-5 text-brand-frost mt-1"
                    strokeWidth={1.5}
                  />
                  <div>
                    <p className="font-semibold">Llega y entra directo</p>
                    <p className="text-sm text-ink-on-dark-mute">
                      Sin esperas. Saldrás con el AC al 100%.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal delay={300}>
                <BookingForm />
                <p className="mt-6 text-sm text-ink-on-dark-mute text-center">
                  ¿Prefieres llamar?{" "}
                  <a
                    href="tel:+18095555555"
                    className="text-brand-frost hover:underline underline-offset-4 tabular"
                  >
                    (809) 555-5555
                  </a>
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="bg-canvas py-24 lg:py-32 scroll-mt-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <Reveal>
                <p className="font-mono-eyebrow">Encuéntranos</p>
              </Reveal>
              <Reveal delay={100} className="mt-4">
                <h2 className="display-xl text-ink">
                  Pasa por el taller o escríbenos.
                </h2>
              </Reveal>

              <Reveal delay={200} className="mt-10 space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin
                    className="h-5 w-5 text-brand-steel mt-1 shrink-0"
                    strokeWidth={1.5}
                  />
                  <div>
                    <p className="font-mono-eyebrow">Dirección</p>
                    <p className="mt-1 text-ink text-lg">
                      [Dirección pendiente — el cliente la confirmará]
                    </p>
                    <p className="text-ink-2">
                      Santo Domingo, República Dominicana
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock
                    className="h-5 w-5 text-brand-steel mt-1 shrink-0"
                    strokeWidth={1.5}
                  />
                  <div>
                    <p className="font-mono-eyebrow">Horario</p>
                    <p className="mt-1 text-ink text-lg tabular">
                      Lun – Vie: 8:00 AM – 6:00 PM
                    </p>
                    <p className="text-ink-2 tabular">Sáb: 8:00 AM – 1:00 PM</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone
                    className="h-5 w-5 text-brand-steel mt-1 shrink-0"
                    strokeWidth={1.5}
                  />
                  <div>
                    <p className="font-mono-eyebrow">Contacto</p>
                    <p className="mt-1 text-ink text-lg tabular">
                      (809) 555-5555
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-4">
                  <Button variant="whatsapp" asChild>
                    <a
                      href="https://wa.me/18095555555"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      WhatsApp
                    </a>
                  </Button>
                  <Button variant="secondaryLight" asChild>
                    <a href="#reserva">Reservar online</a>
                  </Button>
                </div>
              </Reveal>
            </div>

            <Reveal delay={300}>
              <div className="aspect-[4/3] rounded-[16px] overflow-hidden bg-canvas-soft border border-hairline">
                <iframe
                  title="Ubicación Global Refriauto"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126190.46247714158!2d-70.05010955!3d18.4860575!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8eaf89f1107ea5ab%3A0xd6c587b34c8d3a3!2sSanto%20Domingo%2C%20Dominican%20Republic!5e0!3m2!1sen!2sus!4v1700000000000"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="grayscale-[20%]"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-dark text-ink-on-dark">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-16 lg:py-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-3">
                <span className="relative h-10 w-10 rounded-full overflow-hidden bg-canvas ring-1 ring-hairline-dark">
                  <Image
                    src="/logo/profile_pic.jpg"
                    alt=""
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </span>
                <span className="font-bold tracking-tight">
                  GLOBAL REFRIAUTO
                </span>
              </div>
              <p className="mt-4 text-sm text-ink-on-dark-mute leading-relaxed">
                Taller especializado en aire acondicionado automotriz. Desde
                guaguas hasta autos de lujo.
              </p>
              <div className="mt-6 flex items-center gap-2 text-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-wa opacity-60 animate-ping" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-wa" />
                </span>
                <span className="text-ink-on-dark-mute">Abierto ahora</span>
              </div>
            </div>

            <div>
              <p className="font-mono-eyebrow-dark">Servicios</p>
              <ul className="mt-4 space-y-2 text-sm text-ink-on-dark-mute">
                <li>
                  <a href="#servicios" className="hover:text-brand-frost">
                    Diagnóstico
                  </a>
                </li>
                <li>
                  <a href="#servicios" className="hover:text-brand-frost">
                    Recarga de gas
                  </a>
                </li>
                <li>
                  <a href="#servicios" className="hover:text-brand-frost">
                    Reparación de evaporador
                  </a>
                </li>
                <li>
                  <a href="#servicios" className="hover:text-brand-frost">
                    Mantenimiento
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono-eyebrow-dark">Contacto</p>
              <ul className="mt-4 space-y-2 text-sm text-ink-on-dark-mute">
                <li className="tabular">(809) 555-5555</li>
                <li>Santo Domingo, RD</li>
                <li>
                  <a
                    href="https://wa.me/18095555555"
                    className="hover:text-brand-frost"
                  >
                    WhatsApp
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono-eyebrow-dark">Síguenos</p>
              <ul className="mt-4 space-y-2 text-sm text-ink-on-dark-mute">
                <li>
                  <a
                    href="https://instagram.com/globalrefriauto"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-brand-frost"
                  >
                    <Instagram className="h-4 w-4" />
                    @globalrefriauto
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-hairline-dark flex flex-col sm:flex-row justify-between gap-4 text-xs text-ink-on-dark-mute">
            <p>© 2026 Global Refriauto. Todos los derechos reservados.</p>
            <p>República Dominicana</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
