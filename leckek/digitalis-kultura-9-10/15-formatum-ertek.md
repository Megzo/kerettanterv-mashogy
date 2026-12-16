# Miért nem 100 % a százalékok összege? – érték és formátum, dátum, diagram
tantárgy: Digitális kultúra · évfolyam: 9–10. · témakör: 9. Táblázatkezelés

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-9-10/15-formatum-ertek.md

  A „Tippelj!” lépésben (1.) a panel első bekezdése a kérdés; a második elmosódva látszik, és csak a tipp után
  válik olvashatóvá.
  A „… képlet” kulcsú feliratok a táblázat valódi képletei: a lecke ezekből számol, és ellenőrzi őket (L.checks).
  A képletekben pontosvessző választja el a paramétereket – mint a magyar nyelvű táblázatkezelőkben.
  Minden kiírt szám (arány, összeg, napok száma, százalék) a lecke táblázatmodelljének számolása az „Adatok” alatti
  értékekből. Az 1–2. lépés története feltételezi, hogy a három arány egyaránt 33 %-nak látszik; az 5. lépésé, hogy a
  soronkénti összegek látszó összege eltér a SZUM-tól – az önellenőrzés jelzi, ha egy javított adat ezt elrontja.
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
- sematikus bélyeg: szemléltetés
- röntgen gomb: röntgen be / ki
- röntgen felirat: röntgen: a tárolt érték
- kézi összeg felirat: a látszó számok összege
- SZUM felirat: a SZUM a tárolt értékekből
- összesen felirat: összesen
- igaz érték: IGAZ
- hamis érték: HAMIS
- érték hiba: #ÉRTÉK!
- úti cél fejléc: úti cél
- szavazat fejléc: szavazat
- arány fejléc: arány
- úti cél 1: Tihany
- úti cél 2: Eger
- úti cél 3: Pécs
- C2 képlet: =B2/$B$5
- B5 képlet: =SZUM(B2:B4)
- C5 képlet: =SZUM(C2:C4)
- oszlop gomb: oszlopdiagram
- kör gomb: kördiagram

## 1. Tippelj! Hová lett 1 %?
Az osztály kirándulási célt választott, a szavazatok egyenlően oszlanak meg. Három cella 33 %-ot mutat, az összegük 100 %-ot. Hogyan?

==A cellákban 0,333… áll, a 33 % csak a megjelenítése.== A SZUM a tárolt értékeket adja össze (100 %), te kézzel a látszókat.

### Feliratok
- tipp kérdés: Hogyan lehet 33 % + 33 % + 33 % = 100 %?
- hiba tipp: elszámolta a program
- tárolt tipp: nem pontosan 33 % van a cellákban
- képlet tipp: rossz az összegképlet

## 2. Röntgen: formátum ≠ érték
A **számformátum** csak azt dönti el, hogyan látszik a szám – a cella értékét nem változtatja. A **százalékformátum** a százszorosát mutatja, %-jellel: a 0,25 és a 25 % ugyanaz az érték. Húzd a tizedesjegyek számát! ==A látszó összeg közelít, a SZUM végig 100 %.==

> megjegyzés: A 0,1 + 0,2 tárolási hibája (2. lecke) más jelenség.

### Feliratok
- tizedes csúszka: tizedesjegyek (arány)
- százalék példa: 0,25 = 25 %: ugyanaz az érték
- kerekített jel felirat: a látszó szám kerekített

## 3. Egy szám, ötféle ruha
Ugyanaz a tárolt szám ötféle formátumban. A **pénznemformátum** pénznemjelet ad hozzá, a **dátum- és időformátum** naptári napként olvassa. ==A formátum a szemüveg, nem a szám:== a röntgen ugyanazt mutatja.

> megjegyzés: A te programodban a nevek és a jelek kicsit eltérhetnek.

### Feliratok
- formátum fejléc: formátum
- megjelenítés fejléc: megjelenítés
- általános formátum: általános
- szám formátum: szám, 2 tizedes
- pénznem formátum: pénznem
- százalék formátum: százalék
- dátum formátum: dátum
- pénznem jel: Ft
- formátumok felirat: ugyanaz a szám minden formátumban

## 4. A dátum is szám
Miért vonható ki két dátum egymásból? Mert ==a dátum a cellában egy sorszám: hányadik nap egy rögzített kezdőnap óta.== A különbség így napok száma, a dátum + 10 000 pedig egy újabb dátum. Állítsd be a születésnapod: hány napos vagy, és mikor leszel 10 000 napos?

> megjegyzés: A kezdőnap programonként eltérhet; a lecke sorszámai modell.

### Feliratok
- születésnap fejléc: születésnap
- mai nap fejléc: mai nap (példa)
- napok fejléc: eltelt napok
- tízezer fejléc: 10 000. nap
- dátum minta: =DÁTUM(#;#;#)
- C2 dátum képlet: =B2-A2
- D2 dátum képlet: =A2+10000
- születésnap csúszka: születésnap
- napos felirat: # napos vagy
- tízezer felirat: 10 000 napos: #

## 5. Tévhit: egész forintra kerekítettem?
*Tévhit:* „Egész forintra állítottam a formátumot, tehát kerekítettem.” A sorok egész forintot mutatnak, de a SZUM a tárolt tizedesekkel számol – ezért nem egyezik a látszó számok összegével. ==Kerekíteni a KEREKÍTÉS függvény kerekít.== Melyik a jó? A feladat dönti el: egy számlán a kiírt soronkénti összegek adódnak össze.

### Feliratok
- termék fejléc: termék
- egységár fejléc: egységár (Ft/kg)
- tömeg fejléc: tömeg (kg)
- fizetendő fejléc: fizetendő
- tétel 1: trappista sajt
- tétel 2: sonka
- tétel 3: szalámi
- D2 képlet: =B2*C2
- D2 kerekítő képlet: =KEREKÍTÉS(B2*C2;0)
- D5 képlet: =SZUM(D2:D4)
- kerekítés gomb: KEREKÍTÉS beszúrása
- kerekítés nélkül gomb: KEREKÍTÉS nélkül
- eltérés felirat: # Ft eltérés
- egyezik felirat: egyezik
- tévhit kérdés 5: Egész forintra állítva kerekítettem?
- tévhit válasz 5: Nem: csak a látszat – a KEREKÍTÉS kerekít

## 6. Szám, szöveg, logikai
Egy cella háromféle értéket tárolhat: **számot**, **szöveget** vagy **logikai** értéket (IGAZ, HAMIS). Az igazítás elárulja: a szám jobbra, a szöveg balra áll. ==A „12 db” szöveg, nem szám: nem lehet vele számolni.== Az `"=A2>=10"` eredménye logikai érték. Javítsd!

> megjegyzés: A szövegként tárolt szám rendezését a 7–8. évfolyam 12. leckéje mutatja.

### Feliratok
- tartalom fejléc: tartalom
- A2 tartalom: 12
- kétszerese fejléc: kétszerese
- A3 szöveg: 12 db
- A3 javítva: 12
- A4 képlet: =A2>=10
- B2 képlet: =A2*2
- javít gomb: „12 db” helyett 12
- visszaállít gomb: vissza: „12 db”
- szám típus: szám: jobbra igazodik
- szöveg típus: szöveg: balra igazodik
- logikai típus: logikai érték
- érték hiba magyarázat: szöveggel nem lehet szorozni

## 7. Egy adatsor, három diagram
Egy adatsorból többféle **diagramtípus** készülhet. Az oszlop mennyiségeket hasonlít össze, a vonal változást mutat egy sorrend mentén, a kör egy egész részeit. A **diagram-összetevők**: cím, tengely, jelmagyarázat, adatfelirat. ==A kerekített adatfeliratok összege itt sem 100 %== – a szeletek mégis pontosan egy kört adnak. Váltogasd!

### Feliratok
- közlekedés fejléc: hogyan jössz?
- fő fejléc: fő
- közlekedés 1: gyalog
- közlekedés 2: kerékpár
- közlekedés 3: busz
- közlekedés 4: autó
- arány 7 képlet: =B2/$B$6
- összes 7 képlet: =SZUM(B2:B5)
- vonal gomb: vonaldiagram
- diagram cím 7: Hogyan jössz iskolába?
- fő tengely: fő
- cím összetevő: cím
- tengely összetevő: tengely
- adatfelirat összetevő: adatfelirat
- jelmagyarázat összetevő: jelmagyarázat
- vonal figyelmeztetés: a vonal változást sugall – itt nincs sorrend
- feliratösszeg felirat: a feliratok összege: #

## 8. Megtévesztő kördiagram
A kérdőíven több sport is jelölhető. A válaszok aránya mindig a létszámhoz mérve számít, ezért a százalékok összege jóval több 100 %-nál – egy diák több sorban is szerepel. ==A kördiagram mégis 100 %-ra osztja szét: a feliratok és a szeletek nem egyeznek.== Ide oszlopdiagram kell. Váltogasd!

> megjegyzés: Levágott tengely, középértékek: matematika 9–10., 14. lecke.

### Feliratok
- sport fejléc: sport (több is lehet)
- sport 1: foci
- sport 2: úszás
- sport 3: kosárlabda
- sport 4: futás
- sport 5: egyik sem
- létszám felirat: létszám
- válaszok felirat: válaszok
- arány 8 képlet: =B2/$B$8
- válaszok 8 képlet: =SZUM(B2:B6)
- arányösszeg 8 képlet: =SZUM(C2:C6)
- diagram cím 8: Milyen sportot űzöl?
- szelet felirat: # felirat, a kör #-a
- százalékösszeg felirat: a százalékok összege: #
- tévhit kérdés 8: Minden adatsorhoz jó a kördiagram?
- tévhit válasz 8: Nem: csak egy egész részeihez

## 9. Összefoglaló: érték és megjelenítés
A cellának két rétege van: a **tárolt érték**, amellyel a képletek számolnak, és a megjelenítés, amelyet a formátum ad. ==Amit látsz, az a formátum; amivel számolsz, az az érték.== A négy szabály a képen.

> megjegyzés: Feladat: keressetek egy újságcikket, amelynek százalékai nem 100 %-ot adnak ki – miért?

### Feliratok
- érték réteg: tárolt érték
- megjelenítés réteg: megjelenítés
- szabály 1: a formátum nem változtat az értéken
- szabály 2: a dátum egy sorszám
- szabály 3: kerekíteni KEREKÍTÉS-sel
- szabály 4: kördiagram csak egy egész részeire
- összefoglaló cím: amit látsz ≠ amivel számolsz

### Adatok
<!-- forrás (az alábbiakra): kitalált példa – a szavazatok, a csemegepult árai és tömegei, a közlekedési és a sport-
     kérdőív válaszai kitaláltak; a mai nap és a születésnapok szemléltető dátumok. A formázott szám egy tetszőleges
     tárolt érték: egész része dátumként éppen a „mai nap (példa)”. -->
- szavazatok: 8; 8; 8
- formázott szám: 46372,375
- mai nap: 2026. december 16.
- példa születésnap: 2011. március 15.
- legkorábbi születésnap: 2009. szeptember 1.
- legkésőbbi születésnap: 2012. augusztus 31.
- egységárak: 3290; 4490; 6990 Ft/kg
- tömegek: 0,26; 0,16; 0,06 kg
- közlekedés: 9; 5; 11; 5
- sport válaszok: 12; 9; 8; 7; 6
- kérdőív létszám: 30


<!--
  Tanári megjegyzések és források:
  - Minden adat kitalált példa (a „kitalált adatok” bélyeg jelzi): a szavazás, a csemegepult számlája, a két kérdőív.
    A helynevek csak úti célok, a termékek általános nevek.
  - A táblázatrács SEMATIKUS: betűs oszlopfej, számozott sor, szerkesztőléc – nem egy valódi program képernyője. A
    formátum beállítását (menük, párbeszédablakok) a tanár a saját programjában mutassa meg. A „röntgen” a lecke
    szemléltető eszköze (nincs ilyen gomb a programokban); a cellában tárolt értéket legfeljebb 15 értékes jeggyel
    mutatja.
  - MODELL (a lecke táblázatmodellje, DigSheet v1.2): a formátum a megjelenítést kerekíti (a feleket nullától el), a
    számolás a teljes tárolt értékkel megy. A KEREKÍTÉS(szám; jegyek) a feleket nullától el kerekíti. A függvénynevek
    (SZUM, KEREKÍTÉS, DÁTUM) és a #ÉRTÉK! hibaérték a magyar nyelvű táblázatkezelők közös nevei (a #ÉRTÉK! magyar
    súgóban ellenőrizve: 2026-12-08, szerződés 28. fejezet). Más programban (angol felületen) a nevek eltérnek, az
    elválasztó vessző is lehet.
  - A modell „általános” formátuma 10 000 fölött ezres tagolással írja a számot; a programok általános formátuma
    jellemzően tagolás nélkül. A modell a logikai értéket középre igazítja; ez programonként eltér, ezért a panel csak a
    szám és a szöveg igazításáról beszél.
  - DÁTUM MINT SZÁM (modell): a lecke dátumrendszere a napokat 1899. 12. 30. óta számolja; 1900. március 1-jétől ez
    egyezik a terjedt táblázatkezelők alapértelmezett (1900-as) dátumrendszerével (a modul gazdája Pythonnal
    ellenőrizte; ez a lecke is: date(2026, 12, 16) − date(1899, 12, 30) = 46 372 nap). A kezdőnap programonként és
    beállításonként eltérhet, egy valódi program korai dátumainál furcsaságok is vannak (az 1900. év kezelése) – a
    lecke ezt szándékosan nem tanítja, és konkrét sorszámot sem állít egy programról. Az időpont (a sorszám tört része)
    a modellben nem jelenik meg; az időformátumot a lecke nem tanítja.
  - A tárolt érték 15 értékes jegyre kerekítve látszik (0,333333333333333). Hogy egy valódi program a lebegőpontos
    hibát (0,1 + 0,2) hogyan mutatja, arról a lecke nem állít semmit (2. lecke: más jelenség).
  - Az 5. lépés kérdésére („soronként kerekíteni vagy a végén?”) nincs egyetlen jó válasz: a feladat dönti el. A lecke
    jogszabályt (számlázási szabályt, készpénzes kerekítést) nem idéz.
  - A 7. lépés vonaldiagramja szándékosan rossz választás (a kategóriák között nincs sorrend); a 8. lépés
    kördiagramja is (átfedő kategóriák: egy diák több választ is adhatott).
  - Kapcsolódás: cellahivatkozás és $ a 7–8. évfolyam 11., rendezés és DARABTELI a 12., szimuláció a 13. leckéjében;
    keresőfüggvény és feltételes statisztika a 9–10. évfolyam 16. leckéjében; lebegőpontos szám a 2. leckében;
    diagramok, levágott tengely, középértékek: matematika 9–10/14.
-->
