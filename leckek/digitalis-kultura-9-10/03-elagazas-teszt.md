# Miért kapott mindenki kettest? – többirányú elágazás, logikai kifejezés, tesztelés
tantárgy: Digitális kultúra · évfolyam: 9–10. · témakör: 1. Algoritmizálás, formális programozási nyelv használata

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-9-10/03-elagazas-teszt.md

  A programok soronként feliratok („p1 01” = az 1. program 1. sora). A lecke ezeket a sorokat valóban lefuttatja
  (DigCode-értelmező): minden kiírt kimenet, jegy és teszteredmény a futásból jön – ha egy sort átírsz, a vásznon az
  eredmény is megváltozik. Egy sor legfeljebb 40 karakter; a sor eleji » jel egy behúzási szint (4 szóköz).
  A # jel a feliratokban: a lecke ide írja a számot (a csúszka értékét, a futás eredményét).
  A ponthatárok az Adatok között is szerepelnek (a „várt” jegy ebből számolódik): ha egy határt átírsz, írd át a
  programsorokban is – a lecke önellenőrzése szól, ha a kettő eltér.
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
- kitalált bélyeg: kitalált ponthatárok
- kód kimenet: kimenet
- szalag felirat: #. sor kiértékelése:
- pont csúszka: pontszám
- nem vizsgált felirat: ide már nem jut el
- else felirat: egyik sem igaz
- jegy felirat: # pont → jegy: #
- várt sáv felirat: várt jegy
- kapott sáv felirat: a program jegye
- osztály felirat: # kitalált dolgozat
- rossz jegy felirat: # diák kap rossz jegyet a #-ből
- jó jegy felirat: mind a # diák jó jegyet kap
- bemenet fej: bemenet
- várt fej: várt
- kapott fej: kapott
- érvénytelen felirat: érvénytelen

### Adatok
- ponthatárok: 40; 55; 70; 85
- maximális pont: 100
- tipp pontszám: 92
- dolgozatok pontszámai: 92; 47; 63; 78; 55; 34; 88; 71; 59; 42; 66; 81; 95; 50; 73; 38; 61; 85; 69; 44; 57; 77; 90; 28; 64; 83; 52; 40; 46; 75
<!-- forrás: kitalált példa – a ponthatárok nem egy valódi iskola vagy vizsga skálája; a 30 pontszám kitalált -->

## 1. Hányast kap a 92 pontos dolgozat?
A tanár programot írt a jegyekhez. A `"jegy"` függvény a pontszámból jegyet ad. Hányast kap a {tipp pontszám} pontos dolgozat? Tippelj!

**Kettest.** A program hiba nélkül lefut, csak rosszat számol: a {tipp pontszám} már az első feltételnek, a `"pont >= 40"`-nek is megfelel, és a gép ennél az ágnál marad.

### Feliratok
- tipp kérdés: Hányast kap a # pontos dolgozat?
- tipp ötös: ötöst
- tipp kettes: kettest
- tipp hiba: hibaüzenetet ad
- p1 01: def jegy(pont):
- p1 02: »if pont >= 40:
- p1 03: »»return 2
- p1 04: »elif pont >= 55:
- p1 05: »»return 3
- p1 06: »elif pont >= 70:
- p1 07: »»return 4
- p1 08: »elif pont >= 85:
- p1 09: »»return 5
- p1 10: »else:
- p1 11: »»return 1
- p1 12: print(jegy(#))

## 2. Az első igaz ág fut
Ez a **többirányú elágazás**: `"if"`, `"elif"`, `"else"`. A gép felülről sorban vizsgálja a feltételeket, és ==csak az első igaz feltétel ága fut==, a lejjebb állókat meg sem nézi. Ezért kapott kettest mindenki, aki legalább 40 pontot írt. Húzd a pontszámot!

> megjegyzés: A kétirányú elágazást a dk 5–6/03 almaválogatója mutatta; itt az ágak sorrendje az új.

### Feliratok
- cím 2: Felülről lefelé: az első igaz feltétel nyer

## 3. Javítás: a legnagyobb határ elöl
**Hibajavítás:** fordítsuk meg a sorrendet! Elöl áll a legnagyobb határ, a `"pont >= 85"`, utána a kisebbek. Így a {tipp pontszám} pont ötöst ér, és mind a 30 diák a jó jegyet kapja. Váltogasd a két sorrendet! A táblázatkezelő HA-függvénye ugyanígy működik (16. lecke).

### Feliratok
- cím 3: Ugyanazok a feltételek, más sorrendben
- növekvő gomb: növekvő sorrend (hibás)
- csökkenő gomb: csökkenő sorrend (javított)
- p3 01: def jegy(pont):
- p3 02: »if pont >= 85:
- p3 03: »»return 5
- p3 04: »elif pont >= 70:
- p3 05: »»return 4
- p3 06: »elif pont >= 55:
- p3 07: »»return 3
- p3 08: »elif pont >= 40:
- p3 09: »»return 2
- p3 10: »else:
- p3 11: »»return 1
- p3 12: print(jegy(#))

## 4. Tesztelés: öt tipikus pontszám
Egy osztálytársad is begépelte a javított programot. Kipróbáljuk: ez a **tesztelés**. Minden bemenethez előre leírjuk a várt jegyet, lefuttatjuk a programot, és összevetjük a kettőt. Öt tipikus pontszám, öt egyezés. ==Kész a program?==

### Feliratok
- cím 4: Teszttábla: várt és kapott jegy
- osztálytárs fej: az osztálytárs programja
- p4 01: def jegy(pont):
- p4 02: »if pont >= 85:
- p4 03: »»return 5
- p4 04: »elif pont >= 70:
- p4 05: »»return 4
- p4 06: »elif pont > 55:
- p4 07: »»return 3
- p4 08: »elif pont >= 40:
- p4 09: »»return 2
- p4 10: »else:
- p4 11: »»return 1

### Adatok
- tipikus tesztek: 20; 47; 62; 77; 92
<!-- forrás: a lecke választása – minden jegysávból egy, a határoktól távol -->

## 5. Tévhit: öt jó teszt, jó program?
Próbáljuk ki a **határeseteket**, minden határ két oldalát! Az 55 pont hármast érne, a program kettest ad: az osztálytárs `">"`-t gépelt `">="` helyett. ==Ez a hiba csak egyetlen pontszámnál látszik==, az öt tipikus teszt nem találhatta meg. Javítsd ki! Próbálj saját tesztet is!

### Feliratok
- cím 5: Határesetek: minden határ két oldala
- javít gomb: javítás: >= a > helyett
- visszaállít gomb: vissza az elgépelt változatra
- saját csúszka: saját teszt
- saját felirat: saját
- elgépelés felirat: > a >= helyett

### Adatok
- határ tesztek: 39; 40; 54; 55; 69; 70; 84; 85
<!-- forrás: a lecke választása – a négy ponthatár egy-egy pontszámmal alatta és rajta -->

## 6. Hogyan válasszunk tesztet?
Jó tesztsor: minden sávból egy tipikus érték, minden határ két oldala, a legkisebb és a legnagyobb pontszám. A **rossz bemenet** is teszt: a negatív vagy 100 fölötti pontszámra a javított program is csendben jegyet ad. Ezt egy érvénytelen ág fogja meg: `"if pont < 0 or pont > 100:"`.

### Feliratok
- cím 6: Hol érdemes tesztelni?
- tipikus csoport: minden sávból egy
- határ csoport: minden határ két oldala
- szélső csoport: a legkisebb és a legnagyobb
- érvénytelen csoport: rossz bemenet
- csendes felirat: csendben jegyet ad
- próba csúszka: próbapont
- próba felirat: # pont · várt: # · kapott: #

### Adatok
- szélső tesztek: 0; 100
- érvénytelen tesztek: −5; 120
<!-- forrás: a lecke választása (szélső: a pontszám tartományának két vége; érvénytelen: egy-egy érték a tartományon kívül) -->

## 7. Logikai kifejezés: and, or, not
Az érvénytelen ág feltétele **logikai kifejezés**: részfeltételek `"and"` (és), `"or"` (vagy), `"not"` (nem) művelettel. A szalagon a részeredmények látszanak. A Python a láncolt `"0 <= pont <= 100"` alakot is érti: ugyanazt jelenti, mint a `"pont >= 0 and pont <= 100"`. Húzd a pontszámot!

### Feliratok
- cím 7: Részfeltételekből egy igaz vagy hamis
- p7 01: pont = #
- p7 02: print(pont >= 0 and pont <= 100)
- p7 03: print(0 <= pont <= 100)
- p7 04: print(pont < 0 or pont > 100)
- p7 05: print(not 0 <= pont <= 100)
- érvényes tartomány felirat: itt igaz: 0 <= pont <= 100

### Adatok
- logika kezdő pont: 120

## 8. Tévhit: három if = if–elif?
Három `"if"` egymás után nem ugyanaz, mint `"if"`–`"elif"`–`"elif"`: a külön `"if"`-eket a gép mind megvizsgálja, ==így több ág is lefuthat==. A {tipp pontszám} pontra a bal program három sort ír ki, a jobb csak egyet. Húzd a pontszámot: hol egyezik a két kimenet?

### Feliratok
- cím 8: Három külön if vagy egy elágazás?
- p8a fej: három külön if
- p8b fej: if–elif–elif
- p8a 01: pont = #
- p8a 02: if pont >= 85:
- p8a 03: »print('jeles')
- p8a 04: if pont >= 70:
- p8a 05: »print('jó')
- p8a 06: if pont >= 55:
- p8a 07: »print('közepes')
- p8b 01: pont = #
- p8b 02: if pont >= 85:
- p8b 03: »print('jeles')
- p8b 04: elif pont >= 70:
- p8b 05: »print('jó')
- p8b 06: elif pont >= 55:
- p8b 07: »print('közepes')
- egyezik felirat: a két kimenet egyezik
- eltér felirat: a két kimenet eltér

## 9. Összefoglalás
A többirányú elágazásban az első igaz feltétel ága fut, ezért ==a sorrend számít==. A tesztelés négy szabálya: minden sávból egy érték, minden határ két oldala, rossz bemenet is, és a várt eredményt a futtatás előtt írd le. Rendezd a tesztkártyákat!

### Feliratok
- cím 9: Sorrend és tesztelés
- szabály sáv: minden sávból egy
- szabály határ: minden határ két oldala
- szabály rossz: rossz bemenet is
- szabály várt: a várt jegy előre
- kártya feladat: Melyik szabály szerinti teszt?

<!-- Tanári megjegyzések és források:
  Kitalált példa: a ponthatárok (40, 55, 70, 85 pont, 100 pontos dolgozat) és a 30 dolgozat pontszáma. Nem egy valódi
  iskola, vizsga vagy érettségi skálája. Az „osztálytárs elgépelt programja” is kitalált: a 6. sorban > áll a >= helyett.
  A 16-os lecke (táblázatkezelés) ugyanezekkel a határokkal mutatja a beágyazott HA sorrendhibáját.

  A lecke programjai a DigCode v1.0 értelmezővel futnak (a Python 3 egy részhalmaza, a lecke saját kódja – nem a
  valódi Python). Minden kimenetet a Python 3.14.8 is ugyanígy ad (ellenőrizve 2026-12-16-án): a növekvő sorrendű
  program a 92 pontra 2-t ír ki, a csökkenő sorrendű 5-öt; a 30 dolgozatból a hibás sorrend mellett 20 kap rossz jegyet
  (mindenki, aki legalább 55 pontot írt), a javított programmal 0, az elgépelt (> 55) programmal 1 (az 55 pontos
  dolgozat). Az öt tipikus teszt (20, 47, 62, 77, 92) az elgépelt programon is mind egyezik; a határtesztek közül csak az
  55 tér el (várt 3, kapott 2). A javított program −5-re 1-et, 120-ra 5-öt ad. A 7. lépés kifejezései 120-ra: False,
  False, True, True; 50-re: True, True, False, False. A 8. lépés: 92 pontra a három külön if három sort ír ki (jeles, jó,
  közepes), az if–elif–elif egyet (jeles); a két kimenet 70 pont alatt egyezik.

  Tesztelési szakszavak (a lecke nem nevezi meg őket): a „minden sávból egy” az ekvivalenciaosztályok, a „minden határ
  két oldala” a határérték-elemzés módszere. A „várt eredmény előre” azért fontos, mert a futás után leírt elvárás
  könnyen a program eredményéhez igazodik.

  Miben tér el a DigCode a valódi Pythontól (a lecke programjait nem érinti): csak részhalmaz (nincs tuple, szótár,
  osztály, import, try); a függvény nem érték; a kiírt hibaüzenet magyar magyarázat. A lecke a jegy() függvényt a
  teszttáblához közvetlenül hívja (DigCode.call) – ez ugyanaz, mintha a print(jegy(…)) sort minden bemenettel lefuttatnánk.

  Modell-egyszerűsítés: a folyosó-ábra a feltételvizsgálat sorrendjét mutatja (a golyó az első igaz feltételnél „esik
  ki”); a gép valójában sorokat hajt végre – a kódnézet kiemelése ugyanazt a futást követi.

  Kapcsolódó leckék: dk 5–6/03 (kétirányú elágazás, határeset, és/vagy az almaválogatóval), dk 7–8/01 (tesztelés szélső
  esetekkel, végtelen ciklus); a sorozatban: 01 (értékadás, típusok), 16 (beágyazott HA, ugyanez a sorrendhiba a
  táblázatban).

  Beszélgetésindító: hány teszt kell legalább ehhez a programhoz, ha minden szabályt betartunk? (A 8 határteszt – 39, 40,
  54, 55, 69, 70, 84, 85 – már minden sávból ad egy értéket; ehhez jön a 0, a 100 és 2 érvénytelen: legalább 12.) Mi történik, ha a pontszám 54,5 (valós szám)?
-->
