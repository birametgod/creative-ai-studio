"""Lecture seule : produit, version, projet courant, projets du dossier courant."""


def run(resolve, args, h):
    pm = resolve.GetProjectManager()
    cur = pm.GetCurrentProject()
    return {
        "ok": True,
        "product": resolve.GetProductName(),
        "version": resolve.GetVersionString(),
        "currentProject": cur.GetName() if cur else None,
        "projects": pm.GetProjectListInCurrentFolder(),
    }
