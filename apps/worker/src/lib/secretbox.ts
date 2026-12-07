/**
 * Cifra segredos de terceiros (chaves de API de IA) antes de ir ao D1: AES-256-GCM.
 * A chave de cifra vem do segredo `AI_KEY_SECRET` do Worker (nunca do banco). `aad` amarra o texto cifrado
 * à organização e ao registro: copiar o valor para outra linha/organização não decifra.
 * Formato: `v1.<iv base64url>.<texto cifrado base64url>`.
 */
const enc = new TextEncoder();
const dec = new TextDecoder();
export const MIN_SECRET_LEN = 32;

const b64 = (b: ArrayBuffer | Uint8Array): string => {
  const u = b instanceof Uint8Array ? b : new Uint8Array(b);
  let s = "";
  for (const x of u) s += String.fromCharCode(x);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
};
const unb64 = (s: string): Uint8Array => {
  const p = s.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (s.length % 4)) % 4);
  const bin = atob(p);
  const u = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  return u;
};

export const secretUsable = (secret: string | undefined): secret is string => typeof secret === "string" && secret.length >= MIN_SECRET_LEN;

async function key(secret: string): Promise<CryptoKey> {
  const raw = await crypto.subtle.digest("SHA-256", enc.encode(`naregua:secretbox:v1:${secret}`));
  return crypto.subtle.importKey("raw", raw, "AES-GCM", false, ["encrypt", "decrypt"]);
}

export async function seal(plain: string, secret: string, aad: string): Promise<string> {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv, additionalData: enc.encode(aad) }, await key(secret), enc.encode(plain));
  return `v1.${b64(iv)}.${b64(ct)}`;
}

/** Devolve `null` se o formato, o segredo ou o `aad` não conferem (nunca lança com detalhes). */
export async function open(sealed: string, secret: string, aad: string): Promise<string | null> {
  try {
    const [v, iv, ct] = sealed.split(".");
    if (v !== "v1" || !iv || !ct) return null;
    const pt = await crypto.subtle.decrypt({ name: "AES-GCM", iv: unb64(iv), additionalData: enc.encode(aad) }, await key(secret), unb64(ct));
    return dec.decode(pt);
  } catch {
    return null;
  }
}
