#!/usr/bin/env node
// Client du panneau CEP Studio Bridge (Premiere Pro).
// Usage : node integrations/premiere/pr-run.mjs <script> ['{"cle":"valeur"}']
// Garde-fous : arguments *path/*dir (chaîne) et *Paths (tableau) confinés au workspace ;
// seuls les scripts de integrations/premiere/jsx/ sont exécutés (vérifié aussi par le panneau).
import { readFileSync, realpathSync, existsSync } from "node:fs";
import { dirname, join, resolve, isAbsolute, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { homedir } from "node:os";
import { execFileSync } from "node:child_process";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = realpathSync(resolve(HERE, "..", ".."));
const PORT = Number(process.env.STUDIO_BRIDGE_PORT || 47321);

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

const [, , script, rawArgs = "{}"] = process.argv;
if (!script || !/^[a-z0-9_]+$/.test(script) || !existsSync(join(HERE, "jsx", script + ".jsx"))) fail("Script inconnu: " + script);
let args;
try { args = JSON.parse(rawArgs); } catch (e) { fail("Arguments JSON invalides: " + e.message); }

const confine = (k, v) => {
  if (typeof v !== "string") fail(`L'argument ${k} doit contenir des chaînes.`);
  const abs = resolve(isAbsolute(v) ? v : join(ROOT, v));
  if (abs !== ROOT && !abs.startsWith(ROOT + sep)) fail(`Chemin hors workspace refusé: ${k}=${v}`);
  return abs;
};
for (const [k, v] of Object.entries(args)) {
  if (/(path|dir)$/i.test(k)) args[k] = confine(k, v);
  else if (/Paths$/.test(k)) {
    if (!Array.isArray(v)) fail(`${k} doit être un tableau.`);
    args[k] = v.map((x) => confine(k, x));
  }
}

const running = execFileSync("osascript", ["-e", 'application id "com.adobe.PremierePro.25" is running']).toString().trim();
if (running !== "true") fail("Premiere Pro 2025 n'est pas ouvert.");

let token;
try { token = readFileSync(join(homedir(), ".studio-bridge", "premiere.token"), "utf8").trim(); }
catch { fail("Jeton absent : lancer integrations/premiere/install-cep.sh"); }

let res;
try {
  res = await fetch(`http://127.0.0.1:${PORT}/run`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Studio-Token": token },
    body: JSON.stringify({ script, args }),
    signal: AbortSignal.timeout(30 * 60 * 1000),
  });
} catch (e) {
  fail("Panneau Studio Bridge injoignable (ouvert dans Premiere ? Fenêtre > Extensions (héritées) > Studio Bridge).", { cause: String(e.cause || e) });
}
const text = await res.text();
let out;
try { out = JSON.parse(text); } catch { fail("Réponse non JSON", { raw: text }); }
process.stdout.write(JSON.stringify(out, null, 2) + "\n", () => process.exit(out.ok ? 0 : 1));
