import QRCode from "qrcode";
import { effectiveTheme, onColor, themeInfo, type CustomAppearance } from "@naregua/shared";

/** Dados públicos do cartão da barbearia (GET /api/public/units/:slug/card). */
export interface CardInfo {
  name: string; unitName: string; tagline: string | null; logo: string | null;
  theme?: string; custom?: CustomAppearance | null;
  phone: string | null; whatsapp: string | null; instagram: string | null; facebook: string | null;
  address: string | null; hoursNote: string | null; bookingSlug: string; siteSlug: string | null;
}

const W = 1063, H = 591; // 90 x 50 mm a 300 dpi, igual ao cartão impresso
const FONT = `font-family="Inter, -apple-system, 'SF Pro Display', 'Helvetica Neue', 'DejaVu Sans', Arial, sans-serif"`;
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const LOGO_OK = /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/;

/** Cores do cartão: as do visual público da barbearia (tema + personalização), sempre com texto legível. */
export function cardPalette(theme?: string, custom?: CustomAppearance | null) {
  const t = themeInfo(effectiveTheme(theme ?? "premium-dark", custom));
  const c = custom ?? {};
  const bg = c.background ?? t.bg, fg = c.text ?? t.text, ac = c.button ?? c.primary ?? t.accent;
  return { bg, fg, ac, onAc: onColor(ac), muted: c.text ? fg : t.text2, dark: t.dark };
}

function wrap(s: string, max: number, lines: number): string[] {
  const out: string[] = []; let cur = "";
  for (const w of s.split(/\s+/).filter(Boolean)) {
    if (cur && (cur + " " + w).length > max) { out.push(cur); cur = w; } else cur = cur ? `${cur} ${w}` : w;
  }
  if (cur) out.push(cur);
  if (out.length > lines) { const keep = out.slice(0, lines); keep[lines - 1] = (keep[lines - 1]! + " " + out.slice(lines).join(" ")).slice(0, max - 1) + "…"; return keep; }
  return out;
}

const initials = (s: string) => s.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join("") || "•";

function qrPaths(text: string, x: number, y: number, box: number, color: string): string {
  const qr = QRCode.create(text, { errorCorrectionLevel: "M" });
  const n = qr.modules.size, cell = box / n;
  let d = "";
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (qr.modules.data[r * n + c]) d += `M${(x + c * cell).toFixed(2)} ${(y + r * cell).toFixed(2)}h${cell.toFixed(2)}v${cell.toFixed(2)}h-${cell.toFixed(2)}z`;
  return `<path d="${d}" fill="${color}"/>`;
}

const shortUrl = (u: string) => { const t = u.replace(/^https?:\/\//, ""); return t.length > 46 ? `${t.slice(0, 28)}…${t.slice(-17)}` : t; };

/** Cartão da barbearia em SVG (90 × 50 mm): logo, nome, frase, QR Code e link. Gerado no aparelho; nada vai a servidor. */
export function cardSvg(info: CardInfo, url: string): string {
  const P = cardPalette(info.theme, info.custom);
  const nameLines = wrap(info.name, 17, 2);
  const nameSize = nameLines.length > 1 || info.name.length > 15 ? 56 : 68;
  const tag = wrap(info.tagline || "Corte, barba e estilo com hora marcada.", 34, 2);
  const nameY = 262;
  const logo = info.logo && LOGO_OK.test(info.logo)
    ? `<rect x="64" y="56" width="130" height="130" rx="28" fill="#ffffff"/><image href="${info.logo}" x="72" y="64" width="114" height="114" preserveAspectRatio="xMidYMid meet"/>`
    : `<circle cx="129" cy="121" r="65" fill="${P.ac}"/><text x="129" y="140" text-anchor="middle" font-size="50" font-weight="700" fill="${P.onAc}" ${FONT}>${esc(initials(info.name))}</text>`;
  const qrX = W - 64 - 330, qrY = (H - 330) / 2 - 18;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<rect width="${W}" height="${H}" fill="${P.bg}"/>
<rect width="16" height="${H}" fill="${P.ac}"/>
${logo}
${nameLines.map((l, i) => `<text x="64" y="${nameY + i * (nameSize + 8)}" font-size="${nameSize}" font-weight="700" fill="${P.fg}" ${FONT}>${esc(l)}</text>`).join("")}
${tag.map((l, i) => `<text x="64" y="${nameY + nameLines.length * (nameSize + 8) + 6 + i * 36}" font-size="27" fill="${P.muted}" ${FONT}>${esc(l)}</text>`).join("")}
<rect x="64" y="${H - 84}" width="64" height="6" rx="3" fill="${P.ac}"/>
<text x="64" y="${H - 42}" font-size="23" font-weight="600" fill="${P.fg}" ${FONT}>${esc(shortUrl(url))}</text>
<rect x="${qrX}" y="${qrY}" width="330" height="330" rx="28" fill="#ffffff"/>
${qrPaths(url, qrX + 20, qrY + 20, 290, "#14110f")}
<text x="${qrX + 165}" y="${qrY + 330 + 46}" text-anchor="middle" font-size="26" font-weight="600" fill="${P.fg}" ${FONT}>Aponte a câmera e agende</text>
</svg>`;
}

/** Converte o SVG em PNG (no navegador) para compartilhar ou baixar. */
export async function svgToPng(svg: string, w = W, h = H): Promise<Blob> {
  const src = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml;charset=utf-8" }));
  try {
    const img = new Image();
    await new Promise<void>((ok, bad) => { img.onload = () => ok(); img.onerror = () => bad(new Error("Não foi possível gerar a imagem.")); img.src = src; });
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
    cv.getContext("2d")!.drawImage(img, 0, 0, w, h);
    const blob = await new Promise<Blob | null>((r) => cv.toBlob(r, "image/png"));
    if (!blob) throw new Error("Não foi possível gerar a imagem.");
    return blob;
  } finally { URL.revokeObjectURL(src); }
}

const digits = (p?: string | null) => (p ?? "").replace(/\D/g, "");
const vEsc = (t: string) => t.replace(/[\r\n]+/g, " ").replace(/([\\;,])/g, "\\$1");

/** vCard 3.0 para "Salvar contato" (abre direto na agenda do celular). */
export function buildVcard(info: CardInfo, pageUrl: string): string {
  const L = ["BEGIN:VCARD", "VERSION:3.0", `FN:${vEsc(info.name)}`, `ORG:${vEsc(info.name)}`];
  const ph = digits(info.phone), wa = digits(info.whatsapp);
  if (ph.length >= 10) L.push(`TEL;TYPE=WORK,VOICE:+${ph.startsWith("55") && ph.length >= 12 ? ph : `55${ph}`}`);
  if (wa.length >= 10 && wa !== ph && !(wa.endsWith(ph) && ph.length >= 10)) L.push(`TEL;TYPE=CELL:+${wa.startsWith("55") && wa.length >= 12 ? wa : `55${wa}`}`);
  if (info.address) L.push(`ADR;TYPE=WORK:;;${vEsc(info.address)};;;;`);
  L.push(`URL:${pageUrl}`);
  if (info.instagram) L.push(`URL;TYPE=Instagram:https://instagram.com/${info.instagram}`);
  if (info.tagline) L.push(`NOTE:${vEsc(info.tagline)}`);
  L.push("END:VCARD");
  return L.join("\r\n") + "\r\n";
}

export function downloadVcard(info: CardInfo, pageUrl: string): void {
  const url = URL.createObjectURL(new Blob([buildVcard(info, pageUrl)], { type: "text/vcard;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url; a.download = `${(info.name.normalize("NFD").replace(/[^\w]+/g, "-").replace(/^-|-$/g, "").toLowerCase()) || "contato"}.vcf`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

/** Compartilha pelo menu do aparelho (WhatsApp, Instagram…). Devolve "shared" | "copied" | "cancelled". */
export async function shareOrCopy(o: { title: string; text: string; url: string; file?: File }): Promise<"shared" | "copied" | "cancelled"> {
  try {
    if (navigator.share) {
      if (o.file && navigator.canShare?.({ files: [o.file] })) await navigator.share({ title: o.title, text: `${o.text}\n${o.url}`, files: [o.file] });
      else await navigator.share({ title: o.title, text: o.text, url: o.url });
      return "shared";
    }
    await navigator.clipboard.writeText(o.url);
    return "copied";
  } catch (e) {
    void e;
    return "cancelled";
  }
}
