/**
 * Regras de senha no cadastro (e na troca): mínimo 8 e máximo 128 caracteres, não pode ser uma senha comum, nem conter o
 * e-mail/nome, nem aparecer em vazamentos conhecidos. A senha nunca sai do navegador: para a checagem de vazamento vão só os
 * 5 primeiros caracteres do hash SHA-1 (k-anonimato do serviço Have I Been Pwned), com preenchimento contra análise de tamanho.
 * O Firebase guarda a senha com hash forte (scrypt); o NaRégua nunca recebe nem armazena senha.
 */
export const PASSWORD_MIN = 8;
export const PASSWORD_MAX = 128;

const COMMON = new Set([
  "12345678", "123456789", "1234567890", "12345678910", "87654321", "11111111", "00000000", "12341234", "11223344", "123123123",
  "password", "password1", "password123", "senha123", "senha1234", "senhasenha", "minhasenha", "qwertyui", "qwerty123", "asdfghjk",
  "abcd1234", "abc12345", "1q2w3e4r", "1q2w3e4r5t", "q1w2e3r4", "iloveyou", "brasil123", "brasil2026", "flamengo", "corinthians",
  "palmeiras", "saopaulo", "vasco123", "gremio123", "bahia123", "vitoria1", "barbearia", "barbeiro", "naregua1", "naregua123",
  "admin123", "administrador", "mudar123", "trocar123", "teste123", "testando", "deusefiel", "jesus123", "amor1234", "familia1",
]);

export function passwordProblem(pw: string, ctx: { email?: string; name?: string } = {}): string | null {
  if (pw.length < PASSWORD_MIN) return `Use pelo menos ${PASSWORD_MIN} caracteres.`;
  if (pw.length > PASSWORD_MAX) return `Use no máximo ${PASSWORD_MAX} caracteres.`;
  const low = pw.toLowerCase();
  if (COMMON.has(low) || /^(.)\1+$/.test(pw) || /^(0123456789|123456789|abcdefgh)/.test(low)) return "Essa senha é muito comum. Escolha outra.";
  const user = (ctx.email ?? "").split("@")[0]?.toLowerCase() ?? "";
  if (user.length >= 4 && low.includes(user)) return "A senha não pode conter o seu e-mail.";
  const first = (ctx.name ?? "").trim().split(/\s+/)[0]?.toLowerCase() ?? "";
  if (first.length >= 4 && low.includes(first)) return "A senha não pode conter o seu nome.";
  return null;
}

/** true se a senha aparece em vazamentos públicos. Em falha de rede, não bloqueia (retorna false). */
export async function passwordLeaked(pw: string): Promise<boolean> {
  try {
    const buf = await crypto.subtle.digest("SHA-1", new TextEncoder().encode(pw));
    const hex = [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("").toUpperCase();
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 4000);
    const res = await fetch(`https://api.pwnedpasswords.com/range/${hex.slice(0, 5)}`, { headers: { "Add-Padding": "true" }, signal: ctl.signal, credentials: "omit", referrerPolicy: "no-referrer" });
    clearTimeout(t);
    if (!res.ok) return false;
    const suffix = hex.slice(5);
    return (await res.text()).split("\n").some((l) => { const [h, n] = l.trim().split(":"); return h === suffix && Number(n) > 0; });
  } catch {
    return false;
  }
}
