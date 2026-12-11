# Pilot: Magyar nyelv és irodalom 9–10. – gyártási metrikák

A sorozat 2026-12-11-én indult, Team-előfizetéssel, a felhasználó egyéb munkája mellett.

- **Körülmények:** egyszerre legfeljebb **2** al-ügynök (az 5 órás használati limit miatt). A tervet
  (`terv.md`) egy tervező al-ügynök írta (254 710 token, ~38 perc; benne egy szerzői jogi kutató al-ügynök); a
  leckék a briefek alapján, egyenként commitolva készülnek, a terv 4.4 fejezetének párjai szerint.
- **Token:** az al-ügynök összesített tokenszáma a futás végi jelentésből; a koordináló fő munkamenet
  nincs benne. Ahol az ügynök kontextusa összefoglalásra került, a szám hiányos (jelölve).

| # | lecke | lépés | token | idő | QA | megjegyzés |
|---|---|---|---|---|---|---|
| 07 | antigone | 9 | ≥107 906 (hiányos: kontextus-összefoglalás) | ~36 perc | ✓ nincs hiba | **MagDrama v1.0 gazda (md5 844c94ac)**: jelenlét-mátrix a darab 13 részével (a terv „≤ 12 egység” helyett), néma szereplő (`silent`: Kreón a 2. és 4. sztaszimon alatt Csiky színi utasítása szerint), színpad-rajz, belépési sorrend; tipp (hány színész?), mérleg-húzás (6 idézet), „kattints két névre” (Antigoné–Haimón sosem együtt – és még 21 pár: a brief „egyetlen pár” állítása hibás volt), a kar ítéletének íve, két olvasat (hegeli / lelkiismereti, `> értelmezés:`), szerkezet; 16 idézet Csiky fordításából (Franklin 1899, PG 64403), az MDZ bsb12034444 szkennel összevetve |
| 13 | antik-strofak | 9 | ≥110 633 (hiányos: kontextus-összefoglalás) | ~38 perc | ✓ nincs hiba | **MagMetrum v1.0 gazda (md5 129135d7)**: tégla-ritmus (magas = hosszú), interaktív szótagjelölés a mintával összevetve, szapphói / alkaioszi / aszklepiadészi strófa Berzsenyi három ódáján (Osztályrészem, A magyarokhoz I., A közelítő tél), az eltérő szótag lila karikával (az 1842-es Döbrentei-kiadás „a'” = az névelője – a terv „hibátlan első versszak” állítása pontatlan volt), Leszbosz → Róma → Nikla térkép (saját gömbi számolás: kb. 1900 km Rómán át – a brief 2000 km-t írt), Horatius I. 22 latinul saját fordítással, érték- és időszembesítés, Catullus 85 (14 szó, 8 ige, 0 főnév) és disztichon, Anakreón Radnóti fordításában (négysoros, nem kétsoros); szöveg MEK 00614 + hu.wikisource + Döbrentei 1842 |
| 01 | oke-pont | 9 | ≥195 314 (hiányos: kontextus-összefoglalás) | ~20 perc (a valódi több) | ✓ nincs hiba (28 állapot, `L.checks` 14) | tipp (oké / oké.), Gunraj és mtsai 2016 (Computers in Human Behavior 55; 126 egyetemista, 16 párbeszéd – csak az irány, átlagszám nélkül, mert az absztrakt fizetős), nyolc tényező kattintható, mi vész el a képernyőn, „93 %” tévhit (Mehrabian 1967 – a szerző saját korlátozó mondatával, saját fordítás), hat funkció kártyákkal (a kerettanterv öt + összevont „kapcsolati”, jelölve), regiszter-csúszka (csevegés → kérvény, AkH. 12. 241. a), továbbküldés; DigUI v1.1 átvéve; saját mosoly-ikon (DigUI-ban nincs) |
