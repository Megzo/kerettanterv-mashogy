# Hány dia kell egy hárommásodperces mozgáshoz? – kulcskocka, időzítés, automatikus és interaktív bemutató
tantárgy: Digitális kultúra · évfolyam: 7–8. · témakör: 5. Bemutatókészítés

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-7-8/09-animacio.md

  Az 1. és a 4. lépés „Tippelj!” lépés: a panel első bekezdése a kérdés, a többi csak a tipp után olvasható.
  A feliratokban a # jel helyére a lecke számot ír: a képkockák számát, a köztes helyeket, a kör hosszát a lecke
  az alábbi adatokból számolja (képkocka/másodperc, a mozgás hossza, a dia időtartama). Kézzel kiírt eredmény nincs.
  A diák, a labda és a sportnap kitalált példák (a lecke saját rajzai).
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: kipróbálom
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp! Nézzük meg!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- sematikus bélyeg: sematikus rajz
- modell bélyeg: modell
- kitalált bélyeg: kitalált példa
- kulcskocka felirat: kulcskocka
- idő tengely: idő (s)
- lejátszás gomb: Lejátszás

### Adatok
- képfrekvencia: 24 kocka/s
<!-- forrás: SMPTE ST 194:2002 (stabilizálva 2012), 4. pont: „The standard frame rate for motion-picture projection is
     24 frames per second” (pub.smpte.org/doc/st194/20020726-pub/st0194-2002_stable2012.pdf, lekérdezve: 2026-12-08);
     a hangosfilmmel 1927-től ez a szabvány (Encyclopaedia Britannica: Motion-picture technology, „Introduction of
     sound” – keresési találat, 2026-12-08). Ugyanez az érték, mint a dk 5–6/14-hang-video leckében. -->
- mozgás hossza: 3 s
<!-- forrás: a lecke beállítása (a terv 09-es briefje: hárommásodperces mozgás); 3 · 24 = 72 képkocka (a lecke számolja) -->

## 1. Hány képet kell megrajzolnod?
Egy **prezentáció** diáján a labda {mozgás hossza} alatt gurul át. A lejátszás sebessége {képfrekvencia}. ==Hány képet kell neked megrajzolnod? Tippelj!==

Csak kettőt: a kezdő- és a véghelyzetet. Ezek a **kulcskockák**. ==A köztes képeket a gép számolja ki.==

### Feliratok
- tipp kérdés 1: Hány képet kell megrajzolnod a mozgáshoz?
- mind tipp: mindet, kockánként egyet
- másodperc tipp: másodpercenként egyet
- kettő tipp: csak kettőt
- dia cím 1: Gurul a labda
- szorzás felirat: # s · # kocka/s
- kockaszám felirat: = # képkocka
- kulcs sor felirat: # kulcskocka: te adod meg
- köztes sor felirat: # köztes kép: a gép számolja

## 2. Kulcskocka és köztes képek
A két **kulcskocka** a labda kezdő- és véghelyzete. A köztes képkockákon a gép egyenlő részekre osztja az utat: ez az **interpoláció**. ==Húzd a csúszkát, vagy vidd máshová a véghelyzetet!==

> megjegyzés: A labda egy **multimédiás objektum**. A gép ugyanígy számolja a méretét, a színét és az átlátszóságát is.

### Feliratok
- interpoláció cím: A gép kiszámolja a köztes helyeket
- kezdő felirat: kezdőhelyzet
- vég felirat: véghelyzet – húzd!
- kocka felirat: #. kocka
- kocka idő felirat: idő: # s
- út felirat: megtett út: (# − 1) / # = # %
- lépés felirat: kockánként az út # %-a
- kocka csúszka: Képkocka sorszáma

## 3. Egyenletes vagy gyorsuló–lassuló?
A felső labda az első kockán rögtön teljes sebességgel indul, és a végén egy pillanat alatt megáll. ==Valódi tárgy így nem mozog:== fel kell gyorsulnia, le kell lassulnia. Az alsónál a köztes képek ezért a két végén sűrűbbek.

> megjegyzés: A te programodban ez a beállítás más néven szerepelhet.

### Feliratok
- easing cím: Egyformán lép, vagy gyorsul és lassul?
- egyenletes felirat: egyenletes
- gyorsul lassul felirat: gyorsul – lassul
- út tengely: megtett út (%)
- lépés cím: Ennyit lép kockánként:
- eleje oszlop: az elején
- közép oszlop: középen
- százalék felirat: # %
- tévhit kérdés 3: Az egyenletes mozgás a természetes.
- tévhit válasz 3: A valódi tárgy gyorsul és lassul.

## 4. Pattogó labda
Most a labda pattog. A vízszintes helye egyenletesen nő, a magassága a fent–lent kulcskockák között változik. ==Melyik beállítással pattog úgy, mint egy igazi labda? Tippelj!==

A leeső labda a padlóig gyorsul. ==Lefelé gyorsulnia, fölfelé lassulnia kell.== A pályája, a **mozgásvonal** így lesz íves.

> megjegyzés: Ívet csomópontokkal is rajzolhatsz (dk 7–8/10).

### Feliratok
- tipp kérdés 4: Melyik beállítással pattog úgy, mint egy igazi labda?
- egyenletes tipp: egyenletes
- gyorsul lassul tipp: gyorsul – lassul
- esés tipp: lefelé gyorsul, fölfelé lassul
- sávok cím: Két tulajdonság, két idősáv
- vízszintes sáv: vízszintes hely: # kulcskocka
- magasság sáv: magasság: # kulcskocka
- fent felirat: fent
- lent felirat: lent
- puha felirat: a padló előtt lelassul
- robot felirat: egyenes cikcakk
- igazi felirat: a padlón a leggyorsabb

## 5. Időzítés: mikor indul?
Egy dián több objektum is mozoghat. Mindegyiknek megadod, mikor induljon: **kattintásra**, **az előzővel együtt** vagy **az előző után**, akár késleltetéssel. ==Az idősáv mutatja a sorrendet.== Állítsd be a vásznon, és kattints!

> megjegyzés: **Lényegkiemelés:** csak az mozogjon, amiről épp beszélsz (dk 5–6/12).

### Feliratok
- időzítés cím: Ki mikor indul?
- dia cím 5: Tavaszi sportnap
- meghívó felirat: Gyere el te is!
- szöveg sor: szöveg
- nap sor: nap
- labda sor: labda
- kattintásra felirat: kattintásra
- együtt felirat: az előzővel együtt
- után felirat: az előző után
- kattintás jel felirat: #. kattintás
- összesen felirat: # kattintás · a mozgás összesen # s
- kattints felirat: Kattints a panelen!
- kattintás gomb: Kattintás (léptetés)
- váltás felirat: kattintással váltasz
- késleltetés csúszka: A labda késleltetése
- elölről gomb: Elölről

### Adatok
<!-- forrás (az alábbiakra): a lecke beállítása (kitalált példa); a labda gurulása a mozgás hossza (3 s) -->
- szöveg megjelenése: 0,5 s
- nap beúszása: 1 s
- labda késleltetése: 0,5 s

## 6. Magától, körbe-körbe
Az aulában vagy egy kiállításon nincs, aki kattintson. **Automatikus lejátszásnál** minden dia megadott ideig látszik, az utolsó után a bemutató elölről kezdi. ==Állítsd be a dia időtartamát:== a lecke kiszámolja, mennyi egy kör, és hányszor fut le egy szünetben.

### Feliratok
- automatikus cím: Reklám az aulában: körbe-körbe
- dia 1 cím: Tavaszi sportnap
- dia 2 cím: Futóverseny
- dia 3 cím: Kosárlabda
- dia 4 cím: Kötélhúzás
- dia 5 cím: Gyere el te is!
- kör felirat: 1 kör: # dia · # s = # s
- szünet felirat: egy # perces szünetben: #-szor
- maradék felirat: (és még # s)
- elölről felirat: elölről kezdi – nem kell kattintani
- időtartam csúszka: Egy dia ideje
- most felirat: most: #. dia

### Adatok
- dia időtartama: 6 s
<!-- forrás: a lecke beállítása (kitalált példa); 5 dia · 6 s = 30 s, 10 perc = 600 s → 20 kör (a lecke számolja) -->
- szünet hossza: 10 perc
<!-- forrás: a lecke beállítása (kitalált példa: egy tízperces szünet) -->

## 7. Elágazó bemutató
Tévhit: a bemutató mindig az 1. diától az utolsóig megy. Egy **hivatkozás** vagy gomb bármelyik diára ugorhat, vissza is. A diák és a hivatkozások együtt a **dokumentum belső szerkezete**: egy gráf. ==Kattints a dián a gombokra vagy a gráf köreire!==

### Feliratok
- elágazó cím: Kvíz: a gombok más-más diára visznek
- kvíz kérdés: Hány képkocka/s a mozifilm?
- jó gomb: # kocka/s
- rossz gomb: 100 kocka/s
- jó dia cím: Jó válasz!
- tovább gomb: Tovább
- rossz dia cím: Próbáld újra!
- vissza gomb: Vissza a kérdéshez
- vége dia cím: Vége – köszönöm!
- újra gomb: Újra
- kérdés csúcs: kérdés
- jó csúcs: jó
- rossz csúcs: rossz
- vége csúcs: vége
- sorrend felirat: eddigi sorrend: #
- kattints gombra felirat: Kattints a gombra!
- tévhit kérdés 7: A bemutató mindig 1-től a végéig megy.
- tévhit válasz 7: A hivatkozás bárhová ugorhat.

## 8. Összefoglalás
Mozgáshoz nem kell minden képet megrajzolni: a **kulcskockák** közötti képeket a gép számolja. A valódi mozgás gyorsul és lassul. Az időzítés dönti el, mi mikor indul. A bemutató futhat magától körbe, vagy elágazhat a hivatkozások mentén.

### Feliratok
- összefoglaló cím: Hogyan mozog a bemutató?
- össz 1 cím: kulcskocka
- össz 1 szöveg: Két helyzetet adsz meg, a köztes képeket a gép számolja.
- össz 2 cím: gyorsul – lassul
- össz 2 szöveg: A valódi mozgás nem egyenletes: a végeken sűrűbbek a képek.
- össz 3 cím: időzítés
- össz 3 szöveg: Kattintásra, együtt vagy utána – az idősáv mutatja.
- össz 4 cím: lejátszás
- össz 4 szöveg: Magától körbe, vagy hivatkozással elágazva.

<!-- Tanári megjegyzések és források:
  - Kitalált példák: a guruló és a pattogó labda, a „Tavaszi sportnap” diái, a kvíz. A diakocka sematikus rajz, nem
    valódi program képe; a beállítások neve a te programodban más lehet („sematikus rajz” bélyeg).
  - Képkockák száma (1–2. lépés): 3 s · 24 kocka/s = 72 képkocka, ebből 2 kulcskocka, 70 köztes (a lecke számolja).
    Kerítésoszlop: a 72 kocka között 71 lépés van, a k. kockán a megtett út (k − 1)/71 része (pl. a 36. kockán
    35/71 = 49,3 %, egy lépés 1/71 = 1,41 %); a 72 kocka lejátszása 72/24 = 3 s. Pythonnal ellenőrizve.
  - Gyorsul–lassul (3. lépés): a lecke az s(u) = 3u² − 2u³ simítófüggvényt használja (a grafikon és a labda
    ugyanabból a függvényből dolgozik). Az első lépés 0,06 % (az egyenletesnél 1,41 %), a legnagyobb lépés középen
    2,11 % – másfélszer akkora, mint az egyenletesé (s′(½) = 1,5). Pythonnal ellenőrizve. A valódi programok más
    görbéket is használnak; az elv ugyanaz.
  - A „gyorsul és lassul” elve a hagyományos rajzfilmből jön („slow in and slow out”: a köztes rajzokat a kulcsrajzok
    közelébe sűrítik) – F. Thomas, O. Johnston: The Illusion of Life: Disney Animation (1981); J. Lasseter:
    Principles of Traditional Animation Applied to 3D Computer Animation, Computer Graphics 21(4), 1987, 35–44. o.
    (a számítógépes kulcskocka-animáció: „setting keyframe poses and having the computer generate the inbetween
    frames”; a pattogó labda mint kezdő gyakorlat; a vízszintes hely és a magasság külön kulcskockákkal), lekérdezve:
    2026-12-08. A hagyományos rajzfilmben a kulcsrajzokat és a köztes rajzokat gyakran más-más rajzoló készítette –
    a köztes rajzolás munkáját ma a gép végzi.
  - Pattogó labda (4. lépés, „modell” bélyeg): a labda nem veszít energiát (mindig ugyanolyan magasra pattan), nem
    lapul össze, a vízszintes sebessége állandó. Egy pattanás 1 s: 0,5 s esés, 0,5 s emelkedés. A szabadesés
    magassága az idő négyzetével nő (h = g·t²/2), ezért a lefelé ág „gyorsuló” (u²), a felfelé ág „lassuló”
    (1 − (1 − u)²) görbe – ez pontosan a fizika modellje; 0,5 s alatt kb. 1,2 m-t esik egy labda (9,81 · 0,25 / 2).
    Mivel a vízszintes hely egyenletesen nő, a szellemképek sora maga a magasság–idő grafikon.
  - Időzítés (5. lépés): a három indítási mód a bemutatókészítők közös fogalma; a nevük programonként eltér. Az
    idősáv kattintásonként csoportosít: „együtt” = az előző objektum indulásával egy időben, „utána” = az előző
    objektum végén; a késleltetés ehhez adódik. A „mozgás összesen” a csoportok hosszának összege (a kattintásra
    várás nélkül). A „Lényegkiemelés” és az „animáció mértékkel” témáját a dk 5–6/12 6. lépése tárgyalja.
  - Automatikus lejátszás (6. lépés): a kör hossza = diák száma · a dia ideje (az áttűnés idejét a lecke nem számolja).
    Egy 600 s-os szünetben ennyi teljes kör fér el (egészrész), a maradékot külön kiírja.
  - Elágazó bemutató (7. lépés): a hivatkozás (link) és a gomb a bemutatón belül diára ugrik; a gráf a diák és a
    hivatkozások szerkezete. A kvíz a dk 5–6/14 leckéjének számát kérdezi vissza (24 kocka/s).
  - Mozgásérzékelés: a lecke szándékosan nem magyarázza, miért látunk mozgást a gyors képsorban. A régi „retina-
    tehetetlenség” (persistence of vision) magyarázatot a filmelmélet és az észleléskutatás vitatja: J. Anderson,
    B. Anderson: The Myth of Persistence of Vision Revisited, Journal of Film and Video 45(1), 1993, 3–12. o.,
    lekérdezve: 2026-12-08. Ha szóba kerül, „egy régi, vitatott magyarázat”-ként említsd.
  - Kapcsolódás: dk 5–6/12-bemutato (olvashatóság, „animáció mértékkel” – itt nem ismételjük), dk 5–6/14-hang-video
    6. lépés (mozgókép = sok állókép, 24 kocka/s – itt a kulcskocka és az interpoláció az új), dk 7–8/10-bezier
    (görbe, csomópont – a mozgásvonal).
-->
