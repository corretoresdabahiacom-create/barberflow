/**
 * Confere a ESTRUTURA inteira da imagem, não só o começo: recusa HTML/SVG com cabeçalho de imagem e bytes grudados depois do fim.
 * As fotos chegam regravadas pelo navegador (canvas), então um arquivo legítimo termina exatamente no fim da imagem.
 */
export type ImageMime = "image/png" | "image/jpeg" | "image/webp";

export function isPureImage(mime: string, b64: string): boolean {
  let s: string;
  try { s = atob(b64); } catch { return false; }
  if (mime === "image/png") return pngOk(s);
  if (mime === "image/jpeg") return jpegOk(s);
  if (mime === "image/webp") return webpOk(s);
  return false;
}

const at = (s: string, i: number): number => (i < s.length ? s.charCodeAt(i) : -1);
const be32 = (s: string, i: number): number => at(s, i) * 0x1000000 + at(s, i + 1) * 0x10000 + at(s, i + 2) * 0x100 + at(s, i + 3);
const le32 = (s: string, i: number): number => at(s, i + 3) * 0x1000000 + at(s, i + 2) * 0x10000 + at(s, i + 1) * 0x100 + at(s, i);

function pngOk(s: string): boolean {
  if (!s.startsWith("\x89PNG\r\n\x1a\n")) return false;
  let i = 8;
  let data = false;
  while (i + 12 <= s.length) {
    const len = be32(s, i);
    const type = s.slice(i + 4, i + 8);
    if (!/^[A-Za-z]{4}$/.test(type) || (i === 8) !== (type === "IHDR") || (type === "IHDR" && len !== 13)) return false;
    i += 12 + len;
    if (type === "IDAT") data = true;
    if (type === "IEND") return len === 0 && data && i === s.length;
  }
  return false;
}

function jpegOk(s: string): boolean {
  if (at(s, 0) !== 0xff || at(s, 1) !== 0xd8) return false;
  let i = 2;
  let frame = false;
  let scan = false;
  while (i + 2 <= s.length) {
    if (at(s, i) !== 0xff) return false;
    const m = at(s, i + 1);
    if (m === 0xff) { i++; continue; } // preenchimento permitido entre marcadores
    if (m === 0xd9) return frame && scan && i + 2 === s.length;
    if (m < 0xc0 || (m >= 0xd0 && m <= 0xd8)) return false;
    const len = at(s, i + 2) * 256 + at(s, i + 3);
    if (len < 2 || i + 2 + len > s.length) return false;
    if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) frame = true;
    i += 2 + len;
    if (m === 0xda) {
      scan = true;
      // dados comprimidos: dentro deles 0xFF só aparece seguido de 0x00 ou de RST0–RST7
      while (i < s.length && !(at(s, i) === 0xff && at(s, i + 1) !== 0x00 && !(at(s, i + 1) >= 0xd0 && at(s, i + 1) <= 0xd7))) i++;
    }
  }
  return false;
}

function webpOk(s: string): boolean {
  if (s.slice(0, 4) !== "RIFF" || s.slice(8, 12) !== "WEBP" || le32(s, 4) + 8 !== s.length) return false;
  let i = 12;
  let data = false;
  while (i + 8 <= s.length) {
    const type = s.slice(i, i + 4);
    if (!/^[A-Z0-9]{3}[A-Z0-9 ]$/.test(type) || (i === 12 && !type.startsWith("VP8"))) return false;
    if (type === "VP8 " || type === "VP8L" || type === "ANMF") data = true;
    const len = le32(s, i + 4);
    i += 8 + len + (len % 2);
  }
  return data && i === s.length;
}
