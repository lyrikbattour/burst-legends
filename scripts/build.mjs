// Copie src/ vers www/ et remplace three.js du CDN par une copie locale (jeu jouable hors ligne).
import {mkdirSync, copyFileSync, readFileSync, writeFileSync, rmSync} from "node:fs";
import {dirname, join} from "node:path";
const root = join(dirname(new URL(import.meta.url).pathname), "..");
const www = join(root, "www"), three = join(root, "node_modules", "three");
rmSync(www, {recursive: true, force: true});
mkdirSync(join(www, "vendor/three/addons/loaders"), {recursive: true});
mkdirSync(join(www, "vendor/three/addons/environments"), {recursive: true});
mkdirSync(join(www, "vendor/three/addons/utils"), {recursive: true});
const files = ["build/three.module.js", "examples/jsm/loaders/GLTFLoader.js", "examples/jsm/environments/RoomEnvironment.js", "examples/jsm/utils/BufferGeometryUtils.js"];
for (const f of files) copyFileSync(join(three, f), join(www, "vendor/three", f.replace("build/", "").replace("examples/jsm/", "addons/")));
let html = readFileSync(join(root, "src/index.html"), "utf8");
const cdn = "https://cdn.jsdelivr.net/npm/three@0.170.0/";
if (!html.includes(cdn)) throw new Error("URL three.js introuvable dans src/index.html");
html = html.replace(cdn + "build/three.module.js", "./vendor/three/three.module.js").replace(cdn + "examples/jsm/", "./vendor/three/addons/");
// polices embarquées (paquets @fontsource) au lieu de Google Fonts
mkdirSync(join(www, "fonts"), {recursive: true});
const fonts = [["Chakra Petch", "chakra-petch", 500], ["Chakra Petch", "chakra-petch", 700], ["Barlow", "barlow", 400], ["Barlow", "barlow", 600]];
let faces = "";
for (const [fam, pkg, w] of fonts) {
  const file = `${pkg}-latin-${w}-normal.woff2`;
  copyFileSync(join(root, "node_modules/@fontsource", pkg, "files", file), join(www, "fonts", file));
  faces += `@font-face{font-family:"${fam}";font-weight:${w};font-display:swap;src:url(fonts/${file}) format("woff2")}`;
}
html = html.replace(/<link[^>]*fonts\.google[^>]*>\s*/g, "").replace("<style>", "<style>" + faces);
writeFileSync(join(www, "index.html"), html);
copyFileSync(join(root, "src/parts.js"), join(www, "parts.js"));
for (const f of ["arena.js", "tribunes.js", "tops.js"]) copyFileSync(join(root, "src", f), join(www, f));
console.log("www/ prêt");
