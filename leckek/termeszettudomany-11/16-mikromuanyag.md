# Hová lesz a műanyag, ha „lebomlik”? – aprózódás, mikroműanyag, komposztálható műanyag, enzimek
tantárgy: Természettudomány · évfolyam: 11. · témakör: 8. Jövőképek · programok: Földrajz 7., Földrajz 9., Kémia 2., Kémia 5.

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/termeszettudomany-11/16-mikromuanyag.md

  A feliratokban a # jel helyére a lecke számot ír. Az adatokat (élhossz, felezésszám, termelés, részarányok,
  mérethatárok, szabványértékek, egyenlet) az animáció is használja: ha itt javítod, a rajz is változik.
  A lecke nem nevez meg márkát, céget, palackfajtát, országot; a génszerkesztett mikrobákról nem foglal állást
  (tény és értékkérdés külön sorban). A mikroműanyag egészségügyi hatásáról csak a WHO 2022-es áttekintésének
  állását mondja („nem tisztázott”), egyéni tanácsot nem ad.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: kísérlet
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- modell bélyeg: modell
- vázlatos bélyeg: vázlat · nem méretarányos
- kitalált bélyeg: gondolatkísérlet
- ipari bélyeg: ipari szövetség adata
- vitatott bélyeg: eltérő definíciók
- tisztázatlan bélyeg: nem tisztázott
- honnan tudjuk felirat: HONNAN TUDJUK?
- darabszám felirat: darabszám: #
- élhossz felirat: él: #
- felület felirat: teljes felület: #
- tömeg felirat: tömeg: változatlan
- mérleg felirat: tömegmérleg
- ester felirat: észterkötés
- ismétlődő egység felirat: ismétlődő egység
- lánc folytatódik felirat: … a lánc folytatódik

### Adatok
- kocka éle: 1 cm <!-- forrás: gondolatkísérlet (kitalált példa), lásd lent, lekérdezve: 2026-12-16 -->
- darabka éle: 10 µm
<!-- forrás: gondolatkísérlet (kitalált példa) – az élhosszakat a lecke választotta; a darabszámot a kód számolja
     ((1 cm / 10 µm)³ = 10⁹), lekérdezve: – -->

## 1. Tippelj: hány darab lesz?
Egy {kocka éle} élű műanyag kockát minden irányban kettévágunk, aztán a darabokat újra, amíg {darabka éle} élű darabkák lesznek. ==Hány darab lesz?== Tippelj!

Egy él mentén 1 cm : 10 µm = 1000 darabka fér el. Három irányban: 1000 · 1000 · 1000 = **egymilliárd**. A tömegük együtt pontosan annyi, mint a kockáé.

### Feliratok
- tipp kérdés: Hány 10 µm-es darabka lesz egy 1 cm-es kockából?
- tipp ezer: kb. ezer
- tipp millió: kb. egymillió
- tipp milliárd: kb. egymilliárd
- egy él felirat: egy élen: 1 cm : 10 µm = #
- három irány felirat: három irányban: # darab
- egy kocka felirat: 1 cm-es kocka

## 2. Mennyi műanyag készül?
2023-ban a világon {világ műanyag-termelése 2023} műanyag készült (előzetes adat), egy év alatt kb. 13 millió tonnával több. ==Kilenctizede fosszilis== (kőolaj-, földgáz-) alapú. Újrahasznosított alapanyagból {mechanikailag újrahasznosított részarány} lett.

> megjegyzés: Ez a **gyártás** összetétele, nem az, hogy a hulladék mekkora része hasznosul újra. A kőolaj feldolgozása: kémia 7–8/14; a polimerizáció: kémia 9–10/09.

### Feliratok
- cím 2: Mennyi műanyag készül egy év alatt?
- termelés felirat: # millió tonna (2023, előzetes)
- tavaly felirat: 2022: # millió tonna
- fosszilis felirat: fosszilis alapú
- mechanikai felirat: újrahasznosított (mechanikai)
- bio felirat: bioalapú
- kémiai felirat: újrahasznosított (kémiai)
- összetétel felirat: a 2023-as termelés alapanyaga
- nem arány felirat: Ez nem az újrahasznosítási arány!
- forrás 2: Forrás: Plastics Europe (ipari szövetség), Plastics – the fast Facts 2024

### Adatok
- világ műanyag-termelése 2023: 413,8 millió tonna <!-- forrás: Plastics Europe, Plastics – the fast Facts 2024 (ipari szövetség), lásd lent, lekérdezve: 2026-12-16 -->
- világ műanyag-termelése 2022: 400,4 millió tonna <!-- forrás: Plastics Europe, Plastics – the fast Facts 2024 (ipari szövetség), lásd lent, lekérdezve: 2026-12-16 -->
- fosszilis alapú részarány: 90,4 % <!-- forrás: Plastics Europe, Plastics – the fast Facts 2024 (ipari szövetség), lásd lent, lekérdezve: 2026-12-16 -->
- mechanikailag újrahasznosított részarány: 8,7 % <!-- forrás: Plastics Europe, Plastics – the fast Facts 2024 (ipari szövetség), lásd lent, lekérdezve: 2026-12-16 -->
- bioalapú részarány: 0,7 % <!-- forrás: Plastics Europe, Plastics – the fast Facts 2024 (ipari szövetség), lásd lent, lekérdezve: 2026-12-16 -->
- kémiailag újrahasznosított részarány: 0,1 %
<!-- forrás (mind a hat sorra): Plastics Europe: Plastics – the fast Facts 2024 (2024. november), „2023 World plastics
     production”, https://plasticseurope.org/wp-content/uploads/2024/11/PE_TheFacts_24_digital-1pager.pdf, lekérdezve:
     2026-12-16. Ipari szövetség (a műanyaggyártók európai szövetsége) – a lecke a vásznon jelzi a forrás típusát.
     A 2023-as szám előzetes („2023 preliminary”). A „mechanically recycled (post-consumer)” sor a termelés
     ALAPANYAGÁNAK része, nem újrahasznosítási arány. A forrásban még: szén-dioxid-befogásos < 0,1 % – a sávban nem
     látszik külön (a négy rész összege 99,9 %). A „kb. 13 millió tonnával több” saját számolás (413,8 − 400,4 = 13,4),
     a kód újraszámolja (L.checks). -->

## 3. Aprózódás: mi nő, és mi nem?
Húzd a csúszkát! Minden **felezésnél** a darabok éle feleződik. A darabszám ==nyolcszorosára==, a teljes felület kétszeresére nő – a tömeg nem változik.

Az időjárás és a kopás a valóságban is így **aprózza** a műanyagot: kisebb darabok, ugyanaz az anyag. Ez **modell**: egyforma kockákkal számol.

### Feliratok
- cím 3: Egy kocka – felezésről felezésre
- felezés csúszka: Felezések száma
- felezés tengely: felezések száma
- szorzó tengely: hányszoros? (log. skála)
- darabszám görbe: darabszám
- felület görbe: teljes felület
- tömeg görbe: tömeg

### Adatok
- felezések legnagyobb száma: 10
<!-- forrás: saját számolás (kitalált példa): n felezés után a darabszám 8^n, a teljes felület 6 · 2^n cm², az él
     1 cm / 2^n; 10 felezésnél 1 073 741 824 darab, 6144 cm², 9,8 µm – a kód számolja (L.checks), lekérdezve: – -->

## 4. Mikroműanyag – és honnan tudjuk, mennyi van?
Az 5 mm-nél kisebb darab a **mikroműanyag**: a parányi része már szabad szemmel sem látható. A nanoműanyag határát a hatóságok ==eltérően== húzzák meg.

Honnan tudjuk, mennyi van? A tengeri mintát szitálják, a szerves anyagot lebontják, a műanyagot sóoldaton fölúsztatják, és mikroszkóp alatt megszámolják.

### Feliratok
- cím 4: Lefelé a méretskálán
- zoom csúszka: Nagyítás
- szint flakon: egy flakon
- szint darab: egy darab
- szint mikro: mikroműanyag
- szint tíz: 10 µm-es darabkák
- szint nano: nanoműanyag
- skála tengely: méret
- sáv mikro: mikroműanyag: # alatt
- sáv nano: nanoműanyag: # alatt
- sáv szem: szabad szem határa: #
- sáv háló: a mérés ablaka: #
- sáv rés: # alatt nincs szabványos mérés
- módszer 1: szitálás (# és #)
- módszer 2: hidrogén-peroxid: a szerves anyag elbomlik
- módszer 3: sóoldat (#): a műanyag fölúszik
- módszer 4: számlálás mikroszkóp alatt
- egészség felirat: Egészségügyi hatás (WHO, 2022):
- egészség szöveg: kevés az adat, a kockázat nem ítélhető meg
- forrás 4: Forrás: NOAA (2015), EFSA (2016), WHO (2022)

### Adatok
- mikroműanyag felső határa: 5 mm
<!-- forrás: NOAA National Ocean Service, What are microplastics? (frissítve 2026-09-23), „small plastic pieces less
     than five millimeters long”, https://oceanservice.noaa.gov/facts/microplastics.html, lekérdezve: 2026-12-16;
     a WHO 2022 (Box 1) szerint is az 5 mm a gyakori felső határ (Arthur és mtsai javaslata alapján). -->
- nanoműanyag felső határa: 0,1–1 µm
<!-- forrás (vitatott, két forrás): EFSA CONTAM Panel (2016): Presence of microplastics and nanoplastics in food, with
     particular focus on seafood. EFSA Journal 14(6):4501, doi:10.2903/j.efsa.2016.4501 – „nanoplastics from
     approximately 1 to 100 nm (0.001–0.1 μm)”, https://pmc.ncbi.nlm.nih.gov/articles/PMC11847996/ (CC BY-ND 4.0);
     WHO (2022): Dietary and inhalation exposure to nano- and microplastic particles and potential implications for
     human health, Box 1: „Nanoplastic – plastic particle measuring 1 to < 1000 nm”; 1.3.5: „There is, however, no
     consensus on the upper and lower size limits”, https://www.who.int/publications/i/item/9789240054608
     (CC BY-NC-SA 3.0 IGO – csak a számokat és saját fordítású összefoglalót közöljük), lekérdezve: 2026-12-16 -->
- szem felbontása: 0,1 mm
<!-- forrás: ugyanaz az érték, mint a biologia-7-8/01-sejt leckében (25 cm-ről kb. 0,1 mm, tankönyvi érték);
     lekérdezve: 2026-12-16 (a sorozatok közti egyezés miatt átvéve) -->
- mérési ablak: 0,3–5 mm <!-- forrás: NOAA, Masura és mtsai 2015, lásd lent, lekérdezve: 2026-12-16 -->
- nagy szita lyukmérete: 5,6 mm <!-- forrás: NOAA, Masura és mtsai 2015, lásd lent, lekérdezve: 2026-12-16 -->
- kis szita lyukmérete: 0,3 mm <!-- forrás: NOAA, Masura és mtsai 2015, lásd lent, lekérdezve: 2026-12-16 -->
- sóoldat sűrűsége: 1,15 g/cm³
<!-- forrás (az előző négy sorra): Masura J., Baker J., Foster G., Arthur C. (2015): Laboratory methods for the analysis
     of microplastics in the marine environment. NOAA Technical Memorandum NOS-OR&R-48 (közkincs, amerikai kormányzati
     dokumentum), https://repository.library.noaa.gov/view/noaa/10296 – „ranges in size from 5 mm to 0.3 mm”;
     szita: 5,6 mm és 0,3 mm; nedves peroxidos oxidáció (30 % H₂O₂, Fe(II)-katalizátor); „flotation in a 5 M NaCl
     (d=1.15 g/mL)”; 40×-es mikroszkóp; lekérdezve: 2026-12-16 -->
- mérési rés határa: 10 µm
<!-- forrás: WHO (2022), Executive summary: „This will require methods for characterizing and quantifying NMP < 10 μm”;
     „Standard methods should be developed …”; „The weight of the scientific evidence … on adverse effects of NMP on
     human health is low, because of substantial limitations of the available information” – a vásznon saját
     összefoglaló („kevés az adat, a kockázat nem ítélhető meg”), lekérdezve: 2026-12-16 -->

## 5. Aprózódás vagy lebomlás? Három út
**Biológiai lebomláskor** mikroorganizmusok a polimert szén-dioxiddá, vízzé, ásványi sókká és **biomasszává** alakítják. Aprózódáskor a lánc ==megmarad==, csak a darab kisebb. A PET láncát **észterkötések** fűzik össze.

> megjegyzés: Az észterképzés: kémia 9–10/11.

### Feliratok
- cím 5: A PET lánca – és három út
- út aprózódás gomb: aprózódás
- út lebomlás gomb: biológiai lebomlás
- út komposzt gomb: ipari komposzt
- út aprózódás szöveg: kisebb darab, ugyanaz a lánc
- út lebomlás szöveg: CO₂ + víz + ásványi só + biomassza
- út komposzt szöveg: lebomlás – csak szabványos körülmények közt
- komposzt feltétel 1: lebomlás: ≥ # CO₂-vé, # hónap alatt
- komposzt feltétel 2: szétesés: ≤ # marad # fölött, # hét után
- komposzt hő felirat: hőmérséklet: #
- biomassza felirat: biomassza
- ásványi só felirat: ásványi sók
- forrás 5: Forrás: EEA (2020), Európai Bizottság (2020)

### Adatok
- lebomlási küszöb: 90 % <!-- forrás: Európai Bizottság 2020 (EN 13432 ismertetése), lásd lent, lekérdezve: 2026-12-16 -->
- lebomlási határidő: 6 hónap <!-- forrás: Európai Bizottság 2020 (EN 13432 ismertetése), lásd lent, lekérdezve: 2026-12-16 -->
- szétesés maradéka: 10 % <!-- forrás: Európai Bizottság 2020 (EN 13432 ismertetése), lásd lent, lekérdezve: 2026-12-16 -->
- szétesés szitamérete: 2 mm <!-- forrás: Európai Bizottság 2020 (EN 13432 ismertetése), lásd lent, lekérdezve: 2026-12-16 -->
- szétesési határidő: 12 hét
<!-- forrás (az előző öt sorra): Európai Bizottság, DG Environment (2020): Relevance of Biodegradable and Compostable
     Consumer Plastic Products and Packaging in a Circular Economy (készítette: Eunomia), Publications Office of the EU,
     doi:10.2779/497376, 4. és 5. fejezet: az EN 13432 három fő követelménye – „no more than 10% of material fragments
     larger than 2mm after 12 weeks”; „biodegrade to carbon dioxide by at least 90% compared to a control or reference
     material … within 6 months”; a szabvány szövege fizetős, nem láttuk (csak ezt az ismertetést), lekérdezve:
     2026-12-16 -->
- PLA bomlási hőmérséklete: kb. 60 °C
<!-- forrás: ugyanez a jelentés (Európai Bizottság 2020, 135. o.): a PLA észterkötéseinek hidrolíziséhez „a temperature
     of 60°C is needed” (a PLA üvegesedési hőmérsékletéhez kötve); laboratóriumi kísérletek legalább 58 °C-on, 28 nap –
     ott is 13–100 % lebomlás. Biológiai lebomlás definíciója: EEA Briefing 09/2020, Biodegradable and compostable
     plastics – challenges and opportunities (2020-08-27): „broken down by microorganisms into water, carbon dioxide,
     mineral salts and new biomass within a defined period of time”,
     https://www.eea.europa.eu/publications/biodegradable-and-compostable-plastics/biodegradable-and-compostable-plastics-challenges,
     lekérdezve: 2026-12-16 -->

## 6. Tévhit: „a tengerben is lebomlik”
A „komposztálható” felirat **feltételhez kötött**: ipari komposztra szól ({PLA bomlási hőmérséklete}, sok mikroba). Tengervízre nincs európai szabvány.

Egy kísérletben {tengervíz kísérlet ideje} át tartottak ilyen műanyagokat mesterséges tengervízben: ==a PLA nem bomlott számottevően.==

### Feliratok
- tipp kérdés 6: Mi lesz a komposztálható PLA-val egy év alatt a tengervízben?
- tipp eltűnik: nagyrészt eltűnik
- tipp alig: alig változik
- tipp feloldódik: feloldódik
- komposzt cím: ipari komposzt (EN 13432)
- tenger cím: mesterséges tengervíz, # át, #
- követelmény felirat: követelmény: ≥ # lebomlás # alatt
- PLA eredmény felirat: PLA: nem bomlott számottevően
- PLGA eredmény felirat: PLGA (amorf): teljesen, # alatt
- PET eredmény felirat: PET: nem bomlott
- idő tengely 6: hónap
- lebomlott tengely: lebomlott
- nincs szabvány felirat: vízre nincs európai szabvány
- forrás 6: Forrás: Bagheri et al. 2017 (Global Challenges), EEA 2020

### Adatok
- tengervíz kísérlet ideje: 1 év <!-- forrás: Bagheri és mtsai 2017, lásd lent, lekérdezve: 2026-12-16 -->
- tengervíz hőmérséklete: 25 °C <!-- forrás: Bagheri és mtsai 2017, lásd lent, lekérdezve: 2026-12-16 -->
- PLGA lebomlási ideje: kb. 270 nap
<!-- forrás (az előző három sorra): Bagheri A. R., Laforsch C., Greiner A., Agarwal S. (2017): Fate of So-Called
     Biodegradable Polymers in Seawater and Freshwater. Global Challenges 1(4):1700048, doi:10.1002/gch2.201700048,
     https://pmc.ncbi.nlm.nih.gov/articles/PMC6607129/ (CC BY 4.0) – PLGA, PCL, PLA, PHB, Ecoflex és PET (kontroll)
     mesterséges tengervízben és édesvízben, 25 °C, 1 év; „Only amorphous PLGA shows 100% degradation as determined by
     weight loss” (kb. 270 nap alatt); a PLA és a PCL nem mutatott számottevő lebomlást, a PHB kb. 8,5 % tömegvesztést.
     A tengervízre vonatkozó szabvány hiánya: EEA Briefing 09/2020 („To date, there is no European standard for
     assessing biodegradability in water.”), lekérdezve: 2026-12-16 -->

## 7. Enzim: olló az észterkötésre
{felfedezés éve}-ban japán kutatók egy palack-újrahasznosító telep mellől izolálták az *Ideonella sakaiensis* baktériumot. Két **enzime** a PET-et ==tereftálsavvá és etilénglikollá== bontja. Nyomd meg az ollót: egy kötés, egy vízmolekula.

> megjegyzés: Lassú: a természetes enzimek termelékenysége kicsi; egy átalakított enzim {mérnöki enzim ideje} alatt legalább {mérnöki enzim hányada}-ot bontott.

### Feliratok
- cím 7: Két enzim, két olló
- olló gomb: Olló: következő kötés
- újra gomb: Újra
- első enzim felirat: 1. enzim (PETáz): a lánc
- második enzim felirat: 2. enzim (MHETáz): a köztes termék
- köztes felirat: köztes termék (MHET)
- tereftálsav felirat: tereftálsav
- etilénglikol felirat: etilénglikol
- víz felirat: víz
- vágások felirat: elvágott kötés: # / #
- egyenlet felirat: egy ismétlődő egységre:
- forrás 7: Forrás: Yoshida et al. 2016 (Science), Tournier et al. 2020 (Nature)

### Adatok
- hidrolízis egyenlete: C10H8O4 + 2 H2O -> C8H6O4 + C2H6O2 <!-- forrás: Yoshida és mtsai 2016; Tournier és mtsai 2020, lásd lent, lekérdezve: 2026-12-16 -->
- felfedezés éve: 2016 <!-- forrás: Yoshida és mtsai 2016; Tournier és mtsai 2020, lásd lent, lekérdezve: 2026-12-16 -->
- mérnöki enzim ideje: 10 óra <!-- forrás: Yoshida és mtsai 2016; Tournier és mtsai 2020, lásd lent, lekérdezve: 2026-12-16 -->
- mérnöki enzim hányada: 90 %
<!-- forrás: Yoshida S. és mtsai (2016): A bacterium that degrades and assimilates poly(ethylene terephthalate).
     Science 351(6278):1196–1199, doi:10.1126/science.aad6359 – csak az absztraktot és a kiadói összefoglalót láttuk
     (PubMed 26965627; Crossref): „Ideonella sakaiensis 201-F6, that is able to use PET as its major energy and carbon
     source … two enzymes capable of hydrolyzing PET and the reaction intermediate, mono(2-hydroxyethyl) terephthalic
     acid … into its two environmentally benign monomers, terephthalic acid and ethylene glycol”; „Bacteria isolated from
     outside a bottle-recycling facility”. A PETáz név: Austin H. P. és mtsai (2018) PNAS 115(19):E4350–E4357,
     doi:10.1073/pnas.1718804115 (absztrakt: „a secreted PETase”); az MHETáz név a Yoshida-cikk szövegéből való
     (részben – a teljes szöveget nem láttuk). Tournier V. és mtsai (2020): An engineered PET depolymerase to break down
     and recycle plastic bottles. Nature 580:216–219, doi:10.1038/s41586-020-2149-4 – absztrakt: „Several PET hydrolase
     enzymes have been reported, but show limited productivity”; „over 10 hours, a minimum of 90 per cent PET
     depolymerization into monomers”. Lekérdezve: 2026-12-16. Az egyenlet egy ismétlődő egységre (C₁₀H₈O₄) szól; a
     build az atommérleget ellenőrzi. -->

## 8. Életciklus: hol lehet beavatkozni?
Egy termék **életciklusa**: nyersanyag, gyártás, használat, hulladék. Az **életciklus-elemzés** minden szakasz anyag- és energiaigényét összeadja. A **zöld technológia** kevesebb anyaggal, energiával és szennyezéssel oldja meg ugyanazt.

> megjegyzés: Az enzimes bontásnál a tény és az értékkérdés külön sorban áll. Az ökológiai lábnyom: földrajz 9–10/15.

### Feliratok
- cím 8: Egy flakon életciklusa
- szakasz nyersanyag: nyersanyag
- szakasz gyártás: gyártás
- szakasz használat: használat
- szakasz hulladék: hulladék
- sors lerakó: lerakó
- sors égetés: égetés
- sors környezet: környezet: aprózódás
- beavatkozás kevesebb gomb: kevesebb anyag
- beavatkozás újrahasználat gomb: újrahasználat
- beavatkozás újrahasznosítás gomb: újrahasznosítás
- beavatkozás enzim gomb: enzimes bontás
- kevesebb szöveg: könnyebb termék, kevesebb csomagolás
- újrahasználat szöveg: ugyanaz a tárgy többször
- újrahasznosítás szöveg: hulladékból új alapanyag
- enzim szöveg: monomerekre bontás, újra PET
- lehetőség cím: lehetőség
- kockázat cím: kockázat, nyitott kérdés
- tény jel: tény
- érték jel: értékkérdés
- lehetőség tény: a monomerekből újra PET-palack készíthető
- lehetőség érték: megéri-e az energia és a költség?
- kockázat tény: módosított mikroba zárt használata engedélyköteles
- kockázat érték: szabad-e módosított mikrobát kiengedni?
- forrás 8: Forrás: Tournier et al. 2020; 2009/41/EK irányelv

<!-- forrás (8. lépés, feliratok): „biologically recycled PET exhibiting the same properties as petrochemical PET can be
     produced … before being processed into bottles” – Tournier és mtsai (2020), absztrakt; a géntechnológiával módosított
     mikroorganizmusok zárt rendszerben történő felhasználásáról szóló 2009/41/EK irányelv (EUR-Lex, CELEX 32009L0041) –
     a felhasználás bejelentés-, illetve engedélyköteles; a környezetbe történő szándékos kibocsátásról a 2001/18/EK
     irányelv szól. A „megéri-e” és a „szabad-e” kérdés értékkérdés, a lecke nem foglal állást. -->

## 9. Összefoglalás
- Az aprózódás ==nem eltűnés==: a darabszám és a felület nő, a tömeg marad.
- A biológiai lebomlás a kötéseket bontja: a végén CO₂, víz és biomassza.
- A „komposztálható” csak **ipari komposztban** igaz; a tengerben nem.
- Az enzimek reményt adnak, de lassúak – a kevesebb hulladék a legbiztosabb.

### Feliratok
- cím 9: Hová lesz a műanyag?
- összegző kocka: aprózódás: több darab, ugyanannyi anyag
- összegző lánc: lebomlás: elvágott kötések
- összegző utak: három út – három különböző sors

<!-- Vitatott / bizonytalan pontok:
- A nanoműanyag felső határa vitatott: EFSA 2016: 100 nm, WHO 2022: 1 µm (< 1000 nm); a WHO szerint nincs konszenzus a
  méretfelosztásban. A lecke tartományt mutat („eltérő definíciók” bélyeg), range adattípussal.
- A mikroműanyag egészségügyi hatása: a WHO 2022-es áttekintése szerint a bizonyítékok súlya kicsi, a kevés adat alapján
  a kockázat nem ítélhető meg („nem tisztázott” bélyeg). A lecke nem mondja, hogy ártalmatlan, és azt sem, hogy mérgez.
- A Yoshida-cikkből (2016) csak az absztraktot és a kiadói összefoglalót láttuk; a „lassú” állítás a Tournier-cikk
  (2020) absztraktjára épül („limited productivity”). A Tournier-féle 10 óra / 90 % reaktorban, előkészített PET-en
  mért eredmény (a feltételek részletei a fizetős cikkben vannak) – a lecke csak „reaktorban”-t mond.
- Az EN 13432 számai a szabvány Európai Bizottság-féle ismertetéséből valók (a szabvány fizetős); a „kb. 60 °C” a PLA
  hidrolízisére vonatkozik (ugyanez a jelentés), nem a szabvány előírása.
- A Plastics Europe ipari szövetség; a 2023-as termelési szám előzetes. Az OECD Global Plastics Outlook (2022)
  „9 % újrahasznosítva” adatát az oldal elérhetetlensége miatt nem ellenőriztük – kimaradt.
- A felezéses kocka gondolatkísérlet: a valódi aprózódás egyenetlen, a darabok szálak, filmek, szemcsék.
> tervjavítás: a brief 1. lépésének „log-csúszkája” helyett a TtTipp három gombja (kb. ezer / egymillió / egymilliárd);
  a felezés-csúszka a 3. lépésben log-tengelyű grafikont mozgat.
> tervjavítás: a brief „EN 13432: … ipari komposzt 50–60 °C” sora – az Európai Bizottság 2020-as jelentése a PLA
  hidrolíziséhez kb. 60 °C-ot, a laboratóriumi vizsgálatokhoz legalább 58 °C-ot ír; a lecke „kb. 60 °C”-ot mutat.
> tervjavítás: a brief Plastics Europe-sora „mechanikailag újrahasznosított fogyasztói hulladékból 8,7 %” – ez a
  termelés alapanyagának része, nem újrahasznosítási arány; a lecke ezt külön kimondja.
-->

<!-- Modell-egyszerűsítések és források:
- 1., 3., 9. lépés: egyforma kockák felezése (modell, „gondolatkísérlet” bélyeg); darabszám 8^n, felület 6 · 2^n cm²,
  él 1 cm / 2^n – a kód számolja, az L.checks() összeveti (10 felezés: 1 073 741 824 db, 6144 cm²; 1 cm / 10 µm = 1000,
  1000³ = 10⁹).
- 2. lépés: a sáv szélessége a négy részarány (99,9 %); a „13 millió tonnával több” = 413,8 − 400,4 (L.checks).
- 4. lépés: a nagyító szintjei vázlatosak (nem méretarányos alakok, a lépték viszont valódi: a léptékvonalzó a
  kamera szélességéből számol). A mérési ablak (0,3–5 mm) a NOAA-módszeré; más módszerek (pl. finomabb szűrők,
  spektroszkópia) kisebb részecskéket is mérnek – a WHO szerint a 10 µm alatti részecskékre kell szabványos módszer.
- 5., 7. lépés: a PET-lánc golyó–pálcika rajza síkba terített, közelítő geometriával (kötéshossz 1,2–1,5 Å, 120°-os
  szögek), két ismétlődő egységgel; a hidrolízis valódi atommérleggel (minden vágás egy H₂O), az enzimet egy olló
  jelképezi (az enzim szerkezete nincs a rajzon). A sorrend: az 1. enzim a láncot vágja (köztes termék: MHET), a 2. a
  köztes terméket – a Yoshida-absztrakt szerint.
- 6. lépés: a „követelmény” sáv a szabvány küszöbe, nem mért görbe; a tengervizes eredmények mért adatok (Bagheri 2017),
  a görbék a végértékek közti egyenes vonalak (vázlat).
- 8. lépés: minőségi ábra, számok nélkül.
-->

<!-- licenc: a lecke nem tartalmaz átvett idősort vagy ábrát; minden rajz saját, a fenti források számaiból. A Plastics
     Europe-, NOAA-, EFSA-, WHO-, EEA-, európai bizottsági és cikkadatok csak számként, hivatkozással szerepelnek
     (NOAA: amerikai kormányzati közkincs; Bagheri 2017: CC BY 4.0; EFSA 2016: CC BY-ND 4.0; WHO 2022: CC BY-NC-SA 3.0
     IGO; EEA: újrafelhasználás forrásmegjelöléssel). -->

<!-- Szakmai ellenőrzés: környezetkémikus, dátum: –, ajánlás verziója: – (még nincs lektorálva: az aprózódás modellje és
     a „felület nő, tömeg marad” megfogalmazás, az EN 13432 követelményeinek ismertetése és a „kb. 60 °C”, a
     tengervizes kísérlet (Bagheri 2017) összefoglalása, a PETáz/MHETáz szerepe és a hidrolízis-egyenlet, a nanoműanyag
     határa és a „nem tisztázott” egészségügyi állás, a génszerkesztett mikrobák tény/érték sorai) -->
