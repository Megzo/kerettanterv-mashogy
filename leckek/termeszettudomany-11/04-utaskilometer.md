# Mennyi energia kell egy kilométerhez? – hatásfok és kihasználtság
tantárgy: Természettudomány · évfolyam: 11. · témakör: 3. Nyersanyagok, energiaforrások · programok: Fizika 7., Földrajz 4., Kémia 1.

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/termeszettudomany-11/04-utaskilometer.md
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: Nézzük meg!
- magyarázat felirat: Magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- modell bélyeg: modell
- kitalált bélyeg: kitalált adat
- brit adat bélyeg: brit adat, 2026
- kerék felirat: a keréken
- benzines autó felirat: benzines autó
- villanyautó felirat: villanyautó
- forrás DOE: Forrás: US DOE és EPA, fueleconomy.gov (vegyes menet)
- forrás DESNZ: Forrás: DESNZ, brit kibocsátási tényezők, 2026
- hő felirat: hő
- utaskm tengely: g CO₂e / utaskilométer

### Adatok
<!-- forrás (az alábbiakra): U.S. Department of Energy és U.S. EPA, fueleconomy.gov, „Where the Energy Goes: Gasoline Vehicles”, https://www.fueleconomy.gov/feg/atv.shtml – vegyes (55 % városi, 45 % országúti) menet; a 2026-12-16-i letöltéskor a szerver 503-at adott, ezért a Wayback Machine 2026-12-08-i másolatából olvasva (web.archive.org/web/20261208181007/…), lekérdezve: 2026-12-16; amerikai kormányzati adat, hivatkozással -->
- benzines autó a keréken: 18–25 %
- benzinmotor vesztesége: 68–72 %
- benzines segédberendezések: 4–6 %
- benzines hajtáslánc: 3–5 %
- benzines elektromos fogyasztók: 0–2 %
<!-- forrás (az alábbiakra): U.S. DOE és U.S. EPA, fueleconomy.gov, „Where the Energy Goes: Electric Cars”, https://www.fueleconomy.gov/feg/atv-ev.shtml – vegyes menet; Wayback Machine 2026-12-11-i másolat, lekérdezve: 2026-12-16; a forrás ábrájának feliratai a hajtásveszteségre 18 %-ot és 22 %-ot is írnak, ezért tartomány -->
- villanyautó töltési vesztesége: 10 %
- villanyautó hajtásvesztesége: 18–22 %
- villanyautó segédberendezései: 3 %
- villanyautó a keréken: 65–69 %
- visszanyert fékenergia: 22 %
<!-- forrás (az alábbiakra): UK Department for Energy Security and Net Zero (DESNZ), „Greenhouse gas reporting: conversion factors 2026”, flat file v1.2 (javított, 2026-07-31), https://www.gov.uk/government/publications/greenhouse-gas-reporting-conversion-factors-2026, lekérdezve: 2026-12-16; Open Government Licence v3.0 – „SECR kWh pass & delivery vehs” (Average car, Petrol, 0,69903 kWh/km, Net CV) és „SECR kWh UK electricity for EVs” (Average car, BEV, 0,20358 kWh/km) -->
- benzines autó energiaigénye: 0,70 kWh/km
- villanyautó energiaigénye: 0,204 kWh/km

## 1. Tippelj: mennyi jut a kerékre?
Az **energiagazdálkodás** azt vizsgálja, hogyan használjuk fel az energiát, és mennyi vész el útközben.

Tankolsz egy tele tankot. A benzin energiájának mekkora része ==hajtja valóban a kerekeket==?

Átlagos, vegyes (városi és országúti) menetre gondolj!

> megjegyzés: A választás után a vásznon a forrás tartománya jelenik meg.

### Feliratok
- tipp kérdés: A tankolt energia hány százaléka jut a kerékre?
- tipp 20: kb. 20 %
- tipp 50: kb. 50 %
- tipp 80: kb. 80 %
- tartály felirat: benzin a tartályban
- skála felirat: a kerékre jutó rész
- vegyes sáv felirat: vegyes menet: #
- teljes sáv felirat: menettől függően: #

### Adatok
- benzines autó tartománya: 12–30 % <!-- forrás: fueleconomy.gov, „Where the Energy Goes: Gasoline Vehicles” (1. bekezdés: „Only about 12%–30%… depending on the drive cycle”), lekérdezve: 2026-12-16 -->

## 2. A benzin útja: a nagyobb része hő
A motorban a benzin energiájának {benzinmotor vesztesége} ==hőként távozik== a hűtővízzel és a kipufogógázzal. Kevés jut a szivattyúkra, a sebességváltóra, a lámpákra. A kerékre csak {benzines autó a keréken} marad.

Ez egy **energiafolyam-ábra**: a sáv vastagsága arányos az energiával.

> megjegyzés: A sávok a tartományok közepét mutatják. A kerékre jutó energia is hővé válik: légellenállás, gördülés, fékezés.

### Feliratok
- cím 2: Benzines autó: a tartálytól a kerékig
- benzin bemenet: benzin a tartályban: 100 %
- motor hő felirat: motor: hő
- segéd felirat: szivattyúk, segédüzem
- hajtáslánc felirat: hajtáslánc
- fogyasztók felirat: lámpák, elektronika
- km sablon: 1 km ≈ # kWh benzin

## 3. Villanyautó: a hálózattól a kerékig
A villanymotor sokkal kevesebb hőt termel: a hálózatból vett energia {villanyautó a keréken} része jut a kerékre. Fékezéskor a motor **generátorként** visszatölti az akkumulátort.

Most kilométerenként rajzoltunk. ==A keréken mindkét autónak nagyjából ugyanannyi kell==: a különbség a veszteségben van.

> megjegyzés: Brit flottaátlag: {benzines autó energiaigénye} és {villanyautó energiaigénye}.

### Feliratok
- cím 3: Egy kilométer energiája
- hálózat bemenet: hálózatból
- töltés felirat: töltés
- hajtás felirat: motor, inverter
- villany segéd felirat: fűtés, elektronika
- visszanyerés felirat: visszanyert fékenergia: #
- km bemenet sablon: 1 km: # kWh
- kerék km sablon: a keréken ≈ # kWh
- veszteség felirat: veszteség (főleg hő)

## 4. És honnan jön az áram?
A **fosszilis energiahordozót** (szenet, földgázt) égető erőmű is hőerőgép. Egy szénerőmű az energia {szénerőmű hatásfoka} részét alakítja árammá.

Ha a szénbányától számolunk, a villanyautó ==nagyjából ott tart, mint a benzines== a tartálytól. Kapcsolj földgázerőműre!

> megjegyzés: Az erőművek hatásfokát a fizika 7–8/02 is mutatta. A benzin finomítását itt nem számoljuk.

### Feliratok
- cím 4: Az erőműtől a kerékig
- szén gomb: szénerőmű
- gáz gomb: földgázerőmű
- szén bemenet: szén az erőműben: 100 %
- gáz bemenet: földgáz az erőműben: 100 %
- erőmű hő felirat: erőmű: hő
- hálózat felirat: távvezeték
- lánc kerék sablon: a keréken ≈ # %
- lánc tartomány sablon: tartomány: #
- benzines összevetés sablon: benzines autó, tartálytól: #
- forrás lánc: Forrás: IPCC AR5 (2014), US DOE és EPA, DESNZ (2026)

### Adatok
<!-- forrás (az alábbiakra): IPCC AR5 WGIII (2014), Annex III, Table A.III.1 – Plant efficiency (%), Min / Median / Max: Coal – PC 33 / 39 / 48, Gas – Combined Cycle 41 / 55 / 60; https://www.ipcc.ch/site/assets/uploads/2018/02/ipcc_wg3_ar5_annex-iii.pdf, lekérdezve: 2026-12-16; az IPCC-jelentés hivatkozással idézhető -->
- szénerőmű hatásfoka: 33–48 %
- szénerőmű tipikus hatásfoka: 39 %
- földgázerőmű hatásfoka: 41–60 %
- földgázerőmű tipikus hatásfoka: 55 %
- hálózati veszteség: 9 % <!-- forrás: saját számolás a DESNZ 2026 tényezőiből: a T&D-tényező (0,01299 kg/kWh) és a termelési tényező (0,13096 kg/kWh) összegéhez viszonyítva 9,0 % – a lecke L.checks-szel újraszámolja; brit érték, lekérdezve: 2026-12-16 -->

## 5. Kibocsátás: az áramkeveréken múlik
A villanyautónak nincs kipufogója, az erőmű kéményének viszont van. Az **áramkeverék** (mely erőművek adják az áramot) dönti el, mennyi CO₂ jut egy kilométerre.

==Húzd a csúszkát!== Szénerőművi áramnál a villanyautóé annyi, mint a benzinesé; **megújuló** áramnál szinte semmi.

> megjegyzés: Modell: csak az égetés, gyártás nélkül.

### Feliratok
- cím 5: Mennyi CO₂ jut egy kilométerre?
- intenzitás csúszka: Az áram kibocsátása (g CO₂e/kWh)
- intenzitás skála: az áram kibocsátása, g CO₂e/kWh
- kipufogó felirat: a kipufogóból
- kémény felirat: az erőmű kéményéből
- km tengely: g CO₂e / km
- gáz sáv felirat: földgázerőmű
- szén sáv felirat: szénerőmű
- nulla felirat: szél, nap, víz, atom
- forrás 5: Forrás: IPCC AR5 (2014), DESNZ (2026)

### Adatok
- benzines autó kibocsátása: 161,5 g CO₂e/km <!-- forrás: DESNZ 2026, Passenger vehicles, Average car, Petrol, 0,16152 kg CO₂e/km (közvetlen, Scope 1, WTT nélkül), lekérdezve: 2026-12-16, OGL v3.0 -->
- villanyautó kibocsátása brit árammal: 29,5 g CO₂e/km <!-- forrás: DESNZ 2026, UK electricity for EVs (BEV, 0,02686 kg/km) + UK electricity T&D for EVs (BEV, 0,00266 kg/km), lekérdezve: 2026-12-16, OGL v3.0 -->
- brit áram kibocsátása: 131 g CO₂e/kWh <!-- forrás: DESNZ 2026, UK electricity, Electricity generated, 0,13096 kg CO₂e/kWh, lekérdezve: 2026-12-16, OGL v3.0 -->
- brit hálózati veszteség kibocsátása: 13 g CO₂e/kWh <!-- forrás: DESNZ 2026, Transmission and distribution, T&D – UK electricity, 0,01299 kg CO₂e/kWh, lekérdezve: 2026-12-16, OGL v3.0 -->
<!-- forrás (az alábbiakra): IPCC AR5 WGIII (2014), Annex III, Table A.III.2 – Direct emissions (gCO2eq/kWh), Min / Median / Max: Coal – PC 670 / 760 / 870, Gas – Combined Cycle 350 / 370 / 490; nukleáris, szél, nap, víz: 0 (közvetlen); lekérdezve: 2026-12-16 -->
- szénerőmű kibocsátása: 670–870 g CO₂e/kWh
- szénerőmű tipikus kibocsátása: 760 g CO₂e/kWh
- földgázerőmű kibocsátása: 350–490 g CO₂e/kWh

## 6. Utaskilométer: ki mennyit visz?
Egy busz többet fogyaszt, mint egy autó, de sok utast visz. Ezért a kibocsátást **utaskilométerre** (egy utas, egy kilométer) számoljuk.

Honnan tudjuk? Mért fogyasztásból és ==utasszám-statisztikából==: a brit helyi buszon átlag {helyi busz átlagos utasszáma} utazik, egy autóban {átlagos utasszám autóban}.

> megjegyzés: A szaggatott oszlop a repülés kondenzcsíkjait és más magaslégköri hatásait is becsüli (CO₂-rész × {sugárzási kényszer szorzója}).

### Feliratok
- cím 6: Kibocsátás utaskilométerenként
- villamos felirat: villamos
- vasút felirat: vasút
- távolsági busz felirat: távolsági busz
- helyi busz felirat: helyi busz
- repülő felirat: belföldi repülő
- autó utas sablon: # fővel
- sugárzási felirat: magaslégköri hatásokkal
- honnan cím: Honnan tudjuk?
- honnan 1: mért fogyasztás ÷ utaskilométer
- honnan 2: helyi busz: átlag #
- honnan 3: belföldi járat: # foglalt hely
- honnan 4: autó: átlag # (EEA)

### Adatok
<!-- forrás (az alábbiakra): DESNZ 2026 (flat file v1.2), Business travel – air / land, kg CO₂e per passenger.km: Domestic, Average passenger, Without RF 0,13552, With RF 0,22928; Average local bus 0,10151; Coach 0,03948; National rail 0,03092; Light rail and tram 0,02121; lekérdezve: 2026-12-16, OGL v3.0 -->
- belföldi repülő kibocsátása: 135,5 g CO₂e/utaskm
- belföldi repülő magaslégköri hatásokkal: 229,3 g CO₂e/utaskm
- helyi busz kibocsátása: 101,5 g CO₂e/utaskm
- távolsági busz kibocsátása: 39,5 g CO₂e/utaskm
- vasút kibocsátása: 30,9 g CO₂e/utaskm
- villamos kibocsátása: 21,2 g CO₂e/utaskm
- sugárzási kényszer szorzója: 1,7 <!-- forrás: DESNZ 2026 Methodology paper, 8.42–8.43. pont („A multiplier of 1.7 is recommended as a central estimate… subject to significant uncertainty”, Lee et al. 2021 alapján), https://assets.publishing.service.gov.uk/media/6a2940543b15d05a7ce3202e/2026-GHG-conversion-factors-methodology-report.pdf, lekérdezve: 2026-12-16 -->
- helyi busz átlagos utasszáma: 13,6 fő <!-- forrás: DESNZ 2026 Methodology paper, Table 23 (Average local bus, average passenger occupancy 13.62; DfT BUS0304), lekérdezve: 2026-12-16 -->
- belföldi járat kihasználtsága: 75 % <!-- forrás: DESNZ 2026 Methodology paper, Table 36 (Domestic flights, Av. Load Factor 74.9 %, CAA 2023), lekérdezve: 2026-12-16 -->
- átlagos utasszám autóban: 1,5 fő <!-- forrás: EEA, „Transport and environment report 2020 – Train or plane?”, EEA Report No 19/2020, összefoglaló: „With average car occupancy levels at around 1.5 people…”, https://www.eea.europa.eu/en/analysis/publications/transport-and-environment-report-2020, lekérdezve: 2026-12-16; „Reproduction is authorised provided the source is acknowledged” -->

## 7. Tévhit: „A busz mindig jobb, mint az autó”
Az átlagok **átlagos kihasználtsággal** számolnak. Négy utassal a benzines autó a ==távolsági busz mellé== kerül, egyedül a belföldi repülő fölé. Egy szinte üres busz pedig rosszabb lehet egy magányos autósnál.

> megjegyzés: Modell: a jármű fogyasztása nem függ az utasszámtól.

### Feliratok
- cím 7: Hányan ülnek benne?
- autó utas csúszka: Utasok az autóban
- busz utas csúszka: Utasok a helyi buszon
- fő sablon: # fő
- összevetés sablon: benzines autó # fővel: # g, távolsági busz: # g

## 8. Becsüld meg egy autó hatásfokát!
Két erő fékezi a kitalált autót: a **légellenállás** és a **gördülési ellenállás**. Az ellenük végzett munka (*W*) jut a kerékre; *E* a benzin energiája. ==Állítsd be a csúszkákat!==

képlet: η = W / E

> megjegyzés: Modell: egyenletes haladás, gyorsítás nélkül.

### Feliratok
- cím 8: Egy kitalált autó 100 km-en
- sebesség csúszka: Sebesség
- fogyasztás csúszka: Fogyasztás
- sebesség sablon: # km/h = # m/s
- fogyasztás sablon: # l/100 km
- adat cím: az autó adatai
- tömeg sor: tömeg: # kg
- alaktényező sor: légellenállási tényező: #
- homlokfelület sor: homlokfelület: # m²
- gördülési sor: gördülési tényező: #
- légellenállás nyíl: légellenállás
- gördülés nyíl: gördülési ellenállás
- számolás cím: 100 km-en
- lég sor: légellenállás: ½ · ρ · c · A · v² ≈ # N
- gördülés sor: gördülés: μ · m · g ≈ # N
- munka sor: munka: F · s ≈ # kWh
- benzin sor: benzin: # l · # kWh/l ≈ # kWh
- hatásfok sor: hatásfok ≈ # %
- valós sáv felirat: valódi autók: #
- kívül felirat: a valódi autók tartományán kívül!

### Adatok
<!-- forrás (az alábbiakra): kitalált példa; a számok a hétköznapi személyautók nagyságrendjében -->
- kitalált autó tömege: 1300 kg
- kitalált autó légellenállási tényezője: 0,30
- kitalált autó homlokfelülete: 2,2 m²
- kitalált autó gördülési tényezője: 0,010
- kitalált autó sebessége: 90 km/h
- kitalált autó fogyasztása: 5,5 l/100 km
- kitalált autó hatásfoka: 21 % <!-- forrás: saját számolás a fenti kitalált adatokból (L.checks újraszámolja) -->
- levegő sűrűsége: 1,2 kg/m³ <!-- forrás: ugyanaz, mint a fizika 7–8/01-suruseg leckében (szobahőmérsékleten, tengerszinten kb. 1,2 kg/m³) -->
- nehézségi gyorsulás: 9,81 m/s² <!-- forrás: a normál nehézségi gyorsulás 9,80665 m/s² (3. CGPM, 1901), kerekítve -->
- benzin energiatartalma: 8,96 kWh/l <!-- forrás: DESNZ 2026 full set, „Fuel properties”, Petrol (average biofuel blend), Net CV 8,958 kWh/litre (= 32,2 MJ/l), lekérdezve: 2026-12-16, OGL v3.0 -->

## 9. Összefoglalás
- A belső égésű motorban az energia nagyobb része **hő**: a kerékre {benzines autó a keréken} jut.
- A villanyautó a hálózattól ==sokkal jobb hatásfokú==, de a kibocsátása az **áramkeveréktől** függ.
- Utaskilométerre a **kihasználtság** dönt: tele autó, üres busz – a sorrend megfordulhat.

> megjegyzés: Kevesebb energia utaskilométerenként: jobb hatásfok és több utas egy járműben.

### Feliratok
- cím 9: Hatásfok × kihasználtság
- össz hatásfok cím: 1. hatásfok
- össz áram cím: 2. áramkeverék
- össz utas cím: 3. kihasználtság
- össz áram sor: szénből ≈ benzines, szélből ≈ 0
- össz áram számok: szénből # g/km ↔ benzines # g/km
- autó 1 felirat: autó, 1 fő
- autó 4 felirat: autó, 4 fő
- tanulság: energia / utaskm = keréken kell ÷ (hatásfok × utasszám)

<!--
Vitatott / bizonytalan pontok:
- A hatásfok-tartományok (benzines 18–25 % vegyes, 12–30 % menettől függően; villanyautó 65–69 % + visszanyert
  fékenergia) az amerikai fueleconomy.gov (DOE/EPA, ORNL által üzemeltetett) oldaláról valók, amerikai menetciklusokra
  (EPA FTP-75 és HWFET). A „villanyautó a hálózattól > 77 %” mondat (fueleconomy.gov evtech.shtml) a visszanyert
  fékenergiát is beszámítja; a lecke ehelyett a vegyes menet 65–69 %-át mutatja, és a visszanyerést külön ágként.
  A forrás ábrájának feliratai a villanyautó hajtásveszteségére 18 %-ot és 22 %-ot is írnak – a lecke 18–22 %-ot ír.
- Az ágak vastagsága a tartományok közepe (benzines 70 + 5 + 4 + 1 → a keréken 20; villany 10 + 20 + 3 → 67).
- A kibocsátási tényezők brit adatok (DESNZ 2026): a brit áramkeverék, a brit autóflotta és a brit buszok átlagos
  kihasználtsága. Magyar értékek ettől eltérnek; a lecke ezt a vásznon („brit adat, 2026” bélyeg) és a panelen is jelzi.
- A belföldi repülő „magaslégköri hatásokkal” értéke a DESNZ 1,7-es szorzójával számolt (Lee et al. 2021 alapján); a
  szorzó a forrás szerint is erősen bizonytalan.
- Az 5. lépés modellje csak az égetés közvetlen kibocsátását számolja (kipufogó, ill. erőmű kéménye; IPCC AR5 Annex III
  „direct emissions”). Kimarad: az üzemanyag kitermelése és finomítása (benzinnél a DESNZ WTT-tényezője 46 g/km), a szén
  bányászata, az erőművek és a járművek (akkumulátor) gyártása. Életciklus-szemléletben a szél- és atomerőmű áramja
  11–12 g CO₂e/kWh (IPCC AR5, medián), a szénerőműé 820. A villanyautó modellje: 0,204 kWh/km × intenzitás ÷ (1 − 9 %).
- A 4. lépés lánca (erőmű × távvezeték × villanyautó) saját számolás három forrás szorzataként; a tartomány a
  szélsőértékek szorzata (szén: kb. 20–30 %, földgáz: kb. 24–38 %). A benzin előállításának energiaigényét a lecke nem
  számolja – ezt a panel kimondja. Szél- és napenergiánál nincs elégetett tüzelőanyag, ezért ott a „bányától a kerékig”
  hatásfok más definíciót kívánna – a lecke ezt nem számolja.
- A 7. lépés modellje a busz járműkilométerenkénti kibocsátását (101,5 g × 13,6 utas ≈ 1380 g/km) állandónak veszi, és
  elosztja az utasszámmal. Valójában a teli busz kicsit többet fogyaszt.
- Az átlagos 1,5 fős kihasználtság az EEA 2020-as jelentésének kerekített, európai értéke.
- Ellenőrizetlenül maradt / kihagyva: a brief „villanyautó > 77 %” száma helyett a vegyes menet ábrája szerepel (lásd fent).
> tervjavítás: a brief a villanyautó brit tényezőjét (29,5 g CO₂e/km) „UK electricity for EVs” értékként adja; ez valójában
  a termelési (26,86 g/km) és a hálózati veszteség (2,66 g/km) tényezőjének összege.
> tervjavítás: a brief a hatásfokot (benzines 12–30 %, villany > 77 %) „ellenőrizendő”-nek jelölte; a fueleconomy.gov 2026-12-16-án
  közvetlenül nem volt elérhető, a Wayback Machine 2026-12-08/11-i másolata megerősíti; a lecke a vegyes menet részletes
  ágait (18–25 % ill. 65–69 %) használja.
> tervjavítás: a brief 1. lépése csúszkás tippet kér (0–100 %); a lecke a TtTipp gombjait használja (kb. 20 / 50 / 80 %),
  a feloldás a vásznon a 0–100 %-os skálán, a forrás tartományával történik.
-->

<!-- licenc: DESNZ-tényezők – Open Government Licence v3.0 (© Crown copyright), megjelöléssel; fueleconomy.gov – amerikai
  kormányzati adat, hivatkozással; IPCC AR5 WGIII Annex III – hivatkozással idézett számok; EEA – „Reproduction is
  authorised provided the source is acknowledged”. Minden ábra saját rajz a számokból; nincs átvett grafikon vagy kép. -->

<!-- kitalált példa: a 8. lépés autója (tömeg, légellenállási és gördülési tényező, homlokfelület, sebesség, fogyasztás). -->

<!-- Szakmai ellenőrzés: energetikus vagy közlekedésmérnök, dátum: –, ajánlás verziója: – (még nincs lektorálva: a
  hatásfok-ágak és a tartományok értelmezése, a visszanyert fékenergia ábrázolása, az erőműi lánc (erőmű × távvezeték ×
  jármű) egyszerűsítése, a közvetlen kibocsátás határa, a buszmodell, a brit tényezők átvihetősége) -->
