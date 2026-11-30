// Construit un NOUVEAU document à partir d'une spec de mise en page (graphic-designer),
// puis enregistre PSD + aperçu PNG. Les assets sont placés en objets dynamiques (sources intactes).
// ARGS : specPath (JSON dans le workspace) OU spec (objet), outPsdPath, outPngPath.
// Spec : { "document": {width, height, resolution?, background?:[r,g,b], name?}, "operations": [...] }
(function () {
  var spec = ARGS.spec;
  if (!spec && ARGS.specPath) {
    var sf = inFile(ARGS.specPath); sf.encoding = "UTF-8"; sf.open("r"); var txt = sf.read(); sf.close();
    spec = eval("(" + txt + ")");
  }
  if (!spec || !spec.document) throw new Error("Spec absente ou sans 'document'");
  var psd = newOutFile(ARGS.outPsdPath), png = ARGS.outPngPath ? newOutFile(ARGS.outPngPath) : null;
  var D = spec.document;
  var doc = app.documents.add(D.width, D.height, D.resolution || 72, D.name || "LAYOUT", NewDocumentMode.RGB,
    DocumentFill.WHITE, 1, BitsPerChannelType.EIGHT, "sRGB IEC61966-2.1");
  var log = ["document " + D.width + "x" + D.height + " @" + (D.resolution || 72) + "ppi sRGB"];
  try {
    if (D.background) {
      var k = new SolidColor(); k.rgb.red = D.background[0]; k.rgb.green = D.background[1]; k.rgb.blue = D.background[2];
      doc.selection.selectAll(); doc.selection.fill(k); doc.selection.deselect();
      doc.backgroundLayer.name = "Background"; log.push("fond uni");
    }
    log = log.concat(applyOps(doc, spec.operations || []));
    savePsdAndPng(doc, psd, png, log);
  } catch (e) { doc.close(SaveOptions.DONOTSAVECHANGES); throw e; }
  var info = docInfo(doc);
  doc.close(SaveOptions.DONOTSAVECHANGES);
  return { ok: true, psd: psd.fsName, png: png ? png.fsName : null, operations: log, document: info };
})();
