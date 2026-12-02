# Milyen gyorsan telik meg a váza? – megfeleltetés, grafikon
tantárgy: Matematika · évfolyam: 7–8. · témakör: 7. A függvény fogalmának előkészítése

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/matematika-7-8/08-grafikon-vaza.md
  Feliratban a # jel helyére a lecke számot ír.
  Képlet a szövegben `…` között (* → ·, - → −, |-> → ↦).
  A vázák méretei kitalált, de valószerű számok; minden grafikont a lecke számol ki belőlük,
  ezért ha egy profilt átírsz, a rajz, a grafikon és a kiírt sebességek is vele változnak.
-->
<!-- kitalált példa -->

## Közös

### Feliratok
- idő tengely: idő (s)
- magasság tengely: magasság (cm)
- henger név: henger
- alul széles név: alul széles
- alul keskeny név: alul keskeny
- gömbhas név: gömbhas
- homokóra név: homokóra
- saját név: saját váza
- tippelj: Tippelj előbb!

### Adatok
- váza magassága: 20 cm
- vízsugár: 25 cm³/s
- henger alapterülete: 50 cm²
<!-- A vázák belső sugara alulról fölfelé, egyenlő magasságközönként: az első szám az alján, az utolsó a
     peremen érvényes. A lecke sima ívet húz a pontokon át (két pont között nem lesz szélesebb vagy
     keskenyebb a szomszédainál); a rajz és a grafikon ugyanebből a profilból számol. -->
- alul széles profil: 8; 6,5; 5; 3,5; 2 cm
- alul keskeny profil: 2; 3,5; 5; 6,5; 8 cm
- gömbhas profil: 3; 6,5; 7,5; 6; 3; 2,5 cm
- homokóra profil: 6; 4; 2; 4; 6 cm

## 1. A szabálygép
A gép minden bedobott számhoz **pontosan egy** számot ad ki. Ez egy **megfeleltetés**: a bemenetek halmazának minden eleméhez hozzárendel egy elemet a kimenetek halmazából. A nyíl mutatja, mi mihez tartozik. ==Találd ki a szabályt!==

> megjegyzés: Dobj be te is számokat (kattints rájuk bal oldalt), és csak utána nézd meg a szabályt!

### Feliratok
- szabálygép: SZABÁLYGÉP
- bemenetek: bemenetek
- kimenetek: kimenetek
- titok: ?
- bemenet csúszka: bemenet (x)
- bedobom gomb: Bedobom!
- szabály gomb: Mutasd a szabályt!
- egy kimenet: minden bemenethez pontosan egy kimenet tartozik

### Adatok
<!-- A szabály legyen elsőfokú (a · x + b, b ≠ 0) – a 2. lépés erre épül. -->
- gép szabálya: 2x + 1
- gép bemenetei: 0; 1; 2; 3; 4; 5
- bemutató bemenetek: 3; 1; 4

## 2. Értéktáblázat és grafikon
Az `(x; y)` párokat táblázatba írjuk, aztán **pontként** ábrázoljuk. Jobbra haladva a pontok emelkednek: a grafikon **nő**. Egyenes arányosság? **Nem:** az egyenes nem megy át az origón, és az `y : x` hányados nem állandó. ==Nem minden növekvő grafikon egyenes arányosság.==

> megjegyzés: Húzd a pontot, vagy használd a csúszkát!

### Feliratok
- x fejléc: x
- y fejléc: y
- hányados fejléc: y : x
- nő: jobbra haladva nő
- nem origó: nem megy át az origón
- arányos lenne: ez lenne arányos:
- nem állandó: nem állandó!
- pont csúszka: x (a kiemelt pár)

## 3. Henger alakú váza
Egyenletes vízsugár ({vízsugár}) tölti a hengert. Minden másodpercben ugyanannyit emelkedik a víz, ezért a magasság–idő grafikon **egyenes**, és átmegy az origón. ==Kétszer annyi idő alatt kétszer olyan magas a víz:== ez **egyenes arányosság**.

képlet: h = Q * t / A

> megjegyzés: *Q* a vízsugár, *A* az alapterület. Gyengítsd a vízsugarat!

### Feliratok
- t fejléc: t (s)
- h fejléc: h (cm)
- h per t fejléc: h : t
- állandó hányados: a hányados állandó → egyenes arányosság
- vízsugár csúszka: vízsugár (Q)
- tele: tele

### Adatok
- henger időpontjai: 0; 10; 20; 30; 40 s

## 4. Tippelj előbb!
Most egy **gömbhasú** vázát töltünk ugyanazzal a vízsugárral. Alul keskeny, középen öblös, fent szűk a nyaka. Melyik grafikon lesz az igazi: *A*, *B* vagy *C*? ==Válassz, mielőtt elindítjuk!==

> megjegyzés: Hol emelkedik majd gyorsan a víz, és hol lassan?

### Feliratok
- tipp kérdés: Melyik grafikon lesz az igazi?
- a tipped: a tipped
- talált: talált!
- nem talált: nem ez
- igazi: valójában így telik

## 5. A meredekség a sebesség
Ahol a váza **keskeny**, ott kevés víz is sokat emel: a víz gyorsan emelkedik, a grafikon **meredek**. Ahol **széles**, lassan – a grafikon **lapos**. ==A meredekség a vízszint sebessége:== `Q : A` (*A*: a vízfelszín területe).

> megjegyzés: Válassz vázát, vagy húzd a pöttyöket: tervezz sajátot!

### Feliratok
- meredek: keskeny → meredek
- lapos: széles → lapos
- emelkedés: emelkedés
- egyenletes: mindenhol egyforma széles → egyenes
- fogantyú csúszka: a kijelölt pötty (sugár)
- húzd: húzd a pöttyöket!

## 6. Tévhit: a grafikon a váza képe?
Ennek a vázának **egyenes** a fala. Akkor a grafikonja is egyenes? **Nem!** Alul keskeny: ott a víz gyorsan emelkedik. Fent sokkal szélesebb: ott sokkal lassabban. ==A grafikon a vízszint változását mutatja, nem a váza alakját.==

> megjegyzés: Húzd a csúszkát: hol meredek a görbe?

### Feliratok
- egyenes fal: egyenes fal
- egyenes fal kérdés: egyenes fal → egyenes grafikon?
- valójában görbe: valójában görbe!
- alul: alul
- fent: fent
- sugárarány: sugarak aránya
- lassabban: fent ennyiszer lassabb
- szint csúszka: vizsgált vízszint (h)

## 7. Mit mesél a grafikon?
Megtöltjük a homokóra alakú vázát, várunk, aztán egyenletesen leengedjük a vizet. A grafikon először **nő**, majd **állandó**: ez a **maximum**. Aztán **csökken**, és ahol a váza kiürül, ott **metszi** az idő tengelyt. ==Domb alakú grafikon – de nincs benne domb!==

> megjegyzés: Húzd az idő csúszkát!

### Feliratok
- nő szakasz: nő
- állandó szakasz: állandó
- csökken szakasz: csökken
- maximum: maximum
- metszéspont: metszéspont
- töltés: töltés
- várakozás felirat: várakozás
- leengedés felirat: leengedés
- domb: domb alakú – de nincs benne domb!
- idő csúszka: idő (t)

### Adatok
- várakozás: 20 s
- leengedés: 50 cm³/s

## 8. Ugyanannyi víz, szélesebb henger
Mindig {kiöntött víz} vizet öntünk egyre szélesebb hengerekbe. **Kétszer akkora** alapterületen **fele** olyan magas a víz: ez **fordított arányosság**, a szorzat állandó: `A * h = V`. A grafikonja ==nem csökkenő egyenes, hanem egyre laposabb görbe.==

> megjegyzés: Húzd a csúszkát: mennyi lesz a szorzat?

### Feliratok
- alapterület tengely: alapterület (cm²)
- csökkenő egyenes: csökkenő egyenes?
- nem egyenes: nem egyenes – görbe!
- fele: kétszer akkora alap → fele olyan magas víz
- alapterület csúszka: alapterület (A)
- szorzat állandó: a szorzat mindig ugyanannyi

### Adatok
- kiöntött víz: 1200 cm³
- alapterületek: 60; 80; 100; 120; 150; 200; 240; 300 cm²

## 9. Összefoglalás: párosítsd!
- **Megfeleltetés:** minden bemenethez pontosan egy kimenet.
- A grafikon az értékpárok **pontjaiból** áll.
- Keskeny rész → **meredek**, széles → **lapos**; henger → egyenes.
- **Egyenes arányosság:** egyenes az origón át. **Fordított:** a szorzat állandó, görbe.

==Melyik grafikon melyik vázáé?== Kattints egy vázára, majd a grafikonjára!

### Feliratok
- párosító kérdés: Melyik grafikon melyik vázáé?
- jó pár: jó pár!
- rossz pár: nem ez a párja
- kész: Mind a négy pár megvan!
- megoldás gomb: Megoldás
- újra gomb: Újra
- össz keskeny: keskeny → meredek
- össz széles: széles → lapos
- össz henger: henger → egyenes

<!-- Matematikai ellenőrzés (2026-12-02, Python 3 + a lecke L.checks() függvénye, a QA minden képnél futtatja):
  - Szabálygép: y = 2x + 1 → 0 ↦ 1, 1 ↦ 3, 2 ↦ 5, 3 ↦ 7, 4 ↦ 9, 5 ↦ 11; y : x = 3; 2,5; ≈ 2,33; 2,25; 2,2 – nem állandó.
  - Henger: A = 50 cm², Q = 25 cm³/s → h = Q · t / A = 0,5 · t; t = 0; 10; 20; 30; 40 s → h = 0; 5; 10; 15; 20 cm;
    megtelés 1000 cm³ / 25 cm³/s = 40 s. A modul E.h(V) = V / 50 pontosan (eltérés < 1e-9 cm).
  - Csonkakúp (alul széles / alul keskeny, sugár 2 → 8 cm, 20 cm magas): V = π/3 · 20 · (64 + 16 + 4) ≈ 1759,3 cm³ →
    ≈ 70,4 s. Emelkedési sebesség Q / (π r²): r = 2 cm → ≈ 1,99 cm/s; r = 8 cm → ≈ 0,12 cm/s; arány (8/2)² = 16.
  - Gömbhas ≈ 1919 cm³ (≈ 76,8 s), homokóra ≈ 1061 cm³ (≈ 42,4 s) – a sima ív (PCHIP) csonkakúp-szeletenként pontos
    összegéből; Python-prototípussal is ellenőrizve.
  - Homokóra-program: töltés ≈ 42,4 s + várakozás 20 s + leengedés 1061 / 50 ≈ 21,2 s → kiürül t ≈ 83,7 s-nál.
  - Fordított arányosság: 1200 cm³ / A → A = 60; 80; 100; 120; 150; 200; 240; 300 cm² → h = 20; 15; 12; 10; 8; 6; 5; 4 cm;
    A · h = 1200 mindegyiknél. A (60; 20) és (300; 4) ponton átmenő egyenes A = 120-nál 16 cm-t adna, a valódi 10 cm.
  - Modell-egyszerűsítés: a vízsugár egyenletes, a leengedés is egyenletes (pl. szivattyúval – lyukon át kifolyva
    nem az lenne), a fal vastagsága és a víz hullámzása elhanyagolva; a rajz méretarányos (függőlegesen a vázák és a
    grafikonok magasság-tengelye ugyanazzal a léptékkel). -->
