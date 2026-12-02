# Miért nem rázza meg az áram a madarat? – feszültség, soros és párhuzamos kapcsolás
tantárgy: Fizika · évfolyam: 9–10. · témakör: 9. Elektromosság a környezetünkben

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/fizika-9-10/07-madar-vezetek.md

  Kulcsvizuál: „potenciál-domborzat”. Az áramkör vezetékei ferde nézetben, a magasság = potenciál
  (a telep − pólusához képest). A telep „lift”, az ellenálláson „lejtő”. A pöttyök a megállapodás
  szerinti áramirányt mutatják (pozitív töltés, + → −); a fémben valójában az elektronok mozognak,
  ellenkező irányban. A pöttyök sebessége arányos az áramerősséggel (felgyorsítva).
  Modell: ideális telep (nincs belső ellenállás), ideális (0 Ω) vezetékek, állandó ellenállások.
  A domborzat egyenáramú modell; a hálózat váltakozó áramú – a feszültségek effektív értékek.
-->

## Közös

### Feliratok
- modell: modell
- vázlat: vázlat
- kitalált adat: kitalált adat
- potenciál tengely: potenciál (V)
- telep: telep – „lift”
- lejtő: ellenállás – „lejtő”
- fennsík: fennsík: azonos potenciál
- pöttyök: pötty = töltés (megállapodás szerinti irány)
- 20 kV címke: két vezeték között 20 kV
- ampermérő: ampermérő

### Adatok
<!-- kitalált példa: a 12 V-os telep és a 4 Ω / 8 Ω ellenállás tankönyvi mintaszám -->
- telep feszültsége: 12 V
- 1. ellenállás: 4 Ω
- 2. ellenállás: 8 Ω
<!-- A magyar középfeszültségű elosztóhálózat névleges (vonali) feszültsége 20 kV (két fázisvezető között, effektív érték). -->
- középfeszültség: 20 kV

## 1. Tippelj: mi éri a madarat?
A középfeszültségű vezeték két drótja között {középfeszültség} a feszültség. Egy veréb mégis nyugodtan üldögél az egyiken.

==Mekkora áram folyik át a madár testén?== Válassz, mielőtt továbblépsz – a 6. lépésben kiderül!

> megjegyzés: Gyűjtsd össze az osztály tippjeit, és indokoljátok meg őket!

### Feliratok
- kérdés: Mekkora áram folyik át a madáron?
- tipp nagy: Nagy – megrázza
- tipp kicsi: Kicsi, de érezhető
- tipp semmi: Szinte semmi
- tipp rögzítve: Tipped rögzítve – a 6. lépésben kiderül!
- tipp kérés: Válassz egy tippet a panelen!
- veréb: veréb

## 2. A feszültség két pont között van
Az áramkör most **domborzat**: a magasság a *potenciál*. A telep „lift”: {telep feszültsége} magasra emeli a töltéseket, az ellenálláson „lejtő” vezet le.

A ==feszültség két pont szintkülönbsége==. Egyetlen pontnak nincs „feszültsége”.

> megjegyzés: Egy fennsíkon 0 V-ot mérsz.

### Feliratok
- 1. mérőpont csúszka: 1. mérőpont helye
- 2. mérőpont csúszka: 2. mérőpont helye
- mérőpont 1: 1. pont
- mérőpont 2: 2. pont
- feszültségmérő: feszültségmérő
- tévhit pont: „Ennek a pontnak 12 V a feszültsége.”
- két pont között: A feszültség mindig két pont között van!

## 3. Ohm törvénye a lejtőn
A lejtő teljes magassága a telep feszültsége. Ha nagyobb az **ellenállás**, ugyanakkora lejtőn kevesebb töltés jut át másodpercenként.

képlet: `U = R * I`

*U* a feszültség (V), *R* az ellenállás (Ω), *I* az áramerősség (A). ==Kétszer akkora ellenállás – fele akkora áram.==

### Feliratok
- ellenállás csúszka: ellenállás (R)
- feszültség csúszka: a telep feszültsége (U)
- lejtő magassága: a lejtő magassága = U

## 4. Soros kapcsolás
Két ellenállás **egymás után**: minden töltés mindkettőn átgurul. Az áram ==mindenhol ugyanannyi== – az első ellenállás nem „fogyaszt” belőle.

A feszültség megoszlik: a nagyobb ellenálláson nagyobb a lejtő.

képlet: `R_e = R_1 + R_2`

> megjegyzés: Növeld R_1-et! Mit mutat a három ampermérő?

### Feliratok
- R1 csúszka: első ellenállás (R₁)
- R2 csúszka: második ellenállás (R₂)
- tévhit soros: „Az első ellenállás kapja a legtöbb áramot.”
- mindhárom ugyanannyi: Mindhárom ampermérő ugyanannyit mutat!
- részfeszültség: a lejtők összege = a telep

## 5. Párhuzamos kapcsolás
Két **külön ösvény** vezet le. Mindkét lejtő ugyanolyan magas: ==a feszültség ugyanannyi==, az áram megoszlik. Minden új ág új utat nyit: az eredő ellenállás *kisebb* a legkisebbnél is.

képlet: `1/R_e = 1/R_1 + 1/R_2`

### Feliratok
- kapcsoló gomb: Soros ↔ párhuzamos
- soros felirat: soros kapcsolás
- párhuzamos felirat: párhuzamos kapcsolás
- tévhit párhuzamos: „Több fogyasztó – nagyobb ellenállás.”
- eredő kisebb: Az eredő a legkisebbnél is kisebb!
- teljes áram: teljes áram

## 6. A madár a fennsíkon
A madár két lába ugyanazon a vezetéken áll, közöttük {lábtávolság} drót van. Ennek ellenállása parányi, így a lábak között ==csak kb. {lábak közti feszültség}==.

A madár teste párhuzamosan kapcsolódik ezzel a drótdarabbal: rajta szinte semmi áram nem folyik.

> megjegyzés: Húzd a madarat! Mi lenne, ha két vezetéket érne egyszerre?

### Feliratok
- húzd a madarat: húzd a madarat!
- áram csúszka: áramerősség a vezetékben
- két vezeték gomb: Két vezetéket ér / egyet
- lábak között: a lábak között
- drótdarab: 5 cm drót
- drótdarab ellenállása: a drótdarab ellenállása
- madáron átfolyó: a madáron átfolyó áram
- felnagyítva: a fennsík 5 cm-en (felnagyítva)
- veszély két vezeték: Két vezeték: két különböző fennsík!
- tipp eredmény: A tipped:
- helyes: helyes
- nem egészen: nem egészen

### Adatok
<!-- Alumínium(-acél) sodronyvezeték, 240 mm² körüli keresztmetszet: kb. 0,12 Ω/km (gyártói katalógusok, 20 °C).
     Ellenőrzés: R = 0,12 Ω/km · 0,05 m = 6 µΩ; ΔU = 100 A · 6 µΩ = 0,6 mV (Python, 2026-12-02). -->
- vezeték ellenállása kilométerenként: 0,12 Ω/km
- vezeték árama: 100 A
- lábtávolság: 5 cm
- lábak közti feszültség: 0,6 mV
<!-- becslés, alsó határ: emberi test kéztől kézig nagy feszültségnél kb. 1000 Ω (IEC 60479-1); a madár száraz,
     pikkelyes lába ennél jóval nagyobb ellenállású. Az ebből számolt áram tehát felső becslés. -->
- madár ellenállása: kb. 1000 Ω

## 7. A létra: le a völgybe
A létrán álló ember keze a vezetéken, lába a földön lenne: teste a **fennsík és a völgy** közé kerülne. Ott ==kb. {fázisfeszültség}== a különbség – ez életveszély.

> megjegyzés: Leszakadt vezetékhez, vasúti felsővezetékhez ({vasúti felsővezeték}) ne közelíts: érintés nélkül is átüthet! Hívd a 112-t. Ne próbáld ki!

### Feliratok
- föld: föld: 0 V
- vezeték szint: vezeték
- ember: ember a létrán
- madár itt: madár: két láb egy szinten
- ne közelíts: Ne közelíts – hívd a 112-t!
- ha hozzáérne: ha hozzáérne
- váltakozó: a hálózat váltakozó áramú – ez egyenáramú kép

### Adatok
<!-- 20 kV-os háromfázisú hálózat fázis–föld feszültsége: 20 kV / √3 ≈ 11,5 kV (effektív érték). -->
- fázisfeszültség: 11,5 kV
<!-- A MÁV villamosított vonalain 25 kV, 50 Hz a felsővezeték feszültsége. -->
- vasúti felsővezeték: 25 kV

## 8. Az izzó bekapcsoláskor
Az ellenállás **függ a hőmérséklettől**. A hideg wolframszál ellenállása a felizzott szálénak csak kb. 1/10–1/15 része.

Bekapcsoláskor ezért ==rövid áramlökés== jön; a szál felizzik, az ellenállása nő, és az áram beáll.

> megjegyzés: Ezért megy tönkre az izzó gyakran épp bekapcsoláskor.

### Feliratok
- bekapcsolás gomb: Kapcsold be!
- tengely t: t (ms)
- tengely I: I (A)
- áramlökés: bekapcsolási áramlökés
- üzemi áram: üzemi áram
- hideg szál: hideg szál
- izzó szál: izzó szál
- lassítva: 10× lassítva

### Adatok
<!-- Hagyományos 60 W-os, 230 V-os izzó: meleg ellenállás R = U² / P ≈ 882 Ω, üzemi áram ≈ 0,26 A. -->
- hálózati feszültség: 230 V
- izzó teljesítménye: 60 W
<!-- A wolfram fajlagos ellenállása 20 °C és kb. 2500 °C között 12–15-szörösére nő (CRC Handbook). A modell a tartomány közepét (12,5) használja. -->
- meleg és hideg ellenállás aránya: 10–15
<!-- modell: R(t) = R_meleg − (R_meleg − R_hideg) · e^(−t/τ); τ becslés (a 60 W-os szál kb. 0,1 s alatt izzik fel). -->
- felizzás időállandója: kb. 0,03 s

## 9. Összefoglalás
- A feszültség **két pont** potenciáljának különbsége.
- Soros kapcsolás: az áram mindenhol ugyanannyi, a feszültség megoszlik.
- Párhuzamos kapcsolás: a feszültség ugyanannyi, az áram megoszlik; ==az eredő ellenállás kisebb==.
- A madár lábai egy szinten vannak; a vezeték és a föld között nagy a feszültség.

> megjegyzés: Hogyan világít három sorba kötött 4,5 V-os izzó 4,5 V-on?

### Feliratok
- össz feszültség: A feszültség két pont között van
- össz soros: Soros: I azonos, U megoszlik
- össz párhuzamos: Párhuzamos: U azonos, I megoszlik
- össz madár: Madár: ΔU ≈ 0 · létra: életveszély
- tanulság: Nem a „magas feszültség” ráz meg, hanem a különbség.

<!-- Fizikai ellenőrzés (2026-12-02, Python + a lecke L.checks() önellenőrzése):
  - Soros: R_e = 4 + 8 = 12 Ω, I = 12 V / 12 Ω = 1 A, U_1 = 4 V, U_2 = 8 V (összeg 12 V).
  - Párhuzamos: I_1 = 12 / 4 = 3 A, I_2 = 12 / 8 = 1,5 A, I = 4,5 A, R_e = 4 · 8 / 12 ≈ 2,67 Ω.
  - Madár: R = 0,12 Ω/km · 0,05 m = 6 · 10^−6 Ω, ΔU = 100 A · 6 µΩ = 0,6 mV; I_madár ≤ 0,6 mV / 1000 Ω = 0,6 µA.
  - Fázisfeszültség: 20 kV / √3 = 11,55 kV ≈ 11,5 kV.
  - Izzó: R_meleg = 230² / 60 = 881,7 Ω; I_üzemi = 60 / 230 = 0,261 A; R_hideg = 881,7 / 12,5 = 70,5 Ω; I_0 = 3,26 A.
  Források: MSZ EN 50160 / MAVIR (20 kV középfeszültség), MÁV (25 kV, 50 Hz), CRC Handbook (wolfram fajlagos ellenállása),
  IEC 60479-1 (testellenállás nagyságrendje).
-->

<!-- Szakmai ellenőrzés: érintésvédelem – villamos biztonsági szakember vagy fizikatanár (lektor), dátum: –, a 7. lépés
  biztonsági üzenete (leszakadt vezeték, vasúti felsővezeték, 112) és a madár ellenállásának becslése (még nincs lektorálva) -->
