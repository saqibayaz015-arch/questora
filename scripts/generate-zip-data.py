"""Builds public/data/{STATE}.json from the GeoNames US postal code file (CC BY 4.0).

Run once during development:  python3 scripts/generate-zip-data.py
Source: https://download.geonames.org/export/zip/US.zip
"""
import io, json, pathlib, sys, urllib.request, zipfile

URL = "https://download.geonames.org/export/zip/US.zip"
OUT = pathlib.Path(__file__).resolve().parent.parent / "public" / "data"

raw = urllib.request.urlopen(URL, timeout=120).read()
text = zipfile.ZipFile(io.BytesIO(raw)).read("US.txt").decode("utf-8")

by_state: dict[str, list[dict]] = {}
skipped = 0
for line in text.splitlines():
    cols = line.split("\t")
    if len(cols) < 11:
        skipped += 1
        continue
    zip_code, city, state, county, lat, lng = cols[1], cols[2], cols[4], cols[5], cols[9], cols[10]
    if not (state and zip_code and city and lat and lng):
        skipped += 1
        continue
    by_state.setdefault(state, []).append(
        {"city": city, "zip": zip_code, "county": county, "lat": float(lat), "lng": float(lng)}
    )

OUT.mkdir(parents=True, exist_ok=True)
for old in OUT.glob("*.json"):
    old.unlink()
for state, rows in sorted(by_state.items()):
    rows.sort(key=lambda r: (r["city"].lower(), r["zip"]))
    (OUT / f"{state}.json").write_text(json.dumps(rows, ensure_ascii=False, separators=(",", ":")), "utf-8")
    print(state, len(rows))
print("rows skipped (no state code or incomplete):", skipped, file=sys.stderr)
