import { Link } from "react-router-dom";
import { APP_NAME, OPERATOR } from "../config/app";

/** Rodapé com os dados da empresa e os links legais. Usado em todas as páginas públicas. */
export function LegalFooter({ className = "" }: { className?: string }) {
  const year = new Date().getFullYear();
  return (
    <footer className={`space-y-2 border-t border-line pt-5 text-xs leading-relaxed text-mute ${className}`}>
      <nav aria-label="Documentos legais" className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
        <Link to="/termos" className="underline">Termos de Uso</Link>
        <Link to="/privacidade" className="underline">Privacidade e cookies</Link>
        <Link to="/termos#cancelamento" className="underline">Cancelamento e reembolso</Link>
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
