/**
 * Planos comerciais — lista de RESERVA da página inicial (a vitrine real vem de /public/plans, editável no painel da plataforma).
 * Cobrança manual (PIX + comprovante pelo WhatsApp); sem gateway de pagamento.
 */
export interface PlanDef { id: string; name: string; priceCents: number | null; features: string[] }
export const PLANS: PlanDef[] = [
  { id: "basico", name: "Básico", priceCents: 25000, features: ["1 unidade", "Até 5 profissionais ativos", "IA: até 10 usos por dia"] },
  { id: "profissional", name: "Profissional", priceCents: 35000, features: ["Até 2 unidades", "Até 10 profissionais ativos", "IA: até 20 usos por dia"] },
  { id: "premium", name: "Premium", priceCents: 50000, features: ["Até 5 unidades", "Até 20 profissionais ativos", "IA: até 30 usos por dia"] },
];
