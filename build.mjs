// Monta o index.html do Fichário Somma 3D a partir dos arquivos de src/.
//   node build.mjs           -> dist/index.html (minificado, o que vai para o artefato)
//   node build.mjs --debug   -> dist/index.debug.html (sem minificar, para investigar)
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as esbuild from "esbuild";

const raiz = dirname(fileURLToPath(import.meta.url));
const src = (p) => readFileSync(join(raiz, "src", p), "utf8");
const debug = process.argv.includes("--debug");

const shell = src("shell.html");
const snapshot = src("snapshot.json");
const codigo = src("vendor/three-bundle.js") + "\n" + src("app.js") + "\n" + src("exportar-site.js");

// O código vai inline, dentro de <script type="module">. Um "</script>" no meio
// fecharia a tag antes da hora, então ele é escapado.
let saida = codigo;
if (!debug) {
  const r = await esbuild.transform(codigo, {
    loader: "js",
    format: "esm",
    target: "es2022",
    minify: true,
    legalComments: "none",
  });
  saida = r.code;
  for (const aviso of r.warnings) console.warn("aviso:", aviso.text);
}
saida = saida.replace(/<\/script/gi, "<\\/script");

const html = shell
  .replace("<!--SNAPSHOT-->", () => snapshot)
  .replace("<!--APP-->", () => `<script type="module">${saida}</script>`);

const pasta = debug ? "dist" : "docs";
mkdirSync(join(raiz, pasta), { recursive: true });
const destino = join(raiz, pasta, debug ? "index.debug.html" : "index.html");
writeFileSync(destino, html);

const kb = (n) => (n / 1024).toFixed(0) + " KB";
console.log(`${debug ? "debug" : "final"}: ${destino}`);
console.log(`  biblioteca 3D ${kb(src("vendor/three-bundle.js").length)}`);
console.log(`  código do fichário ${kb(src("app.js").length)}`);
console.log(`  documento ${kb(html.length)}`);
