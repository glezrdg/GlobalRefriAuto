"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { href: "#servicios", label: "Servicios" },
  { href: "#caso", label: "Casos" },
  { href: "#galeria", label: "Galería" },
  { href: "#contacto", label: "Contacto" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-300 ease-[var(--ease-tesla)]",
          scrolled
            ? "bg-canvas/95 backdrop-blur border-b border-hairline"
            : "bg-transparent"
        )}
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10 flex items-center justify-between h-[72px]">
          <a href="#top" className="flex items-center gap-3 group">
            <span className="relative h-9 w-9 rounded-full overflow-hidden bg-canvas ring-1 ring-hairline">
              <Image
                src="/logo/profile_pic.jpg"
                alt="Global Refriauto"
                fill
                sizes="36px"
                className="object-cover"
                priority
              />
            </span>
            <span
              className={cn(
                "font-bold tracking-tight transition-colors",
                scrolled ? "text-ink" : "text-white"
              )}
            >
              GLOBAL REFRIAUTO
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={cn(
                  "text-sm font-medium transition-colors",
                  scrolled
                    ? "text-ink-2 hover:text-brand-navy"
                    : "text-white/85 hover:text-white"
                )}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Button
              variant="primary"
              size="sm"
              asChild
              className="hidden sm:inline-flex"
            >
              <a href="#reserva">Reservar</a>
            </Button>
            <button
              type="button"
              aria-label="Abrir menú"
              onClick={() => setOpen(true)}
              className={cn(
                "lg:hidden p-2 -mr-2 rounded transition-colors",
                scrolled ? "text-ink" : "text-white"
              )}
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={cn(
          "fixed inset-0 z-[60] lg:hidden transition-opacity duration-300",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      >
        <div
          className="absolute inset-0 bg-dark/60"
          onClick={() => setOpen(false)}
        />
        <aside
          className={cn(
            "absolute right-0 top-0 h-full w-[85%] max-w-sm bg-dark text-ink-on-dark p-8 flex flex-col gap-8 transition-transform duration-300 ease-[var(--ease-tesla)]",
            open ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="flex items-center justify-between">
            <span className="font-bold">GLOBAL REFRIAUTO</span>
            <button
              type="button"
              aria-label="Cerrar menú"
              onClick={() => setOpen(false)}
              className="p-2 -mr-2"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
          <nav className="flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-2xl font-semibold py-3 border-b border-hairline-dark"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <Button variant="primary" asChild className="mt-auto">
            <a href="#reserva" onClick={() => setOpen(false)}>
              Reservar chequeo
            </a>
          </Button>
        </aside>
      </div>
    </>
  );
}
