# Hogyan lehet igaz, hogy x = x + 1? – értékadás, változó, elemi adattípusok
tantárgy: Digitális kultúra · évfolyam: 9–10. · témakör: 1. Algoritmizálás, formális programozási nyelv használata

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-9-10/01-ertekadas.md

  A programok soronként feliratok („p1 01” = az 1. program 1. sora). A lecke ezeket a sorokat valóban lefuttatja
  (DigCode-értelmező): minden kiírt kimenet, változóérték és hibaüzenet a futásból jön – ha egy sort átírsz, a vásznon
  az eredmény is megváltozik. Egy sor legfeljebb 40 karakter; a sor eleji » jel a behúzás (ebben a leckében nincs).
  A # jel a feliratokban: a lecke ide írja a számot vagy a nevet (a 4. és a 7. programban a csúszka / a kattintás értékét).
  Az 1. és az 5. lépés „Tippelj!” lépés: a panel első bekezdése a kérdés, a többi csak a tipp után olvasható.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: lefuttatom
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp! Nézzük meg!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- kitalált bélyeg: kitalált példa
- kód kimenet: kimenet
- kód név fej: név
- kód típus fej: típus
- kód érték fej: érték
- kód nincs változó: még nincs változó
- kód hibás sor felirat: #. sor
- típus int: egész
- típus float: valós
- típus str: szöveg
- típus bool: logikai
- TypeError hiba: Szöveghez nem adható szám: előbb számmá kell alakítani.
- ValueError hiba: Az int() csak egész számot leíró szöveget tud egész számmá alakítani.
- NameError hiba: Ez a név még nem kapott értéket – a program nem ismeri.
- szalag felirat: #. sor kiértékelése:
- következő sor gomb: Következő sor
- végig gomb: Futtasd végig
- újra gomb: Elölről

## 1. Mit ír ki ez a program?
Matekórán az `"x = x + 1"` egyenletnek nincs megoldása. Itt viszont egy háromsoros program áll. Mit ír ki? Tippelj!

A program hiba nélkül lefut, és **6**-ot ír ki. A programban az `"="` nem azt állítja, hogy a két oldal egyenlő, hanem utasít: számold ki a jobb oldalt, és jegyezd meg az eredményt a bal oldali néven.

### Feliratok
- tipp kérdés 1: Mit ír ki ez a program?
- tipp 1 hiba: hibát – ez matekból lehetetlen
- tipp 1 új: kiírja: #
- tipp 1 régi: kiírja: #
- p1 01: x = 5
- p1 02: x = x + 1
- p1 03: print(x)
- matek cím: matekórán
- matek szöveg: egyenlet: állítás, amely igaz vagy hamis
- program cím: a programban
- program szöveg: utasítás: a gép végrehajtja

## 2. Értékadás: előbb a jobb oldal
Ez az **értékadás**. Előbb a jobb oldal értékelődik ki: `"x + 1"` → `"5 + 1"` → `"6"`. Aztán a bal oldali név, a **változó** kapja meg az eredményt – a régi érték elvész. Az egyenlőséget a `"=="` vizsgálja: az `"x == x + 1"` mindig `"False"`. Léptesd a programot soronként!

### Feliratok
- cím 2: Értékadás: előbb a jobb oldal, aztán a név
- p2 01: x = 5
- p2 02: x = x + 1
- p2 03: print(x)
- p2 04: print(x == x + 1)
- értékadás jel: =
- értékadás szöveg: értékadás: a név új értéket kap
- egyenlőség jel: ==
- egyenlőség szöveg: összehasonlítás: az eredmény True vagy False

## 3. Tévhit: csere két sorban
Cseréljük meg két változó értékét! Sokan így írják: `"a = b"`, aztán `"b = a"`. Léptesd: az `"a = b"` után a 3 már elveszett, mindkét változóban 7 lesz. A **hibajavítás**: egy segédváltozó előbb elteszi a régi értéket, és csak utána cserélünk.

### Feliratok
- cím 3: Két változó cseréje
- rossz fej: így nem jó
- jó fej: segédváltozóval
- elveszett felirat: elveszett a régi érték: #
- p3a 01: a = 3
- p3a 02: b = 7
- p3a 03: a = b
- p3a 04: b = a
- p3a 05: print(a, b)
- p3b 01: a = 3
- p3b 02: b = 7
- p3b 03: seged = a
- p3b 04: a = b
- p3b 05: b = seged
- p3b 06: print(a, b)

## 4. A típus az értékhez tartozik
Minden értéknek típusa van: **egész szám** (`"7"`), **valós szám** (`"7.0"`), **szöveg** (`"'7'"`), **logikai adat** (`"True"` vagy `"False"`). A **karakter** egyetlen jel; külön karaktertípus a Pythonban nincs, az `"'A'"` egyetlen karakterből álló szöveg. A szöveg karakterek **sorozata**. Kattints egy változóra!

### Feliratok
- cím 4: Négy érték, négy típus
- kattints felirat: Kattints egy sorra a táblában!
- p4 01: a = 7
- p4 02: b = 7.0
- p4 03: c = '7'
- p4 04: d = True
- p4 05: e = 'A'
- p4 06: print(type(#))
- p4 07: print(len(e))
- karakter cím: karakter?
- karakter szöveg: Az 'A' egyetlen karakterből álló szöveg: len(e) → #

## 5. Mi lesz, ha szövegeket adunk össze?
Az idézőjel szöveget jelöl. Mit ír ki ez a kétsoros program? Tippelj!

A `"'5' + '3'"` eredménye `"53"`: szövegre a `"+"` összefűzés, a `"*"` ismétlés. A `"'5'"` szöveg, az `"5"` egész szám – a gép nem találgat, mire gondoltunk: a típus dönt arról, mit jelent a művelet.

### Feliratok
- tipp kérdés 5: Mit ír ki ez a program?
- tipp 5 szám: # és #
- tipp 5 szöveg: # és #
- tipp 5 hiba: hibaüzenetet
- p5a 01: print('5' + '3')
- p5a 02: print('2' * 3)
- p5b 01: print(5 + 3)
- p5b 02: print(2 * 3)
- szöveges fej: szövegekkel
- számos fej: számokkal
- összefűzés felirat: szöveg + szöveg: összefűzés
- ismétlés felirat: szöveg * egész: ismétlés

## 6. Beolvasás: amit begépelsz, az szöveg
Az `"input()"` beolvassa, amit a felhasználó begépel, és mindig szöveget ad – akkor is, ha számot gépelt. Szöveghez nem adható szám: `"TypeError"`. A javítás az `"int(input())"`, amely egész számmá alakít. A `"15.5"` vagy a `"tizenöt"` viszont nem egész: `"ValueError"`. Próbáld ki mindhárom bemenetet!

### Feliratok
- cím 6: Mit ad az input()?
- bemenet felirat: begépelt szöveg:
- bemenet 1: 15
- bemenet 2: 15.5
- bemenet 3: tizenöt
- p6a fej: átalakítás nélkül
- p6b fej: átalakítással
- p6a 01: kor = input()
- p6a 02: print(kor + 1)
- p6b 01: kor = int(input())
- p6b 02: print(kor + 1)

## 7. Háromféle osztás
A `"/"` mindig **valós** számot ad: `"7 / 2"` → `"3.5"`, és a `"8 / 2"` → `"4.0"` is valós. A `"//"` megmondja, hány teljes csoport lesz, a `"%"` pedig a maradékot. A változótábla mutatja a típusokat. Húzd a csúszkákat!

### Feliratok
- cím 7: Három osztásjel, három eredmény
- osztandó csúszka: osztandó (a)
- osztó csúszka: osztó (b)
- p7 01: a = #
- p7 02: b = #
- p7 03: hanyados = a / b
- p7 04: egesz = a // b
- p7 05: maradek = a % b
- csoport felirat: # teljes csoport
- maradék felirat: # maradék
- egész értékű felirat: egész értékű, mégis valós

### Adatok
- kezdő osztandó: 7
- kezdő osztó: 2

<!-- forrás: a lecke beállítása (a terv 01-es briefje: osztandó 1–20) -->

## 8. A program pontosan azt teszi, amit leírtunk
Ez a négysoros program kiszámolja, mennyi zsebpénz gyűlik össze. A gép a sorokat egymás után, egyenként hajtja végre – ez a **szekvencia**. A nyomkövetési tábla minden sor után megmutatja a változókat. Cseréld fel a 2. és a 3. sort: a `"hetek"` még nem kapott értéket – `"NameError"`.

### Feliratok
- cím 8: Sorról sorra: nyomkövetés
- nyomkövetés fej: nyomkövetési tábla
- sor fej: sor
- bemenetek felirat: bemenet:
- sorrend gomb: Sorrend csere
- eredeti gomb: Eredeti sorrend
- p8 01: heti = int(input())
- p8 02: hetek = int(input())
- p8 03: osszeg = heti * hetek
- p8 04: print('Összesen:', osszeg, 'Ft')

### Adatok
- zsebpénz bemenet: 2500; 6

<!-- forrás: kitalált példa (heti 2500 Ft, 6 hét) -->

## 9. Összefoglalás
A változó egy név, amely egy értéket tárol. Az értékadás előbb kiszámolja a jobb oldalt, aztán a név megkapja az eredményt. A típus az értékhez tartozik: egész, valós, szöveg, logikai. A beolvasott adat mindig szöveg – számolás előtt át kell alakítani.

### Feliratok
- cím 9: Három szabály
- szabály 1 cím: jobbról balra
- szabály 1 szöveg: Előbb a jobb oldal értéke, aztán a név kapja meg.
- szabály 2 cím: a típus az értéké
- szabály 2 szöveg: 7 egész szám, '7' szöveg: más érték, más típus.
- szabály 3 cím: a bemenet szöveg
- szabály 3 szöveg: int(input()) – előbb átalakítjuk, aztán számolunk.

<!-- Tanári megjegyzések és források:
  A lecke programjai a DigCode v1.0 értelmezővel futnak (a Python 3 egy részhalmaza, a lecke saját kódja – nem a
  valódi Python). Minden kimenetet a Python 3.14.8 is ugyanígy ad (ellenőrizve 2026-12-16-án): x = x + 1 → 6;
  x == x + 1 → False; a rossz csere 7 7, a segédváltozós 7 3; '5' + '3' → 53; '2' * 3 → 222; 5 + 3 → 8; 2 * 3 → 6;
  type(7) → <class 'int'>, type(7.0) → <class 'float'>, type('7') → <class 'str'>, type(True) → <class 'bool'>;
  len('A') → 1; input() + 1 → TypeError; int('15.5') és int('tizenöt') → ValueError; 7 / 2 → 3.5; 8 / 2 → 4.0;
  7 // 2 → 3; 7 % 2 → 1; -7 // 2 → -4; -7 % 3 → 2; int('5') + int('3') → 8; a felcserélt zsebpénz-program → NameError.

  Miben tér el a DigCode a valódi Pythontól (a lecke programjait nem érinti):
  - csak részhalmaz: nincs tuple, szótár, halmaz, osztály, f-szöveg, import, try; ezekre „nem támogatott” jelzést ad;
  - a függvény nem érték (nem adható át paraméterként); a kis egészek és szövegek gyorsítótárát nem utánozza;
  - a kiírt hibaüzenet magyar magyarázat; a hibanév (TypeError, ValueError, NameError) a valódi Pythoné;
  - a valós számok összegzésére a sum() „nem támogatott” (a Python 3.12-től más összeadási módszert használ).

  Modell-egyszerűsítések: a változótábla a nevet és az értéket mutatja; hogy a név valójában egy objektumra mutat
  (és a lista megosztható), az a 04-es lecke témája. A „karakter” típus: a Pythonban nincs külön karaktertípus,
  egyetlen karakterből álló szöveg áll helyette – a lecke ezt kimondja. Az int(input()) a szóközt a szám körül elfogadja
  („ 15 ” → 15), a tizedesvesszőt („15,5”) nem.

  Kitalált példa: a zsebpénz-program bemenete (2500 Ft, 6 hét).

  Kapcsolódó leckék: dk 5–6/04 (változó mint doboz), dk 7–8/03 (függvény, magyar kulcsszavas kódnézet); a
  sorozatban: 02 (valós számok kerekítése), 03 (elágazás, függvény), 04 (lista és hivatkozás).

  Beszélgetésindító: miért nem írhatjuk fordítva, hogy 5 = x? (A bal oldalon név áll, nem érték.) Mit ír ki a
  print('3' * 3)? És a print(3 * 3)?
-->
