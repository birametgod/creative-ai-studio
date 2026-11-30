// Bibliothèque commune ExtendScript (ES3). Chargée par ps-run.mjs avant chaque script.
// ARGS est injecté par le pont ; ARGS.__root = racine du workspace.

function jsonStr(v) {
  if (v === null || v === undefined) return "null";
  var t = typeof v;
  if (t === "number") return isFinite(v) ? String(v) : "null";
  if (t === "boolean") return v ? "true" : "false";
  if (t === "string") {
    return '"' + v.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\n")
      .replace(/\r/g, "\\r").replace(/\t/g, "\\t") + '"';
  }
  if (v instanceof Array) {
    var a = [];
    for (var i = 0; i < v.length; i++) a.push(jsonStr(v[i]));
    return "[" + a.join(",") + "]";
  }
  var parts = [];
  for (var k in v) if (v.hasOwnProperty(k)) parts.push(jsonStr(k) + ":" + jsonStr(v[k]));
  return "{" + parts.join(",") + "}";
}

function __run(fn) {
  var prevDialogs = app.displayDialogs, prevUnits = app.preferences.rulerUnits;
  app.displayDialogs = DialogModes.NO;
  app.preferences.rulerUnits = Units.PIXELS;
  var res;
  try { res = fn(); if (!res) res = { ok: true }; }
  catch (e) { res = { ok: false, error: String(e), line: e.line }; }
  app.displayDialogs = prevDialogs;
  app.preferences.rulerUnits = prevUnits;
  return jsonStr(res);
}

function inRoot(p) {
  var r = ARGS.__root;
  return p === r || p.indexOf(r + "/") === 0;
}

// Fichier de sortie : dans le workspace, jamais d'écrasement.
function newOutFile(p) {
  if (!inRoot(p)) throw new Error("Sortie hors workspace: " + p);
  var f = new File(p);
  if (f.exists) throw new Error("Refus d'écraser un fichier existant: " + p);
  if (!f.parent.exists && !f.parent.create()) throw new Error("Création du dossier impossible: " + f.parent.fsName);
  return f;
}

// Fichier d'entrée : jamais ouvert pour écriture ; on ne sauve jamais par-dessus.
function inFile(p) {
  if (p.charAt(0) !== "/") p = ARGS.__root + "/" + p; // relatif = relatif au workspace
  if (p.indexOf("/../") >= 0 || /\/\.\.$/.test(p)) throw new Error("Chemin avec .. refusé: " + p);
  if (!inRoot(p)) throw new Error("Entrée hors workspace: " + p);
  var f = new File(p);
  if (!f.exists) throw new Error("Fichier introuvable: " + p);
  return f;
}

function layerKind(l) {
  if (l.typename === "LayerSet") return "group";
  try { return String(l.kind).replace("LayerKind.", "").toLowerCase(); } catch (e) { return "unknown"; }
}

function layerTree(container) {
  var out = [];
  for (var i = 0; i < container.layers.length; i++) {
    var l = container.layers[i];
    var node = { name: l.name, kind: layerKind(l), visible: l.visible, opacity: Math.round(l.opacity),
                 blendMode: String(l.blendMode).replace("BlendMode.", "") };
    if (l.typename === "LayerSet") node.children = layerTree(l);
    else {
      if (node.kind === "text") {
        try { node.text = l.textItem.contents; node.font = l.textItem.font; } catch (e) {}
      }
      try { var b = l.bounds; node.bounds = [b[0].as("px"), b[1].as("px"), b[2].as("px"), b[3].as("px")]; } catch (e) {}
      node.hasLayerMask = hasUserMask(l);
    }
    out.push(node);
  }
  return out;
}

function hasUserMask(layer) {
  try {
    var prev = app.activeDocument.activeLayer;
    app.activeDocument.activeLayer = layer;
    var r = new ActionReference();
    r.putEnumerated(charIDToTypeID("Lyr "), charIDToTypeID("Ordn"), charIDToTypeID("Trgt"));
    var has = executeActionGet(r).getBoolean(stringIDToTypeID("hasUserMask"));
    app.activeDocument.activeLayer = prev;
    return has;
  } catch (e) { return null; }
}

function docInfo(doc) {
  var profile = null;
  try { profile = doc.colorProfileName; } catch (e) {}
  return { name: doc.name, width: doc.width.as("px"), height: doc.height.as("px"),
           resolution: doc.resolution, mode: String(doc.mode).replace("DocumentMode.", ""),
           bitsPerChannel: String(doc.bitsPerChannel).replace("BitsPerChannelType.", ""),
           colorProfile: profile, layers: layerTree(doc) };
}

function pickFont(candidates) {
  for (var i = 0; i < candidates.length; i++) {
    try { if (app.fonts.getByName(candidates[i])) return candidates[i]; } catch (e) {}
  }
  return app.fonts[0].postScriptName;
}

// ---------------------------------------------------------------------------
// Moteur d'opérations commun (edit_psd, build_layout). Coordonnées en px.
// Noms de calques : correspondance exacte, ou préfixe avec suffixe "*".
function applyOps(doc, ops) {
  var log = [];
  function c(x) { return charIDToTypeID(x); }
  function s(x) { return stringIDToTypeID(x); }
  function findLayer(container, name) {
    var prefix = name.charAt(name.length - 1) === "*" ? name.slice(0, -1) : null;
    for (var i = 0; i < container.layers.length; i++) {
      var l = container.layers[i];
      if (prefix !== null ? l.name.indexOf(prefix) === 0 : l.name === name) return l;
      if (l.typename === "LayerSet") { var f = findLayer(l, name); if (f) return f; }
    }
    return null;
  }
  function L(name) { var l = findLayer(doc, name); if (!l) throw new Error("Calque introuvable: " + name); return l; }
  function rgb(a) { var k = new SolidColor(); k.rgb.red = a[0]; k.rgb.green = a[1]; k.rgb.blue = a[2]; return k; }
  function bpx(l) { var b = l.bounds; return [b[0].as("px"), b[1].as("px"), b[2].as("px"), b[3].as("px")]; }
  function intoGroup(l, g) { if (g) l.move(L(g), ElementPlacement.INSIDE); }
  function activate(g) { doc.activeLayer = g ? L(g) : doc.layers[0]; }
  function selRect(R) { doc.selection.select([[R[0], R[1]], [R[2], R[1]], [R[2], R[3]], [R[0], R[3]]]); }
  function maskFromSelection() {
    var md = new ActionDescriptor(); md.putClass(c("Nw  "), c("Chnl"));
    var mr = new ActionReference(); mr.putEnumerated(c("Chnl"), c("Chnl"), c("Msk "));
    md.putReference(c("At  "), mr); md.putEnumerated(c("Usng"), c("UsrM"), c("RvlS"));
    executeAction(c("Mk  "), md, DialogModes.NO);
  }
  var JUST = { left: Justification.LEFT, center: Justification.CENTER, right: Justification.RIGHT };

  for (var i = 0; i < ops.length; i++) {
    var o = ops[i], l;
    try {
    switch (o.op) {
      case "newGroup":
        var g = o.into ? L(o.into).layerSets.add() : doc.layerSets.add(); g.name = o.name; // sous-groupe créé directement dans son parent (move INSIDE refusé par PS 24.7)
        log.push("groupe '" + o.name + "'"); break;
      case "addText":
        activate(o.into); l = doc.artLayers.add(); l.kind = LayerKind.TEXT;
        var t = l.textItem;
        if (o.box) {
          t.kind = TextType.PARAGRAPHTEXT;
          t.position = [o.box[0], o.box[1]];
          t.width = new UnitValue(o.box[2] - o.box[0], "px"); t.height = new UnitValue(o.box[3] - o.box[1], "px");
        }
        t.contents = o.text;
        t.font = o.font ? o.font : pickFont(["HelveticaNeue-Medium", "ArialMT"]);
        t.size = new UnitValue(o.size || 24, "pt");
        if (o.justification) t.justification = JUST[o.justification];
        if (o.tracking !== undefined) t.tracking = o.tracking;
        if (o.leading) { t.useAutoLeading = false; t.leading = new UnitValue(o.leading, "pt"); }
        t.color = rgb(o.color || [0, 0, 0]);
        if (!o.box) t.position = [o.x, o.y];
        l.name = o.name || o.text.slice(0, 30);
        intoGroup(l, o.into);
        log.push("texte '" + l.name + "' (" + t.font + " " + (o.size || 24) + "pt)"); break;
      case "rect":
        activate(o.into); l = doc.artLayers.add(); l.name = o.name;
        selRect(o.rect); doc.selection.fill(rgb(o.color)); doc.selection.deselect();
        if (o.opacity !== undefined) l.opacity = o.opacity;
        intoGroup(l, o.into); log.push("aplat '" + o.name + "'"); break;
      case "setText":
        l = L(o.layer); if (l.kind !== LayerKind.TEXT) throw new Error(o.layer + " n'est pas un calque texte");
        l.textItem.contents = o.text; log.push("texte '" + l.name + "' = " + o.text); break;
      case "setTextStyle":
        l = L(o.layer); var ti = l.textItem;
        if (o.font) ti.font = o.font;
        if (o.size) ti.size = new UnitValue(o.size, "pt");
        if (o.tracking !== undefined) ti.tracking = o.tracking;
        if (o.leading) { ti.useAutoLeading = false; ti.leading = new UnitValue(o.leading, "pt"); }
        if (o.color) ti.color = rgb(o.color);
        log.push("style texte '" + l.name + "'"); break;
      case "transform":
        l = L(o.layer); doc.activeLayer = l;
        if (o.scale) l.resize(o.scale, o.scale, AnchorPosition.MIDDLECENTER);
        if (o.rotate) l.rotate(o.rotate, AnchorPosition.MIDDLECENTER);
        if (o.dx || o.dy) l.translate(o.dx || 0, o.dy || 0);
        log.push("transformation '" + l.name + "'"); break;
      case "placeImage":
        var f = inFile(o.path); activate(o.into);
        var d = new ActionDescriptor(); d.putPath(c("null"), f);
        d.putEnumerated(c("FTcs"), c("QCSt"), c("Qcsa"));
        executeAction(c("Plc "), d, DialogModes.NO);
        l = doc.activeLayer; l.name = o.name || decodeURI(f.name);
        var box = o.box || [0, 0, doc.width.as("px"), doc.height.as("px")];
        var b = bpx(l), bw = box[2] - box[0], bh = box[3] - box[1];
        var sc = (o.fit === "contain" ? Math.min : Math.max)(bw / (b[2] - b[0]), bh / (b[3] - b[1]));
        l.resize(sc * 100, sc * 100, AnchorPosition.MIDDLECENTER);
        b = bpx(l);
        var tx = (box[0] + box[2]) / 2, ty = (box[1] + box[3]) / 2;
        if (o.align === "left") tx = box[0] + (b[2] - b[0]) / 2;
        if (o.align === "right") tx = box[2] - (b[2] - b[0]) / 2;
        if (o.valign === "top") ty = box[1] + (b[3] - b[1]) / 2;
        if (o.valign === "bottom") ty = box[3] - (b[3] - b[1]) / 2;
        l.translate(tx - (b[0] + b[2]) / 2, ty - (b[1] + b[3]) / 2);
        if (o.fit !== "contain" && o.box) { doc.activeLayer = l; selRect(o.box); maskFromSelection(); doc.selection.deselect(); }
        intoGroup(l, o.into); log.push("image placée (objet dynamique) '" + l.name + "'"); break;
      case "newPixelLayer":
        activate(o.into); l = doc.artLayers.add(); l.name = o.name;
        doc.selection.selectAll(); doc.selection.fill(rgb(o.fill)); doc.selection.deselect();
        intoGroup(l, o.into); log.push("calque pixel '" + o.name + "'"); break;
      case "filter":
        l = L(o.layer);
        if (l.typename === "LayerSet" || (l.kind !== LayerKind.NORMAL && l.kind !== LayerKind.SMARTOBJECT)) throw new Error("filtre : calque pixel ou objet dynamique requis (sur objet dynamique = filtre dynamique, non destructif): " + o.layer);
        doc.activeLayer = l;
        if (o.type === "noise") l.applyAddNoise(o.amount, NoiseDistribution.GAUSSIAN, true);
        else if (o.type === "gaussianBlur") l.applyGaussianBlur(o.amount);
        else if (o.type === "motionBlur") l.applyMotionBlur(o.angle || 0, o.amount);
        else if (o.type === "ripple") l.applyRipple(o.amount, RippleSize[(o.size || "medium").toUpperCase()]);
        else throw new Error("filtre inconnu: " + o.type);
        log.push("filtre " + o.type + " " + o.amount + " sur '" + l.name + "'"); break;
      case "hueSat":
        activate(o.into);
        var dd = new ActionDescriptor(), r = new ActionReference(); r.putClass(c("AdjL"));
        dd.putReference(c("null"), r);
        var a = new ActionDescriptor(), h = new ActionDescriptor();
        h.putEnumerated(s("presetKind"), s("presetKindType"), s("presetKindCustom"));
        h.putBoolean(c("Clrz"), false);
        var lst = new ActionList(), hd = new ActionDescriptor();
        hd.putInteger(c("H   "), o.hue || 0); hd.putInteger(c("Strt"), o.saturation || 0); hd.putInteger(c("Lght"), o.lightness || 0);
        lst.putObject(c("Hst2"), hd); h.putList(c("Adjs"), lst);
        a.putObject(c("Type"), c("HStr"), h); dd.putObject(c("Usng"), c("AdjL"), a);
        executeAction(c("Mk  "), dd, DialogModes.NO);
        l = doc.activeLayer; l.name = o.name;
        if (o.clip) l.grouped = true;
        log.push("réglage Teinte/Saturation '" + o.name + "'" + (o.clip ? " (écrêté)" : "")); break;
      case "invert": // réglage Inverser (non destructif), placé au-dessus de 'above', écrêté si clip
        doc.activeLayer = L(o.above);
        var vd = new ActionDescriptor(), vr = new ActionReference(); vr.putClass(c("AdjL"));
        vd.putReference(c("null"), vr);
        var va = new ActionDescriptor(); va.putClass(c("Type"), c("Invr"));
        vd.putObject(c("Usng"), c("AdjL"), va);
        executeAction(c("Mk  "), vd, DialogModes.NO);
        l = doc.activeLayer; l.name = o.name; if (o.clip) l.grouped = true;
        log.push("réglage Inverser '" + o.name + "'" + (o.clip ? " (écrêté)" : "")); break;
      case "solidColor": // calque de remplissage couleur unie au-dessus de 'above' (ou dans 'into')
        if (o.above) doc.activeLayer = L(o.above); else activate(o.into);
        var cd = new ActionDescriptor(), cr = new ActionReference(); cr.putClass(s("contentLayer"));
        cd.putReference(c("null"), cr);
        var ca = new ActionDescriptor(), csc = new ActionDescriptor(), cco = new ActionDescriptor();
        cco.putDouble(c("Rd  "), o.color[0]); cco.putDouble(c("Grn "), o.color[1]); cco.putDouble(c("Bl  "), o.color[2]);
        csc.putObject(c("Clr "), c("RGBC"), cco);
        ca.putObject(c("Type"), s("solidColorLayer"), csc);
        cd.putObject(c("Usng"), s("contentLayer"), ca);
        executeAction(c("Mk  "), cd, DialogModes.NO);
        l = doc.activeLayer; l.name = o.name;
        if (o.blendMode) l.blendMode = BlendMode[o.blendMode];
        if (o.clip) l.grouped = true; else if (!o.above) intoGroup(l, o.into);
        log.push("couleur unie '" + o.name + "'" + (o.clip ? " (écrêtée)" : "")); break;
      case "halftoneMask": // masque de groupe/calque en trame de points (le contenu, ex. texte, reste éditable)
        // {layer, radius (px, 4-127), gray (0-255, couverture), angle?, holes?:bool (true = trous dans la matière)}
        var target = L(o.layer);
        doc.activeLayer = doc.layers[0];
        var tmp = doc.artLayers.add(); tmp.name = "__halftone_tmp";
        var gv = o.gray === undefined ? 128 : o.gray;
        doc.selection.selectAll(); doc.selection.fill(rgb([gv, gv, gv])); doc.selection.deselect();
        var hd2 = new ActionDescriptor(), ang = o.angle === undefined ? 45 : o.angle;
        hd2.putInteger(c("Rds "), o.radius || 8);
        hd2.putInteger(c("Ang1"), ang); hd2.putInteger(c("Ang2"), ang); hd2.putInteger(c("Ang3"), ang); hd2.putInteger(c("Ang4"), ang);
        executeAction(c("ClrH"), hd2, DialogModes.NO);
        if (!o.holes) tmp.invert(); // holes:true = trous ronds dans la matière (gris élevé = petits trous) ; false = matière en points
        var ld = new ActionDescriptor(), lr = new ActionReference(); lr.putProperty(c("Chnl"), c("fsel"));
        ld.putReference(c("null"), lr);
        var lr2 = new ActionReference(); lr2.putEnumerated(c("Chnl"), c("Chnl"), c("RGB "));
        ld.putReference(c("T   "), lr2);
        executeAction(c("setd"), ld, DialogModes.NO);
        tmp.remove();
        doc.activeLayer = target; maskFromSelection(); doc.selection.deselect();
        log.push("masque trame (r=" + (o.radius || 8) + ", gris " + gv + (o.holes ? ", trous" : "") + ") sur '" + target.name + "'"); break;
      case "circles": // cercles concentriques tracés sur un calque pixel {name, into, cx, cy, radii:[..], width, color}
        activate(o.into); l = doc.artLayers.add(); l.name = o.name;
        for (var k = 0; k < o.radii.length; k++) {
          var rr = o.radii[k], ed = new ActionDescriptor(), er = new ActionReference();
          er.putProperty(c("Chnl"), c("fsel")); ed.putReference(c("null"), er);
          var eo = new ActionDescriptor();
          eo.putUnitDouble(c("Top "), c("#Pxl"), o.cy - rr); eo.putUnitDouble(c("Left"), c("#Pxl"), o.cx - rr);
          eo.putUnitDouble(c("Btom"), c("#Pxl"), o.cy + rr); eo.putUnitDouble(c("Rght"), c("#Pxl"), o.cx + rr);
          ed.putObject(c("T   "), c("Elps"), eo); ed.putBoolean(c("AntA"), true);
          executeAction(c("setd"), ed, DialogModes.NO);
          doc.selection.stroke(rgb(o.color), o.width, StrokeLocation.CENTER);
        }
        doc.selection.deselect();
        intoGroup(l, o.into); log.push("cercles '" + o.name + "' (" + o.radii.length + ")"); break;
      case "softSpot": // tache diffuse elliptique {name, into, rect:[x0,y0,x1,y1], feather, color, opacity?, blendMode?}
        activate(o.into); l = doc.artLayers.add(); l.name = o.name;
        var sd2 = new ActionDescriptor(), sr2 = new ActionReference();
        sr2.putProperty(c("Chnl"), c("fsel")); sd2.putReference(c("null"), sr2);
        var so2 = new ActionDescriptor(), R2 = o.rect;
        so2.putUnitDouble(c("Top "), c("#Pxl"), R2[1]); so2.putUnitDouble(c("Left"), c("#Pxl"), R2[0]);
        so2.putUnitDouble(c("Btom"), c("#Pxl"), R2[3]); so2.putUnitDouble(c("Rght"), c("#Pxl"), R2[2]);
        sd2.putObject(c("T   "), c("Elps"), so2); sd2.putBoolean(c("AntA"), true);
        executeAction(c("setd"), sd2, DialogModes.NO);
        if (o.feather) doc.selection.feather(o.feather);
        doc.selection.fill(rgb(o.color)); doc.selection.deselect();
        if (o.opacity !== undefined) l.opacity = o.opacity;
        if (o.blendMode) l.blendMode = BlendMode[o.blendMode];
        intoGroup(l, o.into); log.push("tache diffuse '" + o.name + "'"); break;
      case "toSmartObject": // convertit un calque ou un groupe en objet dynamique (contenu éditable par double-clic)
        doc.activeLayer = L(o.layer);
        executeAction(stringIDToTypeID("newPlacedLayer"), new ActionDescriptor(), DialogModes.NO);
        l = doc.activeLayer; if (o.name) l.name = o.name;
        log.push("objet dynamique '" + l.name + "' (depuis '" + o.layer + "')"); break;
      case "maskRect":
        l = L(o.layer); doc.activeLayer = l; selRect(o.rect);
        if (o.feather) doc.selection.feather(o.feather);
        maskFromSelection(); doc.selection.deselect();
        log.push("masque rectangulaire sur '" + l.name + "'"); break;
      case "dropShadow":
        l = L(o.layer); doc.activeLayer = l;
        var sd = new ActionDescriptor(), sr = new ActionReference();
        sr.putProperty(c("Prpr"), c("Lefx")); sr.putEnumerated(c("Lyr "), c("Ordn"), c("Trgt"));
        sd.putReference(c("null"), sr);
        var fx = new ActionDescriptor(); fx.putUnitDouble(c("Scl "), c("#Prc"), 100);
        var ds = new ActionDescriptor();
        ds.putBoolean(c("enab"), true); ds.putEnumerated(c("Md  "), c("BlnM"), c("Mltp"));
        var col = new ActionDescriptor(), cc = o.color || [0, 0, 0];
        col.putDouble(c("Rd  "), cc[0]); col.putDouble(c("Grn "), cc[1]); col.putDouble(c("Bl  "), cc[2]);
        ds.putObject(c("Clr "), c("RGBC"), col);
        ds.putUnitDouble(c("Opct"), c("#Prc"), o.opacity); ds.putBoolean(c("uglg"), false);
        ds.putUnitDouble(c("lagl"), c("#Ang"), o.angle); ds.putUnitDouble(c("Dstn"), c("#Pxl"), o.distance);
        ds.putUnitDouble(c("Ckmt"), c("#Pxl"), 0); ds.putUnitDouble(c("blur"), c("#Pxl"), o.size);
        fx.putObject(c("DrSh"), c("DrSh"), ds); sd.putObject(c("T   "), c("Lefx"), fx);
        executeAction(c("setd"), sd, DialogModes.NO);
        log.push("ombre portée sur '" + l.name + "'"); break;
      case "setProps":
        l = L(o.layer);
        if (o.opacity !== undefined) l.opacity = o.opacity;
        if (o.blendMode) l.blendMode = BlendMode[o.blendMode];
        if (o.visible !== undefined) l.visible = o.visible;
        if (o.name) l.name = o.name;
        log.push("propriétés '" + l.name + "'"); break;
      default:
        throw new Error("Opération inconnue: " + o.op + " (index " + i + ")");
    }
    } catch (e) {
      var err = new Error("Opération #" + i + " (" + o.op + (o.name ? " '" + o.name + "'" : o.layer ? " '" + o.layer + "'" : "") + ") : " + e.message + " | réussies avant : " + log.length);
      err.line = e.line; throw err;
    }
  }
  return log;
}

function savePsdAndPng(doc, psdFile, pngFile, log) {
  var po = new PhotoshopSaveOptions(); po.layers = true; po.embedColorProfile = true; po.alphaChannels = true;
  doc.saveAs(psdFile, po, false, Extension.LOWERCASE); log.push("PSD enregistré");
  if (pngFile) { var p = new PNGSaveOptions(); p.compression = 6; doc.saveAs(pngFile, p, true, Extension.LOWERCASE); log.push("aperçu PNG exporté"); }
}
