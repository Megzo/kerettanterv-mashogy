# Hogyan mérték meg a Mount Everestet, ha senki sem járt a csúcsán? – szinusztétel, koszinusztétel
tantárgy: Matematika · évfolyam: 11–12. · témakör: 7. Trigonometria

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/matematika-11-12/09-szinusz-koszinusztetel.md

  Jelölés (magyar tankönyvi szokás): az a, b, c oldal az A, B, C csúccsal szemben fekszik, a szögek α, β, γ.
  A pontok betűi (A, B, C, T, D), a szögek görög betűi, az ε (emelkedési szög B-ből), a tengelyszámok és a
  számolt értékek a vásznon kódban rögzítettek. Ahol egy feliratban # áll, oda a lecke számot ír.
  A tornyos példa (1., 2., 5. lépés) kitalált; az Everest-adatok (8. lépés) valósak, forrással.
  Minden számolt érték (BC, a toronymagasság, √39, a kétértelmű eset szögei, az átlag, a görbületi eltérés) a
  lecke számolása; ha egy bemenő adatot átírsz, a lecke jelzi (piros sáv), melyik számolt adatot kell igazítani.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: méretarányos rajz
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp! Most számoljuk ki!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- mérés bélyeg: mérés
- bizonyítás bélyeg: bizonyítás
- kitalált bélyeg: kitalált adat
- modell bélyeg: modell
- vázlatos bélyeg: vázlat, torzított lépték
- újra gomb: Újra
- torony felirat: torony
- folyó felirat: folyó
- nem érjük el: ide nem jutunk el
- alapvonal felirat: alapvonal

## 1. Tippelj: milyen magas a torony?
A torony a folyó túlpartján áll, a talpához nem jutunk el. Az **emelkedési szög** a vízszintes és a csúcs felé mutató irány szöge: A-ból {emelkedés A-ból}, a {alapvonal}-rel közelebbi B-ből {emelkedés B-ből}. Milyen magas a torony?

A méretarányos rajz ==a középső tippet== igazolja. De ez csak mérés: egy százkilométeres háromszöget számolni kell.

### Feliratok
- tipp kérdés: Milyen magas a torony, ha a talpához nem jutunk el?
- tipp kérdés 2: Két mérőpont: A és a nála # m-rel közelebbi B.
- tipp 50: kb. 50 m
- tipp 68: kb. 68 m
- tipp 100: kb. 100 m
- rajz eredmény: a rajzról leolvasva: kb. # m

### Adatok
- alapvonal: 50 m <!-- forrás: kitalált példa (terv 3., 09-es brief) -->
- emelkedés A-ból: 30° <!-- forrás: kitalált példa -->
- emelkedés B-ből: 45° <!-- forrás: kitalált példa -->

## 2. A talppont nem kell
Tévhit: a magassághoz a talppont távolsága kell – a 9–10. évfolyam árnyékos módszere is ezt használta. Pedig az **ABC háromszögben** ismert egy oldal és két szög: `c = AB`, α és `β = 180° − ε = {szög B-nél}`. Így ==a háromszög egyértelmű==, a harmadik szög `γ = {szög C-nél}`. De mekkora a BC oldal?

> megjegyzés: A külső szög tételéből is: `γ = ε − α`.

### Feliratok
- cím 2: Két mérőpont egy háromszöget ad
- tévhit 2: A magassághoz a talpig kell mérni.
- cáfolat 2: Elég két mérőpont és a távolságuk!
- ismert cím: Az ABC háromszögben ismert:
- ismert oldal: `c = AB = # m`
- ismert alfa: `α = #°`
- ismert béta: `β = 180° − # = #°`
- harmadik szög: `γ = 180° − α − β = #°`
- egyértelmű: két szög + egy oldal: egyetlen háromszög
- kérdés BC: De mekkora a BC oldal?

### Adatok
- szög B-nél: 135° <!-- forrás: saját számolás (180° − 45°), a lecke ellenőrzi -->
- szög C-nél: 15° <!-- forrás: saját számolás (45° − 30°), a lecke ellenőrzi -->

## 3. Sejtés: egy arány, amely nem változik
Jelölés: az `a` oldal az α szöggel szemben fekszik, a `b` a β-val, a `c` a γ-val. Húzd a csúcsokat! A lecke a rajzból méri az oldalakat és a szögeket, és kiszámolja az `a / sin α`, `b / sin β`, `c / sin γ` hányadost. ==Mindhárom mindig egyenlő.== Ez még csak **sejtés**: a mérés nem bizonyít.

### Feliratok
- cím 3: Három hányados – mindig egyenlők?
- húzd a csúcsokat: húzd a csúcsokat!
- tábla oldal: oldal
- tábla szög: szemközti szög
- tábla hányados: hányados
- egyformák: a három szakasz hossza: a hányados

## 4. Bizonyítás: a magasság kétféleképpen
Húzzuk meg a C-ből az `m` magasságot! Az ATC derékszögű háromszögben `m = b · sin α`, a BTC-ben `m = a · sin β`. Így `b · sin α = a · sin β`, osztva: `a / sin α = b / sin β`. Tompa β-nál T kívül esik, de `sin(180° − β) = sin β`. ==Ez a **szinusztétel**: az oldalak aránya a szemközti szögek szinuszainak aránya.==


### Feliratok
- cím 4: A szinusztétel bizonyítása
- biz 1 szöveg: az ATC derékszögű háromszögben:
- biz 1: `m = b * sin α`
- biz 2 szöveg: a BTC derékszögű háromszögben:
- biz 2: `m = a * sin β`
- biz 2 tompa: `m = a * sin(180° − β)`
- biz 2 tompa 2: `= a * sin β`
- biz 3 szöveg: a kettő ugyanaz a magasság:
- biz 3: `b * sin α = a * sin β`
- biz 4: `a / sin α = b / sin β`
- biz 5 szöveg: az A-ból húzott magassággal ugyanígy:
- biz 5: `b / sin β = c / sin γ`
- tompa gomb: tompaszögű β
- hegyes gomb: hegyesszögű β
- kívül esik: T a háromszögön kívül

## 5. A torony kiszámolva
A szinusztétel az ABC háromszögben: `a / sin α = c / sin γ`, így `BC ≈ {BC hossza}`. A BTC derékszögű háromszögben `H = BC · sin ε ≈ {torony magassága}`. ==Talppont nélkül, két mérőpontból.== Állítsd az alapvonalat és a szögeket!

### Feliratok
- cím 5: A torony magassága számolva
- szám 1: `a / sin α = c / sin γ`
- szám 2: `a = c * sin α / sin γ`
- szám 3: `H = a * sin ε`
- eredmény 5: H ≈ # m
- alapvonal csúszka: alapvonal (AB)
- alfa csúszka: emelkedési szög A-ból (α)
- epszilon csúszka: emelkedési szög B-ből (ε)

### Adatok
- BC hossza: 96,59 m <!-- forrás: saját számolás, 50 · sin 30° / sin 15° ≈ 96,5926; a lecke ellenőrzi -->
- torony magassága: 68,30 m <!-- forrás: saját számolás, 96,5926 · sin 45° ≈ 68,3013; a lecke ellenőrzi -->

## 6. Koszinusztétel: a „javított Pitagorasz”
Két oldalból és a közbezárt szögből a **koszinusztétel** adja a harmadikat: `c^2 = a^2 + b^2 − 2ab · cos γ`. Hegyesszögnél a két négyzetből egy-egy `ab · cos γ` területű sáv hiányzik. ==`γ = 90°`-nál `cos γ = 0`: ez a Pitagorasz-tétel.== Tompaszögnél a tag hozzáadódik.

> megjegyzés: Bizonyítás nélkül; vázlat a kártyán.

### Feliratok
- cím 6: Koszinusztétel – javított Pitagorasz
- gamma csúszka: a közbezárt szög (γ)
- tétel 6: `c^2 = a^2 + b^2 − 2ab * cos γ`
- sáv jelmagyarázat: sáv: `ab * cos γ` területű
- oszlop összeg: `a^2 + b^2`
- oszlop c: `c^2`
- oszlop különbség: `2ab * |cos γ|`
- pitagorasz: `γ = 90°`: Pitagorasz-tétel
- levonás: hegyesszög: a tagot levonjuk
- hozzáadás: tompaszög: a tag hozzáadódik
- vázlat cím: levezetés vázlata (D talpponttal):
- vázlat képlet 1: `c^2 = (a − b * cos γ)^2`
- vázlat képlet 2: `+ (b * sin γ)^2`
- példa cím: a rajz adatai:

### Adatok
- a oldal: 5 <!-- forrás: kitalált példa (terv 3., 09-es brief) -->
- b oldal: 7 <!-- forrás: kitalált példa -->
- gamma: 60° <!-- forrás: kitalált példa -->
- c négyzete: 39 <!-- forrás: saját számolás, 25 + 49 − 70 · 0,5; a lecke ellenőrzi -->
- c oldal: 6,24 <!-- forrás: saját számolás, √39 ≈ 6,2450; a lecke ellenőrzi -->

## 7. Tévhit: két oldal és egy szög – mindig egy háromszög?
Legyen `b = {b oldal 7}`, `α = {alfa 7}` és a szemközti oldal `a = {a oldal 7}`. A C körüli `a` sugarú kör ==kétszer metszi a szárat==! A szinusztételből `sin β ≈ {szinusz béta}`, így `β_1 ≈ {béta 1}` vagy `β_2 ≈ {béta 2}`. Húzd az `a` csúszkát!

> megjegyzés: Ha `a < b · sin α`, nincs ilyen háromszög.

### Feliratok
- cím 7: Két oldal és egy szög – hány háromszög?
- tévhit 7: Két oldal és egy szög: mindig egy háromszög.
- cáfolat 7: Nem mindig: 0, 1 vagy 2 is lehet!
- nulla: nincs ilyen háromszög
- egy: 1 háromszög
- egy érintő: 1 háromszög (derékszögű)
- kettő: 2 háromszög!
- a csúszka: az α-val szemközti oldal (a)
- érintő gomb: `a = b * sin α`
- szinusz sor: `sin β = b * sin α / a`
- nincs béta: `sin β > 1`: nincs ilyen β
- távolság sor: C távolsága a szártól: `b * sin α`

### Adatok
- b oldal 7: 7 <!-- forrás: kitalált példa (terv 3., 09-es brief) -->
- alfa 7: 40° <!-- forrás: kitalált példa -->
- a oldal 7: 5 <!-- forrás: kitalált példa -->
- C távolsága a szártól: 4,4995 <!-- forrás: saját számolás, 7 · sin 40°; a lecke ellenőrzi -->
- szinusz béta: 0,8999 <!-- forrás: saját számolás, 4,4995 / 5; a lecke ellenőrzi -->
- béta 1: 64,15° <!-- forrás: saját számolás; a lecke ellenőrzi -->
- béta 2: 115,85° <!-- forrás: saját számolás, 180° − 64,15°; a lecke ellenőrzi -->

## 8. Az Everest: háromszögelés több mint 150 km-ről
A „XV. csúcsot” {felmérés éve}-ben hat állomásról mérték, kb. {állomások távolsága}-ről. Az átlagot, {átlag lábban} ≈ {átlag méterben}, {bejelentés éve}-ban közölték. ==A mai érték {mai magasság}: csak {eltérés}-rel több.== A Föld görbülete ennyi távon kb. {görbületi eltérés} – a sík modell itt kevés.

> megjegyzés: A fénytörést is becsülni kellett.

### Feliratok
- cím 8: Az Everest: hat állomás, egy csúcs
- állomások cím: A hat állomás eredménye (1849–50)
- átlag felirat: átlag: # láb
- láb tengely: láb
- egyik állomás: mérőállomás (kb. 70 m magasan)
- XV csúcs: XV. csúcs
- vízszintes: vízszintes az állomáson
- felszín: a Föld felszíne
- görbület felirat: a görbület miatt: ≈ # km
- távolság csúszka: az állomás távolsága a csúcstól
- görbület képlet: `h ≈ d^2 / (2R)`
- 1856 sor: #: # láb ≈ # m
- 2020 sor: #: # m
- eltérés sor: eltérés: ≈ # m (# %)
- állomás 1: Jarol
- állomás 2: Mirzapur
- állomás 3: Janjipati
- állomás 4: Ladnia
- állomás 5: Harpur
- állomás 6: Minai

### Adatok
<!-- forrás (az alábbiakra): B. L. Gulatee (Survey of India): Mount Everest – its name and height. Himalayan Journal 17
     (1952), https://www.himalayanclub.org/hj/17/14/mount-everest-its-name-and-height/ (lekérdezve: 2026-12-16):
     hat állomás (N.E. Longitudinal Series, 1849–50), „about 100 miles or so away”, az állomások átlagos magassága
     „about 230 feet”, a hat eredmény és az átlag 29 002 láb. Az évszámokhoz: M. Ward: The exploration and mapping of
     Everest, Alpine Journal 1994, 97–108. o. (a XV. csúcs 1849 novembere és 1850 januárja között, hat állomásról;
     Waugh 1856. március 1-jei levele) -->
- felmérés éve: 1849–1850
- állomások távolsága: 160 km
- állomás 1 eredménye: 28 991,6 láb
- állomás 2 eredménye: 29 005,3 láb
- állomás 3 eredménye: 29 001,8 láb
- állomás 4 eredménye: 28 998,6 láb
- állomás 5 eredménye: 29 026,1 láb
- állomás 6 eredménye: 28 990,4 láb
- átlag lábban: 29 002 láb
- bejelentés éve: 1856
- láb: 0,3048 m <!-- forrás: közismert (nemzetközi láb) -->
- átlag méterben: 8840 m <!-- forrás: saját számolás, 29 002 · 0,3048 ≈ 8839,8; a lecke ellenőrzi -->
- mai magasság: 8848,86 m <!-- forrás: S. Dangol et al. (Survey Department, Nepál): Measurement of Height of Mt. Sagarmatha, Journal on Geoinformatics, Nepal 20 (2020), https://www.nepjol.info/index.php/NJG/article/view/39479 ; a nepáli–kínai közös bejelentés 2020. december 8-án: https://kathmandupost.com/national/2020/12/08/it-s-official-mount-everest-is-8-848-86-metres-tall (lekérdezve: 2026-12-16) -->
- mai mérés éve: 2020 <!-- forrás: mint fent -->
- eltérés: 9 m <!-- forrás: saját számolás, 8848,86 − 8839,8 ≈ 9,05; a lecke ellenőrzi -->
- Föld sugara: 6371 km <!-- forrás: közismert (átlagos sugár) -->
- görbületi eltérés: 2,0 km <!-- forrás: saját számolás, 160² / (2 · 6371) ≈ 2,01; a lecke ellenőrzi -->

## 9. Összefoglalás: melyik adatokból melyik tétel?
Ha **két szög és egy oldal** ismert, a szinusztétel adja a többi oldalt. **Két oldalból és a közbezárt szögből** vagy **három oldalból** a koszinusztétel számol. ==Két oldalnál és a kisebbikkel szemközti szögnél vigyázz: 0, 1 vagy 2 háromszög lehet.== A földmérés így jut el oda, ahová ember nem lép.

> megjegyzés: Helymeghatározás távolságokból: a 13. lecke (GPS).

### Feliratok
- cím 9: Melyik adatokból melyik tétel?
- eset 1: két szög + egy oldal
- eset 2: két oldal + a közbezárt szög
- eset 3: három oldal
- eset 4: két oldal + nem közbezárt szög
- eszköz szinusz: szinusztétel
- eszköz koszinusz: koszinusztétel
- eszköz koszinusz szög: koszinusztétel (a szögre)
- eszköz kétértelmű: szinusztétel – 0, 1 vagy 2 megoldás!
- egy megoldás: egyetlen háromszög
- szinusztétel képlet: `a / sin α = b / sin β = c / sin γ`
- koszinusztétel képlet: `c^2 = a^2 + b^2 − 2ab * cos γ`

<!-- kitalált példa: a tornyos feladat (50 m, 30°, 45°), a koszinusztétel példája (5, 7, 60°) és a kétértelmű eset
     (7, 40°, 5) kitalált számpélda; a vásznon „kitalált adat” bélyeg. -->

<!-- Matematikai ellenőrzés (2026-12-16, python3 -I és a lecke L.checks()-e):
     torony: γ = 45° − 30° = 15°, β = 135°; BC = 50 · sin 30° / sin 15° ≈ 96,5926 m; H = BC · sin 45° ≈ 68,3013 m;
     ellenpróba tangenssel: H / tg 45° = x, H / tg 30° = x + 50 → H = 50 · tg 30° / (1 − tg 30°) ≈ 68,30 m.
     koszinusztétel: 25 + 49 − 70 · cos 60° = 39, √39 ≈ 6,2450.
     kétértelmű eset: 7 · sin 40° ≈ 4,4995 < 5 < 7; sin β ≈ 0,8999; β ≈ 64,15° vagy 115,85° (mindkettőnél α + β < 180°).
     Everest: a hat állomás átlaga (28 991,6 + 29 005,3 + 29 001,8 + 28 998,6 + 29 026,1 + 28 990,4) / 6 = 29 002,3 láb;
     29 002 · 0,3048 ≈ 8839,8 m; 8848,86 − 8839,8 ≈ 9,05 m (≈ 0,1 %); görbület: 160² / (2 · 6371) ≈ 2,01 km
     (a (R + h)^2 = R^2 + d^2 Pitagorasz-egyenletből, kis h-ra). A szinusztétel-bizonyítás hegyes- és tompaszögű β-ra. -->

<!-- Tanári megjegyzések:
     · Feladatötlet (5. lépés): mérjétek meg így az iskola épületét két pontból.
     · Az 1. és az 5. lépésben a műszer magasságát elhanyagoljuk (a „szem” a talajon van).
     · A háromszögelés modellje síkbeli; a valódi számítás a Föld görbületét és a fénytörést is figyelembe vette (a
       panel egy mondatban kimondja, a 8. lépés vázlata torzított léptékű). A valódi felmérés hosszú háromszögláncra
       épült; a lecke ezt nem mutatja.
     · Az 1856-os érték: a terv szerint „29 002 láb (≈ 8840 m)” – ellenőrizve (Gulatee 1952, Ward 1994). A gyakran
       idézett anekdota, hogy a 29 000 lábhoz „2 lábat hozzáadtak”, a források szerint bizonytalan: a lecke nem állítja;
       Gulatee szerint a 29 002 a hat eredmény átlaga (29 002,3).
     · A távolság: Gulatee „kb. 100 mérföld vagy valamivel több” – a lecke kerekítve 160 km-t ír („kb.”); a terv
       „kb. 170 km”-es értékét a lecke nem vette át (nincs rá elsődleges forrás).
     · A számításokban Radhanath Sikdar indiai matematikus is dolgozott (Library of Congress, 2018); szerepének
       mértékét a források eltérően írják le, ezért a lecke nem nevezi meg a vásznon – szóban megemlíthető.
     · A mai érték (8848,86 m, 2020) a nepáli és a kínai felmérés közös eredménye; hó- vagy sziklamagasságról a
       források eltérően fogalmaznak – a lecke nem nyilatkozik róla.
     · A koszinusztételt a lecke bizonyítás nélkül mondja ki (a terv szerint); a szinusztételt bizonyítja. -->
