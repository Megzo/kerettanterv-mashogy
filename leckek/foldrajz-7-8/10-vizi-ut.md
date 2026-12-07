# Hogyan jut fel egy uszály 406 méter magasra a Duna és a Rajna között?
tantárgy: Földrajz · évfolyam: 7–8. · témakör: 5. Európa földrajza

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/foldrajz-7-8/10-vizi-ut.md
  A számok az animációt is vezérlik: a kamion- és vagonrács (1. lépés), az útvonal szakaszai és az uszály helye a
  térképen (2. lépés), a hosszmetszet pontjai (3. lépés), a zsilip emelése és a kamra mérete (4. lépés), a csatorna
  16 zsilipjének lépcsősora és az idővonal (5. lépés), a szállítási összevető és a kibocsátás-oszlopok (6. lépés),
  Rotterdam forgalma (7. lépés) és a bárka-modell (8. lépés) mind innen jönnek.
  A partvonal, a Rajna, a Majna és a Duna vonala valódi (Natural Earth); a csatorna nyomvonala, a vízválasztó és
  a zsilip rajza vázlatos (lásd a végén).
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: próbáld ki
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- modell bélyeg: modell
- vázlatos bélyeg: vázlatos
- becslés: becslés
- forrás jel: forrás
- rekonstrukció jel: rekonstrukció
- monda jel: monda
- illusztráció: illusztráció
- torzítás: függőleges torzítás #×
- méretarányos: méretarányos
- Kr. e.: Kr. e.
- Kr. u.: Kr. u.
- század: század
- év sablon: # év
- Északi-tenger: Északi-tenger
- Fekete-tenger: Fekete-tenger
- Rajna: Rajna
- Majna: Majna
- Duna: Duna
- Rotterdam: Rotterdam
- Bamberg: Bamberg
- Kelheim: Kelheim
- Budapest: Budapest
- uszály: uszály

## 1. Tippelj: hány kamion?
A Dunán gyakran látsz **tolt köteléket**: egy tolóhajó motor nélküli bárkákat tol maga előtt. Hány kamion kellene ugyanannyi áruhoz? Tippelj!

Egy négybárkás kötelék {tolt kötelék tömege} árut visz. Egy kamion {kamion rakománya}, egy vasúti kocsi {vasúti kocsi rakománya} rakományt. ==A kötelék {kamionok száma}t helyettesít==, vagy {vasúti kocsik száma}t.

### Feliratok
- tipp1 kérdés: Hány kamion visz annyi árut, mint egy négybárkás tolt kötelék?
- tipp1 10: 10 kamion
- tipp1 70: 70 kamion
- tipp1 280: 280 kamion
- tolóhajó: tolóhajó
- bárka: bárka
- kötelék: 1 tolt kötelék, 4 bárka: #
- kamionok: = # (# kamiononként)
- vagonok: = # (# kocsinként)
- forrás 1: Forrás: viadonau, Kézikönyv a dunai hajózáshoz (2013) · a rakományok kerekítve

### Adatok
<!-- forrás (az alábbiakra): viadonau, „Manual on Danube Navigation” (2013), a terv (10 brief) idézett adata: egy négybárkás tolt kötelék kb. 7000 t, ez kb. 175 vasúti kocsi (40 t) vagy kb. 280 kamion (25 t) rakománya; lekérdezve: 2026-12-07. Részben ellenőrzött: a kézikönyv szövegét nem értem el, az arány viszont puszta osztás (7000 / 25 = 280, 7000 / 40 = 175), a lecke kiszámolja és ellenőrzi (L.checks). -->
- tolt kötelék tömege: kb. 7000 t
- bárkák száma: 4 bárka
- kamion rakománya: kb. 25 t
- vasúti kocsi rakománya: kb. 40 t
- kamionok száma: kb. 280 kamion
- vasúti kocsik száma: kb. 175 vasúti kocsi

## 2. Két tenger, egy út
Az Északi-tengertől a Fekete-tengerig {teljes vízi út} a hajóút: a Rajnán, a Majnán, a Majna–Duna-csatornán és a Dunán át. Ez a **Duna–Majna–Rajna vízi út**. A Rajna és a Duna két külön vízgyűjtő. Köztük húzódik a **vízválasztó**: ==az egyik oldalán lehulló eső az Északi-, a másikén a Fekete-tengerbe jut.==

> megjegyzés: A vízgyűjtőről: 7. lecke.

### Feliratok
- Majna–Duna-csatorna: Majna–Duna-csatorna
- Német-középhegység: Német-középhegység
- vízválasztó: európai fő vízválasztó
- teljes út: Rotterdamtól a Fekete-tengerig: #
- szakasz Rajna: Rajna: #
- szakasz Majna: Majna: # (# zsilip)
- szakasz csatorna: csatorna: #
- szakasz Duna: Duna: #
- jel útvonal: a vízi út
- jel vázlatos: a csatorna és a vízválasztó vázlatos
- forrás 2: Forrás: Natural Earth (közkincs) · Bajor Építésügyi és Közlekedési Minisztérium · WSV (szövetségi vízügy)

### Adatok
<!-- forrás (az alábbiakra): a Majna hossza és zsilipjei: Liste der Mainstaustufen (dewiki.de) és WSV: a Majna a torkolattól Bambergig 384 km, 34 duzzasztólépcső (a Bundestag 2021-es válasza, hib 468/2021: 34 zsilip a Majnán, 16 a csatornán); a csatorna hossza: 171 km (Bamberg kistérségi kiadvány „Erlebnis Kanal”, a vízügyi hivatalokkal; WSV: 170,78 km); a Duna-km Kelheimnél (a csatorna torkolata): 2411,5 (Bajor Vízügy, ELWIS-hirdetmény); lekérdezve: 2026-12-07. A Rajna-szakasz (a Majna torkolatától Rotterdamig, kb. 500 km) a Rajna-kilométerekből becsült (Mainz kb. Rajna-km 497, Rotterdam kb. Rajna-km 1000) – részben ellenőrzött. A teljes út (kb. 3500 km) a terv szerint a bajor építésügyi minisztérium adata; a négy szakasz összege 3466 km (a lecke ellenőrzi). -->
- teljes vízi út: kb. 3500 km
- Rotterdam–Majna-torkolat: kb. 500 km
- Majna hajózható szakasza: 384 km
- Majna zsilipjei: 34 zsilip
- csatorna hossza: 171 km
- Duna-km Kelheimnél: 2411 km

## 3. Hegymenet
Ez a **hosszmetszet**: a víz szintje az út mentén. A Majna völgyében felfelé megyünk, a csatorna legmagasabb szakasza {csúcsszakasz szintje} magasan van. ==A hajó tényleg „hegyre megy” – de nem lejtőn, hanem lépcsőkön.== Húzd az uszályt! A függőleges torzítás nagy: nézd meg méretarányosan is!

### Feliratok
- magasság m: vízszint (m tszf.)
- távolság km: távolság Rotterdamtól (km)
- Majna-torkolat: Majna-torkolat
- csúcsszakasz: csúcsszakasz: #
- Vaskapu: Vaskapu
- tévhit 3: „A hajó nem tud hegyre menni.”
- csúszka uszály: Az uszály helye
- km kiírás: # km
- uszály kiírás: # km · # tszf.
- gomb méretarányos: Méretarányos nézet
- gomb torzított: Vissza: torzított nézet
- lapos: méretarányosan a 406 m alig látszik
- forrás 3: Forrás: WSV, Bajor Vízügy (szintek, km) · a Majna és a Duna esése vázlatos

### Adatok
<!-- forrás (az alábbiakra): a csúcsszakasz vízszintje 406,00 m (Hilpoltstein és Bachhausen között; Structurae „Main-Donau-Kanal”; en.wikipedia.org „Rhine–Main–Danube Canal”, zsiliptáblázat); a Majna esése Bambergtől a Rajnáig középvíznél 149 m (Liste der Mainstaustufen) → a torkolat szintje 230,86 − 149 ≈ 82 m (levezetett); Budapest: a Duna középvize kb. 100 m tszf. (a budapesti vízmérce nullpontja 94,97 m, a terv „kb. 100 m” alakja); Duna-km Budapest (Szabadság híd) kb. 1647, Vaskapu I. 943 (Duna Bizottság); lekérdezve: 2026-12-07. A terv 405 m-es eltérő adatát a csúcsszakaszra nem találtam: a hivatalos vízszint 406,00 m (a tengerszint feletti magasság a német NHN-rendszerben). -->
- csúcsszakasz szintje: 406 m
- Majna-torkolat szintje: kb. 82 m
- Budapest vízszintje: kb. 100 m
- Duna-km Budapestnél: 1647 km
- Duna-km Vaskapunál: 943 km

## 4. A zsilip
A **zsilip** egy kamra két kapuval. Bent az uszály: melyik szelepet nyitod, hogy felemelkedjen? Tippelj, aztán próbáld ki a gombokkal!

A felső csatornából víz folyik a kamrába, és ==a víz emeli fel a hajót==. Kaput csak egyforma vízszintnél lehet nyitni. Hilpoltsteinnél egy lépcső {zsilip emelése}, egy töltés {töltési idő}.

### Feliratok
- tipp4 kérdés: Bent az uszály. Melyik szelepet nyitod, hogy felemelkedjen?
- tipp4 felső: a felső szelepet
- tipp4 alsó: az alsó szelepet
- gomb alsó kapu: Alsó kapu
- gomb felső kapu: Felső kapu
- gomb töltés: Felső szelep (töltés)
- gomb ürítés: Alsó szelep (ürítés)
- gomb újra: Újra
- alsó kapu: alsó kapu
- felső kapu: felső kapu
- töltőszelep: felső szelep
- ürítőszelep: alsó szelep
- alsó csatorna: alsó csatorna
- felső csatorna: felső csatorna
- kamra: zsilipkamra: # × #
- alsó szint: alsó vízszint: #
- felső szint: felső vízszint: #
- emelkedés: +#
- nyitva: nyitva
- állapot behajt: Az uszály behajt a kamrába.
- állapot zárd: Zárd be az alsó kaput!
- állapot szelep: Nyiss egy szelepet!
- állapot tölt: Töltés: a víz emeli az uszályt.
- állapot ürít: Ürítés: a víz kifolyik a kamrából.
- állapot nyithatod: Egyforma a víz: nyithatod a felső kaput!
- állapot kihajt: Az uszály kihajt.
- állapot fent: Fent vagy: # magasabban!
- állapot lent hiába: A kamra vize már lent van: ez a szelep nem emel.
- hiba kapu: Nem nyílik: a kapu két oldalán nem egyforma a víz!
- hiba szelep: Nyitva van a kapu: a víz kifolyna. Előbb zárd be!
- hiba két szelep: Egyszerre ne nyisd mindkét szelepet: a víz csak átfolyna.
- hiba uszály: Várj, az uszály épp áthalad!
- víz kiírás: egy töltés: kb. # víz · # alatt
- forrás 4: Forrás: WSV, Bamberg kistérség „Erlebnis Kanal” · a zsilip rajza vázlatos

### Adatok
<!-- forrás (az alábbiakra): a hilpoltsteini zsilip felső vízszintje 406,00 m, emelése 24,67 m (en.wikipedia.org „Rhine–Main–Danube Canal”, zsiliptáblázat; Structurae: „3 Schleusen eine Hubhöhe von je 24,67 m”); a kamra 190 m hosszú és 12 m széles, a zsilipelés kb. 15 perc, egy töltéshez legfeljebb kb. 60 000 m³ víz kell („Erlebnis Kanal”, a Bamberg környéki turisztikai szervezetek és a vízügy kiadványa: „190 m lang, 12 m breit”, „ca. 15 Min.”, „bis zu 60.000 m³ Wasser”); lekérdezve: 2026-12-07. A lecke kiszámolja: 190 × 12 × 24,67 ≈ 56 250 m³ (a 60 000 m³ alatt). -->
- zsilip emelése: 24,67 m
- kamra hossza: 190 m
- kamra szélessége: 12 m
- töltési idő: kb. 15 perc
- egy töltés vize: kb. 60 000 m³

## 5. A csatorna: 16 lépcső
A Majna–Duna-csatorna {csatorna hossza} hosszú, {zsilipek száma}pel emel és süllyeszt. Megnyitása: {csatorna megnyitása} ==Nem egyszerű árok, hanem lépcsősor.== Nagy Károly már {Fossa Carolina éve}-ban ásatott itt árkot, de nem készült el. A 19. századi Ludwig-csatornát a gyorsabb vasút legyőzte.

> megjegyzés: Miért ilyen későn? Óriási földmunka, és a két háború megakasztotta.

### Feliratok
- vízválasztó jel: fő vízválasztó
- Nürnberg: Nürnberg
- Hilpoltstein: Hilpoltstein
- csúcs: csúcsszakasz #
- legnagyobb lépcső: 3 lépcső: egyenként #
- csatorna km: csatorna-kilométer
- lépcső összeg: # zsilip · # · fel # és le #
- tévhit 5a: „Egyszerű árok.”
- tévhit 5b: „Mindig is össze volt kötve.”
- tl Karl: Nagy Károly árka
- tl Ludwig: Ludwig-csatorna, # zsilip
- tl MDK: Majna–Duna-csatorna
- tl vége: a megnyitás: #
- forrás 5: Forrás: WSV zsiliptáblázat, Bamberg kistérség „Erlebnis Kanal” · a csatorna-km és a szintek

### Adatok
<!-- forrás (az alábbiakra): a 16 zsilip helye (csatorna-km) és emelése, a Majna felől számolva; pozitív: emel (Bambergtől a csúcsszakaszig, 11 zsilip, összesen 175,14 m), negatív: süllyeszt (a csúcsszakasztól Kelheimig, 5 zsilip, 67,80 m) – en.wikipedia.org „Rhine–Main–Danube Canal” zsiliptáblázata (a WSV adatai alapján); az összegek egyeznek a Structurae adatával („um 175,15 m”, „67,80 m”); a „243 m” és a „16 Schleusen” az „Erlebnis Kanal” kiadványból; lekérdezve: 2026-12-07. -->
- zsilipek: 7,42 km: 10,94 · 13,29 km: 7,41 · 25,89 km: 5,29 · 32,86 km: 12,00 · 41,05 km: 18,30 · 48,66 km: 18,30 · 69,09 km: 9,40 · 72,82 km: 19,49 · 84,32 km: 24,67 · 94,94 km: 24,67 · 98,99 km: 24,67 · 115,46 km: −17,00 · 122,51 km: −17,00 · 135,26 km: −17,00 · 150,83 km: −8,40 · 166,06 km: −8,40
- zsilipek száma: 16 zsilip
- szintkülönbség összesen: 243 m
<!-- forrás (az alábbiakra): a csatorna megnyitása (az utolsó szakasz forgalomba helyezése Hilpoltstein és Berching között): Nürnberg városa (nuernberg.de, Hafen: Main-Donau-Kanal) és en.wikipedia.org; az építés 1960-ban kezdődött („Erlebnis Kanal”); Nagy Károly árka (Fossa Carolina, Karlsgraben) 793 („Erlebnis Kanal”: „Mit bis zu 6000 Arbeitern beginnt auf Befehl Karls des Großen im Jahr 793”); a Ludwig-csatornát 1846-ban nyitották meg, 100 zsilippel, 1950-ben hagytak fel vele („Erlebnis Kanal”: „Ludwig-Donau-Main-Kanal 1846–1950”, „100 Kammerschleusen”); lekérdezve: 2026-12-07. -->
- csatorna megnyitása: 1992. szeptember 25.
- csatorna építésének kezdete: 1960
- Fossa Carolina éve: 793
- Ludwig-csatorna megnyitása: 1846
- Ludwig-csatorna bezárása: 1950
- Ludwig-csatorna zsilipjei: 100 zsilip

## 6. Miért éri meg?
Lassú: a csatornán {csatorna menetideje} az út. De egy hajó sok kamiont vált ki, és ==tonnánként, kilométerenként jóval kevesebb üvegházgázt bocsát ki==, mint a kamion. Ezért az **ömlesztett áru** utazik így: gabona, érc, kavics, műtrágya. Ezekkel nem sietnek, de sok van belőlük. Húzd a csúszkát!

### Feliratok
- csúszka áru: Mennyi árut szállítasz?
- t kiírás: # t
- sor kamion: kamion
- sor vagon: vasúti kocsi
- sor bárka: bárka
- darab: # db
- jel 10: egy jel = 10 db
- grafikon cím: Üvegházgáz tonnánként és km-enként
- grafikon y: g CO₂e / tonna / km
- oszlop kamion: kamion
- oszlop hajó: belvízi hajó
- lassú: lassú: a csatornán kb. # az út
- áru cím: Mi utazik így?
- áru 1: gabona
- áru 2: érc
- áru 3: kavics
- áru 4: műtrágya
- tévhit 6: „A leglassabb, tehát a legrosszabb.”
- forrás 6: Forrás: Umweltbundesamt (TREMOD-modell, 2023-as adat) · a rakományok kerekítve

### Adatok
<!-- forrás (az alábbiakra): üvegházgáz-kibocsátás (CO₂-egyenérték, az üzemanyag előállításával együtt) tonnakilométerenként Németországban, 2023: kamion (3,5 t fölött) 119 g, belvízi hajó 34 g – Umweltbundesamt, TREMOD 6.61c (2/2025); másodlagos közlés (a német vasúttársaság 2025. áprilisi ábrája), a UBA eredeti táblázatát nem értem el – részben ellenőrzött. A vasút értéke ott nem UBA-adat, ezért a lecke nem közli. A csatorna menetideje: „Etwa 23 Stunden dauert die Fahrt von der Donau … bis zur Mündung der Regnitz in den Main” („Erlebnis Kanal”); lekérdezve: 2026-12-07. Egy bárka rakománya: a kötelék tömegének negyede (7000 t / 4), egyezik a 8. lépés modelljének teljes rakományával (a lecke ellenőrzi). -->
- kamion kibocsátása: 119 g/tkm (2023)
- hajó kibocsátása: 34 g/tkm (2023)
- csatorna menetideje: kb. 23 óra
- bárka rakománya: kb. 1750 t

## 7. Rotterdam
**Rotterdam** Európa legnagyobb kikötője: évente {Rotterdam forgalma} áru. Nem azért nagy, mert sok a holland hajó. A Rajna torkolatánál fekszik, mély vize a legnagyobb tengeri hajókat is fogadja, mögötte a Rajna mentén nagy iparvidékek állnak. ==Ez a **munkamegosztás** lánca==: ki-ki azt végzi, amiben a helye előnyt ad.

### Feliratok
- Maasvlakte: mélyvízi kikötő
- Ruhr-vidék: Ruhr-vidék
- Duisburg: Duisburg
- Hollandia: HOLLANDIA
- Németország: NÉMETORSZÁG
- forgalom cím: Rotterdam, évi áruforgalom
- forgalom: # áru (#)
- lánc 1: tengeri hajó
- lánc 2: kikötő
- lánc 3: uszály, vonat
- lánc 4: gyár
- lánc 1 al: a világ minden tájáról
- lánc 2 al: átrakás, tárolás
- lánc 3 al: a Rajnán fel
- lánc 4 al: feldolgozás
- tévhit 7: „Nagy, mert sok a holland hajó.”
- honnan típus: Honnan tudjuk?
- honnan cím: A kikötő statisztikája
- honnan mit: Mit mérnek?
- honnan mit v: a be- és kirakott áru tömegét
- honnan ki: Ki közli?
- honnan ki v: a kikötő üzemeltetője, évente
- honnan mihez: Mihez képest?
- honnan mihez v: az előző évhez: 2024-ben kicsit több volt
- forrás 7: Forrás: Port of Rotterdam (Rotterdami Kikötő), 2026 · partvonal, folyók: Natural Earth

### Adatok
<!-- forrás (az alábbiakra): Port of Rotterdam, éves forgalmi közlemény (portofrotterdam.com): 2025-ben 428,4 millió t (−1,7 %), 2024-ben 435,8 millió t; a terv szerint ellenőrizve 2026-12-07-én. Tényszám forrásmegjelöléssel. -->
- Rotterdam forgalma: 428,4 millió t (2025, frissítendő)

## 8. A Duna Magyarországon
A Duna **nemzetközi vízi út**: minden ország hajói szabadon járhatnak rajta. Budapesten a **Csepeli Szabadkikötő** rakja át az árut. Aszályos nyáron – például 2022-ben – kevés a víz. ==A bárkát ilyenkor csak részben rakhatják meg==, különben fennakad a gázlón. Húzd a vízmélységet!

> megjegyzés: Az aszályról: 3. lecke (Homokhátság).

### Feliratok
- Csepeli Szabadkikötő: Csepeli Szabadkikötő
- Magyarország: MAGYARORSZÁG
- csúszka mélység: Vízmélység a gázlón
- m kiírás: # m
- merülés: merülés: #
- rakomány: rakomány: #
- teli: a teli bárka #-a
- kötelékhez: # árut most # bárka visz el
- tartalék: tartalék a hajó alatt: #
- mederfenék: mederfenék (gázló)
- vízfelszín: vízfelszín
- forrás 8: Modell kerek számokkal · Duna-szakasz: Natural Earth

### Adatok
<!-- kitalált példa -->
<!-- forrás (az alábbiakra): modellparaméterek, kerek, valószerű értékek: a szabványos „Europa IIa” bárka kb. 76,5 m hosszú és 11,4 m széles; üresen kb. 0,5 m, teljesen megrakva kb. 2,5 m mélyen merül; a hajó alatt kb. 0,3 m tartalék kell. Rakomány = hossz × szélesség × (merülés − üres merülés) × 1 t/m³ (édesvíz), teljes rakomány: 76,5 × 11,4 × 2,0 ≈ 1744 t ≈ 1750 t. A 2022-es kisvíz tény, szám nélkül (a terv szerint a pontos vízállás nincs ellenőrizve). A nemzetközi hajózás: a Duna hajózási rendjéről szóló belgrádi egyezmény (1948). -->
- bárka hossza: 76,5 m (modell)
- bárka szélessége: 11,4 m (modell)
- üres merülés: 0,5 m (modell)
- legnagyobb merülés: 2,5 m (modell)
- tartalék a hajó alatt: 0,3 m (modell)
- vízmélység alapértéke: 3,2 m (modell)

## 9. Összefoglalás: a lánc
Rakd sorba a kártyákat: hogyan jut el a termék a piacra? ==A vízi út csak egy szem a láncban==, de nélküle drágább lenne a nehéz, tömeges áru.

Hol van még ilyen? A **Panama-csatorna** zsilipjei {Gatún-tó szintje} magasra, egy tóig emelik a tengerjáró hajókat.

### Feliratok
- hely 1: 1.
- hely 2: 2.
- hely 3: 3.
- hely 4: 4.
- hely 5: 5.
- k termék: termék: gabona, érc
- k kikötő: kikötő: átrakás
- k vízi út: vízi út: zsilipeken át
- k gyár: gyár: feldolgozás
- k piac: piac: a kész áru
- gomb megoldás: Megoldás
- gomb újra kártya: Újra
- hol cím: Hol van még ilyen?
- hol 1: Panama-csatorna: zsilipek emelik a hajókat egy tóig,
- hol 2: # magasra – az Atlanti- és a Csendes-óceán között.

### Adatok
<!-- forrás (az alábbiakra): Panama-csatorna hatóság (pancanal.com): a Gatún-tó vízszintje kb. 26 m (85 láb) a tengerszint felett; lekérdezve: 2026-12-07 (közismert adat). -->
- Gatún-tó szintje: kb. 26 m

<!--
  Vitatott / bizonytalan pontok:
  - A csúcsszakasz: a terv szerint egy forrás 405 m-t ír; a vízügyi adat 406,00 m (a csatorna vízszintje, NHN). A
    lecke a 406 m-t használja, a „kb.” jelző nélkül, mert ez a szabályozott vízszint, nem becslés.
  - A csatorna hossza 171 km (kerekítve; a hivatalos kilométerezés 0,07–170,78 km, a Majna-km 384,07-nél ágazik ki).
  - A teljes út hossza (kb. 3500 km) a kiindulópont (Rotterdam vagy a Rajna torkolata a tengernél) és az ág
    (Waal, Lek) szerint néhány tíz km-rel eltér; a Rajna-szakasz kb. 500 km-e becslés.
  - A tolt kötelék rakománya a bárkák méretétől és a vízállástól függ; a 7000 t négy teljesen megrakott
    „Europa II” bárkára vonatkozik. Négybárkás (2 × 2) kötelék a csatorna 12 m széles kamráiba nem fér be: ott a
    hajók egyesével vagy két bárka egymás mögött zsilipel. A lecke ezt az 1. lépésben nem állítja, a köteléket a
    Dunán mutatja.
  - A kibocsátási számok német átlagok (2023), másodlagos forrásból; a vasút is takarékos, de az értékét a lecke
    nem közli (más módszerű forrás).
  - A Ludwig-csatornát 1950-ben hagyták fel (a háborús károk után); a „vasút legyőzte” a hanyatlás fő oka a
    kiadvány szerint, de nem az egyetlen.
  - A Rotterdam-mondat („mögötte iparvidékek”) egyszerűsít: a kikötő forgalmában a kőolaj és a konténer a két
    legnagyobb tétel; a lecke a munkamegosztás láncát mutatja, nem a teljes áruszerkezetet.

  Modell-egyszerűsítések és források:
  - Térkép: Natural Earth 1:50m partvonal és tavak (shared/tort/map-europa.js), mai országhatár (map-orszaghatarok.js);
    a Rajna, a Majna és a Duna vonala a Natural Earth 1:10m folyó-középvonalaiból (ne_10m_rivers_lake_centerlines,
    közkincs), Douglas–Peucker 0,02°-kal egyszerűsítve, a leckébe ágyazva. A Majna–Duna-csatorna nyomvonala
    (Bamberg – Erlangen – Nürnberg – Hilpoltstein – Berching – Dietfurt – Riedenburg – Kelheim) és az európai fő
    vízválasztó vonala kézzel rajzolt, vázlatos. Az uszály helye a térképen a szakaszok km-értékéből jön
    (szakaszonként a vonal hossza mentén arányosan, a Dunán Budapest és a Vaskapu is igazodási pont).
  - Hosszmetszet (3. lépés): a Majna és a Duna esése egyenletesnek rajzolva (valójában a Majnán 34, a Dunán
    további duzzasztók lépcsői vannak); a csatorna 16 lépcsője valódi (csatorna-km és emelés). A Vaskapu
    duzzasztójának lépcsője nincs rajzolva (a pontos szintek nincsenek ellenőrizve), csak a helye.
  - Zsilip (4. lépés): a hilpoltsteini zsilip arányaival, vázlatosan; a kapuk és a szelepek jelképesek (a valódi
    zsilipnek oldalsó takarékmedencéi is vannak, amelyek a víz egy részét visszatartják – ezt a lecke elhagyja).
    A töltés a vázlatban kb. 6 mp, a szint a kifolyási törvény szerint (a víz eleinte gyorsan, a végén lassan
    emelkedik); a valóságban kb. 15 perc. A kamra térfogata a lecke számolása: 190 × 12 × 24,67 ≈ 56 250 m³.
  - Összevető (6. lépés): darabszám = áru / rakomány (felfelé kerekítve); egy kamion kb. 25 t, egy vasúti kocsi
    kb. 40 t, egy bárka kb. 1750 t.
  - Bárka-modell (8. lépés): merülés = a vízmélység − a tartalék, legfeljebb a teljes merülés; a rakomány a
    merüléssel arányos (állandó vízvonal-terület, édesvíz). Az áramlás, a hajó guggolása és a meder egyenetlensége
    nincs benne. Számolva: 2026-12-07.
-->
