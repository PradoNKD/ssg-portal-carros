---
layout: base.njk
title: Como funciona (SSG)
permalink: "como-funciona/"
---
# Como este site funciona

Este site é **estático**: não existe servidor processando nada quando você abre uma página. Todas as páginas, inclusive as {{ carros | length }} páginas de carros, foram geradas **uma única vez, no momento do build**.

1. Os dados dos carros ficam em um arquivo (`src/_data/carros.json`).
2. Um template (`src/carros.njk`) descreve como é a página de um carro.
3. Ao rodar `npm run build`, o Eleventy aplica o template a cada carro e grava um arquivo `.html` em `_site/carros/<slug>/index.html`.
4. Esses arquivos são publicados em um servidor de arquivos ou CDN. Quem acessa recebe o HTML pronto.

## Prova

Veja o rodapé desta página: o horário informado é o do **build**, e não o do seu acesso. Recarregue quantas vezes quiser: ele não muda, porque o conteúdo nunca é recalculado.

## SSG x SSR

| | SSG | SSR |
|---|---|---|
| Quando a página é gerada | No build | A cada requisição |
| Custo por acesso | Praticamente zero (só entrega de arquivo) | Processamento no servidor |
| Escala | Muito simples (CDN) | Exige escalar servidores |
| Conteúdo | Igual para todos os usuários | Pode ser personalizado |
| Atualizar conteúdo | Novo build e nova publicação | Imediato |
