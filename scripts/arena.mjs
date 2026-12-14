// Régénère src/arena.js et src/tribunes.js depuis le dossier arenes : node scripts/arena.mjs <dossier_arenes>
import {readFileSync, writeFileSync} from "node:fs";
import {join, dirname} from "node:path";
const dir = process.argv[2]; if (!dir) throw new Error("usage : node scripts/arena.mjs <dossier_arenes>");
const root = join(dirname(new URL(import.meta.url).pathname), "..");
for (const [file, out, v] of [["cratere_astral.glb", "arena.js", "ARENA_GLB"], ["cratere_astral_tribunes.glb", "tribunes.js", "TRIBUNES_GLB"]]) {
  writeFileSync(join(root, "src", out), `/* Arène « Cratère Astral » (fil interface), glb en base64 */\nwindow.${v}=${JSON.stringify(readFileSync(join(dir, file)).toString("base64"))};\n`);
  console.log(out);
}
