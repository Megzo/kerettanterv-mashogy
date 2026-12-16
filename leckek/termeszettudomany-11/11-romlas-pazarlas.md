# Mikor romlik meg az étel, és hol vész el az élelmiszer? – baktériumnövekedés, hűtés, dátumjelölés, pazarlás
tantárgy: Természettudomány · évfolyam: 11. · témakör: 6. Környezet és egészség · programok: Biológia 4., Biológia 8., Földrajz 2., Kémia 1.

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/termeszettudomany-11/11-romlas-pazarlas.md

  Kerettanterv (NAT 2020, gimnázium, Természettudomány 11., 6. Környezet és egészség): tanulási eredmény: „étkezésében
  tudatosabban követi az egészségmegőrzés elveit, ügyel az élelmiszer-biztonsági szabályok betartására;” · fejlesztési
  feladat: „Az élelmiszer-biztonság fogalmának értelmezése, tényezőinek és felelősségeinek azonosítása, jelentőségének
  értékelése”, „Az élelmiszerek minőségmegőrzését befolyásoló tényezők azonosítása, a tárolás és tartósítás eljárásainak
  megismerése”.
  Biológia 8.: „mindennapi életvitelében figyel az élelmiszerek és ételek eltarthatósági jellemzőire, érti az ezzel
  kapcsolatos jelöléseket, ismeri a megfelelő tárolás és tartósítás módjait;” · Biológia 4.: „mikrobiológiai
  ismeretekre alapozott higiéniai szemlélettel rendelkezik, …” · Földrajz 2.: „megfogalmazza az élelmiszerhiány és a
  pazarlás együttes jelenlétének okait, …”; „Az élelmiszer-pazarlás okai, megoldási lehetőségei, az élelmiszerbankok
  jelentősége, …”; fogalmak: „élelmiszer-pazarlás, élelmiszerbank” · Kémia 1.: „ismeri és egyszerű példákkal
  szemlélteti az élelmiszeripar leggyakrabban alkalmazott állagjavító, illetve tartósító eljárásait;”.

  Szerkesztői elvek (terv 1.3, szerződés 34.):
  – A lecke NEM ad egyéni étrendi vagy egészségügyi tanácsot, nem minősít ételt „egészségesnek/egészségtelennek”,
    nincs márka. A WHO-szabályok (2 óra, 5–60 °C, 70 °C) a WHO szövegének saját fordítású összefoglalói, forrással –
    nem a lecke ajánlásai. A rendelet szövege (1169/2011/EU) hivatalos dokumentum, szó szerint idézhető.
  – Nincs fertőzési kockázat-, betegség- vagy áldozatszám a vásznon; a tipp a baktériumszámra kérdez, nem kockázatra.
  – A növekedési görbe MODELL (bélyeg a vásznon): a lépés kimondja, mit hagy el.
  – A FAO-veszteség és a UNEP-hulladék két különböző mérőszám (más láncszakasz, más alap) – a lecke nem adja össze.
  – A régi „az élelmiszer harmada elvész” szám nem kerül a vászonra.
  – Kapcsolódás: földrajz 9–10/15 (ökológiai lábnyom, pazarlás-emeltyű – itt nem ismételjük), biológia 7–8/01 (sejt,
    lépték-zoom, a baktérium mérete). A kémia 7–8/12 víztisztítás nem kapcsolódik.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: Kísérlet
- magyarázat felirat: Magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- modell bélyeg: MODELL
- becslés bélyeg: BECSLÉS
- tengely idő óra: idő (óra)
- tengely baktériumszám: baktériumszám (log)
- honnan tudjuk cím: Honnan tudjuk?

## 1. Tippelj előbb: mennyi lesz egy baktériumból?
Egy baktérium kedvező körülmények között {WHO osztódási idő} alatt kettéosztódik – így írja a WHO élelmiszer-biztonsági kézikönyve.

==Hány baktérium lesz belőle {WHO időtartam} múlva?== Tippelj, aztán figyeld az órát!

> megjegyzés: A tipp után számoljatok: hány osztódás fér bele ennyi időbe? Mennyi 2^10, és mennyi 2^20?

### Feliratok
- tipp kérdés: Egy baktérium # percenként kettéosztódik.
- tipp kérdés 2: Hány baktérium lesz belőle # óra múlva?
- tipp kevés: kb. 50
- tipp ezres: néhány ezer
- tipp milliós: több millió
- óra felirat: eltelt idő
- osztódások felirat: # osztódás
- baktériumszám felirat: baktérium
- négyzet felirat: 1 négyzet = # baktérium
- WHO eredmény felirat: WHO: # óra alatt több mint # millió
- kétszer felirat: ×2 minden # percben

### Adatok
- WHO osztódási idő: 15 perc <!-- forrás: WHO: Five keys to safer food manual (2006), 8. o. („One bacterium can become 2 in just 15 minutes”), https://www.who.int/publications/i/item/9789241594639, lekérdezve: 2026-12-16 -->
- WHO időtartam: 6 óra <!-- forrás: WHO: Five keys to safer food manual (2006), 8. o. („within 6 hours”), https://www.who.int/publications/i/item/9789241594639, lekérdezve: 2026-12-16 -->
- WHO baktériumszám: 16 millió <!-- forrás: WHO: Five keys to safer food manual (2006), 8. o. („1 bacterium can multiply to over 16 million”), https://www.who.int/publications/i/item/9789241594639, lekérdezve: 2026-12-16 -->

## 2. Romlás vagy kórokozó?
Közelíts rá a tányérra! Egy ételcseppben a baktériumok **kettéosztódással** szaporodnak. A **romlást okozók** az étel szagát, ízét, külsejét rontják. A **kórokozók** megbetegíthetnek – és a WHO szerint ==többségük nem változtat az étel kinézetén==.

> megjegyzés: A baktérium {baktérium hossza} hosszú; a zoom a biológia 7–8/01 leckéből ismerős.

### Feliratok
- zoom csúszka: Nagyítás
- szint tányér felirat: tányér
- szint csepp felirat: egy csepp étel
- szint baktérium felirat: baktériumok osztódnak
- romlás tévhit: „Ha nem büdös, nem romlott.”
- romlás válasz: A szag, az íz, a kinézet nem jó jelző (WHO).
- romlást okozó felirat: romlást okozó: szag, íz, külső
- kórokozó felirat: kórokozó: többnyire nem látszik
- gyorsítva felirat: gyorsított animáció

### Adatok
- baktérium hossza: kb. 2 µm <!-- forrás: BioNumbers BNID 102065 (E. coli sejthossz: 2 µm; Müller-Hill 1996), https://bionumbers.hms.harvard.edu/bionumber.aspx?id=102065, lekérdezve: 2026-12-16; ugyanez a szám: biologia-7-8/01-sejt -->

## 3. A növekedési görbe – miért log-tengely?
Egyenes tengelyen órákig „semmi”, aztán a görbe kilő. **Log-tengelyen** minden tízszerezés egy lépcső, és látszik a három szakasz: **lappangás** (felkészülés), **exponenciális szakasz**, **telítés** (elfogy a tápanyag).

==Az exponenciális szakasz log-tengelyen egyenes.==

> megjegyzés: A WHO-számolás lappangás nélkül dolgozik, ezért a modell lemarad mögötte.

### Feliratok
- tengely gomb lineáris: Egyenes tengely
- tengely gomb log: Log-tengely
- tengely baktériumszám lineáris: baktériumszám (millió)
- szakasz lappangás: lappangás
- szakasz exponenciális: exponenciális szakasz
- szakasz telítés: telítés
- WHO egyenes felirat: WHO-számolás (lappangás nélkül)
- modell görbe felirat: modell, # °C
- honnan tudjuk szöveg: Telepszámlálás: a mintát lépésenként tízszeresére hígítják, lemezre szélesztik. Minden élő sejtből egy telep nő; a 30–300 telepes lemezt számolják meg. Gyorsabb mérés a zavarosság.
- hígítás felirat: ×10 hígítás

## 4. A hőmérséklet a sebességet állítja
Húzd a csúszkát! {veszélyzóna alja} és {veszélyzóna teteje} között a mikrobák gyorsan szaporodnak: ez a WHO **veszélyzónája**. Hidegben lassulnak, {veszélyzóna teteje} fölött megállnak.

A WHO szabálya: a főtt étel legfeljebb =={szobahő határ}== maradjon szobahőmérsékleten. Ez az **élelmiszer-biztonság** része: az étel ne ártson.

> megjegyzés: Az **ételtartósítás** a szaporodás feltételét veszi el: hő, víz (szárítás, sózás), savasság.

### Feliratok
- hőmérséklet csúszka: Hőmérséklet
- veszélyzóna felirat: VESZÉLYZÓNA
- hűtő felirat: hűtő
- szoba felirat: szoba
- két óra felirat: # óra
- osztódási idő felirat: osztódási idő: # perc
- nem osztódik felirat: nem szaporodik
- két óra alatt felirat: # óra alatt: ×#
- lassú felirat: lassú vagy megáll
- megáll felirat: megáll

### Adatok
- veszélyzóna alja: 5 °C <!-- forrás: WHO: Five keys to safer food manual (2006), 18. o. és szójegyzék (27. o.): „Danger zone: The temperature range 5 °C to 60 °C…”, https://www.who.int/publications/i/item/9789241594639, lekérdezve: 2026-12-16 -->
- veszélyzóna teteje: 60 °C <!-- forrás: WHO: Five keys to safer food manual (2006), 18. o. („By holding at temperatures below 5 °C or above 60 °C, the growth of microorganisms is slowed down or stopped.”), lekérdezve: 2026-12-16 -->
- szobahő határ: 2 óra <!-- forrás: WHO: Five keys to safer food manual (2006), 18. o. („Do not leave cooked food at room temperature for more than 2 hours”), lekérdezve: 2026-12-16 -->
- átlagos kórokozó alsó határa: 5,2 °C <!-- forrás: U.S. FDA: Fish and Fishery Products Hazards and Controls Guidance, Appendix 4, Table A-1 (Salmonella spp. min. 5,2 °C), https://www.fda.gov/media/80390/download, lekérdezve: 2026-12-16 -->
- átlagos kórokozó felső határa: 46,2 °C <!-- forrás: U.S. FDA, Appendix 4, Table A-1 (Salmonella spp. max. 46,2 °C), https://www.fda.gov/media/80390/download, lekérdezve: 2026-12-16 -->
- leggyorsabb osztódási idő: 15 perc <!-- forrás: modellparaméter = a WHO 15 perce (Five keys to safer food manual, 2006, 8. o.) a modell optimumán; lekérdezve: 2026-12-16 -->
- modell alakparamétere: 0,3 1/°C <!-- forrás: modellparaméter (kerek szám, nem mért): a Ratkowsky et al. (1983, J Bacteriol 154:1222, doi:10.1128/jb.154.3.1222-1226.1983 – csak az absztrakt látott) négyzetgyökös modelljének „c” tagja -->
- lappangás osztódásban: 2 <!-- forrás: modellparaméter (kerek szám, nem mért): a lappangás annyi ideig tart, amennyi alatt 2 osztódás lenne (Baranyi–Roberts-modell, h0 = 2 · ln 2) -->
- hűtő hőmérséklete: 4 °C <!-- forrás: kitalált példaérték (a hűtő jelölése és a csúszka kezdőállása); a WHO 5 °C alatti hűtést ír (18. o.) -->
- szobahőmérséklet: 22 °C <!-- forrás: kitalált példaérték (a szoba jelölése a hőmérőn) -->
- görbe hőmérséklete: 37 °C <!-- forrás: kitalált példaérték (a 3. lépés görbéje: a modell optimuma közelében) -->
- telítési szint: 1 milliárd <!-- forrás: modellparaméter (kerek szám, nem mért): a telítés szintje egy cseppnyi (kb. 1 ml) közegben -->

## 5. Tévhit: „A hűtő megöli a baktériumokat”
A hűtés nem öl, csak **lassít**. A WHO szerint egyes kórokozók {veszélyzóna alja} alatt is szaporodnak: a modell hidegtűrő kórokozója {hidegtűrő kórokozó alsó határa} fölött már nő, egy hét alatt a hűtőben is sokszorozódik.

==Elpusztítani a hő tud==: a WHO szerint ha az étel eléri a {főzés hőmérséklete}-ot, az segít biztonságossá tenni.

### Feliratok
- hűtő tévhit: „A hűtő megöli a baktériumokat.”
- hűtő válasz: Nem öl, csak lassít.
- hűtő csúszka: Hűtő hőmérséklete
- tengely idő nap: idő (nap)
- átlagos görbe felirat: átlagos kórokozó
- hidegtűrő görbe felirat: hidegtűrő kórokozó
- hét nap felirat: # nap alatt: ×#
- főzés kártya cím: Főzés
- főzés kártya szöveg: A WHO szerint a # °C-ra hevítés segít biztonságossá tenni az ételt.
- WHO fordítás felirat: WHO, saját fordítás

### Adatok
- hidegtűrő kórokozó alsó határa: −0,4 °C <!-- forrás: U.S. FDA, Appendix 4, Table A-1 (Listeria monocytogenes min. −0,4 °C), https://www.fda.gov/media/80390/download, lekérdezve: 2026-12-16 -->
- hidegtűrő kórokozó felső határa: 45 °C <!-- forrás: U.S. FDA, Appendix 4, Table A-1 (Listeria monocytogenes max. 45 °C), https://www.fda.gov/media/80390/download, lekérdezve: 2026-12-16 -->
- hidegtűrő osztódási idő: 30 perc <!-- forrás: modellparaméter (kerek szám, nem mért): a hidegtűrő kórokozó leggyorsabb osztódási ideje a modellben -->
- főzés hőmérséklete: 70 °C <!-- forrás: WHO: Five keys to safer food manual (2006), 16. o. („Studies have shown that cooking food to a temperature of 70 °C can help ensure it is safe for consumption.”), https://www.who.int/publications/i/item/9789241594639, lekérdezve: 2026-12-16 -->

## 6. Két dátum, két jelentés
Az uniós rendelet kétféle dátumot ír elő. „**Minőségét megőrzi**”: eddig őrzi meg az étel megfelelő tárolás mellett az egyedi tulajdonságait – ez minőségi dátum. „**Fogyasztható**”: a gyorsan romló ételen áll, és lejárta után az étel ==nem minősül biztonságosnak==.

> megjegyzés: Az Európai Bizottság szerint az EU élelmiszer-hulladékának legfeljebb {dátumjelölés aránya} függ össze a dátumjelöléssel.

### Feliratok
- címke minőség: Minőségét megőrzi: 2027. 03. 12.
- címke fogyasztható: Fogyasztható: 2027. 03. 12.
- címke minőség típus: minőségmegőrzési idő
- címke fogyasztható típus: fogyaszthatósági idő
- rendelet felirat: 1169/2011/EU rendelet
- napok csúszka: Eltelt napok a dátum óta
- dátum előtt felirat: a dátum előtt
- dátum után felirat: a dátum után
- minőség előtte: megőrzi egyedi tulajdonságait
- minőség utána: minőségi jelzés, nem biztonsági határ
- fogyasztható előtte: fogyasztható (jó tárolás mellett)
- fogyasztható utána: nem minősül biztonságosnak
- dátum tévhit: „A két dátum ugyanazt jelenti.”
- dátum válasz: Nem: az egyik minőség, a másik biztonság.
- nap felirat: # nap
<!-- szó szerinti idézet (hivatalos dokumentum): 1169/2011/EU rendelet (2011. október 25.) a fogyasztók élelmiszerekkel kapcsolatos tájékoztatásáról, 2. cikk (2) r) és 24. cikk (1) – hivatalos magyar szöveg (HL L 304., 2011.11.22.), https://eur-lex.europa.eu/legal-content/HU/TXT/?uri=CELEX:32011R1169 · szerző: az Európai Unió (hivatalos dokumentum) · közkincs -->
- rendelet minőség: az az időpont, ameddig az élelmiszer megfelelő tárolás mellett megőrzi egyedi tulajdonságait
- rendelet fogyasztható: A fogyaszthatósági idő lejártát követően az élelmiszer […] nem minősül biztonságosnak.

### Adatok
- dátumjelölés aránya: 10 % <!-- forrás: Európai Bizottság, Date marking and food waste prevention („up to 10% of food waste generated annually in the EU is linked to date marking”, 2018-as bizottsági tanulmány), https://food.ec.europa.eu/food-safety/food-waste/eu-actions-against-food-waste/date-marking-and-food-waste-prevention_en, lekérdezve: 2026-12-16 -->

## 7. Hol vész el az élelmiszer?
Kattints a láncszemekre! A betakarítás után, még a bolt előtt a világ élelmiszerének {FAO veszteség} vész el (FAO). A boltokban, a vendéglátásban és otthon további {UNEP összes} lesz hulladék: ez az **élelmiszer-pazarlás** (UNEP).

==A két szám más szakaszt, más alapot mér – nem adható össze.==

### Feliratok
- lánc betakarítás: betakarítás
- lánc feldolgozás: szállítás, tárolás, feldolgozás
- lánc kereskedelem: kereskedelem
- lánc vendéglátás: vendéglátás
- lánc háztartás: háztartás
- veszteség felirat: veszteség (FAO): #
- hulladék felirat: hulladék (UNEP)
- millió t felirat: # millió t
- nem összeadható felirat: két mérőszám – nem adható össze
- kattints felirat: Kattints egy láncszemre!
- veszteség magyarázat: FAO-becslés: # (#) · bázisév #: #
- hulladék magyarázat: UNEP-becslés: # millió t (#) · összesen a fogyasztókhoz jutó élelmiszer #-a
- hulladék rész felirat: # %

### Adatok
- FAO veszteség: 13,3 % <!-- forrás: FAO, SDG 12.3.1a Global Food Loss Index – „estimated at 13.3 percent in 2023, up slightly from 13.0 percent in 2015”, https://www.fao.org/sustainable-development-goals-data-portal/data/indicators/1231-global-food-losses/en, lekérdezve: 2026-12-16 -->
- FAO adatév: 2023 <!-- forrás: FAO, SDG 12.3.1a (lásd fent), lekérdezve: 2026-12-16 -->
- FAO bázisév: 2015 <!-- forrás: FAO, SDG 12.3.1a (lásd fent), lekérdezve: 2026-12-16 -->
- FAO veszteség 2015: 13,0 % <!-- forrás: FAO, SDG 12.3.1a (lásd fent), lekérdezve: 2026-12-16 -->
- UNEP összes: 1052 millió t <!-- forrás: UNEP: Food Waste Index Report 2024, Table 1 / Table 23 (2022: 1 052 millió t), https://www.unep.org/resources/publication/food-waste-index-report-2024, lekérdezve: 2026-12-16 -->
- UNEP adatév: 2022 <!-- forrás: UNEP: Food Waste Index Report 2024, Table 1, lekérdezve: 2026-12-16 -->
- UNEP kereskedelem: 131 millió t <!-- forrás: UNEP: Food Waste Index Report 2024, Table 1, lekérdezve: 2026-12-16 -->
- UNEP vendéglátás: 290 millió t <!-- forrás: UNEP: Food Waste Index Report 2024, Table 1, lekérdezve: 2026-12-16 -->
- UNEP háztartás: 631 millió t <!-- forrás: UNEP: Food Waste Index Report 2024, Table 1, lekérdezve: 2026-12-16 -->
- fogyasztói hulladékarány: 19 % <!-- forrás: UNEP: Food Waste Index Report 2024, XII. o. („19 per cent of food available to consumers being wasted”), lekérdezve: 2026-12-16 -->

## 8. Hol a legtöbb hulladék?
Nem a boltok a fő forrás. A UNEP szerint egy ember otthon átlagosan {háztartás egy főre} élelmiszert dob ki, és a hulladék {háztartás aránya} háztartásból jön.

==A szám becslés==: ahol nincs mérés, hasonló országokból számolják.

> megjegyzés: Az **élelmiszerbank** a még biztonságos, el nem adott élelmiszert rászorulókhoz juttatja. <!-- kapcsolódó lecke: Földrajz 9–10/15 (ökológiai lábnyom) – ott a pazarlás mint lábnyom-tényező szerepel -->

### Feliratok
- tipp2 kérdés: Hol keletkezik a legtöbb élelmiszer-hulladék?
- tipp2 kérdés 2: (egy főre, egy évre, világátlag)
- tipp2 kereskedelem: kereskedelem
- tipp2 vendéglátás: vendéglátás
- tipp2 háztartás: háztartás
- tengely kg: kg / fő / év
- oszlop kereskedelem: bolt
- oszlop vendéglátás: vendéglátás
- oszlop háztartás: háztartás
- összesen felirat: összesen # kg / fő / év
- arány felirat: # %
- mérés szöveg: Közvetlen mérés: a hulladékot szétválogatják és lemérik (kukaelemzés). Ahol nincs mérés, hasonló országok adataiból becsülnek; minden országos szám megbízhatósági jelzést kap.
- ehetetlen szöveg: A hulladékban az ehetetlen rész (csont, héj, mag) is benne van.
- UNEP forrás felirat: UNEP Food Waste Index 2024, # adat

### Adatok
- háztartás egy főre: 79 kg/fő/év <!-- forrás: UNEP: Food Waste Index Report 2024, Table 1 (2022), lekérdezve: 2026-12-16 -->
- vendéglátás egy főre: 36 kg/fő/év <!-- forrás: UNEP: Food Waste Index Report 2024, Table 1 (2022), lekérdezve: 2026-12-16 -->
- kereskedelem egy főre: 17 kg/fő/év <!-- forrás: UNEP: Food Waste Index Report 2024, Table 1 (2022), lekérdezve: 2026-12-16 -->
- összes egy főre: 132 kg/fő/év <!-- forrás: UNEP: Food Waste Index Report 2024, Table 1 (2022), lekérdezve: 2026-12-16 -->
- háztartás aránya: 60 % <!-- forrás: UNEP: Food Waste Index Report 2024, 2.1 fejezet („Around 60 per cent of this waste comes from households, 28 per cent from food service and 12 per cent from retail”), lekérdezve: 2026-12-16 -->

## 9. Összefoglalás
- A baktériumszám **exponenciálisan** nő: log-tengelyen egyenes.
- A hőmérséklet a **sebességet** állítja: a hűtés lassít, a {főzés hőmérséklete} fölötti hő öl.
- „Minőségét megőrzi” = minőség, „Fogyasztható” = ==biztonság==.
- A hulladék legnagyobb része a **háztartásokban** keletkezik.

> megjegyzés: Gondolkodj: a lánc melyik pontján segít a hűtés, és hol a dátum?

### Feliratok
- összegzés görbe cím: Hőmérséklet → sebesség
- összegzés lánc cím: Hol lesz hulladék?
- összegzés dátum cím: Két dátum
- összegzés minőség: Minőségét megőrzi → minőség
- összegzés fogyasztható: Fogyasztható → biztonság
- összegzés tanulság: A hűtés lassít, nem öl.

<!-- Vitatott / bizonytalan pontok:
  – A növekedési görbe MODELL: Ratkowsky-típusú négyzetgyökös hőmérséklet-függés (√r = b · (T − T_min) · (1 −
    e^(c · (T − T_max)))) + Baranyi–Roberts-féle lappangás és telítés. A T_min és T_max mért, hivatalos adat (FDA
    Appendix 4, Table A-1: Salmonella 5,2–46,2 °C, Listeria monocytogenes −0,4–45 °C); a „b” a WHO 15 perces
    osztódási idejéből adódik (a modell optimumán), a c = 0,3 1/°C, a hidegtűrő 30 perces leggyorsabb osztódása, a
    2 osztódásnyi lappangás és az 1 milliárdos telítés KEREK MODELLPARAMÉTER, nem mérés. A modell nem veszi
    figyelembe: a víztartalmat, a savasságot, a sót, a versengő mikrobákat, a toxint, a pusztulási szakaszt, és hogy
    a lappangás az előzményektől is függ. A valódi görbék törzsenként és ételenként eltérnek.
  – A modell szerint 37 °C körül 15 perc, 30 °C-on kb. 22 perc, 20 °C-on kb. 1 óra, 4 °C-on (átlagos kórokozó)
    nincs szaporodás; a hidegtűrő 4 °C-on kb. 30 óránként osztódik. Ezek a MODELL számai, nem mérések.
  – A WHO „15 perc” és „6 óra alatt több mint 16 millió” mondata szemléltető (lappangás nélkül, optimális körülmények);
    2^24 = 16 777 216 – saját számolás, a kód újraszámolja (L.checks). Laborban, optimális körülmények között az
    E. coli akár 20 perc alatt osztódik (OpenStax Microbiology, 9.1, 2016) – a 15 perc a WHO kerekített,
    szemléltető értéke.
  – „A kórokozók többsége nem változtat az étel kinézetén”, „a szag, íz, kinézet nem jó jelző”: WHO Five keys manual,
    7. o. („Most of these microorganisms do not change the appearance of the food.”; „The smell, taste and appearance
    of food are not good indicators of whether the food will make you sick.”) – a brief ezt ellenőrizendőként jelölte;
    a WHO-forrással kiírható.
  – „Főzés 70 °C”: WHO Five keys manual, 16–17. o. (a brief ellenőrizendőnek jelölte; a WHO-szövegben megvan). A lecke
    nem mutat pusztulási görbét (a FDA Table A-3 Listeria-inaktiválási adata megvan, de az egyszerűség kedvéért kimarad).
  – A FAO-veszteség (13,3 %, 2023) a betakarítás utáni, kereskedelem előtti szakasz súlyozott aránya; a UNEP-hulladék
    (1052 millió t, 2022) friss tömeg, az ehetetlen részekkel együtt. A UNEP-jelentés maga írja, hogy a kettő
    „cannot yet be combined in a single indicator” (XII. o., 2. lábjegyzet). A két szám más évre vonatkozik.
  – A UNEP-szám BECSLÉS: közvetlen mérésekből (hulladékelemzés, mérés; a naplós felméréseket kizárták) és az adat
    nélküli országokra extrapolációból; megbízhatósági besorolással (magas, közepes, alacsony, nagyon alacsony). A
    2019-es (931 millió t) és a 2022-es becslés közti különbség a UNEP szerint nem valódi növekedés.
  – EU-adat (Eurostat, 2024): kb. 58 millió t, 129 kg/fő, ebből a háztartás 69 kg/fő (53–54 %) – a lecke nem írja ki,
    tanári kiegészítésnek: https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Food_waste_and_food_waste_prevention_-_estimates
    (lekérdezve: 2026-12-16).
  – A dátumjelölés „legfeljebb 10 %”-a az Európai Bizottság 2018-as tanulmányának becslése (felső határ).
  – A „Fogyasztható” rendeleti szövegből a lecke a 178/2002/EK rendeletre utaló részt […] jellel kihagyja.
  – A címkék dátuma (2027. 03. 12.) kitalált példa.
  > tervjavítás: a brief „FAO SDG 12.3.1a: 13,3 % (2023), 2015: 13,0 %” sora helyes (ellenőrizve). A UNEP-jelentés
    a FAO 2022-es, kerekített „13 %”-át idézi – a lecke a FAO-portál frissebb, 2023-as értékét mutatja.
  > tervjavítás: a brief a WHO-kézikönyv 4. kulcsához csak az 5 °C / 60 °C / 2 óra mondatokat adja; a 70 °C (3. kulcs, 16. o.)
    és „a szag nem jó jelző” (7. o.) is a WHO-kézikönyvben áll – nem kell NÉBIH-forrás, a brief „ellenőrizendő” jelzése
    feloldható.
  > tervjavítás: a brief „Wow” sora („a görbe 2 óra helyett percek alatt éri el ugyanazt a szintet”) pontatlan: a
    modellben 4 °C-on az átlagos kórokozó egyáltalán nem szaporodik, 30 °C-on 2 óra alatt kb. 15–20-szoros (a
    lappangással együtt). A lecke ezt a valódi modellértéket mutatja.
-->

<!-- licenc: a lecke adatsort nem közöl; egyedi számok idézéssel: WHO (2006, © WHO – egyedi tények), FDA (amerikai
  szövetségi kormányzati dokumentum, közkincs), UNEP Food Waste Index Report 2024 (egyedi számok idézéssel), FAO SDG-portál
  (egyedi számok idézéssel), Európai Bizottság (egyedi szám idézéssel), 1169/2011/EU rendelet (hivatalos dokumentum).
  BioNumbers: egyetlen méretadat idézéssel. A WHO-mondatok a vásznon és a panelen saját fordításban/összefoglalásban.
  Minden ábra saját rajz. -->

<!-- kitalált példa: a címkék dátuma (2027. 03. 12.); a hűtő 4 °C-os kezdőállása; a tányér és az ételcsepp rajza. -->

<!-- Szakmai ellenőrzés: élelmiszer-biztonsági szakember (élelmiszer-mikrobiológus), dátum: –, ajánlás verziója: – (még nincs lektorálva: a növekedési modell alakja és paraméterei (T_min, T_max, c, lappangás, telítés); a WHO veszélyzónájának és 2 órás szabályának megfogalmazása; a „hűtés nem öl” és a hidegtűrő kórokozó bemutatása; a dátumjelölés két fogalmának pontos jelentése (1169/2011/EU, 24. cikk); hogy a lecke sehol ne adjon egyéni tanácsot) -->
