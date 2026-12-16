# Ha a vektorkép bármekkora lehet, miért nem vektoros minden kép? – felbontás, színmélység, átlátszóság, konverzió, formátum
tantárgy: Digitális kultúra · évfolyam: 9–10. · témakör: 5. Számítógépes grafika

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-9-10/10-raszter-vektor.md

  Az 1. és a 4. lépésben a panel első bekezdése a kérdés; a többi elmosódva látszik, és csak a
  tipp után válik olvashatóvá.
  A feliratokban a # jel helyére a lecke számot ír. Minden méretet (bájt, cm, foltok, csomópontok)
  a lecke számol: a képek pixelszámából, az adatokból és a saját vektorizáló modelljéből.
  A „fénykép” és a logó a lecke saját, kódból rajzolt képe (nem valódi fotó). Az SVG-szöveget
  a lecke állítja elő, a bájtszám ennek a szövegnek a hossza.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: kipróbálom
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp! Nézzük meg!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- saját rajz bélyeg: saját rajz, nem fotó
- modell bélyeg: a lecke modellje
- logó felirat: Logó
- fénykép felirat: „Fénykép”
- nagyobb felirat: a vektoros leírás nagyobb, mint a raszter!
- kisebb felirat: a vektoros leírás kisebb, mint a raszter

## 1. Mi lenne a vektoros fényképpel?
A **vektorgrafika** alakzatokat tárol, ezért bármekkorára nagyítható. ==Akkor miért nem vektoros minden fénykép? Tippelj!==

A logó leírása néhány száz bájt. A fénykép ezernyi foltra esik: ==a leírás nagyobb, mint a pixeleké==, és mégis torz. Fényképhez a **rasztergrafika** való.

### Feliratok
- tipp kérdés: A vektorkép bármekkorára nagyítható.
- tipp kérdés 2: Miért nem tároljuk a fényképet is vektorosan?
- szokás tipp: csak szokás kérdése
- óriási tipp: óriási és torz lenne
- színtelen tipp: a vektor nem tud színt
- raszterként felirat: raszterként: # × # pixel × # bit
- méret felirat: = # bájt (#)
- kis méret felirat: = # bájt
- vektorként felirat: vektorként: # alakzat, # szám
- foltként felirat: vektorként, # színnel: # folt, # csomópont

### Adatok
- fénykép színei az 1. lépésben: 16
<!-- forrás: a lecke beállítása (a vektorizálás színszáma az 1. és a 9. lépésben) -->
- logó oldala: 256 pixel
<!-- forrás: a lecke beállítása (a logó raszteres változatának mérete) -->

## 2. Felbontás: hány pixel, mekkora fájl?
A **felbontás** a pixelek száma: szélesség × magasság. A tömörítetlen méret: szélesség × magasság × **színmélység**. ==Válts a képek között!==

Nyomtatásnál a dpi dönt: hány pixel jut egy hüvelykre ({hüvelyk}).

### Feliratok
- jelenet 2 cím: Felbontás: hány pixel, mekkora fájl?
- arányos felirat: méretarányosan: a három kép pixelei
- saját fotó név: saját kép: # × #
- Full HD név: Full HD: # × #
- telefonfotó név: telefonfotó: # × #
- képlet felirat: szélesség × magasság × színmélység
- képlet számokkal felirat: # × # × # bit = # bit
- bájt felirat: = # bájt
- egy bájt felirat: 1 bájt = 8 bit · tömörítve kisebb (dk 7–8/17)
- nyomtatás fejléc: Kinyomtatva mekkora?
- nyomtatás képlet felirat: # px ÷ # dpi × # cm = # cm
- nyomtatott méret felirat: # × # cm, # dpi-vel
- A4 felirat: A4-es lap
- pixelek felirat: a „fénykép” pixelei közelről
- saját fotó gomb: Saját kép
- Full HD gomb: Full HD
- telefonfotó gomb: Telefonfotó
- dpi csúszka: Nyomtatási felbontás

### Adatok
- fénykép szélessége: 200 pixel
<!-- forrás: a lecke beállítása (a saját rajzolt „fénykép” mérete; kicsi, hogy a vektorizálás gyors legyen) -->
- fénykép magassága: 150 pixel
<!-- forrás: a lecke beállítása -->
- Full HD szélessége: 1920 pixel
<!-- forrás: ITU-R BT.709-6 (2015), HDTV-képformátum: 1920 × 1080 aktív képpont (ugyanaz, mint a dk 5–6/13-ban) -->
- Full HD magassága: 1080 pixel
<!-- forrás: ITU-R BT.709-6 (2015) -->
- telefonfotó szélessége: 4000 pixel
<!-- forrás: becslés – egy 12 megapixeles, 4 : 3 arányú telefonkép (ugyanaz, mint a dk 5–6/13-ban) -->
- telefonfotó magassága: 3000 pixel
<!-- forrás: becslés, lásd fent -->
- hüvelyk: 2,54 cm
<!-- forrás: definíció szerint 1 hüvelyk (inch) = 25,4 mm pontosan (1959-es nemzetközi yard-megállapodás; NIST SP 811, 2008) -->
- nyomtatási felbontások: 72; 150; 300; 600
<!-- forrás: a lecke beállítása (a csúszka állásai) -->
- kezdő nyomtatási felbontás: 300
<!-- forrás: a lecke beállítása (a csúszka kezdőállása) -->
- A4 hosszabb oldala: 29,7 cm
<!-- forrás: ISO 216 – az A4-es lap 210 × 297 mm -->
- A4 rövidebb oldala: 21 cm
<!-- forrás: ISO 216 -->

## 3. Színmélység: hány bit egy pixel?
A **színmélység** megmondja, hány bitből áll egy pixel. n bitbe 2^n szín fér: 1 bit → 2, 8 bit → 256, 24 bit → több mint 16 millió. ==A fájl a bitek számával egyenesen arányosan nő.== Húzd a csúszkát: kevés színnél a **színátmenet** sávokra esik.

### Feliratok
- jelenet 3 cím: Színmélység: hány bit egy pixel?
- színek felirat: # bit → # = # szín
- paletta felirat: a kép színei (paletta)
- paletta 24 felirat: 24 biten nincs paletta: bármely szín lehet
- kép mérete felirat: # × # × # bit = # bájt
- paletta megjegyzés: a paletta (a színek listája) is a fájlba kerül
- oszlop fejléc: egy # × # pixeles kép mérete
- bit felirat: # bit
- arányos sáv felirat: a sáv hossza arányos a mérettel
- tévhit 3: Tévhit: több bit csak kicsit nagyobb fájl.
- válasz 3: Egyenesen arányos: # bit = # × # bit.
- válasz 3 számok: # helyett #
- paletta extra: Ugyanannyi pixel – csak a bitek száma nőtt.
- színmélység csúszka: Színmélység

### Adatok
- színmélységek: 1; 2; 4; 8; 24
<!-- forrás: a lecke beállítása; a PNG ezeket a bitmélységeket ismeri: palettás 1, 2, 4, 8 bit/pixel, RGB 3 × 8 = 24 bit/pixel (W3C PNG Specification, Third Edition, 2025-06-24; MDN Image file type and format guide, lekérdezve: 2026-12-16) -->

## 4. Átlátszóság: a negyedik szám
Egy logó háttere **átlátszó**: alatta látszik a fénykép. ==Mit tárol a fájl egy átlátszó háttérpixelről? Tippelj!==

Négy számot: R, G, B és az **alfa**, 0 és 255 között. Alfa = 0: teljesen átlátszó; a sakktábla csak jelzés. A szélső pixel köztes alfája simítja a **takarást**. PNG, WebP: alfa; GIF: egy átlátszó szín; JPEG: semmi.

### Feliratok
- tipp 4 kérdés: Mit tárol a fájl egy átlátszó háttérpixelről?
- fehér tipp: fehér színt
- semmi tipp: semmit
- alfa tipp: négy számot, az alfa 0
- réteg felirat: a logó rétege önmagában
- rátéve felirat: rátéve a „fényképre”
- pixel fejléc: a kijelölt szélső pixel
- logó pixel felirat: logó: (#, #, #), alfa #
- háttér pixel felirat: háttér: (#, #, #)
- keverés felirat: eredmény = alfa/255 · logó + (1 − alfa/255) · háttér
- eredmény felirat: = (#, #, #)
- png panel: PNG, WebP: alfa 0–255
- gif panel: GIF: látszik vagy nem
- jpeg panel: JPEG: nincs alfa
- alfa méret fejléc: a logó alfával (32 bit/pixel)
- alfa méret felirat: # × # × # bit = # bájt
- alfa többlet felirat: # %-kal több, mint 24 biten
- gif magyarázat: A GIF egy bitet tárol: a szélső pixel vagy látszik, vagy nem – lépcsős szél. A JPEG-ben az átlátszó rész kitöltőszínt kap.
- alfa csúszka: A réteg alfája

## 5. Vektor: alakzatok leírása
A **vektorgrafika** alakzatok leírása: a kör középpontja, sugara és kitöltése, a sokszög csúcsai. Jobbra egy SVG-fájl szövege (SVG: szöveges vektorgrafikus formátum). ==A leírás mérete az alakzatoktól és a csomópontoktól függ, nem a kép méretétől.== Húzd a csúszkákat!

### Feliratok
- jelenet 5 cím: Vektor: alakzatok leírása
- kör magyarázat: kör: középpont, sugár, kitöltés
- sokszög magyarázat: csillag (sokszög): csúcsok, kitöltés
- leírás fejléc: a fájl szövege (SVG)
- alakzatok felirat: # alakzat, # szám
- leírás méret felirat: # karakter = # bájt
- raszter összevetés felirat: ugyanez # × # pixeles raszterként:
- raszter sáv felirat: raszter (24 bit)
- vektor sáv felirat: vektor (SVG-szöveg)
- vektor marad felirat: A vektoros leírás bármekkora méretben ugyanannyi bájt – a raszter a méret négyzetével nő.
- csomópont utalás: A görbék csomópontjairól és fogantyúiról: dk 7–8/10.
- csúcs csúszka: A csillag ágai
- oldal csúszka: A kép oldala

## 6. Vektorból raszter: raszterizálás
A képernyő pixelekből áll, ezért a vektoros rajzból pixeleket kell számolni: ez a **raszterizálás**. A gép minden pixelben megszámolja, hány mintapont esik az alakzatba. ==Élsimítással a szélső pixel a fedés arányában köztes színt kap.==

> megjegyzés: Kapcsold ki az élsimítást!

### Feliratok
- jelenet 6 cím: Vektorból raszter: raszterizálás
- körvonal felirat: tinta vonal: a vektoros körvonal
- rács méret felirat: # × # × # bit = # bájt
- élsimítás be felirat: élsimítással: a szélső pixel színe a fedés arányában keveredik
- élsimítás ki felirat: élsimítás nélkül: csak a pixel közepe dönt – lépcsős szél
- fedés fejléc: a kijelölt pixel
- kattints felirat: mutass egy pixelre
- mintapont felirat: # / # mintapont az alakzatban
- fedés felirat: fedés: # %
- szín felirat: szín: (#, #, #)
- szín magyarázat: a szín a mintapontok színének átlaga (a háttér fehér)
- mintapont magyarázat: Minden mintapontnál a gép eldönti: a pont a körön, a csillagon belül van-e? A legfelső alakzat színe számít.
- felbontás csúszka: Felbontás
- simított gomb: Élsimítással
- kockás gomb: Élsimítás nélkül

### Adatok
- mintapontok oldalanként: 4
<!-- forrás: a lecke beállítása – pixelenként 4 × 4 = 16 mintapont (a valódi programok más módszerrel, de ugyanígy a fedés arányában simítanak) -->

## 7. Tévhit: a vektorizálás visszaadja a rajzot
A **vektorizálás** a fordított irány: pixelekből alakzatok – becsléssel. A gép kevés színre vonja össze a képet, körbejárja a foltokat, egyszerűsíti a körvonalat. ==Fényképből kevés színnel plakát, sok színnel óriási leírás lesz.== A logó szépen visszajön.

### Feliratok
- jelenet 7 cím: Raszterből vektor: vektorizálás
- lépés 1 felirat: 1. kevés színre vonja össze
- lépés 2 felirat: 2. körbejárja a foltokat
- lépés 3 felirat: 3. egyszerűsíti a körvonalat
- eredeti felirat: az eredeti raszterkép
- vektorizált felirat: vektorizálva, # színnel
- folt felirat: ez a folt: # csomópont
- mutass foltra felirat: mutass egy foltra!
- raszter sor felirat: raszter: # × # × # bit = # bájt
- vektor sor felirat: vektor: # folt, # csomópont = # bájt
- tévhit 7: Tévhit: a vektorizálás visszaadja az eredeti rajzot.
- válasz 7: Becslés: a részlet elvész, és a fájl nagyobb is lehet.
- fénykép gomb: Fénykép
- logó gomb: Logó
- színek csúszka: Színek száma

### Adatok
- vektorizálás színszámai: 2; 3; 4; 6; 8; 12; 16; 24; 32
<!-- forrás: a lecke beállítása (a csúszka állásai) -->
- vektorizálás kezdő színszáma: 4
<!-- forrás: a lecke beállítása -->
- egyszerűsítés tűrése: 0,8 pixel
<!-- forrás: a lecke beállítása – a Douglas–Peucker-egyszerűsítés tűrése: a körvonal ennyi pixelnél nem távolodhat el jobban a pixelhatártól -->

## 8. Melyik formátumba mentsem?
A **képfájlformátum** választása attól függ, mi van a képen, mekkora lesz, kell-e átlátszó háttér, és szerkeszted-e még. ==Fénykép: JPEG. Éles szélű vagy átlátszó raszter: PNG. Alakzatokból álló ábra: SVG.== Húzd a kártyákat!

> megjegyzés: A JPEG veszteséges tömörítése: dk 7–8/17.

### Feliratok
- jelenet 8 cím: Melyik formátumba mentsem?
- szempont 1: Mi van a képen?
- szempont 2: Mekkora lesz?
- szempont 3: Kell átlátszó háttér?
- szempont 4: Szerkeszted még?
- jpeg zóna: JPEG
- jpeg alcím: raszter, veszteséges: sok árnyalat
- png zóna: PNG
- png alcím: raszter, veszteségmentes, alfa
- svg zóna: SVG
- svg alcím: vektor: alakzatok, bármekkora
- kártya fénykép: nyaralási fénykép
- kártya logó: iskolai logó pólóra és honlapra
- kártya képernyőkép: képernyőkép egy hibaüzenetről
- kártya matrica: átlátszó hátterű matrica
- kártya diagram: oszlopdiagram plakátra
- kártya festmény: beszkennelt festmény
- pontszám felirat: # / # jó helyen
- húzd felirat: Húzd a kártyákat a jó formátumhoz!
- megoldás gomb: Mutasd a megoldást
- elölről gomb: Elölről

## 9. Összefoglalás
A **raszterkép** mérete szélesség × magasság × színmélység; az alfa a negyedik szám. A **vektoros** leírás az alakzatoktól függ, nem a mérettől. A raszterizálás egyszerű számolás; a vektorizálás becslés, fényképnél nagy és torz eredménnyel. ==A kép tartalma dönt a formátumról.==

### Feliratok
- összefoglaló cím: Raszter vagy vektor? A kép tartalma dönt.
- raszter címke: raszterként
- vektor címke: vektorként
- össz logó döntés: kevés alakzat → vektor (SVG)
- össz fénykép döntés: sok árnyalat → raszter (JPEG)
- formátum fejléc: formátum
- típus fejléc: típus
- tömörítés fejléc: tömörítés
- alfa fejléc: átlátszó
- png név: PNG
- png típus: raszter
- png tömörítés: veszteségmentes
- png alfa: alfa
- jpeg név: JPEG
- jpeg típus: raszter
- jpeg tömörítés: veszteséges
- jpeg alfa: nincs
- gif név: GIF
- gif típus: raszter, ≤ 256 szín
- gif tömörítés: veszteségmentes
- gif alfa: 1 szín
- webp név: WebP
- webp típus: raszter
- webp tömörítés: mindkettő
- webp alfa: alfa
- svg név: SVG
- svg típus: vektor
- svg tömörítés: szöveg
- svg alfa: igen
- össz tanulság: Raszterből vektort csak egyszerű képnél érdemes készíteni.
- össz képlet fejléc: a méret
- össz raszter képlet: raszter: szélesség × magasság × színmélység
- össz alfa képlet: átlátszó háttér: + alfa, 32 bit/pixel
- össz vektor képlet: vektor: alakzatok és csomópontok száma

<!--
  Tanári megjegyzések és források:
  - Kitalált példák: a „fénykép” (naplemente tóval, fával) és a logó (kör, csillag, kör) a lecke saját, kódból rajzolt
    képe; valódi fotó, logó, program nincs a leckében. A „fénykép” 200 × 150 pixeles, enyhe, seedelt „szemcsézettséggel”.
  - Méret: a lecke a tömörítetlen méretet számolja: szélesség · magasság · színmélység / 8 bájt (1 kB = 1000 bájt, SI).
    Full HD, 24 bit: 1920 · 1080 · 24 / 8 = 6 220 800 bájt ≈ 6,2 MB; 32 bit (alfával): 8 294 400 bájt; telefonfotó
    (4000 × 3000, 24 bit): 36 000 000 bájt = 36 MB. A valódi fájlok tömörítve kisebbek (JPEG, PNG – dk 7–8/17).
  - Nyomtatási méret: hüvelyk = pixel / dpi, cm = pixel / dpi · 2,54. 4000 px 300 dpi-vel 33,9 cm, a 200 px-es
    „fénykép” 300 dpi-vel 1,7 cm. A dpi (pont/hüvelyk) szigorúan véve a nyomtató pontjaira vonatkozik, a kép
    pixelsűrűsége a ppi; a hétköznapi szóhasználat és a programok többsége mindkettőre dpi-t ír – a lecke is.
    Hogy mekkora felbontás „elég”, az a nézési távolságtól függ; a lecke ezért nem ad ajánlott értéket.
  - Színmélység: n bit → 2^n szín. Az 1, 2, 4, 8 bites képet a lecke palettával (indexelt színekkel) állítja elő: a
    színeket a „fényképből” a k-közép módszerrel választja ki (a palettát a fájl is tárolja, pl. 8 bitnél
    256 · 3 = 768 bájt – a lecke ezt a méretszámításban elhanyagolja, a vásznon megemlíti). 24 bit: 2^24 = 16 777 216 szín.
  - Átlátszóság: a W3C PNG Specification (Third Edition, W3C Recommendation, 2025-06-24) szerint az alfa a pixel
    átlátszatlansága, a 0 a teljesen átlátszó; a 4-es és a 6-os színtípus pixelenként alfát tárol, a tRNS-blokk
    egyetlen színt jelöl teljesen átlátszónak. JPEG: „JPEG does not support an alpha channel”; GIF: egy kijelölt
    színindex teljesen átlátszó, a többi átlátszatlan, legfeljebb 256 színű paletta; WebP: veszteséges és
    veszteségmentes tömörítés, átlátszósággal (MDN Image file type and format guide, lekérdezve: 2026-12-16). A
    veszteséges WebP az alfát külön ALPH-blokkban tárolja, a veszteségmentes a képadatban (RFC 9649, WebP Image Format,
    2024. november; lekérdezve: 2026-12-16). SVG: a „fill-opacity” 0 (teljesen átlátszó) és 1 (átlátszatlan) között
    (W3C SVG 2, 13. fejezet, lekérdezve: 2026-12-16).
  - Keverés (4. lépés): eredmény = α · logó + (1 − α) · háttér, α = alfa / 255, csatornánként, egészre kerekítve (a
    szokásos „over” művelet egyenes alfával). A GIF-változatnál a lecke 50 % fölött teljesen látszó, alatta teljesen
    átlátszó pixelt rajzol (lépcsős szél); a JPEG-változatnál az átlátszó részek a kitöltőszínt kapják – a lecke
    fehéret használ, a programok mást is választhatnak. Az alfa 32 / 24 = 1,33-szoros méretet ad (+33 %).
  - Vektor (5. lépés): a lecke az alakzatokból valódi SVG-szöveget állít elő (circle, polygon; a színek hexadecimálisan),
    a bájtszám ennek a hossza (ASCII: 1 karakter = 1 bájt; a sorvégek is számítanak). Öt ággal 260 bájt (Pythonnal
    ellenőrizve). A csomópontok, Bézier-görbék: dk 7–8/10 – itt nem ismételjük.
  - Raszterizálás (6. lépés): pixelenként 4 × 4 mintapont; a pixel színe a mintapontok színének átlaga (élsimítás),
    élsimítás nélkül csak a pixel közepe számít. A valódi programok pontosabb (területarányos) módszereket is
    használnak; az elv ugyanaz: a szélső pixel a fedés arányában köztes színt kap.
  - Vektorizálás (7. lépés) – MODELL, a lecke saját egyszerű algoritmusa, nem egy program eredménye: (1) színösszevonás
    k-közép módszerrel (kiinduló színek: a leggyakoribb szín, majd mindig a gyakori színek közül az eddigiektől legtávolabbi; 10 kör), (2)
    foltok: azonos színű, oldalukkal érintkező pixelek, (3) a folt külső körvonala a pixelhatárokon, (4) Douglas–Peucker-
    egyszerűsítés 0,8 pixeles tűréssel, (5) foltonként egy SVG <path>; a nagyobb befoglaló dobozú folt kerül alulra. A
    valódi vektorizálók simítanak, görbét illesztenek, a kis foltokat összevonják – a fényképből ott is vagy plakát, vagy
    nagy fájl lesz. Az összevetés a tömörítetlen raszterrel történik; egy JPEG ennél is jóval kisebb lenne.
    A lecke számai (a foltszámot Pythonnal, külön algoritmussal is megszámoltuk): „fénykép” 2 színnel 17 folt,
    3651 bájt; 4 színnel 409 folt, 33 479 bájt; 16 színnel 1890 folt, 132 432 bájt (> 90 000); 32 színnel 3837 folt,
    257 285 bájt. Logó 4 színnel 4 folt, 3029 bájt (a simított szélű pixelek a legközelebbi színhez kerülnek).
  - Formátumválasztás (8. lépés): a besorolás a szokásos ajánlás (fénykép → JPEG, éles szélű képernyőkép és átlátszó
    hátterű kép → PNG, logó, diagram → SVG); egy-egy kártyáról lehet vitatkozni (pl. a beszkennelt festmény PNG-ben
    veszteség nélkül maradna, de jóval nagyobb fájl). A WebP mindhárom raszteres esetre jó lehet. A programok exportálási
    párbeszédében a formátumot és a minőséget választod – a lecke a döntés szempontjait mutatja.
  - Kapcsolódás: dk 5–6/13-pixel (pixel, RGB, raszter és vektor, felbontás alapjai), dk 7–8/10-bezier (görbe,
    csomópont), dk 7–8/17-tomorites (veszteségmentes és veszteséges tömörítés, JPEG-ötlet). Ezeket a lecke nem tanítja
    újra; a 3D-modell a 11. leckében jön.
-->
