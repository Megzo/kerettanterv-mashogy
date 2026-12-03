# Pilot: Kémia 9–10. (gimnázium) – gyártási metrikák

A sorozat 2026-12-03-án indult, Team-előfizetéssel, a felhasználó egyéb munkája mellett.

- **Körülmények:** egyszerre legfeljebb **2** al-ügynök (az 5 órás használati limit miatt). A tervet
  (`terv.md`) egy tervező al-ügynök írta; a leckék a briefek alapján, egyenként commitolva készülnek.
- **Token:** az al-ügynök összesített tokenszáma a futás végi jelentésből; a koordináló fő munkamenet
  nincs benne.

## Összesítés

- 18 al-ügynök (1 terv, 1 build-bővítés, 16 lecke), egyszerre legfeljebb 2. Öt leckénél kellett egy javítókör (06, 10, 03, 04, 12).
- Al-ügynök-tokenek összesen: **3 792 104**. Al-ügynök-munkaidő: **10,5 óra**. Falióra a terv commitjától az utolsó leckéig kb. 5 óra 15 perc.
- Egy lecke átlagosan: **~37 perc**, **~217 ezer** token (javítással együtt).
- Új modulok: KemOrg (08), KemEq (05), KemCell (07). Bővítések: KemTx v1.2 (05), KemMol v1.2 (02). A többi modult bájtra azonosan vették át.
- **A tervben talált hibák**, amelyeket az ügynökök kijavítottak (a tanári review-nak érdemes elsőként látnia):
  - az n-oktán forráspontja 125,6 °C;
  - a gyomorban ~0,16 dm³ CO₂ keletkezik, nem 1,5 dm³;
  - a citromelemben a H₃O⁺ az oxidálószer;
  - az alumíniumdoboz 13 g, nem 15 g;
  - véges láncban n − 1 H₂O lép ki;
  - a kötésentalpiák forrása eltért;
  - a cement CO₂-jének kb. 50 %-a jön a mészkőből, nem „több mint fele”;
  - az „1 Cl > 100 000 O₃” csak az EPA megfogalmazása, a WMO 2022 „sok ezret” ír;
  - a CFC-12 élettartama 102 év;
  - az ammóniamodell kb. 10 százalékponttal a mért hozam fölött van (a mért görbe szaggatottan mellette).
- **Ismert modul- és build-hiányok** (a leckékben megkerülve, egy karbantartási körben javítandók):
  - **KemOrg:** a `repeat` iránya; az `o.hl` belevág a betűkbe; a lefelé álló H kötése a betűbe lóg; a nyitott vegyértékű darabok H-ja.
  - **KemCell:** a telep nem követi az `anode:'right'`-ot; az `ions()` kezdőhelyei egy oszlopban vannak (ez a 07-ben is látszik); szűk az `eszkoz` felirat.
  - **KemEq:** NaN kis nyomáson és magas hőmérsékleten.
  - **KemTx.ox:** hamis átfedést jelez kis méretnél.
  - **BioPlot:** a log-tengely monó feliratában nincs ⁻.
  - **Build és MatText:** nem kezeli a törtes együtthatót (½), a „)” utáni indexet szövegmódban és a gyökpontot (•) az `equation` adatban.

## Al-ügynökök

| # | Feladat | Időtartam | Token (al-ügynök) | Eredmény |
|---|---|---|---|---|
| T1 | Leckesor terve (terv.md) + szerződés 24. fejezet | 26 p 39 mp | 128 204 | 16 lecke, 3 új modul (KemOrg, KemEq, KemCell), 2 bővítés (KemTx v1.2, KemMol v1.2), 7 build-igény |
| T2 | Build-bővítés B1–B7 (`build_lesson.py`, MatText v1.2, tesztek) | 10 p 36 mp | 184 487 | kész: ⇌, állapotjel, kristályvíz, álló vegyjel/pH, dm3-álnevek; a 226 meglévő `.content.js` bájtra változatlan |
| T3 | 08-izomeria (+ KemOrg modul) | 38 p 22 mp | 254 477 | kész: 9 lépés, QA hibátlan (--states --det, ugrópróba, 55 kép); izomerszámok OEIS A000602 szerint; a 7–8-as modulok bájtra azonosan |
| T4 | 05-egyensuly (+ KemEq modul, KemTx v1.2) | 45 p 37 mp | 287 484 | kész: 9 lépés, QA hibátlan (--states --det, ugrópróba, 52 kép); KemTx v1.2 visszafelé kompatibilis (4 kémia 7–8 leckén próbacserével pixelre azonos, a leckék nem változtak) |
| T5 | 02-molekulaalak (+ KemMol v1.2) | 42 p 8 mp | 283 695 | kész: 8 lépés, QA hibátlan (--states --det, ugrópróba); KemMol v1.2 visszafelé kompatibilis, de javítja a v1.1 hibás NH₃-geometriáját (a kémia 7–8/06 NH₃-képe a következő átmásoláskor változna) |
| T6 | 07-redoxi-galvanelem (+ KemCell modul) | 36 p 12 mp | 204 286 | kész: 9 lépés, QA hibátlan (--states --det, ugrópróba, 50 `L.checks`); KemCell elektrolízis-ága még képen nem ellenőrzött (első próba: 14) |
| T7 | 06-sav-bazis (+ 1 javítókör: buborékok a sav elfogyása után, kártya-redundancia, állapotképek) | 31 p 50 mp + javítás (összesen 36 p 39 mp) | 180 803 (a javítással együtt) | kész: 9 lépés, QA hibátlan (--states --det, ugrópróba); egészségügyi állítások forrással, lektorra vár; tervhiba: a gyomorban ~0,16 dm³ CO₂, nem 1,5 dm³ |
| T8 | 09-eten-polimer | 25 p 22 mp | 131 626 | kész: 9 lépés, QA hibátlan (--states --det, ugrópróba, 51 kép); KemOrg `repeat` hiánya (a nyitott vegyérték lefelé áll) a lecke saját `fixRepeat`-jével megkerülve – a modulba visszavezetendő |
| T10 | 14-aluminium | 36 p 29 mp | 214 056 | kész: 9 lépés, QA hibátlan (--states --det, ugrópróba); KemCell elektrolízis-ág első képes próbája: 3 modulhiba (telep tájolása `anode:'right'`-nál, ion-kezdőhelyek egy oszlopban a közeli seedek miatt – a 07-ben is –, szűk `eszkoz` felirat), a leckében megkerülve; a Hall–Héroult-kád saját rajz |
| T9 | 10-alkohol-ecet (+ 1 javítókör: csúszka–animáció szinkron, zsúfolt szerkezeti képletek) | 28 p 13 mp + javítás (összesen 39 p 40 mp) | 198 034 (a javítással együtt) | kész: 8 lépés, QA hibátlan (--states --det, ugrópróba, 37 állapotkép); mérgezési állítások forrással, lektorra vár; KemOrg-hiány: a lefelé álló H kötése a betűbe lóg (javaslat: kötésvég y − 0,48·s − 2 px) |
| T11 | 13-ammonia | 33 p 24 mp | 177 422 | kész: 9 lépés, QA hibátlan (--states --det, ugrópróba, 50 kép); a modell (állandó ΔH) kb. 10 százalékponttal a JANAF-ból számolt hozam fölött – a mért görbe szaggatottan mellette; KemEq kis nyomáson/magas hőmérsékleten instabil (NaN), a leckében megkerülve |
| T12 | 11-eszter-amin | 45 p 36 mp | 313 523 | kész: 9 lépés, QA hibátlan (--states --det, ugrópróba, 39 önellenőrzés); KemOrg-hiányok a leckében megkerülve (`o.hl` stadion-kiemelés belevág a betűkbe, `repeat` iránya, nyitott vegyértékű darab H-ja) |
| T13 | 03-masodrendu-kotesek (+ 1 javítókör: a kikapcsolt H-kötésnél a pontok nem csúsztak a trendre; üres táblázatoszlopok) | 36 p 4 mp + 1 p 51 mp | 190 171 (a javítással együtt) | kész: 9 lépés, QA hibátlan (--states --det, ugrópróba) |
| T14 | 04-termokemia (+ 1 javítókör: a végállapot felirata a kiindulás alatt állt – „+3,9 kJ/mol, egy hajszállal feljebb” nagyító) | 28 p 47 mp + javítás (összesen 36 p 9 mp) | 183 036 (a javítással együtt) | kész: 8 lépés, QA hibátlan (--states --det, ugrópróba); build-hiány: törtes együttható (½ O₂) nem írható, a Hess-példa 2 mol szénre szól |
| T15 | 01-mol | 31 p 59 mp | 148 920 | kész: 8 lépés, QA hibátlan (--states --det, ugrópróba, 18 interakciós állapot); a lánc- és nagyságrendi számok `L.checks`-szel a .md-ből ellenőrizve |
| T16 | 12-szenhidratok (+ 1 javítókör: Haworth-geometria – a C5 és a C3 szubsztituensei egy vonalba estek) | 36 p 48 mp + javítás (összesen 39 p 12 mp) | 252 264 (a javítással együtt) | kész: 9 lépés, QA hibátlan (--states --det, ugrópróba); motorhiba: a MatText szövegmódban a „)” utáni indexet nem szedi le (`(H_2O)_(m)`) – a leckében `fixSub` |
| T17 | 15-mesz | 34 p 26 mp | 235 697 | kész: 9 lépés, QA hibátlan (--states --det, ugrópróba); a BioPlot log-tengely monó feliratában nincs ⁻ glif – a 10⁻ⁿ osztásokat a lecke rajzolja; tervpontosítás: a cement CO₂-jének kb. 50 %-a jön a mészkőből (nem „több mint fele”); kitalált példa (bélyeggel): habarcs karbonátosodási sebessége |
| T18 | 16-ozonlyuk | 35 p 2 mp | 223 919 | kész: 9 lépés, QA hibátlan (--states --det, ugrópróba, 21 `L.checks`); valódi NASA-lyukterület (1979–2025) és NOAA EESC-A (1992–2024) adatsor; tervpontosítás: az „1 Cl > 100 000 O₃” az EPA megfogalmazása, a WMO 2022 „sok ezret” ír – a lecke mindkettőt mutatja; CFC-12 élettartama 102 év; build-hiány: a gyökpont (•) az `equation` adatban hiba |
