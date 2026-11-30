// Ouvre un PSD/image en lecture, renvoie dimensions, profil et arborescence des calques,
// puis le referme SANS enregistrer. ARGS : path (requis).
(function () {
  var f = inFile(ARGS.path);
  var doc = app.open(f);
  var info = docInfo(doc);
  doc.close(SaveOptions.DONOTSAVECHANGES);
  return { ok: true, file: f.fsName, sizeBytes: f.length, document: info };
})();
