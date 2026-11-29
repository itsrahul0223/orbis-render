# Radial magnetic field Br at the core-mantle boundary (r = 3485 km) from IGRF-14, degrees 1-13 (IAGA public coefficients).
# Downward continuation of a truncated model: shows the large reversed-flux patches (Br > 0 in the south) only at low resolution.
import sys, json
import numpy as np
sys.path.insert(0, 'tools/st01')
from igrf_field import load, coeffs, potential, A

COEF = sys.argv[1]; OUT = sys.argv[2]
years, rows = load(COEF)
g = coeffs(years, rows, 2025.0)
R = 3485.0; step = 2.0
lats = np.arange(-88, 88.01, step); lons = np.arange(-180, 180, step)
LO, LA = np.meshgrid(lons, lats)
th = np.radians(90 - LA); ph = np.radians(LO); dr = 0.5
Br = -(potential(g, R + dr, th, ph) - potential(g, R - dr, th, ph)) / (2 * dr)
# sign convention: Br positive outward. Normal southern hemisphere: field lines leave the core -> Br > 0? (geographic south = magnetic north pole region, field points out)
south = LA < -10
print('CMB Br 2025 range (uT):', round(Br.min() / 1000, 1), round(Br.max() / 1000, 1))
print('southern mean sign:', np.sign(Br[south].mean()))
# reversed patches: in the south, Br with sign opposite to the southern-hemisphere mean
s = np.sign(Br[south].mean())
rev = south & (np.sign(Br) == -s)
pts = [[float(LO[i]), float(LA[i]), round(float(Br[i]) / 1000, 1)] for i in zip(*np.where(rev))]
print('reversed cells in south:', len(pts), 'e.g.', pts[:5])
json.dump({"source": "IGRF-14 (IAGA), Br at core-mantle boundary r=3485 km, n<=13, epoch 2025", "unit": "uT",
           "step": step, "lat0": float(lats[0]), "lon0": float(lons[0]), "nlat": len(lats), "nlon": len(lons),
           "south_sign": int(s), "grid": [round(float(v) / 1000, 1) for v in Br.ravel()]}, open(OUT, 'w'))
