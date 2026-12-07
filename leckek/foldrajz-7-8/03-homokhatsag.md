# Ha az Alföldre is évi 500 mm eső esik, miért szárad ki a Homokhátság?
tantárgy: Földrajz · évfolyam: 7–8. · témakör: 3. Magyarország földrajza

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/foldrajz-7-8/03-homokhatsag.md
  A számok az animációt is vezérlik: Kecskemét éghajlati diagramja, a párolgási igény oszlopai (a havi
  hőmérsékletből számolva), a két talajoszlop, a talajvíz süllyedése a metszeten, a talaj-vödör modellje
  (FoldBudget: eső, párolgás, szivárgás a talajvíz felé) és a 2022-es nyár mind innen jönnek. A domborzat
  valódi (ETOPO-rács), a metszet rétegei és a talajvízvonal alakja vázlatos (lásd a végén).
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: nézzük meg
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- modell bélyeg: modell
- vázlatos bélyeg: vázlatos
- kitalált bélyeg: kitalált paraméter
- torzítás: függőleges torzítás #×
- méretarányos: méretarányos
- hónapok: J; F; M; Á; M; J; J; A; Sz; O; N; D
- mm: # mm

### Adatok
<!-- forrás (az alábbiakra): WMO Climatological Normals 1991–2020, a NOAA NCEI archívumában (accession 0253808, v6.6, data-composite-primary-parameters: wmo_normals_9120_TAVG.csv és wmo_normals_9120_PRCP.csv; állomás: Kecskemét, WMO 12970, 46,91° É, 19,76° K, 115 m), https://www.ncei.noaa.gov/products/wmo-climate-normals, lekérdezve: 2026-12-07. A WMO-normál alapadata, szabad felhasználás forrásmegjelöléssel (a 9–10/09 és a bio 7–8/05 leckével azonos forrás). Havi középhőmérséklet (°C) és havi csapadékösszeg (mm). Ugyanezek az értékek (egész mm-re kerekítve) a HungaroMet városoldalán is szerepelnek. -->
- Kecskemét hőmérséklete: −0,3; 1,5; 6,2; 11,8; 16,5; 20,4; 22,2; 21,7; 16,4; 11,1; 5,6; 0,7 °C
- Kecskemét csapadéka: 28,7; 33,2; 26,1; 34,3; 60,4; 71,8; 62,4; 45,5; 50,4; 43,7; 42,5; 40,8 mm
- Kecskemét évi csapadéka: 540 mm
<!-- forrás: a fenti 12 havi érték összege 539,8 mm (WMO 12970); a lecke ellenőrzi (L.checks) -->

## 1. Tippelj: mennyi eső esik?
Szerinted mennyi eső esik egy év alatt az **Alföld** közepén, a **Duna–Tisza közén**? Tippelj!

==Kecskeméten átlagosan {Kecskemét évi csapadéka} évente.== Egy milliméter eső egy liter víz minden négyzetméterre. Az ország legszárazabb vidékein évente csak {legszárazabb sáv} esik.

> megjegyzés: Elég ennyi egy kukoricatáblának? A lecke végére kiderül.

### Feliratok
- tipp1 kérdés: Mennyi eső esik évente az Alföld közepén?
- tipp1 200: 200 mm
- tipp1 500: 500 mm
- tipp1 1000: 1000 mm
- Duna–Tisza köze: Duna–Tisza köze
- Kiskunság: Kiskunság
- Homokhátság: Homokhátság
- Duna: Duna
- Tisza: Tisza
- Kecskemét: Kecskemét
- Szeged: Szeged
- Budapest: Budapest
- magasság cím: tengerszint feletti magasság
- magasság egység: # m
- évi eső cím: Évi csapadék, Kecskemét
- liter: = # liter víz négyzetméterenként
- honnan típus: Honnan tudjuk?
- honnan cím: Csapadékmérő állomás
- honnan mivel: Mivel?
- honnan mivel v: csapadékmérő edénnyel
- honnan mikor: Milyen gyakran?
- honnan mikor v: minden nap, ugyanabban az órában
- honnan meddig: Meddig?
- honnan meddig v: 30 év átlaga: 1991–2020
- forrás 1: Forrás: WMO-normálok 1991–2020 (Kecskemét) · domborzat: NOAA ETOPO 2022 · folyók: Natural Earth

### Adatok
- legszárazabb sáv: 500–550 mm
<!-- forrás: HungaroMet (met.hu), „Magyarország éghajlata – Csapadék”: az ország legszárazabb területein (a Zagyva–Tisza–Hármas-Körös vidékén) az évi csapadék 500–550 mm (1991–2020), lekérdezve a tervben: 2026-12-07 (terv 03, ellenőrizve). Tényszám forrásmegjelöléssel. -->

## 2. Kontinentális éghajlat
Ez Kecskemét **éghajlati diagramja**, 30 év átlaga. A nyár meleg, a tél hideg, a különbség {Kecskemét évi hőingása}. Ez a **kontinentális éghajlat**, távol az óceántól. ==A nedves óceáni levegő esőjének nagy része útközben, főleg a hegyeken lehull.== Az Alföldre kevés jut.

> megjegyzés: A Kárpát-medence peremének szerepéről lásd a 07. leckét.

### Feliratok
- diagram cím: Kecskemét éghajlati diagramja
- hőmérséklet tengely: °C
- csapadék tengely: mm
- jel hőmérséklet: havi középhőmérséklet
- jel csapadék: havi csapadék
- stat eső: évi csapadék: #
- stat július: július: #
- stat január: január: #
- stat hőingás: hőingás: #
- óceán: Atlanti-óceán
- nedves levegő: nedves levegő
- Alpok: Alpok
- Kárpátok: Kárpátok
- Alföld: Alföld
- kevés jut: ide kevés jut
- forrás 2: Forrás: WMO-normálok 1991–2020, Kecskemét (WMO 12970) · a levegő útja vázlatos

### Adatok
- Kecskemét évi hőingása: 22,5 °C
<!-- forrás: levezetett szám: a júliusi (22,2 °C) és a januári (−0,3 °C) középhőmérséklet különbsége; a lecke a diagram adataiból számolja és ellenőrzi -->

## 3. Mennyi vizet „kér” a levegő?
A talajból és a növények leveléből a víz **elpárolog**. Minél melegebb van, annál több vizet „kér” a levegő. ==Júliusban és augusztusban két-háromszor annyit, mint amennyi eső esik.== Egy egész év alatt is többet kér, mint amennyit kap.

> megjegyzés: Az oszlopokat egy modell becsüli a havi hőmérsékletből. A Balatonról évente kb. {Balaton párolgása} víz párolog el – ezt mérik.

### Feliratok
- grafikon 3 cím: Eső és párolgási igény havonta (mm)
- jel eső: eső (mért)
- jel igény: párolgási igény (modell)
- év eső: eső egy év alatt
- év igény: párolgási igény
- év Balaton: a Balaton párolgása
- tévhit 3: „Évi 500 mm elég.”
- többszörös: júliusban #-szor annyi
- forrás 3: Forrás: WMO-normálok 1991–2020 · igény: Thornthwaite-modell · Balaton: OVF (Varga Gy., 2018)

### Adatok
- Balaton párolgása: 896 mm
<!-- forrás: Varga György (OVF): A Balaton vízháztartása, MET Napok 2018 (előadás): a tómérlegből számolt párolgás 896 mm/év (1921–2017 átlaga), 1981–2010-ben 899 mm/év; lekérdezve a tervben: 2026-12-07 (terv 03, ellenőrizve). Tényszám forrásmegjelöléssel. -->
- Kecskemét szélessége: 46,91°
<!-- forrás: WMO 12970 állomás (lásd a Közös szakaszt); a modell a nappalok hosszához használja -->

## 4. Szivacs vagy szita?
Melyik talaj bírja tovább eső nélkül? Tippelj!

A **talaj** pórusai vizet tartanak, mint a szivacs. A homok szemcséi nagyok, a víz gyorsan átszivárog köztük. ==A vályog (pl. a csernozjom) két-háromszor annyi vizet tart, mint a homok.== Nyáron a növények naponta kb. {napi vízigény} vizet használnak el.

### Feliratok
- tipp4 kérdés: Melyik talaj bírja tovább eső nélkül?
- tipp4 homok: homok
- tipp4 vályog: vályog
- tipp4 egyforma: egyforma
- homok oszlop: homok
- vályog oszlop: vályog (pl. csernozjom)
- egy méter: 1 m mély talaj
- felvehető víz: a növény számára felvehető víz
- kiürült: kiürült a #. napon
- marad: maradt: #
- csúszka napok: Esőtlen napok
- napok kiírás: # nap
- napi fogyás: naponta − #
- tévhit 4: „Minden talaj egyformán tartja a vizet.”
- forrás 4: Forrás: Várallyay Gy. (2005), Agrokémia és Talajtan · napi igény: modell

### Adatok
<!-- forrás (az alábbiakra): Várallyay György (2005): Magyarország talajainak vízraktározó képessége. Agrokémia és Talajtan 54, 5–24, 1. táblázat (a hasznosítható vízkészlet 1 m-es rétegre, talajféleség szerint); lekérdezve a tervben: 2026-12-07 (terv 03, ellenőrizve). A táblázat talajféleség szerint bont; a „csernozjom” a leckében példa (pl.). A modell a sávok közepével számol: homok 75 mm, vályog 185 mm. -->
- homok vízkészlete: kb. 50–100 mm
- vályog vízkészlete: kb. 150–220 mm
- napi vízigény: 4,6 mm/nap (modell)
<!-- forrás: levezetett szám: a júliusi párolgási igény (Thornthwaite-modell, 143 mm) / 31 nap ≈ 4,6 mm/nap; a lecke a modellből számolja és ellenőrzi (L.checks) -->

## 5. Ami a homok alatt van
A homok alatt a pórusokat víz tölti ki: ez a **talajvíz**. A Homokhátság magasabb részein a 90-es évek közepére átlagosan {talajvíz süllyedése}-rel mélyebbre került, mint {talajvíz mérés kezdete}-ban. ==A gyökerek egyre kevésbé érik el.==

> megjegyzés: Húzd az év-csúszkát, és nézd meg méretarányosan is!

### Feliratok
- Homokhátság metszet: Homokhátság
- Duna-völgy: Duna-völgy
- Tisza-völgy: Tisza-völgy
- homok réteg: futóhomok
- lösz réteg: lösz
- üledék réteg: folyami üledék
- talajvíz régen: talajvíz 1956–60
- talajvíz ma: talajvíz 1990-es évek közepe
- csúszka év: Év
- év kiírás: #
- süllyedés kiírás: süllyedés: #
- metszet cím: Kelet–nyugati metszet, é. sz. #
- magasság m: magasság (m)
- km: # km
- kút cím: Egy talajvízkút
- kút felszín: felszín
- kút régi: 1956–60
- kút új: 1990-es évek
- két mérés: csak a két végállapot mért, közte vázlatos
- gomb méretarányos: Méretarányos nézet
- gomb torzított: Vissza: torzított nézet
- lapos: Méretarányosan a hátság szinte teljesen lapos
- forrás 5: Forrás: Tóth et al. (2015), Agrokémia és Talajtan; Pálfai (1995) · domborzat: NOAA ETOPO 2022 · rétegek vázlatosak

### Adatok
<!-- forrás (az alábbiakra): Tóth T., Molnár Zs., Balog K., Bakacsi Zs. (2015), Agrokémia és Talajtan 64, Pálfai I. (1995) adatára hivatkozva: a Duna–Tisza köze magasabb részein a talajvízszint a 90-es évek közepére átlagosan 250–300 cm-rel mélyebben volt, mint 1956–60-ban; a peremeken kisebb volt a süllyedés; a szárazodás az 1970-es évek elejétől érzékelhető. Lekérdezve a tervben: 2026-12-07 (terv 03, ellenőrizve). -->
- talajvíz süllyedése: 2,5–3 m
- talajvíz mérés kezdete: 1956–1960
- talajvíz mérés vége: 1995 körül
- szárazodás kezdete: 1970
- metszet szélessége: 46,5°
<!-- forrás: a metszet helye (a kódban a FoldRelief-szelvény): é. sz. 46,5°, k. h. 18,85° → 20,3° (a Duna Kalocsa alatt – Kiskunhalas és Soltvadkert között – a Tisza Mindszent környékén); a terv 46,6°-ot javasolt, ott a hátság a rácson kevésbé emelkedik ki. -->

## 6. Miért süllyedt a talajvíz?
Több ok együtt hat:
- aszályos évek, melegebb nyarak: több párolgás;
- csatornák, amelyek elvezetik a **belvizet**, a mélyebb földeken megálló vizet;
- kutak és öntözés;
- fenyő- és akácerdők, amelyek több vizet párologtatnak el.

==Hogy melyik ok mennyit számít, arról a szakemberek ma is vitatkoznak.==

### Feliratok
- ok közép: A talajvíz süllyed
- ok 1: aszályos évek, melegebb nyár
- ok 2: csatornák elvezetik a belvizet
- ok 3: kutak és öntözés
- ok 4: fenyő- és akácültetvények
- vitatott: vitatott: az okok súlya
- egyetértés: abban egyetértenek: több ok együtt hat
- forrás 6: Forrás: Tóth et al. (2015), Agrokémia és Talajtan

## 7. 2022: történelmi aszály
A modellben a homoktalaj egy vödör. Az eső tölti, a víz két lyukon szökik: fölfelé elpárolog, lefelé a talajvízhez szivárog. ==Télen megtelik, nyáron kiürül.== 2022 nyarán sok helyen csak {2022 nyári csapadéka} eső esett, a szokásos fele-harmada. Húzd a hónapot!

> megjegyzés: 2022-ben a kukoricából hektáronként csak {kukorica 2022} termett: {kukorica csökkenés}-kal kevesebb az ötéves átlagnál.

### Feliratok
- csúszka hónap: Hónap
- hónap nevek: január; február; március; április; május; június; július; augusztus; szeptember; október; november; december
- gomb átlagos: Átlagos év
- gomb 2022: 2022
- vödör: víz a homoktalajban
- tele: tele
- eső be: eső
- párolgás ki: párolgás
- szivárgás ki: szivárgás a talajvízhez
- per hó: # mm/hó
- talajvíz cím: talajvíz
- hiány cím: A növényeknek eddig hiányzott:
- hónap vége: # vége
- év átlagos: átlagos év (1991–2020)
- év 2022: 2022 (nyári eső: modell)
- forrás 7: Forrás: WMO-normálok 1991–2020; HungaroMet (2023); KSH (2022) · a vödör modell, kitalált paraméterekkel

### Adatok
- 2022 nyári csapadéka: 50–100 mm
<!-- forrás: az Országos Meteorológiai Szolgálat (ma HungaroMet) 2023. januári értékelése a 2022-es évről („történelmi aszály”): a nyári csapadék „az Alföld jelentős részén csak 50–100 milliméternyi” volt, „fele-harmada a szokásosnak”; idézi: telex.hu és 444.hu, 2023-01-14, lekérdezve: 2026-12-07 (az eredeti met.hu-közleményt nem találtam – részben ellenőrizve). A modell a sáv közepével (75 mm) számol, a júniusi–augusztusi átlag arányában elosztva. -->
- kukorica 2022: 3,4 t/ha
<!-- forrás (ez és a következő): KSH, Harvest results of main crops, 2022 (ksh.hu/s/publications/harvest-results-of-main-crops-2022): a kukorica átlagtermése 3,4 t/ha, 44 %-kal kevesebb, mint 2021-ben, és 55 %-kal kevesebb, mint az előző öt év átlaga; lekérdezve: 2026-12-07. Tényszám forrásmegjelöléssel. -->
- kukorica csökkenés: 55 %
<!-- forrás: KSH, Harvest results of main crops, 2022 (lásd fent), lekérdezve: 2026-12-07 -->
- homok modellvödre: 75 mm (modell)
<!-- forrás: a homok vízkészlet-sávjának (50–100 mm) közepe -->

## 8. Mit tehetünk?
A víz a **táj** – a természet és az ember formálta vidék – legfontosabb **erőforrása**: amit a természet ad, és az ember használ. ==Vízvisszatartás: a tavaszi vizet nem vezetjük el, hanem a tájban tartjuk.== Segít a talajtakarás és a tájhoz illő növény is. Az öntözés nem csodaszer: a kútból a talajvizet szívja.

### Feliratok
- gomb nélküle: Elvezetjük
- gomb vele: + Vízvisszatartás
- grafikon 8 cím: Víz a homoktalajban (mm)
- vonal nélküle: elvezetve
- vonal vele: visszatartva
- hiány nélküle: hiány elvezetve: #
- hiány vele: hiány visszatartva: #
- teendő cím: Mit tehetünk?
- teendő 1: vizet tartunk a tájban tavasszal
- teendő 2: takarjuk a talajt (kevesebb párolog)
- teendő 3: tájhoz illő növény, gyep, erdő
- teendő 4: öntözés csak óvatosan
- tévhit 8: „Több öntözés mindig megoldja.”
- forrás 8: Modell, kitalált paraméterrel: a visszatartott víz áprilisban–májusban szivárog a talajba

### Adatok
<!-- kitalált példa -->
- visszatartott víz: 40 mm (modell)
<!-- forrás: kitalált, kerek modellparaméter: ennyi tavaszi (belvíz-) víz marad a tájban, és szivárog vissza a talajba április–májusban. Nagyságrendje valószerű, mért adatként nem közöljük. -->

## 9. Összefoglalás: a lánc
Rakd sorba a kártyákat: mi vezet a Homokhátság kiszáradásához? ==Több ok együtt: egyik sem elég magában.==

Hol van még ilyen? A **Nyírség** is homokvidék, ott is gyorsan kiszárad a talaj. A **Hajdúság** löszén csernozjom van: az jobban tartja a vizet.

### Feliratok
- hely 1: 1.
- hely 2: 2.
- hely 3: 3.
- hely 4: 4.
- hely 5: 5.
- k eső: kevés eső, kb. 500 mm
- k párolgás: nyáron nagy a párolgás
- k homok: a homok kevés vizet tart
- k talajvíz: a talajvíz mélyre süllyedt
- k aszály: aszály: kiszárad a táj
- gomb megoldás: Megoldás
- gomb újra: Újra
- hol cím: Hol van még ilyen?
- hol 1: Nyírség: homok – gyorsan kiszárad, mint a Homokhátság.
- hol 2: Hajdúság: lösz, csernozjom – jobban tartja a vizet.

<!--
  Vitatott / bizonytalan pontok:
  - A talajvízszint-süllyedés okainak súlya (éghajlat, belvízelvezetés, vízkivétel, erdősítés) a szakirodalomban
    vitatott; a lecke nem rangsorol, csak felsorol („vitatott” bélyeg). A 6. lépés okai nem részletesebbek a
    briefnél, ezért a spec nem kér kötelező lektort; ajánlott: hidrológus vagy agrometeorológus.
  - A 2022-es nyári csapadék (50–100 mm) az OMSZ értékeléséből, sajtón keresztül (telex.hu, 444.hu, 2023-01-14) –
    az eredeti közleményt nem találtam. A kukorica-termésátlag a KSH 2022-es kiadványából.
  - A „legszárazabb sáv” (500–550 mm) a HungaroMet országos térképének sávja; a WMO-normálok szerint Budapest
    belterület (526 mm), Szolnok (532), Szeged (535) és Kecskemét (540) is ebben van.
  - Eltérés a tervtől: a terv Szeged diagramját kérte (HungaroMet városoldal, „Kecskemétre nincs városoldal”). A
    WMO-normálokban Kecskemét (WMO 12970) is szerepel, és Kecskemét a Homokhátság közepén van, ezért a lecke ezt
    használja; a forrás nyílt (a HungaroMet havi adatsora a szerződés szerint nem kerülhet be).

  Modell-egyszerűsítések és források:
  - Domborzat: NOAA ETOPO 2022 (közkincs), shared/foldrajz/domborzat-karpat.js, 1′-es hu-rács (FoldRelief); a rács
    cellaátlag, a magasságok kisimítottak. Folyók: Natural Earth (közkincs), shared/tort/map-karpat.js; országhatár:
    shared/foldrajz/megyek.js. A Homokhátság körvonala vázlatos (kézi).
  - Párolgási igény (3. lépés): Thornthwaite (1948) képlete a havi középhőmérsékletből: I = Σ (T/5)^1,514 (T > 0),
    a = 6,75·10⁻⁷·I³ − 7,71·10⁻⁵·I² + 0,01792·I + 0,49239, PET = 16·(10·T/I)^a · (N/12) · (d/30) mm, ahol N a
    nappal hossza a hónap közepén (FAO-56 napdeklináció, é. sz. 46,91°), d a hónap napjainak száma; T ≤ 0 → 0.
    Kecskemétre: évi kb. 700 mm, július 143 mm. Becslés: a valódi párolgás a széltől, a napsütéstől és a
    páratartalomtól is függ. Számolva: 2026-12-07 (a lecke futás közben számolja, L.checks ellenőrzi).
  - Talajoszlopok (4. lépés): a hasznosítható víz a Várallyay-sávok közepe (75 és 185 mm), a fogyás állandó
    4,6 mm/nap (júliusi igény); valójában a növény a száradó talajból lassabban vesz fel vizet.
  - Metszet (5. lépés): a felszín a hu-rácsból (é. sz. 46,5°, k. h. 18,85–20,3°), a rétegek (futóhomok, lösz,
    folyami üledék) és a talajvíz mélysége vázlatos; a süllyedés a hátság tetején a mért sáv közepe (2,75 m), a
    peremek felé a magassággal arányosan kisebb. 1970 előtt nincs változás, 1970 és 1995 között egyenletes
    (vázlatos átmenet: csak a két végállapot mért). Torzítás: a bélyeg kiírja; a gomb a méretarányos nézetet mutatja.
  - Talaj-vödör (7–8. lépés, FoldBudget): egy készlet (a homoktalaj felvehető vize, 0–75 mm), havi bontás (a havi
    eső és igény a hónapon belül egyenletes), rögzített lépés 0,01 hónap, explicit Euler. Párolgás = igény ×
    min(1, készlet / fél vödör) (a növény a vödör feléig könnyen veszi fel a vizet); ami a vödörbe nem fér, a
    talajvízhez szivárog. Két év bemelegítés az átlagos évvel, a harmadik évet mutatja. 2022: csak a június–augusztusi
    eső más (75 mm), a hőmérséklet az átlagos (valójában 2022 nyara melegebb volt – a modell enyhébb a valóságnál).
    Vízvisszatartás: +40 mm (kitalált) április–májusban. Hiány = igény − párolgás. Minden futás mérlegét a lecke
    ellenőrzi (FoldBudget.check, relatív hiba < 1e-9).
-->
