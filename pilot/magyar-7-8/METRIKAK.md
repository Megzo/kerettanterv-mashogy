# Pilot: Magyar nyelv és irodalom 7–8. – gyártási metrikák

A sorozat 2026-12-08-án indult, Team-előfizetéssel, a felhasználó egyéb munkája mellett.

- **Körülmények:** egyszerre legfeljebb **2** al-ügynök (az 5 órás használati limit miatt). A tervet
  (`terv.md`) egy tervező al-ügynök írta (211 196 token, ~33 perc); a leckék a briefek alapján, egyenként
  commitolva készülnek, a terv 4.4 fejezetének párjai szerint.
- **Token:** az al-ügynök összesített tokenszáma a futás végi jelentésből; a koordináló fő munkamenet
  nincs benne.

| # | lecke | kör | token | idő | QA | megjegyzés |
|---|---|---|---|---|---|---|
| 01 | mondatresz-agrajz | 1 | 207 069 | ~35 perc | ✓ nincs hiba (36 `L.checks`) | MagAgrajz gazda (md5 68740fb7), API-bővítések a blokk elején; terv-javítás: az angol szórend nem teljesen kötött (az időhatározó mozoghat); lektor: aláhúzás-jelölés tankönyvfüggő, alanyos szószerkezet alárendelő-e |
| 04 | nyelvjarasok | 1 | ≥45 285 (hiányos: kontextus-összefoglalás) | ~35 perc | ✓ nincs hiba | MagAtlas gazda (md5 e0f471bc); terv-javítás: palóc ȧ (nem å), Juhász D. 10 régiója, MNA-példák régiói; a ȧ nincs a fontokban → `MagAtlas.tx` rajzolt ponttal; lektor: dialektológus (foltok, jelenség-régiók, „kukorica” nevei) |
