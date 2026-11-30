#!/usr/bin/env python3
"""Pont DaVinci Resolve pour les agents Claude Code.

Usage : python3 integrations/resolve/resolve-run.py <script> ['{"cle": "valeur"}']
Exécute integrations/resolve/py/<script>.py (fonction run(resolve, args, h) -> dict).
Garde-fous : arguments *path/*dir (chaîne) et *Paths (liste) confinés au workspace ;
h.new_out(p) refuse d'écraser ; Resolve doit être ouvert (le pont ne le lance pas).
Sortie : JSON {ok, ...} ; code retour 1 si ok=false.
"""
import importlib.util
import json
import os
import re
import sys
import traceback

HERE = os.path.dirname(os.path.realpath(__file__))
ROOT = os.path.realpath(os.path.join(HERE, "..", ".."))
API = "/Library/Application Support/Blackmagic Design/DaVinci Resolve/Developer/Scripting"
LIB = "/Applications/DaVinci Resolve/DaVinci Resolve.app/Contents/Libraries/Fusion/fusionscript.so"


def emit(obj, code=None):
    print(json.dumps(obj, ensure_ascii=False, indent=2))
    sys.exit(code if code is not None else (0 if obj.get("ok") else 1))


def confine(key, value):
    if not isinstance(value, str):
        emit({"ok": False, "error": f"{key} doit contenir des chaînes"})
    p = os.path.realpath(value if os.path.isabs(value) else os.path.join(ROOT, value))
    if p != ROOT and not p.startswith(ROOT + os.sep):
        emit({"ok": False, "error": f"Chemin hors workspace refusé: {key}={value}"})
    return p


class Helpers:
    root = ROOT

    @staticmethod
    def new_out(p):
        if os.path.exists(p):
            raise RuntimeError(f"Refus d'écraser un fichier existant: {p}")
        os.makedirs(os.path.dirname(p), exist_ok=True)
        return p

    @staticmethod
    def in_file(p):
        if not os.path.isfile(p):
            raise RuntimeError(f"Fichier introuvable: {p}")
        return p


def main():
    if len(sys.argv) < 2 or not re.fullmatch(r"[a-z0-9_]+", sys.argv[1]):
        emit({"ok": False, "error": "Nom de script invalide"})
    script = os.path.join(HERE, "py", sys.argv[1] + ".py")
    if not os.path.isfile(script):
        emit({"ok": False, "error": f"Script inconnu: {sys.argv[1]}"})
    try:
        args = json.loads(sys.argv[2] if len(sys.argv) > 2 else "{}")
        assert isinstance(args, dict)
    except Exception as e:  # noqa: BLE001
        emit({"ok": False, "error": f"Arguments JSON invalides: {e}"})
    for k, v in list(args.items()):
        if re.search(r"(path|dir)$", k, re.I):
            args[k] = confine(k, v)
        elif k.endswith("Paths"):
            if not isinstance(v, list):
                emit({"ok": False, "error": f"{k} doit être une liste"})
            args[k] = [confine(k, x) for x in v]

    os.environ.setdefault("RESOLVE_SCRIPT_API", API)
    os.environ.setdefault("RESOLVE_SCRIPT_LIB", LIB)
    sys.path.append(os.path.join(API, "Modules"))
    try:
        import DaVinciResolveScript as dvr  # type: ignore
    except Exception as e:  # noqa: BLE001
        emit({"ok": False, "error": f"Module DaVinciResolveScript non chargeable: {e}"})
    resolve = dvr.scriptapp("Resolve")
    if resolve is None:
        emit({"ok": False, "error": "Connexion à Resolve impossible. Resolve est-il ouvert ? "
              "Préférences > Système > Général > 'External scripting using' = Local ? "
              "(le pilotage externe peut exiger l'édition Studio)."})

    spec = importlib.util.spec_from_file_location("studio_script", script)
    mod = importlib.util.module_from_spec(spec)
    try:
        spec.loader.exec_module(mod)
        res = mod.run(resolve, args, Helpers) or {"ok": True}
    except Exception as e:  # noqa: BLE001
        res = {"ok": False, "error": str(e), "trace": traceback.format_exc(limit=3)}
    emit(res)


if __name__ == "__main__":
    main()
