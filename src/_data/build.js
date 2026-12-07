// Este arquivo roda UMA vez, quando o site é construído (npm run build).
// O valor aparece no rodapé de todas as páginas: é a prova de que o HTML
// foi gerado no build e não a cada acesso (como seria em um SSR).
module.exports = {
  geradoEm: new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' }),
};
