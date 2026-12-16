# Kijöhet-e ekkora különbség a véletlenből is? – hipotézis vizsgálata szimulációval, kezdőérték
tantárgy: Digitális kultúra · évfolyam: 11. · témakör: 1. Algoritmizálás, formális programozási nyelv használata

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-11/05-veletlen-kulonbseg.md

  A „kev 01” … „kev 09” sorok a keverő program (Python-részhalmaz); a lecke értelmezője valóban lefuttatja.
  Egy sor legfeljebb 40 karakter; a sor eleji » jel egy behúzási szint (4 szóköz). A kódban tizedespont áll.
  A # jel a feliratokban: a lecke ide írja a számot (a futásból vagy az adatokból).
  A pontszámok (Adatok) KITALÁLTAK; ha átírod őket, minden ábra, arány és a tipp helyes válasza is változik –
  a lecke önellenőrzése szól, ha a panel állítása (pl. „jelentős részében”) már nem illik az adathoz.
  Az 1. lépés „Tippelj!” lépés: a panel első bekezdése a kérdés, a többi csak a tipp után olvasható.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: lefuttatom
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp! Nézzük meg!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- kitalált bélyeg: kitalált adat
- modell bélyeg: modell
- zene sor: zenével
- csend sor: csendben
- kupac sor: címke nélkül
- tengely pont: pontszám
- átlag felirat: átlag: #
- különbség felirat: különbség: # pont
- mért felirat: mért: # pont
- tengely különbség: átlagkülönbség (zene − csend), pont
- tengely darab: keverések száma
- legalább felirat: legalább ekkora: # / # (#)
- keverés számláló: keverés: # / #
- kód kimenet: kimenet
- kód név fej: név
- kód típus fej: típus
- kód érték fej: érték
- kód nincs változó: még nincs változó
- típus int: egész
- kev 01: def kever(pont, x):
- kev 02: »cimkek = [1] * 12 + [0] * 12
- kev 03: »kul = 0
- kev 04: »for i in range(24):
- kev 05: »»x = 16807 * x % 2147483647
- kev 06: »»c = cimkek.pop(x % len(cimkek))
- kev 07: »»kul += pont[i] * (2 * c - 1)
- kev 08: »print(round(kul / 12, 2))
- kev 09: »return x

### Adatok
- zene pontszámai: 14; 23; 17; 25; 12; 20; 24; 16; 28; 19; 13; 23 pont <!-- kitalált példa -->
- csend pontszámai: 20; 12; 16; 24; 13; 18; 9; 21; 15; 25; 17; 14 pont <!-- kitalált példa -->
- kezdőérték: 7 <!-- a lecke választása (1–20) -->
- keverések száma: 1000 <!-- a lecke választása -->
- generátor szorzója: 16807 <!-- forrás: Park, S. K. – Miller, K. W.: Random number generators: good ones are hard to find. Communications of the ACM 31(10), 1988, 1192–1201 (a „minimal standard” generátor: a = 16807, m = 2^31 − 1 = 2147483647, 1194–1195. o.); a cikk szkennelt példánya: https://www.firstpr.com.au/dsp/rand31/p1192-park.pdf, megnézve: 2026-12-16 (az ACM oldala gépi lekérésre 403-at adott) -->
- generátor modulusa: 2147483647 <!-- forrás: Park–Miller 1988, uo. -->
- generátor ellenőrző értéke: 1043618065 <!-- forrás: Park–Miller 1988, 1195. o.: az 1-es magból indulva a 10 000. szám 1043618065 – a helyes megvalósítás próbája; a lecke önellenőrzése ezt futtatja -->

## 1. Tippelj előbb!
Kitalált kísérlet: 12 diák zenével, 12 csendben játszott memóriajátékot. A zenével játszók átlaga több ponttal jobb lett. Kijöhet-e ekkora különbség pusztán abból, hogy ki melyik csoportba került?

A program ezerszer újra kiosztotta a csoportokat. A keverések ==jelentős részében== legalább ekkora különbség jött ki. Egy átlagkülönbség magában még nem mutat hatást.

### Feliratok
- tipp kérdés 1: Kijöhet-e ekkora különbség pusztán a véletlenből?
- tipp soha: szinte soha (# alatt)
- tipp néha: néha (#–#)
- tipp gyakran: gyakran (# fölött)

### Adatok
- szinte soha határ: 1 % <!-- a lecke választása: a tippkategóriák határa (a brief szerint), nem statisztikai küszöb -->
- gyakran határ: 20 % <!-- a lecke választása, mint fent -->

## 2. Ha a zene semmit sem számít
A **hipotézis** egy ellenőrizendő állítás. Itt ezt vizsgáljuk: a zene semmit sem számít. Akkor mindenki ugyanennyi pontot ért volna el a másik csoportban is, a „zenével” címke csak egy sorsolás eredménye. ==Bármelyik 12–12-es beosztás== ugyanúgy kijöhetett volna. Hányféle van? A vásznon a program kiszámolja.

### Feliratok
- cím 2: Ha a zene semmit sem számít…
- hipotézis felirat: a címke csak egy sorsolás eredménye
- beosztás szám felirat: # féle 12–12-es beosztás
- beosztás magyarázat: túl sok ahhoz, hogy mindet végignézzük: sorsolunk
- mért beosztás felirat: a valódi beosztás
- példa beosztás felirat: egy másik lehetséges (#.)

## 3. Egy keverés a programban
A `"kever"` **függvény** a 24 címkét egy listából húzza ki, egyenként, véletlen helyről, és kiszámolja az új különbséget. A véletlen számot az 5. sor számolja; az első `"x"` a **kezdőérték** (mag). Nyomd meg többször: ==Keverj egyet!==

> megjegyzés: Ez álvéletlen: kiszámított, de véletlennek látszó számsor. A `"cimkek"` lista végig rendezett marad: előbb az 1-esek, aztán a 0-k.

### Feliratok
- cím 3: Egy keverés: a kever függvény fut
- kalap felirat: cimkek (1 = zene, 0 = csend)
- hívás felirat: kever(pont, #)
- új különbség felirat: új különbség: # pont
- keverés sorszám: #. keverés
- keverj gomb: Keverj egyet!

## 4. Ezer keverés
A lecke ugyanezzel a számolással ezerszer kever. Minden keverés egy pötty a **hisztogramon**: vízszintesen a különbség, függőlegesen, hányszor jött ki. ==Így szóródik a különbség==, ha a zene semmit sem számít. A közepe a nulla körül van, de két-három pont gyakran előfordul.

> megjegyzés: Monte-Carlo-módszer: matek 9–10/15. Szimuláció kezdőértékkel: dk 9–10/05.

### Feliratok
- cím 4: Ezer keverés, egy hisztogram
- ezer gomb: Keverj ezret!
- utolsó felirat: utolsó: # pont

## 5. Hol a mért érték?
A valódi beosztás különbsége egy függőleges vonal. Kiemelve azok a keverések, amelyek ==legalább ekkora különbséget== adtak, bármelyik csoport javára. Ha ez gyakori, a mért különbség a véletlenből is könnyen kijöhet. Ez az adat a zene hatását nem mutatja ki – de azt sem, hogy nincs hatása.

### Feliratok
- cím 5: Hol áll a mért különbség?
- tükör felirat: −# pont
- eredmény cím: Ezer keverésből:
- eredmény felirat: # adott legalább ekkora különbséget
- kategória felirat: a tipp nyelvén: #

## 6. Tévhit: egy futás is elég
Sokan gondolják: a gépi véletlen kiszámíthatatlan, és egy futás is elég. Húzd a mag csúszkáját! ==Ugyanaz a mag – ugyanaz a hisztogram==: a futás megismételhető, ellenőrizhető. Más maggal a „legalább ekkora” arány kicsit mozog: 100 keverésnél sokat, 10 000-nél alig.

### Feliratok
- cím 6: Ugyanaz a mag, ugyanaz a futás
- mag csúszka: kezdőérték (mag)
- keverésszám csúszka: keverések száma
- száz felirat: 100 keverés
- ezres felirat: 1000 keverés
- tízezer felirat: 10 000 keverés
- újra gomb: Futtasd újra ugyanazzal a maggal
- azonos felirat: #. futás ugyanezzel a maggal: azonos
- mag felirat: mag: #
- szalag cím: „legalább ekkora” arány 20 maggal
- tengely arány: a keverések %-a

## 7. Más adat, más kép
Mi lenne, ha a zene tényleg számítana? A csúszka a zenés csoport minden pontszámához hozzáad valamennyit – ez **modell**, kitalált hatás. Nagy eltolásnál a mért különbség a hisztogram ==szélére kerül==: a véletlen keverés szinte soha nem ad ekkorát. Kicsinél a közepén marad.

### Feliratok
- cím 7: Ha a zene tényleg számítana
- eltolás csúszka: kitalált hatás (pont)
- eltolás felirat: a zenés csoporthoz hozzáadva: # pont

## 8. Mit nem mond meg?
A program {kitalált kísérletek száma} kitalált kísérletet futtat, amelyekben a zene semmit sem számít. Mégis akadhat köztük „ritka” eredmény: ==sok próbálkozásból véletlen „felfedezés”== is kijön. És a ritka eredmény sem mondja meg, **mi** okozta: ha a diákok maguk választottak, a zenét kedvelők másban is különbözhettek.

> megjegyzés: Sorsolás, kontrollcsoport: tt 11/01.

### Feliratok
- cím 8: Ritka – de nem lehetetlen, és nem ok
- kísérlet cella: #.
- ritka felirat: „ritka”: legfeljebb #
- ritka összesítő: # kísérletből # „ritka”
- nincs hatás felirat: egyikben sincs valódi hatás
- ok cím: Mi okozta?
- ok 1: sorsolással osztottuk be? Akkor más eltérés csak véletlenül lehet köztük.
- ok 2: maguk választottak? Akkor a zenét kedvelők másban is különbözhetnek.
- új gomb: Új kísérletsorozat

### Adatok
- kitalált kísérletek száma: 40 <!-- a lecke választása -->
- ritka határ: 5 % <!-- a lecke választása (szemléltető határ; lásd a tanári megjegyzést) -->

## 9. Összefoglalás
Adat → kérdés: mi lenne, ha nincs hatás? → ezer véletlen keverés → hisztogram → hol áll a mért érték. A szimuláció megmutatja, ==milyen gyakori ekkora különbség a véletlenből== – azt nem, hogy mi okozta. A kezdőérték (mag) miatt a futás megismételhető.

### Feliratok
- cím 9: Hipotézis vizsgálata szimulációval
- össz 1 cím: 1. adat
- össz 1 szöveg: két csoport, egy különbség
- össz 2 cím: 2. kérdés
- össz 2 szöveg: mi lenne, ha nincs hatás?
- össz 3 cím: 3. keverés
- össz 3 szöveg: a címkék újrasorsolása, ezerszer
- össz 4 cím: 4. hisztogram
- össz 4 szöveg: a véletlen különbségek eloszlása
- össz 5 cím: 5. a mért érték helye
- össz 5 szöveg: középen: gyakori · szélén: ritka
- össz mag cím: kezdőérték (mag)
- össz mag szöveg: ugyanaz a mag → ugyanaz a futás
- össz vigyázz: ritka ≠ lehetetlen, és nem mondja meg, mi okozta

<!-- Tanári megjegyzések és források:
  - KITALÁLT PÉLDA: a memóriajáték, a 2 × 12 diák és minden pontszám kitalált (a vásznon „kitalált adat” bélyeg). A
    8. lépés 40 „kísérlete” is kitalált: a lecke generátora állítja elő az adatokat (pontszám = 5 + három 0–8 közötti
    véletlen egész összege), a két csoport ugyanabból az eloszlásból jön – valódi hatás egyikben sincs.
  - A módszer a permutációs próba (randomizációs próba): ha a hipotézis szerint a csoportcímke nem számít, a címkék
    újrasorsolásával kapjuk meg, milyen különbségek jönnek ki a véletlenből. A „legalább ekkora különbség” aránya
    (kétoldali: |különbség| ≥ |mért|) a szakirodalomban a p-érték becslése; a lecke ezt a szót szándékosan nem használja
    a vásznon és a panelen. Az 5 %-os „ritka” határ (8. lépés) a szokásos szignifikanciaszint – a lecke csak szemléltető
    határként használja, nem döntési szabályként. A tippkategóriák (1 % alatt / 1–20 % / 20 % fölött) didaktikus
    beosztások. Mindegyik határ az Adatok között átírható.
  - A számok a lecke futásából jönnek (nem kézzel írtuk): az alapadattal a mért különbség 2,5 pont, és a 7-es maggal
    1000 keverésből kb. negyede ad legalább ekkora különbséget („gyakran”). Python-ellenőrzés (2026-12-16, Python
    3.14): a „kev” program valódi Pythonban ugyanazt a kimenetet és ugyanazt az x-et adja, mint a lecke értelmezője
    és JavaScript-modellje (az önellenőrzés az első három keverést össze is veti); 1, 7, 42 és 2026 maggal az arány
    1000 keverésnél 0,247–0,260, 10 000 keverésnél 0,245–0,252.
  - Generátor: Park és Miller „minimal standard” lineáris kongruens generátora (Lehmer-generátor),
    x ← 16807 · x mod (2^31 − 1); a lecke a nevét csak itt említi. Forrás: Park, S. K. – Miller, K. W.: Random number
    generators: good ones are hard to find. CACM 31(10), 1988, 1192–1201 (a cikk szkennelt példánya alapján, OCR-rel
    olvasva, 2026-12-16). A cikk ajánlása szerint a helyes megvalósítás próbája: 1-es magból a 10 000. szám
    1043618065 – a lecke önellenőrzése ezt futtatja. A szerzők később (1993) a 48271-es szorzót javasolták; ezt a
    lecke nem állítja, csak érdekesség. Valódi programban a beépített véletlenszám-modul ennél jobb generátort
    használ; az álvéletlen elve ugyanaz. A „x % len(cimkek)” elhanyagolhatóan kicsit torzít (a 2^31 − 1 nem osztható a
    lista hosszával) – 24 elemnél ez kb. 10^−8 nagyságrendű eltérés.
  - A keverő: minden diák (a pont lista sorrendjében) a megmaradt címkék közül húz egyet, véletlen helyről
    (visszatevés nélküli húzás) – ez egyenletesen véletlen beosztást ad. Mivel a lista mindig „előbb az 1-esek, aztán a
    0-k” alakú marad, a lecke gyors JavaScript-modellje csak a két darabszámot tartja nyilván; az eredmény ugyanaz.
  - A hisztogram osztásai a lehetséges különbségekhez igazodnak: a két csoportösszeg különbsége mindig ugyanolyan
    paritású, mint az összpontszám, ezért a különbség 1/6 pontos lépésekben változik.
  - A 7. lépés „kitalált hatása” egyszerű eltolás (minden zenés pontszámhoz ugyanannyi pont): modell, nem valódi
    hatásméret.
  - Miben tér el a DigCode a valódi Pythontól: itt sehol – a program minden eleme (lista, pop, len, round, %, +=) a
    részhalmazban van; a kimenet tizedespontos, mint a Pythoné.
  - Kapcsolódó leckék: dk 9–10/05 (szimuláció, kezdőérték a forgalmi modellben), matek 9–10/15 (Monte-Carlo,
    gyakoriság), tt 11/01 (kontrollcsoport, sorsolás) – ezek kulcsvizuálját a lecke nem ismétli.
  - Beszélgetésindító: miért nem elég egyetlen keverés? Mi változna 2 × 50 diákkal ugyanekkora átlagkülönbségnél?
    (A pontszámok listáját a tanár az Adatok között átírhatja, de a program 12–12-es csoportokra készült.)
  - Ellenőrizetlen tény nincs a vásznon és a panelen; a lecke valódi adatként csak a generátor két állandóját és az
    ellenőrző értéket használja.
-->

<!-- Szakmai ellenőrzés: statisztikus (ajánlott), dátum: –, ajánlás verziója: – (még nincs lektorálva: a permutációs próba és az eredmény megfogalmazása p-érték-szó nélkül; a „legalább ekkora, bármelyik irányba” kétoldali arány; a kis minta korlátai; a 8. lépés „ritka” határa és a „sok próbálkozás” megfogalmazása) -->
