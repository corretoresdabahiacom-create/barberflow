import { Link } from "react-router-dom";
import { APP_NAME, OPERATOR } from "../config/app";
import { openCookiePrefs } from "../lib/consent";

/** Rodapé com os dados da empresa e os links legais. Usado em todas as páginas públicas. */
export function LegalFooter({ className = "" }: { className?: string }) {
  const year = new Date().getFullYear();
  return (
    <footer className={`space-y-2 border-t border-line pt-5 text-xs leading-relaxed text-mute ${className}`}>
      <nav aria-label="Documentos legais" className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
        <Link to="/termos" className="underline">Termos de Uso</Link>
        <Link to="/privacidade" className="underline">Privacidade</Link>
        <Link to="/cookies" className="underline">Cookies</Link>
        <button type="button" className="underline" onClick={openCookiePrefs}>Preferências de cookies</button>
        <Link to="/ajuda" className="underline">Perguntas frequentes</Link>
        <Link to="/termos#cancelamento" className="underline">Cancelamento e reembolso</Link>
        <Link to="/conta" className="underline">Meus dados</Link>
      </nav>
      <p>
        © {year} {APP_NAME} · {OPERATOR.name} · CNPJ {OPERATOR.document}
        <br />
        {OPERATOR.address}
        <br />
        Contato: {OPERATOR.contactEmail} · WhatsApp {OPERATOR.whatsapp}
      </p>
    </footer>
  );
}
