# Milyen magasról kell indulni, hogy átjusson a hurkon? – munka és energia
tantárgy: Fizika · évfolyam: 9–10. · témakör: 4. Az energia

<!-- A képletjelek (m, g, h, v, R, F, s, W, N, P, η) és a mértékegység-jelek a vásznon a feliratokból jönnek;
     a tengelyszámok kódban rögzítettek. A „#” helyére a lecke a kiszámolt értéket írja. -->

## Közös
### Feliratok
- modell: modell
- vázlat: vázlat
- kitalált adat: kitalált adat
- energia cím: Energia
- helyzeti: helyzeti
- mozgási: mozgási
- belső: belső
- összesen: összesen
- felvonó: felvonó
- jel hurok teteje: a hurok teteje: #
- jel hmin: `h = 2,5 * R` = #
- jel tipp: a tipped: #
- sugár: `R` = #
- leválik: Leválik!
- átjut: Átjutott!
- visszagurul: Nem ér fel, visszagurul
- megáll: Megállt a pályán
- fent sor: fent: `v` = #
- kell sor: kell: `√(g * R)` = #
- magasság csúszka: indulási magasság (h)
### Adatok
- nehézségi gyorsulás: 9,81 m/s²
- kocsi tömege: 500 kg <!-- kitalált példa: kocsi + utasok -->
- hurok sugara: 10 m

## 1. Tippelj előbb!
A hullámvasút hurkának sugara {hurok sugara}. A felvonó felhúzza a kocsit, onnan már motor nélkül gurul.

==Milyen magasról kell indulnia, hogy átjusson a hurkon?== Állítsd be a tippedet a csúszkával!

> megjegyzés: Szavazzatok: elég, ha a hurok tetejének magasságáról, `2 * R` magasról indul? A tipped megmarad – az 5. lépésben kipróbáljuk.

### Feliratok
- kérdés: Honnan induljon, hogy átjusson a hurkon?
- tipp csúszka: a tipped (indulási magasság)
- tippelj: Tippelj!
### Adatok
- tipp alapértéke: 15 m

## 2. A felvonó munkája
A lánc állandó `F` erővel húzza a kocsit `s` úton. A **munka** az erő és az erő irányú elmozdulás szorzata:

képlet: W = F * s

Mértékegysége a joule: `1 J = 1 N * m`. Meredekebb pályán nagyobb erő kell, de rövidebb az út – a szorzat ugyanannyi: ==a munka helyzeti energia lesz==, `E_h = m * g * h`.

### Feliratok
- húzóerő sor: húzóerő: `F` =
- út sor: út: `s` =
- munka sor: munka: `W = F * s` =
- helyzeti sor: helyzeti energia: `m * g * h` =
- lánc: lánc

## 3. Lefelé: helyzetiből mozgási
Gurulás közben a helyzeti energia mozgásivá alakul: `m * g * Δh = 1/2 * m * v^2`. A tömeg kiesik:

képlet: v = √(2 * g * Δh)

{lejtő magassága} esés után ez {sebesség lent}, kb. {sebesség lent km/h-ban}. A meredek pálya hamarabb ér le, ==de ugyanakkora sebességgel==: csak a magasságkülönbség számít, a pálya alakja nem.

### Feliratok
- lankás: lankás pálya
- meredek: meredek pálya
- eredmény cím: A lejtő alján
- eredmény sor: `t` = #   `v` = #
- újra gomb: Újra
### Adatok
- lejtő magassága: 25 m
- sebesség lent: 22,1 m/s
- sebesség lent km/h-ban: 80 km/h

## 4. A hurok tetején
Fent a kocsi fejjel lefelé halad. Körpályán `m * v^2 / R` nagyságú, középpont felé mutató eredő erő tartja. Ezt a nehézségi erő és a sín nyomóereje adja. A sín csak nyomni tud, ezért ==legalább `m * g` kell==:

képlet: v_fent >= √(g * R)

Itt {sebesség fent}. Lassabban a kocsi leválik. Próbáld ki a csúszkával!

### Feliratok
- v csúszka: sebesség a hurok tetején
- nehézségi erő: `m * g`
- nyomóerő: `N`
- eredő: `m * v^2 / R`
- eredő sor: kell: `m * v^2 / R` =
- nehézségi sor: nehézségi erő: `m * g` =
- nyomóerő sor: a sín nyomóereje: `N` =
- sín csak nyom: A sín csak nyomni tud, húzni nem.
- skála: sebesség a tetőn, `v` (m/s)
- határ: `√(g * R)`
### Adatok
- sebesség fent: 9,9 m/s
- próbasebesség fent: 12 m/s

## 5. Ebből: h ≥ 2,5 · R
Fent a kocsi `2 * R` magasan van: `v_fent^2 = 2 * g * (h - 2 * R)`. A feltétel `v_fent^2 >= g * R`, ebből:

képlet: h >= 2,5 * R

Itt {legkisebb indulási magasság}. ==A `2 * R` kevés==: a kocsi a tető előtt leválik. Próbáld ki a tippedet is! (Modell: pontszerű kocsi, súrlódás nélkül.)

### Feliratok
- 2R gomb: 2 · R
- 2,5R gomb: 2,5 · R
- tipp gomb: a tippem
- sugár csúszka: a hurok sugara (R)
### Adatok
- legkisebb indulási magasság: 25 m

## 6. Súrlódással: a munkatétel
**Munkatétel:** a mozgási energia változása az összes erő munkája:

képlet: ΔE_m = W_neh + W_ell

A gördülési ellenállás munkája negatív. Az energia mégsem tűnik el: ==a „hiány” belső energia lesz==, a kerék és a sín melegszik. Ezért kell magasabbról indulni.

### Feliratok
- súrlódás csúszka: gördülési ellenállás (μ)
- munkatétel sor: `ΔE_m = W_neh + W_ell`
- kell súrlódással: súrlódással kell: `h` ≈ #
### Adatok
- gördülési ellenállás: 0,02

## 7. A felvonó teljesítménye
A felvonó {felvonó magassága} magasra {felvonás ideje} alatt húzza fel a {kocsi tömege} tömegű kocsit. A **teljesítmény** a munka és az idő hányadosa:

képlet: P = W / t

Ez kb. {hasznos teljesítmény}. A motor hatásfoka {motor hatásfoka}, így =={felvett teljesítmény} felvett teljesítmény kell==. Lassabb húzás: kisebb teljesítmény, de ugyanannyi munka.

### Feliratok
- idő csúszka: felvonás ideje
- gyorsítva: 4× gyorsítva
- óra: `t` = #
- munka P sor: munka: `W = m * g * h` =
- hasznos sor: hasznos: `P = W / t` =
- hatásfok sor: hatásfok: `η` =
- felvett sor: felvett: `P_fel` =
- felvett: felvett
- hasznos: hasznos
- veszteség: hő (veszteség)
### Adatok
- felvonó magassága: 30 m
- felvonás ideje: 20 s
- hasznos teljesítmény: 7,4 kW
- motor hatásfoka: 80 %
- felvett teljesítmény: 9,2 kW

## 8. Miért csepp alakú a valódi hurok?
A körhurok alján a sín a kocsit a nehézségi erő {terhelés lent}-szorosával nyomja – ezt érzi az utas. Ez sok. A valódi hurok **csepp alakú** (klotoid): fent kicsi a sugár, ott kisebb sebesség is elég. Lent nagy a sugár, ==így kisebb a terhelés==, és alacsonyabbról is indulhat.

### Feliratok
- körhurok: körhurok
- csepp: csepp alakú hurok
- kis sugár: fent kis sugár
- nagy sugár: lent nagy sugár
- terhelés felirat: terhelés lent
- terhelés kör: # · `m * g`
- kisebb: kisebb
### Adatok
- terhelés lent: 6

## 9. Összefoglalás
- `W = F * s`: erő szorozva az erő irányú elmozdulással.
- Súrlódás nélkül `E_h + E_m` állandó, ezért `v = √(2 * g * Δh)`.
- A hurok tetején `v >= √(g * R)`, ebből ==`h >= 2,5 * R`==.
- Munkatétel: `ΔE_m = W_össz`; a „hiány” belső energia.
- `P = W / t`; hatásfok: hasznos per felvett.

### Feliratok
- ö cím: Összefoglalás
- ö1: munka: `W = F * s`
- ö2: helyzeti és mozgási energia: `E_h = m * g * h`,  `E_m = 1/2 * m * v^2`
- ö3: a lejtő alján: `v = √(2 * g * Δh)`
- ö4: a hurok tetején: `v >= √(g * R)`  ⇒  `h >= 2,5 * R`
- ö5: munkatétel: `ΔE_m = W_össz`
- ö6: teljesítmény, hatásfok: `P = W / t`,  `η = P_h / P_fel`

<!-- Fizikai ellenőrzés (2026-12-02, Python + a lecke L.checks() önellenőrzése):
  - g = 9,81 m/s²; R = 10 m; m = 500 kg (kitalált példa).
  - Hurok teteje: v ≥ √(g · R) = √98,1 ≈ 9,90 m/s. Energia: v_fent² = 2g(h − 2R) ≥ gR ⇒ h ≥ 2,5 · R = 25 m.
  - Lent (Δh = 25 m): v = √(2 · 9,81 · 25) ≈ 22,15 m/s ≈ 79,7 km/h (≈ 80 km/h).
  - Terhelés a körhurok alján h = 2,5 · R-ről: N = m · g + m · v²/R = m · g (1 + 5) = 6 · m · g.
  - Felvonó: W = m · g · h = 500 · 9,81 · 30 = 147 150 J; P = W / t = 7357,5 W ≈ 7,4 kW; 80 % hatásfokkal
    P_fel = 9196,9 W ≈ 9,2 kW. Lánc 70°-os lejtőn: F = m · g · sin 70° ≈ 4609 N, s = h / sin 70° ≈ 31,93 m, F · s = m · g · h.
  - Szimuláció: a pálya ívhossz szerint mintavételezve (0,05 m), a mozgásegyenlet
    dv/dt = −g · sin θ − μ · |N|/m · sgn v, N/m = v² · κ + g · cos θ; RK4, 1 ms-os rögzített lépés, belépéskor
    előre táblázva. Leválás, ha N < 0 – onnan hajítás (parabola) a sínig. Súrlódás nélkül az energiaösszeg
    eltérése < 0,5 % (L.checks).
  - Gördülési ellenállás μ = 0,02: valós acélkerék–acélsín értéknél (≈ 0,001–0,005) nagyobb, szemléltető érték;
    a csúszka 0–0,05 (a brief szerint).
  - A csepp alakú hurok csak kvalitatív vázlat (ellipszisből torzított alak); a terhelés-sáv hossza ebből a vázlatból számolt.
-->
<!-- kitalált példa: a kocsi + utasok tömege (500 kg), a felvonó adatai (30 m, 20 s, 80 %), a gördülési ellenállás. -->
