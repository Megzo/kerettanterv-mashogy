# Mi köze a körhintának a rugóhoz? – körmozgás és rezgés
tantárgy: Fizika · évfolyam: 9–10. · témakör: 2. Ismétlődő mozgások

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/fizika-9-10/02-korbol-rezges.md

  A modell: egyenletes körmozgás (súrlódás, légellenállás nélkül); a rugós test ideális, súlytalan rugón,
  a csillapodás exponenciális (y = A · e^(−β·t) · cos(ω_d · t), β = ln 2 / felezési idő).
  Inerciarendszerből (kívülről) írunk le, ezért centrifugális erő nincs a rajzon.
-->

## Közös

### Feliratok
- tengely t: t (s)
- tengely y: y (cm)
- modell bélyeg: modell
- vázlat bélyeg: vázlat
- kitalált adat bélyeg: kitalált adat
- sebesség jele: v
- gyorsulás jele: a_cp
- sugár csúszka: sugár (r)
- fordulatszám csúszka: fordulatszám (n)

### Adatok
- nehézségi gyorsulás: 9,81 m/s²
- körhinta sugara: 6 m
- körhinta keringési ideje: 8 s
<!-- kitalált példa: a körhinta adatai egy tipikus láncos körhinta nagyságrendjét követik, nem egy konkrét gépét -->

## 1. Milyen gyorsan megy a körhinta?
A szék {körhinta sugara} sugarú körön kering, egy kör {körhinta keringési ideje}: ez a **keringési idő** (T). A **fordulatszám** (n): hány kört tesz meg 1 s alatt.

Egy kör alatt a kerületnyi utat teszi meg, így a ==kerületi sebesség==:

képlet: v = [[2 · π · r/T]]

### Feliratok
- körhinta cím: Körhinta felülről
- tengely: tengely
- szék: szék
- kerület: kerület: 2 · π · r
- sor sugár: sugár
- sor keringési idő: keringési idő
- sor fordulatszám: fordulatszám
- sor kerületi sebesség: kerületi sebesség
- fordulat per perc: (# fordulat/perc)

## 2. Tévhit: ha a sebesség állandó, nincs gyorsulás?
A szék sebességének **nagysága** végig ugyanannyi – mégis gyorsul! A sebesség ugyanis ==irányt is jelent==, és az iránya folyton változik.

Tedd egymás mellé két közeli pillanat sebességét! A különbségük (Δv) mindig a **kör középpontja felé** mutat. Ahol a sebesség változik, ott gyorsulás van.

> megjegyzés: Gyorsulás = a sebesség változása – irányban is, nem csak nagyságban.

### Feliratok
- tévhit: Tévhit: „állandó sebesség, nincs gyorsulás”
- egyforma hossz: a két nyíl egyforma hosszú
- vektorok cím: a két sebesség egy pontból
- különbség: Δv a középpont felé mutat

## 3. Ki húzza befelé?
A befelé mutató gyorsulás a **centripetális gyorsulás**:

képlet: a_cp = [[v^2/r]]

Itt v a kerületi sebesség, r a sugár. Ehhez ==befelé mutató erő kell==: a széket a lánc húzza, kanyarban az autót a súrlódás.

> megjegyzés: Kifelé húzó erőt csak a forgó székből „érzel” – kívülről nézve ilyen erő nincs.

### Feliratok
- lánc: a lánc befelé húz
- sor gyorsulás: centripetális gyorsulás
- g-hez képest: ≈ # g

## 4. Tippelj előbb! Merre repül az elengedett labda?
Kötélen pörgetett labdát engedünk el a kör tetején. Merre repül tovább?

- **A**) sugárirányban, egyenesen kifelé
- **B**) érintő irányban, egyenesen
- **C**) ívben, kifelé kanyarodva

==Tippelj==, aztán nyomd meg az „Elenged” gombot!

> megjegyzés: Felülnézet: a labda esését a vázlat nem mutatja.

### Feliratok
- elenged gomb: Elenged
- újra gomb: Újra
- elengedés helye: itt engedjük el
- A út: A
- B út: B
- C út: C
- válasz: B: érintő irányban, egyenesen
- magyarázat: a kötél már nem húzza befelé
- magyarázat 2: nincs erő → nem kanyarodik

### Adatok
- labda kötélhossza: 1,2 m
- labda keringési ideje: 1,5 s

## 5. Vödör a fejed fölött
Vízzel teli vödröt függőleges körben forgatsz. Fent a nehézségi erő g gyorsulással húzza lefelé a vizet. Ha a körpályához ennél kisebb gyorsulás kell, ==a víz kiesik a körről==. Fent tehát kell:

képlet: v ≥ √(g · r)

r = {vödör körének sugara} esetén ez {vödör legkisebb sebessége}: egy kör legfeljebb {vödör leghosszabb keringési ideje}.

### Feliratok
- vödör cím: Vödör függőleges körben
- keringési idő csúszka: keringési idő (T)
- sor fent sebesség: sebesség fent
- sor legkisebb: legalább kell
- marad: bent marad
- kiömlik: kiömlik!
- vállad: váll
- egyenletes modell: modell: egyenletes körmozgás

### Adatok
- vödör körének sugara: 0,8 m
- vödör kezdő keringési ideje: 1,2 s
- vödör legkisebb sebessége: 2,8 m/s
- vödör leghosszabb keringési ideje: 1,8 s

## 6. A körmozgás árnyéka rezeg
Világítsd meg oldalról a keringő golyót! Az árnyéka a falon fel-le jár – pontosan úgy, mint mellette a rugón rezgő test. ==A rezgés a körmozgás vetülete.==

A legnagyobb kitérés az **amplitúdó** (A), egy rezgés ideje a **periódusidő** (T). A **frekvencia** megmutatja, hány rezgés történik 1 s alatt:

képlet: f = [[1/T]]

### Feliratok
- fény: fény
- fal: fal
- árnyék: árnyék
- rugós test: rugón rezgő test
- amplitúdó felirat: amplitúdó
- periódusidő felirat: periódusidő
- frekvencia sor: frekvencia

### Adatok
- árnyék periódusideje: 2,5 s
- árnyék amplitúdója: 10 cm

## 7. Mitől függ a rezgésidő?
képlet: T = 2 · π · √([[m/D]])

Itt m a test tömege, D a **rugóállandó**: hány N kell 1 m megnyúláshoz. ==A kitérés nem számít:== nagyobb kitérésnél gyorsabban is mozog a test. Itt T ≈ {rugó periódusideje}.

### Feliratok
- tévhit 7: Tévhit: nagyobb kitérés → hosszabb rezgés?
- tömeg csúszka: tömeg (m)
- rugóállandó csúszka: rugóállandó (D)
- amplitúdó csúszka: amplitúdó (A)
- kiinduló görbe: szaggatott: kiinduló beállítás
- sor periódusidő: periódusidő
- sor frekvencia: frekvencia

### Adatok
- rugós test tömege: 0,5 kg
- rugóállandó: 20 N/m
- rugó amplitúdója: 10 cm
- rugó periódusideje: 0,99 s

## 8. Csillapodás: a rezgés lassan elhal
A valódi rezgés a súrlódás és a közegellenállás miatt lassan elhal: ==az amplitúdó csökken==, itt {amplitúdó felezési ideje} alatt a felére. A periódusidő viszont (közel) ugyanannyi marad.

Ezért jár pontosan az ingaóra is: lengésideje alig függ attól, mekkora a kilengése.

> megjegyzés: Kapcsold ki a csillapítást, és hasonlítsd össze a két görbét!

### Feliratok
- csillapítás gomb: Csillapítás be/ki
- csillapítás be: csillapítás: be
- csillapítás ki: csillapítás: ki
- burkoló: az amplitúdó csökken
- első periódus: 1. rezgés
- későbbi periódus: 6. rezgés

### Adatok
- amplitúdó felezési ideje: 2 s

## 9. Összefoglaló
- Körmozgásnál `v = 2 · π · r / T`, és a gyorsulás ==befelé mutat==: `a_cp = v^2 / r`.
- Ehhez befelé húzó erő kell; ha megszűnik, a test érintő irányban, egyenesen halad tovább.
- A körmozgás vetülete rezgés; a rugós test periódusideje `T = 2 · π · √(m / D)` – a kitérés nem számít.
- Csillapodáskor az amplitúdó csökken, a periódusidő marad.

### Feliratok
- össz kör: Körmozgás: a gyorsulás befelé mutat
- össz elenged: Elengedve: érintő irányban, egyenesen
- össz vödör: Vödör fent: elég gyorsan kell forgatni
- össz rezgés: Rezgés: a kitérés nem számít

<!-- Fizikai ellenőrzés (2026-12-02, a lecke kódjában L.checks és MatText.check, Pythonnal is újraszámolva):
  körhinta: v = 2π · 6 m / 8 s = 4,712 m/s ≈ 17,0 km/h; a_cp = v²/r = 3,701 m/s² ≈ 0,38 g.
  vödör: v_min = √(9,81 · 0,8) = 2,801 m/s; T_max = 2π · 0,8 / 2,801 = 1,794 s (≈ 1,8 s); 1,2 s-nál fent v = 4,19 m/s.
  rugó: T = 2π · √(0,5 / 20) = 0,9935 s (≈ 0,99 s); f = 1,007 Hz.
  csillapítás: β = ln 2 / 2 s = 0,3466 1/s; ω_d = √(ω0² − β²) → T_d = 0,9950 s (+0,15 %).
  g = 9,81 m/s² (közepes földrajzi szélesség, tankönyvi érték). -->
