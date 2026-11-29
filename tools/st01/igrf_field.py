# Total geomagnetic field intensity at Earth's surface from the IGRF-14 model (IAGA, public coefficients).
# Writes the grids, the 26,000 nT SAA outline and the minimum position for each year to public/st01/field.json.
# Spherical geocentric approximation (r = 6371.2 km) — fine for maps; numbers are cross-checked against ESA/Swarm in the log.
import sys, json, math
import numpy as np
from scipy.special import lpmv, factorial

A = 6371.2
COEF = sys.argv[1] if len(sys.argv) > 1 else "igrf14coeffs.txt"
OUT = sys.argv[2] if len(sys.argv) > 2 else "public/st01/field.json"


def load(path):
    rows, years = [], None
    for line in open(path):
        p = line.split()
        if not p: continue
        if p[0] == "g/h":
            years = [float(x) for x in p[3:-1]]
            continue
        if p[0] in ("g", "h") and years:
            rows.append((p[0], int(p[1]), int(p[2]), [float(x) for x in p[3:]]))
    return years, rows


def coeffs(years, rows, t):
    i = max(k for k, y in enumerate(years) if y <= t) if t >= years[0] else 0
    g = {}
    for kind, n, m, v in rows:
        if t >= years[-1]:
            val = v[len(years) - 1] + v[-1] * (t - years[-1])  # secular variation after last epoch
        else:
            y0, y1 = years[i], years[i + 1]
            val = v[i] + (v[i + 1] - v[i]) * (t - y0) / (y1 - y0)
        g[(kind, n, m)] = val
    return g


def schmidt(n, m, x):
    p = lpmv(m, n, x) * (-1) ** m  # drop Condon-Shortley phase
    if m > 0:
        p *= math.sqrt(2 * factorial(n - m) / factorial(n + m))
    return p


def potential(g, r, th, ph, nmax=13):
    x = np.cos(th); V = np.zeros_like(th)
    for n in range(1, nmax + 1):
        f = A * (A / r) ** (n + 1)
        for m in range(0, n + 1):
            gc = g.get(("g", n, m), 0.0); hc = g.get(("h", n, m), 0.0)
            V += f * (gc * np.cos(m * ph) + hc * np.sin(m * ph)) * schmidt(n, m, x)
    return V


def intensity(g, lat, lon, alt=0.0):
    th = np.radians(90 - lat); ph = np.radians(lon); r = A + alt
    d = 1e-4; dr = 0.5
    Br = -(potential(g, r + dr, th, ph) - potential(g, r - dr, th, ph)) / (2 * dr)
    Bt = -(potential(g, r, th + d, ph) - potential(g, r, th - d, ph)) / (2 * d) / r
    Bp = -(potential(g, r, th, ph + d) - potential(g, r, th, ph - d)) / (2 * d) / (r * np.sin(th))
    return np.sqrt(Br ** 2 + Bt ** 2 + Bp ** 2)


def main():
    years, rows = load(COEF)
    print("epochs", years[0], "…", years[-1], "coeff rows", len(rows))
    step = 2.0
    lats = np.arange(-88, 88.01, step); lons = np.arange(-180, 180, step)
    LO, LA = np.meshgrid(lons, lats)
    cell = (np.radians(step) ** 2) * np.cos(np.radians(LA))  # unit-sphere cell area
    out = {"step": step, "lat0": float(lats[0]), "lon0": float(lons[0]), "nlat": len(lats), "nlon": len(lons),
           "source": "IGRF-14 (IAGA), surface total intensity, geocentric sphere", "years": {}}
    import matplotlib; matplotlib.use("Agg"); import matplotlib.pyplot as plt
    fine = 0.5
    flat = np.arange(-89, 89.01, fine); flon = np.arange(-180, 180, fine)
    FLO, FLA = np.meshgrid(flon, flat); fcell = (np.radians(fine) ** 2) * np.cos(np.radians(FLA))
    for yr in range(2014, 2026):
        g = coeffs(years, rows, float(yr))
        F = intensity(g, LA, LO)
        Ff = intensity(g, FLA, FLO)
        k = np.unravel_index(np.argmin(Ff), Ff.shape)
        area = float(fcell[Ff < 26000].sum() / (4 * np.pi))
        cs = plt.contour(flon, flat, Ff, levels=[24000, 26000])
        rings = {}
        for lev, segs in zip(cs.levels, cs.allsegs):
            rings[str(int(lev))] = [[[round(float(a), 2), round(float(b), 2)] for a, b in s] for s in segs if len(s) > 20]
        plt.close("all")
        # local minima (candidate "cells") south of 0°, field below 26,000 nT
        mins = []
        for i in range(1, Ff.shape[0] - 1, 2):
            for j in range(1, Ff.shape[1] - 1, 2):
                v = Ff[i, j]
                if v < 26000 and flat[i] < 0 and v == Ff[i - 2:i + 3, max(0, j - 2):j + 3].min():
                    mins.append([round(float(flon[j]), 1), round(float(flat[i]), 1), int(v)])
        rec = {"min": [round(float(flon[k[1]]), 1), round(float(flat[k[0]]), 1), int(Ff[k])], "area26k_frac": round(area, 5),
               "rings": rings, "local_minima": mins}
        if yr in (2014, 2025):
            rec["grid"] = [int(v) for v in F.flatten()]
        out["years"][str(yr)] = rec
        print(yr, "min", rec["min"], "area<26000 = %.3f%% of Earth" % (100 * area), "local minima", mins[:4])
    a14, a25 = out["years"]["2014"]["area26k_frac"], out["years"]["2025"]["area26k_frac"]
    earth = 4 * math.pi * 6371.0 ** 2
    print("area growth 2014→2025: %.3f%% of Earth surface = %.0f km² (continental Europe ≈ 10.2 million km²)" % (100 * (a25 - a14), (a25 - a14) * earth))
    eq = intensity(coeffs(years, rows, 2020.0), np.array([0.0]), np.array([90.0]))
    print("sanity: F at 0N 90E (2020) =", int(eq[0]), "nT (expect ~41,000)")
    json.dump(out, open(OUT, "w"), separators=(",", ":"))
    print("wrote", OUT)


if __name__ == "__main__":
    main()
