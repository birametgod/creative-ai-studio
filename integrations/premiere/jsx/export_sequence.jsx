// Exporte une séquence du projet actif, directement depuis Premiere (sans file AME).
// ARGS : sequenceName (requis), outPath (requis, inexistant), preset (chemin .epr existant),
//        xmlPath (optionnel : export FCP XML de la séquence, pour interopérabilité Resolve).
(function () {
  var seq = findSequence(ARGS.sequenceName);
  if (!seq) throw new Error("Séquence introuvable: " + ARGS.sequenceName);
  var out = newOutFile(ARGS.outPath);
  var preset = new File(ARGS.preset);
  if (!preset.exists || !/\.epr$/i.test(preset.name)) throw new Error("Preset .epr introuvable: " + ARGS.preset);
  var ops = [];

  var err = seq.exportAsMediaDirect(out.fsName, preset.fsName, app.encoder.ENCODE_ENTIRE);
  if (!out.exists) throw new Error("Export non produit. Retour Premiere: " + err);
  ops.push("export média " + preset.name);

  if (ARGS.xmlPath) {
    var x = newOutFile(ARGS.xmlPath);
    seq.exportAsFinalCutProXML(x.fsName, 1);
    if (!x.exists) throw new Error("Export FCP XML non produit");
    ops.push("export FCP XML");
  }
  return { ok: true, operations: ops, media: out.fsName, xml: ARGS.xmlPath || null, returned: String(err) };
})();
