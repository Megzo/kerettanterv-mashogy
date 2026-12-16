# Merre kormányozz, hogy egyenesen átérj a folyón? – vektorok
tantárgy: Matematika · évfolyam: 11–12. · témakör: 9. Koordinátageometria

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/matematika-11-12/12-vektorok.md
  Képlet a szövegben `…` között (x^2 → x², * → ·, - → −, √(…)); a koordináták pontosvesszővel: (1,5; 3).
  A folyó, a kikötők és a sebességek kitaláltak (a vásznon „kitalált adat” bélyeg). Az eredmény jellegű adatokat
  (összeg, idő, sodródás, kormányszög, távolság, felezőpont, súlypont) a lecke a bemenő adatokból maga számolja,
  és eltérésnél piros hibasávot mutat – ha a bemenő adatot átírod, az eredményt is írd át.
  Jelölés: a vásznon a vektor betűje fölött nyíl áll (v, s, e, a, b, AB); a panel képleteiben dőlt betű.
  A tankönyvek vagy félkövér kisbetűt, vagy nyilat írnak – a betűk a Feliratok alatt átírhatók.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: átkelés
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp! Nézzük meg!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- kitalált bélyeg: kitalált adat
- modell bélyeg: modell
- bizonyítás: bizonyítás
- csónak betű: v
- sodrás betű: s
- eredő betű: e
- csónak név: csónak (a vízhez képest)
- sodrás név: sodrás
- eredő név: mozgás a parthoz képest
- túlpart: túlpart
- innenső part: innenső part
- folyásirány: folyásirány
- sodrás csúszka: sodrás sebessége
- csónak csúszka: a csónak sebessége (a vízhez)
- lejjebb felirat: # m-rel lejjebb
- feljebb felirat: # m-rel feljebb
- szemben felirat: pontosan szemben
- idő felirat: t = # s

### Adatok
- folyó szélessége: 300 m
- sodrás sebessége: 1,5 m/s
- csónak sebessége: 3 m/s

## 1. Hol érsz partot?
Egy {folyó szélessége} széles folyó vize {sodrás sebessége} sebességgel sodor. A csónakod a vízhez képest {csónak sebessége} sebességgel halad, és ==az orra végig a túlpart felé néz==.

Hol érsz partot? Tippelj, aztán nézd meg az átkelést!

> megjegyzés: Modell: a sodrás mindenhol egyforma. Egy valódi folyó a part mellett lassabb, a közepén gyorsabb.

### Feliratok
- tipp kérdés: Az orr végig a túlpart felé néz. Hol érsz partot?
- tipp szemben: pontosan szemben
- tipp kevés felirat: # m-rel lejjebb
- tipp jó: # m-rel lejjebb
- tipp sok felirat: # m-rel lejjebb
- újra gomb: Újra az átkelés
- indulás: indulás

### Adatok
- tipp kevés: 50 m
- tipp sok: 300 m

## 2. Mi a vektor?
A sodrásnak iránya és nagysága van: ezt egy irányított szakasz, a **vektor** adja meg. Hossza a **vektor abszolút értéke**: `|s|` = {sodrás sebessége}. A folyó minden pontján ugyanaz a nyíl: ==a vektor nem egy ponthoz tartozik==, eltolhatod. Az **ellentett vektor** (`−s`) fordított irányú; a **nullvektor** hossza 0.

> megjegyzés: Az eltolás vektora: matek 9–10., 12. lecke.

### Feliratok
- egyenlő gomb: Egyenlő vektorok
- ellentett gomb: Ellentett vektor
- nullvektor gomb: Nullvektor
- egyenlő felirat: egyenlő vektorok: eltolással fedésbe hozhatók
- ellentett felirat: ellentett: azonos hossz, ellentétes irány
- nullvektor felirat: álló víz: a sodrás nullvektor
- nullvektor 2: hossza 0, iránya tetszőleges
- tévhit 2: tévhit: „a vektor egy pont”
- hossz felirat: abszolút érték = a nyíl hossza

## 3. Összeadás: csónak + sodrás
A csónakot a víz is viszi, ezért a parthoz képest a két sebesség **összege** számít. **Háromszög-szabály:** az `s` nyilat a `v` végére toljuk, az összeg az elejétől a végéig mutat. A **paralelogramma-szabály** ugyanezt adja. ==Az összeg hossza nem {hosszak összege}==: Pitagorasz-tétellel `|v + s|` ≈ {eredő nagysága}.

> megjegyzés: Húzd a nyilak hegyét! Mikor egyenlő a kettő?

### Feliratok
- háromszög felirat: háromszög-szabály
- paralelogramma felirat: paralelogramma-szabály
- tévhit felirat: tévhit: a hosszak összeadódnak
- valóság felirat: valóság: az összeg hossza
- egyenlő eset: egyenlő: a két nyíl egy irányba mutat
- húzd felirat: húzd a nyilak hegyét!
- alap gomb 3: Alaphelyzet
- egyirányú gomb: Egy irányba
- szembe gomb: Szembe a sodrással
- tengely x: folyásirány (m/s)
- tengely y: túlpart felé (m/s)

### Adatok
- hosszak összege: 4,5 m/s
- eredő nagysága: 3,35 m/s

## 4. Koordinátákkal: 100 s, 150 m
A **vektor koordinátái** a vízszintes és a függőleges lépése: `v` {v koordinátái}, `s` {s koordinátái}. Összeadáskor a lépések koordinátánként összeadódnak: ==`v + s` = {összeg koordinátái}==.

Átkelni csak a függőleges rész visz: {átkelés ideje} kell. Ennyi idő alatt a víz {sodródás} lejjebb sodor.

> megjegyzés: Állítsd a csúszkákat!

### Feliratok
- vízszintes: vízszintes lépés
- függőleges: függőleges lépés
- koordináta cím: a sebességek koordinátái (m/s)
- térkép cím: a folyó felülről
- általános összeg: (a_1; a_2) + (b_1; b_2) = (a_1 + b_1; a_2 + b_2)
- átkelés sor: átkelés: # m : # m/s = # s
- sodródás sor: sodródás: # m/s · # s = # m

### Adatok
- v koordinátái: (0; 3)
- s koordinátái: (1,5; 0)
- összeg koordinátái: (1,5; 3)
- átkelés ideje: 100 s
- sodródás: 150 m

## 5. Kivonás: merre kormányozz?
Szemben akarsz kikötni: az `e` mozgás legyen merőleges a partra. Mivel `v + s = e`, a kormányirány `v = e − s`. A **kivonás** az ellentett hozzáadása: `e − s = e + (−s)`. Mivel `sin α` = `|s| : |v|`, ==fordulj {kormányszög} szöggel a sodrás ellen==. Így {átkelési sebesség} sebességgel, {kormányzott átkelés ideje} alatt érsz át.

### Feliratok
- kormányszög csúszka: kormányszög (a sodrás ellen)
- szemben gomb: Pontosan szemben!
- kívánt irány: kívánt irány: merőleges a partra
- kör felirat: ide érhet az e hegye
- nincs szemközti: a kör nem éri el: nincs szemközti kikötés
- kivonás sor: v = e − s = e + (−s)
- szinusz sor: sin α = |s| : |v| = # : # → α = #°
- sebesség sor: |e| = √(#^2 − #^2) ≈ # m/s
- idő sor: t = # m : # m/s ≈ # s
- nem ér át: soha nem ér át

### Adatok
- kormányszög: 30°
- átkelési sebesség: 2,6 m/s
- kormányzott átkelés ideje: 115,47 s

## 6. Vektor szorzása számmal
A **vektor számszorosa**: `λ · a`. Ha `λ > 0`, egyirányú `a`-val, ha `λ < 0`, ellentétes, és a hossza `|λ| · |a|`. Koordinátákkal: `λ · (a_1; a_2) = (λa_1; λa_2)`.

Így számolunk elmozdulást is: ==elmozdulás = idő · sebesség==. {átkelés ideje} alatt `100 · e` = {elmozdulás}: {sodródás} lejjebb, {folyó szélessége} túl.

### Feliratok
- lambda csúszka: a szorzó (λ)
- egyirányú: egyirányú
- ellentétes: ellentétes irányú
- lambda nulla: nullvektor
- példák cím: néhány számszoros
- elmozdulás cím: elmozdulás = idő · sebesség
- elmozdulás sor: # · (#; #) = (#; #)
- méter felirat: méterben

### Adatok
- elmozdulás: (150; 300)
- kezdő a vektor: (1; 2)

## 7. Helyvektor: hol vannak a kikötők?
Tegyünk egy O pontot a partra, az egység {rács egysége}. A P pont **helyvektora** az O-ból P-be mutató vektor; koordinátái a P koordinátái. ==Az A-ból B-be mutató vektor `AB = b − a`==, mert `a + AB = b`. Két pont távolsága ennek hossza: `|AB| = √((b_1 − a_1)^2 + (b_2 − a_2)^2)`. Itt {AB koordinátái}, hossza {AB hossza} egység: {kikötők távolsága}.

### Feliratok
- O betű: O
- A betű: A
- B betű: B
- C betű: C
- F betű: F
- S betű: S
- a betű: a
- b betű: b
- O jelentés: mérőpont
- A jelentés: innenső kikötő
- B jelentés: túlparti kikötő
- C jelentés: harmadik kikötő
- egység felirat: egység: # m
- húzd pontok: húzd a pontokat!
- alap gomb 7: Alaphelyzet
- csere gomb: Mutasd a BA vektort!
- csere felirat: BA = a − b = −AB: ellentett
- távolság sor: |AB| = √(#^2 + #^2) = # → # m

### Adatok
- rács egysége: 100 m
- A pont: A(−1; 0)
- B pont: B(3; 3)
- AB koordinátái: (4; 3)
- AB hossza: 5
- kikötők távolsága: 500 m

## 8. Felezőpont és súlypont
Hová tegyük a bóját az AB szakasz felénél? Az A-ból indulva `AB` felét lépjük: `f = a + (b − a)/2 = (a + b)/2`. ==A felezőpont koordinátái a végpontokéinak átlaga== ∎

A súlypont a súlyvonalat 2 : 1 arányban osztja (matek 9–10., 10. lecke, mérés); ebből `(a + b + c)/3` az S helyvektora. Ezt itt nem bizonyítjuk teljesen.

### Feliratok
- F jelentés: bója (felezőpont)
- S jelentés: súlypont
- felező levezetés 1: f = a + (b − a)/2
- felező levezetés 2: = (a + b)/2
- S helyvektora: az S helyvektora:
- súlypont képlet: (a + b + c)/3
- alap gomb 8: Alaphelyzet
- bizonyítás nélkül: a 2 : 1 arányra épül
- súlyvonal felirat: súlyvonal
- elfajuló: egy egyenesen: nincs háromszög

### Adatok
- C pont: C(4; 0)
- felezőpont: (1; 1,5)
- súlypont: (2; 1)

## 9. Összefoglalás
- **Vektor:** iránya és hossza van; eltolva ugyanaz.
- **Összeg:** háromszög- vagy paralelogramma-szabály, koordinátánként.
- **Különbség:** `a − b = a + (−b)`; `AB = b − a`.
- **Számszoros:** `λ · (a_1; a_2) = (λa_1; λa_2)`.
- **Felezőpont:** `(a + b)/2`.

==A csónak válasza: {kormányszög}-kal a sodrás ellen.==

### Feliratok
- össz vektor cím: vektor
- össz vektor képlet: |a| = √(a_1^2 + a_2^2)
- össz összeg cím: összeg
- össz összeg képlet: a + b = (a_1 + b_1; a_2 + b_2)
- össz különbség cím: különbség
- össz különbség képlet: a − b = a + (−b)
- össz számszoros cím: számszoros
- össz számszoros képlet: λa = (λa_1; λa_2)
- össz helyvektor cím: helyvektor, távolság
- össz helyvektor képlet: AB = b − a
- össz felező cím: felezőpont
- össz felező képlet: f = (a + b)/2
- össz csónak: #-kal a sodrás ellen: pontosan szemben

<!-- kitalált példa: a folyó (300 m, 1,5 m/s), a csónak (3 m/s a vízhez képest), a kikötők és a koordináták
     kitaláltak; valódi folyót a lecke nem nevez meg (a brief szerint a Duna/Tisza sodrási sebessége
     ellenőrizendő lenne – ezért kimaradt). -->

<!-- Matematikai ellenőrzés (Python 3, 2026-12-16; a lecke L.checks() függvénye ugyanezt számolja):
  - |v + s| = √(3² + 1,5²) = √11,25 ≈ 3,3541 → 3,35 m/s; |v| + |s| = 4,5 m/s.
  - Egyenesen a túlpart felé kormányozva: t = 300 m : 3 m/s = 100 s; sodródás 1,5 m/s · 100 s = 150 m;
    elmozdulás 100 · (1,5; 3) = (150; 300) m.
  - Szemközti kikötés: sin α = 1,5 : 3 = 0,5 → α = 30°; az átkelési sebesség √(3² − 1,5²) = √6,75 ≈ 2,5981 m/s
    (kiírva 2,6 m/s); t = 300 : 2,5981 ≈ 115,47 s. Ha |s| ≥ |v|, nincs megoldás (sin α ≤ 1 kellene).
  - A(−1; 0), B(3; 3): AB = (4; 3), |AB| = 5 egység = 500 m; felezőpont (1; 1,5); C(4; 0) mellett a súlypont
    ((−1 + 3 + 4)/3; (0 + 3 + 0)/3) = (2; 1).
  - A felezőpont képletét a lecke levezeti (f = a + (b − a)/2); a súlypont képletét a 2 : 1 arányból vezeti le,
    de ezt az arányt a matek 9–10/10 csak mérte – a panel kimondja, hogy itt nincs teljes bizonyítás.
-->

<!-- Tanári megjegyzések:
  - Egyszerűsítés (modell): a sodrás a folyó minden pontján egyforma; a valódi folyó a part mellett lassabb.
    A csónak sebessége a vízhez képest állandó, gyorsulás, szél nincs.
  - A szögfüggvényt (sin α) a 7. témakör (Trigonometria) tanítja; ha a vektorok előbb jönnek, a 30°-ot a
    félszabályos háromszögből (az átfogó a befogó kétszerese) is meg lehet indokolni.
  - Jelölés: a tankönyvek a vektort félkövér kisbetűvel (v) vagy nyíllal jelölik, a koordinátákat v(0; 3) vagy
    v = (0; 3) alakban; a lecke a vásznon nyilat, a panelen dőlt betűt használ.
  - A matek 9–10/10 a súlypontot szerkesztéssel és méréssel mutatta; itt a koordinátás képlete jön.
    A fizika 9–10/03 erővektorai (ejtőernyő) itt nem ismétlődnek.
-->
