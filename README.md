# Fichário Somma 3D

Visualizador e mockup 3D do fichário modular da Somma. Serve para montar o
fichário com as peças reais, girar, abrir, e exportar imagem, sequência de
quadros e vídeo para usar em material de divulgação.

O site publicado sai da pasta `docs/`.

## Montar

```bash
npm install
npm run build          # gera docs/index.html
npm run build:debug    # gera dist/index.debug.html sem minificar, para investigar
```

## Como o projeto está organizado

| caminho | o que é |
|---|---|
| `src/shell.html` | o documento: estrutura da página, CSS e o painel de controles |
| `src/app.js` | o código do fichário: geometria, materiais, painel, exportação |
| `src/exportar-site.js` | o botão que tira as artes e os dados do artefato |
| `src/vendor/three-bundle.js` | a biblioteca 3D. **Não editar.** |
| `src/snapshot.json` | cache de arranque; fica vazio de propósito (veja abaixo) |
| `build.mjs` | junta tudo e gera `docs/index.html` |
| `docs/` | **o site**: a página, as artes, os modelos 3D e os dados |

O `shell.html` tem dois marcadores que o build substitui: `<!--APP-->` recebe o
código e `<!--SNAPSHOT-->` recebe o snapshot.

## De onde vêm os dados

O mesmo arquivo funciona nos dois lugares, sem configuração:

- **No artefato do Claude**, existe um banco de dados. O código o encontra e lê
  dali os fichários salvos, as capas, as folhas e os chaveiros.
- **No site**, não existe banco. O código não acha nenhum, procura um
  `dados.json` ao lado da página e usa esse. As alterações que você fizer valem
  só até fechar a janela.

`dados.json` traz um mapa `files` que aponta cada id de arte para o arquivo
correspondente em `arte/` ou `modelos/`. A função `nn()` consulta esse mapa
antes de procurar no banco, e é por isso que nada mais precisou ser adaptado.

`src/snapshot.json` fica vazio: no artefato os dados vêm do banco, e no site
vêm do `dados.json`.

## As artes

As imagens em `docs/arte/` estão reduzidas a 1600 px no maior lado, em WebP.
Nesse tamanho ficam idênticas no mockup, que desenha a capa num espaço de
poucos centímetros, e não servem para impressão. Isso é de propósito: o
repositório é público e os arquivos de impressão não entram nele.

Foi assim que 124 MB de PNG viraram 7 MB.

Para atualizar as artes ou os dados, abra o fichário no artefato, vá na seção
"Levar para fora do artefato" e clique em "Exportar para o site". Ele baixa
tudo em partes; é só substituir o conteúdo de `docs/`.

## Estado da conversão

O código-fonte original se perdeu, e o que existia era um único arquivo
compactado de 1 MB. A recuperação está sendo feita por etapas:

- [x] separar documento, biblioteca, código e dados em arquivos próprios
- [x] formatar o código do fichário
- [x] montar o processo que gera o arquivo final, validado contra o publicado
- [x] tirar as artes e os dados do artefato
- [x] fazer a página funcionar sem o banco
- [ ] dar nomes de verdade às funções (hoje `Oe`, `Vt`, `pe`, `Yo`…)
- [ ] separar `app.js` em módulos por assunto
- [ ] trocar a biblioteca embutida pela dependência oficial do three.js

Os nomes já identificados estão em [NOTAS.md](NOTAS.md).

## Verificação

Qualquer mudança deve ser conferida antes de publicar: abrir o arquivo gerado,
ver que não há erro no console, e comparar o desenho com o anterior.

O site foi testado servindo `docs/` e conferindo que os 12 kits, 27 folhas, 12
pacotes, 15 chaveiros, 15 fichários salvos e 8 cenas carregam do `dados.json`,
sem nenhuma requisição falhando.
