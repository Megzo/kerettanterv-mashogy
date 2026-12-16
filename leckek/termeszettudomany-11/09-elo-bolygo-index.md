# Mit jelent a „−73 %”? – az Élő Bolygó Index, a biomassza és a biodiverzitás mérése
tantárgy: Természettudomány · évfolyam: 11. · témakör: 5. Az élővilág sokszínűsége · programok: Biológia 3., Földrajz 9.

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  A # jelek helyére a lecke számot ír (a kitalált adatsorból számolva) – a számukat ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/termeszettudomany-11/09-elo-bolygo-index.md
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: Nézzük meg
- magyarázat felirat: Magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- kitalált bélyeg: kitalált adat
- becslés bélyeg: becslés
- vitatott bélyeg: vitatott
- mért bélyeg: mért adat · tartomány
- forrás lpr felirat: Forrás: WWF (civil szervezet) és ZSL, Élő Bolygó Jelentés 2026
- forrás biomassza felirat: Forrás: Bar-On, Phillips, Milo (2018), PNAS
- tengely év felirat: év
- tengely index felirat: populációméret (1970 = 100 %)
- tengely változás felirat: változás 1970 és 2022 között (%)
- mértani átlag felirat: mértani átlag
- számtani átlag felirat: számtani átlag
- átlag 2022 felirat: 2022-ben: # %
- fogyó populáció felirat: fogy
- nem fogyó populáció felirat: stabil vagy nő
- tipp kérdés: „−73 %” – mit jelent az Élő Bolygó Index csökkenése?
- tipp kevesebb állat: 73 %-kal kevesebb állat
- tipp fogyó populációk: a populációk 73 %-a fogy
- tipp átlagos változás: átlagosan 73 %-kal kisebbek

## 1. Tippelj! Mit jelent a „−73 %”?
A hírekben ez állt: az **Élő Bolygó Index** 1970 és 2022 között {globális csökkenés}-kal csökkent. Az index a **biodiverzitás**, vagyis az élővilág sokféleségének – a gének, a fajok és az életközösségek változatosságának – egyik mérőszáma.

Mit jelent ez a szám? ==Tippelj előbb!==

### Feliratok
- főcím felirat: Élő Bolygó Index, 1970–2022
- kártya állatok felirat: 100 állatból 27 maradt?
- kártya populációk felirat: 100 populációból 73 fogy?
- kártya átlag felirat: átlagosan 27 % maradt?
- várj felirat: Az 5. lépésben kiderül!

## 2. Honnan tudjuk? Populációk számlálása
Kutatók évtizedek óta számolják ugyanazokat a **populációkat** – egy faj egy helyen élő egyedeit. Az indexbe {populációk száma} populáció és {fajok száma} gerinces faj idősora került.

A mérőszám ==relatív==: a 20 000-ről 10 000-re és a 200-ról 100-ra fogyó populáció egyaránt −50 %.

> megjegyzés: Az adatbázist a ZSL (Londoni Állattani Társaság) kezeli, a jelentést a WWF adja ki.

### Feliratok
- nagy populáció felirat: „A” populáció
- kis populáció felirat: „B” populáció
- egy pötty felirat: 1 pötty = # egyed
- akkor felirat: akkor
- most felirat: most
- ugyanaz felirat: mindkettő: −50 %
- adatbázis felirat: # populáció · # faj
- módszer felirat: ugyanaz a helyszín, ugyanaz a módszer, évről évre

### Adatok
<!-- forrás (az alábbiakra): WWF, Living Planet Report 2026 (2026. október), 1. fejezet, 22. o. („Living Planet Index 2026: what it measures”) és 1.2. keret – a 20 000 → 10 000 és a 200 → 100 a jelentés saját példája; https://wwflpr.awsassets.panda.org/downloads/living-planet-report-2026-english.pdf, megnézve: 2026-12-16 -->
- populációk száma: 35 803
- fajok száma: 5790
- nagy populáció akkor: 20 000
- nagy populáció most: 10 000
- kis populáció akkor: 200
- kis populáció most: 100

## 3. Hogyan átlagolunk? A mértani átlag
Ha egy populáció feleződik, egy másik duplázódik, a **számtani átlag** {számtani példa}-ot mutatna. Pedig a két változás kioltja egymást: ×0,5 · ×2 = 1. Az index ezért a szorzók **mértani átlagát** veszi.

Kapcsolj át: a kitalált 40 populáción a két átlag ==egészen mást== mond!

> megjegyzés: A valódi számolás bonyolultabb: simított idősorok, súlyozás régiók és fajcsoportok szerint.

### Feliratok
- példa cím felirat: Két populáció
- feleződik felirat: feleződik
- duplázódik felirat: duplázódik
- példa számtani felirat: számtani átlag: # %
- példa mértani felirat: mértani átlag: # %
- mértani gomb: Mértani átlag
- számtani gomb: Számtani átlag
- negyven felirat: # kitalált populáció, 1970 = 100 %

### Adatok
<!-- forrás (az alábbiakra): saját számolás; a módszer: Loh et al. 2005, Phil. Trans. R. Soc. B 360:289–295 („chain method”: a szomszédos évek arányának logaritmusát átlagolják, I_t = I_(t−1) · 10^(átlag)), https://pmc.ncbi.nlm.nih.gov/articles/PMC1569448/, megnézve: 2026-12-16 – a log-arányok átlaga matematikailag a szorzók mértani átlaga -->
- feleződés szorzója: 0,5
- duplázódás szorzója: 2
- számtani példa: 125 %
- mértani példa: 100 %
<!-- forrás: kitalált példa (seedelt, determinisztikus adatsor a lecke kódjában) -->
- kitalált populációk száma: 40

## 4. A valódi számok, 2026
A 2026-os jelentés szerint a megfigyelt populációk átlagosan {globális csökkenés}-kal kisebbek, mint 1970-ben; a statisztikai bizonytalanság miatt a csökkenés {globális sáv} között lehet. Ez évente átlagosan {évi csökkenés} – ==kamatos kamatként== halmozódik.

Leggyorsabb az édesvizekben, leglassabb a tengerekben.

> megjegyzés: Évi 2,5 % 52 éven át: `0,975^52 ~= 0,27`.

### Feliratok
- valódi cím felirat: Élő Bolygó Index 2026 (1970–2022)
- globális sor felirat: globális
- édesvízi sor felirat: édesvízi
- szárazföldi sor felirat: szárazföldi
- tengeri sor felirat: tengeri
- kamatos felirat: évente −# % · # év → # % marad

### Adatok
<!-- forrás (az alábbiakra): WWF, Living Planet Report 2026, 1. fejezet, 22–24. o. (globális, tengeri, szárazföldi, édesvízi index, a zárójeles tartomány a jelentés „range” értéke, az évi átlag az „average annual decline”); https://wwflpr.awsassets.panda.org/downloads/living-planet-report-2026-english.pdf, megnézve: 2026-12-16. A lista: középérték; alsó; felső határ (%-os változás). -->
- globális csökkenés: 73,2 %
- globális sáv: 67–78 %
- évi csökkenés: 2,5 %
- globális változás: −73,2; −78; −67 %
- édesvízi változás: −85; −90; −77 %
- szárazföldi változás: −69; −78; −57 %
- tengeri változás: −59; −69; −45 %
- vizsgált évek száma: 52 év

## 5. Tévhit: „az állatok 73 %-a eltűnt”
**Tévhit:** „1970 óta az állatok 73 %-a eltűnt.” A jelentés maga cáfolja: az index nem az állatok összlétszámát méri, és nem azt, hány populáció fogy. A vizsgált populációk ==kb. fele stabil vagy nő==; a többiek vesztesége nagyobb, ezért negatív az átlag.

A kitalált adatsoron a három szám három különböző dolog!

### Feliratok
- tévhit felirat: tévhit
- ezt méri felirat: ezt méri
- összes egyed felirat: összes egyed: # %
- index kitalált felirat: index: # %
- fogyók aránya felirat: fogyó populációk: # %
- valódi fele felirat: a valódi indexben: kb. a fele
- box felirat: A jelentés keretes írása is ezt mondja (saját összefoglaló):
- box 1 felirat: Nem jelenti, hogy ma 73 %-kal kevesebb vadon élő állat él.
- box 2 felirat: Nem jelenti, hogy a fajok vagy a populációk 73 %-a fogy.
- box 3 felirat: Egy kis és egy nagy populáció változása egyforma súllyal számít.

## 6. A vita: mennyire húzza el néhány populáció?
Leung és munkatársai (2020) szerint egy korábbi index nagy csökkenését a populációk kevesebb mint {Leung-arány} okozta; nélkülük növekedés jött ki. Buschke és munkatársai (2021): a véletlen ingadozás {Buschke-torzítás}-kal túlozza a csökkenést – de ==jelentős csökkenést== ők is találtak. A vita nyitott.

### Feliratok
- kizárás csúszka: Kihagyott szélsőséges populációk
- kizárva felirat: # populáció kihagyva
- leung kártya felirat: Leung et al. 2020: kis csoport viszi
- leung szám felirat: a populációk kevesebb mint # %-a
- buschke kártya felirat: Buschke et al. 2021: a zaj is torzít
- buschke szám felirat: # %-kal túlozza a csökkenést
- mégis felirat: …de a csökkenés valós
- legszélsőségesebb felirat: a legszélsőségesebbek

### Adatok
<!-- forrás: Leung, Hargreaves, Greenberg, McGill, Dornelas, Freeman: Clustered versus catastrophic global vertebrate declines. Nature 588:267–271 (2020), doi:10.1038/s41586-020-2920-6 – csak az absztraktot láttam (PubMed 33208939, megnézve: 2026-12-16); Author Correction: Nature 590:E12 (2021); válaszcikkek: Nature 601 (2022) E14–E28 -->
- Leung-arány: 3 %
<!-- forrás: Buschke, Hagan, Santini, Coetzee: Random population fluctuations bias the Living Planet Index. Nat. Ecol. Evol. 5:1145–1152 (2021), doi:10.1038/s41559-021-01494-0 – csak az absztraktot láttam (PubMed 34168337, megnézve: 2026-12-16); válaszcikk: Nat. Ecol. Evol. 7:1194–1198 (2023) -->
- Buschke-torzítás: 9,6 %
<!-- forrás: kitalált példa – a 40 kitalált populációból ennyi szélsőségesen fogyót teszünk az adatsorba -->
- szélsőséges populációk száma: 3

## 7. Az abszolút kép: mennyi az élő tömeg?
Másik mérőszám az **abszolút** mennyiség, a **biomassza**: az élőlények szénben mért tömege. Az élővilágban {teljes biomassza} szén van, nagy része növényekben.

Nagyíts az emlősökre! A vadon élő emlősök az emlősök tömegének csak ==kb. {vadon élő emlősök aránya}-át== adják.

### Feliratok
- biomassza cím felirat: Biomassza (milliárd tonna szén = Gt C)
- szint 0 gomb: Minden élőlény
- szint 1 gomb: Állatok
- szint 2 gomb: Emlősök és madarak
- növények felirat: növények
- baktériumok felirat: baktériumok
- gombák felirat: gombák
- archeák felirat: archeák
- protiszták felirat: egysejtű eukarióták
- állatok felirat: állatok
- vírusok felirat: vírusok
- ízeltlábúak felirat: ízeltlábúak
- halak felirat: halak
- haszonállatok felirat: haszonállatok
- ember felirat: ember
- vadon élő emlősök felirat: vadon élő emlősök
- baromfi felirat: baromfi
- vadon élő madarak felirat: vadon élő madarak
- emlős arány felirat: vadon élő emlős: # % az emlősökből
- kattints felirat: kattints a négyzetre!
- összesen felirat: összesen: # Gt C

### Adatok
<!-- forrás (az alábbiakra): Bar-On, Phillips, Milo: The biomass distribution on Earth. PNAS 115(25):6506–6511 (2018), doi:10.1073/pnas.1711842115, 1. táblázat és szöveg (a baromfi csak a szövegben), https://pmc.ncbi.nlm.nih.gov/articles/PMC6016768/, megnézve: 2026-12-16; a teljes becslés bizonytalansága kb. 1,7-szeres. Az ízeltlábúak = szárazföldi 0,2 + tengeri 1 Gt C (saját összeadás). -->
- teljes biomassza: kb. 550 Gt C
- növények biomasszája: 450 Gt C
- baktériumok biomasszája: 70 Gt C
- gombák biomasszája: 12 Gt C
- archeák biomasszája: 7 Gt C
- protiszták biomasszája: 4 Gt C
- állatok biomasszája: 2 Gt C
- vírusok biomasszája: 0,2 Gt C
- ízeltlábúak biomasszája: 1,2 Gt C
- halak biomasszája: 0,7 Gt C
- haszonállatok biomasszája: 0,1 Gt C
- ember biomasszája: 0,06 Gt C
- vadon élő emlősök biomasszája: 0,007 Gt C
- baromfi biomasszája: 0,005 Gt C
- vadon élő madarak biomasszája: 0,002 Gt C
<!-- forrás (az alábbiakra): Greenspoon, Krieger, Sender, Rosenberg, Bar-On, Moran, Antman, Meiri, Roll, Noor, Milo: The global biomass of wild mammals. PNAS 120(10):e2204892120 (2023), doi:10.1073/pnas.2204892120, absztrakt (PubMed 36848563, PMC10013851), megnézve: 2026-12-16 – NEDVES tömeg (nem szén!), ezért csak az arány összevetésére használjuk; a szárazföldi vadon élő emlősök 95 %-os intervalluma 13–38 Mt, a tengerieké 20–80 Mt -->
- szárazföldi vadon élő emlősök nedves tömege: 20 millió t
- tengeri vadon élő emlősök nedves tömege: 40 millió t
- haszonállatok nedves tömege: 630 millió t
- emberek nedves tömege: 390 millió t
- vadon élő emlősök aránya: 4–6 %
<!-- forrás: saját számolás a két becslésből: Bar-On 2018 (szén): 0,007 / (0,007 + 0,1 + 0,06) = 4,2 %; Greenspoon 2023 (nedves tömeg): (20 + 40) / (20 + 40 + 630 + 390) = 5,6 % – a lecke kódja újraszámolja (L.checks) -->

## 8. Hol vak a mérés?
Az adatok egyenetlenek: Európából és Közép-Ázsiából {európai populációk} szárazföldi és édesvízi idősor van, Afrikából csak {afrikai populációk}. A trópusi fajokról kevesebb a hosszú mérés, pedig ott meredekebb a csökkenés – a jelentés **súlyozással** egyenlíti ki.

Európában és Észak-Amerikában a nagy veszteség ==1970 előtt== történt.

> megjegyzés: Fő okok: élőhelyvesztés, túlhasználat, éghajlatváltozás, **invazív fajok** (behurcolt fajok). Lásd még: biológia 7–8/09.

### Feliratok
- régiók cím felirat: Régiók (szárazföldi és édesvízi populációk)
- latin-amerika felirat: Latin-Amerika és a Karib-térség
- afrika felirat: Afrika
- ázsia felirat: Ázsia és a Csendes-óceáni térség
- észak-amerika felirat: Észak-Amerika
- európa felirat: Európa és Közép-Ázsia
- idősorok felirat: megfigyelt populációk
- visszatért felirat: ahol védték, több faj visszatért

### Adatok
<!-- forrás (az alábbiakra): WWF, Living Planet Report 2026, 1. fejezet, 1.3. ábra és szöveg (28–29. o.: régiók IPBES-beosztás szerint, csak szárazföldi és édesvízi populációk; a lista: középérték; alsó; felső határ, %-os változás 1970–2022), https://wwflpr.awsassets.panda.org/downloads/living-planet-report-2026-english.pdf, megnézve: 2026-12-16 -->
- latin-amerikai változás: −95; −97; −91 %
- afrikai változás: −80; −91; −57 %
- ázsiai változás: −49; −72; −8 %
- észak-amerikai változás: −28; −51; 5 %
- európai változás: −23; −37; −3 %
- latin-amerikai populációk: 4737
- afrikai populációk: 2622
- ázsiai populációk: 4664
- észak-amerikai populációk: 2454
- európai populációk: 4868

## 9. Összefoglalás: két mérőszám, két kérdés
- **Élő Bolygó Index**: a populációk átlagos *relatív* változása, −73 %.
- Nem az állatok 73 %-a tűnt el; a populációk ==kb. fele stabil vagy nő==.
- Néhány szélsőséges populáció elhúzhatja – a csökkenés mégis valós.
- A **biomassza** abszolút: a vadon élő emlős ma ritka.

> megjegyzés: Lásd még: biológia 7–8/08, 9–10/15, 9–10/17.

### Feliratok
- relatív cím felirat: RELATÍV TREND
- abszolút cím felirat: ABSZOLÚT TÖMEG
- relatív kérdés felirat: Átlagosan mennyit változtak a populációk?
- abszolút kérdés felirat: Mennyi élő tömeg van?
- fele felirat: kb. a fele stabil vagy nő
- hírolvasó felirat: Hír olvasásakor kérdezd: mit mér, mit átlagol, honnan az adat?

<!-- Vitatott / bizonytalan pontok:
  - Az Élő Bolygó Index értéke a jelentés saját statisztikai tartományával (−78 … −67 %) szerepel; a régiós és élőhely-szerinti indexek is
    tartománnyal. Ez nem két forrás vitája, hanem a módszer bizonytalansága (a jelentés „range” értéke).
  - A mérőszám vitatott (6. lépés, „vitatott” bélyeg): Leung et al. 2020 (Nature) és Buschke et al. 2021 (Nat. Ecol. Evol.) – mindkettőből
    CSAK AZ ABSZTRAKTOT láttam (PubMed). Leung a „> 50 %-os” csökkenést egy korábbi LPI-kiadáson vizsgálta (az absztrakt nem nevezi meg az
    évet, ezért a lecke „egy korábbi index”-et ír). A válaszcikkek (Nature 601, 2022: négy Matters Arising / Reply; Nat. Ecol. Evol. 7, 2023)
    tartalmát nem néztem meg – a lecke csak annyit mond, hogy a vita nyitott.
  - A vadon élő emlősök aránya az emlősök tömegében: két becslés, 4,2 % (Bar-On 2018, szén) és 5,6 % (Greenspoon 2023, nedves tömeg) →
    a lecke tartományt ír: 4–6 % (range). A két forrás mértékegysége eltér (szén ↔ nedves tömeg) – a lecke csak az arányukat veti össze.
  - A biomassza-becslés bizonytalansága csoportonként nagyon eltér (Bar-On 2018, 1. táblázat: növények 1,2-szeres, baktériumok 10-szeres,
    archeák 13-szeres, állatok 5-szörös; az egész 1,7-szeres) – a vásznon „becslés” bélyeg.
  - A 40 populációs adatsor KITALÁLT (seedelt, a lecke kódjában): a mértani és a számtani átlag, a kihagyás hatása és az összes egyed
    változása ebből számolt szemléltetés; a vásznon „kitalált adat” bélyeg. A kitalált index (kb. −46 %) szándékosan nem −73 %: a valódi
    −73 %-hoz és a „3 %-os” fordulathoz a valódi adatbázis szerkezete kell (sok rövid, eltérő hosszú idősor). A panel ezt nem állítja.
  - A „kb. a fele stabil vagy nő” a jelentés szövege (22. o.: „50% of the populations in the LPI are declining and the remainder show stable or
    increasing trends”; 1.2. keret: „around half … are stable or increasing”).
  - Fő veszélyeztető tényezők (8. lépés megjegyzése): a jelentés 1.4. ábrájának kategóriái (élőhelyvesztés/-romlás, túlhasználat,
    éghajlatváltozás, invazív fajok/gének, szennyezés, betegség) – számot a lecke nem ír ki.
  - (ellenőrizendő) maradt: nincs. Kihagyva: a 2024-es jelentés számai (a 2026-os elég), Greenspoon intervallumai a vásznon.
> tervjavítás: a brief „35 803 populáció, 5 790 faj, −73,2 % (−78 … −67), évi −2,5 %, édesvízi −85 (−90 … −77), szárazföldi −69 (−78 … −57),
  tengeri −59 (−69 … −45), Latin-Amerika −95 (−97 … −91)” sora a 2026-os jelentéssel egyezik; eltérés nincs. Kiegészítés: a jelentés szerint a
  populációk 50 %-a csökken, a többi stabil vagy nő (a brief „kb. a fele” megfogalmazása helyes). A Leung-cikk „> 50 %” állítása egy korábbi
  LPI-kiadásra vonatkozik, nem a 2026-os −73 %-ra – a lecke így fogalmaz.
-->

<!-- Modell-egyszerűsítések és források:
  - A 3. és 6. lépés kitalált adatsora: 40 populáció, 1970–2022, a végpontok log10-aránya csoportonként sorsolt (3 szélsőséges: −3,4…−3,9;
    17 mérsékelten fogyó: −0,04…−0,40; 20 stabil vagy növekvő: 0…+0,42), a pálya alakja és a zaj seedelt (BioPop.rngh), a zaj hídfolyamat
    (a végpont pontos). A mértani átlag = 10^(a log-arányok átlaga) – ez a teljes idősoroknál egyezik a „chain method” eredményével; a valódi
    LPI simított (GAM) idősorokkal, fajonkénti és régiónkénti súlyozással számol (a 2026-os jelentés technikai melléklete).
  - A 2. lépés pöttyábrája: 1 pötty = 200, ill. 2 egyed – szemléltetés.
  - A biomassza-négyzetek területe arányos a szén-tömeggel (szintenként más léptékben, a lépték a vásznon nem változik egy szinten belül);
    a L.checks a rajzolt négyzetek oldalából visszaszámolja az arányt.
  - Az évi 2,5 % és a −73,2 % összefüggése: 0,975^52 = 0,268 (saját számolás, L.checks).
-->

<!-- licenc: a lecke nem tartalmaz átvett adatsort vagy ábrát. A WWF/ZSL Élő Bolygó Jelentés 2026 (© WWF) és a tudományos cikkek számait
  tényadatként, hivatkozással idézzük; a jelentés szövegét nem idézzük szó szerint (saját összefoglaló, „saját összefoglaló” jelöléssel a vásznon).
  Minden ábra saját rajz a közölt számokból; a 40 populációs idősor kitalált. -->

<!-- Szakmai ellenőrzés: ökológus / biostatisztikus, dátum: –, ajánlás verziója: – (még nincs lektorálva: az LPI módszertanának leírása – relatív változás, mértani átlag, súlyozás; a Leung- és a Buschke-kritika arányos bemutatása és a „vita nyitott” megfogalmazás; a biomassza-számok és a két becslés összevetése; a régiós adathiány megfogalmazása) -->
