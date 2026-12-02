# Mikor áll újra szemben a két jel? – prímtényezős felbontás, lnko, lkkt
tantárgy: Matematika · évfolyam: 7–8. · témakör: 3. Számelméleti ismeretek, hatvány, négyzetgyök

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/matematika-7-8/03-fogaskerekek.md
  Feliratban a # jel helyére a lecke számot ír (pl. „# fog” → „12 fog”); a lecke a névelőt is
  igazítja („a 12”, „az 5”).
  Az eredményeket (lkkt, lnko, fordulatok, prímek száma, prímtényezők, egyszerűsített tört, összeg) a
  lecke maga számolja, és piros sávval jelez, ha a .md-ben írt érték nem egyezik a számolásával.
  Az lnko és az lkkt jelölése tankönyvenként eltér (lnko(12; 18), (12; 18), [12; 18]): a vásznon az
  „lnko sablon” és az „lkkt sablon” felirat állítja be, a panelszövegben kézzel írd át.
-->

## Közös

### Feliratok
- tippelj: Tippelj előbb!
- lnko sablon: lnko(#; #)
- lkkt sablon: lkkt(#; #)
- fog sablon: # fog
- megtett fogak: megtett fogak: #
- újra szemben: újra szemben!
- fordulat sablon: # : # = # fordulat
- rúdjai: a # rúdjai

## 1. Két fogaskerék
Két fogaskerék kapaszkodik egymásba: az egyiknek {kis kerék fogai}, a másiknak {nagy kerék fogai} foga van. A piros fog most a kék fogközben ül. ==Tippelj előbb!== Hány fognyit kell forgatni, hogy a piros fog újra a kék fogközbe érjen?

> megjegyzés: Szavazzatok, mielőtt bárki megnyomja a gombot!

### Feliratok
- kérdés 1: Mikor áll újra szemben a két jel?
- tipp gomb: # fog
- jelek: a piros fog a kék fogközben
- a tipped: a te tipped: # fog
- jó tipp: jó tipp!
- rossz tipp: nem talált

### Adatok
- kis kerék fogai: 12
- nagy kerék fogai: 18
- találkozás fogszáma: 36
- kis kerék fordulatai: 3
- nagy kerék fordulatai: 2
<!-- 12 = 2² · 3, 18 = 2 · 3² → lkkt(12; 18) = 2² · 3² = 36; 36 : 12 = 3, 36 : 18 = 2 fordulat.
     A tippgombok: a nagyobb fogszám (18), az lkkt (36) és a szorzat (216) – a lecke számolja őket. -->

## 2. Számoljuk a fogakat!
Minden fogváltáskor mindkét keréken pontosan egy fog halad el. A piros jel a {kis kerék fogai} **többszöröseinél** ér vissza, a kék a {nagy kerék fogai} többszöröseinél. ==Együtt először a legkisebb közös többszörösnél állnak szemben:== {találkozás fogszáma} fog után.

> megjegyzés: Állíts be más fogszámokat! Mikor kell nagyon sokat várni?

### Feliratok
- kérdés 2: Közös többszörös a fogszámlálón
- egyik csúszka: a piros kerék fogai
- másik csúszka: a kék kerék fogai
- forgasd gomb: Forgasd újra!
- piros sor: a piros jel: a # többszörösei
- kék sor: a kék jel: a # többszörösei

## 3. Eratoszthenész szitája
Melyik szám **prím**? Amelyiknek pontosan két osztója van: az 1 és önmaga. A szita sorra kihúzza a 2, a 3, az 5 és a 7 többszöröseit – ezek **összetett** számok. ==100-ig {prímek száma 100-ig} prím marad.== Az 1 nem prím: csak egy osztója van.

> megjegyzés: Kattints egy számra! Melyik prím húzta ki először?

### Feliratok
- kérdés 3: Melyik szám prím 100-ig?
- többszörösei: a # többszörösei
- prím maradt: 100-ig # prím maradt
- az 1: 1: nem prím – egy osztója van
- elég: 11 · 11 = 121 > 100: kész!
- kattints: Kattints egy számra!
- prím jel: #: prím
- összetett jel: #: összetett
- egy jel: 1: se nem prím, se nem összetett

### Adatok
- prímek száma 100-ig: 25
<!-- A prímek 100-ig: 2; 3; 5; 7; 11; 13; 17; 19; 23; 29; 31; 37; 41; 43; 47; 53; 59; 61; 67; 71; 73; 79; 83;
     89; 97 – 25 darab. Elég a 7-ig szitálni: minden 100-nál nem nagyobb összetett számnak van 10-nél kisebb
     prímosztója (különben legalább 11 · 11 = 121 lenne). A „100-ig” a 10 × 10-es rács mérete (kódban). -->

## 4. Prímtényezős felbontás
Oszd el a számot a legkisebb prímmel, amivel lehet, és folytasd, amíg 1 nem marad! A vonaltól jobbra a **prímtényezők** állnak: mindegyik egy színes rúd. ==Az egyforma rudakat hatvánnyal írjuk.==

képlet: 360 = 2^3 * 3^2 * 5

> megjegyzés: Húzd a csúszkát! Melyik szám ad egyetlen rudat?

### Feliratok
- kérdés 4: Bontsd fel prímek szorzatára!
- szám csúszka: a felbontott szám
- prímtényezők felirat: prímtényezők
- egyetlen rúd: prím: egyetlen rúd
- hatványalap: hatványalap
- kitevő: kitevő

### Adatok
- felbontott szám: 360
- a felbontott szám prímtényezői: 2; 2; 2; 3; 3; 5
<!-- 360 : 2 = 180, 180 : 2 = 90, 90 : 2 = 45, 45 : 3 = 15, 15 : 3 = 5, 5 : 5 = 1 → 360 = 2³ · 3² · 5.
     A „képlet:” sor a 360-ra vonatkozik – ha a felbontott számot átírod, azt és a prímtényezők listáját is
     írd át (a lecke összeveti). A színek: 2 cinóber, 3 kékeszöld, 5 okker, 7 szürke, a többi prím papírszínű;
     minden rúdon rajta a szám is. -->

## 5. Közös rudak a halmazábrán
Tedd a két szám rúdjait egy **halmazábrára**! Az egyforma párok a metszetbe kerülnek. ==A metszet szorzata a legnagyobb közös osztó, az egész ábráé a legkisebb közös többszörös.== Az lnko csak a közös rudakat veszi, az lkkt mindet – a közöseket egyszer.

> megjegyzés: Próbálj ki két prímet is!

### Feliratok
- kérdés 5: Mi közös a két szám rúdjaiban?
- első csúszka: az első szám
- második csúszka: a második szám
- metszet felirat: közös rudak
- nincs közös: nincs közös rúd: az lnko 1

### Adatok
- második szám: 84
- a második szám prímtényezői: 2; 2; 3; 7
- a két szám lnko-ja: 12
- a két szám lkkt-je: 2520
<!-- 360 = 2³ · 3² · 5, 84 = 2² · 3 · 7 → közös: 2² · 3 = 12; minden rúd, a közös egyszer: 2³ · 3² · 5 · 7 = 2520.
     Ellenőrzés: 12 · 2520 = 30 240 = 360 · 84. -->

## 6. Tévhit: az lkkt a szorzat?
Sokan a szorzatra tippelnek: {kis kerék fogai} · {nagy kerék fogai} = {fogszámok szorzata}. A jelek ekkor is szemben állnak, de ez már a {találkozások a szorzatig}. találkozás! A szorzat a közös rudakat **kétszer** veszi. ==Ezért `a * b = lnko * lkkt`.== A szorzat csak akkor a legkisebb, ha nincs közös rúd.

> megjegyzés: Keress két fogszámot, amelyeknél a szorzat a legkisebb!

### Feliratok
- kérdés 6: Az lkkt a két szám szorzata?
- tévhit cím: tévhit
- nem a legkisebb: közös, de nem a legkisebb!
- szorzat a legkisebb: itt a szorzat a legkisebb
- kétszer: kétszer vett rudak
- első találkozás: első találkozás
- hányadik: a #. találkozás

### Adatok
- fogszámok szorzata: 216
- találkozások a szorzatig: 6
<!-- 12 · 18 = 216 = 6 · 36: a 216. fognál a jelek hatodszor állnak szemben (36, 72, 108, 144, 180, 216).
     A lecke a szorzatot és a találkozások számát a két fogszámból számolja, és összeveti. -->

## 7. Egyszerűsítés lnko-val
Egyszerűsítsd a {egyszerűsítendő tört} törtet! Bontsd rudakra a számlálót és a nevezőt. Az egyforma párok kiesnek – ==együtt éppen az lnko-val osztunk:== {a tört lnko-ja}. Ami marad, {egyszerűsített tört}, tovább nem egyszerűsíthető: nincs több közös rúd.

> megjegyzés: Állíts be két különböző prímet: mi esik ki?

### Feliratok
- kérdés 7: Egyszerűsítsünk prímrudakkal!
- számláló csúszka: a számláló
- nevező csúszka: a nevező
- nem egyszerűsíthető: nincs közös rúd: nem egyszerűsíthető

### Adatok
- egyszerűsítendő tört: 84/126
- a tört lnko-ja: 42
- egyszerűsített tört: 2/3
<!-- 84 = 2² · 3 · 7, 126 = 2 · 3² · 7 → közös: 2 · 3 · 7 = 42; 84 : 42 = 2, 126 : 42 = 3 → 2/3. -->

## 8. Közös nevező lkkt-vel
Add össze: {első tört} + {második tört}! A közös nevezőben mindkét nevező minden rúdjának benne kell lennie: ez a legkisebb közös többszörös, {közös nevező}. Mindkét törtet a hiányzó rudakkal **bővítjük**. ==Az összeg: {összeg}.==

> megjegyzés: A két nevező szorzata is jó közös nevező – csak nagyobb számokkal kell számolni.

### Feliratok
- kérdés 8: Közös nevező prímrudakkal
- hiányzó rúd: hiányzó rúd

### Adatok
- első tört: 5/12
- második tört: 7/18
- közös nevező: 36
- összeg: 29/36
<!-- lkkt(12; 18) = 36; 5/12 = 15/36 (bővítés 3-mal), 7/18 = 14/36 (bővítés 2-vel); 15/36 + 14/36 = 29/36,
     és 29 prím, így tovább nem egyszerűsíthető. -->

## 9. Összefoglalás
- **Prím:** két osztója van; az 1 nem prím.
- **Felbontás:** prímrudak, hatvánnyal.
- **lnko:** a közös rudak szorzata.
- **lkkt:** minden rúd, a közös egyszer.
- A kerekek az lkkt-nél állnak szemben.

==Állítsd be a fogszámokat!==

### Feliratok
- kérdés 9: Fogaskerék, rudak, halmazábra
- általános szabály: lnko(a; b) · lkkt(a; b) = a · b

<!-- kitalált példa: a fogszámok (12, 18), a 360 és a 84, a 84/126 és az 5/12 + 7/18 didaktikai példák. -->

<!-- Tanári megjegyzések:
  - A kerettanterv szavai: prímszám, összetett szám, prímtényezős felbontás, legnagyobb közös osztó,
    legkisebb közös többszörös, hatvány, hatványalap, hatványkitevő. A vásznon „kitevő” áll (rövidebb).
  - A prímtényezős felbontást a lecke a „vonalas” (osztólétra) módszerrel mutatja, nem faként: a fát az
    5–6. évfolyam leckéje (matematika-5-6/03-oszthatosag) már bemutatta.
  - A fogaskerék rajza egyszerűsített (trapéz alakú fogak, nem evolvens profil); a fogszám és a forgás
    pontos: n fogváltás után a piros kerék n/a, a kék n/b fordulatot tesz.
  - A „szita” a kerettanterv „Eratoszthenészi szita” tevékenysége; Eratoszthenész (Kr. e. 3. század)
    nevét a hagyomány köti a módszerhez.
  - Tévhitek, amelyekre a lecke ellenpéldát mutat: az lkkt a szorzat (6. lépés: a 216 a 6. találkozás);
    az lnko és az lkkt „ugyanaz, csak más irányban” (5. lépés: metszet ↔ az egész ábra); az 1 prím (3. lépés).
-->

<!-- Matematikai ellenőrzés: lkkt(12; 18) = 36, lnko = 6, 36 : 12 = 3, 36 : 18 = 2, 12 · 18 = 216 = 6 · 36;
     prímek 100-ig: 25; 360 = 2³ · 3² · 5; 84 = 2² · 3 · 7; lnko(360; 84) = 12, lkkt = 2520, 12 · 2520 = 360 · 84;
     84/126: lnko 42 → 2/3; 5/12 + 7/18 = 15/36 + 14/36 = 29/36. Pythonnal (math.gcd, math.lcm) és a lecke
     L.checks() önellenőrzésével (a fogaskerék rajzolt helyzete az lkkt-edik fognál zár, előtte nem), 2026-12-02. -->
