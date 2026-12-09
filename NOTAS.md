# Mapa dos nomes

O código veio de um arquivo compactado, então quase tudo tem nome de uma a três
letras. Esta é a tradução do que já foi identificado, para não ter que redescobrir.
Conforme as funções forem sendo renomeadas em `src/app.js`, as linhas saem daqui.

## Objetos da cena

| nome | o que é |
|---|---|
| `Oe` | o fichário inteiro (grupo) |
| `Ae` | a cena |
| `Vt` | a câmera |
| `pe` | o renderizador |
| `ie` | os controles de órbita (arrastar para girar) |
| `En` | o canvas |
| `Me` | a luz principal |
| `Dy` | a luz de ambiente (hemisfério) |
| `Dn` | o chão |
| `es` | o ciclorama (o fundo curvo) |
| `Nl` | o material que só recebe sombra |
| `oe` | o gizmo de mover peça na composição |
| `sn` | o grupo da composição |
| `Pe` | a lista de peças da composição |
| `Un` | se a composição está ligada |

## Partes do fichário

| nome | o que é |
|---|---|
| `mi` | dobradiça da capa de trás |
| `ns` | dobradiça da capa da frente |
| `xf`, `Kn` | dobradiças internas (vinco e armação) |
| `vf`, `yf`, `Mf` | as chapas de PP: capa, contracapa e lombada |
| `Ny`, `Fy` | os vincos |
| `Rs` | os grupos das argolas |
| `ss`, `Po`, `rr` | chaveiro: grupo, pingente e a peça do pingente |
| `Ke` | o modelo carregado do chaveiro |

## Medidas

| nome | o que é |
|---|---|
| `st` | todas as medidas (`st.ext` capa externa, `st.cover` capa interna, `st.page` folha) |
| `yn` | metade da largura da lombada |
| `or` | metade da altura |
| `Je` | raio da argola |
| `ki` | altura do centro da argola |
| `Nt` | medidas da argola carregada |
| `kl` | o fichário está virado de capa para baixo |

## Funções principais

| nome | o que faz |
|---|---|
| `Yo` | posiciona tudo: folhas, capas, argolas. O coração do desenho. |
| `pM` | ângulo das capas com o fichário fechado |
| `fM` | ângulo das capas com o fichário aberto |
| `__pm2` | ângulo de cada capa separado, para fechar rente ao miolo |
| `__lombada`, `__lombAuto`, `__lombMin` | largura da lombada |
| `EC` | monta o chaveiro e a corrente |
| `Gt(ms)` | pede um novo desenho |
| `Mn` | marca que precisa recalcular posições |
| `Zn(i)` | vai para a página i |
| `Sf` | põe a câmera numa vista |

## Painel e dados

| nome | o que faz |
|---|---|
| `O(sel)` | atalho para `document.querySelector` |
| `F` | onde ficam os dados carregados (kits, folhas, pacotes, argolas, chaveiros, combos, cenas, config) |
| `Ps` | os valores padrão da configuração |
| `Ot(mudanca)` | altera a configuração |
| `Pf` | aplica a configuração na cena |
| `Cf` | redesenha o painel |
| `Et(texto)` | mostra um aviso na tela |
| `ge(onde, erro)` | registra um erro |
| `Qt`, `hr` | gravar e apagar no banco |
| `cr`, `nn`, `xa` | subir imagem, montar o endereço dela, carregar como textura |
| `Ma(nome, dados)` | baixar arquivo |

## Exportação

| nome | o que faz |
|---|---|
| `ic` | tamanho da imagem, já com a proporção escolhida |
| `__enq(W,H)` | enquadra o fichário centralizado; devolve a função que desfaz |
| `sc(W,H,fn)` | renderiza num tamanho específico e devolve ao normal |
| `__shot` | tira a imagem do canvas com contraste e saturação aplicados |
| `__grade` | monta o filtro de contraste e saturação |
| `__roda` | roda a animação escolhida, quadro a quadro |
| `__orbit` | gira a câmera em volta da peça |
| `__dims` | tamanho da animação |
| `__gw` | ajustes da animação: proporção, quadros, fps |
| `__zip` | monta o arquivo zip dos quadros |

## Armadilhas

Cada uma destas já custou tempo de verdade. Vale ler antes de mexer.

### Estrutura do código

- O código é **um módulo só**. A biblioteca e o aplicativo compartilham escopo:
  por isso dá para separar em dois arquivos e juntar de novo na ordem.
- Declarar duas vezes a mesma função no topo do módulo é erro de sintaxe. Para
  substituir uma função existente, usar `nome = function(){}`.
- Uma substituição que começa com `let` logo depois de uma vírgula quebra tudo
  (`Unexpected strict mode reserved word`). Pôr `void 0;` na frente resolve.
- **Conferir com `node --check` antes de publicar.** Um erro de sintaxe no
  arquivo gerado deixa a página completamente em branco, sem nenhuma pista.

### O documento

- `src/shell.html` **precisa** começar com `<meta charset="utf-8">`. Sem isso o
  navegador lê o arquivo em Latin-1 e o código morre logo no começo com
  `Invalid regular expression`, porque uma expressão de acentuação vira lixo.
  No artefato isso não aparecia, porque o servidor de lá mandava o charset no
  cabeçalho.

### Three.js

- `Box3.setFromObject` **ignora as instâncias de um InstancedMesh**. Medir o
  chaveiro ou as argolas assim devolve um ponto, não uma caixa, e leva a
  conclusões completamente erradas sobre onde a peça está.
- `camera.clone()` **não atualiza** `matrixWorldInverse`. Chamar `project()` na
  cópia devolve números sem sentido. Para medir enquadramento, usar a câmera de
  verdade e fazer `cam.matrixWorldInverse.copy(cam.matrixWorld).invert()` na mão.
- Argumentos são avaliados depois que o método roda. Isto está errado e sempre
  dá zero:
  ```js
  cam.position.copy(alvo).addScaledVector(dir, cam.position.distanceTo(alvo) * k)
  ```
  Calcular a distância numa variável antes.
- `preserveDrawingBuffer` está desligado. A imagem do canvas só pode ser lida
  **no mesmo instante** do desenho, nunca depois.

### Exportação

- **Não redimensionar dentro do laço de quadros.** Trocar o tamanho do
  renderizador, o mapa de sombra e a intensidade da luz a cada quadro foi o que
  deixou o vídeo lento. Fazer isso uma vez antes do laço e desfazer depois.
- O filtro de contraste e saturação é aplicado num segundo canvas, não no
  renderizador. Isso custa caro em resolução alta e ainda está assim.
- A taxa de bits do vídeo precisa acompanhar a resolução, senão a imagem sai
  borrada em tamanho grande.

### Ambiente

- O proxy deste ambiente **bloqueia `claudeusercontent.com`**. Não dá para
  baixar os arquivos do artefato por aqui; eles só saem pelo botão "Exportar
  para o site", que roda no navegador.
- GitHub Pages: `docs/.nojekyll` precisa existir, e `dados.json` vai com cache
  de dez minutos. Página aparentemente desatualizada quase sempre é isso.

### Erros de diagnóstico que já foram cometidos

Registrados porque custaram caro e podem se repetir.

- Foi afirmado que o furo do chaveiro estava no lado errado da lombada. **Não
  estava.** A medição que levou a isso usava `Box3.setFromObject` num
  InstancedMesh, e os modelos 3D nem tinham carregado no teste.
- Foi afirmado que as artes somavam 23 MB. **Somavam 162 MB.** A contagem
  pegava só o mapa `files` e ignorava os arquivos enviados separadamente.
- Foi afirmado que o cache de arranque do artefato continha dados de teste.
  **Sempre esteve vazio.**

A lição comum às três: medir antes de afirmar, e desconfiar de uma medição que
veio de um teste onde alguma coisa não carregou.
