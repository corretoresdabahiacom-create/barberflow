import { Baby, Brush, Crown, Droplets, Flame, Scissors, Sparkles, Waves, type LucideIcon } from "lucide-react";
import type { Tone } from "../components/Ico";

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const RULES: [RegExp, LucideIcon, Tone][] = [
  [/(corte|cabelo).*(barba)|combo|completo|\+/, Crown, "violet"],
  [/barba|bigode|navalha/, Flame, "red"],
  [/sobrancelha|design/, Sparkles, "teal"],
  [/pigment|colora|tint|luzes|platin|descolor/, Brush, "blue"],
  [/lav|hidrat|spa|relax|massag/, Droplets, "teal"],
  [/infantil|crianca|kids/, Baby, "green"],
  [/alisa|progress|selagem|quimica|ondul|cachos/, Waves, "violet"],
  [/corte|degrade|social|machine|tesoura|cabelo/, Scissors, "amber"],
];
export function iconFor(name: string): LucideIcon { const n = norm(name); return RULES.find(([r]) => r.test(n))?.[1] ?? Scissors; }
export function toneFor(name: string): Tone { const n = norm(name); return RULES.find(([r]) => r.test(n))?.[2] ?? "amber"; }
