# Hogyan jelöl ki derékszöget egy csomós kötél? – Pitagorasz-tétel és a kör részei
tantárgy: Matematika · évfolyam: 7–8. · témakör: 8. Síkbeli alakzatok

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/matematika-7-8/10-pitagorasz-kor.md
  Feliratban a # jel helyére a lecke számot ír (pl. „# csomós kötél” → „12 csomós kötél”).
  A betűk (a, b, c, h, d, r, γ, A, B, C, O) és a képletjelek a vásznon kódban rögzítettek.
  Az eredményeket (négyzetek, hármasok száma, a létra magassága, a húr hossza) a lecke maga számolja,
  és piros sávval jelez, ha a .md-ben írt érték nem egyezik a számolásával.
  Színek: a² cinóber, b² kékeszöld, c² okker – a lecke minden lépésében ugyanígy.
  A 9–10. évfolyamos Pitagorasz-lecke bizonyít (átdarabolás, Eukleidész); ez a lecke csak mér és alkalmaz.
-->

## Közös

### Feliratok
- tippelj: Tippelj előbb!
- mérés: mérés
- tévhit: tévhit
- befogók: `a`, `b`: befogók
- átfogó: `c`: átfogó, a derékszöggel szemközti oldal
- derékszög jel: derékszög!
- nincs derékszög: nincs derékszög
- hármas sablon: #–#–#
- cm sablon: # cm

### Adatok
<!-- A kötél: 12 egyenlő köz. A 3–4–5 háromszög a 2–5. lépésben ugyanaz (befogók és átfogó). -->
- csomók száma: 12
- befogó a: 3
- befogó b: 4
- átfogó c: 5

## 1. Tizenkét csomó egy kötélen
Egy körbekötött kötélen {csomók száma} csomó van, egyenlő közökkel. Három csomónál leszúrsz egy-egy karót, és kifeszíted a kötelet. Így csak {háromszögek száma} különböző háromszög jöhet ki. ==Tippelj előbb!== Melyiknek lesz derékszöge?

> megjegyzés: Szavazzatok, mielőtt bárki megnyomja a gombot!

### Feliratok
- cím 1: Melyik háromszögben lesz derékszög?
- kötél: # csomós kötél, egyenlő közökkel
- lehetőségek: a lehetséges háromszögek
- a tipped: a te tipped: #
- jó tipp: jó tipp!
- rossz tipp: nem talált
- legnagyobb szög: legnagyobb szöge: #

### Adatok
<!-- Egész oldalú háromszögek 12 kerülettel: 2–5–5, 3–4–5, 4–4–4 (az 1–5–6 elfajuló: 1 + 5 = 6). -->
- háromszögek száma: 3

## 2. Feszítsd ki a kötelet!
Húzd a karókat! Csak csomóra ugranak, így minden oldal egész számú csomóköz. Ha az oldalak {befogó a}, {befogó b} és {átfogó c} csomóköz hosszúak, ==a leghosszabb oldallal szemben derékszög lesz.== Szögmérő sem kell hozzá.

> megjegyzés: A hagyomány szerint az ókori egyiptomi „kötélfeszítők” így jelöltek ki derékszöget. Ez nem igazolt – a módszer viszont működik.

### Feliratok
- cím 2: Feszítsd ki a kötelet!
- húzd a karót: húzd a karókat!
- csomóköz: # csomóköz
- 345 gomb: Feszítsd 3–4–5-re!
- 444 gomb: Vissza: 4–4–4
- ellenőrzés: a két rövidebb oldal négyzetösszege
- a leghosszabb négyzete: a leghosszabb oldal négyzete

## 3. Négyzetek az oldalakon
Rajzolj négyzetet mindhárom oldalra, és számold meg a kis négyzeteket! A derékszöget közrefogó két oldal a **befogó** (`a`, `b`), a vele szemközti oldal az **átfogó** (`c`). ==`a^2 + b^2 = c^2`:== {a négyzete} + {b négyzete} = {c négyzete}. Ez mérés – bizonyítani 9–10. osztályban fogod.

### Feliratok
- cím 3: Négyzetek a háromszög oldalain
- számoljuk: Számoljuk meg a kis négyzeteket!
- tévhit összeg: `a + b = c`?
- cáfolat összeg: # + # = #, nem #
- számold gomb: Számold újra!

### Adatok
- a négyzete: 9
- b négyzete: 16
- c négyzete: 25

## 4. Minden háromszögre igaz?
Húzd a B csúcsot a rácson! A `γ` szög a C csúcsnál van, vele szemben a `c` oldal. Hegyes `γ`-nál `a^2 + b^2 > c^2`, tompánál `a^2 + b^2 < c^2`. ==Egyenlőség csak derékszögnél van:== a tétel csak derékszögű háromszögre igaz.

### Feliratok
- cím 4: Igaz minden háromszögre?
- húzd a B-t: húzd a B csúcsot!
- tévhit minden: A tétel minden háromszögre igaz.
- cáfolat minden: Csak derékszögnél egyenlő!
- hegyesszög: hegyesszög
- derékszög: derékszög
- tompaszög: tompaszög
- napló cím: mérési napló
- hegyes gomb: hegyesszög
- derék gomb: derékszög
- tompa gomb: tompaszög

### Adatok
<!-- A rács egysége 1; A(0; 0), C(4; 0) (a b befogó hossza), a B csúcs húzható. A napló ezt a három helyzetet
     rögzíti; a négyzeteket a lecke a csúcsok koordinátáiból számolja. -->
- hegyes példa: B(2; 3)
- derék példa: B(4; 3)
- tompa példa: B(7; 3)

## 5. Számhármasok vadászata
Ha `a`, `b` és `c` is egész, **pitagoraszi számhármas**. Állítsd be a két befogót! `c = √(a^2 + b^2)` csak akkor egész, ha `a^2 + b^2` ==négyzetszám.== Ha `a <= b <= 30`, összesen {hármasok száma} hármas van. Egy hármas többszörösei is hármasok.

> megjegyzés: Keressetek párban: ki talál többet két perc alatt?

### Feliratok
- cím 5: Számhármasok vadászata
- a csúszka: az a befogó
- b csúszka: a b befogó
- egész: egész – számhármas!
- nem egész: nem egész
- többszörös: # · (#)
- talált: talált hármasok: # / #
- mutasd gomb: Mutasd mindet!
- tévhit b+1: Mindig `c = b + 1`?
- cáfolat b+1: Nem mindig:
- egyenesen: a többszörösök egy egyenesen

### Adatok
- hármasok száma: 13
- kezdő befogók: 5; 12
- b+1 példa 1: 3; 4; 5
- b+1 példa 2: 5; 12; 13
- b+1 példa 3: 7; 24; 25
- ellenpélda: 8; 15; 17

## 6. Milyen magasra ér a létra?
Egy {létra hossza} hosszú létra talpa {talp távolsága}-re áll a faltól. Milyen magasra ér? Most a létra az átfogó, és egy **befogót** keresünk: ==`h = √(c^2 - a^2)` – kivonással!== Itt `h` = {létra magassága}. Húzd a létra talpát!

### Feliratok
- cím 6: Milyen magasra ér a létra?
- fal: fal
- létra: létra
- talp csúszka: a létra talpa a faltól
- eredmény: a létra # magasra ér
- tévhit összead: Hiba: `h = √(c^2 + a^2)`
- hosszabb: ≈ # – hosszabb a létránál!

### Adatok
- létra hossza: 5 m
- talp távolsága: 3 m
- létra magassága: 4 m

## 7. Egyenes és kör
Közelíts egy egyenest a körhöz! Ha a középponttól mért távolsága nagyobb a sugárnál, nincs közös pontjuk. Ha egyenlő, ez **érintő**: egy közös pont. Ha kisebb, **szelő**: két pont. ==A szelő egyenes, a két pont közti szakasz a húr.== A középponton átmenő húr az **átmérő**.

### Feliratok
- cím 7: Egyenes és kör
- középpont: középpont
- sugár: sugár
- körvonal: körvonal
- körlap: körlap
- átmérő: átmérő
- húr: húr
- szelő: szelő
- érintő: érintő
- kívül: kívül halad
- közös pont: # közös pont
- távolság csúszka: az egyenes távolsága a középponttól
- érintő gomb: érintő
- majdnem gomb: kicsit beljebb
- tévhit húr: A húr és a szelő ugyanaz.
- cáfolat húr: szelő: egyenes · húr: szakasz
- tévhit érintő: Az érintő kicsit belemetsz.
- cáfolat érintő: Ha belemetsz, már szelő!
- egyenes: egyenes
- félegyenes: félegyenes
- szakasz: szakasz
- egyenes magyarázat: nincs végpontja
- félegyenes magyarázat: egy végpontja van
- szakasz magyarázat: két végpontja van
- húr hossza felirat: húr ≈ #

### Adatok
- kör sugara: 5 cm

## 8. Milyen hosszú a húr?
A húr {húr távolsága}-re van a középponttól. A középpontból a húrra bocsátott merőleges **felezi** a húrt – a rajz erre a merőlegesre tükrös. Derékszögű háromszög jön létre, átfogója a sugár: ==fél húr = `√(r^2 - d^2)`==, itt {fél húr}, a húr {húr hossza}.

### Feliratok
- cím 8: Milyen hosszú a húr?
- d csúszka: a húr távolsága a középponttól
- fél húr felirat: fél húr
- húr eredmény: a húr: #
- leghosszabb: a leghosszabb húr: az átmérő
- érintő lesz: itt már érintő: a húr 0

### Adatok
- húr távolsága: 3 cm
- fél húr: 4 cm
- húr hossza: 8 cm

## 9. Összefoglaló
- derékszögű háromszögben `a^2 + b^2 = c^2`, ahol `c` az átfogó
- befogó: `a = √(c^2 - b^2)`
- 3–4–5 csomóköz: derékszög
- egyenes és kör: 0, 1 (érintő) vagy 2 (szelő) közös pont

==Derékszög van? Egy hiányzó oldalt Pitagorasz kiszámol.==

### Feliratok
- össz cím: Pitagorasz-tétel és a kör részei
- össz tétel cím: Pitagorasz-tétel
- össz tétel 1: csak derékszögű háromszögben
- össz tétel 2: befogó: `a = √(c^2 - b^2)`
- össz kötél cím: 12 csomós kötél
- össz kötél 1: 3–4–5 csomóköz: derékszög
- össz kötél 2: hármasok: 3–4–5, 5–12–13, 8–15–17
- össz vonal cím: egyenes, félegyenes, szakasz
- össz vonal 1: szelő, érintő
- össz vonal 2: húr, átmérő, sugár
- körcikk: körcikk

<!-- Matematikai ellenőrzés (Python 3, 2026-12-02):
  - 12 kerületű egész oldalú háromszögek: 2–5–5, 3–4–5, 4–4–4 (3 db; 1–5–6 elfajuló). Legnagyobb szögük
    (koszinusztétellel): 78,46°, 90°, 60° – csak a 3–4–5 derékszögű.
  - 3² + 4² = 9 + 16 = 25 = 5²; 3 + 4 = 7 ≠ 5.
  - 4. lépés: A(0; 0), C(4; 0), B(x; y): a² + b² − c² = (x − 4)² + y² + 16 − x² − y² = 8 · (4 − x), tehát az előjel
    csak attól függ, hogy B az x = 4 egyenestől balra (hegyes γ), rajta (derékszög) vagy jobbra (tompa γ) van.
    B(2; 3): 13 + 16 = 29 > 13; B(4; 3): 9 + 16 = 25 = 25; B(7; 3): 18 + 16 = 34 < 58.
  - Számhármasok a ≤ b ≤ 30 között: 3–4–5, 5–12–13, 6–8–10, 7–24–25, 8–15–17, 9–12–15, 10–24–26, 12–16–20,
    15–20–25, 16–30–34, 18–24–30, 20–21–29, 21–28–35 – 13 db, ebből 5 primitív (3–4–5, 5–12–13, 7–24–25,
    8–15–17, 20–21–29). c = b + 1 igaz a 3–4–5, 5–12–13, 7–24–25-re, de 8–15–17-nél c = b + 2.
  - Létra: √(5² − 3²) = √16 = 4 m; a hibás összeadással √(5² + 3²) = √34 ≈ 5,83 m > 5 m.
  - Kör: r = 5, d = 3 → fél húr √(25 − 9) = 4, húr 8; d = 4,9 → húr ≈ 1,99; d = 0 → húr = 10 = átmérő.
  - A húr felezése: az OP₁ = OP₂ = r miatt az O-ból a húrra bocsátott merőleges tükörtengely (a lecke ezt
    szemléletesen mondja ki, nem bizonyítja).
-->
<!-- Tanári megjegyzések: az „egyiptomi kötélfeszítők” (harpedonapták) derékszög-kijelölése a hagyomány része,
     korabeli forrás nem igazolja – a lecke csak megjegyzésben, „a hagyomány szerint” kerettel említi.
     A tankönyvek egy része a húr–szelő–érintő fogalmakat a 8. osztályban vezeti be; jelölésük (d, r, f) eltérhet. -->
