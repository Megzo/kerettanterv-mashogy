# Szabályozhatja-e magát egy bolygó? – a Százszorszép-világ modell és a Gaia-elmélet
tantárgy: Természettudomány · évfolyam: 11. · témakör: 5. Az élővilág sokszínűsége · programok: Biológia 2.

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/termeszettudomany-11/10-szazszorszep-vilag.md
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: kísérlet
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- modell bélyeg: MODELL
- vitatott bélyeg: VITATOTT
- vázlatos bélyeg: VÁZLATOS
- tévhit felirat: tévhit
- napfény felirat: napfény-erősség
- élettel felirat: százszorszépekkel
- élet nélkül felirat: élet nélkül
- fekete felirat: fekete
- fehér felirat: fehér
- napfény tengely: napfény-erősség (L)
- hőmérséklet tengely: bolygó hőmérséklete (°C)

### Adatok
<!-- forrás (az alábbiakra): A. J. Watson, J. E. Lovelock: Biological homeostasis of the global environment: the parable of Daisyworld. Tellus B 35 (1983) 284–289, a (3)–(7) egyenlet és az 1. ábra aláírása; https://b.tellusjournals.se/articles/1857/files/submission/proof/1857-1-15588-1-10-20221123.pdf, lekérdezve: 2026-12-16 (teljes szöveg, PDF) -->
- fekete albedója: 0,25
- fehér albedója: 0,75
- talaj albedója: 0,50
- optimális hőmérséklet: 22,5 °C
- növekedés alsó határa: 5 °C
- növekedés felső határa: 40 °C
- növekedési együttható: 0,003265
- halálozási ráta: 0,3
- napállandó a modellben: 917 W/m²
- hőátadási paraméter: 20 °C
- Stefan–Boltzmann-állandó: 5,670 · 10^−8 W/(m²·K⁴)
<!-- forrás: CODATA 2018 (NIST), σ = 5,670374419 · 10⁻⁸ W m⁻² K⁻⁴, https://physics.nist.gov/cgi-bin/cuu/Value?sigma, lekérdezve: 2026-12-16 (a cikk a cgs-értéket használja, ugyanez) -->

## 1. Tippelj előbb!
Egy képzeletbeli bolygón csak fekete és fehér százszorszépek nőnek. A napja lassan fényesedik – ahogy a mi Napunk is évmilliárdok alatt. ==Mi lesz a bolygó hőmérsékletével?==

A bal hőmérő a százszorszépes bolygót, a jobb ugyanezt **élet nélkül** mutatja. A napfény {kísérlet kezdő napfénye}-ről {kísérlet végső napfénye}-ra nő.

> megjegyzés: Előbb szavazzon az osztály – a gomb csak utána.

### Feliratok
- tipp kérdés: Fényesedik a nap. Mi lesz a százszorszépes bolygóval?
- tipp nő: együtt melegszik a nappal
- tipp áll: alig változik
- tipp hűl: erősen lehűl

### Adatok
- kísérlet kezdő napfénye: 0,8
<!-- forrás: a lecke választása a modell tartományán belül (Watson és Lovelock 1983, 1. ábra: L = 0,6–1,6), lekérdezve: 2026-12-16 -->
- kísérlet végső napfénye: 1,3
<!-- forrás: a lecke saját választása a modell tartományán belül (Watson és Lovelock 1983, 1. ábra: L = 0,6–1,6); a Nap fényesedése: Wood és mtsai 2008, 1. bekezdés (Rev. Geophys. 46, RG1001, doi:10.1029/2006RG000217), lekérdezve: 2026-12-16 -->

## 2. Mitől meleg egy folt?
A **bioszféra** egy bolygó élővilága – itt csak két faj. A fény és a hőmérséklet **abiotikus** (élettelen), a másik faj **biotikus** (élő) környezeti tényező.

Az **albedó** a visszavert fény aránya. Ami kevesebbet ver vissza, több fényt nyel el – ==a fekete folt melegebb, a fehér hűvösebb== a bolygó átlagánál.

### Feliratok
- albedó cím: Mitől meleg egy folt?
- abiotikus felirat: abiotikus: fény, hőmérséklet
- biotikus felirat: biotikus: a másik faj
- fekete név: fekete százszorszép
- talaj név: csupasz talaj
- fehér név: fehér százszorszép
- albedó felirat: albedó
- melegebb felirat: melegebb
- átlagos felirat: átlagos
- hűvösebb felirat: hűvösebb
- beérkező felirat: beérkező napfény
- visszavert felirat: visszavert fény

## 3. Mikor nő egy százszorszép?
A növekedés a folt **saját** hőmérsékletétől függ: {optimális hőmérséklet} körül a leggyorsabb, {növekedés alsó határa} alatt és {növekedés felső határa} fölött nincs. Közben minden folt fogy is ({halálozási ráta} ütemben). Ahol a növekedés ==a halálozás fölé== ér, ott a faj terjed.

> megjegyzés: Ez Watson és Lovelock 1983-as modellje: nincs benne felhő, üvegházhatás, évszak – csak hőmérséklet és két faj.

### Feliratok
- növekedés cím: Mikor nő egy százszorszép?
- helyi hőmérséklet tengely: a folt hőmérséklete (°C)
- növekedés tengely: növekedési ütem
- halálozás felirat: halálozás
- terjed felirat: itt terjedhet
- optimum felirat: optimum
- fekete folt felirat: fekete folt
- fehér folt felirat: fehér folt
- egyensúly felirat: egyensúly: a két pont egy magasságban
- idő felirat: kis magfoltokból indul, L = 1
- borítottság felirat: a bolygó borítottsága

## 4. Visszacsatolás – terv nélkül
Ha a bolygó lehűl, a melegebb fekete foltok nőnek jobban; a sötétebb bolygó több fényt nyel el, és melegszik. Ha felmelegszik, a fehér terjed, és visszaveri a fényt. Ez **negatív visszacsatolás**: a változás önmaga ellen dolgozik. ==Senki sem akar semmit== – csak növekedés és versengés.

### Feliratok
- visszacsatolás cím: Visszacsatolás – terv nélkül
- hideg cím: Ha lehűl…
- hideg 1: hidegebb bolygó
- hideg 2: a fekete jobban nő
- hideg 3: sötétebb bolygó
- hideg 4: több elnyelt fény: melegszik
- meleg cím: Ha felmelegszik…
- meleg 1: melegebb bolygó
- meleg 2: a fehér jobban nő
- meleg 3: világosabb bolygó
- meleg 4: több visszavert fény: hűl
- negatív felirat: negatív visszacsatolás: a változás maga ellen dolgozik
- tévhit 1 felirat: „Ehhez valakinek akarnia kell.”
- nincs cél felirat: nincs cél, csak növekedés és versengés

## 5. Húzd a napot!
Húzd a csúszkát! Élet nélkül a bolygó egyenletesen melegszik, százszorszépekkel ==egy széles tartományban alig változik== – sőt kicsit hűl, mert egyre több a fehér.

Kapcsolj ki egy fajt: egy fajjal is van szabályozás, de szűkebb tartományban.

<!-- A görbék a modell egyensúlyi állapotai: a napfény lassan, lépcsőnként nő (a cikk eljárása). -->

### Feliratok
- csúszka cím: Húzd a napot!
- borítottság tengely: borítottság
- napfény csúszka: napfény-erősség (L)
- mindkettő gomb: mindkét faj
- csak fekete gomb: csak fekete
- csak fehér gomb: csak fehér

## 6. Billenőpont – és nincs visszaút
A szabályozásnak határa van. A fehér már nem tud tovább terjedni: kicsit melegebb lesz, kevesebb fehér marad, ettől még melegebb – a **billenőpont** után a bolygó csupasz lesz. Visszafelé az élet csak ott indul újra, ahol a forró talajon mag is kicsírázik. Ez a **hiszterézis**: ==az állapot attól is függ, honnan jöttünk.==

### Feliratok
- billenő cím: Billenőpont – és nincs visszaút
- összeomlás felirat: összeomlás: L ≈ #
- újraindulás felirat: újraindulás csak L ≈ # alatt
- fényesedik felirat: fényesedik
- halványul felirat: halványul
- tévhit 3 felirat: „A szabályozás bármit kibír.”
- fényesedik gomb: ▶ fényesedik
- halványul gomb: ◀ halványul

## 7. Tévhit: „a Föld egy élőlény”
A **Gaia-elmélet** szerint az élővilág és élettelen környezete együtt önszabályozó rendszer. Két olvasata van. A gyengét ma kevesen vitatják: az élet erősen visszahat a környezetre. Az erős – a Föld az élet javára szabályoz – ==vitatott==. A modell csak annyit mutat: cél nélkül is lehet szabályozás.

> megjegyzés: A vitát összefoglalók alapján, saját szavainkkal írtuk le.

### Feliratok
- gaia cím: Mit állít – és mit nem – a Gaia-elmélet?
- tévhit 2 felirat: „A Gaia-elmélet szerint a Föld egy élőlény.”
- idő 1 felirat: Gaia-hipotézis (Lovelock, Margulis)
- idő 2 felirat: kritika: ki „tervezné” a bolygót?
- idő 3 felirat: válasz: a Százszorszép-világ
- gyenge cím: gyenge olvasat
- gyenge szöveg: Az élővilág erősen alakítja a légkört, a vizet és a talajt, és ezek visszahatnak rá. Egyes visszacsatolások stabilizálnak, mások felerősítenek.
- elfogadott felirat: jól alátámasztott
- erős cím: erős olvasat
- erős szöveg: A Föld egy szervezethez hasonlóan szabályoz, és a környezetet az élet számára kedvező állapotban tartja.
- modell mutat cím: Mit mutat a modell?
- modell igen felirat: cél és terv nélkül is létrejöhet önszabályozás
- modell nem felirat: nem bizonyítja, hogy a valódi Föld így működik

### Adatok
- Gaia-hipotézis éve: 1974
<!-- forrás: J. E. Lovelock, L. Margulis: Atmospheric homeostasis by and for the biosphere: the Gaia hypothesis. Tellus 26 (1974) 2–10 – a hivatkozás adatai J. W. Kirchner (2003) irodalomjegyzékéből és Wood és mtsai (2008) 2. bekezdéséből; lekérdezve: 2026-12-16 -->
- kritika éve: 1981
<!-- forrás: W. F. Doolittle: Is Nature really motherly? CoEvolution Quarterly, Spring 1981, 58–63 – Wood és mtsai (2008) 2. bekezdése szerint (a kritika: a bolygószintű szabályozáshoz előrelátás kellene); Doolittle cikkét nem láttuk; lekérdezve: 2026-12-16 -->
- Százszorszép-világ éve: 1983
<!-- forrás: Watson és Lovelock (1983), Tellus B 35, 284–289 (lásd fent), lekérdezve: 2026-12-16 -->

## 8. Honnan tudjuk? Valódi visszahatások
Biztos példa: a légkör {oxigén aránya} oxigénje a fotoszintézis műve; a kőzetek kénizotópjai szerint {nagy oxigénesedés} dúsult fel. Ez nem kímélt mindenkit: az oxigénkerülő élőlények menedékbe szorultak. Vitatott példa: a plankton kénvegyületei felhőt keltve hűtenék a tengert ({CLAW-hipotézis éve}) – a mérések ezt ==nem igazolták==.

> megjegyzés: Beszéljétek meg a kerettanterv példáit is: szaharai por, madárvonulás.

### Feliratok
- honnan cím: Honnan tudjuk? Valódi visszahatások
- oxigén cím: Oxigén: az élet műve
- biztos felirat: jól alátámasztott
- nitrogén felirat: N₂
- oxigén felirat: oxigén (O₂)
- légkör felirat: a száraz levegő összetétele
- ma felirat: ma
- milliárd éve felirat: milliárd éve
- oxigén módszer felirat: Honnan? A kőzetek kénizotóp-jeléből és radiometrikus (U–Pb) kormeghatározásból.
- oxigén mellékhatás felirat: Nem stabilizált: az oxigénkerülő élőlényeket menedékbe szorította.
- claw cím: Plankton, kén, felhő?
- claw 1: melegebb tenger, több plankton
- claw 2: több kénvegyület (DMS) a levegőben
- claw 3: több felhőcseppmag, fényesebb felhő
- claw 4: kevesebb napfény: hűl a tenger
- javaslat felirat: a hipotézis megszületik
- értékelés felirat: két évtized mérései után: nem igazolódott

### Adatok
- nitrogén aránya: 78,08 %
<!-- forrás: NASA NSSDCA, Earth Fact Sheet (Atmosphere: „by volume, dry air”), https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html, lekérdezve: 2026-12-16; amerikai kormányzati adat, hivatkozással -->
- oxigén aránya: 20,95 %
<!-- forrás: NASA NSSDCA, Earth Fact Sheet (lásd fent), lekérdezve: 2026-12-16 -->
- nagy oxigénesedés: 2,46–2,33 milliárd éve
<!-- forrás: vitatott, két forrás: A. P. Gumsley és mtsai: Timing and tempo of the Great Oxidation Event. PNAS 114 (2017) 1811–1816, doi:10.1073/pnas.1608824114 (kezdete kb. 2460–2426 millió éve, U–Pb kor); G. Luo és mtsai: Rapid oxygenation of Earth's atmosphere 2.33 billion years ago. Science Advances 2 (2016) e1600134, doi:10.1126/sciadv.1600134 (kénizotóp, 2,33 milliárd év ± 7 millió év). Mindkettőnek csak az absztraktját és kivonatát láttuk; lekérdezve: 2026-12-16 -->
- CLAW-hipotézis éve: 1987
<!-- forrás: R. J. Charlson, J. E. Lovelock, M. O. Andreae, S. G. Warren: Oceanic phytoplankton, atmospheric sulphur, cloud albedo and climate. Nature 326 (1987) 655–661 – a hivatkozás adatai Quinn és Bates (2011) és Wood és mtsai (2008) irodalomjegyzékéből; lekérdezve: 2026-12-16 -->
- CLAW-értékelés éve: 2011
<!-- forrás: P. K. Quinn, T. S. Bates: The case against climate regulation via oceanic phytoplankton sulphur emissions. Nature 480 (2011) 51–56, doi:10.1038/nature10580 – absztrakt (NASA ADS, 2011Natur.480...51Q): két évtized megfigyelései alapján a DMS-alapú biológiai szabályozás valószínűleg nem létezik; lekérdezve: 2026-12-16 -->

## 9. Összefoglalás
Egy bolygó élővilága szabályozhatja a környezetét – terv és cél nélkül, negatív visszacsatolással. De ==csak egy tartományon belül==: a billenőpont után átbillen, és visszafelé másként tér vissza. A Gaia-elmélet gyenge olvasata jól alátámasztott, az erős vitatott.

> megjegyzés: A táplálékhálózatot a biológia 7–8/06, az erdő életközösségét a természettudomány 5–6/10 lecke mutatja.

### Feliratok
- összegzés cím: Összefoglalás: önszabályozás cél nélkül
- össz 1: A két faj versengése az albedón át negatív visszacsatolást ad: a hőmérséklet egy széles tartományban alig változik.
- össz 2: A tartomány szélén billenőpont van; visszafelé az élet csak jóval halványabb napnál indul újra (hiszterézis).
- össz 3: Gaia: hogy az élet visszahat a környezetre, az jól alátámasztott; hogy a Föld az élet javára szabályoz, az vitatott.

### Adatok
<!-- forrás (az alábbiakra): az együttélési állapot analitikus értékei a Százszorszép-világban. A két folt hőmérséklete: Watson és Lovelock (1983) (14) egyenlete, T = 22,5 ± ½ · q′ · (A_fehér − A_fekete) = 22,5 ± 5 °C (saját számolás a cikk paramétereivel); az összborítottság (1 − γ/β = 0,673) és az együttélés tartománya (0,75 < L < 1,38, Saunders 1994 nyomán): A. J. Wood, G. J. Ackland, J. G. Dyke, H. T. P. Williams, T. M. Lenton: Daisyworld: A review. Rev. Geophys. 46 (2008) RG1001, doi:10.1029/2006RG000217, 2.2. szakasz (17. bekezdés); lekérdezve: 2026-12-16 (teljes szöveg, PDF) -->
- fekete folt egyensúlyi hőmérséklete: 27,5 °C
- fehér folt egyensúlyi hőmérséklete: 17,5 °C
- összborítottság az együttélésben: 67,3 %
- együttélés tartománya: 0,75–1,38

<!-- Vitatott / bizonytalan pontok:
  - A Százszorszép-világ MODELL (a szerzők szerint „példázat”, parable): nem a Föld leírása. A lecke a vásznon „MODELL”
    bélyeggel, a panelen (3., 5. lépés) kimondja, mit hagy ki (felhő, üvegházhatás, évszak, gömbalak, evolúció).
  - A modell lineáris helyi hőmérséklet-közelítést használ (a cikk (7) egyenlete, q′ = 20 °C – a cikk 1. ábrájának
    paramétere; a teljes, negyedik hatványos alakban q = 2,06 · 10⁹ K⁴, Wood és mtsai 2008). A 273-as eltolás a cikké.
  - A görbék saját számolással készültek, a cikk eljárásával (L lépcsőnként 0,01-gyel; minden lépcsőn az előző
    állapotból, 0 helyett 0,01-ről indulva; rögzített lépésű RK4, Δt = 0,25, 30 időegységes szakaszokban, amíg az
    állapot be nem áll). Eredmények (a kódban újraszámolva, L.checks): élet L ≈ 0,72-től (felfelé), az utolsó élő
    lépcső L = 1,56, 1,57-en összeomlás; lefelé újraindulás csak
    L ≈ 1,22 alatt, lefelé az élet L ≈ 0,63-ig marad; L = 1-en élettel 21,9 °C, élet nélkül 26,9 °C. Összevetve: a
    cikk 1d ábrája (az élet kb. L = 0,7–1,6 között), Wood és mtsai 2008: összborítottság 0,673 (egyezik), az együttélés
    0,75 < L < 1,38 (a lecke rácsán 0,74–1,35 – a rács 0,01-es, a határon a fekete borítottsága 1 % alá csökken).
  - A Gaia-vita: a „gyenge” és „erős” olvasat a lecke egyszerűsítése. J. W. Kirchner (The Gaia hypothesis: conjectures
    and refutations. Climatic Change 58 (2003) 21–45; teljes szöveg) több változatot különít el (befolyásoló,
    koevolúciós, homeosztatikus, optimalizáló Gaia); szerinte a gyenge formákat bőséges adat támasztja alá, az
    optimalizáló, erős formák hipotézisként nehezen cáfolhatók; több biológiai visszacsatolás (CO₂, CH₄, DMS)
    felerősíti az éghajlatváltozást. Wood és mtsai (2008, absztrakt): az alapállítás, hogy az élőlények jelentősen
    hatnak az éghajlati rendszerre, „ma már nem vitatott”. A lecke ezért a gyenge olvasatot „jól alátámasztott”,
    az erőset „vitatott” bélyeggel mutatja, „bizonyított” / „cáfolt” címke nélkül.
  - A Daisyworld célja: Lovelock válasza Doolittle (1981) és Dawkins (1982/1983) kritikájára, hogy a bolygószintű
    szabályozáshoz előrelátás / cél kellene (Wood és mtsai 2008, 2. bekezdés). Doolittle és Dawkins művét nem láttuk.
  - A nagy oxigénesedés kora vitatott → tartomány (2,46–2,33 milliárd éve), két forrással; mindkettőből csak
    absztrakt / kivonat. Az oxigénszint-görbe a vásznon VÁZLATOS (csak a „nyomokban → tartósan” átmenet).
  - Az oxigén „a fotoszintézis műve” és az oxigénkerülő élőlények visszaszorulása: Kirchner (2003) 3. szakasza
    („biologically driven rise in atmospheric oxygen”, az anaerob élőlények menedékbe szorulása).
  - CLAW: Quinn és Bates (2011) – csak az absztraktot láttuk; a lecke „nem igazolódott” szót használ (a cikk: a
    szabályozás „valószínűleg nem létezik”).
  - A „Nap is fényesedik” mondat: Wood és mtsai (2008) 2. bekezdése (a Napunkhoz hasonló, idővel fényesedő csillag);
    szám nem szerepel a leckében.
  - Élő szerzőtől (Watson, Kirchner, Lenton …) és Lovelocktól († 2022) szó szerinti idézet nincs; minden parafrázis.
  - A modell napállandója (917 W/m²) nem a Földé (1361 W/m², NASA Earth Fact Sheet): a Százszorszép-világnak nincs
    üvegházhatása, ezért a szerzők nagyobb besugárzást vettek (Wood és mtsai 2008).
  - Ellenőrizetlen maradt, ezért nem szerepel: a szaharai por és a tengeri madarak számai (csak megbeszélésre ajánlva).
> tervjavítás: a brief a Wood és mtsai (2008) cikket *(ellenőrizendő)* jelöléssel adta – a teljes szövegben ellenőrizve
  (Rev. Geophys. 46, RG1001, doi:10.1029/2006RG000217); az ott közölt analitikus értékeket (0,673; 0,75–1,38) az L.checks használja.
> tervjavítás: a brief „5 és 40 °C között nő” – a cikk képlete pontosan 5 és 40 °C-on ad β ≈ 0,0001-et (nem pontosan 0-t); a lecke a cikk állandóját (0,003265) használja.
-->
<!-- licenc: a leckében nincs átvett idősor; minden görbe saját számolás a Watson–Lovelock-modellből (a cikk paramétereivel); a NASA-adat amerikai kormányzati adat, hivatkozással. Ábra, fotó nem került át. -->
<!-- Szakmai ellenőrzés: ökológus vagy földrendszer-kutató, dátum: –, ajánlás verziója: – (még nincs lektorálva: a modell paraméterei és a sweep-eljárás, a billenőpont és a hiszterézis leírása, a Gaia-vita két olvasatának arányos bemutatása, a CLAW-értékelés megfogalmazása, a nagy oxigénesedés kora) -->
