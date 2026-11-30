#!/usr/bin/env python3
"""Monte une slide 1080x1350 / 30 i/s à partir d'une liste de plans JSON (sans étalonnage créatif).
Usage : montage_edl.py test   <slide.json> <planche.jpg>   -> une image (milieu) par plan, en planche
        montage_edl.py render <slide.json> <sortie.mp4>    -> montage muet H.264 CRF 12 (intermédiaire)
JSON : {"shots":[{"id","src","in","dur","crop":"w:h:x:y","conv":"hlg|sdr|sd","corr":"<filtres ffmpeg optionnels>"}]}
Conversions :
  hlg : crop -> scale lanczos (matrice BT.2020) -> RVB 16 bits -> LUT 3D HLG->SDR BT.709 (luts/hlg2020_to_sdr709_ref055_knee060.cube)
  sdr : crop -> scale lanczos (plage lue sur la source, sortie plage vidéo)
  sd  : 720x576 SAR 64:45 -> 1024x576 pixels carrés -> crop -> scale lanczos (aucun étirement)
  corr : correction primaire optionnelle (ex. eq=gamma=1.08), appliquée en RVB après la conversion.
Garde-fous : sources en lecture seule, sortie confinée au workspace, jamais d'écrasement (-n et test d'existence).
"""
import json, os, subprocess, sys, tempfile
ROOT = os.path.realpath(os.path.join(os.path.dirname(__file__), "..", ".."))
LUT = os.path.join(ROOT, "integrations/ffmpeg/luts/hlg2020_to_sdr709_ref055_knee060.cube")
FPS = 30

def chain(s, w=1080, h=1350):
    c = s["crop"]; conv = s["conv"]; corr = s.get("corr")
    if conv == "hlg":
        f = f"crop={c},scale={w}:{h}:flags=lanczos:in_color_matrix=bt2020:in_range=tv,format=gbrp16le,lut3d=file='{LUT}':interp=tetrahedral"
    elif conv == "sdr":
        f = f"crop={c},scale={w}:{h}:flags=lanczos:in_range=auto,format=gbrp16le"
    elif conv == "sd":
        f = f"scale=1024:576:flags=lanczos,setsar=1,crop={c},scale={w}:{h}:flags=lanczos,format=gbrp16le"
    else:
        raise SystemExit("conv inconnue: " + conv)
    if corr:
        f += "," + corr
    f += f",scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,setsar=1"
    return f

def src(s):
    p = s["src"] if os.path.isabs(s["src"]) else os.path.join(ROOT, s["src"])
    if not os.path.isfile(p):
        raise SystemExit("source introuvable: " + p)
    return p

def guard_out(o):
    a = os.path.realpath(os.path.dirname(os.path.abspath(o)))
    if not (a + "/").startswith(ROOT + "/"):
        raise SystemExit("hors workspace: " + o)
    if os.path.exists(o):
        raise SystemExit("refus d'écraser: " + o)

def main():
    mode, js, out = sys.argv[1:4]
    shots = json.load(open(js))["shots"]
    if mode == "test":
        tmp = tempfile.mkdtemp()
        for i, s in enumerate(shots):
            t = s["in"] + s["dur"] / 2
            subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-ss", str(t), "-i", src(s), "-frames:v", "1",
                            "-vf", chain(s) + ",scale=270:338", f"{tmp}/{i:03d}.png"], check=True)
        cols = min(8, len(shots)); rows = -(-len(shots) // cols)
        subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", f"{tmp}/%03d.png", "-vf",
                        f"tile={cols}x{rows}:padding=4:color=white", "-frames:v", "1", out], check=True)
        print("OK", out); return
    guard_out(out)
    args, fc, lab = [], [], ""
    for i, s in enumerate(shots):
        n = round(s["dur"] * FPS)
        args += ["-ss", str(s["in"]), "-t", str(s["dur"] + 0.5), "-i", src(s)]
        fc.append(f"[{i}:v]fps={FPS},trim=end_frame={n},setpts=PTS-STARTPTS,{chain(s)}[v{i}]")
        lab += f"[v{i}]"
    fc.append(f"{lab}concat=n={len(shots)}:v=1:a=0[out]")
    cmd = ["ffmpeg", "-nostdin", "-v", "error", "-n"] + args + ["-filter_complex", ";".join(fc), "-map", "[out]", "-an",
           "-c:v", "libx264", "-profile:v", "high", "-preset", "slow", "-crf", "12", "-pix_fmt", "yuv420p",
           "-color_range", "tv", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
           "-r", str(FPS), "-movflags", "+faststart", out]
    subprocess.run(cmd, check=True)
    print("OK", out, sum(round(s["dur"] * FPS) for s in shots), "images")

if __name__ == "__main__":
    main()
