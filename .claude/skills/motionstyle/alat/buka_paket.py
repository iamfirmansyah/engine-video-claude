"""Buka paket template (JSON {path: isi}) ke folder proyek. Isi "b64:..." = berkas biner.
Pakai: python buka_paket.py <templates/x.paket.json> <folder tujuan>
Paket dipakai karena unggahan skill Claude dibatasi 200 file dan menolak zip di dalam zip."""
import base64, json, pathlib, sys

paket, tujuan = sys.argv[1], pathlib.Path(sys.argv[2])
isi = json.loads(pathlib.Path(paket).read_text(encoding="utf-8"))
for rel, v in isi.items():
    f = (tujuan / rel).resolve()
    assert f.is_relative_to(tujuan.resolve()), rel  # tolak path keluar folder tujuan
    f.parent.mkdir(parents=True, exist_ok=True)
    if v.startswith("b64:"): f.write_bytes(base64.b64decode(v[4:]))
    else: f.write_bytes(v.encode("utf-8"))
print(len(isi), "berkas ->", tujuan)
