/** Compartilhamento do Estúdio: gera, no próprio aparelho, uma imagem e um texto com as sugestões. Nada é gravado em servidor,
 *  galeria ou disco: a imagem existe só em memória e segue direto para o menu de compartilhar. */
export interface ShareLook {
  faceShape: string; hair: string; beard: string; occasionNote: string;
  haircuts: { name: string; why: string }[]; colors: { name: string; why: string }[]; tips: string[];
}
const W = 1080;
const FONT = `font-family="Inter, -apple-system, 'Helvetica Neue', 'DejaVu Sans', Arial, sans-serif"`;
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function wrap(s: string, max: number, lines: number): string[] {
  const out: string[] = []; let cur = "";
  for (const w of s.split(/\s+/).filter(Boolean)) {
    if (cur && (cur + " " + w).length > max) { out.push(cur); cur = w; } else cur = cur ? `${cur} ${w}` : w;
  }
  if (cur) out.push(cur);
  if (out.length > lines) { const keep = out.slice(0, lines); keep[lines - 1] = (keep[lines - 1]! + " …").slice(0, max); return keep; }
  return out;
}

/** Imagem 1080 px de largura com as sugestões. A foto do cliente só entra se `photo` vier preenchida (escolha explícita). */
export function lookSvg(o: { shop: string; provider: string; look: ShareLook; photo?: string | null }): { svg: string; height: number } {
  const L = o.look; let y = 150; const parts: string[] = [];
  const head = (t: string) => { y += 46; parts.push(`<text x="70" y="${y}" font-size="26" font-weight="700" letter-spacing="2" fill="#b8860b" ${FONT}>${esc(t.toUpperCase())}</text>`); y += 14; };
  const line = (t: string, size = 30, weight = 400, color = "#3d3a36") => { y += size + 12; parts.push(`<text x="70" y="${y}" font-size="${size}" font-weight="${weight}" fill="${color}" ${FONT}>${esc(t)}</text>`); };
  if (L.faceShape) { head("Rosto"); line(L.faceShape, 40, 700, "#14110f"); }
  head("Cortes recomendados");
  for (const h of L.haircuts.slice(0, 3)) { line(h.name, 34, 700, "#14110f"); for (const w of wrap(h.why, 62, 2)) line(w, 27); y += 10; }
  if (L.beard) { head("Barba"); for (const w of wrap(L.beard, 62, 2)) line(w, 28); }
  if (L.colors.length) { head("Cor"); for (const c of L.colors.slice(0, 2)) { line(c.name, 30, 700, "#14110f"); for (const w of wrap(c.why, 62, 2)) line(w, 26); } }
  if (L.occasionNote) { head("Ocasião"); for (const w of wrap(L.occasionNote, 62, 2)) line(w, 28); }
  if (L.tips.length) { head("Dicas"); for (const t of L.tips.slice(0, 3)) for (const w of wrap(`• ${t}`, 62, 2)) line(w, 27); }
  y += 50;
  const H = y + 110;
  const photo = o.photo && /^[A-Za-z0-9+/=]+$/.test(o.photo)
    ? `<clipPath id="pc"><circle cx="${W - 150}" cy="120" r="80"/></clipPath><image href="data:image/jpeg;base64,${o.photo}" x="${W - 230}" y="40" width="160" height="160" preserveAspectRatio="xMidYMid slice" clip-path="url(#pc)"/><circle cx="${W - 150}" cy="120" r="80" fill="none" stroke="#b8860b" stroke-width="5"/>` : "";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="#fbf8f2"/><rect width="${W}" height="14" fill="#b8860b"/>
<text x="70" y="96" font-size="44" font-weight="800" fill="#14110f" ${FONT}>Sugestão de visual</text><text x="70" y="136" font-size="28" fill="#6b655c" ${FONT}>${esc(o.shop)}</text>${photo}
${parts.join("")}
<text x="70" y="${H - 52}" font-size="24" fill="#6b655c" ${FONT}>IA usada: ${esc(o.provider)} · sugestão automática, confirme com o profissional</text></svg>`;
  return { svg, height: H };
}

/** Resumo em texto (WhatsApp) com a IA usada. */
export function lookText(o: { shop: string; provider: string; look: ShareLook }): string {
  const L = o.look;
  const rows: string[] = [`*Sugestão de visual — ${o.shop}*`, ...(L.faceShape ? [`Rosto: ${L.faceShape}`] : []), "", "Cortes recomendados:", ...L.haircuts.slice(0, 3).map((h) => `• ${h.name}: ${h.why}`)];
  if (L.beard) rows.push("", `Barba: ${L.beard}`);
  if (L.colors.length) rows.push("", "Cor:", ...L.colors.slice(0, 2).map((c) => `• ${c.name}: ${c.why}`));
  if (L.occasionNote) rows.push("", `Ocasião: ${L.occasionNote}`);
  rows.push("", `IA usada: ${o.provider}. Sugestão automática; confirme com o profissional.`);
  return rows.filter((r) => typeof r === "string").join("\n");
}
