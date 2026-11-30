// Bibliothèque commune ExtendScript pour Premiere (ES3). ARGS.__root est imposé par le panneau.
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
    var a = []; for (var i = 0; i < v.length; i++) a.push(jsonStr(v[i]));
    return "[" + a.join(",") + "]";
  }
  var parts = [];
  for (var k in v) if (v.hasOwnProperty(k)) parts.push(jsonStr(k) + ":" + jsonStr(v[k]));
  return "{" + parts.join(",") + "}";
}

function __run(fn) {
  var res;
  try { res = fn(); if (!res) res = { ok: true }; }
  catch (e) { res = { ok: false, error: String(e), line: e.line }; }
  return jsonStr(res);
}

function inRoot(p) { var r = ARGS.__root; return p === r || p.indexOf(r + "/") === 0; }

function newOutFile(p) {
  if (!inRoot(p)) throw new Error("Sortie hors workspace: " + p);
  var f = new File(p);
  if (f.exists) throw new Error("Refus d'écraser un fichier existant: " + p);
  if (!f.parent.exists && !f.parent.create()) throw new Error("Création du dossier impossible: " + f.parent.fsName);
  return f;
}

function inFile(p) {
  if (!inRoot(p)) throw new Error("Entrée hors workspace: " + p);
  var f = new File(p);
  if (!f.exists) throw new Error("Fichier introuvable: " + p);
  return f;
}

function findSequence(name) {
  var seqs = app.project.sequences;
  for (var i = 0; i < seqs.numSequences; i++) if (seqs[i].name === name) return seqs[i];
  return null;
}

function trackInfo(tracks) {
  var out = [];
  for (var t = 0; t < tracks.numTracks; t++) {
    var tr = tracks[t], clips = [];
    for (var c = 0; c < tr.clips.numItems; c++) {
      var cl = tr.clips[c];
      clips.push({ name: cl.name, start: cl.start.seconds, end: cl.end.seconds,
                   inPoint: cl.inPoint.seconds, outPoint: cl.outPoint.seconds,
                   media: cl.projectItem ? cl.projectItem.getMediaPath() : null });
    }
    out.push({ index: t, name: tr.name, clips: clips });
  }
  return out;
}

function sequenceInfo(seq) {
  var s = seq.getSettings();
  return { name: seq.name, id: seq.sequenceID, durationSec: seq.end / 254016000000,
           frameSize: [s.videoFrameWidth, s.videoFrameHeight],
           timebaseTicks: seq.timebase,
           video: trackInfo(seq.videoTracks), audio: trackInfo(seq.audioTracks) };
}

function projectInfo() {
  var p = app.project, seqs = [];
  for (var i = 0; i < p.sequences.numSequences; i++) seqs.push(sequenceInfo(p.sequences[i]));
  return { name: p.name, path: p.path, sequences: seqs };
}
