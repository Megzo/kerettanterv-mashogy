# Megéri-e lottózni? – Laplace-modell, visszatevéses és visszatevés nélküli mintavétel, várható érték, biztosítás
tantárgy: Matematika · évfolyam: 11–12. · témakör: 11. Valószínűség-számítás

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/matematika-11-12/16-lotto.md
  Feliratban a # jel helyére a lecke számot ír (pl. „# találat” → „3 találat”).

  A „Tippelj!” lépésekben (1. és 5.) a panel első bekezdése a kérdés; a második elmosódva látszik, és csak a tipp
  után válik olvashatóvá.
  Minden valószínűséget, esetszámot és forintösszeget a lecke maga számol a bemenő adatokból (90 szám, 5 húzás,
  szelvényár, visszafizetési arány, nyerőosztályok megoszlása, kitalált biztosítás); ha az itt kiírt érték nem
  egyezik a számolással, piros hibasáv jelez.
  A húzások és a szimulációk rögzített kezdőértékből (seed) számolt álvéletlen sorozatok: minden megnyitáskor
  ugyanaz jön ki; az „új sorozat” gomb új sorozatot kér.
  A lecke nem ösztönöz játékra és nem ítélkezik: a „megéri-e” kérdésre a matematikai válasz a várható érték és
  a kockázat; a döntést a diákra hagyja.
  Kapcsolódó kész leckék (nem ismétli őket): matek 9–10/15 (rulett, nagy számok törvénye, Monty Hall), matek
  7–8/14 (cinkelt kocka), matek 5–6/18 (két kocka összege), matek 9–10/03 (fa-diagram, szorzási elv).
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: számolás
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp! Nézzük, miért!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- kitalált bélyeg: kitalált adat
- modell bélyeg: modell
- mérés bélyeg: mérés
- feltételezett bélyeg: feltételezett érték
- találat sablon: # találat
- te számaid: a te 5 számod
- többi golyó: a többi 85 szám
- új sorozat: új sorozat
- húzás gomb: húzz 5 golyót

### Adatok
- számok száma: 90
<!-- forrás: Ötöslottó játék Részvételi Szabályzata, érvényes 2026. november 24-től, 3. § (1)–(3) („90 számból …
     5 számnak”, „az 5 szám kiválasztása visszatevés nélkül történik a 90 db-os számkészletből”),
     https://bet.szerencsejatek.hu/cmsfiles/df/23/Otoslotto_RSZ_2026_11_24_tol-1.pdf, letöltve: 2026-12-16 -->
- húzott számok: 5
<!-- forrás: ugyanott, 3. § (2)–(4) -->
- szelvény ára: 500 Ft (2026, frissítendő)
<!-- forrás: ugyanott, 8. § (1): „a 2026. augusztus 08-i, illetve azt követő sorsolásokon résztvevő alapjátékok
     alapdíja 500 Ft” (előtte 400 Ft), letöltve: 2026-12-16. Sajtóhír: Infostart/MTI, 2026-06-24,
     https://infostart.hu/belfold/2026/06/24/dragulnak-a-lottojatekok (a számsorsjátékok alapára 500 Ft „az augusztus
     3-i sorsolásoktól” – az ötöslottóra a szabályzat augusztus 8-át írja). -->

## 1. Hány szelvény van?
Az ötöslottón {számok száma} számból {húzott számok} számot húznak ki, és te is {húzott számok} számot jelölsz meg. ==Szerinted hányféle szelvényt lehet kitölteni?== Tippelj!

Pontosan {összes szelvény}. Ha mindegyik egy {négyzet oldala} oldalú négyzet lenne, egymás mellé ragasztva egy {fal oldala} oldalú falat borítanának be. A te szelvényed ebből egyetlen pötty.

### Feliratok
- tipp 1 kérdés: Hányféle ötöslottó-szelvényt lehet kitölteni?
- tipp 4 millió: kb. 4 millió
- tipp 44 millió: kb. 44 millió
- tipp 440 millió: kb. 440 millió
- számtábla felirat: a te szelvényed
- összes sablon: # különböző szelvény
- fal sablon: # m × # m
- ember sablon: # m
- egy szelvény felirat: 1 szelvény = 1 mm²
- kinagyítva felirat: kinagyítva

### Adatok
- összes szelvény: 43 949 268
<!-- forrás: a lecke számolja: (90 alatt az 5) = 90 · 89 · 88 · 87 · 86 / 120 (Pythonnal is ellenőrizve, 2026-12-16) -->
- saját számok: 7; 23; 41; 58; 86
<!-- forrás: kitalált példa (egy tetszőleges szelvény) -->
- négyzet oldala: 1 mm
<!-- forrás: szemléltető választás -->
- fal oldala: 6,63 m
<!-- forrás: a lecke számolja: √43 949 268 mm ≈ 6629 mm ≈ 6,63 m -->
- ember magassága: 1,7 m
<!-- forrás: szemléltető kerek érték (felnőtt ember a méretarányhoz), nem mért adat -->

## 2. A Laplace-modell
**Klasszikus valószínűségi modell:** ha minden kimenetel egyformán valószínű, `P =` kedvező esetek : összes eset (**Laplace-képlet**). Sorrendben `90 * 89 * 88 * 87 * 86 =` {sorrendben húzás} húzás van, de egy ötös `5! =` {sorrendek}-féle sorrendben jöhet. Így (90 alatt az 5) = {összes szelvény}. ==Az 1, 2, 3, 4, 5 is csak egy ezek közül.==

> megjegyzés: **Binomiális együttható:** (n alatt a k) – ennyiféleképpen választhatsz `k` elemet `n` közül.

### Feliratok
- cím 2: Minden ötös egyformán valószínű
- sorrendben sablon: = # sorrendben
- egy ötös sorrendjei: ugyanaz az öt szám, más sorrendben
- sorrendek sablon: # sorrend → 1 szelvény
- tévhit 2: az 1, 2, 3, 4, 5 ritkábban jön ki?
- valójában 2: nem: minden ötös esélye ugyanannyi
- esély sablon: P = 1 : #
- idézet szabályzat: „Valamennyi sorsolási eredmény egymással megegyező valószínűséggel következhet be.”
- idézet forrás: Ötöslottó Részvételi Szabályzat, 10. § (6)

### Adatok
- sorrendben húzás: 5 273 912 160
<!-- forrás: a lecke számolja: 90 · 89 · 88 · 87 · 86 -->
- sorrendek: 120
<!-- forrás: a lecke számolja: 5! = 1 · 2 · 3 · 4 · 5 -->

## 3. Hány találat? – visszatevés nélkül
Az urnában 5 piros golyó a te számod, 85 szürke a többi. `k` találathoz `k` pirosat választunk az 5-ből és `5 - k` szürkét a 85-ből: ezek a kedvező esetek. A kihúzott golyó kimarad: ez a **visszatevés nélküli mintavétel**. ==Három találat esélye csak 1 : {három találat}.== Húzz sokszor, és vesd össze a mért gyakoriságot a képlettel!

### Feliratok
- cím 3: Hány találatod lesz?
- sok húzás gomb: 10 000 húzás
- húzások sablon: # húzás
- mért sablon: mért: # / # húzás
- log skála felirat: logaritmikus skála: osztásonként 100-szoros
- várakozás sablon: heti 1 szelvénnyel átlagosan # évente egy ötös

### Adatok
- három találat: 1231
<!-- forrás: a lecke számolja: 1 : (43 949 268 / 35 700) ≈ 1 : 1231 -->
- évi sorsolások: 52
<!-- forrás: Részvételi Szabályzat 3. § (1): „hetente szervezett számsorsjáték”; kerekítve 52 hét/év -->
- várható évek: 845 178 év
<!-- forrás: a lecke számolja: 43 949 268 hét : 52 ≈ 845 178 év (egy adott szelvény átlagos várakozási ideje) -->

## 4. Visszatevéssel?
Ha a golyót visszatennénk (**visszatevéses mintavétel**), minden húzásnál `5/90` lenne a piros esélye: `P(k) =` (5 alatt a k) · `(5/90)^k * (85/90)^(5 - k)`. Egy szám kétszer is kijöhetne, 90 golyónál {ismétlődés} eséllyel. ==Nagy urnánál alig más az eredmény, kis urnánál nagyon.== Húzd a csúszkát 10 golyóig!

### Feliratok
- cím 4: Visszatevéssel vagy nélküle?
- urna csúszka: golyók az urnában
- nélkül gomb: visszatevés nélkül
- vele gomb: visszatevéssel
- nélkül jel: visszatevés nélkül
- vele jel: visszatevéssel
- valószínűség tengely: valószínűség
- golyók sablon: # golyó, ebből 5 piros
- ismétlődés sablon: ismétlődő szám visszatevéssel: #
- öt találat sablon: 5 találat: 1 : # nélküle, 1 : # vele
- idézet húzás: a szabályzat szerint: „az 5 szám kiválasztása visszatevés nélkül történik”
- ismétlődő felirat: ismétlődés!

### Adatok
- ismétlődés: 10,7 %
<!-- forrás: a lecke számolja: 1 − 90 · 89 · 88 · 87 · 86 / 90^5 ≈ 0,1069 -->

## 5. Mennyit ér egy szelvény?
Egy alapjáték ára {szelvény ára}. ==Szerinted átlagosan mennyit kapsz vissza belőle nyereményként?== Tippelj!

A szabályzat szerint a befizetések {arány alsó}–{arány felső}-át fizetik ki nyereményként. A **várható érték** a lehetséges értékek valószínűségekkel súlyozott összege: `E = P(2) * n_2 + ... + P(5) * n_5`. {feltételezett arány} esetén ez {várható nyeremény}. **Igazságos** a játék, ha a várható nyereség 0 – itt negatív.

### Feliratok
- tipp 2 kérdés: Egy alapjáték átlagosan mennyit ér vissza nyereményben?
- tipp kb 500: kb. 500 Ft
- tipp 200-300: 200–300 Ft
- tipp kb 20: kb. 20 Ft
- szelvény sablon: egy # Ft-os alapjáték
- nyeremény rész: nyereményre
- egyéb rész: nem nyeremény
- arány csúszka: visszafizetési arány
- oszlop P: valószínűség
- oszlop nyeremény: átlagos nyeremény
- oszlop szorzat: P · nyeremény
- várható sablon: várható érték: ≈ # Ft
- nyereség sablon: várható nyereség: ≈ # Ft
- modell felirat: ha a szelvények véletlenszerűek
- korhatár felirat: Szerencsejátékban csak 18 éven felüliek vehetnek részt.

### Adatok
- arány alsó: 40 %
<!-- forrás: Részvételi Szabályzat 11. § (2): „a nyereményalap 40 és 60%-a között változhat” – az aktuális arányt
     a Szerencsejáték Zrt. az eredményközlésben teszi közzé; ezt nem ellenőriztük (2026-12-16), ezért a lecke
     csúszkán, „feltételezett” bélyeggel adja. Egy régebbi másodlagos forrás 46 %-ot írt. -->
- arány felső: 60 %
<!-- forrás: ugyanott -->
- feltételezett arány: 50 %
<!-- forrás: feltételezett érték (a 40–60 % sáv közepe), nem ellenőrzött adat -->
- megoszlás 40 %: 30; 12; 13; 45
<!-- forrás: Részvételi Szabályzat 11. § (4), 500 Ft-os alapdíj táblázata: az I–IV. nyerőosztály (5, 4, 3, 2 találat)
     részesedése a nyereményekre fordított összegből, %-ban; ugyanígy az alábbi sorok -->
- megoszlás 45 %: 38; 10,5; 11,5; 40
<!-- forrás: ugyanott -->
- megoszlás 50 %: 44; 9,5; 10,5; 36
<!-- forrás: ugyanott -->
- megoszlás 55 %: 49,5; 8,5; 9,5; 32,5
<!-- forrás: ugyanott -->
- megoszlás 60 %: 53,5; 8; 8,5; 30
<!-- forrás: ugyanott -->
- várható nyeremény: 250 Ft
<!-- forrás: a lecke számolja: 50 % · 500 Ft -->

## 6. Tévhit: „esedékes” számok
Tévhit: ==„Ami régen nem jött ki, az most esedékes.”== A golyóknak nincs emlékezetük: minden sorsolás **független** az előzőktől. A gép {szimulált hetek} hetet sorsolt le. A régóta ki nem húzott számok a következő héten is csak `5/90 ~=` {egy szám esélye} eséllyel jönnek. A számválasztás mégis számít: a népszerű számokon (pl. születésnapok) több nyertes osztozik.

### Feliratok
- cím 6: Tévhit: „esedékes” számok
- gyakoriság felirat: a 90 szám gyakorisága
- várt felirat: várt: # alkalom
- hét csúszka: legalább ennyi hete nem jött ki
- x tengely 6: ennyi hete nem húzták ki (legalább)
- y tengely 6: kihúzták a következő héten
- elmélet felirat: elmélet: 5/90 ≈ #
- eset sablon: # esetből # kihúzva: #
- tévhit 6: „most már biztos kijön”

### Adatok
- szimulált hetek: 20 000
<!-- forrás: a szimuláció hossza (a lecke választása) -->
- egy szám esélye: 5,6 %
<!-- forrás: a lecke számolja: 5/90 ≈ 0,0556 -->

## 7. Biztosítás
Kitalált biztosítás: egy háztartást évente {kár esélye} eséllyel ér {kár összege} kár. A várható kár {várható kár}, a díj {éves díj}, így a várható érték a biztosítottnak negatív. Tévhit: ==„negatív várható érték = rossz döntés”.== A biztosítás a ritka, nagy veszteséget kicsi, biztos kiadásra cseréli. Megéri-e? Attól függ, mekkora csapást bírnál el.

### Feliratok
- cím 7: Negatív várható érték – mégis megéri?
- nélküle felirat: biztosítás nélkül
- vele felirat: biztosítással
- háztartások felirat: 100 háztartás egy éve
- kár sablon: # Ft kár
- díj sablon: díj: # Ft
- várható 7 sablon: várható: −# Ft
- legrosszabb sablon: legrosszabb: −# Ft
- díj csúszka: éves díj
- esély csúszka: a kár esélye
- biztosító sablon: a biztosítóé átlagosan: # Ft/háztartás
- tévhit 7: negatív várható érték = rossz döntés?
- valójában 7: a nagy veszteség eltűnik

### Adatok
- kár esélye: 1 %
<!-- forrás: kitalált adat -->
- kár összege: 2 000 000 Ft
<!-- forrás: kitalált adat -->
- éves díj: 25 000 Ft
<!-- forrás: kitalált adat -->
- várható kár: 20 000 Ft
<!-- forrás: a lecke számolja: 1 % · 2 000 000 Ft -->

## 8. 1000 játékos, 10 év
A gép {játékosok} kitalált játékost {évek} évig hetente egy alapjátékkal játszat. A várható érték szerint egy játékos átlagosan {tíz év vesztesége} veszít. ==A tipikus játékos mégis többet: a várható érték jókora része a főnyeremény, amely szinte senkinek nem jut.== Itt az átlag nem a jellemző eredmény.

> megjegyzés: Rulett és nagy számok törvénye: matek 9–10., 15. lecke.

### Feliratok
- cím 8: 1000 játékos, 10 év
- futtat gomb: lefuttatom
- egyenleg tengely: egyenleg 10 év után (ezer Ft)
- játékos tengely: játékosok
- várható jel: várható érték
- átlag jel: a szimuláció átlaga
- játékos sablon: # játékos
- pluszban sablon: pluszban: # játékos
- négyes sablon: 4 találat: # játékos
- ötös sablon: 5 találat: # játékos
- feltéve sablon: feltett összeg: # Ft/fő

### Adatok
- játékosok: 1000
<!-- forrás: a szimuláció mérete (a lecke választása) -->
- évek: 10
<!-- forrás: a szimuláció hossza (a lecke választása) -->
- tíz év vesztesége: 130 000 Ft
<!-- forrás: a lecke számolja: 10 · 52 · 500 Ft · (1 − 50 %) -->

## 9. Összefoglalás
- **Laplace:** egyformán valószínű esetek – kedvező : összes; minden ötös 1 : {összes szelvény}.
- **Visszatevés nélkül:** (5 alatt a k) · (85 alatt az `5 - k`) : (90 alatt az 5); **vele:** a piros esélye minden húzásnál `5/90`.
- **Várható érték:** súlyozott átlag; a lottóé a játékosnak negatív.
- **Kockázat:** ==a döntéshez a várható érték mellett a szóródás is számít== – a döntés a tiéd.

### Feliratok
- össz laplace: Laplace-modell
- össz laplace sor: kedvező : összes
- össz laplace sor 2: minden ötös: 1 : #
- össz nélkül: visszatevés nélkül
- össz vele: visszatevéssel
- össz várható: várható érték
- össz várható sor: 500 Ft-ból ≈ # Ft jön vissza
- össz várható sor 2: igazságos: várható nyereség = 0
- össz kockázat: kockázat
- össz kockázat sor: biztosítás: kicsi biztos kiadás
- össz kockázat sor 2: a ritka, nagy veszteség helyett

<!-- Matematikai ellenőrzés (Pythonnal, pontos törtekkel, python3 -I, 2026-12-16):
  - (90 alatt az 5) = 43 949 268; 90 · 89 · 88 · 87 · 86 = 5 273 912 160; 5! = 120.
  - Visszatevés nélkül P(k) = (5 alatt a k)(85 alatt az 5 − k) / 43 949 268: 0: 0,7463; 1: 0,2304; 2: 0,02247 (1 : 44,5);
    3: 0,000812 (1 : 1231,07); 4: 9,670 · 10⁻⁶ (1 : 103 410); 5: 1 : 43 949 268; összegük pontosan 1.
  - Visszatevéssel P(k) = (5 alatt a k)(5/90)^k(85/90)^(5−k): 0: 0,7514; 1: 0,2210; 2: 0,0260; 3: 0,00153; 4: 4,50 · 10⁻⁵;
    5: 1 : 1 889 568. Ismétlődő szám: 1 − 90 · 89 · 88 · 87 · 86 / 90⁵ ≈ 0,1069. 10 golyós urnában (5 piros):
    5 találat nélküle 1 : 252, vele 1 : 32; ismétlődés 0,6976.
  - 43 949 268 / 52 ≈ 845 178 év; a fele eséllyel nyeréshez (n ≥ lg 0,5 / lg(1 − 1/43 949 268) hét) ≈ 585 833 év
    (a lecke nem írja ki: a logaritmus a 4. témakör anyaga, egy megjegyzésben hozható).
  - √43 949 268 ≈ 6629,4 → 6,63 m.
  - Várható érték: a nyereményekre fordított rész a befizetések r-része (r = 40–60 %), ezért egy alapjáték várható
    nyereménye r · 500 Ft (50 %-nál 250 Ft), a várható nyereség −250 Ft. Az átlagos nyeremény nyerőosztályonként
    (modell: véletlenszerűen kitöltött szelvények, halmozódás és minimumnyeremény nélkül) = részesedés · r · 500 Ft / P(k);
    50 %-nál: 2 találat ≈ 4005 Ft, 3 ≈ 32 316 Ft, 4 ≈ 2 455 989 Ft, 5 ≈ 4 834 419 480 Ft; a szorzatok 90 + 26,25 + 23,75
    + 110 = 250 Ft.
  - Biztosítás: 1 % · 2 000 000 Ft = 20 000 Ft várható kár; díj 25 000 Ft; a biztosítónak átlagosan 5000 Ft marad.
  - 10 év: 520 alapjáték · 500 Ft = 260 000 Ft; várható visszatérülés 50 %-nál 130 000 Ft → várható veszteség 130 000 Ft.
  - Az összes számolt értéket a lecke maga is kiszámolja (BigInt az esetszámoknál), és az L.checks() összeveti.
-->

<!-- Tanári megjegyzések:
  - A brief a 2026-os árváltozást az „augusztus 3-i sorsolásoktól” írta (Infostart); az ötöslottó részvételi
    szabályzata (2026. november 24-től) az augusztus 8-i sorsolástól írja az 500 Ft-os alapdíjat.
  - A visszafizetési arány a szabályzat szerint 40–60 % között változhat; az aktuális értéket nem ellenőriztük, ezért
    csúszkán, „feltételezett” bélyeggel szerepel. A nyerőosztályok megoszlása a szabályzat 500 Ft-os táblázatából
    való (a 40, 45, 50, 55, 60 %-os sorok).
  - Egyszerűsítés: a halmozódást (ha nincs nyertes), a nyerőosztályok összevonását és a legkisebb nyeremény
    szabályát a modell nem követi; az „átlagos nyeremény” véletlenszerűen kitöltött szelvényekkel számolt átlag.
    A valódi nyeremény attól is függ, hányan játsszák ugyanazokat a számokat.
  - A korhatár: a szabályzat 11. § (6) szerint 18 év alatti játékos nyereményre nem jogosult; a szerencsejatek.hu
    oldalán: „Szerencsejátékban csak 18 éven felüliek vehetnek részt!” (megnyitva: 2026-12-16).
  - A biztosítás kitalált; valódi biztosító, termék nincs. A lecke tanácsot nem ad.
  - A (n alatt a k) jelölés a panelen szöveggel, a vásznon kétszintes zárójeles alakban szerepel.
-->
