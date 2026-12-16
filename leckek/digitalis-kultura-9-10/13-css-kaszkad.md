# Hogyan lesz egy weblapból három teljesen más? – stíluslap, szelektor, kaszkád, dobozmodell
tantárgy: Digitális kultúra · évfolyam: 9–10. · témakör: 8. Publikálás a világhálón

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-9-10/13-css-kaszkad.md

  Az 1., az 5. és a 6. lépés („Tippelj!”) panelének első bekezdése a kérdés; a többi elmosódva látszik,
  és csak a tipp után válik olvashatóvá.

  A Csillagász szakkör, a klub.example webhely és minden szövege KITALÁLT (RFC 2606: az .example név
  nem létező cím). A böngésző semleges rajz, valódi böngésző neve, képe nem szerepel.

  A STÍLUSLAPOK (papír, kártya, napló) és a lépések CSS-szabályai VALÓDI CSS-kódok: a lecke beolvassa és
  lefuttatja őket (szelektor-illesztés, specifikusság, sorrend, öröklés, dobozmodell), és ebből rajzolja a
  lapot. Ha átírsz egy értéket (pl. „color: navy;” → „color: maroon;”), a lap is megváltozik.
  · A sor eleji » egy behúzási szint (a vásznon két szóköz). A { és } jelet \{ és \} alakban kell írni.
  · Amit a lecke ismer: elem (h1), osztály (.kiemelt), azonosító (#ido) szelektor, és ezek szóközzel
    (leszármazott: nav a); tulajdonságok: color, background, font-family (serif, sans-serif, monospace),
    font-size, font-weight, font-style, text-align, text-transform, text-decoration, display (block,
    inline, inline-block, none), width, box-sizing, padding, margin, border (és -top, -right, -bottom,
    -left), border-radius; hossz csak px-ben; színnév vagy #rrggbb. Ha valamit nem ismer, az önellenőrzés
    (QA) megnevezi a sort.
  · A HTML-fa (a jelölők neve, a class="kiemelt" és az id="ido") kódban rögzített; a szövegük innen jön.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: kipróbálom
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp! Nézzük meg!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- kitalált bélyeg: kitalált webhely
- egyszerűsítve bélyeg: egyszerűsített böngésző-modell
- webcím: klub.example
- css fájl: stilus.css
- oldal cím: Csillagász szakkör
- menü 1: Főoldal
- menü 2: Észlelések
- menü 3: Tagok
- fő h2: Következő észlelés
- fő idő: Péntek 20 óra, iskolaudvar
- fő szöveg: Hozz meleg ruhát! A távcsövet a klub hozza.
- lábléc: klub.example · 2026
- fa cím: HTML: a szerkezet
- stíluslap cím: CSS: a kinézet
- böngésző cím: a böngésző rajzolja
- papír név: papír
- kártya név: kártya
- napló név: napló
- papír 01: body \{
- papír 02: »font-family: serif;
- papír 03: »color: navy;
- papír 04: »background: oldlace;
- papír 05: \}
- papír 06: header \{
- papír 07: »text-align: center;
- papír 08: »border-bottom: 3px solid;
- papír 09: \}
- papír 10: nav \{ text-align: center; \}
- papír 11: nav a \{
- papír 12: »color: maroon;
- papír 13: \}
- papír 14: h2 \{ font-style: italic; \}
- papír 15: .kiemelt \{
- papír 16: »font-weight: bold;
- papír 17: \}
- papír 18: img \{ border: 3px solid; \}
- papír 19: footer \{
- papír 20: »text-align: center;
- papír 21: »color: dimgray;
- papír 22: \}
- kártya 01: body \{
- kártya 02: »font-family: sans-serif;
- kártya 03: »color: darkslategray;
- kártya 04: »background: lavender;
- kártya 05: \}
- kártya 06: header \{
- kártya 07: »background: teal;
- kártya 08: »color: ivory;
- kártya 09: »padding: 4px 12px;
- kártya 10: \}
- kártya 11: nav a \{
- kártya 12: »display: inline-block;
- kártya 13: »color: teal;
- kártya 14: »background: ivory;
- kártya 15: »padding: 2px 10px;
- kártya 16: »border-radius: 12px;
- kártya 17: \}
- kártya 18: main \{
- kártya 19: »background: ivory;
- kártya 20: »border: 2px solid teal;
- kártya 21: »padding: 0 12px;
- kártya 22: \}
- kártya 23: h2 \{
- kártya 24: »color: teal;
- kártya 25: »text-transform: uppercase;
- kártya 26: \}
- kártya 27: .kiemelt \{ color: crimson; \}
- napló 01: body \{
- napló 02: »font-family: monospace;
- napló 03: »font-size: 16px;
- napló 04: »color: black;
- napló 05: »background: beige;
- napló 06: \}
- napló 07: h1 \{
- napló 08: »color: darkgreen;
- napló 09: »text-transform: uppercase;
- napló 10: »border-bottom: 4px dashed;
- napló 11: \}
- napló 12: nav a \{
- napló 13: »display: block;
- napló 14: »color: black;
- napló 15: »border-left: 6px solid;
- napló 16: »padding-left: 8px;
- napló 17: »margin: 4px 0;
- napló 18: \}
- napló 19: .kiemelt \{
- napló 20: »background: palegreen;
- napló 21: \}
- napló 22: h2 \{ color: darkgreen; \}
- napló 23: footer \{
- napló 24: »border-top: 2px solid;
- napló 25: \}
- alapstílus sor: a \{ color: #0000ee; \}

## 1. Ugyanaz a lap – háromféle?
Ugyanannak a klubnak a weblapját látod háromféle kinézetben. ==Hány helyen különbözik a három lap HTML-kódja? Tippelj!==

A HTML-kód ==egy betűben sem== különbözik. Csak a **stíluslap** más: egy külön fájl, a `"stilus.css"`. Ezt a **CSS** nyelvén írják (Cascading Style Sheets: lépcsőzetes stíluslapok), és azt írja le, hogyan nézzenek ki a lap elemei.

### Feliratok
- tipp kérdés: Hány helyen különbözik a három lap HTML-kódja?
- mindenhol tipp: szinte mindenhol
- néhány tipp: néhány helyen
- sehol tipp: sehol
- html eltérés felirat: HTML: # eltérő sor
- css sorok felirat: stilus.css: # sor

## 2. Tartalom és stílus külön fájlban
A HTML a **tartalom** és a **szerkezet**: cím, menü, bekezdés (dk 7–8/08). A kinézetet a stíluslap adja, amelyet a HTML egyetlen `"<link>"` sora **csatol**. ==Cseréld a stíluslapot: a fa nem változik, a lap teljesen átalakul.== Ez a **tartalom és a stílus szétválasztása**.

> megjegyzés: A jó szerkezet a képernyőolvasónak is kell (12. lecke).

### Feliratok
- link sor: <link rel="stylesheet" href="#">
- csatol felirat: ez az egy sor csatolja
- változatlan felirat: a fa változatlan
- nincs gomb: stíluslap nélkül
- nincs felirat: csak a böngésző alapstílusa

## 3. Szabály: kit és hogyan?
Egy CSS-**szabály** két részből áll. A **szelektor** kiválasztja az elemeket, a kapcsos zárójelben a **deklarációk** (tulajdonság: érték) megmondják, hogyan nézzenek ki. ==Az elem-szelektor minden ilyen elemet kiválaszt, az osztály a megjelölteket, az azonosító egyetlen elemet.== Próbáld ki mindhármat!

### Feliratok
- szabály elem: p \{ background: gold; \}
- szabály osztály: .kiemelt \{ background: gold; \}
- szabály azonosító: #ido \{ background: gold; \}
- elem gomb: elem: p
- osztály gomb: osztály: .kiemelt
- azonosító gomb: azonosító: #ido
- szelektor felirat: szelektor
- tulajdonság felirat: tulajdonság
- érték felirat: érték
- deklaráció felirat: deklaráció
- elem sor: minden p elem
- osztály sor: minden class="kiemelt"
- azonosító sor: az egyetlen id="ido"
- találat felirat: # elem
- szelektorok cím: Mit választ ki?

## 4. Öröklés: lefolyik a fán
Ha a `"body"` kap egy színt, a benne lévő elemek is ilyen színűek lesznek: ez az **öröklés**. A szín és a betűtípus öröklődik, a szegély nem. ==Ami saját szabályt kap, az nem örököl:== a hivatkozás színét a böngésző **alapstílusa** adja. Próbáld ki a három szabályt!

### Feliratok
- öröklés szín: body \{ color: crimson; \}
- öröklés betű: body \{ font-family: monospace; \}
- öröklés szegély: body \{ border: 3px solid crimson; \}
- szín gomb: color
- betű gomb: font-family
- szegély gomb: border
- örököl felirat: örökli
- saját felirat: saját szabálya van
- nem öröklődik felirat: nem öröklődik
- alapstílus felirat: a böngésző alapstílusa:
- öröklődik cím: Öröklődik?
- igen felirat: igen
- nem felirat: nem

## 5. Kaszkád: ki nyer, ha ütköznek?
Két szabály ugyanannak a bekezdésnek más színt ad. ==Melyik nyer? Tippelj!==

Sokan azt hiszik, a sorrend dönt. A böngésző előbb **pontozza** a szelektorokat: azonosító, osztály, elem (**specifikusság**). A pontosabb nyer. ==Csak egyenlő pontszámnál dönt a sorrend:== a később írt nyer. Ez a **kaszkád**. Próbáld ki!

### Feliratok
- tipp kérdés 5: Milyen színű lesz a kiemelt bekezdés?
- navy tipp: navy (sötétkék)
- crimson tipp: crimson (bíbor)
- függ tipp: a böngészőtől függ
- kaszkád osztály: .kiemelt \{ color: crimson; \}
- kaszkád azonosító: #ido \{ color: crimson; \}
- kaszkád elem: p \{ color: crimson; \}
- kaszkád leszármazott: main p \{ color: crimson; \}
- kaszkád másik: p \{ color: navy; \}
- sorrend gomb: sorrend cseréje
- szelektor gomb: másik szelektor
- azonosító oszlop: azonosító
- osztály oszlop: osztály
- elem oszlop: elem
- sor felirat: #. sor
- nyer felirat: nyer
- pontosabb felirat: a pontosabb szelektor nyer
- döntetlen felirat: egyenlő – a később írt nyer
- célpont felirat: <p id="ido" class="kiemelt">

## 6. A doboz szélesebb, mint a width
==Milyen széles lesz ez a doboz a lapon? Tippelj!==

==A `"width"` csak a tartalom szélessége:== a **belső margó** és a **szegély** még hozzáadódik, a **külső margó** csak helyet foglal. A `"border-box"` a szegélyig mér.

### Feliratok
- tipp kérdés 6: Milyen széles lesz ez a doboz a lapon?
- kicsi tipp: # px
- közép tipp: # px
- nagy tipp: # px
- doboz 1: main \{
- doboz 2: »width: #px;
- doboz 3: »padding: #px;
- doboz 4: »border: #px solid;
- doboz 5: »margin: #px;
- doboz 6: »box-sizing: border-box;
- doboz 7: \}
- tartalom felirat: tartalom
- belső margó felirat: belső margó
- szegély felirat: szegély
- külső margó felirat: külső margó
- teljes felirat: a doboz szélessége: # px
- képlet felirat: # = # px
- helyfoglalás felirat: helyet foglal: # px
- belső margó csúszka: Belső margó (padding)
- szegély csúszka: Szegély (border)
- dobozméret gomb: box-sizing váltása

### Adatok
- doboz szélessége: 300 px
- kezdő belső margó: 20 px
- kezdő szegély: 5 px
- kezdő külső margó: 30 px

## 7. Harminc lap, egy stíluslap
A klub webhelyén {lapok száma} van. A klub színe megváltozik. Ha a színt minden elemre külön írtad (a HTML `"style"` attribútumával), sok helyen kell átírni. ==A közös stíluslapban csak néhány sor változik, és minden lap egyszerre követi.== Próbáld ki mindkét módszert!

> megjegyzés: Ugyanez az elv, mint a szövegszerkesztő stílusainál (dk 5–6/10).

### Feliratok
- régi klubszín: teal
- új klubszín: purple
- kézzel gomb: átírom elemenként
- stíluslapban gomb: átírom a stíluslapban
- webhely cím: klub.example – # lap
- inline cím: a lapok HTML-jében:
- inline 1: <header style="background: #">
- inline 2: <a href="…" style="color: #">
- inline 3: <h2 style="color: #">
- inline 4: <main style="border: 2px solid #">
- inline számláló: # helyen, # lapon
- stíluslap számláló: # sor, egy fájlban
- válassz felirat: Válassz módszert!

### Adatok
- lapok száma: 30 lap

## 8. Több lap, közös menü
Egy **webhely** több lapból áll. Mindegyik HTML ugyanazt a stíluslapot csatolja, és ugyanaz a menü van rajta. A menü **hivatkozásai** a többi lapra mutatnak: a `"tagok.html"` **relatív** cím, a mostani lap mappájához képest. ==Kattints a menüre a böngészőben!== Egy **tartalomkezelő rendszer** ezt gépesíti (14. lecke).

### Feliratok
- mappa név: klub/
- képmappa név: kepek/
- fájl 1: index.html
- fájl 2: eszlelesek.html
- fájl 3: tagok.html
- kép fájl: hold.png
- fájlok cím: a webhely fájljai
- kód cím: a menü kódja minden lapon:
- kattints felirat: Kattints a menüre!
- relatív felirat: relatív cím: a lap mappájához képest
- csatolja felirat: mind ezt csatolja
- észlelések h2: Eddigi észlelések
- észlelés 1: Október: a Hold kráterei
- észlelés 2: November: a Jupiter holdjai
- észlelés 3: December: a Fiastyúk
- tagok h2: Csatlakozz!
- tagok 1: Kilencediktől bárki jöhet.
- tagok 2: Jelentkezés a fizikaszertárban.

## 9. Összefoglalás: egy fa, sok ruha
Egy weblapból azért lehet három teljesen más, mert ==a tartalom a HTML-ben, a kinézet a stíluslapban van==. A **szelektor** kiválaszt, az **öröklés** lefelé terjeszt, a **kaszkád** dönt ütközéskor, a **dobozmodell** méretez. Ha a webhely új ruhát kap, a tartalomhoz nem kell nyúlni.

### Feliratok
- összefoglaló cím: Egy HTML-fa + egy stíluslap = a lap képe
- szelektor kártya: szelektor
- szelektor szöveg: kiválasztja, mely elemekre hat a szabály
- öröklés kártya: öröklés
- öröklés szöveg: a szín és a betű lefolyik a fán
- kaszkád kártya: kaszkád
- kaszkád szöveg: ütközéskor a pontosabb, egyenlőnél a később írt nyer
- doboz kártya: dobozmodell
- doboz szöveg: rétegek: tartalom, belső margó, szegély, külső margó

<!-- Tanári megjegyzések és források:
  - KITALÁLT példa: a Csillagász szakkör, a klub.example webhely (RFC 2606), a lapok szövege és a 30 lapos
    webhely. A három stíluslap a lecke saját CSS-kódja; a betűk a projekt három betűtípusa (a „serif” a
    Fraunces, a „sans-serif” a Bricolage Grotesque, a „monospace” a JetBrains Mono – a valódi böngésző a
    saját alapbetűit használná).
  - SPECIFIKUSSÁG – forrás: W3C Selectors Level 4, 15. fejezet „Calculating a selector’s specificity”
    (Working Draft, 2026-01-22; https://www.w3.org/TR/selectors-4/#specificity-rules, megnézve 2026-12-16):
    A = az azonosító-szelektorok, B = az osztály-, attribútum-szelektorok és pszeudo-osztályok, C = az
    elem-szelektorok és pszeudo-elemek száma, a * nem számít; előbb A-t, egyenlőségnél B-t, majd C-t
    hasonlítja. MDN, Specificity (utolsó módosítás 2026-09-22; https://developer.mozilla.org/en-US/docs/Web/
    CSS/Guides/Cascade/Specificity, megnézve 2026-12-16): „ID – CLASS – TYPE” három oszlop; egyenlő
    pontszámnál „the last declared style gets precedence”; a közvetlenül kiválasztott elem stílusa mindig
    erősebb az örököltnél.
  - KASZKÁD ÉS ÖRÖKLÉS – forrás: W3C CSS Cascading and Inheritance Level 4 (CR Snapshot, 2022-01-13;
    https://www.w3.org/TR/css-cascade-4/, megnézve 2026-12-16): a rendezés sorrendje eredet és fontosság,
    környezet, specifikusság, megjelenési sorrend („The last declaration in document order wins.”); ha nincs
    kaszkádolt érték, az öröklődő tulajdonság a szülő számított értékét, a többi a kezdőértékét kapja.
  - DOBOZMODELL – forrás: MDN, Introduction to the CSS basic box model (utolsó módosítás 2026-09-22;
    megnézve 2026-12-16): box-sizing: content-box (alapérték) mellett a width a tartalomterület mérete, a
    belső margó, a szegély és a külső margó kívül adódik hozzá; border-box mellett a width a szegély
    külső széléig mér.
  - A HIVATKOZÁS SZÍNE: a HTML szabvány ajánlott megjelenítése szerint „:link { color: #0000EE; }”
    (WHATWG HTML, Rendering 15.3.4); a lecke a látogatott (lila) színt nem modellezi.
  - BÖNGÉSZŐS ÖSSZEVETÉS: a lecke modelljét (minden elem színe, háttere, betűcsaládja, -vastagsága,
    igazítása, szegélye, belső margója, megjelenítési módja a három stíluslappal és a lépések szabályaival)
    a lecke készítője egy valódi, Chromium alapú böngészőben (Chromium 159, fej nélküli, 2026-12-16) is
    lefuttatta, getComputedStyle-lal: 17 eset (3 stíluslap, a 3., 4. és 5. lépés minden szabálya), 7616
    számított érték – a modell mind egyezett, két ismert böngésző-sajátosságot kivéve: (1) a böngésző a
    „font-family: monospace” mellett az alap betűméretet 16 helyett 13 px-re veszi (régi örökség; a napló
    stíluslap ezért írja ki a 16 px-et, a 4. lépés betűtípus-példájában a modell 16 px-szel rajzol);
    (2) a „serif” alapbetűt a böngésző a nevén adja vissza (Times New Roman). A dobozszélességet (6. lépés)
    hat beállítással mértük (offsetWidth): mind egyezett. A hivatkozás alapszíne a böngészőben is
    rgb(0, 0, 238), azaz #0000ee.
  - MODELL-EGYSZERŰSÍTÉSEK (a „egyszerűsített böngésző-modell” bélyeg): nincs !important, nincs style
    attribútum a kaszkádban (a 7. lépés csak megszámolja, hány helyen kellene), nincs @media, rétegek,
    pszeudo-osztály (:hover), vesszős szelektorlista, gyerek- (>) és testvér-kombinátor; hossz csak px-ben;
    a böngésző alapstílusából csak a lecke elemeinek alapértékei (pl. h1: 32 px, félkövér; p: 16 px margó;
    a: #0000ee, aláhúzva); a függőleges margókat csak testvérelemek között vonja össze (a szülő–gyerek
    összevonás hiányzik, ezért a lap teteje kicsit lejjebb kezdődik, mint a valódi böngészőben); a sor
    magassága a betűméret 1,3-szerese; az inline elem belső margója is növeli a sort (valódi böngészőben
    ehhez inline-block kell – a stíluslapok ezért ezt használják). A body háttere a valódi böngészőhöz
    hasonlóan az egész ablakot kitölti. A lap a vetítés miatt 137,5 %-os nagyításban látszik (16 px = 22
    képpont a vásznon).
  - A 7. lépés számlálója a modellből számol: minden lapon megszámolja azokat a deklarációkat, amelyek a
    régi klubszínt adják egy elemnek (ennyi style attribútumot kellene átírni), és a stíluslap sorait,
    amelyekben a régi szín áll.
  - A 8. lépés lapjain a menü kódja szó szerint azonos (nincs „aktuális lap” osztály), ezért ott a
    Főoldal sem félkövér; az 1–5. lépés lapján a Főoldal hivatkozás class="kiemelt".
  - Kapcsolódás: dk 5–6/10 (szövegszerkesztő stílusai), dk 7–8/08 (jelölőnyelv, szerkezet, újratördelés,
    egy stílusszabály több lapon), 12. lecke (szerkezet a képernyőolvasónak), 14. lecke (a lap útja a
    szerverig, tartalomkezelő rendszer).
-->
