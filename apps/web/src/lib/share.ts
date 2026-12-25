/** Utilidades gratuitas de comunicação: WhatsApp (wa.me), calendário (.ics) e mapa. Nada passa por servidor. */

export function waLink(phone: string | null | undefined, text: string): string | null {
  const d = (phone ?? "").replace(/\D/g, "");
  if (d.length < 10) return null;
  const num = d.startsWith("55") && d.length >= 12 ? d : `55${d}`;
  return `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
}

export const mapsLink = (addr: string | null | undefined): string | null => (addr ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addr)}` : null);

const fmt = (iso: string) => new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r\n|\r|\n/g, "\\n");

/** Baixa um evento .ics (abre no calendário do celular/computador). */
export function downloadIcs(o: { id: string; title: string; startsAt: string; endsAt?: string; location?: string | null; description?: string }): void {
  const end = o.endsAt ?? new Date(Date.parse(o.startsAt) + 45 * 60_000).toISOString();
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//NaRegua//PT-BR//", "BEGIN:VEVENT", `UID:${o.id}@naregua`, `DTSTAMP:${fmt(new Date().toISOString())}`,
    `DTSTART:${fmt(o.startsAt)}`, `DTEND:${fmt(end)}`, `SUMMARY:${esc(o.title)}`, ...(o.location ? [`LOCATION:${esc(o.location)}`] : []), ...(o.description ? [`DESCRIPTION:${esc(o.description)}`] : []),
    "BEGIN:VALARM", "TRIGGER:-PT2H", "ACTION:DISPLAY", "DESCRIPTION:Lembrete", "END:VALARM", "END:VEVENT", "END:VCALENDAR"];
  const url = URL.createObjectURL(new Blob([lines.join("\r\n")], { type: "text/calendar" }));
  const a = document.createElement("a");
  a.href = url; a.download = "agendamento.ics";
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

/** "em 3 h", "amanhã", "em 5 dias"… */
export function until(iso: string, now = Date.now()): string {
  const m = Math.round((Date.parse(iso) - now) / 60000);
  if (m < 0) return "já passou";
  if (m < 60) return `em ${m} min`;
  if (m < 60 * 24) return `em ${Math.round(m / 60)} h`;
  const d = Math.round(m / 1440);
  return d === 1 ? "amanhã" : `em ${d} dias`;
}
