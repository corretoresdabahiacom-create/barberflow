import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../lib/api";
import { APP_NAME } from "../config/app";
import { PLANS, type PlanDef } from "../config/plans";
import { LogoMark } from "../components/LogoMark";
import { BarberPole, Ico, type Tone } from "../components/Ico";
import { Brain, CalendarCheck, CalendarClock, MessageCircle, Sparkles, Users } from "lucide-react";
import { Button, Card, Logo } from "../components/ui";
import { formatBRL } from "@naregua/shared";
import { useAuth } from "../lib/auth";

interface ApiPlan { id: string; name: string; price_cents: number | null; max_units: number | null; max_professionals: number | null; ai_daily_quota: number; allow_network: number }
const planFeatures = (p: ApiPlan): string[] => [
  p.max_units === null ? "Unidades ilimitadas" : `Até ${p.max_units} unidade(s)`,
  p.max_professionals === null ? "Profissionais ilimitados" : `Até ${p.max_professionals} profissionais`,
  ...(p.ai_daily_quota > 0 ? [`IA assistiva (${p.ai_daily_quota}/dia)`] : []),
  ...(p.allow_network ? ["Rede/franquia com relatório agregado"] : []),
];

export function Landing() {
  const { me } = useAuth();
  const [plans, setPlans] = useState<PlanDef[]>(PLANS);
  // Planos vêm do servidor (editáveis pelo operador); se falhar, mostra a lista estática de reserva.
  useEffect(() => { api<{ plans: ApiPlan[] }>("/public/plans").then((d) => setPlans(d.plans.map((p) => ({ id: p.id, name: p.name, priceCents: p.price_cents, features: planFeatures(p) })))).catch(() => undefined); }, []);
  return (
    <main className="mx-auto max-w-4xl space-y-8 px-4 pb-20 pt-[max(1.5rem,env(safe-area-inset-top))]">
      <header className="flex items-center justify-between"><Logo /><nav className="flex gap-2">
        {me ? <Link to={me.memberships.length ? "/app" : "/c"}><Button>Abrir</Button></Link> : <Link to="/entrar"><Button variant="ghost">Entrar</Button></Link>}
      </nav></header>
      <section className="hero rise grid items-center gap-5 p-6 sm:grid-cols-[1fr_auto] sm:p-8">
        <div className="space-y-4">
          <span className="chip"><Sparkles size={14} className="text-amber" />Agenda + WhatsApp + IA, sem mensalidade para começar</span>
          <h1 className="text-4xl font-extrabold leading-[1.05] sm:text-5xl">Cabelo na <span className="bg-gradient-to-br from-[#ffd166] to-[#e8a23a] bg-clip-text text-transparent">régua</span>.<br />Agenda também.</h1>
          <p className="max-w-xl text-mute">{APP_NAME} é a agenda online da sua barbearia: o cliente escolhe o barbeiro e o horário pelo celular, sem baixar nada, remarca em 1 toque e fala com você pelo app ou WhatsApp.</p>
          <div className="flex flex-wrap gap-3"><Link to="/entrar?novo=1"><Button className="!min-h-12 px-5">Criar minha barbearia</Button></Link><Link to="/descobrir"><Button variant="ghost" className="!min-h-12">Encontrar uma barbearia</Button></Link></div>
        </div>
        <div className="flex items-center justify-center gap-4"><BarberPole height={150} /><LogoMark size={120} /></div>
      </section>
      <section className="grid gap-3 sm:grid-cols-2">
        {([
          [CalendarCheck, "blue", "Agende em segundos", "Barbeiro, serviço e horário em 4 toques. Sem baixar app, sem cadastro obrigatório."],
          [CalendarClock, "amber", "Remarque sem ligar", "O cliente muda o horário sozinho dentro do prazo que você definir. O barbeiro é avisado."],
          [MessageCircle, "green", "Conversa direta", "Chat dentro do app e atalhos de WhatsApp: confirmar, lembrar, avisar atraso, pós-atendimento."],
          [Users, "violet", "Dono vê todas as agendas", "Colunas por barbeiro, receita prevista e filtros. Barbeiro vê só a própria agenda."],
          [Brain, "teal", "IA que não para", "Cadastre quantos provedores quiser: se um falhar, o próximo assume sozinho."],
          [Sparkles, "red", "Monte seu visual", "O cliente tira uma selfie e recebe corte, barba e roupa para a ocasião."],
        ] as [typeof Users, Tone, string, string][]).map(([I, tone, t, d]) => (
          <Card key={t} className="flex gap-3 !p-4"><Ico icon={I} tone={tone} size={46} /><div><h2 className="font-bold">{t}</h2><p className="mt-0.5 text-sm text-mute">{d}</p></div></Card>
        ))}
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-bold">Planos</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {plans.map((p) => (
            <Card key={p.id}><h3 className="font-semibold">{p.name}</h3>
              <p className="text-2xl font-bold text-amber">{p.priceCents === null ? "Em breve" : p.priceCents === 0 ? "Grátis" : formatBRL(p.priceCents)}</p>
              <ul className="mt-2 list-disc pl-5 text-sm text-mute">{p.features.map((f) => <li key={f}>{f}</li>)}</ul></Card>
          ))}
        </div>
      </section>
      <footer className="flex gap-4 text-sm text-mute"><Link to="/termos" className="underline">Termos</Link><Link to="/privacidade" className="underline">Privacidade</Link></footer>
    </main>
  );
}
