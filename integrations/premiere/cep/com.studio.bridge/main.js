// Studio Bridge — panneau CEP pour Premiere Pro.
// Écoute sur 127.0.0.1 uniquement, exige un jeton (fichier ~/.studio-bridge/premiere.token),
// n'exécute que les scripts .jsx présents dans <workspace>/integrations/premiere/jsx/.
/* global require, window, document */
(function () {
  const http = require("http");
  const fs = require("fs");
  const path = require("path");
  const os = require("os");
  const crypto = require("crypto");

  const statusEl = document.getElementById("status");
  const logEl = document.getElementById("log");
  function log(msg) {
    const line = new Date().toISOString().slice(11, 19) + " " + msg;
    logEl.textContent = (line + "\n" + logEl.textContent).slice(0, 4000);
  }

  let extDir = window.__adobe_cep__.getSystemPath("extension");
  extDir = decodeURIComponent(extDir.replace(/^file:\/\//, ""));

  let config, token;
  try {
    config = JSON.parse(fs.readFileSync(path.join(extDir, "config.json"), "utf8"));
    token = fs.readFileSync(path.join(os.homedir(), ".studio-bridge", "premiere.token"), "utf8").trim();
  } catch (e) {
    statusEl.textContent = "configuration manquante (relancer install-cep.sh)";
    log(String(e));
    return;
  }
  const ROOT = config.root;
  const JSX_DIR = path.join(ROOT, "integrations", "premiere", "jsx");

  function evalScript(code) {
    return new Promise((resolve) => window.__adobe_cep__.evalScript(code, resolve));
  }

  // Une seule exécution ExtendScript à la fois.
  let queue = Promise.resolve();
  function runJsx(name, args) {
    const job = queue.then(async () => {
      const lib = fs.readFileSync(path.join(JSX_DIR, "lib.jsx"), "utf8");
      const body = fs.readFileSync(path.join(JSX_DIR, name + ".jsx"), "utf8");
      const a = Object.assign({}, args, { __root: ROOT });
      const code = "var ARGS = " + JSON.stringify(a) + ";\n" + lib + "\n__run(function(){ return " +
        "eval(" + JSON.stringify(body) + "); });";
      return evalScript(code);
    });
    queue = job.catch(() => {});
    return job;
  }

  function send(res, status, obj) {
    res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
    res.end(typeof obj === "string" ? obj : JSON.stringify(obj));
  }

  function tokenOk(req) {
    const got = Buffer.from(String(req.headers["x-studio-token"] || ""));
    const exp = Buffer.from(token);
    return got.length === exp.length && crypto.timingSafeEqual(got, exp);
  }

  const server = http.createServer((req, res) => {
    if (!tokenOk(req)) return send(res, 401, { ok: false, error: "jeton invalide" });
    if (req.method !== "POST" || req.url !== "/run") return send(res, 404, { ok: false, error: "route inconnue" });
    let data = "";
    req.on("data", (c) => { data += c; if (data.length > 1e6) req.destroy(); });
    req.on("end", async () => {
      let msg;
      try { msg = JSON.parse(data); } catch (e) { return send(res, 400, { ok: false, error: "JSON invalide" }); }
      const name = String(msg.script || "");
      if (!/^[a-z0-9_]+$/.test(name) || name === "lib" || !fs.existsSync(path.join(JSX_DIR, name + ".jsx"))) {
        return send(res, 400, { ok: false, error: "script inconnu: " + name });
      }
      log("run " + name);
      try {
        const out = await runJsx(name, msg.args || {});
        if (out === "EvalScript error.") return send(res, 500, { ok: false, error: "EvalScript error (erreur de syntaxe JSX ?)" });
        send(res, 200, out);
      } catch (e) { send(res, 500, { ok: false, error: String(e) }); }
    });
  });

  server.on("error", (e) => { statusEl.textContent = "erreur serveur"; log(String(e)); });
  server.listen(config.port, "127.0.0.1", () => {
    statusEl.textContent = "à l'écoute sur 127.0.0.1:" + config.port;
    log("workspace " + ROOT);
  });
})();
