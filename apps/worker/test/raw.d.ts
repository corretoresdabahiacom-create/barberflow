// Importação de arquivos como texto (Vite "?raw"), usada nos testes que conferem documentos e cabeçalhos.
declare module "*?raw" {
  const content: string;
  export default content;
}
