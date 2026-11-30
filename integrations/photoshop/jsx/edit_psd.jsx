// Édite une COPIE d'un PSD : la source est dupliquée sur disque vers outPsdPath,
// puis seule la copie est ouverte et modifiée. La source n'est jamais ouverte.
// ARGS : srcPath, outPsdPath (inexistant, .psd), outPngPath (optionnel), operations (voir applyOps dans lib.jsx).
(function () {
  var src = inFile(ARGS.srcPath);
  var out = newOutFile(ARGS.outPsdPath);
  var png = ARGS.outPngPath ? newOutFile(ARGS.outPngPath) : null;
  if (!/\.psd$/i.test(out.name)) throw new Error("outPsdPath doit finir par .psd");
  if (!src.copy(out.fsName)) throw new Error("Copie impossible: " + src.error);
  var doc = app.open(out);
  var log;
  try { log = applyOps(doc, ARGS.operations || []); }
  catch (e) { doc.close(SaveOptions.DONOTSAVECHANGES); throw e; }
  doc.save(); log.push("copie PSD enregistrée");
  if (png) { var po = new PNGSaveOptions(); po.compression = 6; doc.saveAs(png, po, true, Extension.LOWERCASE); log.push("aperçu PNG exporté"); }
  var info = docInfo(doc);
  doc.close(SaveOptions.DONOTSAVECHANGES);
  return { ok: true, source: src.fsName, psd: out.fsName, png: png ? png.fsName : null, operations: log, document: info };
})();
