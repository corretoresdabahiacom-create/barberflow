/**
 * Marca do NaRégua: poste de barbeiro (listras que giram) + pente com tesoura.
 * Uma única fonte para o logo do app, o ícone, o favicon animado e o cartão: tudo vetorial, sem imagem externa.
 */

export const POLE_RED = "#e2483d";
export const POLE_BLUE = "#2f6fdb";
const STRIPES = [POLE_RED, "#ffffff", POLE_BLUE, "#ffffff"];
const TAN = Math.tan((35 * Math.PI) / 180);
const SPIN_SECONDS = 2.4;

/** Caixa do logo completo (poste + pente e tesoura). */
export const MARK_W = 660;
export const MARK_H = 620;
export const MARK_VIEWBOX = `0 0 ${MARK_W} ${MARK_H}`;

const f = (n: number) => Math.round(n * 100) / 100;

export interface PoleOpts {
  id: string; x: number; y: number; w: number; h: number;
  /** Deslocamento fixo das listras (0 a 4 faixas): usado nos quadros do favicon e no cartão. */
  phase?: number;
  /** Listras girando sozinhas (SMIL: funciona em SVG inline, em <img> e como ícone). */
  animate?: boolean;
}

/** Poste de barbeiro vertical: cápsula com listras diagonais, brilho de cilindro e borda branca. */
export function poleSvg(o: PoleOpts): string {
  const band = o.w * 0.23, period = band * 4, r = o.w / 2;
  const yMin = o.y + o.x * TAN - period, yMax = o.y + o.h + (o.x + o.w) * TAN;
  const k0 = Math.floor(yMin / band), k1 = Math.ceil(yMax / band);
  let rects = "";
  for (let k = k0; k <= k1; k++) rects += `<rect x="${f(o.x - 4)}" y="${f(k * band)}" width="${f(o.w + 8)}" height="${f(band + 0.6)}" fill="${STRIPES[((k % 4) + 4) % 4]}"/>`;
  const phase = f((o.phase ?? 0) * band);
  const spin = o.animate ? `<animateTransform attributeName="transform" type="translate" from="0 0" to="0 ${f(period)}" dur="${SPIN_SECONDS}s" repeatCount="indefinite"/>` : "";
  return `<defs><clipPath id="${o.id}c"><rect x="${f(o.x)}" y="${f(o.y)}" width="${f(o.w)}" height="${f(o.h)}" rx="${f(r)}"/></clipPath>
<linearGradient id="${o.id}s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset=".26" stop-color="#fff" stop-opacity=".08"/><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></linearGradient></defs>
<g clip-path="url(#${o.id}c)"><g transform="skewY(-35)"><g transform="translate(0 ${phase})">${rects}${spin}</g></g>
<rect x="${f(o.x)}" y="${f(o.y)}" width="${f(o.w)}" height="${f(o.h)}" fill="url(#${o.id}s)"/></g>
<rect x="${f(o.x)}" y="${f(o.y)}" width="${f(o.w)}" height="${f(o.h)}" rx="${f(r)}" fill="none" stroke="#fff" stroke-opacity=".92" stroke-width="${f(Math.max(2, o.w * 0.045))}"/>`;
}

export interface MarkOpts {
  id: string;
  /** Destaque do pente e dos aros da tesoura (aceita var(--a1) etc.). */
  a1: string; a2: string;
  /** Lâminas da tesoura. */
  ink?: string;
  phase?: number; animate?: boolean;
  /** Sombra suave sob o poste e a tesoura, como no desenho de referência. */
  shadow?: boolean;
}

/** Pente + tesoura (o desenho da marca anterior, agora com lâminas escuras e contorno branco) ao lado do poste. */
export function markInner(o: MarkOpts): string {
  const ink = o.ink ?? "#1d2733", line = "#ffffff";
  const teeth = [86, 117, 148, 179, 210, 241, 272, 303, 334, 365, 396].map((x) => `<rect x="${x}" y="246" width="17" height="92" rx="7"/>`).join("");
  const sh = o.shadow ? ` filter="url(#${o.id}f)"` : "";
  return `<defs><linearGradient id="${o.id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${o.a1}"/><stop offset="1" stop-color="${o.a2}"/></linearGradient>${o.shadow ? `<filter id="${o.id}f" x="-20%" y="-10%" width="140%" height="130%"><feDropShadow dx="0" dy="14" stdDeviation="13" flood-color="#0f172a" flood-opacity=".28"/></filter>` : ""}</defs>
<g${sh}>${poleSvg({ id: `${o.id}p`, x: 30, y: 30, w: 176, h: 560, phase: o.phase, animate: o.animate })}</g>
<g transform="translate(174 35)"${sh}>
<g transform="rotate(-14 256 270)"><rect x="70" y="196" width="372" height="56" rx="16" fill="url(#${o.id}g)"/><g fill="url(#${o.id}g)">${teeth}</g></g>
<g stroke="${line}" stroke-width="9" stroke-linejoin="round" paint-order="stroke" fill="${ink}"><polygon points="364.7,85.4 359.3,82.6 198.9,364.2 229.1,379.8"/><polygon points="147.3,85.4 152.7,82.6 313.1,364.2 282.9,379.8"/></g>
<g fill="none" stroke-linecap="round">
<g stroke="${line}" stroke-width="30"><path d="M214 372 L196 394"/><path d="M298 372 L316 394"/></g>
<g stroke="${ink}" stroke-width="18"><path d="M214 372 L196 394"/><path d="M298 372 L316 394"/></g>
<circle cx="176" cy="420" r="32" stroke="${line}" stroke-width="42"/><circle cx="336" cy="420" r="32" stroke="${line}" stroke-width="42"/>
<circle cx="176" cy="420" r="32" stroke="${o.a2}" stroke-width="24"/><circle cx="336" cy="420" r="32" stroke="${o.a2}" stroke-width="24"/></g>
<circle cx="256" cy="290" r="17" fill="${o.a2}" stroke="${line}" stroke-width="6"/><circle cx="256" cy="290" r="6" fill="${ink}"/></g>`;
}

/** Verde da marca (o do desenho de referência): igual em qualquer tema. */
export const BRAND_GREEN = ["#58a578", "#2e7a4f"] as const;
const GREEN = BRAND_GREEN;

/** Ícone quadrado do app (192/512 px, favicon): fundo claro arredondado com a marca grande e sombra suave, como no desenho de referência. `scale` menor deixa a margem de segurança do ícone "maskable". */
export function iconSvg(o: { phase?: number; animate?: boolean; rx?: number; scale?: number; id?: string } = {}): string {
  const s = (o.scale ?? 0.84) * (512 / MARK_W), id = o.id ?? "nr";
  const tx = (512 - MARK_W * s) / 2, ty = (512 - MARK_H * s) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" role="img" aria-label="NaRégua"><defs><linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e8eef0"/></linearGradient></defs>
<rect width="512" height="512" rx="${o.rx ?? 112}" fill="url(#${id}b)"/>
<g transform="translate(${f(tx)} ${f(ty)}) scale(${f(s)})">${markInner({ id, a1: GREEN[0], a2: GREEN[1], phase: o.phase, animate: o.animate, shadow: true })}</g></svg>`;
}

/** Logo sem fundo (arquivo mark.svg). */
export function markSvg(o: { phase?: number; animate?: boolean } = {}): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${MARK_VIEWBOX}" role="img" aria-label="NaRégua">${markInner({ id: "nr", a1: GREEN[0], a2: GREEN[1], shadow: true, ...o })}</svg>`;
}
