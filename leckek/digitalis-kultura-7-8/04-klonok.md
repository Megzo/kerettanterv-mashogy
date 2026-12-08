# Hogyan esik egyszerre ötven hópehely egyetlen programból? – objektum, klón, esemény, üzenet
tantárgy: Digitális kultúra · évfolyam: 7–8. · témakör: 1. Algoritmizálás és blokkprogramozás

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-7-8/04-klonok.md

  A blokkok felirata a „… blokk” kulcsokból jön; a # a paraméter helye (szám, változó, kifejezés).
  A programok szerkezete és a színpad (domb, Nap, a pehely rajza) a kódban van.
  Az Adatok-sorok vezérlik a modellt: a képkocka-ütem, a blokktempó és a klónkorlát az ütemezőt, a pelyhek
  száma és a legnagyobb sebesség a programot. Ha átírod őket, a futás, a kijelzők és a grafikon is változik.
  Az 1. és a 7. lépés „Tippelj!” lépés: a panel első bekezdése a kérdés, a második csak a tipp után olvasható.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: kipróbálom
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp! Nézzük meg!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- blokknyelv bélyeg: a lecke saját blokkjai
- modell bélyeg: modell
- program felirat: A PEHELY PROGRAMJA
- színpad felirat: A SZÍNPAD
- minta felirat: minta
- minta sor: minta
- klón sor: #. klón
- indításkor blokk: indításkor
- ismételd blokk: ismételd #-szor
- ismételd vége: ismétlés vége
- mindig blokk: ismételd mindig
- mindig vége: ismétlés vége
- klónozd magad blokk: klónozd magad
- klónként indulva blokk: klónként indulva
- legyen blokk: legyen # értéke #
- véletlen blokk: véletlen # és # között
- ugorj ide blokk: ugorj: x: # y: #
- változtasd x-et blokk: változtasd x-et ennyivel: #
- változtasd y-t blokk: változtasd y-t ennyivel: #
- ha földet ér blokk: ha földet ér
- olvadj el blokk: olvadj el
- várj blokk: várj # mp-et
- töröld ezt a klónt blokk: töröld ezt a klónt
- üzenetre blokk: ha üzenet jön: #
- küldd blokk: küldd mindenkinek: #
- kattintáskor blokk: ha rákattintanak erre: #
- Nap opció: Nap
- kisüt opció: kisüt
- sebesség változó: sebesség
- szél változó: szél
- kör felirat: #. kör
- szálszám felirat: × #
- klónkorlát felirat: korlát: nem klónoz

### Adatok
- képkocka-ütem: 60 kép/s
<!-- forrás: modell – a lecke ütemezője legfeljebb ennyi kört (képet) fut másodpercenként -->
- blokktempó: 3000 blokk/s
<!-- forrás: modell – ennyi blokkot léptet a modellgép másodpercenként; sok klónnál ettől lesz hosszabb egy kör -->
- klónkorlát: 100 klón
<!-- forrás: modell – a lecke saját korlátja; a valódi környezetek korlátja más lehet -->
- pelyhek száma: 50 pehely
<!-- forrás: kitalált példa -->
- legnagyobb sebesség: 4 egység
<!-- forrás: kitalált példa (ugrásonként ennyit esik a leggyorsabb pehely; a színpad 480 × 360 egység) -->

## 1. Ötven pehely – hány program?
Ötven hópehely esik a színpadon, mindegyik máshol és más sebességgel. ==Hány programot kellett ehhez megírni? Tippelj!==

**Egyetlenegyet.** A pehely egy **minta**: a programját egyszer írjuk meg, és ötvenszer lemásolja magát. Minden másolat ugyanazt a programot futtatja: a „× 47” azt mutatja, hány példányban fut épp az a programrész.

### Feliratok
- ötven kérdés felirat: Ötven pehely esik, mind másképp. Hány programot írtak hozzájuk?
- ötven tipp: 50 – pelyhenként egyet
- tíz tipp: 10 – néhány fajtát
- egy tipp: 1 – egyetlenegyet
- rejtett program felirat: A program a tipp után látszik.
- élő pelyhek felirat: # pehely esik most

## 2. Az objektum: tulajdonságok és viselkedés
A színpad minden szereplője **objektum**. Vannak **tulajdonságai** – hol van (x, y), mekkora, milyen a jelmeze, milyen gyors – és van **viselkedése**: a programja. A program olvassa és változtatja a tulajdonságokat. ==Kattints a program számaira: bal fele kevesebb, jobb fele több.==

### Feliratok
- viselkedés felirat: VISELKEDÉS: A PROGRAM
- szerkesztés felirat: kattints egy számra: bal fele −, jobb fele +
- tulajdonságok felirat: TULAJDONSÁGOK
- x tulajdonság: x – vízszintes hely
- y tulajdonság: y – függőleges hely (lefelé nő)
- méret tulajdonság: méret
- jelmez tulajdonság: jelmez
- sebesség tulajdonság: sebesség – saját változó
- méret érték: 100 %
- hópehely jelmez: hópehely
- csepp jelmez: csepp
- földön felirat: földet ért: a „változtasd y-t” már nem viszi lejjebb

## 3. A klón: egy program, sok példány
A „klónozd magad” **klónt** készít: a minta másolatát. Minden klón ugyanazt a programot futtatja, de a **saját** helyével és **saját** változójával: itt mindegyik a maga sebességét sorsolja. ==Kattints egy pehelyre, aztán kapcsold közösre a sebességet!==

> megjegyzés: Közös változóból csak egy van: mindenki ugyanazt olvassa.

### Feliratok
- objektum oszlop: OBJEKTUM
- x oszlop: X
- y oszlop: Y
- sebesség oszlop: SEBESSÉG
- saját felirat: saját változó: minden klónnak külön értéke van
- közös felirat: közös változó: egyetlen érték mindenkinek
- kijelölés felirat: Kattints egy pehelyre: a programban a keret azt mutatja, hol tart éppen.
- közös gomb: Sebesség: saját ↔ közös

## 4. Az esemény: ki indítja a programrészt?
A programrészek **eseményre** indulnak. Az „indításkor” egyszer fut, a program elején. A „klónként indulva” minden új klónban elindul. A „ha földet ér” akkor, amikor a pehely leér – ezt a **színpad** jelzi. Senki nem hívja őket sorban. ==Kapcsold ki a „ha földet ér” részt!==

### Feliratok
- kiváltó oszlop: ESEMÉNY – KI VÁLTJA KI?
- hányszor oszlop: HÁNYSZOR
- indításkor kiváltó: a program indítása
- klónként kiváltó: a „klónozd magad” blokk
- földet ér kiváltó: a színpad: a pehely leért
- szor felirat: × #
- kikapcsolva felirat: kikapcsolva
- földet ér gomb: „ha földet ér”: ki / be
- rejtett indítás felirat: Az „indításkor” rész (12 klón, közöttük várakozás) is fut, csak itt nem fér el.

## 5. Az üzenet: egy szól, mindenki hallja
A Nap **üzenetet** küld: „kisüt”. Minden objektum, amelynek van „ha üzenet jön: kisüt” blokkja, elindítja azt – a harminc pehely egyszerre olvad, a minta is. A küldő nem tudja, ki hallja; a fogadó nem tudja, ki küldte. ==Kattints a Napra!==

### Feliratok
- kattints a napra felirat: kattints a Napra!
- nap program felirat: A NAP PROGRAMJA
- fogadó felirat: # fogadó indult el
- nem ismeri felirat: A Nap programjában egyetlen pehely sincs megnevezve: az üzenet mindenkihez eljut, akinek van fogadó blokkja.
- kisüt gomb: A Nap kisüt

## 6. Az animáció: sok kis ugrás
A pehely nem csúszik: **ugrik**. A ciklus minden körében x-hez hozzáadja a szelet, y-hoz a sebességet. Ezek kis ugrások; gyorsan egymás után folyamatos esésnek látjuk. ==Kapcsold be a lassítást, és írd át a szelet vagy a sebességet!==

### Feliratok
- szerkesztés 6 felirat: kattints a szél vagy a sebesség számára: bal fele −, jobb fele +
- nagyító felirat: NAGYÍTÓ – A KIJELÖLT PEHELY ÚTJA
- ugrás felirat: egy kör: x + #, aztán y + #
- lassítva felirat: tizedére lassítva
- lassítás gomb: Lassítás: be / ki

## 7. Tényleg egyszerre futnak?
Öt pehely esik: ugyanaz a programrész öt példányban fut, egy gépen. ==Tényleg egyszerre futnak? Tippelj!==

**Felváltva.** Az **ütemező** körbe jár: minden futó programrész lép egy blokkot, aztán jön a következő. A kép csak a kör végén frissül, ezért látjuk egyszerre mozogni őket. (Ez a lecke modellje.)

### Feliratok
- egyszerre kérdés felirat: A gép tényleg egyszerre futtatja az öt pehely programját?
- egyszerre tipp: egyszerre
- felváltva tipp: felváltva
- véletlen tipp: össze-vissza
- most lép felirat: most lép: # – „#”
- kép frissül felirat: lassítva: a kép csak a kör végén frissül
- kör 7 felirat: #. kör – ebben a körben # programrész lép egy-egy blokkot, sorban:
- futtatás gomb: Futtatás
- egy lépés gomb: Egy lépés

## 8. Mit csinálnak a paraméterek?
Ez a program kész, a **paramétereit** csúszkán állítod. Sok klónnál egy kör tovább tart: kevesebb kép jut egy másodpercre. A modell {klónkorlát} élő klón fölött nem klónoz. ==Húzd a csúszkákat!==

### Feliratok
- rejtett szkript felirat: A „ha földet ér” rész is fut, csak itt nem látszik.
- kép per mp felirat: # kép/s
- élő klónok felirat: # klón él
- grafikon felirat: ÉLŐ KLÓNOK AZ IDŐBEN
- idő tengely felirat: idő
- várakozás csúszka: Várakozás két klón között
- mp formátum: # mp
- szél csúszka: Szél
- darabszám csúszka: Pelyhek száma

## 9. Összefoglalás
Egy **minta** és a programja; a „klónozd magad” sok **klónt** készít, mindegyik saját tulajdonságokkal és változókkal. A programrészeket **események** és **üzenetek** indítják. Az **ütemező** felváltva lépteti őket – olyan gyorsan, hogy egyszerre látjuk mozogni mind.

### Feliratok
- minta kártya: Minta
- minta kártya 2: tulajdonságok + program
- klónok kártya: Klónok
- klónok kártya 2: ugyanaz a program, saját adatok
- események kártya: Események
- események kártya 2: ezek indítják a programrészeket
- ütemező kártya: Ütemező
- ütemező kártya 2: felváltva, blokkonként
- összefoglaló felirat: Egy program, sok példány – mindegyik a saját adataival, eseményekre indulva, felváltva futva.

<!-- Tanári megjegyzések és források:
  - Minden szám a lecke modelljéből jön (kitalált példa): 60 kép/s, 3000 blokk/s, 100 klón korlát, 50 pehely.
    A pelyhek helyét és sebességét a gép sorsolja, de rögzített kezdőértékkel (seed): minden futás ugyanaz.
  - A „minta” szót használjuk az objektumorientált „osztály” helyett: a blokkprogramozó környezetekben az eredeti
    szereplő maga is objektum, és a klónok az ő másolatai (nem egy külön osztálydefiníció példányai). Az
    „osztály – példány” fogalompár a szöveges programozási nyelvekben jön elő.
  - Az ütemező modellje: körönként minden futó programrész egy blokkot lép, a létrehozásuk sorrendjében; a kép a
    kör végén frissül. Egy valódi blokkprogramozó környezet ettől eltérhet (pl. egy ciklus egész körét egyben
    futtatja, és csak a ciklus végén ad át); a lényeg – felváltva, nem egyszerre – ugyanaz.
  - A klónkorlát a lecke saját száma. A valódi környezeteknek is van korlátjuk, de a pontos szám környezetenként
    és változatonként más – az órán érdemes a használt környezetben kipróbálni.
  - A minta is megkapja a „kisüt” üzenetet, ezért ő is elolvad; a „töröld ezt a klónt” rá nem hat (ő nem klón).
  - A blokknyelv a lecke saját nyelve (papír blokk, bal oldali kategóriasáv); az órán használt környezetben a
    blokkok felirata és színe eltérhet, a fogalmak (objektum, klón, esemény, üzenet) ugyanazok.
-->
