# Cinkelt-e a kocka? – gyakoriság, relatív gyakoriság, esély
tantárgy: Matematika · évfolyam: 7–8. · témakör: 12. Valószínűség-számítás

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/matematika-7-8/14-cinkelt-kocka.md
  Feliratban a # jel helyére a lecke számot ír (pl. „# dobás” → „100 dobás”).
  A dobásokat a gép sorsolja: rögzített kezdőértékből (seed) számolt véletlen sorozat, ezért minden
  megnyitáskor ugyanaz jön ki (szimuláció). Az „Új sorozat” / „Új kocka” gomb új sorozatot kér.
  A cinkelt kocka KITALÁLT MODELL (a vásznon „kitalált modell” bélyeg): a nehezékkel szemközti lap
  esélye 0,25, a többi öt lapé 0,15. Valódi nehezékes kockát nem mértünk.
  Az eseménykártyák SZÖVEGE átírható, de hogy melyik dobásnál nyernek, azt a kód dönti el
  (páros = 2, 4, 6; 6-os = 6; legalább 5 = 5, 6; prím = 2, 3, 5).
  Az eredményeket (prímek száma, a páros kártya esélye …) a lecke kiszámolja, és piros sávval jelez,
  ha a .md-ben írt érték nem egyezik a számolásával.
-->
<!-- kitalált példa -->

## Közös

### Feliratok
- tippelj: Tippelj előbb!
- a tipped: a tipped:
- szimuláció: szimuláció
- modell: kitalált modell
- talált: talált!
- nem talált: nem talált
- tévhit: tévhit
- rel tengely: relatív gyakoriság
- dobás db: # dobás
- dobj 1: Dobj 1-et!
- dobj 10: Dobj 10-et!
- dobj 100: Dobj 100-at!
- dobj 1000: Dobj 1000-et!
- dobj 10000: Dobj 10 000-et!

### Adatok
- szabályos esély: 1/6
- cinkelt lap esélye: 0,25
- többi lap esélye: 0,15
<!-- Kitalált modell: a nehezékkel szemközti lap esélye 0,25, a többi öt lapé 0,15 (0,25 + 5 · 0,15 = 1). -->
- dobások legfeljebb: 10 000
<!-- Ennyi dobásig mehet egy sorozat (6–7. lépés). -->

## 1. Lehetetlen, biztos – vagy a kettő között?
Egy **esemény** lehet **lehetetlen** (sosem következik be), **biztos** (mindig bekövetkezik), vagy a kettő között: kisebb vagy nagyobb eséllyel lehetséges. Dobjunk egy {dodekaéder lapjai} lapú dobótesttel (**dodekaéder**)! ==Prímet vagy összetett számot dobunk nagyobb eséllyel?== Tippelj!

> megjegyzés: Kérdezd meg az osztályt: ki szerint a prím, ki szerint az összetett?

### Feliratok
- kérdés 1: Prím vagy összetett – melyik esélyesebb?
- dodekaéder felirat: 12 lap: 1-től 12-ig
- buborék 1: „A prím az esélyesebb!”
- buborék 2: „Nem hiszem!”
- lehetetlen: lehetetlen
- biztos: biztos
- kisebb esély: kisebb eséllyel
- nagyobb esély: nagyobb eséllyel
- tizenhárom: 13-at dobunk
- legfeljebb 12: 12-nél nem nagyobbat dobunk
- prímet dobunk: prímet dobunk
- összetettet dobunk: összetettet dobunk
- tipp prím: a prím
- tipp összetett: az összetett
- tipp egyforma: egyforma

### Adatok
- dodekaéder lapjai: 12

## 2. Számoljuk meg!
A prímek: {prímek} – ez {prímek száma} lap. Összetett szám {összetettek száma} lapon van. Az **1** egyik sem: csak egy osztója van. Minden lap egyforma eséllyel jön ki, ezért ==az összetett esélyesebb – de csak egy lappal, és nem biztos.== A következő dobás bármi lehet.

### Feliratok
- prím csoport: prím
- összetett csoport: összetett
- egyik sem: egyik sem
- lapszám: # lap
- esélyesebb: esélyesebb, de nem biztos!

### Adatok
- prímek: 2; 3; 5; 7; 11
- prímek száma: 5
- összetettek száma: 6

## 3. Gyakoriság és relatív gyakoriság
Peti {Peti dobásai}-szor dobott, Zsófi {Zsófi dobásai}-szer. Ki dobott több hatost? A **gyakoriság**: hányszor jött ki a hatos. A **relatív gyakoriság**: a dobások hányad része volt hatos.

**Relatív gyakoriság** = [[gyakoriság/dobások száma]]

==Eltérő dobásszámnál a relatív gyakoriságot hasonlítsd össze!==

### Feliratok
- Peti: Peti
- Zsófi: Zsófi
- dobások sor: dobások:
- gyakoriság sor: hatosok (gyakoriság):
- relatív sor: relatív gyakoriság:
- gyakoriság diagram: gyakoriság
- relatív diagram: relatív gyakoriság
- több hatos: több hatos
- relatíve több: relatíve több
- megfordul: a sorrend megfordul!
- képlet 3: relatív gyakoriság = [[gyakoriság/dobások száma]]

### Adatok
- Peti dobásai: 20
- Zsófi dobásai: 50

## 4. Melyik kocka cinkelt? – Tippelj!
Két egyforma kocka; az egyikbe belül, egy laphoz **nehezéket** ragasztottak: ez a **cinkelt** kocka. Mindkettővel {első próba} dobás, alattuk a relatív gyakoriságok. A szaggatott vonal: {szabályos esély}. ==Melyik a cinkelt?== Tippelj!

> megjegyzés: A cinkelt kocka itt kitalált modell: a nehezékkel szemközti lap esélye {cinkelt lap esélye}, a többié {többi lap esélye}.

### Feliratok
- kérdés 4: Melyik a cinkelt?
- A kocka: A kocka
- B kocka: B kocka
- tipp A: az A
- tipp B: a B
- tipp nem tudom: nem dönthető el
- szabályos jel: szabályos
- cinkelt jel: cinkelt
- nem látszott: 10 dobásból ez nem látszott!

### Adatok
- első próba: 10

## 5. Tévhit: „10 dobás elég”
„3 hatos 10-ből? Biztos cinkelt!” Nézzük meg! {sorozatok száma} osztály dob {első próba}-et a szabályos és {első próba}-et a cinkelt kockával. Egy pötty egy osztály hatosainak relatív gyakorisága. =={első próba} dobásnál a két felhő szinte fedi egymást.== Növeld a dobásszámot: mikor válnak szét?

### Feliratok
- tévhit 5: „3 hatos 10-ből? Biztos cinkelt!”
- szabályos sor: szabályos kocka
- cinkelt sor: cinkelt kocka
- tartomány: # és # között
- sorozatonként: osztályonként # dobás
- sorozat gomb: # dobás
- átfedés: átfedés
- szétvált: szétváltak
- hatos tengely: a hatos relatív gyakorisága

### Adatok
- sorozatok száma: 40
- sorozathosszak: 10; 100; 1000

## 6. Sok dobás: a görbék beállnak
A szabályos kockával egyre többet dobunk. Eleinte a hat görbe ugrál, aztán ==mind beáll az {szabályos esély} közelébe.== Pontosan {szabályos esély} viszont nem lesz: {dobások legfeljebb} dobás hatoda {hatod rész} – ez nem egész szám!

> megjegyzés: „Új sorozat”: dobj te! A szabályt középiskolában bizonyítják.

### Feliratok
- dobásszám tengely: dobások száma
- log megjegyzés: minden osztás 10-szeres
- tábla gyakoriság: gyakoriság
- tábla relatív: relatív gy.
- nem egész: nem egész!
- új sorozat: Új sorozat

### Adatok
- hatod rész: 1666 2/3

## 7. Detektív: hol a nehezék?
Egy új kocka egyik lapjára belül nehezéket ragasztottak. A nehéz lap inkább alulra kerül, így a **szemközti** lap jön ki gyakrabban (a szemközti lapok összege {szemközti összeg}). Dobj sokat, aztán ==kattints a lapra, ahol szerinted a nehezék van!==

> megjegyzés: Bizonyítani nem tudod, csak valószínűvé tenni.

### Feliratok
- kérdés 7: Hol a nehezék?
- kattints: Kattints: melyik lapon a nehezék?
- dobj előbb: Előbb dobj!
- nehezék: nehezék
- felül: felül
- alul: alul
- itt volt: itt volt a nehezék
- gyakoribb: ez jön ki gyakrabban
- új kocka: Új kocka
- még dobj: Bizonyíték? Dobj többet!

### Adatok
- szemközti összeg: 7
- detektív kezdő dobások: 100

## 8. Stratégia: hová tegyed a zsetonokat?
Dobásonként minden zseton 1 pontot ér, ha a kártyája nyer. Bence mind a {zsetonok száma} zsetont a 6-osra tette: az a leggyakoribb lap. De a **páros** gyakrabban nyer: a 2 és a 4 is jó! ==Arra tégy, aminek nagyobb a relatív gyakorisága.==

> megjegyzés: Kattints a kártyákra! A páros esélye a modellben {páros esélye}.

### Feliratok
- kártya páros: páros
- kártya hatos: 6-os
- kártya legalább 5: legalább 5
- kártya prím: prím
- zseton maradt: # zseton maradt
- bence tétje: Bence: mind a 6-osra
- nyert: nyert: #-szor
- pontok: pontok: #
- legjobb: a legjobb kártyán: # pont
- játssz: Játssz # dobást!
- zsetonok vissza: Zsetonok vissza
- kattints kártya: kattints egy kártyára: +1 zseton

### Adatok
- zsetonok száma: 10
- kör dobásai: 100
- nehezékes lap: 1
- páros esélye: 0,55

## 9. Összefoglalás
- **Lehetetlen, biztos**, vagy kisebb, ill. nagyobb eséllyel lehetséges.
- **Gyakoriság:** hányszor; **relatív gyakoriság:** hányad része.
- Kevés dobásnál a relatív gyakoriság **ugrál**.
- Sok dobásnál **beáll**, de nem pontosan.
- Stratégia: a legnagyobb relatív gyakoriságra tégy.

==Cinkelt-e a kocka? Sok dobás valószínűvé teszi – bizonyítani nem lehet.==

### Feliratok
- össz skála: lehetetlen – biztos
- össz gyakoriság: gyakoriság ≠ relatív
- össz ugrál: kevés dobás: ugrál
- össz beáll: sok dobás: beáll
- össz cinkelt: cinkelt? csak valószínű
- össz stratégia: stratégia

<!-- Tanári megjegyzések:
  - A dobások szimulációk (a gép sorsol, rögzített seedből); a vásznon „szimuláció” bélyeg. A kiírt gyakoriságok
    mindig a kirajzolt dobásokból számolódnak.
  - A 4. lépés tíz dobását úgy választottuk ki (seed), hogy a SZABÁLYOS kockán jöjjön ki három hatos, a cinkelten
    csak kettő – ez megtörténhet: az 5. lépésben (seed 204) a szabályos kockával 40 osztályból 10-nél jött ki
    legalább 3 hatos a 10 dobásból (a modell szerint ennek esélye ≈ 0,22, azaz kb. 9 osztály).
  - A cinkelt kocka kitalált modell (0,25 / 0,15). Egy valódi nehezékes kocka eltérése a nehezék tömegétől és helyétől
    függ; nem mért adat.
  - „Nem hiszem!”: a kerettanterv páros játékára utal (dodekaéder, prím – összetett); a pontos játékszabályt a tanár adja.
  - A 7. lépésben a „bizonyíték” sosem lesz bizonyítás: egy szabályos kocka is produkálhat bármilyen eredményt, csak
    nagyon kis eséllyel. A 9–10. évfolyamon (klasszikus valószínűség, nagy számok törvénye) jön a pontosítás.
  - Szemközti lapok: a szokásos dobókockán a szemközti lapok összege 7 (1–6, 2–5, 3–4).
-->
<!-- Matematikai ellenőrzés (2026-12-02, Node.js a lecke MatRand-hashével + a lecke L.checks() függvénye, amelyet a QA
  minden képnél futtat):
  - Dodekaéder 1–12: prím 2, 3, 5, 7, 11 (5 db), összetett 4, 6, 8, 9, 10, 12 (6 db), az 1 egyik sem; 5 + 6 + 1 = 12.
  - Modell: 0,25 + 5 · 0,15 = 1. Nehezék az 1-esen → a 6-os esélye 0,25. Eseménykártyák: páros (2, 4, 6) 0,15 + 0,15 + 0,25
    = 0,55; 6-os 0,25; legalább 5 (5, 6) 0,40; prím (2, 3, 5) 0,45. Szabályos kockán: 0,5; 1/6; 1/3; 0,5.
  - 10 000 : 6 = 1666 2/3 – nem egész, ezért 10 000 dobásnál egy lap relatív gyakorisága nem lehet pontosan 1/6.
  - 3. lépés (seed 38): Peti 20 dobásából 5 hatos (5/20 = 0,25), Zsófi 50 dobásából 8 hatos (8/50 = 0,16).
  - 5. lépés (seed 204), 40 osztály, a hatos relatív gyakorisága: 10 dobás – szabályos és cinkelt is 0 és 0,5
    között (átfednek); 100 dobás – 0,09–0,23 ill. 0,14–0,37 (átfednek); 1000 dobás – szétválnak (a lecke L.checks()
    ellenőrzi). P(legalább 3 hatos 10-ből) = 1 − P(0) − P(1) − P(2) ≈ 1 − 0,162 − 0,323 − 0,291 ≈ 0,22.
  - 4. lépés (seed 195): A (szabályos) 10 dobás: 2, 1, 2, 2, 0, 3 (lapok 1–6); B (cinkelt, nehezék az 1-esen):
    2, 2, 2, 1, 1, 2.
  - 6. lépés (seed 11, szabályos): 10 000 dobásból 1742, 1638, 1645, 1672, 1630, 1673 (összeg 10 000), mind ≈ 0,16–0,17.
  - 7. lépés (seed 8): a nehezék a 4-esen, a gyakoribb lap 7 − 4 = 3; 100 dobásból 15, 17, 27, 14, 13, 14.
  - 8. lépés (seed 49, 1. kör, 100 dobás): páros 58, 6-os 26, legalább 5 40, prím 39 nyerés → Bence 10 · 26 = 260 pont,
    a páros kártyán 10 · 58 = 580 pont lett volna.
-->
