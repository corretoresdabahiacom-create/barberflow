/** Monta o pedido HTTP do provedor de e-mail. Brevo (chaves "xkeysib-…") ou Resend (chaves "re_…"). */
export interface MailMsg { to: string; subject: string; body: string; unsubscribeUrl?: string | null }

export function parseFrom(from: string): { name?: string; email: string } {
  const m = /^\s*"?([^"<]*?)"?\s*<([^>]+)>\s*$/.exec(from);
  return m ? { name: m[1]!.trim() || undefined, email: m[2]!.trim() } : { email: from.trim() };
}

export function buildEmailRequest(apiKey: string, from: string, msg: MailMsg): { url: string; init: RequestInit } {
  const unsub = msg.unsubscribeUrl
    ? { "List-Unsubscribe": `<${msg.unsubscribeUrl}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" }
    : undefined;
  if (apiKey.startsWith("xkeysib-")) {
    const s = parseFrom(from);
    return {
      url: "https://api.brevo.com/v3/smtp/email",
      init: {
        method: "POST",
        headers: { "api-key": apiKey, "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify({
          sender: s.name ? { name: s.name, email: s.email } : { email: s.email },
          to: [{ email: msg.to }], subject: msg.subject, textContent: msg.body,
          ...(unsub ? { headers: unsub } : {}),
        }),
      },
    };
  }
  return {
    url: "https://api.resend.com/emails",
    init: {
      method: "POST",
      headers: { authorization: `Bearer ${apiKey}`, "content-type": "application/json" },
      body: JSON.stringify({ from, to: [msg.to], subject: msg.subject, text: msg.body, ...(unsub ? { headers: unsub } : {}) }),
    },
  };
}
