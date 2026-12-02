# Miért nem esik le az űrállomás? – tömegvonzás, körsebesség, súlytalanság
tantárgy: Fizika · évfolyam: 9–10. · témakör: 15. A Világegyetem megismerése

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/fizika-9-10/12-newton-agyuja.md

  A modell:
  - A pályákat a lecke Newton gravitációs törvényéből számolja (a = −GM · r / r³), rögzített
    2 s-os lépésű Velocity-Verlet-integrálással, a lépésbe lépéskor / lövéskor előre táblázatba.
    Csak a Föld vonzása hat: nincs légellenállás, a Föld nem forog, a Nap és a Hold vonzását
    nem számoljuk.
  - Newton hegye (vázlat): az ágyú a Föld középpontjától R = 6371 km-re van (a körsebesség
    képlete ehhez tartozik), a felszínt a rajzon és a földet érés vizsgálatában 8 %-kal
    lejjebb vesszük, hogy a hegy látható legyen. Ezért a „földet ér … km-re” távolságok a
    gondolatkísérlethez tartoznak, nem egy valódi hegyre. Az ISS-es (5.) és az 1. lépés rajza
    méretarányos (hegy nélkül).
  - Az idő a pályás jeleneteken gyorsítva fut (a gyorsítás mértékét a vászon kiírja).
-->

## Közös

### Feliratok
- modell bélyeg: modell: csak a Föld vonzása, nincs légellenállás
- vázlat bélyeg: vázlat: a hegy nem méretarányos
- gyorsítva: gyorsítva #×
- sebesség csúszka: Kezdősebesség
- tűz gomb: Tűz!
- törlés gomb: Pályák törlése
- lövések cím: Lövések
- földet ér: földet ér # km-re
- körpálya: körpálya, egy kör # alatt
- ellipszis: ellipszis, egy kör # alatt
- elszökik: elszökik, nem tér vissza
- repül: repül…
- perc: perc
- óra: óra
- nap: nap
- Föld: Föld
- ISS: ISS
- gravitációs gyorsulás: g

### Adatok
- Föld GM: 398 600 km³/s²
- Föld sugara: 6371 km
- első kozmikus sebesség: 7,9 km/s
- második kozmikus sebesség: 11,2 km/s
- felszíni gravitációs gyorsulás: 9,8 m/s²
- ISS pályamagassága: kb. 420 km
- kezdősebesség: 6 km/s

## 1. Tippelj: van gravitáció az űrállomáson?
Az ISS {ISS pályamagassága} magasan kering – a rajz méretarányos! Az űrhajósok odafent lebegnek.

Mit gondolsz: a felszíni gravitáció **hány százaléka** hat rájuk? ==Tippelj előbb==, aztán kattints a „Mutasd!” gombra.

> megjegyzés: Szavaztasd meg az osztályt: 0 %, 50 % vagy 90 %?

### Feliratok
- tipp kérdés: A felszíni gravitáció hány %-a hat az ISS-en?
- tipp 0: 0 %
- tipp 50: 50 %
- tipp 90: 90 %
- mutasd gomb: Mutasd!
- tipped: a tipped
- valóság: valóság: ≈ #
- tipp várakozás: tippelj a gombokkal!
- méretarányos bélyeg: méretarányos (az ISS jele nem)
- magasság felirat: #
- felszínen: a felszínen
- az ISS-en: az ISS-en

### Adatok
- ISS gravitáció aránya: 88 %

## 2. Tömegvonzás
Newton felismerte: ==bármely két test vonzza egymást==. Az erő a tömegekkel nő, a távolság négyzetével csökken:

képlet: F = γ · m_1 · m_2 / r^2

Itt `γ` a gravitációs állandó, `m_1` és `m_2` a tömegek, `r` a középpontjaik távolsága. Kétszer messzebb negyed akkora az erő. Húzd a testet!

> megjegyzés: Két diák között is hat – csak parányi.

### Feliratok
- távolság csúszka: Távolság a Föld középpontjától
- távolság sor: távolság: # Föld-sugár
- gyorsulás sor: gravitációs gyorsulás ≈ #
- arány sor: a felszíni érték #-a
- tengely r: r (Föld-sugár)
- diákok: Két # kg-os diák # távolságban:
- diák képlet: F = γ · m_1 · m_2 / r^2
- porszem: ennyi egy # tömegű porszem súlya

### Adatok
- gravitációs állandó: 6,674 · 10^−11 N·m²/kg²
- diák tömege: 60 kg
- diákok távolsága: 1 m

## 3. Newton ágyúja
Gondolatkísérlet: egy nagyon magas hegy csúcsán ágyú lő vízszintesen. Minél gyorsabb a golyó, ==annál messzebb ér földet==.

De a Föld felszíne görbül! A gyors golyó alól a felszín „elgörbül”, így tovább esik, mire földet ér. Állítsd be a sebességet, és tűz!

> megjegyzés: Modell: nincs légellenállás, a hegy nem méretarányos.

### Adatok
- ágyú bemutató sebességei: 3; 5; 7 km/s

## 4. Körsebesség: 7,9 km/s
{első kozmikus sebesség} sebességnél a golyó ==körbeér, és sosem ér földet==. A gravitáció épp a körpályához szükséges centripetális gyorsulást adja: `g = v^2 / R`. Ebből:

képlet: v_1 = √(g · R)

`g` ≈ {felszíni gravitációs gyorsulás}, `R` = {Föld sugara}. Egy kör {körpálya ideje}.

> megjegyzés: Ez az első kozmikus sebesség.

### Feliratok
- sebesség nyíl: v
- gyorsulás nyíl: a
- kör sebesség sor: sebesség: #
- kör centripetális sor: centripetális gyorsulás: #
- kör gravitációs sor: gravitációs gyorsulás: #
- egyenlő: a kettő egyenlő!
- nem egyenlő: nem egyenlők: ez nem körpálya

### Adatok
- körpálya ideje: 84 perc

## 5. Az ISS: 93 perc alatt körbe
Az űrállomás {ISS pályamagassága} magasan, {ISS sebessége} sebességgel kering. Odafent a gravitáció kicsit gyengébb, ezért ==kisebb sebesség is elég== a körpályához.

Egy kör kb. {ISS keringési ideje}: az űrhajósok naponta kb. 16-szor látják felkelni a Napot.

> megjegyzés: A rajz méretarányos: a pálya szinte súrolja a felszínt.

### Feliratok
- ISS magasság sor: magasság: #
- ISS sebesség sor: sebesség: #
- ISS idő sor: egy kör: #
- ISS napi sor: naponta ≈ # kör
- ISS pálya: az ISS pályája
- méretarányos: méretarányos rajz

### Adatok
- ISS sebessége: 7,66 km/s
- ISS keringési ideje: 93 perc

## 6. Súlytalanság: mégis van gravitáció!
Tévhit: az űrállomáson ==nincs gravitáció==. Pedig a felszíni {ISS gravitáció aránya}-a hat ott!

Az állomás, az űrhajós és a mérleg **együtt esik** a Föld felé – közben el is suhan mellette. Ezért a mérleg nem nyomja az űrhajóst: a **súlya** nulla, a **tömege** nem változik.

> megjegyzés: Kapcsolj át: mit mutat a mérleg a szabadon eső liftben?

### Feliratok
- álló lift gomb: Álló lift
- eső lift gomb: Szabadon eső lift
- űrállomás gomb: Űrállomás
- álló lift cím: Álló lift a Földön
- eső lift cím: Szabadon eső lift
- űrállomás cím: Az űrállomáson
- tömeg sor: tömeg: #
- gravitációs erő sor: gravitációs erő: #
- nyomóerő sor: a mérleg nyomóereje (súly): #
- eredő sor: eredő erő: #
- mérleg mutatja: a mérleg mutatja:
- magyarázat álló: a mérleg megtartja: a súly = a gravitációs erő
- magyarázat eső: együtt esnek: a mérleg nem nyomja
- magyarázat űr: együtt esnek a Föld felé, a mérleg nem nyomja
- Föld felé: a Föld felé
- nyíl gravitációs: gravitáció
- nyíl mérleg: mérleg
- nyíl eredő: eredő
- lefelé: lefelé

### Adatok
- űrhajós tömege: 60 kg

## 7. Ellipszispálya
Ha a golyó gyorsabb a körsebességnél, ==ellipszispályán== kering: eltávolodik, közben lelassul, majd visszazuhan, és a hegynél újra a leggyorsabb.

Így keringenek a bolygók a Nap körül, az üstökösök pedig nagyon elnyúlt ellipszisen (Kepler törvényei).

> megjegyzés: Figyeld a sebességnyilat: hol a leglassabb a golyó?

### Feliratok
- pillanatnyi sebesség: sebesség most: #
- pillanatnyi magasság: magasság: #

### Adatok
- ellipszis bemutató sebességei: 9; 10 km/s

## 8. Szökési sebesség
{második kozmikus sebesség} sebességnél a golyó ==soha nem tér vissza==: elszökik a Föld vonzása elől. Ez a második kozmikus sebesség:

képlet: v_2 = √2 · v_1

Kicsit lassabban is messzire jut, de napok múlva visszaér. Így indulnak a bolygóközi szondák.

> megjegyzés: Modell: a Nap és a Hold vonzását itt nem számoljuk.

### Feliratok
- szökési sor: második kozmikus sebesség: #

### Adatok
- szökés bemutató sebességei: 11; 11,2; 12 km/s

## 9. Összefoglalás
- Bármely két test vonzza egymást: `F = γ · m_1 · m_2 / r^2`.
- A keringő test ==folyamatosan esik==, csak a felszín „elgörbül” alóla.
- {első kozmikus sebesség}: körpálya; e fölött ellipszis; {második kozmikus sebesség}: elszökik.
- Súlytalanságban a **súly** nulla, a **tömeg** nem.

### Feliratok
- össz 1 cím: Mindenhol hat a gravitáció
- össz 1: F = γ · m_1 · m_2 / r^2
- össz 2 cím: Keringés = folyamatos esés
- össz 2: a felszín „elgörbül” a test alól
- össz 3 cím: Súlytalanság
- össz 3: a súly nulla, a tömeg ugyanannyi
- sebesség tengely: kezdősebesség (km/s)
- sáv visszaesik: visszaesik
- sáv kör: kör
- sáv ellipszis: ellipszis
- sáv szökik: elszökik

<!-- Fizikai ellenőrzés (2026-12-02, Python + a lecke L.checks() önellenőrzése):
  GM_Föld = 3,986 004 · 10^14 m³/s² (IERS/WGS 84), R_Föld = 6371 km (közepes sugár), γ = 6,674 · 10^−11 N·m²/kg² (CODATA 2018).
  v_1 = √(GM/R) = 7909,8 m/s ≈ 7,9 km/s; √(9,81 · 6 371 000) = 7905,7 m/s ≈ 7,9 km/s.
  g_0 = GM/R² = 9,82 m/s². T_kör = 2π · √(R³/GM) = 84,3 perc.
  v_2 = √(2GM/R) = 11 186 m/s ≈ 11,2 km/s (= √2 · v_1).
  ISS, h = 420 km: r = 6791 km, v = √(GM/r) = 7661 m/s ≈ 7,66 km/s, T = 92,8 perc, g = 8,64 m/s²,
  (R/r)² = 0,880 ≈ 88 %; naponta 1440 / 92,8 ≈ 15,5 kör. (A pályamagasság a pályaemelések miatt
  változik, kb. 410–420 km; javítva 2026-12-02 a korábbi 400 km-ről.)
  Két 60 kg-os diák 1 m-re: F = 6,674 · 10^−11 · 3600 = 2,40 · 10^−7 N, ez 24 µg ≈ 0,024 mg tömeg súlya.
  60 kg-os űrhajós: a felszínen 589 N, az ISS magasságában 519 N gravitációs erő.
  Ellipszis R-ről indítva: 9 km/s → legtávolabb 1,84 R, T = 2,37 óra; 10 km/s → 3,98 R, 5,5 óra; 11 km/s → a = 15,2 R, T = 3,5 nap.
  A lecke futás közben ellenőrzi: v_1, v_2, g_0, ISS-adatok és a 84 perc egyezik a GM-ből és R-ből számolttal;
  a 7,9 km/s-os pálya sugara egy kör után ≤ 0,5 %-kal tér el. -->
