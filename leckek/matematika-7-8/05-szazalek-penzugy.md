# Melyik bankszámla olcsóbb? – százalék, kamat, keverés
tantárgy: Matematika · évfolyam: 7–8. · témakör: 4. Arányosság, százalékszámítás

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/matematika-7-8/05-szazalek-penzugy.md
  Feliratban a # jel helyére a lecke számot ír (pl. „havi # utalás” → „havi 12 utalás”).
  A bank, a díjak és a kamatlábak kitaláltak (a vásznon „kitalált adat” bélyeg), nem valós ajánlatok.
  Az eredményeket (szorzó, kamat, metszéspont, keverék töménysége …) a lecke kiszámolja, és piros
  sávval jelez, ha a .md-ben írt érték nem egyezik a számolásával. Ha egy bemenő adatot átírsz,
  a hozzá tartozó eredményt is írd át.
-->
<!-- kitalált példa -->

## Közös

### Feliratok
- tippelj: Tippelj előbb!
- kitalált adat: kitalált adat
- a tipped: a tipped:
- A csomag: A csomag
- B csomag: B csomag
- ft: Ft
- ft per hó: Ft/hó

### Adatok
<!-- Kitalált díjszabás: számlavezetési díj (havonta) + tranzakciós díj (utalásonként). -->
- A havidíj: 300 Ft
- A utalási díj: 100 Ft
- B havidíj: 1000 Ft
- B utalási díj: 0 Ft

## 1. Tippelj előbb: melyik csomag olcsóbb?
Egy kitalált bank két **ügyfélcsomagot** kínál. Az A csomag **számlavezetési díja** kisebb, de minden utalásért fizetsz (**tranzakciós díj**). A B csomag havidíja nagyobb, az utalás díjtalan. ==Melyik olcsóbb neked?== Tippelj, aztán nézd meg két diák havi számláját!

> megjegyzés: A valódi csomagokban több díj is van – most csak ezt a kettőt nézzük.

### Feliratok
- kérdés 1: Melyik csomag olcsóbb neked?
- számlavezetés: számlavezetési díj
- utalásonként: utalásonként
- díjtalan: díjtalan
- tipp attól függ: attól függ
- diák kevés: Panni: havi # utalás
- diák sok: Bence: havi # utalás
- olcsóbb: olcsóbb
- attól függ: Attól függ, hány utalást indítasz!

### Adatok
- kevés utalás: 2
- sok utalás: 12

## 2. A százalék: szorzó
Tegyük fel, hogy a B csomag havidíja {emelés}-kal nő. Az új díj a régi 100 %-a **és még** {emelés}-a. ==Új érték = régi érték · szorzó.== Itt a szorzó {emelés szorzója}, az új díj {emelt díj}. {csökkentés}-os csökkenésnél a 100 %-ból {csökkentett arány} marad: a szorzó {csökkentés szorzója}.

> megjegyzés: Húzd a csúszkákat!

### Feliratok
- régi díj: régi díj = 100 %
- emelés felirat: +# %
- csökkentés felirat: −# %
- négyzet szám: # négyzet = # %
- szorzó felirat: szorzó
- emelés csúszka: emelés
- csökkentés csúszka: csökkentés

### Adatok
- emelés: 4 %
- emelés szorzója: 1,04
- emelt díj: 1040 Ft
- csökkentés: 15 %
- csökkentett arány: 85 %
- csökkentés szorzója: 0,85

## 3. Egyszerű kamat
{tőke} évi {kamatláb} kamata egy évre {éves kamat}. Ha a kamatot évente kivesszük, csak a {tőke} kamatozik: ez az **egyszerű kamat**. ==Évente ugyanannyi, {futamidő} alatt {összes kamat}.==

képlet: "kamat" = K * p/100 * t

> megjegyzés: Egyszerűsítés: adót, díjat nem számolunk.

### Feliratok
- összegyűlt kamat: összegyűlt kamat (Ft)
- év tengely: év
- évente: +# Ft évente
- tőke felirat: tőke (K): #
- végén: a végén: #
- kamatláb csúszka: kamatláb (p)
- futamidő csúszka: évek száma (t)

### Adatok
- tőke: 100 000 Ft
- kamatláb: 4 %
- futamidő: 5 év
- éves kamat: 4000 Ft
- összes kamat: 20 000 Ft

## 4. Két díjszabás egy grafikonon
Legyen `n` a havi utalások száma. Az A csomag havi költsége {A havidíj} + `n` · {A utalási díj}: egyenes, amely utalásonként emelkedik. A B csomagé vízszintes: mindig {B havidíj}. ==A metszéspontban egyenlők:== {egyenlő utalásszám} utalásnál mindkettő {egyenlő költség}.

> megjegyzés: Írd fel és oldd meg az egyenletet!

### Feliratok
- utalás tengely: utalás/hó (n)
- költség tengely: Ft/hó
- A olcsóbb: itt az A olcsóbb
- B olcsóbb: itt a B olcsóbb
- metszéspont: # utalásnál egyenlő

### Adatok
- egyenlő utalásszám: 7
- egyenlő költség: 1000 Ft

## 5. Te hány utalást indítasz?
Húzd a csúszkát! ==Havi {egyenlő utalásszám} utalás alatt az A, fölötte a B olcsóbb.== A tévhit, hogy „a kisebb havidíjú mindig olcsóbb”, itt megbukik: {sok utalás} utalásnál az A már {A sok utalásnál} havonta. Egy év alatt a különbség tizenkétszer ennyi!

### Feliratok
- havi utalás: havi # utalás
- tévhit 5: „A kisebb havidíj mindig olcsóbb.”
- megbukik: nem igaz!
- itt még: itt még igaz
- olcsóbb 5: # olcsóbb: # Ft/hó
- évente 5: egy év alatt # Ft a különbség
- egyenlők: egyformán drágák
- utalás csúszka: havi utalások (n)

### Adatok
- A sok utalásnál: 1500 Ft
- utalások legfeljebb: 20

## 6. Keverés: tippelj előbb!
{első oldat} {első töménység}-os sós vizet öntünk össze {második oldat} {második töménység}-os sós vízzel. Egy pötty {egy pötty}, a só pöttyei pirosak. ==Só = töménység · mennyiség.== Hány százalékos lesz a keverék? Tippelj, aztán figyeld a pöttyöket!

> megjegyzés: A 10 %-osban minden 10. pötty só.

### Feliratok
- kérdés 6: Hány %-os lesz a keverék?
- tipp kevesebb: # %-nál kevesebb
- tipp pont: pontosan # %
- tipp több: # %-nál több
- só számolás: # g · # % = # g só
- pöttyök: # pötty, ebből # só
- keverék: keverék: # g
- eredmény 6: # pöttyből # só: #
- talált: talált!
- nem talált: nem ez

### Adatok
- első oldat: 200 g
- első töménység: 10 %
- második oldat: 300 g
- második töménység: 20 %
- egy pötty: 5 g

## 7. Tévhit: a keverék az átlag?
„{első töménység} és {második töménység} átlaga {átlag}” – de a pöttyök szerint {keverék töménysége}. A {második töménység}-osból **több** van, ezért az húzza maga felé az eredményt. ==A mennyiség súlyoz:== az összes sót osztjuk az összes mennyiséggel. Egyenlő mennyiségnél jönne ki az átlag.

> megjegyzés: Húzd a csúszkákat: hová kerül az egyensúly?

### Feliratok
- tévhit 7: „A keverék a két töménység átlaga.”
- átlag felirat: átlag: # %
- egyensúly: itt van egyensúlyban
- súlyozott: súlyozott átlag
- töménység tengely: töménység (%)
- első csúszka: első oldat
- második csúszka: második oldat

### Adatok
- átlag: 15 %
- keverék töménysége: 16 %

## 8. Százalék vagy százalékpont?
A kamatláb {régi kamatláb}-ról {új kamatláb}-ra nő. A különbség **{különbség}**: így mérjük két százalék eltérését. De a kamat a régi kamathoz képest =={relatív változás}-kal nő==, mert a változást a **régi** kamatlábhoz mérjük. {tőke} után: {régi kamat} helyett {új kamat}.

> megjegyzés: Hírekben gyakori hiba: „1 %-kal nőtt”.

### Feliratok
- régi oszlop: régi
- új oszlop: új
- növekedés oszlop: a változás
- kamatláb tengely: kamatláb (%)
- százalékpont felirat: # százalékpont
- relatív felirat: # %
- arány felirat: # : #
- új kamatláb csúszka: új kamatláb

### Adatok
- régi kamatláb: 2 %
- új kamatláb: 3 %
- különbség: 1 százalékpont
- relatív változás: 50 %
- régi kamat: 2000 Ft
- új kamat: 3000 Ft

## 9. Összefoglalás
- **Százalékos változás = szorzás:** a szorzó {emelés szorzója}, ill. {csökkentés szorzója}.
- **Egyszerű kamat:** évente ugyanannyi.
- **Díjcsomagok:** két egyenes, a **metszéspont** dönt.
- **Keverés:** súlyozott átlag, nem sima átlag.
- **Százalékpont:** két százalék különbsége.

==„Melyik olcsóbb?” – gyakran: attól függ. Számold ki!==

### Feliratok
- össz szorzó: százalékos változás = szorzás
- össz kamat: egyszerű kamat
- össz díj: két díjszabás
- össz keverés: keverés
- össz pont: százalékpont
- össz kamat sor: évente +# Ft
- össz díj sor: # utalásnál egyenlő
- össz keverés sor: nem # %, hanem # %
- össz pont sor: +# százalékpont = +# %

<!-- Tanári megjegyzések / lektornak (pénzügyi szóhasználat):
  - Számlavezetési díj: a fizetési számla havi díja. Tranzakciós díj: egy-egy művelet (itt: átutalás) díja;
    a valóságban gyakran az összegtől is függ, és a bankok a tranzakciós illetéket is áthárítják – ezt a lecke
    nem modellezi (egyszerűsítés, az 1. lépés megjegyzése kimondja).
  - Egyszerű kamat: a kamat nem tőkésedik (pl. évente kivesszük). A kamatos kamat (a kamat is kamatozik)
    nem tananyag itt. A kamatadót és a díjakat a lecke nem számolja (a 3. lépés megjegyzése kimondja).
  - Keverés: tömegszázalék (g só / g oldat). A brief dl-ben adta meg a mennyiségeket; a sós víznél a
    tömegszázalék a helyes, ezért gramm. Egy pötty = 5 g oldat → 100 g = 20 pötty (minden adat 100 g
    többszöröse, a töménység 5 % többszöröse legyen, hogy a só pöttyszáma egész).
  - Százalékpont: két százalékos érték különbsége (3 % − 2 % = 1 százalékpont); a relatív változás
    1 : 2 = 50 %.
-->
<!-- Matematikai ellenőrzés (2026-12-02, Python 3 és a lecke L.checks() függvénye, amelyet a QA minden képnél futtat):
  - Díjak: A(n) = 300 + 100 · n, B(n) = 1000. A(2) = 500, A(12) = 1500; 300 + 100 · n = 1000 → n = 7, költség 1000 Ft.
    12 utalásnál a különbség 500 Ft/hó → 6000 Ft/év.
  - Szorzó: 1000 · 1,04 = 1040 Ft; 100 % − 15 % = 85 % → 1000 · 0,85 = 850 Ft.
  - Egyszerű kamat: 100 000 · 4/100 = 4000 Ft/év, 5 év → 20 000 Ft, a végén 120 000 Ft.
  - Keverés: 200 g · 10 % = 20 g só (40 pöttyből 4), 300 g · 20 % = 60 g só (60 pöttyből 12); 80 g / 500 g = 16 %
    (100 pöttyből 16). (200 · 10 + 300 · 20) / 500 = 16; a két töménység átlaga (10 + 20) / 2 = 15.
    Csúszkákkal pl. 100 g + 200 g → (10 + 40) / 300 = 1/6 ≈ 16,67 %; egyenlő mennyiségnél 15 %.
  - Százalékpont: 3 % − 2 % = 1 százalékpont; 1 : 2 = 50 %. 100 000 Ft · 2 % = 2000 Ft, · 3 % = 3000 Ft (+1000 Ft = +50 %).
-->
