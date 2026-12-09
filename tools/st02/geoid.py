# EGM2008 geoid undulation (m above WGS84 ellipsoid), 25' grid from PROJ-data (NGA EGM2008). Writes a global grid as JSON.
import sys, json, numpy as np, tifffile
src, out = sys.argv[1], sys.argv[2]
with tifffile.TiffFile(src) as t:
    pg = t.pages[0]; a = pg.asarray().astype('float64')
    tags = {k.name: k.value for k in pg.tags.values()}
    print('shape', a.shape, 'scale', tags.get('ModelPixelScaleTag'), 'tie', tags.get('ModelTiepointTag'))
sc = tags['ModelPixelScaleTag']; tp = tags['ModelTiepointTag']
lon0, lat0 = tp[3], tp[4]; dx, dy = sc[0], sc[1]
nlat, nlon = a.shape
lats = lat0 - dy * np.arange(nlat); lons = lon0 + dx * np.arange(nlon)
print('lat', lats[0], lats[-1], 'lon', lons[0], lons[-1])
i = np.unravel_index(np.argmin(a), a.shape)
print('MIN', a.min(), 'at lat', lats[i[0]], 'lon', lons[i[1]], ' MAX', a.max())
# global, lon wrapped to -180..180
if lons[0] >= 0 and lons[-1] > 180:
    k = np.searchsorted(lons, 180); a = np.concatenate([a[:, k:], a[:, :k]], axis=1); lons = np.concatenate([lons[k:] - 360, lons[:k]])
def sub(a, lats, lons, step, la0, la1, lo0, lo1):
    k = int(round(step / dy)); ys = [j for j in range(0, nlat, k) if la0 <= lats[j] <= la1]; xs = [j for j in range(0, nlon, k) if lo0 <= lons[j] <= lo1]
    z = a[np.ix_(ys, xs)]
    return {'lat0': float(lats[ys[0]]), 'lon0': float(lons[xs[0]]), 'step': float(k * dy), 'nlat': len(ys), 'nlon': len(xs), 'min': float(z.min()), 'max': float(z.max()),
            'z': np.round(z, 1).flatten().tolist()}
reg = sub(a, lats, lons, 0.25, -50, 40, 20, 140); glob = sub(a, lats, lons, 1.0, -90, 90, -180, 180)
json.dump({'min': float(a.min()), 'min_lat': float(lats[i[0]]), 'min_lon': float(lons[i[1]]), 'max': float(a.max()), 'region': reg, 'global': glob}, open(out, 'w'), separators=(',', ':'))
import os; print('wrote', out, os.path.getsize(out) // 1024, 'KB')
