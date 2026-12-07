# Miért piros az erdő a műholdképen?
tantárgy: Földrajz · évfolyam: 7–8. · témakör: 1. Tájékozódás a földrajzi térben

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/foldrajz-7-8/01-muholdkep.md
  A számok az animációt is vezérlik: a felszínek visszaverési görbéi (ezekből számolja a lecke minden pixel
  négy sávját), a Sentinel-2 sávjai, a pixelméretek, a méretarány, a kép sarkának koordinátája, a Velencei-tó
  vízállása és az indulási dátumok az idővonalon mind innen jönnek.
  A táj kitalált (a kód rajzolja), a görbék valódi mérések (USGS). Valódi műholdkép nincs a leckében.
-->
<!-- kitalált példa: a 96 × 60 pixeles táj (tó, nádas, erdő, szántók, falu, utak, rét) és az „aszályos nyár” változata
     kitalált; a kép sarkának koordinátája kerek példaszám. A pixelek színe a valódi görbékből számolt. -->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: nézzük meg
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- kitalált bélyeg: kitalált táj
- vázlatos bélyeg: vázlatos
- nem méretarányos bélyeg: nem méretarányos
- példa bélyeg: példa
- modell bélyeg: modell
- becslés bélyeg: becslés
- forrás jel: forrás
- Kr. e.: Kr. e.
- Kr. u.: Kr. u.
- század: század
- év sablon: # év
- cím valódi: valódi színes kép
- cím hamis: hamis színes kép
- cím csak IR: csak infravörös
- cím saját: saját keverés
- sáv kék: kék (B2)
- sáv zöld: zöld (B3)
- sáv vörös: vörös (B4)
- sáv IR: közeli infravörös (B8)
- rövid kék: kék
- rövid zöld: zöld
- rövid vörös: vörös
- rövid IR: infravörös
- B2 jel: B2
- B3 jel: B3
- B4 jel: B4
- B8 jel: B8
- csatorna piros: piros
- csatorna zöld: zöld
- csatorna kék: kék
- osztály víz: tó (víz)
- osztály nádas: nádas
- osztály erdő: erdő
- osztály szántó: zöld szántó (kukorica)
- osztály tarló: learatott tarló
- osztály talaj: felszántott föld
- osztály rét: rét
- osztály falu: falu
- osztály út: út
- osztály meder: kiszáradt meder
- keresőhálózat oszlop: A–H: a keresőhálózat oszlopai
- keresőhálózat sor: 1–6: a keresőhálózat sorai
- jel erdő: erdő
- jel tó: tó
- jel szántó: szántók
- pixel érték: # %

## 1. Tippelj: miért piros az erdő?
Ez egy műholdkép egy tóról, egy erdőről és szántókról. Furcsa: az erdő és a kukorica piros, a tó fekete. Szerinted miért? Tippelj!

==A kép olyan fényt is mutat, amit a szemünk nem lát: a közeli infravöröst.== A táj kitalált, de minden pixel színe valódi mérésekből jön. Mellette ugyanez a táj úgy, ahogy a szemünk látná.

### Feliratok
- tipp1 kérdés: Miért piros az erdő ezen a műholdképen?
- tipp1 kamera: elromlott a kamera
- tipp1 ősz: ősz van, vörösek a levelek
- tipp1 láthatatlan: olyan fényt mutat, amit nem látunk
- forrás 1: Forrás: a felszínek visszaverése: USGS Spektrális Könyvtár (splib05a) · a táj kitalált

## 2. Hogyan „lát” a műhold?
A **távérzékelés** azt jelenti: messziről, érintés nélkül mérünk. A műhold a felszínről visszavert napfényt méri, több keskeny színtartományban. Ezek a **sávok**. ==A Sentinel-2 {Sentinel-2 sávjainak száma} sávja közül négyet {Sentinel-2 pixelmérete}-es pixelekkel rögzít: kéket, zöldet, vöröset és közeli infravöröst.== Az infravörös a vörösön túl van: a szemünk nem látja.

### Feliratok
- sáv szélessége: a felvett sáv: #
- jel Nap: Nap
- jel műhold: Sentinel-2
- felszín víz: víz
- felszín erdő: erdő
- felszín szántó: szántó
- magasság: # magasan
- visszavert fény: Visszavert fény (a vonal vastagsága: mennyi):
- honnan típus: Honnan tudjuk?
- honnan cím: A Sentinel-2 műholdak
- honnan mi: Mivel?
- honnan mi v: kamera, amely # sávban mér
- honnan hol: Honnan?
- honnan hol v: # magasról, a sarkokon át keringve
- honnan gyakran: Milyen gyakran?
- honnan gyakran v: két műholddal # alatt újra ugyanott
- honnan ki: Kié?
- honnan ki v: az Európai Unió és az ESA; a program neve: Copernicus
- színkép cím: A Sentinel-2 # sávja a fény színképén (a vonal magassága: a pixelméret)
- színkép látható: látható fény
- színkép közeli IR: közeli infravörös
- színkép tengely: # – # nm
- színkép jel: rövidhullámú infravörös
- forrás 2: Forrás: ESA, Sentinel-2 adatlap (Copernicus) · a rajz nem méretarányos

### Adatok
<!-- forrás (az alábbiakra): ESA SentiWiki / Sentinel Online, „Sentinel-2 – Facts and figures” és „MSI Instrument”, https://sentiwiki.copernicus.eu/web/s2-mission, lekérdezve: 2026-12-07 (a terv tényellenőrzése, a lecke készítésekor újra összevetve). 13 sáv 443–2190 nm között; 10 m: B2, B3, B4, B8; 20 m: B5, B6, B7, B8A, B11, B12; 60 m: B1, B9, B10. A sávközepek a névleges (kerekített) értékek; a Sentinel-2A és -2B pontos sávközepe néhány nm-rel eltér. Pályamagasság 786 km, a felvett sáv 290 km, két műholddal 5 naponként (az Egyenlítőn) kerül újra ugyanoda. A Copernicus-adat „free, full and open”. -->
- Sentinel-2 sávjainak száma: 13
- Sentinel-2 sávközepei: 443; 490; 560; 665; 705; 740; 783; 842; 865; 945; 1375; 1610; 2190 nm
- Sentinel-2 sávjainak felbontása: 60; 10; 10; 10; 20; 20; 20; 10; 20; 60; 60; 20; 20 m
- Sentinel-2 pixelmérete: 10 m
- Sentinel-2 sávszélessége: 290 km
- Sentinel-2 pályamagassága: 786 km
- Sentinel-2 visszatérési ideje: 5 nap

## 3. Minden felszínnek saját „ujjlenyomata” van
A görbe megmutatja, hogy egy felszín a különféle fényekből hány százalékot ver vissza. A levél **klorofillja** a vörös fényt elnyeli: ebből él. A közeli infravöröst a levél belseje szétszórja és visszaveri. ==A zöld fű a vörös fénynek csak {fű vörösben}-át, a közeli infravörösnek {fű infravörösben}-át veri vissza.== Kattints egy pixelre!

### Feliratok
- kattints: Kattints egy pixelre!
- pixel cím: Ez a pixel: #
- kevert pixel: kevert pixel
- görbe y: visszavert fény (%)
- görbe x: hullámhossz (nm)
- görbe fű: zöld fű
- görbe levél: falevél
- görbe száraz: száraz fű
- görbe talaj: talaj
- görbe víz: víz
- görbe beton: beton
- görbe aszfalt: aszfalt
- vörös él: „vörös él”
- szem látja: ezt látja a szemünk
- szem nem látja: ezt nem
- gomb víz: víz
- gomb erdő: erdő
- gomb tarló: tarló
- gomb falu: falu
- forrás 3: Forrás: USGS Spektrális Könyvtár (splib05a, Clark és mtsai 2003, közkincs) · a talaj görbéje vázlatos

### Adatok
<!-- forrás (az alábbiakra): USGS Digital Spectral Library splib05a, Clark, R. N. és mtsai (2003), USGS Open File Report 03-395, https://pubs.usgs.gov/of/2003/ofr-03-395/datatable.html, ASCII-fájlok, lekérdezve: 2026-12-07; közkincs (USGS). A görbék 400 és 1000 nm között 25 nm-enként, a mért spektrumból lineárisan interpolálva, %-ban, egy tizedesre kerekítve. Minták: zöld fű = Lawn_Grass GDS91 (Green), splib05a r 11208; falevél = Maple_Leaves DW92-1 (juhar), r 11744; száraz fű = Golden_Dry_Grass GDS480, r 11178; víz = Seawater_Coast_Chl SW1 (tengerparti víz), r 9616; beton = Concrete WTC01-37A, r 9797; aszfalt = Black_Old_Asphaltroof GDS376, r 9737. -->
- zöld fű görbéje: 2,5; 3,0; 3,6; 3,6; 3,9; 7,5; 9,7; 7,7; 6,3; 5,4; 4,5; 3,9; 9,0; 31,0; 59,6; 68,3; 69,7; 70,4; 70,8; 70,4; 70,6; 70,1; 67,8; 65,8; 66,7 %
- lomblevél görbéje: 3,0; 3,5; 3,6; 3,7; 3,8; 7,3; 9,7; 7,1; 5,7; 4,7; 4,0; 3,5; 8,7; 35,3; 58,6; 63,4; 63,8; 64,0; 64,4; 64,5; 64,4; 63,8; 62,8; 61,9; 61,9 %
- száraz fű görbéje: 4,3; 6,6; 8,9; 10,9; 12,8; 14,5; 16,2; 18,0; 19,6; 21,2; 22,6; 23,8; 25,4; 26,9; 28,0; 29,0; 29,8; 30,5; 31,2; 31,7; 32,2; 32,6; 33,1; 33,3; 33,6 %
- víz görbéje: 3,1; 2,9; 3,0; 3,2; 3,3; 3,5; 3,8; 3,7; 2,8; 2,5; 2,4; 2,5; 2,4; 2,2; 2,1; 2,0; 2,0; 2,0; 2,0; 2,0; 2,0; 2,0; 2,0; 2,0; 2,0 %
- beton görbéje: 40,7; 43,0; 45,2; 47,0; 48,8; 50,4; 52,0; 53,4; 54,4; 55,0; 55,5; 55,9; 56,2; 56,5; 56,7; 56,8; 56,8; 56,8; 56,7; 56,6; 56,5; 56,4; 56,3; 56,2; 56,1 %
- aszfalt görbéje: 6,0; 6,4; 6,9; 7,2; 7,6; 8,0; 8,6; 9,2; 9,6; 10,0; 10,3; 10,6; 10,9; 11,3; 11,6; 11,9; 12,2; 12,4; 12,6; 12,7; 12,9; 13,2; 13,4; 13,6; 13,9 %
<!-- forrás: vázlatos görbe (modell). A splib05a-ban nincs tipikus szántóföldi talaj, csak világos, kiszáradt playa-iszap (Stonewall Playa: vörösben kb. 48 %, közeli IR-ben kb. 53 %). A csupasz, szántott barna föld a szakirodalmi átlagok szerint ennél sötétebb, kb. 10–25 % között, a hullámhosszal enyhén emelkedve; ez a görbe ezt a menetet rajzolja, pontos mérés nélkül. -->
- talaj görbéje: 11,0; 12,0; 13,0; 14,0; 15,0; 16,0; 17,0; 18,0; 19,0; 20,0; 20,5; 21,0; 21,5; 22,0; 22,5; 23,0; 23,5; 24,0; 24,5; 25,0; 25,0; 25,5; 25,5; 26,0; 26,0 % (modell)
<!-- forrás: a zöld fű görbéjéből (USGS splib05a, Lawn_Grass GDS91), a 665 nm-es (B4) és a 842 nm-es (B8) sávközépen leolvasva és kerekítve; a lecke önellenőrzése összeveti a görbével. -->
- fű vörösben: 4 %
- fű infravörösben: 70 %

## 4. Valódi és hamis színes kép
A képernyő minden pixelt piros, zöld és kék fényből kever ki. **Valódi színes képen** a vörös sáv kerül a piros csatornára, **hamis színes képen** a közeli infravörös. ==Ahol sok az infravörös, ott piros lesz a kép: ezért izzik az egészséges növényzet.==

### Feliratok
- csatornák cím: A képernyő színei ← a sávok
- erdőpixel cím: Egy erdőpixel színe
- erdőpixel eredmény: a három csatorna keveréke
- tévhit 4: „A műholdkép egy fénykép.”
- cáfolat 4: mérés – a színeket mi választjuk hozzá
- jelm cím: Hamis színes képen:
- jelm növény: piros: élő, zöld növényzet
- jelm víz: sötét: víz
- jelm beépített: világoskék: falu, beton
- jelm csupasz: szürkéskék: tarló, szántott föld
- csúszka csatorna piros: piros csatorna
- csúszka csatorna zöld: zöld csatorna
- csúszka csatorna kék: kék csatorna
- gomb valódi: valódi
- gomb hamis: hamis
- gomb IR: infravörös
- forrás 4: Forrás: a görbék: USGS splib05a · a táj és a keverési arányok kitaláltak

## 5. Mekkora egy pixel?
A **felbontás** azt mutatja, mekkora terület egy pixel: a Sentinel-2-nél {Sentinel-2 pixelmérete}, a Landsatnál {Landsat pixelmérete}, a MODIS-nál {MODIS pixelmérete}. Húzd a csúszkát! A **méretarány** megmondja, hányszor kicsinyít a térkép: {térkép méretaránya} mellett egy 10 m-es pixel csak {pixel a térképen}. Az **aránymérték** ezt vonalzóként mutatja. ==Egy ember a pixel töredéke: arcot, rendszámot nem lát a műhold.==

### Feliratok
- felbontás cím: Pixelméret: #
- aránymérték vég: # m
- pixel adat cím: Mit jelent egy pixel?
- pixel valóságban: 1 pixel a valóságban: # × #
- pixel térképen: # térképen: # mm
- pixel darab: a kép: # × # pixel
- kép mérete: a táj mérete: # m × # m
- felbontás S2: # · Sentinel-2
- felbontás Landsat: # · Landsat
- felbontás MODIS: # · MODIS
- tévhit 5: „A műhold egy embert is lát.”
- egy pixel: egy # × #-es pixel
- jel autó: autó: #
- jel ember: ember felülről: #
- cáfolat 5: az ember egy 10 m-es pixelnek is csak 1/400 része
- legélesebb: A legélesebb polgári műholdak pixele #: autó igen, rendszám nem.
- csúszka felbontás: Pixelméret
- forrás 5: Forrás: ESA (Sentinel-2), USGS (Landsat), NASA (MODIS) · a táj kitalált

### Adatok
- Landsat pixelmérete: 30 m
<!-- forrás: USGS, Landsat 8–9 OLI multispektrális sávjai 30 m (pankromatikus 15 m, termális 100 m), https://www.usgs.gov/landsat-missions/landsat-9, lekérdezve: 2026-12-07; közkincs. -->
- MODIS pixelmérete: 250 m
<!-- forrás: NASA MODIS (Terra/Aqua), 1. és 2. sáv (vörös és közeli IR) 250 m-es pixellel, https://modis.gsfc.nasa.gov/about/specifications.php, lekérdezve: 2026-12-07. -->
- térkép méretaránya: 1 : 50 000
<!-- forrás: a terv példája (1 : 50 000-es topográfiai térkép), lekérdezve: 2026-12-07. -->
- pixel a térképen: 0,2 mm
<!-- forrás: számolt a fenti méretarányból: 10 m · 1000 mm/m / 50 000 = 0,2 mm. -->
<!-- forrás (az alábbiakra): kerekített példaméretek (egy közepes személyautó kb. 4,5 m × 1,8 m; egy felnőtt vállszélessége felülről kb. 0,5 m) – példa, nem mért adat. -->
- autó hossza: 4,5 m (modell)
- autó szélessége: 1,8 m (modell)
- ember felülről: 0,5 m (modell)
- legélesebb polgári pixel: kb. 30 cm
<!-- forrás: Maxar WorldView-3 adatlap: pankromatikus felbontás 31 cm (a nadírban), https://resources.maxar.com/data-sheets/worldview-3, lekérdezve: 2026-12-07; a lecke „kb. 30 cm”-t ír. -->

## 6. Hol van? Keresőhálózat és világtájak
A **keresőhálózat** betűs oszlopokra és számozott sorokra osztja a képet, így egy hely röviden megnevezhető, például „D4”. A sarkokban a **földrajzi fokhálózat** szélessége és hosszúsága áll. A **fővilágtájak** (É, K, D, Ny) között vannak a **mellékvilágtájak** (ÉK, DK, DNy, ÉNy). ==Melyik cellában van a tó északnyugati partja? Kattints rá!==

### Feliratok
- koord szélesség: # É
- koord hosszúság: # K
- irány É: É
- irány ÉK: ÉK
- irány K: K
- irány DK: DK
- irány D: D
- irány DNy: DNy
- irány Ny: Ny
- irány ÉNy: ÉNy
- fővilágtájak: fővilágtájak: É, K, D, Ny
- mellékvilágtájak: mellékvilágtájak: ÉK, DK, DNy, ÉNy
- feladat 6: Melyik cellában van a tó északnyugati partja?
- választásod: A te válaszod: #
- cella jó: Jó: ez az a cella!
- cella megoldás: Megoldás: #
- kép fokban: Az egész kép a fokhálózaton csak #″ széles és #″ magas.
- kép fokban 2: 1° = 60′ és 1′ = 60″: a kép kisebb egy szögpercnél.
- gomb megoldás 6: Megoldás
- forrás 6: Forrás: a táj kitalált, a sarkok koordinátája kerek példaszám; a fokhálózat kiterjedése számolt

### Adatok
- kép északnyugati sarka: 47° 00′ É, 19° 00′ K
<!-- forrás: kerek példaszám (kitalált táj, nem valódi hely). A többi sarkot a lecke számolja: 1° szélesség = 111,2 km, 1° hosszúság = 111,2 km · cos(szélesség); 960 m 47°-on kb. 46″, 600 m kb. 19″. -->

## 7. Két időpont: mit tett az aszály?
Ugyanaz a táj két nyár végén: egy átlagos és egy aszályos évben. Melyik cellában változott a legtöbb? Kattints rá!

==A különbségkép megmutatja, hol változott a legtöbb – nem mindig ott, ahová a szem néz.== A tó összement, de a kiszáradt rét még többet változott. Valódi példa: a Velencei-tónál 2026. október 5-én csak {Velencei-tó 2026 október} volt a vízállás.

### Feliratok
- tipp7 kérdés: Melyik cellában változott a legtöbb? Kattints rá!
- idő 1: átlagos nyár vége
- idő 2: aszályos nyár vége
- kattints cellára: Kattints egy cellára valamelyik képen!
- különbségkép: Különbségkép: mennyit változott a négy sáv?
- sok változás: sok
- nincs változás: semmi
- legtöbb változás: Legtöbb változás: # cella
- miért ott: A kiszáradt rét elvesztette a piros színét, mert sokkal kevesebb infravöröst ver vissza. A tó szélén előbukkant a meder.
- velence cím: Valódi példa: a Velencei-tó
- velence 2022: 2022. szeptember: # (akkori rekord)
- velence 2026: 2026. október 5.: csak #
- velence sor: agárdi vízmérce – nem a víz mélysége
- gomb különbség: különbségkép ki/be
- forrás 7: Forrás: vízállás: OVF (MTI, Telex, 2026) · a táj és az aszály hatása kitalált modell

### Adatok
- Velencei-tó 2022 szeptember: 53 cm
<!-- forrás: OVF-adat a sajtóban: a 2022. szeptemberi 53 cm-es agárdi vízállás volt a korábbi negatív rekord (Telex, 2026-07-15, https://telex.hu/belfold/2026/07/15/velencei-to-balaton-vizszint-csapadekhiany; 444, 2026-06-23), lekérdezve: 2026-12-07. -->
- Velencei-tó 2026 október: 4 cm (2026, frissítendő)
<!-- forrás: OVF az MTI-nek, 2026. október 5. (hétfő) reggel: az agárdi vízmérce 4 cm-t mutatott, egy évvel korábban 69 cm-t (Telex, 2026-10-05, https://telex.hu/belfold/2026/10/05/ot-centimeter-alatt-velencei-to-vizallas-agard), lekérdezve: 2026-12-07. A vízállás a vízmérce nullpontjához mért szint, nem a tó mélysége. -->

## 8. Mire jó, és mióta van?
A Landsat-program {Landsat 1 indulása} óta figyeli a Földet. A Sentinel-2 két műholdja {Sentinel-2 visszatérési ideje} alatt méri újra ugyanazt a helyet. Az adat ingyenes és nyílt. Így követhető az aszály, az árvíz, az erdőtűz, a termés és a városok növekedése. ==A műholdkép nem élő: akár napokkal korábbi, és felhős időben nem látni a földet.==

### Feliratok
- idővonal cím: Földmegfigyelő műholdak – néhány fontos indulás
- esemény Landsat 1: Landsat 1
- esemény Landsat 8: Landsat 8
- esemény Sentinel-2A: Sentinel-2A
- esemény Sentinel-2B: Sentinel-2B
- esemény Landsat 9: Landsat 9
- esemény Sentinel-2C: Sentinel-2C
- hónap cím: Egy hónap egy hely fölött (Sentinel-2)
- jel átrepül: átrepül, jó kép
- jel felhő: felhős: a talajt nem látja
- tévhit 8: „A műholdkép élő, mindig friss.”
- alk cím: Mire használják?
- alk aszály: aszályfigyelés
- alk árvíz: árvíz, belvíz
- alk tűz: erdőtűz, leégett terület
- alk termés: termésbecslés
- alk város: városok növekedése
- forrás 8: Forrás: USGS (Landsat), ESA (Sentinel-2) · a felhős napok példák

### Adatok
<!-- forrás (az alábbiakra): USGS, „Landsat Missions” (Landsat 1: 1972. július 23., ERTS-1 néven; Landsat 8: 2013. február 11.; Landsat 9: 2021. szeptember 27.), https://www.usgs.gov/landsat-missions/landsat-satellite-missions, lekérdezve: 2026-12-07; ESA (Sentinel-2A: 2015. június 23.; Sentinel-2B: 2017. március 7.; Sentinel-2C: 2024. szeptember 5.), https://sentiwiki.copernicus.eu/web/s2-mission, lekérdezve: 2026-12-07. A 2C 2025 elején átvette a 2A helyét; a 2A meghosszabbított küldetésben folytatja, így ma is két műhold adja az 5 napos visszatérést. -->
- Landsat 1 indulása: 1972. július 23.
- Landsat 8 indulása: 2013. február 11.
- Sentinel-2A indulása: 2015. június 23.
- Sentinel-2B indulása: 2017. március 7.
- Landsat 9 indulása: 2021. szeptember 27.
- Sentinel-2C indulása: 2024. szeptember 5.

## 9. Összefoglalás: a fénytől a térképig
Rakd sorba a láncot! A Nap fénye a felszínre esik, és minden felszín a saját „ujjlenyomata” szerint veri vissza. A műhold sávonként méri, mi pedig színes képet keverünk belőle. ==Két időpont képét összevetve látjuk, mi változott.== Hol van még ilyen? A kórházi ujjcsipesz is vörös és infravörös fénnyel méri a vér oxigénjét.

### Feliratok
- hely 1: 1.
- hely 2: 2.
- hely 3: 3.
- hely 4: 4.
- hely 5: 5.
- k nap: a Nap megvilágítja a tájat
- k felszín: a felszín a saját görbéje szerint ver vissza
- k sáv: a műhold sávonként méri
- k kép: a sávokból színes kép lesz
- k összevetés: két időpont összevetése
- gomb megoldás: Megoldás
- gomb újra: Újra
- válasz cím: Miért piros az erdő?
- válasz sor: Mert a hamis színes kép a közeli infravöröst festi pirosra, és az egészséges levél ebből veri vissza a legtöbbet. A piros szín tehát nem hiba, hanem élő növényzet.
- hol cím: Hol van még ilyen?
- hol sor 1: A kórházi ujjcsipesz (pulzoximéter) is vörös és infravörös fényt hasonlít össze: így méri a vér oxigénjét.
- hol sor 2: A csillagászati képek is gyakran hamis színesek: a láthatatlan fényt fordítják színekre.

<!--
  Vitatott / bizonytalan pontok:
  - A terv a Velencei-tó 2022. július 30-i 62 cm-es vízállását nevezte abszolút rekordnak. Ez a szám elavult: 2022
    szeptemberében 53 cm-re apadt, 2026 júniusában ezt is alámérte (52 cm), és 2026. október 5-én az agárdi vízmérce
    4 cm-t mutatott (OVF az MTI-nek). Mindkét új szám sajtóból (OVF-közlés), az OVF saját adatbázisában nem néztük meg;
    a vízállás változik, a 2026-os szám „frissítendő”.
  - A „vörös él” és a hamis színes kép magyarázata (klorofill: vörös elnyelés; a levél belső szerkezete: infravörös
    szórás) a távérzékelési tankönyvek közös tudása; a 13–14 éveseknek egyszerűsítve.
  - A keresőhálózat betű–szám sorrendje (oszlop betűvel, sor számmal) a hazai atlaszok szokása; NKP-atlasszal nem
    egyeztettük.
  - A legélesebb polgári műholdas pixel (kb. 30 cm) egy gyártó adatlapjáról; a cégnevet a lecke nem írja ki.

  Modell-egyszerűsítések és források:
  - A táj 96 × 60 pixeles, 10 m-es pixellel (960 m × 600 m), kitalált: tó (ellipszis enyhe hullámzással), nádas, egy
    lombos erdő, téglalap alakú táblák (zöld szántó, tarló, szántott föld), rét, falu, utak.
  - Minden pixel négy sávja (B2 490 nm, B3 560 nm, B4 665 nm, B8 842 nm) a .md görbéiből, a sávközépen lineárisan
    leolvasva (a valódi sáv 30–100 nm széles; a görbe itt sima, így a különbség kicsi). Keverések: nádas = 65 % fű +
    35 % víz; tarló = 60 % száraz fű + 40 % talaj; rét = 85 % fű + 15 % száraz fű; falu = 20–60 % beton + 12 %
    aszfalt + a maradék kert (fű); út = 55 % aszfalt + 45 % útszél; erdő = falevél × 0,62–0,92 (a lombkorona árnyéka);
    a zöld szántó táblánként 0,88–1,06-szoros. Pixelenként ±5 % zaj (seedelt, determinisztikus).
  - Az aszályos nyár (modell): a tó sugara 72 %-ra csökken, a szabaddá vált meder = talaj × 0,8; a rét teljesen száraz
    fű; a zöld szántó 45 % fű + 55 % száraz fű; a nádas 45 % száraz fű + 30 % fű + 25 % talaj; az erdő közeli IR-je
    × 0,82, vöröse × 1,35; a falu kertjei felerészt kiszáradnak. Valódi mérés nincs mögötte, csak az irány valódi.
  - Különbségkép: a négy sáv változásának négyzetösszeg-gyöke pixelenként (százalékpontban); a „legtöbb változás” a
    cella 120 pixelének átlaga.
  - Megjelenítés: a látható sávok 0–25 %, a közeli IR 0–75 % között nyújtva, 0,8-es gammával – a valódi
    műholdképeket is így „nyújtják”, a pontos értékek a feldolgozótól függnek.
  - Felbontás: a 30 m-es és a 250 m-es kép a 10 m-es pixelek 3 × 3-as, illetve 25 × 25-ös tömbátlaga (a kép szélén
    csonka tömb). A valódi Landsat- és MODIS-kép más műszerrel, más sávokkal készül.
  - A kép sarkainak koordinátája kerek példaszám; a többi sarkot gömbi közelítéssel számolja a lecke (R = 6371 km).
  - Az idővonal csak néhány fontos indulást mutat; a Landsat 2–7 és a többi földmegfigyelő műhold kimarad.
  - A felhős napok a hónapban példák.
  - Valódi műholdfelvétel, képernyőkép a leckében nincs (licenc és szerkesztői elv): csak a számok.
-->
