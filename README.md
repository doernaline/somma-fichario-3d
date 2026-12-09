# Fichário Somma 3D

Visualizador e mockup 3D do fichário modular da Somma. Serve para montar o
fichário com as peças reais, girar, abrir, e exportar imagem, sequência de
quadros e vídeo para usar em material de divulgação.

**Site publicado:** https://doernaline.github.io/somma-fichario-3d/
Sai da pasta `docs/`, servida pelo GitHub Pages. Cada envio para `main`
republica sozinho, e leva de um a três minutos para aparecer.

Projeto de TCC em Design Gráfico, Belas Artes. O fichário é produto da marca
Somma, criada e desenvolvida pela Aline Doern.

## Antes de mexer em qualquer coisa

Leia também [NOTAS.md](NOTAS.md). O código veio de um arquivo compactado e
quase tudo ainda tem nome de uma a três letras; o NOTAS é a tradução, e tem a
lista de armadilhas que já custaram tempo.

Duas regras de escrita que valem para tudo que sai daqui, inclusive textos do
produto e da interface:

- **Nunca usar travessão longo (—). Usar hífen (-).**
- Escrever em português, direto, sem rodeio.

E uma regra de trabalho: **rodar e olhar antes de dizer que está pronto.** Veja
"Verificação" no fim.

## Montar

```bash
npm install
npm run build          # gera docs/index.html
npm run build:debug    # gera dist/index.debug.html sem minificar, para investigar
```

## Publicar

```bash
npm run build
git add -A
git commit -m "O que mudou, em português"
git push
```

O Pages republica sozinho. Se a página sair desatualizada no navegador, é cache:
`dados.json` vai com `max-age=600`, ou seja, dez minutos. Ctrl+F5 resolve.

O arquivo `docs/.nojekyll` precisa continuar existindo. Sem ele o Pages passa o
conteúdo pelo Jekyll e ignora pastas que começam com underscore.

## Como o projeto está organizado

| caminho | o que é |
|---|---|
| `src/shell.html` | o documento: estrutura da página, CSS e o painel de controles |
| `src/app.js` | o código do fichário: geometria, materiais, painel, exportação |
| `src/exportar-site.js` | o botão que tira as artes e os dados do artefato |
| `src/vendor/three-bundle.js` | a biblioteca 3D (three.js 0.168). **Não editar.** |
| `src/snapshot.json` | cache de arranque; fica vazio de propósito (veja abaixo) |
| `build.mjs` | junta tudo e gera `docs/index.html` |
| `docs/` | **o site**: a página, as artes, os modelos 3D e os dados |

O `shell.html` tem dois marcadores que o build substitui: `<!--APP-->` recebe o
código e `<!--SNAPSHOT-->` recebe o snapshot.

Dentro de `docs/`:

| pasta | o que tem |
|---|---|
| `arte/` | 83 artes de capa, folhas, identificação e etiquetas, em WebP |
| `modelos/` | a argola e os 15 chaveiros, em JSON |
| `argolas/` | as travas e as variações de argola |
| `embutido/` | adesivos, página guia e texturas que vêm com o programa |
| `dados.json` | os fichários salvos, capas, folhas, pacotes, chaveiros e cenas |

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

**Os originais de impressão ficam fora daqui**, nos arquivos de trabalho da
Aline. O repositório nunca deve ser tratado como cópia de segurança deles.

Para atualizar as artes ou os dados pelo artefato, abra o fichário lá, vá na
seção "Levar para fora do artefato" e clique em "Exportar para o site". Ele
baixa tudo em partes; é só substituir o conteúdo de `docs/`.

## O que falta fazer

Em ordem de importância.

- [ ] **Salvar no site.** Hoje, montar um fichário no site e fechar a janela
      perde tudo. O plano combinado: guardar no navegador (localStorage) e ter
      um botão que baixa o `dados.json` atualizado, para subir no repositório e
      passar a valer para todo mundo. **Enquanto isso não existir, o artefato
      ainda é o único lugar onde dá para criar fichário salvo.**
- [ ] Conferir as três animações mais novas (Abrir, Folhear, Montagem). Foram
      escritas e nunca foram vistas rodando.
- [ ] O filtro de contraste e saturação redesenha num segundo canvas a cada
      quadro de vídeo. Custa caro em resolução alta; deveria ir para o
      renderizador.
- [ ] Devolver o arrastar para reordenar as folhas do miolo, e a edição por
      folha. Sumiram quando a lista antiga foi trocada.
- [ ] Campo para pular direto para um número de página no paginador.
- [ ] Dar nomes de verdade às funções (hoje `Oe`, `Vt`, `pe`, `Yo`…)
- [ ] Separar `app.js` em módulos por assunto
- [ ] Trocar a biblioteca embutida pela dependência oficial do three.js

## Conversão já feita

O código-fonte original se perdeu, e o que existia era um único arquivo
compactado de 1 MB. Já está pronto:

- [x] separar documento, biblioteca, código e dados em arquivos próprios
- [x] formatar o código do fichário
- [x] montar o processo que gera o arquivo final, validado contra o publicado
- [x] tirar as artes e os dados do artefato
- [x] fazer a página funcionar sem o banco, como site estático

## Verificação

Nada é dado como pronto sem rodar. O mínimo, antes de publicar:

```bash
npm run build
node --check <(node -e "…")   # ou abrir o gerado e conferir que não há erro de sintaxe
```

Para olhar de verdade, servir `docs/` e abrir num navegador sem interface. O
servidor **precisa** mandar `Content-Type: text/html; charset=utf-8`, senão a
página quebra logo no começo.

O navegador precisa de WebGL por software:

```
--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist
```

Com `window.__SOMMA_TEST__ = 1` definido antes da página carregar, o código
expõe `window.__somma` com a cena, a câmera e as medidas, o que permite medir
posições em vez de julgar por screenshot.

O que conferir sempre: nenhum erro no console, nenhuma requisição falhando, e o
desenho comparado com o anterior.

O site foi conferido assim, servindo `docs/`: os 12 kits, 27 folhas, 12
pacotes, 15 chaveiros, 15 fichários salvos e 8 cenas carregam do `dados.json`,
sem nenhuma requisição falhando.
