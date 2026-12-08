/** Nome de cor em português → hex (só para pintar a bolinha de cor; a IA devolve o nome). */
const MAP: Record<string, string> = {
  preto: "#1a1a1a", branco: "#f5f5f0", cinza: "#8a8a8a", "cinza claro": "#c9c9c9", "cinza escuro": "#4a4a4a", grafite: "#3b3f45", chumbo: "#4b5057",
  azul: "#2f6fdb", "azul marinho": "#1b2a4a", "azul claro": "#8fb8e8", "azul royal": "#2850c8", petroleo: "#1f4e5f", turquesa: "#2fb5b0",
  verde: "#2f8f5b", "verde militar": "#4b5320", "verde oliva": "#6b7a2f", "verde escuro": "#1f4d36", "verde agua": "#8fd3c0", musgo: "#5a6b2a",
  vermelho: "#c8382f", vinho: "#6e1f2e", bordo: "#5b1a2a", rosa: "#e58fb0", laranja: "#e8782c", terracota: "#b5593a", ferrugem: "#a14a24",
  amarelo: "#f2c230", mostarda: "#d1a21f", dourado: "#c9a24a", bege: "#d8c7a6", creme: "#efe3c8", areia: "#d9c7a1", off: "#efe9dc", "off white": "#efe9dc",
  marrom: "#6b4630", caramelo: "#b87b3c", café: "#4a3022", cafe: "#4a3022", camel: "#b48a52", nude: "#d6b49a", roxo: "#6b3fa0", lilas: "#b69ad8", prata: "#bfc3c9",
  jeans: "#3f5f8f", caqui: "#b9a878", khaki: "#b9a878", marinho: "#1b2a4a",
};
const strip = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
export function colorHex(name: string): string {
  const n = strip(name);
  const exact = MAP[n];
  if (exact) return exact;
  const hit = Object.keys(MAP).sort((a, b) => b.length - a.length).find((k) => n.includes(k));
  return (hit ? MAP[hit] : undefined) ?? "#8a8a8a";
}
