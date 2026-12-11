import { Banknote, BarChart3, Bell, Brain, Camera, CalendarDays, Contact, Crown, Gauge, KeyRound, LayoutDashboard, Megaphone, MessageCircle, Network, Package, Palette, Paintbrush, Globe, ReceiptText, Scissors, Settings as Cog, Sparkles, Wallet, Workflow, type LucideIcon } from "lucide-react";
import type { Tone } from "../../components/Ico";

export interface NavItem { to: string; label: string; short?: string; icon: LucideIcon; tone: Tone; perm?: string }
export const NAV: [string, NavItem[]][] = [
  ["Principal", [
    { to: "inicio", label: "Início", icon: LayoutDashboard, tone: "amber" },
    { to: "agenda", label: "Agenda", icon: CalendarDays, tone: "blue" },
    { to: "estudio", label: "Estúdio", icon: Camera, tone: "violet", perm: "studio.use" },
    { to: "comandas", label: "Comandas", icon: ReceiptText, tone: "amber", perm: "agenda.read" },
    { to: "conversas", label: "Conversas", short: "Chat", icon: MessageCircle, tone: "green", perm: "chat.read" },
    { to: "clientes", label: "Clientes", icon: Contact, tone: "violet", perm: "customer.read" },
  ]],
  ["Gestão", [
    { to: "profissionais", label: "Equipe de trabalho", icon: Scissors, tone: "amber", perm: "catalog.read" },
    { to: "servicos", label: "Serviços", icon: Sparkles, tone: "teal", perm: "catalog.read" },
    { to: "acessos", label: "Acessos", icon: KeyRound, tone: "slate", perm: "user.manage" },
    { to: "estoque", label: "Estoque", icon: Package, tone: "blue", perm: "stock.read" },
  ]],
  ["Dinheiro", [
    { to: "financeiro", label: "Financeiro", icon: Wallet, tone: "green", perm: "finance.read" },
    { to: "indicadores", label: "Indicadores", icon: Gauge, tone: "amber", perm: "report.read" },
    { to: "clube", label: "Clube", icon: Crown, tone: "violet", perm: "org.manage" },
    { to: "relatorios", label: "Relatórios", icon: BarChart3, tone: "violet", perm: "report.read" },
  ]],
  ["Crescer", [
    { to: "campanhas", label: "Campanhas", icon: Megaphone, tone: "red", perm: "marketing.manage" },
    { to: "automacao", label: "Automação", icon: Workflow, tone: "teal", perm: "org.manage" },
    { to: "ia", label: "IA", icon: Brain, tone: "violet", perm: "ai.use" },
    { to: "rede", label: "Rede", icon: Network, tone: "blue", perm: "org.manage" },
  ]],
  ["Conta", [
    { to: "plano", label: "Plano", icon: Banknote, tone: "amber", perm: "org.manage" },
    { to: "avisos", label: "Avisos", icon: Bell, tone: "red" },
    { to: "aparencia", label: "Aparência", icon: Paintbrush, tone: "violet" },
    { to: "site", label: "Site da barbearia", short: "Site", icon: Globe, tone: "blue", perm: "org.manage" },
    { to: "personalizar", label: "Personalizar", icon: Palette, tone: "violet" },
    { to: "ajustes", label: "Ajustes", icon: Cog, tone: "slate", perm: "agenda.read" },
  ]],
];

