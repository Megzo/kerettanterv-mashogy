# Hol ismétlődik az 1/7? – racionális számok, véges és végtelen tizedes törtek
tantárgy: Matematika · évfolyam: 7–8. · témakör: 1. Halmazok, számhalmazok

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/matematika-7-8/01-tizedes-tortek.md
  Feliratban a # jel helyére a lecke számot ír (pl. „szakasz: # jegy” → „szakasz: 6 jegy”).
  A lecke maga végzi el az osztásokat, és piros sávval jelez, ha egy adat (maradékok, szakaszhossz …)
  nem egyezik a számolásával.
-->

## Közös

### Feliratok
- tippelj: Tippelj előbb!
- szakaszjel: zárójel
<!-- A szakasz jelölése a vásznon tankönyvenként eltér. „zárójel” → 0,(142857);
     „pont” → pont a szakasz első és utolsó jegye fölött. A panelen mindig zárójel áll. -->
- jegy szó: jegy

## 1. Véget ér az 1/7?
Számold ki az {vizsgált tört} tizedes alakját számológéppel! A kijelzőn {kijelző jegyei} tizedesjegy fér el, aztán elfogy. De ==véget ér-e maga a tizedes alak?== Tippelj előbb a gombokkal, aztán nézd meg, mi jön a kijelzőn túl!

> megjegyzés: Szavaztassátok meg az osztályt, mielőtt valaki gombot nyom!

### Feliratok
- cím 1: Meddig tart az osztás?
- kijelzőn: a kijelzőn:
- kerekít: a kijelző kerekít, és itt elfogy
- kérdés 1: Véget ér valahol a tizedes alak?
- gomb véget ér: Egyszer véget ér
- gomb soha: Soha nem ér véget
- a te tipped: a te tipped:
- valójában: valójában:
- ítélet 1: Soha nem ér véget: a # ismétlődik!

### Adatok
- vizsgált tört: 1/7
- kijelző jegyei: 10
<!-- 1/7 = 0,142857142857…; tíz tizedesjegyre kerekítve 0,1428571429 (a 11. jegy 5, ezért felfelé kerekít). -->

## 2. Az osztógép
Honnan jönnek a jegyek? Az **írásbeli osztás** minden lépése ugyanaz: a maradék tízszeresét elosztod a nevezővel. Kapsz egy jegyet és ==egy új maradékot==. A következő lépés csak ettől a maradéktól függ! Kérj még jegyeket a gombbal: mikor jön újra ugyanaz a maradék?

### Feliratok
- cím 2: Az osztógép
- oszlop maradék: maradék
- oszlop tízszerese: tízszerese
- oszlop jegy: jegy
- oszlop új: új maradék
- szabály 2: A maradék mindig kisebb, mint #.
- csak ettől: A következő sor csak a maradéktól függ.
- már volt: Ez a maradék már volt!
- gomb még: Még egy jegy
- betelt 2: Elég ennyi – a minta már látszik!

## 3. A maradékóra
A maradék mindig kisebb az osztónál, ezért a **maradékórán** csak annyi hely van, amennyi az osztó. A 0 azt jelentené: vége. Ha a 0 sosem jön, ==egy maradék előbb-utóbb visszatér==, és onnan minden jegy ismétlődik. Az {vizsgált tört} maradékai: {maradékok}. A szakasza {szakaszhossz} jegyű.

### Feliratok
- cím 3: A maradékóra
- nulla: 0: vége
- óra szabály: Visszatér a maradék → ismétlődnek a jegyek.
- maradéksor: a maradékok:
- más nevezők: Más nevezők szakasza:
- kisebb: mindig rövidebb, mint a nevező

### Adatok
- maradékok: 1; 3; 2; 6; 4; 5
- szakaszhossz: 6
- példa nevezők: 3; 11; 13; 17; 19
- szakaszhosszak: 1; 2; 6; 16; 18
<!-- Az 1/7 osztás maradékai: 1 → 10 = 1 · 7 + 3 → 30 = 4 · 7 + 2 → 20 = 2 · 7 + 6 → 60 = 8 · 7 + 4 → 40 = 5 · 7 + 5
     → 50 = 7 · 7 + 1: az 1 visszatér, a szakasz 142857 (6 jegy). 1/3 = 0,(3), 1/11 = 0,(09), 1/13 = 0,(076923),
     1/17: 16 jegy, 1/19: 18 jegy. A lecke mindegyiket kiszámolja és összeveti. -->

## 4. Melyik nevezőnél áll meg?
Véges tizedes tört = tört 10, 100, 1000… nevezővel, és ezek prímtényezői csak 2 és 5. Ezért ==a tovább nem egyszerűsíthető tört akkor véges, ha a nevezőjében csak 2 és 5 a prímtényező.== Minden más tört végtelen szakaszos. Próbáld ki a csúszkákkal és a példagombokkal!

### Feliratok
- cím 4: Melyik nevezőnél áll meg?
- csúszka számláló: számláló
- csúszka nevező: nevező
- nevező tényezői: a nevező prímtényezői:
- egyszerűsítve: egyszerűsítve:
- egész: egész szám, nincs nevező
- csak 2 és 5: csak 2 és 5 → véges
- más prím: más prím is van → szakaszos
- bővítve: bővítve:
- szakasz 4: szakasz: # jegy
- előtte: előtte # jegy nem ismétlődik

### Adatok
- példa 1: 1/6
- példa 2: 1/12
- példa 3: 3/40
- példa 4: 1/17
<!-- 1/6 = 0,1(6); 1/12 = 0,08(3); 3/40 = 75/1000 = 0,075 (véges); 1/17 = 0,(0588235294117647), 16 jegy.
     Kezdő állás: a „példa 3”. -->

## 5. Tévhit: ami ismétlődik, az szakaszos?
Ebben a számban mindig jön még egy 1-es, köztük egyre több 0. Akkor szakaszos? ==Nem!== Ha egy `k` jegyű szakasz ismétlődne, minden `k` hosszú darabban lenne 1-es. De a nullák sora előbb-utóbb hosszabb bármely `k`-nál. Ez **végtelen, nem szakaszos** tizedes tört.

### Feliratok
- cím 5: Szakaszos ez a szám?
- nem szakaszos szám: 0,1010010001…
- tévhit 5: „Ismétlődik benne az 1-es, tehát szakaszos.”
- blokkok: a darabok: 10, 100, 1000, … – egyre hosszabbak
- ablak: # jegy, egyetlen 1-es nélkül!
- szakaszos minta: Ha # jegyű szakasza lenne:
- legfeljebb: itt legfeljebb # nulla jöhet egymás után
- ítélet 5: Nincs szakasza: végtelen, nem szakaszos!
- csúszka 5: próbált szakaszhossz (k)

### Adatok
- próbált szakaszhossz: 4
<!-- A szám: 0,1 0 1 00 1 000 1 0000 …: az n-edik 1-es után n darab 0 jön. Az n hosszú nullasor a
     n + n · (n + 1) / 2. jegynél ér véget (k = 10-nél a 65.), ezért a vásznon 90 jegy elég. -->

## 6. Számhalmazok egymásban
Három külön halmaz? Nem! Minden természetes szám egész is, és minden egész tört alakban is felírható: `n = [[n/1]]`. ==A **racionális** számok két egész szám hányadosai== (a nevező nem 0) – a tizedes alakjuk véges vagy szakaszos. A 0,1010010001… ezért nem racionális.

> megjegyzés: A √2 és a π sem racionális – ezt később tanuljátok.

### Feliratok
- cím 6: Számhalmazok egymásban
- név N: ℕ természetes számok
- név Z: ℤ egész számok
- név Q: ℚ racionális számok
- alaphalmaz: a számegyenes pontjai
- tévhit 6: Három külön halmaz?
- tört alak: törtként is:
- nem racionális: nem racionális

### Adatok
- természetes példák: 0; 5
- egész példák: −3
- tört példa: 3/4
- tizedes példa: −2,5
- szakaszos példa: 1/3
<!-- A lecke maga dönti el, melyik halmazba kerül egy szám (egész-e, nemnegatív-e); a „szakaszos példa”
     a vásznon tizedes alakban jelenik meg: 1/3 = 0,(3). -->

## 7. Halmazok a számegyenesen
Itt az A és a B **intervallum**: a számegyenes egy darabja. Teli karika: a végpont benne van; üres karika: nincs. A **metszet** a közös rész, az **unió** az, ami legalább az egyikben benne van, a **komplementer** ==az, ami A-ból kimarad.== Válts a gombokkal!

### Feliratok
- cím 7: Halmazok a számegyenesen
- gomb metszet: A ∩ B (metszet)
- gomb unió: A ∪ B (unió)
- gomb komplementer: A komplementere
- komplementer: A komplementere
- üres halmaz: üres halmaz
- teli: a végpont benne van
- üres: a végpont nincs benne

### Adatok
- A végpontjai: −2; 3
- A zárt végei: 3
- B végpontjai: 1; 5
- B zárt végei: 1; 5
<!-- A = ]−2; 3], B = [1; 5]. A ∩ B = [1; 3], A ∪ B = ]−2; 5], A komplementere: ]−∞; −2] ∪ ]3; +∞[.
     A „zárt végei” sorban azok a végpontok állnak, amelyek a halmazhoz tartoznak (legalább egy kell). -->

## 8. Összefoglaló
- **Maradékóra:** a maradék kisebb az osztónál, ezért visszatér: minden tört véges vagy szakaszos.
- **Véges**, ha a tovább nem egyszerűsíthető tört nevezőjében csak 2 és 5 a prímtényező.
- **Nem szakaszos** például a 0,1010010001…
- `NN ⊂ ZZ ⊂ QQ`

==Racionális szám = véges vagy végtelen szakaszos tizedes tört.==

### Feliratok
- össz 1: Maradékóra: a maradék visszatér
- össz 2: Véges: a nevezőben csak 2 és 5
- össz 3: Nem szakaszos: nem racionális
- össz 4: Egymásba skatulyázva

<!-- Matematikai ellenőrzés (2026-12-02, Python fractions + saját írásbeli osztás, a lecke futás közben MatQ.dec()-kel is
     összeveti): 1/7 = 0,(142857), maradékok 1, 3, 2, 6, 4, 5, majd újra 1; tíz jegyre kerekítve 0,1428571429.
     Szakaszhosszak: 1/3 → 1, 1/11 → 2, 1/13 → 6, 1/17 → 16, 1/19 → 18. 1/6 = 0,1(6), 1/12 = 0,08(3), 3/40 = 0,075.
     Minden q ≤ 40 nevezőre: véges ⇔ az egyszerűsített nevező 2^a · 5^b; a leghosszabb szakasz 1/29-é (28 jegy).
     Intervallumok: ]−2; 3] ∩ [1; 5] = [1; 3], ]−2; 3] ∪ [1; 5] = ]−2; 5]. -->
<!-- kitalált példa: a halmazábra számai és az intervallumok szabadon választott példák. -->
