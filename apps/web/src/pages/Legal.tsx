import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { COOKIES, FAQ, LEGAL_VERSION, PRIVACY, TERMS, type Section } from "../content/legal";
import { openCookiePrefs } from "../lib/consent";
import { Button } from "../components/ui";
import { Notice } from "../components/ui";
import { Shell } from "./PublicBooking";

function Doc({ title, sections, children }: { title: string; sections: Section[]; children?: React.ReactNode }) {
  const { hash } = useLocation();
  // Links como /termos#cancelamento levam direto à seção.
  useEffect(() => { if (hash) document.getElementById(hash.slice(1))?.scrollIntoView(); }, [hash]);
  return (
    <Shell title={title}>
      <Notice kind="warn">Rascunho em revisão (versão {LEGAL_VERSION}). Não constitui aconselhamento jurídico.</Notice>
      {sections.map((s) => (
        <section key={s.title} id={s.id} className="scroll-mt-4 space-y-2">
          <h2 className="font-semibold">{s.title}</h2>
          {s.body.map((p, i) => <p key={i} className="text-sm leading-relaxed text-mute">{p}</p>)}
        </section>
      ))}
      {children}
      <Link to="/" className="text-sm text-amber underline">Voltar</Link>
    </Shell>
  );
}
export const Terms = () => <Doc title="Termos de Uso" sections={TERMS} />;
export const Privacy = () => <Doc title="Política de Privacidade" sections={PRIVACY} />;
export const Cookies = () => <Doc title="Política de Cookies" sections={COOKIES}><Button variant="ghost" onClick={openCookiePrefs}>Mudar minhas preferências de cookies</Button></Doc>;
export const Faq = () => <Doc title="Perguntas frequentes" sections={FAQ} />;
