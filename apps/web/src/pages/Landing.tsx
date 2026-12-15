import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../lib/api";
import { APP_NAME, BILLING, OPERATOR } from "../config/app";
import { LegalFooter } from "../components/LegalFooter";
import { PLANS, type PlanDef } from "../config/plans";
import { LogoMark } from "../components/LogoMark";
import { BarberPole, Ico, type Tone } from "../components/Ico";
import { ArrowRight, Brain, CalendarCheck, CalendarClock, Check, MessageCircle, Sparkles, Users } from "lucide-react";
import { Notice, Button, Card, Logo } from "../components/ui";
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
  const startHref = "/entrar?novo=1";
  return (
    <div className="overflow-x-clip">
      <header className="sticky top-0 z-30 border-b border-line backdrop-blur-xl" style={{ background: "var(--bar-bg)" }}>
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
          <Logo />
          <nav className="flex items-center gap-2" aria-label="Principal">
            <Link to="/descobrir" className="hidden px-3 text-sm text-mute transition-colors hover:text-cream sm:inline">Encontrar barbearia</Link>
            {me ? <Link to={me.memberships.length ? "/app" : "/c"}><Button>Abrir</Button></Link> : <><Link to="/entrar"><Button variant="ghost">Entrar</Button></Link><Link to={startHref} className="hidden sm:block"><Button>Criar minha barbearia</Button></Link></>}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-16 px-4 pb-20 pt-8 sm:pt-14">
        {new URLSearchParams(window.location.search).has("conta-excluida") && <Notice kind="ok">Sua conta e seus dados pessoais foram excluídos. Obrigado por ter usado o NaRégua.</Notice>}
        <section className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rise space-y-5">
            <span className="chip !h-auto max-w-full !py-1.5"><Sparkles size={14} className="shrink-0 text-amber" />Agenda + WhatsApp + IA, sem mensalidade para começar</span>
            <p className="text-xs font-medium tracking-[0.18em] text-mute">SMART BARBER BUSINESS MANAGEMENT</p>
            <h1 className="text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">Seu negócio.<br />Seu controle.<br /><span className="text-amber">Sua evolução.</span></h1>
            <p className="max-w-xl text-lg text-mute">{APP_NAME} é a agenda e a gestão da sua barbearia: o cliente escolhe o barbeiro e o horário pelo celular, sem baixar nada, e você acompanha agenda, equipe e resultado em um só lugar.</p>
            <div className="flex flex-wrap gap-3">
              <Link to={startHref}><Button className="!min-h-12 gap-2 px-6 text-base">Criar minha barbearia <ArrowRight size={18} className="ml-1 inline" /></Button></Link>
              <Link to="/descobrir"><Button variant="ghost" className="!min-h-12 px-6 text-base">Encontrar uma barbearia</Button></Link>
            </div>
            <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-mute">
              {["Sem baixar app", "Cliente agenda sem cadastro", "Dados isolados por barbearia"].map((t) => <li key={t} className="flex items-center gap-1.5"><Check size={14} className="text-amber" />{t}</li>)}
            </ul>
          </div>
          <div className="land-glow flex items-center justify-center" aria-hidden="true">
            <div className="glass flex max-w-full items-center justify-center gap-4 !rounded-[28px] px-6 py-7 sm:gap-6 sm:px-10 sm:py-9">
              <BarberPole height={190} />
              <LogoMark size={150} />
            </div>
          </div>
        </section>

        <section aria-labelledby="rec" className="space-y-5">
          <div className="max-w-xl"><h2 id="rec" className="text-2xl font-bold tracking-tight sm:text-3xl">Tudo que a barbearia precisa, sem complicação</h2><p className="mt-1 text-mute">Pensado para o dia a dia: rápido no celular, claro no computador.</p></div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {([
              [CalendarCheck, "blue", "Agende em segundos", "Barbeiro, serviço e horário em poucos toques. Sem baixar app e sem cadastro obrigatório."],
              [CalendarClock, "amber", "Remarque sem ligar", "O cliente muda o horário sozinho dentro do prazo que você definir. O barbeiro é avisado."],
              [MessageCircle, "green", "Conversa direta", "Chat no app e atalhos de WhatsApp: confirmar, lembrar, avisar atraso e pós-atendimento."],
              [Users, "violet", "Dono vê todas as agendas", "Colunas por barbeiro, receita prevista e filtros. O barbeiro vê só a própria agenda."],
              [Brain, "teal", "IA que não para", "Cadastre quantos provedores quiser: se um falhar, o próximo assume sozinho."],
              [Sparkles, "red", "Monte seu visual", "O cliente tira uma selfie e recebe sugestões de corte, barba e roupa para a ocasião."],
            ] as [typeof Users, Tone, string, string][]).map(([I, tone, t, d]) => (
              <Card key={t} className="card-hover flex gap-3 !p-4"><Ico icon={I} tone={tone} size={44} /><div><h3 className="font-semibold">{t}</h3><p className="mt-0.5 text-sm text-mute">{d}</p></div></Card>
            ))}
          </div>
        </section>

        <section aria-labelledby="como" className="space-y-5">
          <h2 id="como" className="text-2xl font-bold tracking-tight sm:text-3xl">Comece em três passos</h2>
          <ol className="grid gap-3 sm:grid-cols-3">
            {[["Crie sua barbearia", "Cadastre unidade, serviços, equipe e horários."], ["Compartilhe o link", "Cole no Instagram e no WhatsApp ou use o QR Code no espelho."], ["Acompanhe o dia", "Agenda, comandas e indicadores no painel, no celular ou no computador."]].map(([t, d], i) => (
              <li key={t}><Card className="h-full !p-5"><span className="grid size-8 place-items-center rounded-full bg-amber text-sm font-bold text-ink">{i + 1}</span><h3 className="mt-3 font-semibold">{t}</h3><p className="mt-1 text-sm text-mute">{d}</p></Card></li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="planos" className="space-y-5">
          <h2 id="planos" className="text-2xl font-bold tracking-tight sm:text-3xl">Planos</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {plans.map((p) => (
              <Card key={p.id} className="!p-5"><h3 className="font-semibold">{p.name}</h3>
                <p className="mt-1 text-3xl font-bold tracking-tight text-amber">{p.priceCents === null ? "Em breve" : p.priceCents === 0 ? "Grátis" : <>{formatBRL(p.priceCents)}<span className="text-base font-medium text-mute">/mês</span></>}</p>
                {p.priceCents !== null && p.priceCents > 0 && <p className="text-xs text-mute">Renova a cada {BILLING.periodDays} dias por {formatBRL(p.priceCents)}, pago por PIX. Sem renovação automática.</p>}
                <ul className="mt-3 space-y-1.5 text-sm text-mute">{p.features.map((f) => <li key={f} className="flex gap-2"><Check size={14} className="mt-0.5 shrink-0 text-amber" />{f}</li>)}</ul></Card>
            ))}
          </div>
          <ul className="space-y-1.5 text-sm text-mute">
            <li><strong className="text-cream">Pagamento e renovação:</strong> cobrança manual por PIX a cada {BILLING.periodDays} dias, pelo mesmo valor do plano. Fale com o suporte pelo WhatsApp {OPERATOR.whatsapp}, pague e envie o comprovante. Após {BILLING.graceDays} dias de atraso o aplicativo é suspenso.</li>
            <li><strong className="text-cream">Cancelamento:</strong> quando quiser, sem multa e sem fidelidade, pela aba Plano do painel ou pelo WhatsApp. O acesso segue até o fim do período pago.</li>
            <li><strong className="text-cream">Reembolso:</strong> valor integral se pedir em até {BILLING.refundDays} dias do primeiro pagamento. <Link to="/termos#reembolso" className="underline">Ver regras</Link></li>
          </ul>
        </section>

        <section className="hero flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center sm:p-8">
          <div><h2 className="text-2xl font-bold tracking-tight">Pronto para organizar sua barbearia?</h2><p className="mt-1 text-mute">Crie sua conta em minutos. Pagamento por PIX, sem cartão.</p></div>
          <Link to={startHref}><Button className="!min-h-12 px-6 text-base">Criar minha barbearia</Button></Link>
        </section>

        <div className="space-y-4"><Logo /><LegalFooter /></div>
      </main>
    </div>
  );
}
