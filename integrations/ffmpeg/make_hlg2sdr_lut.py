#!/usr/bin/env python3
"""Génère un LUT 3D .cube : HLG (ARIB STD-B67, primaires BT.2020, RVB plein) -> SDR BT.709 (gamma BT.1886 2.4).
Conversion approchée (pas de zscale/libplacebo dans ce ffmpeg). Étapes, par canal sauf la matrice :
 1. HLG inverse OETF (BT.2100) -> lumière scène E dans [0,1]
 2. OOTF BT.2100 sur la luminance : Fd = Ys**0.2 * E (gamma système 1.2), teinte conservée
 3. Normalisation : le blanc de référence HLG (signal 0.75) -> REF_OUT en linéaire SDR
 4. Matrice primaires BT.2020 -> BT.709 en linéaire
 5. Compression douce des hautes lumières selon le canal max (teinte conservée), au-delà de KNEE (asymptote 1.0)
 6. Encodage SDR : x ** (1/2.4)
Usage : make_hlg2sdr_lut.py <sortie.cube> [REF_OUT=0.62] [KNEE=0.55] [TAILLE=65]
"""
import math, sys
out = sys.argv[1]
REF_OUT = float(sys.argv[2]) if len(sys.argv) > 2 else 0.62
KNEE = float(sys.argv[3]) if len(sys.argv) > 3 else 0.55
N = int(sys.argv[4]) if len(sys.argv) > 4 else 65
a, b, c = 0.17883277, 0.28466892, 0.55991073
def hlg_inv(e):
    e = min(max(e, 0.0), 1.0)
    return e * e / 3.0 if e <= 0.5 else (math.exp((e - c) / a) + b) / 12.0
K = REF_OUT / (hlg_inv(0.75) ** 1.2)
M = [[1.6605, -0.5876, -0.0728], [-0.1246, 1.1329, -0.0083], [-0.0182, -0.1006, 1.1187]]
def roll(x):
    if x <= KNEE:
        return max(x, 0.0)
    return KNEE + (1 - KNEE) * (1 - math.exp(-(x - KNEE) / (1 - KNEE)))
lin = [hlg_inv(i / (N - 1)) for i in range(N)]
with open(out, "x") as f:  # refuse d'écraser
    f.write(f'TITLE "HLG2020_to_SDR709 ref{REF_OUT} knee{KNEE}"\nLUT_3D_SIZE {N}\nDOMAIN_MIN 0 0 0\nDOMAIN_MAX 1 1 1\n')
    for bi in range(N):
        for gi in range(N):
            for ri in range(N):
                r, g, bb = lin[ri], lin[gi], lin[bi]
                ys = 0.2627 * r + 0.6780 * g + 0.0593 * bb
                f_ = K * (ys ** 0.2 if ys > 0 else 0.0)
                v = [max(0.0, (row[0] * r + row[1] * g + row[2] * bb) * f_) for row in M]
                m = max(v)
                sc = roll(m) / m if m > KNEE else 1.0
                o = [min(v_ * sc, 1.0) ** (1 / 2.4) for v_ in v]
                f.write("%.6f %.6f %.6f\n" % tuple(o))
print("OK", out, "K=%.4f" % K)
