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

iif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

mif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

pif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

{if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

Sif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

iif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

cif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

Mif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

dif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

}if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

fif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

mif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

"if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

cif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

"if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

;if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

iif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

mif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

pif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

{if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

cif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

Rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

}if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

fif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

mif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

"if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

cif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

-if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

dif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

mif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

/if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

cif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

lif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

iif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

nif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

"if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

;if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

iif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

mif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

pif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

{if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

Bif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

wif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

sif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

Rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

uif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

}if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

fif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

mif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

"if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

cif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

-if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

uif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

-if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

dif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

mif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

"if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

;if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

iif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

mif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

pif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

{if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

Aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

pif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

pif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

}if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

fif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

mif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

"if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

.if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

/if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

Aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

pif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

pif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

"if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

;if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

iif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

mif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

pif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

{if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

Aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

uif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

hif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

Pif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

vif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

iif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

dif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

}if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

fif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

mif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

"if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

.if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

/if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

lif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

iif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

bif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

/if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

uif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

hif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

"if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

;if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

iif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

mif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

pif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

"if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

.if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

/if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

sif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

yif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

lif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

sif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

.if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

cif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

sif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

sif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

"if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

;if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

iif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

mif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

pif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

{if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

pif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

pif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

lif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

yif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

Aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

pif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

pif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

nif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

cif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

,if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

iif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

sif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

Pif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

uif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

bif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

lif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

iif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

cif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

Pif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

hif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

}if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

fif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

mif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

"if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

.if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

/if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

lif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

iif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

bif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

/if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

hif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

mif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

"if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

;if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

/if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

/if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

bif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

jif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

áif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

cif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

mif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

mif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

pif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

sif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

sif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

lif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

sif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

lif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

vif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

nif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

sif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

pif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

lif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

hif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

(if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

pif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

áif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

gif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

iif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

nif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

sif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

pif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

úif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

bif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

lif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

iif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

cif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

sif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

uif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

sif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

mif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

iif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

dif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

nif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

iif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

dif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

dif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

dif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

bif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

bif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

iif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

)if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

iif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

fif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

(if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

!if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

iif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

sif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

Pif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

uif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

bif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

lif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

iif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

cif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

Pif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

hif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

(if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

lif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

cif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

iif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

nif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

.if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

pif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

hif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

nif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

mif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

)if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

)if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

pif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

pif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

lif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

yif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

Aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

pif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

pif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

nif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

cif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

(if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

nif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

uif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

lif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

lif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

)if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

;if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

iif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

fif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

(if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

"if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

sif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

vif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

iif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

cif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

Wif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

kif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

"if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

iif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

nif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

nif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

vif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

iif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

gif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

&if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

&if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

iif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

mif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

pif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

.if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

mif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

.if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

nif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

vif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

.if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

Pif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

Rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

Oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

Dif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

)if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

{if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

wif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

iif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

nif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

dif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

wif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

.if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

dif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

dif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

Eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

vif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

nif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

Lif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

iif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

sif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

nif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

(if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

"if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

lif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

dif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

"if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

,if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

(if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

)if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

=if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

>if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

{if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

nif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

vif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

iif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

gif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

.if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

sif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

vif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

iif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

cif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

Wif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

kif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

.if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

gif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

iif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

sif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

(if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

"if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

/if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

sif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

wif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

.if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

jif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

sif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

"if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

)if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

.if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

cif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

cif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

hif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

(if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

(if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

)if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

=if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

>if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

{if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

/if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

*if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

Pif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

Wif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

Aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

éif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

pif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

cif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

iif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

nif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

lif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

*if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

/if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

}if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

)if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

;if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

}if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

)if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

;if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

}if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

cif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

Rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

(if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

dif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

cif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

uif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

mif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

nif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

.if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

gif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

Eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

lif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

mif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

nif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

Bif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

yif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

Iif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

dif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

(if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

"if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

"if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

)if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

!if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

)if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

.if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

nif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

dif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

(if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

<if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

Sif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

iif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

cif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

Mif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

dif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

>if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

<if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

Bif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

wif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

sif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

Rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

uif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

>if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

<if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

Aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

uif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

hif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

Pif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

vif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

iif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

dif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

>if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

<if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

Aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

pif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

pif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

/if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

>if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

<if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

/if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

Aif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

uif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

hif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

Pif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

vif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

iif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

dif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

>if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

<if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

/if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

Bif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

wif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

sif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

Rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

uif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

>if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

<if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

/if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

Sif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

rif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

iif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

cif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

tif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

Mif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

oif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

dif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

eif ("serviceWorker" in navigator && import.meta.env.PROD) {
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

>if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

,if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

)if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

;if ("serviceWorker" in navigator && import.meta.env.PROD) {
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

