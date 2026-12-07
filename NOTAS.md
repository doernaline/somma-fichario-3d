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

- O código é **um módulo só**. A biblioteca e o aplicativo compartilham escopo:
  por isso dá para separar em dois arquivos e juntar de novo na ordem.
- `preserveDrawingBuffer` está desligado. A imagem do canvas só pode ser lida
  **no mesmo instante** do desenho, nunca depois.
- Declarar duas vezes a mesma função no topo do módulo é erro de sintaxe. Para
  substituir uma função existente, usar `nome = function(){}`.
- O filtro de contraste e saturação é aplicado num segundo canvas, não no
  renderizador. Isso custa caro em resolução alta.
