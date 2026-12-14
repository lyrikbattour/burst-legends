// Régénère src/arenes/<nom>.js (arène jouable + décor, glb mobiles en base64) : node scripts/arena.mjs <dossier_arenes>
import {readFileSync, writeFileSync, mkdirSync, existsSync} from "node:fs";
import {join, dirname} from "node:path";
const dir = process.argv[2]; if (!dir) throw new Error("usage : node scripts/arena.mjs <dossier_arenes>");
const root = join(dirname(new URL(import.meta.url).pathname), "..");
mkdirSync(join(root, "src/arenes"), {recursive: true});
for (const n of ["cratere_astral", "forge_titan", "recif_abyssal", "sanctuaire_givre"]) {
  const b = f => existsSync(join(dir, n, f)) ? readFileSync(join(dir, n, f)).toString("base64") : null;
  writeFileSync(join(root, "src/arenes", n + ".js"), `/* Arène « ${n} » (fil arènes), glb mobiles en base64 */\n(window.ARENAS=window.ARENAS||{})[${JSON.stringify(n)}]={glb:${JSON.stringify(b(n + "_mobile.glb"))},decor:${JSON.stringify(b(n + "_decor_mobile.glb"))}};\n`);
  console.log(n);
}
