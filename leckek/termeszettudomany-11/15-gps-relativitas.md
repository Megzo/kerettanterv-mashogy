# Miért kell a GPS-nek Einstein? – idődilatáció, gravitációs időeltolódás, atomórák
tantárgy: Természettudomány · évfolyam: 11. · témakör: 7. Kozmikus környezetünk · programok: Fizika 3., Fizika 5., Fizika 7.

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/termeszettudomany-11/15-gps-relativitas.md

  A modell (a lecke kódja számolja, a Közös adatokból):
  - körpálya, a Föld gömb alakú tömegpont (GM); a műhold órájának eltérése a tengerszinti (geoid) órához képest,
    naponta (86 400 s), a Föld középpontjához rögzített, nem forgó (ECI) vonatkoztatási rendszerben:
      sebességi tag:     −GM / (2 r c²)                       (= −v²/(2c²), v² = GM/r)
      gravitációs tag:   −GM / (r c²) + Φ₀/c²                   (Φ₀/c² = 6,969290134 · 10⁻¹⁰, a geoid potenciálja)
      eredő:             −3GM / (2 r c²) + Φ₀/c²                (Ashby 2003, (35): a GPS-re −4,4647 · 10⁻¹⁰ az ellentettje)
  - A Φ₀ a földi óra helyének potenciálja a Föld forgásával (centrifugális tag) és lapultságával együtt (IAU TT-
    definíció). Ezért a „gravitációs tag” a földi óra saját forgási sebességének (kb. 0,1 µs/nap) hatását is
    tartalmazza – a felosztás „sebesség” és „gravitáció” részre vonatkoztatásifüggő, az eredő nem.
  - A panel 5. lépésbeli képlete, (GM/c²)·(1/R − 1/r), a gömb alakú, nem forgó Földdel közelít: R = 6371 km-rel
    +45,72 µs/nap jön ki, a geoid-potenciállal +45,79. A vászon és a panel a pontosabb értéket írja (+45,8).
  - A pályaellipszis excentricitásából adódó periodikus tag (e = 0,01-nél legfeljebb kb. 23 ns, Ashby 2003) és a
    Sagnac-hatás nincs a modellben.
  - A földgömb és a pálya méretaránya helyes (a műhold jele nem); a pálya 55°-os hajlású körpálya vázlata, a
    keringés a rajzon erősen gyorsítva fut, a Föld forgását a rajz nem mutatja.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: Vizsgáljuk!
- magyarázat felirat: Magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- méretarányos bélyeg: méretarányos (a műhold jele nem)
- modell bélyeg: modell: körpálya, gömb alakú Föld
- nagyító bélyeg: nagyító: µs-skála
- gyorsítva bélyeg: a keringés gyorsítva
- Föld felirat: Föld
- GPS-műhold felirat: GPS-műhold
- vevő felirat: vevő
- földi óra felirat: földi óra
- műhold óra felirat: a műhold órája
- eltelt nap felirat: eltelt: # nap
- eltérés felirat: eltérés a földi órától
- siet felirat: siet
- késik felirat: késik
- egység µs/nap: µs/nap
- nagyító gomb: Óra-nagyító be/ki
- nagyító kikapcsolva: nagyító nélkül nem látszik különbség

### Adatok
- Föld GM: 3,986004418 · 10^14 m³/s²
<!-- forrás: N. Ashby: Relativity in the Global Positioning System. Living Reviews in Relativity 6, 1 (2003),
     doi:10.12942/lrr-2003-1, https://pmc.ncbi.nlm.nih.gov/articles/PMC5253894/ (WGS-84 érték, a cikk szerint),
     lekérdezve: 2026-12-16 -->
- fénysebesség: 299 792 458 m/s
<!-- forrás: definíció szerinti érték; Ashby 2003 (mint fent), 1. egyenlet környezete; SI-brosúra (BIPM, 2019),
     lekérdezve: 2026-12-16 -->
- földi óra potenciálja: 6,969290134 · 10^−10
<!-- forrás: Ashby 2003 (mint fent), 18. egyenlet után: „Φ₀/c² = 6,969290134 × 10⁻¹⁰” (az IAU TT-definíciója; a geoid
     potenciálja osztva c²-tel, előjel nélkül), lekérdezve: 2026-12-16 -->
- GPS pályasugár: 26 561,75 km
<!-- forrás: Ashby 2003 (mint fent): „a₀ = 2,656175 × 10⁷ m” (a pálya fél nagytengelye), lekérdezve: 2026-12-16 -->
- Föld sugara: 6371 km
<!-- forrás: NASA NSSDCA, Earth Fact Sheet, „Volumetric mean radius (km) 6371.000”,
     https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html, lekérdezve: 2026-12-16 -->
- nap hossza: 86 400 s
<!-- forrás: definíció (24 · 3600 s); NASA Earth Fact Sheet „Length of day (hrs) 24.0000”, lekérdezve: 2026-12-16 -->
- sebességi hatás: −7,2 µs/nap
<!-- forrás: saját számolás Ashby 2003 állandóiból: −GM/(2 a c²) · 86 400 s = −8,349 · 10⁻¹¹ · 86 400 s = −7,21 µs/nap;
     a cikk µs/nap értéket nem közöl (a lecke újraszámolja, L.checks), lekérdezve: 2026-12-16 -->
- gravitációs hatás: +45,8 µs/nap
<!-- forrás: saját számolás Ashby 2003 állandóiból: (Φ₀/c² − GM/(a c²)) · 86 400 s = 5,2996 · 10⁻¹⁰ · 86 400 s
     = +45,79 µs/nap (a lecke újraszámolja), lekérdezve: 2026-12-16 -->
- eredő hatás: +38,6 µs/nap
<!-- forrás: Ashby 2003, (35) egyenlet: 3GM/(2ac²) + Φ₀/c² = −4,4647 · 10⁻¹⁰ (a műhold órája a geoidon állóhoz képest
     4,4647 · 10⁻¹⁰ arányban siet); ugyanezt az értéket adja az IS-GPS-200N 3.3.1.1 pontja (lásd 7. lépés);
     · 86 400 s = +38,58 µs/nap (saját számolás, a lecke újraszámolja), lekérdezve: 2026-12-16 -->
- egy mikroszekundum útja: 300 m
<!-- forrás: saját számolás: 299 792 458 m/s · 10⁻⁶ s = 299,8 m (a lecke újraszámolja), lekérdezve: 2026-12-16 -->

## 1. Tippelj előbb: siet vagy késik?
Egy GPS-műhold {GPS pályamagasság} magasan kering, a fedélzetén **atomórával**. A rajz méretarányos.

Mit gondolsz: a földi órához képest a műhold órája naponta **siet** vagy **késik**, és nagyjából mennyivel? ==Tippelj mindkét sorban!==

> megjegyzés: Szavaztasd meg az osztályt! A választ a 6. lépés mutatja meg.

### Feliratok
- tipp kérdés: A GPS-műhold órája a földihez képest naponta…
- tipp siet: siet
- tipp késik: késik
- tipp pontos: pontosan jár
- tipp kérdés 2: …és nagyjából mennyivel?
- tipp ns: kb. 40 ns
- tipp µs: kb. 40 µs
- tipp ms: kb. 40 ms
- tipp sor 2 cím: Nagyságrend:
- tipp várakozás: a válasz a 6. lépésben

### Adatok
- GPS pályamagasság: kb. 20 200 km
<!-- forrás: saját számolás: 26 561,75 km − 6371 km = 20 190,75 km (Ashby 2003 fél nagytengelye és a NASA közepes
     földsugara; a lecke újraszámolja), lekérdezve: 2026-12-16 -->

## 2. A GPS valójában időt mér
A műhold rádiójele fénysebességgel halad. A vevő a jel **futási idejéből** számol távolságot: `s = c · t`. Fejünk fölül a jel {futási idő} alatt ér le.

Ezért már ==1 µs órahiba is ≈ {egy mikroszekundum útja}== távolsághibát jelent. Húzd a csúszkát!

> megjegyzés: A helymeghatározás geometriája: matematika 11–12\/13. A rádióhullám: fizika 9–10\/09.

### Feliratok
- rádiójel felirat: rádiójel
- futás képlet: s = c · t
- futási idő felirat: futási idő: # ms
- vonalzó cím: Ennyit tesz meg a fény az órahiba alatt
- órahiba felirat: órahiba: # µs
- távolsághiba felirat: távolsághiba: #
- órahiba csúszka: Órahiba (µs)
- egy µs jel: 1 µs ≈ # m

### Adatok
- futási idő: 67 ms
<!-- forrás: saját számolás: 20 190,75 km / 299 792,458 km/s = 67,35 ms (a műhold a vevő zenitjében; ferde rálátásnál
     hosszabb; a lecke újraszámolja), lekérdezve: 2026-12-16 -->

## 3. Honnan ilyen pontos óra?
Az **atomóra** egy atom saját rezgését számolja. {SI-másodperc éve} óta egy másodperc a cézium-133 atom {cézium-frekvencia} rezgése.

Huygens ingaórája {ingaóra éve}-ban legfeljebb egy percet tévedett naponta, egy mai céziumóra ==a nanoszekundum töredékét==. Csak ilyen órával vehető észre a műholdórák eltérése.

> megjegyzés: A régi hajósok pontos órával határozták meg a földrajzi hosszúságot – ezért kellett Harrison kronométere.

### Feliratok
- idővonal cím: Mennyit téved egy óra egy nap alatt?
- hiba tengely: hiba naponta (s)
- év tengely: év
- log bélyeg: log. skála
- ingaóra pont: Huygens ingaórája
- legfeljebb jel: legfeljebb
- kronométer pont: Harrison kronométere
- első céziumóra pont: első céziumóra
- SI-másodperc pont: atomi másodperc
- NIST-F1 pont: céziumóra (NIST-F1)
- GPS-sáv felirat: a műholdóra relativisztikus eltérése
- másodperc kártya: 1 s = # rezgés (cézium-133)

### Adatok
- ingaóra éve: 1656
<!-- forrás: NIST, A Walk Through Time – Revolution in Timekeeping: „In 1656, Christiaan Huygens … made the first pendulum
     clock”, https://www.nist.gov/pml/time-and-frequency-division/popular-links/walk-through-time/walk-through-time-revolution,
     lekérdezve: 2026-12-16 -->
- ingaóra hibája: 60 s
<!-- forrás: uo.: „an error of less than 1 minute a day” – felső korlát, a rajzon „legfeljebb” jellel, lekérdezve: 2026-12-16 -->
- kronométer éve: 1761
<!-- forrás: uo.: „By 1761, he had built a marine chronometer…”, lekérdezve: 2026-12-16 -->
- kronométer hibája: kb. 0,2 s
<!-- forrás: uo.: „kept time on board a rolling ship to about one-fifth of a second a day”, lekérdezve: 2026-12-16 -->
- első céziumóra éve: 1955
<!-- forrás: NIST, A Walk Through Time – The Atomic Age of Time Standards: „The first practical cesium atomic frequency
     standard was built at the National Physical Laboratory in England in 1955”,
     https://www.nist.gov/pml/time-and-frequency-division/popular-links/walk-through-time/walk-through-time-atomic-age-time,
     lekérdezve: 2026-12-16 -->
- SI-másodperc éve: 1967
<!-- forrás: uo. (1967: a cézium frekvenciája lett az idő nemzetközi egysége), lekérdezve: 2026-12-16 -->
- cézium-frekvencia: 9 192 631 770 Hz
<!-- forrás: uo.: „exactly 9,192,631,770 oscillations”; BIPM SI-brosúra (9. kiadás, 2019) – definíció, lekérdezve: 2026-12-16 -->
- NIST-F1 éve: 2002
<!-- forrás: uo.: „As of January 2002, … NIST-F1 …”, lekérdezve: 2026-12-16 -->
- NIST-F1 éves hibája: kb. 30 ns
<!-- forrás: uo.: „keeping time to about 30 billionths of a second per year”; naponta: 30 ns / 365,25 ≈ 0,08 ns
     (saját számolás; a lecke számolja), lekérdezve: 2026-12-16 -->

## 4. A mozgó óra lassabban jár
A **speciális relativitáselmélet** szerint a hozzánk képest mozgó óra lassabban jár. Ez az **idődilatáció**:

képlet: [[Δt/t]] ≈ −[[v^2/2c^2]]

A GPS-műhold `v` ≈ {GPS sebessége} sebességgel kering, `c` a fénysebesség. Ha csak ez hatna, a műhold órája naponta ==késne: {sebességi hatás}==.

> megjegyzés: A keringési sebesség számolása: fizika 9–10\/12. Kapcsold be a nagyítót!

### Feliratok
- sebesség nyíl felirat: v ≈ # km/s
- keringési idő felirat: egy kör: # ó # perc
- csak sebesség felirat: ha csak a sebesség hatna
- SR cím: speciális relativitáselmélet
- SR képlet: [[Δt/t]] ≈ −[[v^2/2c^2]]

### Adatok
- GPS sebessége: 3,87 km/s
<!-- forrás: saját számolás: v = √(GM/a) = √(3,986004418 · 10¹⁴ / 2,656175 · 10⁷) m/s = 3873,8 m/s (a lecke újraszámolja);
     keringési idő 2π · a / v = 43 082 s = 11 ó 58 perc (fél sziderikus nap), lekérdezve: 2026-12-16 -->

## 5. Gyengébb gravitációban gyorsabban jár
Az **általános relativitáselmélet** szerint mélyebben a gravitációs térben lassabban jár az óra: ez a **gravitációs időeltolódás**.

képlet: [[Δt/t]] ≈ [[GM/c^2]] · ([[1/R]] − [[1/r]])

`R` a Föld, `r` a pálya sugara, `M` a Föld tömege. Fönt gyengébb a gravitáció, ezért ha csak ez hatna, a műhold órája naponta ==sietne: {gravitációs hatás}==.

### Feliratok
- GR cím: általános relativitáselmélet
- GR képlet: [[Δt/t]] ≈ [[GM/c^2]] · ([[1/R]] − [[1/r]])
- csak gravitáció felirat: ha csak a gravitáció hatna
- erősebb gravitáció felirat: erősebb gravitáció: lassabb óra
- gyengébb gravitáció felirat: gyengébb gravitáció: gyorsabb óra

## 6. Tévhit: „a műhold órája késik”
A sebesség lassít ({sebességi hatás}), a gravitáció ==jobban siettet== ({gravitációs hatás}). Eredő: **{eredő hatás}** – a műhold órája **siet**!

Javítás nélkül naponta {eredő fényút} fényútnyi hiba gyűlne. Húzd a csúszkát!

> megjegyzés: A helyzethiba nem pontosan így nőne: a vevő a saját órahibáját is becsüli.

### Feliratok
- tipped cím: A tipped:
- hatások cím: Eltérés naponta (µs/nap)
- sebesség sáv: sebesség (speciális rel.)
- gravitáció sáv: gravitáció (általános rel.)
- eredő sáv: eredő
- napok csúszka: Eltelt napok
- felhalmozódott felirat: # nap alatt: +# µs
- fényút felirat: ennyi idő alatt a fény # km-t tesz meg
- nincs javítás felirat: ha senki nem javítaná

### Adatok
- eredő fényút: 11,6 km
<!-- forrás: saját számolás: 38,58 µs · 299 792,458 km/s = 11,56 km (a lecke újraszámolja); a pontosított
     megfogalmazás a terv lektori kérése szerint: a jel futási idejének megfelelő távolság, nem a helyzet hibája,
     lekérdezve: 2026-12-16 -->

## 7. Honnan tudjuk? Az első atomóra a pályán
{NTS-2 indítása} napján indult az NTS-2 műhold, rajta az első céziumóra. Kb. 20 napig hangolás nélkül járt: a mért sietés {NTS-2 mért}, a jósolt {NTS-2 jósolt} volt.

Azóta a GPS-órákat ==a felbocsátás előtt lassabbra hangolják==: a {névleges frekvencia} helyett {hangolt frekvencia} rezgésre. Kapcsold be a hangolást!

### Feliratok
- NTS-2 cím: NTS-2 (1977): az első céziumóra a pályán
- mért sáv: mért
- jósolt sáv: jósolt (általános rel.)
- billiomod egység: billiomod rész (10⁻¹²)
- egyezés felirat: kb. 1 %-on belül egyezik
- frekvencia cím: A műhold órájának beállított frekvenciája
- földről nézve felirat: a földről nézve: #
- hangolás gomb: Hangolás be/ki
- hangolás be felirat: hangolva: a földről nézve pontos
- hangolás ki felirat: hangolás nélkül: siet

### Adatok
- NTS-2 indítása: 1977. június 23.
<!-- forrás: Ashby 2003 (mint fent): „At the time of launch of the NTS-2 satellite (23 June 1977), which contained the first
     Cesium atomic clock to be placed in orbit…”, lekérdezve: 2026-12-16 -->
- NTS-2 mért: +442,5 · 10^−12
<!-- forrás: uo.: „operated for about 20 days … The frequency measured during that interval was +442.5 parts in 10¹² compared
     to clocks on the ground, while general relativity predicted +446.5 parts in 10¹²” („about a 1% verification”),
     lekérdezve: 2026-12-16 -->
- NTS-2 jósolt: +446,5 · 10^−12
<!-- forrás: uo., lekérdezve: 2026-12-16 -->
- névleges frekvencia: 10,23 MHz
<!-- forrás: IS-GPS-200 Rev N, 3.3.1.1 (az RFC-544 változtatási javaslatában idézve, 2025-09-30):
     https://www.gps.gov/sites/default/files/2026-01/PCN_IS-200N-RFC544_20251006_PubRev_20250930%20-%20NAVSTAR%20GPS%20Space%20SegmentNavigation%20User%20Segment%20Interfaces_0.pdf
     „The nominal frequency of this source – as it appears to an observer on the ground – is 10.23 MHz”, lekérdezve: 2026-12-16 -->
- hangolt frekvencia: 10,22999999543 MHz
<!-- forrás: uo.: „The clock rates are offset by Δf/f = −4.4647 × 10⁻¹⁰ … This is equal to 10.2299999954326 MHz”; Ashby 2003
     (36): 10,22999999543 MHz. A lecke 11 tizedesre kerekít (a kód újraszámolja, L.checks), lekérdezve: 2026-12-16 -->
- órajárás-eltolás: −4,4647 · 10^−10
<!-- forrás: IS-GPS-200 Rev N, 3.3.1.1 (mint fent): „The clock rates are offset by Δf/f = −4.4647 × 10⁻¹⁰”; Ashby 2003 (35)–(36)
     ugyanez; a lecke a modell eredőjével veti össze (L.checks), lekérdezve: 2026-12-16 -->

## 8. Hol fordul át? A pályasugár szerepe
Húzd a pályasugarat! Alacsony pályán a **sebesség** hatása erősebb: az űrállomáson egy óra naponta ==késik==. Magasan a gravitációé: a GPS-órák sietnek.

{kioltás sugara} pályasugárnál ({kioltás magassága} magasan) a két hatás kioltja egymást.

> megjegyzés: Modell: körpálya, gömb alakú Föld; a földi óra tengerszinten áll.

### Feliratok
- sugár tengely: pályasugár (ezer km)
- eltérés tengely: eltérés (µs/nap)
- sebesség görbe: sebesség
- gravitáció görbe: gravitáció
- eredő görbe: eredő
- ISS jel: űrállomás (ISS)
- GPS jel: GPS
- GEO jel: geostacionárius
- kioltás jel: kioltás
- sugár csúszka: Pályasugár (km)
- ISS gomb: Űrállomás
- GPS gomb: GPS
- GEO gomb: Geostacionárius
- sugár kiírás: r = # km
- eredő kiírás: eredő: # µs/nap
- részek kiírás: sebesség # · gravitáció #

### Adatok
- ISS pályamagassága: 420 km
<!-- forrás: NASA JSC, International Space Station lithograph (LG-2023-05-010-JSC): „Travels at an average altitude of about
     227 nautical miles (420 kilometers) above Earth”, https://www.nasa.gov/wp-content/uploads/2023/06/lg-2023-05-010-jsc-iss-litho-updates.pdf;
     a fizika 9–10/12 lecke is 420 km-rel számol; a magasság a pályaemelések miatt változik, lekérdezve: 2026-12-16 -->
- sziderikus nap: 23,9345 h
<!-- forrás: NASA NSSDCA, Earth Fact Sheet: „Sidereal rotation period (hrs) 23.9345”, lekérdezve: 2026-12-16 -->
- geostacionárius pályasugár: 42 164 km
<!-- forrás: saját számolás Kepler III. törvényéből: r = (GM · T² / 4π²)^(1/3), T = 23,9345 h → 42 164 km (a lecke
     újraszámolja), lekérdezve: 2026-12-16 -->
- kioltás sugara: 9545 km
<!-- forrás: Ashby 2003 (mint fent): „The effects cancel at a ≈ 9545 km” (a Föld középpontjától); saját számolás:
     3GM / (2 Φ₀) = 9545,5 km (a lecke újraszámolja), lekérdezve: 2026-12-16 -->
- kioltás magassága: kb. 3170 km
<!-- forrás: saját számolás: 9545 km − 6371 km = 3174 km (a közepes földsugárral), lekérdezve: 2026-12-16 -->

## 9. Összefoglalás
- A GPS **időt mér**: 1 µs órahiba ≈ {egy mikroszekundum útja} távolság.
- A mozgás lassítja a műhold óráját ({sebességi hatás}), a gyengébb gravitáció siettet ({gravitációs hatás}).
- Az eredő {eredő hatás}: ==a műhold órája siet==, ezért a felbocsátás előtt lassabbra hangolják.
- Alacsony pályán a sebesség győz: ott az óra késik.

### Feliratok
- össz cím: Két óra, két hatás
- össz 1 cím: A GPS időt mér
- össz 1: 1 µs ≈ # m fényút
- össz 2 cím: Mozgás és gravitáció
- össz 2: sebesség # · gravitáció #
- össz 3 cím: Eredő: a műhold órája siet
- össz 3: # µs/nap → gyárilag lassítva

<!-- Vitatott / bizonytalan pontok:
     – A „sebességi” és „gravitációs” tag szétválasztása a vonatkoztatási rendszertől függ (itt: a Föld középpontjához
       rögzített, nem forgó ECI-rendszer, ahogy Ashby 2003 tárgyalja); a földi óra forgásának hatása a Φ₀-ban van. Az eredő
       (+38,6 µs/nap) rendszerfüggetlen. A szokásos ismeretterjesztő kerekítés „−7 / +45 / +38 µs/nap”; a lecke
       Ashby állandóiból tizedre számol (−7,2 / +45,8 / +38,6). A terv 6. fejezete szerint a régebbi „45,7 / 38,5” érték
       hibás; a 45,7 a gömb alakú, nem forgó Földdel számolt közelítés (lásd a fejléc megjegyzését).
     – „Napi 11 km”: gyakori, de félrevezető ismeretterjesztő mondat. A lecke csak annyit mond, hogy a felhalmozódó
       órahiba ennyi fényútnak felel meg; a valódi helyzethiba a vevő órahiba-becslése miatt nem így nőne (terv, brief
       „Tévhitek”). Lektor döntse el a megfogalmazást.
     – Az NTS-2 mérés pályája nem azonos a mai GPS-pályával; a mért és a jósolt érték Ashby 2003-ból való (másodlagos
       forrás, az eredeti: Buisson et al., PTTI 1977/1978 – nem nyitottam meg).
     – A NIST-F1 „30 ns/év” 2002-es laboratóriumi érték; a műholdakon repülő órák ennél kevésbé stabilak – a lecke csak
       a nagyságrendet mutatja (log. skála), és a műholdóra relativisztikus eltérésével veti össze.
     – Huygens ingaórájának hibája a forrás szerint „kevesebb mint 1 perc naponta”: a rajzon felső korlát.
     – Absztrakt/másodlagos forrás: nincs; Ashby 2003 teljes szövege (PMC) megnyitva, a (35)–(36) egyenlet képként
       szerepel, ezért az értékeit az ott közölt állandókból újraszámoltam (egyezik a terv értékeivel és az IS-GPS-200N
       Δf/f = −4,4647 · 10⁻¹⁰ értékével).
     – (ellenőrizendő) a briefben: ISS és geostacionárius pályasugár → ISS: NASA (420 km), geostacionárius: saját számolás
       a NASA sziderikus napjából. Kihagyva: semmi.
-->
<!-- licenc: a lecke csak egyedi számokat idéz (NASA, NIST – amerikai kormányzati közlés, hivatkozással; IS-GPS-200 –
     nyilvános amerikai kormányzati dokumentum; Ashby 2003 – CC BY, Living Reviews in Relativity). Idősor nincs. Minden
     ábra saját rajz. -->
<!-- Szakmai ellenőrzés: fizikus (relativitáselmélet), dátum: –, ajánlás verziója: – (még nincs lektorálva: az
     időeltolódás előjelei és szétválasztása, a „napi 11 km” helyett használt megfogalmazás, a 2. lépés futási ideje,
     az NTS-2 adatai, a 8. lépés modellje) -->
