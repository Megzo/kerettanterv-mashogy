# Hány nap alatt tudja meg az egész iskola? – szimuláció és diagram táblázatban
tantárgy: Digitális kultúra · évfolyam: 7–8. · témakör: 7. Táblázatkezelés

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-7-8/13-szimulacio.md

  A „Tippelj!” lépésben (1.) a panel első bekezdése a kérdés; a többi elmosódva látszik, és csak a tipp után
  válik olvashatóvá.
  A „… képlet” kulcsú feliratok a táblázat valódi képletei: a lecke ezekből számol (a B5, A5, C5 képletet lemásolja
  a többi napra), és ellenőrzi őket. A képletekben pontosvessző választja el a paramétereket – mint a magyar nyelvű
  táblázatkezelőkben. Minden kiírt szám (hány diák tudja, hányadik napon, a szeletek összege) a táblázat számolása.
  A tippek szövege a számolással ellenőrzött (L.checks): ha az adatokat átírod, a tippeket is igazítsd hozzá.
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
- modell bélyeg: modell
- létszám felirat: létszám
- továbbadás felirat: naponta mondja
- nap fejléc: nap
- tudja fejléc: tudja
- új fejléc: új
- A5 képlet: =A4+1
- B5 képlet: =MIN($B$1;KEREKÍTÉS(B4+$B$2*B4*($B$1-B4)/$B$1;0))
- C4 képlet: =B4
- C5 képlet: =B5-B4
- nap tengely: nap
- diák tengely: diák

### Adatok
<!-- forrás (az alábbiakra): kitalált példa – egy 600 fős iskola, egy diák kezdi, naponta 2 diáknak mondja; 20 napot számol a táblázat. -->
- iskola létszáma: 600 fő
- naponta továbbadja: 2
- kezdő: 1 fő
- napok száma: 20

## 1. Tippelj! Hány nap alatt?
Hír terjed az iskolában: jön a hószünet! Aki megtudja, minden nap {naponta továbbadja} diáknak elmondja. Az iskola létszáma {iskola létszáma}. Hány nap alatt tudja meg mindenki?

==Kb. egy hét alatt.== Nem csak az első diák mesél: aki megtudja, az is továbbadja. **A továbbadók száma naponta nő**, a hír egyre gyorsabban terjed.

### Feliratok
- tipp kérdés: # diák. Aki tudja, naponta # diáknak mondja el.
- tipp kérdés 2: Hány nap alatt tudja meg az egész iskola?
- lassú tipp: kb. 300 nap
- hónap tipp: kb. egy hónap
- hét tipp: kb. egy hét
- itt kezdődik felirat: itt kezdődik
- napszámláló: #. nap: # diák tudja
- napló sor: #. nap: #
- mindenki felirat: A #. napon mindenki tudja!
- egyedül felirat: Ha csak az első diák mesélné: # nap

## 2. A modell szabálya
A **szimuláció** egy egyszerű szabályt futtat le lépésről lépésre. Ez a szabály a **modell**: aki tudja, naponta {naponta továbbadja} véletlen diáknak mondja el. Akinek már mondták, annak nem újdonság. ==Minél többen tudják, annál több mondás „pazarlódik”.== Húzd a nap csúszkát!

> megjegyzés: Egyszerűsítés: átlagot számolunk, egész diákra kerekítve.

### Feliratok
- nap csúszka: nap
- reggel felirat: #. nap: # diák tudja
- mondás felirat: mondások: # × # = #
- még nem felirat: # % még nem hallotta
- új sáv: új: #
- tudta sáv: már tudta: #
- holnap felirat: másnap: # diák tudja
- szabály szóban: új ≈ mondások × a még nem hallottak aránya

## 3. Egy sor = egy nap
Egy sor egy nap. A **képlet** az előző sorból számolja a következőt: a `"B4"` az előző nap, **relatív hivatkozás**. A két **paraméter**, `"$B$1"` és `"$B$2"`, **abszolút** hivatkozás. ==A MIN miatt soha nem lesz több a létszámnál.== Kattints a cellákra!

> megjegyzés: A te programodban a nevek és a jelek kicsit eltérhetnek.

### Feliratok
- B1 jelentés: létszám
- B2 jelentés: naponta
- B4 jelentés: előző nap
- B5 jelentés: aznap
- A4 jelentés: előző nap száma
- relatív felirat: B4: lemásolva B5, B6… lesz
- abszolút felirat: $B$1, $B$2: mindig ugyanaz
- MIN magyarázat: MIN(létszám; …): legfeljebb a létszám
- KEREKÍTÉS magyarázat: KEREKÍTÉS(…; 0): egész diák
- kattints felirat: Kattints egy cellára!

## 4. Másold le: kész a szimuláció
Fogd meg a kitöltőfogót, és húzd le! Minden sor ugyanazt a szabályt számolja az előző sorból. ==Egyetlen képlet, lemásolva: egy egész görbe.== Most kapcsold ki a MIN-t: mit mutat a táblázat?

> megjegyzés: A táblázat azt számolja, amit beírtál. Az eredményt mindig vesd össze a valósággal!

### Feliratok
- húzd felirat: Húzd le a fogót!
- másol gomb: Másold le!
- MIN gomb: MIN ki/be
- B5 MIN nélkül képlet: =KEREKÍTÉS(B4+$B$2*B4*($B$1-B4)/$B$1;0)
- túllő felirat: # diák? Csak # jár ide!
- MIN felirat: MIN: # helyett #
- létszám vonal: létszám

## 5. Diagram a táblázatból
A **diagram** a kijelölt tartományból készül: a B oszlop napi értékei lesznek a vonal pontjai. ==A diagram élő: ha egy cella változik, a vonal is.== Húzd a csúszkákat! Kétszer akkora iskolában kétszer annyi nap kell?

> megjegyzés: A „mi lenne, ha…?” kérdés a szimuláció igazi haszna.

### Feliratok
- létszám csúszka: iskola létszáma (fő)
- továbbadás csúszka: naponta ennyinek mondja
- adatsor felirat: kijelölt tartomány: # → adatsor
- eredmény felirat: mindenki tudja: #. napon
- nincs kész felirat: # nap alatt sem tudja mindenki

## 6. Melyik diagram illik ide?
Ugyanaz az adatsor háromféle **diagramtípus**on. Az oszlop- és a vonaldiagram balról jobbra követi a napokat. A **kördiagram** egy egész részeit mutatja – de itt a szeletek összege sokszorosa a létszámnak! ==Időbeli változáshoz oszlop- vagy vonaldiagram való.==

> megjegyzés: Diagramtípusokról bővebben: matematika 7–8., 13. lecke.

### Feliratok
- diagram kérdés: Melyik diagram mutatja, hogyan terjed a hír?
- oszlop gomb: oszlopdiagram
- vonal gomb: vonaldiagram
- kör gomb: kördiagram
- SZUM képlet: =SZUM(B4:B24)
- összeg felirat: szeletek összege: # „diák”
- csak felirat: de csak # diák jár ide!
- időrend felirat: a napok sorrendje balról jobbra
- tévhit kérdés 6: A kördiagram mindenre jó?
- tévhit válasz 6: Nem: időbeli változásra nem

## 7. Napi új vagy összesen?
Egy táblázatból két diagram: a **napi új** (C oszlop) púpot rajzol, az **összesen** (B oszlop) S alakú görbét. ==A púp teteje ott van, ahol az S a legmeredekebb.== Próbáld ki a levágott tengelyt is: mintha a semmiből robbanna ki a hír!

> megjegyzés: A levágott tengelyről: matematika 9–10., 14. lecke.

### Feliratok
- napi új cím: napi új (C oszlop)
- összes cím: összesen tudja (B oszlop)
- kurzor csúszka: nap
- kurzor felirat: #. nap: # új, összesen #
- púp felirat: a legtöbb új: #. nap
- meredek felirat: itt a legmeredekebb
- levágás gomb: tengely: 0-tól / levágva
- levágva felirat: levágott tengely: # alatt nem látszik
- tévhit kérdés 7: Egy adatsor – egy diagram?
- tévhit válasz 7: Nem: más kérdésre más diagram

## 8. Modell, nem jóslat
A táblázat feltételezi, hogy bárki bárkinek mondhatja, és átlagot számol. Itt egy másik modell: mindenki **véletlenszerűen** választ, sokszor osztálytársat. Az utolsó néhány diákot sokáig nem éri el a hír. ==A szimuláció a „mi lenne, ha…?” kérdésre felel, nem jósol.==

> megjegyzés: Terjedési modell járványra: biológia 7–8., 16. lecke.

### Feliratok
- osztály csúszka: osztálytársnak mondja (%)
- futás gomb: új futás
- modell görbe: táblázat (átlag)
- futás görbe: véletlen futás
- futás eredmény: ebben a futásban: #. napon
- modell eredmény: a táblázatban: #. napon
- futás nincs kész: # nap alatt sem tudja mindenki
- osztály felirat: egy négyzet = egy osztály (# fő)
- tévhit kérdés 8: A szimuláció megjósolja a jövőt?
- tévhit válasz 8: Nem: egy szabály következményét mutatja

### Adatok
- osztálylétszám: 25 fő
<!-- forrás: kitalált példa – 24 osztály, osztályonként 25 fő (a 600 fős iskolához). -->

## 9. Összefoglalás: szabály → képlet → másolás → diagram
A **szabály** egy napot ír le. A **képlet** ezt egy sorba írja, relatív és abszolút hivatkozással. A **másolás** minden napra kiszámolja. A **diagram** a kijelölt tartományból rajzol. ==Egy képlet, lemásolva: szimuláció.==

> megjegyzés: Készítsetek saját szimulációt: hogyan nő a megtakarításod, ha hetente félreteszel?

### Feliratok
- szabály zóna: szabály
- képlet zóna: képlet
- másolás zóna: másolás
- diagram zóna: diagram
- szabály kártya: aki tudja, továbbadja
- képlet kártya: relatív + abszolút hivatkozás
- másolás kártya: egy sor = egy nap
- diagram kártya: a kijelölt tartomány rajzol
- modell zárás: modell: kérdésre felel, nem jósol

<!--
  Tanári megjegyzések és források:
  - A hír, az iskola (600 fő, 24 osztály × 25 fő) és minden szám kitalált példa („kitalált adatok” bélyeg). A
    témaválasztás szándékosan ártalmatlan (iskolai hír, nem betegség).
  - A MODELL (a táblázatban): aki tudja, naponta 2 véletlen diáknak mondja el; a mondás akkor hoz új diákot, ha a
    hallgató még nem tudta. Egy napra: új ≈ 2 × (tudja) × (még nem tudók aránya). Ez ÁTLAG (várható érték), és
    egyszerűsít: nem számol azzal, hogy két mesélő ugyanannak az új diáknak is elmondhatja (ezért kissé túlbecsül), és
    azzal sem, hogy valaki elfelejti vagy nem adja tovább. A KEREKÍTÉS egész diákra kerekít, a MIN a létszámnál vág.
    Kerekítés miatt 1-nél kisebb továbbadásnál (pl. 0,5) a modell 1 diáknál megrekedne (0,5 diák → 0) – ezért a
    csúszka 1-től indul.
  - Számolás (Pythonnal ellenőrizve, ugyanazzal a kerekítéssel, mint a táblázat, 2026-12-08): 600 fő, naponta 2:
    1; 3; 9; 27; 79; 216; 492; 600 – a 7. napon mindenki tudja. MIN nélkül a 7. nap 669 (több a létszámnál), utána
    ingadozik (515; 661; 527…). Naponta 1-gyel: 13 nap; 3-mal: 5 nap. 300 fős iskolában (naponta 2) 6 nap – kétszer
    akkora iskolához csak egy nappal több kell. A „300 nap” tipp: ha csak az első diák mesélne, (600 − 1) : 2 ≈ 300 nap.
  - A 8. lépés MÁSIK MODELLJE (a táblázaton kívül, a lecke kódjában): minden diák, aki tudja, naponta 2 diákot
    választ véletlenszerűen – a csúszkán megadott eséllyel a saját osztályából, különben bárkit más osztályból.
    Ugyanazzal a véletlenszám-sorozattal Pythonban újraszámolva (2026-12-08), 40 futás: osztálytárs 0 % → 9–11 nap,
    50 % → 9–12 nap, 90 % → 12–15 nap. A táblázat 7 napja azért kevesebb, mert az átlagos modell az utolsó néhány
    diákot is „egyszerre” éri el; a véletlen futásban az utolsókat sokáig nem találja meg senki. Ezért a modell
    kérdésre felel („mi lenne, ha…?”), nem jósol.
  - A táblázatrács SEMATIKUS (betűs oszlopfej, számozott sor, szerkesztőléc), nem egy valódi program képe. A kitöltőfogó
    húzása, a diagram beszúrása és a diagramtípus váltása a valódi programban menüből történik – a tanár a saját
    programjában mutassa meg.
  - Függvénynevek (magyar nyelvű súgó, support.microsoft.com/hu-hu, a 11–12. lecke idején megnézve, 2026-12-08): MIN,
    SZUM, KEREKÍTÉS(szám; hány_számjegy). Más programban (angol felületen) a nevek eltérnek, és a paraméter-elválasztó
    vessző is lehet.
  - Kapcsolódás: a relatív és abszolút hivatkozás a 11., a függvények a 12. leckében; a diagramtípusok a matematika
    7–8/13., a levágott tengely a matematika 9–10/14. leckében; a korlátos (S alakú) növekedés a biológia 7–8/07.
    (populáció, eltartóképesség), a járványterjedés (R₀, kézmosás) a biológia 7–8/16. leckében. Itt a táblázatkezelő
    mechanizmusa az új: egy sor képlete lemásolva egy egész görbét rajzol.
-->
