// Lecture seule : version de Premiere et contenu du projet actif.
(function () {
  var r = { ok: true, app: { version: app.version, build: app.build } };
  try { r.project = (app.project && app.project.path) ? projectInfo() : null; } catch (e) { r.project = null; r.projectError = String(e); }
  return r;
})();
