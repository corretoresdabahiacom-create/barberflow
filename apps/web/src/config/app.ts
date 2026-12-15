/** Configuração editável do produto. Nada aqui é segredo (vai para o navegador). */
export const APP_NAME = import.meta.env.VITE_APP_NAME || "NaRégua";
export const SUPPORT_EMAIL = import.meta.env.VITE_SUPPORT_EMAIL || "";

/**
 * Dados da empresa que vende o NaRégua: aparecem no rodapé de todas as páginas públicas e nos Termos/Privacidade.
 * ÚNICO lugar para preencher. Pode vir das variáveis VITE_OPERATOR_* (build) ou ser escrito direto aqui.
 * Enquanto um campo mostrar o marcador entre colchetes, o app NÃO está pronto para vender.
 */
export const OPERATOR = {
  name: import.meta.env.VITE_OPERATOR_NAME || "[RAZÃO SOCIAL]",
  document: import.meta.env.VITE_OPERATOR_DOCUMENT || "[CNPJ]",
  address: import.meta.env.VITE_OPERATOR_ADDRESS || "[ENDEREÇO COMPLETO]",
  contactEmail: import.meta.env.VITE_PRIVACY_EMAIL || "[E-MAIL DE CONTATO]",
  /** WhatsApp do suporte (já usado na cobrança). */
  whatsapp: import.meta.env.VITE_OPERATOR_WHATSAPP || "(75) 99966-0733",
};
/** true enquanto algum dado da empresa ainda estiver com marcador "[...]". */
export const OPERATOR_INCOMPLETE = Object.values(OPERATOR).some((v) => /^\[.*\]$/.test(v));

/**
 * Regras de cobrança mostradas ao cliente (só exibição). Os prazos de cobrança precisam bater com
 * apps/worker/src/domain/billing.ts (PERIOD_DAYS e GRACE_DAYS), que é quem de fato renova e suspende.
 */
export const BILLING = {
  /** Cada pagamento libera este número de dias; a renovação é pelo mesmo valor do plano. */
  periodDays: 30,
  /** Dias de atraso tolerados antes da suspensão automática. */
  graceDays: 2,
  /** Direito de arrependimento (CDC, art. 49): reembolso integral pedido em até 7 dias do primeiro pagamento. */
  refundDays: 7,
};

export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY as string | undefined,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN as string | undefined,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID as string | undefined,
  appId: import.meta.env.VITE_FIREBASE_APP_ID as string | undefined,
};
export const firebaseConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.authDomain && firebaseConfig.projectId && firebaseConfig.appId);
/** Cloudflare Web Analytics (gratuito, sem cookies). Só carrega depois do consentimento "Estatística". Vazio = desligado. */
export const CF_BEACON_TOKEN = (import.meta.env.VITE_CF_BEACON_TOKEN as string | undefined) || "";
export const TURNSTILE_SITE_KEY = (import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined) || "";
