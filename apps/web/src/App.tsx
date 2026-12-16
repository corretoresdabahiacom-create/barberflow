import { StyleAdvisor } from "./pages/Style";
import { Discover } from "./pages/Discover";
import { Unsubscribe } from "./pages/Unsubscribe";
import { Navigate, Route, Routes, useSearchParams } from "react-router-dom";
import { BackBar } from "./components/BackButton";
import { Spinner } from "./components/ui";
import { homePath, isStaff, useAuth } from "./lib/auth";
import { InstallBanner } from "./components/InstallBanner";
import { CookieBanner } from "./components/CookieBanner";
import { AdminApp } from "./pages/admin/Admin";
import { CustomerPortal } from "./pages/Customer";
import { Landing } from "./pages/Landing";
import { Cookies, Faq, Privacy, Terms } from "./pages/Legal";
import { Login } from "./pages/Login";
import { Account } from "./pages/Account";
import { Platform } from "./pages/Platform";
import { ManageAppointment, PublicBooking } from "./pages/PublicBooking";
import { CardPage } from "./pages/CardPage";
import Site, { hostedSlug } from "./pages/Site";

/** Abertura do app: equipe (dono, gerente, barbeiro) vai direto para o Início do painel; cliente, para "Meus horários" ao abrir o app instalado (no navegador ele ainda vê a apresentação). Sem login: apresentação. */
function Root() {
  const auth = useAuth();
  const [sp] = useSearchParams();
  const installed = sp.get("source") === "pwa" || (typeof matchMedia === "function" && matchMedia("(display-mode: standalone)").matches);
  if (auth.me && (isStaff(auth.me) || installed)) return <Navigate to={homePath(auth.me)} replace />;
  if (installed && auth.user && !auth.me && !auth.meError) return <div className="p-6"><Spinner /></div>;
  return <Landing />;
}

export function App() {
  return (
    <>
      <BackBar />
      <Routes>
        <Route path="/" element={hostedSlug() ? <Site hosted /> : <Root />} />
        <Route path="/entrar" element={<Login />} />
        <Route path="/conta" element={<Account />} />
        <Route path="/b/:slug" element={<PublicBooking />} />
        <Route path="/s/:slug" element={<Site />} />
        <Route path="/k/:slug" element={<CardPage />} />
        <Route path="/b/:slug/estilo" element={<StyleAdvisor />} />
        <Route path="/agendamento/:id" element={<ManageAppointment />} />
        <Route path="/c" element={<CustomerPortal />} />
        <Route path="/app/*" element={<AdminApp />} />
        <Route path="/descobrir" element={<Discover />} />
        <Route path="/plataforma" element={<Platform />} />
        <Route path="/sair" element={<Unsubscribe />} />
        <Route path="/termos" element={<Terms />} />
        <Route path="/privacidade" element={<Privacy />} />
        <Route path="/cookies" element={<Cookies />} />
        <Route path="/ajuda" element={<Faq />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <InstallBanner />
      <CookieBanner />
    </>
  );
}
