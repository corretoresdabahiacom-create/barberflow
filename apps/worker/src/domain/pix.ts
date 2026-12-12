/** Gera o "PIX copia e cola" (BR Code estático, padrão do Banco Central) com valor opcional. Sem chamadas externas. */
const tlv = (id: string, value: string): string => `${id}${String(value.length).padStart(2, "0")}${value}`;

export function crc16(s: string): string {
  let crc = 0xffff;
  for (let i = 0; i < s.length; i++) {
    crc ^= s.charCodeAt(i) << 8;
    for (let b = 0; b < 8; b++) crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}

const ascii = (s: string, max: number): string =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Za-z0-9 ]/g, "").trim().toUpperCase().slice(0, max);

export function pixPayload(o: { key: string; name: string; city: string; amountCents?: number | null; txid?: string }): string {
  const account = tlv("00", "br.gov.bcb.pix") + tlv("01", o.key.trim());
  const amount = o.amountCents && o.amountCents > 0 ? tlv("54", (o.amountCents / 100).toFixed(2)) : "";
  const txid = (o.txid ?? "").replace(/[^A-Za-z0-9]/g, "").slice(0, 25) || "***";
  const body =
    tlv("00", "01") + tlv("01", "12") + tlv("26", account) + tlv("52", "0000") + tlv("53", "986") + amount + tlv("58", "BR") +
    tlv("59", ascii(o.name, 25) || "NAREGUA") + tlv("60", ascii(o.city, 15) || "BRASIL") + tlv("62", tlv("05", txid)) + "6304";
  return body + crc16(body);
}
