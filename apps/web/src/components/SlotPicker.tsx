import { useEffect, useMemo, useRef, useState } from "react";
import { api, errMsg } from "../lib/api";
import { addDaysStr, fmtTime, todayIn } from "../lib/dates";
import { Notice, Spinner } from "./ui";

/** Faixa de dias + horários agrupados (manhã/tarde/noite). Avança sozinha para o próximo dia com vaga. */
export function SlotPicker({ slug, professionalId, serviceIds, tz, maxDaysAhead, value, onChange }: {
  slug: string; professionalId: string; serviceIds: string[]; tz: string; maxDaysAhead: number; value: string; onChange: (iso: string) => void;
}) {
  const today = todayIn(tz);
  const days = useMemo(() => Array.from({ length: Math.min(Math.max(maxDaysAhead, 1), 30) + 1 }, (_, i) => addDaysStr(today, i)), [today, maxDaysAhead]);
  const [date, setDate] = useState(today);
  const [slots, setSlots] = useState<string[] | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const auto = useRef(1);
  const strip = useRef<HTMLDivElement>(null);
  const key = `${professionalId}|${serviceIds.join(",")}`;

  useEffect(() => { auto.current = 1; setDate(todayIn(tz)); }, [key, tz]);
  useEffect(() => {
    let live = true;
    setSlots(null); setErr(null);
    api<{ slots: string[] }>(`/public/units/${slug}/availability?professionalId=${professionalId}&serviceIds=${serviceIds.join(",")}&date=${date}`)
      .then((r) => {
        if (!live) return;
        if (r.slots.length === 0 && auto.current > 0 && auto.current <= 14) { auto.current += 1; setDate(addDaysStr(date, 1)); return; }
        auto.current = 0; setSlots(r.slots);
      })
      .catch((e) => { if (live) { setSlots([]); setErr(errMsg(e)); } });
    return () => { live = false; };
  }, [slug, professionalId, serviceIds, date]);
  useEffect(() => { strip.current?.querySelector('[aria-pressed="true"]')?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" }); }, [date]);

  const hour = (iso: string) => Number(new Date(iso).toLocaleString("en-GB", { hour: "2-digit", hour12: false, timeZone: tz }));
  const groups: [string, string[]][] = [["Manhã", []], ["Tarde", []], ["Noite", []]];
  for (const s of slots ?? []) groups[hour(s) < 12 ? 0 : hour(s) < 18 ? 1 : 2]![1].push(s);

  return (
    <div className="space-y-3">
      <div ref={strip} className="hscroll" role="group" aria-label="Dias">
        {days.map((d) => {
          const dt = new Date(`${d}T12:00:00Z`);
          return (
            <button key={d} type="button" className="dayc" aria-pressed={d === date} onClick={() => { auto.current = 0; setDate(d); }}>
              <span className="text-[0.68rem] uppercase opacity-75">{d === today ? "hoje" : dt.toLocaleDateString("pt-BR", { weekday: "short", timeZone: "UTC" }).replace(".", "")}</span>
              <span className="text-xl font-bold leading-none">{dt.getUTCDate()}</span>
              <span className="text-[0.68rem] opacity-75">{dt.toLocaleDateString("pt-BR", { month: "short", timeZone: "UTC" }).replace(".", "")}</span>
            </button>
          );
        })}
      </div>
      {err && <Notice kind="error">{err}</Notice>}
      {slots === null ? <Spinner /> : slots.length === 0 ? <Notice>Sem horários neste dia. Escolha outro dia na faixa acima.</Notice> : (
        <div className="space-y-3" role="radiogroup" aria-label="Horários">
          {groups.filter(([, l]) => l.length > 0).map(([name, list]) => (
            <div key={name} className="space-y-1.5">
              <div className="text-xs uppercase tracking-wide text-mute">{name}</div>
              <div className="grid grid-cols-4 gap-2">
                {list.map((s) => <button key={s} type="button" role="radio" aria-checked={value === s} className="slot" onClick={() => onChange(s)}>{fmtTime(s, tz)}</button>)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
