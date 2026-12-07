# Portal de Carros — SSG (Static Site Generation)

Projeto da disciplina *Intelligent Web Development* (MBA). Abordagem escolhida: **SSG**, implementada com o gerador de sites estáticos **Eleventy (11ty)**.

O site é um portal de anúncios de carros (dados fictícios) em que **cada carro tem a sua própria página HTML, gerada no build**. É o mesmo cenário que o professor usou como exemplo em aula: um portal de carros com um conjunto grande, mas conhecido, de páginas.

## A abordagem: o que é SSG

Em SSG as páginas são **geradas antecipadamente, no momento do build**, e publicadas como arquivos estáticos. Quando alguém acessa, o servidor só entrega um arquivo que já existe: não há código rodando por requisição, nem consulta a banco de dados.

```
dados (JSON) + template  --build-->  páginas .html  --publica-->  servidor de arquivos / CDN  -->  usuário
```

### Por que usar
- **Desempenho:** o HTML já está pronto, então o primeiro conteúdo aparece rápido.
- **Custo e escala:** entregar arquivo é barato e escala quase sem limite, principalmente em uma CDN. Mais acessos não significam mais processamento.
- **Latência:** com a CDN, o arquivo fica perto do usuário.
- **SEO:** o conteúdo já vem no HTML, e o buscador não precisa executar JavaScript para enxergá-lo.
- **Simplicidade e segurança:** não há servidor de aplicação nem banco de dados expostos.

### Quando não serve
- Conteúdo diferente para cada usuário (ex.: um perfil logado), que pede SSR ou chamadas a API.
- Dados que mudam a todo instante: cada mudança exige um novo build e uma nova publicação.
- Volume enorme de páginas, que faz o build demorar.

### SSG x SSR x SPA
| | SSG | SSR | SPA |
|---|---|---|---|
| Quando o HTML é gerado | No build | A cada requisição, no servidor | No navegador, com JavaScript |
| Custo por acesso | Quase zero | Processamento no servidor | Baixo (API à parte) |
| Conteúdo personalizado | Não | Sim | Sim |
| SEO | Excelente | Bom | Mais difícil |

## Como foi implementado

Ferramenta: **Eleventy 3** (Node.js), com templates Nunjucks e Markdown.

```
src/
├── _data/
│   ├── carros.json      # os dados: 12 carros
│   └── build.js         # horário do build (roda uma vez, na construção)
├── _includes/base.njk   # layout comum (cabeçalho, rodapé)
├── index.njk            # lista de anúncios
├── carros.njk           # UM template que gera UMA página por carro
├── como-funciona.md     # página explicativa dentro do próprio site
└── css/style.css
```

O ponto central é o `src/carros.njk`. Com a **paginação** do Eleventy (`size: 1`), ele é aplicado a cada item de `carros.json` e produz `_site/carros/<slug>/index.html`. Os 12 carros viram 12 páginas, e o resultado total tem 14 arquivos HTML (12 carros, a lista e a página "como funciona"). Para ter 60 mil páginas, bastaria um JSON maior.

### A prova de que é estático
No rodapé de todas as páginas aparece o horário do build, calculado uma única vez em `src/_data/build.js`. Ele não muda se você recarregar a página, porque nada é recalculado a cada acesso. Em um SSR, o horário seria o do acesso.

## Como executar

Requisitos: Node.js 20 ou superior.

```bash
npm install
npm run build      # gera o site na pasta _site/
npm start          # build + servidor local com recarregamento (http://localhost:8080)
npm test           # limpa, gera o site e confere as páginas geradas
```

O resultado do build é a pasta `_site/`, que pode ser publicada em qualquer hospedagem de arquivos estáticos (GitHub Pages, Netlify, S3 + CDN).

Para publicar em um subcaminho (ex.: GitHub Pages em `usuario.github.io/repositorio/`):

```bash
PATH_PREFIX=/repositorio/ npm run build
```

No PowerShell: `$env:PATH_PREFIX="/repositorio/"; npm run build`.

## Testes
`test/build.test.js` roda depois do build e confere que: existe uma página para cada carro, com nome e preço formatado; a lista aponta para todas elas; o CSS e a página "como funciona" foram gerados; e o horário do build está no rodapé.

## Observação
Os carros, preços e marcas são fictícios e existem só para demonstração.
