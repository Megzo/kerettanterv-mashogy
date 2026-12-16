#!/usr/bin/env python3
"""Nyitóoldal (index.html a repó gyökerében) generálása.

Források:
  kerettanterv/temakorok.json        – a kerettanterv témakörei (tantárgy, sáv, óraszám)
  leckek/<mappa>/NN-slug.md          – kész leckék (1. sor: cím, 2. sor: tantárgy/évfolyam/témakör)
  pilot/<mappa>/terv.md              – tervezett leckék („## 2. A leckék” táblázat; tantárgy/évfolyam a mappa
                                       kész leckéjéből, ha még nincs, a terv „tantárgy: … · évfolyam: …” sorából)

Ami a tervben szerepel, de még nincs commitolt .html-je, az „hamarosan” (szürke).
Ezért: előbb a leckét commitold, utána futtasd ezt (és commitold az index.html-t).
A kimenet egyetlen, önálló HTML-fájl (az adatok beágyazva), így file://-ról és
GitHub Pages-ről is működik.

    python3 tools/build_index.py
"""
import html, json, re, subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
REPO = "https://github.com/Megzo/kerettanterv-mashogy/blob/main/"

# A „fő tárgyak” 5–12. évfolyamra, megjelenítési sorrendben.
SUBJECTS = [
    ("Matematika", "matematika"),
    ("Magyar nyelv és irodalom", "magyar"),
    ("Történelem", "tortenelem"),
    ("Természettudomány", "termtud"),
    ("Fizika", "fizika"),
    ("Kémia", "kemia"),
    ("Biológia", "biologia"),
    ("Földrajz", "foldrajz"),
    ("Digitális kultúra", "digkult"),
]
# Évfolyam-oszlopok: (felirat, iskolatípus, a kerettanterv sávjai, amelyek ide tartoznak)
GRADES = [
    ("5–6", "általános iskola", {"5–6"}),
    ("7–8", "általános iskola", {"7–8"}),
    ("9–10", "gimnázium (4 évfolyamos)", {"9–10"}),
    ("11–12", "gimnázium (4 évfolyamos)", {"11–12", "11", "12"}),
]


def topics():
    rows = json.loads((ROOT / "kerettanterv/temakorok.json").read_text(encoding="utf-8"))
    out = {}
    for name, key in SUBJECTS:
        for g, school, bands in GRADES:
            ts = [r for r in rows if r["tantargy"] == name and r["iskolatipus"] == school
                  and r["sav"] in bands]
            if not ts:
                continue
            out[f"{key}/{g}"] = {
                "fajl": ts[0]["fajl"],
                "temakorok": [{
                    "n": r["sorszam"], "cim": r["temakor"], "ora": r["javasolt_oraszam"],
                    "modul": r["modul"], "sav": r["sav"], "leckek": [],
                } for r in ts],
            }
    return out


HEAD_RE = re.compile(r"tantárgy:\s*(.+?)\s*·\s*évfolyam:\s*([\d–-]+)\.?\s*·\s*témakör:\s*(\d+)")
PLAN_RE = re.compile(r"^tantárgy:\s*(.+?)\s*·\s*évfolyam:\s*([\d–-]+?)\.?\s*$", re.M)   # terv.md, 3. sor


def tracked():
    """A gitben követett fájlok: csak a commitolt lecke számít késznek (a félkész, épp gyártott nem)."""
    try:
        out = subprocess.run(["git", "ls-files", "leckek"], cwd=ROOT, capture_output=True, text=True, check=True)
        return set(out.stdout.split())
    except (OSError, subprocess.CalledProcessError):
        return None


def lessons():
    """Kész leckék a .md fejlécéből + tervezettek a terv.md-ből."""
    found = {}
    git = tracked()
    for md in sorted((ROOT / "leckek").glob("*/[0-9][0-9]-*.md")):
        lines = md.read_text(encoding="utf-8").splitlines()
        m = HEAD_RE.search(lines[1] if len(lines) > 1 else "")
        rel = md.relative_to(ROOT).as_posix()
        committed = git is None or rel in git
        if not m:
            msg = f"{rel}: a 2. sor nem „tantárgy: … · évfolyam: … · témakör: N. …”"
            if committed:
                raise SystemExit(msg)
            print("figyelem (nem commitolt, kihagyva): " + msg)   # épp gyártott lecke ne állítsa meg az indexet
            continue
        page = md.with_suffix(".html")
        cim = lines[0].lstrip("# ").strip()
        cjs = md.with_suffix(".content.js")     # a build a címben a jelölést Unicode-ra alakítja (H2O → H₂O)
        if cjs.exists():
            mt = re.search(r'^ "title": (".*?(?<!\\)"),$', cjs.read_text(encoding="utf-8"), re.M)
            if mt:
                cim = json.loads(mt.group(1))
        found[(md.parent.name, md.stem)] = {
            "tantargy": m.group(1), "evfolyam": m.group(2).replace("-", "–"),
            "temakor": int(m.group(3)), "cim": cim,
            "lepes": sum(1 for l in lines if re.match(r"## \d+\.", l)),
            "url": page.relative_to(ROOT).as_posix()
                   if page.exists() and (git is None or page.relative_to(ROOT).as_posix() in git) else None,
            "md": REPO + rel if committed else None,       # a GitHub-link csak commitolt fájlra él
            "committed": committed,
        }
    planned = []
    for terv in sorted((ROOT / "pilot").glob("*/terv.md")):
        folder = terv.parent.name
        text = terv.read_text(encoding="utf-8")
        sect = text.split("## 2. A leckék", 1)[-1].split("\n## ", 1)[0]
        known = [v for (f, _), v in found.items() if f == folder]
        if known:
            subj, grade = known[0]["tantargy"], known[0]["evfolyam"]
        else:   # még nincs kész lecke: a terv „tantárgy: … · évfolyam: …” sorából
            mp = PLAN_RE.search(text)
            if not mp:
                continue
            subj, grade = mp.group(1), mp.group(2).replace("-", "–")
        for row in re.finditer(r"^\|\s*\d+\s*\|\s*`([^`]+)`\s*\|\s*([^|]+?)\s*\|\s*(\d+)", sect, re.M):
            slug, cim, tk = row.groups()
            if (folder, slug) in found:
                continue
            planned.append({
                "tantargy": subj, "evfolyam": grade,
                "temakor": int(tk), "cim": cim, "lepes": 0, "url": None, "md": None,
                "slug": slug, "committed": False,
            })
    out = []
    for (folder, slug), v in found.items():
        v["slug"] = slug
        out.append(v)
    return sorted(out + planned, key=lambda v: v["slug"])


def build():
    data = topics()
    key_of = {n: k for n, k in SUBJECTS}
    for les in lessons():
        # B1: az évfolyam (pl. „11”) a GRADES sávkészlete szerint kerül az oszlopába („11–12”); ilyenkor a témakört
        # csak az adott sáv sorai közül választjuk
        ev = les["evfolyam"]
        col = next((g for g, _, bands in GRADES if ev in bands), ev)
        cell = data.get(f"{key_of.get(les['tantargy'])}/{col}")
        # B2: modul nélküli sor, vagy olyan modul, amelynek neve a tantárgy maga (pl. az integrált „Természettudomány”)
        tk = cell and next((t for t in cell["temakorok"] if t["n"] == les["temakor"]
                            and (not t["modul"] or t["modul"] == les["tantargy"])
                            and (ev == col or t["sav"] == ev)), None)
        if not tk:
            msg = (f"{les['slug']}: nincs {les['temakor']}. témakör" if cell else
                   f"{les['slug']}: nincs ilyen tantárgy/évfolyam: {les['tantargy']} {les['evfolyam']}")
            if les["committed"]:
                raise SystemExit(msg)
            print("figyelem (nem commitolt, kihagyva): " + msg)
            continue
        tk["leckek"].append({k: les[k] for k in ("cim", "url", "md", "lepes")})
    for cell in data.values():
        cell["fajl"] = REPO + "kerettanterv/" + cell["fajl"]
    meta = {"subjects": SUBJECTS, "grades": [g for g, _, _ in GRADES],
            "schools": {g: s for g, s, _ in GRADES}}
    payload = json.dumps({"meta": meta, "cells": data}, ensure_ascii=False, separators=(",", ":"))
    tpl = (ROOT / "tools/index_template.html").read_text(encoding="utf-8")
    out = tpl.replace("/*__DATA__*/null", payload.replace("</", "<\\/"))
    (ROOT / "index.html").write_text(out, encoding="utf-8")
    ready = sum(1 for c in data.values() for t in c["temakorok"] for l in t["leckek"] if l["url"])
    soon = sum(1 for c in data.values() for t in c["temakorok"] for l in t["leckek"] if not l["url"])
    print(f"✓ index.html · {len(data)} tantárgy–évfolyam · {ready} kész lecke · {soon} hamarosan")


if __name__ == "__main__":
    build()
