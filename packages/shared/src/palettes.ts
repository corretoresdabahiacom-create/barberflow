/**
 * Paletas 60/30/10 (principal / secundária / destaque). PARA ACRESCENTAR UM MODELO NOVO: some UMA linha aqui.
 * O gerador (themes.ts) deriva fundo, cartões, textos, bordas e botões, garante o contraste (WCAG AA) e o tema aparece
 * sozinho em todas as telas (painel, agendamento /b, site /s, cartão /k, portal do cliente e painel da plataforma).
 * `id`: minúsculas, números e hífen, até 40 caracteres, único. Cores #RRGGBB.
 * `est`: true quando a cor principal/secundária foi estimada a partir de uma imagem (o destaque costuma ser exato).
 */
export interface PaletteDef {
  id: string; label: string;
  principal: [nome: string, hex: string]; secundaria: [nome: string, hex: string]; destaque: [nome: string, hex: string];
  est?: boolean;
}
export const PALETTES: readonly PaletteDef[] = [
  { id: "cofre", label: "Cofre", principal: ["Areia Rosada", "#E8DDD5"], secundaria: ["Mostarda Antiga", "#B8892B"], destaque: ["Azul Anil", "#3F37C9"], est: true },
  { id: "nimbo", label: "Nimbo", principal: ["Azul Abissal", "#0F1B2D"], secundaria: ["Azul Geada", "#A9C4DE"], destaque: ["Amarelo Relâmpago", "#FFE600"], est: true },
  { id: "varanda", label: "Varanda", principal: ["Cinza Neblina", "#E4E4DF"], secundaria: ["Verde Oliva", "#5B6535"], destaque: ["Magenta Orquídea", "#D43FD6"], est: true },
  { id: "confete", label: "Confete", principal: ["Cinza Lavanda", "#CFC8D6"], secundaria: ["Verde Chumbo", "#3E5560"], destaque: ["Amarelo Confete", "#FEE440"], est: true },
  { id: "lombada", label: "Lombada", principal: ["Cinza Eucalipto", "#B9C4BC"], secundaria: ["Marrom Café", "#5A3E32"], destaque: ["Rosa Chiclete", "#F15BB5"], est: true },
  { id: "nanquim", label: "Nanquim", principal: ["Preto Ameixa", "#1D1726"], secundaria: ["Lilás Tatuagem", "#C193F7"], destaque: ["Verde Neon", "#39FF14"] },
  { id: "aurea", label: "Áurea (Luxo)", principal: ["Preto Ônix", "#0E0E0E"], secundaria: ["Gelo Pérola", "#F2F1EC"], destaque: ["Dourado Medalha", "#C9A45C"] },
  { id: "casa-viva", label: "Casa Viva", principal: ["Branco Janela", "#F4F8FB"], secundaria: ["Azul Fachada", "#1E4E8C"], destaque: ["Laranja Chave", "#F28A1E"] },
  { id: "atrio", label: "Átrio", principal: ["Calcário Claro", "#F2EFE9"], secundaria: ["Grafite Basalto", "#2A2D32"], destaque: ["Cobre Fosco", "#B8643A"] },
  { id: "sentinela", label: "Sentinela", principal: ["Marfim Guarita", "#F4F1E9"], secundaria: ["Azul Patrimônio", "#003E51"], destaque: ["Ouro Velho", "#C9A23A"] },
  { id: "cardume", label: "Cardume", principal: ["Azul Casco", "#0E1A33"], secundaria: ["Branco Vela", "#DDE1EA"], destaque: ["Amarelo Boia", "#FFC83D"], est: true },
  { id: "trama", label: "Trama", principal: ["Cinza Feltro", "#D9D6D0"], secundaria: ["Ardósia Profunda", "#2B2F3D"], destaque: ["Azul Royal", "#2A55E8"], est: true },
  { id: "mare", label: "Maré", principal: ["Branco Espuma", "#F1F1EE"], secundaria: ["Verde Abissal", "#1F4D49"], destaque: ["Vermelho Salva-vidas", "#D92D24"], est: true },
  { id: "sessao", label: "Sessão", principal: ["Preto Veludo", "#16151A"], secundaria: ["Prata Lunar", "#D4D3DC"], destaque: ["Âmbar Letreiro", "#FFB21E"], est: true },
  { id: "farejo", label: "Farejo", principal: ["Creme Quente", "#F0E6D6"], secundaria: ["Oliva Profundo", "#4A5230"], destaque: ["Laranja Tijolo", "#D8492E"], est: true },
  { id: "recife", label: "Recife", principal: ["Menta Pálida", "#C9E0DD"], secundaria: ["Azul Meia-Noite", "#0E2748"], destaque: ["Coral Salmão", "#FD6E6E"], est: true },
  { id: "esquadro", label: "Esquadro", principal: ["Azul Marinho Profundo", "#1B2A52"], secundaria: ["Marfim Suave", "#F2EFE8"], destaque: ["Ouro Antigo", "#B58A45"], est: true },
  { id: "rumo", label: "Rumo (Corretora)", principal: ["Branco Saldo", "#F5F8F5"], secundaria: ["Verde Carteira", "#0E4D3A"], destaque: ["Verde Alta", "#2FBF71"] },
  { id: "lastro", label: "Lastro (Gestora)", principal: ["Marinho Private", "#0D1B2A"], secundaria: ["Cinza Titânio", "#7D8794"], destaque: ["Dourado Lingote", "#CBA35C"] },
  { id: "atlas", label: "Atlas (Banco)", principal: ["Branco Extrato", "#F4F6FA"], secundaria: ["Azul Cofre", "#0B2D5B"], destaque: ["Turquesa Câmbio", "#0FA3A3"] },
  { id: "lente", label: "Lente", principal: ["Bege Revelação", "#E6DFD6"], secundaria: ["Azul Câmara Escura", "#1E2A52"], destaque: ["Magenta Flash", "#CC1E7E"], est: true },
  { id: "giro", label: "Giro", principal: ["Branco Giz", "#F2F0EC"], secundaria: ["Roxo Ameixa", "#4A2A4A"], destaque: ["Verde Esmeralda Vivo", "#00875A"], est: true },
  { id: "volta", label: "Volta", principal: ["Grafite de Pista", "#1E2127"], secundaria: ["Branco Largada", "#E8EAEE"], destaque: ["Turquesa Cronômetro", "#14D9C4"], est: true },
  { id: "quadro", label: "Quadro (Startup)", principal: ["Branco Pixel", "#F7F8FF"], secundaria: ["Azul Sprint", "#3A4FE6"], destaque: ["Verde Check", "#1EC97F"] },
  { id: "vetor", label: "Vetor (Painel escuro)", principal: ["Azul Terminal", "#0A1630"], secundaria: ["Cinza Métrica", "#8B97AE"], destaque: ["Ciano Deploy", "#2FD8F0"] },
  { id: "orbe", label: "Orbe (SaaS)", principal: ["Branco Console", "#F5F7FC"], secundaria: ["Azul Plataforma", "#1C4FD6"], destaque: ["Laranja Upgrade", "#FF7B22"] },
  { id: "sulco", label: "Sulco", principal: ["Marfim Fosco", "#E9E4DA"], secundaria: ["Marrom Nogueira", "#4A3428"], destaque: ["Azul Índigo Vivo", "#3D5AFE"], est: true },
  { id: "ringue", label: "Ringue", principal: ["Cinza Lona", "#E4E2DE"], secundaria: ["Azul Ringue", "#1F3A73"], destaque: ["Amarelo Cinturão", "#F5C518"], est: true },
  { id: "zenite", label: "Zênite", principal: ["Breu Estelar", "#101420"], secundaria: ["Prata Telescópio", "#C8CCD6"], destaque: ["Coral Cometa", "#FF6B4A"], est: true },
  { id: "telha", label: "Telha", principal: ["Ébano Fosco", "#1A1514"], secundaria: ["Estuque Claro", "#E4DDD1"], destaque: ["Violeta Neon", "#6F3CFF"], est: true },
  { id: "arena", label: "Arena", principal: ["Índigo Noturno", "#1E1850"], secundaria: ["Pêssego Claro", "#F6D2B8"], destaque: ["Ciano Elétrico", "#00D2FF"], est: true },
  { id: "pulso", label: "Pulso", principal: ["Cinza Gelo", "#E1E3E8"], secundaria: ["Azul Ardósia", "#2A3048"], destaque: ["Vermelho Cereja", "#F0284A"], est: true },
  { id: "raiz", label: "Raiz", principal: ["Esmeralda Profunda", "#14392E"], secundaria: ["Lilás Névoa", "#C9B8F2"], destaque: ["Amarelo Volt", "#E6FF3A"], est: true },
  { id: "faisca", label: "Faísca", principal: ["Grafite Noturno", "#1B1C20"], secundaria: ["Prata Névoa", "#D9DADF"], destaque: ["Laranja Incandescente", "#FF5A1F"], est: true },
  { id: "cafune", label: "Cafuné", principal: ["Amarelo Manteiga", "#F5E19B"], secundaria: ["Cacau Escuro", "#3F2A22"], destaque: ["Azul Elétrico", "#255BFF"], est: true },
];
