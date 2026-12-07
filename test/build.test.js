// Confere o resultado do build: o SSG tem que ter gerado HTML pronto em _site/.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const carros = require('../src/_data/carros.json');
const site = path.join(__dirname, '..', '_site');
const ler = (...partes) => fs.readFileSync(path.join(site, ...partes), 'utf8');

test('gera uma página HTML para cada carro', () => {
  for (const c of carros) {
    const arquivo = path.join(site, 'carros', c.slug, 'index.html');
    assert.ok(fs.existsSync(arquivo), `falta a página de ${c.slug}`);
    const html = ler('carros', c.slug, 'index.html');
    assert.match(html, new RegExp(`${c.marca} ${c.modelo}`));
    assert.match(html, /R\$\s?[\d.]+,\d{2}/, 'preço formatado em reais');
  }
});

test('a lista lista todos os anúncios e linka as páginas', () => {
  const html = ler('index.html');
  for (const c of carros) assert.ok(html.includes(`carros/${c.slug}/`));
});

test('a página "como funciona" e o CSS foram gerados', () => {
  assert.match(ler('como-funciona', 'index.html'), /Como este site funciona/);
  assert.ok(fs.existsSync(path.join(site, 'css', 'style.css')));
});

test('o horário do build aparece no rodapé (conteúdo fixado no build)', () => {
  assert.match(ler('index.html'), /gerada no build em <strong>\d{2}\/\d{2}\/\d{4}/);
});
