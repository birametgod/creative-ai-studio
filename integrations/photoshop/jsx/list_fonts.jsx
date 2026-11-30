// Lecture seule : polices disponibles dans Photoshop (postScriptName, family, style).
// ARGS : filter (optionnel, sous-chaîne insensible à la casse).
(function () {
  var f = (ARGS.filter || "").toLowerCase(), out = [];
  for (var i = 0; i < app.fonts.length; i++) {
    var x = app.fonts[i];
    var s = x.postScriptName + " | " + x.family + " | " + x.style;
    if (!f || s.toLowerCase().indexOf(f) >= 0) out.push(s);
  }
  return { ok: true, count: out.length, fonts: out };
})();
