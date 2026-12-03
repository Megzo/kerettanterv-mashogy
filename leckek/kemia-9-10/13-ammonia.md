# Hogyan lesz a levegőből kenyér? – az ammóniaszintézis
tantárgy: Kémia · évfolyam: 9–10. · témakör: 5. Elemek és szervetlen vegyületeik

## Közös

### Feliratok
- nagyítás: nagyítás · szemléltetés
- modell bélyeg: modell · időben gyorsítva
- ideális bélyeg: modell · ideális gáz – a valódi hozam kisebb
- vázlat bélyeg: vázlat · nem méretarányos
- tanári bélyeg: tanári bemutató
- tipped: a tipped: #
- képződik jel: képződik: N₂ + 3 H₂ → 2 NH₃
- bomlik jel: bomlik: 2 NH₃ → N₂ + 3 H₂
- nitrogén golyó: nitrogén (N₂)
- hidrogén golyó: hidrogén (H₂)
- ammónia golyó: ammónia (NH₃)
- nyomás kiírás: nyomás: #
- hőmérséklet kiírás: hőmérséklet: #
- egyensúlyi kiírás: NH₃ az egyensúlyban: #
- most kiírás: NH₃ most: #
- hozam tengely: NH₃ (térfogat%)
- nyomás tengely: nyomás (bar)
- hőmérséklet tengely: hőmérséklet (°C)
- idő tengely: idő (s)
- üzemi sáv: üzem
- reaktor: reaktor (vaskatalizátor)

### Adatok
- szintézis egyenlete: N2(g) + 3 H2(g) <=> 2 NH3(g)
- reakcióhő: −91,88 kJ/mol
- reakcióentrópia: −198,1 J/(mol·K)
<!-- forrás: NIST Chemistry WebBook (ammónia: ΔfH° = −45,94 kJ/mol, S° = 192,77 J/(mol·K); N₂: S° = 191,61; H₂: S° = 130,68
     J/(mol·K)), a JANAF-táblázatokkal egyezően. A felírt egyenletre (2 mól NH₃): ΔH = −91,88 kJ/mol, ΔS = −198,1 J/(mol·K).
     A lecke a K-t ebből számolja, ΔH-t és ΔS-t a hőmérséklettől függetlennek véve (modell). -->
- gázállandó: 8,314 J/(mol·K)
- standard nyomás: 1 bar
- üzemi hőmérséklet: 450 °C
- üzemi nyomás: 200 bar
- üzemi hőmérséklet-tartomány: kb. 400–500 °C
- üzemi nyomástartomány: kb. 100–300 bar
<!-- forrás: Wikipedia, „Haber process” (lekérdezve 2026-12-03): a mai szintéziskörök 300–500 °C-on és 60–180 bar-on,
     a régebbi üzemek 250–350 bar-on, 450–550 °C-on dolgoztak; Chemguide („The Haber process”): 400–450 °C, 200 atm
     a tankönyvi kompromisszum. A lecke 450 °C-ot és 200 bart használ alapértéknek – kerek, tipikus tankönyvi értékek. -->
- aktiválási energia katalizátorral: kb. 70 kJ/mol
<!-- nagyságrend: a vas alapú referencia-katalizátor látszólagos aktiválási energiája kb. 70 kJ/mol (RSC Sustainable Energy
     & Fuels 2024, d4se00254g; a szakirodalomban 40–100 kJ/mol között szóródik). A lecke ebből csak a beállási idő
     hőmérsékletfüggését számolja (Arrhenius-tényező, 450 °C-hoz viszonyítva) – modell. -->
- ammónia képződési lg K: 400 K: 0,776 · 500 K: −0,501 · 600 K: −1,382 · 700 K: −2,029 · 800 K: −2,524 · 900 K: −2,916
<!-- forrás: NIST-JANAF Thermochemical Tables, ammónia (H-083), log Kf (½ N₂ + 3/2 H₂ ⇌ NH₃), lekérdezve 2026-12-03.
     Ebből a „mért adatokból számolva” görbe: a felírt egyenlet K-ja = 10^(2 · lg Kf), lg Kf az 1/T-ben lineárisan
     interpolálva; ideális gáz. 200 bar-on: 300 °C 62,1 %, 400 °C 35,8 %, 500 °C 17,5 %, 600 °C 8,3 % (Pythonnal, 2026-12-03)
     – egyezik a Haber-féle klasszikus táblázattal (62,8 / 36,3 / 17,6 / 8,25 %). -->

## 1. Tippelj: hol lesz a legtöbb ammónia?
A búza nitrogénjét a műtrágya pótolja. A műtrágya ammóniából készül, az ammónia a levegő nitrogénjéből.

==Melyik hőmérsékleten lesz a legtöbb ammónia az egyensúlyi keverékben?== Tippelj!

> megjegyzés: Az 5. lépésben kiderül, és az is, miért nem ott dolgozik az üzem.

### Feliratok
- kérdés 1: Hogyan lesz a levegőből kenyér?
- lánc levegő: levegő
- lánc gyár: ammóniagyár
- lánc műtrágya: műtrágya
- lánc búza: búza
- lánc kenyér: kenyér
- tipp kérdés: Hol lesz a legtöbb ammónia az egyensúlyban?
- tipp feltétel: azonos nyomáson (#), ha bármeddig várhatsz
- tipp gomb: Szerintem #-on
- kiderül: Az 5. lépésben kiderül!

### Adatok
- tippelhető hőmérsékletek: 25; 200; 450 °C

## 2. A nitrogén: mindenhol ott van, mégis elérhetetlen
A levegő {levegő nitrogéntartalma}-a nitrogén, a növények mégsem tudják felvenni. ==A N2 két atomját hármas kötés tartja össze==: felbontásához {nitrogén kötésenergiája} kell.

A növény csak a megkötött nitrogént veszi fel a talajból, ammónium- vagy nitrátionként.

> megjegyzés: A villám és a pillangósvirágúak gyökerén élő baktériumok is megkötnek nitrogént, de a mai mezőgazdaságnak ez kevés.

### Feliratok
- levegő arány: a levegő #-a nitrogén (N₂)
- hármas kötés: N≡N: hármas kötés
- forgasd: húzással forgathatod
- kötés cím: kötésenergia (kJ/mol)
- kötés NN: N≡N
- kötés OO: O=O
- kötés HH: H–H
- kötés NH: N–H
- talaj: talaj
- ammóniumion: NH4^+
- nitrátion: NO3^-
- levegő N2: N₂ a levegőben: nem jut be
- tévhit 2: „A növény a levegő nitrogénjét veszi fel.”
- helyes 2: Csak megkötve, ionként, a talajból.

### Adatok
- levegő nitrogéntartalma: 78,08 %
- nitrogén kötésenergiája: 945 kJ/mol
- oxigén kötésenergiája: 498 kJ/mol
- hidrogén kötésenergiája: 436 kJ/mol
- N–H kötésenergia: 391 kJ/mol
<!-- forrás: a levegő N₂-tartalma térfogat%-ban (száraz levegő; mint a kemia-7-8/11-levego leckében). Kötésenergiák (298 K):
     N≡N 945, O=O 498, H–H 436 kJ/mol – CRC Handbook, „Bond dissociation energies”; az N–H az ammónia átlagos
     kötésenergiája (atomizációs entalpia / 3 = 390,9 kJ/mol, a fenti adatokból és ΔfH(NH₃)-ból Pythonnal számolva). -->

## 3. A szintézis: négy molekulából kettő
Vaskatalizátoron a nitrogén és a hidrogén ammóniává alakul: N2 + 3 H2 <=> 2 NH3. ==Négy molekulából kettő lesz==, és a reakció exoterm: ΔH = {reakcióhő}.

A nagyítóban mindkét irány zajlik: az ammónia vissza is bomlik. Egyensúly áll be, nem alakul át minden.

> megjegyzés: A ΔH a felírt egyenletre vonatkozik: 2 mól ammónia képződésére.

### Feliratok
- ablak feltétel: # · # · vaskatalizátor
- négy molekula: 4 molekula
- két molekula: 2 molekula
- exoterm: exoterm: ΔH = #
- db nitrogén: N₂: # db
- db hidrogén: H₂: # db
- db ammónia: NH₃: # db
- molekulaszám: molekulák: # → #
- arány cím: ammónia a keverékben (térfogat%)
- egyensúly jel: egyensúly
- újra gomb: Újra
- tévhit 3: „Végül minden ammóniává alakul.”
- helyes 3: Egyensúly áll be: csak egy része.

## 4. Nyomás: a kevesebb molekula felé
Húzd a nyomás-csúszkát! Ugyanakkora térben ==a kevesebb molekula kisebb nyomást kelt==. Összenyomáskor ezért az az irány kerül előnybe, amelyben négy molekulából kettő lesz: több ammónia keletkezik.

Ez a legkisebb kényszer elve. A görbe modell: a valódi hozam kisebb.

### Feliratok
- nyomás csúszka: nyomás
- hozam p cím: egyensúlyi NH₃ #-on
- molekula cím: Melyik oldalon kevesebb a molekula?
- bal oldal: bal oldal: 4 molekula
- jobb oldal: jobb oldal: 2 molekula
- nagy nyomás: nagy nyomás → a 2 molekulás oldal felé
- kis nyomás: kis nyomás → a 4 molekulás oldal felé

## 5. Hőmérséklet: hidegben több, de lassan
Az ammónia képződése exoterm, ezért melegítéskor a hőt elnyelő bomlás kerül előnybe: ==hidegben több ammónia van az egyensúlyban==.

Csakhogy hidegben a reakció nagyon lassú. Az üzem ezért kompromisszumot köt: {üzemi hőmérséklet-tartomány}-on elég sok ammónia keletkezik, elég gyorsan.

### Feliratok
- hőmérséklet csúszka: hőmérséklet
- hozam T cím: egyensúlyi NH₃ #-on
- modell görbe: modell (állandó ΔH)
- pontos görbe: mért adatokból számolva
- idő cím: beállási idő (450 °C-on = 1)
- beállás kiírás: beállási idő: #
- válasz 5: A legtöbb 25 °C-on lenne – csak ott alig halad.
- tévhit 5a: „Melegben mindig több a termék.”
- helyes 5a: Exoterm reakciónál kevesebb!
- tévhit 5b: „Az üzem ott dolgozik, ahol a legtöbb.”
- helyes 5b: Kompromisszum: elég sok, elég gyorsan.

## 6. A katalizátor: gyorsít, de nem tol
Kapcsold ki és be a vaskatalizátort! A vas felületén a N2 atomjaira bomlik, ehhez sokkal kevesebb energia kell. Katalizátor nélkül a reakció gyakorlatilag el sem indul.

==A katalizátor mindkét irányt gyorsítja==: az egyensúly hamarabb áll be, de ugyanannyi ammóniával. A hozamgörbe nem változik.

### Feliratok
- katalizátor gomb: Katalizátor ki / be
- újra 6: Újra
- katalizátor be: vaskatalizátor: BE
- katalizátor ki: vaskatalizátor: KI
- most cím: NH₃ a reaktorban (térfogat%)
- egyensúlyi vonal: egyensúly: #
- nem indul: katalizátor nélkül: nem indul el
- változatlan: a hozamgörbe nem változik
- tévhit 6: „A katalizátor több ammóniát ad.”
- helyes 6: Csak hamarabb jut ugyanoda.

## 7. Az ammónia: szúrós, lúgos, nagyon jól oldódik
Az ammónia szúrós szagú, mérgező, maró gáz. ==Egy térfogat víz {ammónia oldhatósága 20 °C-on} ammóniát old.==

Szökőkút: néhány csepp víz feloldja a lombik gázát, a nyomás leesik, a légnyomás felnyomja a vizet. Az oldat lúgos: NH3 + H2O <=> NH4^+ + OH^-.

> megjegyzés: Tanári bemutató, elszívófülkében.

### Feliratok
- szökőkút gomb: Szökőkút!
- tulajdonság 1: színtelen, szúrós szagú gáz
- tulajdonság 2: könnyebb a levegőnél: # < #
- tulajdonság 3: 1 térfogat víz: # NH₃ (20 °C)
- tulajdonság 4: vizes oldata lúgos
- lombik: lombik ammóniagázzal
- főzőpohár: víz + fenolftalein
- lépés a: néhány csepp víz befecskendezve
- lépés b: a gáz feloldódik: a nyomás leesik
- lépés c: a légnyomás felnyomja a vizet
- lúgos jel: lúgos: rózsaszín
- ammónia jelek: GHS04, GHS05, GHS06, GHS09
- ghs gáz: nyomás alatti gáz
- ghs maró: maró
- ghs mérgező: mérgező
- ghs környezet: környezetre veszélyes

### Adatok
- ammónia moláris tömege: 17,03 g/mol
- levegő átlagos moláris tömege: 28,96 g/mol
- ammónia oldhatósága 20 °C-on: kb. 700 térfogat
- ammónia oldódása: NH3 + H2O <=> NH4^+ + OH^-
<!-- forrás: oldhatóság – a szökőkút-kísérlet leírásai 20 °C-ra 702 térfogatot adnak (1 dm³ víz kb. 700 dm³ NH₃-gázt old);
     az RSC (edu.rsc.org, „Ammonia fountain demonstration”) laboratóriumi körülményekre „legalább 800 cm³ / 1 cm³” értéket ír –
     ezért „kb.”. GHS: vízmentes ammónia, CLP-index 007-001-00-5 – Flam. Gas 2 (H221, piktogram nélkül), Press. Gas (H280),
     Acute Tox. 3 (H331), Skin Corr. 1B (H314), Aquatic Acute 1 (H400) → GHS04, GHS05, GHS06, GHS09 (Air Liquide
     biztonsági adatlap, lekérdezve 2026-12-03). -->

## 8. Műtrágya: ammóniából salétromsav, majd só
Az ammóniát platinakatalizátoron salétromsavvá alakítják. ==Ammóniával közömbösítve ammónium-nitrát, nitrogénműtrágya lesz.==

Becslés szerint minden második ember ennek köszönheti az élelmét.

> megjegyzés: Kettős arc: salétromsavból robbanóanyag is készül; a fölös műtrágya a vizekbe mosódik.

### Feliratok
- következő gomb: Következő reakció
- név ammónia: ammónia
- név NO: nitrogén-monoxid
- név NO2: nitrogén-dioxid
- név salétromsav: salétromsav
- név ammónium-nitrát: ammónium-nitrát
- tul NO: színtelen gáz
- tul NO2: barna, mérgező gáz
- tul salétromsav: erős sav
- tul ammónium-nitrát: só: műtrágya
- platina: Pt-katalizátor
- zsák: N · P · K
- NPK: nitrogén, foszfor, kálium: a fő tápanyagok
- emberek cím: 100 emberből kb. # ennek köszönheti az élelmét
- emberek év: becslés, 2008 (Erisman et al.)

### Adatok
- ammónia égése: 4 NH3 + 5 O2 -> 4 NO + 6 H2O
- nitrogén-monoxid oxidációja: 2 NO + O2 -> 2 NO2
- salétromsav képződése: 4 NO2 + O2 + 2 H2O -> 4 HNO3
- ammónium-nitrát képződése: NH3 + HNO3 -> NH4NO3
- Haber–Bosch-nitrogénből élők aránya: 48 % (2008, frissítendő)
<!-- forrás: J. W. Erisman, M. A. Sutton, J. Galloway, Z. Klimont, W. Winiwarter: How a century of ammonia synthesis changed
     the world. Nature Geoscience 1, 636–639 (2008), doi:10.1038/ngeo325 – 2000-re 44 % (Smil becslése), 2008-ra 48 %.
     Becslés, nem mérés; a vásznon „becslés, 2008” felirattal. -->

## 9. Összefoglalás: levegőből kenyér
- **nyomás:** nagy nyomáson több az ammónia – négy molekulából kettő lesz
- **hőmérséklet:** hidegben több, de lassan; az üzem {üzemi hőmérséklet-tartomány}-on dolgozik
- **katalizátor:** gyorsít, de nem tolja el az egyensúlyt
- **műtrágya:** NH3 → HNO3 → NH4NO3

==Levegőből kenyér: a vas felületén felbomló hármas kötés az emberiség felét táplálja.==

### Feliratok
- ö cím 1: nyomás
- ö szöveg 1: Nagy nyomáson több ammónia: 4 molekulából 2 lesz.
- ö cím 2: hőmérséklet
- ö szöveg 2: Hidegben több, de lassú: az üzem 400–500 °C-on dolgozik.
- ö cím 3: katalizátor
- ö szöveg 3: Mindkét irányt gyorsítja: hamarabb, de ugyanoda.
- ö cím 4: műtrágya
- ö szöveg 4: NH₃ → HNO₃ → NH₄NO₃: minden második ember élelme.
- ö válasz: A levegő nitrogénjéből ammónia, abból műtrágya, abból kenyér.

<!-- Modell-egyszerűsítések és források:
  - Hozamgörbék (4–6. lépés): ideális gáz, 1 : 3 arányú N₂–H₂ betáplálás, ΔH és ΔS a hőmérséklettől független (a 298 K-es
    NIST-értékek), standard nyomás 1 bar. K = exp(−(ΔH − T·ΔS) / (R·T)); az egyensúlyi összetétel az átalakulási fokból
    (felezéssel). Pythonnal ellenőrizve (2026-12-03), egyensúlyi NH₃-arány: 200 bar-on 300 °C 68,1 %, 400 °C 46,2 %,
    450 °C 36,5 %, 500 °C 28,4 %; 400 °C-on 50 bar 23,4 %, 100 bar 34,4 %, 300 bar 53,0 %; 25 °C, 1 bar 93,8 % –
    a terv számaival egyezik. Az L.checks() ugyanezeket a JS-modellen is ellenőrzi.
  - A modell túlbecsül: a valóságban a reakcióhő magas hőmérsékleten nagyobb abszolút értékű, ezért a valódi K kisebb.
    A 5–6. lépés szaggatott görbéje a JANAF-táblázat K-jából számolt (ideális gáz) érték: 450 °C, 200 bar → 25,3 % a modell
    36,5 %-a helyett. Nagy nyomáson a nem ideális viselkedés kissé növeli a hozamot – ezt egyik görbe sem tartalmazza.
    A vásznon „modell · ideális gáz – a valódi hozam kisebb” bélyeg.
  - Az ipari reaktorban a gáz egyszeri áthaladáskor nem éri el az egyensúlyt (kb. 15 % NH₃ – Wikipedia, „Haber process”);
    az ammóniát lehűtve kiválasztják, a maradékot visszavezetik. A lecke ezt nem mutatja.
  - Részecskeablak (KemEq): 12 N₂ + 36 H₂ golyó egyetlen térben; a sebességek tömeghatás-kinetikával (odaalakulás
    ∝ n(N₂) · n(H₂)³, visszaalakulás ∝ n(NH₃)²), a sebességi állandók aránya úgy választva, hogy az egyensúly a fenti
    modell összetételét adja (a nyomás csak ezen az arányon keresztül hat; a golyók sűrűsége nem a nyomást mutatja).
    Időskála: modell („időben gyorsítva”), 450 °C-on kb. 6 s alatt 90 %. Az ablakban 0,15 golyónál kisebb egyensúlyi
    NH₃-mennyiséget 0,15-nek vesz, és a visszaalakulás sebességi állandóját 15-re korlátozza (mindkét állandót arányosan
    csökkentve: az egyensúly ugyanaz, csak lassabban áll be) – a numerikus stabilitás miatt, kis nyomáson.
  - Beállási idő (5. lépés): csak az Arrhenius-tényező, 70 kJ/mol-os aktiválási energiával (nagyságrend), 450 °C-hoz
    viszonyítva: 25 °C → 1,6 · 10⁷, 200 °C → 470, 300 °C → 21, 400 °C → 2,4, 500 °C → 0,47, 600 °C → 0,13.
  - Katalizátor nélkül a modell sebessége 0 („gyakorlatilag el sem indul”; Wikipedia „Haber process”: katalizátor nélkül
    „nem észlelhető sebességgel” megy). A mechanizmus (disszociatív adszorpció a vas felületén) egy mondat.
  - Szökőkút (7. lépés): vázlat, tanári bemutató; mennyiség, lépéssor nincs.
  - 8. lépés: az Ostwald-eljárás egyszerűsített bruttó egyenletei (a 3. egyenlet a NO₂ elnyeletése levegővel); az
    ammónium-nitrát más felhasználását nem részletezzük (szerkesztői elv). „Minden második ember”: Erisman et al. 2008, 48 %.
  - Build-ellenőrzésű egyenletek: szintézis egyenlete, ammónia oldódása, ammónia égése, nitrogén-monoxid oxidációja,
    salétromsav képződése, ammónium-nitrát képződése; a vásznon a KemTx.check is ellenőrzi őket (L.checks).
-->
