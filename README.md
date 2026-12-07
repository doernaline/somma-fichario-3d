# Fichário Somma 3D

Visualizador e mockup 3D do fichário modular da Somma. Serve para montar o
fichário com as peças reais, girar, abrir, e exportar imagem, sequência de
quadros e vídeo para usar em material de divulgação.

A página roda publicada como artefato no Claude, que é onde ficam o banco de
dados (fichários salvos, pacotes de folhas, chaveiros, argolas, cenas) e os
arquivos de arte. Este repositório guarda o **código**; o artefato continua
sendo onde a ferramenta é usada.

## Montar

```bash
npm install
npm run build          # gera dist/index.html, que é o arquivo publicado
npm run build:debug    # gera dist/index.debug.html sem minificar, para investigar
```

## Como o projeto está organizado

| arquivo | o que é |
|---|---|
| `src/shell.html` | o documento: estrutura da página, CSS e o painel de controles. Já legível. |
| `src/app.js` | o código do fichário: geometria, materiais, painel, exportação. ~8.300 linhas. |
| `src/vendor/three-bundle.js` | a biblioteca 3D (three.js e três auxiliares). **Não editar.** |
| `src/snapshot.json` | cache de arranque dos dados. É dado, não código (veja abaixo). |
| `build.mjs` | junta tudo e gera `dist/index.html`. |

O `shell.html` tem dois marcadores que o build substitui: `<!--APP-->` recebe o
código e `<!--SNAPSHOT-->` recebe o snapshot.

## Sobre o snapshot

`src/snapshot.json` é uma cópia dos dados usada só para a página abrir rápido.
Assim que carrega, o aplicativo busca os dados de verdade no banco do artefato e
substitui o que estiver ali. Se o snapshot estiver vazio, a página funciona
igual, só demora um instante a mais para aparecer.

Isso quer dizer que **esse arquivo não é a fonte dos seus fichários salvos**. Os
dados de verdade vivem no artefato.

## Estado da conversão

O código-fonte original deste projeto se perdeu. O que existia era um único
arquivo compactado de 1 MB, gerado por máquina. A recuperação está sendo feita
por etapas:

- [x] separar documento, biblioteca, código e dados em arquivos próprios
- [x] formatar o código do fichário (de uma linha para 8.300 legíveis)
- [x] montar o processo que gera o arquivo final, validado contra o publicado
- [ ] dar nomes de verdade às funções (hoje `Oe`, `Vt`, `pe`, `Yo`…)
- [ ] separar `app.js` em módulos por assunto
- [ ] trocar a biblioteca embutida pela dependência oficial do three.js

As três primeiras etapas já valem: dá para achar e ler qualquer trecho, e o
histórico de cada mudança fica registrado. As três seguintes são melhorias de
conforto, e podem ser feitas aos poucos, uma área por vez.

Os nomes já identificados estão em [NOTAS.md](NOTAS.md).

## Validação

O arquivo gerado foi comparado com o que está publicado hoje, renderizando o
mesmo fichário fechado nos dois e comparando pixel a pixel: a maior diferença
foi de 1 em 255 num canal de cor, que é arredondamento de ponto flutuante, não
diferença de comportamento.

Qualquer mudança no código deve ser verificada do mesmo jeito antes de publicar:
abrir o arquivo gerado, conferir que não há erro no console, e comparar o
desenho com o anterior.
