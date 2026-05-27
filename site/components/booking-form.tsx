"use client";

import { useMemo, useState } from "react";
import {
  CalendarCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Mail,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// TODO: replace with real WhatsApp number and email when client provides them
const WHATSAPP_NUMBER = "18095555555";
const EMAIL = "contacto@globalrefriauto.com";

const symptoms = [
  "No enfría",
  "Enfría poco / inconsistente",
  "Mal olor en la cabina",
  "Ruido al encender",
  "Mantenimiento preventivo",
  "Otro / no estoy seguro",
];

type DayInfo = {
  date: Date;
  iso: string;
  label: string;
  weekday: number; // 0 = Sun, 6 = Sat
  isClosed: boolean;
  isToday: boolean;
};

function buildDays(): DayInfo[] {
  const days: DayInfo[] = [];
  const fmt = new Intl.DateTimeFormat("es-DO", {
    weekday: "short",
    day: "2-digit",
    month: "short",
  });
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  for (let i = 0; i < 14; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const weekday = d.getDay();
    days.push({
      date: d,
      iso: d.toISOString().slice(0, 10),
      label: fmt.format(d),
      weekday,
      isClosed: weekday === 0, // domingos cerrados
      isToday: i === 0,
    });
  }
  return days;
}

function slotsFor(weekday: number): string[] {
  if (weekday === 0) return []; // closed
  if (weekday === 6) return ["8:00", "9:00", "10:00", "11:00", "12:00"];
  return [
    "8:00",
    "9:00",
    "10:00",
    "11:00",
    "12:00",
    "1:00",
    "2:00",
    "3:00",
    "4:00",
    "5:00",
  ];
}

function timeLabel(t: string): string {
  // morning if first digit single digit and <12 -> AM, 1:00..5:00 -> PM
  const h = parseInt(t.split(":")[0], 10);
  return `${t} ${h >= 1 && h <= 5 ? "PM" : "AM"}`;
}

function buildMessage(data: {
  dateLabel: string;
  time: string;
  brand: string;
  model: string;
  year: string;
  symptom: string;
  name: string;
  phone: string;
}): string {
  return [
    "🔧 Nueva solicitud de cita — Global Refriauto",
    "",
    "📅 Fecha y hora:",
    `   ${data.dateLabel} · ${timeLabel(data.time)}`,
    "",
    "🚗 Vehículo:",
    `   Marca: ${data.brand}`,
    `   Modelo: ${data.model}`,
    `   Año: ${data.year}`,
    "",
    "❄️ Síntoma del A/C:",
    `   ${data.symptom}`,
    "",
    "👤 Cliente:",
    `   Nombre: ${data.name}`,
    `   Teléfono: ${data.phone}`,
    "",
    "— Enviado desde globalrefriauto.com",
  ].join("\n");
}

export function BookingForm() {
  const days = useMemo(() => buildDays(), []);
  const firstOpen = days.find((d) => !d.isClosed)!;

  const [selectedDay, setSelectedDay] = useState<DayInfo>(firstOpen);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [symptom, setSymptom] = useState(symptoms[0]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [dayPage, setDayPage] = useState(0); // 0 = days 0-6, 1 = days 7-13

  const visibleDays = days.slice(dayPage * 7, dayPage * 7 + 7);
  const availableSlots = slotsFor(selectedDay.weekday);

  const isValid =
    selectedTime !== null &&
    brand.trim() !== "" &&
    model.trim() !== "" &&
    year.trim() !== "" &&
    name.trim() !== "" &&
    phone.trim() !== "";

  const message = isValid
    ? buildMessage({
        dateLabel: selectedDay.label,
        time: selectedTime!,
        brand,
        model,
        year,
        symptom,
        name,
        phone,
      })
    : "";

  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  const mailUrl = `mailto:${EMAIL}?subject=${encodeURIComponent(
    `Cita A/C — ${selectedDay.label} ${selectedTime ? timeLabel(selectedTime) : ""} — ${name || "Cliente"}`
  )}&body=${encodeURIComponent(message)}`;

  if (confirmed) {
    return (
      <div className="rounded-[16px] bg-dark-elev border border-hairline-dark p-10 text-center">
        <div className="mx-auto h-14 w-14 rounded-full bg-brand-frost/15 flex items-center justify-center">
          <Check className="h-7 w-7 text-brand-frost" strokeWidth={2} />
        </div>
        <h3 className="display-lg text-ink-on-dark mt-6">
          Solicitud enviada
        </h3>
        <p className="mt-3 text-ink-on-dark-mute leading-relaxed max-w-md mx-auto">
          Hemos abierto WhatsApp / tu correo con la solicitud lista para
          enviar. Globalrefriauto la confirmará en breve.
        </p>
        <div className="mt-8 rounded-[8px] bg-dark border border-hairline-dark p-5 text-left">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-on-dark-mute">
            Resumen
          </p>
          <ul className="mt-3 space-y-1.5 text-sm text-ink-on-dark">
            <li>
              📅 <span className="capitalize">{selectedDay.label}</span> ·{" "}
              <span className="tabular">{timeLabel(selectedTime!)}</span>
            </li>
            <li>
              🚗 {brand} {model} {year && `(${year})`}
            </li>
            <li>❄️ {symptom}</li>
            <li className="tabular">📞 {phone}</li>
          </ul>
        </div>
        <button
          type="button"
          onClick={() => {
            setConfirmed(false);
            setSelectedTime(null);
          }}
          className="mt-6 text-sm text-brand-frost hover:underline underline-offset-4"
        >
          ← Reservar otra cita
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-[16px] bg-dark-elev border border-hairline-dark overflow-hidden">
      {/* Step header */}
      <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-hairline-dark">
        <div className="flex items-center gap-3">
          <CalendarCheck
            className="h-4 w-4 text-brand-frost"
            strokeWidth={1.75}
          />
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-on-dark-mute">
            Agenda tu cita
          </p>
        </div>
        <p className="hero-stamp text-[11px] uppercase tracking-[0.18em] text-ink-on-dark-mute">
          {selectedTime ? "Casi listo" : "Paso 1 de 2"}
        </p>
      </div>

      {/* Day picker */}
      <div className="px-6 sm:px-8 pt-7">
        <div className="flex items-center justify-between mb-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-on-dark">
            ¿Qué día?
          </p>
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Semana anterior"
              onClick={() => setDayPage(Math.max(0, dayPage - 1))}
              disabled={dayPage === 0}
              className="p-1.5 rounded text-ink-on-dark-mute hover:text-ink-on-dark hover:bg-white/5 disabled:opacity-30 disabled:hover:bg-transparent"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Semana siguiente"
              onClick={() => setDayPage(Math.min(1, dayPage + 1))}
              disabled={dayPage === 1}
              className="p-1.5 rounded text-ink-on-dark-mute hover:text-ink-on-dark hover:bg-white/5 disabled:opacity-30 disabled:hover:bg-transparent"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
          {visibleDays.map((d) => {
            const active = d.iso === selectedDay.iso;
            return (
              <button
                key={d.iso}
                type="button"
                disabled={d.isClosed}
                onClick={() => {
                  setSelectedDay(d);
                  setSelectedTime(null);
                }}
                className={cn(
                  "flex flex-col items-center gap-1 py-3 px-2 rounded-[8px] border transition-all duration-200",
                  active
                    ? "bg-brand-frost text-ink border-brand-frost"
                    : d.isClosed
                      ? "bg-dark/40 text-ink-on-dark-mute/40 border-transparent cursor-not-allowed"
                      : "bg-dark border-hairline-dark text-ink-on-dark hover:border-brand-frost/60"
                )}
              >
                <span className="text-[10px] uppercase tracking-wider opacity-70 capitalize">
                  {d.isToday ? "Hoy" : d.label.split(" ")[0]}
                </span>
                <span className="tabular text-base font-semibold">
                  {d.label.split(" ")[1]}
                </span>
                <span className="text-[9px] uppercase tracking-wider opacity-60 capitalize">
                  {d.isClosed ? "Cerrado" : d.label.split(" ")[2]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Time slots */}
      <div className="px-6 sm:px-8 pt-7">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-on-dark mb-4">
          ¿A qué hora?
        </p>
        {availableSlots.length === 0 ? (
          <p className="text-sm text-ink-on-dark-mute">
            Estamos cerrados este día. Elige otra fecha.
          </p>
        ) : (
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
            {availableSlots.map((t) => {
              const active = selectedTime === t;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setSelectedTime(t)}
                  className={cn(
                    "py-2.5 rounded-[8px] border tabular text-sm font-medium transition-all duration-200",
                    active
                      ? "bg-brand-frost text-ink border-brand-frost"
                      : "bg-dark border-hairline-dark text-ink-on-dark hover:border-brand-frost/60"
                  )}
                >
                  {timeLabel(t)}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Vehicle + contact */}
      <div
        className={cn(
          "px-6 sm:px-8 pt-7 pb-2 transition-opacity duration-300",
          selectedTime
            ? "opacity-100"
            : "opacity-40 pointer-events-none select-none"
        )}
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-on-dark mb-4">
          Tu vehículo
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <FormInput
            label="Marca"
            placeholder="Toyota"
            value={brand}
            onChange={setBrand}
          />
          <FormInput
            label="Modelo"
            placeholder="Corolla"
            value={model}
            onChange={setModel}
          />
          <FormInput
            label="Año"
            placeholder="2018"
            value={year}
            onChange={setYear}
            inputMode="numeric"
            className="col-span-2 sm:col-span-1"
          />
        </div>
        <div className="mt-4">
          <label className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-on-dark-mute">
            Síntoma
          </label>
          <select
            value={symptom}
            onChange={(e) => setSymptom(e.target.value)}
            className="mt-1.5 w-full bg-dark border border-hairline-dark text-ink-on-dark rounded-[8px] py-2.5 px-3 text-sm focus:border-brand-frost outline-none transition-colors"
          >
            {symptoms.map((s) => (
              <option key={s} value={s} className="bg-dark text-ink-on-dark">
                {s}
              </option>
            ))}
          </select>
        </div>

        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-on-dark mt-6 mb-4">
          Tus datos
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <FormInput
            label="Nombre"
            placeholder="Tu nombre"
            value={name}
            onChange={setName}
          />
          <FormInput
            label="Teléfono"
            placeholder="(809) 555-5555"
            value={phone}
            onChange={setPhone}
            inputMode="tel"
          />
        </div>
      </div>

      {/* Footer: send buttons */}
      <div className="px-6 sm:px-8 py-7 mt-2 border-t border-hairline-dark bg-dark/40">
        <p className="text-xs text-ink-on-dark-mute mb-4">
          Al confirmar, abriremos WhatsApp o tu correo con la solicitud lista
          para enviar a Global Refriauto.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href={isValid ? waUrl : undefined}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              if (!isValid) {
                e.preventDefault();
                return;
              }
              setConfirmed(true);
            }}
            aria-disabled={!isValid}
            className={cn(
              "flex-1 inline-flex items-center justify-center gap-2 h-[52px] rounded-[4px] font-semibold transition-all duration-300",
              isValid
                ? "bg-wa text-white hover:opacity-90"
                : "bg-dark border border-hairline-dark text-ink-on-dark-mute cursor-not-allowed"
            )}
          >
            <MessageCircle className="h-4 w-4" />
            Confirmar por WhatsApp
          </a>
          <a
            href={isValid ? mailUrl : undefined}
            onClick={(e) => {
              if (!isValid) {
                e.preventDefault();
                return;
              }
              setConfirmed(true);
            }}
            aria-disabled={!isValid}
            className={cn(
              "flex-1 inline-flex items-center justify-center gap-2 h-[52px] rounded-[4px] font-semibold transition-all duration-300 border",
              isValid
                ? "bg-transparent text-ink-on-dark border-ink-on-dark/60 hover:bg-ink-on-dark/10"
                : "bg-dark border-hairline-dark text-ink-on-dark-mute cursor-not-allowed"
            )}
          >
            <Mail className="h-4 w-4" />
            Confirmar por correo
          </a>
        </div>
      </div>
    </div>
  );
}

function FormInput({
  label,
  placeholder,
  value,
  onChange,
  inputMode,
  className,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  inputMode?: "numeric" | "tel";
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-on-dark-mute">
        {label}
      </label>
      <input
        type="text"
        inputMode={inputMode}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-1.5 w-full bg-dark border border-hairline-dark text-ink-on-dark rounded-[8px] py-2.5 px-3 text-sm placeholder:text-ink-on-dark-mute/50 focus:border-brand-frost outline-none transition-colors"
      />
    </div>
  );
}

export { WHATSAPP_NUMBER, EMAIL };
