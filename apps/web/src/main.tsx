import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { App } from "./App";
import { AuthProvider } from "./lib/auth";
import "./styles.css";
import { applyAppearance, isPublicPath } from "./lib/theme";
import { startFaviconSpin } from "./lib/favicon";

// abre já com o tema pessoal salvo neste aparelho (páginas públicas usam a identidade da barbearia)
if (!isPublicPath(location.pathname)) applyAppearance(null);

startFaviconSpin();

if ("serviceWorker" in navigator && import.meta.env.PROD) {
  // Atualização automática: ao voltar para o app (ou a cada 10 min) procura versão nova;
  // quando o novo service worker assume, recarrega uma única vez para o app aberto não ficar velho.
  const hadController = !!navigator.serviceWorker.controller;
  let reloaded = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hadController || reloaded) return;
    reloaded = true;
    location.reload();
  });
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }).then((reg) => {
      const check = () => { reg.update().catch(() => { /* offline */ }); };
      document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") check(); });
      setInterval(check, 10 * 60 * 1000);
    }).catch(() => { /* PWA é opcional */ });
  });
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
