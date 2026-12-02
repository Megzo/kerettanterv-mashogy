# Pilot: Matematika 7–8. – gyártási metrikák

A sorozat 2026-12-02-én indult, a heti keret resetje előtti maradékból.

- **Körülmények:** egyszerre legfeljebb 3 al-ügynök. A tervet (`terv.md`) egy tervező al-ügynök
  írta, a koordinátor hagyta jóvá; a leckék a terv briefjei alapján, egyenként commitolva készülnek.
- **Token:** az al-ügynök naplójából (kimenet, cache-írás, cache-olvasás); a koordináló fő
  munkamenet nincs benne.

## Al-ügynökök

| # | Feladat | Időtartam | Token (al-ügynök) | Eredmény |
|---|---|---|---|---|
| T1 | Leckesor terve (terv.md) + szerződés 22. fejezet | 9 p 5 mp | kimenet 53 894; cache-írás 152 704; cache-olvasás 2 139 201 | 14 lecke, 2 új modul (MatTiles, MatEdeny) |
| T2 | 06-gondoltam-egy-szamot (+ MatTiles modul) | 39 p 29 mp | kimenet 162 623; cache-írás 788 908; cache-olvasás 16 383 491 | kész: 10 lépés, QA hibátlan (ugrópróbával); MatBalance bájtra azonosan |
| T3 | 03-fogaskerekek | 40 p 56 mp | kimenet 138 714; cache-írás 886 219; cache-olvasás 17 737 315 | kész: 9 lépés, QA hibátlan (84 ellenőrzés, --states --det); MatVenn bájtra azonosan |
| T4 | 08-grafikon-vaza (+ MatEdeny modul) | 41 p 37 mp | kimenet 174 968; cache-írás 475 280; cache-olvasás 10 492 398 | kész: 9 lépés, QA hibátlan (53 ellenőrzés, --states); MatPlot bájtra azonosan |
| T5 | 01-tizedes-tortek | 29 p 24 mp | kimenet 128 674; cache-írás 333 278; cache-olvasás 12 159 026 | kész: 8 lépés, QA hibátlan (--states, --det, ugrópróba); MatLine, MatVenn bájtra azonosan |
| T6 | 02-kerek-asztal | 29 p 42 mp | kimenet 123 585; cache-írás 518 688; cache-olvasás 15 474 255 | kész: 9 lépés, QA hibátlan (--states --det, ugrópróba); MatGraf, MatLogic bájtra azonosan |
| T7 | 12-hasab-terfogat | 32 p 37 mp | kimenet 136 874; cache-írás 606 341; cache-olvasás 7 520 607 | kész: 10 lépés, QA hibátlan (--states, ugrópróba); Mat3D bájtra azonosan |
| T8 | 04-negyzetgyok | 31 p 18 mp | kimenet 129 675; cache-írás 427 430; cache-olvasás 12 590 822 | kész: 9 lépés, QA hibátlan (--states); MatGeo bájtra azonosan |
| T9 | 05-szazalek-penzugy | 36 p 29 mp | kimenet 122 289; cache-írás 332 757; cache-olvasás 16 688 515 | kész: 9 lépés, QA hibátlan (--states --det, ugrópróba); MatPlot, MatChart, MatFrac bájtra azonosan |
| T10 | 07-mozgasos-feladat | 40 p 47 mp | kimenet 143 927; cache-írás 412 320; cache-olvasás 14 729 518 | kész: 9 lépés, QA hibátlan (vissza- és ugrópróba); MatPlot, MatFrac bájtra azonosan |
| T11 | 10-pitagorasz-kor | 43 p 23 mp | kimenet 143 875; cache-írás 580 443; cache-olvasás 13 094 532 | kész: 9 lépés, QA hibátlan (--states --det); MatGeo bájtra azonosan |
| T12 | 09-negyszogek | 51 p 2 mp | kimenet 151 082; cache-írás 489 420; cache-olvasás 17 091 635 | kész: 9 lépés, QA hibátlan (--states --det); MatGeo, MatDarab bájtra azonosan; a családdiagram saját kód (a MatVenn csak 2–3 kört tud) |
| T13 | 13-diagramok | 32 p 5 mp | kimenet 126 562; cache-írás 404 288; cache-olvasás 15 113 351 | kész: 9 lépés, QA hibátlan (--states --det); MatChart, MatPlot bájtra azonosan |
| T14 | 11-kozeppontos-tukrozes | 52 p 11 mp | kimenet 138 797; cache-írás 635 580; cache-olvasás 18 445 445 | kész: 9 lépés, QA hibátlan (--states --det, ugrópróba); MatGeo, MatSzerk, MatCon, MatTrans bájtra azonosan |
| T15 | 14-cinkelt-kocka | 40 p 10 mp | kimenet 138 061; cache-írás 547 423; cache-olvasás 21 092 739 | kész: 9 lépés, QA hibátlan (--states --det); MatRand, MatChart bájtra azonosan |

## Összesítés

- 15 al-ügynök (1 terv, 14 lecke); a reset előtt legfeljebb 3, utána legfeljebb 5 párhuzamosan.
- Kimeneti tokenek összesen: **2 013 600**; al-ügynök-munkaidő: **9,2 óra**; falióra a terv indításától az utolsó commitig kb. 2,5 óra.
- Egy lecke átlagosan: **~39 perc**, **~140 ezer** kimeneti token.
- Minden lecke a meglévő matekmodulokat bájtra azonosan vette át, javítás nélkül; két új modul született (MatTiles – 06, MatEdeny – 08).
- **A tervben (koordinátori brief) talált hibák**, amelyeket az ügynökök kijavítottak: a 10-esben fordított relációk (hegyes-/tompaszög) és egy sehol nem illő tévhit (c = a + b − 1); a 05-ösben sósvíz dl-ben tömegszázalékhoz; a 11-esben ellentmondó kezdőjátékos; a 04-ben a csúszka tartománya; a 02-ben kézfogás tiltva és kérve. A tanári review-nak ezeket érdemes elsőként látnia.

## Leckék

| Lecke | Lépés | Gyártás | QA | Kézi ellenőrzés | Review-pontok |
|---|---|---|---|---|---|
| 06-gondoltam-egy-szamot | 10 | 39 perc, kimenet ~163 ezer | 0 JS-hiba, 0 túlcsordulás | a 7. lépés („Építs bűvészgépet!”) képe átnézve: x+5 → ·2 → −x → −x = 10, három próbával | a panel számszavai a példákhoz kötöttek; a 3. lépés 4,5 mp után magától felfed; a gombfeliratokon kötőjel áll mínuszjel helyett („- x”) |
| 03-fogaskerekek | 9 | 41 perc, kimenet ~139 ezer | 0 JS-hiba, 0 túlcsordulás | számok utánaszámolva (12 és 18 fog → 36, 3 és 2 fordulat; 360 = 2³ · 3² · 5; lnko(360; 84) = 12, lkkt = 2520; 84/126 → lnko 42; 25 prím 100-ig); az 5. lépés (Venn-ábra) képe átnézve | a fogak egyszerűsített trapézok; a panel számai fixek, a csúszkák csak a vásznat változtatják; 512/512-nél zsúfolt a Venn; a 8. lépésben nincs interakció; faktorfa helyett létramódszer (a fa az 5–6-ban már szerepel) |
| 08-grafikon-vaza | 9 | 42 perc, kimenet ~175 ezer | 0 JS-hiba, 0 túlcsordulás | a 4. lépés („Tippelj előbb!”) képe átnézve: gömbhasú váza, a helyes B grafikon alul gyors, középen lassú, a nyakban újra gyors emelkedést mutat | a leengedés állandó ütemű szivattyúként modellezett; a C opció kitalált görbe; az 1. lépés szabálya csak a 2. lépésben látszik; a pöttyök billentyűzettel csak a csúszkán át mozgathatók; az 1. lépés részben ismétli a 9–10/07 függvénygépét |
| 01-tizedes-tortek | 8 | 29 perc, kimenet ~129 ezer | 0 JS-hiba, 0 túlcsordulás | a 3. lépés (maradékóra) képe átnézve; az 1/7 maradékai (1, 3, 2, 6, 4, 5) és a szakaszhosszak (1/3: 1, 1/11: 2, 1/13: 6, 1/17: 16, 1/19: 18) utánaszámolva | a „már volt” pillanat két kattintást kér; az összefoglalóban ✗ jelöli a „nem véges”-t; a külső halmaz „a számegyenes pontjai” (ℝ nincs a 7–8-as tantervben); intervallum-adattípus hiányzik a szerződésből |
| 02-kerek-asztal | 9 | 30 perc, kimenet ~124 ezer | 0 JS-hiba, 0 túlcsordulás | számok utánaszámolva: padon 4! = 24, kerek asztalnál (n − 1)!: 2/6/24/120; golyók 2+2 → 6, 3+2 → 10; rácsutak 20 és 35 | a tükörképes ültetés különbözőnek számít (a panel kimondja); a nevek kézzel szerepelnek a panelszövegben; a 3. lépés forgatása 5 főnél menet közben zsúfolt; a brief ellentmondása (kézfogás) miatt kézfogásos feladat nincs |
| 12-hasab-terfogat | 10 | 33 perc, kimenet ~137 ezer | 0 JS-hiba, 0 túlcsordulás | a 7. lépés (gúla → hasáb háromszori áttöltése, 12 l → 36 l) képe átnézve; a „mérés” bélyeg jelzi, hogy itt nem bizonyítás van | 10 lépés a 8–9 helyett; a gúla térfogata a tervben nem tananyag, kitekintésként, méréssel szerepel; a doboz- és kártyapakli-adatok kitaláltak; a Föld tökéletes gömbként |
| 04-negyzetgyok | 9 | 31 perc, kimenet ~130 ezer | 0 JS-hiba, 0 túlcsordulás | az 5. lépés (tévhit: √50 ≠ 25; 49 < 50 < 64 → 7 < √50 < 8, √50 ≈ 7,07) képe átnézve; 3600 = 2⁴ · 3² · 5² | a 7,07 számológépes érték; a 3. lépés (L-rétegek, 2n − 1) átfed az 5–6/12-vel; a 8. lépésben kicsik az egyesek kockái; a brief „szám ≤ 1000” és 3600-as példája ellentmondott (csúszka 2–3600) |
| 05-szazalek-penzugy | 9 | 36 perc, kimenet ~122 ezer | 0 JS-hiba, 0 túlcsordulás | a 8. lépés (2 % → 3 %: +1 százalékpont, de +50 %; 100 000 Ft után 2000 helyett 3000 Ft) képe átnézve; a 7. lépés (a keverék nem az átlag) szövege átolvasva | díjfogalmak, „egyszerű kamat = kivett kamat”, adó és díjak nélkül, kitalált bank; a brief sósvize dl-ben hibás volt (tömegszázalékhoz g kell: 200 g + 300 g); a mono fontban a mínuszjel kötőjelnek látszik |
| 07-mozgasos-feladat | 9 | 41 perc, kimenet ~144 ezer | 0 JS-hiba, 0 túlcsordulás | számok utánaszámolva: Dani 5 km/h, Réka 15 km/h, 30 perc késéssel → előny 2,5 km, 5t = 15(t − 0,5) → t = 0,75 h; oda 60, vissza 40 km/h → átlag 48 km/h (nem 50); szembe 5t + 15t = 8 | a találkozáskor a figurák fedik egymást; a 7. lépés panelje fixen „48 km/h”, a csúszkával eltérhet; az összefoglaló képletei bizonyítás nélküli általánosítások; a brief 6 km-es útja helyett 8 km |
| 10-pitagorasz-kor | 9 | 43 perc, kimenet ~144 ezer | 0 JS-hiba, 0 túlcsordulás | a 4. lépés (hegyes / derék / tompa szög: 13 + 16 > 13, 9 + 16 = 25, 18 + 16 < 58) képe átnézve és utánaszámolva; a kötélhúzók története hagyományként jelölve | a 4. lépés sávmagasságai; √0,99 ≈ 0,99 kerekítés; átfedés a 9–10/09-cel; **a brief hibás volt**: a 4. lépés relációi fordítva, a „c = a + b − 1” tévhit helyett „c = b + 1” (ellenpélda 8–15–17) |
| 09-negyszogek | 9 | 51 perc, kimenet ~151 ezer | 0 JS-hiba, 0 túlcsordulás | a 3. lépés (családdiagram: négyzet = rombusz ∩ téglalap, rombusz = paralelogramma ∩ deltoid, téglalap = paralelogramma ∩ húrtrapéz) képe átnézve | **lektor**: bővítő definíciók (trapéz: legalább egy párhuzamos oldalpár; a deltoid lehet konkáv; a téglalap húrtrapéz) – tankönyvenként eltér, a panel jelzi; a paralelogramma és a trapéz kerete egy élen osztozik |
| 13-diagramok | 9 | 32 perc, kimenet ~127 ezer | 0 JS-hiba, 0 túlcsordulás | a 7. lépés (cipőméret–olvasási sebesség: együtt nő, de a harmadik tényező, az életkor okozza; „kitalált adat” bélyeggel) képe átnézve | a panel számai fixek a pöttyök húzásakor; az ok-okozati ábra egyszerűsítés; a pontdiagram tengelye 140-nél kezdődik; „pontdiagram” kétértelmű (szórás- vagy pöttydiagram), az .md jelzi |
| 11-kozeppontos-tukrozes | 9 | 52 perc, kimenet ~139 ezer | 0 JS-hiba, 0 túlcsordulás | a 9. lépés (pohárjáték, 23 hely) képe átnézve: a tábla középpontosan szimmetrikus; az ügynök teljes kereséssel ellenőrizte, hogy a tükörválasz mindig szabályos | a „lámpa és árnyék” mint egypontos nagyítás; **a brief hibás volt**: „Te kezdesz… a gép mindig nyer” ellentmondott a középre tett első lépésnek – az 1. lépésben a gép kezd |
| 14-cinkelt-kocka | 9 | 40 perc, kimenet ~138 ezer | 0 JS-hiba, 0 túlcsordulás | számok utánaszámolva: 12 oldalú kocka 5 prím, 6 összetett (az 1 egyik sem); 5/20 = 0,25 > 8/50 = 0,16; 10 000 : 6 nem egész, így pontosan 1/6 nem jöhet ki | a bemutatók magjait úgy választották, hogy a leírt eredmény jöjjön ki (az .md felsorolja); a „Nem hiszem!” játékszabályai a tanárra vannak bízva |
