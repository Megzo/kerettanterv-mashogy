# Ha a testmagasság nagyrészt öröklődik, miért lettünk egy évszázad alatt magasabbak? – örökölhetőség, hajlam, küszöb
tantárgy: Természettudomány · évfolyam: 11. · témakör: 6. Környezet és egészség · programok: Biológia 5., Biológia 10.

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/termeszettudomany-11/13-hajlam.md
  A magasságadatokat, az ikermodell hányadait, az évjáratonkénti örökölhetőséget és a küszöbmodell számait a lecke
  az animációban is használja (alakok, harangok, pontfelhő, grafikon, pöttyök). A feliratokban a # jel helyére a
  lecke számot ír.
  Szerkesztői elv (terv 1.3): nincs rassz, etnikai csoport, intelligencia, viselkedési jelleg; nincs országrangsor;
  a betegség kitalált; semleges alakok, nincs „ideális” magasság; nincs egyéni egészségügyi tanács.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: Adat
- magyarázat felirat: Magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- modell bélyeg: modell
- kitalált bélyeg: kitalált adat
- hasonlat bélyeg: hasonlat
- vitatott bélyeg: nyitott kérdés
- vázlat bélyeg: vázlat
- tévhit címke: TÉVHIT
- valójában címke: VALÓJÁBAN
- férfiak gomb: férfiak
- nők gomb: nők
- cm egység: cm
- évjárat 1896 felirat: 1896-ban születettek
- évjárat 1996 felirat: 1996-ban születettek
- forrás NCD felirat: Forrás: NCD-RisC, eLife 2016 · átlag és 95 %-os bizonytalansági sáv
- bizonytalanság felirat: 95 %-os sáv

### Adatok
<!-- forrás (az alábbiakra): NCD Risk Factor Collaboration (NCD-RisC): A century of trends in adult human height.
     eLife 5, e13410 (2016), doi:10.7554/eLife.13410 (CC BY 4.0) – az ország-szintű becslések hivatalos CSV-je:
     https://www.ncdrisc.org/downloads/height/NCD_RisC_eLife_2016_height_age18_countries.csv, letöltve 2026-12-16.
     Hungary, Men, 1896: 166,311 (163,755–168,824); 1996: 177,265 (173,675–180,912) cm. A sáv a 95 %-os
     bizonytalansági (Bayes-féle hihetőségi, „credible”) intervallum; a legfrissebb évjáratokra kevesebb mérés jut, ezért
     szélesebb. A 18 éves korra vonatkozó felnőttkori átlagmagasság, születési évjárat szerint. -->
- férfiak átlagmagassága 1896: 166,3 cm
- férfiak átlagmagassága 1996: 177,3 cm
- férfiak sávja 1896: 163,8–168,8 cm
- férfiak sávja 1996: 173,7–180,9 cm
- férfiak növekedése: 11,0 cm
<!-- forrás: saját számolás a fenti CSV-értékekből (177,265 − 166,311 = 10,95 ≈ 11,0 cm); a lecke L.checks() újraszámolja. -->

## 1. Tippelj! Mennyit nőttünk egy évszázad alatt?
A testmagasság különbségei nagyrészt **öröklődnek**. Mennyivel magasabbak mégis az 1996-ban született magyar férfiak az 1896-ban születetteknél? ==Tippelj!==

A becslés: {férfiak átlagmagassága 1896} helyett {férfiak átlagmagassága 1996}. Négy nemzedék alatt egy népesség génjei nem változnak ennyit. ==Akkor mi történt?==

### Feliratok
- kérdés 1: Mennyivel magasabbak az 1996-ban született magyar férfiak?
- tipp kevés: kb. 3 cm
- tipp közepes: kb. 11 cm
- tipp sok: kb. 25 cm
- nemzedék felirat: kb. négy nemzedék
- zoom cím felirat: Nagyítva: átlagmagasság (cm)
- növekedés felirat: +# cm

## 2. Az ikermódszer
Az **örökölhetőség** azt méri, hogy egy népességen belül a különbségek mekkora része genetikai eredetű. Az **egypetéjű** ikrek génjei azonosak, a **kétpetéjűeké** átlagosan félig. ==Ha az egypetéjűek jobban hasonlítanak, az a gének szerepe.== Válts a két ikertípus között!

> megjegyzés: Sok gén → harang alakú eloszlás: biológia 9–10/08, 7. lépés.

### Feliratok
- kérdés 2: Miből derül ki, hogy a gének számítanak?
- egypetéjű gomb: egypetéjű ikrek
- kétpetéjű gomb: kétpetéjű ikrek
- tengely 1. iker: 1. iker: eltérés az átlagtól (cm)
- tengely 2. iker: 2. iker (cm)
- azonos gének felirat: génjeik: azonosak
- fele gének felirat: génjeik: átlagosan félig azonosak
- r MZ felirat: egypetéjűek hasonlósága: r = #
- r DZ felirat: kétpetéjűek hasonlósága: r = #
- falconer felirat: h² ≈ 2 · (# − #) = #
- falconer magyarázat felirat: a különbség kétszerese ≈ örökölhetőség
- hányadok felirat: a modell: gének #, közös környezet #, egyedi #
- hányadok forrás felirat: férfiak, 1950–59-es évjárat (Jelenkovic és mtsai, 2016)
- pár felirat: egy pötty = egy ikerpár

### Adatok
<!-- forrás (az alábbiakra): A. Jelenkovic és mtsai: Genetic and environmental influences on adult human height across
     birth cohorts from 1886 to 1994. eLife 5, e20320 (2016), doi:10.7554/eLife.20320 (CC BY 4.0), 2. táblázat, „All
     cohorts”, férfiak, 1950–1959: A 0,72 (0,69–0,76), C 0,16 (0,12–0,20), E 0,12 (0,11–0,12); a teljes cikk szövege
     megnézve (PMC5156525), 2026-12-16. -->
- genetikai hányad: 0,72
- közös környezeti hányad: 0,16
- egyedi környezeti hányad: 0,12
- férfiak szórása az ikerkohorszban: 6,96 cm
<!-- forrás: ugyanott, 1. táblázat, férfiak, 1950–1959, összes kohorsz: SD 6,96 cm (átlag 178,4 cm). A pontfelhő
     tengelyei ezzel a szórással skálázzák a modell z-értékeit. -->
- egypetéjű korreláció: 0,88
- kétpetéjű korreláció: 0,52
- örökölhetőség Falconer szerint: 0,72
<!-- forrás: saját számolás az ACE-modell szabályából (D. S. Falconer: Introduction to Quantitative Genetics, 1960;
     klasszikus ikermodell): r_MZ = A + C = 0,72 + 0,16 = 0,88; r_DZ = A/2 + C = 0,36 + 0,16 = 0,52;
     h² ≈ 2 · (0,88 − 0,52) = 0,72. Ez visszaszámolt, nem közvetlenül közölt korreláció (a cikk az ikerkorrelációkat
     nem közli táblázatban) – ezért „modell” bélyeggel. A lecke L.checks() újraszámolja. -->
- ikerpárok a modellben: 300
<!-- forrás: kitalált modellminta (MatRand-seed), a fenti hányadokkal sorsolva; a lecke L.checks() összeveti a minta
     korrelációját a modellértékkel. -->

## 3. Honnan tudjuk? Ikrek százezrei
Egy 2016-os vizsgálat {Jelenkovic ikerpárok} ikerpárt elemzett, 1886 és 1994 között születetteket, {Jelenkovic országok} országból. Az örökölhetőség férfiaknál {férfi örökölhetőség tartománya}, nőknél {női örökölhetőség tartománya} lett. ==Évjáratról évjáratra nem mutatott egyirányú változást==, pedig közben az átlagmagasság nőtt. Egy 2003-as, nyolcországos vizsgálat hasonlót kapott.

### Feliratok
- kérdés 3: Honnan tudjuk, mennyire öröklődik a magasság?
- mindkettő gomb: mindkettő
- tengely évjárat: születési évjárat
- tengely örökölhetőség: örökölhetőség
- jelmagyarázat férfiak: férfiak (95 %-os sáv)
- jelmagyarázat nők: nők (95 %-os sáv)
- nincs trend felirat: nincs egyirányú változás
- jelenkovic kártya: Jelenkovic és mtsai (2016): # ikerpár, # ikerkohorsz, # ország
- silventoinen kártya: Silventoinen és mtsai (2003): # ikerpár, 8 ország – férfiak #, nők #
- forrás jelenkovic felirat: Forrás: Jelenkovic és mtsai, eLife 2016, 2. táblázat

### Adatok
<!-- forrás (az alábbiakra): Jelenkovic és mtsai, eLife 5, e20320 (2016), összefoglaló és 2. táblázat
     (https://elifesciences.org/articles/20320; a teljes szöveg: PMC5156525), megnézve 2026-12-16; CC BY 4.0. A
     tartomány a kilenc évjárat-csoport pontbecsléseinek legkisebb és legnagyobb értéke (az összefoglaló számai). -->
<!-- forrás (az alábbiakra): Jelenkovic és mtsai (2016), 2. táblázat, „All cohorts”, A (additív genetikai hányad) és a
     95 %-os konfidenciaintervallum, évjárat-csoportonként; a teljes szöveg XML-jéből kiolvasva (PMC5156525),
     2026-12-16; CC BY 4.0, a forrás megnevezésével. -->
<!-- forrás (az alábbiakra): K. Silventoinen és mtsai: Heritability of adult body height: a comparative study of twin
     cohorts in eight countries. Twin Research 6(5), 399–408 (2003), doi:10.1375/136905203770326402 – CSAK AZ
     ÖSSZEFOGLALÓ alapján (Europe PMC, 2026-12-16): férfiak 0,87–0,93 (AE-modell), nők 0,68–0,84 (ACE-modell). -->
- Jelenkovic ikerpárok: 143 390
- Jelenkovic kohorszok: 40
- Jelenkovic országok: 20
- férfi örökölhetőség tartománya: 0,69–0,84
- női örökölhetőség tartománya: 0,53–0,78
- évjáratok kezdete: 1886; 1910; 1920; 1930; 1940; 1950; 1960; 1970; 1980
- évjáratok vége: 1909; 1919; 1929; 1939; 1949; 1959; 1969; 1979; 1994
- férfiak örökölhetősége évjáratonként: 0,78; 0,82; 0,72; 0,73; 0,74; 0,72; 0,69; 0,77; 0,84
- férfiak alsó határa évjáratonként: 0,69; 0,76; 0,69; 0,68; 0,70; 0,69; 0,63; 0,72; 0,77
- férfiak felső határa évjáratonként: 0,80; 0,87; 0,76; 0,79; 0,78; 0,76; 0,76; 0,83; 0,90
- nők örökölhetősége évjáratonként: 0,53; 0,67; 0,70; 0,74; 0,78; 0,73; 0,70; 0,68; 0,66
- nők alsó határa évjáratonként: 0,43; 0,60; 0,64; 0,68; 0,75; 0,69; 0,66; 0,64; 0,61
- nők felső határa évjáratonként: 0,62; 0,74; 0,76; 0,79; 0,82; 0,76; 0,75; 0,73; 0,72
- Silventoinen ikerpárok: 30 111
- Silventoinen férfiak: 0,87–0,93
- Silventoinen nők: 0,68–0,84

## 4. Egy évszázad: a harang elmozdult
Az NCD-RisC {NCD felmérések} felmérés, több mint {NCD résztvevők} ember adatait összesítette. Az átlagok különbsége egy évszázad alatt a magyar férfiaknál {férfiak növekedése}, a nőknél {nők növekedése}. ==Az egész harang jobbra csúszott==, a harangon belüli különbségek közben megmaradhattak (modell).

> megjegyzés: Táplálkozás-modell: biológia 7–8/14, 8. lépés.

### Feliratok
- kérdés 4: Mit tolt el a környezet: egy-egy embert vagy az egész harangot?
- tengely magasság: testmagasság (cm)
- család felirat: egy pötty = egy kitalált család helye a harangban
- harang modell felirat: a harang szélessége: modell (szórás # cm)
- eltolódás felirat: +# cm

### Adatok
<!-- forrás (az alábbiakra): NCD-RisC (2016), a fenti hivatalos CSV, Hungary, Women: 1896: 153,254 (150,972–155,545);
     1996: 163,661 (160,471–166,846) cm; letöltve 2026-12-16. -->
- nők átlagmagassága 1896: 153,3 cm
- nők átlagmagassága 1996: 163,7 cm
- nők sávja 1896: 151,0–155,5 cm
- nők sávja 1996: 160,5–166,8 cm
- nők növekedése: 10,4 cm
<!-- forrás: saját számolás (163,661 − 153,254 = 10,41 ≈ 10,4 cm); L.checks() újraszámolja. -->
<!-- forrás (az alábbiakra): NCD-RisC (2016), eLife 5, e13410, összefoglaló: „1472 population-based studies … more
     than 18.6 million participants”, 200 ország, 1896–1996-os születési évjáratok; Europe PMC, 2026-12-16. -->
- NCD felmérések: 1472
- NCD résztvevők: 18,6 millió
- harang szórása a modellben: 7 cm
<!-- forrás: modellérték – a felnőtt férfiak magasságának szórása az ikerkohorszokban 6,3–7,6 cm (Jelenkovic és mtsai
     2016, 1. táblázat); nőknél 5,9–7,3 cm. A lecke mindkét nemre és mindkét évjáratra 7 cm-t használ (modell). -->

## 5. Tévhit: öröklődik = nem változtatható?
Hasonlat: ugyanazt a magkeveréket sovány és dús talajba vetjük. Egy tálcán belül a különbség csak a magokból jön: ott az örökölhetőség 100 %. ==A két tálca különbsége viszont csak a talajtól függ.== Húzd a csúszkát! Az örökölhetőség a különbségek forrásáról szól, nem arról, mennyire változtatható a jelleg.

### Feliratok
- tévhit 5: Ami öröklődik, azon nem lehet változtatni.
- válasz 5: Magas örökölhetőség mellett is nőhet az egész csoport.
- bal tálca felirat: # talaj
- jobb tálca felirat: # talaj
- talaj csúszka: a jobb tálca talaja
- talaj sovány: sovány
- talaj közepes: közepes
- talaj dús: dús
- ugyanazok a magok felirat: ugyanaz a 9 mag mindkét tálcában
- tálcán belül felirat: tálcán belül: csak a mag számít
- tálcák között felirat: a két tálca között: csak a talaj
- átlag felirat: átlag

## 6. Tévhit: „a magasság génje”
Egy {Yengo közlés}-ben megjelent vizsgálat {GWAS résztvevők} ember **genomjában** (teljes DNS-állományában) kereste a magassággal együtt járó eltéréseket. {magasság génváltozatai} független **génváltozatot** talált, ==mindegyik csak kicsit hat==. Az európai származású mintákban együtt a különbségek {magyarázott hányad}-át magyarázzák, más származású mintákban kevesebbet. Az ikrekből becsült örökölhetőség maradékának eredete még kutatás tárgya.

### Feliratok
- tévhit 6: Megtalálták A magasság génjét.
- válasz 6: Sok ezer génváltozat – mindegyik kis hatással.
- genom felirat: a genom – a jelölt helyek nem valódiak
- változatok számláló felirat: # génváltozat
- sáv cím felirat: a magasság különbségei egy népességben = 100 %
- sáv snp felirat: # változat: #
- sáv hapmap felirat: minden gyakori változat: #
- sáv iker felirat: ikervizsgálatok (férfiak): #
- sáv maradék felirat: a különbség oka kutatás tárgya
- forrás yengo felirat: Forrás: Yengo és mtsai, Nature 2022 (európai származású minták)

### Adatok
<!-- forrás (az alábbiakra): L. Yengo és mtsai: A saturated map of common genetic variants associated with human height.
     Nature 610, 704–712 (2022), doi:10.1038/s41586-022-05275-y (CC BY 4.0, PMC9605867), összefoglaló, megnézve
     2026-12-16: 5,4 millió ember, 12 111 független SNP, 7209 genomszakasz; a mintán kívüli becslésben a 12 111 SNP (az
     összes HapMap3 SNP) az európai származású népességekben a fenotípusos variancia 40 %-át (45 %-át) magyarázza, más
     származásúakban kb. 10–20 %-át (14–24 %-át). A lecke a más származású minták számát szándékosan NEM írja ki
     (terv 1.3), csak azt, hogy kevesebb. -->
- Yengo közlés: 2022
- GWAS résztvevők: 5,4 millió
- magasság génváltozatai: 12 111
- magyarázott hányad: 40 %
- minden gyakori változat hányada: 45 %

## 7. Hajlam és küszöb
A **hajlam** egy betegségre való fogékonyság. A **küszöbmodellben** sok gén és a környezet kis hatásai összeadódnak, a betegség a küszöb fölött jelenik meg. ==Tolj a környezeten: a gének ugyanazok==, a küszöb fölöttiek száma mégis megduplázódhat. Kitalált betegség, egyszerűsített modell.

### Feliratok
- kérdés 7: Ha a gének nem változnak, változhat-e a kockázat?
- környezet csúszka: környezet: kedvezőbb ← → kedvezőtlenebb
- gének csúszka: gének a népességben
- változatlan felirat: változatlanok
- szórás felirat: szórás
- tengely fogékonyság: fogékonyság (hajlam) →
- küszöb felirat: küszöb
- fölötte felirat: a küszöb fölött: # fő / # (# %)
- szorzó felirat: a kiinduló × #
- gének zár felirat: gének: ugyanazok
- környezet nyíl felirat: környezet
- pötty felirat: egy pötty = egy kitalált ember
- összeg felirat: # gén + környezet kis hatásai összeadva
- modell korlát felirat: egyszerűsítés: a hatások itt csak összeadódnak, a valóságban kölcsönhatnak is

### Adatok
<!-- forrás (az alábbiakra): kitalált példa, modell (D. S. Falconer: The inheritance of liability to certain diseases, estimated from the
     incidence among relatives. Annals of Human Genetics 29, 51–76 (1965), doi:10.1111/j.1469-1809.1965.tb00500.x –
     a küszöbmodell eredete). Saját számolás: küszöb = Φ⁻¹(0,98) = 2,054 szórás; 4 % a küszöb fölött, ha az eloszlás
     2,054 − 1,751 = 0,303 szórással tolódik. A lecke L.checks() újraszámolja. -->
- kitalált betegség gyakorisága: 2 %
- modellnépesség: 1000
- gének a modellben: 40
- környezeti eltolás a duplázáshoz: 0,30

## 8. Kétszeres kockázat – mennyi az?
Tévhit: „Ha a szüleimnek megvolt, nekem is meglesz.” Egy érintett rokon a harangot csak kicsit tolja jobbra: ==a legtöbben így is a küszöb alatt maradnak==. A „kétszeres kockázat” itt 100-ból 2 helyett 4 embert jelent. Kapcsolj a relatív és az abszolút nézet között!

> megjegyzés: Egyéni kockázatról orvos ad tanácsot; a lecke nem becsül ilyet.

### Feliratok
- tévhit 8: Ha a szüleimnek megvolt, nekem is meglesz.
- válasz 8: A hajlam valószínűség, nem sors.
- relatív gomb: relatív nézet
- abszolút gomb: abszolút nézet
- csoport A felirat: nincs érintett rokon
- csoport B felirat: van érintett szülő
- száz felirat: # / 100 ember
- relatív felirat: kétszeres kockázat: × #
- abszolút felirat: + # ember 100-ból
- nem beteg felirat: # ember 100-ból így sem lesz beteg
- tengely száz: érintettek 100 emberből

### Adatok
<!-- forrás (az alábbiakra): kitalált példa (terv 3., 13. brief, 8. lépés); a szorzót és a különbséget a lecke számolja. -->
- alapkockázat: 2
- kétszeres kockázat: 4

## 9. Összefoglalás
Az **örökölhetőség** a különbségeket bontja fel egy népességen belül; nem mondja meg, mennyire változtatható egy jelleg. Magas örökölhetőség mellett is {férfiak növekedése} a különbség egy évszázad alatt. A **hajlam** valószínűség: ==a gének és a környezet együtt döntik el, ki kerül a küszöb fölé.==

### Feliratok
- összegzés cím: Gének és környezet – együtt
- ö1 cím: egy évszázad
- ö1 szöveg: az egész harang eltolódott: +# cm
- ö2 cím: ikrek
- ö2 szöveg: örökölhetőség férfiaknál: #
- ö3 cím: hajlam
- ö3 szöveg: a környezet a küszöb fölötti részt változtatja
- ö fő: Az örökölhetőség a különbségekről szól egy népességen belül – nem arról, mennyire változtatható egy jelleg.

<!-- Vitatott / bizonytalan pontok:
- Örökölhetőség: népességenként, nemenként, évjáratonként eltér (férfiak 0,69–0,84, nők 0,53–0,78 – Jelenkovic 2016;
  férfiak 0,87–0,93 AE-modellben, nők 0,68–0,84 ACE-modellben – Silventoinen 2003, csak összefoglaló). A lecke
  tartományt mutat, és két forrást ad. Az ikermódszer feltevései (azonos közös környezet a két ikertípusnál, nincs
  párválasztási hasonlóság) vitathatók; a Jelenkovic-cikk maga is jelzi, hogy a szülők magasság szerinti
  párválasztása a közös környezeti hányadot felfelé torzíthatja, és hogy a magasság többnyire önbevallásos.
- Az ikerkorrelációk (0,88 és 0,52) visszaszámoltak az ACE-hányadokból (modell), nem közölt mérési értékek.
- A „hiányzó örökölhetőség” (ikerbecslés ↔ génváltozatokkal magyarázott hányad) oka kutatás tárgya: „nyitott
  kérdés” bélyeg. A Yengo-cikk szerint a gyakori változatok a 40–50 %-ot közel teljesen lefedik az európai
  származású mintákban; a maradék lehet ritka változat, a modellek feltevéseiből eredő eltérés stb. – lektor.
- A harang szélessége (7 cm) és a „családok” rangsora modell: az NCD-RisC csak átlagot és bizonytalansági sávot közöl.
  A pöttyök azt mutatják, hogy egyenletes környezeti javulásnál a harangon belüli sorrend maradhat – ez nem mért adat.
- A 1996-os évjárat sávja széles (173,7–180,9 cm), mert erre az évjáratra kevés felnőttkori mérés jut.
- „Négy nemzedék alatt egy népesség génjei nem változnak ennyit”: az NCD-RisC-cikk (bevezetés, PMC4961475,
  2026-12-16) szerint „bár a magasság az egyik legjobban öröklődő emberi jelleg”, a népességek közti különbségeket
  nem genetikai, környezeti tényezőknek tulajdonítják – különösen a magzati fejlődésnek, a gyermek- és serdülőkori
  táplálkozásnak és fertőzéseknek (saját fordítás, kivonatosan). Vándorlás és párválasztás kis mértékben hathat –
  lektor.
- A küszöbmodell és a kétszeres kockázat kitalált példa; betegségnév nincs.
- (ellenőrizendő maradt, ezért kihagyva): a Yengo-cikkben az egyes változatok tipikus hatásnagysága (mm-ben).
- Más származású minták magyarázott hányada (10–20 %) a forrásban szerepel, de a terv 1.3 szerint a lecke nem írja ki.
- > tervjavítás: Silventoinen 2003 – a férfiak 0,87–0,93-as tartománya az AE-modellből való, nem az ACE-ből; az ACE
  a nők 0,68–0,84-es tartományára vonatkozik (a brief mindkettőt ACE-nek írja).
- > tervjavítás: az NCD-RisC sávja 95 %-os hihetőségi (credible) intervallum; a brief csak az 1996-os sávot adja, a
  lecke az 1896-osat is mutatja (férfiak 163,8–168,8 cm, nők 151,0–155,5 cm).
-->

<!-- licenc: NCD-RisC (2016): a cikk CC BY 4.0 (eLife); a ncdrisc.org CSV-fájlnak nincs külön licence (a webhely
     lábléce: „© NCD Risk Factor Collaboration. All Rights Reserved”), ezért a lecke a sorból csak 8 számot idéz
     (két évjárat, két nem, átlag és sáv), forrásmegjelöléssel – adatsort nem közöl. Jelenkovic és mtsai (2016):
     CC BY 4.0 (eLife), 2. táblázat 54 értéke és 1. táblázat 1 értéke megjelöléssel. Yengo és mtsai (2022):
     CC BY 4.0, 5 szám idézéssel. Silventoinen és mtsai (2003): 3 szám idézéssel (összefoglaló). Minden ábra saját
     rajz. -->

<!-- Szakmai ellenőrzés: humángenetikus, dátum: –, ajánlás verziója: – (még nincs lektorálva: az örökölhetőség
     definíciója és a „nem a változtathatóságot méri” megfogalmazás, az ikermódszer és a visszaszámolt korrelációk, a
     küszöbmodell leírása, a génváltozatokkal magyarázott hányad és a „nyitott kérdés” mondata, a „négy nemzedék”
     mondat; az etikai határok: nincs rassz, etnikai csoport, intelligencia, viselkedési jelleg) -->
