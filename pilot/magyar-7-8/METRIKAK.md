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
| 03 | osszetett-mondat | 2 | 196 327 | ~32 perc | ✓ nincs hiba (25 `L.checks`) | Mikszáth-körmondat (Szent Péter esernyője, 1910-es Révai-kiadás, MEK 00954-gyel egyeztetve; 1910-es / mai vesszőhasználat kapcsolóval); terv-javítás: tagmondatok közt „és” előtt is van vessző (AkH. 244 b), függő idézetben az igeidő nem változik; MagAgrajz `clauses`: nincs sortörés a láncban, a vessző rossz helyre kerül kötőszó-pirula és alárendelés esetén (saját `layKM` kerülőút); build: `quoteSets` dokumentálatlan |
| 06 | nyelvrokonsag | 2 | 293 153 | ~33 perc | ✓ nincs hiba, 1 figyelmeztetés (csúszka-állapot = alapkép) | h ↔ k, f ↔ p (Uralonet, Zaicz 2006, Gerstner 2018), BioTree uráli fa „egyszerűsített” bélyeggel, jövevényszó-rétegek; terv-javítás: „in my houses” 3 szó, hat–kuusi / fél–puoli nem szabályos pár (kihagyva); TortMap v1.2 `frame()` / tengerszín, TortSource `card()` null 0 alfánál; lektor: finnugrista (ház–kota esetleg vándorszó, k > h szabály egyszerűsítve, vegyes beszélőszám-források) |
| 02 | nagymama | 3 | 149 530 (a kontextus-összefoglalás miatt valószínűleg hiányos) | ~21 perc | ✓ nincs hiba | szóösszetétel: alá-/mellérendelő, ikerszó, 6 szótagos szabály (AkH. 12, 95., 101–110., 139. §); terv-javítás: a 6 szótagos szabály 139. § (nem 138.), „kettőnél több szóból” (nem „háromnál több tag”), a két tagú összetétel hossztól függetlenül egybe (matematikatanítás); a kötőjel megengedő („tagolhatjuk”); MagMorph: `= írott alak` csak betű, `open: 0`-nál nincs szóköz, a csempén a szótári tő; lektor: hangsúlypróba, földrengés alanyos besorolása |
| 10 | huszt | 3 | 160 561 (összefoglalás miatt valószínűleg hiányos) | ~27 perc | ✓ nincs hiba (40 `L.checks`) | Huszt + Emléklapra (MEK 00738, hu.wikisource, Heckenast 1840), saját `footFit`, kopogás; Janus Pannonius latinul (la.wikisource 362, V. Kovács S. kiadása – a koordinátor is egyeztette), saját nyersfordítás; terv-javítás: a `MagVers.qty` a helyzeti hosszúságot is számolja, a Huszt keltezése Cseke, 1831. dec. 29.; öt metrikai eltérés (a’/e’ = az/ez olvasat, „egy lehetséges olvasat”); build: `syll` nem fogad tartományt (B3), nincs szinizézis-jelölés |
