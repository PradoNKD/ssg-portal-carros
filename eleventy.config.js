/**
 * Configuração do Eleventy (gerador de site estático).
 *
 * Fluxo do SSG: dados (src/_data) + templates (src/*.njk) --> HTML pronto em _site/
 */
module.exports = function (eleventyConfig) {
  // Copia o CSS como está para a pasta de saída.
  eleventyConfig.addPassthroughCopy('src/css');

  // Filtro usado nos templates: 59900 -> "R$ 59.900,00"
  eleventyConfig.addFilter('moeda', (valor) =>
    valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
  );

  return {
    dir: { input: 'src', output: '_site', includes: '_includes', data: '_data' },
    // Para publicar em subcaminho (ex.: GitHub Pages): PATH_PREFIX=/nome-do-repo/ npm run build
    pathPrefix: process.env.PATH_PREFIX || '/',
    templateFormats: ['njk', 'md'],
    markdownTemplateEngine: 'njk',
    htmlTemplateEngine: 'njk',
  };
};
