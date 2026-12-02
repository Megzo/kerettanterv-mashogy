# Melyik diagram melyik táblázat? – oszlop-, kör-, vonal- és pontdiagram
tantárgy: Matematika · évfolyam: 7–8. · témakör: 11. Leíró statisztika

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/matematika-7-8/13-diagramok.md
  Feliratban a # jel helyére a lecke számot ír (pl. „# fő” → „12 fő”).
  Minden adat kitalált (a vásznon „kitalált adat” bélyeg). Az eredményeket (szögek, átlag, medián,
  módusz, a legmeredekebb szakasz) a lecke kiszámolja, és piros sávval jelez, ha a .md-ben írt érték
  nem egyezik a számolásával. Ha egy bemenő adatot átírsz, a hozzá tartozó eredményt is írd át.
-->
<!-- kitalált példa -->

## Közös

### Feliratok
- tippelj: Tippelj előbb!
- kitalált adat: kitalált adat
- alma: alma
- banán: banán
- szőlő: szőlő
- körte: körte
- oszlopdiagram: oszlopdiagram
- kördiagram: kördiagram
- vonaldiagram: vonaldiagram
- pontdiagram: pontdiagram
- gyümölcs fej: gyümölcs
- fő: fő
- fő tengely: fő
- összesen: összesen

### Adatok
<!-- Kitalált osztályfelmérés: kedvenc gyümölcs (alma; banán; szőlő; körte sorrendben). -->
- gyümölcsök: 9; 6; 5; 4
- osztálylétszám: 24
<!-- Kitalált mérés, 12 hetedikes: magasság és kartávolság (kitárt karral, ujjhegytől ujjhegyig), cm-ben.
     A két lista ugyanabban a sorrendben van: az i. szám az i. gyerekhez tartozik. -->
- magasság: 158; 152; 166; 160; 145; 171; 156; 160; 154; 163; 157; 160 cm
- kartávolság: 160; 150; 169; 158; 146; 174; 157; 163; 151; 162; 159; 161 cm

## 1. Tippelj előbb: melyik diagram illik ide?
Egy 7. osztály mind a {osztálylétszám} diákja megmondta a kedvenc gyümölcsét. A táblázatban a **gyakoriságok** állnak: hányan választották. ==Melyik diagram illik ehhez a táblázathoz?== Tippelj a gombokkal! Vigyázz: több jó válasz is lehet.

> megjegyzés: Mit mutat meg jól az egyik kép, és mit nem a másik?

### Feliratok
- kérdés 1: Melyik diagram illik a táblázathoz?
- a tipped: a tipped:
- ok oszlop: összehasonlít
- ok kör: rész az egészből
- ok vonal: mit jelent a vonal?
- ok pont: hol a második szám?
- kettő: Kettő is illik! A másik kettő miért nem?

## 2. Oszlop és kör: ugyanaz az adat
Az **oszlopdiagram** összehasonlít. A **kördiagram** azt mutatja, mekkora **rész** jut az egészből. Az egész kör a {osztálylétszám} diák, így 1 diák {1 fő szöge}, az alma {alma szöge}. ==A szeletek együtt 360°-ot, azaz 100 %-ot adnak.== És ha mindenki két kedvencet mondhat?

### Feliratok
- váltó gomb: oszlop ↔ kör
- két kedvenc gomb: Két kedvenc is lehet?
- egy diák szög: 1 diák = 360° : # = #
- összeg szög: összesen: #
- túl sok: # válasz, de csak # diák!
- túlcsordul: # % – nem fér el egy körben!
- oszlop még jó: oszlopdiagramon így is jó

### Adatok
- 1 fő szöge: 15°
- alma szöge: 135°
<!-- Ha mindenki két (különböző) gyümölcsöt mond: 48 válasz 24 diáktól. -->
- két kedvenc: 15; 13; 11; 9

## 3. Párosító: melyik kör melyik oszlop?
Három osztály ugyanazt kérdezte. ==Melyik kördiagram melyik oszlopdiagramhoz tartozik?== Kattints egy körre, aztán a hozzá illő oszlopdiagramra! A kör nem azt mutatja, **hányan** választották, hanem hogy az osztály **mekkora része**.

> megjegyzés: Ha egy oszlop akkora, mint a másik kettő együtt, akkor az a fele.

### Feliratok
- kérdés 3: Melyik kör melyik oszlopdiagramhoz illik?
- A jel: A
- B jel: B
- C jel: C
- osztály fő: # fő
- kattints: Kattints egy körre, aztán egy oszlopdiagramra!
- nem illik 3: Nem illik – nézd az arányokat!
- kész 3: Ugyanakkora szelet, más magas oszlop: a kör csak arányt mutat.
- megoldás gomb: Megoldás
- újra gomb: Újra

### Adatok
<!-- Kitalált: alma; banán; szőlő. A három kör ugyanezekből készül, más sorrendben (A → 2., B → 3., C → 1.). -->
- első osztály: 6; 4; 2
- második osztály: 8; 12; 4
- harmadik osztály: 10; 5; 5

## 4. Vonaldiagram: változás időben
Egy tavaszi nap hőmérséklete óránként, {első mérés} és {utolsó mérés} óra között. Az időnek **sorrendje** van, és két mérés között is volt hőmérséklet: ezért köthetjük össze a pontokat. ==A meredekebb szakasz gyorsabb változás:== {legmeredekebb óra} órától egy óra alatt {legmeredekebb emelkedés}-ot melegedett.

> megjegyzés: Húzd a csúszkát! Fél óránál csak becsülhetünk.

### Feliratok
- hőmérséklet tengely: hőmérséklet (°C)
- óra tengely: óra
- időpont csúszka: időpont
- leolvasás mért: # → # (mért érték)
- leolvasás becsült: # → ≈ # (becslés két mérés között)
- szakasz: # és # óra között: # °C egy óra alatt
- egy óra: 1 óra
- legmeredekebb: a legmeredekebb emelkedés!
- legmelegebb: legmelegebb: #

### Adatok
<!-- Kitalált mérés, óránként 6 és 20 óra között. -->
- hőmérséklet: 4; 5; 7; 11; 14; 16; 18; 19; 20; 20; 19; 17; 14; 12; 10 °C
- első mérés: 6
- utolsó mérés: 20
- legmeredekebb óra: 8
- legmeredekebb emelkedés: 4 °C
- legmagasabb hőmérséklet: 20 °C

## 5. Tévhit: kössük össze az oszlopokat?
Kössük össze vonallal a gyümölcsöket! De mit jelentene egy pont **két gyümölcs között**? Ilyen gyümölcs nincs. A sorrend is tetszőleges: más sorrendben a vonal nem csökken, hanem **nő**. ==Kategóriák között a vonalnak nincs jelentése.== Ide oszlop- vagy kördiagram kell.

> megjegyzés: Válts diagramot, és keverd a sorrendet!

### Feliratok
- tévhit 5: „Vonallal összekötve szebb!”
- mit jelentene: mit jelentene?
- köztes: # és # között: # diák?
- csökken: „csökken”?
- nő: „nő”?
- hullámzik: „hullámzik”?
- előző sorrend: előző sorrend
- vonal sorrend: A vonal alakja csak a sorrendtől függ!
- sorrend mindegy: Az oszlopoknál a sorrend mindegy.
- kör jó: A kör a részeket mutatja – sorrend nélkül.
- keverés gomb: Keverd a sorrendet!

## 6. Pontdiagram: két szám egy gyerekről
Most **két** adatot mértünk minden gyerekről: a magasságát és a kartávolságát (kitárt karral, ujjhegytől ujjhegyig). ==Minden gyerek egy pont: a táblázat egy sora.== Vízszintesen a magasság, függőlegesen a kartávolság. A pontok a „kartávolság = magasság” vonal közelében vannak.

> megjegyzés: Húzd a pontokat: a táblázat sora is változik!

### Feliratok
- egy sor egy pont: 1 sor = 1 pont
- gyerek fej: gyerek
- magasság fej: magasság
- kartávolság fej: kartávolság
- magasság tengely: magasság (cm)
- kartávolság tengely: kartávolság (cm)
- egyenlő vonal: kartávolság = magasság

## 7. Tévhit: együtt nő, tehát okozza?
Tizenkét 2–8. osztályos gyerek cipőmérete és olvasási sebessége: a pontok együtt nőnek. ==Okozza a nagy láb a gyors olvasást?== Nem: egy nagyobb cipőtől senki sem olvas gyorsabban. Mindkettőt egy **harmadik dolog**, az **életkor** növeli. Egy évfolyamon belül nincs ilyen összefüggés.

> megjegyzés: Kattints a gombra: kapjon nagyobb cipőt!

### Feliratok
- kérdés 7: A nagy láb okozza a gyors olvasást?
- cipő tengely: cipőméret
- olvasás tengely: olvasás (szó/perc)
- együtt nő: együtt nő
- cipő gomb: Adj nagyobb cipőt!
- cipő eredmény: nagyobb cipő, ugyanúgy olvas
- évfolyam jel: #. o.
- életkor: életkor
- nagyobb láb: nagyobb láb
- gyorsabb olvasás: gyorsabb olvasás
- nem okozza: nem okozza

### Adatok
<!-- Kitalált: 2., 4., 6. és 8. osztályos gyerekek, évfolyamonként hárman (a három lista sorrendje egyezik). -->
- cipőméret: 30; 32; 31; 34; 33; 35; 36; 37; 38; 39; 40; 41
- olvasási sebesség: 55; 45; 70; 95; 110; 85; 120; 140; 125; 160; 145; 155 szó/perc
- évfolyam: 2; 2; 2; 4; 4; 4; 6; 6; 6; 8; 8; 8
- nagyobb cipő: 6

## 8. Átlag, medián, módusz
Hol a **medián**, a középső adat? Nem a táblázat közepén: ==előbb sorba kell rendezni!== A számegyenesen a pöttyök maguktól sorba állnak. 12 adatnál a két középső átlaga: {magasság mediánja}. A **módusz** a leggyakoribb: {magasság módusza}. Az **átlag** {magasság átlaga}.

> megjegyzés: Húzd a pöttyöket! Melyik mozdul?

### Feliratok
- gyerek sor: gyerek
- magasság sor: magasság (cm)
- közepe felirat: a táblázat közepe: #
- nem medián: ez nem a medián!
- fele gyerek: # gyerek
- átlag név: átlag
- medián név: medián
- módusz név: módusz
- átlag sor: átlag: #
- medián sor: medián: #
- módusz sor: módusz: # (# gyerek)
- nincs módusz: nincs módusz
- átlag mond: mintha mind egyforma lenne
- medián mond: fele alatta, fele fölötte
- módusz mond: ez fordul elő legtöbbször
- alaphelyzet gomb: Eredeti adatok

### Adatok
- magasság átlaga: 158,5 cm
- magasság mediánja: 159 cm
- magasság módusza: 160 cm
- táblázat közepe: 163,5 cm

## 9. Összefoglalás
- **Oszlopdiagram:** kategóriák összehasonlítása.
- **Kördiagram:** rész az egészből; a szelet szöge `f/n * 360°` (`f`: gyakoriság, `n`: összes).
- **Vonaldiagram:** időben változó adat; meredekebb = gyorsabb változás.
- **Pontdiagram:** két szám ugyanarról; együtt nő ≠ okozza.
- **Medián:** előbb sorba rendezni!

==Előbb kérdezd: mit mutasson a diagram?==

### Feliratok
- össz oszlop: kategóriákat hasonlít össze
- össz kör: rész az egészből
- össz kör képlet: `α = [[f/n]] * 360°`
- össz vonal: változás időben
- össz pont: két szám ugyanarról
- össz pont sor: együtt nő ≠ okozza
- össz közép: átlag # · medián # · módusz #

<!-- Tanári megjegyzések:
  - Minden adat kitalált didaktikai példa (gyümölcsfelmérés, hőmérséklet, magasság–kartávolság, cipőméret–olvasás);
    a vásznon „kitalált adat” bélyeg. Valódi mérésként ne tanítsd.
  - A pontdiagram itt két mennyiség kapcsolatát mutatja (szórásdiagram); egyes tankönyvek a „pontdiagram” szót
    az egy tengelyen pöttyökkel ábrázolt gyakoriságra is használják – a 8. lépés számegyenese ilyen.
  - A pontdiagram tengelyei nem 0-tól indulnak (140 cm-től): pontdiagramnál ez szokásos, oszlopdiagramnál félrevezető.
  - A „kartávolság ≈ magasság” csak közelítő szabály; a vonal segédvonal, nem „trendvonal”.
  - A két kedvenc (2. lépés): többes választásnál a válaszok összege több az osztálylétszámnál, ezért kördiagram
    (amely az egészet osztja fel) nem készülhet belőle; oszlopdiagram igen.
-->
<!-- Matematikai ellenőrzés (2026-12-02, Python 3 és a lecke L.checks() / MatText.check függvénye, amelyet a QA minden képnél futtat):
  - Gyümölcs: 9 + 6 + 5 + 4 = 24; 1 diák = 360° : 24 = 15°; alma 9 · 15° = 135°, banán 90°, szőlő 75°, körte 60°;
    135 + 90 + 75 + 60 = 360.
  - Két kedvenc: 15 + 13 + 11 + 9 = 48 = 2 · 24 → 200 %; a szögek 225° + 195° + 165° + 135° = 720° (két teljes kör).
  - Párosító: 6; 4; 2 (12 fő) → 1/2; 1/3; 1/6; 8; 12; 4 (24 fő) → 1/3; 1/2; 1/6; 10; 5; 5 (20 fő) → 1/2; 1/4; 1/4.
    Mindhárom arányhármas különböző, így a párosítás egyértelmű.
  - Hőmérséklet: óránkénti változások +1; +2; +4; +3; +2; +2; +1; +1; 0; −1; −2; −3; −2; −2 → a legnagyobb emelkedés
    +4 °C (8 és 9 óra között, egyértelmű); a legmagasabb érték 20 °C (14 és 15 órakor).
  - Magasság: összeg 1902, 1902 : 12 = 158,5; rendezve 145; 152; 154; 156; 157; 158; 160; 160; 160; 163; 166; 171 →
    medián (158 + 160) : 2 = 159; módusz 160 (3 gyerek). A táblázat 6. és 7. sora: (171 + 156) : 2 = 163,5 ≠ 159.
  - Cipő–olvasás: évfolyamon belül nincs növekvő kapcsolat (2.: 30–55, 31–70, 32–45; 4.: 33–110, 34–95, 35–85;
    6.: 36–120, 37–140, 38–125; 8.: 39–160, 40–145, 41–155).
-->
