# Mit vésett Arkhimédész a sírkövére? – forgástestek, a gömb térfogata és felszíne
tantárgy: Matematika · évfolyam: 11–12. · témakör: 8. Térgeometria

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/matematika-11-12/11-archimedesz-gomb.md
  A vásznon kódban rögzítettek: a tengelyszámok, a képletjelek (r, z, ρ, x, m, R) a rajzon, a mértékegységek
  (cm², cm³, l, km³, km²), a „=” és „−” műveleti jel a testek között, valamint a 3, 2, 1 arányszám az összefoglalón.
  Ahol egy feliratban # áll, oda a lecke számot ír (a lecke számolja, ne írd át kézzel).
  Színek: a vizsgált test és metszete cinóber, a hozzá hasonlított test kékeszöld; a víz kék.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: Kísérlet
- magyarázat felirat: Magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- mérés bélyeg: mérés
- bizonyítás bélyeg: bizonyítás
- elv bélyeg: elv – nem bizonyítjuk
- kitalált bélyeg: kitalált adat
- kitekintés bélyeg: kitekintés
- vázlat bélyeg: elképzelt rajz
- forgasd: húzd a rajzot: forgasd!
- gömb neve: gömb
- henger neve: henger
- kúp neve: kúp
- kivájt henger: henger − 2 kúp

## 1. Arkhimédész sírköve
Arkhimédész a hagyomány szerint azt kérte, hogy a sírjára egy hengert és a beleillő gömböt véssenek. ==Tippelj: a gömb a henger térfogatának hányad része?==

Merítsük a gömböt a színültig telt hengerbe! A kifolyt víz – a gömb térfogata – a henger két harmada; bent egy harmad marad. Nem a fele!

> megjegyzés: Plutarkhosz, *Marcellus élete* 17. fejezet.

### Feliratok
- tipp kérdés: A hengerbe írt gömb a henger hányad része?
- fele tipp: a fele (1/2)
- kétharmad tipp: két harmada (2/3)
- háromnegyed tipp: három negyede (3/4)
- sírkő felirat: Arkhimédész sírköve
- tele: színültig tele vízzel
- ide folyik: ide folyik a kifolyó víz
- egyharmad jel: 1/3
- kétharmad jel: 2/3
- kifolyt: kifolyt víz = a gömb térfogata
- bent maradt: bent maradt: a henger 1/3-a

## 2. Síkidomból test: a forgástest
Forgass meg egy síkidomot egy egyenes, a **tengely** körül! A **forgástest** az a test, amelyet a síkidom egy teljes fordulat alatt bejár. Téglalapból **henger**, derékszögű háromszögből **kúp**, félkörből **gömb**, derékszögű trapézból **csonkakúp** lesz. A kúp **alkotója** a csúcsot az alapkör egy pontjával összekötő szakasz; az alkotók együtt a **palástot** adják.

### Feliratok
- cím 2: Síkidom forgatása a tengely körül
- forgatás csúszka: a forgatás szöge
- tengely: tengely
- téglalap sor: téglalap → henger
- háromszög sor: derékszögű háromszög → kúp
- félkör sor: félkör → gömb
- trapéz sor: derékszögű trapéz → csonkakúp
- alkotó: alkotó
- palást: palást

## 3. Cavalieri-elv: metszetről metszetre
A **Cavalieri-elv**: ha két test minden vízszintes síkmetszete ugyanakkora területű, akkor ==a térfogatuk is egyenlő==. Elvként fogadjuk el, nem bizonyítjuk. Az ugyanolyan magas, egyenlő alapterületű kúp és gúla metszetei mindenütt egyenlők, ezért a kúp térfogata is `V = π r^2 · m / 3`.

> megjegyzés: A 7–8. osztályban az elcsúsztatott kártyapakli mutatta ugyanezt.

### Feliratok
- cím 3: Gúla és kúp: azonos metszetek
- sík csúszka: a vágósík magassága
- négyzet terület: négyzet: # cm²
- kör terület: kör: # cm²
- gúla neve: négyzet alapú gúla
- alap egyenlő: azonos alapterület és magasság
- kúp térfogata sor: kúp: `V = π r^2 · m / 3`

### Adatok
- kúp sugara: 3 cm <!-- forrás: geometriai példa (kitalált méret) -->
- kúp magassága: 6 cm <!-- forrás: geometriai példa (kitalált méret) -->

## 4. Kör és gyűrű: mindig ugyanakkora
A gömb mellé tegyük a köré írt hengert, amelyből két kúpot vájtunk ki (csúcsuk a henger közepén). Vágd el mindkettőt z magasságban! A gömbben kör: Pitagorasz-tétellel `ρ^2 = r^2 − z^2`. A gyűrű belső sugara z, mert a kúp magassága és sugara egyenlő. ==A két terület minden magasságban egyenlő.==

### Feliratok
- cím 4: Gömb és kivájt henger metszete
- magasság csúszka: a metszet magassága (z)
- sugár csúszka: a gömb sugara (r)
- gömb metszete: gömb: `π(r^2 − z^2)`
- gyűrű metszete: gyűrű: `π r^2 − π z^2`
- érték cm2: ≈ # cm²
- tengely z: z (cm)
- tengely T: terület (cm²)
- grafikon cím: a metszet területe z függvényében
- biz gömb: gömb: `ρ^2 = r^2 − z^2` (Pitagorasz)
- biz gyűrű: gyűrű: külső sugár r, belső sugár z
- biz egyenlő: `π(r^2 − z^2) = π r^2 − π z^2`

### Adatok
- gömb sugara: 3 cm <!-- forrás: geometriai példa (kitalált méret) -->
- metszet magassága: 1,5 cm <!-- forrás: geometriai példa (kitalált méret) -->

## 5. A gömb térfogata
A Cavalieri-elv szerint a gömb térfogata a kivájt hengeré: `V_henger − 2 · V_kúp`.

képlet: V_gömb = 4/3 · π r^3

A henger `2π r^3`, a gömb ==ennek pontosan 2/3-a==, bármekkora az r. Ezt vésték a sírkőre.

> megjegyzés: Cicero quaestorként megtalálta a benőtt sírt, rajta a gömb és a henger képével.

### Feliratok
- cím 5: Gömb = henger − 2 kúp
- r csúszka: a sugár (r)
- biz 5 1: `V_gömb = V_henger − 2 · V_kúp`
- biz 5 2: `= π r^2 · 2r − 2 · π r^2 · r / 3`
- biz 5 3: `= 2π r^3 − 2/3 · π r^3 = 4/3 · π r^3`
- térfogat érték: ≈ # cm³
- arány cím: térfogatok aránya
- arány sor: `V_gömb : V_henger = 2 : 3`
- sírkő arány: 3 : 2
- két kúp: két kúp

## 6. A gömb felszíne: a henger palástja
Vágd a gömböt és a köré írt hengert ugyanolyan magas szalagokra! A sark felé a gömbszalag rövidebb, de ferdébb, ezért szélesebb – a kettő kiegyenlíti egymást: ==a gömbszalag területe egyenlő a hengerszalagéval==. Összesen `A = 2π r · 2r = 4π r^2`. Ezt itt bizonyítás nélkül mondjuk ki; a lecke vékony csíkokra bontva méri.

### Feliratok
- cím 6: Gömbszalag és hengerszalag
- szalag csúszka: a szalag helye
- gömbszalag sor: gömbszalag területe
- hengerszalag sor: hengerszalag: `2π r · Δ`
- teljes gömb sor: a teljes gömb: `4π r^2`
- egyenlő sor: a két szalag területe egyenlő

### Adatok
- szalag magassága: 1 cm <!-- forrás: geometriai példa (kitalált méret) -->

## 7. A vödör: csonkakúp
Tippelj: melyikbe fér több, a vödörbe vagy az átlagos sugarú hengerbe?

A **csonkakúp** egy kúp, amelyből egy hozzá hasonló kisebb kúpot levágtunk. A hasonlóságból kapjuk: `V = π m (R^2 + R r + r^2) / 3`. A vödör {vödör térfogata}, az átlagos sugarú henger csak {átlagos henger térfogata}: ==az átlag kevesebbet ad==.

### Feliratok
- tipp kérdés 7: Melyikbe fér több víz?
- vödör tipp: a vödörbe
- henger tipp: az átlagos sugarú hengerbe
- egyforma tipp: egyformán
- R csúszka: a felső sugár (R)
- kis r csúszka: az alsó sugár (r)
- m csúszka: a magasság (m)
- hasonlóság sor: hasonlóság: `x / (x + m) = r / R`
- x sor: `x = m · r / (R − r)` # cm
- különbség sor: `V = π / 3 · (R^2 (x + m) − r^2 x)`
- képlet sor: `= π m / 3 · (R^2 + R r + r^2)`
- vödör sor: vödör: ≈ # l
- átlag sor: átlagos sugarú henger: ≈ # l
- eltérés sor: a különbség `π m (R − r)^2 / 12` ≈ # l
- átlagos henger: átlagos sugarú henger

### Adatok
<!-- kitalált példa: a vödör méretei nem egy valódi termékéi. -->
- vödör nagy sugara: 15 cm <!-- forrás: kitalált példa -->
- vödör kis sugara: 10 cm <!-- forrás: kitalált példa -->
- vödör magassága: 25 cm <!-- forrás: kitalált példa -->
- vödör térfogata: 12,44 l <!-- forrás: saját számolás a fenti méretekből (a lecke számolja és ellenőrzi) -->
- átlagos henger térfogata: 12,27 l <!-- forrás: saját számolás (a lecke számolja és ellenőrzi) -->

## 8. Kitekintés: a Föld és a narancsok
A Föld közel gömb alakú, közepes sugara {Föld sugara}: térfogata {Föld térfogata}, felszíne {Föld felszíne}. És a narancsok a ládában? Köbös rakásban a teret csak {köbös kitöltés}-ban töltik ki, ==a legsűrűbb rakásban is csak {legsűrűbb kitöltés}-ban==. Kepler 1611-ben sejtette, hogy sűrűbben nem lehet; Hales 1998-ban bizonyította.

### Feliratok
- föld cím: A Föld mint gömb
- föld sugár sor: `R` = # km
- föld térfogat sor: `V = 4/3 · π R^3` ≈ # km³
- föld felszín sor: `A = 4π R^2` ≈ # km²
- nasa sor: a NASA adata: `V` ≈ # km³
- lapult sor: valójában lapult: egyenlítői sugár # km, sarki # km
- köbös gomb: köbös rakás
- piramis gomb: narancspiramis
- láda cím: Hány százalékot töltenek ki a gömbök?
- köbös sor: `(4/3 · π r^3) / (2r)^3 = π / 6 ≈ #`
- piramis sor: `π / √18 ≈ #` – ennél sűrűbben nem lehet
- tévhit narancs: „A narancsok szinte teljesen kitöltik a ládát.”
- cáfolat narancs: legfeljebb # %-át
- kepler sor: Kepler (1611) sejtése – Hales (1998) bizonyítása
- kitöltés érték: ≈ # %

### Adatok
- Föld sugara: 6371 km <!-- forrás: NASA NSSDCA, Earth Fact Sheet, „Volumetric mean radius 6371.000 km”, https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html, lekérdezve: 2026-12-16 -->
- Föld térfogata: 1,0832 billió km³ <!-- forrás: saját számolás, 4/3 · π · 6371³ (a lecke számolja és ellenőrzi) -->
- Föld felszíne: 510,06 millió km² <!-- forrás: saját számolás, 4π · 6371² (a lecke számolja és ellenőrzi) -->
- Föld térfogata NASA: 1,08321 billió km³ <!-- forrás: NASA NSSDCA, Earth Fact Sheet, „Volume 108.321 · 10^10 km³”, https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html, lekérdezve: 2026-12-16 -->
- egyenlítői sugár: 6378,137 km <!-- forrás: NASA NSSDCA, Earth Fact Sheet, https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html, lekérdezve: 2026-12-16 -->
- sarki sugár: 6356,752 km <!-- forrás: NASA NSSDCA, Earth Fact Sheet, https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html, lekérdezve: 2026-12-16 -->
- köbös kitöltés: 52,36 % <!-- forrás: saját számolás, π/6 (a lecke számolja és ellenőrzi) -->
- legsűrűbb kitöltés: 74,05 % <!-- forrás: saját számolás, π/√18; a Kepler-sejtés: https://en.wikipedia.org/wiki/Kepler_conjecture, lekérdezve: 2026-12-16 -->

## 9. Összefoglalás
==Azonos sugárnál a henger, a gömb és a kúp térfogata 3 : 2 : 1== (a henger és a kúp magassága 2r). A forgástest síkidom forgatásával keletkezik; a Cavalieri-elv a metszetekből a térfogatra következtet; a gömb felszíne a köré írt henger palástja; a csonkakúp két hasonló kúp különbsége.

### Feliratok
- össz cím: Henger : gömb : kúp = 3 : 2 : 1
- össz 1 cím: Cavalieri-elv
- össz 1 sor: egyenlő metszetek → egyenlő térfogat
- össz 2 cím: A gömb térfogata
- össz 2 sor: `V = 4/3 · π r^3`
- össz 3 cím: A gömb felszíne
- össz 3 sor: `A = 4π r^2`
- össz 4 cím: A csonkakúp térfogata
- össz 4 sor: `V = π m / 3 · (R^2 + R r + r^2)`

<!-- forrás (a történeti állításokhoz, a lecke nem idézi szó szerint):
  - Plutarkhosz, Marcellus élete 17.7 (Arkhimédész azt kérte rokonaitól és barátaitól, hogy sírjára egy gömböt
    befoglaló hengert tegyenek, a két test arányát megadó felirattal) – angol fordítás (Loeb, B. Perrin):
    https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Plutarch/Lives/Marcellus*.html, lekérdezve: 2026-12-16
  - Cicero, Tusculanae disputationes V. 64–65 (quaestorként felkutatta a szürakusziaiak által elfeledett, tüskés
    bozóttal benőtt sírt az Agrigentumi-kapunál; „columellam … in qua inerat sphaerae figura et cylindri”):
    https://www.thelatinlibrary.com/cicero/tusc5.shtml, lekérdezve: 2026-12-16
  - Kepler-sejtés: Strena seu de nive sexangula (1611); Hales bejelentése 1998 (Annals of Mathematics, 2005);
    a Flyspeck-projekt formális, gépi ellenőrzése 2014 (megjelent: Forum of Mathematics, Pi, 2017):
    https://en.wikipedia.org/wiki/Kepler_conjecture, lekérdezve: 2026-12-16
-->

<!-- kitalált példa: a 7. lépés vödre (R = 15 cm, r = 10 cm, m = 25 cm). Az 1. lépés kísérlete gondolatkísérlet
     (a rajz egységnyi sugárral számol); a 3–6. lépés testei geometriai példák, nem mért tárgyak. -->

<!-- Matematikai ellenőrzés (Python 3 és a lecke L.checks()-e, 2026-12-16):
  - 1. lépés: a henger (r, 2r) színültig tele; a beleengedett gömb 4/3 · π r³ vizet szorít ki, ez a henger
    2π r³ térfogatának 2/3-a; a gömb kiemelése után a vízszint 2r/3 (a henger 1/3-a). A lecke a vízszintet minden
    képkockán a gömbszelet térfogatából (π h² (3R − h) / 3) felezéssel számolja; a végállapot 2/3 és 4/3 (r = 1).
  - 3. lépés: r = 3 cm, m = 6 cm; a gúla alapéle a = r · √π ≈ 5,3174 cm, így a² = π r² ≈ 28,27 cm². z magasságban
    mindkét metszet területe π r² (1 − z/m)²; a kúp térfogata π · 9 · 6 / 3 = 18π ≈ 56,55 cm³. A lecke a metszeteket
    a megrajzolt (vágott) testekből méri (cipőfűző-képlet, ill. a vágott profil sugara), és a térfogatot vékony
    rétegek összegeként is kiszámolja.
  - 4. lépés: gömb: ρ² = r² − z²; kivájt henger: a kúp magassága = sugara = r, ezért z magasságban a belső sugár |z|;
    π(r² − z²) = π r² − π z². r = 3, z = 1,5: 6,75π ≈ 21,21 cm².
  - 5. lépés: V = π r² · 2r − 2 · π r² · r / 3 = 4/3 · π r³; r = 3: henger 54π ≈ 169,65, két kúp 18π ≈ 56,55,
    gömb 36π ≈ 113,10 cm³; arány 2 : 3. A lecke a kivájt henger térfogatát rétegösszeggel is méri.
  - 6. lépés: a [z; z + Δ] gömbszalag területe 2π r Δ (Arkhimédész kalapdoboz-tétele, itt bizonyítás nélkül);
    r = 3, Δ = 1: 6π ≈ 18,85 cm²; teljes felszín 36π ≈ 113,10 cm². A lecke 2000 vékony csonkakúp-szalaggal méri
    (eltérés < 0,1 %).
  - 7. lépés: x = 25 · 10 / 5 = 50 cm; V = π / 3 · (15² · 75 − 10² · 50) = π · 25 / 3 · 475 ≈ 12 435,50 cm³ ≈ 12,44 l;
    átlagos sugár 12,5 cm: π · 12,5² · 25 ≈ 12 271,85 cm³ ≈ 12,27 l; különbség π m (R − r)² / 12 ≈ 163,62 cm³
    ≈ 0,16 l – a csonkakúp mindig nagyobb (R ≠ r esetén).
  - 8. lépés: 4/3 · π · 6371³ ≈ 1,08321 · 10¹² km³ (a NASA 108,321 · 10¹⁰ km³-e ugyanebből a közepes sugárból
    jön); 4π · 6371² ≈ 5,10064 · 10⁸ km² ≈ 510,06 millió km². Köbös rakás: π/6 ≈ 0,5236; legsűrűbb (lapközepes
    köbös, „narancspiramis”) rakás: π/√18 = π/(3√2) ≈ 0,7405.
  - 9. lépés: r sugár, 2r magasság: henger 2π r³, gömb 4/3 · π r³, kúp 2/3 · π r³ → 3 : 2 : 1.
-->

<!-- Tanári megjegyzések:
  - A Cavalieri-elvet a lecke elvként (bizonyítás nélkül) fogadja el; a gömbtérfogat levezetése erre épül. A gömb
    felszínét (4π r²) a lecke csak kimondja és numerikusan méri.
  - A csonkakúp képletében R a nagyobb, r a kisebb alapkör sugara, m a magasság (tankönyvenként: R, r, M vagy m).
    A „ρ” a gömb metszetkörének sugara; egyes tankönyvek r_z-t írnak.
  - A sírkő rajza elképzelt: a hagyomány (Plutarkhosz, Cicero) szerint gömb és henger volt rajta; a sír pontos
    alakját nem ismerjük.
  - Ne ismételd: a matek 7–8/12 a rétegekkel, az elcsúsztatott paklival és a „hány gúlányi” kísérlettel dolgozott;
    a matek 9–10/13 a hasonló testek felszín- és térfogatarányát (hangya) mutatta – itt csak hivatkozunk rájuk.
  - A brief (ellenőrizendő) tényei: a Föld adatai a NASA Earth Fact Sheetből; Cicero (Tusc. V. 64–65) a sírt és az
    oszlopon látható gömböt és hengert valóban leírja; a Kepler–Hales évszámok ellenőrizve. A Föld valójában lapult
    forgási ellipszoid – a lecke ezt egy sorban kimondja.
-->
