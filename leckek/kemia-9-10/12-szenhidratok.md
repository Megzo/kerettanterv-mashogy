# Miért ehető a kenyér, és miért nem a fa? – szénhidrátok, kondenzáció, hidrolízis
tantárgy: Kémia · évfolyam: 9–10. · témakör: 4. Az életműködések kémiai alapjai

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/kemia-9-10/12-szenhidratok.md

  A moláris tömegeket, az α : β arányt, a csavar menetenkénti gyűrűszámát, az édességi tartományokat és az
  egyenleteket a lecke az animációban is használja: a tömegszámláló, a lánc moláris tömege, az eloszlássáv, a
  csavarvonal és az édességi sávok ezekből dolgoznak. A lecke a rajzolt molekulák összegképletét összeveti az
  egyenletekkel.
-->

## Közös

### Feliratok
- modell bélyeg: modell
- vázlat bélyeg: vázlat · nem méretarányos
- nagyságrend bélyeg: nagyságrend
- név szőlőcukor: szőlőcukor (glükóz)
- név keményítő: keményítő
- név cellulóz: cellulóz
- víz: víz
- jel gyűrű: hatszög = egy szőlőcukor-gyűrű
- jel oxigén: piros pötty = O-atom

### Adatok
- szőlőcukor képlete: C6H12O6
- szőlőcukor moláris tömege: 180,16 g/mol
- víz moláris tömege: 18,02 g/mol
- glükózegység moláris tömege: 162,14 g/mol
<!-- Moláris tömegek az IUPAC rövidített standard atomtömegekből (C 12,011; H 1,008; O 15,999): C6H12O6 180,156;
     H2O 18,015; C6H10O5 (a lánc ismétlődő egysége, glükóz − víz) 162,141 g/mol. Python-ellenőrzés: 2026-12-03. -->

## 1. Tippelj: több lesz vagy kevesebb?
A kenyér **keményítője** és a fa **cellulóza** ugyanabból az építőkőből áll: **szőlőcukorból**. A kenyeret mégis megemésztjük, a fát nem. Az emésztés a keményítőt szőlőcukorrá bontja. ==100 g keményítőből hány gramm szőlőcukor lesz?== Kevesebb, ugyanannyi vagy több? Kattints a tippedre! A 8. lépés eldönti.

### Feliratok
- kérdés: 100 g keményítőből hány g szőlőcukor lesz?
- kenyér: kenyér: keményítő
- fa: fa: cellulóz
- ehető: megemésztjük
- nem ehető: nem emésztjük meg
- közös építőkő: mindkettő szőlőcukor-láncokból áll
- tipp cím: Kattints a tippedre!
- tipp értékek: kevesebb; ugyanannyi; több
- tipp magyarázatok: kevesebb, mint 100 g; pontosan 100 g; több, mint 100 g
- tipped: a tipped

### Adatok
- keményítő tömege: 100 g

## 2. A szőlőcukor: hat szén, sok OH
A szőlőcukor (glükóz) képlete C6H12O6. Felírható C6(H2O)6 alakban is, mintha szénből és vízből állna. ==Vizet mégsem tartalmaz==: nincs benne H2O-molekula, az O-atomok zöme **OH-csoportban** ül. Vízben a lánc **gyűrűvé** zárul: az 5. szénatom O-ja az 1.-hez kötődik. Nyisd és zárd a gyűrűt!

> megjegyzés: A Haworth-képlet a gyűrű szénatomjait nem írja ki.

### Feliratok
- képlet felirat: szőlőcukor (glükóz):
- általános cím: a szénhidrátok általános képlete:
- általános képlet: C_(n)(H_2O)_(m)
- nyílt lánc: nyílt lánc (aldehid)
- gyűrű: gyűrű: vízben a molekulák > 99 %-a
- gyűrű gomb: Gyűrű nyit / zár
- haworth: Haworth-képlet: a vastag él felénk néz
- új kötés: új kötés
- tévhit víz: A szénhidrát szén és víz.
- helyes víz: Nem vizet, OH-csoportokat tartalmaz.
- OH-csoportok: 5 OH-csoport

## 3. Térben: szék alakú gyűrű, α és β
A gyűrű nem sík, hanem **szék alakú**. Forgasd meg! Az 1. szénatom OH-ja kétféleképpen állhat: a Haworth-képen lent (==α-szőlőcukor==) vagy fent (**β-szőlőcukor**). A β-ban minden OH oldalra, „kifelé” mutat. Vízben a két forma a nyílt láncon át egymásba alakul: egyensúlyban {alfa-anomer aránya} α és {béta-anomer aránya} β.

### Feliratok
- forgasd: húzd: forgasd meg!
- szék: szék alakú gyűrű · 3D-modell
- alfa név: α-szőlőcukor
- béta név: β-szőlőcukor
- OH lent: 1. szénatom: OH lent
- OH fent: 1. szénatom: OH fent
- axiális: OH: axiális (függőleges)
- ekvatoriális: OH: ekvatoriális (oldalra)
- első szén: 1. szénatom
- eloszlás cím: vízben, egyensúlyban:
- nyílt lánc arány: nyílt lánc: kevesebb mint 1 %
- alfa gomb: α-szőlőcukor
- béta gomb: β-szőlőcukor

### Adatok
- alfa-anomer aránya: 36 %
- béta-anomer aránya: 64 %
<!-- D-glükóz vizes oldatban, egyensúlyban (mutarotáció után, kb. 25 °C): α-piranóz : β-piranóz ≈ 36 : 64; a piranózgyűrű
     > 99 %, a nyílt láncú (aldehid) forma 0,02 % alatti, a furanózformák elhanyagolhatók (Nelson–Cox: Lehninger Principles
     of Biochemistry, 7. kiad., 7. fejezet; Wikipedia „Glucose”, lekérdezve 2026-12-03). A nyílt lánc arányát a lecke nem
     számszerűsíti („kevesebb mint 1 %”), mert a források egy nagyságrenden belül eltérnek. -->

## 4. Sok OH: édes és oldódik
Az OH-csoportok **hidrogénkötést** létesítenek a vízmolekulákkal: ezért oldódik jól a szőlőcukor vízben. Csoportok: **egyszerű cukrok** (szőlőcukor, gyümölcscukor), **kettős cukrok** (répacukor, maltóz, tejcukor) és **összetett szénhidrátok** (keményítő, cellulóz). A kis cukrok édesek, ==az óriásmolekulák nem==: a keményítő és a cellulóz íztelen.

### Feliratok
- OH-k: 5 OH-csoport
- hidrogénkötés: hidrogénkötés a vízzel
- oldódik: jól oldódik vízben
- édesség cím: édesség (répacukor = 1)
- csoport 1: egyszerű cukrok (monoszacharidok)
- csoport 2: kettős cukrok (diszacharidok)
- csoport 3: összetett szénhidrátok (poliszacharidok)
- cukor nevek: szőlőcukor; gyümölcscukor; répacukor; maltóz; tejcukor; keményítő; cellulóz
- nem édes: nem édes
- tévhit édes: Minden szénhidrát édes.
- helyes édes: A keményítő és a cellulóz nem édes.

### Adatok
- szőlőcukor édessége: 0,7–0,8
- gyümölcscukor édessége: 1,2–1,8
- répacukor édessége: 1
- maltóz édessége: 0,3–0,5
- tejcukor édessége: 0,16–0,4
<!-- Relatív édesség (szacharóz = 1), érzékszervi vizsgálatokból; a koncentrációtól, a hőmérséklettől és a módszertől
     függ, ezért tartomány és „nagyságrend” bélyeg. Wikipedia „Sweetness” táblázata (lekérdezve 2026-12-03): fruktóz
     1,17–1,75, glükóz 0,74–0,8, maltóz 0,33–0,45, laktóz 0,16; más összefoglalók (pl. Belitz–Grosch: Food Chemistry)
     laktózra 0,2–0,4, glükózra 0,6–0,7 értéket is adnak – a sávok ezeket lefedik, kerekítve. A keményítő és a cellulóz
     íztelen. Oldhatóság: a glükóz 25 °C-on kb. 900 g/dm³ (Wikipedia „Glucose”); a cellulóz vízben oldhatatlan, a
     keményítő hideg vízben nem oldódik (meleg vízben csirizzé duzzad). -->

## 5. Kondenzáció: két gyűrűből egy
Két szőlőcukor összekapcsolódhat: az egyik 1. szénatomjának OH-ja és a másik 4. szénatomja OH-jának H-ja ==vízként kilép==, a gyűrűket egy O-híd köti össze: ez a **glikozidos kötés**. Így lesz a **maltóz**. A répacukor is így épül: szőlőcukorból és gyümölcscukorból. Kapcsold tovább: minden új gyűrűnél újabb víz lép ki!

### Feliratok
- név alfa szőlőcukor: α-szőlőcukor
- név maltóz: maltóz (malátacukor)
- glikozidos kötés: glikozidos kötés (α)
- víz kilép: víz lép ki
- kapcsold gomb: Kapcsold!
- újra gomb: Újra
- H nincs: a szénhez kötött H-atomokat nem rajzoltuk
- számoló cím: a lánc moláris tömege
- egységek: szőlőcukor: # db
- kilépett víz: kilépett víz: # db
- moláris tömeg: M(lánc) = # g/mol
- egységenként: egy egységre: # g/mol
- hosszú lánc: hosszú láncban: # g/mol
- répacukor: répacukor = szőlőcukor + gyümölcscukor
- lánc cím: a lánc nő – a kötések szöget zárnak be

### Adatok
- maltózképződés: 2 C6H12O6 -> C12H22O11 + H2O

## 6. Keményítő: α-kötés, csavarvonal
A keményítő hosszú lánca **α-kötésekből** áll. Az α-kötésnél minden következő gyűrű kicsit elfordul, ezért a lánc **csavarvonalba** tekeredik: menetenként {amilóz egységei menetenként} gyűrű. ==A csavar belsejébe a jód befér==, és kék színt ad: ez a **Lugol-próba**. Cseppents a mintákra!

> megjegyzés: Iskolai kísérlet: a Lugol-oldat jódos oldat – nem kóstoljuk, ruhára, bőrre ne kerüljön.

### Feliratok
- minta nevek: kenyér; „cukormentes” keksz; vatta (pamut); szőlőcukor-oldat
- lugol gomb: Lugol-csepp!
- tiszta gomb: Tiszta minták
- lugol: Lugol-oldat (jód)
- kék: kék-fekete: keményítő
- barna: barna: nincs keményítő
- amilóz: amilóz: a keményítő el nem ágazó lánca
- menet: # gyűrű / menet
- jód: jód a csavar belsejében
- tévhit cukormentes: A „cukormentes” keksz szénhidrátmentes.
- helyes cukormentes: Kék lett: keményítő van benne.

### Adatok
- amilóz egységei menetenként: 6
<!-- Az amilóz (a keményítő el nem ágazó része, kb. 20–30 %-a) vizes oldatban és a jóddal képzett komplexben balmenetes
     csavarvonal, menetenként 6 glükózegységgel (V-amilóz, „V6”); a jód polijodid-láncként (I3⁻, I5⁻) ül a csavar
     tengelyében, innen a kék-fekete szín (Wikipedia „Amylose”, „Iodine–starch test”, lekérdezve 2026-12-03). Az elágazó
     amilopektin vörösesibolya színt ad. A „cukormentes” jelölés (EU 1924/2006 rendelet) legfeljebb 0,5 g cukrot jelent
     100 g-ban, ahol cukor = egyszerű és kettős cukrok – keményítő lehet a termékben. A vatta szinte tiszta cellulóz;
     a fénymásolópapírt nem használjuk mintának, mert a felületét gyakran keményítővel kezelik. -->

## 7. Cellulóz: β-kötés, egyenes szál
A cellulóz is szőlőcukor-lánc, de ==β-kötésekkel==: minden második gyűrű „fejjel lefelé” áll, és a lánc **egyenes** marad. Az egyenes láncok szorosan egymás mellé fekszenek, és sok **hidrogénkötés** fogja össze őket: erős, vízben oldhatatlan **szál** lesz. Ilyen a fa, a pamut, a papír. Kapcsolj az α és a β között!

### Feliratok
- alfa gomb 7: α-kötés (keményítő)
- béta gomb 7: β-kötés (cellulóz)
- alfa dimer: α-kötés: az O-híd lent, a gyűrűk egyirányúak
- béta dimer: β-kötés: minden második gyűrű fordított
- csavarvonal: csavarvonal
- egyenes lánc: egyenes láncok
- H-kötések: hidrogénkötések a láncok között
- keményítő info: keményítő: tartalék – burgonya, búza, rizs
- cellulóz info: cellulóz: váz – fa, pamut, papír
- lánchossz: lánc: # szőlőcukor
- tévhit építőkő: A keményítő és a cellulóz más építőkőből áll.
- helyes építőkő: Mindkettő szőlőcukor – csak a kötés más.

### Adatok
- amilóz lánchossza: 300–3000
- cellulóz lánchossza: 300–10 000
<!-- Lánchossz (polimerizációfok): amilóz általában 300–3000 glükózegység (Wikipedia „Amylose”); cellulóz: fapép 300–1700,
     pamut és más rostok 800–10 000 egység (Wikipedia „Cellulose”, lekérdezve 2026-12-03). A β-1,4-kötésben a szomszédos
     egységek 180°-kal elfordulnak (a kép „fejjel lefelé” gyűrűje); a láncok közti hidrogénkötésekből mikrofibrillumok lesznek. -->

## 8. Emésztés: hidrolízis
Az emésztés a kondenzáció fordítottja: **hidrolízis**. Minden elvágott kötésbe ==egy vízmolekula épül be==, ezért {keményítő tömege} keményítőből {szőlőcukor a hidrolízis után} szőlőcukor lesz. Az emésztőenzim (pl. a nyál amiláza) csak az α-kötést vágja: a cellulóz β-kötéséhez nem illik. Próbáld ki az ollót!

> megjegyzés: A kérődzők sem maguk bontják a füvet: a bendőjük mikrobáinak enzimjei vágják a β-kötést.

### Feliratok
- keményítő 8: keményítő (kenyér)
- cellulóz 8: cellulóz (fa, pamut)
- olló: enzim (amiláz)
- olló keményítő gomb: Olló a keményítőre!
- olló cellulóz gomb: Olló a cellulózra!
- újra 8: Újra
- nem fér: nem fér hozzá: β-kötés
- víz be: + víz
- tömeg cím: 100 g keményítőből:
- tömeg: tömeg most: #
- tömeg kész: szőlőcukor: #
- számolás: = # · # / #
- tipped volt: a tipped: #
- jó tipp: talált!
- rossz tipp: több lett!
- hidrolízis egyenlet: (C_6H_(10)O_5)_n + n H_2O → n C_6H_(12)O_6
- szabad: szabad szőlőcukor: # db
- tévhit tömeg: A hidrolízisben fogy a tömeg.
- helyes tömeg: Nő: minden vágásba egy víz épül be.

### Adatok
- szőlőcukor a hidrolízis után: 111,1 g
<!-- 100 g · 180,16 / 162,14 = 111,11 g (Python, 2026-12-03). Hosszú láncra számolva: a két láncvég miatti eltérés
     n ≈ 1000-nél 0,01 % alatti. A nyál és a hasnyálmirigy α-amiláza az α-1,4-glikozidos kötést hasítja; az emberi
     emésztőrendszerben nincs cellulázenzim, a cellulóz rostként halad át. A kérődzők bendőjében baktériumok, egysejtűek
     és gombák termelnek cellulázt (Wikipedia „Cellulose”, lekérdezve 2026-12-03). Az „olló” az enzim jelképe, a vágások
     sorrendje és üteme szemléltető. -->

## 9. Összefoglalás
- **Szőlőcukor** (C6H12O6): gyűrű, sok OH – édes, jól oldódik.
- **Kondenzáció**: két gyűrű összekapcsolódik, víz lép ki. **Hidrolízis**: víz épül be.
- **Keményítő**: α-kötés, csavarvonal – megemésztjük.
- **Cellulóz**: β-kötés, egyenes szál – nem emésztjük.
- ==Ugyanaz az építőkő, más kötés, más világ.==
- A fehérjék is kondenzációval épülnek (amidkötés).

### Feliratok
- mottó: Ugyanaz az építőkő, más kötés, más világ.
- fotoszintézis: fotoszintézis (napfény)
- légzés: sejtlégzés
- kondenzáció: kondenzáció
- hidrolízis: hidrolízis (enzim)
- kenyér 9: keményítő: megemésztjük
- fa 9: cellulóz: nem emésztjük meg
- reakcióhő: ΔH = #
- energia: a szőlőcukor energiája a légzésben szabadul fel:

### Adatok
- sejtlégzés: C6H12O6(sz) + 6 O2(g) -> 6 CO2(g) + 6 H2O(f)
- sejtlégzés reakcióhője: −2803 kJ/mol
<!-- A szőlőcukor égéshője (= a sejtlégzés teljes reakcióhője, szilárd glükózra, folyékony vízre, 25 °C): ΔH ≈ −2803 kJ/mol.
     Ellenőrzés képződéshőkből (Python, 2026-12-03): ΔfH(α-D-glükóz, sz) = −1273,3; CO2(g) −393,5; H2O(f) −285,8 kJ/mol →
     6 · (−393,5) + 6 · (−285,8) − (−1273,3) = −2802,5 kJ/mol. Más táblázatok −2805…−2808 kJ/mol-t adnak (Wikipedia „Glucose”:
     2805 kJ/mol fűtőérték) – az eltérés 0,2 %. A fotoszintézis bruttó egyenlete ennek a fordítottja (+2803 kJ/mol); a lecke
     ezt az előjel megfordításával írja ki. -->

<!-- Modell-egyszerűsítések és források:
     – 2. lépés: a gyűrűzárás animációja vázlat (a valódi mechanizmus: az 5. szénatom OH-ja az aldehidcsoportra addícionál);
       a Haworth-képlet konvenció (a gyűrű síkja ferdén, a vastag él elöl, a gyűrű szénatomjai a sarkokban, az α/β-forma OH-ja
       lent/fent – tankönyvi konvenció, a D-glükózra). A gyűrű a β-formába zárul (az egyensúlyban ez a gyakoribb).
     – 3. lépés: a szék alakú gyűrű ideális geometriából (tetraéderes szögek, C–C/C–O 1,45–1,53 Å, C–H 1,09 Å, O–H 0,96 Å),
       a lecke kódja számolja; a β-D-glükóz minden szubsztituense ekvatoriális, az α-ban a C1-OH axiális. Az α ⇄ β váltás
       animációja a két végállapotot köti össze – a valóságban a nyílt láncon át megy (a panel így mondja).
     – 4. lépés: a vízmolekulák helye és a hidrogénkötések rajza vázlat; az édességi sávok érzékszervi tartományok.
     – 5. lépés: a kondenzáció animációja vázlat (a kiinduló anyagok és a termék képlete valódi; a lecke ellenőrzi, hogy két
       glükóz − víz = maltóz). A lánc moláris tömegét a lecke számolja: M = n · M(glükóz) − (n − 1) · M(víz); n = 2: 342,30 g/mol
       (maltóz), egy egységre hosszú láncban 162,14 g/mol.
     – 6–8. lépés: a láncok hatszög-rajza vázlat (egy hatszög = egy glükózegység); a csavar menetszáma valódi (6), a menet
       magassága és a gyűrűk mérete nem méretarányos. A cellulózrostban sok száz lánc fekszik egymás mellett – itt három.
       A Lugol-próba színei szemléltetők.
     – Számpéldák (Python, 2026-12-03): M(C6H12O6) = 180,16 g/mol; M(C6H10O5) = 162,14 g/mol; 100 g keményítő → 111,1 g
       szőlőcukor; maltóz C12H22O11 = 342,30 g/mol; légzés ΔH ≈ −2803 kJ/mol.
     – Build-ellenőrzésű egyenletek: maltózképződés, sejtlégzés; a vásznon a KemTx.check is ellenőrzi őket. Build-ellenőrzés
       nélkül (n-es, felirat): a keményítő hidrolízisének egyenlete (8. lépés) – a lecke az n = 1-re és a tömegarányra ellenőrzi.
-->
<!-- kitalált példa: a „cukormentes” keksz Lugol-próbája (tipikus eredmény, nem egy adott termék mérése); a láncok
     egységszáma és a vágások üteme (8. lépés). -->
