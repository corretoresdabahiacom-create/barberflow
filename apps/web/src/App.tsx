import { StyleAdvisor } from "./pages/Style";
import { Discover } from "./pages/Discover";
import { Unsubscribe } from "./pages/Unsubscribe";
import { Navigate, Route, Routes } from "react-router-dom";
import { InstallBanner } from "./components/InstallBanner";
import { AdminApp } from "./pages/admin/Admin";
import { CustomerPortal } from "./pages/Customer";
import { Landing } from "./pages/Landing";
import { Privacy, Terms } from "./pages/Legal";
import { Login } from "./pages/Login";
import { Platform } from "./pages/Platform";
import { ManageAppointment, PublicBooking } from "./pages/PublicBooking";
import { CardPage } from "./pages/CardPage";
import Site, { hostedSlug } from "./pages/Site";

export function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={hostedSlug() ? <Site hosted /> : <Landing />} />
        <Route path="/entrar" element={<Login />} />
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
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <InstallBanner />
    </>
  );
}
