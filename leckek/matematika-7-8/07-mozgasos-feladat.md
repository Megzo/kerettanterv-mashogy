# Mikor éri utol a biciklis a gyalogost? – szöveges feladatok modellel
tantárgy: Matematika · évfolyam: 7–8. · témakör: 6. Szöveges feladatok

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/matematika-7-8/07-mozgasos-feladat.md
  Feliratban a # jel helyére a lecke számot ír (sorban, pl. „utoléri: #-kor, # km-nél” → „8:45-kor, 3,75 km-nél”).
  Képlet a szövegben `…` között (* → ·, - → −).
  A nevek, a helyszín és a számok kitaláltak (a vásznon „kitalált adat” bélyeg). Minden időpontot, helyet,
  táblázatot és grafikont a lecke számol ki az alábbi adatokból; az út, a grafikon és a táblázat ugyanabból a
  mozgásmodellből (hely = sebesség · eltelt idő) dolgozik.
  Ha egy adatot átírsz, a panelszövegben szereplő SZÁMOLT adatokat (előny, hányszor gyorsabb, közeledési sebesség,
  becsült idő, egyenletek, átlagsebesség) is igazítsd: a lecke ellenőrzi őket, és piros sávval jelez, ha nem egyeznek.
-->
<!-- kitalált példa -->

## Közös

### Feliratok
- Dani név: Dani
- Réka név: Réka
- otthon: otthon
- tó: tó
- kitalált adat: kitalált adat
- tippelj: Tippelj előbb!
- idő tengely: idő
- út tengely: távolság a háztól (km)
- utoléri: utoléri: #-kor, # km-nél
- nem éri utol: nem éri utol a tóig
- együtt indulnak: együtt indulnak – Réka rögtön elöl
- most: most

### Adatok
- indulás: 8 óra
- út hossza: 8 km
- Dani sebessége: 5 km/h
- Réka sebessége: 15 km/h
- Réka késése: 30 perc

## 1. Tippelj előbb!
Dani {indulás}kor gyalog indul a {út hossza}-re lévő tóhoz, {Dani sebessége} sebességgel. Otthon felejtette az uzsonnáját! A húga, Réka {Réka késése} múlva biciklivel indul utána, {Réka sebessége} sebességgel. ==Hánykor éri utol?== Tippelj, aztán nézd meg!

> megjegyzés: Kattints egy időpontra! Gondold meg: a gyorsabb rögtön utoléri?

### Feliratok
- kérdés 1: Hánykor éri utol Réka Danit?
- mit tudunk: Mit tudunk?
- indul fejléc: indul
- sebesség fejléc: sebesség
- a tipped: a tipped
- talált: talált!
- nem talált: nem ez

### Adatok
- tippek: 35; 45; 60; 90 perc

## 2. Vázlat: amikor Réka elindul
Rajzold le, hol tart Dani, amikor Réka elindul: ekkor már {Dani előnye} előnye van. Réka {hányszor gyorsabb}-szor olyan gyors, így ugyanannyi idő alatt {hányszor gyorsabb}-szor annyi utat tesz meg. Az ő útja {hányszor gyorsabb} egyforma darab, Danié az előny meg egy darab. ==Mennyi egy darab?==

> megjegyzés: Ez a **következtetés** útja: egyenlet nélkül, egy szakaszos ábrából.

### Feliratok
- darab: darab
- ismeretlen: ?
- előny: előny
- itt éri utol: itt éri utol

### Adatok
- Dani előnye: 2,5 km
- hányszor gyorsabb: 3

## 3. Táblázat: ki hol tart?
Negyedóránként felírjuk, ki milyen messze van a háztól. Az utolsó sor **Dani előnye**: amíg Réka otthon van, nő, aztán negyedóránként ugyanannyival fogy. ==Ahol az előny nulla, ott vannak ugyanott:== ott éri utol. Utána negatív – már Réka van elöl.

> megjegyzés: Húzd az idő csúszkát, és figyeld az utat!

### Feliratok
- idő fejléc: idő
- Dani fejléc: Dani (km)
- Réka fejléc: Réka (km)
- előny fejléc: Dani előnye (km)
- ugyanott: előny = 0: ugyanott vannak!
- előny felirat: Dani előnye
- Réka elöl: Réka elöl
- idő csúszka: idő

### Adatok
- táblázat időpontjai: 0; 15; 30; 45; 60 perc

## 4. Grafikon: a metszéspont
Mindkét mozgás képe **egyenes**; Réka vonala később indul, de meredekebb – a meredekség a sebesség. ==Ahol a két vonal metszi egymást, ott éri utol.== Húzd a csúszkákat: mikor nem éri utol a tóig?

### Feliratok
- Dani csúszka: Dani sebessége
- Réka csúszka: Réka sebessége
- késés csúszka: Réka késése
- lejátszás gomb: Lejátszás
- metszéspont: metszéspont = utolérés

## 5. Egyenlet: ugyanott vannak
Legyen `t` a Dani indulása óta eltelt idő, órában. Ennyi idő alatt Dani {Dani útja} km-t tesz meg. Réka később indul, ezért rövidebb ideig teker: {Réka útja} km. Utoléri = ==ugyanott vannak==, vagyis a két kifejezés egyenlő. Ez az egyenlet; megoldjuk lépésenként.

> megjegyzés: Próbálgass a csúszkával: melyik `t`-nél egyenlő a két oldal?

### Feliratok
- t jelentése: `t` = Dani indulása óta eltelt idő (óra)
- Dani útja felirat: Dani útja
- Réka útja felirat: Réka útja
- utoléri ha: utoléri = ugyanott vannak
- zárójelbontás: zárójelbontás
- rendezés: rendezés
- osztás: osztás
- bal oldal: bal oldal
- jobb oldal: jobb oldal
- t csúszka: t (óra)

### Adatok
- Dani útja: 5t
- Réka útja: 15(t − 0,5)

## 6. Tévhit: elég az egyenletbe visszaírni?
Egy hibás egyenlet: {hibás egyenlet} – lemaradt a zárójel. A megoldását az egyenletbe visszaírva ==stimmel==, mégis rossz: akkor Réka még otthon van! Ezért **a szövegbe** helyettesíts vissza. Becsülj is: Réka {közeledési sebesség} sebességgel faragja le a {Dani előnye} előnyt, ez {becsült idő}.

> megjegyzés: Kérdezd meg: ugyanott vannak? Elindult már Réka? Még a tó előtt?

### Feliratok
- hibás cím: hibás egyenlet
- helyes cím: helyes egyenlet
- egyenletbe: egyenletbe:
- szövegbe: szövegbe:
- még otthon: Réka még otthon van!
- ugyanott vannak: ugyanott vannak
- elindult: Réka már úton van
- tó előtt: még a tó előtt
- becslés: becslés

### Adatok
- hibás egyenlet: 5t = 15t − 0,5
- közeledési sebesség: 10 km/h
- becsült idő: kb. 15 perc

## 7. Tévhit: az átlagsebesség a két sebesség átlaga?
Egy autó egy {oda-vissza út}-es úton oda {oda sebesség}, vissza {vissza sebesség} sebességgel megy. Az átlagsebessége a kettő átlaga? **Nem!** A lassabb úton tovább tart, ott több időt tölt. ==Átlagsebesség = teljes út : teljes idő==, itt {átlagsebesség}.

> megjegyzés: Húzd a csúszkákat! Mikor lesz az átlagsebesség tényleg a kettő átlaga?

### Feliratok
- A város: A
- B város: B
- oda: oda
- vissza: vissza
- megtett út tengely: megtett út (km)
- óra tengely: idő (óra)
- tévhit: tévhit:
- valójában: valójában:
- teljes út: teljes út
- teljes idő: teljes idő
- naiv egyenes: # km/h-val # óra alatt érne vissza
- átlag egyenes: átlagsebesség
- oda csúszka: oda
- vissza csúszka: vissza

### Adatok
- oda-vissza út: 120 km
- oda sebesség: 60 km/h
- vissza sebesség: 40 km/h
- átlagsebesség: 48 km/h

## 8. Szembe jönnek: ugyanaz a módszer
Másnap Réka a tótól indul haza, Dani otthonról a tó felé, mindketten {indulás}kor. Most **összeadódik** az útjuk: együtt teszik meg a {út hossza}-t. Az egyenlet: {szembe egyenlet}. ==Utolérésnél a sebességek különbsége, szembejövésnél az összegük számít.==

> megjegyzés: Mindig ugyanaz a recept: modell → egyenlet → ellenőrzés a szövegben.

### Feliratok
- találkoznak: találkoznak: #-kor, # km-nél
- különbség: utolérés: # km/h-val közelednek
- összeg: szembe: # km/h-val közelednek

### Adatok
- szembe egyenlet: 5t + 15t = 8

## 9. Összefoglalás
- **Modell:** vázlat, szakaszos ábra, táblázat, grafikon – ugyanazt a mozgást mutatják.
- **Egyenlet:** utoléri = ugyanott vannak; a grafikonon ez a **metszéspont**.
- **Ellenőrzés:** mindig **a szövegbe** helyettesíts vissza, és becsülj!
- **Átlagsebesség** = teljes út : teljes idő.

==Modell → egyenlet → ellenőrzés: ez minden szöveges feladat receptje.==

### Feliratok
- modell kártya: 1. modell
- egyenlet kártya: 2. egyenlet
- ellenőrzés kártya: 3. ellenőrzés
- vázlat: vázlat
- táblázat: táblázat
- grafikon: grafikon
- utolérés szabály: utolérés: `t = "előny" : (v_2 - v_1)`
- szembe szabály: szembe: `t = "távolság" : (v_1 + v_2)`
- átlag szabály: átlagsebesség = teljes út : teljes idő
- jelmagyarázat: `v_2`: a gyorsabb, `v_1`: a lassabb sebesség

<!-- Matematikai ellenőrzés (2026-12-02, Python 3 fractions + a lecke L.checks() függvénye, a QA minden képnél futtatja):
  - Utolérés: 5 · t = 15 · (t − 0,5) → 5t = 15t − 7,5 → 7,5 = 10t → t = 0,75 óra = 45 perc → 8:45;
    hely: 5 · 0,75 = 15 · 0,25 = 3,75 km (< 8 km, a tó előtt). Réka 8:30-kor indul, 8:45 utána van.
  - Előny Réka indulásakor: 5 km/h · 0,5 óra = 2,5 km; közeledés 15 − 5 = 10 km/h; 2,5 : 10 = 0,25 óra = 15 perc.
  - Szakaszos ábra: Réka 3-szor gyorsabb → 3 darab = 2,5 km + 1 darab → 1 darab = 1,25 km → 1,25 : 5 = 0,25 óra.
  - Táblázat (0; 15; 30; 45; 60 perc): Dani 0; 1,25; 2,5; 3,75; 5 km; Réka 0; 0; 0; 3,75; 7,5 km;
    előny 0; 1,25; 2,5; 0; −2,5 km.
  - Hibás egyenlet 5t = 15t − 0,5 → t = 0,05 óra = 3 perc → 8:03; behelyettesítve 0,25 = 0,25 (stimmel), de
    8:03-kor Réka még otthon van (8:30-kor indul) – a szövegbe visszaírva nem jó.
  - Átlagsebesség: 120 : 60 = 2 óra, 120 : 40 = 3 óra → 240 km : 5 óra = 48 km/h (nem 50); általában
    2 · v_1 · v_2 : (v_1 + v_2), ami csak v_1 = v_2-nél egyenlő a számtani középpel.
  - Szembe: 5t + 15t = 8 → t = 0,4 óra = 24 perc → 8:24; Dani 5 · 0,4 = 2 km, Réka 15 · 0,4 = 6 km, 2 + 6 = 8.
  - Csúszkás szélsőértékek (Dani 3–7 km/h, Réka 10–25 km/h, késés 0–60 perc, 8 km-es út): pl. 7 km/h, 10 km/h,
    60 perc → az előny 7 km, utolérés 7 : 3 ≈ 2,33 órával Réka indulása után, ≈ 23,3 km-nél → nem éri utol a tóig;
    3 km/h, 10 km/h, 60 perc → 30 : 7 ≈ 1,43 óra → ≈ 9:26, ≈ 4,29 km.
  - Modell-egyszerűsítés: egyenletes sebesség, azonnali indulás és megállás (a tónál megállnak), az út egyenes. -->
