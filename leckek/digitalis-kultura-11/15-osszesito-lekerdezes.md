# Miért más az eredmény, ha előbb szűrsz? – csoportosítás, összesítő függvények, üres érték, jelentés
tantárgy: Digitális kultúra · évfolyam: 11. · témakör: 7. Adatbázis-kezelés

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-11/15-osszesito-lekerdezes.md

  A „Tippelj!” lépésekben (1., 5.) a panel első bekezdése a kérdés; a második elmosódva látszik, és csak a tipp után
  válik olvashatóvá.
  A sportnap eredményei KITALÁLTAK: a lecke kódja egy rögzített kezdőértékből (maggal) generálja őket – 4 osztály ×
  5 versenyző × 3 versenyszám = 60 sor; egy pont üres (a 11.b egyik versenyzője nem indult kislabdában). Az osztályok,
  a versenyszámok, a versenyzők és az osztályfőnökök nevét itt írhatod át (pontosvesszővel elválasztva, a sorrend
  számít). Minden átlag, darabszám, összeg és csoportszám a lecke lekérdezőmotorjának számolása – a vásznon és a
  panelen nincs kézzel beírt eredmény.
  Az „sql …” feliratok a lekérdezések szöveges (SQL) alakjai; a lecke a saját motorjával lefuttatja őket, és az
  önellenőrzés jelzi, ha az eredmény nem egyezik a kártyás lekérdezésével. A # helyére a lecke a küszöböt (vagy a
  rendezés irányát, a mezőneveket) írja. Kulcsszó angolul, nagybetűvel; tábla- és mezőnév ékezet nélkül.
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
- osztályok: 11.a; 11.b; 11.c; 11.d
- versenyszámok: futás; távolugrás; kislabda
- versenyzők: Anna; Bence; Csenge; Dávid; Emma; Flóra; Gábor; Hanna; Ilka; Jónás; Kata; Levente; Mira; Noel; Olga; Péter; Réka; Soma; Tímea; Zalán
- osztályfőnökök: Borbála; Gergely; Ilona; Tamás
- osztály mező: osztály
- versenyző mező: versenyző
- versenyszám mező: versenyszám
- pont mező: pont
- osztályfőnök mező: osztályfőnök
- összeg függvény: összeg
- átlag függvény: átlag
- legkisebb függvény: legkisebb
- legnagyobb függvény: legnagyobb
- darabszám függvény: darabszám
- sorok oszlop: sorok
- tábla állomás: tábla
- kapcsolt tábla állomás: tábla + osztályok
- sorszűrés állomás: sorszűrés
- csoportosítás állomás: csoportosítás
- összesítés állomás: összesítés
- csoportszűrés állomás: csoportszűrés
- rendezés állomás: eredmény, rendezés
- sorfeltétel kártya: pont > #
- csoportfeltétel kártya: átlag > #
- nincs feltétel felirat: nincs feltétel
- kiszűrve felirat: kiszűrve: # sor
- tábla felirat: sportnap: # sor
- sql gomb: SQL-mondat be / ki
- sql sorszűrés: SELECT osztaly, AVG(pont) FROM sportnap WHERE pont > # GROUP BY osztaly
- sql csoportszűrés: SELECT osztaly, AVG(pont) FROM sportnap GROUP BY osztaly HAVING AVG(pont) > #

### Adatok
- küszöb: 50 pont

## 1. Tippelj! Mi jön előbb?
Kitalált sportnap eredményei: osztály, versenyző, versenyszám, pont. Az A és a B lekérdezés ugyanazt csinálja, csak más sorrendben. ==Ugyanazok az osztályok maradnak?==

A csak a {küszöb} fölötti eredményeket átlagolja: minden osztály marad, amelynek van ilyen. B mindent átlagol, és csak a jó átlagú osztályt tartja meg.

### Feliratok
- tipp kérdés: Ugyanazok az osztályok maradnak?
- tipp kérdés 2: A: előbb szűrés, aztán átlag · B: fordítva
- igen tipp: igen, ugyanazok
- A több tipp: nem: A-ban több marad
- B több tipp: nem: B-ben több marad
- A recept: A
- B recept: B
- sorszűrés lépés: sorszűrés: pont > #
- csoportosítás lépés: csoportosítás: osztály
- átlag lépés: átlag
- csoportszűrés lépés: csoportszűrés: átlag > #
- eredmény felirat: eredmény:
- még sorok felirat: … és még # sor

## 2. Csoportosítás és összesítés
A **csoportosítás** az azonos osztályú sorokat egy kupacba gyűjti. Az **összesítő függvény** minden kupacból egy számot ad: **összeg**, **átlag**, **szélsőérték** (legkisebb, legnagyobb), **darabszám**. ==Egy csoportból egy eredménysor lesz.== Az SQL gomb a szabványos lekérdezőnyelvi alakot is mutatja.

> megjegyzés: Lásd még: 9–10. évf. 17., 11. évf. 11. lecke.

### Feliratok
- kattints csoport felirat: Kattints egy csoport sávjára!
- számolás összeg: #: # pont összege = #
- számolás átlag: #: # ÷ # = #
- számolás legkisebb: #: a legkisebb a # pont közül: #
- számolás legnagyobb: #: a legnagyobb a # pont közül: #
- számolás darabszám: #: # sor
- sql összeg: SELECT osztaly, SUM(pont) FROM sportnap GROUP BY osztaly
- sql átlag: SELECT osztaly, AVG(pont) FROM sportnap GROUP BY osztaly
- sql legkisebb: SELECT osztaly, MIN(pont) FROM sportnap GROUP BY osztaly
- sql legnagyobb: SELECT osztaly, MAX(pont) FROM sportnap GROUP BY osztaly
- sql darabszám: SELECT osztaly, COUNT(*) FROM sportnap GROUP BY osztaly

## 3. Sorszűrés a csoportosítás előtt
Az A lekérdezés **szűrési feltétele** (pont > {küszöb}) **sorokra** vonatkozik: a gyengébb eredmény már a csoportosítás előtt kiesik. ==Az átlag így csak a jó eredmények átlaga==, ezért minden osztályé a küszöb fölött van. Az üres pont sem teljesíti a feltételt. Húzd a küszöböt! SQL-ben ez a WHERE rész.

### Feliratok
- összevetés cím: átlag osztályonként
- minden sor oszlop: minden sor
- szűrt sor oszlop: csak pont > #
- küszöb csúszka: küszöb (pont)

## 4. Csoportszűrés az összesítés után
B-ben a feltétel az **összesített értékre** vonatkozik (átlag > {küszöb}): minden sor bekerül az átlagba, és ==utána egész csoportok esnek ki.== A-ban a gyenge eredmények nem húzták le az átlagot, ezért maradt több osztály. SQL-ben ez a HAVING. Húzd át a kártyát!

### Feliratok
- A diagram cím: A: sorszűrés (pont > #)
- B diagram cím: B: csoportszűrés (átlag > #)
- marad felirat: # osztály marad
- hely előtte gomb: szűrő a csoportosítás előtt
- hely utána gomb: szűrő az összesítés után
- húzd felirat: A kártya húzható!

## 5. Tévhit: az üres mező nulla
A 11.b egyik versenyzője nem indult: a pontja **üres**. Mennyi a pont mező darabszáma?

Az összesítő függvények ==az üres értéket kihagyják==: a mező darabszáma kisebb a sorok számánál, az átlag a kitöltöttekből számol. Nullával az átlag csökken – és a 11.b csendben kiesik. A te programodban a nevek és a jelek kicsit eltérhetnek.

### Feliratok
- tipp 5 kérdés: A 11.b osztálynak # sora van, egy pont üres.
- tipp 5 kérdés 2: Mennyi a pont mező darabszáma?
- sorok tipp: # – minden sor
- kitöltött tipp: # – csak a kitöltött
- hiba tipp: hibát ad
- táblázat kártya cím: táblázatkezelőben
- lekérdezés kártya cím: lekérdezésben (SQL)
- átlag képlet: =ÁTLAG(C2:C16)
- darab képlet: =DARAB(C2:C16)
- sql sorok: COUNT(*)
- sql kitöltött: COUNT(pont)
- sql átlag rész: AVG(pont)
- sorok száma felirat: sorok száma
- kitöltött felirat: kitöltött pont
- üres nulla gomb: írjunk 0-t az üres helyére
- üres marad gomb: maradjon üres
- üres cella felirat: üres
- tévhit kérdés: Az üres mező nulla?
- tévhit válasz: Nem: kimarad az összesítésből
- marad 5 felirat: átlag > #: a 11.b marad
- kiesik 5 felirat: átlag > #: a 11.b kiesik
- sql üres: SELECT osztaly, COUNT(*), COUNT(pont), AVG(pont) FROM sportnap GROUP BY osztaly

## 6. Több mező szerint, sorba rendezve
Csoportosíthatsz több mező szerint is: az osztály és a versenyszám együtt ad egy csoportot. A **rendezés** a folyam végén jön, ==és az összesített érték szerint is rendezhetsz== – rögtön látszik, melyik csoport átlaga a legnagyobb.

### Feliratok
- csoport osztály gomb: csoport: osztály
- csoport kettő gomb: csoport: osztály + versenyszám
- csoport versenyszám gomb: csoport: versenyszám
- csökkenő gomb: rendezés: csökkenő
- növekvő gomb: rendezés: növekvő
- csoportszám felirat: # csoport
- sql több mező: SELECT #, AVG(pont) FROM sportnap GROUP BY # ORDER BY AVG(pont) #

## 7. Összesítés kapcsolt táblán
Az osztályfőnök neve egy másik táblában van. A lekérdezés előbb **összekapcsolja** a két táblát az osztály mező szerint, ==és csak utána csoportosít és összesít.== Így az osztályfőnök is csoportosítási mező lehet, és ott áll az eredmény mellett.

> megjegyzés: Hogy egy összekapcsolás hány sort ad (és mikor sokszoroz meg sorokat): 11. évf., 14. lecke.

### Feliratok
- osztályok tábla cím: osztályok tábla
- kapcsolás felirat: kapcsolás: osztály = osztály
- sql kapcsolt: SELECT s.osztaly, o.osztalyfonok, AVG(s.pont) FROM sportnap s JOIN osztalyok o ON s.osztaly = o.osztaly GROUP BY s.osztaly, o.osztalyfonok

## 8. Jelentés: a lekérdezés nyomtatható formája
A **jelentés** a lekérdezés eredményéből épül, de szerkezetet kap: **csoportfejléc**, a csoport sorai, **részösszeg**, a végén **végösszeg**. ==A részösszeg a csoport minden sorából számol==, nem az átlagokat átlagolja. Válts csoportosítást!

### Feliratok
- lekérdezés eredménye cím: a lekérdezés eredménye
- jelentés cím: Sportnap – eredmények
- jelentés fejléc osztály: # · osztályfőnök: #
- részösszeg felirat: részösszeg
- végösszeg felirat: végösszeg
- jelentés osztály gomb: jelentés osztályonként
- jelentés versenyszám gomb: jelentés versenyszámonként
- tévhit 8 kérdés: A jelentés csak kinyomtatott lekérdezés?
- tévhit 8 válasz: Nem: csoportfejléc, részösszeg, végösszeg

## 9. Összefoglaló: hol szűrsz?
A lekérdezés útja: tábla, sorszűrés, csoportosítás, összesítés, csoportszűrés, rendezés. ==A sorszűrés azt dönti el, mi kerül az átlagba; a csoportszűrés azt, melyik csoport marad.== Az üres érték nem nulla: kimarad az összesítésből. A jelentés az eredményt fejléccel és összegekkel tagolja.

> megjegyzés: Feladat: írj egy kérdést, amelyhez sorszűrés kell, és egyet, amelyhez csoportszűrés!

### Feliratok
- összefoglaló cím: Hol szűrsz? – a lekérdezés útja
- összegzés sorszűrés: sorszűrés: a sorokra
- összegzés sorszűrés 2: eldönti, mi kerül az átlagba
- összegzés csoportszűrés: csoportszűrés: az összesítésre
- összegzés csoportszűrés 2: eldönti, melyik csoport marad
- összegzés üres: üres ≠ 0
- összegzés üres 2: kimarad az átlagból és a darabszámból
- összegzés üres 3: sorok száma ≠ kitöltött mezők száma
- összegzés jelentés: jelentés = fejléc + sorok + részösszeg + végösszeg

<!--
  Tanári megjegyzések és források:
  - KITALÁLT PÉLDA: a sportnap, az osztályok, a versenyzők (keresztnevek), az osztályfőnökök és minden pontszám
    kitalált; a lecke kódja generálja egy rögzített maggal (kezdőérték: 3175; osztályonként más átlag körül szóródó
    pontok, 2–98 között, egész számok). Valós személyre, iskolára nem utal. Az osztályok rangsorát a lecke nem minősíti.
  - MODELL: a lecke saját lekérdezőmotorja (DigQuery) az SQL szabványos szemantikájának egy részhalmazát számolja:
    összekapcsolás (belső), WHERE, GROUP BY, összesítő függvények (SUM, AVG, MIN, MAX, COUNT), HAVING, ORDER BY. A
    lekérdezés-folyam a logikai sorrendet mutatja; egy valódi adatbázis-kezelő belül más sorrendben is dolgozhat (pl.
    indexet használ), de az eredménynek ugyanannak kell lennie. Rendezés nélkül (ORDER BY nélkül) az SQL nem ígér
    sorrendet – a lecke ilyenkor a csoportkulcs szerint mutatja az eredményt.
  - A sorszűrés és a csoportszűrés különbsége a dokumentációk szerint (saját fordítás): a WHERE a bemenő sorokat
    választja ki, MIELŐTT a csoportok és az összesítések elkészülnének (tehát azt szabályozza, mely sorok kerülnek
    az összesítésbe), a HAVING pedig a csoportsorokat választja ki, MIUTÁN a csoportok és az összesítések elkészültek.
    Forrás: PostgreSQL Global Development Group: PostgreSQL 19 Documentation, 2.7. Aggregate Functions,
    https://www.postgresql.org/docs/current/tutorial-agg.html (megnézve: 2026-12-16).
  - Üres érték (az SQL-ben NULL): az átlag „a nem üres bemenő értékek számtani közepe”, a COUNT(*) a bemenő sorokat,
    a COUNT(mező) azokat a sorokat számolja, ahol a mező nem üres; a COUNT kivételével az összesítők üres halmazon
    üres értéket adnak (saját fordítás). Forrás: PostgreSQL 19 Documentation, 9.21. Aggregate Functions,
    https://www.postgresql.org/docs/current/functions-aggregate.html (megnézve: 2026-12-16). Az összehasonlítás
    üres értékkel „ismeretlen” eredményt ad (nem igaz, nem hamis), ezért a WHERE és a HAVING kiszűri: PostgreSQL 19
    Documentation, 9.2. Comparison Functions and Operators,
    https://www.postgresql.org/docs/current/functions-comparison.html (megnézve: 2026-12-16). A vásznon a NULL szó
    helyett „üres” áll.
  - Táblázatkezelőben (magyar súgó, Microsoft-támogatás, megnézve: 2026-12-16): az ÁTLAG „a szöveget, üres cellákat vagy
    logikai értékeket tartalmazó argumentumokat figyelmen kívül hagyja”, de „a nullát tartalmazó cellákat azonban
    számításba veszi” (https://support.microsoft.com/hu-hu/office/átlag-függvény-047bac88-d466-426c-a32b-8f33eb960cf6);
    a DARAB „számokat tartalmazó cellákat … számlálja meg”, a szöveget és a logikai értéket a DARAB2 számolja
    (https://support.microsoft.com/hu-hu/office/darab-függvény-a59cd7fc-b623-4d93-87a4-d23bf411294c). A lecke rácsa
    (DigSheet modell) ugyanígy számol; a valódi programokban a beállítások (pl. nulla megjelenítése) és a függvénynevek
    kicsit eltérhetnek.
  - A jelentés részösszege és végösszege a csoport minden sorából számol (összes kitöltött pont ÷ kitöltött pontok
    száma), nem az alcsoportok átlagainak átlaga – a kettő eltérhet, ha az alcsoportok mérete különböző (súlyozott
    átlag: matematika 11–12. évf., 14. lecke). A jelentés „sorok” oszlopa a sorokat számolja (COUNT(*)), az üres
    pontú sort is; az átlag az üreset kihagyja.
  - Az SQL-sorok a lecke motorjával futnak (a használt részhalmaz); a kártyás lekérdezés és az SQL-sor eredményét az
    önellenőrzés összeveti. Az érettségi követelményeire a lecke nem hivatkozik.
  - Kapcsolódás: rekordszám és átlag csoportonként, nézet, jelentés – 9–10. évf., 17. lecke; kimutatás táblázatban –
    11. évf., 11. lecke; összekapcsolás – 11. évf., 14. lecke; súlyozott átlag, Simpson-paradoxon – matematika 11–12.
    évf., 14. lecke (a lecke ezt nem ismétli).
-->
