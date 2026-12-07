# Miért érkezik folyóink vizének 95 %-a külföldről? – a medencejelleg
tantárgy: Földrajz · évfolyam: 7–8. · témakör: 4. A Kárpát-medence térsége

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/foldrajz-7-8/07-medence.md
  A számok az animációt is vezérlik: a 95/5 %-os oszlop, a vízgyűjtő-arányok, a rekordok, a szennyezés
  dátumai (ezekből jön a szennyezésfolt helye a térképen) és a hőmérséklet-ábra az itt megadott értékekből
  rajzolódik. A lefolyásmodell (esőcsepp, folyóhálózat, vízgyűjtő) a NOAA ETOPO 2022 domborzati rácsából
  számol; a beégetés mélysége modellparaméter (lásd a végén).
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: nézzük meg
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- modell bélyeg: modell
- vázlatos bélyeg: vázlatos
- mai határok: mai határok
- torzítás: függőleges torzítás #×
- méretarányos: méretarányos
- forrás domborzat: Forrás: NOAA ETOPO 2022 (domborzat), Natural Earth (folyók, határok)
- Magyarország felirat: Magyarország
- Vaskapu: Vaskapu
- Dévényi-kapu: Dévényi-kapu
- f Duna: Duna
- f Tisza: Tisza
- f Dráva: Dráva
- f Száva: Száva
- f Maros: Maros
- f Szamos: Szamos

### Adatok
- domborzat: NOAA ETOPO 2022
<!-- forrás: NOAA NCEI ETOPO 2022 15 Arc-Second Global Relief Model, doi:10.25921/fd45-gt74, a shared/foldrajz/domborzat-karpat.js 3′-es rácsa (Kárpát-medence), közkincs; lekérdezve: 2026-11-23 -->
- beégetés fő folyók: 50 m (modell)
<!-- forrás: modellparaméter (folyóbeégetés: a Natural Earth fő folyóinak – Duna, Tisza, Dráva, Száva, Mura – cellái ennyivel lejjebb kerülnek, és a folyásirányban nem emelkedhetnek; kitalált példa, nem mért érték), lekérdezve: 2026-12-07 -->
- beégetés mellékfolyók: 25 m (modell)
<!-- forrás: modellparaméter (a többi Natural Earth-folyóvonal beégetése), lekérdezve: 2026-12-07 -->

## 1. Honnan jön a folyóink vize?
A Duna, a Tisza és a Dráva a déli határon hagyja el az országot. ==Mit gondolsz, a kilépő víz hány százaléka hullott Magyarországon?== Tippelj!

Csak {hazai arány}! A víz {külföldi arány}-a a szomszéd országokból érkezik. Miért? A válasz a **domborzatban** van.

> megjegyzés: Honnan tudjuk? A határon belépő és kilépő folyók vízhozamát mérik, és összevetik.

### Feliratok
- tipp1 kérdés: A kilépő víz hány százaléka hullott itthon?
- tipp1 95: 95 %
- tipp1 50: 50 %
- tipp1 5: 5 %
- kilépő víz: kilépő víz
- oszlop cím: A déli határon kilépő víz
- oszlop külföld: külföldről érkezett: # %
- oszlop itthon: itthon hullott: # %
- forrás 1: Forrás: Magyarország térképekben (felszíni vizek); OVF

### Adatok
- külföldi arány: kb. 95 %
<!-- forrás: Magyarország térképekben (MTA CSFK Földrajztudományi Intézet), „Felszíni és felszín alatti vizek” fejezet: a déli határszelvényen kilépő folyók sokéves átlagos vízhozamának 95 %-a külföldi eredetű; az OVF ugyanezt közli, az MNB 94 %-ot ír – a lecke „kb. 95 %”-ot ír; lekérdezve: 2026-12-07 -->
- hazai arány: kb. 5 %
<!-- forrás: uo. (az országban alig 5 % képződik) -->

## 2. A tál: a Kárpát-medence
A **Kárpát-medence** egy hatalmas tál: körben a Kárpátok, nyugaton az Alpok, délen a Dinári-hegység, az alján az Alföld. ==Magyarország a tál legmélyén fekszik.==

Tévhit: „A Kárpát-medence = Magyarország.” Nyomd meg a gombot!

> megjegyzés: Projekt: építsétek meg a medencét homokasztalon!

### Feliratok
- cím 2: A Kárpát-medence tömbszelvénye
- gomb Magyarország: Hol van Magyarország?
- gomb torzított: torzított
- gomb méretarányos: méretarányos
- Alpok: Alpok
- Kárpátok: Kárpátok
- Dinári-hegység: Dinári-hegység
- Alföld: Alföld
- Erdélyi-középhegység: Erdélyi-középhegység
- Erdélyi-medence: Erdélyi-medence
- Gyálarét: Gyálarét, #
- tévhit 2: a medence ≠ Magyarország

### Adatok
- Gyálarét magassága: 76 m
<!-- forrás: KSH, Magyarország legmélyebb pontja: Gyálarét (Szeged), 76 m – a 75,8 m-es érték nem kerül be; lekérdezve: 2026-12-07 -->

## 3. Hová fut az esőcsepp?
Kattints a tömbszelvényre: onnan egy csepp gurul lefelé, mindig a legmeredekebb úton. Ahol a cseppek útja elválik, ott a **vízválasztó**.

==A medence szinte minden cseppje egy kapun, a Vaskapun át távozik.== A Vaskapu **vízgyűjtője** az a terület, ahonnan ide folyik a víz. Magyarország teljes egészében a Duna vízgyűjtőjén van.

### Feliratok
- tipp3 kérdés: Egy csepp a Hargitára hull. Hol hagyja el a medencét?
- tipp3 Vaskapu: a Vaskapunál
- tipp3 Dévény: a Dévényi-kapunál
- tipp3 Kárpátok: át a Kárpátokon
- kattints 3: Kattints bárhová: onnan gurul a csepp!
- vízválasztó: vízválasztó
- vízgyűjtő 3: a Vaskapu vízgyűjtője
- kimenet Vaskapu: a Vaskapun át
- kimenet kívül: kifolyik a medencéből
- kimenet Balti: a Balti-tenger felé
- Duna-arány: Magyarország: kb. # %-a a Duna vízgyűjtőjének
- forrás 3: Forrás: ICPDR (vízgyűjtő), KSH (terület); csepp: modell (NOAA ETOPO 2022)

### Adatok
- Magyarország területe: 93 025 km²
<!-- forrás: KSH, Magyarország területe 93 025 km²; lekérdezve: 2026-12-07 -->
- Duna vízgyűjtője: 801 463 km²
<!-- forrás: ICPDR (Nemzetközi Duna-védelmi Bizottság), „Danube River Basin”: 801 463 km² – ugyanez a szám a termeszettudomany-5-6/16 leckében; a Magyarország térképekben 817 800 km²-t, a KSH 817 000 km²-t közöl (azzal kb. 11,4 %); lekérdezve: 2026-12-07 -->
- Duna-vízgyűjtő magyar része: kb. 12 %
<!-- forrás: levezetett: 93 025 / 801 463 = 11,6 % ≈ 12 % (a lecke L.checks()-e ellenőrzi); lekérdezve: 2026-12-07 -->

## 4. Kirajzolódnak a folyók
Most minden rácspontra esik egy csepp. Ahol sok csepp útja összefut, ott kék vonal lesz: ==a folyóhálózat magától kirajzolódik a domborzatból.==

A Tisza vízgyűjtőjének csak {Tisza magyar része} van nálunk. A hegyekben ráadásul több eső és hó esik. Ezért jön a víz {külföldi arány}-a kívülről – **a medencejelleg első következménye**.

### Feliratok
- cím 4: Minden cellára egy csepp: hová gyűlik össze?
- csúszka küszöb: Mekkora terület vize kell egy folyóhoz?
- küszöb érték: legalább # km²
- gomb valódi: valódi folyók
- valódi folyó: valódi folyó (Natural Earth)
- modellfolyó: a modell folyója
- Tisza vízgyűjtője felirat: a Tisza vízgyűjtője
- Tisza mért: mért: kb. # ezer km²
- Tisza modell: modell: # ezer km²
- Tisza magyar: Magyarországon: kb. # %

### Adatok
- küszöbök: 300; 1000; 3000; 10 000; 30 000 km²
<!-- forrás: modellparaméter (a csúszka fokozatai: legalább ekkora vízgyűjtő kell egy kék vonalhoz), lekérdezve: 2026-12-07 -->
- Tisza vízgyűjtője: 157 186 km²
<!-- forrás: ICPDR, Tisza River Basin: 157 186 km²; a Magyarország térképekben 157 135 km²; lekérdezve: 2026-12-07 -->
- Tisza magyar része: kb. 30 % (modell)
<!-- forrás: a lecke lefolyásmodelljéből számolva (3′-es rács, Magyarország határa: Natural Earth) – 29,7 %; a Wikipédia 46 213 km²-t (29,4 %) ír, ezt nem tudtuk hivatalos forrásban megerősíteni, ezért csak „kb. 30 %”; lekérdezve: 2026-12-07 -->

## 5. Az árhullám útja
Tavasszal a Kárpátokban olvad a hó. A meredek hegyekből a víz gyorsan lefut, a síkságon lassan folyik: ==az árhullám napok, akár két hét alatt ér le Szegedig.== **Második következmény:** az árvíz oka gyakran a határon túl van.

> megjegyzés: Ahol a hegyekben kivágják az erdőt, a víz gyorsabban lefut, és elhordja a talajt is (**talajpusztulás**).

### Feliratok
- cím 5: Hogyan vándorol az árhullám a Tiszán?
- csúszka nap: Hány nap telt el a tetőzés óta Tivadarnál?
- nap érték: #. nap
- Tivadar: Tivadar
- Szeged: Szeged
- árhullám: árhullám
- grafikon cím: vízállás (modell)
- grafikon idő: napok
- rekord Tivadar: rekord: # (#)
- rekord Szeged: rekord: # (#)
- két árvíz: két különböző árvíz rekordja
- honnan típus: mérés
- honnan cím: Vízmérce
- honnan 1: Mit mér?
- honnan 1 v: a vízállást cm-ben, a mérce nullpontjától
- honnan 2: Mit nem?
- honnan 2 v: nem a víz mélységét!
- honnan 3: Ki méri?
- honnan 3 v: a vízügyi igazgatóságok
- forrás 5: Forrás: vízügy (Szlávik 2021, Hidrológiai Közlöny; ATIVIZIG); árhullám: modell

### Adatok
- tivadari rekord: 1014 cm
<!-- forrás: Szlávik L., Hidrológiai Közlöny 2021/2 (a 2001. márciusi felső-tiszai árvíz): Tivadar 1014 cm, 2001. március 6. (előtte 958 cm, 1998); lekérdezve: 2026-12-07 -->
- tivadari rekord napja: 2001. március 6.
<!-- forrás: uo. -->
- szegedi rekord: 1009 cm
<!-- forrás: MTI / infostart.hu, ATIVIZIG: Szeged 1009 cm, 2006. április 21. – ugyanez a foldrajz-9-10/08 és a termeszettudomany-5-6/16 leckében; lekérdezve: 2026-12-07 -->
- szegedi rekord napja: 2006. április 21.
<!-- forrás: uo. (privatbankar.hu, MTI: „2006. április 21-én 1009 centiméter”) -->
- árhullám útja: 12 nap (modell)
<!-- forrás: modellparaméter – a Tivadar–Szeged levonulási idő árhullámonként más („napok, akár két hét”); egy konkrét árvíz mért adatsorát a lecke nem használja, a görbék alakja kitalált példa; lekérdezve: 2026-12-07 -->

## 6. Ami a vízzel jön
2000. január 30-án Nagybányánál átszakadt egy bányai ülepítő gátja: {szennyvíz} cianidos szennyvíz jutott a folyókba. ==A szennyezés a vízzel utazott: két hét alatt Belgrádig jutott.== Becslések szerint {elpusztult hal} hal pusztult el. **Harmadik következmény:** a helyi szennyezés az egész vízgyűjtőt érinti.

> megjegyzés: Húzd a csúszkát: hol tartott a szennyezés?

### Feliratok
- cím 6: A ciánszennyezés útja, 2000
- csúszka dátum: Dátum
- dátum érték: február #.
- dátum január: január #.
- Nagybánya: Nagybánya
- határ 6: román–magyar határ
- Tiszalök: Tiszalök
- Szolnok: Szolnok
- déli határ: déli határ
- Belgrád: Belgrád
- út modell: az út a domborzatból (modell)
- kártya szennyvíz: cianidos szennyvíz: #
- kártya cianid: benne cianid: #
- kártya hal: elpusztult hal: #
- kártya válasz: A válasz: együttműködés
- egyezmény: Duna-védelmi egyezmény: #
- bizottság: Duna-védelmi Bizottság (ICPDR): #
- forrás 6: Forrás: REC (2000), az ENSZ (UNEP/OCHA) jelentése alapján; ICPDR

### Adatok
- gátszakadás napja: 2000. január 30.
<!-- forrás (az alábbiakra): REC (Regional Environmental Center) kiadványa a UNEP/OCHA 2000-es jelentése alapján: gátszakadás január 30-án 22 órakor; kb. 100 000 m³ hulladék, kb. 50–100 t cianiddal; 1240 t elpusztult hal (magyar becslés); a szennyezés útja: február 1. román–magyar határ, február 5. Tiszalök, február 9. Szolnok, február 11. magyar–jugoszláv határ, február 14. Belgrád; lekérdezve: 2026-12-07 -->
- szennyvíz: kb. 100 000 m³
- cianid: kb. 50–100 t
- elpusztult hal: kb. 1240 t
- határ napja: 2000. február 1.
- Tiszalök napja: 2000. február 5.
- Szolnok napja: 2000. február 9.
- déli határ napja: 2000. február 11.
- Belgrád napja: 2000. február 14.
- egyezmény éve: 1994
<!-- forrás: ICPDR: a Duna-védelmi egyezményt 1994. június 29-én írták alá Szófiában; 1998. október 22-én lépett hatályba, ekkor kezdte munkáját a Nemzetközi Duna-védelmi Bizottság (ICPDR); lekérdezve: 2026-12-07 -->
- bizottság éve: 1998
<!-- forrás: uo. -->

## 7. Hideg levegő a tál alján
Téli, szélcsendes éjjel a hideg, nehéz levegő lecsorog a lejtőkön, és megül a tál alján. Lent köd és szmog, fent napsütés: ==ilyenkor a hegyen melegebb van, mint a medence alján.== Ez a **hőmérsékleti fordulat** (inverzió).

A hegykoszorú a nyugati, nedves szelet is gyengíti, ezért a medence belseje szárazabb.

### Feliratok
- cím 7: Metszet a medencén át (é. sz. 47,3°)
- gomb nappal: szeles nappal
- gomb inverzió: téli szélcsend
- köd: köd, szmog
- napsütés: napsütés
- hideg levegő: hideg levegő
- lent: lent: #
- fent: fent (1000 m): #
- magasság m: magasság (m)
- km lépték: # km
- profil cím: hőmérséklet és magasság
- Alpokalja: Alpokalja
- Alföld 7: Alföld
- Erdélyi-középhegység 7: Erdélyi-középhegység
- Erdélyi-medence 7: Erdélyi-medence
- Keleti-Kárpátok 7: Keleti-Kárpátok
- forrás 7: Forrás: NOAA ETOPO 2022 (metszet); a hőmérséklet vázlatos

### Adatok
- nappal lent: 4 °C (modell)
<!-- forrás: vázlatos szemléltető érték (kitalált példa: egy szeles téli nappal); nem egy konkrét nap mérése; lekérdezve: 2026-12-07 -->
- nappal fent: −2 °C (modell)
<!-- forrás: uo. (kb. 0,6 °C / 100 m hőmérséklet-csökkenés, kerekítve) -->
- inverzió lent: −7 °C (modell)
<!-- forrás: vázlatos szemléltető érték (téli szélcsendes reggel); nem egy konkrét nap mérése; lekérdezve: 2026-12-07 -->
- inverzió fent: 3 °C (modell)
<!-- forrás: uo. -->

## 8. Egy medence, sok táj
A medence tájai ma több ország területén vannak. A **tájnevek** – Erdély, Felvidék, Kárpátalja, Délvidék – tájakat jelölnek, nem országokat. A **tájhasználat** azt jelenti, mire használjuk a tájat: szántó, erdő, gát, út. ==A víz, az árvíz és a szennyezés nem áll meg a határon,== ezért a medence országai csak együtt tudnak jól gazdálkodni.

### Feliratok
- cím 8: A Kárpát-medence tájai
- gomb tájak: tájak
- gomb hegyek: hegyek, medencék
- gomb városok: városok
- Erdély: Erdély (Románia)
- Székelyföld: Székelyföld
- Felvidék: Felvidék (Szlovákia)
- Csallóköz: Csallóköz
- Kárpátalja: Kárpátalja (Ukrajna)
- Délvidék: Délvidék / Vajdaság (Szerbia)
- Burgenland: Őrvidék / Burgenland (Ausztria)
- Északnyugati-Kárpátok: Északnyugati-Kárpátok
- Északkeleti-Kárpátok: Északkeleti-Kárpátok
- Keleti-Kárpátok: Keleti-Kárpátok
- Déli-Kárpátok: Déli-Kárpátok
- Erdélyi-középhegység 8: Erdélyi-középhegység
- Erdélyi-medence 8: Erdélyi-medence
- Bécsi-medence: Bécsi-medence
- Magas-Tátra: Magas-Tátra
- Vereckei-hágó: Vereckei-hágó
- Kassa: Kassa (Košice)
- Kolozsvár: Kolozsvár (Cluj-Napoca)
- Nagyvárad: Nagyvárad (Oradea)
- Szabadka: Szabadka (Subotica)
- Ungvár: Ungvár (Uzhhorod)
- Eger: Eger
- Miskolc: Miskolc
- Arad: Arad
- vásárvonal: a síkság pereme: vásárvonal
- tájnév megjegyzés: a tájnév nem határ
- forrás 8: Forrás: Natural Earth (mai határok, folyók); NOAA ETOPO 2022 (domborzat)

## 9. Összefoglalás: a logikai lánc
Rakd sorba a kártyákat: mi miből következik? ==A medence alakja a lánc első láncszeme.==

Az **éghajlatváltozás** – a Föld éghajlatának tartós megváltozása – a heves esőket a legtöbb helyen gyakoribbá tette. Ezért is fontos, hogy a medence országai együtt védekezzenek.

### Feliratok
- cím 9: A medencejelleg következményei
- lánc 1: a medence tál alakú
- lánc 2: a folyók a tál aljába futnak
- lánc 3: a víz nagy része kívülről jön
- lánc 4: árvíz, szennyezés is kívülről jön
- lánc 5: közös gazdálkodás kell
- hely 1: 1.
- hely 2: 2.
- hely 3: 3.
- hely 4: 4.
- hely 5: 5.
- gomb megoldás: Megoldás
- gomb újra: Újra
- húzd: Húzd a kártyákat a helyükre!
- hol cím: Hol van még ilyen?
- hol szöveg: Egyiptom: a Nílus vize szinte mind külföldről, a csapadékosabb Kelet-Afrikából érkezik.
- hol szöveg 2: Hollandia: a Rajna és a Maas torkolatánál – lásd a 9. leckét.

<!--
  Vitatott / bizonytalan pontok (tanári / szakértői review):
  - 1. lépés: a 95 % a déli határszelvényen kilépő folyók SOKÉVES ÁTLAGOS vízhozamára vonatkozik; száraz és
    nedves években más. Az MNB 94 %-ot ír, a lecke „kb. 95 %”-ot.
  - 2. lépés: Gyálarét Magyarország legmélyebb pontja (KSH: 76 m), nem a Kárpát-medencéé – a medence alja a
    Vajdaságban és a Vaskapu felé tovább lejt. A rács a csúcsokat kisimítja (a cella átlaga), ezért a tömbszelvény
    hegyei alacsonyabbak a valódinál; a függőleges torzítás 20×.
  - 3. lépés: a terv szerint a Magas-Tátra és a Hargita cseppje is a Vaskapun át távozik. A modell (és a valóság)
    szerint ez csak az oldaluk egy részére igaz: a Magas-Tátra legmagasabb csúcsairól (pl. a Gerlachfalvi-csúcs
    déli lejtőjéről) a víz a Poprádba, onnan a Dunajecen és a Visztulán át a Balti-tengerbe folyik; a Hargita
    keleti oldaláról az Oltba, amely a Déli-Kárpátokon (Vöröstoronyi-szoros) át hagyja el a medencét, és a
    Vaskapu ALATT ömlik a Dunába. Ezért a panel „szinte minden cseppről” beszél, és a lecke ezt meg is mutatja
    (a QA-állapotok: a Kriván és a Hargita nyugati oldala → Vaskapu; a Gerlachfalvi-csúcs → Balti-tenger; a Hargita
    keleti oldala → Olt). A Duna vízgyűjtőjének területe forrásonként más (ICPDR 801 463 km², Magyarország
    térképekben 817 800 km², KSH 817 000 km²); a lecke az ICPDR-t használja, mint a termeszettudomany-5-6/16.
  - 4. lépés: a modell vízgyűjtője a 3′-es rácson és a rács szélén (k. h. 13°) levágva számol, ezért a Tisza
    vízgyűjtője a modellben kb. 151 ezer km² (a mért 157 ezer helyett). A magyar rész (kb. 30 %) a modellből jön.
  - 5. lépés: a két rekord két különböző árvízé (Tivadar 2001, Szeged 2006). A levonulási idő árhullámonként
    más; a modell 12 napja szemléltető.
  - 6. lépés: a román bánya üzemeltetőjének neve nem szerepel; felelősségi kérdésben a lecke nem foglal állást.
    A hal pusztulása (1240 t) magyar becslés. A térképen a szennyezés útja a domborzatból számolt út (modell),
    a dátumok a mért értékek.
  - 7. lépés: a hőmérsékletek vázlatosak (nem egy konkrét nap mérései); a valóságban az inverzió vastagsága és
    erőssége napról napra más.
  - 8. lépés: a tájnevek a kerettanterv írásmódjával, tájnévként; mellettük a mai állam neve. Történeti határ
    és minősítő szó nincs, nemzetiségi számot a lecke nem közöl (ld. tortenelem-7-8/14). A „vásárvonal” itt a
    200 m-es szintvonal (a síkság pereme), egyszerűsítés: a valódi vásárvonal-városok a hegyek és a síkság
    találkozásánál, a völgykijáratokban vannak.
  - 9. lépés: IPCC AR6 (WG I, SPM A.3.1): a heves csapadékesemények gyakorisága és intenzitása az 1950-es évek óta
    a legtöbb, megfelelő adattal rendelkező szárazföldi területen nőtt (nagy bizonyosság). A „Hol van még ilyen?”
    kártya minőségi állítás, szám nélkül. A terv láncában az inverzió is szerepelt; az nem következik az előző
    láncszemből (a medencealak mellékága), ezért a lánc itt lineáris ok-okozati sor: tál alak → a folyók a tál
    aljába futnak → a víz nagy része kívülről jön → árvíz, szennyezés is kívülről jön → közös gazdálkodás.
-->

<!--
  Modell-egyszerűsítések és források:
  - Domborzat: NOAA ETOPO 2022 (közkincs), a shared/foldrajz/domborzat-karpat.js 3′-es rácsa (k. h. 13–28°,
    é. sz. 43,5–50,5°), cellánként a 9 db 1′-es minta átlaga – a csúcsok kisimítottak (Gerlachfalvi-csúcs a rácson
    kb. 1680 m a valódi 2655 m helyett), a szorosok (Vaskapu, Dévényi-kapu) a rácson „gátként” látszanak.
  - Lefolyás (FoldRelief.flow): D8 (minden cella a 8 szomszédja közül a legmeredekebb lejtő felé folyik), előtte
    Priority-Flood + ε gödörkitöltés (Barnes et al. 2014: a zárt mélyedések kitöltése, hogy minden csepp a rács
    széléig vagy a tengerig jusson). Folyóbeégetés: a Natural Earth folyóvonalainak cellái 50 m-rel (fő folyók),
    illetve 25 m-rel lejjebb kerülnek, és a folyásirányban nem emelkedhetnek – enélkül a Vaskapu cellája
    (kb. 380 m) gátként a Morava völgyén át a rács déli széle felé terelné a medence vizét. A lecke L.checks()-e
    ellenőrzi: a Kékes, a Kriván (Magas-Tátra), a Hargita nyugati oldala, a Bihar és a Bécsi-medence cseppje a
    Vaskapun át megy; a Tiszabecs → Duna és a Bécs → Vaskapu modellút a valódi folyóvonaltól legfeljebb 2 cellára
    fut (≥ 90 %); a szennyezés dátumozott helyei a Nagybánya-cseppút mentén vannak (≤ 10 km). Futásidő: a
    jelentésben.
  - A modell nem számol párolgással, beszivárgással, csapadékkal: minden cellára „egy csepp” esik. Ezért a
    vízgyűjtő TERÜLETÉT adja, nem a vízhozamot – a 95 %-os arányt nem a modell számolja, hanem a mérés.
  - Árhullám (5. lépés): a vízállás-görbék és a hullám vándorlása szemléltető modell (kitalált példa), nem egy
    árvíz mérése. Rekordok: Szlávik 2021 (Tivadar), MTI/ATIVIZIG (Szeged).
  - Inverzió (7. lépés): a metszet valódi (é. sz. 47,3°, a 3′-es rácsból, FoldRelief.section → FoldSection),
    a hőmérsékletek és a köd vastagsága vázlatos.
  - Levezetett számok (2026-12-07): 93 025 / 801 463 = 11,6 % (≈ 12 %); a Tisza vízgyűjtőjének magyar része a
    modellben 29,7 % (≈ 30 %), Magyarország területének 48,5 %-a a Tisza vízgyűjtőjén (≈ fele).
  - Koordináták (helynevek, csepp-kiindulópontok): a kódban (geometria), kerekítve.
-->

<!-- kitalált példa: az árhullám-görbék (5. lépés), a hőmérsékletek (7. lépés) és a folyóbeégetés mélysége modellparaméterek -->

<!-- Szakmai ellenőrzés: földrajztanár, dátum: –, ajánlás verziója: – (még nincs lektorálva: a lefolyásmodell és az árhullám egyszerűsítései, a 3. lépés kivételei) -->
<!-- Szakmai ellenőrzés: a határon túli magyarság / a Kárpát-medence kutatója, dátum: –, ajánlás verziója: – (még nincs lektorálva: a tájnevek és a mai államnevek a 8. lépésben, a ciánszennyezés semleges leírása) -->
