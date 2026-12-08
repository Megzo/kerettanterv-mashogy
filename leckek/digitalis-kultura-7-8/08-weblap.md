# Ki tördeli a weblapot a telefonodon? – dokumentumszerkezet, jelölőnyelv, stílus, formátum, kódolás
tantárgy: Digitális kultúra · évfolyam: 7–8. · témakör: 4. Szövegszerkesztés

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-7-8/08-weblap.md

  Az 1. és a 8. lépés („Tippelj!”) panelének első bekezdése a kérdés; a többi elmosódva látszik, és csak a tipp
  után válik olvashatóvá.
  A „Közös” részben álló weboldal (cím, bekezdés, lista, kép, táblázat, hivatkozás) KITALÁLT iskolai oldal; a webcím
  .example végű (RFC 2606, nem létező cím). Ha átírod a szövegét, a lecke mindenhol újratördeli: a forráskódban, a
  böngészőben, a telefonon, és a 8. lépésben a rossz kódtáblával olvasott változatban is.
  A forráskódban látható jelölők (<h1>, <p>, <ul>, <li>, <img>, <table>, <a>, <meta>) és a stílusszabály jelei
  kódban rögzítettek (mint a tengelyszámok); a jelentésük („címsor”, „bekezdés” …) ebből a fájlból jön.
  A táblázat sorainak cellái között „ · ” (szóköz, középpont, szóköz) áll.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: kipróbálom
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp! Nézzük meg!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- modell bélyeg: modell
- kitalált bélyeg: kitalált példa
- sematikus bélyeg: sematikus
- webcím: suli.example/tura
- html fájl: tura.html
- kép fájl: terkep.png
- stíluslap fájl: suli.css
- link fájl: jelentkezes.html
- oldal h1: Kirándulás az erdőbe
- oldal p: Gyülekező pénteken 8 órakor az iskola előtt. Délután fél négyre érünk vissza.
- oldal h2 lista: Mit hozz magaddal?
- oldal li 1: kényelmes cipő
- oldal li 2: esőkabát
- oldal li 3: uzsonna és kulacs
- oldal h2 kép: Útvonal
- kép alt: Térkép: az út az iskolától a kilátóig
- oldal h2 táblázat: Menetrend
- táblázat fej: Idő · Program · Helyszín · Táv · Emelkedő
- táblázat sor 1: 8:00 · indulás · iskola · 0 km · 0 m
- táblázat sor 2: 10:30 · pihenő · forrás · 6 km · 180 m
- táblázat sor 3: 12:00 · ebéd · kilátó · 9 km · 320 m
- táblázat sor 4: 15:30 · érkezés · iskola · 17 km · 0 m
- hivatkozás: Jelentkezés itt
- kép iskola: iskola
- kép kilátó: kilátó
- oldal 1 név: Kirándulás
- összecsukva felirat: # sor összecsukva

### Adatok
- A4 szélessége: 210 mm
<!-- forrás: ISO 216 (A-sorozat, A4 = 210 × 297 mm); Wikipedia: ISO 216 („A4 paper … 210 mm by 297 mm”), lekérdezve: 2026-12-08 -->
- A4 magassága: 297 mm
<!-- forrás: ISO 216; Wikipedia: ISO 216, lekérdezve: 2026-12-08 -->

## 1. Mi utazik a telefonodra?
Megnyitsz egy weblapot. A telefonod egy távoli géptől, a **szervertől** kapja meg. ==Mi utazik át a hálózaton? Tippelj!==

Nem kép, hanem ==szöveg és jelölések==: néhány száz bájt. A benne lévő kép külön fájlként jön. Az oldal képe a te telefonodon készül: a **böngésző** rajzolja ki.

### Feliratok
- tipp kérdés 1: Mi utazik át a weblapból a telefonodra?
- kép tipp: egy kép az oldalról
- szöveg tipp: a szöveg és a jelölések
- pdf tipp: egy PDF-fájl
- szerver felirat: szerver
- bájt felirat: ennyi utazik: # bájt
- külön fájl felirat: a kép külön fájlban
- böngésző rajzol felirat: a böngésző rajzolja ki

## 2. Szerkezet: dobozok a dobozban
A jelölések megnevezik a szöveg részeit: ez **címsor**, ez **bekezdés**, ez **felsorolás**, ez **táblázat**. Ez a **jelölőnyelv**; a weblapoké a **HTML**. ==A dokumentum szerkezete egymásba ágyazott dobozokból áll.== Kattints egy dobozra!

> megjegyzés: Minden jelölőnek van kezdő és záró párja: <p> … </p>.

### Feliratok
- szerkezet cím: A dokumentum szerkezete
- forráskód felirat: forráskód (HTML)
- h1 jelentés: címsor (1. szint)
- p jelentés: bekezdés
- h2 jelentés: címsor (2. szint)
- ul jelentés: felsorolás
- li jelentés: a felsorolás egy eleme
- img jelentés: kép
- table jelentés: táblázat
- a jelentés: hivatkozás egy másik oldalra
- kattints felirat: Kattints egy dobozra!

## 3. Ki tördel? A böngésző!
Húzd a csúszkát! Keskeny telefonon egy hasáb lesz, széles képernyőn kettő vagy három, a kép a hasábhoz méreteződik. ==Senki nem rajzolta meg előre: a böngésző minden szélességre újratördeli.== Ugyanaz a dokumentum mindenhol más képet ad.

> megjegyzés: A hasábok számát egy stílusszabály adja meg (4. lépés).

### Feliratok
- szélesség csúszka: Az ablak szélessége
- szélesség felirat: # képpont · # hasáb
- eszköz telefon: telefon
- eszköz tábla: táblagép
- eszköz asztali: asztali gép
- szabály 2 felirat: legalább # képpont: 2 hasáb
- szabály 3 felirat: legalább # képpont: 3 hasáb

### Adatok
<!-- forrás (az alábbiakra): a lecke modellje (kitalált stílusszabály); a 360 képpont egy gyakori telefon-ablakszélesség, kerekítve -->
- legkeskenyebb ablak: 360 képpont
- legszélesebb ablak: 1280 képpont
- két hasáb ettől: 700 képpont
- három hasáb ettől: 1000 képpont

## 4. Stílus: egy szabály, az egész webhely
A kinézet külön fájlban, a **stíluslapban** (CSS) áll. Egy szabály: „minden 2. szintű címsor kékeszöld, 32 képpontos”. ==Ha átírod, a webhely minden oldalán minden ilyen címsor megváltozik.== Próbáld ki!

> megjegyzés: A szövegszerkesztő stílusai ugyanígy működnek (dk 5–6/10).

### Feliratok
- stílus cím: Egy stíluslap – három oldal
- szín felirat: szín
- méret felirat: betűméret
- kékeszöld gomb: kékeszöld
- cinóber gomb: cinóber
- lila gomb: lila
- méret csúszka: A címsor mérete
- változás felirat: 1 szabály → # címsor, # oldal
- oldal 2 név: Szakkörök
- oldal 3 név: Hírek
- szakkör h2 1: Robotika
- szakkör p 1: Kedden 14 órakor a 12-es teremben.
- szakkör h2 2: Rajz
- szakkör p 2: Csütörtökön a könyvtárban.
- hírek h2 1: Sportnap
- hírek p 1: Pénteken tornacipőben gyere!
- hírek h2 2: Könyvtár
- hírek p 2: Új regények érkeztek.
- túra p 2: A térkép lent látható.

### Adatok
- kezdő címsorméret: 32 képpont
<!-- forrás: a lecke kitalált stílusszabálya -->

## 5. Kép és táblázat a kis képernyőn
A széles **táblázat** nem fér el a telefonon: vagy oldalra görgethető, vagy soronként kártyákká alakul. A kép mellé **alternatív szöveg** kerül: ezt mondja a felolvasó program, és ez látszik, ha a kép nem tölt be. ==Próbáld ki a gombokkal!==

### Feliratok
- görgetve gomb: táblázat: görgethető
- kártyák gomb: táblázat: kártyák
- alt gomb: kép helyett a szöveg
- oldalra felirat: oldalra görgethető
- felolvasó felirat: A felolvasó program ezt mondja:
- nem töltött be felirat: a kép nem töltött be

## 6. Papíron: oldal, élőfej, élőláb
Nyomtatáskor a szöveg **oldalakra** tördelődik. Az **élőfej** és az **élőláb** egyetlen mező, amely minden oldalon megismétlődik; az oldalszám magától nő. ==Kétoldalas nyomtatással, laponként két oldallal negyedannyi papír kell.== Számold ki a gombokkal!

### Feliratok
- füzet cím: A túrafüzet nyomtatva
- élőfej szöveg: Túrafüzet · 7.b
- élőláb szöveg: #. oldal
- élőfej felirat: élőfej
- élőláb felirat: élőláb
- mező felirat: mező: oldalszám
- oldal csúszka: Melyik oldalt nézed?
- egyoldalas gomb: egyoldalas
- kétoldalas gomb: kétoldalas
- egy oldal laponként gomb: 1 oldal egy lapra
- két oldal laponként gomb: 2 oldal egy lapra
- lapok felirat: # lap · # g
- osztály felirat: # diáknak: # lap · # kg

### Adatok
- füzet oldalai: 12
<!-- forrás: kitalált példa -->
- osztálylétszám: 28 fő
<!-- forrás: kitalált példa -->
- papír négyzetmétertömege: 80 g/m²
<!-- forrás: a szokásos irodai papír; Wikipedia: Grammage („Typical office paper has 80 g/m2 … a typical A4 sheet … weighs 5 g”), lekérdezve: 2026-12-08 -->

## 7. Szerkeszthető vagy PDF?
A **szerkeszthető dokumentum** és a weblap újratördelődik, ha más a papír vagy a képernyő. A **PDF** rögzíti az oldalt: minden sor a helyén marad. ==A telefonon a PDF is A4-es oldal: nagyítani és oldalra görgetni kell.== Húzd a nagyítást!

### Feliratok
- pdf telefon felirat: PDF a telefonon
- weblap telefon felirat: weblap a telefonon
- nagyítás csúszka: Nagyítás (PDF)
- betű felirat: betű: # képpont
- kilóg felirat: a sor kilóg a képernyőből
- formátum 1 cím: szerkeszthető
- formátum 1 szöveg: tovább írható, újratördel
- formátum 2 cím: PDF
- formátum 2 szöveg: rögzített oldal, nyomtatásra
- formátum 3 cím: weblap (HTML)
- formátum 3 szöveg: a képernyőhöz tördel
- mentés cím: Mentés más formátumba

### Adatok
- telefon szélessége: 360 képpont
<!-- forrás: a lecke modellje – egy gyakori telefon-ablakszélesség (CSS-képpont), kerekítve -->
- dokumentum betűmérete: 12 pont
<!-- forrás: kitalált példa – szokásos szövegméret -->
- böngésző betűmérete: 16 képpont
<!-- forrás: MDN Web Docs, font-size: „the default browser font-size, which is usually 16px”, lekérdezve: 2026-12-08 -->

## 8. „Ã¡” – elromlott a gép?
Valaki egy szó helyén ilyen betűket lát. ==Mi történt? Tippelj!==

A bájtok hibátlanok: **UTF-8**-ban az ékezetes betű két bájt, egy régi kódtábla pedig mindkettőt külön betűnek olvassa. ==Ez **kódolási probléma**, nem gépi hiba.== Ezért a dokumentum megadja a kódolását.

### Feliratok
- tipp kérdés 8: Valaki ezt látja: „#”. Mi történt?
- elrontotta tipp: a gép elrontotta
- sérült tipp: megsérültek a bájtok
- tábla tipp: más kódtáblával olvasta
- kódolás szó: esőkabát
- utf8 gomb: UTF-8
- nyugati gomb: régi nyugat-európai tábla
- közép gomb: régi közép-európai tábla
- bájtok felirat: a bájtok (16-os számrendszerben)
- olvas felirat: így olvassa: #
- bájtszám felirat: # betű → # bájt
- ugyanaz felirat: a bájtok nem változtak
- megoldás felirat: megoldás – a dokumentum megmondja:
- láthatatlan felirat: láthatatlan jel

## 9. Összefoglalás
Egy weblap rétegei: a **szerkezet** (HTML), a **stílus** (CSS) és a **kódolás** (UTF-8), amely a betűket bájtokká alakítja. ==A böngésző ezekből minden képernyőre maga rajzolja ki az oldalt.== Papírra a PDF rögzíti.

### Feliratok
- összefoglaló cím: Ki tördeli a weblapot?
- réteg 1 cím: szerkezet
- réteg 1 szöveg: HTML: ez címsor, ez lista
- réteg 2 cím: stílus
- réteg 2 szöveg: CSS: milyen színű, mekkora
- réteg 3 cím: kódolás
- réteg 3 szöveg: UTF-8: betű → bájtok
- böngésző felirat: a böngésző tördel és rajzol
- kimenet telefon: telefon
- kimenet asztali: asztali gép
- kimenet papír: papír: PDF

<!-- Tanári megjegyzések és források:
  - Kitalált példa: az iskolai túraoldal (suli.example), a túrafüzet, a 7.b, a szakkörök és a hírek. A webcím
    .example végű (RFC 2606). Valódi böngésző, weboldal, program neve vagy képe a leckében nincs; a böngészőablak és a
    telefon semleges rajz (a te programodban másképp néz ki).
  - Modell: a lecke „képpontja” a vetítéshez nagyított CSS-képpont (a vásznon a betű 24 képpontos, a valódi
    telefonon a szokásos 16). A 700 és 1000 képpontos hasábhatár a lecke saját, kitalált stílusszabálya (a valódi
    oldalak a saját határaikat választják; a CSS-ben ezt „média-lekérdezés” adja meg). A 360 képpont egy gyakori
    telefon-ablakszélesség, kerekítve.
  - Jelölők: a forráskód valódi HTML-jelölőket mutat (h1, h2, p, ul, li, img alt, table, tr, th, a href, meta
    charset). A táblázat sorai a forráskódban „összecsukva” látszanak (a kódszerkesztők így rejtik el a hosszú
    részeket). A stílusszabály valódi CSS (color, font-size); a hex színkód a lecke kékeszöldje.
  - Az 1. lépés „néhány száz bájt” állítását a lecke számolja: a teljes forráskód (fejjel együtt) UTF-8 bájtjainak
    száma a vásznon áll. A kép (terkep.png) külön kérésre, külön fájlként jön – a bájtszámban nincs benne.
  - Alternatív szöveg: az img elem alt jellemzője; a felolvasó program (képernyőolvasó) ezt olvassa fel, és a
    böngésző ezt mutatja, ha a kép nem tölt be. A táblázat két telefonos megoldása (oldalra görgetés, kártyákká
    alakítás) gyakori tervezési minta, nem szabvány.
  - Nyomtatás (6. lépés): egy lap tömege = A4 területe × négyzetmétertömeg = 0,210 m · 0,297 m · 80 g/m² ≈ 5,0 g
    (a lecke számolja). A 80 g/m² a szokásos irodai papír (Wikipedia: Grammage; a csomagoláson is olvasható). Az
    ISO 216 szerint az A4 210 × 297 mm. A lapszám: felfelé kerekített oldalszám / (oldal laponként · nyomtatott
    oldalak). A környezeti hatásról a lecke csak a papírmennyiséget mutatja (festék, áram nincs benne).
  - PDF a telefonon (7. lépés): a lecke a PDF-oldalt a telefon szélességére kicsinyíti (ahogy a megjelenítők alapból
    teszik). 12 pont = 16 CSS-képpont (1 pt = 1/72 hüvelyk, 1 px = 1/96 hüvelyk – W3C CSS Values and Units Level 3, 5.2:
    „1px = 1/96th of 1in”, „1pt = 1/72nd of 1in”, lekérdezve 2026-12-08); az A4 szélessége 210 mm = 793,7 képpont, így 360 képponton a betű 16 · 360 / 793,7 ≈ 7,3 képpont
    (a lecke számolja). A böngésző alap betűmérete általában 16 képpont (MDN Web Docs, font-size, lekérdezve
    2026-12-08). Egyes PDF-megjelenítők tudnak „újratördelt” nézetet – ez kivétel, a PDF alapvetően oldalt rögzít.
    A szerkeszthető formátumok (pl. ODF, OOXML) a valódi programban más-más kiterjesztésűek.
  - Kódolás (8. lépés), Pythonnal ellenőrizve (2026-12-08): „esőkabát” UTF-8-ban 65 73 C5 91 6B 61 62 C3 A1 74
    (8 betű, 10 bájt). Windows-1252 („nyugat-európai”) táblával olvasva: „esÅ‘kabÃ¡t”; ISO 8859-2 („közép-európai”)
    táblával: „esĹkabĂĄt” – itt a 91-es bájt vezérlőjel, a böngésző nem rajzol semmit (a lecke „láthatatlan jel”-ként
    jelöli). Az „í” (C3 AD) mindkét régi táblán „Ã”/„Ă” + láthatatlan feltételes elválasztójel (AD) lenne – ezért a
    példaszóban nincs „í”; ha a szöveget átírod, a lecke ezt is helyesen (láthatatlanul) mutatja.
    Források: WHATWG Encoding Standard (encoding.spec.whatwg.org, lekérdezve 2026-12-08): a böngészők az „iso-8859-1”,
    „latin1” megnevezést is windows-1252-ként olvassák; a 81, 8D, 8F, 90, 9D bájt ott vezérlőjel
    (index-windows-1252.txt, 2024-09-18). Új dokumentumnak UTF-8-at kell használnia („must use the UTF-8 encoding
    exclusively”). WHATWG HTML Living Standard (lekérdezve 2026-12-08): a magyar nyelvű böngésző javasolt
    tartalék-kódolása az ISO-8859-2, a legtöbb más nyelvé a windows-1252; a <meta charset> jelölésnek a fájl első
    1024 bájtjában kell állnia. A mai böngészők a jelöletlen oldal kódolását gyakran ki is találják – ezért a hiba
    ritkább, de jelölés nélkül bármikor előfordulhat (régi fájl, e-mail, szövegfájl).
  - Kapcsolódás: dk 5–6/10 (stílus, rétegek), dk 5–6/11 (kép a szövegben, elválasztás), dk 5–6/17 (betűkód, bájt,
    UTF-8 az „ő”-re). Itt az új: a jelölőnyelv, az újratördelés, a formátum és a kódolási hiba.
-->
