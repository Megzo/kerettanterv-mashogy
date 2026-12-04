# Miért él jégkori és sztyeppi növény is néhány kilométerre egymástól?
tantárgy: Biológia · évfolyam: 9–10. · témakör: 17. A Föld és a Kárpát-medence értékei

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/biologia-9-10/16-karpat-medence.md

  A helyek koordinátáit, a jégkor évszámait (ezer éve), a szukcesszió időtartamait és a vipera-program évszámait a
  lecke az animációban is használja (térképpontok, idősáv, csúszkák). A flórafoltok, a négy hatásirány nyilai és a
  tájmetszet sematikusak („vázlat” bélyeg) – a helyük a kódban van, javítani ott lehet, jelezni itt.
  A feliratokban a # jel helyére a lecke számot ír.
  Fajnevek: a hazai magyar név a vásznon és a panelen, a tudományos név ebben a fájlban, megjegyzésben.
-->

## Közös

### Feliratok
- vázlat: vázlat
- mai határok: mai határok
- honnan tudjuk: HONNAN TUDJUK?
- tippelj: TIPPELJ!
- tipped: a tipped: #
- térkép forrás: Térkép: Natural Earth (közkincs)
- éve: éve
- ezer: ezer
- ma: ma
- ezer éve: # ezer éve
- km: kb. # km
- táj Alföld: Alföld
- táj Kisalföld: Kisalföld
- táj Erdélyi-medence: Erdélyi-medence
- táj Kárpátok: Kárpátok
- táj Alpok: Alpok
- táj Dinári-hegység: Dinári-hegység
- táj Északi-középhegység: Északi-középhegység
- táj Dunántúl: Dunántúl
- tó Balaton: Balaton
- hely Kelemér: Kelemér, Mohos-tavak
- hely Tornai-karszt: Tornai-karszt
- hely Sirok: Sirok, Nyírjes-tó
- hely Szalafő: Szalafő, Fekete-tó
- hely Szőce: Szőce
- hely Hanság: Hanság
- hely Kunpeszér: Kunpeszér
- hely Ócsa: Ócsa–Inárcs
- faj harmatfű: kereklevelű harmatfű
- faj vértő: tornai vértő
- faj vipera: rákosi vipera
- faj póc: lápi póc
- faj árvalányhaj: árvalányhaj

### Adatok
<!-- forrás (az alábbi helyekre): a települések és tájak OpenStreetMap / Wikipédia szerinti helye, kerekítve
     (lekérdezve: 2026-12-04). A lelőhelyek: Czuppon B. és mtsai (2019): A kereklevelű harmatfű szaporodásbiológiai
     vizsgálata. Botanikai Közlemények 106(1) – „Magyarországon jelenleg az Északi-középhegység (Sirok, Kelemér) és az
     Őrség-Vendvidék (Szőce, Szakonyfalu, Szalafő) tőzegmohás lápjaiban fordul elő”; tornai vértő: fajmegőrzési terv
     (KvVM TvH, 2004) és élőhelyvédelmi irányelv 17. cikk szerinti jelentés (HU, 2019–2024) – a hazai állomány az
     Aggteleki NP-ben, a tornanádaskai Alsó-hegyen; rákosi vipera: fajmegőrzési terv (KvVM TvH, 2004), Kunpeszér:
     Rákosivipera-védelmi Központ; Ócsa–Inárcs: 2024-es szabadon engedés (welovebudapest.com, 2025. 02. 09., Halpern
     Bálint interjú); lápi póc: Hanság (Sallai és Ambrus, Pisces Hungarici 2021: 2017–18-as felmérés), Ócsa (Ócsai
     Tájvédelmi Körzet). -->
- koord Kelemér: 48,35° É, 20,42° K
- koord Tornai-karszt: 48,55° É, 20,75° K
- koord Sirok: 47,95° É, 20,21° K
- koord Szalafő: 46,87° É, 16,33° K
- koord Szőce: 46,90° É, 16,57° K
- koord Hanság: 47,68° É, 17,20° K
- koord Kunpeszér: 47,06° É, 19,27° K
- koord Ócsa: 47,28° É, 19,28° K

## 1. Tippelj előbb!
Kelemér tőzegmohás lápján él a húsevő **kereklevelű harmatfű**, Észak-Európa hideg lápjainak növénye. Alig {Kelemér–Torna távolság}-re, a Tornai-karszt napsütötte lejtőin **sztyeppi** füvek nőnek, mint Kelet-Európa pusztáin. ==Hogyan él ilyen közel egy „északi” és egy „keleti” növény?==

> megjegyzés: Szavaztasd meg az osztályt! A választ a 3. lépés adja.

### Feliratok
- kérdés 1: Egy „északi” és egy „keleti” növény, # km-re
- tipp A: A szél hozta ide a magjukat.
- tipp B: Mindig is itt éltek, ilyen volt itt minden.
- tipp C: Más korban jöttek, és megmaradtak.
- láp kártya: Kelemér, Mohos-tavak: tőzegmohás láp
- láp sor: hűvös, savanyú, vizes – mint északon
- sztyepp kártya: Tornai-karszt, déli sziklás lejtő
- sztyepp sor: forró, száraz nyár – mint a sztyeppen
- tipp kérdés: Mi a magyarázat? Válassz a panelen!

### Adatok
- Kelemér–Torna távolság: kb. 33 km
<!-- Levezetett szám (2026-12-04, gömbi távolság a fenti két koordinátából, R = 6371 km): 33,0 km → „kb. 33 km”.
     Az L.checks() a koordinátákból újraszámolja. A cím „néhány kilométer”-e általános: egy hegy északi és déli
     oldala, egy töbör alja és pereme ennél sokkal közelebb lehet egymáshoz (5. lépés). -->
<!-- Fajnevek: kereklevelű harmatfű – Drosera rotundifolia; árvalányhaj – Stipa spp. (a tornai sztyepplejtő
     társulása: Campanulo divergentiformis-Festucetum pallentis, árvalányhajas – stipetosum – változat; fajmegőrzési
     terv, 2004). -->

## 2. Négy irányból
A Kárpát-medence **találkozási pont**. Keletről a **kontinentális sztyepp**, délről a **szubmediterrán**, nyugatról az **atlanti–közép-európai**, északról a **kárpáti hegyvidéki** élővilág nyúlik be. ==Ezért él itt egymás közelében annyiféle életközösség.== De mikor érkeztek, és miért éppen oda, ahol ma élnek? Menjünk vissza a jégkorszakba!

> megjegyzés: A nyilak hatásirányok, nem útvonalak. A biomokat a 7–8. évfolyam 5. leckéje mutatja.

### Feliratok
- kérdés 2: Négy irányból érkező élővilág
- irány kelet: kontinentális sztyepp
- irány kelet sor: pl. árvalányhajak
- irány dél: szubmediterrán
- irány dél sor: pl. molyhos tölgy
- irány nyugat: atlanti–közép-európai
- irány nyugat sor: pl. bükkösök
- irány észak: kárpáti hegyvidéki
- irány észak sor: pl. lucfenyő
- találkozás: a medence: találkozási pont
<!-- Fajnevek: molyhos tölgy – Quercus pubescens; bükk – Fagus sylvatica; lucfenyő – Picea abies (a Kárpátokban
     őshonos; Magyarországon csak kis, vitatott őshonosságú állományai vannak – a nyíl a Kárpátok felől jön). -->

## 3. Jégkorszak és reliktumok
Tévhit: „a jégkorszakban itt semmi sem élt”. Az utolsó eljegesedés csúcsán ({utolsó eljegesedési maximum}) jég csak a magas hegyeket fedte; a medencében hideg sztyepp és tajgaerdő-foltok éltek. ==Melegedéskor a hidegkedvelők a hegyekbe és a hideg lápokba szorultak:== ők a **jégkori reliktumok** (maradványfajok). Húzd az időcsúszkát!

### Feliratok
- kérdés 3: Hogyan vándorolt a növényzet az elmúlt 30 ezer évben?
- idő csúszka: idő (ezer éve)
- most: # ezer éve
- most ma: ma
- réteg hideg: hidegkedvelő (hideg sztyepp, tajga)
- réteg erdő: melegkedvelő lomberdő
- réteg sztyepp: meleg sztyepp
- jégkor csúcsa: az utolsó eljegesedés csúcsa
- jégkor vége: a jégkorszak vége
- reliktumok: jégkori reliktumok
- jég: jég
- honnan 3 a: Pollen és faszén a lápok,
- honnan 3 b: tavak üledékében, rétegenként.
- honnan 3 c: A réteg korát radiokarbonnal mérik.
- fúrómag: fúrómag
- mélyebb régebbi: mélyebben = régebbi

### Adatok
- utolsó eljegesedési maximum: 26,5–19 ezer éve
- jégkorszak vége: 11 700 éve
- idősáv kezdete: 30 ezer éve
<!-- forrás: P. U. Clark és mtsai (2009): The Last Glacial Maximum. Science 325: 710–714 – „Nearly all ice sheets
     were at their LGM positions from 26.5 ka to 19 to 20 ka” (lekérdezve: 2026-12-04). A terv „kb. 26–19 ezer éve”
     értékét a forrás szerint 26,5–19 ezer évre pontosítottuk.
     A jégkorszak (pleisztocén) vége = a holocén kezdete: 11 700 éve (Nemzetközi Rétegtani Bizottság, ICS, a GSSP a
     grönlandi NGRIP-jégmagban; Walker és mtsai 2009).
     A medence a jégkor csúcsán: hideg, száraz löszsztyepp és tajgaerdő-foltok (erdei fenyő, vörösfenyő, nyír) –
     K. J. Willis, E. Rudner, P. Sümegi (2000): The full-glacial forests of central and southeastern Europe.
     Quaternary Research 53: 203–213. A gleccserek csak a magas hegyeken (Tátra, Déli-Kárpátok, Alpok) voltak. -->

## 4. Csak itt él: bennszülött fajok
A **bennszülött (endemikus)** faj csak egy kis területen él a Földön: elszigetelt élőhelyen, hosszú idő alatt alakul ki. A tornai vértő csak a Gömör–Tornai-karszton nő. ==Tévhit: endemikus = ritka. Az endemikus „csak itt” él, a ritka „kevés”.== A harmatfű itthon ritka, mégsem endemikus.

> megjegyzés: A lápi póc nem jégkori maradvány: egy ősi halcsalád utolsó európai faja.

### Feliratok
- kérdés 4: Bennszülött vagy maradvány?
- jel endemikus: BENNSZÜLÖTT
- jel reliktum: RELIKTUM
- jel nem endemikus: nem bennszülött
- vértő sor 1: csak a Gömör–Tornai-karszton
- vértő sor 2: itthon # tő, # ha-on
- vértő sor 3: fokozottan védett
- vipera sor 1: a Kárpát-medence alfaja
- vipera sor 2: kevesebb mint # példány
- vipera sor 3: Hanság, Kiskunság
- póc sor 1: a Duna-medence hala
- póc sor 2: ősi halcsalád utolsó európai faja
- póc sor 3: rokonai Észak-Amerikában élnek
- harmatfű sor 1: jégkori reliktum
- harmatfű sor 2: északon gyakori, itthon ritka
- harmatfű sor 3: néhány tőzegmohás lápban
- kattints 4: Kattints egy kártyára: hol él?

### Adatok
- tornai vértő hazai állománya: 6550–7000 tő (2024)
- tornai vértő hazai élőhelye: 65 ha
- rákosi vipera hazai állománya: 500 példány (2004)
<!-- forrás: tornai vértő – „A tornai vértő (Onosma tornense) észak-kárpáti bennszülött növényfajunk, teljes
     világállománya a Gömör-Tornai karszt szlovák oldalán három ponton, hazánkban egy helyen … fordul elő”;
     „magyarországi állománya 65 hektáron terül el”; „fokozottan védett” (Fajmegőrzési terv, KvVM Természetvédelmi
     Hivatal, 2004). Állomány: 6550–7000 egyed (Natura 2000 17. cikk szerinti jelentés, HU, 2019–2024, 6.2 pont;
     termeszetvedelem.hu, lekérdezve: 2026-12-04). Egyes szerzők az Onosma viride szinonimájának tekintik
     (Mártonfi, Kolarčik, Somlyay 2014) – a hazai szakirodalom tornai vértőnek nevezi.
     Rákosi vipera – Vipera ursinii rakosiensis Méhely, 1893, a Vipera ursinii fajcsoport síkvidéki alfaja; egykor a
     Bécsi-medencétől Erdélyig élt, ma csak a Hanságban és a Kiskunságban; „A teljes hazai populáció 500 példány alatt
     valószínűsíthető” (Fajmegőrzési terv, 2004). Újabb, nyilvános összesített becslést nem találtunk.
     Lápi póc – Umbra krameri: „A lápi pócra bátran tekinthetünk a Duna medencéjének endemikus halfajaként”; a család
     (Umbridae) „ősi eredetű, reliktumnak számító”, a lápi póc „az itt kialakult reliktum” (Sallai Z., Müller Z.:
     A lápi póc, real.mtak.hu/16642). Fokozottan védett; legközelebbi rokonai Észak-Amerikában élnek.
     Kereklevelű harmatfű – Drosera rotundifolia: „A faj a hazai flórában védett jégkorszaki reliktum” (Czuppon és
     mtsai 2019, Botanikai Közlemények 106(1)); Észak-Európában és Észak-Amerikában a tőzeglápok gyakori növénye. -->

## 5. Élőhely-mozaik
Ártértől a hegytetőig sokféle **életközösség** sorakozik. A talaj, a víz és a lejtő iránya dönti el, mi hol él: ==egy hegy hűvös északi és forró déli oldala is más világ==. A hideg lápokban a jégkor maradványai, a déli lejtőkön és a homokon a sztyepp fajai élnek. Kattints egy élőhelyre: ki él ott, és mi veszélyezteti?

### Feliratok
- kérdés 5: Az Alföldtől a hegytetőig
- é ártéri erdő: ártéri erdő
- é nádas: nádas
- é láprét: láprét
- é szikes: szikes
- é homoki gyep: homoki gyep
- é löszgyep: löszgyep
- é sziklagyep: sziklagyep
- é kaszálórét: hegyi kaszálórét
- folyó: folyó
- északi oldal: hűvös északi oldal
- déli oldal: forró déli oldal
- faj ártéri erdő: fehér fűz, fekete nyár
- faj nádas: nád, nagy kócsag
- faj láprét: szibériai nőszirom
- faj szikes: sziki őszirózsa
- faj homoki gyep: homoki árvalányhaj
- faj löszgyep: tátorján
- faj sziklagyep: tornai vértő, árvalányhaj
- faj kaszálórét: agárkosbor és más orchideák
- veszély ártéri erdő: nemesnyár-ültetvény, gyalogakác
- veszély nádas: lecsapolás
- veszély láprét: lecsapolás, cserjésedés
- veszély szikes: beszántás, lecsapolás
- veszély homoki gyep: beerdősítés, selyemkóró
- veszély löszgyep: beszántás
- veszély sziklagyep: bálványfa, cserjésedés
- veszély kaszálórét: felhagyás → becserjésedés
- jellemző: jellemző:
- veszély: veszély:
- kattints 5: Kattints egy élőhelyre!
<!-- Fajnevek: fehér fűz – Salix alba; fekete nyár – Populus nigra; nád – Phragmites australis; nagy kócsag – Ardea
     alba; szibériai nőszirom – Iris sibirica; sziki őszirózsa – Tripolium pannonicum; homoki árvalányhaj – Stipa
     borysthenica; tátorján – Crambe tataria; tornai vértő – Onosma tornense; agárkosbor – Anacamptis morio.
     Inváziós fajok: gyalogakác – Amorpha fruticosa; selyemkóró – Asclepias syriaca; bálványfa – Ailanthus altissima.
     A tájmetszet sorrendje vázlat: a valóságban a mozaik nem egy vonalon sorakozik. -->

## 6. Ha magára hagyjuk: szukcesszió
==Mi lesz a rétből {tipp évek} alatt kaszálás nélkül?== Tippelj, majd húzd a csúszkát! Magától {bokrosodás ideje} alatt cserjés, {beerdősülés ideje} alatt erdő lesz: ez a **szukcesszió**, az életközösség lassú, egyirányú változása. Ezért **kezelik**: kaszálják, legeltetik.

> megjegyzés: Az 5–6. tt 11. leckéje is mutatja.

### Feliratok
- kérdés 6: Mi lesz a rétből kaszálás nélkül?
- év csúszka: eltelt idő (év)
- gomb magára: Magára hagyjuk
- gomb kaszálás: Évente kaszálják
- év: # év
- tengely év: eltelt idő (év)
- tengely borítás: borítás (%)
- görbe gyep: gyep
- görbe cserje: cserje
- görbe fa: fa
- sáv bokrosodás: cserjésedik
- sáv beerdősülés: beerdősül
- állapot: # év után: gyep # %, cserje # %, fa # %
- kaszálás jel: kaszálás minden nyáron
- modell 6: modell

### Adatok
<!-- forrás (az alábbiakra): becslés – azonos a Természettudomány 5–6. 11. leckéjének (ret-szanto) értékeivel (a
     felhagyott hazai gyepek beerdősülése termőhelyfüggő: nedvesebb, tápanyagdúsabb helyen gyorsabb, a száraz homokon
     lassabb, a szikeseken alig). A görbék logisztikus modellből jönnek (lásd a végén); „modell” bélyeg. -->
- tipp évek: 50 év
- bokrosodás ideje: kb. 5–15 év
- beerdősülés ideje: kb. 30–60 év

## 7. Mi fenyegeti?
Az élőhelyek nagy része eltűnt vagy átalakult: **beszántás**, **lecsapolás**, **beerdősítés**, **inváziós fajok** (lásd a 17. leckét) és a felhagyott gyepek **cserjésedése**. A hazai lápok kb. {eltűnt lápok aránya}-a a 19–20. században tűnt el. ==Kattints egy veszélyre: melyik élőhelyet érinti?==

### Feliratok
- kérdés 7: Mi fenyegeti a mozaikot?
- gomb beszántás: Beszántás
- gomb lecsapolás: Lecsapolás
- gomb beerdősítés: Beerdősítés
- gomb inváziós: Inváziós fajok
- gomb cserjésedés: Cserjésedés
- tény beszántás: A gyepek feltörése vitte el a rákosi vipera élőhelyeinek nagy részét.
- tény lecsapolás: A hazai lápok kb. #-a eltűnt a 19–20. században.
- tény beerdősítés: Fenyő- és akácültetvény homokon: eltűnik a nyílt gyep.
- tény inváziós: Bálványfa a tornai vértő élőhelyén: kb. # ha-on, # borítással.
- tény cserjésedés: Kaszálás, legeltetés nélkül a rét bokros lesz (6. lépés).
- érintett: érintett élőhely:

### Adatok
- eltűnt lápok aránya: 97 %
- bálványfás terület: kb. 100 ha
- bálványfa borítása: 30 %
<!-- forrás: lápok – „A magyarországi lápok mintegy 97%-a esett áldozatul a 19. és 20. század során az árvízi
     védekezést szolgáló nagy lecsapolásoknak és folyamszabályozásoknak” (Czuppon és mtsai 2019, Sulyok és Ilonczai
     2002 nyomán). Bálványfa: „közel 100 hektáros területen átlag 30%-os borítással van jelen” (tornai vértő
     fajmegőrzési terve, 2004 – azóta irtják, a mai érték kisebb lehet). Vipera: „A gyep feltörések, a meggondolatlan
     erdősítési programok, a lecsapolások … mind hozzájárultak a kritikus szintű egyedszám csökkenéshez”
     (rákosi vipera fajmegőrzési terve, 2004). -->

## 8. Fajmegőrzés: a rákosi vipera
A rákosi viperából kevesebb mint {rákosi vipera hazai állománya} maradt. ==Megmentése: előbb az élőhely, aztán a tenyésztés.== Kunpeszéren {védelmi központ alapítása} óta tenyésztik; {szabadon engedés éve}-ben Ócsa és Inárcs között, helyreállított gyepen engedtek szabadon fiatalokat. Ilyen munkát mind a {nemzeti parkok száma} nemzeti park végez.

> megjegyzés: A nemzeti parkokat a 7–8. évfolyam 8. leckéje mutatja.

### Feliratok
- kérdés 8: Egy faj megmentése lépésről lépésre
- lánc 1: élőhely
- lánc 1 sor: szántóból újra gyep
- lánc 2: tenyésztés
- lánc 2 sor: Rákosivipera-védelmi Központ
- lánc 3: szabadon engedés
- lánc 3 sor: helyreállított gyepre
- lánc 4: megfigyelés
- lánc 4 sor: él-e, szaporodik-e?
- év jel: # óta
- év jel 2: #
- vipera hely: ma itt él
- központ hely: Kiskunság: tenyésztés
- új hely: szabadon engedés
- gomb lánc 1: Élőhely
- gomb lánc 2: Tenyésztés
- gomb lánc 3: Szabadon engedés
- gomb lánc 4: Megfigyelés
- np sor: # nemzeti park kezeli a legértékesebb területeket

### Adatok
- védelmi központ alapítása: 2004
- szabadon engedés éve: 2024
- nemzeti parkok száma: 10
<!-- forrás: a Rákosivipera-védelmi Központ 2004-ben készült el egy LIFE-Nature program részeként a Kiskunsági
     Nemzeti Park területén, Kunpeszér mellett (rákosi vipera fajmegőrzési terve, 2004, 8. fejezet; Halpern B.:
     Rakosivipera-LIFE előadás, termeszetvedelem.hu). Szabadon engedés: „2024-ben Ócsa és Inárcs között rákosi
     viperákat engedtek szabadon”; a terület gyepesítése egy helyi gazdálkodóval és a Duna–Ipoly NP-vel közösen
     (welovebudapest.com, 2025. 02. 09., lekérdezve: 2026-12-04). A szabadon engedett példányok számát a lecke nem
     közli (nem találtunk ellenőrizhető összesítést). Nemzeti parkok: 10 (KSH, 2024; azonos a 7–8/08-cal). -->

## 9. Összefoglalás
A Kárpát-medence **találkozási pont**: négy irányból kap élővilágot. A jégkor után a hidegkedvelők a hegyekbe és a lápokba szorultak – ezért él egy **jégkori reliktum** egy **sztyeppi** faj közelében. Az élőhelyek mozaikját sok helyen ==csak a kezelés tartja meg==: magára hagyva beerdősül, beszántva eltűnik.

### Feliratok
- kérdés 9: Összefoglalás
- ö1: Találkozási pont
- ö1 x: Sztyepp keletről, szubmediterrán délről, atlanti nyugatról, hegyvidéki északról.
- ö2: Jégkori reliktum
- ö2 x: Melegedéskor a hidegkedvelők a hegyekbe és a hideg lápokba szorultak.
- ö3: Bennszülött ≠ ritka
- ö3 x: Bennszülött: csak itt él (tornai vértő). Ritka: kevés van belőle.
- ö4: Élőhely-mozaik
- ö4 x: Láp, szikes, homoki és löszgyep, sziklagyep, kaszálórét – egymás mellett.
- ö5: Szukcesszió
- ö5 x: Kaszálás nélkül a rét évtizedek alatt cserjés, majd erdő lesz.
- ö6: Kezelés és fajmegőrzés
- ö6 x: Kaszálás, legeltetés, visszatelepítés – ezt végzik a nemzeti parkok.

<!-- Vitatott / bizonytalan pontok:
- Cím: „néhány kilométerre” – a leckében bemutatott valódi pár (Kelemér, Mohos-tavak – Tornai-karszt) kb. 33 km-re
  van egymástól (az 1. lépés ezt írja). A cím az általános jelenségre utal (északi–déli lejtő, töbör alja–pereme,
  ahol a távolság valóban csak néhány km vagy kevesebb). A lektor döntse el, maradjon-e így.
- A négy hatásirány (2. lépés) a hazai növényföldrajz szokásos felosztásának egyszerűsítése (flóraelemek:
  kontinentális/pontusi, szubmediterrán, atlanti(-mediterrán), közép-európai, alpesi-kárpáti …); a nyilak
  szemléltetők. A lucfenyő a Kárpátokban őshonos; magyarországi őshonossága vitatott – ezért a kárpáti nyíl példája.
- A hideg, meleg és sztyeppi flóra foltjai (3. lépés) vázlatok, nem rekonstrukciók; a klímagörbe sematikus (a
  késő glaciális hideg visszaesések – pl. a fiatal driász, 12 900–11 700 éve – nincsenek benne). A melegkedvelő
  lomberdő-foltok déli „menedékei” vázlatosak.
- A tájmetszet (5. lépés) fajai jellemző példák, nem teljes listák; a lektor egyeztesse a tankönyvvel.
- A rákosi vipera „500 példány alatt” becslése 2004-es (fajmegőrzési terv); azóta a tenyésztés és a visszatelepítés
  növelte a vadon élő állományt, de ellenőrizhető összesített számot nem találtunk.
- A tornai vértőt egyes szerzők az Onosma viride szinonimájának tartják (2014) – ez a „bennszülött” státuszt is
  érintheti; a hazai szakirodalom és a jogszabály tornai vértőként, bennszülöttként kezeli.
- A lápi pócot a terv jégkori reliktumként említette; a forrás (Sallai és Müller) szerint ősi (harmadidőszaki
  eredetű) család reliktuma és a Duna-medence bennszülöttje – a lecke így mutatja be, és jégkori reliktumként csak
  a kereklevelű harmatfüvet hozza.
-->

<!-- Modell-egyszerűsítések és források:
- 1. lépés: a távolság a két koordinátából, gömbi képlettel (TortProj.dist); a növényrajzok sematikusak.
- 3. lépés: a „melegség” sematikus görbéje: 19 ezer évig hideg (a jégkor csúcsa), 19–11,7 ezer év között a
  melegedés nagy része, 11,7 és 8 ezer év között a maradék; a foltok sugara ebből számolt, minden folt saját
  küszöbbel. A hidegkedvelő foltok a hegyekben (Tátra, Kárpátok, Alpok) és a valódi hideg lápokban (Kelemér, Sirok,
  Szalafő, Szőce – a harmatfű mai lelőhelyei) megmaradnak. Az idősáv évszámai (26,5–19 ezer, 11 700 év) az adatokból
  jönnek; az L.checks() összeveti a kiírt évszámot, a csúszkát, az idősáv jelét és a térkép állapotát.
- 6. lépés: logisztikus modell. Cserjék lehetséges borítása S(t) = 1 / (1 + e^−(t − 10)/2,5), a felezőidő a
  „bokrosodás ideje” tartomány közepe (10 év); fák borítása F(t) = 1 / (1 + e^−(t − 45)/6), a felezőidő a
  „beerdősülés ideje” közepe (45 év); a cserje az árnyékban visszaszorul: C = 0,9 · S · (1 − F); gyep = 1 − C − F.
  50 év után: fa kb. 70 %, cserje kb. 27 %, gyep kb. 3 %. Évente kaszálva a fás szárúak nem nőnek fel (gyep 100 %).
  A valóságban a termőhely (víz, talaj, magforrás) sokat számít.
- 7–8. lépés: a tájmetszet és a program lépései sematikusak; a számok forrással (fent).
- Térkép: Natural Earth 1:10m (közkincs, „Made with Natural Earth”), mai országhatárok halványan.
-->
