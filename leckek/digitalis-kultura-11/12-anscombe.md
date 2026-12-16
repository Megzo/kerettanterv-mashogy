# Ugyanaz az átlag, ugyanaz a trendvonal – ugyanaz az adat? – pontdiagram, trendvonal, diagramtípusok
tantárgy: Digitális kultúra · évfolyam: 11. · témakör: 6. Táblázatkezelés

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-11/12-anscombe.md

  A „Tippelj!” lépésben (1.) a panel második bekezdése elmosódva látszik, és csak a tipp után válik olvashatóvá.
  Minden kiírt statisztika (átlag, szórás, korreláció, meredekség, metszéspont, négyzetösszeg) a lecke
  táblázatmodelljének számolása az „Adatok” alatti négy adatsorból – a vásznon és a panelen nincs kézzel beírt
  eredmény. A „… függvény” feliratok a táblázat függvényneveit adják: a lecke ezen a néven veszi fel a függvényt a
  táblázatmodellbe, így ha átírod (pl. SZÓR.M helyett SZÓRÁS), a képletek és a számolás is követik.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: lefuttatom
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp! Nézzük meg!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- kitalált bélyeg: kitalált példák
- adatsor 1: I.
- adatsor 2: II.
- adatsor 3: III.
- adatsor 4: IV.
- adatsor cím: # adatsor
- x fejléc: x
- y fejléc: y
- x tengely: x
- y tengely: y
- átlag függvény: ÁTLAG
- szórás függvény: SZÓR.M
- korreláció függvény: KORREL
- meredekség függvény: MEREDEKSÉG
- metszéspont függvény: METSZ
- átlag sor: átlag
- szórás sor: szórás
- korreláció sor: korreláció (r)
- meredekség sor: meredekség
- metszéspont sor: metszéspont
- egyezik felirat: egyezik
- eltér felirat: eltér
- trendvonal felirat: trendvonal
- egyenlet felirat: y ≈ # · x + #
- r felirat: r = #
- forrás sor: Adatok: F. J. Anscombe, The American Statistician, #
- rejtett felirat: ?

### Adatok
- x értékek 1–3: 10; 8; 13; 9; 11; 14; 6; 4; 12; 7; 5
<!-- forrás: F. J. Anscombe: Graphs in Statistical Analysis. The American Statistician 27(1), 1973, 17–21, doi:10.1080/00031305.1973.10478966; az értékek az R „datasets::anscombe” adatkészletéből (https://raw.githubusercontent.com/wch/r-source/trunk/src/library/datasets/data/anscombe.R, lekérdezve: 2026-12-16), amely a cikkre és Tufte (1990, 13–14. o.) közlésére hivatkozik; az eredeti cikket nem láttuk (JSTOR-on fizetős) -->
- x értékek 4: 8; 8; 8; 8; 8; 8; 8; 19; 8; 8; 8
<!-- forrás: mint fent (Anscombe 1973; R datasets::anscombe, x4), lekérdezve: 2026-12-16 -->
- y értékek 1: 8,04; 6,95; 7,58; 8,81; 8,33; 9,96; 7,24; 4,26; 10,84; 4,82; 5,68
<!-- forrás: mint fent (Anscombe 1973; R datasets::anscombe, y1), lekérdezve: 2026-12-16 -->
- y értékek 2: 9,14; 8,14; 8,74; 8,77; 9,26; 8,10; 6,13; 3,10; 9,13; 7,26; 4,74
<!-- forrás: mint fent (Anscombe 1973; R datasets::anscombe, y2), lekérdezve: 2026-12-16 -->
- y értékek 3: 7,46; 6,77; 12,74; 7,11; 7,81; 8,84; 6,08; 5,39; 8,15; 6,42; 5,73
<!-- forrás: mint fent (Anscombe 1973; R datasets::anscombe, y3), lekérdezve: 2026-12-16 -->
- y értékek 4: 6,58; 5,76; 7,71; 8,84; 8,47; 7,04; 5,25; 12,50; 5,56; 7,91; 6,89
<!-- forrás: mint fent (Anscombe 1973; R datasets::anscombe, y4), lekérdezve: 2026-12-16 -->
- cikk éve: 1973
<!-- forrás: F. J. Anscombe: Graphs in Statistical Analysis. The American Statistician 27(1), 1973, 17–21 (a hivatkozás adatai: R datasets::anscombe leírása, https://raw.githubusercontent.com/wch/r-source/trunk/src/library/datasets/man/anscombe.Rd, és a University of Waterloo „Statistical Highlight #53” jegyzete, https://www.math.uwaterloo.ca/~wcherry/teaching/fi16.5.pdf; lekérdezve: 2026-12-16) -->
<!-- licenc: az adatsor 44 számadat – tény, nem szerzői mű; a cikk megnevezésével közöljük (terv 1.4). Az R adatkészlet-fájl
     GPL-2+ alatt áll, de a lecke csak a számokat veszi át, kódot nem. -->

## 1. Tippelj! Hasonló-e a négy kép?
Négy adatsor, mindegyikben 11 (x; y) pár. A táblázat függvényei szerint az átlag, a szórás, a korreláció és a trendvonal mind a négynél ugyanaz. Milyen lesz a négy **pontdiagram**?

==Teljesen más.== Egyforma statisztika mögött egészen különböző adat lehet. Előbb nézzük meg, honnan jönnek a számok!

### Feliratok
- tipp kérdés: Négy adatsor – ugyanaz a statisztika.
- tipp kérdés 2: Milyen lesz a négy pontdiagram?
- ugyanolyan tipp: szinte ugyanolyan
- kicsit tipp: kicsit eltérő
- teljesen tipp: teljesen más

## 2. A számok: függvények
Az alsó sorokat **függvények** számolják. A **függvény paraméterezése**: megadjuk, min dolgozzon – itt egy vagy két **cellatartományon** (B2:B12). ==Kerekítve mind a négy adatsorban ugyanaz a szám== – három tizedessel már nem mind. Kattints egy alsó cellára!

> megjegyzés: A te programodban a nevek és a jelek kicsit eltérhetnek.

### Feliratok
- kattints cella felirat: Kattints egy alsó cellára!
- tizedes gomb: 2 ↔ 3 tizedes
- kerekítve felirat: kerekítve: # tizedes
- forrás kártya cím: Honnan van az adat?
- forrás kártya 1: F. J. Anscombe
- forrás kártya 2: statisztikus, #
- forrás kártya 3: négy kitalált adatsor
- forrás kártya 4: egyforma statisztikával

## 3. Pontdiagram és összetevői
A **pontdiagram** a táblázat minden sorából egy pontot rajzol: vízszintes helye az x, függőleges helye az y. ==Egy sor = egy pont.== A **diagram-összetevők**: diagramcím, tengelyek, tengelycímek, adatpontok, jelmagyarázat. Kattints egy sorra vagy egy pontra!

### Feliratok
- cím összetevő: diagramcím
- tengely összetevő: tengely
- tengelycím összetevő: tengelycím
- adatpont összetevő: adatpont
- jelmagyarázat összetevő: jelmagyarázat
- jelmagyarázat pont: I. adatsor (11 pont)
- kiválasztott felirat: #. sor: x = #, y = #
- kattints sor felirat: Kattints egy sorra vagy pontra!

## 4. Négy adatsor, négy kép
Fedd fel a többit! A II. pontjai egy íven ülnek, a III.-é egy egyenesen – egyet kivéve. A IV.-ben egyetlen pont dönti el az egyenest. A **korreláció** (r) azt méri, mennyire közelíti a pontokat egy egyenes. ==A magas r nem mondja meg, milyen alakú az adat.==

> megjegyzés: Korreláció és ok-okozat: matematika 9–10., 14. lecke.

### Feliratok
- felfed gomb: következő adatsor
- mind gomb: mind a négy
- kép 1: szóródik egy egyenes körül
- kép 2: görbe íven ül
- kép 3: egy kilógó pont
- kép 4: egy pont dönt
- ugyanaz felirat: mind a négyen ugyanaz az egyenes

## 5. Trendvonal: a legkisebb négyzetek
A **trendvonal** az az egyenes, amelynél a pontok függőleges eltéréseinek négyzetösszege a legkisebb. Minden ponthoz egy négyzet tartozik, oldala az eltérés. Forgasd az egyenest az átlagpont körül! ==A legkisebb összeg ott van, ahol a meredekség a MEREDEKSÉG függvény eredménye.==

### Feliratok
- meredekség csúszka: meredekség
- legjobb gomb: a legjobb egyenes
- átlagpont felirat: átlagpont
- négyzetösszeg felirat: négyzetösszeg: #
- legkisebb felirat: legkisebb: # (meredekség #)
- négyzetösszeg tengely: négyzetösszeg
- meredekség tengely: meredekség

## 6. Tévhit: minden pont egyformán húz?
A III. adatsor egyetlen kilógó pontja elfordítja az egyenest. Húzd le! A négyzetre emelés miatt ==a nagy eltérés sokszorosan számít==: kétszer akkora eltérés négyszer akkora négyzet. Töröld a cellát: nélküle más az egyenes, r majdnem 1. Ez **csendes** hiba: a függvény hibaüzenet nélkül számol.

### Feliratok
- tévhit kérdés 6: Minden pont egyformán húz?
- tévhit válasz 6: Nem: a kilógó pont sokkal jobban
- húzd felirat: Húzd fel-le a kilógó pontot!
- törlés gomb: a kilógó cella törlése
- vissza gomb: a cella visszaírása
- eredeti felirat: eredeti egyenes
- törölve felirat: a cella üres: a pont kimarad

## 7. Vonal vagy pont?
Ugyanez **vonaldiagramon**: a vonal a táblázat sorrendjében köti össze a pontokat, a vízszintes tengelyen az x értékek csak címkék, egyenlő közökkel. ==Cikcakk lesz – pedig az adat nem ugrál.== A IV.-ben a 19 a 8-asok közé kerül. Két mennyiség összefüggéséhez pontdiagram kell.

### Feliratok
- pont gomb: pontdiagram
- vonal gomb: vonaldiagram
- I gomb: I. adatsor
- IV gomb: IV. adatsor
- tévhit kérdés 7: Bármilyen adatra jó a vonaldiagram?
- tévhit válasz 7: Nem: a vonal a sorrendet követi
- sorrend felirat: a táblázat sorrendje
- címke felirat: x csak címke, egyenlő közökkel
- számegyenes felirat: x számegyenesen

## 8. Melyik kérdéshez melyik diagram?
A **diagramtípus** a kérdéstől függ: összevetés – oszlop, időbeli változás – vonal, egy egész részei – kör, két mennyiség összefüggése – pont. Húzd a kérdéseket a helyükre! ==Előbb rajzolj, aztán számolj== – Anscombe ezt akarta megmutatni.

> megjegyzés: Megtévesztő kördiagram: digitális kultúra 9–10., 15. lecke.

### Feliratok
- oszlop zóna: oszlopdiagram
- oszlop alcím: összevetés
- vonal zóna: vonaldiagram
- vonal alcím: időbeli változás
- kör zóna: kördiagram
- kör alcím: egy egész részei
- pont zóna: pontdiagram
- pont alcím: összefüggés
- kártya papír: Melyik osztály gyűjtött több papírt?
- kártya szakkör: Hányan járnak a négy szakkörre?
- kártya hőmérséklet: Hogyan változott a hőmérséklet a héten?
- kártya bab: Hogyan nőtt a babcsíra egy hónap alatt?
- kártya busz: Az osztály hányad része jár busszal?
- kártya zsebpénz: Mire megy el a zsebpénz egy hónapban?
- kártya alvás: Aki többet alszik, jobb dolgozatot ír?
- kártya fa: A magasabb fának vastagabb a törzse?
- megoldás gomb: megoldás
- elölről gomb: elölről
- pontszám felirat: # / # jó helyen
- húzd kártya felirat: Húzd a kérdéseket a diagramtípushoz!

## 9. Összefoglaló: előbb rajz, aztán szám
Négy adatsor: ugyanaz az átlag, szórás, korreláció és trendvonal – négy különböző kép. A trendvonal a legkisebb négyzetek egyenese, egy kilógó pont elfordíthatja. ==A statisztika összefoglal, a diagram megmutat.== Összefüggéshez pontdiagram, a többi kérdéshez a hozzá illő diagramtípus.

> megjegyzés: Keressetek egy valódi adatsort egy másik tantárgyból: előbb rajzoljátok le, aztán számoljatok!

### Feliratok
- összefoglaló cím: egy statisztika, négy kép
- összegzés statisztika: ugyanaz a statisztika
- összegzés szabály: Előbb rajzolj, aztán számolj!
- összegzés trendvonal: legkisebb négyzetek – egy pont elfordíthatja
- összegzés típusok: kérdés → diagramtípus
- típus oszlop: összevetés: oszlop
- típus vonal: változás: vonal
- típus kör: rész–egész: kör
- típus pont: összefüggés: pont

<!--
  Tanári megjegyzések és források:
  - AZ ADAT: a négy adatsort F. J. Anscombe szerkesztette (kitalált, „fictitious” adatsorok) a Graphs in Statistical
    Analysis című cikkében (The American Statistician 27(1), 1973, 17–21). A számokat az R statisztikai környezet
    „anscombe” adatkészletéből vettük (forrás fent); ugyanezeket közli a University of Waterloo idézett jegyzete is
    „kisebb finomításokkal” (ott néhány y-érték a második tizedesben eltér, pl. 4,25 a 4,26 helyett) – az eredeti
    cikket nem láttuk (fizetős), az adatkészlet a cikkre hivatkozik. A cikk üzenete (saját összefoglalás, nem idézet): a
    számítógép számoljon is, rajzoljon is, és mindkettőt nézzük meg; a számolás feltevéseit a rajz ellenőrzi
    (a Waterloo-jegyzet idézete alapján – másodlagos forrás).
  - A STATISZTIKA a lecke számolása. A „szórás” itt a MINTA szórása (n − 1-gyel osztva; a magyar táblázatkezelőkben
    SZÓR.M, régebbi neve SZÓRÁS). A teljes sokaság szórása (SZÓR.S, n-nel osztva) kicsit kisebb lenne (x: 3,16 a 3,32
    helyett) – egyik sem „a” szórás, a lecke az egyiket választotta. Három tizedesre a négy adatsor y-átlaga
    (7,500 … 7,501), y-szórása (2,030 … 2,032), korrelációja (0,816 … 0,817) és metszéspontja (3,000 … 3,002) már
    eltér, csak a meredekség marad 0,500 – a lecke nem állítja, hogy a nyers számok jegyre egyeznek; a 2. lépés
    kapcsolója ezt meg is mutatja (a kiírt számok a lecke számolásából jönnek).
  - FÜGGVÉNYNEVEK (magyar Microsoft-súgó, „Statisztikai függvények (segédlet)”,
    https://support.microsoft.com/hu-hu/Excel/statistical-functions-reference, lekérdezve: 2026-12-16): KORREL,
    METSZ, MEREDEKSÉG, SZÓR.M, SZÓR.S. A paraméterek sorrendje: KORREL(tömb1; tömb2); MEREDEKSÉG és METSZ: ELŐBB az
    ismert y-ok, AZTÁN az ismert x-ek (az angol súgó szerint: SLOPE(known_y's, known_x's), INTERCEPT(known_y's,
    known_x's), https://support.microsoft.com/en-us/office/slope-function-11fb8f97-3117-4813-98aa-61d7e01276b9,
    lekérdezve: 2026-12-16; a magyar súgó szintaxissora a két paraméter nevét felcserélve írja, a példája
    =MEREDEKSÉG(A3:A9;B3:B9) viszont y-nal kezd). Más programban (angol felületen) a nevek eltérnek, az elválasztó
    vessző is lehet.
  - MODELL (a lecke táblázatmodellje, DigSheet v1.2 + a lecke saját függvényei a DigSheet.fn bővítési ponton): a
    KORREL, MEREDEKSÉG, METSZ a két tartomány azonos helyű cellapárjait veszi, és kihagyja a párt, ha valamelyik cella
    üres vagy nem szám (mint a súgó leírása: a szöveget, logikai értéket, üres cellát figyelmen kívül hagyja). A 6.
    lépés „cella törlése” ezért hagyja ki a pontot. Ha a tartomány minden x-e egyforma lenne, a valódi program
    #ZÉRÓOSZTÓ! hibát adna; a leckében ilyen eset nem fordul elő.
  - TRENDVONAL: a táblázatkezelők lineáris trendvonala a legkisebb négyzetek egyenese (Microsoft: „Trendline options in
    Office”, https://support.microsoft.com/en-us/office/trendline-options-in-office – csak a keresési kivonatot láttuk,
    2026-12-16). A legkisebb négyzetek egyenese mindig átmegy az átlagponton (x̄; ȳ), ezért az 5. lépésben elég az
    egyenest e pont körül forgatni: a négyzetösszeg legkisebb értéke ott van, ahol a meredekség a MEREDEKSÉG eredménye.
    A négyzetek rajzban négyzetek (oldaluk a függőleges eltérés képpontban) – a két tengely léptéke eltér, ez rajzi
    szemléltetés.
  - VONALDIAGRAM: a táblázatkezelők vonaldiagramja a kategóriákat egyenlő közökkel teszi a vízszintes tengelyre;
    számértékű, nem egyenletes x-hez pontdiagram (XY) kell (Microsoft: „Available chart types in Office”,
    https://support.microsoft.com/en-us/office/available-chart-types-in-office-a6187218-807e-4103-9e0a-27cdb19afb90,
    lekérdezve: 2026-12-16, saját fordítás: „a kategóriaadatok egyenletesen oszlanak el a vízszintes tengelyen”; a
    pontdiagram ajánlott, ha „a vízszintes tengely értékei nem egyenletes közűek”). A lecke ezt egyszerűsítve, általánosan
    mondja; a programok beállításaiban a tengely típusa módosítható.
  - A KORRELÁCIÓ nem ok-okozat (matematika 9–10., 14. lecke, 8. lépés): ezt a lecke nem ismétli. Statisztikai próbát,
    p-értéket a lecke nem tanít.
  - KITALÁLT PÉLDÁK: a 8. lépés kérdéskártyái (papírgyűjtés, szakkör, babcsíra, zsebpénz, alvás, fa) kitalált
    helyzetek, adat nélkül. A „rész–egész” kérdés kördiagramja csak akkor jó, ha minden válasz pontosan egy részbe esik
    (lásd a dk 9–10/15 megtévesztő kördiagramját).
  - Újabb, hasonló célú adatsorok is vannak (pl. „egyforma statisztika – különböző rajz” gyűjtemények); licencüket nem
    ellenőriztük, ezért a lecke nem közli őket.
  - Kapcsolódás: diagramtípusok és diagram-összetevők először a 9–10. évfolyam 15. leckéjében; középértékek, szórás,
    levágott tengely, korreláció és ok-okozat: matematika 9–10., 14. lecke; kimutatás: a sorozat 11. leckéje.
-->
