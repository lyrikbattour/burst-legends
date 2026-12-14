// Régénère src/parts.js à partir d'un dossier de .glb : node scripts/parts.mjs <dossier_parts>
import {readdirSync, readFileSync, writeFileSync} from "node:fs";
import {join, dirname} from "node:path";
const dir = process.argv[2]; if (!dir) throw new Error("usage : node scripts/parts.mjs <dossier_parts>");
const out = {};
for (const f of readdirSync(dir).filter(f => f.endsWith(".glb")).sort()) out[f.slice(0, -4)] = readFileSync(join(dir, f)).toString("base64");
const root = join(dirname(new URL(import.meta.url).pathname), "..");
writeFileSync(join(root, "src/parts.js"), "/* Modèles des pièces (glb en base64), générés depuis toupies-3d/parts */\nwindow.PARTS_GLB=" + JSON.stringify(out) + ";\n");
console.log(Object.keys(out).length + " pièces");
