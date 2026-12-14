"""Licence: CC BY-NC-SA 4.0, like model_kw51.m, whose numbers it repeats.
Usage: python3 gen_kw51.py ../../frontend/public/town/kw51.js

Port of the geometry part of model_kw51.m (K. Maes, M. van de Velde, G. Lombaert, KU Leuven, 2025) to Python.
Writes kw51.js: node coordinates in metres in the model's global coordinate system, and the members drawn in the town."""
import json, sys
import numpy as np

# 1) x-coordinates (mm), as in model_kw51.m lines 199-224
xn = [0, 658, 2313/3, 658+401, 2313/3*2, 2313]
def add(steps):
    global xn
    base = xn[-1]
    xn = xn + [base + s for s in steps]
add([1878/2, 1878]); add([3534/2, 3534]); add([3533/2, 3533]); add([3833/2, 3833])
add([3834/2, 5900-3833, 3834]); add([3833/2, 3833])
for _ in range(3):
    add([3933/2, 3933]); add([3934/2, 3934]); add([3933/2, 3933])
xn += [115000/2+658-13767-23400, 115000/2+658-13767]
xn = sorted(xn)
mid = xn[-1]
xn = xn + [mid + (mid - v) for v in reversed(xn[:-1])]
xn += [115000/2+658+3933/2+300]
xn = np.array(sorted(xn)) / 1000.0
arch = lambda x: -0.0056679878*x**2 + 0.659277672*x + 0.341695
W = 11.750

# diagonal connection points (m)
xdl = [658+10600]; xdl.append(xdl[-1]+11500)
for _ in range(6): xdl.append(xdl[-1]+11800)
xdl.append(xdl[-1]+11500); xdl = np.array(xdl)/1000
xdu = [658+10600+5900]; xdu.append(xdu[-1]+5600+5900)
for _ in range(5): xdu.append(xdu[-1]+11800)
xdu.append(xdu[-1]+5600+5900); xdu = np.array(xdu)/1000
for v in list(xdl)+list(xdu): assert np.min(np.abs(xn-v)) < 1e-9, v
rows = [(xdl[i], xdu[i]) for i in range(8)] + [(xdl[i+1], xdu[i]) for i in range(8)]
order = [16,8,15,7,14,6,13,5,12,4,11,3,10,2,9,1]   # model_kw51.m: diagonal k = rows[order[k-1]-1]
diags = [rows[r-1] for r in order]                    # index k-1 -> diagonal number k (overview.pdf)

# braces (m)
xbr = 0.658 + 115/2 + np.array([-23400-13767, -13767, 13767, 13767+23400])/1000

# transverse beams (m)
xtr = [0, 2313]
for s in [1878, 3534, 3533, 3833, 3834, 3833]: xtr.append(xtr[-1]+s)
for _ in range(3):
    for s in [3933, 3934, 3933]: xtr.append(xtr[-1]+s)
m2 = xtr[-1]; xtr = xtr + [m2 + (m2 - v) for v in reversed(xtr[:-1])]
xtr = np.array(xtr)/1000
assert len(xtr) == 33

yu = (11750/2 - 375 - 5*750 + np.arange(0, 12)*750)/1000     # 12 U-shaped ribs
yp = [0, 5.875-5.076] + list(yu) + [5.875+5.076, W]          # plate / ballast lines

# tracks: centre lines (m), xrail_2_P.m
xB = [0, 58.158, 115.658]
PB = np.polyfit(xB, [3.24, 3.24+1.56, 3.24], 2)
PA = np.polyfit(xB, [7.24, 7.24+1.57, 7.24], 2)

# bearings (m): N1, N2 at x = 1.059, N3, N4 at x = 115.257; z = -0.15
xN = [1.059, (115000+658-401)/1000]

r = lambda v: round(float(v), 4)
data = {
  "source": "Geometry from the finite element model of railway bridge KW51 (K. Maes, M. van de Velde and G. Lombaert, KU Leuven, Zenodo 2025, doi:10.5281/zenodo.17366771), model_kw51.m, and xrail_2_P.m for the track centre lines. Licence: CC BY-NC-SA 4.0, with the permission of Infrabel NV.",
  "units": "m, global coordinate system of the model (overview.pdf): x along the bridge from the Brussels end, y across from main girder A (south) to C (north), z up",
  "xn": [r(v) for v in xn],
  "girder_z": 0.2719, "width": W,
  "arch": [-0.0056679878, 0.659277672, 0.341695],
  "diag_low_z": 0.773,
  "diagonals": [[r(a), r(b)] for a, b in diags],
  "braces_x": [r(v) for v in xbr],
  "transverse_x": [r(v) for v in xtr], "transverse_z": 0.2539,
  "ribs_y": [r(v) for v in yu], "ribs_z": 1.011,
  "plate_z": 1.156, "ballast": [r(yp[1]), r(yp[-2]), 0.6],
  "trackB": [float("%.9g" % v) for v in PB], "trackA": [float("%.9g" % v) for v in PA],
  "bearings_x": [r(v) for v in xN], "bearings_z": -0.15,
}
print(len(xn), xn[0], xn[-1], 'arch top', round(arch(xn[len(xn)//2]),3), 'nodes at mid', xn[len(xn)//2])
print('diag 1', diags[0], 'diag 16', diags[15])
out = sys.argv[1]
with open(out, 'w') as f:
    f.write("/* Railway bridge KW51, Leuven (Belgium). Geometry from the finite element model by K. Maes, M. van de Velde and\n"
            "   G. Lombaert, KU Leuven (Zenodo 2025, doi:10.5281/zenodo.17366771), ported from model_kw51.m and xrail_2_P.m.\n"
            "   Licence of this file: CC BY-NC-SA 4.0 (non-commercial, credit, share alike), as the source, published with the\n"
            "   permission of Infrabel NV. It is not covered by the MIT licence of the rest of this repository.\n"
            "   Units: metres, in the model's global coordinate system (overview.pdf). Made by research/kw51/gen_kw51.py. */\n")
    f.write("const KW51=" + json.dumps(data, separators=(',', ':')) + ";\n")
