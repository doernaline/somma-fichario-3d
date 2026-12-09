// ---------------------------------------------------------------------------
// Exportar para fora do artefato
//
// Empacota tudo que o fichário precisa para rodar como site estático: as artes
// em resolução de tela, os modelos 3D e os dados. Sai em partes de até 19 MB,
// para caber no limite de envio do GitHub pelo navegador.
//
// As artes saem reduzidas de propósito. O mockup desenha a capa num espaço de
// poucos centímetros na tela, então 1600 pixels no maior lado ficam idênticos
// ao original e não servem para imprimir. Os arquivos de impressão continuam
// só com a Aline.
//
// O mapa `files` que vai em dados.json é lido pela função nn(): com ele, cada
// id de arte passa a apontar para um arquivo da pasta em vez do banco. É por
// isso que o site não precisa de nenhuma adaptação para achar as imagens.
// ---------------------------------------------------------------------------

var __expLado = 1600,
  __expQual = 0.85,
  __expParte = 19 * 1024 * 1024,
  __expFixos = [
    "argola.json",
    "argolas/argola-nova.json",
    "argolas/argola-nova-85.json",
    "argolas/trava-lisa.json",
    "argolas/trava-lisa-85.json",
    "argolas/trava-1-simbolo.json",
    "argolas/trava-1-simbolo-85.json",
    "argolas/trava-3-simbolos.json",
    "argolas/trava-3-simbolos-85.json",
    "embutido/somma-logo.webp",
    "embutido/guia-branco.webp",
    "embutido/guia-translucido.webp",
    "embutido/tex-linho.webp",
    "embutido/tex-linho-n.webp",
    "embutido/tex-madeira.webp",
    "embutido/tex-madeira-n.webp",
    "embutido/tex-veludo.webp",
    "embutido/tex-veludo-n.webp",
    "embutido/ades-alfabeto-1.webp",
    "embutido/ades-alfabeto-2.webp",
    "embutido/ades-alfabeto-3.webp",
    "embutido/ades-alfabeto-4.webp",
    "embutido/ades-numerico-1.webp",
    "embutido/ades-numerico-2.webp",
    "embutido/ades-numerico-3.webp",
    "embutido/ades-numerico-4.webp",
    "embutido/ades-numerico-5.webp",
    "embutido/ades-curtir.webp",
    "embutido/ades-estrela.webp",
    "embutido/ades-feliz.webp",
    "embutido/ades-fotos.webp",
    "embutido/ades-somma-ceu.webp",
    "embutido/ades-somma-limao.webp",
    "embutido/ades-somma-rosea.webp",
    "embutido/ident-frente-1.webp",
    "embutido/ident-frente-2.webp",
    "embutido/ident-frente-3.webp",
    "embutido/ident-frente-4.webp",
    "embutido/ident-verso-1.webp",
    "embutido/ident-verso-2.webp",
    "embutido/ident-verso-3.webp",
    "embutido/ident-verso-4.webp",
  ];

// As peças da composição, no mesmo formato que jn() grava no banco.
function __expComp() {
  return Pe.map((p) => ({
    cor: p.cor || "",
    id: p.id,
    tipo: p.tipo,
    combo: p.combo || "",
    folha: p.folha || "",
    adesivo: p.adesivo || "",
    ab: p.ab || "",
    pag: +p.pag || 0,
    ang: p.ang === void 0 ? 180 : +p.ang,
    virado: !!p.virado,
    x: +p.x || 0,
    y: +p.y || 0,
    z: +p.z || 0,
    rx: +p.rx || 0,
    ry: +p.ry || 0,
    rz: +p.rz || 0,
  }));
}

// Todo id de arte citado em qualquer registro. Os ids de arte são 32 dígitos
// hexadecimais; os ids de documento têm outra forma, então não se confundem.
function __expIds() {
  let ids = new Set(),
    olha = (o, prof) => {
      if (o == null || prof > 5) return;
      if (typeof o == "string") return void (/^[0-9a-f]{32}$/.test(o) && ids.add(o));
      if (Array.isArray(o)) return void o.forEach((v) => olha(v, prof + 1));
      if (typeof o == "object") for (let k in o) olha(o[k], prof + 1);
    };
  for (let m of [F.kits, F.folhas, F.pacotes, F.argolas, F.chaveiros, F.combos, F.cenas])
    for (let d of m.values()) olha(d, 0);
  olha(F.config, 0);
  return [...ids];
}

// Reduz para o maior lado pedido e devolve WebP.
async function __expReduz(bl) {
  let bm = await createImageBitmap(bl),
    ow = bm.width,
    oh = bm.height,
    e = Math.min(1, __expLado / Math.max(ow, oh)),
    w = Math.max(1, Math.round(ow * e)),
    h = Math.max(1, Math.round(oh * e)),
    c = document.createElement("canvas");
  ((c.width = w), (c.height = h));
  let x = c.getContext("2d");
  ((x.imageSmoothingEnabled = !0), (x.imageSmoothingQuality = "high"), x.drawImage(bm, 0, 0, w, h));
  bm.close && bm.close();
  let out = await new Promise((r) => c.toBlob(r, "image/webp", __expQual));
  return out || bl;
}

function __expAviso(t) {
  let n = O("#expSiteN");
  n && (n.textContent = t);
}

async function __exportarSite() {
  let bt = O("#expSite");
  if (bt?.disabled) return;
  bt && (bt.disabled = !0);
  let antes = 0,
    depois = 0,
    falhas = [];
  try {
    let dados = {
        tirado: new Date().toISOString(),
        kits: [...F.kits.values()],
        folhas: [...F.folhas.values()],
        pacotes: [...F.pacotes.values()],
        argolas: [...F.argolas.values()],
        chaveiros: [...F.chaveiros.values()],
        combos: [...F.combos.values()],
        cenas: [...F.cenas.values()],
        config: { ...F.config },
        composicao: { ligada: !!Un, itens: __expComp() },
        files: {},
      },
      ids = __expIds(),
      arquivos = [],
      k = 0;

    for (let id of ids) {
      k++;
      __expAviso(`arte ${k} de ${ids.length}`);
      try {
        let r = await fetch(nn(id));
        if (!r.ok) throw new Error("HTTP " + r.status);
        let bl = await r.blob();
        antes += bl.size;
        if (/^image\//.test(bl.type)) {
          let red = await __expReduz(bl),
            nome = "arte/" + id + ".webp";
          (arquivos.push([nome, new Uint8Array(await red.arrayBuffer())]),
            (dados.files[id] = nome),
            (depois += red.size));
        } else {
          let nome = "modelos/" + id + ".json";
          (arquivos.push([nome, new Uint8Array(await bl.arrayBuffer())]),
            (dados.files[id] = nome),
            (depois += bl.size));
        }
      } catch (e) {
        falhas.push(id);
      }
    }

    k = 0;
    for (let p of __expFixos) {
      k++;
      __expAviso(`arquivo fixo ${k} de ${__expFixos.length}`);
      try {
        let r = await fetch(p);
        if (!r.ok) throw new Error("HTTP " + r.status);
        let ab = await r.arrayBuffer();
        (arquivos.push([p, new Uint8Array(ab)]), (antes += ab.byteLength), (depois += ab.byteLength));
      } catch (e) {
        falhas.push(p);
      }
    }

    arquivos.push(["dados.json", new TextEncoder().encode(JSON.stringify(dados, null, 1))]);

    let partes = [],
      atual = [],
      tam = 0;
    for (let f of arquivos) {
      (tam && tam + f[1].length > __expParte && (partes.push(atual), (atual = []), (tam = 0)),
        atual.push(f),
        (tam += f[1].length));
    }
    atual.length && partes.push(atual);

    for (let i = 0; i < partes.length; i++) {
      __expAviso(`baixando parte ${i + 1} de ${partes.length}`);
      await Ma(`somma-site-${i + 1}-de-${partes.length}.zip`, __zip(partes[i]), "application/zip");
      await new Promise((r) => setTimeout(r, 1200));
    }

    let mb = (n) => (n / 1048576).toFixed(1) + " MB";
    (__expAviso(
      `${arquivos.length} arquivos, ${mb(antes)} viraram ${mb(depois)}, em ${partes.length} ${partes.length === 1 ? "parte" : "partes"}` +
        (falhas.length ? ` · ${falhas.length} não vieram` : ""),
    ),
      Et(falhas.length ? `Pronto, mas ${falhas.length} arquivos falharam` : "Pronto"));
    falhas.length && console.warn("[Somma] não exportados:", falhas);
  } catch (e) {
    (ge("exportar para o site", e), __expAviso("Deu erro. Veja o console."));
  } finally {
    bt && (bt.disabled = !1);
  }
}

O("#expSite")?.addEventListener("click", () => __exportarSite());
