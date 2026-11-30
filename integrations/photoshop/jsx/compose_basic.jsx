// Crée un nouveau document PSD structuré et non destructif, puis exporte un aperçu PNG.
// Les fichiers sources (fond, logo) sont PLACÉS en objets dynamiques incorporés :
// ils sont lus, jamais modifiés.
//
// ARGS :
//   outPsdPath (requis)  .psd à créer (refus si existe)
//   outPngPath (requis)  .png à créer (refus si existe)
//   width, height        px (défaut 1080 x 1350)
//   title                texte éditable (défaut : libellé de test technique)
//   backgroundPath       image placée en objet dynamique, ajustée pour couvrir (optionnel)
//   logoPath             logo ORIGINAL placé en objet dynamique (optionnel) ;
//                        sans logo, un rectangle neutre nommé "PLACEHOLDER" est créé.
//   logoBox              [fracLargeur, fracHauteur] de la boîte d'ajustement (défaut [0.22, 0.08])
//   logoCenterY          centre vertical du logo en fraction de H (défaut 0.11)
//   docName              nom interne du document

(function () {
  var W = ARGS.width || 1080, H = ARGS.height || 1350;
  var psdFile = newOutFile(ARGS.outPsdPath);
  var pngFile = newOutFile(ARGS.outPngPath);
  var bgFile = ARGS.backgroundPath ? inFile(ARGS.backgroundPath) : null;
  var logoFile = ARGS.logoPath ? inFile(ARGS.logoPath) : null;
  var ops = [];

  var doc = app.documents.add(W, H, 72, ARGS.docName || "STUDIO_COMPOSE", NewDocumentMode.RGB,
    DocumentFill.WHITE, 1, BitsPerChannelType.EIGHT, "sRGB IEC61966-2.1");
  ops.push("document " + W + "x" + H + " sRGB 8 bits");

  function placeEmbedded(f) {
    var d = new ActionDescriptor();
    d.putPath(charIDToTypeID("null"), f);
    d.putEnumerated(charIDToTypeID("FTcs"), charIDToTypeID("QCSt"), charIDToTypeID("Qcsa"));
    executeAction(charIDToTypeID("Plc "), d, DialogModes.NO);
    return doc.activeLayer;
  }
  function boundsPx(l) { var b = l.bounds; return [b[0].as("px"), b[1].as("px"), b[2].as("px"), b[3].as("px")]; }
  function fitLayer(l, targetW, targetH, cover) {
    var b = boundsPx(l), w = b[2] - b[0], h = b[3] - b[1];
    var s = cover ? Math.max(targetW / w, targetH / h) : Math.min(targetW / w, targetH / h);
    l.resize(s * 100, s * 100, AnchorPosition.MIDDLECENTER); // proportionnel, non destructif (objet dynamique)
    return s;
  }
  function moveCenterTo(l, cx, cy) {
    var b = boundsPx(l);
    l.translate(cx - (b[0] + b[2]) / 2, cy - (b[1] + b[3]) / 2);
  }
  function addRevealAllMask() {
    var d = new ActionDescriptor();
    d.putClass(charIDToTypeID("Nw  "), charIDToTypeID("Chnl"));
    var r = new ActionReference();
    r.putEnumerated(charIDToTypeID("Chnl"), charIDToTypeID("Chnl"), charIDToTypeID("Msk "));
    d.putReference(charIDToTypeID("At  "), r);
    d.putEnumerated(charIDToTypeID("Usng"), charIDToTypeID("UsrM"), charIDToTypeID("RvlA"));
    executeAction(charIDToTypeID("Mk  "), d, DialogModes.NO);
  }
  function addCurvesAdjustment(name) {
    var d = new ActionDescriptor(), r = new ActionReference();
    r.putClass(charIDToTypeID("AdjL"));
    d.putReference(charIDToTypeID("null"), r);
    var d2 = new ActionDescriptor(), d3 = new ActionDescriptor();
    d3.putEnumerated(stringIDToTypeID("presetKind"), stringIDToTypeID("presetKindType"), stringIDToTypeID("presetKindDefault"));
    d2.putObject(charIDToTypeID("Type"), charIDToTypeID("Crvs"), d3);
    d.putObject(charIDToTypeID("Usng"), charIDToTypeID("AdjL"), d2);
    executeAction(charIDToTypeID("Mk  "), d, DialogModes.NO);
    doc.activeLayer.name = name;
    return doc.activeLayer;
  }

  // Groupes nommés (créés du bas vers le haut).
  var gFond = doc.layerSets.add(); gFond.name = "01_FOND";
  var gLogo = doc.layerSets.add(); gLogo.name = "02_LOGO";
  var gTypo = doc.layerSets.add(); gTypo.name = "03_TYPO";
  var gGrade = doc.layerSets.add(); gGrade.name = "04_GRADE";
  ops.push("groupes 01_FOND, 02_LOGO, 03_TYPO, 04_GRADE");

  // Fond
  if (bgFile) {
    doc.activeLayer = gFond;
    var bg = placeEmbedded(bgFile);
    bg.name = "FOND — " + decodeURI(bgFile.name);
    fitLayer(bg, W, H, true); moveCenterTo(bg, W / 2, H / 2);
    addRevealAllMask();
    bg.move(gFond, ElementPlacement.INSIDE);
    ops.push("fond placé en objet dynamique incorporé + masque (source intacte): " + bgFile.fsName);
  }

  // Logo (original) ou placeholder explicite
  doc.activeLayer = gLogo;
  var logo;
  if (logoFile) {
    logo = placeEmbedded(logoFile);
    logo.name = "LOGO — " + decodeURI(logoFile.name);
    ops.push("logo original placé en objet dynamique incorporé (source intacte): " + logoFile.fsName);
  } else {
    logo = doc.artLayers.add();
    var x0 = W * 0.4, y0 = H * 0.08, x1 = W * 0.6, y1 = H * 0.14;
    doc.selection.select([[x0, y0], [x1, y0], [x1, y1], [x0, y1]]);
    var grey = new SolidColor(); grey.rgb.red = grey.rgb.green = grey.rgb.blue = 128;
    doc.selection.fill(grey); doc.selection.deselect();
    executeAction(stringIDToTypeID("newPlacedLayer"), new ActionDescriptor(), DialogModes.NO);
    logo = doc.activeLayer;
    logo.name = "PLACEHOLDER — remplacer par le logo original";
    ops.push("aucun logo fourni: rectangle neutre converti en objet dynamique (placeholder)");
  }
  var box = ARGS.logoBox || [0.22, 0.08]; // fraction de la largeur / hauteur du document
  fitLayer(logo, W * box[0], H * box[1], false);
  moveCenterTo(logo, W / 2, H * (ARGS.logoCenterY || 0.11));
  logo.move(gLogo, ElementPlacement.INSIDE);

  // Texte éditable
  doc.activeLayer = gTypo;
  var t = doc.artLayers.add();
  t.kind = LayerKind.TEXT;
  var ti = t.textItem;
  ti.contents = ARGS.title || "TEST TECHNIQUE — TEXTE ÉDITABLE";
  ti.font = pickFont(["HelveticaNeue-Medium", "HelveticaNeue", "Helvetica", "ArialMT"]);
  ti.size = new UnitValue(Math.round(W * 0.045), "pt");
  ti.justification = Justification.CENTER;
  var black = new SolidColor(); black.rgb.red = black.rgb.green = black.rgb.blue = 20;
  ti.color = black;
  ti.position = [W / 2, H * 0.9];
  t.name = "TITRE";
  t.move(gTypo, ElementPlacement.INSIDE);
  ops.push("calque texte éditable '" + ti.contents + "' police " + ti.font);

  // Calque de réglage (neutre, prêt pour l'étalonnage)
  doc.activeLayer = gGrade;
  var curves = addCurvesAdjustment("COURBES — neutre");
  curves.move(gGrade, ElementPlacement.INSIDE);
  ops.push("calque de réglage Courbes neutre");

  // Sauvegardes
  var po = new PhotoshopSaveOptions();
  po.layers = true; po.embedColorProfile = true; po.alphaChannels = true;
  doc.saveAs(psdFile, po, false, Extension.LOWERCASE);
  ops.push("PSD enregistré");
  var pngo = new PNGSaveOptions(); pngo.compression = 6; pngo.interlaced = false;
  doc.saveAs(pngFile, pngo, true, Extension.LOWERCASE);
  ops.push("aperçu PNG exporté (copie)");

  var info = docInfo(doc);
  doc.close(SaveOptions.DONOTSAVECHANGES);

  return { ok: true, operations: ops, psd: psdFile.fsName, png: pngFile.fsName, document: info };
})();
