# Miért nem gyorsul tovább az ejtőernyős? – Newton-törvények, eredő erő, közegellenállás
tantárgy: Fizika · évfolyam: 9–10. · témakör: 3. A közlekedés és sportolás fizikája

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/fizika-9-10/03-ejtoernyo.md

  A modell egyszerűsítései (a panel is kimondja):
  - a levegő sűrűsége állandó (1,2 kg/m³, tengerszint közelében); 4000 m magasan valójában kb. 0,8 kg/m³,
    ott a határsebesség nagyobb;
  - a közegellenállás F_k = ½ · ρ · C · A · v², a C · A szorzat testtartásonként állandó (becslés);
  - az ernyő 3 s alatt nyílik ki, közben a C · A négyzetesen nő 0,43 m²-ről 52 m²-re (modell);
  - a felhajtóerőt és a szelet elhanyagoljuk; a jégpályán nincs súrlódás.
-->

## Közös

### Feliratok
- jel nehézségi erő: m · g
- jel közegellenállás: F_k
- jel eredő erő: F_e
- jel sebesség: v
- jel gyorsulás: a
- nehézségi erő: nehézségi erő
- közegellenállás: közegellenállás
- eredő erő: eredő erő
- sebesség: sebesség
- gyorsulás: gyorsulás
- tengely t: t (s)
- tengely v: v (m/s)
- erőskála: erőskála
- sebességskála: sebességskála
- vázlat bélyeg: vázlat
- modell bélyeg: modell
- határsebesség: határsebesség
- gyorsítva: gyorsítva
- eltelt idő: eltelt idő
- megtett út: megtett út
- eredő nulla: eredő erő = 0

### Adatok
- ugró tömege: 80 kg
- levegő sűrűsége: 1,2 kg/m³
- nehézségi gyorsulás: 9,81 m/s²
- C·A hason: 0,43 m²
- C·A fejjel lefelé: 0,20 m²
- C·A nyitott ernyővel: 52 m²
- ernyő nyílási ideje: 3 s

## 1. Tippelj: milyen gyors lesz?
Egy ejtőernyős kiugrik a repülőből, és ==egy teljes percig zuhan==, mielőtt ernyőt nyit.

Hány km/h-val száguld a perc végén? Válassz egy tippet a gombokkal!

Utána lefuttatjuk kétszer: egyszer levegő nélkül, egyszer levegőben.

> megjegyzés: Szavaztasd meg az osztályt, mielőtt valaki gombot nyom!

### Feliratok
- tipp kérdés: Hány km/h-val zuhan 1 perc után?
- tipp 1 gomb: kb. 200 km/h
- tipp 2 gomb: kb. 1000 km/h
- tipp 3 gomb: kb. 2000 km/h
- tippelj: Előbb tippelj a gombokkal!
- légüres térben: levegő nélkül
- levegőben: levegőben (valódi ugrás)
- a te tipped: a te tipped
- tipp eredmény: A levegő megállítja a gyorsulást!

### Adatok
- zuhanás ideje: 60 s
- sebesség 1 perc után levegő nélkül: 2119 km/h

## 2. Newton I.: erő nélkül nem lassul
A meglökött korong ==eredő erő nélkül egyenletesen halad==: fél másodpercenként ugyanannyit tesz meg. Ez a **tehetetlenség törvénye**.

A Voyager 1 űrszonda 1977 óta hajtómű nélkül repül, kb. {Voyager 1 sebessége} sebességgel: szinte semmi erő nem hat rá.

Lökd meg a korongot! A modellben a jég súrlódásmentes.

### Feliratok
- jégpálya: jégpálya, súrlódás nélkül
- korong: korong
- lökés gomb: Lökés!
- lökés: lökés
- fél másodpercenként: helyzet fél másodpercenként
- Voyager: Voyager 1
- hajtómű nélkül: hajtómű nélkül, 1977 óta
- csak a lökéskor: a sebesség csak a lökéskor változik

### Adatok
- korong sebessége: 2 m/s
- lökés sebességváltozása: 1 m/s
- Voyager 1 sebessége: 17 km/s
<!-- Voyager 1: kb. 17 km/s a Naphoz képest (NASA JPL, Voyager mission status, lekérdezve: 2026-12-02);
     a Nap tömegvonzása nagyon lassan még fékezi – ezért „szinte semmi erő”. -->

## 3. Newton II.: az eredő erő gyorsít
Zuhanás közben két erő hat az ugróra: lefelé a **nehézségi erő**, felfelé a **közegellenállás**.

A nyilakat összefűzve kapod az ==eredő erőt==, és ez szabja meg a gyorsulást:

képlet: a = F_e / m

Itt *a* a gyorsulás, *F_e* az eredő erő, *m* a tömeg. Húzd a tömeg csúszkát: hogyan változik *a*?

### Feliratok
- pillanatkép: pillanatkép zuhanás közben
- összefűzve: a nyilak összefűzve
- tömeg csúszka: Az ugró tömege

### Adatok
- pillanatnyi sebesség: 30 m/s

## 4. Közegellenállás: a sebességgel nő
Minél gyorsabban zuhansz, annál több levegőt tolsz félre másodpercenként, és annál nagyobb lendülettel. Ezért ==a közegellenállás a sebesség négyzetével nő==:

képlet: F_k = 1/2 · ρ · C · A · v^2

*ρ* a levegő sűrűsége, *C · A* a test alakjától és méretétől függ. Kétszer gyorsabban: négyszer nagyobb erő.

### Feliratok
- sebesség csúszka: Sebesség
- tengely F: F (N)
- négyszeres: 2× sebesség → 4× erő
- metszés: itt egyenlő: határsebesség

## 5. Határsebesség: elfogy az eredő erő
Indul az ugrás! A sebesség nő, vele a közegellenállás is, az eredő erő zsugorodik.

Amikor `F_k = m * g`, ==az eredő erő nulla, a sebesség állandó==: ez a **határsebesség**, hason kb. {határsebesség hason}.

Tévhit: a nehezebb ugró ugyanúgy esik. Húzd a tömeget!

> megjegyzés: A modell állandó levegősűrűséggel számol.

### Feliratok
- tömeg csúszka 5: Az ugró tömege
- 80 kg-mal: 80 kg-mal
- 95 százalék: a határsebesség 95 %-a

### Adatok
- határsebesség hason: 199 km/h
- 95 % eléréséig: 10,3 s
- út a 95 %-ig: 361 m

## 6. Testtartás: hason vagy fejjel lefelé?
Fejjel lefelé zuhanva kisebb a homlokfelület, így kisebb a *C · A* is.

Ugyanakkora közegellenálláshoz így nagyobb sebesség kell: ==a határsebesség {határsebesség fejjel lefelé}==, kb. másfélszerese a hasonnak.

Váltogasd a testtartást, és figyeld a grafikont!

> megjegyzés: A *C · A* értékek becslések: ruhától, testalkattól függnek.

### Feliratok
- hason gomb: hason
- fejjel lefelé gomb: fejjel lefelé
- hason: hason
- fejjel lefelé: fejjel lefelé

### Adatok
- határsebesség fejjel lefelé: 291 km/h

## 7. Ernyőnyitás: felfelé repül?
Nyisd ki az ernyőt! A *C · A* sokszorosára nő, a közegellenállás nagyobb lesz a nehézségi erőnél: ==az eredő erő felfelé mutat==.

Az ugró mégsem repül felfelé: **lassul**, de lefelé halad tovább, amíg el nem éri az új határsebességet, kb. {határsebesség ernyővel}.

> megjegyzés: Videón azért látszik „felszállni”, mert a kamerás társ tovább zuhan.

### Feliratok
- ernyő gomb: Ernyőnyitás!
- újra gomb: Újra
- ernyőnyitás: ernyőnyitás
- lassul: lassul, de lefelé halad
- ernyővel: ernyővel

### Adatok
- határsebesség ernyővel: 5,0 m/s

## 8. Newton III.: erő és ellenerő
A levegő felfelé nyomja az ugrót, az ugró ugyanakkora erővel lefelé nyomja a levegőt: ==az erő és az ellenerő két különböző testre hat==.

A nehézségi erő párja a Földön van: az ugró is húzza a Földet.

Határsebességnél *m · g* és *F_k* egyensúlyt tart, de nem erőpár: ugyanarra a testre hatnak.

### Feliratok
- levegő: levegő
- Föld: a Föld
- ugró: ugró
- 1. erőpár: 1. erőpár
- 2. erőpár: 2. erőpár
- levegő a testre: a levegő az ugróra
- test a levegőre: az ugró a levegőre
- Föld a testre: a Föld az ugróra
- test a Földre: az ugró a Földre
- nem erőpár: `m * g` és `F_k`: egyensúly, nem erőpár
- ugyanarra: mindkettő az ugróra hat

## 9. Összefoglalás
- **Newton I.:** eredő erő nélkül a sebesség állandó.
- **Newton II.:** `a = F_e / m`, a gyorsulás az eredő erő irányába mutat.
- **Newton III.:** az erő és az ellenerő két testre hat.

A közegellenállás a sebességgel nő, ezért ==a zuhanás határsebességhez tart==: hason kb. {határsebesség hason}, ernyővel kb. {határsebesség ernyővel}.

### Feliratok
- összegzés I: Newton I.
- összegzés II: Newton II.
- összegzés III: Newton III.
- I szöveg: ha `F_e = 0`, akkor `v` állandó
- II szöveg: `a = F_e / m`
- III szöveg: erőpár: két testen
- teljes ugrás: egy teljes ugrás
- szabadesés: szabadesés

<!-- Fizikai ellenőrzés (2026-12-02, Python 3, a lecke kódja is újraszámolja, eltérésnél hibasáv):
  - határsebesség: F_k = m · g ⇒ v_h = √(2 · m · g / (ρ · C · A)).
    80 kg, ρ = 1,2 kg/m³, g = 9,81 m/s²: hason (C · A = 0,43 m²) 55,15 m/s = 198,6 km/h;
    fejjel lefelé (0,20 m²) 80,9 m/s = 291,1 km/h; ernyővel (52 m²) 5,02 m/s = 18,1 km/h.
    (A brief „≈ 198 km/h”-ja 55 m/s-ból kerekített; a pontos 198,6 km/h → a lecke 199 km/h-t ír ki.)
    50 kg hason: 43,6 m/s = 157 km/h; 120 kg: 67,5 m/s = 243 km/h.
  - szabadesés közegellenállással, nyugalomból: v = v_h · tanh(g · t / v_h), s = v_h² / g · ln cosh(g · t / v_h);
    95 %: t = v_h / g · artanh(0,95) = 10,30 s, s = 360,9 m.
  - levegő nélkül 60 s után: v = g · t = 588,6 m/s = 2119 km/h.
  - 30 m/s-nál (3. lépés): F_k = ½ · 1,2 · 0,43 · 30² = 232 N; m · g = 785 N; F_e = 553 N; a = 6,9 m/s².
  - ernyőnyitás: rögzített lépésű (0,01 s) RK4-integrálás; 3 s-os négyzetes C · A-felfutással a legnagyobb
    lassulás kb. 40 m/s² (≈ 4 g), a végsebesség 5,0 m/s. A valódi nyílás 2–4 s, a lassulás 3–5 g nagyságrendű.
  - C · A-értékek: becslések, a brief (pilot/fizika-9-10/terv.md) szerint; a valódi határsebességek
    hason kb. 190–200 km/h – egyezik; fejjel lefelé jellemzően 240–300 km/h; a 0,20 m² (291 km/h) ebbe a sávba esik
    (javítva 2026-12-02: a korábbi 0,12 m² / 376 km/h a valós tartomány fölött volt). -->
