import { useState } from "react";
import { Button, Notice } from "./ui";

export interface BillingInfo { whatsapp: string | null; whatsappUrl: string | null; pixKey: string | null; pixCopyPaste: string | null; pixLink: string | null }

export const SUPPORT_RULE = "A cobrança ainda é manual: para mudar de plano, fale com o suporte pelo WhatsApp (75) 99966-0733. O contratante entra em contato com o suporte, faz o pagamento e envia o comprovante. Após dois dias de atraso o aplicativo será suspenso.";

/** Como pagar: PIX copia e cola (com o valor do plano), link do PIX e botão do WhatsApp do suporte. */
export function PayBox({ b }: { b: BillingInfo }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(b.pixCopyPaste ?? ""); setCopied(true); setTimeout(() => setCopied(false), 2500); } catch { setCopied(false); }
  };
  const wa = b.whatsappUrl ?? "https://wa.me/5575999660733";
  return (
    <div className="space-y-3">
      {b.pixCopyPaste && (
        <div className="space-y-2">
          <p className="text-sm font-medium">PIX copia e cola (já com o valor do plano)</p>
          <textarea readOnly rows={3} value={b.pixCopyPaste} onFocus={(e) => e.currentTarget.select()} className="w-full break-all rounded-[12px] border border-line bg-[var(--field-bg)] p-2 text-xs text-cream" aria-label="Código PIX copia e cola" />
          <Button onClick={() => void copy()}>{copied ? "Copiado!" : "Copiar código PIX"}</Button>
        </div>
      )}
      <div className="flex flex-wrap gap-2">
        {b.pixLink && <a href={b.pixLink} target="_blank" rel="noopener noreferrer" className="btn inline-flex min-h-11 items-center rounded-[var(--r-btn)] bg-[var(--btn-a,var(--a2))] px-4 text-sm font-semibold text-ink">Pagar pelo link PIX</a>}
        <a href={wa} target="_blank" rel="noopener noreferrer" className="btn inline-flex min-h-11 items-center rounded-[var(--r-btn)] border border-line bg-[var(--color-elev)] px-4 text-sm font-semibold text-cream">Enviar comprovante no WhatsApp</a>
      </div>
      {!b.pixCopyPaste && !b.pixLink && <Notice>O PIX ainda não foi configurado pelo suporte. Fale pelo WhatsApp para receber os dados de pagamento.</Notice>}
      <p className="text-xs text-mute">{SUPPORT_RULE}</p>
    </div>
  );
}
