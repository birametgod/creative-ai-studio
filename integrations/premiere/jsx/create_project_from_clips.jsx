// Crée un NOUVEAU projet .prproj, importe des médias (référencés, jamais modifiés),
// construit une séquence dans l'ordre donné, enregistre le projet.
// ARGS : projectPath (requis, .prproj inexistant), clipPaths (requis, tableau), sequenceName.
(function () {
  var projFile = newOutFile(ARGS.projectPath);
  var clips = ARGS.clipPaths || [];
  if (!clips.length) throw new Error("clipPaths vide");
  var fsPaths = [];
  for (var i = 0; i < clips.length; i++) fsPaths.push(inFile(clips[i]).fsName);

  if (!app.newProject(projFile.fsName)) throw new Error("app.newProject a échoué");
  var p = app.project;
  if (p.path.replace(/\\/g, "/") !== projFile.fsName) throw new Error("Projet actif inattendu après création: " + p.path);

  if (!p.importFiles(fsPaths, true, p.rootItem, false)) throw new Error("importFiles a échoué");

  // Retrouve les éléments importés par chemin média, dans l'ordre demandé.
  var items = [];
  for (var k = 0; k < fsPaths.length; k++) {
    for (var j = 0; j < p.rootItem.children.numItems; j++) {
      var it = p.rootItem.children[j];
      if (it.type === ProjectItemType.CLIP && it.getMediaPath() === fsPaths[k]) { items.push(it); break; }
    }
  }
  if (items.length !== fsPaths.length) throw new Error("Éléments importés introuvables (" + items.length + "/" + fsPaths.length + ")");

  var seq = p.createNewSequenceFromClips(ARGS.sequenceName || "SEQ_01", items, p.rootItem);
  if (!seq) throw new Error("createNewSequenceFromClips a échoué");
  p.save();

  return { ok: true, operations: ["nouveau projet", "import " + items.length + " médias", "séquence depuis clips", "projet enregistré"],
           project: projectInfo() };
})();
