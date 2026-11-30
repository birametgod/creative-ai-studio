"""Crée un NOUVEAU projet Resolve, importe des médias (référencés, jamais modifiés),
construit une timeline, applique un CDL (et optionnellement une LUT) au nœud 1 de chaque plan,
rend un aperçu, puis exporte le projet en .drp éditable.

ARGS :
  projectName (requis, ne doit pas exister)   clipPaths (requis)   timelineName
  cdl : {"Slope": "r g b", "Offset": "r g b", "Power": "r g b", "Saturation": "x"}
  lutPath (optionnel, .cube)                   renderDir (requis)   renderName (requis)
  codecMatch (défaut "422 LT", recherché dans les codecs mov)     drpPath (requis)
  fcpxmlPath (optionnel)
"""
import os
import time


def run(resolve, args, h):
    ops = []
    pm = resolve.GetProjectManager()
    name = args["projectName"]
    if name in (pm.GetProjectListInCurrentFolder() or []):
        raise RuntimeError(f"Le projet existe déjà : {name}")
    drp = h.new_out(args["drpPath"])
    render_dir = args["renderDir"]
    render_name = args["renderName"]
    clips = [h.in_file(p) for p in args["clipPaths"]]
    lut = h.in_file(args["lutPath"]) if args.get("lutPath") else None

    project = pm.CreateProject(name)
    if not project:
        raise RuntimeError("CreateProject a échoué")
    ops.append(f"projet créé : {name}")

    mp = project.GetMediaPool()
    items = mp.ImportMedia(clips)
    if not items or len(items) != len(clips):
        raise RuntimeError(f"ImportMedia : {len(items or [])}/{len(clips)} médias importés")
    by_path = {it.GetClipProperty("File Path"): it for it in items}
    ordered = [by_path[p] for p in clips if p in by_path]
    ops.append(f"{len(ordered)} médias importés")

    tl = mp.CreateTimelineFromClips(args.get("timelineName", "TL_01"), ordered)
    if not tl:
        raise RuntimeError("CreateTimelineFromClips a échoué")
    project.SetCurrentTimeline(tl)
    ops.append(f"timeline : {tl.GetName()}")

    resolve.OpenPage("color")
    cdl = dict(args.get("cdl") or {})
    graded = []
    for ti in tl.GetItemListInTrack("video", 1):
        r = {"clip": ti.GetName()}
        if cdl:
            r["cdl"] = bool(ti.SetCDL(dict(cdl, NodeIndex="1")))
        if lut:
            r["lut"] = bool(ti.SetLUT(1, lut))
        graded.append(r)
    if any(v is False for g in graded for k, v in g.items() if k != "clip"):
        raise RuntimeError(f"Application du grade incomplète : {graded}")
    ops.append("grade appliqué au nœud 1 (CDL" + (" + LUT" if lut else "") + ")")

    # Rendu
    resolve.OpenPage("deliver")
    codecs = project.GetRenderCodecs("mov") or {}
    match = args.get("codecMatch", "422 LT")
    codec = next((v for k, v in codecs.items() if match in k), None)
    if not codec:
        raise RuntimeError(f"Codec contenant '{match}' indisponible. Codecs mov : {list(codecs)}")
    out_file = os.path.join(render_dir, render_name + ".mov")
    h.new_out(out_file)
    if not project.SetCurrentRenderFormatAndCodec("mov", codec):
        raise RuntimeError("SetCurrentRenderFormatAndCodec a échoué")
    if not project.SetRenderSettings({"SelectAllFrames": True, "TargetDir": render_dir, "CustomName": render_name}):
        raise RuntimeError("SetRenderSettings a échoué")
    job = project.AddRenderJob()
    if not job or not project.StartRendering(job):
        raise RuntimeError("Lancement du rendu impossible")
    t0 = time.time()
    while project.IsRenderingInProgress():
        if time.time() - t0 > 1800:
            project.StopRendering()
            raise RuntimeError("Rendu > 30 min, interrompu")
        time.sleep(1)
    status = project.GetRenderJobStatus(job)
    if status.get("JobStatus") != "Complete" or not os.path.isfile(out_file):
        raise RuntimeError(f"Rendu non terminé : {status}")
    ops.append(f"rendu {codec} : {out_file}")

    if args.get("fcpxmlPath"):
        x = h.new_out(args["fcpxmlPath"])
        resolve_fcpxml = getattr(resolve, "EXPORT_FCPXML_1_10", None) or getattr(resolve, "EXPORT_FCPXML_1_9", None)
        if resolve_fcpxml is not None and tl.Export(x, resolve_fcpxml):
            ops.append(f"timeline exportée en FCPXML : {x}")

    pm.SaveProject()
    if not pm.ExportProject(name, drp, True):
        raise RuntimeError("ExportProject (.drp) a échoué")
    ops.append(f"projet exporté : {drp}")

    return {"ok": True, "operations": ops, "graded": graded, "render": out_file,
            "renderStatus": status, "drp": drp, "product": resolve.GetProductName(),
            "version": resolve.GetVersionString()}
