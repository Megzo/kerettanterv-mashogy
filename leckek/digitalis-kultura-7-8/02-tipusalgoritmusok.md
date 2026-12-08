# Hogyan találja meg a gép a legnagyobbat, ha egyszerre csak egy számot lát? – lista és típusalgoritmusok
tantárgy: Digitális kultúra · évfolyam: 7–8. · témakör: 1. Algoritmizálás és blokkprogramozás

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-7-8/02-tipusalgoritmusok.md

  A blokkok felirata a „… blokk” kulcsokból jön; a # a paraméter helye (szám, változó, lista, kifejezés).
  A változók és a listák felirata a „… változó” kulcsokból jön. A programok szerkezete a kódban van.
  Az ugrások és a hőmérsékletek a lenti Adatok-sorokból jönnek: ha átírod őket, a lista, a program futása
  és minden kiírt eredmény (összeg, darab, bajnok, van-e) is változik – a gép számol, kézi eredmény nincs.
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
- kitalált bélyeg: kitalált adatok
- blokknyelv bélyeg: a lecke saját blokkjai
- lista felirat: A LISTA
- program felirat: A PROGRAM
- változók felirat: A VÁLTOZÓK
- szerkesztés felirat: kattints egy ugrásra: bal fele −10, jobb fele +10
- legyen blokk: legyen # értéke #
- növeld blokk: növeld # értékét ennyivel: #
- ismételd változóval blokk: ismételd: # legyen #-től eddig: #
- ismételd változóval vége: ismétlés vége
- ha blokk: ha # akkor
- ha vége: elágazás vége
- > blokk: # > #
- elem blokk: # #. eleme
- hossz blokk: # hossza
- tedd a listába blokk: tedd # értéket a lista végére: #
- kör felirat: #. kör
- igaz felirat: IGAZ
- hamis felirat: HAMIS
- futtatás gomb: Futtatás
- egy lépés gomb: Egy lépés
- alaphelyzet gomb: Alaphelyzet
- sebesség csúszka: Sebesség
- lassú felirat: lassú
- normál felirat: normál
- gyors felirat: gyors
- azonnal felirat: azonnal
- ugrások változó: ugrások
- i változó: i
- bajnok változó: bajnok
- ki változó: ki
- összevetés felirat: # > # ?
- 1. versenyző: Anna
- 2. versenyző: Bence
- 3. versenyző: Csenge
- 4. versenyző: Dávid
- 5. versenyző: Eszter
- 6. versenyző: Feri
- 7. versenyző: Gergő
- 8. versenyző: Hanna
- 9. versenyző: Ilka

### Adatok
- ugrások: 368; 412; 455; 398; 506; 472; 531; 446 cm
<!-- forrás: kitalált példa (nyolc 7. osztályos tanuló távolugrása egy iskolai versenyen, centiméterben) -->

## 1. Egyszerre csak egy számot lát
Nyolcan ugrottak távolt. A gép nem látja egyszerre a listát: egyszerre csak **egy** számot olvas ki belőle. ==Hogyan találja meg a legnagyobbat? Tippelj!==

**Sorban halad, és megjegyzi az eddigi legjobbat.** Minden új számot csak ezzel a „bajnokkal” veti össze. Ha nagyobbat talál, az lesz az új bajnok.

### Feliratok
- gép kérdés felirat: A gép egyszerre csak egy számot lát.
- gép kérdés 2 felirat: Hogyan találja meg a legnagyobb ugrást?
- egyszerre tipp: egyszerre mindet
- sorban tipp: sorban, megjegyzi a legjobbat
- rendez tipp: rendezi, aztán az utolsó
- rejtett felirat: ?
- csere felirat: új bajnok!
- marad felirat: marad
- győztes felirat: legnagyobb: # (# cm)

## 2. A lista: egy név, sorszámozott elemek
A **lista** egy név alatt sok értéket tárol, sorszámmal. Itt a sorszám **1-től** indul, és a lista hossza változhat. Egy szám, egy szöveg vagy egy IGAZ/HAMIS érték **elemi adat**; a lista **összetett adat**. ==Kattints a sorszámra, vagy adj hozzá egy ugrást!==

### Feliratok
- hány változó: hány
- kiolvasott változó: kiolvasott
- index hiba: nincs ennyiedik elem!
- új ugrás gomb: + új ugrás a lista végére
- elemi felirat: ELEMI ADAT – egyetlen érték
- összetett felirat: ÖSSZETETT ADAT – a lista
- név változó: név
- ugrás változó: ugrás
- nyert változó: nyert?
- szám típus: szám
- szöveg típus: szöveg
- logikai típus: logikai
- lista típus: lista: 1., 2., 3. … elem

### Adatok
- új ugrás: 489 cm
<!-- forrás: kitalált példa (a 9. versenyző ugrása) -->

## 3. Összegzés: minden elem egy dobozba
Az **összegzés** az első **típusalgoritmus**: olyan minta, amely sok feladatban visszatér. A gyűjtő változó 0-ról indul, és a ciklus minden elemet hozzáad. ==A reflektor egyszerre csak egy elemet világít meg.==

> megjegyzés: Az átlag ebből egy osztás: összeg : darab.

### Feliratok
- összeg változó: összeg
- + blokk: # + #
- összeadás felirat: # + # = #
- összeg sáv felirat: összesen: # cm = # m

## 4. Megszámlálás: hány ilyen van?
Hányan ugrottak {megszámlálás határa}-nél messzebb? A **megszámlálás** gyűjtője is 0-ról indul, de csak akkor lép eggyel, ha az elem teljesíti a feltételt. ==Kattints a határra a programban, és figyeld a darabot!==

### Feliratok
- darab változó: darab
- számolt felirat: beleszámít
- nem számolt felirat: nem számít bele
- darab eredmény felirat: # versenyző ugrott # cm-nél messzebb

### Adatok
- megszámlálás határa: 400 cm
<!-- forrás: kitalált példa (4 méter) -->

## 5. A maximum kiválasztása: a bajnok
A **maximumkiválasztás** a bajnokot az **első elemmel** indítja. A ciklus a 2. elemtől minden ugrást összevet vele: ha nagyobbat talál, az lesz az új bajnok, és a sorszámát is megjegyzi. ==Kattints egy ugrásra, és nézd, ki nyer!==

### Feliratok
- bajnok eredmény felirat: a bajnok: # – # cm

## 6. Kezdhet a bajnok 0-ról?
Egy januári hét reggelei: mind fagypont alatt. A bajnok most **0-ról** indul. Egyik reggel sem melegebb 0 °C-nál, így a bajnok sosem cserélődik: az eredmény 0 °C, pedig ilyen reggel nem volt. ==Kapcsold át a kezdőértéket!==

### Feliratok
- hőmérsékletek változó: reggelek
- kezdőérték gomb: Kezdőérték: 0 ↔ az első elem
- fok szerkesztés felirat: kattints egy reggelre: bal fele −1, jobb fele +1
- hétfő felirat: H
- kedd felirat: K
- szerda felirat: Sze
- csütörtök felirat: Cs
- péntek felirat: P
- szombat felirat: Szo
- vasárnap felirat: V
- fok felirat: # °C
- skála felirat: hőmérséklet (°C)
- rossz eredmény felirat: # °C – ilyen reggel nem is volt!
- jó eredmény felirat: # °C – a legenyhébb reggel

### Adatok
- reggeli hőmérsékletek: −3; −7; −1; −5; −8; −4; −2 °C
<!-- forrás: kitalált példa (egy januári hét reggeli hőmérsékletei, hétfőtől vasárnapig) -->

## 7. Eldöntés: van-e ilyen?
Volt-e {eldöntés határa}-nél nagyobb ugrás? Az **eldöntés** nem olvas végig mindent: az első találatnál megáll. Az „és” második felét csak akkor nézi, ha az első igaz – így nem kér nem létező elemet. ==Állítsd a határt 550-re!==

### Feliratok
- amíg blokk: ismételd, amíg #
- amíg vége: ismétlés vége
- ≤ blokk: # ≤ #
- és blokk: # és #
- van változó: van
- olvasott felirat: kiolvasva: # / #
- végig felirat: végigolvasva
- eldöntés felirat: eldöntés
- van eredmény felirat: van ilyen: # (# cm)
- nincs eredmény felirat: nincs ilyen ugrás

### Adatok
- eldöntés határa: 500 cm
<!-- forrás: kitalált példa (5 méter) -->

## 8. Másolás: új lista a régiből
A **másolás** új listát készít: a régi lista minden elemét átalakítja – itt centiméterből méterbe –, és az új lista végére teszi. A régi lista nem változik. ==Ez a ciklus nem sorszámot léptet: sorra megkapja az elemeket.==

### Feliratok
- ürítsd ki blokk: ürítsd ki a listát: #
- ismételd minden elemre blokk: minden # elemre ebben a listában: #
- ismételd minden elemre vége: ismétlés vége
- osztás blokk: # : #
- méterek változó: méterek
- cm változó: cm
- osztás felirat: : 100

## 9. Négy minta, ugyanaz a ciklus
Mind a négy **típusalgoritmus** ugyanúgy halad: egy ciklus sorra veszi az elemeket. Csak a gyűjtő kezdőértéke és a ciklus magja más. ==Húzd a kártyákat a helyükre!==

### Feliratok
- összegzés zóna: Összegzés
- összegzés alcím: Mennyi összesen?
- megszámlálás zóna: Megszámlálás
- megszámlálás alcím: Hány olyan van?
- maximum zóna: Maximumkiválasztás
- maximum alcím: Melyik a legnagyobb?
- eldöntés zóna: Eldöntés
- eldöntés alcím: Van-e olyan?
- összeg kezdő kártya: összeg ← 0
- összeg mag kártya: összeg ← összeg + elem
- darab kezdő kártya: darab ← 0
- darab mag kártya: ha elem > határ: darab ← darab + 1
- bajnok kezdő kártya: bajnok ← 1. elem
- bajnok mag kártya: ha elem > bajnok: bajnok ← elem
- eldöntés kezdő kártya: i ← 1
- eldöntés mag kártya: amíg nincs találat: i ← i + 1
- másolás összefoglaló felirat: Másolás: új lista ← minden elem átalakítva, sorban a végére
- jó helyen felirat: jó helyen: # / #
- megoldás gomb: Mutasd a megoldást

<!-- Tanári megjegyzések és források:
  - Kitalált példák: a nyolc (kilencedik: „új ugrás”) távolugrás és a nevek, a januári hét reggeli
    hőmérsékletei, a 4 és az 5 méteres határ. Minden kiírt eredményt (összeg, darab, bajnok és sorszáma,
    van-e, a méterek listája) a lecke a programok futtatásával számol.
  - A kerettanterv (7–8., 1. témakör) tevékenysége négy típusalgoritmust nevez meg: összegzés, másolás,
    eldöntés, maximumkiválasztás. A megszámlálást a lecke teszi hozzá (az összegzés rokona: feltételes
    gyűjtés); az átlag csak megjegyzés (összeg : darab), mert a matematika 5–6. évfolyam anyaga.
  - A lista itt 1-től számozott, mint a blokkprogramozó környezetekben általában; sok szöveges programozási
    nyelvben 0-tól. Az órán használt környezetben a lista blokkjainak felirata, színe és a „sorszám” neve
    (index, hely) eltérhet; a fogalmak (lista, elem, hossz, elemi és összetett adat) ugyanazok.
  - A „minden elemre” ciklus a lecke blokknyelvének eleme; nem minden blokkprogramozó környezetben van ilyen
    blokk – ott sorszámos ciklussal (1-től a lista hosszáig) ugyanez írható le.
  - Az eldöntés feltételében az „és” rövidzáras: ha az első fele (i ≤ hossz) HAMIS, a másodikat (az i. elem)
    nem értékeli ki. A lecke blokknyelve így működik, és a legtöbb programozási nyelv is; ha az órán használt
    környezet mindkét felét kiértékeli, ott a 9. elem kiolvasása hibát (vagy üres értéket) adhat.
  - A 6. lépés klasszikus hibája: a maximum kezdőértéke 0. Csupa negatív adatnál az eredmény 0 lesz, ami nincs
    a listában. Ha egyetlen reggel 0 °C fölé megy (kattints rá), a hibás program is jó eredményt ad – ezért
    nem elég egyetlen adatsoron tesztelni.
  - A blokknyelv a lecke saját nyelve (papír blokk, bal oldali kategóriasáv; a lista blokkjai az adat
    kategória olívazöld színét kapják).
-->
