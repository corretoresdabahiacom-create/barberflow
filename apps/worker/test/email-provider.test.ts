import { describe, expect, it } from "vitest";
import { buildEmailRequest, parseFrom } from "../src/lib/emailProvider";

describe("provedor de e-mail", () => {
  it("interpreta remetente com e sem nome", () => {
    expect(parseFrom("NaRégua <a@b.com>")).toEqual({ name: "NaRégua", email: "a@b.com" });
    expect(parseFrom("a@b.com")).toEqual({ email: "a@b.com" });
  });
  it("chave xkeysib- usa o Brevo", () => {
    const r = buildEmailRequest("xkeysib-abc", "Shop <a@b.com>", { to: "c@d.com", subject: "S", body: "B", unsubscribeUrl: "https://x/u" });
    expect(r.url).toBe("https://api.brevo.com/v3/smtp/email");
    expect((r.init.headers as Record<string, string>)["api-key"]).toBe("xkeysib-abc");
    const b = JSON.parse(r.init.body as string);
    expect(b).toMatchObject({ sender: { name: "Shop", email: "a@b.com" }, to: [{ email: "c@d.com" }], subject: "S", textContent: "B" });
    expect(b.headers["List-Unsubscribe"]).toBe("<https://x/u>");
  });
  it("outras chaves usam o Resend", () => {
    const r = buildEmailRequest("re_123", "a@b.com", { to: "c@d.com", subject: "S", body: "B" });
    expect(r.url).toBe("https://api.resend.com/emails");
    expect(JSON.parse(r.init.body as string)).toMatchObject({ from: "a@b.com", to: ["c@d.com"], text: "B" });
  });
});
