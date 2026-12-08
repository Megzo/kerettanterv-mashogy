# Miért akad el a robot a sarokban? – állapot, számláló, esemény
tantárgy: Digitális kultúra · évfolyam: 7–8. · témakör: 3. Robotika

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-7-8/06-allapotgep.md

  A blokkok felirata a „… blokk” kulcsokból jön; a # a paraméter helye (szám, irány, feltétel, változó).
  Az állapotok neve (… érték) a programban, az állapotdiagramon és a változódobozban is ugyanaz.
  A robot útja a lecke modelljéből jön (determinisztikus szimuláció, zaj nélkül): ha egy adatot átírsz (küszöb,
  kitérés szöge, számláló határa…), a program blokkjai, a robot útja, a diagram feliratai és a teszttáblázat is
  változik – a gép számol, kézi eredmény nincs. Az önellenőrzés (QA) jelzi, ha egy lépés állítása már nem igaz.
  Az 1. lépés „Tippelj!” lépés: a panel első bekezdése a kérdés, a második csak a tipp után olvasható.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: kipróbálom
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp! Nézzük meg!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- modell bélyeg: modell
- lassítva bélyeg: lassítva
- blokknyelv bélyeg: a lecke saját blokkjai
- terem felirat: A TEREM FELÜLRŐL
- diagram felirat: ÁLLAPOTDIAGRAM
- indításkor blokk: indításkor
- indításkor vége: program vége
- mindig blokk: ismételd mindig
- mindig vége: ismétlés vége
- ha blokk: ha # akkor
- ha vége: elágazás vége
- ha-különben blokk: ha # akkor
- ha-különben közép: különben
- ha-különben vége: elágazás vége
- fordulj blokk: fordulj # # fokot
- jobbra opció: jobbra
- balra opció: balra
- menj blokk: menj #
- előre opció: előre
- < blokk: # < #
- = blokk: # = #
- bal opció: bal távolság
- jobb opció: jobb távolság
- legyen blokk: legyen # értéke #
- növeld blokk: növeld # értékét ennyivel: #
- lépj blokk: lépj # cm-t
- ütközik? blokk: az ütköző benyomódott
- igaz felirat: IGAZ
- hamis felirat: HAMIS
- állapot változó: állapot
- kitérések változó: kitérések
- keres érték: keres
- kitér jobbra érték: kitér jobbra
- kitér balra érték: kitér balra
- hátrál érték: hátrál
- bal mérés felirat: bal: #
- jobb mérés felirat: jobb: #
- cél felirat: CÉL
- sarok pálya felirat: 1. sarok
- táska pálya felirat: 2. puha táska
- folyosó pálya felirat: 3. szűk folyosó
- régi felirat: régi program
- új felirat: új program
- idő cella: célba ért: # s
- nem cella: nem ér célba
- esemény felirat: az ütköző benyomódik
- bármelyik felirat: bármelyik állapotból
- futtatás gomb: Futtatás
- egy lépés gomb: Egy döntés
- él bal felirat: bal < #
- él jobb felirat: jobb < #
- él kész felirat: elfordult
- él számláló felirat: kitérések = #
- él hátrál felirat: hátrált, fordult

### Adatok
<!-- forrás (az alábbiakra): a lecke modellje – a robot és a szenzor számai a dk 5–6/07-szenzor lecke értékei (ott forrással), kivéve a visszhang határszögét és a szenzorok szögét -->
- robot sugara: 6 cm (modell)
<!-- forrás: modell – mint a dk 5–6/07-szenzor és a dk 7–8/07-kalibralas leckében -->
- robot sebessége: 20 cm/s (modell)
<!-- forrás: modell – mint a dk 5–6/07-szenzor leckében -->
- fordulás sebessége: 180 °/s (modell)
<!-- forrás: modell – mint a dk 5–6/07-szenzor leckében (helyben fordulás) -->
- mérési ciklus: 60 ms (becslés)
<!-- forrás: becslés – mint a dk 5–6/07-szenzor leckében: elterjedt iskolai ultrahangos modulok adatlapja legalább 60 ms-ot ajánl két mérés között -->
- mérési kúp: 15° (becslés)
<!-- forrás: becslés – mint a dk 5–6/07-szenzor leckében (az adatlapok kb. 15°-os mérési szöget adnak meg) -->
- legkisebb mérhető távolság: 2 cm (becslés)
<!-- forrás: becslés – mint a dk 5–6/07-szenzor leckében -->
- legnagyobb mérhető távolság: 400 cm (becslés)
<!-- forrás: becslés – mint a dk 5–6/07-szenzor leckében; érvénytelen mérésnél a program ezt a legnagyobb értéket kapja -->
- visszhang határszöge: 45° (modell)
<!-- forrás: modell – a pálya falai érdes kartonfalak: a lecke modelljében ennél ferdébb beesésnél nem ér vissza a visszhang. A dk 5–6/07-szenzor sima, ferde falánál 10° volt (ott épp az elpattanást mutattuk); 10°-kal a ferdén néző szenzorok a falat szinte sosem mérnék -->
- szenzorok szöge: 30° (modell)
<!-- forrás: modell – a két távolságérzékelő ennyivel néz balra, illetve jobbra az egyenestől (a lecke saját robotja) -->

## 1. Tippelj! Robot a sarokban
A robot két **szenzora** ferdén előre méri a távolságot: balra és jobbra. A szabály: ha bal oldalt {küszöb}-en belül akadály van, forduljon jobbra; ha jobb oldalt, balra. ==Kijut a sarokból? Tippelj!==

**Beragad:** jobbra, balra, jobbra… a végtelenségig. Pedig minden szabálya helyes.

### Feliratok
- sarok kérdés felirat: Kijut a robot a sarokból?
- kijut tipp: kijut
- beragad tipp: beragad, oda-vissza fordul
- megáll tipp: megáll a falnál
- vár felirat: tippelj – utána indul
- beragadt felirat: beragadt – már # fordulás

### Adatok
- küszöb: 20 cm
<!-- forrás: a lecke példaprogramja (a feltételben álló szám; a dk 5–6/07-szenzor megállási távolsága is ennyi) -->
- kitérés szöge: 30°
<!-- forrás: a lecke példaprogramja -->

## 2. Ugyanaz a helyzet, ugyanaz a döntés
Nézd lassítva! A bal szenzor falat mér, a robot jobbra fordul. Most a bal szabad, a jobb mér falat: balra fordul. És kezdődik elölről. A program csak azt nézi, **mit mér most** – ==nem emlékszik==, hogy ezt már tízszer csinálta. A második szenzortól sem lett okosabb.

### Feliratok
- lassított felirat: A SAROKBAN, LASSÍTVA
- döntések felirat: A DÖNTÉSEK SORA
- döntés felirat: Most:
- ugyanaz felirat: ugyanaz a helyzet → ugyanaz a döntés
- irány felirat: irány: #

## 3. Állapot: mit csinál épp?
Írjuk át a programot! Az **állapot** egy változó: azt tárolja, mit csinál épp a robot – keres, kitér jobbra vagy kitér balra. Minden állapotnak saját blokkjai vannak. ==A viselkedés ugyanaz==: a robot most is beragad. De már látszik, mit csinál.

### Feliratok
- állapotsor felirat: AZ ÁLLAPOT VÁLTOZÁSA
- ugyanúgy felirat: ugyanúgy beragad
- részlet felirat: A PROGRAM KÉT RÉSZLETE

## 4. Az állapotdiagram
Az **állapotdiagram** a program térképe: minden kör egy állapot, minden nyíl egy feltétel. Ha teljesül, a robot átlép a nyíl végére. A sarokban ==ugyanazt a kört járja újra és újra==. Kattints egy körre: megmutatja a blokkjait!

### Feliratok
- kattints felirat: kattints egy körre!
- blokkjai felirat: AZ ÁLLAPOT BLOKKJAI: #

## 5. Számoljon a robot!
A robot nem „jön rá” magától, hogy beragadt – ==számolnia kell==. A **számláló** egy változó: minden kitérésnél eggyel nő. Ha eléri a határt, új állapot jön: a robot hátrál, és nagyot fordul. Állítsd be a határt és a fordulást!

### Feliratok
- számláló csúszka: Hány kitérés után hátráljon?
- fordulás csúszka: Fordulás hátrálás után (fok)
- kiszabadult felirat: kiszabadult: # s
- nem szabadult felirat: nem szabadult ki
- új állapot felirat: új állapot

### Adatok
- kitérések határa: 3
<!-- forrás: a lecke példaprogramja (a csúszka 2 és 6 között állítható) -->
- hátrálás: 10 cm
<!-- forrás: a lecke példaprogramja -->
- fordulás hátrálás után: 135°
<!-- forrás: a lecke példaprogramja (a csúszka 45° és 180° között állítható) -->

## 6. Esemény: az ütköző
A puha táska elnyeli az ultrahangot: a szenzorok semmit sem mérnek, a robot nekimegy, és ott marad. Segít az **ütköző**: a benyomódása **esemény**. Bármelyik állapotban van a robot, ==azonnal hátrálni kezd==. Ez az **eseményvezérlés**.

> megjegyzés: Sok blokknyelvben ennek saját eseményblokkja van; itt a ciklus minden körben megnézi.

### Feliratok
- esemény nélkül felirat: ESEMÉNY NÉLKÜL
- eseménnyel felirat: ÜTKÖZŐ-ESEMÉNNYEL
- táska felirat: puha táska
- tolja felirat: nekiment a táskának – beragadt
- elnyeli felirat: nincs visszhang
- célba ért felirat: célba ért: # s

## 7. Akadálypálya: teszt
Teszteljük a régi és az új programot három pályán! A feladat: {teszt ideje} alatt átjutni a jobb oldali célba. A régi program ==egyik pályán sem== ér célba, az új kettőn igen. És a harmadikon?

### Feliratok
- teszt felirat: TESZT: CÉLBA ÉR-E # MÁSODPERC ALATT?

### Adatok
- teszt ideje: 30 s
<!-- forrás: a lecke beállítása (ennyi ideig fut a modell; a vásznon gyorsítva) -->
- folyosó szélessége: 24 cm
<!-- forrás: a lecke pályája (a robot 12 cm széles, tehát elfér benne) -->

## 8. Minden helyzetre van szabály – mégis elakad
A bejárat előtt mindkét ferde szenzor a nyílás melletti falat méri, {küszöb}-en belül: az új program sem megy be, pedig elférne. ==Nem elég, hogy minden helyzetre van szabály==: tesztelni kell. Csökkentsd a küszöböt!

> megjegyzés: Tesztelés több pályán: dk 5–6/09.

### Feliratok
- küszöb csúszka: Küszöb (cm)
- szélesség felirat: # széles
- folyosó felirat: A SZŰK FOLYOSÓ
- mindhárom felirat: AZ ÚJ PROGRAM MINDHÁROM PÁLYÁN
- küszöb állás felirat: küszöb: #
- ütközés cella: # ütközés

## 9. Összefoglalás
- Az **állapot** egy változó: azt tárolja, mit csinál épp a robot.
- Az **állapotdiagram** körei az állapotok, nyilai a feltételek.
- Emlékezet nélkül a robot beragadhat; ==egy számláló kihúzza==.
- Az **esemény** bármelyik állapotból átvált. Minden pályán tesztelj!

### Feliratok
- összegzés felirat: AZ ÚJ PROGRAM ÁLLAPOTDIAGRAMJA
- eredmény felirat: A TESZT EREDMÉNYE
- javított felirat: új, küszöb: #

<!-- Tanári megjegyzések és források:
  - A robot, a terem, a pályák és minden program kitalált példa; a szimuláció „modell” bélyeget kap. Elhagyja:
    súrlódás, kerékcsúszás, akkumulátor, a motorok egyenetlensége; a fordulás és a hátrálás pontos (helyben fordul).
  - A szimuláció zaj nélkül fut. Próbaként ±2 cm-es mérési zajjal (öt különböző zajsorozat) a régi program négy
    esetben 60 s után is beragadt a sarokban, egyszer a zaj kilökte: a valódi robotot a zaj néha kiszabadítja, de
    erre nem lehet építeni.
  - Az ultrahangos szenzor modellje (DigRobot): egy 15°-os kúpban 9 sugár; egy sugár akkor ad visszhangot, ha a
    felületet legfeljebb a „visszhang határszöge” szerinti ferdeségben éri. A puha táska (mint a dk 5–6/07-szenzor
    függönye) elnyeli a hangot. Érvénytelen mérésnél a program a legnagyobb értéket (400 cm) kapja.
  - A régi program sorrendje: előbb a bal szenzort nézi, csak utána a jobbat („különben ha”). Az állapotos program
    (3–4. lépés) ugyanezt a sorrendet követi, ezért a robot útja pontosan ugyanaz – ezt a lecke önellenőrzése méri.
  - Az új program a 6. lépéstől: minden körben előbb az ütközőt nézi (esemény), utána az állapot blokkjait. A
    „kitérések” számlálót a hátrálás nullázza. Szabad úton nem nullázódik: egy hosszú pályán három, egymástól
    távoli kitérés után is hátrál – ezt érdemes megbeszélni (javítás: a „keres” állapot szabad útján nullázni).
  - Az eseményvezérlés itt a ciklusba épített figyelés; sok blokknyelvben külön eseményblokk („amikor az ütköző
    benyomódik”) indít egy programrészt. A lecke blokknyelve saját: az órán használt környezetben a blokkok másképp
    néznek ki, a szenzorok neve is más lehet. A „lépj −10 cm-t” blokk hátrafelé visz.
  - A teszt eredményei (célba érés ideje, ütközések) a modell futásából jönnek; a vásznon gyorsítva látszanak.
-->
