# Honnan tudja a bűvész a gondolt számodat? – betűs kifejezések, egyenlet
tantárgy: Matematika · évfolyam: 7–8. · témakör: 5. Szöveges feladatok előkészítése

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/matematika-7-8/06-gondoltam-egy-szamot.md
  Feliratban a # jel helyére a lecke számot ír (pl. „Mindig # jön ki!” → „Mindig 1 jön ki!”).
  A kifejezéseket (bűvészgép, szorzás példa …) a lecke kiszámolja, és piros sávval jelez, ha egy
  eredmény (bűvészgép eredménye, helyes érték, mérleg megoldása …) nem egyezik a számolásával.
  Ha egy példát átírsz, a panelszöveg számszavait („két sor”, „3 kocka”) is igazítsd.
-->

## Közös

### Feliratok
- tippelj: Tippelj előbb!
- a te tipped: a te tipped:
- rúd jelentése: = x, a gondolt szám
- kocka jelentése: = 1

## 1. Gondolj egy számot!
Gondolj egy számot 1 és 20 között, és engedd át a **bűvészgépen**! A gép négyszer számol vele, a végén kivonja belőle a gondolt számot. A bűvész előre tudja: ==mindig {bűvészgép eredménye} jön ki.== Próbáld ki a csúszkával több számmal! Hogyan lehetséges ez?

> megjegyzés: Előbb játsszátok el fejben, csúszka nélkül!

### Feliratok
- cím 1: A bűvészgép
- bemenet: gondolt szám
- kimenet: eredmény
- próbák: eddigi próbák:
- eredmény 1: Az eredmény: #. Próbálj más számot!
- mindig: Mindig # jön ki! Hogyan lehet ez?
- csúszka 1: a gondolt szám

### Adatok
- bűvészgép: ((x + 3) · 2 − 4) : 2 − x
- bűvészgép eredménye: 1
- gondolt szám: 7
<!-- A gép: +3, ·2, −4, :2, végül − a gondolt szám. ((x + 3) · 2 − 4) : 2 − x = (2x + 2) : 2 − x = x + 1 − x = 1.
     A lecke a kifejezésből építi fel a gép állomásait, és ellenőrzi, hogy az x kiesik-e. -->

## 2. A gondolt szám: egy rúd
Nem tudjuk, mire gondoltál, ezért legyen egy **rúd**: ez az `x`. Egy kocka 1-et ér. Kövesd a csempéket a gépben! A végén ==a rúd kiesik==, csak {bűvészgép eredménye} kocka marad. Az `x` nem egy bizonyos szám: bármit tehetsz a rúdba (csúszka), a csempék ugyanígy mozognak.

### Feliratok
- cím 2: Mi történik a gépben?
- napló: a csempékből:
- érték oszlop: ha x = #
- marad: A rúd kiesett, # kocka maradt!
- csúszka 2: mi van a rúdban? (x)

## 3. Szorzás: minden tagot!
Mennyi {szorzás példa}? ==Tippelj előbb!== A kétszerese két egyforma sor: mindkettőben egy rúd és 3 kocka. Rendezd össze őket: 2 rúd és 6 kocka. Tehát {szorzás példa} = {szorzás eredménye}: a 2-vel **minden** tagot szorozni kell. A csúszkával több sort is kérhetsz.

### Feliratok
- sorok: # sor
- összerendezve: összerendezve:
- csúszka 3: hány sor? (a szorzó)

### Adatok
- szorzás példa: 2 · (x + 3)
- szorzás eredménye: 2x + 6

## 4. Tévhit: csak az első tagot?
Sokan így számolnak: {szorzás példa} = {tévhit}. A rajz lebuktatja: ==hiányzik 3 kocka.== Ellenőrizd behelyettesítéssel! Ha `x` helyére {próbaszám} kerül, a helyes alak értéke {helyes érték}, a hibásé {hibás érték}. Egy ellenpélda elég: a két kifejezés nem egyenlő. Próbálj más számot is!

### Feliratok
- helyes: helyes
- hibás: hibás
- hiányzik: hiányzik # kocka
- behelyettesítés: Helyettesíts be:
- ellenpélda: Ellenpélda: nem egyenlők!
- különbség: A különbség mindig #.
- csúszka 4: az x értéke

### Adatok
- tévhit: 2x + 3
- próbaszám: 5
- helyes érték: 16
- hibás érték: 13
<!-- 2 · (5 + 3) = 2 · 8 = 16; 2 · 5 + 3 = 13. A különbség minden x-re 3 (= a hiányzó 3 kocka). -->

## 5. Összevonás: csak az egynemű tagok
{összevonás példa}: rúd a rúdhoz, kocka a kockához! Egy kocka és egy negatív kocka együtt 0, kioltják egymást. Marad {összevonás eredménye}. ==Csak egynemű tagokat vonhatsz össze:== `3x + 2` nem {hibás összevonás}, mert kockából nem lesz rúd. Ha `x` helyére {próbaszám 5} kerül: {próba helyes} ≠ {próba hibás}.

### Feliratok
- rendezés: rúd a rúdhoz, kocka a kockához
- kioltás: 1 és −1: együtt 0
- tévhit 5: Kockából nem lesz rúd!
- gomb keverd: Keverd össze!

### Adatok
- összevonás példa: x + 3 + 2x − 1
- összevonás eredménye: 3x + 2
- hibás összevonás: 5x
- próbaszám 5: 4
- próba helyes: 14
- próba hibás: 20
<!-- x + 2x = 3x, 3 − 1 = 2 → 3x + 2. x = 4: 3 · 4 + 2 = 14, de 5 · 4 = 20. -->

## 6. Kiemelés: egyforma sorok
Hogyan írható fel {kiemelés példa} szorzatként? Rakd a csempéket ==egyforma sorokba==! Két sorba megy: soronként 2 rúd és 3 kocka. Tehát {kiemelés példa} = {kiemelés eredménye}. Ez a **kiemelés**, a szorzás visszafelé. Húzd a csúszkát: 3 vagy 4 sorba miért nem megy?

### Feliratok
- cím 6: Rakd egyforma sorokba!
- egyforma sorok: # sor
- nem egyforma: Nem egyforma sorok – így nem megy!
- egy sor: egy sor:
- csúszka 6: hány sorba rakod?

### Adatok
- kiemelés példa: 4x + 6
- kiemelés eredménye: 2 · (2x + 3)
<!-- 2 · (2x + 3) = 4x + 6. A kiemelt szám a 4 és a 6 legnagyobb közös osztója (2); 3 sorba a 4 rúd, 4 sorba a 6 kocka nem osztható el. -->

## 7. Építs bűvészgépet!
Most te vagy a bűvész! Válassz 2–4 műveletet a gombokkal. A gép csempékkel számol, és kiírja, mi lett az `x`-ből. ==Akkor bűvészgép, ha a végén nem marad rúd:== akkor az eredmény nem függ a gondolt számtól. Tipp: a végére tegyél egy `− x` lépést!

### Feliratok
- cím 7: Építs bűvészgépet!
- üres: Válassz műveletet a gombokkal!
- ítélet jó: Bűvészgép! Mindig # jön ki.
- ítélet rossz: Nem bűvészgép: az eredmény függ x-től.
- próba: próba:
- nem osztható: Nem osztható egyenlő sorokba!
- túl sok: Ez már nem fér a gépbe!
- betelt: Legfeljebb 4 művelet fér el.
- gomb plusz: + #
- gomb szor: · #
- gomb mínusz: − #
- gomb oszt: : #
- gomb mínusz x: − x
- gomb újra: Újrakezdem

### Adatok
- minta gép: (x + 5) · 2 − x − x
- hozzáadandó: 5
- szorzó: 2
- kivonandó: 4
- osztó: 2
<!-- A minta: x → x + 5 → 2x + 10 → x + 10 → 10 (bűvészgép, mindig 10). A gombok számai az Adatokból jönnek;
     a gép csak egész csempékkel dolgozik, ezért osztani csak egyenlő sorokba rendezhető készletet lehet. -->

## 8. Visszafelé: lebontogatás
Ha az `x` nem esik ki, a bűvésznek kell az eredményed. A gép: {lebontogatás gépe}. Te ezt mondtad: {mondott eredmény}. ==Bontsd le kívülről befelé:== az utolsó műveletet vond vissza először, az ellentétével. Így a gondolt szám {kitalált szám}. Belülről kezdve nem megy – próbáld ki!

### Feliratok
- cím 8: Bontsd le kívülről befelé!
- mondtad: Az eredményed: #
- kitalálta: A gondolt szám: #
- rossz sorrend: Belülről nem megy: előbb a külső réteg!
- gomb belülről: Kezdd belülről!
- csúszka 8: a mondott eredmény
- ellenőrzés: ellenőrzés:

### Adatok
- lebontogatás gépe: (x + 4) · 3 − 5
- mondott eredmény: 28
- kitalált szám: 7
<!-- (7 + 4) · 3 − 5 = 33 − 5 = 28. Visszafelé: 28 + 5 = 33, 33 : 3 = 11, 11 − 4 = 7. -->

## 9. Mérlegelv
Ha az `x` mindkét oldalon ott van, a **mérlegelv** segít: {mérleg egyenlete}. Ha mindkét oldallal ugyanazt teszed (elveszel, felezel), az egyensúly megmarad. Vegyél le egy dobozt, aztán a golyókat, végül felezz! ==Egy doboz = {mérleg megoldása}.== Ellenőrzés: mindkét oldal {mérleg ellenőrzése}.

### Feliratok
- doboz jelentése: egy doboz = x
- golyó jelentése: egy golyó = 1
- lépések: A lépések
- billen: Billen! A két oldal már nem egyenlő.
- egy doboz: egy doboz = # golyó
- gomb doboz: − x mindkét oldalon
- gomb golyó: − # mindkét oldalon
- gomb oszd: : # mindkét oldalon
- gomb csak bal: − x csak a bal oldalon
- gomb újra 9: Újra
- tipp nincs: Ezt most nem lehet mindkét oldalon.
- tipp osztás: Előbb csak dobozok maradjanak a bal oldalon!
- tipp kész: Kész: megvan az x értéke.

### Adatok
- mérleg egyenlete: 3x + 4 = x + 10
- mérleg megoldása: 3
- mérleg ellenőrzése: 13
<!-- 3x + 4 = x + 10 → (− x) 2x + 4 = 10 → (− 4) 2x = 6 → (: 2) x = 3. Ellenőrzés: 3 · 3 + 4 = 13 = 3 + 10. -->

## 10. Összefoglaló
- **Szorzás:** a szorzó minden tagot szoroz: `a * (x + b) = a * x + a * b`.
- **Összevonás:** csak egynemű tagokat.
- **Kiemelés:** egyforma sorokba rendezés.
- **Egyenlet:** lebontogatás kívülről befelé, vagy mérlegelv.

==A betű bármilyen számot jelenthet: ez a változó.==

### Feliratok
- össz 1: Szorzás: minden tagot
- össz 2: Összevonás: csak egyneműt
- össz 3: Kiemelés: egyforma sorok
- össz 4: Egyenlet: visszafelé vagy mérleggel

<!-- Matematikai ellenőrzés (2026-12-02, Pythonnal, x = 1 … 20 minden értékére; a lecke futás közben is ellenőrzi):
     bűvészgép ((x + 3) · 2 − 4) : 2 − x = 1 minden x-re; 2 · (x + 3) = 2x + 6, x = 5: 16 és 2x + 3 = 13 (különbség mindig 3);
     x + 3 + 2x − 1 = 3x + 2, x = 4: 14 ≠ 5x = 20; 4x + 6 = 2 · (2x + 3), lnko(4; 6) = 2;
     (x + 5) · 2 − x − x = 10; (x + 4) · 3 − 5 = 28 ⇔ x = 7; 3x + 4 = x + 10 ⇔ x = 3, ellenőrzés 13 = 13. -->
<!-- kitalált példa: a gondolt számok és a gépek műveletei kitaláltak (nem valós adat). -->
