var st = {
    ext: {
      w: 165,
      h: 210,
      spine: 38,
      t: 1,
      r: 7,
      holeD: 6,
      holeX: 10.5,
      holesZ: [-70, 0, 70],
      keyFromTop: 16,
      keyD: 4,
      notch: { fromEdge: 22, top: 8, bottom: 6, depth: 3 },
      elastHoleZ: 70,
      elastHoleD: 4,
    },
    cover: { w: 145, h: 200, t: 1, axis: 10, holeD: 6, bleed: 5 },
    page: { w: 140, h: 195, t: 0.12, axis: 8, holeD: 6, bleed: 5 },
  },
  Je = 12.5,
  ki = 0.5 + Math.sqrt(Je * Je - st.ext.holeX * st.ext.holeX),
  Ie = Math.PI / 180,
  Nt = {
    R: 12.5,
    rIn: 10,
    rOut: 15,
    hw: 2,
    gapHalf: 26 * Ie,
    travaHalf: 52 * Ie,
    travaC: 165 * Ie,
    leftLimit: 112 * Ie,
    hasTrava: !0,
    travaFits: !0,
  },
  yn = st.ext.spine / 2,
  or = st.ext.h / 2,
  Vg = [
    "#4FA9DD",
    "#2147B8",
    "#4B2E8A",
    "#CFA6D8",
    "#EFC3CA",
    "#D63A28",
    "#F5B820",
    "#86DD62",
    "#A99572",
    "#4A3A32",
    "#3E3F42",
    "#232325",
    "#EEEDE8",
  ],
  Hv = [
    ["#F4F1EA", "#B9D7E0"],
    ["#FBFAF6", "#D9D2C4"],
    ["#FDB794", "#A989C5"],
    ["#33AECF", "#253589"],
    ["#F096A0", "#F4F1EA"],
    ["#DCCD00", "#65AD83"],
    ["#5B4A3C", "#1E140A"],
    ["#EDEDED", "#8C8C8C"],
  ],
  SR = [
    "#4FA9DD",
    "#2147B8",
    "#4B2E8A",
    "#CFA6D8",
    "#EFC3CA",
    "#D63A28",
    "#F5B820",
    "#86DD62",
    "#A99572",
    "#4A3A32",
    "#3E3F42",
    "#232325",
    "#EEEDE8",
  ],
  Cl = {
    linho: { nome: "Linho", esc: 110, rug: 0.95, nrm: 0.9, cor: "#C6C0B4" },
    veludo: { nome: "Veludo", esc: 120, rug: 0.82, nrm: 1.1, cor: "#8CA893" },
    madeira: { nome: "Madeira", esc: 230, rug: 0.52, nrm: 0.55, cor: "#D8C9B4" },
  },
  Ps = {
    kit: null,
    corArgola: "#2147B8",
    corTrava: "#2147B8",
    travaIgual: !0,
    tipoTrava: "fora",
    argola: "mw465kkep562he",
    corArgolas: null,
    dobra: 2.5,
    lombada: 38,
    lombadaAuto: !0,
    chaveiro: !1,
    ligacao: "bolinhas",
    corLigacao: "#C9CCCF",
    chavModelo: null,
    chavCor: "#232325",
    chavAltura: 45,
    chavEsp: 4,
    chavCoresImg: !0,
    chavRot: 0,
    textura: null,
    corTextura: "#C6C0B4",
    fosco: 0.2,
    leitoso: 0.2,
    fundoGrad: !0,
    fundo1: "#F4F1EA",
    fundo2: "#B9D7E0",
    serigrafia: null,
    serigrafiaBranco: !1,
    serigrafiaPrata: !1,
    serigrafiaCor: "",
    elastico: !0,
    corElastico: "#232325",
    vistas: [],
    luz: "estudio",
    luzInt: null,
    luzAng: null,
    luzAlt: null,
    luzSom: null,
    imgCon: null,
    imgSat: null,
    foco: 45,
    ciclorama: !1,
    corCorte: "#F7F5EF",
    cicCor: null,
  },
  Ks = (i, t, e) => i + (t - i) * e,
  Qe = (i, t, e) => Math.max(t, Math.min(e, i)),
  $d = (i) => i * i * (3 - 2 * i),
  Do = matchMedia("(prefers-reduced-motion: reduce)").matches,
  O = (i) => document.querySelector(i),
  F = {
    kits: new Map(),
    folhas: new Map(),
    pacotes: new Map(),
    argolas: new Map(),
    chaveiros: new Map(),
    combos: new Map(),
    cenas: new Map(),
    config: { ...Ps },
    loaded: { kits: !1, folhas: !1, config: !1 },
  },
  // Cache de arranque. No artefato vem vazio e os dados chegam do banco; no
  // site estático é preenchido a partir de dados.json (ver VC).
  ii = (() => {
    try {
      return JSON.parse(document.getElementById("somma-snapshot")?.textContent || "null");
    } catch {
      return null;
    }
  })();
function Pg() {
  if (!ii) return !1;
  let i = (t) => new Map((t || []).map((e) => [e._id, { ...e }]));
  return (
    (F.kits = i(ii.kits)),
    (F.folhas = i(ii.folhas)),
    (F.argolas = i(ii.argolas)),
    (F.chaveiros = i(ii.chaveiros)),
    (F.combos = i(ii.combos)),
    (F.pacotes = i(ii.pacotes)),
    (F.cenas = i(ii.cenas)),
    (F.config = { ...Ps, ...ii.config }),
    se(),
    ii.composicao && ((x0 = !!ii.composicao.ligada), Jl(ii.composicao.itens)),
    !0
  );
}
var gf = new Map(),
  n0 = new Map(),
  Ce = null,
  Bi = null,
  Gg = null,
  Ly = !1,
  yt = { T: 0, Ttarget: 0, spread: 0, sheets: [], cam: "persp" },
  En = O("#c");
window.__sommaStarted = !0;
var Vv = new Set();
function ge(i, t) {
  let e = (t && (t.message || t.reason?.message || String(t))) || "erro desconhecido",
    n = i + e;
  if (Vv.has(n)) return;
  (Vv.add(n), console.error("[Somma 3D]", i, t));
  let s = document.getElementById("diag");
  (s &&
    ((s.hidden = !1),
    s.insertAdjacentHTML("beforeend", `<div><b>Falha em ${i}.</b> Me mande este texto:<code></code></div>`),
    (s.lastElementChild.querySelector("code").textContent = e + " \xB7 " + navigator.userAgent)),
    document.getElementById("loading")?.classList.add("done"));
}
addEventListener("error", (i) => {
  let t = String(i.message || "");
  /ResizeObserver|^Script error/i.test(t) || ge("script", i.error || t);
});
addEventListener("unhandledrejection", (i) => ge("carregamento", i.reason));
var pe;
try {
  pe = new Hr({ canvas: En, antialias: !0, alpha: !0, preserveDrawingBuffer: !1 });
} catch (i) {
  throw (ge("WebGL", i), i);
}
var Vo = !1,
  Wg = 0,
  wR = 0,
  Xg = -1e9,
  Go = !1;
try {
  Go = sessionStorage.getItem("somma-leve") === "1";
} catch {}
function nf(i) {
  let t = document.getElementById("gpuNote");
  if (!i) {
    t?.remove();
    return;
  }
  (t ||
    ((t = document.createElement("div")),
    (t.id = "gpuNote"),
    t.setAttribute("role", "status"),
    document.getElementById("stageNotes").appendChild(t)),
    (t.innerHTML = i),
    t.querySelector("[data-reload]")?.addEventListener("click", () => location.reload()));
}
En.addEventListener("webglcontextlost", (i) => {
  (i.preventDefault(),
    (Vo = !0),
    wR++,
    (Xg = performance.now()),
    console.warn("[Somma 3D] contexto WebGL perdido"),
    nf("<b>A placa de v\xEDdeo reiniciou o 3D.</b> Recuperando\u2026"),
    clearTimeout(Wg),
    (Wg = setTimeout(() => {
      Vo &&
        nf(
          '<b>A placa de v\xEDdeo n\xE3o devolveu o 3D.</b> Nada do que voc\xEA salvou foi perdido. <button type="button" data-reload>Recarregar o 3D</button>',
        );
    }, 6e3)));
});
En.addEventListener("webglcontextrestored", () => {
  ((Vo = !1), clearTimeout(Wg));
  try {
    (ER(!0),
      (Ae.environment = new Ws(pe).fromScene(new xl(), 0.04).texture),
      (pf.needsUpdate = !0),
      (Mn = !0),
      Gt(2e3),
      nf(
        "<b>3D recuperado</b> em modo leve (menos resolu\xE7\xE3o e sombra mais simples), para n\xE3o sobrecarregar a placa.",
      ),
      setTimeout(() => nf(null), 7e3));
  } catch (i) {
    ge("recupera\xE7\xE3o do 3D", i);
  }
});
var Ul = !1;
function Gv(i) {
  Ul ||
    ((Ul = !0),
    Ae.traverse((t) => {
      let e = t.material ? (Array.isArray(t.material) ? t.material : [t.material]) : [];
      for (let n of e)
        n.onBeforeCompile &&
          n.onBeforeCompile !== dn.prototype.onBeforeCompile &&
          ((n.onBeforeCompile = () => {}), (n.customProgramCacheKey = () => "seguro"), (n.needsUpdate = !0));
    }),
    Gt(1e3),
    ge("sombreamento (furos e dobra desligados)", new Error(i || "sem mensagem da placa")));
}
var Wv = 0;
pe.debug.onShaderError = (i, t, e, n) => {
  let s = (
    (i.getProgramInfoLog(t) || "") +
    " " +
    (i.getShaderInfoLog(n) || "") +
    " " +
    (i.getShaderInfoLog(e) || "")
  )
    .trim()
    .slice(0, 400);
  if (!(Vo || i.isContextLost() || performance.now() - Xg < 8e3)) {
    if (s) {
      Gv(s);
      return;
    }
    (clearTimeout(Wv),
      (Wv = setTimeout(() => {
        !Vo && !i.isContextLost() && performance.now() - Xg > 2e3 && Gv("");
      }, 2500)));
  }
};
function ER(i) {
  Go = i;
  try {
    i ? sessionStorage.setItem("somma-leve", "1") : sessionStorage.removeItem("somma-leve");
  } catch {}
  if ((pe.setPixelRatio(i ? 1 : Math.min(devicePixelRatio, 2)), typeof Me < "u")) {
    let t = i ? 1024 : 2048;
    (Me.shadow.mapSize.x !== t &&
      (Me.shadow.mapSize.set(t, t), Me.shadow.map?.dispose(), (Me.shadow.map = null)),
      (pe.shadowMap.type = i ? _o : ul));
  }
  (typeof Vl == "function" && Vl(), Gt(500));
}
var $g = 0,
  Xv = 0;
function Gt(i = 400) {
  $g = Math.max($g, performance.now() + i);
}
pe.setPixelRatio(Go ? 1 : Math.min(devicePixelRatio, 2));
pe.outputColorSpace = De;
pe.toneMapping = vd;
var To = 0.85;
try {
  let i = parseFloat(localStorage.getItem("somma-brilho"));
  i >= 0.4 && i <= 1.4 && (To = i);
} catch {}
pe.toneMappingExposure = To;
pe.shadowMap.enabled = !0;
pe.shadowMap.type = Go ? _o : ul;
var _f = pe.capabilities.getMaxAnisotropy(),
  Ae = new ui();
Ae.background = new pt("#ECE7DE");
var TR = new Ws(pe);
Ae.environment = TR.fromScene(new xl(), 0.04).texture;
Ae.environmentIntensity = 0.6;
var Vt = new Ge(30, 1, 5, 6e3);
Vt.position.set(-140, 420, 430);
var ie = new Ld(Vt, En);
ie.enableDamping = !0;
ie.dampingFactor = 0.08;
ie.minDistance = 60;
ie.maxDistance = 2200;
ie.target.set(0, 10, 0);
var Me = new po(16777215, 1.25);
Me.position.set(-160, 420, -120);
Me.castShadow = !0;
Me.shadow.mapSize.set(Go ? 1024 : 2048, Go ? 1024 : 2048);
Me.shadow.camera.left = -320;
Me.shadow.camera.right = 320;
Me.shadow.camera.top = 320;
Me.shadow.camera.bottom = -320;
Me.shadow.camera.near = 50;
Me.shadow.camera.far = 1200;
Me.shadow.bias = -4e-4;
Me.shadow.normalBias = 0.6;
Me.shadow.radius = 4;
Ae.add(Me);
var Dy = new uo(16777215, 14275268, 0.35);
Ae.add(Dy);
var Nl = new ho({ opacity: 0.16 }),
  Dn = new Y(new wn(4e3, 4e3), Nl);
Dn.rotation.x = -Math.PI / 2;
Dn.receiveShadow = !0;
Ae.add(Dn);
var ia = { R: 1250, H: 1600, F: 300 },
  wl = null,
  qd = new Re({ name: "Ciclorama", side: fn, roughness: 0.96, metalness: 0 }),
  AR = () => {
    let i = [];
    for (let e = 0; e <= 12; e++) {
      let n = (Math.PI / 2) * (e / 12);
      i.push(new q(ia.R - ia.F + ia.F * Math.sin(n), ia.F - ia.F * Math.cos(n) - 1));
    }
    return (i.push(new q(ia.R, ia.H)), i);
  },
  es = new Y(new Wr(AR(), 96), qd);
es.receiveShadow = !0;
es.visible = !1;
Ae.add(es);
var Oe = new Fe();
Oe.name = "Fichario_Somma";
var xf = new Fe();
xf.position.set(yn, 1, 0);
var Kn = new Fe();
Kn.position.set(-yn, -1, 0);
Oe.add(xf);
xf.add(Kn);
Ae.add(Oe);
var mi = new Fe();
mi.name = "Contracapa";
mi.position.set(yn, 1, 0);
var ns = new Fe();
ns.name = "Capa";
ns.position.set(-yn, 1, 0);
Kn.add(mi, ns);
var Fl = new Fe();
Fl.name = "Folhas";
Kn.add(Fl);
var sf = new Fe();
sf.name = "Argolas";
Kn.add(sf);
var fa = new bi({
  name: "PP_fosco",
  color: 16777215,
  metalness: 0,
  roughness: 0.34,
  transmission: 1,
  thickness: 1,
  ior: 1.49,
  specularIntensity: 0.6,
  attenuationColor: new pt("#F3F6F5"),
  attenuationDistance: 30,
});
function Ol(i, t, e, n) {
  let s = new Di();
  return (s.absarc(t, e, n / 2, 0, Math.PI * 2, !0), s);
}
function rf(i, t) {
  let { w: e, r: n, notch: s } = st.ext,
    r = or,
    a = e - s.fromEdge,
    o = s.top / 2,
    c = s.bottom / 2,
    l = s.depth,
    h = [
      [0, -r],
      [a - o, -r],
      [a - c, -r + l],
      [a + c, -r + l],
      [a + o, -r],
      [e - n, -r],
    ],
    u = new Cn(),
    d = (f, p) => [i * f, p];
  u.moveTo(...d(0, -r));
  for (let [f, p] of h.slice(1)) u.lineTo(...d(f, p));
  for (let f = 1; f <= 10; f++) {
    let p = -Math.PI / 2 + ((Math.PI / 2) * f) / 10;
    u.lineTo(...d(e - n + n * Math.cos(p), -r + n + n * Math.sin(p)));
  }
  u.lineTo(...d(e, r - n));
  for (let f = 1; f <= 10; f++) {
    let p = ((Math.PI / 2) * f) / 10;
    u.lineTo(...d(e - n + n * Math.cos(p), r - n + n * Math.sin(p)));
  }
  for (let [f, p] of [
    [a + o, r],
    [a + c, r - l],
    [a - c, r - l],
    [a - o, r],
    [0, r],
  ])
    u.lineTo(...d(f, p));
  if ((u.closePath(), t))
    for (let f of [-st.ext.elastHoleZ, st.ext.elastHoleZ])
      u.holes.push(Ol(null, i * a, f, st.ext.elastHoleD));
  return u;
}
function Uy() {
  let i = or,
    t = new Cn();
  (t.moveTo(-yn, -i), t.lineTo(yn, -i), t.lineTo(yn, i), t.lineTo(-yn, i), t.closePath());
  for (let e of st.ext.holesZ)
    for (let n of [-st.ext.holeX, st.ext.holeX]) t.holes.push(Ol(null, n, e, st.ext.holeD));
  return (t.holes.push(Ol(null, 0, i - st.ext.keyFromTop, st.ext.keyD)), t);
}
function i0(i, t) {
  let e = new Ui(i, { depth: t, bevelEnabled: !1, curveSegments: 24 });
  return (e.rotateX(-Math.PI / 2), e);
}
var vf = new Y(i0(rf(1, !0), 1).translate(0, -1, 0), fa),
  yf = new Y(i0(rf(-1, !1), 1).translate(0, -1, 0), fa),
  Mf = new Y(i0(Uy(), 1), fa);
vf.name = "PP_contracapa";
yf.name = "PP_capa";
Mf.name = "PP_lombada";
mi.add(vf);
ns.add(yf);
Kn.add(Mf);
function $v(i) {
  let t = new Cn();
  (t.absarc(0, 0, 1, Math.PI - 0.12, Math.PI * 2 + 0.12, !1), t.closePath());
  let e = new Ui(t, { depth: st.ext.h, bevelEnabled: !1, curveSegments: 16 }).translate(0, 0, -or),
    n = new Y(e, fa);
  return (n.position.set(i, 1, 0), (n.name = "PP_vinco"), n);
}
var Ny = [$v(yn), $v(-yn)];
Kn.add(...Ny);
var Fy = [],
  qg = [];
{
  let i = new pn({
      name: "Vinco",
      color: "#ffffff",
      transparent: !0,
      opacity: 0.5,
      depthWrite: !1,
      side: Be,
    }),
    t = new wn(0.6, st.ext.h - 0.4).rotateX(-Math.PI / 2);
  for (let e of [yn - 0.45, -yn + 0.45])
    for (let n of [-0.03, 1.03]) {
      let s = new Y(t, i);
      (s.position.set(e, n, 0),
        (s.renderOrder = 3),
        (s.name = "Vinco"),
        (s.userData.side = Math.sign(e)),
        Kn.add(s),
        Fy.push(s));
    }
}
{
  let i = new Re({
      name: "Furo_PP",
      color: "#4F5D63",
      roughness: 0.6,
      transparent: !0,
      opacity: 0.55,
      side: Be,
      depthWrite: !1,
    }),
    t = new pn({
      name: "Furo_PP_borda",
      color: "#2E3A40",
      transparent: !0,
      opacity: 0.32,
      side: Be,
      depthWrite: !1,
    }),
    e = new ke(st.ext.holeD / 2, st.ext.holeD / 2, 1, 40, 1, !0),
    n = new oo(st.ext.holeD / 2, st.ext.holeD / 2 + 0.9, 40).rotateX(-Math.PI / 2);
  for (let s of st.ext.holesZ)
    for (let r of [-st.ext.holeX, st.ext.holeX]) {
      let a = new Y(e, i);
      (a.position.set(r, 0.5, s),
        (a.renderOrder = 3),
        (a.userData.side = Math.sign(r)),
        Kn.add(a),
        qg.push(a));
      for (let o of [-0.03, 1.03]) {
        let c = new Y(n, t);
        (c.position.set(r, o, s),
          (c.renderOrder = 3),
          (c.userData.side = Math.sign(r)),
          Kn.add(c),
          qg.push(c));
      }
    }
}
var Qs = new Re({
  name: "Serigrafia",
  transparent: !0,
  roughness: 0.65,
  side: Be,
  depthWrite: !1,
  polygonOffset: !0,
  polygonOffsetFactor: -2,
});
function Ig(i, t, e, n) {
  let s = new co(i, 24);
  s.rotateX(-Math.PI / 2);
  let r = s.attributes.position,
    a = s.attributes.uv;
  for (let c = 0; c < r.count; c++) {
    let l = r.getX(c),
      h = r.getZ(c);
    a.setXY(c, t(l) / Oy(), (or - h) / 210);
  }
  s.translate(0, n, 0);
  let o = new Y(s, Qs);
  return ((o.visible = !1), (o.renderOrder = 2), (o.name = "Serigrafia"), e.add(o), o);
}
function Oy() {
  return 2 * st.ext.w + st.ext.spine;
}
var la = [];
function RR() {
  let i = la[0]?.visible || !1;
  for (let t of la) (t.parent.remove(t), t.geometry.dispose());
  ((la = [
    Ig(rf(1, !0), (t) => st.ext.w - t, mi, -1.04),
    Ig(rf(-1, !1), (t) => st.ext.w + st.ext.spine - t, ns, -1.04),
    Ig(Uy(), (t) => st.ext.w + (yn - t), Kn, -0.04),
  ]),
    la.forEach((t) => (t.visible = i)));
}
RR();
function CR() {
  let i = O("#specPlan");
  if (!i) return;
  let t = (n) => String(n).replace(".", ",");
  ((i.textContent = `${Oy()} \xD7 210`), (O("#specSpine").textContent = `${st.ext.spine} \xD7 210`));
  let e = st.ext.spine / 2 - st.ext.holeX;
  O("#specHoles").textContent = `6 \xD7 \xD86 \xB7 ${t(e)} da borda, ${t(2 * st.ext.holeX)} entre centros`;
}
var Pl = 4.2,
  Vd = 48;
function qv(i) {
  let { w: t, h: e, t: n, axis: s, holeD: r } = i,
    a = new Cn();
  (a.moveTo(-s, -e / 2), a.lineTo(Pl, -e / 2), a.lineTo(Pl, e / 2), a.lineTo(-s, e / 2), a.closePath());
  for (let f of st.ext.holesZ) a.holes.push(Ol(null, 0, f, r));
  let o = new Ui(a, { depth: n, bevelEnabled: !1, curveSegments: 20 }),
    c = o.groups[0].count,
    l = c / 2,
    h = o.attributes.position.count;
  (o.clearGroups(), o.addGroup(0, l, 0), o.addGroup(l, l, 1), o.addGroup(c, h - c, 2));
  let u = o.attributes.position,
    d = o.attributes.uv;
  for (let f = 0; f < h; f++) {
    let p = (u.getX(f) + s) / t,
      _ = (u.getY(f) + e / 2) / e;
    (f < l && (p = 1 - p), d.setXY(f, p, _));
  }
  return (o.rotateX(-Math.PI / 2), o.translate(0, -n / 2, 0), o);
}
var af = { page: qv(st.page), cover: qv(st.cover) };
function PR(i, t, e, n) {
  if (i <= t || Math.abs(e) < 1e-5 || n < 1e-5) return [i, 0, 0, 1];
  let s = i - t,
    r = n / e;
  if (s <= n) {
    let o = (e * s) / n;
    return [t + r * Math.sin(o), r * (1 - Math.cos(o)), -Math.sin(o), Math.cos(o)];
  }
  let a = s - n;
  return [
    t + r * Math.sin(e) + a * Math.cos(e),
    r * (1 - Math.cos(e)) + a * Math.sin(e),
    -Math.sin(e),
    Math.cos(e),
  ];
}
function IR(i) {
  let { w: t, h: e, t: n, axis: s } = i,
    r = Vd + 1,
    a = t - s - Pl,
    o = 8 * r + 4,
    c = new Float32Array(o * 3),
    l = new Float32Array(o * 2),
    h = (m, x, v) => {
      ((l[2 * m] = x), (l[2 * m + 1] = v));
    };
  for (let m = 0; m < r; m++) {
    let x = (Pl + (a * m) / Vd + s) / t;
    (h(2 * m, x, 1),
      h(2 * m + 1, x, 0),
      h(2 * r + 2 * m, 1 - x, 1),
      h(2 * r + 2 * m + 1, 1 - x, 0),
      h(4 * r + 2 * m, x, 1),
      h(4 * r + 2 * m + 1, x, 1),
      h(6 * r + 2 * m, x, 0),
      h(6 * r + 2 * m + 1, x, 0));
  }
  for (let m = 0; m < 4; m++) h(8 * r + m, 1, m < 2 ? 1 : 0);
  let u = [],
    d = [],
    f = [];
  for (let m = 0; m < Vd; m++) {
    let x = 2 * m,
      v = x + 2,
      y = x + 1,
      E = x + 3;
    (u.push(x, y, v, v, y, E),
      d.push(2 * r + x, 2 * r + v, 2 * r + y, 2 * r + v, 2 * r + E, 2 * r + y),
      f.push(4 * r + x, 4 * r + v, 4 * r + y, 4 * r + v, 4 * r + E, 4 * r + y),
      f.push(6 * r + x, 6 * r + y, 6 * r + v, 6 * r + v, 6 * r + y, 6 * r + E));
  }
  let p = 8 * r;
  f.push(p, p + 2, p + 1, p + 1, p + 2, p + 3);
  let _ = new Ft();
  (_.setAttribute("position", new Ht(c, 3)),
    _.setAttribute("uv", new Ht(l, 2)),
    _.setIndex([...u, ...d, ...f]),
    _.addGroup(0, u.length, 1),
    _.addGroup(u.length, d.length, 0),
    _.addGroup(u.length + d.length, f.length, 2));
  let g = "";
  return (
    (_.userData.update = (m, x, v) => {
      let y = m.toFixed(3) + "|" + x.toFixed(4) + "|" + v.toFixed(3);
      if (y === g) return;
      g = y;
      let E = (w, T, C, b) => {
        ((c[3 * w] = T), (c[3 * w + 1] = C), (c[3 * w + 2] = b));
      };
      for (let w = 0; w < r; w++) {
        let [T, C, b, M] = PR((a * w) / Vd, m, x, v),
          I = Pl + T,
          R = [I + (b * n) / 2, C + (M * n) / 2],
          U = [I - (b * n) / 2, C - (M * n) / 2];
        (E(2 * w, R[0], R[1], -e / 2),
          E(2 * w + 1, R[0], R[1], e / 2),
          E(2 * r + 2 * w, U[0], U[1], -e / 2),
          E(2 * r + 2 * w + 1, U[0], U[1], e / 2),
          E(4 * r + 2 * w, R[0], R[1], -e / 2),
          E(4 * r + 2 * w + 1, U[0], U[1], -e / 2),
          E(6 * r + 2 * w, R[0], R[1], e / 2),
          E(6 * r + 2 * w + 1, U[0], U[1], e / 2),
          w === r - 1 &&
            (E(p, R[0], R[1], -e / 2),
            E(p + 1, U[0], U[1], -e / 2),
            E(p + 2, R[0], R[1], e / 2),
            E(p + 3, U[0], U[1], e / 2)));
      }
      ((_.attributes.position.needsUpdate = !0),
        _.computeVertexNormals(),
        _.computeBoundingSphere(),
        _.computeBoundingBox());
    }),
    _.userData.update(0, 0, 0),
    _
  );
}
var Ln = {
  recuo: 15.04,
  cruzX: 69.93,
  cruzY: 14.97,
  cruz: 7.93,
  cruzBraco: 1.5,
  folga: 0.4,
  esp: 0.18,
  t: 0.72,
  bocaX0: 38,
  bocaPasso: 2,
  boca: [
    15.04, 15.04, 15.18, 15.45, 15.72, 16.13, 16.68, 17.5, 18.73, 20.1, 21.6, 23.11, 24.34, 25.43, 26.25,
    26.8, 26.93, 26.8, 26.25, 25.43, 24.34, 23.11, 21.6, 20.1, 18.73, 17.5, 16.68, 16, 15.72, 15.45, 15.18,
    15.04, 15.04,
  ],
};
function Yv(i) {
  let { w: t, h: e, axis: n, holeD: s } = st.page,
    r = e / 2,
    a = -n,
    o = t - n,
    c = new Cn();
  if (i) {
    (c.moveTo(a, -r), c.lineTo(o, -r), c.lineTo(o, r - Ln.recuo));
    for (let h = Ln.boca.length - 1; h >= 0; h--) c.lineTo(a + Ln.bocaX0 + h * Ln.bocaPasso, r - Ln.boca[h]);
    c.lineTo(a, r - Ln.recuo);
  } else (c.moveTo(a, -r), c.lineTo(o, -r), c.lineTo(o, r), c.lineTo(a, r));
  c.closePath();
  for (let h of st.ext.holesZ) c.holes.push(Ol(null, 0, h, s));
  if (!i) {
    let h = a + Ln.cruzX,
      u = r - Ln.cruzY,
      d = Ln.cruz / 2,
      f = Ln.cruzBraco / 2,
      p = new Di();
    (p.moveTo(h - f, u - d),
      p.lineTo(h + f, u - d),
      p.lineTo(h + f, u - f),
      p.lineTo(h + d, u - f),
      p.lineTo(h + d, u + f),
      p.lineTo(h + f, u + f),
      p.lineTo(h + f, u + d),
      p.lineTo(h - f, u + d),
      p.lineTo(h - f, u + f),
      p.lineTo(h - d, u + f),
      p.lineTo(h - d, u - f),
      p.lineTo(h - f, u - f),
      p.closePath(),
      c.holes.push(p));
  }
  let l = new Ui(c, { depth: Ln.esp, bevelEnabled: !1, curveSegments: 16 });
  return (l.rotateX(-Math.PI / 2), l.translate(0, -Ln.esp / 2, 0), l);
}
var Lg = { fundo: Yv(!1), frente: Yv(!0) };
function LR() {
  return new Re({
    name: "Papel_vegetal",
    color: "#FCFBF7",
    metalness: 0,
    roughness: 0.92,
    transparent: !0,
    opacity: 0.42,
    depthWrite: !1,
    side: Be,
  });
}
var DR = new je({ name: "Vinco_vegetal", color: 10130049, transparent: !0, opacity: 0.5, depthWrite: !1 }),
  Zv = {},
  sa = null;
function By() {
  if (sa) return sa;
  let i = 256,
    t = document.createElement("canvas");
  t.width = t.height = i;
  let e = t.getContext("2d"),
    n = e.createImageData(i, i),
    s = new Float32Array(i * i);
  for (let a = 0; a < i * i; a++) s[a] = Math.random();
  let r = new Float32Array(i * i);
  for (let a = 0; a < i; a++)
    for (let o = 0; o < i; o++) {
      let c = 0,
        l = 0;
      for (let h = -3; h <= 3; h++)
        for (let u = -1; u <= 1; u++) ((c += s[((a + u + i) % i) * i + ((o + h + i) % i)]), l++);
      r[a * i + o] = c / l;
    }
  for (let a = 0; a < i; a++)
    for (let o = 0; o < i; o++) {
      let c = r[a * i + ((o + 1) % i)] - r[a * i + ((o - 1 + i) % i)],
        l = r[((a + 1) % i) * i + o] - r[((a - 1 + i) % i) * i + o],
        h = 7,
        u = 1,
        d = Math.hypot(c * h, l * h, u),
        f = (a * i + o) * 4;
      ((n.data[f] = (((-c * h) / d) * 0.5 + 0.5) * 255),
        (n.data[f + 1] = (((l * h) / d) * 0.5 + 0.5) * 255),
        (n.data[f + 2] = ((u / d) * 0.5 + 0.5) * 255),
        (n.data[f + 3] = 255));
    }
  return (e.putImageData(n, 0, 0), (sa = new qn(t)), (sa.wrapS = sa.wrapT = Wi), sa.repeat.set(26, 3), sa);
}
var zy = Zd(
    new Re({
      color: "#F7F5EF",
      roughness: 0.9,
      name: "Borda_papel",
      normalMap: By(),
      normalScale: new q(0.5, 0.5),
    }),
  ),
  bP = new Re({ color: "#EFEBE2", roughness: 0.85, name: "Borda_capa" }),
  Ao = new Map();
function nn(i) {
  return i.startsWith("builtin:")
    ? "embutido/" + i.slice(8).replace(/\.(png|jpe?g)$/i, ".webp")
    : ii?.files?.[i]
      ? ii.files[i]
      : i.startsWith("local:")
        ? gf.get(i)
        : "/_blob/" + i;
}
function s0(i) {
  return new Promise((t, e) => {
    let n = new Image();
    ((n.decoding = "async"), (n.onload = () => t(n)), (n.onerror = e), (n.src = i));
  });
}
function xa(i, t = {}) {
  let e = i + (t.white ? "|w" : "") + (t.tint ? "|t" + t.tint.join(",") : "");
  if (Ao.has(e)) return Ao.get(e);
  let n = (async () => {
    let s = await s0(nn(i)),
      r = t.max || 2048,
      a = Math.min(1, r / Math.max(s.naturalWidth, s.naturalHeight)),
      o = document.createElement("canvas");
    ((o.width = Math.round(s.naturalWidth * a)), (o.height = Math.round(s.naturalHeight * a)));
    let c = o.getContext("2d");
    if (
      ((c.imageSmoothingQuality = "high"),
      c.drawImage(s, 0, 0, o.width, o.height),
      t.white && UR(c, o.width, o.height),
      t.tint)
    ) {
      let h = c.getImageData(0, 0, o.width, o.height),
        u = h.data;
      for (let d = 0; d < u.length; d += 4)
        ((u[d] = t.tint[0]), (u[d + 1] = t.tint[1]), (u[d + 2] = t.tint[2]));
      c.putImageData(h, 0, 0);
    }
    let l = new qn(o);
    return (
      (l.colorSpace = De),
      (l.anisotropy = _f),
      (l.generateMipmaps = !0),
      (l.minFilter = Xn),
      setTimeout(() => Gt(600), 0),
      { tex: l, w: s.naturalWidth, h: s.naturalHeight }
    );
  })();
  return (Ao.set(e, n), n.catch(() => Ao.delete(e)), n);
}
function UR(i, t, e) {
  let n = i.getImageData(0, 0, t, e),
    s = n.data;
  for (let r = 0; r < s.length; r += 4) {
    let o = (255 - Math.min(s[r], s[r + 1], s[r + 2])) / 255;
    if (o <= 0.001) {
      s[r + 3] = 0;
      continue;
    }
    for (let c = 0; c < 3; c++) s[r + c] = Qe(255 - (255 - s[r + c]) / o, 0, 255);
    s[r + 3] = Math.round(s[r + 3] * o);
  }
  i.putImageData(n, 0, 0);
}
function Wo(i) {
  let t = i.source.version,
    e = i.clone();
  return ((e.source.version = t), e);
}
var Uo = new Map();
function ky(i, t, e) {
  let n = e && e + "@" + (t === st.page ? "p" : "c");
  if (n && Uo.has(n)) return Uo.get(n);
  let s = Wo(i.tex),
    r = i.w / i.h,
    a = t.w,
    o = t.h,
    c = t.bleed,
    l = a / o,
    h = (a + 2 * c) / (o + 2 * c),
    u = 1,
    d = 1,
    f;
  return (
    Math.abs(r - h) < Math.abs(r - l) && Math.abs(r - h) / h < 0.012
      ? ((u = a / (a + 2 * c)), (d = o / (o + 2 * c)), (f = "sangria"))
      : ((f = Math.abs(r - l) / l < 0.012 ? "exato" : "ajustado"), r > l ? (u = l / r) : (d = r / l)),
    s.repeat.set(u, d),
    s.offset.set((1 - u) / 2, (1 - d) / 2),
    e && n0.set(e + "@" + (t === st.page ? "p" : "c"), f),
    n && Uo.set(n, s),
    s
  );
}
var Bl = 8,
  As = new Map();
function r0(i, t) {
  let e = document.createElement("canvas");
  return ((e.width = i * Bl), (e.height = t * Bl), e);
}
function jv(i, t) {
  let e = i + t;
  if (As.has(e)) return As.get(e);
  let { w: n, h: s } = st.page,
    r = r0(n, s),
    a = r.getContext("2d"),
    o = Bl;
  ((a.fillStyle = "#FCFBF7"), a.fillRect(0, 0, r.width, r.height));
  let c = 15,
    l = 10,
    h = 8,
    u = (t === "f" ? c : l) * o,
    d = (n - (t === "f" ? l : c)) * o,
    f = h * o,
    p = (s - h) * o;
  if (((a.strokeStyle = "#A9CFD9"), (a.fillStyle = "#8FC0CE"), (a.lineWidth = 1.2), i === "pautado"))
    for (let x = f + 6.5 * o; x < p; x += 6.5 * o)
      (a.beginPath(), a.moveTo(u, x), a.lineTo(d, x), a.stroke());
  if (i === "quadriculado") {
    a.lineWidth = 0.9;
    for (let x = u; x <= d + 0.1; x += 5 * o) (a.beginPath(), a.moveTo(x, f), a.lineTo(x, p), a.stroke());
    for (let x = f; x <= p + 0.1; x += 5 * o) (a.beginPath(), a.moveTo(u, x), a.lineTo(d, x), a.stroke());
  }
  if (i === "pontilhado")
    for (let x = f; x <= p; x += 4.45 * o)
      for (let v = u; v <= d; v += 4.45 * o) (a.beginPath(), a.arc(v, x, 0.28 * o, 0, Math.PI * 2), a.fill());
  ((a.fillStyle = "#9A8C7F"),
    (a.font = `500 ${2.2 * o}px Figtree, Arial, sans-serif`),
    (a.textAlign = t === "f" ? "right" : "left"));
  let _ = `EXEMPLO \xB7 ${i} ${i === "pautado" ? "6,5" : i === "quadriculado" ? "5" : "4,45"} mm`;
  a.fillText(_, t === "f" ? d : u, (s - 3.4) * o);
  let g = new qn(r);
  ((g.colorSpace = De), (g.anisotropy = _f));
  let m = { tex: g, thumb: a0(r) };
  return (As.set(e, m), m);
}
function Rl(i) {
  if (As.has(i)) return As.get(i);
  let { w: t, h: e } = st.cover,
    n = r0(t, e),
    s = n.getContext("2d"),
    r = Bl,
    a = {
      capaFora: ["#33AECF", "capa interna", "arte de fora"],
      capaGuarda: ["#FDB794", "capa interna", "guarda"],
      contraGuarda: ["#C9B3DD", "contracapa interna", "guarda"],
      contraFora: ["#33AECF", "contracapa interna", "arte de fora"],
    }[i];
  ((s.fillStyle = a[0]),
    s.fillRect(0, 0, n.width, n.height),
    (s.globalCompositeOperation = "multiply"),
    (s.fillStyle = "rgba(169,137,197,.55)"),
    s.beginPath(),
    s.arc(t * 0.62 * r, e * 0.38 * r, 34 * r, 0, Math.PI * 2),
    s.fill(),
    (s.fillStyle = "rgba(253,183,148,.7)"),
    s.beginPath(),
    s.arc(t * 0.4 * r, e * 0.52 * r, 30 * r, 0, Math.PI * 2),
    s.fill(),
    (s.globalCompositeOperation = "source-over"),
    (s.fillStyle = "#301D0C"),
    (s.textAlign = "left"),
    (s.font = `700 ${7 * r}px Figtree, Arial, sans-serif`),
    s.fillText(a[1], 18 * r, (e - 34) * r),
    (s.font = `500 ${5 * r}px Figtree, Arial, sans-serif`),
    s.fillText(a[2], 18 * r, (e - 26) * r),
    (s.font = `500 ${3 * r}px "IBM Plex Mono", monospace`),
    s.fillText("EXEMPLO \xB7 145 \xD7 200 mm", 18 * r, (e - 16) * r));
  let o = new qn(n);
  ((o.colorSpace = De), (o.anisotropy = _f));
  let c = { tex: o, thumb: a0(n) };
  return (As.set(i, c), c);
}
function a0(i) {
  let t = document.createElement("canvas");
  return (
    (t.width = 120),
    (t.height = Math.round((120 * i.height) / i.width)),
    t.getContext("2d").drawImage(i, 0, 0, t.width, t.height),
    t.toDataURL("image/jpeg", 0.8)
  );
}
var NR = [
    { _id: "ex1", ex: "pautado" },
    { _id: "ex2", ex: "pontilhado" },
    { _id: "ex3", ex: "quadriculado" },
    { _id: "ex4", ex: "aba", aba: !0 },
  ],
  sr = 45,
  Il = { w: st.page.w, h: st.page.h + sr, bleed: 5 },
  FR = [
    [0, 0],
    [140, 0],
    [140, 39],
    [134, 45],
    [18, 45],
    [12, 18],
    [0, 8],
  ];
function Kv(i) {
  let t = "aba" + i;
  if (As.has(t)) return As.get(t);
  let e = Il.w,
    n = Il.h,
    s = Bl,
    r = r0(e, n),
    a = r.getContext("2d"),
    o = (u) => (i === "f" ? u : e - u) * s,
    c = (u) => (sr - u) * s;
  (a.beginPath(),
    FR.forEach(([u, d], f) => (f ? a.lineTo(o(u), c(d)) : a.moveTo(o(u), c(d)))),
    a.closePath(),
    (a.fillStyle = i === "f" ? "#253589" : "#DCCD00"),
    a.fill(),
    (a.fillStyle = i === "f" ? "#33AECF" : "#FBF8F1"),
    a.fillRect(0, sr * s, e * s, st.page.h * s),
    (a.fillStyle = i === "f" ? "#DCCD00" : "#253589"),
    (a.font = `700 ${9 * s}px Figtree, Arial, sans-serif`),
    (a.textAlign = "center"),
    i === "f"
      ? (a.save(),
        a.translate((e * s) / 2 + 6 * s, 22 * s),
        a.rotate(Math.PI),
        a.fillText("Aba", 0, 3 * s),
        a.restore())
      : ((a.font = `600 ${4 * s}px Figtree, Arial, sans-serif`),
        a.fillText("verso da aba", (e * s) / 2 - 6 * s, 25 * s)),
    (a.fillStyle = i === "f" ? "#FBF8F1" : "#9A8C7F"),
    (a.font = `500 ${2.6 * s}px Figtree, Arial, sans-serif`),
    a.fillText(
      i === "f" ? "EXEMPLO \xB7 folha com aba de 45 mm" : "EXEMPLO \xB7 verso",
      (e * s) / 2,
      (n - 6) * s,
    ));
  let l = new qn(r);
  ((l.colorSpace = De), (l.anisotropy = _f));
  let h = { full: l, thumb: a0(r), w: r.width, h: r.height };
  return (As.set(t, h), h);
}
var Hy = { _id: "exkit", nome: "Exemplo", ex: !0 },
  zl = 30;
function Ei(i) {
  return Qe(Math.round(+i?.copias || 1), 1, zl);
}
function Vy() {
  let i = new Map(),
    t = 1;
  for (let e of Xo()) {
    let n = Ei(e);
    (i.set(e._id, [t, t + n - 1]), (t += n));
  }
  return i;
}
var Jv = (i) => {
  let t = i.pacote && F.pacotes.get(i.pacote);
  return t ? (t.ordem ?? 0) : 1e6;
};
function lr() {
  return [...F.folhas.values()].sort(
    (i, t) =>
      Jv(i) - Jv(t) || (i.ordem ?? 0) - (t.ordem ?? 0) || (i.criadoEm || "").localeCompare(t.criadoEm || ""),
  );
}
var OR = (i) => (i.pacote && F.pacotes.get(i.pacote)) || null,
  BR = (i) => !!OR(i)?.montado;
function Hn() {
  let i = F.config.miolo;
  return Array.isArray(i)
    ? i
    : lr()
        .filter((t) => BR(t) && !t.fora)
        .map((t) => t._id);
}
function Xo() {
  return Hn()
    .map((i) => F.folhas.get(i))
    .filter(Boolean);
}
function Zl(i) {
  if (!i) return null;
  if (Array.isArray(i.config?.miolo)) return i.config.miolo;
  if (Array.isArray(i.pacotes)) {
    let t = new Set(i.excecoes || []);
    return i.pacotes
      .filter((e) => F.pacotes.has(e))
      .flatMap((e) =>
        ya(e)
          .filter((n) => !t.has(n._id))
          .map((n) => n._id),
      );
  }
  return null;
}
function $o(i) {
  ((i = [...new Set(i)].filter((t) => F.folhas.has(t))), Ot({ miolo: i }, !0), se());
}
function o0(i) {
  let t = Hn();
  t.includes(i) || $o([...t, i]);
}
function Gy(i) {
  $o(Hn().filter((t) => t !== i));
}
function zR(i, t) {
  let e = Hn().filter((r) => F.folhas.has(r)),
    n = e.indexOf(i),
    s = n + t;
  n < 0 || s < 0 || s >= e.length || (([e[n], e[s]] = [e[s], e[n]]), $o(e));
}
function kR(i, t) {
  let e = Hn().filter((n) => F.folhas.has(n) && n !== i);
  Hn().includes(i) && (e.splice(Qe(t, 0, e.length), 0, i), $o(e));
}
var Qv = ["#2D3C86", "#C2412D", "#2F7D5B", "#8A5BA8", "#C98A1E", "#2A7E92"];
function va() {
  return [...F.pacotes.values()].sort(
    (i, t) => (i.ordem ?? 0) - (t.ordem ?? 0) || (i.criadoEm || "").localeCompare(t.criadoEm || ""),
  );
}
function ya(i) {
  return lr().filter((t) => (t.pacote || null) === i);
}
function Is() {
  let i = F.config.kit && F.kits.get(F.config.kit);
  return (
    i ||
    (F.kits.size
      ? [...F.kits.values()].sort((t, e) => (t.criadoEm || "").localeCompare(e.criadoEm || ""))[0]
      : Hy)
  );
}
function Wy() {
  return F.folhas.size === 0;
}
function Yd(i) {
  let t = i !== "page",
    e = Zd(new Re({ color: "#ffffff", roughness: t ? 0.7 : 0.88, name: "frente" })),
    n = Zd(new Re({ color: "#ffffff", roughness: t ? 0.7 : 0.88, name: "verso" })),
    s = t
      ? Zd(
          new Re({
            color: "#EFEBE2",
            roughness: 0.7,
            name: "lateral",
            normalMap: By(),
            normalScale: new q(0.35, 0.35),
          }),
        )
      : zy,
    r = [n, e, s],
    a = new Y(t ? af.cover : af.page, r),
    o = new Y(IR(t ? st.cover : st.page), r),
    c = new Fe();
  for (let l of [a, o]) ((l.castShadow = !0), (l.receiveShadow = !0), c.add(l));
  return { mesh: c, front: e, back: n, edge: s, flex: o };
}
function c0(i) {
  ((i.vertexShader = i.vertexShader
    .replace(
      "#include <common>",
      `#include <common>
varying vec3 vObj;`,
    )
    .replace(
      "#include <begin_vertex>",
      `#include <begin_vertex>
vObj = position;`,
    )),
    (i.fragmentShader = i.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
varying vec3 vObj;`,
      )
      .replace(
        "#include <map_fragment>",
        `#include <map_fragment>
{
  float dm = 1e3;
  for (int i = 0; i < 3; i++) dm = min(dm, length(vec2(vObj.x, vObj.z - float(i - 1) * 70.0)));
  dm += max(abs(vObj.y) - 0.6, 0.0) * 20.0;
  float ao = smoothstep(5.6, 3.0, dm);
  diffuseColor.rgb *= 1.0 - 0.5 * ao * ao;
  diffuseColor.rgb *= 1.0 - 0.45 * smoothstep(3.45, 3.0, dm);
}`,
      )));
}
function Zd(i) {
  return (Ul || ((i.onBeforeCompile = c0), (i.customProgramCacheKey = () => "furos")), i);
}
var l0 = { value: new q(0, 0) },
  Xy = { value: new q(st.cover.t / st.cover.w, st.cover.t / st.cover.h) };
function ty(i, t, e, n) {
  let s = {
    uForaMap: { value: null },
    uHasFora: { value: 0 },
    uForaMatrix: { value: new jt() },
    uForaColor: { value: new pt("#EDEAE3") },
    uBorder: l0,
    uThick: Xy,
  };
  i.userData.foldUniforms = s;
  let r = () => {
    let a = t.map;
    if (
      ((s.uForaMap.value = a),
      (s.uHasFora.value = a ? 1 : 0),
      a && (a.updateMatrix(), s.uForaMatrix.value.copy(a.matrix)),
      s.uForaColor.value.copy(t.color),
      e.map && e.map !== a && e.map.userData.edgeClone && e.map.dispose(),
      a)
    ) {
      let o = a;
      (n &&
        ((o = Wo(a)),
        (o.userData.edgeClone = !0),
        (o.repeat.x = -a.repeat.x),
        (o.offset.x = a.offset.x + a.repeat.x)),
        (e.map = o),
        e.color.set("#ffffff"));
    } else ((e.map = null), e.color.copy(t.color));
    e.needsUpdate = !0;
  };
  ((t.userData.onMap = r),
    r(),
    !Ul && ((i.onBeforeCompile = $y(s)), (i.customProgramCacheKey = () => "guarda-dobra-furos")));
}
function $y(i) {
  return (t) => {
    (c0(t),
      Object.assign(t.uniforms, i),
      (t.vertexShader = t.vertexShader
        .replace(
          "#include <common>",
          `#include <common>
varying vec2 vRawUv;`,
        )
        .replace(
          "#include <uv_vertex>",
          `#include <uv_vertex>
vRawUv = uv;`,
        )),
      (t.fragmentShader = t.fragmentShader
        .replace(
          "#include <common>",
          `#include <common>
varying vec2 vRawUv; uniform sampler2D uForaMap; uniform float uHasFora; uniform mat3 uForaMatrix; uniform vec3 uForaColor; uniform vec2 uBorder; uniform vec2 uThick;`,
        )
        .replace(
          "#include <map_fragment>",
          `#include <map_fragment>
{
  vec2 g = vRawUv, r = g; bool edge = false;
  if (g.x < uBorder.x) { r.x = -g.x - uThick.x; edge = true; } else if (g.x > 1.0 - uBorder.x) { r.x = 2.0 - g.x + uThick.x; edge = true; }
  if (g.y < uBorder.y) { r.y = -g.y - uThick.y; edge = true; } else if (g.y > 1.0 - uBorder.y) { r.y = 2.0 - g.y + uThick.y; edge = true; }
  if (edge) {
    vec2 f = (uForaMatrix * vec3(1.0 - r.x, r.y, 1.0)).xy;
    diffuseColor.rgb = uHasFora > 0.5 ? texture2D(uForaMap, f).rgb * uForaColor : uForaColor;
  }
}`,
        )));
  };
}
function HR() {
  let { w: i, axis: t } = st.page,
    e = 0.06,
    n = new Cn();
  (n.moveTo(-t, 0), n.lineTo(i - t, 0), n.lineTo(i - t, sr), n.lineTo(-t, sr), n.closePath());
  let s = new Ui(n, { depth: e, bevelEnabled: !1 }),
    r = s.groups[0].count,
    a = r / 2,
    o = s.attributes.position.count;
  (s.clearGroups(), s.addGroup(0, a, 0), s.addGroup(a, a, 1), s.addGroup(r, o - r, 2));
  let c = s.attributes.position,
    l = s.attributes.uv;
  for (let h = 0; h < o; h++) {
    let u = (c.getX(h) + t) / i;
    (h < a && (u = 1 - u), l.setXY(h, u, c.getY(h) / sr));
  }
  return (s.rotateX(-Math.PI / 2), s.translate(0, -e / 2, 0), s);
}
var qy = HR(),
  VR = new pn({ visible: !1 });
function GR(i) {
  let t = new Re({ name: "aba_frente", color: "#ffffff", roughness: 0.88, alphaTest: 0.5 }),
    e = new Re({ name: "aba_verso", color: "#ffffff", roughness: 0.88, alphaTest: 0.5 }),
    n = new Y(qy, [e, t, VR]);
  ((n.name = "Aba"), (n.castShadow = n.receiveShadow = !0));
  let s = -0.05,
    r = new Fe();
  (r.position.set(0, s, -st.page.h / 2),
    (n.position.y = -s),
    r.add(n),
    i.mesh.add(r),
    Object.assign(i, { flapFront: t, flapBack: e, flapPivot: r, flapMesh: n }));
}
function ey(i, t) {
  if (t && Uo.has(t + "@a")) return Uo.get(t + "@a");
  let e = i.full || i.tex,
    n = i.w / i.h,
    s = Il.w,
    r = Il.h,
    a = Il.bleed,
    o = s / r,
    c = (s + 2 * a) / (r + 2 * a),
    l = 1,
    h = 1,
    u;
  Math.abs(n - c) < Math.abs(n - o) && Math.abs(n - c) / c < 0.012
    ? ((l = s / (s + 2 * a)), (h = r / (r + 2 * a)), (u = "sangria"))
    : ((u = Math.abs(n - o) / o < 0.012 ? "exato" : "ajustado"), n > o ? (l = o / n) : (h = n / o));
  let d = (1 - l) / 2,
    f = (1 - h) / 2,
    p = st.page.h / r,
    _ = Wo(e);
  (_.repeat.set(l, h * p), _.offset.set(d, f));
  let g = Wo(e);
  return (
    g.repeat.set(l, h * (1 - p)),
    g.offset.set(d, f + h * p),
    t && (n0.set(t + "@a", u), Uo.set(t + "@a", { page: _, flap: g })),
    { page: _, flap: g }
  );
}
function ny(i, t, e, n) {
  let s = e?.id || (e ? "ex" : null);
  i.userData.src = t.userData.src = s;
  let r = (a, o) => {
    ((i.map = a),
      (t.map = o),
      i.color.set(a ? "#ffffff" : n),
      t.color.set(o ? "#ffffff" : n),
      (i.needsUpdate = t.needsUpdate = !0));
  };
  if (!e) return r(null, null);
  if (e.full) {
    let { page: a, flap: o } = ey(e);
    return r(a, o);
  }
  xa(e.id)
    .then((a) => {
      if (i.userData.src !== s) return;
      let { page: o, flap: c } = ey(a, e.id);
      r(o, c);
    })
    .catch(() => {
      i.userData.src === s && r(null, null);
    });
}
var WR = { translucido: "Transl\xFAcida", branco: "Branca" },
  jd = (i) => "builtin:guia-" + (i === "branco" ? "branco" : "translucido") + ".png";
function Yy(i, t) {
  let e = jd(t),
    n = t === "branco";
  for (let s of [i.front, i.back])
    ((s.userData.src = e),
      (s.map = null),
      (s.transparent = !n),
      (s.alphaTest = n ? 0.5 : 0.06),
      (s.depthWrite = n),
      (s.roughness = n ? 0.88 : 0.42),
      (s.metalness = 0),
      s.color.set("#ffffff"),
      (s.needsUpdate = !0));
  ((i.edge.transparent = !0), (i.edge.opacity = n ? 1 : 0.3), (i.edge.needsUpdate = !0));
  return xa(e)
    .then((s) => {
      for (let r of [i.front, i.back]) {
        if (r.userData.src !== e) continue;
        let a = r === i.back,
          o = ky(s, st.page, e);
        (a && ((o = Wo(o)), (o.repeat.x = -o.repeat.x), (o.offset.x = 1 - o.offset.x)),
          (r.map = o),
          (r.needsUpdate = !0),
          r.userData.onMap?.());
      }
      Gt(600);
    })
    .catch(() => {
      for (let s of [i.front, i.back]) s.userData.src === e && (s.color.set("#f1d9d0"), (s.needsUpdate = !0));
    });
}
var No = 4;
function Zy(i, t) {
  let e = LR();
  for (let a of [...i.mesh.children]) i.mesh.remove(a);
  (i.front.dispose(), i.back.dispose(), (i.front = i.back = i.edge = e));
  let n = new Y(Lg.fundo, e);
  n.name = "Bolso_fundo";
  let s = new Y(Lg.frente, e);
  ((s.name = "Bolso_frente"), (n.position.y = -Ln.folga / 2), (s.position.y = Ln.folga / 2));
  for (let a of [n, s]) ((a.castShadow = !0), (a.receiveShadow = !0), i.mesh.add(a));
  for (let [a, o] of [
    ["fundo", n],
    ["frente", s],
  ]) {
    Zv[a] ||= new Xr(Lg[a], 25);
    let c = new $n(Zv[a], DR);
    ((c.name = "Bolso_contorno_" + a), (c.position.y = o.position.y), i.mesh.add(c));
  }
  i.bolso = { mat: e, itens: [] };
  let r = (t.itens || []).filter(Boolean).slice(0, No);
  return Promise.all(r.map((a, o) => XR(i, a, o, r.length)));
}
function XR(i, t, e, n) {
  let s = $R(t),
    r = s ? Ky(s) : new Re({ color: "#ffffff", roughness: 0.85, name: "Item_" + (e + 1) }),
    a = new Y(new wn(1, 1).rotateX(-Math.PI / 2), r);
  ((a.name = "Item_do_bolso_" + (e + 1)),
    (a.castShadow = !0),
    (a.receiveShadow = !0),
    (a.position.y = Ln.folga * ((n > 1 ? e / (n - 1) : 0.5) - 0.5) * 0.5),
    i.mesh.add(a),
    i.bolso.itens.push(a),
    (r.userData.src = t));
  return xa(t)
    .then(({ tex: o, w: c, h: l }) => {
      if (r.userData.src !== t) return;
      let { w: h, h: u, axis: d } = st.page,
        f = 4,
        p = h - 2 * f,
        _ = u - Ln.recuo - 2 * f,
        g,
        m;
      if (s) ((g = s.w), (m = s.h));
      else {
        let x = c / l;
        ((g = p), (m = g / x), m > _ && ((m = _), (g = m * x)));
      }
      (a.scale.set(g, 1, m),
        (a.position.x = -d + h / 2),
        (a.position.z = u / 2 - m / 2 - f - (n - 1 - e) * 5),
        (r.map = o),
        (r.needsUpdate = !0),
        Gt(600));
    })
    .catch(() => {
      (r.color.set("#f1d9d0"), (r.needsUpdate = !0));
    });
}
var Ko = [
    {
      id: "alfabeto-1",
      nome: "Cartela alfabeto \xB7 menta",
      arq: "ades-alfabeto-1.jpg",
      w: 100,
      h: 160,
      cartela: !0,
    },
    {
      id: "alfabeto-2",
      nome: "Cartela alfabeto \xB7 creme",
      arq: "ades-alfabeto-2.jpg",
      w: 100,
      h: 160,
      cartela: !0,
    },
    {
      id: "alfabeto-3",
      nome: "Cartela alfabeto \xB7 marrom",
      arq: "ades-alfabeto-3.jpg",
      w: 100,
      h: 160,
      cartela: !0,
    },
    {
      id: "alfabeto-4",
      nome: "Cartela alfabeto \xB7 gradiente",
      arq: "ades-alfabeto-4.jpg",
      w: 100,
      h: 160,
      cartela: !0,
    },
    {
      id: "numerico-1",
      nome: "Cartela num\xE9rica \xB7 creme",
      arq: "ades-numerico-1.jpg",
      w: 100,
      h: 160,
      cartela: !0,
    },
    {
      id: "numerico-2",
      nome: "Cartela num\xE9rica \xB7 marrom",
      arq: "ades-numerico-2.jpg",
      w: 100,
      h: 160,
      cartela: !0,
    },
    {
      id: "numerico-3",
      nome: "Cartela num\xE9rica \xB7 lil\xE1s",
      arq: "ades-numerico-3.jpg",
      w: 100,
      h: 160,
      cartela: !0,
    },
    {
      id: "numerico-4",
      nome: "Cartela num\xE9rica \xB7 azul",
      arq: "ades-numerico-4.jpg",
      w: 100,
      h: 160,
      cartela: !0,
    },
    {
      id: "numerico-5",
      nome: "Cartela num\xE9rica \xB7 amarela",
      arq: "ades-numerico-5.jpg",
      w: 100,
      h: 160,
      cartela: !0,
    },
    { id: "feliz", nome: "Florzinha feliz", arq: "ades-feliz.png", w: 30.3, h: 30.3 },
    { id: "estrela", nome: "Estrela \xB7 dando o meu melhor", arq: "ades-estrela.png", w: 31.1, h: 29.9 },
    { id: "curtir", nome: "Curtir o processo", arq: "ades-curtir.png", w: 31.7, h: 26.5 },
    { id: "fotos", nome: "Um dia seremos s\xF3 fotos", arq: "ades-fotos.png", w: 30.3, h: 30.3 },
    { id: "somma-ceu", nome: "Somma \xB7 c\xE9u", arq: "ades-somma-ceu.png", w: 50.1, h: 13.2 },
    { id: "somma-limao", nome: "Somma \xB7 lim\xE3o", arq: "ades-somma-limao.png", w: 50.1, h: 13.2 },
    { id: "somma-rosea", nome: "Somma \xB7 r\xF3sea", arq: "ades-somma-rosea.png", w: 50.1, h: 13.2 },
  ],
  h0 = (i) => Ko.find((t) => t.id === i) || null,
  $R = (i) => Ko.find((t) => "builtin:" + t.arq === i) || null,
  jy = (i) => "builtin:" + i.arq;
function Ky(i) {
  return new Re({
    name: "Adesivo_" + i.id,
    color: "#ffffff",
    roughness: 0.74,
    metalness: 0,
    side: Be,
    transparent: !i.cartela,
    alphaTest: i.cartela ? 0 : 0.4,
  });
}
var of = { azul: ["Azul", 1], verde: ["Verde", 2], vermelho: ["Vermelho", 3], lilas: ["Lil\xE1s", 4] },
  Ll = (i, t) => `builtin:ident-${t}-${(of[i] || of.azul)[1]}.jpg`;
function qR(i, t) {
  (Ji(i.front, { id: Ll(t, "frente") }, st.page, "#FCFBF7"),
    Ji(i.back, { id: Ll(t, "verso") }, st.page, "#FCFBF7"));
}
function Ji(i, t, e, n) {
  (YR(i, t, e, n), i.userData.onMap?.());
}
function YR(i, t, e, n) {
  if (((i.userData.src = t?.id || t?.exKey || null), !t)) {
    ((i.map = null), i.color.set(n), (i.needsUpdate = !0));
    return;
  }
  if (t.tex) {
    ((i.map = t.tex), i.color.set("#ffffff"), (i.needsUpdate = !0));
    return;
  }
  let s = t.id;
  xa(t.id)
    .then((r) => {
      i.userData.src === s &&
        ((i.map = ky(r, e, s)), i.color.set("#ffffff"), (i.needsUpdate = !0), i.userData.onMap?.(), IM());
    })
    .catch(() => {
      i.userData.src === s && ((i.map = null), i.color.set("#f1d9d0"), (i.needsUpdate = !0));
    });
}
function u0() {
  let i = new Map(yt.sheets.map((l) => [l.key, l]));
  for (let l of yt.sheets) Fl.remove(l.mesh);
  let t = Is(),
    e = [],
    n = Yd("capa"),
    s = Yd("contra");
  ((n.mesh.name = "Capa_interna"),
    (s.mesh.name = "Contracapa_interna"),
    ty(n.back, n.front, n.edge, !1),
    ty(s.front, s.back, s.edge, !0));
  let r = !!t.ex;
  (Ji(n.front, r ? Rl("capaFora") : t.capaFora && { id: t.capaFora }, st.cover, "#EDEAE3"),
    Ji(n.back, r ? Rl("capaGuarda") : t.capaGuarda && { id: t.capaGuarda }, st.cover, "#EDEAE3"),
    Ji(s.front, r ? Rl("contraGuarda") : t.contraGuarda && { id: t.contraGuarda }, st.cover, "#EDEAE3"),
    Ji(s.back, r ? Rl("contraFora") : t.contraFora && { id: t.contraFora }, st.cover, "#EDEAE3"),
    e.push({ key: "capa", kind: "cover", fixed: 1, t: st.cover.t, ...n }));
  let a = Wy() ? NR : Xo(),
    o = [];
  for (let l of a) {
    let h = Ei(l);
    for (let u = 0; u < h; u++) o.push([l, u, h]);
  }
  (o.forEach(([l, h, u], d) => {
    let f = Yd("page");
    ((f.mesh.name = "Folha_" + (d + 1)),
      l.bolso
        ? Zy(f, l)
        : l.ident
          ? qR(f, l.ident)
          : l.guia
            ? Yy(f, l.guia)
            : l.aba
              ? (GR(f),
                ny(f.front, f.flapFront, l.ex ? Kv("f") : l.frente && { id: l.frente }, "#FCFBF7"),
                ny(f.back, f.flapBack, l.ex ? Kv("v") : l.verso && { id: l.verso }, "#FCFBF7"))
              : l.ex
                ? (Ji(f.front, jv(l.ex, "f"), st.page), Ji(f.back, jv(l.ex, "v"), st.page))
                : (Ji(f.front, l.frente && { id: l.frente }, st.page, "#FCFBF7"),
                  Ji(f.back, l.verso && { id: l.verso }, st.page, "#FCFBF7")),
      e.push({
        key: h ? l._id + "#" + h : l._id,
        kind: "page",
        t: l.bolso ? Ln.t : st.page.t,
        folha: l,
        copia: h,
        ncop: u,
        idx: d + 1,
        aba: !!l.aba,
        guia: l.guia || null,
        bolso: !!l.bolso,
        ident: l.ident || null,
        ...f,
      }));
  }),
    e.push({ key: "contra", kind: "cover", fixed: 0, t: st.cover.t, ...s }));
  let c = o.length;
  ((yt.spread = Qe(yt.spread, 0, c)),
    e.forEach((l, h) => {
      ((l.i = h),
        l.mesh.traverse((f) => {
          f.userData.sheet = l;
        }));
      let u = l.fixed !== void 0 ? l.fixed : h <= yt.spread ? 1 : 0,
        d = i.get(l.key);
      ((l.p = d ? d.p : u),
        (l.target = u),
        (l.delay = 0),
        l.aba && ((l.abaP = d?.abaP ?? 0), (l.abaTarget = d?.abaTarget ?? 0)),
        Fl.add(l.mesh));
    }));
  for (let l of i.values())
    e.includes(l) ||
      (l.front.dispose(),
      l.back.dispose(),
      l.flex.geometry.dispose(),
      l.flapFront?.dispose(),
      l.flapBack?.dispose());
  ((yt.sheets = e), p0(), (Mn = !0));
}
function Zn(i, t = !0) {
  let e = yt.sheets.length - 2;
  i = Qe(i, 0, e);
  let n = yt.spread;
  yt.spread = i;
  let s = Math.sign(i - n),
    r = 0;
  for (let a of yt.sheets) {
    if (a.fixed !== void 0) continue;
    let o = a.i <= i ? 1 : 0;
    o !== a.target &&
      ((a.target = o), (a.delay = t ? (s > 0 ? a.i - n - 1 : n - a.i) * 0.09 : 0), t || (a.p = o), r++);
  }
  ((Mn = !0), p0(), Yn());
}
var Jy = new bi({
    name: "Argola_PLA",
    color: Ps.corArgola,
    roughness: 0.42,
    metalness: 0,
    clearcoat: 0.25,
    clearcoatRoughness: 0.5,
  }),
  Qy = new bi({
    name: "Trava_PLA",
    color: Ps.corTrava,
    roughness: 0.42,
    metalness: 0,
    clearcoat: 0.25,
    clearcoatRoughness: 0.5,
  }),
  Rs = [],
  tM = new bi({
    name: "Trava_externa_PLA",
    color: Ps.corTrava,
    roughness: 0.42,
    metalness: 0,
    clearcoat: 0.25,
    clearcoatRoughness: 0.5,
    side: Be,
  }),
  Dl = null,
  cf = null,
  ir = new Ft(),
  aa = { ok: !0 };
function Dg(i, t) {
  let e = atob(i),
    n = new Uint8Array(e.length);
  for (let s = 0; s < e.length; s++) n[s] = e.charCodeAt(s);
  return new t(n.buffer);
}
function Fo(i) {
  let t = new Uint8Array(i.buffer, i.byteOffset, i.byteLength),
    e = "";
  for (let n = 0; n < t.length; n += 32768) e += String.fromCharCode.apply(null, t.subarray(n, n + 32768));
  return btoa(e);
}
function qo(i) {
  let t = new Ft();
  return (
    t.setAttribute("position", new Ht(Dg(i.p, Float32Array), 3)),
    i.n && t.setAttribute("normal", new Ht(Dg(i.n, Float32Array), 3)),
    t.setIndex(new Ht(Dg(i.i, Uint32Array), 1)),
    i.n || t.computeVertexNormals(),
    t
  );
}
function eM(i, t) {
  let e = i.attributes.position.array,
    n = [],
    s = new Uint32Array(360),
    r = 1e9,
    a = -1e9;
  for (let u = 0; u < e.length; u += 3) {
    let d = Math.hypot(e[u], e[u + 1]);
    (n.push(d),
      s[Math.floor((Math.atan2(e[u], e[u + 1]) / Ie + 360) % 360)]++,
      (r = Math.min(r, e[u + 2])),
      (a = Math.max(a, e[u + 2])));
  }
  n.sort((u, d) => u - d);
  let o = n[Math.floor(n.length * 0.002)],
    c = n[Math.floor(n.length * 0.998)],
    l = 0;
  for (; l < 179 && s[l] === 0 && s[(359 - l) % 360] === 0;) l++;
  let h = {
    R: (o + c) / 2,
    rIn: o,
    rOut: c,
    hw: (a - r) / 2,
    gapHalf: l * Ie,
    hasTrava: !!t,
    travaHalf: 0,
    travaC: Math.PI,
    travaFits: !1,
  };
  if (t) {
    let u = t.attributes.position.array,
      d = 0;
    for (let m = 0; m < u.length; m += 3) {
      let x = Math.hypot(u[m], u[m + 1]);
      x > o && x < c && (d = Math.max(d, Math.abs(Math.atan2(u[m], u[m + 1]))));
    }
    h.travaHalf = d;
    let f = 0;
    for (let m = 1; m < u.length; m += 3) f = Math.max(f, u[m]);
    h.lockReach = f;
    let p = 0.5 + Math.sqrt(Math.max(h.R * h.R - st.ext.holeX * st.ext.holeX, 1));
    for (let m = 180; m >= 91; m -= 0.25) {
      let x = (m - 90) * Ie,
        v = Math.sin(x),
        y = Math.cos(x),
        E = 1e9;
      for (let w = 0; w < u.length; w += 3) E = Math.min(E, p + u[w] * v + u[w + 1] * y);
      if (E >= 1.02) {
        ((h.travaC = m * Ie), (h.travaFits = !0));
        break;
      }
    }
    let _ = 1e9,
      g = st.cover.t / 2 + 0.05;
    for (let m = 0; m < u.length; m += 3) {
      let x = Math.hypot(u[m], u[m + 1]);
      if (x < g + 0.01) continue;
      let v = Math.atan2(u[m + 1], u[m]) + h.travaC - Math.PI / 2;
      _ = Math.min(_, v - Math.asin(g / x));
    }
    h.leftLimit = _;
  }
  return h;
}
function Kd(i, t) {
  let e = i.attributes.position.array,
    n = e.length / 3,
    s = Math.max(1, Math.floor(n / t)),
    r = [];
  for (let a = 0; a < n; a += s) r.push(e[a * 3], e[a * 3 + 1], e[a * 3 + 2]);
  return new Float32Array(r);
}
function ZR(i, t, e, n) {
  let s = i.attributes.position.array,
    r = i.index.array,
    a = 0.5773,
    o = 0.5774,
    c = 0.5772,
    l = 0;
  for (let h = 0; h < r.length; h += 3) {
    let u = r[h] * 3,
      d = r[h + 1] * 3,
      f = r[h + 2] * 3,
      p = s[d] - s[u],
      _ = s[d + 1] - s[u + 1],
      g = s[d + 2] - s[u + 2],
      m = s[f] - s[u],
      x = s[f + 1] - s[u + 1],
      v = s[f + 2] - s[u + 2],
      y = o * v - c * x,
      E = c * m - a * v,
      w = a * x - o * m,
      T = p * y + _ * E + g * w;
    if (Math.abs(T) < 1e-12) continue;
    let C = 1 / T,
      b = t - s[u],
      M = e - s[u + 1],
      I = n - s[u + 2],
      R = C * (b * y + M * E + I * w);
    if (R < 0 || R > 1) continue;
    let U = M * g - I * _,
      N = I * p - b * g,
      H = b * _ - M * p,
      V = C * (a * U + o * N + c * H);
    V < 0 || R + V > 1 || (C * (m * U + x * N + v * H) > 1e-6 && l++);
  }
  return l % 2 === 1;
}
function nM(i, t) {
  let e = { issues: [], cover: 0 };
  if (!t) return e;
  let n = t.attributes.position.array,
    s = Nt.gapHalf / Ie,
    r = 0,
    a = 0;
  for (let p = 0; p < n.length; p += 3) {
    let _ = Math.atan2(n[p], n[p + 1]) / Ie;
    (_ > r && (r = _), _ < a && (a = _));
  }
  e.cover = Math.min(r, -a);
  let o = (p) => (p > 0 ? "de um lado" : "do outro lado");
  for (let [p, _] of [
    [1, r],
    [-1, -a],
  ])
    _ < s + 2 &&
      e.issues.push(
        `a trava n\xE3o cobre a abertura ${o(p)}: a abertura vai at\xE9 ${Math.round(s)}\xB0 e a trava s\xF3 at\xE9 ${Math.round(Math.max(0, _))}\xB0`,
      );
  let c = i.attributes.position.array,
    l = new Map(),
    h = (p, _, g) => (Math.floor(p) + 512) * 1048576 + (Math.floor(_) + 512) * 1024 + (Math.floor(g) + 512);
  for (let p = 0; p < c.length; p += 3) {
    if (Math.abs(Math.atan2(c[p], c[p + 1])) > (s + 60) * Ie) continue;
    let _ = h(c[p], c[p + 1], c[p + 2]),
      g = l.get(_);
    (g || l.set(_, (g = [])), g.push(p));
  }
  let u = { 1: 1e9, "-1": 1e9 };
  for (let p = 0; p < n.length; p += 3) {
    let _ = Math.atan2(n[p], n[p + 1]) >= 0 ? 1 : -1,
      g = u[_];
    if (g < 0.05) continue;
    let m = Math.floor(n[p]),
      x = Math.floor(n[p + 1]),
      v = Math.floor(n[p + 2]);
    for (let y = -1; y <= 1; y++)
      for (let E = -1; E <= 1; E++)
        for (let w = -1; w <= 1; w++) {
          let T = l.get((m + y + 512) * 1048576 + (x + E + 512) * 1024 + (v + w + 512));
          if (T)
            for (let C of T) {
              let b = Math.hypot(n[p] - c[C], n[p + 1] - c[C + 1], n[p + 2] - c[C + 2]);
              b < g && (g = b);
            }
        }
    u[_] = g;
  }
  for (let p of [1, -1]) {
    let _ = u[p];
    _ > 0.6 &&
      e.issues.push(
        `a trava n\xE3o encosta na argola ${o(p)}${_ < 1e8 ? ` (fica a ${_.toFixed(1).replace(".", ",")} mm)` : ""}`,
      );
  }
  let d = Kd(t, 400),
    f = 0;
  for (let p = 0; p < d.length; p += 3) {
    let _ = Math.hypot(d[p], d[p + 1]);
    if (
      _ < Nt.rIn - 0.2 ||
      _ > Nt.rOut + 0.2 ||
      Math.abs(d[p + 2]) > Nt.hw + 0.2 ||
      !ZR(i, d[p], d[p + 1], d[p + 2])
    )
      continue;
    let g = Math.min(
      _ - Nt.rIn,
      Nt.rOut - _,
      Nt.hw - Math.abs(d[p + 2]),
      (Math.abs(Math.atan2(d[p], d[p + 1])) - Nt.gapHalf) * _,
    );
    f = Math.max(f, g);
  }
  return (
    f > 0.5 && e.issues.push(`a trava atravessa a argola em at\xE9 ${f.toFixed(1).replace(".", ",")} mm`),
    e
  );
}
var iy = new Lt(),
  jR = new fe(),
  KR = new Pn(),
  JR = new S(),
  QR = new S(1, 1, 1);
function tC(i, t, e, n) {
  let s = st.ext.w,
    r = or,
    a = [];
  for (let h of st.ext.holesZ) for (let u of [-st.ext.holeX, st.ext.holeX]) a.push([u, h]);
  let o = [],
    c = Math.cos(e),
    l = Math.sin(e);
  for (let h of i) {
    let u = h.pts,
      d = { lombada: 0, contracapa: 0, capa: 0 },
      f = { contracapa: [1e9, -1e9], capa: [1e9, -1e9], lombada: [1e9, -1e9] },
      p = new Map();
    for (let m of st.ext.holesZ) {
      iy.compose(JR.set(0, ki, m), jR.setFromEuler(KR.set(0, 0, t)), QR);
      let x = iy.elements;
      for (let v = 0; v < u.length; v += 3) {
        let y = x[0] * u[v] + x[4] * u[v + 1] + x[8] * u[v + 2] + x[12],
          E = x[1] * u[v] + x[5] * u[v + 1] + x[9] * u[v + 2] + x[13],
          w = x[2] * u[v] + x[6] * u[v + 1] + x[10] * u[v + 2] + x[14];
        if (
          E > -4 &&
          E < 5 &&
          Math.abs(y) < yn - 0.6 &&
          Math.abs(w) < r &&
          !a.some(([T, C]) => Math.hypot(y - T, w - C) < n)
        ) {
          let T = Math.round(y) * 1e3 + Math.round(w),
            C = p.get(T);
          C ? ((C[0] = Math.min(C[0], E)), (C[1] = Math.max(C[1], E))) : p.set(T, [E, E]);
        }
        for (let [T, C, b] of [
          ["contracapa", yn, 1],
          ["capa", -yn, -1],
        ]) {
          let M = y - C,
            I = E - 1,
            R = c,
            U = b * l,
            N = R * M + U * I,
            H = -U * M + R * I;
          Math.abs(w) > r ||
            b * N < 0.6 ||
            b * N > s ||
            (H < -0.08 && H > -0.92 && (d[T] = Math.max(d[T], Math.min(-H, 1 + H))),
            (f[T][0] = Math.min(f[T][0], H)),
            (f[T][1] = Math.max(f[T][1], H)));
        }
      }
    }
    let _ = !1,
      g = 0;
    for (let [m, x] of p.values())
      if (!(x < 0.08 || m > 0.92)) {
        if (m < 0.05 && x > 0.95) {
          ((_ = !0), (g = Math.max(g, Math.min(x - 1, -m))));
          continue;
        }
        d.lombada = Math.max(d.lombada, m < 0.05 ? x : 1 - m);
      }
    for (let m of ["lombada", "contracapa", "capa"]) {
      let x = m === "lombada" ? _ : f[m][0] < -1 && f[m][1] > 0;
      (d[m] > 0 || x) &&
        o.push({ part: h.name, panel: m, depth: x ? null : d[m], extra: m === "lombada" && x ? g : 0 });
    }
  }
  return o;
}
function eC(i, t) {
  let e = 0,
    n = Math.sin(t),
    s = Math.cos(t);
  for (let r = 0; r < i.length; r += 3) {
    let a = s * i[r] - n * i[r + 1],
      o = ki + n * i[r] + s * i[r + 1],
      c = i[r + 2];
    if (!(o < -0.05 || o > 1.05))
      for (let l of [-st.ext.holeX, st.ext.holeX]) {
        let h = Math.hypot(a - l, c);
        h < 6 && (e = Math.max(e, h));
      }
  }
  return e * 2;
}
var Yg = "",
  Jd = [],
  Zg = "";
function nC(i, t) {
  if (!Dl) return;
  let e = bf(),
    n = F.config,
    s = Kl(),
    r = [nr, s, n.tipoTrava, i.toFixed(2), t.toFixed(2), ki.toFixed(3)].join("|");
  if (r === Yg) return;
  Yg = r;
  let a = [];
  if (Nt.hasTrava) for (let f of Nt.fit?.issues || []) a.push(f[0].toUpperCase() + f.slice(1) + ".");
  ((n.tipoTrava || "modelo") === "modelo" &&
    Nt.hasTrava &&
    !Nt.travaFits &&
    a.push(
      "A trava deste modelo n\xE3o cabe por dentro, do lado da capa, sem atravessar a lombada. Por isso ela est\xE1 sendo mostrada por fora.",
    ),
    s === "tampa" &&
      !aa.ok &&
      a.push(
        "A abertura desta argola \xE9 grande demais para a trava externa: a tampa precisaria entrar na lombada.",
      ));
  let o = e ? Math.PI : Nt.travaC - Math.PI / 2;
  (!Nt.pts || Nt.pts.key !== nr) && (Nt.pts = { key: nr, ring: Kd(Dl, 6e4), lock: cf ? Kd(cf, 4e4) : null });
  let c = [{ name: "A argola", pts: Nt.pts.ring }];
  (s !== "tampa" && Nt.pts.lock && c.push({ name: "A trava", pts: Nt.pts.lock }),
    s === "tampa" && ir.attributes.position && c.push({ name: "A trava externa", pts: Kd(ir, 3e3) }));
  let l = { lombada: "a lombada", capa: "a capa (frente)", contracapa: "a contracapa" },
    h = new Map();
  (!Nt.holeKey || Nt.holeKey !== nr + o) &&
    ((Nt.holeNeed = eC(Dl.attributes.position.array, o)), (Nt.holeKey = nr + o));
  let u = Math.max(st.ext.holeD / 2 + 1.6, Nt.holeNeed / 2 + 0.4);
  for (let [f, p] of [
    ["aberto", fM()],
    ["fechado", pM(i, t)],
  ])
    for (let _ of tC(c, o, p, u)) {
      let g = _.part + _.panel,
        m = h.get(g);
      m
        ? (m.poses.includes(f) || m.poses.push(f),
          (_.depth === null || (m.depth !== null && _.depth > m.depth)) && (m.depth = _.depth),
          (m.extra = Math.max(m.extra || 0, _.extra || 0)))
        : h.set(g, { ..._, poses: [f] });
    }
  let d = (f) => f.toFixed(1).replace(".", ",");
  for (let f of h.values()) {
    let p = f.depth === null ? "atravessa " + l[f.panel] : "entra " + l[f.panel].replace(/^a /, "na "),
      _ =
        f.depth === null && f.extra > 0.05
          ? ` (passa os ${d(1)} mm do PP e sobra ${d(f.extra)} mm do outro lado)`
          : "";
    a.push(
      `${f.part} ${p} de PP${f.depth === null ? _ : ` (at\xE9 ${Math.max(0.1, f.depth).toFixed(1).replace(".", ",")} mm)`} com o fich\xE1rio ${f.poses.join(" e ")}.`,
    );
  }
  ((Jd = a), iC(), _0());
}
function iC() {
  let i = Jd.join("|"),
    t = document.getElementById("ringWarn");
  if (!Jd.length || Zg === i) {
    t?.remove();
    return;
  }
  t ||
    ((t = document.createElement("div")),
    (t.id = "ringWarn"),
    t.setAttribute("role", "alert"),
    O("#stageNotes").appendChild(t));
  let e = jl(F.config.argola)?.nome || "Op\xE7\xE3o 3 (vers\xE3o antiga)";
  ((t.innerHTML = `<div class="rw-h"><b>Argola com problema</b> <span>${ye(e)}</span><button type="button" class="rw-x" aria-label="Esconder aviso" title="Esconder at\xE9 mudar">\u2715</button></div><ul>${Jd.map((n) => `<li>${ye(n)}</li>`).join("")}</ul>`),
    (t.querySelector(".rw-x").onclick = () => {
      ((Zg = i), t.remove());
    }));
}
var oa = { wall: 1.2, top: 1.5, clear: 0.15, overlap: 7 * Ie, ppClear: 0.15 };
function iM() {
  return Nt.rOut + oa.clear + oa.top;
}
function sM() {
  let i = Nt.gapHalf + oa.overlap,
    t = Math.max(Nt.rIn + 0.3, (ki + oa.ppClear) / Math.cos(i)),
    e = Nt.rOut + oa.clear,
    n = iM(),
    s = Nt.hw + oa.clear,
    r = s + oa.wall;
  aa = { ok: t <= Nt.rOut - 1 && i < 80 * Ie, span: i, rIn: t, rT: n, width: 2 * r, grip: Nt.rOut - t };
  let a = [
      [t, -r],
      [n, -r],
      [n, r],
      [t, r],
      [t, s],
      [e, s],
      [e, -s],
      [t, -s],
    ],
    o = 64,
    c = (m) => -i + (2 * i * m) / o,
    l = (m, x, v) => [m * Math.sin(v), m * Math.cos(v), x],
    h = [];
  for (let m = 0; m < o; m++)
    for (let x = 0; x < a.length; x++) {
      let v = a[x],
        y = a[(x + 1) % a.length],
        E = c(m),
        w = c(m + 1),
        T = l(v[0], v[1], E),
        C = l(y[0], y[1], E),
        b = l(v[0], v[1], w),
        M = l(y[0], y[1], w);
      h.push(T, C, M, T, M, b);
    }
  let u = a.map(([m, x]) => new q(m, x)),
    d = li.triangulateShape(u, []),
    f = (m) => {
      let [x, v, y] = m.map((E) => a[E]);
      return (v[0] - x[0]) * (y[1] - x[1]) - (y[0] - x[0]) * (v[1] - x[1]);
    },
    p = li.area(u) > 0;
  for (let m of d) {
    let [x, v, y] = m,
      E = f(m) > 0,
      w = E === p ? [y, v, x] : [x, v, y],
      T = E === p ? [x, v, y] : [y, v, x];
    for (let C of w) h.push(l(a[C][0], a[C][1], c(0)));
    for (let C of T) h.push(l(a[C][0], a[C][1], c(o)));
  }
  let _ = new Float32Array(h.flat()),
    g = 0;
  for (let m = 0; m < _.length; m += 9) {
    let [x, v, y, E, w, T, C, b, M] = _.subarray(m, m + 9);
    g += x * (w * M - T * b) - v * (E * M - T * C) + y * (E * b - w * C);
  }
  if (g < 0)
    for (let m = 0; m < _.length; m += 9)
      for (let x = 0; x < 3; x++) {
        let v = _[m + 3 + x];
        ((_[m + 3 + x] = _[m + 6 + x]), (_[m + 6 + x] = v));
      }
  (ir.dispose(), (ir = new Ft()), ir.setAttribute("position", new Ht(_, 3)), ir.computeVertexNormals());
}
var rM = [
  {
    _id: "b:nova-lisa",
    nome: "Argola nova \xB7 trava lisa",
    argola: "argolas/argola-nova.json",
    trava: "argolas/trava-lisa.json",
  },
  {
    _id: "b:nova-1",
    nome: "Argola nova \xB7 trava 1 s\xEDmbolo",
    argola: "argolas/argola-nova.json",
    trava: "argolas/trava-1-simbolo.json",
  },
  {
    _id: "b:nova-3",
    nome: "Argola nova \xB7 trava 3 s\xEDmbolos",
    argola: "argolas/argola-nova.json",
    trava: "argolas/trava-3-simbolos.json",
  },
  {
    _id: "b:nova85-lisa",
    nome: "Argola nova 15% menor \xB7 trava lisa",
    argola: "argolas/argola-nova-85.json",
    trava: "argolas/trava-lisa-85.json",
  },
  {
    _id: "b:nova85-1",
    nome: "Argola nova 15% menor \xB7 trava 1 s\xEDmbolo",
    argola: "argolas/argola-nova-85.json",
    trava: "argolas/trava-1-simbolo-85.json",
  },
  {
    _id: "b:nova85-3",
    nome: "Argola nova 15% menor \xB7 trava 3 s\xEDmbolos",
    argola: "argolas/argola-nova-85.json",
    trava: "argolas/trava-3-simbolos-85.json",
  },
];
function jl(i) {
  return i ? rM.find((t) => t._id === i) || F.argolas.get(i) : null;
}
async function sy(i) {
  if (Oo.has(i)) return Oo.get(i);
  let t = await fetch(i);
  if (!t.ok) throw new Error(i + " " + t.status);
  let e = await t.json();
  return (Oo.set(i, e), e);
}
async function sC() {
  let i = F.config.argola,
    t = jl(i),
    e;
  if (t?.argola && t?.trava) {
    let [r, a] = await Promise.all([sy(t.argola), sy(t.trava)]);
    e = { argola: r.argola, trava: a.trava };
  } else if (t?.arquivo && Oo.has(t.arquivo)) e = Oo.get(t.arquivo);
  else if (t?.arquivo) {
    let r = await fetch(nn(t.arquivo));
    if (!r.ok) throw new Error("modelo " + r.status);
    e = await r.json();
  } else {
    let r = await fetch("argola.json");
    if (!r.ok) throw new Error("argola.json " + r.status);
    e = await r.json();
  }
  let n = qo(e.argola),
    s = e.trava ? qo(e.trava) : null;
  (Dl?.dispose(),
    cf?.dispose(),
    (Dl = n),
    (cf = s),
    Object.assign(Nt, eM(n, s)),
    (Nt.fit = nM(n, s)),
    (Yg = ""),
    (Nt.pts = null),
    (Zg = ""),
    gM(),
    sM());
  for (let r of Rs) sf.remove(r);
  Rs.length = 0;
  for (let r of st.ext.holesZ) {
    let a = new Fe();
    a.name = "Argola";
    let o = new Y(n, Jy.clone());
    if (((o.name = "Argola"), (o.castShadow = !0), a.add(o), s)) {
      let l = new Y(s, Qy.clone());
      ((l.name = "Trava"), (l.castShadow = !0), a.add(l));
    }
    let c = new Y(ir, tM.clone());
    ((c.name = "Trava_externa"),
      (c.castShadow = !0),
      a.add(c),
      a.position.set(0, ki, r),
      sf.add(a),
      Rs.push(a));
  }
  (oM(), _0());
}
var nr = null,
  aM = null,
  Oo = new Map();
function Jo() {
  let i = F.config.argola || null,
    t = jl(i),
    e = i && t ? i + (t.arquivo || t.trava) : "padrao";
  e !== nr &&
    ((nr = e),
    (aM = sC()
      .catch((n) => {
        (ge("modelo da argola", n), (nr = null));
      })
      .finally(() => {
        Mn = !0;
      })));
}
function oM() {
  let i = F.config,
    t = bf(),
    __c = __cores();
  Jy.color.set(__c[0]);
  let e = __c[0];
  (Qy.color.set(e),
    tM.color.set(e),
    Rs.forEach((__g, __k) => {
      __g.children.forEach((__m) => {
        __m.material?.color && __m.material.color.set(__c[__k] || __c[0]);
      });
    }));
  for (let n of Rs) {
    ((n.position.y = ki), (n.rotation.z = t ? Math.PI : Nt.travaC - Math.PI / 2));
    let s = Kl();
    n.children.forEach((r) => {
      (r.name === "Trava" && (r.visible = s !== "tampa"),
        r.name === "Trava_externa" && (r.visible = s === "tampa"));
    });
  }
  ((lf = ""), (Mn = !0));
}
function jg(i) {
  let t = new DataView(i);
  if (i.byteLength >= 84) {
    let a = t.getUint32(80, !0);
    if (84 + a * 50 === i.byteLength) {
      let o = new Float32Array(a * 9);
      for (let c = 0; c < a; c++) {
        let l = 84 + c * 50 + 12;
        for (let h = 0; h < 9; h++) o[c * 9 + h] = t.getFloat32(l + h * 4, !0);
      }
      return o;
    }
  }
  let e = new TextDecoder().decode(i),
    n = [],
    s = /vertex\s+([-+\d.eE]+)\s+([-+\d.eE]+)\s+([-+\d.eE]+)/g,
    r;
  for (; (r = s.exec(e));) n.push(+r[1], +r[2], +r[3]);
  if (!n.length) throw new Error("Arquivo STL vazio ou inv\xE1lido.");
  return new Float32Array(n);
}
function Ro(i, t) {
  let e = [1e9, 1e9, 1e9],
    n = [-1e9, -1e9, -1e9];
  for (let u = 0; u < i.length; u += 3)
    for (let d = 0; d < 3; d++) ((e[d] = Math.min(e[d], i[u + d])), (n[d] = Math.max(n[d], i[u + d])));
  let s = Math.ceil((n[0] - e[0]) / t) + 2,
    r = Math.ceil((n[1] - e[1]) / t) + 2,
    a = new Map(),
    o = [],
    c = [],
    l = (u) => {
      let d =
          (Math.round((i[u] - e[0]) / t) * r + Math.round((i[u + 1] - e[1]) / t)) * 1e6 +
          Math.round((i[u + 2] - e[2]) / t),
        f = a.get(d);
      return (
        f === void 0 && ((f = o.length / 4), a.set(d, f), o.push(0, 0, 0, 0)),
        (o[f * 4] += i[u]),
        (o[f * 4 + 1] += i[u + 1]),
        (o[f * 4 + 2] += i[u + 2]),
        o[f * 4 + 3]++,
        f
      );
    };
  for (let u = 0; u < i.length; u += 9) {
    let d = l(u),
      f = l(u + 3),
      p = l(u + 6);
    d !== f && f !== p && d !== p && c.push(d, f, p);
  }
  let h = new Float32Array((o.length / 4) * 3);
  for (let u = 0; u < o.length / 4; u++)
    for (let d = 0; d < 3; d++) h[u * 3 + d] = o[u * 4 + d] / o[u * 4 + 3];
  return { pos: h, idx: new Uint32Array(c) };
}
function rC(i, t) {
  let e = 0,
    n = 0,
    s = 0,
    r = 0,
    a = 0,
    o = 0,
    c = 0,
    l = 0,
    h = i.length;
  for (let g = 0; g < h; g++) {
    let m = i[g],
      x = t[g],
      v = m * m + x * x;
    ((e += m * m), (n += x * x), (s += m * x), (r += m), (a += x), (o += v), (c += m * v), (l += x * v));
  }
  let u = [
      [2 * e, 2 * s, r],
      [2 * s, 2 * n, a],
      [2 * r, 2 * a, h],
    ],
    d = [c, l, o],
    f = (g) =>
      g[0][0] * (g[1][1] * g[2][2] - g[1][2] * g[2][1]) -
      g[0][1] * (g[1][0] * g[2][2] - g[1][2] * g[2][0]) +
      g[0][2] * (g[1][0] * g[2][1] - g[1][1] * g[2][0]),
    p = f(u),
    _ = (g) => u.map((m, x) => m.map((v, y) => (y === g ? d[x] : v)));
  return [f(_(0)) / p, f(_(1)) / p];
}
function ry(i, t, e) {
  let [n, s] = t === 0 ? [1, 2] : t === 1 ? [2, 0] : [0, 1],
    r = i.length / 3,
    a = new Float64Array(r),
    o = new Float64Array(r),
    c = 1e9,
    l = -1e9;
  for (let d = 0; d < r; d++)
    ((a[d] = i[d * 3 + n]),
      (o[d] = i[d * 3 + s]),
      (c = Math.min(c, i[d * 3 + t])),
      (l = Math.max(l, i[d * 3 + t])));
  let [h, u] = e || rC(a, o);
  return { us: a, vs: o, cu: h, cv: u, zc: (c + l) / 2, ua: n, va: s };
}
function ay(i, t, e, n, s = [0, 0, 0]) {
  let r = i.length / 3,
    a = new Float32Array(r * 3),
    o = Math.sin(n),
    c = Math.cos(n);
  for (let h = 0; h < r; h++) {
    let u = e.us[h] - e.cu,
      d = e.vs[h] - e.cv;
    ((a[h * 3] = u * c - d * o + s[0]),
      (a[h * 3 + 1] = u * o + d * c + s[1]),
      (a[h * 3 + 2] = i[h * 3 + e.axis] - e.zc + s[2]));
  }
  let l = new Ft();
  return (
    l.setAttribute("position", new Ht(a, 3)),
    l.setIndex(new Ht(t, 1)),
    l.computeVertexNormals(),
    { p: Fo(a), n: Fo(l.attributes.normal.array), i: Fo(t) }
  );
}
function oy(i, t, e) {
  let n = 1e9,
    s = 1e9,
    r = -1e9,
    a = -1e9;
  for (let h = 0; h < i.length; h += 3)
    ((n = Math.min(n, i[h])),
      (r = Math.max(r, i[h])),
      (s = Math.min(s, i[h + 1])),
      (a = Math.max(a, i[h + 1])));
  let o = Math.ceil((r - n) / e) + 1,
    c = Math.ceil((a - s) / e) + 1,
    l = new Array(o * c);
  for (let h = 0; h < t.length; h += 3) {
    let u = t[h] * 3,
      d = t[h + 1] * 3,
      f = t[h + 2] * 3,
      p = Math.min(i[u], i[d], i[f]),
      _ = Math.max(i[u], i[d], i[f]),
      g = Math.min(i[u + 1], i[d + 1], i[f + 1]),
      m = Math.max(i[u + 1], i[d + 1], i[f + 1]),
      x = (i[d + 1] - i[f + 1]) * (i[u] - i[f]) + (i[f] - i[d]) * (i[u + 1] - i[f + 1]);
    if (!(Math.abs(x) < 1e-12))
      for (let v = Math.ceil((p - n) / e - 0.5); v <= Math.floor((_ - n) / e - 0.5); v++)
        for (let y = Math.ceil((g - s) / e - 0.5); y <= Math.floor((m - s) / e - 0.5); y++) {
          let E = n + (v + 0.5) * e + 1e-7,
            w = s + (y + 0.5) * e + 13e-8,
            T = ((i[d + 1] - i[f + 1]) * (E - i[f]) + (i[f] - i[d]) * (w - i[f + 1])) / x,
            C = ((i[f + 1] - i[u + 1]) * (E - i[f]) + (i[u] - i[f]) * (w - i[f + 1])) / x,
            b = 1 - T - C;
          if (T < 0 || C < 0 || b < 0) continue;
          let M = v * c + y;
          (l[M] || (l[M] = [])).push(T * i[u + 2] + C * i[d + 2] + b * i[f + 2]);
        }
  }
  for (let h of l) h && h.sort((u, d) => u - d);
  return (h, u, d) => {
    let f = Math.floor((h - n) / e),
      p = Math.floor((u - s) / e);
    if (f < 0 || p < 0 || f >= o || p >= c) return !1;
    let _ = l[f * c + p];
    if (!_) return !1;
    let g = 0;
    for (let m of _)
      if (m < d) g++;
      else break;
    return g % 2 === 1;
  };
}
function aC(i) {
  let t = (n) => Math.abs(n).toFixed(1).replace(".", ","),
    e = [];
  return (
    Math.abs(i[1]) >= 0.05 &&
      e.push(`${t(i[1])} mm para ${i[1] < 0 ? "dentro (em dire\xE7\xE3o ao centro)" : "fora"}`),
    Math.abs(i[0]) >= 0.05 && e.push(`${t(i[0])} mm para o lado`),
    Math.abs(i[2]) >= 0.05 && e.push(`${t(i[2])} mm na espessura`),
    e.join(", ") || "um pouco"
  );
}
function oC(i, t, e, n, s, r, a) {
  let o = Math.sin(n),
    c = Math.cos(n),
    l = (d, f, p) => {
      let _ = d.us[f] - d.cu,
        g = d.vs[f] - d.cv;
      return [_ * c - g * o, _ * o + g * c, p[f * 3 + d.axis] - d.zc];
    },
    h = new Float32Array(e.us.length * 3),
    u = new Float32Array(a.us.length * 3);
  for (let d = 0; d < e.us.length; d++) h.set(l(e, d, i), d * 3);
  for (let d = 0; d < a.us.length; d++) u.set(l(a, d, s), d * 3);
  return cC(h, t, u, r);
}
function cC(i, t, e, n) {
  let s = 0,
    r = new Uint32Array(360);
  for (let I = 0; I < i.length; I += 3)
    ((s = Math.max(s, Math.hypot(i[I], i[I + 1]))),
      r[Math.floor((Math.atan2(i[I], i[I + 1]) / Ie + 360) % 360)]++);
  let a = 0;
  for (; a < 179 && r[a] === 0 && r[(359 - a) % 360] === 0;) a++;
  let o = a * Ie,
    c = oy(i, t, 0.15),
    l = oy(e, n, 0.15),
    h = 0.25,
    u = [],
    d = [];
  for (let I = 0; I < i.length; I += 3)
    Math.abs(Math.atan2(i[I], i[I + 1])) < o + 15 * Ie && u.push([i[I], i[I + 1], i[I + 2]]);
  let f = (I, R) => (I.length <= R ? I : I.filter((U, N) => N % Math.ceil(I.length / R) === 0));
  for (let I = 0; I < e.length; I += 3) d.push([e[I], e[I + 1], e[I + 2]]);
  let p = f(u, 1500),
    _ = f(d, 1500),
    g = (I, R, U) => {
      let N = 0,
        H = 0,
        V = 0;
      for (let [Z, G, K] of _) c(Z + I, G + R, K + U) && N++;
      for (let [Z, G, K] of p) {
        let rt = Z - I,
          ot = G - R,
          It = K - U;
        l(rt, ot, It)
          ? H++
          : (l(rt + h, ot, It) ||
              l(rt - h, ot, It) ||
              l(rt, ot + h, It) ||
              l(rt, ot - h, It) ||
              l(rt, ot, It + h) ||
              l(rt, ot, It - h)) &&
            V++;
      }
      return { ok: N <= _.length * 0.012 && H <= p.length * 0.015, tc: V / Math.max(1, p.length) };
    },
    m = g(0, 0, 0);
  if (m.ok && m.tc >= 0.3) return [0, 0, 0];
  let x = [1e9, 1e9, 1e9],
    v = [-1e9, -1e9, -1e9];
  for (let I of d) for (let R = 0; R < 3; R++) ((x[R] = Math.min(x[R], I[R])), (v[R] = Math.max(v[R], I[R])));
  let y = (x[0] + v[0]) / 2,
    E = (x[1] + v[1]) / 2,
    w = (x[2] + v[2]) / 2,
    T = [0, 0, 0];
  if (Math.hypot(y, E) > s + 3) {
    let I = Math.abs(w) < 3 ? 0 : -w,
      R = null;
    for (let U = s + 12; U >= 0; U -= 0.25) {
      let N = [-y, U - E, I],
        H = g(...N),
        V = H.ok ? H.tc : -1;
      (!R || V > R.v) && (R = { v: V, off: N });
    }
    T = R.off;
  }
  let C = { v: m.ok ? m.tc : -1, off: [0, 0, 0] },
    b = (I) => {
      let R = g(...I),
        U = R.ok ? R.tc : -1;
      U > C.v && (C = { v: U, off: I });
    };
  b(T);
  for (let I = -3; I <= 3.001; I += 0.25)
    for (let R = -8; R <= 8.001; R += 0.25)
      for (let U = -1.5; U <= 1.501; U += 0.5) b([T[0] + U, T[1] + R, T[2] + I]);
  let M = C.off.slice();
  for (let I = -0.5; I <= 0.501; I += 0.1)
    for (let R = -0.5; R <= 0.501; R += 0.1)
      for (let U = -0.5; U <= 0.501; U += 0.25) b([M[0] + U, M[1] + R, M[2] + I]);
  return C.v >= 0.15 ? C.off.map((I) => Math.round(I * 100) / 100) : [0, 0, 0];
}
async function lC(i, t, e) {
  let n = () => new Promise((g) => setTimeout(g, 30));
  (e("Lendo a argola\u2026"), await n());
  let s = jg(await i.arrayBuffer());
  (e(`Simplificando a argola (${Math.round(s.length / 9).toLocaleString("pt-BR")} tri\xE2ngulos)\u2026`),
    await n());
  let r = 0.22,
    a = Ro(s, r);
  for (; a.idx.length / 3 > 9e4;) ((r *= 1.3), (a = Ro(s, r)));
  let o = [0, 1, 2].map((g) => {
      let m = 1e9,
        x = -1e9;
      for (let v = g; v < a.pos.length; v += 3) ((m = Math.min(m, a.pos[v])), (x = Math.max(x, a.pos[v])));
      return x - m;
    }),
    c = o.indexOf(Math.min(...o)),
    l = ry(a.pos, c);
  l.axis = c;
  let h = new Uint32Array(360);
  for (let g = 0; g < l.us.length; g++)
    h[Math.floor((Math.atan2(l.us[g] - l.cu, l.vs[g] - l.cv) / Ie + 360) % 360)]++;
  let u = 0,
    d = 0;
  for (let g = 0; g < 360; g++) {
    if (h[g] || !h[(g + 359) % 360]) continue;
    let m = 0;
    for (; m < 360 && !h[(g + m) % 360];) m++;
    m > u && ((u = m), (d = g + m / 2));
  }
  let f = d * Ie,
    p = { argola: ay(a.pos, a.idx, l, f) },
    _ = a.idx.length / 3;
  if (t) {
    (e("Lendo a trava\u2026"),
      await n(),
      (s = jg(await t.arrayBuffer())),
      e("Simplificando a trava\u2026"),
      await n());
    let g = 0.18,
      m = Ro(s, g);
    for (; m.idx.length / 3 > 6e4;) ((g *= 1.3), (m = Ro(s, g)));
    let x = ry(m.pos, c, [l.cu, l.cv]);
    ((x.axis = c), (x.zc = l.zc));
    let v = oC(a.pos, a.idx, l, f, m.pos, m.idx, x);
    ((p.trava = ay(m.pos, m.idx, x, f, v)),
      v.some((y) => Math.abs(y) > 1e-6) && (p.travaReposicionada = v),
      (_ += m.idx.length / 3));
  }
  return ((s = null), { data: p, tris: _, cell: r });
}
async function hC() {
  let i = O("#ringName").value.trim() || "Argola nova",
    t = O("#ringFile").files[0],
    e = O("#lockFile").files[0],
    n = O("#ringStatus"),
    s = O("#ringSend");
  if (!t) {
    n.textContent = "Escolha o arquivo STL da argola.";
    return;
  }
  s.disabled = !0;
  try {
    let { data: r, tris: a } = await lC(t, e, (d) => (n.textContent = d)),
      o = eM(qo(r.argola), r.trava ? qo(r.trava) : null);
    if (o.R <= 8.8)
      throw new Error(
        `A argola tem \xD8 ${(o.rOut * 2).toFixed(1)} mm por fora; n\xE3o alcan\xE7a os furos da lombada.`,
      );
    n.textContent = "Enviando\u2026";
    let c = new Blob([JSON.stringify(r)], { type: "application/json" }),
      l;
    (Bi
      ? (l = (await Bi.upload(c, { type: "application/json" })).id)
      : ((l = "local:" + Jn()), gf.set(l, URL.createObjectURL(c))),
      Oo.set(l, r));
    let h = Jn(),
      u = {
        nome: i,
        arquivo: l,
        temTrava: !!r.trava,
        triangulos: a,
        diamExt: +(o.rOut * 2).toFixed(1),
        diamInt: +(o.rIn * 2).toFixed(1),
        criadoEm: new Date().toISOString(),
      };
    (F.argolas.set(h, { ...u, _id: h }),
      Ce && (await Qt("argolas/" + h, u, !1)),
      Ot(
        r.trava
          ? { argola: h, tipoTrava: F.config.tipoTrava === "modelo" ? "modelo" : "fora" }
          : { argola: h },
        !0,
      ),
      Jo(),
      (n.textContent = `Modelo \u201C${i}\u201D enviado e em uso${r.trava ? ", com a trava do arquivo" : ""}.${r.travaReposicionada ? ` No arquivo, a trava n\xE3o estava encaixada nas pontas da argola; ela foi movida ${aC(r.travaReposicionada)} at\xE9 encaixar.` : ""}`),
      (O("#ringFile").value = ""),
      (O("#lockFile").value = ""),
      (O("#ringName").value = ""));
  } catch (r) {
    n.textContent = r.message || "N\xE3o foi poss\xEDvel ler o arquivo.";
  } finally {
    s.disabled = !1;
  }
}
var cM = new Re({
    name: "Elastico",
    color: Ps.corElastico,
    roughness: 0.92,
    polygonOffset: !0,
    polygonOffsetFactor: -4,
    polygonOffsetUnits: -4,
  }),
  pa = new Y(new Ft(), cM);
pa.name = "Elastico";
pa.castShadow = !0;
var lM = 6,
  cy = 1,
  ly = new Re({ name: "Ponteira_metal", color: "#C9CCCF", metalness: 1, roughness: 0.32 }),
  hy = new Nd(lM + 1.2, 1.5, 9, 3, 0.45),
  Bo = [new Y(hy, ly), new Y(hy, ly)];
Bo.forEach((i) => {
  ((i.name = "Ponteira"), (i.castShadow = !0));
});
function uC(i, t, e, n, s) {
  let r = [],
    a = [],
    o = [],
    c = new S(),
    l = new S(),
    h = new S(),
    u = new S(),
    d = [];
  for (let _ = 0; _ <= e; _++) {
    let g = _ / e;
    (i.getPointAt(g, u),
      i.getTangentAt(g, c),
      l.copy(t).addScaledVector(c, -t.dot(c)).normalize(),
      h.crossVectors(c, l).normalize());
    let m = [];
    for (let [x, v] of [
      [1, 1],
      [-1, 1],
      [-1, -1],
      [1, -1],
    ])
      m.push(
        u
          .clone()
          .addScaledVector(l, (x * n) / 2)
          .addScaledVector(h, (v * s) / 2),
      );
    d.push({ c: m, W: l.clone(), N: h.clone() });
  }
  let f = [
    [0, 1, "N", 1],
    [1, 2, "W", -1],
    [2, 3, "N", -1],
    [3, 0, "W", 1],
  ];
  for (let [_, g, m, x] of f) {
    let v = r.length / 3;
    for (let y of d) {
      let E = y[m].clone().multiplyScalar(x);
      (r.push(...y.c[_].toArray(), ...y.c[g].toArray()), a.push(...E.toArray(), ...E.toArray()));
    }
    for (let y = 0; y < e; y++) {
      let E = v + y * 2;
      o.push(E, E + 2, E + 1, E + 1, E + 2, E + 3);
    }
  }
  let p = new Ft();
  return (p.setAttribute("position", new bt(r, 3)), p.setAttribute("normal", new bt(a, 3)), p.setIndex(o), p);
}
mi.add(...Bo);
Kn.add(pa);
var lf = "";
function dC(i) {
  let t = F.config.elastico;
  if (((pa.visible = t), Bo.forEach((_) => (_.visible = t)), !t)) return;
  let e = i > 0.985,
    n = (e ? "c" + i.toFixed(3) : "o") + mi.rotation.z.toFixed(4) + ns.rotation.z.toFixed(4);
  if (n === lf) return;
  ((lf = n), mi.updateMatrix(), ns.updateMatrix());
  let s = cy / 2 + 0.3,
    r = st.ext.w - st.ext.notch.fromEdge,
    a = -1 - s,
    o = st.ext.elastHoleZ,
    c = or - st.ext.notch.depth,
    l = (_, g) => new S(r, _, g).applyMatrix4(mi.matrix),
    h = (_, g) => new S(-r, _, g).applyMatrix4(ns.matrix),
    u = (_, g) =>
      g
        ? [
            l(a, _ * (c - 1.5)),
            l(a + 0.15, _ * (c + 0.2)),
            l(-0.5, _ * (c + s)),
            l(s - 0.15, _ * (c + 0.2)),
            l(s, _ * (c - 1.5)),
          ]
        : [
            l(s, _ * (c - 1.5)),
            l(s - 0.15, _ * (c + 0.2)),
            l(-0.5, _ * (c + s)),
            l(a + 0.15, _ * (c + 0.2)),
            l(a, _ * (c - 1.5)),
          ],
    d;
  if (e)
    d = [
      l(0.2, -o),
      l(a, -o - 4),
      l(a, -c + 1.5),
      l(a + 0.15, -c - 0.2),
      l(-0.5, -c - s),
      h(-0.5, -c - s),
      h(a + 0.15, -c - 0.2),
      h(a, -c + 1.5),
      h(a, 0),
      h(a, c - 1.5),
      h(a + 0.15, c + 0.2),
      h(-0.5, c + s),
      l(-0.5, c + s),
      l(a + 0.15, c + 0.2),
      l(a, c - 1.5),
      l(a, o + 4),
      l(0.2, o),
    ];
  else {
    let _ = s + 1.6;
    d = [
      l(0.2, -o),
      l(a, -o - 4),
      ...u(-1, !0).slice(1),
      l(_, -o - 6),
      l(_, -o + 11),
      l(s, -o + 18),
      l(s, 0),
      l(s, o - 18),
      l(_, o - 11),
      l(_, o + 6),
      ...u(1, !1).slice(0, -1),
      l(a, c - 1.5),
      l(a, o + 4),
      l(0.2, o),
    ];
  }
  let f = new Gr(d, !1, "catmullrom", 0.2),
    p = new S(1, 0, 0).applyQuaternion(mi.quaternion);
  (e && p.add(new S(-1, 0, 0).applyQuaternion(ns.quaternion)),
    pa.geometry.dispose(),
    (pa.geometry = uC(f, p.normalize(), 360, lM, cy)),
    Bo[0].position.set(r, 0.8, -o + 3),
    Bo[1].position.set(r, 0.8, o - 3));
}
var hf = {
    bolinhas: { nome: "Corrente de bolinhas", meia: 60, r: 1.2, metal: !0 },
    cabo: { nome: "Argola de cabo de a\xE7o", meia: 47, r: 0.8, metal: !1 },
    cordao: { nome: "Cord\xE3o", meia: 70, r: 1, metal: !1 },
  },
  fC = ["#C9CCCF", "#D4B36A", "#F096A0", "#DCCD00", "#33AECF", "#253589", "#2A221C", "#F4F1EA"],
  ss = new Fe();
ss.name = "Chaveiro";
Oe.add(ss);
var ha = new Re({ name: "Corrente", color: "#C9CCCF", metalness: 1, roughness: 0.3 }),
  Co = new Y(new Ft(), ha);
Co.castShadow = !0;
ss.add(Co);
var pC = new Ms(1.2, 12, 8),
  tr = new ro(pC, ha, 120);
tr.castShadow = !0;
ss.add(tr);
var ca = new Y(new ke(1.5, 1.5, 6, 16), ha);
ca.castShadow = !0;
ss.add(ca);
var wo = new bi({
    name: "Pingente_face",
    color: "#33AECF",
    roughness: 0.25,
    clearcoat: 0.6,
    clearcoatRoughness: 0.2,
  }),
  hM = new bi({ name: "Pingente_lateral", color: "#33AECF", roughness: 0.3, clearcoat: 0.5 }),
  rr = new Y(new Ft(), [wo, hM]);
rr.castShadow = !0;
rr.name = "Pingente";
var Po = new Fe();
Po.add(rr);
ss.add(Po);
var Ke = { attach: new S(0, 0, 0), height: 45, thick: 4, ok: !1, img: null, loading: !1 },
  uf = "";
function mC(i, t = 320) {
  let e = Math.min(1, t / Math.max(i.naturalWidth || i.width, i.naturalHeight || i.height)),
    n = Math.max(8, Math.round((i.naturalWidth || i.width) * e)),
    s = Math.max(8, Math.round((i.naturalHeight || i.height) * e)),
    r = document.createElement("canvas");
  ((r.width = n), (r.height = s));
  let a = r.getContext("2d", { willReadFrequently: !0 });
  a.drawImage(i, 0, 0, n, s);
  let o = a.getImageData(0, 0, n, s).data,
    c = 0;
  for (let f = 3; f < o.length; f += 4) o[f] < 200 && c++;
  let l = c > n * s * 0.02,
    h = (f) => 0.299 * o[f] + 0.587 * o[f + 1] + 0.114 * o[f + 2],
    u = (h(0) + h((n - 1) * 4) + h((s - 1) * n * 4) + h(((s - 1) * n + n - 1) * 4)) / 4,
    d = new Uint8Array((n + 2) * (s + 2));
  for (let f = 0; f < s; f++)
    for (let p = 0; p < n; p++) {
      let _ = (f * n + p) * 4;
      d[(f + 1) * (n + 2) + p + 1] = l ? (o[_ + 3] > 128 ? 1 : 0) : Math.abs(h(_) - u) > 60 ? 1 : 0;
    }
  return { m: d, w: n + 2, h: s + 2, iw: n, ih: s };
}
function gC({ m: i, w: t, h: e }) {
  let n = (f, p) => (f < 0 || p < 0 || f >= t || p >= e ? 0 : i[p * t + f]),
    s = [],
    r = (f, p) => [f + 0.5, p],
    a = (f, p) => [f + 0.5, p + 1],
    o = (f, p) => [f, p + 0.5],
    c = (f, p) => [f + 1, p + 0.5];
  for (let f = 0; f < e - 1; f++)
    for (let p = 0; p < t - 1; p++) {
      let _ = n(p, f) * 8 + n(p + 1, f) * 4 + n(p + 1, f + 1) * 2 + n(p, f + 1),
        g = r(p, f),
        m = a(p, f),
        x = o(p, f),
        v = c(p, f);
      switch (_) {
        case 1:
        case 14:
          s.push([x, m]);
          break;
        case 2:
        case 13:
          s.push([m, v]);
          break;
        case 3:
        case 12:
          s.push([x, v]);
          break;
        case 4:
        case 11:
          s.push([g, v]);
          break;
        case 5:
          s.push([x, g], [m, v]);
          break;
        case 6:
        case 9:
          s.push([g, m]);
          break;
        case 7:
        case 8:
          s.push([x, g]);
          break;
        case 10:
          s.push([g, v], [x, m]);
          break;
      }
    }
  let l = (f) => f[0] * 2 + "," + f[1] * 2,
    h = new Map();
  s.forEach((f, p) => {
    for (let _ of f) {
      let g = l(_);
      (h.has(g) || h.set(g, []), h.get(g).push(p));
    }
  });
  let u = new Uint8Array(s.length),
    d = [];
  for (let f = 0; f < s.length; f++) {
    if (u[f]) continue;
    u[f] = 1;
    let p = [s[f][0]],
      _ = s[f][1];
    for (let g = 0; g < s.length + 5; g++) {
      p.push(_);
      let m = (h.get(l(_)) || []).find((v) => !u[v]);
      if (m === void 0) break;
      u[m] = 1;
      let x = s[m];
      _ = l(x[0]) === l(_) ? x[1] : x[0];
    }
    p.length > 6 && d.push(p);
  }
  return d;
}
function uy(i, t) {
  if (i.length < 4) return i;
  let e = new Uint8Array(i.length);
  e[0] = e[i.length - 1] = 1;
  let n = [[0, i.length - 1]];
  for (; n.length;) {
    let [s, r] = n.pop(),
      a = 0,
      o = -1,
      [c, l] = i[s],
      [h, u] = i[r],
      d = h - c,
      f = u - l,
      p = Math.hypot(d, f) || 1;
    for (let _ = s + 1; _ < r; _++) {
      let g = Math.abs((i[_][0] - c) * f - (i[_][1] - l) * d) / p;
      g > a && ((a = g), (o = _));
    }
    a > t && o > 0 && ((e[o] = 1), n.push([s, o], [o, r]));
  }
  return i.filter((s, r) => e[r]);
}
function _C(i, t) {
  i = i.slice();
  let e = i[0],
    n = i[i.length - 1];
  if ((e[0] === n[0] && e[1] === n[1] && i.pop(), i.length < 6)) return i;
  let s = 0,
    r = -1;
  for (let c = 1; c < i.length; c++) {
    let l = Math.hypot(i[c][0] - e[0], i[c][1] - e[1]);
    l > r && ((r = l), (s = c));
  }
  let a = uy(i.slice(0, s + 1), t),
    o = uy(i.slice(s).concat([i[0]]), t);
  return a.slice(0, -1).concat(o.slice(0, -1));
}
function El(i) {
  let t = 0;
  for (let e = 0; e < i.length; e++) {
    let [n, s] = i[e],
      [r, a] = i[(e + 1) % i.length];
    t += n * a - r * s;
  }
  return t / 2;
}
function dy(i, t) {
  let e = !1;
  for (let n = 0, s = t.length - 1; n < t.length; s = n++) {
    let [r, a] = t[n],
      [o, c] = t[s];
    a > i[1] != c > i[1] && i[0] < ((o - r) * (i[1] - a)) / (c - a) + r && (e = !e);
  }
  return e;
}
function xC(i, t, e) {
  let n = mC(i),
    s = gC(n)
      .map((T) => _C(T, 0.7))
      .filter((T) => T.length >= 4 && Math.abs(El(T)) > 6);
  if (!s.length)
    throw new Error(
      "N\xE3o encontrei uma silhueta na imagem. Use PNG com fundo transparente ou fundo bem claro.",
    );
  let r = 1e9,
    a = -1e9,
    o = 1e9,
    c = -1e9;
  for (let T of s)
    for (let [C, b] of T)
      ((r = Math.min(r, b)), (a = Math.max(a, b)), (o = Math.min(o, C)), (c = Math.max(c, C)));
  let l = t / (a - r),
    h = (o + c) / 2,
    u = ([T, C]) => [(T - h) * l, (a - C) * l],
    d = s.map((T, C) =>
      s.reduce((b, M, I) => b + (I !== C && Math.abs(El(M)) > Math.abs(El(T)) && dy(T[0], M) ? 1 : 0), 0),
    ),
    f = [],
    p = [];
  s.forEach((T, C) => {
    let b = T.map(u);
    if (d[C] % 2 === 0) {
      let M = new Cn(b.map(([I, R]) => new q(I, R)));
      ((M.src = T), f.push(M));
    } else p.push({ pts: b, src: T });
  });
  for (let T of p) {
    let C = f.filter((b) => dy(T.src[0], b.src)).sort((b, M) => Math.abs(El(b.src)) - Math.abs(El(M.src)))[0];
    C && C.holes.push(new Di(T.pts.map(([b, M]) => new q(b, M))));
  }
  let _ = Math.min(0.5, e * 0.15),
    g = new Ui(f, {
      depth: e - 2 * _,
      bevelEnabled: !0,
      bevelThickness: _,
      bevelSize: _ * 0.8,
      bevelSegments: 2,
      curveSegments: 4,
    });
  g.translate(0, 0, -(e - 2 * _) / 2);
  let m = g.attributes.position,
    x = g.attributes.uv,
    v = n.w,
    y = n.h;
  for (let T = 0; T < m.count; T++) {
    let C = m.getX(T) / l + h,
      b = a - m.getY(T) / l;
    x.setXY(T, (C - 1) / n.iw, 1 - (b - 1) / n.ih);
  }
  let E = null,
    w = -1e9;
  for (let T of p) {
    let C = T.pts.reduce((b, M) => [b[0] + M[0] / T.pts.length, b[1] + M[1] / T.pts.length], [0, 0]);
    C[1] > t * 0.6 && C[1] > w && ((w = C[1]), (E = new S(C[0], C[1], 0)));
  }
  if (!E) {
    let T = null;
    for (let C of f) for (let b of C.getPoints()) (!T || b.y > T.y) && (T = b);
    E = new S(T.x, T.y + 1.2, 0);
  }
  return { geo: g, attach: E, height: t, thick: e };
}
function vC(i, t) {
  let e = qo(i);
  e.computeBoundingBox();
  let n = e.boundingBox,
    s = new S();
  (n.getCenter(s), e.translate(-s.x, -n.min.y, -s.z), e.rotateZ((t * Math.PI) / 2), e.computeBoundingBox());
  let r = e.boundingBox;
  (e.translate(0, -r.min.y, 0), e.computeBoundingBox());
  let a = e.attributes.position,
    o = null;
  for (let c = 0; c < a.count; c++) (!o || a.getY(c) > o.y) && (o = new S(a.getX(c), a.getY(c), a.getZ(c)));
  return (
    e.clearGroups(),
    e.addGroup(0, e.index ? e.index.count : a.count, 1),
    {
      geo: e,
      attach: new S(o.x, o.y + 1.2, 0),
      height: e.boundingBox.max.y,
      thick: e.boundingBox.max.z - e.boundingBox.min.z,
    }
  );
}
async function yC() {
  let i = O("#chavName").value.trim() || "Chaveiro",
    t = O("#chavFile").files[0],
    e = O("#chavStatus"),
    n = O("#chavSend");
  if (!t) {
    e.textContent = "Escolha um arquivo STL, PNG ou JPG.";
    return;
  }
  n.disabled = !0;
  try {
    let s, r;
    if (/\.stl$/i.test(t.name)) {
      ((e.textContent = "Lendo o modelo 3D\u2026"), await new Promise((v) => setTimeout(v, 30)));
      let c = jg(await t.arrayBuffer()),
        l = 0.2,
        h = Ro(c, l);
      for (; h.idx.length / 3 > 8e4;) ((l *= 1.3), (h = Ro(c, l)));
      let u = [0, 1, 2].map((v) => {
          let y = 1e9,
            E = -1e9;
          for (let w = v; w < h.pos.length; w += 3)
            ((y = Math.min(y, h.pos[w])), (E = Math.max(E, h.pos[w])));
          return E - y;
        }),
        d = u.indexOf(Math.min(...u)),
        [f, p] = d === 0 ? [1, 2] : d === 1 ? [2, 0] : [0, 1],
        _ = new Float32Array(h.pos.length);
      for (let v = 0; v < h.pos.length / 3; v++)
        ((_[v * 3] = h.pos[v * 3 + f]), (_[v * 3 + 1] = h.pos[v * 3 + p]), (_[v * 3 + 2] = h.pos[v * 3 + d]));
      let g = new Ft();
      (g.setAttribute("position", new Ht(_, 3)), g.setIndex(new Ht(h.idx, 1)), g.computeVertexNormals());
      let m = { p: Fo(_), n: Fo(g.attributes.normal.array), i: Fo(h.idx) },
        x = new Blob([JSON.stringify(m)], { type: "application/json" });
      ((e.textContent = "Enviando\u2026"),
        (r = "stl"),
        Bi
          ? (s = (await Bi.upload(x, { type: "application/json" })).id)
          : ((s = "local:" + Jn()), gf.set(s, URL.createObjectURL(x))));
    } else {
      if (!t.type.startsWith("image/")) throw new Error("Envie STL, PNG ou JPG.");
      ((e.textContent = "Enviando\u2026"), (r = "imagem"), (s = await cr(t)));
    }
    let a = Jn(),
      o = { nome: i, tipo: r, arquivo: s, criadoEm: new Date().toISOString() };
    (F.chaveiros.set(a, { ...o, _id: a }),
      Ce && (await Qt("chaveiros/" + a, o, !1)),
      Ot({ chavModelo: a, chaveiro: !0, chavRot: 0 }, !0),
      (e.textContent = `Chaveiro \u201C${i}\u201D enviado e em uso.`),
      (O("#chavFile").value = ""),
      (O("#chavName").value = ""));
  } catch (s) {
    e.textContent = s.message || "N\xE3o foi poss\xEDvel ler o arquivo.";
  } finally {
    n.disabled = !1;
  }
}
var Gd = !1;
async function MC() {
  let i = F.config.chavModelo,
    t = i && F.chaveiros.get(i);
  if (!t) return;
  let e = O("#chavDel");
  if (!Gd) {
    ((Gd = !0),
      (e.textContent = "Confirmar exclus\xE3o"),
      setTimeout(() => {
        ((Gd = !1), (e.textContent = "Excluir modelo em uso"));
      }, 4e3));
    return;
  }
  ((Gd = !1),
    (e.textContent = "Excluir modelo em uso"),
    F.chaveiros.delete(i),
    Ot({ chavModelo: null }, !0),
    await hr("chaveiros/" + i),
    Bi && t.arquivo && !t.arquivo.startsWith("local:") && Bi.delete(t.arquivo).catch(() => {}),
    Et("Chaveiro exclu\xEDdo"));
}
function __chavPick(f, e) {
  let L = [...F.chaveiros.values()],
    c = L.find((x) => x.forma === f && x.estilo === e) || L.find((x) => x.forma === f);
  c && Ot({ chavModelo: c._id, chaveiro: !0, chavRot: 0 }, !0);
}
function bC() {
  let i = F.config,
    t = O("#chavForma");
  if (!t) return;
  ((O("#chavShow").checked = !!i.chaveiro), (O("#chavBody").hidden = !i.chaveiro));
  let L = [...F.chaveiros.values()].sort((a, b) => (a.criadoEm || "").localeCompare(b.criadoEm || "")),
    fs = [],
    es = [];
  for (let c of L)
    (c.forma && !fs.includes(c.forma) && fs.push(c.forma),
      c.estilo && !es.includes(c.estilo) && es.push(c.estilo));
  let cur = i.chavModelo && F.chaveiros.get(i.chavModelo),
    cf = cur?.forma || fs[0] || "",
    ce = cur?.estilo || es[0] || "";
  ((t.innerHTML = fs
    .map((f) => `<button type="button" data-cforma="${ye(f)}" aria-pressed="${f === cf}">${ye(f)}</button>`)
    .join("")),
    (O("#chavEstilo").innerHTML = es
      .map(
        (f) => `<button type="button" data-cestilo="${ye(f)}" aria-pressed="${f === ce}">${ye(f)}</button>`,
      )
      .join("")),
    er(O("#chavSw"), Vg, i.chavCor, (r) => Ot({ chavCor: r })));
}
function SC() {
  let i = document.createElement("canvas");
  i.width = i.height = 400;
  let t = i.getContext("2d");
  (t.translate(200, 200), (t.fillStyle = "#000"));
  for (let e = 0; e < 8; e++)
    (t.save(),
      t.rotate((e * Math.PI) / 4),
      t.beginPath(),
      t.roundRect(-34, -190, 68, 190, 30),
      t.fill(),
      t.restore());
  return (
    (t.globalCompositeOperation = "destination-out"),
    t.beginPath(),
    t.arc(0, -150, 18, 0, Math.PI * 2),
    t.fill(),
    i
  );
}
var Ug = "";
async function wC() {
  let i = F.config,
    t = i.chavModelo && F.chaveiros.get(i.chavModelo),
    e = [t?._id || "ex", t?.arquivo, i.chavAltura, i.chavEsp, i.chavRot].join("|");
  if (e === Ug) return;
  Ug = e;
  let n,
    s = null;
  try {
    if (t?.tipo === "stl") {
      let a = await (await fetch(nn(t.arquivo))).json();
      n = vC(a, i.chavRot || 0);
    } else {
      s = t ? await s0(nn(t.arquivo)) : SC();
      let r = s;
      if (i.chavRot) {
        let a = document.createElement("canvas"),
          o = s.naturalWidth || s.width,
          c = s.naturalHeight || s.height,
          l = i.chavRot % 2;
        ((a.width = l ? c : o), (a.height = l ? o : c));
        let h = a.getContext("2d");
        (h.translate(a.width / 2, a.height / 2),
          h.rotate((i.chavRot * Math.PI) / 2),
          h.drawImage(s, -o / 2, -c / 2),
          (r = a));
      }
      ((n = xC(r, i.chavAltura, i.chavEsp)), (s = r));
    }
  } catch (r) {
    (Et(r.message || "N\xE3o consegui montar o chaveiro"), (Ug = ""));
    return;
  }
  (rr.geometry.dispose(),
    (rr.geometry = n.geo),
    n.geo.computeVertexNormals(),
    Ke.attach.copy(n.attach),
    (Ke.height = n.height),
    (Ke.thick = n.thick),
    (Ke.ok = !0),
    (Ke.img = t && t.tipo !== "stl" ? s : null),
    uM(),
    (uf = ""),
    (Mn = !0));
}
var Tl = null;
function uM() {
  let i = F.config;
  (hM.color.set(i.chavCor),
    wo.color.set(i.chavCor),
    Tl?.dispose(),
    (Tl = null),
    (wo.map = null),
    Ke.img &&
      i.chavCoresImg &&
      ((Tl = new qn(
        Ke.img instanceof HTMLCanvasElement
          ? Ke.img
          : (() => {
              let e = document.createElement("canvas");
              return (
                (e.width = Ke.img.naturalWidth),
                (e.height = Ke.img.naturalHeight),
                e.getContext("2d").drawImage(Ke.img, 0, 0),
                e
              );
            })(),
      )),
      (Tl.colorSpace = De),
      (wo.map = Tl),
      wo.color.set("#ffffff")),
    (wo.needsUpdate = !0));
  let t = hf.bolinhas;
  (ha.color.set("#C9CCCF"), (ha.metalness = 1), (ha.roughness = 0.3), (ha.needsUpdate = !0));
}
var ua = new S();
function EC(i) {
  let t = F.config,
    e = !!t.chaveiro;
  if (((ss.visible = e), !e || (wC(), !Ke.ok))) return;
  let n = hf.bolinhas,
    s = [
      i.toFixed(3),
      "bolinhas",
      Ke.height,
      Ke.attach.x.toFixed(2),
      Ke.attach.y.toFixed(2),
      Oe.position.y.toFixed(2),
      kl ? "v" : "",
      Oe.rotation.x.toFixed(3),
      Oe.rotation.y.toFixed(3),
      Oe.rotation.z.toFixed(3),
    ].join("|");
  if (s === uf) return;
  ((uf = s), Kn.updateMatrixWorld(!0), Oe.updateMatrixWorld(!0));
  let r = (b, M, I) => Oe.worldToLocal(ua.set(b, M, I).applyMatrix4(Kn.matrixWorld).clone()),
    a = n.r,
    o = -(or - st.ext.keyFromTop),
    c = -or,
    l = [r(0, 1 + a, o - 1.5), r(0, 1 + a, c + 1.5), r(0, 1.2, c - a)],
    h = [r(0, -a, o - 1.5), r(0, -a, c + 1.5), r(0, -0.2, c - a)],
    u = r(0, 0.5, o),
    d = kl ? -1 : 1,
    f;
  if (d < 0) {
    (Oe.updateMatrixWorld(!0), $t.makeEmpty());
    for (let b of Oe.children) b !== ss && $t.expandByObject(b);
    f = ($t.isEmpty() ? Oe.position.y : $t.max.y) - Oe.position.y - a;
  } else f = -Oe.position.y + a;
  let p = r(0, 0.5, c - a - 0.5),
    _ = o - c + 2,
    m = n.meia - _,
    x,
    v = !1,
    y = [],
    IM = new Lt().copy(Oe.matrixWorld).invert(),
    Gv = new S(0, -d, 0).transformDirection(IM).normalize(),
    cc = new S(),
    Hh = new S(0, 0, -1).transformDirection(Oe.matrixWorld);
  ra.getCenter(cc);
  Hh.y = 0;
  Hh.lengthSq() < 0.02 && (Hh.copy(p).sub(cc).transformDirection(Oe.matrixWorld), (Hh.y = 0));
  Hh.lengthSq() < 1e-6 ? Hh.set(0, 0, -1) : (Hh.normalize(), Hh.transformDirection(IM), Hh.normalize());
  Hh.addScaledVector(Gv, -Hh.dot(Gv));
  Hh.lengthSq() < 1e-6 ? Hh.set(0, 0, -1) : Hh.normalize();
  let LX = new S().crossVectors(Gv, Hh);
  LX.lengthSq() < 1e-6 ? LX.set(1, 0, 0) : LX.normalize();
  let wy = (b) => b.clone().applyMatrix4(Oe.matrixWorld).y,
    g = kl ? Math.max(0, d * (p.y - f)) : Math.max(0, wy(p) - a);
  if (m > g + 6) {
    let b = m - g,
      M = Math.min(14, b * 0.35),
      I = p.clone().addScaledVector(Gv, g).addScaledVector(Hh, 3),
      q = p
        .clone()
        .addScaledVector(Gv, g * 0.6)
        .addScaledVector(Hh, 2.5);
    ((x = I.clone().addScaledVector(Hh, b)),
      (y = [
        [
          q.clone().addScaledVector(LX, -1.5),
          I.clone()
            .addScaledVector(LX, -M / 2)
            .addScaledVector(Hh, b * 0.45),
        ],
        [
          q.clone().addScaledVector(LX, 1.5),
          I.clone()
            .addScaledVector(LX, M / 2)
            .addScaledVector(Hh, b * 0.45),
        ],
      ]));
  } else {
    v = !0;
    x = p.clone().addScaledVector(Gv, Math.max(2, m)).addScaledVector(Hh, 3);
    let q = p
      .clone()
      .addScaledVector(Gv, m * 0.5)
      .addScaledVector(Hh, 3.5);
    y = [[q.clone().addScaledVector(LX, -2)], [q.clone().addScaledVector(LX, 2)]];
  }
  if (v) {
    let sb = kl ? d * (x.y - f) : wy(x);
    sb - Ke.height < 0.5 && ((v = !1), kl ? (x.y = f) : x.addScaledVector(Gv, Math.max(0, wy(x) - a)));
  }
  let T = [x, ...y[0].slice().reverse(), ...l.slice().reverse(), u, ...h, ...y[1]],
    C = new Gr(T, !0, "centripetal");
  if (!0) {
    ((Co.visible = !1), (ca.visible = !1), (tr.visible = !0));
    let b = Math.min(120, Math.floor(C.getLength() / 3.1)),
      M = new Lt();
    for (let I = 0; I < b; I++) (M.makeTranslation(C.getPointAt(I / b)), tr.setMatrixAt(I, M));
    ((tr.count = b), (tr.instanceMatrix.needsUpdate = !0), tr.computeBoundingSphere());
  } else if (
    ((tr.visible = !1),
    (Co.visible = !0),
    Co.geometry.dispose(),
    (Co.geometry = new lo(C, 260, a, 10, !0)),
    (ca.visible = t.ligacao === "cabo"),
    ca.visible)
  ) {
    let M = C.getPointAt(0.12),
      I = C.getTangentAt(0.12);
    (ca.position.copy(M), ca.quaternion.setFromUnitVectors(new S(0, 1, 0), I));
  }
  (Po.position.copy(x), rr.rotation.set(0, 0, 0), Po.rotation.set(0, 0, 0));
  let bz,
    by,
    bx,
    bm = new Lt();
  if (v) {
    by = Gv.clone().negate();
    bz = Hh.clone();
    bx = new S().crossVectors(by, bz);
    bx.lengthSq() < 1e-6 ? bx.set(1, 0, 0) : bx.normalize();
    bz.crossVectors(bx, by).normalize();
    bm.makeBasis(bx, by, bz);
    Po.quaternion.setFromRotationMatrix(bm);
    rr.position.set(-Ke.attach.x, -Ke.attach.y, 0);
  } else {
    bz = Gv.clone().negate();
    by = Hh.clone().negate();
    bx = new S().crossVectors(by, bz);
    bx.lengthSq() < 1e-6 ? bx.set(1, 0, 0) : bx.normalize();
    by.crossVectors(bz, bx).normalize();
    bm.makeBasis(bx, by, bz);
    Po.quaternion.setFromRotationMatrix(bm);
    Po.position.copy(x).addScaledVector(Gv, a);
    rr.position.set(-Ke.attach.x, -Ke.attach.y, -Ke.thick / 2);
  }
}
function dM() {
  let i = Kl();
  return i === "tampa" ? iM() : i === "fora" ? Math.max(Nt.rOut, Nt.lockReach || 0) : Nt.rOut;
}
function TC() {
  return ki - dM();
}
var kl = !1;
function fM() {
  let i = kl ? ki + dM() : TC(),
    t = 0;
  for (let e = 0; e < 25; e++) {
    let n = 1 + 165 * Math.sin(t) - Math.cos(t);
    t -= (n - i) / (165 * Math.cos(t) + Math.sin(t));
  }
  return t;
}
function __alcL(x) {
  return Je * Math.sin(Qe(Math.max(x, 0) / Je, 0, Math.PI / 2)) + 0.6;
}
function __pm2(i, t) {
  let e = bf();
  if (!e) {
    let n = Math.min(Math.PI / 2, Hl - (t + 0.3) / Je),
      s = Je * Math.cos(n - i / Je) + 0.6,
      r = Math.abs(Je * Math.cos(Hl)) + 1.2,
      a = Math.max(s, r),
      d = Math.min(Math.asin(Qe(yn / st.ext.w, -1, 1)), Math.atan((yn - 0.4 - a) / 156));
    return [Math.PI / 2 + d, Math.PI / 2 + d];
  }
  let L = Math.max(60, st.cover.w - st.cover.axis),
    M = Math.asin(Qe((2 * yn) / st.ext.w, 0, 1)),
    f = (v) => Qe(Math.atan((yn - 0.4 - v) / L), 0, M),
    p = f(__alcL(i)),
    q = f(__alcL(t)),
    S = (2 * yn * 0.96) / L,
    k = Math.sin(p) + Math.sin(q);
  return (
    k > S &&
      k > 1e-6 &&
      ((p = Math.asin(Qe((Math.sin(p) * S) / k, 0, 1))), (q = Math.asin(Qe((Math.sin(q) * S) / k, 0, 1)))),
    [Math.PI / 2 + p, Math.PI / 2 + q]
  );
}
function pM(i, t) {
  let a = __pm2(i, t);
  return Math.max(a[0], a[1]);
}
var AC = 3.4,
  Hl = 0,
  mM = 0;
function Kl() {
  let i = F.config.tipoTrava;
  return Nt.hasTrava
    ? i === "fora"
      ? "fora"
      : i === "externa"
        ? "tampa"
        : Nt.travaFits
          ? "modelo"
          : "fora"
    : "tampa";
}
function bf() {
  return Kl() !== "modelo";
}
function gM() {
  ((Je = Nt.R),
    (ki = 0.5 + Math.sqrt(Math.max(Je * Je - st.ext.holeX * st.ext.holeX, 1))),
    (mM = -Math.acos(Qe((AC / 2 + st.cover.axis) / Je, -1, 1))),
    (Hl = Nt.leftLimit + (st.cover.t / 2 + 0.08) / Je),
    (RC.f = NaN));
}
function fy(i, t, e, n = mM) {
  let s = n + e / Je,
    r = Je * Math.cos(s),
    a = ki + Je * Math.sin(s),
    o = t.kind === "page" ? st.page.w - st.page.axis : st.cover.w - st.cover.axis,
    c = -Math.sin(i),
    l = Math.cos(i),
    h = c * (r - yn) + l * (a - 1);
  return [s, i + Math.asin(Qe((e - h) / o, -1, 1))];
}
var RC = { f: NaN, th: 0 };
var Mn = !0,
  ra = new en(),
  ma = new S(),
  py = 0;
function Yo() {
  let i = $d(Qe(yt.T, 0, 1)),
    t = yt.sheets,
    e = 0,
    n = 0;
  for (let d of t) d.p < 0.5 ? (e += d.t) : (n += d.t);
  let s = fM(),
    ip = __pm2(e, n),
    r = Math.max(ip[0], ip[1]),
    a = Ks(s, ip[0], i),
    ib = Ks(s, ip[1], i);
  ((mi.rotation.z = a),
    (ns.rotation.z = -ib),
    (xf.rotation.z = -i * ip[0]),
    (py = Qe(180 - ((a + ib) * 180) / Math.PI, 0, 180)));
  let o = 0.08,
    c = bf(),
    l = c ? Math.PI / 2 : Math.min(Math.PI / 2, Hl - (n + 0.3) / Je),
    h = 0;
  for (let d = t.length - 1; d >= 0; d--) ((t[d].sR = h), (h += t[d].t));
  h = 0;
  for (let d = 0; d < t.length; d++) ((t[d].sL = h), (h += t[d].t));
  for (let d of t) {
    let [f, p] = fy(a, d, d.sR + d.t / 2 + o),
      _ = Ks(p, Math.PI / 2, i),
      g = l - Math.max(0, e - d.sR - d.t / 2 + o) / Je,
      m = Ks(f, g, i),
      x,
      v;
    if (c) {
      let [C, b] = fy(a, d, d.sL + d.t / 2 + o),
        M = Math.PI / 2 + Math.max(0, n - d.sL - d.t / 2 + o) / Je;
      ((x = Ks(Math.PI - C, M, i)), (v = Ks(Math.PI - b, Math.PI / 2, i)));
    } else ((x = Hl - (d.sL + d.t / 2 + o) / Je), (v = Ks(x, Math.PI / 2, i)));
    let y = $d(Qe(d.p, 0, 1)),
      E = Ks(m, x, y),
      w = Ks(_, v, y),
      T = Math.sin(y * Math.PI) * 0.6;
    (d.mesh.position.set(Je * Math.cos(E), ki + Je * Math.sin(E) + T, 0),
      (d.mesh.rotation.z = w),
      d.aba && (d.flapPivot.rotation.x = -Math.PI * (1 - $d(Qe(d.abaP, 0, 1)))));
  }
  dC(i);
  try {
    nC(e, n);
  } catch (d) {
    ge("verifica\xE7\xE3o da argola", d);
  }
  (Oe.position.set(0, 0, 0), Oe.updateMatrixWorld(!0), ra.makeEmpty());
  for (let d of [vf, yf, Mf, ...Rs]) d.visible && ra.expandByObject(d);
  (Oe.position.set(-(ra.min.x + ra.max.x) / 2, -ra.min.y + 0.02, 0),
    Oe.updateMatrixWorld(!0),
    ra.getCenter(ma),
    (ma.x = 0),
    (ma.y += Oe.position.y));
  try {
    EC(i);
  } catch (d) {
    ge("chaveiro", d);
  }
  try {
    PC();
  } catch (d) {
    ge("vista explodida", d);
  }
  let u = O("#foldOut");
  u && (u.textContent = Math.round(py) + "\xB0");
}
var CC = [
    ["capaExt", 0],
    ["elastico", 0],
    ["chaveiro", 0],
    ["contraInt", 1],
    ["capaInt", 1],
    ["folhas", 2],
    ["argolas", 3],
    ["travas", 3.25],
  ],
  my = new jt(),
  Ng = new WeakMap(),
  Fg = !1;
function PC() {
  let i = +yt.explode || 0;
  if (!(!i && !Fg)) {
    Fg = !1;
    for (let [t, e] of CC)
      if (e)
        for (let n of zo(t)) {
          if (!n || !n.parent) continue;
          let s = Ng.get(n);
          if ((s && n.position.distanceToSquared(s.fim) < 1e-8 && n.position.copy(s.base), !i)) {
            Ng.delete(n);
            continue;
          }
          let r = n.position.clone();
          (n.parent.updateMatrixWorld(!0),
            my.setFromMatrix4(n.parent.matrixWorld).invert(),
            n.position.add(ua.set(0, i * e, 0).applyMatrix3(my)),
            Ng.set(n, { base: r, fim: n.position.clone() }),
            (Fg = !0));
        }
  }
}
function d0(i) {
  yt.explode = Qe(+i || 0, 0, 160);
  let t = O("#expl"),
    e = O("#explOut");
  (t && document.activeElement !== t && (t.value = yt.explode),
    e && (e.textContent = Math.round(yt.explode) + " mm"),
    (Mn = !0),
    Gt(600));
}
var gy = {
  estudio: {
    nome: "Est\xFAdio",
    pos: [-160, 420, -120],
    int: 1.25,
    cor: 16777215,
    hemi: 0.35,
    env: 0.6,
    raio: 4,
    sombra: 0.16,
  },
  janela: {
    nome: "Janela",
    pos: [-430, 210, 280],
    int: 1.55,
    cor: 16774116,
    hemi: 0.45,
    env: 0.5,
    raio: 7,
    sombra: 0.2,
  },
  suave: {
    nome: "Suave",
    pos: [20, 620, 90],
    int: 0.7,
    cor: 16777215,
    hemi: 0.9,
    env: 1.05,
    raio: 11,
    sombra: 0.1,
  },
  dura: {
    nome: "Dura",
    pos: [-300, 170, -70],
    int: 2.1,
    cor: 16775922,
    hemi: 0.12,
    env: 0.28,
    raio: 1,
    sombra: 0.3,
  },
};
function __luzBase(i) {
  let t = gy[i || F.config.luz] || gy.estudio,
    [px, py, pz] = t.pos,
    d = Math.hypot(px, py, pz) || 1;
  return {
    t: t,
    d: d,
    alt: Math.round(Math.asin(Qe(py / d, -1, 1)) / Ie),
    ang: Math.round((Math.atan2(px, pz) / Ie + 360) % 360),
  };
}
function __luzUI() {
  let c = F.config,
    b = __luzBase(c.luz),
    v = (id, val, suf) => {
      let e = O(id);
      if (!e) return;
      document.activeElement !== e && (e.value = val);
      let o = O(id + "Out");
      o && (o.textContent = val + (suf || ""));
    };
  (v("#luzInt", c.luzInt == null ? Math.round(b.t.int * 100) : +c.luzInt, "%"),
    v("#luzAng", c.luzAng == null ? b.ang : +c.luzAng, "\xB0"),
    v("#luzAlt", c.luzAlt == null ? b.alt : +c.luzAlt, "\xB0"),
    v("#luzSom", c.luzSom == null ? b.t.raio : +c.luzSom, ""),
    v("#imgCon", c.imgCon == null ? 100 : +c.imgCon, "%"),
    v("#imgSat", c.imgSat == null ? 100 : +c.imgSat, "%"));
}
function __grade() {
  let c = F.config,
    ct = c.imgCon == null ? 100 : +c.imgCon,
    st = c.imgSat == null ? 100 : +c.imgSat;
  return ct === 100 && st === 100 ? "" : `contrast(${ct}%) saturate(${st}%)`;
}
function __shot(m) {
  let f = __grade();
  if (!f) return En.toDataURL(m || "image/png");
  let c = document.createElement("canvas");
  ((c.width = En.width), (c.height = En.height));
  let x = c.getContext("2d");
  return ((x.filter = f), x.drawImage(En, 0, 0), c.toDataURL(m || "image/png"));
}
function IC(i) {
  let t = gy[i] || gy.estudio,
    c = F.config,
    b = __luzBase(i),
    ii = c.luzInt == null ? t.int : +c.luzInt / 100,
    an = (c.luzAng == null ? b.ang : +c.luzAng) * Ie,
    al = (c.luzAlt == null ? b.alt : +c.luzAlt) * Ie,
    so = c.luzSom == null ? t.raio : +c.luzSom;
  (Me.position.set(b.d * Math.cos(al) * Math.sin(an), b.d * Math.sin(al), b.d * Math.cos(al) * Math.cos(an)),
    (Me.intensity = ii),
    Me.color.setHex(t.cor),
    (Me.shadow.radius = so),
    (Dy.intensity = t.hemi),
    (Ae.environmentIntensity = t.env),
    (Nl.opacity = t.sombra),
    document
      .querySelectorAll("[data-luz]")
      .forEach((e) => e.setAttribute("aria-pressed", String(e.dataset.luz === (i || "estudio")))),
    Gt(600));
}
var LC = (i) => (2 * Math.atan(24 / (2 * Math.max(10, +i || 45)))) / Ie;
function _M(i, t = !0) {
  le.t = 1;
  let e = LC(i),
    n = Vt.fov;
  if (t && Math.abs(e - n) > 0.01) {
    let s = Math.tan((n / 2) * Ie) / Math.tan((e / 2) * Ie),
      r = ua.copy(Vt.position).sub(ie.target);
    (Vt.position.copy(ie.target).add(r.multiplyScalar(s)),
      (ie.maxDistance = Math.max(ie.maxDistance, Vt.position.distanceTo(ie.target) * 1.1)));
  }
  ((Vt.fov = e),
    Vt.updateProjectionMatrix(),
    document
      .querySelectorAll("[data-foco]")
      .forEach((s) => s.setAttribute("aria-pressed", String(s.dataset.foco === String(i)))),
    Gt(600));
}
var le = { t: 1, fromP: new S(), toP: new S(), fromT: new S(), toT: new S() },
  DC = {
    persp: [-0.32, 0.72, 0.62],
    frente: [0, 0.2, 1],
    top: [0, 1, 0.002],
    spine: [-0.92, 0.32, 0.22],
    under: [0.05, -0.93, -0.36],
  };
function UC() {
  let i = new S();
  ra.getSize(i);
  let t = Math.max(i.x, i.z, 120) * 0.56 + 10,
    e = (Vt.fov * Math.PI) / 180,
    n = 2 * Math.atan(Math.tan(e / 2) * Vt.aspect);
  return t / Math.tan(Math.min(e, n) / 2);
}
function Sf(i, t = !0) {
  ((yt.cam = i),
    document
      .querySelectorAll("[data-cam]")
      .forEach((r) => r.setAttribute("aria-pressed", String(r.dataset.cam === i))));
  let e = new S(...DC[i]).normalize(),
    n = new S(0, ma.y, 0),
    s = UC();
  if (Un && sn.children.length) {
    let r = y0(),
      a = new S(),
      o = new S();
    (r.getSize(a), r.getCenter(o), n.set(o.x, Math.max(0, o.y), o.z));
    let c = Math.max(a.x, a.z, a.y, 120) * 0.58 + 25,
      l = Vt.fov * Ie,
      h = 2 * Math.atan(Math.tan(l / 2) * Vt.aspect);
    ((s = c / Math.tan(Math.min(l, h) / 2)), (ie.maxDistance = Math.max(2200, s * 1.5)));
  } else ie.maxDistance = 2200;
  ((s *= i === "top" ? 1 : 1.05),
    le.fromP.copy(Vt.position),
    le.fromT.copy(ie.target),
    le.toP.copy(n).addScaledVector(e, s),
    le.toT.copy(n),
    (le.t = t && !Do ? 0 : 1),
    (!t || Do) && (Vt.position.copy(le.toP), ie.target.copy(le.toT)));
}
function xM(i, t, e = !0) {
  (le.fromP.copy(Vt.position),
    le.fromT.copy(ie.target),
    le.toP.set(i[0], i[1], i[2]),
    le.toT.set(t[0], t[1], t[2]),
    (ie.maxDistance = Math.max(ie.maxDistance, le.toP.distanceTo(le.toT) * 1.25)),
    (le.t = e && !Do ? 0 : 1),
    le.t === 1 && (Vt.position.copy(le.toP), ie.target.copy(le.toT)),
    (yt.cam = ""),
    document.querySelectorAll("[data-cam]").forEach((n) => n.setAttribute("aria-pressed", "false")),
    Gt(1400));
}
var wf = () => ({
  p: Vt.position.toArray().map((i) => +i.toFixed(1)),
  t: ie.target.toArray().map((i) => +i.toFixed(1)),
});
function NC(i) {
  let t = [...(F.config.vistas || [])];
  if (t.length >= 12) return Et("S\xE3o 12 vistas no m\xE1ximo. Apague uma para guardar outra.");
  let e = wf();
  (t.push({ nome: (i || "Vista " + (t.length + 1)).slice(0, 30), p: e.p, t: e.t }),
    Ot({ vistas: t }, !0),
    Et("Vista guardada"));
}
function FC(i) {
  let t = [...(F.config.vistas || [])];
  (t.splice(i, 1), Ot({ vistas: t }, !0));
}
function vM() {
  let i = O("#vistaList");
  if (!i) return;
  let t = F.config.vistas || [];
  i.innerHTML = t.length
    ? t
        .map(
          (e, n) =>
            `<span class="vista"><button type="button" data-vista="${n}">${ye(e.nome)}</button><button type="button" class="x" data-delvista="${n}" aria-label="Apagar a vista ${ye(e.nome)}" title="Apagar">\xD7</button></span>`,
        )
        .join("")
    : '<p class="hint">Gire a tela at\xE9 o enquadramento que quer repetir e guarde com um nome.</p>';
}
var _y = performance.now();
function Vl() {
  let i = En.parentElement.getBoundingClientRect();
  (pe.setSize(i.width, i.height, !1),
    (Vt.aspect = i.width / Math.max(1, i.height)),
    Vt.updateProjectionMatrix(),
    S0(),
    Gt(300));
}
new ResizeObserver(Vl).observe(En.parentElement);
for (let i of [
  "pointerdown",
  "pointermove",
  "pointerup",
  "wheel",
  "keydown",
  "input",
  "change",
  "click",
  "dragover",
  "drop",
])
  addEventListener(i, () => Gt(i === "pointermove" ? 200 : 800), { passive: !0, capture: !0 });
ie.addEventListener("change", () => Gt(200));
ie.addEventListener("start", () => {
  le.t = 1;
});
document.addEventListener("visibilitychange", () => {
  document.hidden || (Gt(1e3), (Mn = !0));
});
function yM(i) {
  requestAnimationFrame(yM);
  try {
    OC(i);
  } catch (t) {
    ge("anima\xE7\xE3o", t);
  }
}
function OC(i) {
  let t = Math.min(0.05, (i - _y) / 1e3);
  _y = i;
  let e = !1;
  if (yt.T !== yt.Ttarget) {
    let s = Do ? 100 : t / 1.3;
    ((yt.T = yt.Ttarget > yt.T ? Math.min(yt.Ttarget, yt.T + s) : Math.max(yt.Ttarget, yt.T - s)),
      (e = !0),
      f0());
  }
  for (let s of yt.sheets) {
    if (s.aba && s.abaP !== s.abaTarget) {
      let a = Do ? 100 : t / 0.6;
      ((s.abaP =
        s.abaTarget > s.abaP ? Math.min(s.abaTarget, s.abaP + a) : Math.max(s.abaTarget, s.abaP - a)),
        (e = !0));
    }
    if (s.p === s.target) continue;
    if (s.delay > 0) {
      ((s.delay -= t), (e = !0));
      continue;
    }
    let r = Do ? 100 : t / 0.75;
    ((s.p = s.target > s.p ? Math.min(s.target, s.p + r) : Math.max(s.target, s.p - r)), (e = !0));
  }
  if (e || Mn) {
    e = !0;
    let s = ma.y;
    if ((Yo(), (Mn = !1), le.t >= 1 && Math.abs(ma.y - s) > 0.01)) {
      let r = ma.y - s;
      ((ie.target.y += r), (Vt.position.y += r));
    }
  }
  if (le.t < 1) {
    le.t = Math.min(1, le.t + t / 0.9);
    let s = $d(le.t);
    (Vt.position.lerpVectors(le.fromP, le.toP, s), ie.target.lerpVectors(le.fromT, le.toT, s));
  }
  let n = ie.update();
  Vo ||
    ((e || n || le.t < 1 || i < $g || i - Xv > 1e3) &&
      ((e || n || le.t < 1) && Gt(150), Qo(() => pe.render(Ae, Vt)), (Xv = i)));
}
function Ef(i, t = !0) {
  ((yt.Ttarget = i), t || (yt.T = i), (Mn = !0), f0());
}
function f0() {
  let i = O("#foldRange");
  (document.activeElement !== i && (i.value = Math.round((1 - yt.T) * 1e3)),
    O("#btnOpen").setAttribute("aria-pressed", String(yt.Ttarget < 0.5)),
    O("#btnClosed").setAttribute("aria-pressed", String(yt.Ttarget >= 0.5)));
}
O("#btnOpen").onclick = () => Ef(0);
O("#btnClosed").onclick = () => Ef(1);
O("#foldRange").addEventListener("input", (i) => {
  ((yt.Ttarget = yt.T = 1 - i.target.value / 1e3), f0(), (Mn = !0));
});
document.addEventListener("click", (i) => {
  let t = i.target.closest("button");
  if (t) {
    if (t.dataset.cam) return Sf(t.dataset.cam);
    if (t.dataset.vista) {
      let e = (F.config.vistas || [])[+t.dataset.vista];
      e && xM(e.p, e.t);
      return;
    }
    if (t.dataset.delvista) return FC(+t.dataset.delvista);
    if (t.dataset.luz) return Ot({ luz: t.dataset.luz }, !0);
    if (t.dataset.foco) return (_M(+t.dataset.foco, !0), Ot({ foco: +t.dataset.foco }, !0));
    if (t.id === "vistaSave") {
      let e = O("#vistaNome");
      (NC(e.value.trim()), (e.value = ""));
      return;
    }
    if (t.dataset.res !== void 0) {
      Yl = +t.dataset.res || 0;
      try {
        localStorage.setItem("somma-exp-res", String(Yl));
      } catch {}
      return S0();
    }
  }
});
O("#prev").onclick = () => Zn(yt.spread - 1);
O("#next").onclick = () => Zn(yt.spread + 1);
addEventListener("keydown", (i) => {
  /INPUT|SELECT|TEXTAREA/.test(document.activeElement?.tagName) ||
    (i.key === "ArrowRight" && (Zn(yt.spread + 1), i.preventDefault()),
    i.key === "ArrowLeft" && (Zn(yt.spread - 1), i.preventDefault()));
});
var Zo = [
    ["capaExt", "Capa externa (PP)"],
    ["capaInt", "Capa interna da frente"],
    ["contraInt", "Contracapa interna"],
    ["folhas", "Folhas"],
    ["argolas", "Argolas"],
    ["travas", "Travas"],
    ["elastico", "El\xE1stico"],
    ["chaveiro", "Chaveiro"],
    ["sombra", "Ch\xE3o (sombra e mesa)"],
  ],
  vn = new Set();
try {
  for (let i of JSON.parse(localStorage.getItem("somma-ocultos") || "[]"))
    Zo.some((t) => t[0] === i) && vn.add(i);
} catch {}
function zo(i) {
  switch (i) {
    case "capaExt":
      return [vf, yf, Mf, ...Ny, ...Fy, ...qg, ...la];
    case "capaInt":
      return yt.sheets.filter((t) => t.key === "capa").map((t) => t.mesh);
    case "contraInt":
      return yt.sheets.filter((t) => t.key === "contra").map((t) => t.mesh);
    case "folhas":
      return yt.sheets.filter((t) => t.kind === "page").map((t) => t.mesh);
    case "argolas":
      return Rs.flatMap((t) => t.children.filter((e) => e.name === "Argola"));
    case "travas":
      return Rs.flatMap((t) => t.children.filter((e) => e.name !== "Argola"));
    case "elastico":
      return [pa, ...Bo];
    case "chaveiro":
      return [ss];
    case "sombra":
      return [Dn];
  }
  return [];
}
function MM() {
  let i = [];
  for (let t of vn) for (let e of zo(t)) e?.visible && ((e.visible = !1), i.push(e));
  return i;
}
function Qo(i) {
  let t = MM();
  try {
    return i();
  } finally {
    for (let e of t) e.visible = !0;
  }
}
function BC(i) {
  return vn.has(i.kind === "page" ? "folhas" : i.key === "capa" ? "capaInt" : "contraInt");
}
function Tf() {
  try {
    localStorage.setItem("somma-ocultos", JSON.stringify([...vn]));
  } catch {}
}
function tc() {
  let i = O("#visList");
  if (!i) return;
  i.innerHTML = Zo.map(
    ([e, n]) =>
      `<div class="vis-row"><label class="check"><input type="checkbox" data-vis="${e}" ${vn.has(e) ? "" : "checked"}> ${n}</label><button type="button" class="vis-solo" data-solo="${e}" title="Mostrar s\xF3 este item">s\xF3 este</button></div>`,
  ).join("");
  let t = vn.size;
  ((O("#visAll").disabled = !t),
    (O("#visMeta").textContent = t ? `${t} ${t === 1 ? "escondido" : "escondidos"}` : "tudo vis\xEDvel"));
}
O("#visList").addEventListener("change", (i) => {
  let t = i.target.dataset?.vis;
  t && (i.target.checked ? vn.delete(t) : vn.add(t), Tf(), tc(), __olhos(), Gt(300));
});
O("#visList").addEventListener("click", (i) => {
  let t = i.target.closest("[data-solo]")?.dataset.solo;
  if (t) {
    vn.clear();
    for (let [e] of Zo) e !== t && e !== "sombra" && vn.add(e);
    (Tf(), tc(), __olhos(), Gt(300));
  }
});
O("#visAll").onclick = () => {
  (vn.clear(), Tf(), tc(), __olhos(), Gt(300));
};
tc();
S0();
vM();
zi();
var __olhos = () => {};
(() => {
  try {
    let p = O("#panel"),
      secs = [...p.querySelectorAll("details.sec")],
      nm = (s) => (s.querySelector("summary")?.textContent || "").trim(),
      by = (n) => secs.find((s) => nm(s).startsWith(n)),
      ordem = [
        "Fich\xE1rios salvos",
        "Capa externa",
        "Capa interna",
        "Argolas",
        "El\xE1stico",
        "Folhas",
        "Chaveiro",
        "Fundo",
        "Composi\xE7\xE3o",
        "Vistas",
        "Renderizar",
        "Medidas",
      ],
      vis = by("Visibilidade");
    vis && (vis.hidden = !0);
    let postos = new Set();
    for (let n of ordem) {
      let s = by(n);
      s && (p.appendChild(s), postos.add(s));
    }
    for (let s of secs) postos.has(s) || p.appendChild(s);
    for (let s of secs) s.open = !1;
    let mapa = {
      "Capa externa": ["capaExt"],
      "Capa interna": ["capaInt", "contraInt"],
      Argolas: ["argolas", "travas"],
      "El\xE1stico": ["elastico"],
      Folhas: ["folhas"],
      Chaveiro: ["chaveiro"],
      Fundo: ["sombra"],
    };
    __olhos = () => {
      for (let b of p.querySelectorAll(".olho")) {
        let ks = b.dataset.olho.split(","),
          fora = ks.every((k) => vn.has(k));
        (b.setAttribute("aria-pressed", String(!fora)),
          (b.textContent = fora ? "◌" : "◉"),
          (b.style.opacity = fora ? ".45" : "1"));
      }
    };
    for (let [n, ks] of Object.entries(mapa)) {
      let s = by(n);
      if (!s) continue;
      let sm = s.querySelector("summary");
      if (!sm || sm.querySelector(".olho")) continue;
      let b = document.createElement("button");
      ((b.type = "button"),
        (b.className = "olho"),
        (b.dataset.olho = ks.join(",")),
        (b.title = "Mostrar ou esconder na cena"),
        b.setAttribute("aria-label", "Mostrar ou esconder " + n + " na cena"),
        (b.style.cssText =
          "border:0;background:none;cursor:pointer;font-size:15px;line-height:1;padding:0;margin-right:7px;color:inherit;vertical-align:baseline"),
        sm.insertBefore(b, sm.firstChild),
        b.addEventListener("click", (e) => {
          (e.preventDefault(), e.stopPropagation());
          let fora = ks.every((k) => vn.has(k));
          for (let k of ks) fora ? vn.delete(k) : vn.add(k);
          (Tf(), tc(), __olhos(), Gt(300));
        }));
    }
    __olhos();
  } catch (e) {
    ge("organiza\xE7\xE3o do painel", e);
  }
})();
document.head.insertAdjacentHTML(
  "beforeend",
  "<style>#bibBox{margin:4px 0 10px}#bibBox .bib-h{font-weight:600;margin:12px 0 4px}#bibBox .bib-h small{font-weight:400;opacity:.55;margin-left:6px}#bibBox .bib-ct{width:100%;text-align:left;border:0;background:none;cursor:pointer;padding:5px 0;font:inherit;font-weight:600}#bibBox .bib-ct small{font-weight:400;opacity:.55;margin-left:5px}#bibBox .bib-pac,#bibBox .bib-fo,#bibBox .bib-mr{display:flex;align-items:center;gap:8px;padding:3px 0 3px 12px}#bibBox .bib-fo{padding-left:30px}#bibBox .bib-th{width:24px;height:32px;border-radius:3px;background:#E9E4DA center/cover no-repeat;flex:0 0 auto}#bibBox .bib-pn{border:0;background:none;cursor:pointer;font:inherit;text-align:left;flex:1;padding:0}#bibBox .bib-fn{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#bibBox .bib-n{width:22px;opacity:.45;text-align:right}#bibBox small{opacity:.55;white-space:nowrap}#bibBox .bib-mi{max-height:340px;overflow:auto}</style>",
);
var __ab = new Set(),
  __pab = new Set();
function __th(f) {
  let a = f && f.frente;
  return a ? `background-image:url('${nn(a)}')` : "";
}
function __nomeF(f) {
  return f
    ? f.nome || (f.guia ? "P\xE1gina guia" : f.bolso ? "Bolso" : f.ident ? "Identifica\xE7\xE3o" : "sem nome")
    : "sem nome";
}
function __bib() {
  let host = O("#bibBox");
  if (!host) return;
  let barra = O("#sheetBar"),
    lista = O("#sheetList"),
    acoes = O("#sheetActions");
  try {
    (barra && (barra.hidden = !0), lista && (lista.hidden = !0), acoes && (acoes.hidden = !0));
    let mi = Hn().filter((i) => F.folhas.has(i)),
      cols = new Map();
    for (let p of va()) {
      let c = p.colecao || "Sem cole\xE7\xE3o";
      (cols.has(c) || cols.set(c, []), cols.get(c).push(p));
    }
    let h = ['<div class="bib-h">Biblioteca</div>'];
    for (let [c, ps] of cols) {
      let ab = __ab.has(c);
      h.push(
        `<button type="button" class="bib-ct" data-col="${ye(c)}">${ab ? "▾" : "▸"} ${ye(c)}<small>${ps.length} ${ps.length === 1 ? "pacote" : "pacotes"}</small></button>`,
      );
      if (ab)
        for (let p of ps) {
          let fs = ya(p._id),
            tot = fs.reduce((a, f) => a + Ei(f), 0),
            alvo = +p.alvo || 0,
            pab = __pab.has(p._id);
          h.push(
            `<div class="bib-pac"><span class="bib-th" style="${__th(fs[0])}"></span><button type="button" class="bib-pn" data-pac="${p._id}">${pab ? "▾" : "▸"} ${ye(p.nome || "")}</button><small>${alvo ? tot + " de " + alvo : tot}</small><button type="button" class="btn small" data-addpac="${p._id}">+ fich\xE1rio</button></div>`,
          );
          if (pab)
            for (let f of fs) {
              let no = mi.includes(f._id);
              h.push(
                `<div class="bib-fo"><span class="bib-th" style="${__th(f)}"></span><span class="bib-fn">${ye(__nomeF(f))}</span><button type="button" class="btn small" data-addfo="${f._id}"${no ? " disabled" : ""}>${no ? "j\xE1 est\xE1" : "+"}</button></div>`,
              );
            }
        }
    }
    h.push(
      `<div class="bib-h">Miolo deste fich\xE1rio<small>${mi.length} ${mi.length === 1 ? "folha" : "folhas"}</small></div><div class="bib-mi">`,
    );
    for (let k = 0; k < mi.length; k++) {
      let id = mi[k],
        f = F.folhas.get(id);
      h.push(
        `<div class="bib-mr"><span class="bib-n">${k + 1}</span><span class="bib-th" style="${__th(f)}"></span><span class="bib-fn">${ye(__nomeF(f))}</span><small>\xD7${Ei(f)}</small><button type="button" class="icon-btn" data-miup="${id}" aria-label="Subir">↑</button><button type="button" class="icon-btn" data-midown="${id}" aria-label="Descer">↓</button><button type="button" class="icon-btn" data-mifora="${id}" aria-label="Tirar do fich\xE1rio">✕</button></div>`,
      );
    }
    (h.push(
      '</div><div class="row"><button type="button" class="btn small" data-ins="folha">+ folha</button><button type="button" class="btn small" data-ins="guia">+ guia</button><button type="button" class="btn small" data-ins="bolso">+ bolso</button><button type="button" class="btn small" data-ins="ident">+ identifica\xE7\xE3o</button><button type="button" class="btn small" data-ins="varias">enviar v\xE1rias</button></div>',
    ),
      (host.innerHTML = h.join("")));
  } catch (e) {
    ((host.innerHTML = ""),
      barra && (barra.hidden = !1),
      lista && (lista.hidden = !1),
      acoes && (acoes.hidden = !1),
      ge("biblioteca de folhas", e));
  }
}
O("#bibBox")?.addEventListener("click", async (e) => {
  let t = e.target.closest("button");
  if (t)
    try {
      if (t.dataset.col)
        return (__ab.has(t.dataset.col) ? __ab.delete(t.dataset.col) : __ab.add(t.dataset.col), __bib());
      if (t.dataset.pac)
        return (__pab.has(t.dataset.pac) ? __pab.delete(t.dataset.pac) : __pab.add(t.dataset.pac), __bib());
      if (t.dataset.addpac) {
        let ids = ya(t.dataset.addpac).map((f) => f._id),
          mi = Hn(),
          novos = ids.filter((i) => !mi.includes(i));
        if (!novos.length) return Et("Esse pacote j\xE1 est\xE1 no fich\xE1rio");
        return (
          $o([...mi, ...novos]),
          Et(novos.length + (novos.length === 1 ? " folha adicionada" : " folhas adicionadas"))
        );
      }
      if (t.dataset.addfo) {
        let mi = Hn();
        if (mi.includes(t.dataset.addfo)) return;
        return $o([...mi, t.dataset.addfo]);
      }
      if (t.dataset.mifora) return $o(Hn().filter((i) => i !== t.dataset.mifora));
      if (t.dataset.miup || t.dataset.midown) {
        let id = t.dataset.miup || t.dataset.midown,
          d = t.dataset.miup ? -1 : 1,
          a = Hn().slice(),
          i = a.indexOf(id),
          j = i + d;
        if (i < 0 || j < 0 || j >= a.length) return;
        return (([a[i], a[j]] = [a[j], a[i]]), $o(a));
      }
      if (t.dataset.newpac) {
        let c = t.dataset.newpac,
          alvo = c === "Calend\xE1rios" ? 25 : 20,
          id = await Af("Novo pacote");
        return (
          is(id, { colecao: c, alvo: alvo, montado: !1 }),
          await Qt("pacotes/" + id, { colecao: c, alvo: alvo, montado: !1 }),
          __pab.add(id),
          se(),
          Et("Pacote criado em " + c)
        );
      }
      if (t.dataset.ins) {
        let v = t.dataset.ins;
        if (v === "varias") return O("#multiIn")?.click();
        let f =
            v === "guia"
              ? { guia: "translucido", nome: "P\xE1gina guia" }
              : v === "bolso"
                ? { bolso: !0, itens: [], nome: "Bolso" }
                : v === "ident"
                  ? { ident: "azul", nome: "Identifica\xE7\xE3o" }
                  : {},
          id = await Rf(f);
        return ($o([...Hn(), id]), Et("Adicionado ao fich\xE1rio"));
      }
    } catch (err) {
      ge("biblioteca", err);
    }
});
try {
  Yn = function () {
    try {
      __bib();
    } catch (e) {}
  };
} catch (e) {}
document.head.insertAdjacentHTML(
  "beforeend",
  "<style>#bibBox .bib-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(116px,1fr));gap:8px;padding:4px 0 8px 10px}#bibBox .bib-card{width:100%;border:1px solid rgba(0,0,0,.14);border-radius:6px;padding:7px;display:flex;flex-direction:column;gap:4px;background:none;cursor:pointer;font:inherit;text-align:left}#bibBox .bib-card[aria-pressed=true]{border-color:currentColor;border-width:2px;padding:6px}#bibBox .bib-cth{height:50px;border-radius:4px;background:#E9E4DA center/cover no-repeat}#bibBox .bib-cn{font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#bibBox .bib-plus{position:absolute;top:5px;right:5px;border:0;border-radius:4px;background:rgba(255,255,255,.92);cursor:pointer;font:inherit;line-height:1;padding:3px 7px}#bibBox .bib-ed{border:1px solid rgba(0,0,0,.14);border-radius:6px;padding:9px;margin:0 0 10px 10px}#bibBox .bib-etq{display:flex;align-items:center;gap:8px;margin:8px 0}#bibBox .bib-etqth{width:42px;height:42px;border-radius:4px;background:#E9E4DA center/cover no-repeat;border:1px dashed rgba(0,0,0,.3);flex:0 0 auto;cursor:pointer}</style>",
);
__bib = function () {
  let host = O("#bibBox");
  if (!host) return;
  let barra = O("#sheetBar"),
    lista = O("#sheetList"),
    acoes = O("#sheetActions");
  try {
    (barra && (barra.hidden = !0), lista && (lista.hidden = !0), acoes && (acoes.hidden = !0));
    let mi = Hn().filter((i) => F.folhas.has(i)),
      cols = new Map();
    for (let p of va()) {
      let c = p.colecao || "Sem cole\xE7\xE3o";
      (cols.has(c) || cols.set(c, []), cols.get(c).push(p));
    }
    let h = ['<div class="bib-h">Biblioteca</div>'];
    for (let [c, ps] of cols) {
      let ab = __ab.has(c);
      if (
        (h.push(
          `<button type="button" class="bib-ct" data-col="${ye(c)}">${ab ? "▾" : "▸"} ${ye(c)}<small>${ps.length} ${ps.length === 1 ? "pacote" : "pacotes"}</small></button>`,
        ),
        !ab)
      )
        continue;
      h.push('<div class="bib-grid">');
      for (let p of ps) {
        let fs = ya(p._id),
          tot = fs.reduce((a, f) => a + Ei(f), 0),
          alvo = +p.alvo || 0,
          sel = __pab.has(p._id);
        h.push(
          `<div style="position:relative"><button type="button" class="bib-card" data-pac="${p._id}" aria-pressed="${sel}"><span class="bib-cth" style="${__th(fs[0])}"></span><span class="bib-cn">${ye(p.nome || "")}</span><small>${alvo ? tot + " de " + alvo : tot + " folhas"}</small></button><button type="button" class="bib-plus" data-addpac="${p._id}" title="P\xF4r o pacote inteiro no fich\xE1rio" aria-label="P\xF4r o pacote inteiro no fich\xE1rio">+</button></div>`,
        );
      }
      h.push(
        `</div><div class="row" style="padding:0 0 8px 10px"><button type="button" class="btn small" data-newpac="${ye(c)}">+ pacote</button></div>`,
      );
      for (let p of ps) {
        if (!__pab.has(p._id)) continue;
        let fs = ya(p._id);
        h.push(
          `<div class="bib-ed"><div class="row"><input type="text" class="sel" data-pnome="${p._id}" value="${ye(p.nome || "")}" maxlength="40" aria-label="Nome do pacote"><button type="button" class="btn small" data-addpac="${p._id}">+ fich\xE1rio</button></div><div class="bib-etq"><label class="bib-etqth" style="${p.etiqueta ? `background-image:url('${nn(p.etiqueta)}')` : ""}" title="Enviar a etiqueta deste pacote"><input type="file" accept="image/*" data-etqin="${p._id}" hidden></label><span class="bib-fn">Etiqueta${p.etiqueta ? "" : " (clique para enviar)"}</span>${p.etiqueta ? `<button type="button" class="btn small" data-etqdel="${p._id}">tirar</button>` : ""}</div>`,
        );
        for (let f of fs) {
          let no = mi.includes(f._id);
          h.push(
            `<div class="bib-fo"><span class="bib-th" style="${__th(f)}"></span><span class="bib-fn">${ye(__nomeF(f))}</span><small>\xD7${Ei(f)}</small><button type="button" class="btn small" data-addfo="${f._id}"${no ? " disabled" : ""}>${no ? "j\xE1 est\xE1" : "+"}</button></div>`,
          );
        }
        h.push("</div>");
      }
    }
    h.push(
      `<div class="bib-h">Miolo deste fich\xE1rio<small>${mi.length} ${mi.length === 1 ? "folha" : "folhas"}</small></div><div class="bib-mi">`,
    );
    for (let k = 0; k < mi.length; k++) {
      let id = mi[k],
        f = F.folhas.get(id);
      h.push(
        `<div class="bib-mr"><span class="bib-n">${k + 1}</span><span class="bib-th" style="${__th(f)}"></span><span class="bib-fn">${ye(__nomeF(f))}</span><small>\xD7${Ei(f)}</small><button type="button" class="icon-btn" data-miup="${id}" aria-label="Subir">↑</button><button type="button" class="icon-btn" data-midown="${id}" aria-label="Descer">↓</button><button type="button" class="icon-btn" data-mifora="${id}" aria-label="Tirar do fich\xE1rio">✕</button></div>`,
      );
    }
    (h.push(
      '</div><div class="row"><button type="button" class="btn small" data-ins="folha">+ folha</button><button type="button" class="btn small" data-ins="guia">+ guia</button><button type="button" class="btn small" data-ins="bolso">+ bolso</button><button type="button" class="btn small" data-ins="ident">+ identifica\xE7\xE3o</button><button type="button" class="btn small" data-ins="varias">enviar v\xE1rias</button></div>',
    ),
      (host.innerHTML = h.join("")));
  } catch (e) {
    ((host.innerHTML = ""),
      barra && (barra.hidden = !1),
      lista && (lista.hidden = !1),
      acoes && (acoes.hidden = !1),
      ge("biblioteca de folhas", e),
      (host.innerHTML =
        '<p class="hint" style="color:#c0392b">Biblioteca nova falhou: ' +
        ye(String((e && e.message) || e)) +
        "</p>"));
  }
};
O("#bibBox")?.addEventListener("change", async (e) => {
  let t = e.target;
  try {
    if (t.dataset.etqin && t.files[0]) {
      let id = t.dataset.etqin,
        a = await cr(t.files[0]);
      ((t.value = ""),
        is(id, { etiqueta: a }),
        await Qt("pacotes/" + id, { etiqueta: a }),
        se(),
        Et("Etiqueta aplicada"));
    } else if (t.dataset.pnome) {
      let id = t.dataset.pnome,
        v = t.value.trim() || "Pacote";
      (is(id, { nome: v }), await Qt("pacotes/" + id, { nome: v }), se());
    }
  } catch (err) {
    Et(err?.message || "N\xE3o foi poss\xEDvel enviar");
  }
});
O("#bibBox")?.addEventListener("click", async (e) => {
  let t = e.target.closest("[data-etqdel]");
  if (t) {
    e.preventDefault();
    let id = t.dataset.etqdel;
    (is(id, { etiqueta: null }), await Qt("pacotes/" + id, { etiqueta: null }), se());
  }
});
__bib();
setTimeout(() => {
  try {
    (O("#giroBox")?.remove(),
      O("#animPng") && (O("#animPng").onclick = Lf("anima\xE7\xE3o em PNG", __giroPng)),
      O("#animWebm") && (O("#animWebm").onclick = Lf("anima\xE7\xE3o em v\xEDdeo", __giroWebm)),
      __luzUI());
  } catch (e) {}
}, 80);
O("#expl")?.addEventListener("input", (i) => d0(i.target.value));
O("#explZero")?.addEventListener("click", () => d0(0));
{
  let i = O("#brilho"),
    t = O("#brilhoOut");
  ((i.value = Math.round(To * 100)),
    (t.textContent = i.value + "%"),
    i.addEventListener("input", () => {
      ((To = i.value / 100), (pe.toneMappingExposure = To), (t.textContent = i.value + "%"), Gt(300));
      try {
        localStorage.setItem("somma-brilho", String(To));
      } catch {}
    }));
}
var Og = new Qr(),
  xy = new q(),
  Qd = null;
En.addEventListener("pointerdown", (i) => (Qd = oe.dragging ? null : [i.clientX, i.clientY]));
En.addEventListener("pointerup", (i) => {
  if (!Qd || oe.dragging || Math.hypot(i.clientX - Qd[0], i.clientY - Qd[1]) > 5) return;
  let t = En.getBoundingClientRect();
  if (
    (xy.set(((i.clientX - t.left) / t.width) * 2 - 1, -((i.clientY - t.top) / t.height) * 2 + 1),
    Og.setFromCamera(xy, Vt),
    Un)
  ) {
    for (let r of Og.intersectObjects(sn.children, !0)) {
      let a = r.object;
      for (; a && a.parent !== sn;) a = a.parent;
      if (a?.userData.compId) return _a(a.userData.compId);
    }
    return _a(null);
  }
  let e = (r) => {
      let a = r.object;
      for (; a && !a.userData.sheet;) a = a.parent;
      return a?.userData.sheet;
    },
    n = Og.intersectObjects(Fl.children, !0).find((r) => {
      let a = e(r);
      return a && !BC(a);
    });
  if (!n || yt.T > 0.5) return;
  let s = e(n);
  if (s) {
    if (n.object.name === "Aba" || (s.aba && s.p > 0.98 && s.abaP < 0.5 && zC(s, n.point))) return kC(s);
    s.p > 0.5 ? Zn(yt.spread - 1) : Zn(yt.spread + 1);
  }
});
function zC(i, t) {
  return i.mesh.worldToLocal(t.clone()).z < -st.page.h / 2 + sr;
}
function kC(i) {
  if (i.p < 0.98) {
    Et("Vire esta folha para abrir a aba: ela fica dobrada atr\xE1s da folha, no verso.");
    return;
  }
  if (yt.T > 0.2) {
    Et("Abra o fich\xE1rio para mexer na aba.");
    return;
  }
  i.abaTarget = i.abaTarget > 0.5 ? 0 : 1;
}
function p0() {
  let i = yt.sheets,
    t = i.length - 2,
    e = yt.spread,
    n = (s) => {
      let r = i[s]?.folha,
        a = (r?.nome || "").trim(),
        o = i[s]?.ncop > 1 ? ` <span class="cop">c\xF3pia ${i[s].copia + 1}/${i[s].ncop}</span>` : "";
      return (a ? `${s} \xB7 ${ye(a)}` : `Folha ${s}`) + o;
    };
  ((O("#lblL").innerHTML = e === 0 ? "<b>Guarda</b> da capa" : `${n(e)} \xB7 <b>verso</b>`),
    (O("#lblR").innerHTML = e === t ? "<b>Guarda</b> da contracapa" : `${n(e + 1)} \xB7 <b>frente</b>`),
    (O("#prev").disabled = e <= 0),
    (O("#next").disabled = e >= t));
}
var vy;
function Et(i) {
  let t = O("#toast");
  ((t.textContent = i),
    t.classList.add("show"),
    clearTimeout(vy),
    (vy = setTimeout(() => t.classList.remove("show"), 2600)));
}
function Jn() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}
async function HC() {
  if (window.__SOMMA_STANDALONE__) return !1;
  let i = Date.now() + 2e3;
  for (; !window.claude?.use && Date.now() < i;) await new Promise((t) => setTimeout(t, 50));
  return !!window.claude?.use;
}
async function VC() {
  if (await HC())
    try {
      [Ce, Bi, Gg] = await Promise.all([claude.use("db"), claude.use("assets"), claude.use("downloads")]);
    } catch {
      Ce = null;
    }
  if (!Ce) {
    // Sem o banco do artefato: ou a página roda como site estático, e aí os
    // dados estão em dados.json ao lado dela, ou não há dados nenhum.
    let proprio = !1;
    if (!ii)
      try {
        let r = await fetch("dados.json", { cache: "no-cache" });
        r.ok && ((ii = await r.json()), (proprio = !0));
      } catch {}
    (Pg()
      ? Al(
          "ok",
          proprio || window.__SOMMA_STANDALONE__
            ? "Experimente \xE0 vontade: o que voc\xEA mudar fica s\xF3 nesta tela"
            : "Montagem publicada (s\xF3 visualiza\xE7\xE3o; o que voc\xEA mudar fica s\xF3 nesta tela)",
        )
      : Al("temp", "Modo de teste: as altera\xE7\xF5es n\xE3o ficam salvas aqui"),
      Io());
    return;
  }
  Ly = !0;
  let t = setTimeout(() => {
      (!F.loaded.kits && !F.loaded.folhas && Pg(),
        Al("temp", "Os dados salvos demoraram a responder. Mostrando a montagem publicada."),
        Io());
    }, 1e4),
    e = () => {
      F.loaded.kits &&
        F.loaded.folhas &&
        F.loaded.config &&
        (clearTimeout(t), Al("ok", "Salvo neste artifact"), Io(), e2(), by());
    },
    n = (s) => {
      (clearTimeout(t),
        !F.loaded.kits && !F.loaded.folhas && Pg(),
        Al(
          "temp",
          "N\xE3o consegui ler os dados salvos (" +
            (s?.code || "erro") +
            "). Mostrando a montagem publicada.",
        ),
        Io());
    };
  (Ce.collection("kits").onSnapshot((s) => {
    ((F.kits = new Map(s.docs.map((r) => [r.id, { ...r.data(), _id: r.id }]))),
      (F.loaded.kits = !0),
      se("kits"),
      e());
  }, n),
    Ce.collection("folhas").onSnapshot((s) => {
      ((F.folhas = WC(new Map(s.docs.map((r) => [r.id, { ...r.data(), _id: r.id }])))),
        (F.loaded.folhas = !0),
        XC(),
        e());
    }, n),
    Ce.collection("chaveiros").onSnapshot(
      (s) => {
        ((F.chaveiros = new Map(s.docs.map((r) => [r.id, { ...r.data(), _id: r.id }]))), se("chaveiros"));
      },
      (s) => ge("lista de chaveiros", s),
    ),
    Ce.collection("argolas").onSnapshot(
      (s) => {
        ((F.argolas = new Map(s.docs.map((r) => [r.id, { ...r.data(), _id: r.id }]))), se("argolas"));
      },
      (s) => ge("lista de argolas", s),
    ),
    Ce.collection("pacotes").onSnapshot(
      (s) => {
        ((F.pacotes = GC(new Map(s.docs.map((r) => [r.id, { ...r.data(), _id: r.id }])))),
          (F.loaded.pacotes = !0),
          se("pacotes"),
          by());
      },
      (s) => ge("lista de pacotes", s),
    ),
    Ce.collection("combos").onSnapshot(
      (s) => {
        ((F.combos = new Map(s.docs.map((r) => [r.id, { ...r.data(), _id: r.id }]))), an());
      },
      (s) => ge("lista de combina\xE7\xF5es", s),
    ),
    Ce.collection("cenas").onSnapshot(
      (s) => {
        ((F.cenas = new Map(s.docs.map((r) => [r.id, { ...r.data(), _id: r.id }]))), zi());
      },
      (s) => ge("lista de cenas", s),
    ),
    Ce.doc("composicao/atual").onSnapshot(
      (s) => {
        if (!s.exists) return;
        let r = s.data();
        ((x0 = !!r.ligada), Jl(r.itens));
      },
      (s) => ge("composi\xE7\xE3o", s),
    ),
    Ce.doc("config/atual").onSnapshot((s) => {
      if (s.exists) {
        let r = s.data();
        (Object.assign(F.config, { ...Ps, ...r }),
          Eo &&
            (performance.now() - Eo.t > 1e4 || (Array.isArray(r.miolo) && r.miolo.join() === Eo.ids.join())
              ? (Eo = null)
              : (F.config.miolo = Eo.ids)));
      }
      ((F.loaded.config = !0), se("config"), e());
    }, n));
}
function Al(i, t) {
  let e = O("#status");
  ((e.className = "status " + i), (e.textContent = t));
}
var yy = !1;
function Io() {
  if (yy) return;
  ((yy = !0), setTimeout(() => O("#loading").classList.add("done"), 150));
  let i = x0;
  try {
    localStorage.getItem("somma-comp-on") && (i = !0);
  } catch {}
  i && Pe.length && M0(!0);
}
var df = { sheets: "", config: "" };
function bM() {
  let i = Is();
  return JSON.stringify([
    i._id,
    i.capaFora,
    i.capaGuarda,
    i.contraGuarda,
    i.contraFora,
    Xo().map((t) => [
      t._id,
      t.frente,
      t.verso,
      !!t.aba,
      t.guia || "",
      t.ident || "",
      !!t.bolso,
      (t.itens || []).join(","),
      Ei(t),
    ]),
  ]);
}
var da = new Map(),
  Lo = new Map();
function is(i, t, e = !1) {
  let n = Lo.get(i) || { fields: {}, t: 0 };
  (Object.assign(n.fields, t), (n.t = performance.now()), e && (n.del = !0), Lo.set(i, n));
  let s = F.pacotes.get(i);
  (s && Object.assign(s, t), e && F.pacotes.delete(i));
}
function GC(i) {
  let t = performance.now();
  for (let [e, n] of Lo) {
    if (t - n.t > 2e4) {
      Lo.delete(e);
      continue;
    }
    if (n.del) {
      i.has(e) ? i.delete(e) : Lo.delete(e);
      continue;
    }
    let s = i.get(e);
    if (s) {
      for (let r of Object.keys(n.fields)) s[r] === n.fields[r] ? delete n.fields[r] : (s[r] = n.fields[r]);
      Object.keys(n.fields).length || Lo.delete(e);
    }
  }
  return i;
}
function rn(i, t, e = !1) {
  let n = da.get(i) || { fields: {}, t: 0 };
  (Object.assign(n.fields, t), (n.t = performance.now()), e && (n.novo = !0), da.set(i, n));
  let s = F.folhas.get(i);
  s ? Object.assign(s, t) : F.folhas.set(i, { ...t, _id: i });
}
function SM(i) {
  (da.set(i, { fields: {}, del: !0, t: performance.now() }), F.folhas.delete(i));
}
function WC(i) {
  let t = performance.now();
  for (let [e, n] of da) {
    if (t - n.t > 2e4) {
      da.delete(e);
      continue;
    }
    if (n.del) {
      i.has(e) ? i.delete(e) : da.delete(e);
      continue;
    }
    let s = i.get(e);
    if (!s) {
      n.novo && i.set(e, { ...n.fields, _id: e });
      continue;
    }
    for (let r of Object.keys(n.fields)) s[r] === n.fields[r] ? delete n.fields[r] : (s[r] = n.fields[r]);
    Object.keys(n.fields).length || da.delete(e);
  }
  return i;
}
var Bg = 0;
function XC() {
  Bg ||
    (Bg = requestAnimationFrame(() => {
      ((Bg = 0), se());
    }));
}
function se() {
  if (ar) {
    Jg = !0;
    return;
  }
  Gt(1500);
  try {
    $C();
  } catch (i) {
    ge("atualiza\xE7\xE3o dos dados", i);
  }
}
function $C() {
  Jo();
  let i = bM();
  (i !== df.sheets && ((df.sheets = i), u0()), Pf(), Cf());
}
async function Qt(i, t, e = !0) {
  if (Ce)
    try {
      e
        ? await Ce.doc(i)
            .update(t)
            .catch(async (n) => {
              if (n?.code === "invalid_argument" || /not.?found|exist/i.test(n?.message || ""))
                await Ce.doc(i).set(t);
              else throw n;
            })
        : await Ce.doc(i).set(t);
    } catch (n) {
      Et("N\xE3o salvou: " + (n?.message || n?.code || "erro"));
    }
}
async function hr(i) {
  if (Ce)
    try {
      await Ce.doc(i).delete();
    } catch (t) {
      Et("N\xE3o excluiu: " + (t?.message || "erro"));
    }
}
var My,
  Eo = null;
function Ot(i, t = !1) {
  (Array.isArray(i.miolo) && (Eo = { ids: [...i.miolo], t: performance.now() }),
    Object.assign(F.config, i),
    Pf(),
    Cf(),
    clearTimeout(My));
  let e = () =>
    Ce &&
    Ce.doc("config/atual")
      .set({ ...F.config })
      .catch((n) => Et("N\xE3o salvou: " + (n?.message || "erro")));
  t ? e() : (My = setTimeout(e, 450));
}
async function qC(i) {
  if (!i.type.startsWith("image/")) throw new Error("Envie uma imagem (PNG ou JPG).");
  let t = URL.createObjectURL(i);
  try {
    let e = await s0(t),
      n = Math.max(e.naturalWidth, e.naturalHeight);
    if (i.size <= 9e6 && n <= 4200) return i;
    let s = Math.min(1, 3600 / n),
      r = document.createElement("canvas");
    ((r.width = Math.round(e.naturalWidth * s)), (r.height = Math.round(e.naturalHeight * s)));
    let a = r.getContext("2d");
    ((a.imageSmoothingQuality = "high"), a.drawImage(e, 0, 0, r.width, r.height));
    let o = i.type === "image/png";
    return await new Promise((c) => r.toBlob(c, o ? "image/png" : "image/jpeg", 0.92));
  } finally {
    URL.revokeObjectURL(t);
  }
}
async function cr(i) {
  let t = await qC(i);
  if (Bi) return (await Bi.upload(t)).id;
  let e = "local:" + Jn();
  return (gf.set(e, URL.createObjectURL(t)), e);
}
async function YC() {
  let i = Is();
  return i.ex ? await wM("Kit 1") : i;
}
async function wM(i) {
  let t = Jn(),
    e = {
      nome: i || `Kit ${F.kits.size + 1}`,
      capaFora: null,
      capaGuarda: null,
      contraGuarda: null,
      contraFora: null,
      criadoEm: new Date().toISOString(),
    };
  return (
    F.kits.set(t, { ...e, _id: t }),
    (F.config.kit = t),
    se(),
    Ce && (await Qt("kits/" + t, e, !1), Ot({ kit: t }, !0)),
    Et("Kit criado"),
    F.kits.get(t)
  );
}
async function EM(i, t, e) {
  e?.classList.add("loading");
  try {
    let n = await YC(),
      s = await cr(t),
      r = F.kits.get(n._id);
    ((r[i] = s), se(), await Qt("kits/" + n._id, { [i]: s }), Et("Imagem aplicada"));
  } catch (n) {
    Et(n.message || "N\xE3o foi poss\xEDvel enviar");
  } finally {
    e?.classList.remove("loading");
  }
}
async function ZC(i) {
  let t = Is();
  t.ex || ((F.kits.get(t._id)[i] = null), se(), await Qt("kits/" + t._id, { [i]: null }));
}
var ga = null;
async function jC() {
  let i = Is();
  if (!i.ex) {
    if (ga !== i._id) {
      ((ga = i._id), Cf());
      return;
    }
    ((ga = null),
      F.kits.delete(i._id),
      (F.config.kit = null),
      se(),
      await hr("kits/" + i._id),
      Ot({ kit: null }, !0),
      Et("Kit exclu\xEDdo"));
  }
}
async function Af(i) {
  let t = Jn(),
    e = {
      nome: i || "Novo pacote",
      montado: !0,
      cor: Qv[F.pacotes.size % Qv.length],
      ordem: (va().at(-1)?.ordem ?? 0) + 1,
      criadoEm: new Date().toISOString(),
    };
  return (F.pacotes.set(t, { ...e, _id: t }), is(t, e), se(), Ce && (await Qt("pacotes/" + t, e, !1)), t);
}
function KC(i, t) {
  F.folhas.get(i) && (rn(i, { pacote: t || null }), se(), Qt("folhas/" + i, { pacote: t || null }));
}
function JC(i, t) {
  let e = F.pacotes.get(i);
  if (!e) return;
  let n = ya(i).map((r) => r._id),
    s = Hn();
  if (t) {
    let r = n.filter((a) => !s.includes(a));
    ($o([...s, ...r]),
      Et(
        `${r.length} ${r.length === 1 ? "folha" : "folhas"} de "${e.nome}" no fim do fich\xE1rio. Em Fich\xE1rio voc\xEA reordena e intercala.`,
      ));
  } else ($o(s.filter((r) => !n.includes(r))), Et(`As folhas de "${e.nome}" sa\xEDram do fich\xE1rio`));
}
function QC(i) {
  F.folhas.has(i) && (Hn().includes(i) ? Gy(i) : o0(i));
}
async function t2(i) {
  let t = F.pacotes.get(i);
  if (!t) return;
  let e = ya(i),
    n = Jn(),
    s = {
      nome: ((t.nome || "Pacote") + " (c\xF3pia)").slice(0, 40),
      montado: !1,
      ordem: (va().at(-1)?.ordem ?? 0) + 1,
      criadoEm: new Date().toISOString(),
    };
  (F.pacotes.set(n, { ...s, _id: n }), is(n, s), se(), Ce && (await Qt("pacotes/" + n, s, !1)));
  for (let r of e) {
    let a = { ...r };
    (delete a._id, delete a.criadoEm, await Rf({ ...a, pacote: n, fora: !1, ordem: m0() }));
  }
  Et(
    `Pacote duplicado com ${e.length} ${e.length === 1 ? "folha" : "folhas"}. A c\xF3pia nasce desligada do fich\xE1rio.`,
  );
}
function by() {
  if (!Ce || Array.isArray(F.config.miolo) || tf) return;
  let i = F.loaded;
  !i.folhas || !i.config || !i.pacotes || !(F.config.migPacotes >= 2) || Ot({ miolo: Hn() }, !0);
}
var tf = !1;
async function e2() {
  if (tf || !Ce || F.config.migPacotes >= 2 || !F.loaded.folhas || !F.loaded.config) return;
  tf = !0;
  let t = [...F.folhas.values()].filter((e) => !e.pacote || !F.pacotes.has(e.pacote));
  try {
    if (t.length) {
      let e = t.some((r) => !r.fora),
        n = await Af("Minhas folhas");
      F.pacotes.get(n) && (is(n, { montado: e }), await Qt("pacotes/" + n, { montado: e }));
      for (let r of t) (rn(r._id, { pacote: n }), await Qt("folhas/" + r._id, { pacote: n }));
    }
    for (let e of [...F.pacotes.values()]) {
      let n = ya(e._id);
      if (e.montado === void 0) {
        let s = n.some((r) => !r.fora);
        (is(e._id, { montado: s }), await Qt("pacotes/" + e._id, { montado: s }));
      }
      if (!e.montado)
        for (let s of n) s.fora && (rn(s._id, { fora: !1 }), await Qt("folhas/" + s._id, { fora: !1 }));
    }
    (await Ot({ migPacotes: 2 }, !0), se());
  } catch (e) {
    ge("organizar os pacotes", e);
  } finally {
    tf = !1;
  }
}
async function TM() {
  let i = va();
  return i.length ? i[i.length - 1]._id : await Af("Minhas folhas");
}
async function Wd(i = {}) {
  let t = await TM(),
    e = await Rf({ ...i, pacote: t });
  return (o0(e), { id: e, nome: F.pacotes.get(t)?.nome || "" });
}
function Sy(i, t) {
  let e = va();
  e.forEach((l, h) => {
    l.ordem !== h + 1 && (is(l._id, { ordem: h + 1 }), Qt("pacotes/" + l._id, { ordem: h + 1 }));
  });
  let n = e.findIndex((l) => l._id === i),
    s = n + t;
  if (n < 0 || s < 0 || s >= e.length) return;
  let r = e[n],
    a = e[s],
    o = r.ordem,
    c = a.ordem;
  (is(r._id, { ordem: c }),
    is(a._id, { ordem: o }),
    se(),
    Qt("pacotes/" + r._id, { ordem: c }),
    Qt("pacotes/" + a._id, { ordem: o }));
}
async function n2() {
  let i = lr().filter((e) => !e.pacote || !F.pacotes.has(e.pacote));
  if (!i.length) return;
  let t = await Af("Avulsas");
  for (let e of i) (rn(e._id, { pacote: t }), Qt("folhas/" + e._id, { pacote: t }));
  (se(),
    Et(
      `${i.length} ${i.length === 1 ? "folha foi" : "folhas foram"} para o pacote "Avulsas". Renomeie como quiser.`,
    ));
}
async function i2(i, t) {
  let e = F.pacotes.get(i);
  !e || e.nome === t || (is(i, { nome: t }), se(), await Qt("pacotes/" + i, { nome: t }));
}
async function s2(i) {
  if (ko !== i) return ((ko = i), Yn());
  ko = null;
  let t = ya(i);
  for (let e of t) rn(e._id, { pacote: null });
  (is(i, {}, !0),
    se(),
    await Promise.all([...t.map((e) => Qt("folhas/" + e._id, { pacote: null })), hr("pacotes/" + i)]),
    Et("Pacote desfeito. As folhas continuam na lista."));
}
var ko = null;
function m0() {
  let i = lr();
  return i.length ? (i[i.length - 1].ordem ?? i.length) + 1 : 1;
}
async function Rf(i = {}) {
  let t = Jn(),
    e = { frente: null, verso: null, ordem: m0(), criadoEm: new Date().toISOString(), ...i };
  return (rn(t, e, !0), se(), Ce && (await Qt("folhas/" + t, e, !1)), t);
}
async function r2(i, t, e) {
  if ((i.itens || []).length >= No) return Et(`O bolso comporta ate ${No} itens.`);
  e?.classList.add("loading");
  try {
    let n = await cr(t),
      s = [...(i.itens || []), n];
    (rn(i._id, { itens: s }), se(), await Qt("folhas/" + i._id, { itens: s }));
  } catch (n) {
    Et(n.message || "Nao foi possivel enviar");
  } finally {
    e?.classList.remove("loading");
  }
}
async function AM(i, t, e, n) {
  n?.classList.add("loading");
  try {
    let s = await cr(e);
    (rn(i, { [t]: s }), se(), await Qt("folhas/" + i, { [t]: s }));
  } catch (s) {
    Et(s.message || "N\xE3o foi poss\xEDvel enviar");
  } finally {
    n?.classList.remove("loading");
  }
}
async function a2(i, t) {
  (rn(i, { [t]: null }), se(), await Qt("folhas/" + i, { [t]: null }));
}
function wy(i, t) {
  let e = lr(),
    n = e.findIndex((r) => r._id === i),
    s = n + t;
  n < 0 || s < 0 || s >= e.length || RM(i, s);
}
function RM(i, t) {
  let e = lr(),
    n = e.findIndex((p) => p._id === i);
  if (n < 0) return;
  let s = e.filter((p) => p._id !== i);
  if (((t = Qe(t, 0, s.length)), t === n)) return;
  let r = s[t - 1] || s[t] || null,
    a = F.folhas.get(i)?.pacote || null,
    o = r ? r.pacote || null : a,
    c = a !== o,
    l = s[t - 1]?.ordem,
    h = s[t]?.ordem,
    u;
  if (
    (l == null && h == null ? (u = 1) : l == null ? (u = h - 1) : h == null ? (u = l + 1) : (u = (l + h) / 2),
    (l == null || u > l + 1e-6) && (h == null || u < h - 1e-6) && !o2(s))
  ) {
    let p = c ? { ordem: u, pacote: o } : { ordem: u };
    (rn(i, p), se(), Qt("folhas/" + i, p));
    return;
  }
  (c && (rn(i, { pacote: o }), Qt("folhas/" + i, { pacote: o })), s.splice(t, 0, e[n]));
  let f = [];
  (s.forEach((p, _) => {
    p.ordem !== _ + 1 && (rn(p._id, { ordem: _ + 1 }), f.push(p._id));
  }),
    se(),
    Promise.all(f.map((p) => Qt("folhas/" + p, { ordem: F.folhas.get(p).ordem }))));
}
function o2(i) {
  for (let t = 1; t < i.length; t++) if (!((i[t].ordem ?? 0) > (i[t - 1].ordem ?? 0))) return !0;
  return !1;
}
function c2(i) {
  let t = lr(),
    e = t.findIndex((a) => a._id === i),
    n = t[e];
  if (!n) return;
  let s = Jn(),
    r = {
      frente: n.frente ?? null,
      verso: n.verso ?? null,
      aba: !!n.aba,
      ordem: (n.ordem ?? e + 1) + 0.001,
      criadoEm: new Date().toISOString(),
    };
  (n.nome && (r.nome = n.nome),
    rn(s, r, !0),
    se(),
    Ce && Qt("folhas/" + s, r, !1),
    RM(s, e + 1),
    Et("Folha duplicada. Para ver a mesma folha v\xE1rias vezes, use \u201CC\xF3pias\u201D."));
}
function CM(i, t) {
  let e = F.folhas.get(i);
  e &&
    ((t = Qe(Math.round(t) || 1, 1, zl)),
    t !== Ei(e) && (rn(i, { copias: t }), se(), Qt("folhas/" + i, { copias: t })));
}
function PM() {
  let i = Xo(),
    t = [],
    e = null,
    n = (s, r) => s.frente === r.frente && s.verso === r.verso && !!s.aba == !!r.aba && (s.frente || s.verso);
  for (let s of i) e && n(e[0], s) ? e.push(s) : ((e = [s]), t.push(e));
  return t.filter((s) => s.length > 1);
}
function l2() {
  let i = PM(),
    t = 0;
  for (let e of i) {
    let n = e[0],
      s = Qe(
        e.reduce((o, c) => o + Ei(c), 0),
        1,
        zl,
      ),
      r = e.map((o) => (o.nome || "").trim()).find(Boolean),
      a = { copias: s };
    (r && !n.nome && (a.nome = r), rn(n._id, a), Qt("folhas/" + n._id, a));
    for (let o of e.slice(1)) (SM(o._id), hr("folhas/" + o._id), t++);
  }
  (se(), Et(`${t} ${t === 1 ? "folha repetida virou c\xF3pia" : "folhas repetidas viraram c\xF3pias"}`));
}
var Ts = null,
  wi = null;
async function h2(i) {
  if (Ts !== i) {
    ((Ts = i), Yn());
    return;
  }
  ((Ts = null), SM(i), se(), await hr("folhas/" + i), Et("Folha exclu\xEDda"));
}
async function Ey(i, t) {
  if (
    ((i = [...i]
      .filter((n) => n.type.startsWith("image/"))
      .sort((n, s) => n.name.localeCompare(s.name, void 0, { numeric: !0 }))),
    !i.length)
  )
    return;
  Et(`Enviando ${i.length} imagens\u2026`);
  let e = m0();
  for (let n = 0; n < i.length; n += 2)
    try {
      let s = await cr(i[n]),
        r = i[n + 1] ? await cr(i[n + 1]) : null;
      await Rf({ frente: s, verso: r, ordem: e++, pacote: t || null });
    } catch (s) {
      Et(s.message || "Falhou uma das imagens");
    }
  Et(`${Math.ceil(i.length / 2)} folhas adicionadas${t ? " ao pacote" : ""}`);
}
var u2 = [
  ["capaFora", "Capa \xB7 fora"],
  ["capaGuarda", "Capa \xB7 guarda"],
  ["contraGuarda", "Contracapa \xB7 guarda"],
  ["contraFora", "Contracapa \xB7 fora"],
];
function Ty(i, t) {
  return i.ex ? Rl(t).thumb : i[t] ? nn(i[t]) : "";
}
function ye(i) {
  return String(i ?? "").replace(
    /[&<>"]/g,
    (t) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[t],
  );
}
function Cf() {
  (g0(), Yn(), f2(), vM());
}
function g0() {
  let i = Is(),
    t = F.kits.size
      ? [...F.kits.values()].sort((n, s) => (n.criadoEm || "").localeCompare(s.criadoEm || ""))
      : [Hy];
  O("#kitList").innerHTML = t
    .map(
      (n) => `
    <button class="kit" data-kit="${n._id}" aria-pressed="${n._id === i._id}">
      <span class="th" style="background-image:url('${Ty(n, "capaFora")}')"></span>
      <span class="nm">${ye(n.nome || "Sem nome")}</span>
      <span class="tag">${n.ex ? "exemplo" : n._id === i._id ? "em uso" : ""}</span>
    </button>`,
    )
    .join("");
  let e = O("#kitEdit");
  ((e.innerHTML = `<div class="kit-edit">
    ${i.ex ? '<p class="hint">Este kit \xE9 s\xF3 um exemplo. Envie uma imagem em qualquer espa\xE7o para criar o seu kit.</p>' : `<input type="text" id="kitName" value="${ye(i.nome)}" aria-label="Nome do kit">`}
    <div class="slots">${u2
      .map(([n, s]) => {
        let r = Ty(i, n);
        return `<div class="slot"><span class="cap">${s}<small data-mode="${n}"></small></span>
        <label class="drop ${r ? "has" : ""}" data-slot="${n}" style="${r ? `background-image:url('${r}')` : ""}">
          <span class="ph">Enviar imagem</span><input type="file" accept="image/*" data-slot-in="${n}" aria-label="Enviar ${s}">
          ${i.ex ? "" : `<button class="x" type="button" data-clear-slot="${n}" aria-label="Remover ${s}">\u2715</button>`}<span class="busy">Enviando\u2026</span>
        </label></div>`;
      })
      .join("")}</div>
    ${i.ex ? "" : `<div class="row"><button class="btn danger" id="delKit">${ga === i._id ? "Confirmar exclus\xE3o" : "Excluir kit"}</button>${ga === i._id ? '<button class="btn" id="cancelDel">Cancelar</button>' : ""}</div>`}
  </div>`),
    IM());
}
function IM() {
  let i = Is();
  i.ex ||
    document.querySelectorAll("[data-mode]").forEach((t) => {
      let e = i[t.dataset.mode],
        n = e && n0.get(e + "@c");
      ((t.textContent =
        n === "sangria" ? "com sangria" : n === "ajustado" ? "propor\xE7\xE3o diferente" : ""),
        (t.title =
          n === "ajustado"
            ? "A imagem n\xE3o tem a propor\xE7\xE3o de 145 \xD7 200 mm. Ela foi recortada pelo centro."
            : ""));
    });
}
var Ho = "detalhes";
try {
  Ho = localStorage.getItem("somma-folhas-modo") || "detalhes";
} catch {}
var Xe = null,
  ff = null;
document.addEventListener("focusin", (i) => {
  i.target.closest?.("[data-drag]") || (ff = null);
});
function Yn() {
  if (Xe) return;
  let i = O("#sheetList"),
    t = Wy(),
    e = yt.sheets.length - 2,
    n = F.folhas.size,
    s = Xo().length;
  O("#sheetMeta").textContent = t
    ? "140 \xD7 195 mm"
    : `${s} no fich\xE1rio${s !== e ? ` (${e} com c\xF3pias)` : ""} \xB7 ${n} na biblioteca`;
  let r = O("#sheetBar");
  if (t) {
    ((r.innerHTML = ""),
      (i.innerHTML =
        '<div class="example-note">Mostrando 4 folhas de exemplo: pautado 6,5 mm, pontilhado 4,45 mm, quadriculado 5 mm e uma folha com aba de 45 mm (vire at\xE9 ela e clique na aba). Ao adicionar sua primeira folha, os exemplos saem.</div>'));
    return;
  }
  let a = PM(),
    o = a.reduce((R, U) => R + U.length - 1, 0);
  r.innerHTML = `<div class="seg sheet-seg" role="group" aria-label="Modo da lista">
      <button type="button" data-sheet-mode="detalhes" aria-pressed="${Ho === "detalhes"}" title="Biblioteca: envie e edite as folhas por pacote">Pacotes</button>
      <button type="button" data-sheet-mode="organizar" aria-pressed="${Ho === "organizar"}" title="A ordem do fich\xE1rio: arraste para intercalar folhas de qualquer pacote">Fich\xE1rio</button></div>
    <button type="button" class="btn small" id="addPacote" title="Agrupar folhas num pacote">+ Pacote</button>
    ${o ? `<button type="button" class="btn small" id="mergeDup" title="Folhas iguais em sequ\xEAncia viram uma folha s\xF3, com o n\xFAmero de c\xF3pias">Juntar ${o} ${o === 1 ? "repetida" : "repetidas"} em c\xF3pias</button>` : ""}`;
  let c = yt.spread,
    l = Vy(),
    h = lr(),
    u = h.length,
    d = (R, U) => `<span class="cop-ctl" title="Quantas vezes esta folha entra no fich\xE1rio">
      <button type="button" class="icon-btn" data-cop-inc="${R._id}" data-d="-1" ${Ei(R) <= 1 ? "disabled" : ""} aria-label="Menos uma c\xF3pia da folha ${U}">\u2212</button>
      <input type="number" min="1" max="${zl}" value="${Ei(R)}" data-cop="${R._id}" aria-label="C\xF3pias da folha ${U}">
      <button type="button" class="icon-btn" data-cop-inc="${R._id}" data-d="1" ${Ei(R) >= zl ? "disabled" : ""} aria-label="Mais uma c\xF3pia da folha ${U}">+</button></span>`,
    f = (R) => {
      let U = l.get(R._id);
      return U ? (U[0] === U[1] ? `${U[0]}` : `${U[0]}\u2013${U[1]}`) : "fora";
    },
    p = (R) => {
      let U = l.get(R._id);
      return U ? (c >= U[0] && c <= U[1]) || (c + 1 >= U[0] && c + 1 <= U[1]) : !1;
    },
    _ = (R) => {
      let U = l.get(R._id);
      return U
        ? `<button class="goto" data-goto="${U[0]}">${p(R) ? "aberta" : "abrir"}</button>`
        : '<span class="goto fora">fora</span>';
    },
    g = [...F.combos.values()].sort((R, U) => (R.criadoEm || "").localeCompare(U.criadoEm || "")),
    m = (R) => {
      let U = Zl(R);
      if (!U) return "salvo antes dos pacotes, n\xE3o guarda o miolo";
      let N = U.map((V) => F.folhas.get(V)).filter(Boolean),
        H = [...new Set(N.map((V) => F.pacotes.get(V.pacote)?.nome).filter(Boolean))];
      return `${N.length} ${N.length === 1 ? "folha" : "folhas"}${H.length ? " \xB7 " + H.join(" + ") : ""}`;
    };
  O("#fichList").innerHTML = g.length
    ? g
        .map(
          (R) => `<div class="cena-row">
      <span class="comp-nome">${ye(R.nome)}<small>${ye(m(R))}</small></span>
      <button type="button" class="btn small" data-fic-usar="${R._id}">aplicar</button>
      <button type="button" class="btn small" data-fic-upd="${R._id}">atualizar</button>
      <button type="button" class="btn small danger" data-delcombo="${R._id}">excluir</button>
    </div>`,
        )
        .join("")
    : '<p class="hint">Escolha as folhas na aba Pacotes, ordene e intercale na aba Fich\xE1rio e salve. Cada fich\xE1rio salvo guarda as capas, a argola e <b>a lista exata de folhas, na ordem</b>. \xC9 isso que vira op\xE7\xE3o pronta no site.</p>';
  let x = (R, U) =>
      R.ident
        ? nn(Ll(R.ident, U === "frente" ? "frente" : "verso"))
        : R.guia
          ? nn(jd(R.guia))
          : R.bolso
            ? (R.itens || [])[0]
              ? nn(R.itens[0])
              : ""
            : R[U]
              ? nn(R[U])
              : "",
    v = (R) =>
      (R.nome || "").trim() ||
      (R.guia ? "P\xE1gina guia" : R.ident ? "Identifica\xE7\xE3o" : R.bolso ? "Bolso" : ""),
    y = va(),
    E = new Set(Hn()),
    w = (R) =>
      `<label class="check" title="P\xF5e esta folha no fim do fich\xE1rio (a ordem voc\xEA ajusta em Fich\xE1rio)"><input type="checkbox" data-mont="${R._id}" ${E.has(R._id) ? "checked" : ""}> No fich\xE1rio</label>`,
    T = (R) =>
      y.length
        ? `<label class="pac-sel">Pacote <select data-pac-of="${R._id}"><option value="">sem pacote</option>${y.map((U) => `<option value="${U._id}" ${R.pacote === U._id ? "selected" : ""}>${ye(U.nome)}</option>`).join("")}</select></label>`
        : "",
    C = (R, U) => `<div class="sheet-opts">
      <label class="check aba-check"><input type="checkbox" data-aba="${R._id}" ${R.aba ? "checked" : ""}> Com aba (${sr} mm, dobra para tr\xE1s)</label>
      ${w(R)}${T(R)}<span class="cop-l">C\xF3pias ${d(R, U)}</span></div>`;
  if (Ho === "organizar") {
    let R = Xo(),
      U;
    ((i.innerHTML =
      `<p class="hint org-hint">A ordem do fich\xE1rio, com folhas de qualquer pacote. Arraste pela al\xE7a <b>\u283F</b> (ou use as setas do teclado nela) e tire com <b>\u2715</b>. Para p\xF4r folhas, use a aba Pacotes.${h.length > R.length ? ` ${h.length - R.length} ${h.length - R.length === 1 ? "folha est\xE1" : "folhas est\xE3o"} na biblioteca, fora do fich\xE1rio.` : ""}</p>` +
      (R.length
        ? ""
        : '<p class="hint">O fich\xE1rio est\xE1 vazio. Na aba Pacotes, marque \u201Cno fich\xE1rio\u201D no pacote ou na folha.</p>') +
      R.map((N, H) => {
        let V = H + 1,
          Z = (K) =>
            N.ident
              ? `style="background-image:url('${nn(Ll(N.ident, K === "frente" ? "frente" : "verso"))}')"`
              : N.bolso
                ? (N.itens || [])[0]
                  ? `style="background-image:url('${nn(N.itens[0])}')"`
                  : ""
                : N.guia
                  ? `style="background-image:url('${nn(jd(N.guia))}')"`
                  : N[K]
                    ? `style="background-image:url('${nn(N[K])}')"`
                    : "",
          G = N.pacote && F.pacotes.has(N.pacote) ? N.pacote : null;
        return `<div class="srow ${p(N) ? "cur" : ""}" data-row="${N._id}">
        <button type="button" class="drag" data-drag="${N._id}" aria-label="Mover folha ${V}. Use as setas para cima e para baixo" title="Arraste para mudar a ordem">\u283F</button>
        <span class="th2" ${Z("frente")}></span><span class="th2" ${Z("verso")}></span>
        <span class="snm"><span class="n">${V} <small>(${f(N)})</small></span>${ye((N.nome || "").trim() || (N.guia ? "P\xE1gina guia" : N.ident ? "Identifica\xE7\xE3o" : N.bolso ? "Bolso" : "sem nome"))}${N.aba ? " <small>\xB7 aba</small>" : ""}${N.guia ? " <small>\xB7 guia</small>" : ""}${N.bolso ? " <small>\xB7 bolso</small>" : ""}${N.ident ? ` <small>\xB7 ${ye((of[N.ident] || [""])[0].toLowerCase())}</small>` : ""}${N.pacote && F.pacotes.has(N.pacote) ? ` <small class="pac-tag">\xB7 ${ye(F.pacotes.get(N.pacote).nome)}</small>` : ""}</span>
        ${d(N, V)}
        ${_(N)}
        <button type="button" class="icon-btn" data-tirar="${N._id}" aria-label="Tirar a folha ${V} do fich\xE1rio" title="Tirar do fich\xE1rio (a folha continua no pacote)">\u2715</button>
      </div>`;
      }).join("")),
      ff &&
        (!document.activeElement || document.activeElement === document.body) &&
        i.querySelector(`[data-drag="${ff}"]`)?.focus());
    return;
  }
  let b = (R, U) => {
    let N = U + 1,
      H = p(R),
      V = `<span class="tools">
        <button class="icon-btn" data-up="${R._id}" ${U === 0 ? "disabled" : ""} aria-label="Subir folha ${N}" title="Subir">\u2191</button>
        <button class="icon-btn" data-down="${R._id}" ${U === u - 1 ? "disabled" : ""} aria-label="Descer folha ${N}" title="Descer">\u2193</button>
        <button class="icon-btn" data-dup="${R._id}" aria-label="Duplicar folha ${N}" title="Duplicar como folha separada">\u29C9</button>
        <button class="icon-btn" data-del="${R._id}" aria-label="Excluir folha ${N}" title="${Ts === R._id ? "Clique de novo para excluir" : "Excluir"}" style="${Ts === R._id ? "color:var(--warn);border-color:var(--warn)" : ""}">${Ts === R._id ? "!" : "\u2715"}</button>
      </span>`,
      Z = (K, rt, ot, It) => `<div class="sheet esp ${H ? "cur" : ""}">
      <div class="num"><span class="n" title="Posi\xE7\xE3o no fich\xE1rio: ${f(R)}">${N}</span><input type="text" class="sheet-name" data-name="${R._id}" value="${ye(R.nome || "")}" placeholder="${K}" maxlength="60" aria-label="Nome da folha ${N}">${V}${_(R)}</div>
      <div class="esp-row">
        ${ot ? `<span class="esp-th" style="background-image:url('${ot}')"></span>` : ""}
        <div class="esp-mid"><div class="face-l">${rt}</div>${It}</div>
        ${w(R)}${T(R)}<span class="cop-l">C\xF3pias ${d(R, N)}</span>
      </div></div>`;
    if (R.bolso) {
      let K = (R.itens || []).filter(Boolean),
        rt = K.map(
          (
            re,
            j,
          ) => `<label class="drop item has" style="background-image:url('${nn(re)}')" aria-label="Item ${j + 1} do bolso">
          <button class="x" type="button" data-del-item="${j}" data-f="${R._id}" aria-label="Tirar o item ${j + 1} do bolso">&#10005;</button></label>`,
        ).join(""),
        ot =
          K.length < No
            ? `<label class="drop item" title="At\xE9 ${No} itens, apoiados no fundo do bolso"><span class="ph">+ item</span>
          <input type="file" accept="image/*" data-item-in="1" data-f="${R._id}" aria-label="Enviar um item para dentro do bolso"><span class="busy">Enviando\u2026</span></label>`
            : "",
        It =
          K.length < No
            ? `<select class="sel mini" data-ades-bolso="${R._id}" aria-label="P\xF4r um adesivo pronto no bolso"><option value="">+ adesivo pronto</option>${Ko.map((re) => `<option value="${re.id}">${ye(re.nome)}</option>`).join("")}</select>`
            : "";
      return Z("Bolso", "Bolso em papel vegetal", "", `<div class="item-row">${rt}${ot}</div>${It}`);
    }
    if (R.ident)
      return Z(
        "Identifica\xE7\xE3o",
        "Identifica\xE7\xE3o \xB7 nome e ficha t\xE9cnica",
        nn(Ll(R.ident, "frente")),
        `<div class="seg mini" role="group" aria-label="Cor da p\xE1gina de identifica\xE7\xE3o">${Object.entries(
          of,
        )
          .map(
            ([K, [rt]]) =>
              `<button type="button" data-ident="${R._id}" data-v="${K}" aria-pressed="${R.ident === K}">${rt}</button>`,
          )
          .join("")}</div>`,
      );
    if (R.guia)
      return Z(
        "P\xE1gina guia",
        "Guia de corte e marca\xE7\xE3o",
        nn(jd(R.guia)),
        `<div class="seg mini" role="group" aria-label="Vers\xE3o da p\xE1gina guia">${Object.entries(WR)
          .map(
            ([K, rt]) =>
              `<button type="button" data-guia="${R._id}" data-v="${K}" aria-pressed="${(R.guia === "branco" ? "branco" : "translucido") === K}">${rt}</button>`,
          )
          .join("")}</div>`,
      );
    let G = (K, rt) => {
      let ot = R[K] ? nn(R[K]) : "";
      return (
        R.aba && (rt += " com aba aberta"),
        `<div><label class="drop page ${R.aba ? "aba" : ""} ${ot ? "has" : ""}" data-face="${K}" data-f="${R._id}" style="${ot ? `background-image:url('${ot}')` : ""}">
        <span class="ph">${rt}</span><input type="file" accept="image/*" data-face-in="${K}" data-f="${R._id}" aria-label="Enviar ${rt} da folha ${N}">
        <button class="x" type="button" data-clear-face="${K}" data-f="${R._id}" aria-label="Remover ${rt}">\u2715</button><span class="busy">Enviando\u2026</span></label>
        <div class="face-l">${rt}</div></div>`
      );
    };
    return `<div class="sheet ${H ? "cur" : ""}">
      <div class="num"><span class="n" title="Posi\xE7\xE3o no fich\xE1rio: ${f(R)}">${N}</span><input type="text" class="sheet-name" id="nome-${R._id}" data-name="${R._id}" value="${ye(R.nome || "")}" placeholder="Folha ${N} (sem nome)" maxlength="60" aria-label="Nome da folha ${N}"><span class="tools">
        <button class="icon-btn" data-up="${R._id}" ${U === 0 ? "disabled" : ""} aria-label="Subir folha ${N}" title="Subir">\u2191</button>
        <button class="icon-btn" data-down="${R._id}" ${U === u - 1 ? "disabled" : ""} aria-label="Descer folha ${N}" title="Descer">\u2193</button>
        <button class="icon-btn" data-dup="${R._id}" aria-label="Duplicar folha ${N}" title="Duplicar como folha separada">\u29C9</button>
        <button class="icon-btn" data-del="${R._id}" aria-label="Excluir folha ${N}" title="${Ts === R._id ? "Clique de novo para excluir" : "Excluir"}" style="${Ts === R._id ? "color:var(--warn);border-color:var(--warn)" : ""}">${Ts === R._id ? "!" : "\u2715"}</button>
      </span>${_(R)}</div>
      ${G("frente", "frente")}${G("verso", "verso")}
      ${C(R, N)}
      </div>`;
  };
  if (!y.length) {
    i.innerHTML = h.map(b).join("");
    return;
  }
  let M = y.map((R) => [R, h.filter((U) => U.pacote === R._id)]),
    I = h.filter((R) => !R.pacote || !F.pacotes.has(R.pacote));
  (I.length && M.push([null, I]),
    (i.innerHTML = M.map(([R, U]) => {
      let N = U.filter((G) => E.has(G._id)).length,
        H = R
          ? `<div class="pac-head" data-pac="${R._id}">
          <input type="text" class="pac-nome" data-pac-nome="${R._id}" value="${ye(R.nome || "")}" maxlength="40" aria-label="Nome do pacote">
          <span class="pac-n">${N} de ${U.length} no fich\xE1rio</span>
          <button type="button" class="icon-btn" data-pac-up="${R._id}" title="Subir o pacote (move o bloco inteiro)">\u2191</button>
          <button type="button" class="icon-btn" data-pac-down="${R._id}" title="Descer o pacote (move o bloco inteiro)">\u2193</button>
          <input type="color" class="pac-cor" data-pac-cor="${R._id}" value="${v0(R)}" aria-label="Cor da etiqueta do pacote" title="Cor da etiqueta do pacote">
          <button type="button" class="btn small" data-pac-folha="${R._id}" title="Criar uma folha j\xE1 dentro deste pacote">+ folha</button>
          <label class="btn small up-lab" title="Enviar as artes deste pacote: 2 imagens por folha, frente e verso, em ordem de nome">enviar imagens<input type="file" accept="image/*" multiple data-pac-up-in="${R._id}"></label>
          <button type="button" class="btn small" data-pac-dup="${R._id}" title="Copiar o pacote inteiro com as folhas, para fazer outra cor">duplicar</button>
          <label class="check pac-on" title="P\xF5e todas as folhas do pacote no fim do fich\xE1rio, ou tira todas"><input type="checkbox" data-pac-on="${R._id}" ${U.length && N === U.length ? "checked" : ""}> no fich\xE1rio</label>
          <button type="button" class="icon-btn" data-pac-del="${R._id}" title="${ko === R._id ? "Clique de novo para desfazer o pacote" : "Desfazer o pacote (as folhas ficam)"}" style="${ko === R._id ? "color:var(--warn);border-color:var(--warn)" : ""}">${ko === R._id ? "!" : "\u2715"}</button>
        </div>`
          : `<div class="pac-head solto"><span class="pac-nome-fixo">Sem pacote</span><span class="pac-n">${N} de ${U.length} no fich\xE1rio</span><button type="button" class="btn small" id="pacAvulsas">Criar pacote com estas</button></div>`;
      if (!U.length)
        return (
          H +
          '<p class="hint">Pacote vazio. Use <b>+ folha</b> aqui em cima para criar uma folha j\xE1 dentro dele, ou mande as artes em <b>enviar imagens</b>.</p>'
        );
      let V = `<div class="tira" role="tablist" aria-label="P\xE1ginas do pacote">${U.map((G) => {
          let K = x(G, "frente"),
            rt = v(G),
            ot = f(G),
            It = !E.has(G._id);
          return `<button type="button" class="pg ${wi === G._id ? "sel" : ""} ${It ? "fora" : ""}" data-abrir-folha="${G._id}"
        role="tab" aria-selected="${wi === G._id}" title="${ye(rt || "sem nome")}${It ? " \xB7 fora do fich\xE1rio" : ""}">
        <span class="pg-th" style="${K ? `background-image:url('${K}')` : ""}">${G.copias > 1 ? `<i class="pg-c">\xD7${Ei(G)}</i>` : ""}</span>
        <span class="pg-n">${ot}</span></button>`;
        }).join(
          "",
        )}<button type="button" class="pg nova" data-pac-folha="${R ? R._id : ""}" title="Nova folha neste pacote"><span class="pg-th mais">+</span><span class="pg-n">nova</span></button></div>`,
        Z = U.find((G) => G._id === wi);
      return H + V + (Z ? b(Z, h.indexOf(Z)) : "");
    }).join("")));
}
function d2(i) {
  for (let t = i.parentElement; t; t = t.parentElement) {
    let e = getComputedStyle(t).overflowY;
    if ((e === "auto" || e === "scroll") && t.scrollHeight > t.clientHeight) return t;
  }
  return document.scrollingElement;
}
O("#sheetList")?.addEventListener("pointerdown", (i) => {
  let t = i.target.closest("[data-drag]");
  if (!t || i.button > 0) return;
  i.preventDefault();
  let e = t.closest(".srow"),
    n = O("#sheetList"),
    s = [...n.querySelectorAll(".srow")].indexOf(e);
  ((Xe = { id: t.dataset.drag, row: e, from: s, y: i.clientY, sp: d2(n), raf: 0 }),
    e.classList.add("dragging"));
  let r = () => {
      if (!Xe) return;
      let l = Xe.sp.getBoundingClientRect ? Xe.sp.getBoundingClientRect() : { top: 0, bottom: innerHeight },
        h = Math.max(l.top, 0),
        u = Math.min(l.bottom, innerHeight),
        d = Xe.y;
      (d < h + 40 ? (Xe.sp.scrollTop -= 10) : d > u - 40 && (Xe.sp.scrollTop += 10),
        a(),
        (Xe.raf = requestAnimationFrame(r)));
    },
    a = () => {
      let l = [...n.querySelectorAll(".srow")].filter((u) => u !== Xe.row),
        h = null;
      for (let u of l) {
        let d = u.getBoundingClientRect();
        if (Xe.y < d.top + d.height / 2) {
          h = u;
          break;
        }
      }
      (h !== Xe.row.nextElementSibling || (!h && Xe.row !== n.lastElementChild)) && n.insertBefore(Xe.row, h);
    },
    o = (l) => {
      Xe && ((Xe.y = l.clientY), a());
    },
    c = () => {
      if (
        (removeEventListener("pointermove", o),
        removeEventListener("pointerup", c),
        removeEventListener("pointercancel", c),
        !Xe)
      )
        return;
      (cancelAnimationFrame(Xe.raf), a());
      let l = [...n.querySelectorAll(".srow")].indexOf(Xe.row),
        h = Xe.id,
        u = Xe.from;
      (Xe.row.classList.remove("dragging"), (Xe = null), l !== u ? kR(h, l) : Yn());
    };
  (addEventListener("pointermove", o),
    addEventListener("pointerup", c),
    addEventListener("pointercancel", c),
    r());
});
O("#sheetList")?.addEventListener("keydown", (i) => {
  let t = i.target.closest("[data-drag]");
  if (!t) return;
  let e = i.key === "ArrowUp" ? -1 : i.key === "ArrowDown" ? 1 : 0;
  if (!e) return;
  i.preventDefault();
  let n = t.dataset.drag;
  ((ff = n), zR(n, e), document.querySelector(`[data-drag="${n}"]`)?.focus());
});
function er(i, t, e, n, s = !0) {
  ((i.innerHTML =
    t
      .map(
        (a) =>
          `<button class="sw" style="background:${a}" data-c="${a}" aria-label="Cor ${a}" aria-pressed="${a.toLowerCase() === (e || "").toLowerCase()}"></button>`,
      )
      .join("") +
    (s
      ? `<label class="sw-custom" title="Outra cor"><input type="color" value="${e}" aria-label="Escolher outra cor"></label>`
      : "")),
    (i.onclick = (a) => {
      let o = a.target.closest("[data-c]");
      o && n(o.dataset.c);
    }));
  let r = i.querySelector("input[type=color]");
  r && (r.oninput = (a) => n(a.target.value));
}
var __rAlvo = "all";
function __cores() {
  let i = F.config,
    c = Array.isArray(i.corArgolas) ? i.corArgolas : [];
  return [0, 1, 2].map((k) => c[k] || i.corArgola || "#2147B8");
}
function __setCor(v) {
  let a = __cores();
  __rAlvo === "all"
    ? Ot({ corArgola: v, corArgolas: [v, v, v], corTrava: v, travaIgual: !0 }, !0)
    : ((a[+__rAlvo] = v), Ot({ corArgolas: a, corArgola: a[0], corTrava: a[0], travaIgual: !0 }, !0));
}
function __ringUI() {
  let s = O("#ringSw");
  if (!s) return;
  let a = __cores(),
    cur = __rAlvo === "all" ? (a[0] === a[1] && a[1] === a[2] ? a[0] : "") : a[+__rAlvo];
  er(s, Vg, cur || a[0], __setCor);
  let g = O("#ringAlvo");
  g &&
    (g
      .querySelectorAll("[data-ring]")
      .forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.ring === __rAlvo))),
    (g.onclick = (e) => {
      let b = e.target.closest("[data-ring]");
      b && ((__rAlvo = b.dataset.ring), __ringUI());
    }));
}
function f2() {
  CR();
  let i = F.config;
  (__lombUI(),
    __luzUI(),
    __ringUI(),
    _0(),
    bC(),
    er(O("#elasticSw"), SR, i.corElastico, (n) => Ot({ corElastico: n })),
    (O("#texChips").innerHTML = [["", "Nenhuma"], ...Object.entries(Cl).map(([n, s]) => [n, s.nome])]
      .map(
        ([n, s]) =>
          `<button type="button" data-tex="${n}" aria-pressed="${(i.textura || "") === n}">${s}</button>`,
      )
      .join("")),
    (O("#texCorWrap").hidden = !i.textura),
    i.textura &&
      (er(O("#texSw"), [Cl[i.textura].cor, "#EDE7DC", "#9AA3A8", "#6E6256", "#2E2A26"], i.corTextura, (n) =>
        Ot({ corTextura: n }),
      ),
      (O("#texCor").value = i.corTextura || Cl[i.textura].cor)),
    er(
      O("#corteSw"),
      ["#F7F5EF", "#EADFC8", "#E8B0A0", "#9FB8A8", "#C9A227", "#2E2A26"],
      i.corCorte || "#F7F5EF",
      (n) => Ot({ corCorte: n }),
    ),
    document.activeElement !== O("#corCorte") && (O("#corCorte").value = i.corCorte || "#F7F5EF"),
    (O("#cicOn").checked = !!i.ciclorama),
    (O("#cicCorWrap").hidden = !i.ciclorama),
    i.ciclorama &&
      (er(O("#cicSw"), ["#F2EFE8", "#DCD6CA", "#B9C3C7", "#8A8279", "#2E2A26"], i.cicCor || "", (n) =>
        Ot({ cicCor: n }),
      ),
      document.activeElement !== O("#cicCor") && (O("#cicCor").value = i.cicCor || "#F2EFE8")));
  let t = O("#bgPresets");
  ((t.innerHTML = Hv.map(
    ([n, s], r) =>
      `<button class="sw grad" data-bg="${r}" style="background:linear-gradient(${n},${s})" aria-label="Fundo ${n} para ${s}" aria-pressed="${i.fundoGrad && i.fundo1.toLowerCase() === n.toLowerCase() && i.fundo2.toLowerCase() === s.toLowerCase()}"></button>`,
  ).join("")),
    (t.onclick = (n) => {
      let s = n.target.closest("[data-bg]");
      if (s) {
        let [r, a] = Hv[+s.dataset.bg];
        Ot({ fundoGrad: !0, fundo1: r, fundo2: a });
      }
    }),
    (O("#bgGrad").checked = i.fundoGrad),
    (O("#bg2Wrap").hidden = !i.fundoGrad),
    (O("#bg1Lab").textContent = i.fundoGrad ? "Cor de cima" : "Cor do fundo"),
    document.activeElement !== O("#bg1") && (O("#bg1").value = i.fundo1),
    document.activeElement !== O("#bg2") && (O("#bg2").value = i.fundo2),
    document.activeElement !== O("#fold") && (O("#fold").value = i.dobra),
    (O("#foldMm").textContent = String(i.dobra).replace(".", ",") + " mm"),
    document.activeElement !== O("#frost") && (O("#frost").value = Math.round((i.fosco / 0.7) * 100)),
    document.activeElement !== O("#milk") && (O("#milk").value = Math.round(i.leitoso * 100)),
    (O("#frostOut").textContent = Math.round((i.fosco / 0.7) * 100) + "%"),
    (O("#milkOut").textContent = Math.round(i.leitoso * 100) + "%"),
    (O("#elastic").checked = i.elastico),
    (O("#elasticField").hidden = !i.elastico),
    (O("#seriWhite").checked = i.serigrafiaBranco),
    (O("#seriCor").value = DM(i) || "arte"));
  let e = O("#seriDrop");
  (e.classList.toggle("has", !!i.serigrafia),
    (e.style.backgroundImage = i.serigrafia ? `url('${nn(i.serigrafia)}')` : ""),
    (e.style.backgroundSize = "contain"),
    (e.style.backgroundColor = "#E9E4DA"));
}
function _0() {
  let i = F.config,
    t = O("#ringModel");
  if (!t) return;
  let e = [...F.argolas.values()].sort((c, l) => (c.criadoEm || "").localeCompare(l.criadoEm || ""));
  ((t.innerHTML =
    '<option value="">Op\xE7\xE3o 3 (vers\xE3o antiga)</option>' +
    rM.map((c) => `<option value="${c._id}">${ye(c.nome)}</option>`).join("") +
    (e.length
      ? '<optgroup label="Enviados">' +
        e.map((c) => `<option value="${c._id}">${ye(c.nome)}</option>`).join("") +
        "</optgroup>"
      : "")),
    (t.value = i.argola && jl(i.argola) ? i.argola : ""),
    (O("#ringDel").disabled = !t.value || t.value.startsWith("b:")));
  let n = (c) => c.toFixed(1).replace(".", ",");
  ((O("#ringInfo").textContent =
    `\xD8 ${n(Nt.rOut * 2)} ext. \xB7 \xD8 ${n(Nt.rIn * 2)} int. \xB7 ${n(Nt.hw * 2)} de espessura \xB7 abertura \xB1${Math.round(Nt.gapHalf / Ie)}\xB0`),
    (O("#ringMeta").textContent = `\xD8 ${n(Nt.rOut * 2)} mm \xB7 PLA`));
  let s = Kl(),
    r = s !== "modelo";
  ((O("#lockModelo").checked = s === "modelo"),
    (O("#lockFora").checked = s === "fora"),
    (O("#lockExterna").checked = s === "tampa"),
    (O("#lockModelo").disabled = !Nt.hasTrava || !Nt.travaFits),
    (O("#lockFora").disabled = !Nt.hasTrava));
  let a = O("#lockInfo");
  (s === "fora"
    ? (a.textContent = `A sua trava, do jeito que est\xE1 no arquivo, fecha a abertura por fora, embaixo da lombada (vai at\xE9 ${n(Nt.lockReach || 0)} mm do centro da argola). As folhas deitam dos dois lados.`)
    : r
      ? (a.textContent =
          (Nt.hasTrava
            ? "Aten\xE7\xE3o: esta tampa \xE9 gerada pelo mockup e substitui a trava do arquivo. Para ver a sua trava por fora, escolha \u201CTrava do arquivo, por fora da lombada\u201D. "
            : "") +
          (aa.ok
            ? `Tampa em arco de \xB1${Math.round(aa.span / Ie)}\xB0, ${n(aa.width)} mm de largura. Prende s\xF3 a metade de fora da argola (do raio ${n(aa.rIn)} at\xE9 ${n(aa.rT)} mm) e fica toda abaixo da lombada. As folhas deitam dos dois lados.`
            : "Esta argola tem abertura grande demais para uma tampa por fora: a tampa precisaria entrar na lombada. Diminua a abertura ou afaste os furos."))
      : (a.textContent = Nt.hasTrava
          ? Nt.travaFits
            ? "A trava fica junto ao furo da lombada, do lado da capa. Com ela ali, as folhas viradas para a esquerda s\xF3 cabem no alto da argola e ficam em p\xE9."
            : "A trava deste modelo n\xE3o cabe dentro do fich\xE1rio sem bater na lombada."
          : "Este modelo n\xE3o tem trava pr\xF3pria."),
    (O("#capStl").hidden = s !== "tampa"));
  let o = O("#holeInfo");
  o && (o.textContent = "");
}
var zg = "",
  Ay = "",
  p2 = { prata: [222, 225, 230], preto: [29, 29, 27], branco: [250, 250, 247] },
  LM = () => ({
    serigrafia: F.config.serigrafia ?? null,
    serigrafiaBranco: !!F.config.serigrafiaBranco,
    serigrafiaPrata: !!F.config.serigrafiaPrata,
    serigrafiaCor: F.config.serigrafiaCor || "",
  }),
  DM = (i) => (i.serigrafiaCor === "arte" ? "" : i.serigrafiaCor || (i.serigrafiaPrata ? "prata" : "")),
  Gl = document.createElement("canvas");
Gl.width = 4;
Gl.height = 512;
var pf = new qn(Gl);
pf.colorSpace = De;
function m2() {
  let i = F.config,
    t = i.fundo1,
    e = i.fundoGrad ? i.fundo2 : i.fundo1,
    n = t + e;
  if (n === Ay) return;
  Ay = n;
  let s = Gl.getContext("2d"),
    r = s.createLinearGradient(0, 0, 0, 512);
  (r.addColorStop(0, t),
    r.addColorStop(1, e),
    (s.fillStyle = r),
    s.fillRect(0, 0, 4, 512),
    (pf.needsUpdate = !0),
    (Ae.background = pf),
    wl || ((wl = new qn(Gl)), (wl.colorSpace = De)),
    (wl.needsUpdate = !0));
  let a = F.config.cicCor;
  ((qd.map = a ? null : wl),
    qd.color.set(a || "#ffffff"),
    (qd.needsUpdate = !0),
    (O("#stage").style.background = `linear-gradient(${t}, ${e})`),
    (O("#loading").style.background = `linear-gradient(${t}, ${e})`));
}
function g2(i) {
  es.visible = !!i;
  let t = O("#cicOn");
  (t && (t.checked = !!i), Gt(600));
}
var kg = new Map(),
  _2 = new rl();
function Ry(i, t) {
  let e = i + (t ? "c" : "n");
  if (!kg.has(e)) {
    let n = _2.load(
      nn("builtin:" + i),
      () => Gt(900),
      void 0,
      () => ge("textura da mesa", new Error(i)),
    );
    ((n.wrapS = n.wrapT = Wi),
      (n.generateMipmaps = !0),
      (n.minFilter = Xn),
      (n.magFilter = ze),
      (n.anisotropy = pe.capabilities.getMaxAnisotropy()),
      t && (n.colorSpace = De),
      kg.set(e, n));
  }
  return kg.get(e);
}
var Es = null;
function x2() {
  let i = Cl[F.config.textura];
  if (!i) {
    Dn.material !== Nl && ((Dn.material = Nl), Gt(600));
    return;
  }
  Es ||= new Re({ name: "Mesa", metalness: 0 });
  let t = 4e3 / i.esc;
  for (let [e, n] of [
    [Ry(`tex-${F.config.textura}.jpg`, !0), !0],
    [Ry(`tex-${F.config.textura}-n.jpg`, !1), !1],
  ])
    (e.repeat.set(t, t), e.offset.set(0.5, 0.5), (e.needsUpdate = !0), n ? (Es.map = e) : (Es.normalMap = e));
  (Es.color.set(F.config.corTextura || i.cor),
    (Es.roughness = i.rug),
    Es.normalScale.set(i.nrm, i.nrm),
    (Es.needsUpdate = !0),
    Dn.material !== Es && (Dn.material = Es),
    Gt(900));
}
function __lombMin() {
  return 2 * (st.ext.holeX + 8.5);
}
function __lombAuto() {
  let e = yt.sheets ? yt.sheets.filter((s) => s.kind === "page").reduce((a, s) => a + s.t, 0) : 0;
  return Qe(Math.round(Math.max(__lombMin(), e + 12)), __lombMin(), 90);
}
function __lombada(mm) {
  mm = Qe(Math.round(+mm || __lombMin()), __lombMin(), 90);
  if (Math.abs(st.ext.spine - mm) < 0.01) return;
  ((st.ext.spine = mm),
    (yn = mm / 2),
    Mf.geometry.dispose(),
    (Mf.geometry = i0(Uy(), 1)),
    (Ny[0].position.x = yn),
    (Ny[1].position.x = -yn));
  for (let s of Fy) s.position.x = s.userData.side > 0 ? yn - 0.45 : -yn + 0.45;
  (xf.position.set(yn, 1, 0),
    Kn.position.set(-yn, -1, 0),
    mi.position.set(yn, 1, 0),
    ns.position.set(-yn, 1, 0),
    RR(),
    CR(),
    (lf = ""),
    (uf = ""),
    (Yg = ""),
    (Mn = !0),
    Gt(900));
}
function __lombUI() {
  let c = F.config,
    a = c.lombadaAuto !== !1,
    w = O("#lombAuto");
  if (!w) return;
  w.checked = a;
  let r = O("#lombWrap");
  r && (r.hidden = a);
  let s = O("#lomb");
  s &&
    (document.activeElement !== s && (s.value = Math.round(st.ext.spine)),
    O("#lombOut") && (O("#lombOut").textContent = Math.round(st.ext.spine) + " mm"));
}
function Pf() {
  let i = F.config;
  (i.lombadaAuto !== !1 ? __lombada(__lombAuto()) : __lombada(i.lombada || __lombMin()),
    (En.style.filter = __grade()),
    m2(),
    x2(),
    IC(i.luz),
    _M(i.foco || 45, !1),
    g2(i.ciclorama),
    zy.color.set(i.corCorte || "#F7F5EF"),
    Ke.ok && uM(),
    (uf = ""));
  let t = Qe(+i.dobra || 0, 0, 8);
  (l0.value.set(t / st.cover.w, t / st.cover.h),
    oM(),
    (fa.roughness = i.fosco),
    (fa.transmission = 1 - i.leitoso * 0.55),
    fa.color.setScalar(1),
    cM.color.set(i.corElastico),
    (lf = ""),
    (Mn = !0));
  let e = DM(i),
    n = p2[e] || null,
    s = (i.serigrafia || "") + (i.serigrafiaBranco ? "w" : "") + e;
  ((Qs.metalness = e === "prata" ? 1 : 0),
    (Qs.roughness = e === "prata" ? 0.26 : e ? 0.55 : 0.65),
    (Qs.envMapIntensity = e === "prata" ? 2.2 : 1),
    (Qs.needsUpdate = !0),
    s !== zg &&
      ((zg = s),
      i.serigrafia
        ? xa(i.serigrafia, { white: i.serigrafiaBranco, tint: n, max: 4096 })
            .then(({ tex: r }) => {
              zg === s && ((Qs.map = r), (Qs.needsUpdate = !0), la.forEach((a) => (a.visible = !0)));
            })
            .catch(() => Et("N\xE3o consegui abrir a serigrafia"))
        : (la.forEach((r) => (r.visible = !1)), (Qs.map = null))));
}
var ec = O("#panel");
ec.addEventListener("click", (i) => {
  let t = i.target.closest("button");
  if (t) {
    if (t.dataset.kit) {
      (t.dataset.kit !== "exkit" && Ot({ kit: t.dataset.kit }, !0), (ga = null), se());
      return;
    }
    if (t.id === "luzReset")
      return Ot({ luzInt: null, luzAng: null, luzAlt: null, luzSom: null, imgCon: null, imgSat: null }, !0);
    if (t.dataset.anim) {
      ((__anim = t.dataset.anim),
        document
          .querySelectorAll("[data-anim]")
          .forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.anim === __anim))));
      let pr = O("#giroPoseRow");
      pr && (pr.hidden = __anim !== "giro");
      return;
    }
    if (t.dataset.pose3) {
      ((__giroPose = t.dataset.pose3),
        document
          .querySelectorAll("[data-pose3]")
          .forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.pose3 === __giroPose))));
      return;
    }
    if (t.id === "addKit") return wM();
    if (t.id === "ringSend") return hC();
    if (t.id === "chavSend") return yC();
    if (t.id === "chavDel") return MC();
    if (t.dataset.cforma) {
      let __c = F.chaveiros.get(F.config.chavModelo);
      return __chavPick(t.dataset.cforma, __c?.estilo || "");
    }
    if (t.dataset.cestilo) {
      let __c = F.chaveiros.get(F.config.chavModelo);
      return __chavPick(__c?.forma || "", t.dataset.cestilo);
    }
    if (t.id === "chavRot") return Ot({ chavRot: ((F.config.chavRot || 0) + 1) % 4 }, !0);
    if (t.id === "ringDel") return v2();
    if (t.id === "capStl") return y2();
    if (t.id === "delKit") return jC();
    if (t.id === "cancelDel") return ((ga = null), g0());
    if (t.dataset.clearSlot) return (i.preventDefault(), ZC(t.dataset.clearSlot));
    if (t.id === "addSheet")
      return Wd().then((e) => {
        ((wi = e.id),
          Yn(),
          Zn(yt.sheets.length - 3),
          Et(`Folha adicionada ao pacote "${e.nome}". Envie a frente e o verso.`));
      });
    if (t.id === "addGuia")
      return Wd({ guia: "translucido", nome: "P\xE1gina guia" }).then((e) => {
        ((wi = e.id), Yn(), Zn(yt.sheets.length - 3), Et(`P\xE1gina guia adicionada ao pacote "${e.nome}".`));
      });
    if (t.id === "addIdent")
      return Wd({ ident: "azul", nome: "Identifica\xE7\xE3o" }).then((e) => {
        ((wi = e.id),
          Yn(),
          Zn(yt.sheets.length - 3),
          Et(`Identifica\xE7\xE3o adicionada ao pacote "${e.nome}".`));
      });
    if (t.dataset.ident) {
      let e = F.folhas.get(t.dataset.ident);
      e &&
        e.ident !== t.dataset.v &&
        (rn(e._id, { ident: t.dataset.v }), se(), Qt("folhas/" + e._id, { ident: t.dataset.v }));
      return;
    }
    if (t.id === "addBolso")
      return Wd({ bolso: !0, itens: [], nome: "Bolso" }).then((e) => {
        ((wi = e.id),
          Yn(),
          Zn(yt.sheets.length - 3),
          Et(`Bolso adicionado ao pacote "${e.nome}". Envie o que vai dentro.`));
      });
    if (t.dataset.delItem) {
      i.preventDefault();
      let e = F.folhas.get(t.dataset.f);
      if (!e) return;
      let n = (e.itens || []).filter((s, r) => r !== +t.dataset.delItem);
      (rn(e._id, { itens: n }), se(), Qt("folhas/" + e._id, { itens: n }));
      return;
    }
    if (t.dataset.guia) {
      let e = F.folhas.get(t.dataset.guia);
      e &&
        e.guia !== t.dataset.v &&
        (rn(e._id, { guia: t.dataset.v }), se(), Qt("folhas/" + e._id, { guia: t.dataset.v }));
      return;
    }
    if (t.dataset.tex !== void 0) {
      let e = t.dataset.tex || null;
      return Ot({ textura: e, corTextura: e ? Cl[e].cor : null }, !0);
    }
    if (t.id === "mergeDup") return l2();
    if (t.id === "addPacote")
      return Af().then(() =>
        Et('Pacote criado. Use "+ folha" no cabe\xE7alho dele para montar as p\xE1ginas dentro.'),
      );
    if (t.dataset.ficUsar) return U2(t.dataset.ficUsar);
    if (t.dataset.ficUpd) return N2(t.dataset.ficUpd);
    if (t.dataset.delcombo) return VM(t.dataset.delcombo);
    if (t.id === "ficSalvar") {
      let e = O("#ficNome");
      return HM(e.value.trim()).then(() => {
        ((e.value = ""), Yn());
      });
    }
    if (t.id === "ficExport") return F2();
    if (t.dataset.abrirFolha) {
      ((wi = wi === t.dataset.abrirFolha ? null : t.dataset.abrirFolha), Yn());
      let e = Vy().get(wi);
      e && Zn(e[0]);
      return;
    }
    if (t.dataset.tirar) return Gy(t.dataset.tirar);
    if (t.dataset.pacUp) return Sy(t.dataset.pacUp, -1);
    if (t.dataset.pacDown) return Sy(t.dataset.pacDown, 1);
    if (t.id === "pacAvulsas") return n2();
    if (t.dataset.pacFolha)
      return Rf({ pacote: t.dataset.pacFolha })
        .then((e) => (o0(e), e))
        .then((e) => {
          ((wi = e), Yn(), Et("Folha criada. Envie a frente e o verso."));
        });
    if (t.dataset.pacDup) return t2(t.dataset.pacDup);
    if (t.dataset.pacDel) return s2(t.dataset.pacDel);
    if (t.dataset.sheetMode) {
      Ho = t.dataset.sheetMode;
      try {
        localStorage.setItem("somma-folhas-modo", Ho);
      } catch {}
      return Yn();
    }
    if (t.dataset.copInc) {
      let e = F.folhas.get(t.dataset.copInc);
      return CM(t.dataset.copInc, Ei(e) + +t.dataset.d);
    }
    if (t.dataset.goto) return Zn(+t.dataset.goto - 1);
    if (t.dataset.up) return wy(t.dataset.up, -1);
    if (t.dataset.down) return wy(t.dataset.down, 1);
    if (t.dataset.dup) return c2(t.dataset.dup);
    if (t.dataset.del) return h2(t.dataset.del);
    if (t.dataset.clearFace) return (i.preventDefault(), a2(t.dataset.f, t.dataset.clearFace));
    if (t.id === "seriClear") return (i.preventDefault(), Ot({ serigrafia: null }, !0));
  }
});
ec.addEventListener("change", (i) => {
  let t = i.target;
  if (
    (t.dataset.slotIn && t.files[0] && (EM(t.dataset.slotIn, t.files[0], t.closest(".drop")), (t.value = "")),
    t.dataset.name)
  ) {
    let e = F.folhas.get(t.dataset.name);
    e &&
      (rn(e._id, { nome: t.value.trim() }),
      p0(),
      Qt("folhas/" + e._id, { nome: e.nome }),
      Et(e.nome ? "Nome salvo" : "Nome removido"));
    return;
  }
  if (t.dataset.aba) {
    let e = F.folhas.get(t.dataset.aba);
    e && (rn(e._id, { aba: t.checked }), se(), Qt("folhas/" + e._id, { aba: t.checked }));
    return;
  }
  if (t.dataset.pacOn) return JC(t.dataset.pacOn, t.checked);
  if (t.dataset.pacCor) {
    let e = F.pacotes.get(t.dataset.pacCor);
    e && (is(e._id, { cor: t.value }), Qt("pacotes/" + e._id, { cor: t.value }), se());
    return;
  }
  if (t.dataset.pacNome) return i2(t.dataset.pacNome, t.value.trim() || "Pacote");
  if (t.dataset.mont) return QC(t.dataset.mont);
  if (t.dataset.pacOf) return KC(t.dataset.pacOf, t.value);
  if (t.dataset.adesBolso) {
    let e = F.folhas.get(t.dataset.adesBolso),
      n = h0(t.value);
    if (((t.value = ""), e && n)) {
      let s = [...(e.itens || []), jy(n)];
      (rn(e._id, { itens: s }), se(), Qt("folhas/" + e._id, { itens: s }));
    }
    return;
  }
  if (t.dataset.itemIn) {
    let e = F.folhas.get(t.dataset.f),
      n = t.files?.[0];
    ((t.value = ""), e && n && r2(e, n, t.closest("label")));
    return;
  }
  if (t.dataset.cop) {
    CM(t.dataset.cop, +t.value);
    return;
  }
  if (
    (t.dataset.faceIn &&
      t.files[0] &&
      (AM(t.dataset.f, t.dataset.faceIn, t.files[0], t.closest(".drop")), (t.value = "")),
    t.id === "kitName")
  ) {
    let e = Is();
    e.ex || ((F.kits.get(e._id).nome = t.value), Qt("kits/" + e._id, { nome: t.value }), g0());
  }
  if (t.id === "multiIn") {
    let e = t.files;
    ((t.value = ""), TM().then((n) => Ey(e, n)));
  }
  if (t.dataset.pacUpIn) {
    (Ey(t.files, t.dataset.pacUpIn), (t.value = ""));
    return;
  }
  if (t.id === "chavShow") {
    Ot({ chaveiro: t.checked }, !0);
    return;
  }
  if (t.id === "chavLig") {
    Ot({ ligacao: t.value }, !0);
    return;
  }
  if (t.id === "chavModel") {
    Ot({ chavModelo: t.value || null, chavRot: 0 }, !0);
    return;
  }
  if (t.id === "chavCols") {
    Ot({ chavCoresImg: t.checked }, !0);
    return;
  }
  if (t.name === "lockType") {
    Ot({ tipoTrava: t.value }, !0);
    return;
  }
  if (t.id === "ringModel") {
    let e = jl(t.value),
      n = t.value ? !!(e?.trava || e?.temTrava) : !0,
      s = F.config.tipoTrava === "modelo" ? "modelo" : "fora";
    (Ot(n ? { argola: t.value || null, tipoTrava: s } : { argola: t.value || null }, !0), Jo());
    return;
  }
  if (t.id === "lombAuto") return Ot({ lombadaAuto: t.checked }, !0);
  if (
    (t.id === "lockSame" && Ot({ travaIgual: t.checked, corTrava: F.config.corArgola }, !0),
    t.id === "elastic" && Ot({ elastico: t.checked }, !0),
    t.id === "bgGrad" && Ot({ fundoGrad: t.checked }, !0),
    t.id === "seriWhite" && Ot({ serigrafiaBranco: t.checked }, !0),
    t.id === "seriCor" && Ot({ serigrafiaCor: t.value || "arte", serigrafiaPrata: !1 }, !0),
    t.id === "seriIn" && t.files[0])
  ) {
    let e = O("#seriDrop");
    (e.classList.add("loading"),
      cr(t.files[0])
        .then((n) => Ot({ serigrafia: n }, !0))
        .catch((n) => Et(n.message || "N\xE3o foi poss\xEDvel enviar"))
        .finally(() => e.classList.remove("loading")),
      (t.value = ""));
  }
});
ec.addEventListener("input", (i) => {
  (["luzInt", "luzAng", "luzAlt", "luzSom", "imgCon", "imgSat", "lomb"].includes(i.target.id) &&
    Ot({ [i.target.id === "lomb" ? "lombada" : i.target.id]: +i.target.value }),
    i.target.id === "fold" && Ot({ dobra: +i.target.value }),
    i.target.id === "chavAlt" && Ot({ chavAltura: +i.target.value }),
    i.target.id === "chavEsp" && Ot({ chavEsp: +i.target.value }),
    i.target.id === "frost" && Ot({ fosco: (i.target.value / 100) * 0.7 }),
    i.target.id === "milk" && Ot({ leitoso: i.target.value / 100 }),
    i.target.id === "texCor" && Ot({ corTextura: i.target.value }),
    i.target.id === "bg1" && Ot({ fundo1: i.target.value }),
    i.target.id === "bg2" && Ot({ fundo2: i.target.value }));
});
ec.addEventListener("dragover", (i) => {
  let t = i.target.closest(".drop");
  t && (i.preventDefault(), t.classList.add("over"));
});
ec.addEventListener("dragleave", (i) => {
  let t = i.target.closest(".drop");
  t && t.classList.remove("over");
});
ec.addEventListener("drop", (i) => {
  let t = i.target.closest(".drop");
  if (!t) return;
  (i.preventDefault(), t.classList.remove("over"));
  let e = i.dataTransfer.files[0];
  e &&
    (t.dataset.slot
      ? EM(t.dataset.slot, e, t)
      : t.dataset.face
        ? AM(t.dataset.f, t.dataset.face, e, t)
        : t.id === "seriDrop" &&
          (t.classList.add("loading"),
          cr(e)
            .then((n) => Ot({ serigrafia: n }, !0))
            .finally(() => t.classList.remove("loading"))));
});
var Xd = !1;
async function v2() {
  let i = F.config.argola,
    t = i && F.argolas.get(i);
  if (!t) return;
  let e = O("#ringDel");
  if (!Xd) {
    ((Xd = !0),
      (e.textContent = "Confirmar exclus\xE3o"),
      setTimeout(() => {
        ((Xd = !1), (e.textContent = "Excluir modelo em uso"));
      }, 4e3));
    return;
  }
  ((Xd = !1),
    (e.textContent = "Excluir modelo em uso"),
    F.argolas.delete(i),
    Ot({ argola: null }, !0),
    Jo(),
    await hr("argolas/" + i),
    Bi && t.arquivo && !t.arquivo.startsWith("local:") && Bi.delete(t.arquivo).catch(() => {}),
    Et("Modelo exclu\xEDdo"));
}
function If(i) {
  let t = i.indexOf(","),
    e = i.indexOf(";"),
    n = i.slice(5, e > 0 && e < t ? e : t) || "image/png",
    s = atob(i.slice(t + 1)),
    r = new Uint8Array(s.length);
  for (let a = 0; a < s.length; a++) r[a] = s.charCodeAt(a);
  return new Blob([r], { type: n });
}
async function Ma(i, t, e) {
  if (Gg) return Gg.save({ filename: i, data: t });
  let n = t instanceof Blob ? t : new Blob([t], { type: e || "application/octet-stream" }),
    s = document.createElement("a");
  ((s.href = URL.createObjectURL(n)),
    (s.download = i),
    document.body.appendChild(s),
    s.click(),
    s.remove(),
    setTimeout(() => URL.revokeObjectURL(s.href), 4e3));
}
async function y2() {
  let i = new Y(ir),
    t = new Fd().parse(i, { binary: !0 });
  try {
    await Ma("trava-externa.stl", t, "model/stl");
  } catch (e) {
    e?.code !== "declined" && Et("N\xE3o foi poss\xEDvel baixar");
  }
}
var sn = new Fe();
sn.name = "Composicao";
Ae.add(sn);
var UM = [
    ["fichario", "Fich\xE1rio inteiro", "world"],
    ["capaExt", "Capa externa (PP)", "world"],
    ["chaveiro", "Chaveiro", "world"],
    ["capaInt", "Capa interna", "solo"],
    ["contraInt", "Contracapa interna", "solo"],
    ["folha", "Folha do miolo", "solo"],
    ["argola", "Argola com trava", "solo"],
    ["adesivo", "Adesivo ou cartela", "solo"],
    ["pacote", "Pacote em saco pl\xE1stico", "solo"],
    ["guia", "P\xE1gina guia", "solo"],
    ["bolso", "Bolso interno", "solo"],
    ["ident", "P\xE1gina de identifica\xE7\xE3o", "solo"],
    ["elastico", "El\xE1stico", "world"],
  ],
  NM = (i) => UM.find((t) => t[0] === i),
  Kg = (i) =>
    `${i.combo || ""}|${i.ab || ""}|${i.ab === "a" || i.ab === "p" ? +i.pag || 0 : ""}|${i.virado ? "v" : ""}|${i.pacote || ""}|${i.ab === "p" ? Math.round(+i.ang || 0) : ""}|${i.tipo === "argola" || i.tipo === "elastico" ? i.cor || "" : ""}`,
  x0 = !1,
  Wl = !1,
  Un = !1,
  ar = !1,
  kn = null,
  Js = null,
  Jg = !1,
  Xl = "translate",
  $l = !0;
try {
  $l = localStorage.getItem("somma-assentar") !== "0";
} catch {}
var Pe = [];
function M2(i, t) {
  let e = [];
  i.traverse((n) => {
    n.userData && Object.keys(n.userData).length && (e.push([n, n.userData]), (n.userData = {}));
  });
  try {
    return t();
  } finally {
    for (let [n, s] of e) n.userData = s;
  }
}
function b2(i) {
  let t = i.userData;
  i.userData = {};
  let e;
  try {
    e = i.clone();
  } finally {
    i.userData = t;
  }
  if (((e.userData = {}), e.map?.userData?.edgeClone && ((e.map = Wo(e.map)), (e.map.userData = {})), Ul))
    return e;
  let n = t?.foldUniforms;
  if (n) {
    let s = {
      uForaMap: { value: n.uForaMap.value },
      uHasFora: { value: n.uHasFora.value },
      uForaMatrix: { value: n.uForaMatrix.value.clone() },
      uForaColor: { value: n.uForaColor.value.clone() },
      uBorder: { value: l0.value.clone() },
      uThick: { value: Xy.value.clone() },
    };
    ((e.userData.foldUniforms = s),
      (e.onBeforeCompile = $y(s)),
      (e.customProgramCacheKey = () => "guarda-dobra-furos"));
  } else
    i.customProgramCacheKey?.() === "furos" &&
      ((e.onBeforeCompile = c0), (e.customProgramCacheKey = () => "furos"));
  return e;
}
var FM = new Set([af.page, af.cover, qy]);
function S2(i) {
  let t = M2(i, () => i.clone(!0)),
    e = new Map(),
    n = (a) => (e.has(a) || e.set(a, b2(a)), e.get(a)),
    s = new Map(),
    r = (a) => {
      if (!s.has(a)) {
        let o = a.clone();
        ((o.userData = {}), s.set(a, o));
      }
      return s.get(a);
    };
  return (
    t.traverse((a) => {
      a.isMesh &&
        (a.geometry && !FM.has(a.geometry) && (a.geometry = r(a.geometry)),
        (a.material = Array.isArray(a.material) ? a.material.map(n) : n(a.material)));
    }),
    t
  );
}
function w2(i) {
  if (!i) return;
  let t = new Set();
  i.traverse((e) => {
    if (e.isMesh) {
      e.geometry && !FM.has(e.geometry) && !t.has(e.geometry) && (t.add(e.geometry), e.geometry.dispose());
      for (let n of Array.isArray(e.material) ? e.material : [e.material])
        n && !t.has(n) && (t.add(n), n.dispose());
    }
  });
}
function E2(i, t) {
  switch (i) {
    case "fichario":
      return [Oe];
    case "capaExt":
      return zo("capaExt");
    case "chaveiro":
      return F.config.chaveiro ? [ss] : [];
    case "capaInt":
      return zo("capaInt");
    case "contraInt":
      return zo("contraInt");
    case "argola":
      return Rs.length ? [Rs[0]] : [];
    case "elastico":
      return zo("elastico");
    case "folha": {
      let e = yt.sheets.filter((s) => s.kind === "page"),
        n = e.find((s) => s.key === t) || e[0];
      return n ? [n.mesh] : [];
    }
  }
  return [];
}
async function Cy(i, t) {
  let e = Yd("page"),
    __p;
  if (((e.mesh.name = i === "guia" ? "Guia_avulsa" : "Bolso_avulso"), i === "guia"))
    __p = Yy(e, t === "branco" ? "branco" : "translucido");
  else {
    let n = (t && F.folhas.get(t)) || { bolso: !0, itens: [] };
    __p = Zy(e, n);
  }
  try {
    await Promise.race([__p, new Promise((r) => setTimeout(r, 6e3))]);
  } catch {}
  return OM([e.mesh], "solo", !1);
}
async function __idv(v) {
  let e = Yd("page");
  e.mesh.name = "Identificacao_avulsa";
  let p = [
    [e.front, "frente"],
    [e.back, "verso"],
  ].map(async ([m, f]) => {
    let id = Ll(v, f);
    m.userData.src = id;
    m.color.set("#FCFBF7");
    m.needsUpdate = !0;
    try {
      let r = await xa(id);
      m.map = ky(r, st.page, id);
      m.color.set("#ffffff");
      m.needsUpdate = !0;
    } catch {
      m.color.set("#f1d9d0");
      m.needsUpdate = !0;
    }
  });
  await Promise.race([Promise.all(p), new Promise((r) => setTimeout(r, 6e3))]);
  return OM([e.mesh], "solo", !1);
}
function __idSel(o) {
  let g = O("#compGuiaV"),
    s = O("#compIdentV");
  if (!s && g) {
    s = document.createElement("select");
    s.id = "compIdentV";
    s.className = g.className;
    s.setAttribute("aria-label", "Cor da p\xE1gina de identifica\xE7\xE3o");
    s.innerHTML = Object.entries(of)
      .map(([k, [n]]) => `<option value="${k}">${n}</option>`)
      .join("");
    g.insertAdjacentElement("afterend", s);
  }
  s && (s.hidden = o !== "ident");
}
function __corRow(c) {
  let w = O("#compCorRow"),
    ed = O("#compEdit");
  if (!w && ed) {
    w = document.createElement("div");
    w.id = "compCorRow";
    w.style.cssText = "margin-top:8px";
    w.innerHTML =
      '<div class="hint" style="margin-bottom:4px">Cor desta pe\xE7a (sem depender do fich\xE1rio salvo)</div><div class="swatches" id="compCorSw"></div><button type="button" class="btn small" id="compCorRes" style="margin-top:6px">usar a cor do fich\xE1rio</button>';
    ed.appendChild(w);
    w.querySelector("#compCorRes").onclick = () => {
      let t = Cs();
      t && ((t.cor = ""), jn(), Qi([t]));
    };
  }
  if (!w) return;
  let ok = c.tipo === "argola" || c.tipo === "elastico";
  w.style.display = ok ? "" : "none";
  ok &&
    (er(
      w.querySelector("#compCorSw"),
      Vg,
      c.cor || "",
      (n) => {
        let t = Cs();
        t && ((t.cor = n), jn(), Qi([t]));
      },
      !1,
    ),
    (w.querySelector("#compCorRes").style.display = c.cor ? "" : "none"));
}
function T2(i) {
  let t = h0(i) || Ko[0];
  if (!t) return null;
  let e = Ky(t),
    n = new Y(new wn(t.w, t.h).rotateX(-Math.PI / 2), e);
  ((n.name = "Adesivo_" + t.id), (n.castShadow = !0), (n.receiveShadow = !0), (n.position.y = 0.08));
  let s = new Fe();
  return (
    s.add(n),
    xa(jy(t))
      .then(({ tex: r }) => {
        ((e.map = r), (e.needsUpdate = !0), Gt(700));
      })
      .catch(() => {
        (e.color.set("#E8DCD2"), (e.needsUpdate = !0));
      }),
    s
  );
}
var Fi = { folga: 5, aba: 16, sobra: 2.2, etiq: 34, margem: 9 },
  v0 = (i) => i?.cor || "#2D3C86";
function A2(i, t) {
  let n = document.createElement("canvas");
  n.width = n.height = 512;
  let s = n.getContext("2d");
  ((s.fillStyle = i), s.fillRect(0, 0, 512, 512));
  let r = (c, l, h) => {
    ((s.font = `500 ${h}px Figtree, system-ui, sans-serif`),
      (s.fillStyle = "#F2EFE6"),
      (s.textAlign = "center"),
      s.fillText(c, 512 / 2, l));
  };
  (r(`${t} ${t === 1 ? "folha" : "folhas"}`, 512 * 0.66, 54),
    r(`${st.page.w} x ${st.page.h} mm`, 512 * 0.82, 54));
  let a = new qn(n);
  ((a.colorSpace = De), (a.anisotropy = pe.capabilities.getMaxAnisotropy()));
  let o = new Image();
  return (
    (o.onload = () => {
      let l = (317.44 * o.height) / o.width,
        h = document.createElement("canvas");
      ((h.width = 317.44), (h.height = l));
      let u = h.getContext("2d");
      (u.drawImage(o, 0, 0, 317.44, l),
        (u.globalCompositeOperation = "source-in"),
        (u.fillStyle = "#F2EFE6"),
        u.fillRect(0, 0, 317.44, l),
        s.drawImage(h, (512 - 317.44) / 2, 512 * 0.22),
        (a.needsUpdate = !0),
        Gt(700));
    }),
    (o.src = nn("builtin:somma-logo.png")),
    a
  );
}
function R2(i) {
  let t = F.pacotes.get(i) || [...F.pacotes.values()][0];
  if (!t) return null;
  let e = ya(t._id),
    n = Math.max(
      1,
      e.reduce((E, w) => E + Math.max(1, +w.copias || 1), 0),
    ),
    s = st.page.w,
    r = st.page.h,
    a = Math.max(1.4, n * st.page.t),
    o = new Fe(),
    c = new Re({ color: "#F4F1E9", roughness: 0.92, name: "Pilha_papel" }),
    l = new Y(new ve(s, a, r), c);
  ((l.position.y = a / 2), (l.castShadow = l.receiveShadow = !0), o.add(l));
  let h = e.find((E) => E.frente)?.frente || null,
    u = new Re({ color: "#FBF9F4", roughness: 0.88, name: "Pacote_capa" }),
    d = new Y(new wn(s, r).rotateX(-Math.PI / 2), u);
  ((d.position.y = a + 0.05),
    (d.receiveShadow = !0),
    o.add(d),
    h &&
      xa(nn(h))
        .then(({ tex: E }) => {
          ((u.map = E), (u.needsUpdate = !0), Gt(700));
        })
        .catch(() => {}));
  let f = s + Fi.folga,
    p = r + Fi.folga,
    _ = a + Fi.sobra,
    g = new bi({
      color: "#FDFEFF",
      roughness: 0.14,
      metalness: 0,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      transparent: !0,
      opacity: 0.22,
      depthWrite: !1,
      side: Be,
      name: "Saco_plastico",
    }),
    m = new Y(new ve(f, _, p), g);
  ((m.position.y = _ / 2 - 0.3), (m.castShadow = !0), o.add(m));
  let x = new Y(new wn(f, Fi.aba).rotateX(-Math.PI / 2), g);
  (x.position.set(0, 0.05, p / 2 + Fi.aba / 2), (x.receiveShadow = !0), o.add(x));
  let v = new $n(new Xr(new ve(f, _, p)), new je({ color: "#AFC3CE", transparent: !0, opacity: 0.5 }));
  (v.position.copy(m.position), o.add(v));
  let __em = new Re({ roughness: 0.6, name: "Etiqueta" });
  t.etiqueta
    ? (__em.color.set("#ffffff"),
      xa(t.etiqueta)
        .then(({ tex: __t }) => {
          ((__em.map = __t), (__em.needsUpdate = !0), Gt(700));
        })
        .catch(() => {
          ((__em.map = A2(v0(t), n)), (__em.needsUpdate = !0));
        }))
    : (__em.map = A2(v0(t), n));
  let y = new Y(new wn(Fi.etiq, Fi.etiq).rotateX(-Math.PI / 2), __em);
  return (
    y.position.set(f / 2 - Fi.etiq / 2 - Fi.margem, _ + 0.1, -p / 2 + Fi.etiq / 2 + Fi.margem),
    (y.receiveShadow = !0),
    o.add(y),
    (o.name = "Pacote_" + (t.nome || "")),
    o
  );
}
var $t = new en();
function OM(i, t, e, n) {
  Oe.updateMatrixWorld(!0);
  let s = new Fe(),
    r = e || n,
    a = r ? new Fe() : s;
  r && ((a.rotation.x = e ? Math.PI : -Math.PI / 2), s.add(a));
  for (let o of i) {
    if (!o || (o !== Oe && !o.visible)) continue;
    let c = S2(o);
    ((c.visible = !0),
      t === "world"
        ? (c.matrix.copy(o.matrixWorld), c.matrix.decompose(c.position, c.quaternion, c.scale))
        : (c.position.set(0, 0, 0), c.quaternion.identity(), c.scale.set(1, 1, 1)),
      a.add(c));
  }
  if (!a.children.length) return null;
  if ((s.updateMatrixWorld(!0), $t.setFromObject(s), !$t.isEmpty())) {
    let o = new S(($t.min.x + $t.max.x) / 2, $t.min.y, ($t.min.z + $t.max.z) / 2);
    if (r) a.position.sub(o);
    else for (let c of s.children) c.position.sub(o);
  }
  return s;
}
async function C2() {
  for (let i = 0; i < 4; i++) {
    await new Promise((e) => requestAnimationFrame(e));
    try {
      await aM;
    } catch {}
    let t = [...Ao.values()];
    if ((t.length && (await Promise.allSettled(t)), Ao.size === t.length)) break;
  }
  (await new Promise((i) => requestAnimationFrame(i)), Yo(), (Mn = !1));
}
async function Py(i) {
  kl = !!i.virada;
  let t = i.cb ? Zl(i.cb) : Array.isArray(i.config?.miolo) ? i.config.miolo : null,
    e = Hn(),
    n = LM();
  (Object.assign(F.config, Ps, i.config, n), (F.config.miolo = t || e), Pf(), Jo());
  let s = bM();
  (s !== df.sheets && ((df.sheets = s), u0()),
    Zn(Qe(i.spread | 0, 0, Math.max(0, yt.sheets.length - 2)), !1),
    (yt.T = yt.Ttarget = Qe(+i.T || 0, 0, 1)),
    await C2());
}
async function Qi(i) {
  if (ar) {
    if (!i) Js = "tudo";
    else if (Js !== "tudo") {
      Js = Js || new Set();
      for (let s of i) Js.add(s);
    }
    return;
  }
  ((ar = !0), an());
  let t = { config: { ...F.config, miolo: Hn() }, spread: yt.spread, T: yt.T },
    e = yt.Ttarget,
    n = (s) => {
      let [r, a, o, c, , l, cc] = s.split("|"),
        h = r && F.combos.get(r),
        u = h ? { config: h.config || {}, spread: h.spread || 0, T: h.T || 0, cb: h } : { ...t };
      return (
        a === "f" && (u.T = 1),
        a === "a" && ((u.T = 0), (u.spread = +o || 0)),
        a === "p" && ((u.T = Qe(1 - (+l || 0) / 180, 0, 1)), (u.spread = +o || 0)),
        (u.virada = c === "v"),
        cc && (u.config = { ...u.config, corArgola: cc, corElastico: cc }),
        u
      );
    };
  try {
    let s = i ? i.filter((a) => Pe.includes(a)) : Pe,
      r = new Map();
    for (let a of s) {
      let o = Kg(a);
      (r.get(o) || r.set(o, []).get(o)).push(a);
    }
    for (let [a, o] of r) {
      await Py(n(a));
      for (let c of o) {
        let l = NM(c.tipo),
          h =
            c.tipo === "adesivo"
              ? T2(c.adesivo)
              : c.tipo === "pacote"
                ? R2(c.pacote)
                : c.tipo === "guia"
                  ? await Cy("guia", c.adesivo)
                  : c.tipo === "bolso"
                    ? await Cy("bolso", c.folha)
                    : c.tipo === "ident"
                      ? await __idv(c.adesivo)
                      : OM(E2(c.tipo, c.folha), l ? l[2] : "world", !!c.virado);
        (c.obj && mf(c.obj),
          (c.obj = h),
          h && kn === c.id && Un && !c.trava && (oe.attach(h), oe.setMode(Xl)),
          h && ((h.userData.compId = c.id), sn.add(h), c.auto && P2(c), ur(c)),
          (c.auto = !1),
          (c.vazio = !h));
      }
    }
  } catch (s) {
    ge("montagem da composi\xE7\xE3o", s);
  } finally {
    try {
      ((kl = !1), await Py(t), (yt.Ttarget = e));
    } catch (s) {
      ge("voltar a configura\xE7\xE3o", s);
    }
    if (((ar = !1), an(), nc(), Gt(1200), Jg && ((Jg = !1), se()), ef)) {
      let s = ef;
      ((ef = null), Jl(s));
    }
    if (Js) {
      let s = Js;
      ((Js = null), Qi(s === "tudo" ? null : [...s]));
    }
  }
}
function P2(i) {
  sn.updateMatrixWorld(!0);
  let t = null;
  for (let n of sn.children)
    n !== i.obj && ($t.setFromObject(n), $t.isEmpty() || (t = t === null ? $t.max.x : Math.max(t, $t.max.x)));
  $t.setFromObject(i.obj);
  let e = $t.isEmpty() ? 160 : $t.max.x - $t.min.x;
  ((i.x = t === null ? 0 : Math.round(t + 30 + e / 2)), (i.y = 0), (i.z = 0), (i.rx = i.ry = i.rz = 0));
}
function ur(i) {
  let t = i.obj;
  t &&
    (t.position.set(+i.x || 0, +i.y || 0, +i.z || 0),
    t.rotation.set((+i.rx || 0) * Ie, (+i.ry || 0) * Ie, (+i.rz || 0) * Ie),
    t.updateMatrixWorld(!0));
}
function Qg(i) {
  i?.obj &&
    (i.obj.updateMatrixWorld(!0),
    $t.setFromObject(i.obj),
    !$t.isEmpty() && ((i.y = Math.round((+i.y || 0) - $t.min.y)), ur(i), rs(), jn(), an(), Gt(400)));
}
function y0() {
  sn.updateMatrixWorld(!0);
  let i = new en();
  for (let t of sn.children) i.expandByObject(t);
  return i;
}
function nc() {
  let i = Un ? y0() : null,
    t = 320;
  i &&
    !i.isEmpty() &&
    (t = Math.max(
      320,
      Math.ceil(
        Math.max(Math.abs(i.min.x), Math.abs(i.max.x), Math.abs(i.min.z), Math.abs(i.max.z)) * 1.25 + 80,
      ),
    ));
  let e = Me.shadow.camera;
  e.right !== t &&
    ((e.left = -t),
    (e.right = t),
    (e.top = t),
    (e.bottom = -t),
    (e.far = Math.max(1200, t * 3.2)),
    e.updateProjectionMatrix(),
    (Me.shadow.needsUpdate = !0));
}
function I2() {
  (Sf(yt.cam), Gt(1400));
}
var oe = new Hd(Vt, En);
oe.setSize(0.85);
oe.space = "local";
oe.addEventListener("dragging-changed", (i) => {
  ((ie.enabled = !i.value), !i.value && (BM(!0), oe.mode === "rotate" && $l && Qg(Cs())));
});
oe.addEventListener("change", () => Gt(300));
oe.addEventListener("objectChange", () => BM(!1));
Ae.add(oe);
function BM(i) {
  let t = Cs();
  if (!t?.obj) return;
  let e = t.obj,
    n = (s) => Math.round((s / Ie) * 10) / 10;
  ((t.x = Math.round(e.position.x * 10) / 10),
    (t.y = Math.round(e.position.y * 10) / 10),
    (t.z = Math.round(e.position.z * 10) / 10),
    (t.rx = n(e.rotation.x)),
    (t.ry = n(e.rotation.y)),
    (t.rz = n(e.rotation.z)),
    b0(t),
    i && (rs(), jn(), nc()));
}
function mf(i) {
  (oe.object === i && oe.detach(), sn.remove(i), w2(i));
}
function Cs() {
  return Pe.find((i) => i.id === kn) || null;
}
function _a(i) {
  kn = i;
  let t = Cs();
  (Un && t?.obj && !t.trava ? (oe.attach(t.obj), oe.setMode(Xl)) : oe.detach(), an(), Gt(300));
}
function L2(i) {
  let t = Pe.find((e) => e.id === i);
  t &&
    ((t.trava = !t.trava), t.trava && kn === i ? oe.detach() : kn === i && _a(i), rs(), jn(), an(), Gt(200));
}
function zM() {
  for (let i of Pe)
    !i.obj ||
      i.trava ||
      (i.obj.updateMatrixWorld(!0),
      $t.setFromObject(i.obj),
      !$t.isEmpty() && ((i.y = Math.round((+i.y || 0) - $t.min.y)), ur(i)));
  (rs(), jn(), an(), nc(), Gt(600));
}
function D2() {
  let i = Pe.filter((r) => r.obj && !r.trava);
  if (i.length < 2) return Et("Precisa de pelo menos duas pe\xE7as soltas");
  let t = new Map();
  for (let r of i)
    (r.obj.updateMatrixWorld(!0),
      $t.setFromObject(r.obj),
      t.set(r, $t.isEmpty() ? 120 : $t.max.x - $t.min.x));
  i.sort((r, a) => (+r.x || 0) - (+a.x || 0));
  let e = 40,
    s = -(i.reduce((r, a) => r + t.get(a), 0) + e * (i.length - 1)) / 2;
  for (let r of i) {
    let a = t.get(r);
    ((r.x = Math.round(s + a / 2)), (r.z = 0), ur(r), (s += a + e));
  }
  zM();
}
function kM(i) {
  return {
    nome: i,
    config: { ...F.config, miolo: Hn().filter((t) => F.folhas.has(t)) },
    spread: yt.spread,
    T: yt.T,
    criadoEm: new Date().toISOString(),
  };
}
async function U2(i) {
  let t = F.combos.get(i);
  if (!t) return;
  let e = Zl(t) || Hn();
  (await Ot({ ...Ps, ...t.config, ...LM(), miolo: e.filter((n) => F.folhas.has(n)) }, !0),
    (yt.T = yt.Ttarget = Qe(+t.T || 0, 0, 1)),
    se(),
    (Mn = !0),
    Gt(900),
    Et(`Fich\xE1rio "${t.nome}" aplicado`));
}
async function N2(i) {
  let t = F.combos.get(i);
  if (!t) return;
  let e = { ...kM(t.nome), criadoEm: t.criadoEm || new Date().toISOString() };
  (F.combos.set(i, { ...e, _id: i }),
    an(),
    Yn(),
    await Qt("combos/" + i, e, !1),
    Et(`"${t.nome}" atualizado com o fich\xE1rio de agora`));
}
function F2() {
  let i = {
    gerado: new Date().toISOString(),
    pacotes: va().map((t) => ({
      id: t._id,
      nome: t.nome,
      cor: v0(t),
      folhas: ya(t._id).reduce((e, n) => e + Ei(n), 0),
    })),
    ficharios: [...F.combos.values()].map((t) => {
      let e = (Zl(t) || []).map((n) => F.folhas.get(n)).filter(Boolean);
      return {
        nome: t.nome,
        folhas: e.map((n) => ({
          nome: (n.nome || "").trim(),
          pacote: F.pacotes.get(n.pacote)?.nome || "",
          copias: Ei(n),
        })),
        config: { ...t.config, miolo: void 0 },
      };
    }),
  };
  Ma("somma-ficharios.json", new Blob([JSON.stringify(i, null, 2)], { type: "application/json" })).catch(
    (t) => {
      t?.code !== "declined" && Et("N\xE3o foi poss\xEDvel baixar");
    },
  );
}
async function HM(i) {
  let t = O("#comboNome") || { value: "" },
    e = (i || t.value || "").trim() || (Is().nome || "Fich\xE1rio") + (yt.T > 0.5 ? " fechado" : " aberto");
  t.value = "";
  let n = Jn(),
    s = kM(e);
  (F.combos.set(n, { ...s, _id: n }),
    an(),
    Yn(),
    Et(
      `Fich\xE1rio \u201C${e}\u201D salvo com ${s.config.miolo.length} ${s.config.miolo.length === 1 ? "folha" : "folhas"}.`,
    ),
    await Qt("combos/" + n, s, !1));
}
async function VM(i) {
  if (F.combos.get(i)) {
    if (Pe.some((e) => e.combo === i)) return Et("Essa combina\xE7\xE3o est\xE1 em uso na composi\xE7\xE3o.");
    (F.combos.delete(i), an(), await hr("combos/" + i), Et("Combina\xE7\xE3o exclu\xEDda"));
  }
}
function O2() {
  let i = O("#compTipo").value,
    t = O("#compCombo").value || "",
    e = {
      id: Jn(),
      tipo: i,
      combo: t,
      folha: O("#compFolha")?.value || "",
      adesivo:
        i === "guia"
          ? O("#compGuiaV")?.value || "translucido"
          : i === "ident"
            ? O("#compIdentV")?.value || "azul"
            : O("#compAdesivo")?.value || Ko[0].id,
      cor: "",
      pacote: O("#compPacote")?.value || "",
      ab: "",
      pag: 0,
      ang: 180,
      virado: !1,
      x: 0,
      y: 0,
      z: 0,
      rx: 0,
      ry: 0,
      rz: 0,
      auto: !0,
    };
  (Pe.push(e), (kn = e.id), an(), rs(), jn(), Qi([e]).then(() => _a(e.id)));
}
function B2(i) {
  let t = Pe.find((n) => n.id === i);
  if (!t) return;
  let e = { ...t, id: Jn(), obj: null, auto: !0 };
  (Pe.push(e), (kn = e.id), an(), rs(), jn(), Qi([e]).then(() => _a(e.id)));
}
function z2(i) {
  let t = Pe.findIndex((n) => n.id === i);
  if (t < 0) return;
  let [e] = Pe.splice(t, 1);
  (e.obj && mf(e.obj), kn === i && (kn = null), oe.detach(), an(), rs(), jn(), nc(), Gt(600));
}
var k2 = { pe: [0, 0, 0], deitado: [-90, 0, 0], virado: [0, 180, 0], inclinado: [-72, 14, 0] };
function M0(i) {
  ((Un = i),
    (Oe.visible = !i || Wl),
    (sn.visible = i),
    i ? kn && _a(kn) : oe.detach(),
    (O("#compBox").hidden = !i));
  try {
    localStorage.setItem("somma-comp-on", i ? "1" : "");
  } catch {}
  (an(), nc(), Gt(800), GM(), i && Pe.some((t) => !t.obj) && Qi());
}
function b0(i) {
  if (i)
    for (let t of ["x", "y", "z", "rx", "ry", "rz"]) {
      let e = O(`#compEdit [data-t="${t}"]`);
      e && document.activeElement !== e && (e.value = +i[t] || 0);
    }
}
function H2(i) {
  let t = NM(i.tipo),
    e = i.combo && F.combos.get(i.combo);
  return i.tipo === "ident"
    ? "Identifica\xE7\xE3o \xB7 " + (of[i.adesivo] || of.azul)[0]
    : i.tipo === "adesivo"
      ? h0(i.adesivo)?.nome || "Adesivo"
      : i.tipo === "guia"
        ? "P\xE1gina guia \xB7 " + (i.adesivo === "branco" ? "branca" : "transl\xFAcida")
        : i.tipo === "bolso"
          ? "Bolso interno" + (F.folhas.get(i.folha)?.nome ? " \xB7 " + F.folhas.get(i.folha).nome : "")
          : i.tipo === "pacote"
            ? "Pacote \xB7 " + (F.pacotes.get(i.pacote)?.nome || "o primeiro")
            : (t ? t[1] : i.tipo) + (e ? " \xB7 " + e.nome : " \xB7 fich\xE1rio atual");
}
function an() {
  let i = O("#compOn");
  if (!i) return;
  ((i.checked = Un),
    (O("#compMeta").textContent = ar
      ? "montando\u2026"
      : Un
        ? Pe.length
          ? Pe.length + (Pe.length === 1 ? " pe\xE7a" : " pe\xE7as")
          : "palco vazio"
        : F.combos.size
          ? F.combos.size + (F.combos.size === 1 ? " combina\xE7\xE3o" : " combina\xE7\xF5es")
          : "desligada"));
  let t = [...F.combos.values()].sort((l, h) => (l.criadoEm || "").localeCompare(h.criadoEm || ""));
  (O("#comboList") || {}).innerHTML = t.length
    ? t
        .map(
          (l) =>
            `<div class="comp-row"><span class="comp-nome">${ye(l.nome)}</span><span class="comp-tag">${l.T > 0.5 ? "fechado" : "aberto"}</span><button type="button" class="btn small" data-usar="${l._id}">usar agora</button><button type="button" class="btn small danger" data-delcombo="${l._id}">excluir</button></div>`,
        )
        .join("")
    : '<p class="hint">Nenhuma combina\xE7\xE3o salva ainda.</p>';
  let e = (l, h) => {
    let u = l.value;
    l.innerHTML !== h && ((l.innerHTML = h), u && [...l.options].some((d) => d.value === u) && (l.value = u));
  };
  (e(
    O("#compCombo"),
    '<option value="">Fich\xE1rio atual</option>' +
      t.map((l) => `<option value="${l._id}">${ye(l.nome)}</option>`).join(""),
  ),
    e(O("#compTipo"), UM.map(([l, h]) => `<option value="${l}">${h}</option>`).join("")));
  let n = yt.sheets.filter((l) => l.kind === "page"),
    s = O("#compAdesivo");
  ((s.hidden = O("#compTipo").value !== "adesivo"),
    e(s, Ko.map((l) => `<option value="${l.id}">${ye(l.nome)}</option>`).join("")));
  let r = O("#compPacote");
  r &&
    ((r.hidden = O("#compTipo").value !== "pacote"),
    e(
      r,
      va()
        .map((l) => `<option value="${l._id}">${ye(l.nome)}</option>`)
        .join("") || '<option value="">crie um pacote em Folhas</option>',
    ));
  let a = O("#compFolha"),
    o = O("#compTipo").value;
  ((a.hidden = o !== "folha" && o !== "bolso"),
    (O("#compGuiaV").hidden = o !== "guia"),
    __idSel(o),
    o === "bolso"
      ? e(
          a,
          '<option value="">Bolso vazio</option>' +
            [...F.folhas.values()]
              .filter((l) => l.bolso)
              .map((l) => `<option value="${l._id}">${ye(l.nome || "Bolso")}</option>`)
              .join(""),
        )
      : e(
          a,
          n
            .map(
              (l, h) =>
                `<option value="${ye(l.key)}">Folha ${h + 1}${l.folha?.nome ? " \xB7 " + ye(l.folha.nome) : ""}</option>`,
            )
            .join("") || '<option value="">sem folhas</option>',
        ),
    (O("#compList").innerHTML = Pe.length
      ? Pe.map(
          (l) =>
            `<div class="comp-row${l.id === kn ? " sel" : ""}" data-item="${l.id}"><span class="comp-nome">${ye(H2(l))}</span>${l.vazio ? '<span class="comp-tag warn">vazio</span>' : ""}<button type="button" class="btn small" data-trava="${l.id}" aria-pressed="${!!l.trava}" title="${l.trava ? "Destravar" : "Travar no lugar"}">${l.trava ? "travada" : "travar"}</button><button type="button" class="btn small" data-dup="${l.id}">duplicar</button><button type="button" class="btn small danger" data-delitem="${l.id}">tirar</button></div>`,
        ).join("")
      : '<p class="hint">Palco vazio. Escolha uma pe\xE7a acima e clique em adicionar.</p>'));
  let c = Cs();
  if (
    ((O("#compEdit").hidden = !c),
    (O("#compBusy").hidden = !ar),
    (O("#compUndo").disabled = ts <= 0),
    (O("#compRedo").disabled = ts >= Oi.length - 1),
    (O("#compVerVivo").checked = Wl),
    c)
  ) {
    (b0(c),
      document
        .querySelectorAll("#compEdit [data-tmode]")
        .forEach((f) => f.setAttribute("aria-pressed", String(f.dataset.tmode === Xl))));
    let l = c.tipo === "fichario" || c.tipo === "capaExt" || c.tipo === "elastico";
    O("#compAbRow").hidden = !l;
    let h = O("#compVirado");
    ((h.closest("label").hidden = !l), (h.checked = !!c.virado));
    let u = O("#compAb"),
      d = O("#compPag");
    (document.activeElement !== u && (u.value = c.ab || ""),
      (d.hidden = !["a", "p"].includes(c.ab || "")),
      (O("#compAngRow").hidden = (c.ab || "") !== "p"),
      document.activeElement !== O("#compAng") && (O("#compAng").value = c.ang === void 0 ? 180 : c.ang),
      (O("#compAngOut").textContent = Math.round(c.ang === void 0 ? 180 : c.ang) + "\xB0"),
      (d.max = Math.max(1, n.length)),
      document.activeElement !== d && (d.value = (+c.pag || 0) + 1),
      __corRow(c));
  }
}
var Iy,
  V2 = { ArrowLeft: 1, ArrowRight: 1, ArrowUp: 1, ArrowDown: 1, PageUp: 1, PageDown: 1 };
function G2(i) {
  let t = Cs();
  if (!t?.obj || t.trava) return !1;
  let e = i.shiftKey ? 1 : 5,
    n = Vt.getWorldDirection(new S());
  ((n.y = 0), n.lengthSq() < 1e-6 ? n.set(0, 0, -1) : n.normalize());
  let s = new S(-n.z, 0, n.x),
    r = new S();
  if (i.key === "ArrowRight") r.copy(s).multiplyScalar(e);
  else if (i.key === "ArrowLeft") r.copy(s).multiplyScalar(-e);
  else if (i.key === "ArrowUp") i.altKey ? r.set(0, e, 0) : r.copy(n).multiplyScalar(e);
  else if (i.key === "ArrowDown") i.altKey ? r.set(0, -e, 0) : r.copy(n).multiplyScalar(-e);
  else if (i.key === "PageUp") r.set(0, e, 0);
  else if (i.key === "PageDown") r.set(0, -e, 0);
  else return !1;
  return (
    (t.x = Math.round((+t.x || 0) + r.x)),
    (t.y = Math.round((+t.y || 0) + r.y)),
    (t.z = Math.round((+t.z || 0) + r.z)),
    ur(t),
    b0(t),
    Gt(300),
    clearTimeout(Iy),
    (Iy = setTimeout(() => {
      (rs(), jn(), nc());
    }, 500)),
    !0
  );
}
document.addEventListener("keydown", (i) => {
  if (!Un) return;
  let t = document.activeElement;
  if (!(t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) {
    if ((i.ctrlKey || i.metaKey) && i.key.toLowerCase() === "z")
      return (i.preventDefault(), e0(i.shiftKey ? 1 : -1));
    V2[i.key] && !i.ctrlKey && !i.metaKey && G2(i) && i.preventDefault();
  }
});
O("#secComp").addEventListener("click", (i) => {
  let t = i.target.closest("button");
  if (!t) {
    let e = i.target.closest("[data-item]");
    e && _a(e.dataset.item);
    return;
  }
  if (t.id === "comboSave") return HM();
  if (t.id === "compAdd") return O2();
  if (t.id === "compFit") return I2();
  if (t.id === "compGround") return Qg(Cs());
  if (t.id === "compRebake") return Qi();
  if (t.id === "compUndo") return e0(-1);
  if (t.id === "compRedo") return e0(1);
  if (t.dataset.delcombo) return VM(t.dataset.delcombo);
  if (t.dataset.usar) {
    let e = F.combos.get(t.dataset.usar);
    e &&
      (Ot({ ...e.config, miolo: (Zl(e) || Hn()).filter((n) => F.folhas.has(n)) }, !0),
      Zn(e.spread || 0),
      Ef(e.T || 0),
      Et("Combina\xE7\xE3o aplicada ao fich\xE1rio em edi\xE7\xE3o."));
    return;
  }
  if (t.dataset.dup) return B2(t.dataset.dup);
  if (t.dataset.delitem) return z2(t.dataset.delitem);
  if (t.dataset.tmode) return ((Xl = t.dataset.tmode), oe.setMode(Xl), an());
  if (t.dataset.pose) {
    let e = Cs();
    if (!e) return;
    let [n, s, r] = k2[t.dataset.pose];
    (Object.assign(e, { rx: n, ry: s, rz: r }), ur(e), Qg(e));
    return;
  }
  if (t.id === "cenaSave") {
    let e = O("#cenaNome");
    (X2(e.value.trim() || "Cena " + (F.cenas.size + 1)), (e.value = ""));
    return;
  }
  if (t.id === "cenaUpd") return $2();
  if (t.dataset.trava) return L2(t.dataset.trava);
  if (t.id === "compAssentarTodas") return zM();
  if (t.id === "compEnfileirar") return D2();
  if (t.id === "compCatalogo") return __cat();
  if (t.dataset.abrircena) return q2(t.dataset.abrircena);
  if (t.dataset.dupcena) return Y2(t.dataset.dupcena);
  if (t.dataset.rencena) {
    ((jo = t.dataset.rencena), zi(), O(`[data-rennome="${jo}"]`)?.focus());
    return;
  }
  if (t.dataset.okren) {
    let e = O(`[data-rennome="${t.dataset.okren}"]`);
    return $M(t.dataset.okren, e ? e.value : "");
  }
  if (t.dataset.delcena) return Z2(t.dataset.delcena);
});
O("#secComp").addEventListener("keydown", (i) => {
  let t = i.target.dataset?.rennome;
  t &&
    (i.key === "Enter" && (i.preventDefault(), $M(t, i.target.value)),
    i.key === "Escape" && ((jo = null), zi()));
});
O("#secComp").addEventListener("change", (i) => {
  let t = i.target,
    e = Cs();
  if (t.id === "compOn") return M0(t.checked);
  if (t.id === "compVerVivo") {
    ((Wl = t.checked), (Oe.visible = !Un || Wl));
    try {
      localStorage.setItem("somma-comp-vivo", t.checked ? "1" : "");
    } catch {}
    return Gt(600);
  }
  if (t.id === "compTipo") return an();
  if (t.id === "compAb" && e) return ((e.ab = t.value), an(), jn(), Qi([e]));
  if (t.id === "compVirado" && e) return ((e.virado = t.checked), jn(), Qi([e]));
  if (t.id === "compAng" && e) return ((e.ang = Qe(+t.value, 0, 180)), jn(), Qi([e]));
  if (t.id === "compPag" && e) return ((e.pag = Qe((+t.value || 1) - 1, 0, 99)), jn(), Qi([e]));
});
O("#secComp").addEventListener("input", (i) => {
  let t = i.target.dataset?.t;
  if (!t) return;
  let e = Cs();
  e && ((e[t] = +i.target.value || 0), ur(e), Gt(400), GM());
});
var t0 = 0;
function GM() {
  (clearTimeout(t0),
    (t0 = setTimeout(() => {
      (rs(), jn());
    }, 500)));
}
function jn() {
  clearTimeout(t0);
  let i = Un,
    t = Pe.map(
      ({
        id: e,
        tipo: n,
        combo: s,
        folha: r,
        adesivo: a,
        ab: o,
        pag: c,
        ang: l,
        virado: h,
        x: u,
        y: d,
        z: f,
        rx: p,
        ry: _,
        rz: g,
        cor: __k,
      }) => ({
        cor: __k || "",
        id: e,
        tipo: n,
        combo: s || "",
        folha: r || "",
        adesivo: a || "",
        ab: o || "",
        pag: +c || 0,
        ang: l === void 0 ? 180 : +l,
        virado: !!h,
        x: +u || 0,
        y: +d || 0,
        z: +f || 0,
        rx: +p || 0,
        ry: +_ || 0,
        rz: +g || 0,
      }),
    );
  Qt("composicao/atual", { itens: t, ligada: i }, !1);
}
var ef = null,
  Oi = [],
  ts = -1,
  ql = !1,
  WM = () =>
    Pe.map(
      ({
        id: i,
        tipo: t,
        combo: e,
        folha: n,
        adesivo: s,
        ab: r,
        pag: a,
        ang: o,
        virado: c,
        x: l,
        y: h,
        z: u,
        rx: d,
        ry: f,
        rz: p,
        cor: __k,
      }) => ({
        cor: __k || "",
        id: i,
        tipo: t,
        combo: e || "",
        folha: n || "",
        adesivo: s || "",
        ab: r || "",
        pag: +a || 0,
        ang: o === void 0 ? 180 : +o,
        virado: !!c,
        x: +l || 0,
        y: +h || 0,
        z: +u || 0,
        rx: +d || 0,
        ry: +f || 0,
        rz: +p || 0,
      }),
    );
function rs() {
  if (ql) return;
  let i = WM();
  (ts >= 0 && JSON.stringify(Oi[ts]) === JSON.stringify(i)) ||
    (Oi.splice(ts + 1), Oi.push(i), Oi.length > 40 && Oi.shift(), (ts = Oi.length - 1), an());
}
function e0(i) {
  let t = ts + i;
  if (t < 0 || t >= Oi.length) return Et(i < 0 ? "Nada para desfazer" : "Nada para refazer");
  ((ts = t), (ql = !0));
  try {
    Jl(JSON.parse(JSON.stringify(Oi[ts])));
  } finally {
    ql = !1;
  }
  (jn(), an());
}
function Jl(i) {
  if (!Array.isArray(i)) return;
  if ((Oi.length || (Oi.push(i.map((r) => ({ ...r }))), (ts = 0)), ar)) {
    ef = i;
    return;
  }
  let t = (r, a) =>
      r.tipo === a.tipo &&
      (r.folha || "") === (a.folha || "") &&
      (r.adesivo || "") === (a.adesivo || "") &&
      Kg(r) === Kg(a),
    e = new Map(Pe.map((r) => [r.id, r])),
    n = [],
    s = !1;
  for (let r of i) {
    let a = e.get(r.id);
    a && t(a, r)
      ? (e.delete(r.id),
        Object.assign(a, {
          x: r.x,
          y: r.y,
          z: r.z,
          rx: r.rx,
          ry: r.ry,
          rz: r.rz,
          ab: r.ab || "",
          pag: r.pag || 0,
          ang: r.ang === void 0 ? 180 : +r.ang,
          virado: !!r.virado,
        }),
        ur(a),
        n.push(a))
      : (a && (e.delete(r.id), a.obj && mf(a.obj)), n.push({ ...r, obj: null }), (s = !0));
  }
  for (let r of e.values()) (r.obj && mf(r.obj), (s = !0));
  ((Pe.length = 0),
    Pe.push(...n),
    kn && !Pe.some((r) => r.id === kn) && ((kn = null), oe.detach()),
    an(),
    Gt(600),
    Un && s && Qi());
}
var gi = null,
  jo = null;
function W2() {
  try {
    let i = En.getBoundingClientRect(),
      t = (i.width || 16) / Math.max(1, i.height || 9),
      e = 260,
      n = Math.max(1, Math.round(e / t)),
      s = oe.visible;
    oe.visible = !1;
    let r = sc(e, n, () => (Qo(() => pe.render(Ae, Vt)), En.toDataURL("image/jpeg", 0.6)));
    return ((oe.visible = s), Gt(300), r.length < 9e4 ? r : "");
  } catch {
    return "";
  }
}
var XM = (i) => ({
  nome: (i || "Cena").slice(0, 40),
  itens: WM(),
  cam: wf(),
  fundo: {
    fundo1: F.config.fundo1,
    fundo2: F.config.fundo2,
    fundoGrad: !!F.config.fundoGrad,
    textura: F.config.textura || null,
    corTextura: F.config.corTextura,
    luz: F.config.luz || "estudio",
    foco: +F.config.foco || 45,
    ciclorama: !!F.config.ciclorama,
  },
  ocultos: [...vn],
  explode: +yt.explode || 0,
  thumb: W2(),
});
function X2(i) {
  if (!Pe.length) return Et("O palco est\xE1 vazio");
  let t = Jn(),
    e = { ...XM(i), criadoEm: new Date().toISOString() };
  (F.cenas.set(t, { ...e, _id: t }), (gi = t), zi(), Qt("cenas/" + t, e, !1), Et("Cena salva"));
}
function $2() {
  let i = gi && F.cenas.get(gi);
  if (!i) return;
  let t = { ...XM(i.nome), criadoEm: i.criadoEm || new Date().toISOString() };
  (F.cenas.set(gi, { ...t, _id: gi }), zi(), Qt("cenas/" + gi, t, !1), Et("Cena atualizada"));
}
function q2(i) {
  let t = F.cenas.get(i);
  if (t) {
    ((gi = i), t.fundo && Ot({ ...t.fundo }, !0), d0(+t.explode || 0), vn.clear());
    for (let e of t.ocultos || []) Zo.some((n) => n[0] === e) && vn.add(e);
    (Tf(), tc(), (ql = !0));
    try {
      Jl(JSON.parse(JSON.stringify(t.itens || [])));
    } finally {
      ql = !1;
    }
    (rs(), jn(), Un || M0(!0), t.cam?.p && t.cam?.t && xM(t.cam.p, t.cam.t), zi(), Gt(1200));
  }
}
function Y2(i) {
  let t = F.cenas.get(i);
  if (!t) return;
  let e = Jn(),
    n = { ...t, nome: (t.nome + " (c\xF3pia)").slice(0, 40), criadoEm: new Date().toISOString() };
  (delete n._id, F.cenas.set(e, { ...n, _id: e }), (gi = e), zi(), Qt("cenas/" + e, n, !1));
}
function $M(i, t) {
  let e = F.cenas.get(i);
  if (!e || !t.trim()) return ((jo = null), zi());
  ((e.nome = t.trim().slice(0, 40)), (jo = null), zi(), Qt("cenas/" + i, { nome: e.nome }));
}
function Z2(i) {
  (F.cenas.delete(i), gi === i && (gi = null), zi(), hr("cenas/" + i));
}
function zi() {
  let i = O("#cenaList");
  if (!i) return;
  let t = [...F.cenas.values()].sort((n, s) => (n.criadoEm || "").localeCompare(s.criadoEm || ""));
  i.innerHTML = t.length
    ? t
        .map((n) =>
          n._id === jo
            ? `<div class="cena-row"><input type="text" class="sel" data-rennome="${n._id}" value="${ye(n.nome)}" maxlength="40" aria-label="Novo nome"><button type="button" class="btn small" data-okren="${n._id}">ok</button></div>`
            : `<div class="cena-row${n._id === gi ? " sel" : ""}">
        ${n.thumb ? `<img class="cena-mini" src="${n.thumb}" alt="">` : '<span class="cena-mini vazia"></span>'}
        <span class="comp-nome">${ye(n.nome)}<small>${(n.itens || []).length} ${(n.itens || []).length === 1 ? "pe\xE7a" : "pe\xE7as"}</small></span>
        <button type="button" class="btn small" data-abrircena="${n._id}">abrir</button>
        <button type="button" class="btn small" data-dupcena="${n._id}">duplicar</button>
        <button type="button" class="btn small" data-rencena="${n._id}">renomear</button>
        <button type="button" class="btn small danger" data-delcena="${n._id}">excluir</button>
      </div>`,
        )
        .join("")
    : '<p class="hint">Monte o palco e salve como cena. A cena guarda as pe\xE7as, a c\xE2mera, o fundo e o que est\xE1 escondido.</p>';
  let e = O("#cenaUpd");
  if (e) {
    let n = gi && F.cenas.get(gi);
    ((e.disabled = !n), (e.textContent = n ? `Atualizar "${n.nome}"` : "Atualizar esta cena"));
  }
}
var Yl = 0;
try {
  Yl = +localStorage.getItem("somma-exp-res") || 0;
} catch {}
function ic() {
  let i = En.getBoundingClientRect(),
    t = (i.width || 16) / Math.max(1, i.height || 9),
    e = pe.capabilities.maxTextureSize || 4096,
    n = Math.min(Yl || Math.round((i.width || 1e3) * Math.min(devicePixelRatio, 2)), e),
    s = Math.round(n / t);
  s > e && ((s = e), (n = Math.round(s * t)));
  let W = Math.max(2, n),
    H = Math.max(2, s),
    ar = typeof __gw == "object" && __gw ? __gw.ar : "atual";
  if (ar && ar !== "atual") {
    let L = Math.max(W, H),
      pr = ar.split(":").map(Number),
      a = pr[0],
      b = pr[1];
    a > 0 &&
      b > 0 &&
      (a >= b ? ((W = L), (H = Math.round((L * b) / a))) : ((H = L), (W = Math.round((L * a) / b))),
      W > e && ((H = Math.round((H * e) / W)), (W = e)),
      H > e && ((W = Math.round((W * e) / H)), (H = e)));
  }
  return { W: Math.max(2, W), H: Math.max(2, H) };
}
function __enq(W, H) {
  let cb = O("#expCentro");
  if (cb && !cb.checked) return () => {};
  let b = new en();
  Oe.visible && b.expandByObject(Oe);
  Un && sn.visible && b.expandByObject(sn);
  if (b.isEmpty()) return () => {};
  let p0 = Vt.position.clone(),
    t0 = ie.target.clone(),
    a0 = Vt.aspect,
    c = b.getCenter(new S()),
    dir = Vt.position.clone().sub(ie.target);
  if (dir.lengthSq() < 1e-6) return () => {};
  dir.normalize();
  let volta = () => {
      (Vt.position.copy(p0), ie.target.copy(t0), (Vt.aspect = a0), Vt.updateProjectionMatrix(), ie.update());
    },
    up = new S(0, 1, 0),
    rt = new S().crossVectors(up, dir);
  rt.lengthSq() < 1e-6 ? rt.set(1, 0, 0) : rt.normalize();
  up.crossVectors(dir, rt).normalize();
  let fv = (Vt.fov * Math.PI) / 180,
    th = Math.tan(fv / 2),
    asp = Math.max(0.001, W / H),
    tw = th * asp,
    P = new S(),
    mn = b.min,
    mx = b.max,
    dm = 0;
  for (let i = 0; i < 8; i++) {
    P.set(i & 1 ? mx.x : mn.x, i & 2 ? mx.y : mn.y, i & 4 ? mx.z : mn.z).sub(c);
    let px = P.dot(rt),
      py = P.dot(up),
      pz = P.dot(dir);
    dm = Math.max(dm, pz + Math.abs(px) / tw, pz + Math.abs(py) / th);
  }
  if (!(dm > 0)) return volta;
  (Vt.position.copy(c).addScaledVector(dir, dm * 1.08), ie.target.copy(c), (Vt.aspect = asp));
  for (let it = 0; it < 7; it++) {
    (Vt.updateProjectionMatrix(),
      Vt.updateMatrixWorld(!0),
      Vt.matrixWorldInverse.copy(Vt.matrixWorld).invert());
    let x0 = 1e9,
      x1 = -1e9,
      y0 = 1e9,
      y1 = -1e9;
    for (let i = 0; i < 8; i++) {
      P.set(i & 1 ? mx.x : mn.x, i & 2 ? mx.y : mn.y, i & 4 ? mx.z : mn.z).project(Vt);
      ((x0 = Math.min(x0, P.x)),
        (x1 = Math.max(x1, P.x)),
        (y0 = Math.min(y0, P.y)),
        (y1 = Math.max(y1, P.y)));
    }
    if (!isFinite(x0) || !isFinite(y0)) break;
    let cx = (x0 + x1) / 2,
      cy = (y0 + y1) / 2,
      ex = Math.max((x1 - x0) / 2, 1e-4),
      ey = Math.max((y1 - y0) / 2, 1e-4),
      dist = Vt.position.distanceTo(ie.target),
      dx = cx * tw * dist,
      dy = cy * th * dist;
    (Vt.position.addScaledVector(rt, dx).addScaledVector(up, dy),
      ie.target.addScaledVector(rt, dx).addScaledVector(up, dy));
    let k = Math.max(ex, ey) / 0.88;
    if (!(k > 0) || !isFinite(k)) break;
    let nd = Math.max(1, dist * k);
    Vt.position.copy(ie.target).addScaledVector(dir, nd);
    if (Math.abs(k - 1) < 0.004 && Math.abs(cx) < 0.004 && Math.abs(cy) < 0.004) break;
  }
  return (Vt.updateProjectionMatrix(), ie.update(), volta);
}
function sc(i, t, e) {
  let n = pe.getPixelRatio(),
    s = Me.shadow.mapSize.x,
    r = i >= 3e3 && s < 4096;
  (r && (Me.shadow.map?.dispose(), (Me.shadow.map = null), Me.shadow.mapSize.set(4096, 4096)),
    pe.setPixelRatio(1),
    pe.setSize(i, t, !1),
    (Vt.aspect = i / t),
    Vt.updateProjectionMatrix());
  let __L = [],
    __k = 1.28,
    __ei = Ae.environmentIntensity;
  (Ae.traverse((__o) => {
    __o.isLight && (__L.push([__o, __o.intensity]), (__o.intensity *= __k));
  }),
    typeof __ei == "number" && (Ae.environmentIntensity = __ei * __k));
  try {
    return e();
  } finally {
    for (let [__o, __v] of __L) __o.intensity = __v;
    typeof __ei == "number" && (Ae.environmentIntensity = __ei);
    (r && (Me.shadow.map?.dispose(), (Me.shadow.map = null), Me.shadow.mapSize.set(s, s)),
      pe.setPixelRatio(n),
      Vl());
  }
}
document.addEventListener("click", (ev) => {
  let b = ev.target && ev.target.closest && ev.target.closest("#expProp [data-prop]");
  b && typeof __gw == "object" && __gw && ((__gw.ar = b.dataset.prop), S0());
});
function S0() {
  document
    .querySelectorAll("[data-res]")
    .forEach((s) => s.setAttribute("aria-pressed", String(+s.dataset.res === Yl)));
  let __ar = typeof __gw == "object" && __gw ? __gw.ar : "atual";
  document
    .querySelectorAll("#expProp [data-prop]")
    .forEach((s) => s.setAttribute("aria-pressed", String(s.dataset.prop === __ar)));
  let i = O("#expResHint");
  if (!i) return;
  let { W: t, H: e } = ic(),
    n = (s) => ((s / 300) * 2.54).toFixed(1).replace(".", ",");
  i.textContent = `${t} \xD7 ${e} px \xB7 ${n(t)} \xD7 ${n(e)} cm impressos a 300 dpi`;
}
var Lf =
  (i, t) =>
  async (...e) => {
    try {
      return await t(...e);
    } catch (n) {
      (ge(i, n), Et("N\xE3o deu para gerar: " + (n?.message || "erro")));
    }
  };
O("#expPng").onclick = Lf("imagem PNG", async () => {
  let i = O("#expTransp")?.checked,
    t = Ae.background,
    e = oe.visible,
    n = Dn.material,
    s = es.visible;
  (i && ((Ae.background = null), pe.setClearColor(0, 0), (Dn.material = Nl), (es.visible = !1)),
    (oe.visible = !1));
  let { W: r, H: a } = ic(),
    o = () => (Qo(() => pe.render(Ae, Vt)), __shot()),
    c,
    qq = __enq(r, a);
  r > 2600 && Et("Gerando a imagem em " + r + " \xD7 " + a + "\u2026");
  try {
    c = sc(r, a, o);
  } catch (h) {
    (ge("imagem grande", h), Et("N\xE3o coube nesse tamanho, saiu no tamanho da tela"), (c = o()));
  } finally {
    qq();
  }
  let l = If(c);
  ((oe.visible = e), i && ((Ae.background = t), (Dn.material = n), (es.visible = s)), Gt(300));
  try {
    await Ma(Un ? "composicao-somma.png" : "fichario-somma.png", l);
  } catch (h) {
    h?.code !== "declined" && Et("N\xE3o foi poss\xEDvel baixar");
  }
});
var Hg = new In({
  uniforms: { perto: { value: 0 }, longe: { value: 1e3 } },
  vertexShader:
    "varying float vD; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vD = -mv.z; gl_Position = projectionMatrix * mv; }",
  fragmentShader:
    "varying float vD; uniform float perto; uniform float longe; void main(){ float t = clamp((vD - perto) / max(0.001, longe - perto), 0.0, 1.0); gl_FragColor = vec4(vec3(1.0 - t), 1.0); }",
  side: Be,
});
async function j2() {
  let i = Un && sn.children.length ? sn : Oe;
  if (($t.setFromObject(i), $t.isEmpty())) return Et("Nada para medir");
  let t = [];
  for (let f of [$t.min.x, $t.max.x])
    for (let p of [$t.min.y, $t.max.y]) for (let _ of [$t.min.z, $t.max.z]) t.push(new S(f, p, _));
  let e = 1 / 0,
    n = -1 / 0;
  for (let f of t) {
    let p = Vt.position.distanceTo(f);
    ((e = Math.min(e, p)), (n = Math.max(n, p)));
  }
  ((Hg.uniforms.perto.value = e), (Hg.uniforms.longe.value = n));
  let s = Ae.background,
    r = oe.visible,
    a = es.visible,
    o = Dn.visible;
  ((Ae.background = null),
    pe.setClearColor(0, 1),
    (oe.visible = !1),
    (es.visible = !1),
    (Dn.visible = !1),
    (Ae.overrideMaterial = Hg));
  let c = () => (Qo(() => pe.render(Ae, Vt)), En.toDataURL("image/png")),
    { W: l, H: h } = ic(),
    u;
  try {
    u = sc(l, h, c);
  } catch (f) {
    (ge("mapa de profundidade", f), (u = c()));
  }
  ((Ae.overrideMaterial = null),
    (Ae.background = s),
    pe.setClearColor(0, 0),
    (oe.visible = r),
    (es.visible = a),
    (Dn.visible = o),
    Gt(300));
  let d = If(u);
  try {
    (await Ma("fichario-profundidade.png", d), Et("Branco \xE9 o mais perto da c\xE2mera"));
  } catch (f) {
    f?.code !== "declined" && Et("N\xE3o foi poss\xEDvel baixar");
  }
}
async function K2() {
  let i = F.config.vistas || [];
  if (!i.length) return Et("Guarde pelo menos uma vista primeiro");
  let t = wf(),
    e = oe.visible,
    { W: n, H: s } = ic();
  oe.visible = !1;
  try {
    await Q2(i, n, s);
  } finally {
    (Vt.position.set(t.p[0], t.p[1], t.p[2]),
      ie.target.set(t.t[0], t.t[1], t.t[2]),
      (le.t = 1),
      ie.update(),
      (oe.visible = e),
      Gt(600));
  }
  Et("Pronto: " + i.length + (i.length === 1 ? " imagem" : " imagens"));
}
var qM = (i) =>
  (i || "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase();
async function J2() {
  let i = [...vn],
    t = wf(),
    e = oe.visible,
    { W: n, H: s } = ic(),
    r = new S().copy(Vt.position).sub(ie.target).normalize();
  (r.lengthSq() || r.set(-0.32, 0.72, 0.62).normalize(), (oe.visible = !1), (le.t = 1));
  let a = 0;
  try {
    for (let [o, c] of Zo) {
      if (o === "sombra") continue;
      vn.clear();
      for (let [E] of Zo) E !== o && E !== "sombra" && vn.add(E);
      (Yo(), $t.makeEmpty());
      for (let E of zo(o)) E && $t.expandByObject(E);
      if ($t.isEmpty()) continue;
      let l = $t.getCenter(new S()),
        h = r.clone(),
        u = new S().crossVectors(h, new S(0, 1, 0));
      u.lengthSq() < 1e-6 ? u.set(1, 0, 0) : u.normalize();
      let d = new S().crossVectors(u, h).normalize(),
        f = 0,
        p = 0,
        _ = 0;
      for (let E of [$t.min.x, $t.max.x])
        for (let w of [$t.min.y, $t.max.y])
          for (let T of [$t.min.z, $t.max.z])
            (ua.set(E, w, T).sub(l),
              (f = Math.max(f, Math.abs(ua.dot(u)))),
              (p = Math.max(p, Math.abs(ua.dot(d)))),
              (_ = Math.max(_, Math.abs(ua.dot(h)))));
      ((f = Math.max(f, 6)), (p = Math.max(p, 6)));
      let g = Vt.fov * Ie,
        m = 2 * Math.atan(Math.tan(g / 2) * Vt.aspect),
        x = Math.max(f / Math.tan(m / 2), p / Math.tan(g / 2)) * 1.12 + _;
      (Vt.position.copy(l).addScaledVector(r, x),
        ie.target.copy(l),
        (ie.maxDistance = Math.max(ie.maxDistance, x * 1.3)),
        (le.t = 1),
        ie.update(),
        Vt.updateMatrixWorld(!0),
        Et("Pe\xE7a: " + c));
      let v = () => (Qo(() => pe.render(Ae, Vt)), __shot()),
        y;
      try {
        y = sc(n, s, v);
      } catch (E) {
        (ge("pe\xE7a " + c, E), (y = v()));
      }
      try {
        await Ma("somma-peca-" + qM(c) + ".png", If(y));
      } catch (E) {
        if (E?.code === "declined") break;
        Et("N\xE3o deu para baixar " + c);
      }
      (a++, await new Promise((E) => setTimeout(E, 400)));
    }
  } finally {
    vn.clear();
    for (let o of i) vn.add(o);
    ((Mn = !0),
      tc(),
      Vt.position.set(t.p[0], t.p[1], t.p[2]),
      ie.target.set(t.t[0], t.t[1], t.t[2]),
      (le.t = 1),
      ie.update(),
      (oe.visible = e),
      Gt(900));
  }
  Et(a + (a === 1 ? " pe\xE7a exportada" : " pe\xE7as exportadas"));
}
async function Q2(i, t, e) {
  for (let n = 0; n < i.length; n++) {
    let s = i[n];
    (Vt.position.set(s.p[0], s.p[1], s.p[2]),
      ie.target.set(s.t[0], s.t[1], s.t[2]),
      (le.t = 1),
      ie.update(),
      Vt.updateMatrixWorld(!0),
      Et(`Vista ${n + 1} de ${i.length}: ${s.nome}`));
    let r = () => (Qo(() => pe.render(Ae, Vt)), __shot()),
      a;
    try {
      a = sc(t, e, r);
    } catch (l) {
      (ge("vista " + s.nome, l), (a = r()));
    }
    let o = If(a),
      c = "somma-" + (qM(s.nome) || "vista-" + (n + 1)) + ".png";
    try {
      await Ma(c, o);
    } catch (l) {
      if (l?.code === "declined") break;
      Et("N\xE3o foi poss\xEDvel baixar " + c);
    }
    await new Promise((l) => setTimeout(l, 400));
  }
}
var __crcT = null,
  __gw = { ar: "atual", fr: 36, fps: 20 };
function __crc(u) {
  __crcT ||
    (__crcT = (() => {
      let t = [],
        c;
      for (let n = 0; n < 256; n++) {
        c = n;
        for (let k = 0; k < 8; k++) c = c & 1 ? 3988292384 ^ (c >>> 1) : c >>> 1;
        t[n] = c >>> 0;
      }
      return t;
    })());
  let c = -1;
  for (let i = 0; i < u.length; i++) c = __crcT[(c ^ u[i]) & 255] ^ (c >>> 8);
  return (c ^ -1) >>> 0;
}
function __b64u(d) {
  let t = d.indexOf(","),
    s = atob(d.slice(t + 1)),
    u = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
  return u;
}
function __zip(fs) {
  let pa = [],
    ce = [],
    off = 0,
    en = new TextEncoder();
  for (let [nm, da] of fs) {
    let nb = en.encode(nm),
      cr = __crc(da),
      h = new DataView(new ArrayBuffer(30));
    (h.setUint32(0, 67324752, !0),
      h.setUint16(4, 20, !0),
      h.setUint32(14, cr, !0),
      h.setUint32(18, da.length, !0),
      h.setUint32(22, da.length, !0),
      h.setUint16(26, nb.length, !0),
      pa.push(h.buffer, nb, da));
    let c = new DataView(new ArrayBuffer(46));
    (c.setUint32(0, 33639248, !0),
      c.setUint16(4, 20, !0),
      c.setUint16(6, 20, !0),
      c.setUint32(16, cr, !0),
      c.setUint32(20, da.length, !0),
      c.setUint32(24, da.length, !0),
      c.setUint16(28, nb.length, !0),
      c.setUint32(42, off, !0),
      ce.push(c.buffer, nb),
      (off += 30 + nb.length + da.length));
  }
  let cs = ce.reduce((a, b) => a + (b.byteLength || b.length), 0),
    e = new DataView(new ArrayBuffer(22));
  return (
    e.setUint32(0, 101010256, !0),
    e.setUint16(8, fs.length, !0),
    e.setUint16(10, fs.length, !0),
    e.setUint32(12, cs, !0),
    e.setUint32(16, off, !0),
    new Blob([...pa, ...ce, e.buffer], { type: "application/zip" })
  );
}
function __dims() {
  let { W: w, H: h } = ic();
  if (__gw.ar === "atual") return { W: w, H: h };
  let L = Math.max(w, h),
    [a, b] = __gw.ar.split(":").map(Number),
    W,
    H;
  a >= b ? ((W = L), (H = Math.round((L * b) / a))) : ((H = L), (W = Math.round((L * a) / b)));
  let m = pe.capabilities.maxTextureSize || 4096;
  return (
    W > m && ((H = Math.round((H * m) / W)), (W = m)),
    H > m && ((W = Math.round((W * m) / H)), (H = m)),
    { W: Math.max(2, W), H: Math.max(2, H) }
  );
}
async function __orbit(cb) {
  let p0 = Vt.position.clone(),
    t0 = ie.target.clone(),
    gz = oe.visible;
  ((oe.visible = !1), (le.t = 1));
  let rx = p0.x - t0.x,
    rz = p0.z - t0.z,
    ry = p0.y - t0.y,
    n = Math.max(2, __gw.fr);
  try {
    for (let i = 0; i < n; i++) {
      let a = (i / n) * Math.PI * 2,
        x = rx * Math.cos(a) - rz * Math.sin(a),
        z = rx * Math.sin(a) + rz * Math.cos(a);
      if (
        (Vt.position.set(t0.x + x, t0.y + ry, t0.z + z),
        ie.target.copy(t0),
        Vt.lookAt(t0),
        Vt.updateMatrixWorld(!0),
        await cb(i, n))
      )
        break;
    }
  } finally {
    (Vt.position.copy(p0), ie.target.copy(t0), (le.t = 1), ie.update(), (oe.visible = gz), Gt(900));
  }
}
var __anim = "giro",
  __giroPose = "deitado",
  __enqDims = null;
async function __roda(cb) {
  let qa = __enqDims ? __enq(__enqDims[0], __enqDims[1]) : () => {};
  if (__anim === "giro") {
    let r0 = Oe.rotation.x,
      emPe = __giroPose === "pe";
    emPe &&
      ((Oe.rotation.x = Math.PI / 2),
      (Mn = !0),
      Yo(),
      (Mn = !1),
      qa(),
      (qa = __enqDims ? __enq(__enqDims[0], __enqDims[1]) : () => {}));
    try {
      return await __orbit(cb);
    } finally {
      (qa(), emPe && ((Oe.rotation.x = r0), (Mn = !0), Yo(), (Mn = !1), Gt(800)));
    }
  }
  let n = __gw.fr,
    T0 = yt.T,
    sp0 = yt.spread,
    ex0 = +yt.explode || 0,
    gz = oe.visible;
  ((oe.visible = !1), (le.t = 1));
  try {
    if (__anim === "abrir") {
      for (let i = 0; i < n; i++)
        if (((yt.T = yt.Ttarget = 1 - i / (n - 1)), Yo(), (Mn = !1), await cb(i, n))) break;
    } else if (__anim === "montagem") {
      for (let i = 0; i < n; i++)
        if (((yt.explode = 160 * (1 - i / (n - 1))), Yo(), (Mn = !1), await cb(i, n))) break;
    } else {
      let tot = Math.max(1, yt.sheets.length - 2),
        per = 6,
        N = tot * per;
      yt.T = yt.Ttarget = 0;
      for (let i = 0; i < N; i++) {
        let k = Math.floor(i / per),
          ph = (i % per) / per;
        for (let s of yt.sheets) s.fixed === void 0 && (s.p = s.i < k ? 1 : s.i === k ? ph : 0);
        if ((Yo(), (Mn = !1), await cb(i, N))) break;
      }
    }
  } finally {
    ((yt.T = yt.Ttarget = T0),
      (yt.explode = ex0),
      Zn(sp0, !1),
      (Mn = !0),
      Yo(),
      (Mn = !1),
      (oe.visible = gz),
      Gt(900));
  }
}
async function __giroPng() {
  let tr = O("#expTransp")?.checked,
    bg = Ae.background,
    gm = Dn.material,
    cv = es.visible,
    { W, H } = __dims(),
    fs = [];
  (tr && ((Ae.background = null), pe.setClearColor(0, 0), (Dn.material = Nl), (es.visible = !1)),
    Et("Gerando a anima\xE7\xE3o em " + W + " \xD7 " + H + "…"));
  __enqDims = [W, H];
  try {
    await __roda(async (i, n) => {
      let d;
      try {
        d = sc(W, H, () => (Qo(() => pe.render(Ae, Vt)), __shot()));
      } catch (e) {
        return (ge("quadro " + (i + 1), e), !0);
      }
      (fs.push(["somma-" + __anim + "-" + String(i + 1).padStart(3, "0") + ".png", __b64u(d)]),
        i % 6 === 5 && Et("Quadro " + (i + 1) + " de " + n),
        await new Promise((r) => setTimeout(r, 0)));
    });
  } finally {
    ((__enqDims = null),
      tr && ((Ae.background = bg), pe.setClearColor(0, 0), (Dn.material = gm), (es.visible = cv)),
      Gt(600));
  }
  if (!fs.length) return;
  Et("Montando o arquivo…");
  try {
    (await Ma("somma-" + __anim + "-png.zip", __zip(fs), "application/zip"),
      Et(fs.length + " quadros no zip"));
  } catch (e) {
    e?.code !== "declined" && Et("N\xE3o foi poss\xEDvel baixar");
  }
}
async function __giroWebm() {
  if (!window.MediaRecorder || !En.captureStream) return Et("Este navegador n\xE3o grava v\xEDdeo");
  let mt = [
    "video/mp4;codecs=avc1.42E01E",
    "video/mp4;codecs=avc1",
    "video/mp4",
    "video/webm;codecs=vp9",
    "video/webm;codecs=vp8",
    "video/webm",
  ].find((m) => {
    try {
      return MediaRecorder.isTypeSupported(m);
    } catch {
      return !1;
    }
  });
  if (!mt) return Et("Este navegador n\xE3o grava v\xEDdeo");
  let vext = mt.indexOf("mp4") >= 0 ? "mp4" : "webm",
    vmime = vext === "mp4" ? "video/mp4" : "video/webm";
  let f = __gw.fps,
    vd = __dims(),
    vW = vd.W,
    vH = vd.H,
    gc = document.createElement("canvas");
  ((gc.width = vW), (gc.height = vH));
  let gx = gc.getContext("2d"),
    st = gc.captureStream(f),
    vbr = Math.min(8e7, Math.max(1e7, Math.round(vW * vH * f * 0.2))),
    rc = new MediaRecorder(st, { mimeType: mt, videoBitsPerSecond: vbr }),
    ch = [];
  rc.ondataavailable = (e) => e.data.size && ch.push(e.data);
  let fim = new Promise((r) => (rc.onstop = r));
  (Et("Gravando a anima\xE7\xE3o…"), void 0);
  let vpr = pe.getPixelRatio(),
    vsm = Me.shadow.mapSize.x,
    vbig = vW >= 3e3 && vsm < 4096;
  vbig && (Me.shadow.map?.dispose(), (Me.shadow.map = null), Me.shadow.mapSize.set(4096, 4096));
  (pe.setPixelRatio(1), pe.setSize(vW, vH, !1), (Vt.aspect = vW / vH), Vt.updateProjectionMatrix());
  let vL = [],
    vkk = 1.28,
    vei = Ae.environmentIntensity;
  Ae.traverse((vo) => {
    vo.isLight && (vL.push([vo, vo.intensity]), (vo.intensity *= vkk));
  });
  typeof vei == "number" && (Ae.environmentIntensity = vei * vkk);
  rc.start();
  let vt0 = performance.now(),
    vk = 0;
  __enqDims = [vW, vH];
  try {
    await __roda(async () => {
      (Qo(() => pe.render(Ae, Vt)),
        (gx.filter = __grade() || "none"),
        gx.clearRect(0, 0, gc.width, gc.height),
        gx.drawImage(En, 0, 0, gc.width, gc.height),
        vk++);
      let va = vt0 + (vk * 1e3) / f - performance.now();
      await new Promise((r) => setTimeout(r, Math.max(0, va)));
    });
  } finally {
    __enqDims = null;
    for (let [vo, vv] of vL) vo.intensity = vv;
    typeof vei == "number" && (Ae.environmentIntensity = vei);
    vbig && (Me.shadow.map?.dispose(), (Me.shadow.map = null), Me.shadow.mapSize.set(vsm, vsm));
    (pe.setPixelRatio(vpr),
      Vl(),
      rc.state !== "inactive" && rc.stop(),
      await fim,
      st.getTracks().forEach((t) => t.stop()));
  }
  if (!ch.length) return Et("A grava\xE7\xE3o saiu vazia");
  try {
    (await Ma("somma-" + __anim + "." + vext, new Blob(ch, { type: vmime }), vmime),
      Et("V\xEDdeo " + vext.toUpperCase() + " pronto"));
  } catch (e) {
    e?.code !== "declined" && Et("N\xE3o foi poss\xEDvel baixar");
  }
}
O("#expPng")?.insertAdjacentHTML(
  "afterend",
  '<div id="giroBox" style="margin-top:10px"><div class="hint" style="margin-bottom:6px">Giro de 360\xB0 em volta da pe\xE7a, partindo do enquadramento atual</div><div class="row" style="gap:6px;flex-wrap:wrap"><label class="check">quadros <select id="giroFr" class="sel mini"><option value="24">24</option><option value="36" selected>36</option><option value="48">48</option><option value="60">60</option></select></label><label class="check">formato <select id="giroAr" class="sel mini"><option value="atual">tela</option><option value="1:1">1:1</option><option value="16:9">16:9 deitado</option><option value="9:16">9:16 em p\xE9</option><option value="4:5">4:5</option></select></label><label class="check">fps do v\xEDdeo <select id="giroFps" class="sel mini"><option value="12">12</option><option value="20" selected>20</option><option value="30">30</option></select></label></div><div class="row" style="gap:6px;margin-top:6px"><button type="button" class="btn" id="giroPng">giro em PNG (zip)</button><button type="button" class="btn" id="giroWebm">giro em v\xEDdeo</button></div></div>',
);
O("#giroFr") && (O("#giroFr").onchange = (e) => (__gw.fr = +e.target.value));
O("#giroAr") && (O("#giroAr").onchange = (e) => (__gw.ar = e.target.value));
O("#giroFps") && (O("#giroFps").onchange = (e) => (__gw.fps = +e.target.value));
O("#giroPng") && (O("#giroPng").onclick = Lf("giro em PNG", __giroPng));
O("#giroWebm") && (O("#giroWebm").onclick = Lf("giro em v\xEDdeo", __giroWebm));
O("#expProf") && (O("#expProf").onclick = Lf("mapa de profundidade", j2));
O("#expVistas") && (O("#expVistas").onclick = Lf("exportar as vistas", K2));
O("#expPecas") && (O("#expPecas").onclick = Lf("exportar as pe\xE7as", J2));
O("#cicOn") && (O("#cicOn").onchange = (i) => Ot({ ciclorama: i.target.checked }, !0));
O("#cicCor") && (O("#cicCor").oninput = (i) => Ot({ cicCor: i.target.value }));
O("#cicCorOff") && (O("#cicCorOff").onclick = () => Ot({ cicCor: null }, !0));
O("#corCorte") && (O("#corCorte").oninput = (i) => Ot({ corCorte: i.target.value }));
O("#compAssentar") &&
  (O("#compAssentar").onchange = (i) => {
    $l = i.target.checked;
    try {
      localStorage.setItem("somma-assentar", $l ? "1" : "0");
    } catch {}
  });
O("#compAssentar") && (O("#compAssentar").checked = $l);
O("#compEnfileirar")?.insertAdjacentHTML(
  "afterend",
  '<button type="button" class="btn small" id="compCatalogo" title="Monta seis fich\xE1rios num arranjo de cat\xE1logo: tr\xEAs encostados atr\xE1s, um em p\xE9 entreaberto e dois deitados na frente">cena de cat\xE1logo</button>',
);
async function __cat() {
  let cs = [...F.combos.values()]
    .sort((a, b) => (a.criadoEm || "").localeCompare(b.criadoEm || ""))
    .map((c) => c._id);
  if (!cs.length) return Et("Salve pelo menos um fich\xE1rio primeiro, em Combina\xE7\xF5es");
  let L = [
      [0, -210, 0, 0, -90, 0, "f", 180],
      [1, -165, 4, 0, -90, 0, "f", 180],
      [2, -120, 8, 0, -90, 0, "f", 180],
      [3, 130, -20, 0, -8, 0, "p", 168],
      [4, 40, 150, -90, 6, 0, "f", 180],
      [5, 68, 166, -90, -4, 0, "f", 180],
    ],
    nv = [];
  for (let e of Pe.slice())
    if (e.tipo === "fichario") {
      e.obj && mf(e.obj);
      let ix = Pe.indexOf(e);
      (ix >= 0 && Pe.splice(ix, 1), kn === e.id && (kn = null));
    }
  for (let [ci, x, z, rx, ry, rz, ab, ang] of L) {
    let e = {
      id: Jn(),
      tipo: "fichario",
      combo: cs[ci % cs.length] || "",
      folha: "",
      adesivo: "",
      pacote: "",
      ab: ab,
      pag: 0,
      ang: ang,
      virado: !1,
      cor: "",
      x: x,
      y: 0,
      z: z,
      rx: rx,
      ry: ry,
      rz: rz,
      auto: !1,
    };
    (Pe.push(e), nv.push(e));
  }
  ((kn = nv[0].id), Un || M0(!0), an(), rs(), jn(), await Qi(nv));
  for (let e of nv)
    e.obj &&
      (e.obj.updateMatrixWorld(!0),
      $t.setFromObject(e.obj),
      $t.isEmpty() || ((e.y = Math.round((+e.y || 0) - $t.min.y)), ur(e)));
  if (nv[4]?.obj && nv[5]?.obj) {
    $t.setFromObject(nv[4].obj);
    let topo = $t.max.y;
    ($t.setFromObject(nv[5].obj), (nv[5].y = Math.round((+nv[5].y || 0) + topo - $t.min.y + 0.4)), ur(nv[5]));
  }
  (rs(),
    jn(),
    nc(),
    I2(),
    Et(
      "Cena montada com " +
        Math.min(6, cs.length) +
        (cs.length < 6 ? " combina\xE7\xF5es repetidas" : " combina\xE7\xF5es") +
        ". Ajuste e salve como cena.",
    ));
}
O("#expGlb").onclick = async () => {
  Et("Gerando o modelo\u2026");
  try {
    let i = MM(),
      t = Un && sn.children.length ? sn : Oe,
      e;
    try {
      e = await new bo().parseAsync(t, { binary: !0, onlyVisible: !0, maxTextureSize: 4096 });
    } finally {
      for (let n of i) n.visible = !0;
    }
    await Ma(t === sn ? "composicao-somma.glb" : "fichario-somma.glb", e, "model/gltf-binary");
  } catch (i) {
    i?.code !== "declined" && Et("N\xE3o foi poss\xEDvel exportar: " + (i?.message || "erro"));
  }
};
await document.fonts.ready.catch(() => {});
try {
  (gM(), sM());
} catch (i) {
  ge("medidas da argola", i);
}
try {
  u0();
} catch (i) {
  ge("montagem das folhas", i);
}
try {
  Cf();
} catch (i) {
  ge("painel", i);
}
try {
  Wl = !!localStorage.getItem("somma-comp-vivo");
} catch {}
try {
  an();
} catch (i) {
  ge("painel da composi\xE7\xE3o", i);
}
try {
  Pf();
} catch (i) {
  ge("configura\xE7\xE3o", i);
}
try {
  (Vl(), Yo(), (Mn = !1), Sf("persp", !1));
} catch (i) {
  ge("posi\xE7\xE3o inicial", i);
}
requestAnimationFrame(yM);
window.__SOMMA_TEST__ &&
  (window.__somma = {
    ground: Dn,
    backHinge: mi,
    frontHinge: ns,
    frame: Kn,
    miolo: () => [...Hn()],
    camera: Vt,
    controls: ie,
    view: yt,
    setCam: Sf,
    setFoldTarget: Ef,
    goTo: Zn,
    relayout: () => {
      Mn = !0;
    },
    checkLockFit: nM,
    geoFromData: qo,
    RING: Nt,
    THREE: rg,
    binder: Oe,
    scene: Ae,
    store: F,
    renderer: pe,
    layout: Yo,
    fecha: () => {
      ((yt.T = yt.Ttarget = 1), Yo(), (Mn = !1), Gt(1500));
    },
    groundMat: () => Dn.material.name || Dn.material.type,
    compInfo: () => ({
      n: sn.children.length,
      itens: Pe.length,
      vazios: Pe.filter((i) => !i.obj).length,
      vis: sn.visible,
      binder: Oe.visible,
      busy: ar && !0,
      tri: (() => {
        let i = 0;
        return (
          sn.traverse((t) => {
            t.isMesh &&
              (i +=
                (t.geometry && t.geometry.index
                  ? t.geometry.index.count
                  : t.geometry && t.geometry.attributes.position
                    ? t.geometry.attributes.position.count
                    : 0) / 3);
          }),
          Math.round(i)
        );
      })(),
      calls: pe.info.render.calls,
    }),
    gz: () => ({ attached: !!oe.object, mode: oe.mode, sel: kn }),
    cam: () => {
      let i = y0(),
        t = new S();
      i.getSize(t);
      let e = new S();
      return (
        i.getCenter(e),
        {
          compOn: Un,
          n: sn.children.length,
          size: [Math.round(t.x), Math.round(t.y), Math.round(t.z)],
          ctr: [Math.round(e.x), Math.round(e.z)],
          pos: [Math.round(Vt.position.x), Math.round(Vt.position.y), Math.round(Vt.position.z)],
          alvo: [Math.round(ie.target.x), Math.round(ie.target.z)],
          dist: Math.round(Vt.position.distanceTo(ie.target)),
          maxD: Math.round(ie.maxDistance),
          far: Vt.far,
          animT: le.t,
        }
      );
    },
    compPos: () => Pe.map((i) => [i.tipo, i.ab || "-", Math.round(i.x), Math.round(i.y), !!i.obj]),
    expTeste: () => {
      let { W: i, H: t } = ic(),
        e = sc(i, t, () => (pe.render(Ae, Vt), En.toDataURL("image/png")));
      return { W: i, H: t, bytes: e.length };
    },
    aberta: () => wi,
    cenas: () =>
      [...F.cenas.values()].map((i) => ({
        nome: i.nome,
        itens: (i.itens || []).length,
        cam: !!i.cam,
        thumb: (i.thumb || "").length,
      })),
  });
VC().catch((i) => {
  (ge("dados salvos", i), Io());
});
Jo();
Ly || Io();
