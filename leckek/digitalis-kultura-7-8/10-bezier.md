# Hogyan rajzol a gép tökéletes ívet négy pontból? – vektorgrafika, görbe, csomópont, csomópontműveletek
tantárgy: Digitális kultúra · évfolyam: 7–8. · témakör: 6. Multimédiás elemek készítése

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-7-8/10-bezier.md

  Az 1. és az 5. lépés „Tippelj!” lépés: a panel első bekezdése a kérdés, a többi csak a tipp után olvasható.
  A feliratokban a # jel helyére a lecke számot ír (a számokat a lecke a pontokból számolja: súlyok,
  eltérés, számok darabszáma, bájtok). A pontok helye (a görbék alakja) a lecke kódjában van.
  A pontok neve: A és D a két csomópont, B és C a két fogantyú – a panelen, a vásznon és a képletben is.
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
- lassítva bélyeg: lassítva
- kitalált bélyeg: saját rajz
- csomópont felirat: csomópont
- fogantyú felirat: fogantyú
- húzd felirat: Húzd a pontokat!

## 1. Hány szám ez a görbe?
Ez a sima S-ív egy **vektorgrafika** része. ==Hány számot tárol róla a gép? Tippelj!==

Csak **nyolcat**: négy pont két-két koordinátáját. A **görbe** többi pontját ebből számolja ki rajzoláskor. Pixelekből ugyanez az ív ==milliónyi szám==.

### Feliratok
- tipp kérdés 1: Hány számot tárol a gép erről az ívről?
- néhány tipp: néhányat
- ezer tipp: kb. ezret – sok apró pontot
- millió tipp: milliót – minden pixelt
- vektor kártya cím: vektorgrafika: 4 pont
- nyolc szám felirat: # pont · 2 koordináta = # szám
- raszter kártya cím: raszterkép: pixelek
- raszter szám felirat: # × # pixel · # szám
- raszter összeg felirat: = # szám (bájt)

### Adatok
- raszter oldala: 1000 pixel
<!-- forrás: a lecke beállítása (a terv 10-es briefje: 1000 × 1000-es raszter) -->
- pixel bitjei: 24 bit
<!-- forrás: 8 bit/színcsatorna, 3 csatorna (RGB) – ugyanaz, mint a dk 5–6/13-pixel leckében; 1000 · 1000 · 24 / 8 = 3 000 000 bájt (a lecke számolja, DigPixel.size) -->

## 2. Csomópont és fogantyú
A görbe a két **csomóponton** (A, D) megy át. A két **fogantyú** (B, C) nincs rajta a görbén: ==a fogantyú megmutatja, merre indul a görbe, és a hossza, meddig tart ki abban az irányban.== Húzd a pontokat!

> megjegyzés: A te programodban a fogantyú neve lehet vezérlőpont is.

### Feliratok
- csomópont cím: Csomópont és fogantyú
- indul felirat: a görbe a fogantyú felé indul
- tévhit kérdés 2: A görbe átmegy a fogantyún?
- tévhit válasz 2: Nem: csak maga felé húzza.
- hossz felirat: hosszabb fogantyú → tovább tart ki

## 3. A gép így számol
Minden szakaszon kijelöl egy pontot ugyanannál az aránynál: ez a **t**. A három pontot összeköti, és ugyanígy osztja: kettő, majd ==egyetlen pont marad – ez a görbe pontja.== Sok t-re megismétli. Húzd a csúszkát, vagy nézd lassítva!

> megjegyzés: Neve: Bézier-görbe. A szerkesztés Paul de Casteljau ötlete (1959).

### Feliratok
- számol cím: Egy pont kiszámolása
- t felirat: t = #
- arány felirat: minden szakaszon ugyanott: # %-nál
- súly cím: Ugyanez képlettel – a négy pont súlya:
- képlet felirat: (1 − t)³·A + 3·(1 − t)²·t·B + 3·(1 − t)·t²·C + t³·D
- súly felirat: # %
- összeg felirat: összesen: 100 %
- t csúszka: t (hol tart az úton)
- lejátszás gomb: Lassítva végig

### Adatok
- kezdő t: 0,3
<!-- forrás: a lecke beállítása; t = 0,3-nál a súlyok 34,3 %, 44,1 %, 18,9 %, 2,7 % (Pythonnal ellenőrizve) -->

## 4. Sima vagy sarok?
Középen két görbedarab találkozik egy csomópontban. Ha a két fogantyúja egy egyenesbe esik, a csomópont **sima**: nincs törés. Ha nem, **sarok**: ==itt a görbe irányt vált.== Kapcsold át a típusát, és húzd a fogantyúkat!

### Feliratok
- sima cím: Sima és sarok csomópont
- sima felirat: sima csomópont
- sarok felirat: sarok csomópont
- szög felirat: a két fogantyú szöge: #°
- egyenes felirat: egy egyenesben: nincs törés
- törés felirat: megtörik: csúcs
- típus gomb: Típusváltás: sima ↔ sarok

## 5. Csomópont beszúrása
Új csomópontot szúrsz a bal dombba. ==Mi lesz a formával? Tippelj!==

**Ugyanaz marad.** A gép úgy osztja ketté a görbét, mint a 3. lépésben: a szerkesztés pontjai lesznek az új fogantyúk. A **törlés** más: egy darab marad, és ==a forma megváltozik.== Ezek a **csomópontműveletek**.

### Feliratok
- tipp kérdés 5: Új csomópont kerül a görbébe. Mi lesz a formával?
- változik tipp: megváltozik
- marad tipp: ugyanaz marad
- egyenes tipp: kiegyenesedik
- eltérés felirat: legnagyobb eltérés a régitől: # pixel
- régi felirat: a régi görbe
- új csomópont felirat: új csomópont
- törölve felirat: törölve: egy darab, egy domb
- változott felirat: a forma megváltozott
- hely csúszka: Hová kerüljön? (t)
- beszúrás gomb: Beszúrás
- törlés gomb: Középső törlése

## 6. Rajz görbékből
Egy levélhez vagy egy szívhez elég két csomópont és négy fogantyú: 12 szám. A kör négy sima csomópontból áll. ==Négypontos görbe pontos kört nem tud==, de az eltérés ilyen méretben egy pixelnél is kisebb. Válassz alakot, és húzd a pontjait!

### Feliratok
- rajz cím: Rajz görbékből
- levél gomb: Levél
- szív gomb: Szív
- kör gomb: Kör
- darab felirat: # csomópont · # fogantyú
- számok felirat: = # szám
- kör eltérés felirat: eltérés a valódi körtől: legfeljebb # %
- valódi kör felirat: valódi kör (vékony vonal)
- fájl felirat: ezt tárolja a gép:

## 7. Tükrözés, forgatás, klónozás
Tükrözéskor és forgatáskor a gép ==csak a pontokat számolja át==, aztán újrarajzolja a görbét. A **klón** az eredeti alakra hivatkozik, ezért ha azt átírod, minden klón vele változik. Próbáld ki: klónozz, aztán húzd az eredeti levél egy pontját!

> megjegyzés: A tükrözésről és a forgatásról matekból is tanulsz.

### Feliratok
- transz cím: Tükrözés, forgatás, klónozás
- pont felirat: #: (#; #) → (#; #)
- csak pontok felirat: a gép ennyit számol át: # pont
- eredeti felirat: eredeti
- klón felirat: # klón
- tükrözés gomb: Tükrözés
- forgatás gomb: Forgatás
- klón gomb: Klónozás körbe
- vissza gomb: Alaphelyzet

### Adatok
- forgatás szöge: 45°
<!-- forrás: a lecke beállítása -->
- klónok száma: 5
<!-- forrás: a lecke beállítása (5 klón + az eredeti = 6 levél, 60°-onként) -->

## 8. Miért marad éles nagyítva?
Mindkét „képernyő” {képernyő mérete} × {képernyő mérete} pixeles. A **raszterkép** pixelei nagyítva csak nagyobbak lesznek. A vektoros rajzból a gép ==minden nagyításnál újra kiszámolja a pixeleket==, ezért éles marad. Húzd a csúszkát!

> megjegyzés: Dokumentumba vektorként illesztve nyomtatva, kivetítve is éles marad.

### Feliratok
- nagyít cím: Nagyítva: újraszámolt vagy nagyobb pixel?
- vektor képernyő felirat: vektorgrafika: újraszámolva
- raszter képernyő felirat: raszterkép: felnagyított pixelek
- nagyítás felirat: nagyítás: #×
- tévhit kérdés 8: A vektoros kép nagyítva is kockás.
- tévhit válasz 8: Nem: minden nagyításnál újraszámolja.
- nagyítás csúszka: Nagyítás

### Adatok
- képernyő mérete: 20
<!-- forrás: a lecke beállítása – szemléltető, kicsi „képernyő”, hogy a pixelek látsszanak -->
- legnagyobb nagyítás: 16
<!-- forrás: a lecke beállítása -->

## 9. Összefoglalás
A vektoros **görbe** négy pontból készül: két **csomópontból** és két fogantyúból. A gép sok t-re kiszámolja. A csomópont sima vagy sarok; beszúrni forma-változás nélkül lehet. ==A transzformáció csak a pontokat mozgatja==, a nagyítás éles marad.

### Feliratok
- összefoglaló cím: Négy pontból tökéletes ív
- össz 1 cím: 4 pont = 8 szám
- össz 1 szöveg: 2 csomópont + 2 fogantyú
- össz 2 cím: a gép kiszámolja
- össz 2 szöveg: osztás t-nél, háromszor
- össz 3 cím: csomópontműveletek
- össz 3 szöveg: sima / sarok, beszúrás, törlés
- össz 4 cím: transzformáció
- össz 4 szöveg: csak a pontok mozognak

<!--
  Tanári megjegyzések és források:
  - Kitalált példák: az S-ív, a két domb, a levél, a szív és a kör pontjai a lecke saját rajzai (nem valódi rajzprogram,
    nem betűtípus körvonala). A koordináták a lecke rajzegységében (képpont) vannak, lefelé növő y-nal, mint a
    képernyőn.
  - A görbe: köbös (harmadfokú) Bézier-görbe. Képlete: B(t) = (1 − t)³·A + 3(1 − t)²t·B + 3(1 − t)t²·C + t³·D,
    0 ≤ t ≤ 1. A négy súly összege minden t-re 1 (100 %), ezért a görbe pontja a négy pont súlyozott átlaga, és a görbe
    a négy pont által kifeszített sokszögön belül marad. t = 0-nál A, t = 1-nél D (a görbe átmegy a csomópontokon); a
    fogantyúkon általában nem megy át. A kezdőirány (érintő) A-ban az A → B irány, D-ben a C → D irány; az indulási
    „sebesség” a fogantyú hosszának háromszorosa (B′(0) = 3·(B − A)) – a panel ezt „meddig tart ki abban az
    irányban” szavakkal mondja. Példa: t = 0,3-nál a súlyok 0,343; 0,441; 0,189; 0,027; t = 0,5-nél 0,125; 0,375;
    0,375; 0,125 (Pythonnal ellenőrizve; a lecke a csúszka minden állásában számolja).
  - De Casteljau-szerkesztés (3. lépés): a három szakaszt t arányban osztjuk, a kapott két szakaszt is, majd az
    utolsót – a kapott pont pontosan B(t). A lecke önellenőrzése a szerkesztést és a képletet összeveti
    (különbség < 10⁻⁹ px). A valódi programok a görbét sok t-re kiszámolják, vagy felezgetéssel kis, egyenesnek
    tekinthető darabokra bontják, és ezeket színezik ki a képernyő pixelein – a részletek programonként mások.
  - Beszúrás (5. lépés): a t-nél kettévágott görbe két darabja (A, AB, ABC, P | P, BCD, CD, D – a szerkesztés pontjai)
    pontosan ugyanaz a görbe; a lecke 400 pontban méri az eltérést (a kerekítés miatt ~10⁻¹³ px, a vásznon 0).
    Törlés: a lecke a középső csomópontot törli, és a két szomszéd megmaradó fogantyúit köti össze egy görbével.
    Egyetlen köbös darab y-koordinátája t harmadfokú függvénye, így legfeljebb két fordulópontja van – két dombot
    (fel–le–fel–le) nem tud rajzolni, ezért a forma biztosan megváltozik. A valódi programok törléskor gyakran
    úgy igazítják a megmaradó fogantyúkat, hogy a forma minél kevésbé változzon; pontosan megtartani általában nem
    lehet. A „sima” csomópont itt: a két fogantyú egy egyenesbe esik (a hosszuk eltérhet); ha a hosszuk is egyenlő,
    azt sok program „szimmetrikus” csomópontnak hívja.
  - Kör (6. lépés): négy negyedkör-darab, a fogantyú hossza a sugár k = 4·(√2 − 1)/3 ≈ 0,5523-szorosa. A legnagyobb
    sugáreltérés 0,027 % (Pythonnal ellenőrizve; a lecke kiszámolja) – 250 px-es sugárnál kb. 0,07 px. Pontos kört
    köbös Bézier-görbe nem ad (a kör nem írható le polinomokkal).
  - Transzformáció (7. lépés): tükrözésnél, forgatásnál, nagyításnál, eltolásnál elég a négy pontot átszámolni –
    a görbe pontosan ugyanúgy transzformálódik (affin invariancia; a lecke önellenőrzése mintavételezve összeveti).
    A klón az eredetire hivatkozik egy transzformációval: az eredeti módosítása minden klónon látszik; egy sima
    másolat ezzel szemben önálló, nem követi az eredetit. A tükrözés és a forgatás geometriája a matematika
    7–8/11 (középpontos tükrözés) és 9–10/12 (egybevágóság) leckékben is szerepel.
  - Nagyítás (8. lépés): a „képernyő” 20 × 20 pixeles, szemléltető. A vektoros oldal minden nagyításnál újra
    kiszámolja, mekkora részt fed le a levél egy-egy pixelből (élsimítással), a raszteres oldal az 1×-es nagyítású
    20 × 20-as képet nagyítja (legközelebbi szomszéd: kockás). A vonalvastagság a vektorgrafikában is nő a
    nagyítással – ezért a lecke itt kitöltött alakot mutat, nem vonalat.
  - Történet (csak itt, a panelen nincs): Paul de Casteljau 1958. április 1-jétől egy francia autógyárban dolgozott;
    1958/59 telén írt belső jelentését a gyár 1959 márciusában letétbe helyezte a francia szabadalmi hivatalnál
    (INPI). Pierre Bézier (1910–1999) egy másik francia autógyárban, tőle függetlenül, más úton jutott ugyanehhez a
    görbecsaládhoz, és 1966–1968-ban publikált – mivel de Casteljau munkáját a gyára titokban tartotta, a görbét
    Bézierről nevezték el. De Casteljau eredeti jelentése t = 1/2-del, felezéssel dolgozott. Forrás: A. Müller: A
    tour d'horizon of de Casteljau's work, Computer Aided Geometric Design 113 (2024) 102366, arXiv:2408.13125
    (https://arxiv.org/abs/2408.13125), lekérdezve: 2026-12-08.
  - Kapcsolódás: dk 5–6/13-pixel (raszter és vektor, felbontás, RGB – itt nem ismételjük, csak a 8. lépés épít rá);
    dk 7–8/08 (dokumentum, illesztés); dk 7–8/17 (tömörítés). A „fogantyú” szó helyett egyes programok
    „vezérlőpont”, „érintőpont” vagy angolosan „handle” szót használnak; a csomópont-szerkesztő eszköz az órán
    használt rajzprogramban a csomópontok kijelölésével érhető el – a lecke a mögöttes számolást mutatja.
-->
