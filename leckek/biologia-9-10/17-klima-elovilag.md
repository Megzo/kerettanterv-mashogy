# Ha korábban jön a tavasz, miért éhezhetnek a cinegefiókák?
tantárgy: Biológia · évfolyam: 9–10. · témakör: 18. Ember és bioszféra – fenntarthatóság

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/biologia-9-10/17-klima-elovilag.md

  A fenológiai modell paramétereit (hőmérsékletgörbe, hőösszeg, nappalhossz-küszöb, a görbék szélessége, a
  fiókaszám), az elterjedés-eltolódás ütemét, a terjedési sebességeket, a forgatókönyvek melegedési
  tartományait és az IPCC kihalási kockázati tartományait a lecke az animációban is használja (görbék,
  átfedés, fiókaoszlop, hegyoldal, szélességi tengely, előrejelzési sáv, sávdiagram). A levezetett számokat
  (átfedés, fiókaszám, napokban mért csúszás, km és m) a lecke számolja, és az L.checks() ellenőrzi.
  A feliratokban a # jel helyére a lecke számot ír.
-->

## Közös

### Feliratok
- modell bélyeg: modell
- kitalált bélyeg: kitalált adat
- előrejelzés bélyeg: előrejelzés
- vitatott bélyeg: vitatott
- vázlat bélyeg: vázlat · nem méretarányos
- tévhit címke: TÉVHIT
- valójában címke: VALÓJÁBAN
- honnan cím: Honnan tudjuk?
- hónap 3: márc.
- hónap 4: ápr.
- hónap 5: máj.
- hónap 6: jún.
- hónap 7: júl.
- görbe hernyó: hernyók tömege
- görbe fióka: a fiókák táplálékigénye
- felmelegedés csúszka: a tavasz melegedése
- melegebb: +# °C
- régi tavasz: régi tavasz (0 °C)
- tipp gombok: Válassz a panel gombjaival!

### Adatok
- fenológiai modell szélessége: 52°
- évi középhőmérséklet: 10 °C
- hőmérséklet évi ingása: 8 °C
- leghidegebb nap: 15
- hőösszeg alapja: 5 °C
- hőösszeg kezdőnapja: 91
- hernyócsúcs hőösszege: 353 °C·nap
- tojásrakás nappalhossz-küszöbe: 14,5 óra
- tojásrakás hőmérséklet-érzékenysége: 1,5 nap/°C
- tojásrakástól a táplálékigény csúcsáig: 30 nap
- hernyócsúcs szélessége: 6 nap
- táplálékigény szélessége: 5 nap
- kirepülő fióka teljes átfedésnél: 8
- kirepülő fióka átfedés nélkül: 2
- melegedés a lejátszás végén: 2 °C
<!-- kitalált példa: a fenológiai modell minden paramétere szemléltető. A Visser és mtsai (1998) cikkben közölt
     pontos napértékeket (a hernyócsúcs és a tojásrakás eltolódása) nem tudtuk az eredeti szövegből ellenőrizni
     (2026-12-04), ezért a modell nem azokat használja. Ami valódi: a nappalhossz (csillagászati képlet, 52° É –
     a holland Hoge Veluwe szélessége, a légköri fénytörés −0,833°-os napmagasságával), és a viselkedés iránya:
     a hernyók (a tölgy rügyfakadása) a hőösszegre, a cinegék tojásrakása főleg a nappalhosszra és kevéssé a
     hőmérsékletre reagálnak. A hőmérsékletgörbe szinuszos (évi közép 10 °C, ingás ±8 °C, leghidegebb január 15.),
     egy holland erdőhöz hasonló, de kitalált. A „hőösszeg kezdőnapja” 91 = április 1. (nem szökőév), a
     „leghidegebb nap” 15 = január 15. A hernyócsúcs akkor jön, amikor a napi középhőmérséklet 5 °C fölötti
     részének összege április 1-jétől eléri a 353 °C·napot (a 0 °C-os tavaszban így május 25.). Tojásrakás: a
     nappalhossz eléri a 14,5 órát (52° É-on április 25.), melegedéskor 1,5 nap/°C-kal korábban; a fiókák táplálékigénye
     ezután 30 nappal tetőzik (kb. 9 tojás 9 nap alatt + kb. 12 nap kotlás + a kikelés utáni kb. 9. nap). -->

## 1. Tippelj: ki mozdul gyorsabban?
Egy lomberdőben a **széncinege** fiókáit főleg hernyókkal eteti. A hernyók csak néhány hétig bőségesek – ezt a csúcsot kell elkapni. Most melegebb lesz a tavasz. ==Melyik kerül előbbre: a hernyók csúcsa vagy a cinegék tojásrakása?== Tippelj a panel gombjaival!

> megjegyzés: Szavaztasd meg az osztályt, mielőtt valaki gombot nyom!

### Feliratok
- kérdés 1: Melegebb tavasz – ki mozdul gyorsabban?
- hernyó név: hernyók (pl. kis téliaraszoló)
- cinege név: széncinege és fiókái
- tipp kérés: Melegebb tavaszon melyik kerül előbbre?
- tipp gomb hernyó: A hernyók csúcsa
- tipp gomb cinege: A tojásrakás
- tipp gomb egyforma: Egyformán
- válasz hernyó: Jó tipp: a hernyók csúcsa mozdul többet.
- válasz cinege: Nem: a tojásrakás alig mozdul.
- válasz egyforma: Nem: a hernyók csúcsa jóval többet mozdul.
- válasz közös: A modellben +# °C-nál a hernyócsúcs # nappal, a fiókák igénye csak # nappal kerül előbbre. Miért? Lépj tovább!

## 2. A tavasz két órája
A tavaszi időzítés tudománya a **fenológia**: mikor fakad a rügy, mikor rak tojást a madár. Két jel számít. A **nappalhossz** évről évre ugyanaz. A hőmérséklet változik: a rügyek és a hernyók a felgyűlt meleg, a **hőösszeg** szerint fejlődnek. ==A cinege főleg a nappalhosszt figyeli.== Húzd a csúszkát!

### Feliratok
- kérdés 2: A tavasz két órája: fény és meleg
- nappalhossz tengely: nappalhossz (óra)
- hőmérséklet tengely: napi középhőmérséklet (°C)
- nappalhossz görbe: nappalhossz (52° É)
- nappalhossz küszöb: # óra: jöhet a tojásrakás
- tojásrakás: tojásrakás: #
- hőösszeg: hőösszeg (# °C fölött, ápr. 1-jétől)
- hernyócsúcs: hernyócsúcs: #
- nappalhossz nem változik: a nappalhossz nem változik
- eltolódás cím: a régi tavaszhoz képest
- eltolódás hernyó: hernyócsúcs: # nappal korábban
- eltolódás tojás: tojásrakás: # nappal korábban
- hőösszeg magyarázat: minden nap hozzáadja, amennyivel melegebb # °C-nál

## 3. Elcsúszik a két csúcs
A két görbe: a hernyók tömege és a fiókák táplálékigénye. Ahol fedik egymást, ott jut elég eleség. Melegedéskor a hernyócsúcs gyorsabban vándorol előre, az **átfedés** (a közös terület) csökken, kevesebb fióka repül ki. ==Nem a meleg árt, hanem az elcsúszás.== Húzd a csúszkát!

> megjegyzés: Azóta a holland cinegék részben utolérték a hernyókat: tojásrakásuk is korábbra került.

### Feliratok
- kérdés 3: Elcsúszik a két csúcs
- átfedés: átfedés: # %
- fióka oszlop: kirepülő fióka fészkenként
- fióka érték: # fióka
- napok különbsége: a csúcsok távolsága: # nap
- honnan szöveg 3: Visser és társai (#) egy holland erdőben 23 évig (#) mérték a cinegék költését. A tavasz vége melegedett, a növények és a hernyók korábban fejlődtek, a tojásrakás nem lett korábbi – a korán költők előnye nőtt.
- tévhit 3: A melegedés a fajoknak csak kellemesebb.
- valójában 3: A hernyó és a cinege másképp reagál: az időzítésük szétcsúszik, és a fiókák épp akkor kapnak kevesebbet, amikor a legtöbb kell.
### Adatok
- Visser-cikk éve: 1998
- Visser-adatsor évei: 1973–1995
<!-- forrás: Visser, M. E., van Noordwijk, A. J., Tinbergen, J. M., Lessells, C. M. (1998): Warmer springs lead to
     mistimed reproduction in great tits (Parus major). Proc. R. Soc. B 265: 1867–1870, doi:10.1098/rspb.1998.0514
     (a kivonat ellenőrizve 2026-12-04: a tojásrakás 23 év alatt nem lett korábbi, a korai tojásrakás előnye nőtt;
     a növényzet fenológiája a tavaszi hőmérséklettel korábbra került). Az 1973–1995 évek másodlagos forrásból
     (Visser & Lambrechts, IOC-szimpózium; későbbi összefoglalók) – a 23 év egyezik. A megjegyzés forrása:
     Visser, M. E. és mtsai (2021): a cinegék tojásrakása később szintén korábbra került, az elcsúszás csökkent.
     „Kis téliaraszoló” (Operophtera brumata): a Hoge Veluwe-i vizsgálat fő hernyóféléje. -->

## 4. Tippelj: hány kilométer egy évtized?
Nemcsak az időzítés mozdul, hanem az **elterjedés** is. A 7–8.-ban láttad: hegyre fel olyan, mint a sark felé. Most maguk az övek vándorolnak: északra és a hegyen felfelé. ==Mennyit húzódnak a fajok évtizedenként?== Tippelj a gombokkal, aztán figyeld a hegyet: a csúcson „elfogy a hegy”.

### Feliratok
- kérdés 4: Vándorló övek: északra és felfelé
- magasság tengely: magasság (m)
- öv lomb: lomberdő
- öv tű: tűlevelű erdő
- öv rét: havasi rét
- hegycsúcs: csúcs: # m
- rét terület: a havasi rét területe: # %
- szélesség tengely: földrajzi szélesség
- elterjedés sáv: egy faj elterjedése
- Budapest: Budapest
- évtized csúszka: eltelt évtizedek
- évtized felirat: # évtized múlva
- északra: # km-rel északabbra
- feljebb: # m-rel feljebb
- tipp kérés 4: Évtizedenként mennyit húzódnak?
- tipp 4 kevés: 1 km
- tipp 4 jó: 17 km
- tipp 4 sok: 170 km
- válasz 4 kevés: Ennél gyorsabb: kb. # km évtizedenként.
- válasz 4 jó: Jó tipp: kb. # km évtizedenként.
- válasz 4 sok: Ennél lassabb: kb. # km évtizedenként.
- honnan szöveg 4: Chen és társai (#) ezernél több faj elterjedési adatait elemezték: a medián eltolódás évtizedenként # északra és # felfelé.
- ütem marad: ha az ütem nem változik
- vázlat hegy: vázlat · kúp alakú hegy
### Adatok
- elterjedés eltolódása északra: 16,9 km/évtized
- elterjedés eltolódása felfelé: 11,0 m/évtized
- Chen-cikk éve: 2011
- hegycsúcs magassága: 2400 m
- havasi rét alsó határa: 2100 m
- tűlevelű erdő alsó határa: 1300 m
- faj elterjedésének déli széle: 45,5°
- faj elterjedésének északi széle: 48,5°
- Budapest szélessége: 47,5°
- egy szélességi fok: 111 km
<!-- forrás: Chen, I.-C., Hill, J. K., Ohlemüller, R., Roy, D. B., Thomas, C. D. (2011): Rapid range shifts of species
     associated with high levels of climate warming. Science 333: 1024–1026, doi:10.1126/science.1206432 – a
     kivonat szerint a medián eltolódás 16,9 km/évtized a magasabb szélességek felé és 11,0 m/évtized felfelé
     (ellenőrizve 2026-12-04). Az egyetemi sajtóközlemény átlagot közöl (17,6 km és 12,2 m) – a lecke a cikk
     mediánját használja. A hegy (kúp alakú, 2400 m-es csúcs, az övhatárok) és a faj elterjedése (45,5–48,5° É)
     kitalált példa. A havasi rét területe kúpon a csúcs alatti magasságkülönbség négyzetével arányos. -->

## 5. Ki marad le?
A fajok nem egyformán gyorsak. A modellben a megfelelő klíma egyenletesen vándorol északra. Aki lassan terjed – sok növény, csiga –, lemarad, és elterjedése zsugorodik. A szántók, utak, városok **feldarabolják** az élőhelyet: a lassú faj nem jut át a hézagon. ==Az élőhely-folyosók segítenek.== Kapcsold be őket!

### Feliratok
- kérdés 5: Ki tart lépést a klímával?
- távolság tengely: távolság észak felé (km)
- klímaöv: a fajnak megfelelő klíma
- faj madár: madár
- faj lepke: lepke
- faj növény: erdei növény
- terjedés: # km/évtized
- megmaradt: megmaradt: # %
- élőhely: élőhely
- akadály: szántó, út, város
- folyosó: folyosó
- folyosó gomb: Folyosók be/ki
- folyosók be: folyosókkal
- folyosók ki: folyosók nélkül
- tévhit 5: Minden faj egyszerűen elköltözik.
- valójában 5: Csak az, amelyik elég gyors, és át is jut a tájon. A többi lemarad.
- honnan szöveg 5: Európában (#) a madárközösségek # km-t, a lepkék # km-t húzódtak északra – a hőmérséklet # km-rel, ill. # km-rel előttük jár.
### Adatok
- klímaöv vándorlása: 30 km/évtized
- madár terjedése: 50 km/évtized
- lepke terjedése: 20 km/évtized
- növény terjedése: 2 km/évtized
- madár átugrik: 50 km
- lepke átugrik: 10 km
- növény átugrik: 1 km
<!-- kitalált példa: a klímaöv sebessége, a terjedési sebességek, az átugorható hézagok és a táj (élőhelyfoltok
     0–180, 195–340, 370–520 és 540–800 km között) szemléltetők. A modell: a faj a klímaöv hátsó szélén kipusztul,
     elöl legfeljebb a saját terjedési sebességével halad, és nem jut át a nála szélesebb hézagon – kivéve, ha
     folyosó köti össze a foltokat. „Megmaradt” = a lakott élőhely hossza a kiinduló élőhely-hosszhoz képest. -->
- Devictor-vizsgálat évei: 1990–2008
- madárközösségek eltolódása: 37 km
- lepkeközösségek eltolódása: 114 km
- madarak lemaradása: 212 km
- lepkék lemaradása: 135 km
<!-- forrás: Devictor, V. és mtsai (2012): Differences in the climatic debts of birds and butterflies at a continental
     scale. Nature Climate Change 2: 121–124, doi:10.1038/nclimate1347 – 9490 madár- és 2130 lepkeközösség,
     1990–2008: 37 és 114 km-es eltolódás északra, a hőmérséklethez képest 212 és 135 km lemaradás (a kivonat
     szerint; ellenőrizve 2026-12-04). -->

## 6. Idegen fajok: melyik invazív?
Az ember által behozott faj **idegenhonos**. A legtöbbjük nem terjed el. **Invazív** az, amelyik gyorsan terjed, és kiszorítja a hazai fajokat. A hosszabb, melegebb évszak egyeseknek kedvez. Itthon ilyen a selyemkóró, az aranyvesszők, a parlagfű. ==Az akác vitatott: gazdasági érték és inváziós faj egyszerre.==

> megjegyzés: Beszéljétek meg: ki dönt egy hasznos, de terjedő fajról?

### Feliratok
- kérdés 6: Idegen fajok: melyik invazív?
- tölcsér 1: behurcolt faj
- tölcsér 2: a szabadban is megjelenik
- tölcsér 3: megtelepszik
- tölcsér 4: invazívvá válik
- ökölszabály: ökölszabály: lépésenként kb. 1 a 10-ből
- faj selyemkóró: selyemkóró
- faj aranyvessző: aranyvesszők
- faj parlagfű: parlagfű
- faj akác: akác
- selyemkóró leírás: gyepeket, parlagokat hódít el
- selyemkóró státusz: uniós inváziós lista, # óta
- aranyvessző leírás: ártéren, parlagon sűrű állomány
- aranyvessző státusz: nincs az uniós listán, itthon irtják
- parlagfű leírás: erősen allergén pollen
- parlagfű státusz: törvény írja elő az irtását (#)
- akác haszon: haszon: akácméz, tűzifa, faanyag
- akác kár: kár: homoki gyepekbe terjed, nitrogénnel dúsítja a talajt
- akác státusz: nincs az uniós listán
- mind amerikai: mind a négy Észak-Amerikából jött
- tévhit 6: Minden idegen faj invazív.
- valójában 6: A legtöbb behurcolt faj meg sem telepszik; csak kevés lesz invazív – azokra kell figyelni.
### Adatok
- ökölszabály aránya: 10 %
- selyemkóró uniós listára kerülése: 2017
- parlagfű-törvény éve: 2008
<!-- forrás: az uniós lista – az 1143/2014/EU rendelet alapján az (EU) 2016/1141 végrehajtási rendelet és
     módosításai; a selyemkóró (Asclepias syriaca) a 2017/1263 végrehajtási rendelettel került fel (2017). A magas és
     a kanadai aranyvessző (Solidago gigantea, S. canadensis), a parlagfű (Ambrosia artemisiifolia) és a fehér akác
     (Robinia pseudoacacia) a 2025-ös bővítés ((EU) 2025/1422) után sincs az uniós listán (ellenőrizve 2026-12-04).
     Parlagfű: 2008. évi XLVI. törvény (az élelmiszerláncról és hatósági felügyeletéről) 17. § (4): „a földhasználó
     köteles az adott év június 30. napjáig a parlagfű virágbimbójának kialakulását megakadályozni, és ezt követően
     ezt az állapotot a vegetációs időszak végéig folyamatosan fenntartani” (kormányhivatali határozatok idézete
     alapján, 2026-12-04). Hazai végrehajtás: 408/2016. (XII. 13.) Korm. rendelet. Az aranyvesszők elleni
     védekezés a természetvédelmi kezelés része (nemzeti parkok) – külön jogszabályi irtási kötelezettséget nem
     írunk. „Tízes szabály”: Williamson, M., Fitter, A. (1996): The varying success of invaders. Ecology 77:
     1661–1666 – durva ökölszabály, sok csoportnál (pl. gerincesek) nagyobb az arány. Az akác: pillangós növény,
     gyökérgümőiben nitrogénkötő baktériumok élnek. -->

## 7. Honnan tudjuk a jövőt? Modellek
A jövőt **klímamodellek** számolják: a fizika törvényeit futtatják gépen, sokszor, kissé eltérő beállítással. Az eredmény nem egy szám, hanem **előrejelzési sáv**. A **forgatókönyv** azt feltételezi, mennyit bocsátunk ki. ==A sáv szélessége a bizonytalanság; a forgatókönyvek távolsága a mi döntéseinken múlik.== Válts forgatókönyvet!

> megjegyzés: Hogyan melegít a CO₂? Fizika 7–8. – üvegházhatás.

### Feliratok
- kérdés 7: Honnan tudjuk a jövőt? Sok futás, sáv
- év tengely: év
- melegedés tengely: melegedés (°C, 1850–1900-hoz képest)
- forgatókönyv csúszka: forgatókönyv
- fk 0: alacsony kibocsátás
- fk 1: közepes kibocsátás
- fk 2: magas kibocsátás
- sáv felirat: a futások 90 %-a
- futások: # modellfutás
- vég kiírás: 2081–2100: # °C (# – # °C)
- ipcc cím: Nagyon nagy kihalási kockázat
- ipcc al: a vizsgált szárazföldi fajok aránya
- ipcc forrás: IPCC, #
- ipcc melegedés: # °C
- big data cím: „Big data”
- big data szöveg: A modelleket mérések ellenőrzik – köztük önkéntesek milliónyi megfigyelése: madárgyűrűzés, rügyfakadás, virágzás.
- modell sáv: szemléltető futások az IPCC-tartományokhoz igazítva
- tévhit 7: A modell csak jóslás, nem hihető.
- valójában 7: A modell fizikai törvényekkel számol, és a múlt méréseit is visszaadja; a bizonytalanságot a sáv mutatja.
### Adatok
- melegedés 2011–2020: 1,09 °C
- alacsony forgatókönyv 2081–2100: 1,8 °C
- alacsony forgatókönyv tartománya: 1,3–2,4 °C
- alacsony forgatókönyv 2041–2060: 1,7 °C
- közepes forgatókönyv 2081–2100: 2,7 °C
- közepes forgatókönyv tartománya: 2,1–3,5 °C
- közepes forgatókönyv 2041–2060: 2,0 °C
- magas forgatókönyv 2081–2100: 4,4 °C
- magas forgatókönyv tartománya: 3,3–5,7 °C
- magas forgatókönyv 2041–2060: 2,4 °C
<!-- forrás: IPCC AR6 WGI SPM (2021), B.1.1 és SPM.1 táblázat: legjobb becslés és nagyon valószínű (5–95 %)
     tartomány az 1850–1900-as átlaghoz képest; alacsony = SSP1-2.6, közepes = SSP2-4.5, magas = SSP5-8.5;
     2011–2020: 1,09 °C (A.1.2). A lecke saját, kitalált „modellfutásai” ezekhez a számokhoz igazított görbék
     (szorzó a 2020 utáni növekményre, lognormális szórással, + évről évre zaj, hash-elt seedekből) – NEM
     klímamodell. A kiírt 2081–2100-as átlagot és sávot a lecke a futásokból számolja, az L.checks a fenti
     tartományokkal veti össze (±0,25 °C). -->
- futások száma: 40
- IPCC-jelentés éve: 2022
- kihalási kockázat 1,5 °C-nál: 3–14 %
- kihalási kockázat 2 °C-nál: 3–18 %
- kihalási kockázat 3 °C-nál: 3–29 %
- kihalási kockázat 4 °C-nál: 3–39 %
- kihalási kockázat 5 °C-nál: 3–48 %
<!-- forrás: IPCC AR6 WGII SPM (2022), B.4.1: „In terrestrial ecosystems, 3 to 14% of the many thousands of species
     assessed will likely face a very high risk of extinction at global warming levels of 1.5°C, increasing up to
     3 to 18% at 2°C, 3 to 29% at 3°C, 3 to 39% at 4°C, and 3 to 48% at 5°C” (high confidence). Az 1,5 és 5 °C-os,
     valamint a 4 °C-os értéket a GreenFacts SPM-összefoglalója is idézi; a 2 és 3 °C-os felső határt (18 %, 29 %)
     sajtóösszefoglalók; az IPCC-oldal közvetlenül nem volt letölthető (2026-12-04) – lektor vesse össze a SPM-mel.
     „Nagyon nagy kihalási kockázat” = az IUCN „kritikusan veszélyeztetett” kategóriájának megfelelő. -->

## 8. Mit tehetünk?
Több szinten lehet tenni, és ezek kiegészítik egymást. Kevesebb kibocsátás: lassabb melegedés. Összekötött élőhelyek: a fajok el tudnak mozdulni. Védett területek: a 2022-es **Kunming–Montreali** keretrendszer célja {30x30 cél} védett szárazföld és tenger 2030-ig. Inváziós fajok visszaszorítása. ==Nincs egyetlen megoldás – sok lehetőség van.==

### Feliratok
- kérdés 8: Mit tehetünk? Sok szint, sok lehetőség
- szint egyéni: egyéni
- szint közösségi: közösségi
- szint nemzetközi: nemzetközi
- tett e1: energiatakarékosság, kevesebb pazarlás
- tett e2: önkéntes megfigyelés: madár, rügy, virág
- tett e3: kertbe hazai növényt, ne invazívat
- tett k1: fasorok, sövények, vizes élőhelyek
- tett k2: parlagfű, selyemkóró irtása
- tett k3: az iskola, a település energiaterve
- tett n1: kibocsátás-csökkentési vállalások
- tett n2: védett területek és összekötésük
- tett n3: közös adatgyűjtés, közös modellek
- 30x30 cím: Védett terület: hol tartunk?
- szárazföld: szárazföld és belvizek
- tenger: tenger és partvidék
- most: #: # %
- cél: cél 2030: # %
- összekötött: védett ÉS jól összekötött szárazföld: # %
- ózon: Az ózonréteg védelme (kémia) megmutatta: a nemzetközi összefogás működhet.
- forrás 8: Protected Planet Report (#); Kunming–Montreali keretrendszer (#)
### Adatok
- 30x30 cél: 30 %
- Kunming–Montreal éve: 2022
- védett szárazföld: 17,6 %
- védett tenger: 8,4 %
- összekötött védett szárazföld: 8,5 %
- védettségi adat éve: 2024
<!-- forrás: Kunming–Montreali Globális Biodiverzitás Keretrendszer (CBD COP15, 2022. december), 3. cél: 2030-ig a
     szárazföldi és belvízi, valamint a tengeri és parti területek legalább 30 %-a hatékonyan védett. Protected
     Planet Report 2024 (UNEP-WCMC, IUCN): 17,6 % szárazföld és belvíz, 8,4 % tenger és part; a szárazföld csak
     8,5 %-a védett és jól összekötött (UNEP/IUCN sajtóközlemény, 2024. október; ellenőrizve 2026-12-04). -->

## 9. Összefoglalás
- **Időzítés:** a hernyók a meleget, a cinegék főleg a nappalhosszt követik – melegebb tavaszon a csúcsok elcsúsznak.
- **Tér:** a fajok évtizedenként átlagosan kb. 17 km-rel északabbra és 11 m-rel feljebb húzódnak.
- **Lemaradók és nyertesek:** a lassú, elzárt fajok lemaradnak; egyes invazív fajoknak kedvez a változás.
- **Modellek:** sávot adnak; a forgatókönyvek közti különbség a döntéseinken múlik.

### Feliratok
- kérdés 9: Összefoglalás
- ö1: Időzítés
- ö1 x: A hernyó a meleget, a cinege főleg a nappalhosszt követi – a csúcsok elcsúsznak.
- ö2: Tér
- ö2 x: Évtizedenként átlagosan kb. # km-rel északabbra és # m-rel feljebb.
- ö3: Lemaradók és nyertesek
- ö3 x: A lassú, elzárt faj lemarad; egyes invazív fajoknak kedvez a változás.
- ö4: Modellek
- ö4 x: Előrejelzési sáv, nem jóslat; a forgatókönyvek közti különbség a döntéseinken múlik.

<!-- Vitatott / bizonytalan pontok:
  – A fenológiai modell minden száma kitalált példa (a Visser-cikk pontos napértékei nem voltak ellenőrizhetők).
    A valóságban a cinegék tojásrakása is reagál a hőmérsékletre (a kora tavaszira), és a holland populáció
    2000 után részben utolérte a hernyócsúcsot (Visser és mtsai 2021) – a 3. lépés megjegyzése ezt kimondja.
  – Az akác megítélése vitatott: erdészeti és méhészeti érték, ugyanakkor a természetvédelem inváziós fajként
    kezeli (homoki gyepek, nitrogéndúsítás). A lecke mindkét oldalt mutatja, nem foglal állást.
  – Az aranyvesszők és a parlagfű hazai jogi státusza eltér: a parlagfűre törvényi irtási kötelezettség van
    (elsősorban allergén gyomként), az aranyvesszőkre ilyet nem írunk; lektor ellenőrizze a 408/2016. Korm.
    rendelet esetleges nemzeti jegyzékét.
  – Az IPCC 2 és 3 °C-os felső határa (18 %, 29 %) közvetlenül a SPM-ből ellenőrizendő.
  – A 8. lépés lehetőségeket sorol, állásfoglalás és pártnév nélkül.
-->
<!-- Modell-egyszerűsítések és források:
  – Fenológia (1–3. lépés): szinuszos hőmérséklet + melegedés (egyenletes eltolás), hőösszeg 5 °C fölött
    április 1-jétől (napi lépés, a küszöb átlépésének napja lineárisan interpolálva); nappalhossz: csillagászati
    képlet (deklináció 23,44° · sin(2π(284 + n)/365), napkelte-napnyugta −0,833°-nál). A két görbe azonos területű
    normális eloszlás (szórás 6 és 5 nap); az átfedés a közös terület (0,05 napos lépéssel összegezve). Kirepülő
    fióka = 2 + (8 − 2) · átfedés (kitalált). Levezetett számok (a lecke számolja, 2026-12-04): 0 °C-on a két csúcs szinte
    egybeesik (máj. 25.), átfedés kb. 91 %, kb. 7,4 fióka; +2 °C-on a hernyócsúcs kb. 9 nappal, a táplálékigény
    3 nappal korábbi, átfedés kb. 53 %, kb. 5,2 fióka; +4 °C-on átfedés kb. 31 %, kb. 3,9 fióka.
  – Elterjedés (4. lépés): Chen és mtsai 2011 mediánja, egyenletes ütemmel 10 évtizedre kivetítve (a lecke
    kimondja: „ha az ütem nem változik”); kúp alakú hegy (a havasi rét területe ∝ (csúcs − alsó határ)²).
  – 5. lépés: kitalált egydimenziós táj, zárt képlettel (lásd a lépés megjegyzését); Devictor és mtsai 2012 valódi.
  – 7. lépés: a forgatókönyv-futások szemléltetők (IPCC AR6 WGI számaihoz igazítva), nem klímamodell-eredmények;
    a kihalási tartományok az IPCC AR6 WGII SPM B.4.1-ből.
  – Szekvencia, kémiai egyenlet nincs a leckében.
-->
