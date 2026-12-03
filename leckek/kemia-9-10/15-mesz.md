# Hogyan lesz a mészkőből mész, majd újra kő? – a mész körforgása
tantárgy: Kémia · évfolyam: 9–10. · témakör: 6. Kémia az ipari termelésben és a mindennapokban

## Közös

### Feliratok
- nagyítás: nagyítás · szemléltetés
- modell bélyeg: modell · hőcsere nélkül
- egyensúly bélyeg: modell · ideális oldat, 10 °C, időben gyorsítva
- vázlat bélyeg: vázlat · nem méretarányos
- nagyságrend bélyeg: nagyságrend
- kitalált bélyeg: kitalált adat · nagyságrend
- tanári bélyeg: tanári bemutató · védőszemüveg!
- tilos bélyeg: NE PRÓBÁLD KI
- név mészkő: mészkő
- név égetett mész: égetett mész
- név oltott mész: oltott mész
- név habarcs: megkötött habarcs = mészkő
- név szén-dioxid: szén-dioxid
- név víz: víz
- endoterm: endoterm: ΔH = #
- exoterm: exoterm: ΔH = #
- tipped: a tipped: #
- valójában: valójában: #

### Adatok
- mészkő moláris tömege: 100,09 g/mol
- égetett mész moláris tömege: 56,08 g/mol
- oltott mész moláris tömege: 74,09 g/mol
- szén-dioxid moláris tömege: 44,01 g/mol
- víz moláris tömege: 18,02 g/mol
<!-- forrás: a moláris tömegek az IUPAC-atomtömegekből (Ca 40,078; C 12,011; O 15,999; H 1,008), Pythonnal számolva
     (2026-12-03): CaCO₃ 100,086 · CaO 56,077 · Ca(OH)₂ 74,092 · CO₂ 44,009 · H₂O 18,015 g/mol. Az L.checks() a lecke
     KEM_ELEMEK-táblájából is újraszámolja őket. -->
- kalcit képződéshője: −1207,6 kJ/mol
- kalcium-oxid képződéshője: −634,9 kJ/mol
- kalcium-hidroxid képződéshője: −985,2 kJ/mol
- szén-dioxid képződéshője: −393,51 kJ/mol
- víz képződéshője: −285,83 kJ/mol
<!-- forrás: standard képződéshők 25 °C-on – NIST Chemistry WebBook / CODATA (a terv 15-ös briefjében rögzítve,
     2026-12-03): kalcit −1207,6 · CaO −634,9 · Ca(OH)₂ −985,2 · CO₂(g) −393,51 · H₂O(f) −285,83 kJ/mol. A lecke ezekből
     számolja a három reakcióhőt (Hess-tétel), és összeveti az alábbi kerekített értékekkel. -->
- mészégetés reakcióhője: +179,2 kJ/mol
- oltás reakcióhője: −64,5 kJ/mol
- kötés reakcióhője: −114,7 kJ/mol
<!-- Pythonnal (2026-12-03): −634,9 − 393,51 + 1207,6 = +179,19; −985,2 + 634,9 + 285,83 = −64,47;
     −1207,6 − 285,83 + 985,2 + 393,51 = −114,72 kJ/mol; −64,47 + (−114,72) = −179,19 (a kör zárt). Irodalmi
     összevetés: a CaCO₃ bomlására termogravimetriával 178,98 ± 0,45 kJ/mol-t mértek (a feladat „≈ +178”-a). -->
- mészégetés egyenlete: CaCO3(sz) -> CaO(sz) + CO2(g)
- bomlás egyensúlya: CaCO3(sz) <=> CaO(sz) + CO2(g)
- oltás egyenlete: CaO(sz) + H2O(f) -> Ca(OH)2(sz)
- kötés egyenlete: Ca(OH)2(sz) + CO2(g) -> CaCO3(sz) + H2O(f)
- cseppkő egyenlete: CaCO3(sz) + CO2(aq) + H2O(f) <=> Ca^2+(aq) + 2 HCO3^-(aq)
- bomlási hőmérséklet: kb. 900 °C
- égetési hőmérséklet-tartomány: kb. 900–1200 °C
<!-- forrás: a CaCO₃ ⇌ CaO + CO₂ egyensúlyi (bomlási) CO₂-nyomása: p(atm) ≈ 4,083 · 10⁷ · exp(−20474 K / T) – empirikus
     termokémiai illesztés (pl. Valverde et al., Phys. Chem. Chem. Phys. 2015, C5CP02715B; a sevillai IDUS „Limestone
     calcination” cikk ugyanezt adja). Pythonnal (2026-12-03): 1 atm-nál 895 °C, 1 bar-nál 894 °C → „kb. 900 °C”; E. H. Baker
     (J. Chem. Soc. 1962, 464) mérése is 1 atm-t ad 900 °C körül. Az ipari mészégetés 900–1200 °C-on folyik (kemencetípustól
     függően) – tankönyvi tartomány, nagyságrend. -->
- bomlási nyomás szorzója: 4,083 · 10^7 atm
- bomlási nyomás hőmérséklet-állandója: 20 474 K
- egy atmoszféra: 1,01325 bar
- levegő CO2-tartalma: 0,042 % (2024, frissítendő)
<!-- forrás: NOAA Global Monitoring Laboratory, a légköri CO₂ globális éves átlaga 2024-ben kb. 423 ppm = 0,042 térfogat%.
     Ebből a lecke: a levegő CO₂-jének parciális nyomása kb. 4,3 · 10⁻⁴ bar; ennél a bomlási nyomás kb. 536 °C-on nagyobb
     (Pythonnal, 2026-12-03) – alatta a mész a levegőből CO₂-t köt meg. -->

## 1. Tippelj: mennyi CO₂ száll el?
A mészkőből égetéssel mész lesz, abból vízzel oltott mész, a falon pedig újra kő. Az égetéskor gáz távozik.

==Ha 1 tonna mészkövet kiégetnek, hány kilogramm szén-dioxid száll el a kéményen?== Húzd a csúszkát a tippedre!

> megjegyzés: A 2. lépésben kiszámoljuk. Gondolj a képletre: mi marad, mi távozik?

### Feliratok
- kérdés 1: Hogyan lesz a mészkőből mész, majd újra kő?
- tipp kérdés: 1 t mészkő → hány kg CO₂ száll el?
- tipp csúszka: a tippem (kg CO₂)
- tipp kiírás: a tippem: #
- még nincs tipp: Húzd a csúszkát!
- kiderül: A 2. lépésben kiderül!
- egy tonna: 1 t mészkő
- mérleg: mérleg
- kémény kérdés: ? kg CO₂

## 2. Mészégetés: a kő 44 %-a elszáll
A kemencében a mészkő {bomlási hőmérséklet} fölött elbomlik: CaCO3 -> CaO + CO2. A reakció endoterm, ΔH = {mészégetés reakcióhője}.

==1 tonna mészkőből 560 kg égetett mész marad, 440 kg CO₂ elszáll.== Húzd a csúszkát: a vászon számol.

képlet: `n = m/M`

### Feliratok
- kemence: aknás kemence
- zóna 1: előmelegítés
- zóna 2: égetés
- zóna 3: hűtés
- be: mészkő be
- ki: égetett mész ki
- füst: CO₂ + füstgáz
- tömeg csúszka: mészkő tömege
- mérleg cím: tömegmérleg
- sor n: n(CaCO₃) = # mol
- sor CaO: m(CaO) = # mol · # = #
- sor CO2: m(CO₂) = # mol · # = #
- sor hő: elnyelt hő: # mol · # = #
- megmarad: a tömeg megmarad: #
- tévhit 2: „A mész és a mészkő ugyanaz.”
- helyes 2: Két anyag: CaCO₃ és CaO.

## 3. Miért kell 900 °C?
A bomlás megfordítható: CaCO3 <=> CaO + CO2. Minden hőmérséklethez tartozik egy egyensúlyi CO₂-nyomás.

==Ha a környezet CO₂-nyomása ennél kisebb, a mészkő bomlik; ha nagyobb, a mész CO₂-t köt meg.== Tiszta CO₂-ban (1 bar) ez {bomlási hőmérséklet} – mint a víz forráspontja.

> megjegyzés: Húzd a hőmérsékletet szobahőmérsékletig! Mit csinál ott a mész a levegőn?

### Feliratok
- hőmérséklet csúszka: hőmérséklet
- nyomás tengely: egyensúlyi p(CO₂) (bar)
- hőmérséklet tengely: hőmérséklet (°C)
- egy bar vonal: tiszta CO₂: 1 bar
- levegő vonal: levegő: # CO₂
- fent: CaCO₃ a stabil
- lent: CaO + CO₂ a stabil
- p kiírás: egyensúlyi p(CO₂) #-on: #
- levegőn: levegőn (# CO₂):
- tiszta CO2-ban: tiszta CO₂-ban (1 bar):
- bomlik: bomlik
- köt: CO₂-t köt meg
- nem bomlik: nem bomlik
- tégely: mészkődarab a kemencében
- hővel: hővel: bomlik, CO₂ távozik
- hidegen: hidegen: a mész visszaköti a CO₂-t

## 4. Oltás: forr a víz
Az égetett mész vízzel hevesen reagál: CaO + H2O -> Ca(OH)2, ΔH = {oltás reakcióhője}. ==Annyi hő szabadul fel, hogy a víz felforrhat.==

Húzd a víz-csúszkát! Kevés víznél forrás, sok víznél langyos mésztej. Az oltott mész erősen lúgos: szembe kerülve súlyosan károsítja.

> megjegyzés: Csak tanári bemutató, védőszemüveggel. A görbe modell: hőcsere nélkül.

### Feliratok
- víz csúszka: víz 1 kg égetett mészhez
- pohár: égetett mész + víz
- hő kiírás: 1 kg CaO-ból felszabaduló hő: #
- legmagasabb: legmagasabb hőmérséklet: #
- elforr: elforr: # víz
- nem forr: nem forr fel
- T tengely: hőmérséklet (°C)
- x tengely: átalakult CaO (%)
- plató: forrás: a hőmérséklet nem nő tovább
- gőz: gőz
- ghs jelek: GHS05, GHS07
- ghs maró: súlyos szemkárosodás
- ghs irritáló: bőr- és légúti irritáció
- tévhit 4: „Az oltott mész csak fehér festék.”
- helyes 4: Erősen lúgos: a szemet károsítja.

### Adatok
- kezdő hőmérséklet: 20 °C
- víz fajhője: 4,18 J/(g·°C)
- oltott mész fajhője: 1,18 J/(g·°C)
- víz párolgáshője: 2257 J/g
- víz forráspontja: 100 °C
- oltóvíz alapértéke: 2 kg
<!-- forrás: Ca(OH)₂ hőkapacitása 25 °C-on 87,5 J/(mol·K) (NIST Chemistry WebBook) → 1,18 J/(g·°C); a víz párolgáshője
     100 °C-on 2257 J/g. GHS: kalcium-oxid és kalcium-hidroxid – a gyártói biztonsági adatlapok szerint Skin Irrit. 2 (H315),
     Eye Dam. 1 (H318), STOT SE 3 (H335) → GHS05, GHS07 (nincs harmonizált CLP-besorolás; egyes bejelentők további
     H-mondatokat is adnak – lekérdezve 2026-12-03). -->

## 5. A habarcs köt: mészkő lesz a falon
A habarcs oltott mészből, homokból és vízből áll. Nem csak kiszárad: ==a levegő CO₂-jével újra mészkővé alakul==: Ca(OH)2 + CO2 -> CaCO3 + H2O.

A CO₂ kívülről hatol befelé, egyre lassabban – évekig tart. A felszabaduló víztől „izzad” a friss fal.

> megjegyzés: Fenolftaleinnel lefújva a még lúgos rész rózsaszín – így mérik a megkötött réteget.

### Feliratok
- idő csúszka: idő
- nap formátum: # nap
- év formátum: # év
- tégla: tégla
- vakolat: mészvakolat
- levegő: levegő: CO₂ be
- front kiírás: megkötött réteg: #
- front tengely: megkötött réteg (mm)
- idő tengely 5: idő (nap)
- rózsaszín: rózsaszín: még Ca(OH)₂ – lúgos
- színtelen: színtelen: már CaCO₃
- metszet: fenolftaleinnel lefújt metszet
- víz ki: H₂O ki
- mérleg 5: 1 kg Ca(OH)₂ + # CO₂ → # CaCO₃ + # víz
- nehezebb: a megkötött habarcs nehezebb lesz
- tévhit 5: „A habarcs kiszárad, mint a sár.”
- helyes 5: Kémiailag köt: CO₂-t vesz fel.

### Adatok
- vakolat vastagsága: 25 mm
- megkötött réteg egy év alatt: kb. 20 mm
<!-- kitalált példa: a karbonátosodás mélysége a diffúzió miatt jó közelítéssel az idő négyzetgyökével nő (x = k · √t). A k a
     habarcs összetételétől, nedvességétől, pórusaitól függ; a lecke egy szemléltető értékkel számol (1 év → 20 mm),
     a vásznon „kitalált adat · nagyságrend” bélyeggel. Vastag falazóhabarcs belseje évtizedekig is lúgos maradhat. -->

## 6. A kör bezárul – de a kemence fűtése nem
Kattints a kör állomásaira! A kiégetett CO₂-t a habarcs évek alatt visszaköti: ==a kémiai mérleg nulla==, a hő is: {oltás reakcióhője} + ({kötés reakcióhője}) = −179,2 kJ/mol.

A kemence fűtésekor viszont a tüzelőanyag CO₂-je nem jön vissza. Válts tüzelőt, állítsd a hatásfokot!

### Feliratok
- kattints: Kattints egy állomásra!
- nyíl égetés: égetés
- nyíl oltás: oltás
- nyíl kötés: kötés a falon
- tömeg kiírás: # kg
- részecske CaCO3: ionrács: Ca²⁺ és CO₃²⁻
- részecske CaO: ionrács: Ca²⁺ és O²⁻
- részecske CaOH2: rétegrács: Ca²⁺ és OH⁻
- hess: a kör hője: # + # + # = 0
- tüzelő gomb: Tüzelő: földgáz ⇄ szén
- hatásfok csúszka: a kemence hatásfoka
- földgáz: földgáz
- szén: szén
- mérleg 6 cím: CO₂ 1 t mészkő kiégetésekor
- mészkőből: a mészkőből: #
- visszajön: a habarcs visszaköti
- tüzelőből: a tüzelőből: #
- nem jön vissza: nem jön vissza
- hőigény: a bomlás hőigénye: #
- elégetett: a tüzelő hője: # (#)

### Adatok
- földgáz CO2-kibocsátása: 56,1 kg/GJ
- szén CO2-kibocsátása: 94,6 kg/GJ
- kemence hatásfoka: kb. 65–87 %
- hatásfok alapértéke: 80 %
<!-- forrás: IPCC 2006 Guidelines, Vol. 2, 1. fejezet, 1.4 táblázat: alapértelmezett kibocsátási tényezők – földgáz 56 100 kg
     CO₂/TJ, feketeszén (bitumenes) 94 600 kg CO₂/TJ. A mészégető kemencék hőhatásfoka (a bomlás hőigénye / a tüzelő hője):
     párhuzamos áramú regeneratív aknás kemence kb. 87 %, gyűrűs aknás kb. 77 %, egyszerű aknás kb. 65 % (Piringer:
     Lime shaft kilns, Energy Procedia 2017) – nagyságrend. 1 t mészkő bomlásához 9991 mol · 179,2 kJ/mol = 1,79 GJ kell;
     80 %-os hatásfokkal 2,24 GJ tüzelő → földgázzal 126 kg, szénnel 212 kg CO₂ (Pythonnal, 2026-12-03). -->

## 7. Cement és beton
A cement is mészkőből készül: agyaggal együtt {klinkerégetés hőmérséklete}-on égetik, majd őrlik. A beton cementből, homokból, kavicsból és vízből áll.

==A cementgyártás a világ CO₂-kibocsátásának kb. {cementgyártás részesedése}-a== – és ennek kb. fele magából a mészkőből jön, nem a tüzelőből.

> megjegyzés: A beton nem CO₂-vel köt, mint a habarcs: a cement ásványai vízzel alakulnak át.

### Feliratok
- beton cím: a beton metszete
- komp cement: cement
- komp víz: víz
- komp adalék: homok és kavics
- összetétel cím: összetétel (térfogat%)
- világ cím: a világ 100 t CO₂-jából kb. # t a cementé
- világ év: 2015 (Chatham House, 2018)
- cement CO2 cím: honnan jön a cement CO₂-je?
- rész folyamat: a mészkő bomlásából: #
- rész tüzelő: a kemence tüzeléséből: #
- rész egyéb: bányászat, szállítás: #
- klinker: klinker = mészkő + agyag, #
- tévhit 7: „A cement CO₂-je csak a tüzelőből jön.”
- helyes 7: Kb. fele a mészkő bomlásából.

### Adatok
- klinkerégetés hőmérséklete: kb. 1450 °C
- cementgyártás részesedése: 8 % (2015, frissítendő)
- cement CO2 a bomlásból: 50 %
- cement CO2 a tüzelésből: 40 %
- cement CO2 egyéb: 10 %
- beton cementtartalma: 10–15 %
- beton víztartalma: 15–20 %
- beton adaléktartalma: 60–75 %
<!-- forrás: J. Lehne, F. Preston: Making Concrete Change – Innovation in Low-carbon Cement and Concrete, Chatham House, 2018
     („around 8 per cent of global CO₂ emissions”; „more than 50 per cent … intrinsically linked to the cement production
     process”); Carbon Brief, „Q&A: Why cement emissions matter for climate change” (2018): kb. fele folyamat-, 40 %
     tüzelési, 10 % bányászati és szállítási kibocsátás (lekérdezve 2026-12-03). A beton összetétele térfogat%-ban:
     Portland Cement Association („cement 10–15 %, víz 15–20 %, adalék 60–75 %”; a maradék bezárt levegő) – a vásznon a
     tartományok közepe. A klinkerégetés kb. 1450 °C-a tankönyvi érték. -->

## 8. Cseppkő: ugyanaz a reakció oda-vissza
A talaj levegőjében sok a CO₂: a beszivárgó víz feloldja a mészkövet. A barlang levegőjében kevesebb: a cseppből CO₂ távozik, ==az egyensúly visszafelé tolódik, és mészkő válik ki.==

CaCO3 + CO2 + H2O <=> Ca^2+ + 2 HCO3^-

Húzd a barlangi CO₂-csúszkát! Mikor old a csepp?

> megjegyzés: A vízkő is így válik ki a forraló vízből.

### Feliratok
- barlang csúszka: CO₂ a barlang levegőjében
- talaj: talaj: CO₂ #
- kőzet: mészkő
- barlang: barlang: CO₂ #
- kiválik: kiválik – a cseppkő nő
- oldódik: oldódik – a cseppkő fogy
- egyensúlyban: egyensúlyban – nem változik
- jel Ca: kalciumion (Ca²⁺)
- jel HCO3: hidrogén-karbonát-ion (HCO₃⁻)
- jel CO2: szén-dioxid (CO₂)
- kalcit: kivált kalcit
- oldott tengely: oldott Ca²⁺ (mmol/dm³)
- pco2 tengely: CO₂ a levegőben (%)
- egyensúlyi görbe: egyensúlyi oldhatóság
- talajvíz pont: talajvíz
- csepp pont: a csepp most
- kiválik jel: kiválik: Ca²⁺ + 2 HCO₃⁻ → …
- oldódik jel: oldódik: CaCO₃ + CO₂ + H₂O → …
- tévhit 8: „A cseppkő a víz párolgásától nő.”
- helyes 8: A CO₂ távozása választja ki.

### Adatok
- talajlevegő CO2-tartalma: kb. 2 %
- barlangi CO2 alapértéke: 0,3 %
- kalcit-egyensúly állandója 10 °C-on: −5,66
- szén-dioxid oldhatósági állandója 10 °C-on: −1,27
<!-- forrás: L. N. Plummer, E. Busenberg: Geochim. Cosmochim. Acta 46 (1982) 1011–1040 – a hőmérsékletfüggő egyenleteikből
     10 °C-ra (Pythonnal, 2026-12-03): lg K_H = −1,269 (mol/(dm³·atm)), lg K₁ = −6,463, lg K₂ = −10,488, lg K_kalcit = −8,410;
     a CaCO₃(sz) + CO₂(g) + H₂O ⇌ Ca²⁺ + 2 HCO₃⁻ állandója lg K = −5,655. Ideális oldatban (aktivitási tényező nélkül)
     c(Ca²⁺) = (K · p(CO₂) / 4)^(1/3): 2 % CO₂ → 2,23 mmol/dm³ (223 mg/dm³ CaCO₃), 0,3 % → 1,18, 0,042 % → 0,61 mmol/dm³.
     A lecke a kerekített lg K = −5,66-tal számol: 2 % → 2,22 mmol/dm³ (az eltérés 0,5 %).
     A talajlevegő CO₂-tartalma 0,1–10 % között szóródik (karsztszakirodalom, pl. Ford–Williams: Karst Hydrogeology and
     Geomorphology, 2007); a barlangok levegője jellemzően 0,1–1 % – a lecke kb. 2 %-kal és 0,3 %-kal számol: nagyságrend.
     A hazai barlangok hőmérséklete kb. 10 °C. -->

## 9. Összefoglalás: a mész körforgása
- **égetés:** CaCO3 -> CaO + CO2, endoterm, kb. 900 °C
- **oltás:** CaO + H2O -> Ca(OH)2, erősen exoterm, lúgos
- **kötés:** a habarcs a CO₂-t évek alatt visszaköti
- **cseppkő:** ugyanez oda-vissza – a CO₂ dönt

==A kör kémiailag bezárul, de a tüzelő CO₂-je nem jön vissza.==

> megjegyzés: Hőszigetelők (kőzetgyapot, polisztirolhab, pórusbeton): a bezárt levegő szigetel.

### Feliratok
- ö cím 1: égetés
- ö szöveg 1: CaCO₃ → CaO + CO₂: hő kell, 1 t-ból 440 kg CO₂ elszáll.
- ö cím 2: oltás
- ö szöveg 2: CaO + H₂O → Ca(OH)₂: forróság, maró lúg.
- ö cím 3: kötés
- ö szöveg 3: Ca(OH)₂ + CO₂ → CaCO₃ + H₂O: évek alatt kő lesz.
- ö cím 4: cseppkő
- ö szöveg 4: Kevés CO₂ a barlangban: a csepp mészkövet választ ki.
- ö válasz: A kör bezárul – de a tüzelő CO₂-je nem jön vissza.
- szigetelők cím: a falban: hőszigetelők
- szigetelők: kőzetgyapot, üveggyapot, polisztirolhab, pórusbeton – a bennük bezárt levegő szigetel

<!-- Modell-egyszerűsítések és források:
  - Tömegmérleg (2., 6. lépés): n = m / M a .md moláris tömegeivel; 1 t mészkő → 9991 mol → 560,3 kg CaO + 439,7 kg CO₂
    (a vásznon kerekítve 560 és 440 kg); hőigény 9991 mol · 179,2 kJ/mol = 1,79 GJ (Pythonnal, 2026-12-03). Az L.checks()
    a JS-modellen is ellenőrzi.
  - Reakcióhők: a képződéshőkből (Hess-tétel), 25 °C-ra; magas hőmérsékleten a mészégetés hője kissé kisebb (kb. 165–170 kJ/mol
    900 °C körül) – a lecke ezt nem mutatja.
  - Bomlási nyomás (3. lépés): empirikus illesztés, p(atm) = 4,083 · 10⁷ · exp(−20474 K / T); a 600 °C alatti szakasz
    extrapoláció (szobahőmérsékleten 6 · 10⁻²³ atm – csak a nagyságrend számít: sokkal kisebb a levegő CO₂-nyomásánál). A
    „bomlik / CO₂-t köt meg” az egyensúly irányát mondja, nem a sebességét: alacsony hőmérsékleten mindkét irány lassú. A
    kemence füstgázában a CO₂ parciális nyomása 1 bar-nál kisebb, ezért a bomlás valójában már kissé 900 °C alatt is halad.
  - Oltás (4. lépés): hőcsere nélküli modell, a keverék hőkapacitása végig a termékeké (1,321 kg Ca(OH)₂ + a fölös víz);
    a hőmérséklet 100 °C-ig nő, utána a többlethő vizet forral el (2257 J/g). A csúszka alsó határa (1 kg víz) fölött a víz
    sosem forr el teljesen. Pythonnal (2026-12-03): 1 kg CaO → 1149,7 kJ; 2 kg víz → 100 °C, 205 g forr el; 3 kg → 57 g;
    3,5 kg → 97,4 °C; 5 kg → 74,4 °C; 10 kg → 47,4 °C. Tanári bemutató, recept nélkül.
  - Habarcs (5. lépés): x = 20 mm · √(t / 1 év) – kitalált példa, nagyságrend (lásd fent). Tömegmérleg: 1 kg Ca(OH)₂ (13,50 mol)
    + 594 g CO₂ → 1351 g CaCO₃ + 243 g víz.
  - Tüzelő (6. lépés): a bomlás hőigénye / hatásfok × kibocsátási tényező (IPCC 2006). A kő felmelegítésének és a füstgáz
    veszteségének hője a hatásfokban van benne; a kemence áramfogyasztása és a kő szállítása nincs a számban.
  - Cement (7. lépés): a cement kémiája (kalcium-szilikátok, hidratáció) egy mondat; a CO₂-arányok Chatham House / Carbon
    Brief (2018) szerint, 2015-ös adat (frissítendő).
  - Cseppkő (8. lépés): ideális oldat, 10 °C, egyetlen csepp; a talajvíz 2 %-os CO₂-dal egyensúlyban lép a barlangba. A
    részecskeablak (KemEq): 1 golyó = 0,2 mmol/dm³; a CaCO₃ + CO₂ ⇌ Ca²⁺ + 2 HCO₃⁻ sebességei tömeghatás szerint (a kalcit és a
    víz aktivitása 1), a CO₂ csere a barlang levegőjével elsőrendű; a két állandó aránya a Plummer–Busenberg-féle egyensúlyt
    adja. A valódi cseppkő évente tized millimétereket nő – az ablak „időben gyorsítva”. A H₂CO₃ és a CO₃²⁻ elhanyagolva.
  - Build-ellenőrzésű egyenletek: mészégetés egyenlete, bomlás egyensúlya, oltás egyenlete, kötés egyenlete, cseppkő
    egyenlete; a vásznon a KemTx.check is ellenőrzi őket (L.checks). Build-ellenőrzés nélkül (csak panelszöveg és felirat):
    a 2., 3., 4., 5. és 8. lépés panelegyenletei (állapotjel nélküli alakok), az összefoglaló kártyái.
-->
<!-- kitalált példa: a habarcs karbonátosodási sebessége (5. lépés). -->
