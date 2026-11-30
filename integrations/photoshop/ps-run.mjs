#!/usr/bin/env node
// Pont Photoshop pour les agents Claude Code.
// Exécute un script ExtendScript (.jsx) de integrations/photoshop/jsx/ dans Photoshop
// via AppleScript « do javascript ». Aucun plugin requis (Photoshop 2023 / 24.x, macOS).
//
// Usage : node integrations/photoshop/ps-run.mjs <nom_script> ['{"cle":"valeur"}']
//   ex.  node integrations/photoshop/ps-run.mjs inspect_psd '{"path":"exports/x/v001/a.psd"}'
//
// Garde-fous :
//  - seuls les scripts présents dans jsx/ sont exécutables (pas de code arbitraire) ;
//  - tout argument dont la clé finit par "path" ou "dir" doit résider dans le workspace ;
//  - les scripts d'écriture refusent d'écraser un fichier existant (contrôlé côté JSX) ;
//  - Photoshop doit déjà être ouvert : le pont ne le lance pas.
// Sortie : JSON {ok, ...} sur stdout ; code retour 1 si ok=false.

import { execFileSync } from "node:child_process";
import { existsSync, writeFileSync, mkdtempSync, rmSync, realpathSync } from "node:fs";
import { dirname, join, resolve, isAbsolute, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { tmpdir } from "node:os";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = realpathSync(resolve(HERE, "..", ".."));
const PS_BUNDLE_ID = "com.adobe.Photoshop";

// Sortie fiable : sur macOS, stdout vers un pipe est asynchrone ; on quitte seulement après vidage.
const EXIT = Symbol("exit");
let failed = false;
const onExitSignal = (e) => { if (e !== EXIT) { console.error(e); process.exitCode = 1; } };
process.on("uncaughtException", onExitSignal);
process.on("unhandledRejection", onExitSignal);
function fail(msg, extra = {}) {
  if (!failed) {
    failed = true;
    process.stdout.write(JSON.stringify({ ok: false, error: msg, ...extra }, null, 2) + "\n", () => process.exit(1));
  }
  throw EXIT;
}

const [, , scriptName, rawArgs = "{}"] = process.argv;
if (!scriptName || !/^[a-z0-9_]+$/.test(scriptName)) fail("Nom de script invalide (attendu: [a-z0-9_]+).");
const scriptPath = join(HERE, "jsx", `${scriptName}.jsx`);
if (!existsSync(scriptPath)) fail(`Script inconnu: ${scriptName}`);

let args;
try { args = JSON.parse(rawArgs); } catch (e) { fail("Arguments JSON invalides: " + e.message); }
if (typeof args !== "object" || args === null || Array.isArray(args)) fail("Les arguments doivent être un objet JSON.");

// Normalise et confine les chemins au workspace.
for (const [k, v] of Object.entries(args)) {
  if (!/(path|dir)$/i.test(k)) continue;
  if (typeof v !== "string") fail(`L'argument ${k} doit être une chaîne.`);
  const abs = resolve(isAbsolute(v) ? v : join(ROOT, v));
  if (abs !== ROOT && !abs.startsWith(ROOT + sep)) fail(`Chemin hors workspace refusé: ${k}=${v}`);
  args[k] = abs;
}
args.__root = ROOT;

// Photoshop doit tourner (on ne le lance pas implicitement).
try {
  const running = execFileSync("osascript", ["-e",
    `application id "${PS_BUNDLE_ID}" is running`]).toString().trim();
  if (running !== "true") fail("Photoshop n'est pas ouvert. Ouvrez-le puis relancez.");
} catch (e) { fail("Impossible d'interroger Photoshop via AppleScript: " + e.message); }

// Wrapper : injecte les arguments, la lib commune, puis le script.
const tmp = mkdtempSync(join(tmpdir(), "ps-bridge-"));
const wrapper = join(tmp, "run.jsx");
const esc = (p) => p.replace(/\\/g, "/").replace(/"/g, '\\"');
writeFileSync(wrapper, [
  "#target photoshop",
  `var ARGS = ${JSON.stringify(args)};`,
  `$.evalFile(File("${esc(join(HERE, "jsx", "lib.jsx"))}"));`,
  `__run(function(){ return $.evalFile(File("${esc(scriptPath)}")); });`,
].join("\n"), "utf8");

let out;
try {
  out = execFileSync("osascript", ["-e",
    `tell application id "${PS_BUNDLE_ID}" to do javascript file (POSIX file "${esc(wrapper)}")`],
    { maxBuffer: 32 * 1024 * 1024, timeout: 10 * 60 * 1000 }).toString().trim();
} catch (e) {
  rmSync(tmp, { recursive: true, force: true });
  fail("Erreur AppleScript/Photoshop: " + (e.stderr?.toString() || e.message));
}
rmSync(tmp, { recursive: true, force: true });

let result;
try { result = JSON.parse(out); } catch { fail("Réponse Photoshop non JSON", { raw: out }); }
process.stdout.write(JSON.stringify(result, null, 2) + "\n", () => process.exit(result.ok ? 0 : 1));
