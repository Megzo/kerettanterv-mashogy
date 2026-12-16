# Hogyan lesz kétezer sorból egy kis táblázat? – csoportosítás, kimutatás, összesítés, adattisztítás
tantárgy: Digitális kultúra · évfolyam: 11. · témakör: 6. Táblázatkezelés

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-11/11-kimutatas.md

  A kölcsönzési napló KITALÁLT: a lecke kódja generálja a „véletlenmag” adatból (seedelt generátor), a
  „kölcsönzések száma”, az „évfolyamok”, az „osztálybetűk” és a „műfajok” szerint. Minden darabszám, összeg, átlag,
  arány és kupacszám a lecke számolása – a vásznon és a panelen nincs kézzel beírt eredmény. Az önellenőrzés
  (L.checks) a kimutatás minden számát a táblázatmodell DARABTELI / SZUMHA / ÁTLAGHA képleteivel veti össze.
  A „Tippelj!” lépésekben (1., 5.) a panel második bekezdése elmosódva látszik, és csak a tipp után válik olvashatóvá.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: lefuttatom
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp! Nézzük meg!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- kitalált bélyeg: kitalált adatok
- modell bélyeg: modell
- napló cím: kölcsönzési napló
- napló sorai felirat: #–#. sor · összesen # sor
- félév mező: félév
- évfolyam mező: évfolyam
- osztály mező: osztály
- műfaj mező: műfaj
- napok mező: napok
- évfolyamok: 9; 10; 11; 12
- osztálybetűk: a; b
- műfajok: regény; vers; dráma; képregény
- félév érték: #. félév
- évfolyam érték: #. évf.
- mezők felirat: mezők – kattints, vagy húzd egy polcra!
- sor polc: sor
- oszlop polc: oszlop
- érték polc: érték
- szűrő polc: szűrő
- darab függvény: darab
- összeg függvény: összeg
- átlag függvény: átlag
- érték fejléc: #: #
- összesen felirat: összesen
- mind felirat: mind
- kupacok cím: kupacok – egy csoport, egy sor
- kupac szám felirat: #
- kimaradt felirat: félreáll
- eredmény cím: a kimutatás eredménye
- elutasít felirat: a napok itt csak az érték-polcra kerülhet

### Adatok
<!-- kitalált példa: a napló minden adata a lecke generátorából jön; a sorok száma és a mag a lecke választása -->
- kölcsönzések száma: 2000 sor
- véletlenmag: 11

## 1. Tippelj! Hány képlet kell?
Egy kitalált iskolai könyvtár naplójában minden sor egy kölcsönzés; a napló {kölcsönzések száma} hosszú. Hány képlet kell az évfolyamonkénti darabszámhoz?

==Egy sem.== A **kimutatás** a mezőket polcokra teszi, és egy lépésben **csoportosít** és összesít.

### Feliratok
- tipp kérdés: # kölcsönzés, # évfolyam.
- tipp kérdés 2: Hány képlet kell az évfolyamonkénti darabszámhoz?
- négy tipp: # – évfolyamonként egy
- sor tipp: # – soronként egy
- nulla tipp: egy sem – egy kimutatás
- fal felirat: # sor – egy pötty egy kölcsönzés
- polcok felirat: egy kimutatás = négy polc

## 2. Csoportosítás: azonos érték, egy kupac
Az évfolyam a sor-polcra kerül. A kimutatás minden sort abba a kupacba tesz, amelynek az értéke megegyezik a soréval. ==Egy csoport = az azonos értékű sorok==: ahány különböző érték, annyi kupac. Kattints egy másik mezőre, vagy húzd a sor-polcra!

> megjegyzés: A te programodban a nevek és a jelek kicsit eltérhetnek.

### Feliratok
- csoport szabály felirat: egy kupac = azonos érték

## 3. Összesítés: darab, összeg, átlag
A kupacból még nem lesz szám. Az érték-polcra a napok mező kerül, és egy **összesítő függvény** minden kupacot egyetlen számmá sűrít: darab (hány sor), összeg (hány kölcsönzési nap) vagy átlag. ==Minden csoportból egy sor lesz az eredményben.== Válts függvényt!

> megjegyzés: Az összesen sor átlaga súlyozott átlag – matematika 11–12., 14. lecke.

### Feliratok
- darab magyarázat: darab: hány sor van a kupacban
- összeg magyarázat: összeg: a kupac napjainak összege
- átlag magyarázat: átlag: összeg ÷ darab
- egy sor felirat: egy kupac → egy sor

## 4. Két mező: kereszttábla
A műfaj az oszlop-polcra kerül: minden kupac műfajonként tovább bomlik. Így lesz **kereszttábla**: soronként évfolyam, oszloponként műfaj, a szélén a sor- és az oszlopösszeg. ==Ugyanaz az adat más kérdésre felel, ha más mező kerül a polcra.== Cseréld fel a két polcot, vagy húzz oda más mezőt!

### Feliratok
- csere gomb: sor ↔ oszlop csere
- tévhit kérdés 4: Egy kimutatás – egy kérdés?
- tévhit válasz 4: Nem: más polc, más kérdés

## 5. Tévhit: annyi kupac, ahány osztály?
Az osztály kerül a sor-polcra. Hány kupac lesz?

==Több, mint ahány osztály:== a gép karakterenként hasonlít, a szóközös alak más érték. **Adattisztítás:** a `"KIMETSZ"` levágja a fölösleges szóközt, a `"HELYETTE"` a maradékot is kicseréli.

### Feliratok
- tipp kérdés 5: Az iskolában # osztály van.
- tipp kérdés 5 b: Hány kupac lesz, ha az osztály a sor-polcra kerül?
- kevesebb tipp: kevesebb
- annyi tipp: #, ahány osztály
- több tipp: több
- nyers gomb: nyers
- kimetsz gomb: 1. KIMETSZ
- helyette gomb: 2. HELYETTE
- tisztítva mező: tisztítva
- tisztítás 1 képlet: =KIMETSZ(B2)
- tisztítás 2 képlet: =HELYETTE(KIMETSZ(B2);" ";"")
- szóköz vége felirat: szóköz a végén
- szóköz közepe felirat: szóköz a közepén
- kupacszám felirat: # kupac · # osztály
- karakterenként felirat: más karakter = más érték
- szóközös osztályok: 9.a; 11.b
- eltérő írásmódú osztály: 9.a

### Adatok
<!-- kitalált példa: a „piszkos” sorok aránya a megnevezett osztályok sorain belül -->
- szóközös sorok aránya: 6 %
- eltérő írásmód aránya: 5 %

## 6. Szűrő és arány
A félév a **szűrő**-polcra kerül: csak a választott félév sorai számítanak, a többi félreáll. ==A napló egyetlen sora sem törlődik:== a kimutatás nézet, a forrásból számol. A cella mutathatja a darabot, vagy az arányt a **végösszeg százalékában**.

> megjegyzés: Szűrés táblázatban: 7–8. évfolyam, 12. lecke.

### Feliratok
- mind gomb: minden félév
- félév 1 gomb: csak az 1. félév
- félév 2 gomb: csak a 2. félév
- arány gomb: a végösszeg %-a
- darab gomb: darab
- arány felirat: a végösszeg %-a
- érintetlen felirat: a napló: # sor – érintetlen
- tévhit kérdés 6: A kimutatás átírja az adatot?
- tévhit válasz 6: Nem: nézet, a forrásból számol

## 7. Diagram a kimutatásból
A kimutatásból **diagram** készül: a kategóriák a sor-polcról, az oszlopok magassága az érték-polcról, a színek az oszlop-polcról jönnek. **Csoportosított** oszlopdiagramon a műfajok egymás mellett állnak, **halmozotton** egymáson: ==a halmozott oszlop teljes magassága a sorösszeg.== Válts diagramtípust, vagy húzz más mezőt a polcokra!

### Feliratok
- csoportosított gomb: csoportosított oszlop
- halmozott gomb: halmozott oszlop
- diagram cím: # szerint, a szín: #
- kategória felirat: kategória ← sor-polc
- magasság felirat: magasság ← érték-polc
- szín felirat: szín ← oszlop-polc
- sorösszeg felirat: teteje = sorösszeg

## 8. Képlet vagy kimutatás?
Ugyanez képlettel: évfolyamonként egy `"SZUMHA"`. A képlet a forrás minden változására azonnal újraszámol. A kimutatás egy lépésben kész, de ==sok táblázatkezelőben csak frissítéskor számol újra== – programonként, verziónként eltérően. Hosszabbíts, aztán frissíts!

> megjegyzés: Feltételes összegzés: 9–10. évfolyam, 16. lecke.

### Feliratok
- képlet cím: képlettel: évfolyamonként egy SZUMHA
- SZUMHA képlet: =SZUMHA($B$2:$B$2001;G2;$E$2:$E$2001)
- kimutatás cím: kimutatással: egy lépés
- módosít gomb: hosszabbítás: 9. évf., regény
- frissít gomb: kimutatás frissítése
- módosítva felirat: # sor: napok + #
- azonnal felirat: azonnal újraszámolt
- elavult felirat: elavult – frissítésre vár
- frissítve felirat: frissítve
- eltér felirat: eltér

### Adatok
<!-- kitalált példa: a hosszabbítás a napló sorait módosítja (a 9. évfolyam regényei) -->
- hosszabbítás: 7 nap

## 9. Összefoglaló: négy polc, egy nézet
A sor- és az oszlop-polc **csoportosít**, az érték-polc összesít, a szűrő válogat. A kimutatás nézet: a forrást nem írja át. ==Előtte tisztíts:== egy fölösleges szóköz új csoportot nyit. A képlet magától követi a forrást, a kimutatást sokszor frissíteni kell.

> megjegyzés: Keressetek nagy, nyilvános adatsort, és tegyetek fel róla három kérdést kimutatással!

### Feliratok
- összefoglaló cím: négy polc, egy nézet – előtte tisztíts!
- összegzés csoportosít: sor, oszlop: csoportosít
- összegzés összesít: érték: darab, összeg, átlag
- összegzés szűrő: szűrő: válogat – nem töröl
- összegzés tisztítás: adattisztítás
- összegzés frissítés: forrás változik → képlet azonnal, kimutatás frissítéskor

<!--
  Tanári megjegyzések és források:
  - KITALÁLT PÉLDA: a könyvtár, az iskola, az osztályok és a kölcsönzési napló kitaláltak; a sorokat a lecke kódja
    generálja seedelt generátorral (a „véletlenmag” adat). A műfajok és évfolyamok gyakorisága, a kölcsönzési napok
    eloszlása a generátor saját, kitalált súlyai – valódi könyvtári statisztikára nem utalnak. Személyes adat nincs:
    a naplóban nincs név, csak évfolyam és osztály.
  - A „piszkos” sorok (a „szóközös osztályok” végén szóköz, az „eltérő írásmódú osztály” „9. a” alakban) a generátor
    szándékos hibái, a „szóközös sorok aránya” és az „eltérő írásmód aránya” szerint, az érintett osztályok sorain belül.
  - MODELL – a kimutatás: a lecke saját csoportosító motorja (DigPivot). A csoport az azonos értékű sorokból áll; a
    szövegeket karakterenként hasonlítja (a „9.a ” és a „9.a” két csoport). A kis- és nagybetűről a lecke nem állít
    semmit (a táblázatmodell DARABTELI-je kis- és nagybetűtől független; a valódi programok viselkedése is ehhez hasonló
    lehet, ezért a példában nincs „9.A”). Hogy az órán használt program a szóközös változatot külön elemként mutatja-e,
    érdemes közösen kipróbálni egy saját kis táblán.
  - KIMETSZ: a magyar súgó szerint „Minden szóközt töröl a szöveg argumentumból, kivéve azokat, amelyek két szót
    választanak el egymástól.”; a nem törhető szóközt (160-as kód) önmagában nem távolítja el. Forrás: Microsoft
    támogatás, KIMETSZ függvény, https://support.microsoft.com/hu-hu/office/kimetsz-függvény-410388fa-c5df-49c6-b16c-9e5630b479f9,
    megnézve 2026-12-16. Ezért marad meg a „9. a” közepén az egy szóköz: ahhoz a HELYETTE kell. HELYETTE: „Szövegben
    adott karaktereket másikra cserél.” Forrás: Microsoft támogatás, Szöveges függvények (segédlet),
    https://support.microsoft.com/hu-hu/Excel/text-functions-reference, megnézve 2026-12-16. A lecke táblázatmodellje
    mindkét függvényt a saját bővítési pontján (DigSheet.fn) veszi fel; a HELYETTE itt csak a három paraméteres alakot
    ismeri (minden előfordulást cserél).
  - Gyakorlati tipp: importált adatban gyakori a nem törhető szóköz; ezt a KIMETSZ nem viszi el – a HELYETTE-vel
    előbb közönséges szóközzé kell cserélni (ugyanez a súgóoldal).
  - Frissítés: a 8. lépés állítása („sok táblázatkezelőben csak frissítéskor számol újra – programonként, verziónként
    eltérően”) két forráson alapul. (1) Microsoft támogatás, Kimutatás adatainak frissítése,
    https://support.microsoft.com/hu-hu/Excel/refresh-pivottable-data, megnézve 2026-12-16: a régebbi verziókban a
    kimutatás nem frissül automatikusan, a Frissítés gombbal kell; az újabb verziókban a helyi munkafüzet-adatokhoz
    kapcsolódó kimutatás automatikusan is frissülhet (a lap szerint ez jelenleg az Insider-program résztvevőinek
    érhető el). (2) LibreOffice súgó, Kimutatástáblák frissítése,
    https://help.libreoffice.org/latest/hu/text/scalc/guide/datapilot_updatetable.html, megnézve 2026-12-16: a forrás
    módosítása után a kimutatástábla a Frissítés paranccsal számolható újra. A lecke modellje ezért kézi frissítést
    mutat („modell” bélyeg) – a valódi program beállításai ettől eltérhetnek.
  - A polcok neve (sor, oszlop, érték, szűrő) általános fogalom; az órán használt programban a területek neve kicsit
    más lehet (pl. többes számban). A lecke rácsa és polcai nem egy valódi program képernyője.
  - MODELL-egyszerűsítések: a napok mező csak az érték-polcra kerülhet (a valódi programokban számmező is
    csoportosíthat); egy mező egyszerre egy polcon áll; a szűrő egy értéket választ; a „végösszeg %-a” a szűrt
    végösszeghez viszonyít; a százalékok egy tizedesre kerekítve jelennek meg (a kerekítésről: 9–10. évfolyam,
    15. lecke).
  - Kapcsolódás (nem ismételjük): rendezés, szűrés, csoportosítás egy lépésben – 7–8. évfolyam, 12. lecke;
    SZUMHA, DARABTELI, ÁTLAGHA – 9–10. évfolyam, 16. lecke; súlyozott átlag, Simpson-paradoxon – matematika 11–12.,
    14. lecke; összesítő lekérdezés adatbázisban – ennek a sorozatnak a 15. leckéje.
  > tervjavítás: a brief a „9. a” alakot is a KIMETSZ-nek tulajdonítja („a felesleges szóközök levágása (KIMETSZ) és
    egységes írásmód”); a KIMETSZ a szavak közti egy szóközt megtartja, ezért a lecke a második tisztítási lépésben a
    HELYETTE függvényt használja (a magyar súgó szerint).
  > tervjavítás: a 8. lépés „a valódi programban frissíteni kell” mondata a forrás szerint nem általános (az újabb
    verziók automatikusan is frissíthetnek) – a panel „sok táblázatkezelőben … programonként, verziónként eltérően”
    alakban mondja.
-->
