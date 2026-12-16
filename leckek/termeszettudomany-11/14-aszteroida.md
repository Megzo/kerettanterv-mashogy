# Hogyan térítsünk el egy kisbolygót? – figyelmeztetési idő, DART, becsapódási gyakoriság, kréta–tercier kihalás
tantárgy: Természettudomány · évfolyam: 11. · témakör: 7. Kozmikus környezetünk · programok: Biológia 1., Fizika 3.

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/termeszettudomany-11/14-aszteroida.md
  A „#” jelek helyére a lecke számot ír – a számukat és a sorrendjüket hagyd meg.
  Az eredmény jellegű adatokat (keringési idő utána, arányok, elmozdulások, időköz) a lecke a bemenő adatokból maga
  is kiszámolja, és eltérésnél piros hibasávot mutat – ha a bemenő adatot átírod, az eredményt is írd át.
  A méret–gyakoriság görbe és a felfedezési idősor táblázata a lecke HTML-jében van (adatblokk, forrással).
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: mérés
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp!
- rossz tipp felirat: Sokan tippelnek így – a mérés más!
- modell bélyeg: modell
- becslés bélyeg: becslés
- vitatott bélyeg: vitatott
- vázlatos bélyeg: vázlatos, nem méretarányos
- méretarányos bélyeg: méretarányos (a szonda nem)
- kitalált bélyeg: kitalált adat
- Föld felirat: Föld
- Didymos felirat: Didymos · # m
- Dimorphos felirat: Dimorphos · # m

### Adatok
- Föld sugara: 6371 km
<!-- forrás: NASA NSSDCA, Earth Fact Sheet (volumetric mean radius 6371,000 km), https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html, lekérdezve: 2026-12-16 -->
- Didymos átmérője: 761 m
<!-- forrás: Daly, R. T. és mtsai (2023): Successful kinetic impact into an asteroid for planetary defence. Nature 616, 443–447, 1. táblázat (térfogat-egyenértékű átmérő 761 ± 26 m), https://pmc.ncbi.nlm.nih.gov/articles/PMC10115643/, lekérdezve: 2026-12-16 -->
- Dimorphos átmérője: 151 m
<!-- forrás: Daly és mtsai (2023), Nature 616, 443–447, 1. táblázat (151 ± 5 m; kiterjedés 177 × 174 × 116 m), lekérdezve: 2026-12-16 -->
- pályasugár: kb. 1,2 km
<!-- forrás: Naidu, S. P. és mtsai (2022): Anticipating the DART impact: orbit estimation of Dimorphos using a simplified model. Planet. Sci. J. 3, 234 („semimajor axis of ~1.2 km”); JPL Dimorphos-pályamegoldás s516 (2023): 1,219 ± 0,015 km, https://ssd.jpl.nasa.gov/ftp/eph/small_bodies/dart/dimorphos/archive/, lekérdezve: 2026-12-16 (csak a kivonat és a keresőtalálat; a JPL-PDF-et nem nyitottam meg) -->

## 1. Tippelj: mit ér egy koccanás?
2022-ben a DART szonda szándékosan nekiütközött a Dimorphos **aszteroidának** (kisbolygónak), amely egy nagyobb kisbolygót, a Didymost kerüli. ==Mennyivel rövidült a keringési ideje?==

> megjegyzés: Lendület: fizika 7–8., 4. lecke; pályák: fizika 9–10., 12. lecke.

### Feliratok
- tipp kérdés: A DART 2022-ben nekiütközött a Dimorphosnak.
- tipp kérdés 2: Mennyivel rövidült a keringési ideje?
- tipp másodperc: néhány másodperccel
- tipp perc: néhány perccel
- tipp fél óra: kb. fél órával
- tipp órák: több mint két órával
- várj felirat: A választ a 6. lépésben megmérjük!
- DART felirat: DART · # kg · # km/s
- pálya felirat: pályasugár kb. # km
- keringés felirat: egy keringés: # óra # perc

### Adatok
- szonda tömege: 579,4 kg
<!-- forrás: Daly és mtsai (2023), Nature 616, 443–447, 1. táblázat (579,4 ± 0,7 kg a becsapódáskor), lekérdezve: 2026-12-16 -->
- becsapódási sebesség: 6,14 km/s
<!-- forrás: Daly és mtsai (2023), Nature 616, 443–447, 1. táblázat (6,1449 ± 0,0003 km/s; itt két tizedesre kerekítve), lekérdezve: 2026-12-16 -->

## 2. Kicsi gyakran, nagy ritkán
Minél nagyobb a test, annál ritkábban talál el: egy legalább 1 km-es becslés szerint átlagosan {1 km-es becsapódások időköze} alatt egyszer. A kicsi a légkörben **meteorként** (fényjelenségként) ég el; ami földet ér, az **meteorit**.

==Kattints a pontokra: honnan tudjuk?==

### Feliratok
- gyakoriság cím: Milyen gyakran csapódik be?
- x tengely: átmérő
- y tengely: átlagosan ennyi évente
- görbe felirat: legalább ekkora test
- átmérő csúszka: átmérő (legalább)
- leolvasás felirat: ≥ #: átlagosan # évente
- Cseljabinszk pont: Cseljabinszk, #
- Tunguszka pont: Tunguszka, #
- Chicxulub pont: Chicxulub, #
- Cseljabinszk gomb: Cseljabinszk
- Tunguszka gomb: Tunguszka
- Chicxulub gomb: Chicxulub
- kattints felirat: Kattints egy pontra: honnan tudjuk?
- Cseljabinszk kártya: #, kb. # kt TNT-nek megfelelő energia. Infrahang-állomások, műholdak és sok videó rögzítette.
- Tunguszka kártya: Becslés: #. A légkörben robbant fel; a kidőlt fák iránya és légköri modellek alapján.
- Chicxulub kártya: Becslés: #. Eltemetett kráter a Yucatán-félszigeten; iridiumban dús réteg a kréta–tercier határon.
- görbe honnan: nagyok: távcsöves égboltfelmérés · kicsik: műholdas és infrahangos mérés
- forrás görbe: Forrás: NASA NEO SDT, 2017 (becslés; 1 objektumra 1,66 · 10⁻⁹/év)

### Adatok
- 1 km-es becsapódások időköze: kb. 640 ezer év
<!-- forrás: NASA Near-Earth Object Science Definition Team (2017): Update to Determine the Feasibility of Enhancing the Search and Characterization of NEOs, 2-1. táblázat (N(>1 km) = 934, objektumonként 1,66 · 10⁻⁹/év → 645 ezer év, két értékes jegyre kerekítve 640 ezer; a 2.5 fejezet kerekítve „1000 NEOs … one impact in 600,000 years”), https://cneos.jpl.nasa.gov/doc/2017_neo_sdt_final_e-version.pdf, lekérdezve: 2026-12-16; saját számolás, a lecke újraszámolja -->
- Cseljabinszk dátuma: 2013. február 15.
<!-- forrás: Brown, P. G. és mtsai (2013): A 500-kiloton airburst over Chelyabinsk and an enhanced hazard from small impactors. Nature 503, 238–241, doi:10.1038/nature12741, kivonat, lekérdezve: 2026-12-16 -->
- Cseljabinszk átmérője: 17–20 m
<!-- forrás: Brown és mtsai (2013), Nature 503, 238–241 („about 19 metres (17 to 20 metres)”), kivonat, lekérdezve: 2026-12-16 -->
- Cseljabinszk energiája: 500 kt
<!-- forrás: Brown és mtsai (2013), Nature 503, 238–241 („approximately 500 (±100) kilotons of TNT”), kivonat, lekérdezve: 2026-12-16 -->
- Tunguszka dátuma: 1908. június 30.
<!-- forrás: NASA (2019. jún. 26.): Tunguska Revisited: 111-Year-Old Mystery Impact Inspires New, More Optimistic Asteroid Predictions, https://www.nasa.gov/solar-system/tunguska-revisited-111-year-old-mystery-impact-inspires-new-more-optimistic-asteroid-predictions/, lekérdezve: 2026-12-16 -->
- Tunguszka átmérője: 50–80 m
<!-- forrás: ugyanez a NASA-közlemény (2019; „between 164 and 262 feet in diameter” = 50–80 m, az Icarus 327. kötetének különszáma alapján), másodlagos forrás, lekérdezve: 2026-12-16 -->
- kihalás kora: 66 millió éve
<!-- forrás: ICS Nemzetközi kronosztratigráfiai táblázat (kréta–paleogén határ 66,0 millió év), https://stratigraphy.org/chart; Renne, P. R. és mtsai (2013): Time scales of critical events around the Cretaceous-Paleogene boundary. Science 339, 684–687; ugyanez a szám a földrajz 9–10/07 leckében, lekérdezve: 2026-12-16 -->
- Chicxulub-test átmérője: 6–14 km
<!-- forrás: Alvarez, L. W. és mtsai (1980): Extraterrestrial cause for the Cretaceous-Tertiary extinction. Science 208, 1095–1108 (négy becslés, 10 ± 4 km), a cikk szkennelt szövege alapján, lekérdezve: 2026-12-16 -->

## 3. Holnap jöhet egy dinoszauruszölő?
Tévhit: „bármelyik nap becsapódhat egy óriás”. A legalább 1 km-es földközeli kisbolygók {1 km-es ismert arány}-át már ismerjük és követjük, a 140 m-eseknek csak kb. a felét.

==Az ismertek közül egyik sem fenyeget a következő {előrejelzési idő} alatt.==

> megjegyzés: Az **üstökös** jeges égitest; a Nap közelében gázt és port bocsát ki (csóva).

### Feliratok
- ismert cím 1 km: legalább 1 km
- ismert cím 140 m: legalább 140 m
- egység 10: 1 négyzet = 10 kisbolygó
- egység 100: 1 négyzet = 100 kisbolygó
- ismert jel: ismert
- ismeretlen jel: még nem ismert (becslés)
- számláló felirat: # ismert · kb. # %
- év csúszka: felfedezve eddig
- biztonság kártya: Egyik ismert, 140 m-nél nagyobb kisbolygó sem csapódik be számottevő eséllyel a következő # alatt.
- forrás felfedezés: Forrás: NASA CNEOS (felfedezések); NASA, 2025 (becsült szám)

### Adatok
- ismert 1 km-es kisbolygók: 883 (2026, frissítendő)
<!-- forrás: NASA JPL CNEOS, Discovery Statistics, numbers.dat, NEA-KM oszlop, 2026-12-15-i sor, https://cneos.jpl.nasa.gov/stats/numbers.dat, lekérdezve: 2026-12-16 -->
- becsült 1 km-es kisbolygók: kb. 920
<!-- forrás: NASA Science, Near-Earth Asteroids infografika (2025. dec.: 873 felfedezett, „an estimated 50 left to be found” → kb. 920); a NEO SDT 2017 2-1. táblázata 934-et ad, https://science.nasa.gov/science-research/planetary-science/planetary-defense/near-earth-asteroids/, lekérdezve: 2026-12-16 -->
- 1 km-es ismert arány: 96 %
<!-- forrás: saját számolás (883 / 920), a lecke újraszámolja -->
- ismert 140 m-es kisbolygók: 11 743 (2026, frissítendő)
<!-- forrás: NASA JPL CNEOS, numbers.dat, NEA140 oszlop, 2026-12-15-i sor, lekérdezve: 2026-12-16 -->
- becsült 140 m-es kisbolygók: kb. 25 000
<!-- forrás: NASA, Near-Earth Object Observations Program („less than half of the estimated 25,000 NEOs that are 140 meters and larger”), https://www.nasa.gov/solar-system/near-earth-object-observations-program, lekérdezve: 2026-12-16 -->
- 140 m-es ismert arány: 47 %
<!-- forrás: saját számolás (11 743 / 25 000), a lecke újraszámolja -->
- előrejelzési idő: 100 év
<!-- forrás: NASA, Near-Earth Object Observations Program („no known asteroid larger than 140 meters in size has a significant chance to hit Earth for the next 100 years”), lekérdezve: 2026-12-16 -->

## 4. Korán és kicsit
Meglökve a kisbolygó később ér a pályák keresztezéséhez – a Föld addigra arrébb jár. Egyszerű **modell**:

képlet: `d ≈ Δv · t`

A lökés a keringési időt is változtatja: körpályán kb. háromszor ennyi. =={alap lökés} és {alap figyelmeztetési idő}: {körpályás elmozdulás}!== (A Föld vonzását a modell elhanyagolja.)

### Feliratok
- eltérítés cím: Ha eltolódik az érkezés…
- eredeti pálya: eredeti pálya
- eltérített pálya: meglökve
- lökés felirat: lökés: Δv
- lökés csúszka: lökés (Δv)
- idő csúszka: figyelmeztetési idő
- tengely t: idő (év)
- tengely d: elmozdulás (ezer km)
- egyszerű vonal: egyszerű modell: Δv · t
- kepler vonal: körpálya: 3 · Δv · t
- Föld sugara vonal: a Föld sugara
- talál felirat: eltalálja a Földet
- elkerüli felirat: elkerüli a Földet
- elmozdulás felirat: elmozdulás: kb. # km

### Adatok
- alap lökés: 1 cm/s
<!-- forrás: kitalált példa (a csúszka kiinduló értéke) -->
- alap figyelmeztetési idő: 10 év
<!-- forrás: kitalált példa (a csúszka kiinduló értéke) -->
- egyszerű elmozdulás: 3156 km
<!-- forrás: saját számolás: 0,01 m/s · 10 · 365,25 · 86 400 s = 3 155 760 m; a lecke újraszámolja -->
- körpályás elmozdulás: 9467 km
<!-- forrás: saját számolás: 3 · Δv · t; a 3-as szorzó Kepler III. törvényéből (körpálya, pálya menti lökés: ΔT/T = 3 Δv/v); a lecke a vis-viva egyenlettel 1 CSE sugarú körpályán is ellenőrzi -->

## 5. Tévhit: robbantsuk szét!
A filmekben szétrobbantják. De a darabok **tömegközéppontja** ugyanazon a pályán halad tovább (lendületmegmaradás).

Későn robbantva a felhő még kicsi: ==a darabok jó része így is eléri a Földet.== Évekkel előbb egy kis lökés az egész testet elviszi mellette.

> megjegyzés: Modell: a szétszóródás sebessége ({darabok sebessége}) kitalált.

### Feliratok
- robbantás cím: Szétrobbantás későn
- lökés cím: Kis lökés évekkel előbb
- tömegközéppont felirat: tömegközéppont
- találat felirat: # darab a #-ból eléri a Földet
- elhalad felirat: az egész test elhalad mellette
- nap csúszka: robbantás ennyi nappal előtte
- darabfelhő felirat: darabfelhő

### Adatok
- darabok száma: 200
<!-- forrás: kitalált példa (modell) -->
- darabok sebessége: 1 m/s
<!-- forrás: kitalált példa (modell; a valódi szétszóródás a test szerkezetétől és a robbanástól függ) -->

## 6. A DART-kísérlet
{DART becsapódása} napján a szonda eltalálta a Dimorphost. ==A keringési idő rövidülése: {keringési idő rövidülése}== (± {rövidülés bizonytalansága}, 3σ).

Honnan tudjuk? Távcsövekkel mérték, mikor takarja el egymást a két test, és radarral a távolságukat. A kirepülő törmelék visszalökése többszörözte a szonda lökését: a **lendület-szorzó** β ≈ {béta}.

### Feliratok
- DART cím: DART · #
- előtte felirat: előtte
- utána felirat: utána
- idő felirat: # óra # perc
- rövidülés felirat: −# perc (± #)
- régi pálya: pálya előtte
- új pálya: utána
- szonda lendülete: a szonda lendülete
- törmelék felirat: a törmelék visszalökése
- összes felirat: összesen: β ≈ #-szoros
- béta csúszka: β (lendület-szorzó)
- béta modell felirat: ha β = #: kb. −# perc
- béta tartomány felirat: a sűrűségtől függően: #
- honnan cím: Honnan tudjuk?
- honnan szöveg: Távcsövek: a két test egymást takarva elhalványul (fénygörbe). Radar: a két test távolsága.
- csak szonda felirat: β = 1: csak a szonda
- Dimorphos Δv felirat: a Dimorphos lassulása: #

### Adatok
- DART becsapódása: 2022. szeptember 26.
<!-- forrás: Thomas, C. A. és mtsai (2023): Orbital period change of Dimorphos due to the DART kinetic impact. Nature 616, 448–451 („26 September 2022 at 23:14 UTC”), https://pmc.ncbi.nlm.nih.gov/articles/PMC10115635/, lekérdezve: 2026-12-16 -->
- keringési idő előtte: 11,92148 óra
<!-- forrás: Thomas és mtsai (2023), Nature 616, 448–451 (11,92148 ± 0,00013 óra, 3σ), lekérdezve: 2026-12-16 -->
- keringési idő rövidülése: 33,0 perc
<!-- forrás: Thomas és mtsai (2023), Nature 616, 448–451 („−33.0 ± 1.0 (3σ) min”), lekérdezve: 2026-12-16 -->
- rövidülés bizonytalansága: 1,0 perc
<!-- forrás: Thomas és mtsai (2023), 3σ, lekérdezve: 2026-12-16 -->
- keringési idő utána: 11,372 óra
<!-- forrás: Thomas és mtsai (2023), Nature 616, 448–451 (11,372 ± 0,017 óra, 3σ, SP22-módszer; az N22+ módszerrel 11,371 ± 0,016 óra), lekérdezve: 2026-12-16 -->
- béta: 3,61
<!-- forrás: Cheng, A. F. és mtsai (2023): Momentum transfer from the DART mission kinetic impact on asteroid Dimorphos. Nature 616, 457–460 („β = 3,61 (+0,19/−0,25, 1σ)”, ha a két test sűrűsége egyaránt 2400 kg/m³), https://pmc.ncbi.nlm.nih.gov/articles/PMC10115652/, lekérdezve: 2026-12-16 -->
- béta tartománya: 2,2–4,9
<!-- forrás: Cheng és mtsai (2023), Nature 616, 457–460 (a Dimorphos 1500–3300 kg/m³ sűrűségtartományára: „between 2.2 and 4.9”), lekérdezve: 2026-12-16 -->
- Dimorphos sebességváltozása: 2,70 mm/s
<!-- forrás: Cheng és mtsai (2023), Nature 616, 457–460 (a pálya menti sebesség csökkenése 2,70 ± 0,10 mm/s, 1σ), lekérdezve: 2026-12-16 -->

## 7. Kréta–tercier: becsapódás vagy vulkánok?
{kihalás kora} egy {Chicxulub-test átmérője} átmérőjű test csapódott a mai Mexikó területére. ==A kihalás fő oka a becsapódás;== a Dekkán-vulkanizmus szerepe **vitatott**: súlyosbíthatta vagy enyhíthette a válságot.

> megjegyzés: Mai neve: kréta–paleogén határ (földrajz 9–10., 7. lecke).

### Feliratok
- kréta cím: Mi történt 66 millió éve?
- idő tengely: millió éve
- becsapódás jel: becsapódás és kihalás
- egyidejű felirat: egyidejű (# éven belül)
- Dekkán felirat: Dekkán-vulkanizmus (India)
- Dekkán előtte: kb. # % a határ előtt
- Dekkán utána: kb. # % utána
- becsapódás gomb: Érvek: becsapódás
- vulkanizmus gomb: Érvek: vulkanizmus
- érv becsapódás cím: A becsapódás a fő ok
- érv becsapódás 1: Iridiumban dús réteg a határon (Alvarez és mtsai, 1980).
- érv becsapódás 2: Kidobott kőzetszemcsék világszerte, a kihalás szintjében (Schulte és mtsai, 2010).
- érv becsapódás 3: A fő vulkáni gázkibocsátás a becsapódás előtt lezajlott (Hull és mtsai, 2020).
- érv vulkán cím: A vulkanizmus szerepe
- érv vulkán 1: Nagy kitörési szakaszok a határ előtt és után is: társ-ok lehetett (Schoene és mtsai, 2019).
- érv vulkán 2: Modell: a vulkáni felmelegedés enyhíthette a becsapódás utáni lehűlést (Chiarenza és mtsai, 2020).
- víz kártya: A korai Földre a víz jó részét is kisbolygók hozhatták (Alexander és mtsai, 2012).

### Adatok
- egyidejűség: 32 ezer év
<!-- forrás: Renne és mtsai (2013), Science 339, 684–687 („synchrony … with the Chicxulub bolide impact to within 32,000 years”), kivonat, lekérdezve: 2026-12-16 -->
- Dekkán-láva a határ után: 75 %
<!-- forrás: Sprain, C. J. és mtsai (2019): The eruptive tempo of Deccan volcanism in relation to the Cretaceous-Paleogene boundary. Science 363, 866–870 („~75% emplaced post-KPB”; „>90% of DT volume erupted in <1 million years”), kivonat, lekérdezve: 2026-12-16 -->

## 8. Hibák a filmekben
A katasztrófafilmek látványosak, de gyakran hibásak. Fordítsd meg a kártyákat: ==mit mond a fizika?==

Mindhárom hiba mögött olyan törvény áll, amelyet már ismersz: a hang terjedéséhez közeg kell, a lendület megmarad, és az elmozdulás az idővel nő.

> megjegyzés: Feladat: keressetek egy filmjelenetet, és ellenőrizzétek ezzel a három kérdéssel!

### Feliratok
- film 1 cím: Dübörgő robbanás az űrben
- film 1 fizika: Légüres térben nincs közeg, ami a hangot vigye: az űrben csend van.
- film 2 cím: Szétrobbantják, és vége
- film 2 fizika: A darabok tömegközéppontja ugyanott halad: a felhő nagy része is becsapódik.
- film 3 cím: Az utolsó napon mentik meg
- film 3 fizika: Későn már óriási lökés kellene; évekkel előbb elég egy kicsi.
- kártya 1 gomb: 1. kártya
- kártya 2 gomb: 2. kártya
- kártya 3 gomb: 3. kártya
- mind gomb: Mindet
- hiba felirat: a filmben
- fizika felirat: a fizika szerint
- fordítsd felirat: kattints a kártyára!

## 9. Összefoglalás
- A kis becsapódás gyakori, a nagy ritka – a nagyokat jórészt ismerjük.
- Szétrobbantás helyett korai, kis lökés: `d ≈ Δv · t`.
- A DART bizonyított: a lökés működik, a törmelék felerősíti.
- A kréta–tercier kihalás fő oka a becsapódás volt.

==Az idő a legjobb védelem.==

### Feliratok
- össz cím: Az idő a legjobb védelem
- össz 1 cím: Kicsi gyakori, nagy ritka
- össz 2 cím: Korán, kicsit lökni
- össz 3 cím: A DART bizonyított
- össz 1 sor: ≥ 1 km: # ismert
- össz 2 sor: # · # → # km
- össz 3 sor: −# perc · β ≈ #
- össz 4 sor: Kréta–tercier: a kihalás fő oka a becsapódás; a vulkanizmus szerepe vitatott.

<!-- Vitatott / bizonytalan pontok:
  - Tunguszka: az átmérő (50–80 m) és az energia (10–30 Mt) a NASA 2019-es összefoglalója (Icarus 327 különszám) szerint;
    korábbi becslések 3–5 Mt-t is adtak (Boslough és Crawford, Sandia – csak másodlagos forrásban láttam). A vásznon csak
    az átmérő-tartomány szerepel, „becslés” jelzővel.
  - Cseljabinszk: Brown és mtsai (2013) szerint a tíz-ötven méteres testek akár tízszer gyakoribbak lehetnek, mint más
    módszerek becslése – a görbe a kis méreteknél bizonytalanabb (a vásznon „becslés” bélyeg).
  - A méret–gyakoriság görbe a NEO SDT 2017-es becslése (2-1. táblázat: N(>D) · 1,66 · 10⁻⁹/év); a 10 km-es pontot a
    táblázat utolsó sorából számoltam (6,04 − 2,02 ≈ 4 test, kb. 150 millió év). A 20 m alatti szakasz a két első sor
    meredekségével kiterjesztve (szaggatott).
  - A Chicxulub-test átmérője Alvarez és mtsai (1980) 10 ± 4 km-es becslése; az újabb modellek (pl. Collins és mtsai
    2020, Nat. Commun. 11, 1480 – csak a kivonatot láttam) a pályaszöget becsülik, az átmérőt nem néztem meg bennük.
  - K–Pg: a becsapódás a fő ok (Schulte 2010; Hull 2020; Chiarenza 2020 – kivonatok); a Dekkán-vulkanizmus szerepe vitatott
    (Schoene 2019: kitörési szakaszok előtte és utána, mindkét esemény hozzájárulhatott; Sprain 2019: a láva kb. 75 %-a
    a határ után). A vásznon „vitatott” bélyeg, mindkét oldal forrással. Csak kivonatokat olvastam.
  - Víz: Alexander és mtsai (2012, Science 337, 721–723, kivonat) a szenes kondritokat (kisbolygó-eredetű meteoritok)
    tartják a Föld illékony anyagai (H, C, N) fő forrásának – ez nem lezárt kérdés.
  - A Δv · t modell (4. lépés) egyszerűsítés; a 3-as szorzó körpályára, pálya menti lökésre érvényes (saját levezetés
    Kepler III. törvényéből, a lecke ellenőrzi). A valódi elhárítási számításban az excentricitás, a lökés iránya és a
    Föld gravitációs fókuszálása is számít – a lektor döntse el a megfogalmazást.
  - A DART β-ja a Dimorphos sűrűségétől függ (2,2–4,9); a 6. lépés csúszkája feltételezi, hogy a rövidülés arányos β-val
    (modell; a sebességváltozás Δv = β · p / M mellett közelítőleg igaz).
  - A „robbantás” lépés (5.) a szétrobbantás tévhitét cáfolja, nem minden robbanásos eltérítést: távoli nukleáris
    robbantással való eltérítés is vizsgált módszer – ezt a lecke nem tárgyalja.
  - Nem maradt (ellenőrizendő) szám a vásznon; az Apophis-adatokat kihagytam.
  > tervjavítás: a brief a Didymost „≈ 780 m”-nek írja (NASA-oldal); a Daly és mtsai (2023) mérés 761 ± 26 m – ezt használom.
  > tervjavítás: a brief 1. lépése csúszkás tippet ír (0–120 perc); a TtTipp gombos, ezért négy válaszgomb lett, a feloldás a 6. lépésben.
  > tervjavítás: a brief „1 km-es testek ≈ 95 %-a ismert” – a CNEOS (883) és a NASA becslése (kb. 920) alapján kb. 96 %; a NEO SDT 2017 934-es becslésével 95 %.
  > tervjavítás: a brief „Δv × idő” modellje a pálya menti lökésnél kb. háromszor alábecsüli az elmozdulást (Kepler III.); a lecke mindkettőt mutatja.
-->
<!-- licenc: a felfedezési idősor (NASA JPL CNEOS numbers.dat) és a NEO SDT 2017 táblázata amerikai szövetségi kormányzati
  munka (közkincs az USA-ban), a CNEOS kérése szerinti hivatkozással; a többi szám tudományos közlésből idézett adat.
  Minden ábra saját rajz a számokból; fotó, ábra-másolat nincs. -->
<!-- Szakmai ellenőrzés: csillagász, dátum: –, ajánlás verziója: – (még nincs lektorálva: a DART-adatok és a β értelmezése, a becsapódási gyakoriság görbéje, a Δv · t és a 3-as szorzó megfogalmazása, a K–Pg vita arányos bemutatása) -->
