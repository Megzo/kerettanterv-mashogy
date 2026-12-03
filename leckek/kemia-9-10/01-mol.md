# Hány molekula van egy korty vízben? – anyagmennyiség, mól, moláris tömeg
tantárgy: Kémia · évfolyam: 9–10. · témakör: 1. Az anyagok szerkezete és tulajdonságai

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/kemia-9-10/01-mol.md

  A lecke minden kiírt eredményt maga számol az alábbi adatokból (molekulaszám, homokréteg, moláris tömeg,
  átlagos atomtömeg, gázsűrűség, a légzsákhoz szükséges tömeg). Az „eredmény” jellegű adatok (pl. „molekulák egy
  kortyban”) csak a panelszövegbe kerülnek: ha a lecke számolása más eredményt ad, a QA hibát jelez – ilyenkor az
  eredményt kell igazítani, nem a számolást.
  A „#” jel helyére a lecke számot vagy nevet ír.
-->

## Közös

### Feliratok
- modell bélyeg: modell · szemléltetés
- vázlat bélyeg: vázlat · nem méretarányos
- nagyságrend bélyeg: nagyságrend
- nagyítás: nagyítás · szemléltetés
- részecske: részecske

### Adatok
- Avogadro-szám: 6,022 · 10^23 1/mol
- víz moláris tömege: 18,02 g/mol
- moláris térfogat: 24,5 dm³/mol
<!-- Avogadro-állandó: 6,022 140 76 · 10²³ 1/mol, pontos érték az SI 2019-es újradefiniálása óta (BIPM, SI-brosúra,
     9. kiadás). A lecke négy értékes jegyre kerekítve számol. Moláris tömegek: IUPAC/CIAAW 2021 rövidített standard
     atomtömegei (H 1,0080 · C 12,011 · N 14,007 · O 15,999 · Na 22,990 · S 32,06 · Cl 35,45 · Fe 55,845 · He 4,0026)
     alapján, két tizedesre kerekítve; M(H₂O) = 18,015 → 18,02 g/mol.
     Moláris térfogat 25 °C-on és 101,325 kPa-on (ideális gáz): RT/p = 8,314 · 298,15 / 101,325 = 24,465 dm³/mol ≈ 24,5. -->

## 1. Tippelj: hány molekula van egy kortyban?
Egy korty víz kb. {korty víz tömege}. Hány vízmolekula van benne? Ezer? Egy milliárd? Még több? ==Húzd a csúszkát a tippedre==, aztán nyomd meg a gombot! A skála minden osztása tízszeres ugrás: ez a **nagyságrend**.

> megjegyzés: Egy korty mérete változó – itt csak a nagyságrend számít.

### Feliratok
- kérdés 1: Hány vízmolekula van egy korty vízben?
- korty: egy korty víz
- tipp csúszka: a tipped
- mutasd gomb: Mutasd!
- tipped: a tipped
- valójában: valójában
- eltérés kevés: # nagyságrenddel kevesebb
- eltérés sok: # nagyságrenddel több
- eltérés jó: telitalálat!
- kimondva: kimondva: kb. # trilliárd
- tengely 1: molekulaszám – minden osztás tízszeres
- népesség jel: a Föld lakossága
- másodperc jel: másodperc az ősrobbanás óta

### Adatok
- korty víz tömege: 20 g
- Föld népessége: 8,2 milliárd fő (2025, frissítendő)
- Világegyetem kora: 13,8 milliárd év
- molekulák egy kortyban: 6,68 · 10^23
<!-- Egy korty: nagyságrend (a terv 20 g-ot ír; a korty térfogata személyenként és helyzetenként erősen eltér) –
     „nagyságrend” bélyeg. Népesség: ENSZ World Population Prospects 2024, 2025-re 8,2 milliárd (frissítendő).
     A Világegyetem kora 13,8 milliárd év (Planck-mérés, 2018: 13,787 ± 0,020 milliárd év) → 4,4 · 10¹⁷ s.
     20 g / 18,02 g/mol · 6,022 · 10²³ 1/mol = 6,684 · 10²³ (Pythonnal ellenőrizve, 2026-12-03). A terv 6,69 · 10²³-t
     írt – az M = 18,015 g/mol-lal adódik; a lecke 18,02-vel számol, így 6,68 · 10²³. -->

## 2. Mekkora szám ez?
Képzeld el, hogy minden vízmolekula egy 1 mm³-es homokszem! Egy korty víz molekulái ekkor {homok térfogata} homokot adnának. ==Mit borítana be ez a homok kb. 1 m vastagon?== Tippelj, és kattints egy kártyára!

### Feliratok
- kérdés 2: Ha minden vízmolekula 1 mm³-es homokszem lenne…
- kérdés 2b: Mit borítana be kb. 1 m vastagon?
- kártya pálya: egy focipályát
- kártya ország: Magyarországot
- kártya Föld: az egész Földet
- vastagság: # vastagon
- nap arány: a Nap-távolság #-a
- helyes kártya: helyes!
- rossz kártya: nem talált
- homokréteg: homok: #
- ember: ember: #
- Föld felirat: Föld

### Adatok
- homokszem térfogata: 1 mm³
- focipálya területe: 7140 m²
- Magyarország területe: 93 030 km²
- Föld felszíne: 510,1 millió km²
- Nap távolsága: 149,6 millió km
- ember magassága: 1,7 m
- homok térfogata: 668 000 km³
- homokréteg a Földön: 1,31 m
<!-- Focipálya: 105 m × 68 m (FIFA ajánlott mérete) = 7140 m². Magyarország területe 93 030 km² (KSH).
     A Föld felszíne 510,1 millió km², a Föld–Nap középtávolság 149,6 millió km (1 CSE). Az ember 1,7 m: szemléltető
     felnőtt magasság. Számolás (Pythonnal, 2026-12-03): 6,684 · 10²³ mm³ = 6,684 · 10¹⁴ m³ = 668 400 km³;
     / 510,1 millió km² = 1,31 m; / 93 030 km² = 7,18 km; / 7140 m² = 93,6 millió km = a Nap-távolság 63 %-a.
     A homokszemek közti hézagot nem számoljuk (szoros illeszkedésű kockák). -->

## 3. Darabszám helyett mól
A molekulákat nem lehet egyenként megszámolni. A kémikus ezért csomagban számol, mint a tojásnál a tucat: ==1 mól = 6,022 · 10^23 részecske==. Ez az **Avogadro-szám**. Az anyagmennyiség jele `n`, egysége a mol: 2,5 mol = 2,5 csomag.

képlet: `N = n * N_A`

> megjegyzés: 2019 óta ez a szám pontosan rögzített (az SI neve: Avogadro-állandó).

### Feliratok
- tucat: 1 tucat = 12 db
- csomag papír: 1 csomag papír = 500 lap
- mól csomag: 1 mól =
- n csúszka: anyagmennyiség (n)
- n kiírás: n = #
- egy csomag: 1 mol
- név és jel: a mennyiség neve: mól · a jele: mol
- láda cím: anyagmennyiség = hány „csomag”

## 4. A moláris tömeg
Tegyél a mérlegre 1-1 mólt! A részecskeszám mindig ugyanannyi, a tömeg mégis más: ==a részecskék tömege különbözik==. Az 1 mól anyag tömege a **moláris tömeg** (`M`, g/mol). Válts anyagot, és húzd a tömeget!

képlet: `n = m/M`

> megjegyzés: `M(H2O)` = 2 · 1,008 + 16,00 = 18,02 g/mol.

### Feliratok
- anyag víz: víz
- anyag só: konyhasó
- anyag cukor: répacukor
- anyag vas: vas
- anyag kén: kén
- képlet víz: H2O
- képlet só: NaCl
- képlet cukor: C12H22O11
- képlet vas: Fe
- képlet kén: S8
- tömeg csúszka: tömeg (m)
- számláló cím: részecskeszám (N)
- tömeg kijelző: # g
- térfogat kiírás: térfogat: # cm³
- sor cím: 1-1 mól mindegyikből
- tévhit 4: 1 mól = 1 gramm
- helyes 4: 1 mól víz #, 1 mól vas #
- ionpár: a konyhasóban ionok: Na^+ és Cl^-

### Adatok
- konyhasó moláris tömege: 58,44 g/mol
- répacukor moláris tömege: 342,30 g/mol
- vas moláris tömege: 55,85 g/mol
- kén moláris tömege: 256,48 g/mol
- víz sűrűsége: 1,00 g/cm³
- konyhasó sűrűsége: 2,17 g/cm³
- répacukor sűrűsége: 1,59 g/cm³
- vas sűrűsége: 7,87 g/cm³
- kén sűrűsége: 2,07 g/cm³
<!-- Moláris tömegek az IUPAC 2021 rövidített atomtömegeiből: NaCl 58,44; C₁₂H₂₂O₁₁ (szacharóz) 342,30; Fe 55,845 → 55,85;
     S₈ (a szilárd kén nyolcatomos gyűrűkből áll) 8 · 32,06 = 256,48 g/mol. Sűrűség szobahőmérsékleten (CRC Handbook,
     „Physical Constants of Inorganic/Organic Compounds”): NaCl 2,17; szacharóz 1,587; Fe 7,874; rombos kén 2,07 g/cm³;
     víz 0,997 (25 °C) ≈ 1,00. A mérlegen a minta tömör kockaként látszik (a kristálycukor és a só halmaza a szemcsék
     közti levegő miatt nagyobb helyet foglal). -->

## 5. Miért nem egész szám a klór relatív atomtömege?
Minden klóratom magjában 17 proton van, a neutronok száma viszont 18 vagy 20: ezek az **izotópok**. A proton és a neutron tömege közel egyforma, az elektroné ennek csak töredéke. ==A természetes klór a két izotóp keveréke==, a relatív atomtömege a **súlyozott átlaguk**. Húzd az arányt!

### Feliratok
- kérdés 5: Miért # a klór relatív atomtömege?
- izotóp 35: klór-35
- izotóp 37: klór-37
- összetétel: 17 proton + # neutron
- relatív tömeg: relatív tömeg: #
- részecske tömegek: relatív tömeg: proton ≈ 1 · neutron ≈ 1 · elektron ≈ 1/#
- arány csúszka: a klór-35 aránya
- száz atom: 100 klóratom a keverékből
- átlag kiírás: átlag: #
- tengely 5: relatív atomtömeg
- tévhit 5: A relatív atomtömegnek egész számnak kell lennie.
- helyes 5: Az izotópok súlyozott átlaga: nem egész.

### Adatok
- klór-35 tömege: 34,96885
- klór-37 tömege: 36,96590
- klór-35 gyakorisága: 75,76 %
- klór relatív atomtömege: 35,45
- proton és elektron tömegaránya: 1836
<!-- Izotóptömegek: AME2020 (³⁵Cl 34,968 853, ³⁷Cl 36,965 903). Gyakoriság: IUPAC CIAAW „Isotopic compositions of the
     elements 2013” (Meija et al., Pure Appl. Chem. 88, 293, 2016) – reprezentatív összetétel: ³⁵Cl 0,7576, ³⁷Cl 0,2424
     (a természetes ingadozás miatt az IUPAC a klór atomtömegét [35,446; 35,457] intervallumként adja; rövidítve 35,45).
     Súlyozott átlag (Pythonnal, 2026-12-03): 0,7576 · 34,96885 + 0,2424 · 36,96590 = 35,4529. Proton/elektron
     tömegarány 1836,15 (CODATA 2018). -->

## 6. Gázok: Avogadro törvénye
Azonos nyomáson és hőmérsékleten ==1 mól bármely gáz ugyanakkora térfogatú==: 25 °C-on, 101,325 kPa-on {moláris térfogat}. A részecskék közti tér sokkal nagyobb, mint maguk a részecskék, ezért a méretük nem számít. Válts gázt!

képlet: `V = n * V_m`

> megjegyzés: IUPAC-standard (100 kPa): 24,79 dm³/mol.

### Feliratok
- kocka cím: Avogadro-kocka: 1 mól gáz
- körülmény: 25 °C · 101,325 kPa
- él kiírás: #
- gáz He: hélium
- gáz N2: nitrogén
- gáz CO2: szén-dioxid
- gáz bután: bután
- képlet He: He
- képlet N2: N2
- képlet CO2: CO2
- képlet bután: C4H10
- gáz tömege: a gáz tömege: # g
- könnyebb: könnyebb a levegőnél
- nehezebb: nehezebb a levegőnél
- minden gáznál: minden gáznál ugyanennyi
- tévhit 6: A nagyobb molekulájú gáz nagyobb helyet foglal el.
- helyes 6: 1 mól bármely gáz: ugyanakkora térfogat

### Adatok
- kocka éle: 29,0 cm
- hélium moláris tömege: 4,003 g/mol
- nitrogén moláris tömege: 28,01 g/mol
- szén-dioxid moláris tömege: 44,01 g/mol
- bután moláris tömege: 58,12 g/mol
- levegő sűrűsége: 1,18 g/dm³
<!-- A kocka éle ∛24,5 dm³ = 2,904 dm ≈ 29,0 cm (Pythonnal). Sűrűség ideális gázként: ρ = M / V_m; 25 °C-on
     He 0,163, N₂ 1,14, CO₂ 1,80, bután 2,37 g/dm³ (a valódi CO₂ és bután kissé sűrűbb – nem ideális gáz).
     Levegő 25 °C-on, 101,325 kPa-on: 1,184 g/dm³ (M = 28,96 g/mol). 0 °C-on a moláris térfogat 22,41 dm³/mol.
     IUPAC standard nyomás (100 kPa, 25 °C): RT/p = 24,79 dm³/mol. -->

## 7. Mennyi anyag kell egy légzsákhoz?
Ütközéskor egy gázfejlesztő pillanatok alatt nitrogénnel fújja fel a légzsákot. Régen nátrium-azid bomlott benne: {légzsák egyenlete}. ==Az együtthatók a mólok arányát adják==: 3 mól N2-hoz 2 mól NaN3 kell. Állítsd a térfogatot, és kövesd a láncot!

> megjegyzés: A nátrium-azid mérgező; ma többnyire más gázfejlesztőt használnak.

### Feliratok
- légzsák cím: Mennyi nátrium-azid kell egy légzsákhoz?
- térfogat csúszka: a légzsák térfogata
- lánc 1: a nitrogén térfogata
- lánc 2: a nitrogén anyagmennyisége
- lánc 3: a nátrium-azid anyagmennyisége
- lánc 4: a nátrium-azid tömege
- mol kiírás: # mol
- mérgező: mérgező
- más gázfejlesztő: ma többnyire más gázfejlesztő
- gyorsaság: a valóságban kb. # alatt
- kormány: kormánykerék
- légzsák: légzsák (#)

### Adatok
- légzsák egyenlete: 2 NaN3 -> 2 Na + 3 N2
- légzsák térfogata: 60 dm³
- nátrium-azid moláris tömege: 65,01 g/mol
- nátrium-azid tömege: 106 g
- felfúvódás ideje: 30–50 ms
<!-- A légzsák térfogata nagyságrend: vezetőoldali légzsák kb. 35–70 dm³, utasoldali nagyobb (Wikipedia „Airbag”;
     Scientific American: „How do air bags work?”; lekérdezve 2026-12-03). A felfúvódás a források szerint kb. 30–50 ms.
     A régi, nátrium-azidos gázfejlesztőt a mérgező volta miatt az 1990-es évektől más (nem azidos) töltetek váltották
     fel (Wikipedia „Airbag”, lekérdezve 2026-12-03). Az egyenlet csak az első lépés: a valódi töltetben a keletkező
     nátriumot más anyagok kötik meg, a gáz forró. A lecke 25 °C-os gázzal számol (V_m = 24,5 dm³/mol) – „modell”.
     Számolás (Pythonnal, 2026-12-03): 60 / 24,5 = 2,449 mol N₂ → · 2/3 = 1,633 mol NaN₃ → · 65,01 = 106,1 g. -->

## 8. Összefoglalás
- Az **anyagmennyiség** (`n`) darabszám csomagban: 1 mól = 6,022 · 10^23 részecske.
- `n = m/M` – ==a moláris tömeg az 1 mól anyag tömege==.
- `N = n * N_A`
- Gázoknál `V = n * V_m`: 25 °C-on 1 mól bármely gáz 24,5 dm³.
- A relatív atomtömeg az izotópok súlyozott átlaga.

### Feliratok
- ö cím: Minden út az anyagmennyiségen át vezet
- ö tömeg: tömeg
- ö anyagmennyiség: anyagmennyiség
- ö részecskeszám: részecskeszám
- ö térfogat: térfogat (csak gáz)
- ö példa: egy korty víz:
- ö molekula: molekula

<!-- Modell-egyszerűsítések és források:
     – Számpéldák (Pythonnal ellenőrizve, 2026-12-03; a lecke L.checks()-e futásidőben is ellenőrzi): 20 g víz →
       1,110 mol → 6,68 · 10²³ molekula; homok 668 400 km³ → a Földön 1,31 m, Magyarországon 7,18 km, focipályán
       93,6 millió km; Cl: 35,45; kocka éle 29,0 cm; 60 dm³ N₂ → 2,45 mol → 1,63 mol NaN₃ → 106 g.
     – A moláris tömegeket a lecke a periódusos rendszer közös adataiból (KEM_ELEMEK, 4 értékes jegy) is kiszámolja, és
       összeveti az itteni értékekkel (eltérés ≤ 0,02 g/mol; a NaN₃-nál 65,02 ↔ 65,01 a kerekítés miatt).
     – 2. lépés: a homokszemek szorosan illeszkedő 1 mm³-es kockák (hézag nélkül); a Föld rajzán a réteg vastagsága
       erősen nagyítva – „vázlat”.
     – 4. lépés: a mérlegen a minta tömör kockaként látszik (térfogat = m / ρ); a nagyító részecskeképe vázlat
       (a cukormolekula egyszerűsített gyűrűpár, a vas és a só rácsa síkbeli metszet).
     – 5. lépés: a 100 atomos „zsák” a gyakoriságot egész atomszámra kerekíti; az átlag a pontos arányból számolódik.
       A KemAtom-ábra Bohr-féle héjmodell (2, 8, 7) – modell.
     – 6. lépés: ideális gáz; a kockában 36 részecske látszik (szemléltetés), a méretük és a sebességük nem arányos.
     – 7. lépés: csak az első bomlási lépés, 25 °C-os gáz – „modell”; a felfúvódás sematikus és lassított, nincs
       robbanásanimáció. A nátrium-azid kezelését a lecke nem részletezi (csak „mérgező”, GHS06).
     – Build-ellenőrzésű egyenlet: légzsák egyenlete (2 NaN₃ → 2 Na + 3 N₂). Más egyenlet nincs a leckében.
-->
