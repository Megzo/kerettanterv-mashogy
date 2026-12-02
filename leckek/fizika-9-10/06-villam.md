# Hová csap a villám, és miért véd az autó? – töltés, Coulomb-törvény, mező
tantárgy: Fizika · évfolyam: 9–10. · témakör: 8. Szikrák, villámok

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/fizika-9-10/06-villam.md
  Jelölés: Q_1 → Q alsó indexben 1; r^2 → r a négyzeten.

  Modellek a leckében:
  - 3–4. lépés: pontszerű töltések, a Coulomb-törvény pontos értékével számolva (SI).
    A 4. lépés erővonalait a program numerikusan követi (rögzített lépésközzel); a vonalak száma
    töltésegységenként rögzített. A próbatöltés „sűrű olajban” halad (sebessége ∝ térerősség) – modell.
  - 5. lépés: a megosztás vázlat; a két erő aránya a dipólus két végének távolságából számolt (1/r²).
  - 6–7. lépés: síkmetszeti (2D) modell. A vezető felületén a töltéseket a program úgy számolja ki,
    hogy a vezető felszíne ekvipotenciális legyen (alapmegoldások módszere); a 6. lépésben a vezető
    semleges (szigetelt), a 7. lépésben a ház földelt (a föld tükörtöltésekkel). A kiírt „× N”
    erősödés ebből a modellből jön, valódi villámhárítónál más (a csúcs sugarától függ).
  - Az elemi töltés (1,602 · 10^−19 C, SI-ben pontos érték) a kódban rögzített; ebből a lecke
    ellenőrzi az „elektronok 1 µC-ban” adatot (normálalakot a build adatként nem ért).
-->

## Közös

### Feliratok
- modell: modell
- vázlat: vázlat
- pozitív: pozitív
- negatív: negatív

### Adatok
- Coulomb-állandó: 8,99 milliárd N·m²/C²
<!-- k = 1 / (4π · ε_0) = 8,9876 · 10^9 N·m²/C² (CODATA 2018) -->

## 1. Tippelj előbb!
Két apró fémgömböt feltöltünk egyenként {töltés 1} töltéssel, és {távolság} távolságra tesszük őket. Taszítják egymást.

==Mekkora erővel?== Akkorával, mint egy gemkapocs, egy alma vagy egy zsák krumpli súlya? Tippelj a gombokkal, csak utána mutatjuk meg!

> megjegyzés: A µ (mikro) milliomodrészt jelent: 1 µC = 0,000 001 C.

### Feliratok
- kérdés: Mekkora erővel taszítják egymást?
- tippelj: Tippelj a panel gombjaival!
- gemkapocs: gemkapocs
- alma: alma
- zsák: zsák krumpli
- súlya: súlya
- a tipped: a tipped
- eredmény: a Coulomb-törvény szerint
- összevetés: ennyi egy # g-os alma súlya
- meglepő: Egy alma súlya – két apró gömb töltésétől!

### Adatok
- töltés 1: 1 µC
- töltés 2: 1 µC
- távolság: 10 cm
- várt erő: 0,9 N
- gemkapocs tömege: 1 g
- alma tömege: 100 g
- zsák tömege: 10 kg
- nehézségi gyorsulás: 9,81 m/s²

## 2. Dörzsöléskor elektronok vándorolnak
Honnan lesz a töltés? Dörzsöléskor ==elektronok kerülnek át== a gyapjúról a lufira. A lufi negatív, a gyapjú ugyanannyira pozitív lesz: az összeg nulla marad. Ez a **töltésmegmaradás**.

Az 1 µC sem kevés: {elektronok 1 µC-ban} elektron többlete.

> megjegyzés: Ha megérinted, a töltés nem tűnik el: szétterül rajtad és a földön.

### Feliratok
- gyapjú: gyapjú
- lufi: gumilufi
- dörzsöld gomb: Dörzsöld!
- egy pötty: 1 pötty = 1 elektron (vázlat)
- elektronhiány: elektronhiány: +
- elektrontöbblet: elektrontöbblet: −
- összesen: együtt
- elektron jel: elektron

### Adatok
- elektronok 1 µC-ban: 6,24 billió
<!-- 1 µC / 1,602 · 10^−19 C ≈ 6,24 · 10^12 = 6,24 billió (magyar billió = 10^12) -->

## 3. Coulomb törvénye
Két pontszerű töltés között ható erő:

képlet: `F = k * Q_1 * Q_2 / r^2`

Itt Q_1, Q_2 a töltések, *r* a távolságuk, *k* ≈ {Coulomb-állandó}. Húzd a csúszkát: ==fele távolság, négyszeres erő!== Az egynemű töltések taszítják, az ellentétesek vonzzák egymást.

### Feliratok
- távolság csúszka: távolság (r)
- Q2 csúszka: a második töltés
- taszítás: taszítás
- vonzás: vonzás
- nincs erő: nincs erő
- tengely r: r (cm)
- tengely F: F (N)
- görbe: F ∝ 1 / r²
- nyílskála: nyílskála: 1 N =

## 4. A mező közvetíti az erőt
A töltés maga körül ==elektromos mezőt== kelt, a másik töltés ezt érzi. A vonalak a pozitív töltésre ható erő irányát mutatják; ahol sűrűbbek, erősebb a mező.

Húzd el a töltéseket! A próbatöltés a modellben lassan, a vonal mentén halad.

### Feliratok
- Q1 csúszka: az 1. töltés
- Q2 mező csúszka: a 2. töltés
- próbatöltés gomb: Próbatöltés
- próbatöltés: próbatöltés
- húzd: húzd el!
- vonalszám: # erővonal jut 1 µC-ra

## 5. A semleges papírt is vonzza
Tévhit: „a töltött test csak töltött testet vonz”. A feltöltött lufi a semleges papírdarabkákat is felkapja!

A papír molekulái ==megosztódnak==: a lufi felőli oldaluk pozitív, a túlsó negatív. A pozitív oldal közelebb van, ezért a vonzás erősebb, mint a taszítás. Az eredő: vonzás.

> megjegyzés: Próbáld ki: lufi, haj, apró papírfecnik.

### Feliratok
- közelítsd gomb: Közelítsd / távolítsd
- papír: semleges papír
- nagyítás: egy papírdarab, nagyítva
- vonzó erő: vonzás
- taszító erő: taszítás
- eredő: eredő: vonzás
- összeg nulla: töltése összesen: 0

## 6. Az autó belsejében nincs mező
Tévhit: „az autóban a gumikerék véd”. A villám kilométernyi levegőt üt át, pár centi gumi nem állítja meg.

A fémkaszniban a szabad elektronok úgy rendeződnek a felületen, hogy ==belül kioltják a mezőt==. Ez a Faraday-kalitka. Válts alakot!

> megjegyzés: Modell: síkmetszet. A repülőgépet is így védi a fémburka.

### Feliratok
- gömb gomb: gömb
- autó gomb: autó
- csúcs gomb: csúcsos test
- felhő alja: a felhő alja (−)
- föld: föld (+)
- belül: belül E ≈ 0
- mérés belül: a mező belül:
- mérés kívül: legerősebb a felszínen:

## 7. Csúcshatás: a villámhárító
A földelt ház felszínén is töltés gyűlik. A hegyes csúcson ==a legsűrűbb a töltés, ott a legerősebb a mező==. Ahol eléri a ≈ {átütési térerősség} értéket, ott üt át először a levegő.

Ezért csap a villám a villámhárítóba, és a vezeték a földbe viszi. Tévhit, hogy kétszer nem csap ugyanoda: a magas tornyokba évente többször is.

### Feliratok
- villámhárító gomb: Villámhárító be / ki
- villámhárító: villámhárító
- földelés: földelés
- ház: ház
- csúcson: a csúcson:
- tetőn: a tető szélén:
- erősebb: a felhő alatti mezőhöz képest

### Adatok
- átütési térerősség: 3 MV/m
<!-- száraz levegő, normál nyomás, cm-es résben ≈ 3 MV/m (≈ 3 kV/mm); tankönyvi kerekített érték -->

## 8. Zivatarban: számolj!
A fény szinte azonnal ideér, a hang csak {hangsebesség} sebességgel. ==3 s késés ≈ 1 km.==

Ha a villanás és a dörgés között kevesebb mint {biztonsági késés} telik el, menj zárt épületbe vagy autóba, és maradj ott {várakozás az utolsó dörgés után} az utolsó dörgés után. Kerüld a magányos fát, a nyílt terepet, a vizet!

### Feliratok
- késés csúszka: villanás → dörgés késése
- te: te
- villanás: villanás
- hang: a hang (gyorsítva)
- távolság kiírás: a villám távolsága ≈ #
- veszély: Közel van: azonnal védett helyre!
- figyelj: Még messze van – de figyeld!
- jó hely: épület, autó
- rossz hely: magányos fa, nyílt terep, víz

### Adatok
- hangsebesség: 343 m/s
- biztonsági késés: 30 s
- várakozás az utolsó dörgés után: 30 perc
<!--
  Hangsebesség: 343 m/s száraz levegőben, 20 °C-on.
  30/30-as szabály: OMSZ-tájékoztató (2019) – „ha a villanás és a dörgés között 30 s-nál kevesebb telik el,
  menj fedezékbe, és maradj ott 30 percig az utolsó dörgés után”; zárt épület vagy autó a legbiztonságosabb,
  a magányos fa veszélyes. Katasztrófavédelem (Vas megyei tájékoztató, 2024-04):
  https://vas.katasztrofavedelem.hu/application/uploads/documents/2024-04/83412.pdf – a másodpercek száma
  × 330 m ≈ a villám távolsága; kerülendő: magányos fa, kilátó, villanyoszlop, víz.
  Keresés: 2026-12-02 (a tartalmat a keresési találatok kivonata alapján rögzítettük – tanár ellenőrizze).
-->

## 9. Összefoglaló
- Dörzsöléskor elektronok vándorolnak; a töltés megmarad.
- `F = k * Q_1 * Q_2 / r^2`: fele távolság, négyszeres erő.
- Az erőt a mező közvetíti; a semleges testet is vonzza a megosztás miatt.
- Vezető belsejében nincs mező: az autó Faraday-kalitka.
- A csúcson a legerősebb a mező: ezért működik a villámhárító.
- ==30 s alatti késésnél: védett helyre!==

### Feliratok
- összegzés 1: töltés megmarad
- összegzés 2: Coulomb-törvény
- összegzés 3: a mező közvetít
- összegzés 4: belül E = 0
- összegzés 5: a csúcs vonz
- összegzés 6: 30 s szabály

<!--
  Fizikai ellenőrzés (2026-12-02, Python):
  - F = k · Q1 · Q2 / r² = 8,9876e9 · 1e-6 · 1e-6 / 0,1² = 0,899 N ≈ 0,9 N; tömegegyenérték 0,899 / 9,81 = 0,0916 kg ≈ 92 g.
  - r = 5 cm → 3,60 N (négyszeres); r = 20 cm → 0,225 N (negyed).
  - 1 µC / 1,602176634e-19 C = 6,2415e12 ≈ 6,24 billió elektron.
  - Gemkapocs 1 g → 0,0098 N ≈ 0,01 N; alma 100 g → 0,98 N; zsák 10 kg → 98 N.
  - 3 s · 343 m/s = 1029 m ≈ 1 km; 30 s · 343 m/s ≈ 10,3 km.
  - k: CODATA 2018 (ε_0 = 8,8541878128e-12 F/m); átütési szilárdság ≈ 3 MV/m (száraz levegő, tankönyvi érték).
  A lecke L.checks() függvénye futás közben is ellenőrzi: F(10 cm) ≈ várt erő (1 %), elektronszám (0,5 %),
  a 6. lépésben a felszín potenciáljának eltérése a kollokációs pontok között (ebből a belső mező becslése) < 3 % · E_0,
  a felszíni töltések összege ≈ 0 (szigetelt vezető); a „gömb” (síkmetszetben végtelen henger) felszínén a modell
  E_max ≈ 2,0 · E_0-t ad – az elméleti érték pontosan 2 (kontroll). A 7. lépés „× N” értékei modellértékek.
  Az elemi töltés a kódban: 1,602176634 · 10^−19 C (SI, pontos).
-->
