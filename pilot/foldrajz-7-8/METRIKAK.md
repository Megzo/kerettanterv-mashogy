# Pilot: Földrajz 7–8. – gyártási metrikák

A sorozat 2026-12-07-én indult, Team-előfizetéssel, a felhasználó egyéb munkája mellett.

- **Körülmények:** egyszerre legfeljebb **2** al-ügynök (az 5 órás használati limit miatt). A tervet
  (`terv.md`) egy tervező al-ügynök írta; a leckék a briefek alapján, egyenként commitolva készülnek.
- **Token:** az al-ügynök összesített tokenszáma a futás végi jelentésből; a koordináló fő munkamenet
  nincs benne.
- **Licencdöntések (felhasználó, 2026-12-07):** PRODES (CC BY-SA 4.0) – 8–10 éves tényszám
  forrásmegjelöléssel mehet (13); Száhel-csapadékindex – évtizedes átlagok DOI-val mehetnek (12); a kínai
  2020-as tartományi népesség a 14-es lecke `.md`-jébe kerül, nem az adatfájlba.

## Al-ügynökök

| # | Feladat | Időtartam | Token (al-ügynök) | Eredmény |
|---|---|---|---|---|
| T1 | Leckesor terve (terv.md) + szerződés 26. fejezet + `build_index.py` (terv alapú „hamarosan”) | 37 p 11 mp | 291 388 | 16 lecke, 2 új modul (FoldRelief, FoldBudget), 1 új adatfájl (kínai tartományok), 10 átvett modul md5-tel; blokkoló build-igény nincs; 3 licencdöntés a felhasználónak |
| T2 | 07-medence (+ FoldRelief modul) | 46 p 19 mp | 115 193 (a kontextus-összefoglalás miatt hiányos) | kész: 9 lépés, QA hibátlan (--states --det, ugrópróba, `L.checks`); FoldRelief v1.0 (md5 c128716c): árnyékolt domborzat, szintvonal, tömbszelvény, D8-lefolyás folyóbeégetéssel; tervhibák javítva: Duna-vízgyűjtő 801 463 km² (ICPDR), Gyálarét az ország (nem a medence) legmélyebb pontja, a Gerlachfalvi-csúcs vize a Balti-tengerbe, a Hargita keleti oldaláé az Oltba megy; lektor: földrajztanár + Kárpát-medence-szakértő (tájnevek) |
| T3 | 09-polder (+ FoldBudget modul) | 39 p 53 mp | 300 628 | kész: 9 lépés, QA hibátlan (--states --det, ugrópróba, 11 `L.checks`); FoldBudget v1.0 (md5 d75f49e4): készlet–áram modell vágóáramokkal, rögzített lépésű Euler, mérlegellenőrzés, tartály/nyíl/mérleg/lánc rajzolók; tervhibák javítva: Delta-terv (nem Deltaprogramma), Wieringermeer 1930 (az Elzáró-gát előtt), legmélyebb pont −6,76 m (vitatott: −6,78), kb. 6 millió fő árvízveszélyes földön (CBS); modulhiány: a `map-europa`-ban nincs Maas és Schelde (vázlatos vonal), FoldSection `axisZ` nagy torzításnál |
| T4 | 08-gleccser | 30 p 15 mp | 199 092 | kész: 9 lépés, QA hibátlan (--states --det, ugrópróba, 14 `L.checks`); FoldBudget az első felhasználó leckében; tervhibák javítva: egyensúlyi vonal kb. 100 m/°C (Zemp és mtsai 2007; a terv „150 m/°C, IPCC” forrása nem található), Nagy-Aletsch ma kb. 22 km, Botteni-öböl kb. 9–10 mm/év (SMHI); GLAMOS-ból csak tényszám (Aletsch 1870–2025: −3496 m); modulhiány: FoldBudget `balance()` „−0” pill, FoldSection `axisZ` margó (~130 px) nem dokumentált; build: „kb. kb.” duplázás a `{kulcs}`-nál |
| T5 | 03-homokhatsag | 30 p 30 mp | 183 152 | kész: 9 lépés, QA hibátlan (--states --det, ugrópróba); FoldRelief + FoldBudget együtt (bájtazonos); tervhibák javítva: állomás Kecskemét (WMO-normál 1991–2020: 539,8 mm, NOAA NCEI), a nyári párolgási igény 2,3–2,8-szoros (nem „sokszoros”), metszet é. sz. 46,5°; 2022 nyári csapadéka csak másodlagos forrásból igazolva; modulhiány: FoldBudget.tank `vödör` bal oldali szintfelirata a fül alá esik, a túlfolyás nem vezethető másik tárolóba (`overflow: {to}` javaslat); build: nem jelez a nem használt felirat-kulcsokra; lektor: hidrológus / agrometeorológus |
| T6 | 14-kina | 36 p 34 mp | 287 924 | kész: 9 lépés, QA hibátlan (--states --det, ugrópróba, 14 állapot); új adatfájl (`tartomanyok-kina.js`, a koordinátor generálta) + FoldChoro v1.2; a 2020-as tartományi népesség a `.md`-ben (felhasználói döntés); tervhibák javítva: a Hu-vonal oldalát a székhely dönti el (súlyponttal Szecsuan átcsúszik, 87,6 %), 2020: 93,50 % (Qi és mtsai 2022), a délkeleti oldal területe ma 43,9 %; Hszincsiang aránya is nőtt → a „periféria” felirat Kanszu–Csinghaj tájára; modulhiány: `TortMap.fit` lon/lat téglalapot illeszt (Lambert-kúpvetületen túl kicsi ország; saját `fitCN`), `TortMap.labels` szó nélkül elhagyja a nem férő címkét, az adatfájlban nincs székhely-koordináta, a `map-vilag.js`-ben nincs folyó; lektor: földrajztanár + sinológus (nevek, Tajvan, de facto határok) |
