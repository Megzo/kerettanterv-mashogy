# Hogyan lett két év alatt vastagabb a pintyek csőre?
tantárgy: Biológia · évfolyam: 9–10. · témakör: 9. A biológiai evolúció

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/biologia-9-10/09-populaciogenetika.md

  A pintyek mért adatait (átlagos csőrmélység, örökölhetőség, madárszám), a Hardy–Weinberg-modell, az öt emeltyű és a
  sodródás paramétereit, a páronkénti DNS-eltéréseket és Lewontin számait a lecke az animációban is használja
  (pötty-hisztogram, görbék, törzsfa, térkép, sáv). A feliratokban a # jel helyére a lecke számot ír.
-->

## Közös

### Feliratok
- modell bélyeg: modell
- vázlat bélyeg: vázlat · az eloszlás sematikus, az átlagok mértek
- kitalált bélyeg: kitalált adat · tízszeresen sűrítve
- tévhit címke: TÉVHIT
- valójában címke: VALÓJÁBAN
- allél jelek: A és a: egy gén két allélja
- tengely nemzedék: nemzedék
- tengely p: az A allél gyakorisága (p)
- új futás gomb: Új véletlen futás

## 1. Tippelj: aszály a szigeten
A Galápagos-szigeteki Daphne Major **közepes földipintyei** magvakat esznek. {aszály éve} nagy aszály jött: elfogytak az apró magvak, maradtak a kemény termések. ==A túlélők csőre vastagabb, vékonyabb vagy ugyanolyan lett?== És mennyi idő alatt? Tippelj!

> megjegyzés: Közepes földipinty: *Geospiza fortis*, a Darwin-pintyek egyike.

### Feliratok
- kérdés 1: Aszály a szigeten – milyen csőr marad életben?
- csőrmélység: csőrmélység
- csőrmélység magyarázat: a csőr magassága a tövénél
- apró magvak: apró, puha magvak
- kemény termés: kemény, tüskés termés
- aszály: #: aszály
- pinty neve: közepes földipinty
- tipp kérés: Milyen lett a túlélők csőre?
- tipp 1: vastagabb
- tipp 2: vékonyabb
- tipp 3: ugyanolyan
- tipp gomb 1: vastagabb
- tipp gomb 2: vékonyabb
- tipp gomb 3: ugyanolyan
- tipp gombok: Válassz a panel gombjaival!
- válasz 1: Jó tipp: a vastagabb csőrű madarak élték túl nagyobb arányban.
- válasz 2: Fordítva történt: a vékonyabb csőrűek pusztultak el nagyobb arányban.
- válasz 3: Nem így lett: a túlélők csőre átlagosan vastagabb volt.
- válasz közös: És nem évmilliók alatt: a következő nemzedék csőre már két év múlva átlagosan kb. # %-kal mélyebb volt.
### Adatok
- aszály éve: 1977
<!-- Daphne Major (Galápagos): a Grant házaspár (Peter és Rosemary Grant) 1973 óta kutatja a szigeten a Darwin-pintyeket. Az 1977-es aszályban az apró, puha magvak elfogytak; a megmaradt nagy, kemény termések (Tribulus cistoides – a királydinnye nemzetség egy faja) feltöréséhez nagy, mély csőr kellett. Forrás: Boag és Grant 1981, Science 214: 82–85 (az elsődleges közlés); Grant 1986, Ecology and Evolution of Darwin's Finches (Princeton); PBS NOVA összefoglaló: „more than 1,000 of the 1,200 G. fortis finches on the island died”, a túlélők utódainak csőre „4 percent larger”. A „közepes földipinty” magyar név ellenőrizendő (lektor). -->

## 2. Honnan tudjuk? Daphne Major, 1977
A **Grant** házaspár csapata szinte minden madarat megmért. Az aszályban a {pintyek 1976} pintyből ==több mint {elpusztult} elpusztult==, a mélyebb csőrűek gyakrabban maradtak életben. A csőrmélység **örökölhető**: az utód hasonlít a szüleire. Az **örökölhetőség** (h²) megmondja, a túlélők átlagos előnyéből (S) mennyit kap meg az utódnemzedék. Húzd a csúszkát!

### Feliratok
- kérdés 2: Honnan tudjuk? Mérés a Daphne Majoron
- sor 1976: Csőrmélység az aszály előtt (1976)
- tengely csőr: csőrmélység (mm)
- madárszám: kb. # madár
- túlélőszám: ebből kb. # túlélő (piros)
- átlag 1976: átlag: # mm
- átlag túlélők: túlélők: # mm
- sor 1978: Az 1978-ban kikelt utódok
- átlag utódok: mért: # mm
- jósolt: jósolt: # mm
- pötty felirat: 1 pötty = 10 madár; piros: túlélte az aszályt
- egyenlet cím: Tenyésztői egyenlet: R = h² · S
- sor S: S = # − # = # mm
- sor h2: h² = #
- sor R: R = # · # = # mm
- sor jósolt: jósolt: # + # = # mm
- sor mért: mért utódátlag: # mm
- egyezik: A jóslat egyezik a méréssel!
- nem egyezik: Ez a h² nem illik a méréshez.
- tévhit 2: A pintyek csőre megnőtt, mert kemény magot kellett törniük.
- valójában 2: Egyetlen madár csőre sem nőtt meg: a pöttyök nem mozdulnak, csak eltűnnek. Nem az egyed változik, hanem a populáció átlaga.
- örökölhetőség csúszka: örökölhetőség (h²)
### Adatok
- pintyek 1976: kb. 1200
- elpusztult: 1000
- pötty madár: 10
- túlélők aránya: 15 %
- csőrmélység 1976: 9,31 mm
- túlélők csőrmélysége: 9,84 mm
- utódok csőrmélysége: 9,70 mm
- utódok éve: 1978
- örökölhetőség: 0,78
- vázlat szórás: 0,9 mm
- utódok pöttyei: 60
<!-- Csőrmélységek (Geospiza fortis, Daphne Major): az aszály előtti populáció átlaga 9,31 mm, a túlélőké (akik 1978-ban költöttek) 9,84 mm, az 1978-ban kikelt utódoké 9,70 mm; az örökölhetőség (utód–középszülő regresszió meredeksége, 1976) 0,78 – D. Stratton: Case Studies in Evolutionary Ecology, 5. fejezet (Vermonti Egyetem, kurzusjegyzet), az adatok Grant 1986 nyomán. Levezetve: S = 0,53 mm, R = h²·S = 0,41 mm, jósolt utódátlag 9,72 mm (a mért 9,70 mm). Az utódok átlaga 9,70 / 9,31 = 1,042 → kb. 4 %-kal nagyobb (egyezik a PBS NOVA „4 percent” adatával; abszolút értékben 0,39 mm ≈ kb. 0,4 mm). A terv 9,2 / 9,9 / 9,7 mm-es értékei (Open University OpenLearn, Grant és mtsai 2003 nyomán) ugyanennek a kerekített, más mintán számolt változatai; a lecke a Stratton-féle (Grant 1986) értékeket használja, mert azokhoz az örökölhetőség is megvan. Madárszám: kb. 1200 G. fortis, ebből több mint 1000 elpusztult (PBS NOVA); az OpenLearn szerint „kb. 1400-ról néhány százra” két év alatt – a számlálás időpontjától függ. A pöttyök eloszlása VÁZLAT: 120 pötty (1 pötty = 10 madár), normális kvantilisekből 0,9 mm-es szórással (szemléltető érték, nem mért); a 18 túlélő pöttyöt seedelt, a csőrmélységgel exponenciálisan növő súlyú sorsolás választja, a meredekséget a lecke úgy keresi, hogy a túlélő pöttyök átlaga 9,84 mm legyen (±0,02 mm, L.checks). Az utódpöttyök száma (60) szemléltető. -->

## 3. Génkészlet és Hardy–Weinberg
Egy gén változatai az **allélok**; a populáció összes allélja a **génkészlet**: golyók egy tartályban. Az A aránya p, az a-é q = 1 − p. Véletlen párosodásnál a genotípusok aránya:
képlet: p^2 + 2pq + q^2 = 1
Ez a **Hardy–Weinberg-szabály** ({Hardy–Weinberg éve}). ==Evolúciós tényező nélkül p nem változik.==

### Feliratok
- kérdés 3: Génkészlet és Hardy–Weinberg-szabály
- génkészlet: a génkészlet: 100 allél
- allél A db: # db A allél
- allél a db: # db a allél
- két golyó: két véletlen golyó → egy utód
- oszlop cím: a genotípusok aránya
- sor pq: p = #   q = #
- sor genotípusok: AA: p² = #   Aa: 2pq = #   aa: q² = #
- következő p: következő nemzedék: p = p² + pq = # + # = #
- domináns fenotípus: Ha A domináns, a jellege # utódon látszik…
- nem nő: …mégsem terjed: p nem nő magától. Ez a tévhit cáfolata.
- hw feltétel: feltétel: nagy populáció, véletlen párosodás, nincs evolúciós tényező
- p csúszka: az A allél gyakorisága (p)
### Adatok
- Hardy–Weinberg éve: 1908
- HW kezdő p: 0,2
<!-- G. H. Hardy: Mendelian proportions in a mixed population, Science 28 (1908): 49–50; W. Weinberg: Über den Nachweis der Vererbung beim Menschen (1908) – egymástól függetlenül. A „domináns allél magától elterjed” tévhit éppen Hardy cikkének kiindulópontja volt (Yule kérdése a 3 : 1 arány tartósságáról). A golyótartó 100 allélt (50 egyedet) jelöl; a csúszka 0,1-es lépésben állítja p-t, így a golyók száma pontosan 100 · p, és p², 2pq, q² két tizedesre pontos (a négyzet cellái, az oszlopok és a képlet nem kerekítenek el egymástól). -->

## 4. Öt emeltyű
A Hardy–Weinberg-egyensúlyt öt **evolúciós tényező** mozdítja el: **mutáció** (új allél), **szelekció** (torzított sorsolás), **sodródás** (véletlen sorsolás), **génáramlás** és **nem véletlen párválasztás**. ==Melyik változtatja meg p-t, és melyik csak a genotípusok arányát?==

> megjegyzés: A szelekciót az ember is végezheti: ez a fajtanemesítés.

### Feliratok
- kérdés 4: Öt emeltyű: mi mozdítja el a génkészletet?
- tartály p: p = #
- emeltyű 1: mutáció
- emeltyű 2: szelekció
- emeltyű 3: sodródás
- emeltyű 4: génáramlás
- emeltyű 5: párválasztás
- emeltyű gomb 1: Mutáció
- emeltyű gomb 2: Szelekció
- emeltyű gomb 3: Sodródás
- emeltyű gomb 4: Génáramlás
- emeltyű gomb 5: Párválasztás
- mind ki gomb: Mind ki
- kapcsold: Kapcsold a panelen!
- hw vonal: kezdő p
- genotípus cím: AA : Aa : aa most és Hardy–Weinberg szerint
- jel tömör: tömör: a modell
- jel szaggatott: szaggatott: p² : 2pq : q²
- mesterséges cím: Mesterséges szelekció
- mesterséges szöveg: A nemesítő választja ki, melyik egyed szaporodjon – a sorsolást ő torzítja. Így lett a vadkáposztából karfiol, brokkoli és kelbimbó, a farkasból sokféle kutyafajta. Ugyanaz a folyamat, csak a „szelektor” az ember.
- eltúlzott: Minden hatás eltúlzott, hogy 60 nemzedék alatt látszódjon.
### Adatok
- emeltyű kezdő p: 0,5
- mutáció üteme: 2 %
- szelekció erőssége: 20 %
- sodródás N: 30
- vándorlók aránya 4: 5 %
- másik tartály p: 0,1
- párválasztás F: 0,5
<!-- Modell (didaktikus, eltúlzott paraméterekkel): nemzedékenként mutáció (A → a, u = 2 %; a valódi mutációs ráta génenként kb. 10⁻⁵–10⁻⁶ nemzedékenként), párosodás F beltenyésztési együtthatóval (AA = p² + Fpq, Aa = 2pq(1 − F), aa = q² + Fpq – a nem véletlen párválasztás egyszerű modellje: rokonok vagy hasonlók párosodnak), szelekció (AA : Aa : aa rátermettség 1 : 0,9 : 0,8), génáramlás (az allélok 5 %-a a p = 0,1-es tartályból jön), sodródás (2N = 60 allél binomiális sorsolása). A nem véletlen párválasztás egyedül nem változtatja p-t, csak a heterozigóták arányát (L.checks). A vadkáposzta (Brassica oleracea) változatai és a kutya (a szürke farkas háziasított alakja) a mesterséges szelekció tankönyvi példái. -->

## 5. Sodródás: a véletlen is evolúció
Húsz populáció indul p = 0,5-ről, szelekció nélkül – csak a véletlen sorsol. ==Kis populációban a futások szétfröccsennek==: egy allél eltűnik, vagy **egyeduralkodó** lesz. Tippelj: 20 vagy 1000 egyednél hamarabb? Állítsd az N-t! Egy új futás más lesz.

> megjegyzés: A 7–8. osztályban a sáskák színén láttuk; itt az allélgyakoriságon.

### Feliratok
- kérdés 5: Sodródás: ha csak a véletlen dönt
- N kiírás: N = # egyed
- nemzedék kiírás: #. nemzedék
- eltűnt: # futásban eltűnt az A
- egyeduralkodó: # futásban csak A maradt
- kevert: # futásban még kevert
- véletlen bélyeg: modell · véletlen futások
- tipp 5: Tippelj: N = 20-nál vagy 1000-nél tűnik el hamarabb egy allél?
- tipp 5 válasz: Kis populációban: ott a véletlen sorsolás nagyot ugrik.
- palacknyak cím: Palacknyak
- palacknyak szöveg: Ha egy populáció egy időre nagyon kicsi lesz, a túlélők génkészlete véletlenül eltérhet az eredetitől.
- alapító cím: Alapító hatás
- alapító szöveg: Ha néhány egyed új helyet népesít be, csak az ő alléljaik kerülnek az új populációba.
- új sziget: új hely
- N csúszka: populációméret (N)
### Adatok
- kezdő N: 20
- kezdő p: 0,5
- futások száma: 20
- nemzedékek: 100
<!-- Wright–Fisher-modell: minden nemzedék 2N allélja az előző nemzedék allélgyakoriságával binomiálisan sorsolódik (kis 2N-nél egyenként; a ritkább allél felől inverz eloszlásfüggvénnyel; ha mindkét várható szám ≥ 30, normális közelítéssel). Az N a csúszkán 10, 20, 50, 100, 200, 500 vagy 1000. A seed rögzített (hash-elt), az „Új véletlen futás” gomb új seedet ad. Elmélet: p = 0,5-ről a rögzülés várható ideje kb. 2,8 · N nemzedék (Kimura és Ohta 1969: −4N(p ln p + q ln q)); N = 20-nál kb. 55, N = 1000-nél kb. 2800 nemzedék – ezért 100 nemzedék alatt N = 1000-nél egy futás sem rögzül (L.checks). A 7–8/03 lecke a sodródást egy folytonos tulajdonság (sáskaszín) ingadozásán mutatta. -->

## 6. Génáramlás: két sziget
Két szigeten két populáció él. Ha egyedek vándorolnak köztük, a génkészletek keverednek: ez a **génáramlás**, és ==összetartja a populációkat==. Húzd nullára: elszigetelve a két sziget génkészlete külön úton jár. Sok-sok nemzedék alatt annyira eltérhetnek, hogy már nem tudnak egymással szaporodni: új faj keletkezik.

### Feliratok
- kérdés 6: Génáramlás: mi tartja össze a populációkat?
- 1. sziget: 1. sziget
- 2. sziget: 2. sziget
- sziget p: p = #
- vándorlók: vándorlók: # % nemzedékenként
- különbség: a két p különbsége most: #
- elszigetelés cím: Elszigetelés → új faj (makroevolúció)
- elszigetelés szöveg: Génáramlás nélkül a két génkészlet szétválik: sodródás, más mutációk és más szelekció viszi őket. Ha a különbség akkora lesz, hogy a két populáció egyedei már nem szaporodnak egymással, két faj lett. A Galápagos pintyfajai is így válhattak szét.
- modell 6: 2 × 50 egyed; sodródás és vándorlás, szelekció nincs
- vándorlás csúszka: vándorlók aránya
### Adatok
- szigetek N: 50
- 1. sziget p: 0,8
- 2. sziget p: 0,2
- nemzedékek 6: 200
- vándorlók aránya kezdő: 0 %
<!-- Modell: két Wright–Fisher-populáció (N = 50), nemzedékenként a génkészlet m-ed része a másik szigetről jön (szimmetrikus vándorlás), utána sodródás. Elszigetelve (m = 0) a két p egymástól függetlenül vándorol, és többnyire más-más allél rögzül; m = 5–10 %-nál a két görbe együtt mozog. A fajképződés mondata a biológiai fajfogalom szerinti szaporodási elszigetelődésről szól; a Darwin-pintyek szétválásában a szigetek közti elszigeteltség és a csőrméret szerinti párválasztás is szerepet játszott (Grant és Grant 2008, How and Why Species Multiply). -->

## 7. Molekuláris törzsfa
Minél régebben vált el két faj, annál több DNS-eltérés gyűlt fel. A páronkénti eltérésekből fa építhető: ==keresd a legkisebb számot==, kattints rá: ez a pár vált el utoljára. Az elágazások ==közös ősök==: egyik mai faj sem a másik őse. Az ember egy ág, nem a csúcs.

> megjegyzés: 7–8.-ban a fa testfelépítésből készült, itt DNS-ből.

### Feliratok
- kérdés 7: Ki kinek a legközelebbi rokona? A DNS megmondja
- összevetés cím: Egy szakasz összevetése: az eltérés pirossal
- eltérés fej: eltérés
- eltérésszám: #
- fa E: ember
- fa Cs: csimpánz
- fa G: gorilla
- fa O: orangután
- rövid E: E
- rövid Cs: Cs
- rövid G: G
- rövid O: O
- szekvencia E: TGGCCAACGG ATCTTCCCAA CATAGCCTGG CCGGATATAT
- szekvencia Cs: TAGCCAACAG ATCTTTCCAA CATAGCCCGG CTGGATATAT
- szekvencia G: CGGCCAATAG ATTTTCCCAA CATAGCCTGG CTGGGTATAT
- szekvencia O: TGACTAGTAG GTCTTCCTAA CATAGCTTAG CTGAACATAT
- mátrix cím: Mért eltérés (%): kattints a legkisebbre!
- kattints: Kattints a legkisebb számra!
- átlag felirat: Az összevont pár távolsága a többitől: a két érték átlaga.
- nem legkisebb: Nem ez a legkisebb – keresd tovább!
- forrás 7: E = ember, Cs = csimpánz, G = gorilla, O = orangután · mért: Chen és Li, 2001
- fa cím: A felépülő törzsfa
- tengely fa: eltérés a közös őstől (%)
- óra sor: Óra: ha az ember–csimpánz elágazás kb. # millió éve volt, az orangutáné #-szor régebbi: kb. # millió év.
- óra figyelmeztet: Becslés: az ütem nem mindig egyenletes.
- összevonás gomb: Összevonás (a legkisebb pár)
- fa újra gomb: Újra
### Adatok
- eltérés E–Cs: 1,24 %
- eltérés E–G: 1,62 %
- eltérés Cs–G: 1,63 %
- eltérés E–O: 3,08 %
- eltérés Cs–O: 3,12 %
- eltérés G–O: 3,09 %
- sűrítés: 10
- ember–csimpánz elágazás: kb. 6,5 millió éve
<!-- Páronkénti DNS-eltérés: F.-C. Chen és W.-H. Li (2001): Genomic divergences between humans and other hominoids and the effective population size of the common ancestor of humans and chimpanzees. Am. J. Hum. Genet. 68: 444–456, 1. táblázat („overall”, Jukes–Cantor-korrekcióval): 53 nem kódoló, nem ismétlődő autoszomális szakasz, összesen 24 234 bázispár; ember–csimpánz 1,24 ± 0,07 %, ember–gorilla 1,62 ± 0,08 %, csimpánz–gorilla 1,63 ± 0,08 %, ember–orangután 3,08 ± 0,11 %, csimpánz–orangután 3,12 ± 0,11 %, gorilla–orangután 3,09 ± 0,11 % (lekérdezve: PMC1235277, 2026-12-04). Egyféle mérőszám (egybázisos eltérés), egy forrásból. Más mérések: a teljes genomban az ember–csimpánz egybázisos eltérés 1,23 % (Chimpanzee Sequencing and Analysis Consortium 2005, Nature 437: 69), a beékelődésekkel és kiesésekkel együtt kb. 4 % (a 7–8/02 lecke ezt említi). A kitalált összevetés: 40 bázis, a négy sor egy kitalált, fakonzisztens törzsfán „mutálódott” (ember–csimpánz 5, ember–gorilla 6, ember–orangután 12 eltérés); tízszeresen sűrítve 1,25 / 1,5 / 3,0 % – a mért értékekhez közel (L.checks). Build-ellenőrzés nincs rajta. Fa: UPGMA (átlagos kapcsolódás), az elágazás magassága a páronkénti eltérés fele. Molekuláris óra: az ember–csimpánz elágazás kb. 6,5 millió éve (TimeTree 5 medián 6,45, a 7–8/04 lecke értéke), az orangután-ág 1,548 / 0,62 ≈ 2,5-szer mélyebb → kb. 16 millió év; ez durva becslés (az ősi polimorfizmus miatt a DNS-eltérés idősebb, mint a fajok szétválása; az irodalmi becslések az orangután-ágra kb. 12–18 millió év között szórnak). -->

## 8. Egy emberi faj
Az ember Afrikában alakult ki. Ahogy csoportjai továbbvándoroltak, minden új helyet kevés **alapító** népesített be – ==Afrikától távolodva csökken a genetikai sokféleség== (sorozatos alapító hatás). A tanterv **nagyrassz** szava a régi, külső jegyek szerinti csoportosítás neve; ma tudjuk: egy emberi faj vagyunk, nincsenek éles határú rasszok.

### Feliratok
- kérdés 8: Egy faj vagyunk – honnan jön a sokféleségünk?
- végpont: #: #
- hely addisz: Kelet-Afrika
- hely párizs: Párizs
- hely fokváros: Fokváros
- hely portmoresby: Új-Guinea
- hely santiago: Chile
- skála kicsi: kisebb sokféleség
- skála nagy: nagyobb
- modell 8: 1000 km-enként új kolónia N alapítóval; % = a kelet-afrikaihoz képest
- lewontin cím: Hol van az emberi genetikai változatosság? (Lewontin, 1972)
- rész 1: # %: egy-egy népességen belül
- rész 2: # %: népességek között, egy régión belül
- rész 3: # %: a régi nagy csoportok között
- egy faj: Egy faj: folytonos változatosság, éles határok nélkül
- forrás 8: Sokféleség és távolság: Ramachandran és mtsai, 2005 – a mért adatok is így csökkennek.
- alapítók csúszka: alapítók száma (N)
### Adatok
- alapítók száma: 40
- telepítési távolság: 1000 km
- populáción belül: 85,4 %
- régión belül: 8,3 %
- régiók között: 6,3 %
<!-- Sorozatos alapító hatás: Ramachandran és mtsai (2005), PNAS 102: 15942–15947 – 53 népesség (HGDP–CEPH), 783 mikroszatellit; a heterozigótaság a kelet-afrikai (Addisz-Abeba) kiindulóponttól mért szárazföldi távolsággal lineárisan csökken (R² = 0,76); a sorozatos alapító-modell ezt visszaadja. A lecke modellje: a megadott pontokon át húzott főkörívek mentén 1000 km-enként egy kolónia, N alapítóval; a várható heterozigótaság alapításonként (1 − 1/(2N))-szeresére csökken (egynemzedékes palacknyak sodródása; a kolóniák közti későbbi génáramlás nincs benne). A végpontok kiírt százaléka modelleredmény, nem mért adat. Lewontin (1972): The Apportionment of Human Diversity, Evolutionary Biology 6: 381–398, 4. táblázat: 85,4 % a népességeken belül, 8,3 % a népességek között egy csoporton belül, 6,3 % a nagy csoportok között (Lewontin a korabeli „rassz”-csoportosítást használta – a lecke ezt „régi nagy csoportok” néven írja). Újabb becslések hasonlók: Rosenberg és mtsai 2002 (Science 298: 2381): 93–95 % egy népességen belül; Winther (2022) újraszámolása szerint Lewontin kerekítései a csoportok közötti részt kissé alábecsülték. A térkép: Natural Earth (közkincs, „Made with Natural Earth”), Equal Earth vetület a Csendes-óceán közepére igazítva, hogy az útvonal ne törjön ketté. -->

## 9. Összefoglalás
- Az evolúció **mérhető**: a pintyek csőre két év alatt kb. 4 %-kal nőtt.
- A populáció génkészlete változik, nem az egyed.
- Evolúciós tényező nélkül p állandó (Hardy–Weinberg).
- Öt emeltyű: mutáció, szelekció, sodródás, génáramlás, párválasztás.
- ==A DNS-eltérésből törzsfa épül==; egy emberi faj vagyunk.

### Feliratok
- kérdés 9: Összefoglalás
- ö1: Mért evolúció
- ö1 x: 1977 aszálya után a pintyek utódainak csőre kb. 4 %-kal mélyebb lett – két év alatt.
- ö2: Génkészlet
- ö2 x: Az evolúció az allélgyakoriság változása a populációban. Tényező nélkül: p² + 2pq + q².
- ö3: Öt emeltyű
- ö3 x: Mutáció, szelekció, sodródás, génáramlás, nem véletlen párválasztás.
- ö4: Közös ősök
- ö4 x: A DNS-eltérésből törzsfa épül; egyik mai faj sem a másik őse.
- ö5: Egy emberi faj
- ö5 x: A sokféleség nagy része népességen belül van; Afrikától távolodva csökken.
- ö6: Tudományos tény
- ö6 x: Az evolúció tény; a részletek (pl. elágazási idők) becslések.

<!-- Vitatott / bizonytalan pontok:
- A pintyadatok (9,31 / 9,84 / 9,70 mm; h² = 0,78) egy tankönyvi feldolgozásból (Stratton, Grant 1986 nyomán) származnak; az elsődleges közlés Boag és Grant 1981 – a lektor vesse össze. Más összefoglalók 9,2 / 9,9 / 9,7 mm-t vagy kb. 1400 madarat írnak.
- A pötty-hisztogram vázlat (a szórás szemléltető); csak az átlagok és a madárszám mértek.
- Molekuláris óra: az orangután-ág kb. 16 millió éves becslése az ember–csimpánz kalibrációból jön; az ősi polimorfizmus és az eltérő mutációs ütem miatt bizonytalan (az irodalom kb. 12–18 millió évet ad).
- Lewontin 85,4 %-a mikroszatellit-előtti (vércsoport- és fehérje-) adatokból jön; az újabb genomikai becslések 85–95 % között vannak – a „nagy része népességen belül” állítás stabil.
- A „nagyrassz” szót a lecke egyszer, a 8. lépésben, magyarázattal használja (terv 5. fejezet, 5. pont); a sávon „régi nagy csoportok” áll.
- Fajnév: „közepes földipinty” – a hazai név a lektorral egyeztetendő.
-->

<!-- Modell-egyszerűsítések és források:
- 2. lépés: a hisztogram vázlat, a túlélők seedelt, csőrfüggő sorsolással; a tenyésztői egyenlet (R = h²·S) a mennyiségi genetika alapképlete, itt a mért értékekkel.
- 3. lépés: Hardy–Weinberg végtelen populációra, véletlen párosodással; a négyzet területe = a genotípus aránya.
- 4. lépés: eltúlzott paraméterű Wright–Fisher-modell (lásd a lépés megjegyzését).
- 5–6. lépés: Wright–Fisher-modell, seedelt; a futások a véletlentől függnek.
- 7. lépés: kitalált, tízszeresen sűrített összevetés (bélyeggel) + mért távolságmátrix (Chen és Li 2001); UPGMA.
- 8. lépés: sorozatos alapító-modell (Ramachandran és mtsai 2005 nyomán), nem illesztett paraméterrel.
- Build-ellenőrzés nélküli szekvenciák: „szekvencia E”, „szekvencia Cs”, „szekvencia G”, „szekvencia O” (kitalált) – az L.checks() a különbségszámukat ellenőrzi.
- Levezetett számok (Python és L.checks(), 2026-12-04): S = 0,53 mm; R = 0,41 mm; jósolt 9,72 mm; utódok +4,2 %; UPGMA: 1,24 → 1,625 → 3,097 %, magasságok 0,62 / 0,8125 / 1,548 %; óra 6,5 · 2,5 ≈ 16 millió év; Lewontin 85,4 + 8,3 + 6,3 = 100 %.
-->

<!-- Szakmai ellenőrzés: evolúcióbiológus vagy biológiai antropológus, dátum: –, ajánlás verziója: – (még nincs lektorálva: a Daphne Major-i számok az elsődleges közléssel (Boag és Grant 1981; Grant 1986), a „közepes földipinty” név, a molekuláris óra becslése (7. lépés), a 8. lépés nyelve – a „nagyrassz” magyarázata, Lewontin számainak megfogalmazása, a sorozatos alapító-modell bemutatása) -->
