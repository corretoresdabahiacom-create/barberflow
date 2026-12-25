import QRCode from "qrcode";
import { effectiveTheme, onColor, themeInfo, type CustomAppearance } from "@naregua/shared";
import { poleSvg } from "./brand";

/** Dados públicos do cartão da barbearia (GET /api/public/units/:slug/card). */
export interface CardInfo {
  name: string; unitName: string; tagline: string | null; logo: string | null;
  theme?: string; custom?: CustomAppearance | null;
  phone: string | null; whatsapp: string | null; instagram: string | null; facebook: string | null;
  address: string | null; hoursNote: string | null; services?: string[]; bookingSlug: string; siteSlug: string | null;
}

const W = 1063, H = 591; // 90 x 50 mm a 300 dpi, igual ao cartão impresso
const FONT = `font-family="Inter, -apple-system, 'SF Pro Display', 'Helvetica Neue', 'DejaVu Sans', Arial, sans-serif"`;
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const LOGO_OK = /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/;

const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Mistura a→b (t de 0 a 1), como o tema do app faz para painéis e bordas. */
const mixHex = (a: string, b: string, t: number) => { const x = rgb(a), y = rgb(b); return `#${x.map((v, i) => Math.round(v + (y[i]! - v) * t).toString(16).padStart(2, "0")).join("")}`; };

/** Cores do cartão: as do visual público da barbearia (tema + personalização), sempre com texto legível. */
export function cardPalette(theme?: string, custom?: CustomAppearance | null) {
  const t = themeInfo(effectiveTheme(theme ?? "premium-dark", custom));
  const c = custom ?? {};
  const bg = c.background ?? t.bg, fg = c.text ?? t.text, ac = c.button ?? c.primary ?? t.accent;
  const panel = c.cardBg ?? t.card;
  return { bg, fg, ac, onAc: onColor(ac), muted: c.text ? fg : t.text2, dark: t.dark, panel, line: mixHex(panel, fg, 0.16), chip: mixHex(panel, fg, 0.08) };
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

const shortUrl = (u: string) => { const t = u.replace(/^https?:\/\//, ""); return t.length > 40 ? `${t.slice(0, 24)}…${t.slice(-14)}` : t; };

/** Moldura comum de frente e verso, no padrão do app: fundo do tema com brilho no canto, painel de vidro arredondado com borda e o poste de barbeiro à esquerda. */
function frame(P: ReturnType<typeof cardPalette>, id: string): string {
  return `<defs><radialGradient id="${id}g" cx="1" cy="0" r="0.9"><stop offset="0" stop-color="${P.ac}" stop-opacity=".22"/><stop offset="1" stop-color="${P.ac}" stop-opacity="0"/></radialGradient></defs>
<rect width="${W}" height="${H}" fill="${P.bg}"/><rect width="${W}" height="${H}" fill="url(#${id}g)"/>
<rect x="30" y="30" width="${W - 60}" height="${H - 60}" rx="40" fill="${P.panel}" stroke="${P.line}" stroke-width="2"/>
${poleSvg({ id: `${id}p`, x: 74, y: 76, w: 58, h: H - 152, phase: 0.6 })}`;
}

/** Cartão da barbearia em SVG (90 × 50 mm): poste, logo, nome, frase, botão "Agende", QR Code e link. Gerado no aparelho; nada vai a servidor. */
export function cardSvg(info: CardInfo, url: string): string {
  const P = cardPalette(info.theme, info.custom);
  const long = info.name.length > 13;
  const nameLines = wrap(info.name, long ? 17 : 13, 2);
  const nameSize = long ? 50 : 62;
  const tag = wrap(info.tagline || "Corte, barba e estilo com hora marcada.", 32, 2);
  const X = 170, tileY = 76, nameY = 262;
  const logo = info.logo && LOGO_OK.test(info.logo)
    ? `<rect x="${X}" y="${tileY}" width="116" height="116" rx="30" fill="#ffffff" stroke="${P.ac}" stroke-width="4"/><image href="${info.logo}" x="${X + 9}" y="${tileY + 9}" width="98" height="98" preserveAspectRatio="xMidYMid meet"/>`
    : `<rect x="${X}" y="${tileY}" width="116" height="116" rx="30" fill="${P.ac}"/><text x="${X + 58}" y="${tileY + 76}" text-anchor="middle" font-size="46" font-weight="800" fill="${P.onAc}" ${FONT}>${esc(initials(info.name))}</text>`;
  const nameEnd = nameY + (nameLines.length - 1) * (nameSize + 6);
  const qr = 296, qrX = W - 78 - qr, qrY = 84;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
${frame(P, "f")}
${logo}
${nameLines.map((l, i) => `<text x="${X}" y="${nameY + i * (nameSize + 6)}" font-size="${nameSize}" font-weight="800" fill="${P.fg}" ${FONT}>${esc(l)}</text>`).join("")}
${tag.map((l, i) => `<text x="${X}" y="${nameEnd + 46 + i * 34}" font-size="26" fill="${P.muted}" ${FONT}>${esc(l)}</text>`).join("")}
<rect x="${X}" y="${H - 168}" width="330" height="58" rx="29" fill="${P.ac}"/><text x="${X + 165}" y="${H - 129}" text-anchor="middle" font-size="25" font-weight="700" fill="${P.onAc}" ${FONT}>Agende pelo celular</text>
<text x="${X}" y="${H - 66}" font-size="22" font-weight="600" fill="${P.muted}" ${FONT}>${esc(shortUrl(url))}</text>
<rect x="${qrX}" y="${qrY}" width="${qr}" height="${qr}" rx="34" fill="#ffffff" stroke="${P.ac}" stroke-width="6"/>
${qrPaths(url, qrX + 20, qrY + 20, qr - 40, "#14110f")}
<text x="${qrX + qr / 2}" y="${qrY + qr + 50}" text-anchor="middle" font-size="25" font-weight="700" fill="${P.fg}" ${FONT}>Aponte a câmera</text>
<text x="${qrX + qr / 2}" y="${qrY + qr + 84}" text-anchor="middle" font-size="25" fill="${P.muted}" ${FONT}>e agende seu horário</text>
</svg>`;
}


const phoneFmt = (p?: string | null) => { const d = (p ?? "").replace(/\D/g, "").replace(/^55(?=\d{10,11}$)/, ""); return d.length === 11 ? `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}` : d.length === 10 ? `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}` : ""; };

/** Verso do cartão (90 × 50 mm): serviços em destaque à esquerda; telefone, WhatsApp, Instagram, endereço e horário à direita. Mesma moldura da frente. */
export function cardBackSvg(info: CardInfo, url: string): string {
  const P = cardPalette(info.theme, info.custom);
  const rows: [string, string][] = [];
  const ph = phoneFmt(info.phone), wa = phoneFmt(info.whatsapp);
  if (wa) rows.push(["WhatsApp", wa]);
  if (ph && ph !== wa) rows.push(["Telefone", ph]);
  if (info.instagram) rows.push(["Instagram", `@${info.instagram}`]);
  if (info.address) rows.push(["Endereço", wrap(info.address, 28, 2).join("\n")]);
  if (info.hoursNote) rows.push(["Horário", wrap(info.hoursNote, 28, 2).join("\n")]);
  let y = 100;
  const right = rows.slice(0, 5).map(([k, v]) => {
    const lines = v.split("\n");
    const out = `<text x="610" y="${y}" font-size="19" font-weight="800" letter-spacing="2" fill="${P.ac}" ${FONT}>${esc(k.toUpperCase())}</text>${lines.map((l, i) => `<text x="610" y="${y + 32 + i * 30}" font-size="26" fill="${P.fg}" ${FONT}>${esc(l)}</text>`).join("")}`;
    y += 32 + lines.length * 30 + 22;
    return out;
  }).join("");
  const svcs = (info.services ?? []).slice(0, 5);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
${frame(P, "b")}
<text x="170" y="100" font-size="19" font-weight="800" letter-spacing="2" fill="${P.ac}" ${FONT}>SERVIÇOS</text>
${svcs.length ? svcs.map((s, i) => `<rect x="170" y="${122 + i * 64}" width="380" height="50" rx="25" fill="${P.chip}" stroke="${P.line}" stroke-width="1.5"/><circle cx="198" cy="${147 + i * 64}" r="8" fill="${P.ac}"/><text x="220" y="${157 + i * 64}" font-size="27" font-weight="600" fill="${P.fg}" ${FONT}>${esc(wrap(s, 21, 1)[0] ?? "")}</text>`).join("") : `<text x="170" y="170" font-size="30" fill="${P.muted}" ${FONT}>Corte, barba e muito mais.</text>`}
<line x1="580" y1="96" x2="580" y2="${H - 96}" stroke="${P.line}" stroke-width="2"/>
${right}
<text x="170" y="${H - 66}" font-size="22" font-weight="600" fill="${P.muted}" ${FONT}>${esc(shortUrl(url))}</text>
</svg>`;
}

/** Imprime frente e verso (90 × 50 mm, uma por página) pelo diálogo do navegador. A página de impressão não tem script próprio (a política de segurança do app não permite): quem chama o diálogo é o app. */
export async function printCard(front: Blob, back: Blob): Promise<void> {
  const toUrl = (b: Blob) => new Promise<string>((ok, bad) => { const r = new FileReader(); r.onload = () => ok(String(r.result)); r.onerror = () => bad(new Error("Falha ao preparar a impressão.")); r.readAsDataURL(b); });
  const [a, b] = await Promise.all([toUrl(front), toUrl(back)]);
  const w = window.open("", "_blank");
  if (!w) throw new Error("O navegador bloqueou a janela de impressão. Permita pop-ups e tente de novo.");
  // nosemgrep: html-cru -- só entram duas imagens data: geradas aqui, sem texto do usuário
  w.document.write(`<!doctype html><title>Cartão — frente e verso</title><style>@page{size:90mm 50mm;margin:0}body{margin:0}img{display:block;width:90mm;height:50mm;page-break-after:always}@media screen{body{background:#eee;padding:16px}img{margin:0 auto 16px;box-shadow:0 2px 12px #0003}}</style><img src="${a}" alt="Frente"><img src="${b}" alt="Verso">`);
  w.document.close();
  await Promise.all(Array.from(w.document.images).map((im) => im.decode().catch(() => undefined)));
  w.focus();
  w.print();
}

/**
 * Converte o SVG em PNG (no navegador) para compartilhar ou baixar.
 * Carrega por data: URL e não por blob: — a política de segurança do app (CSP) só deixa `img-src 'self' data:`.
 */
export async function svgToPng(svg: string, w = W, h = H): Promise<Blob> {
  const fail = () => new Error("Não foi possível gerar a imagem.");
  const img = new Image();
  await new Promise<void>((ok, bad) => { img.onload = () => ok(); img.onerror = () => bad(fail()); img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`; });
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
  const ctx = cv.getContext("2d");
  if (!ctx) throw fail();
  ctx.drawImage(img, 0, 0, w, h);
  const blob = await new Promise<Blob | null>((r) => cv.toBlob(r, "image/png"));
  if (!blob) throw fail();
  return blob;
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
