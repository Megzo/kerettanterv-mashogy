# Miért melegebb nyári éjjel a város, mint a határ?
tantárgy: Földrajz · évfolyam: 7–8. · témakör: 2. Közvetlen lakókörnyezetünk földrajza

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/foldrajz-7-8/02-hosziget.md
  A számok az animációt is vezérlik: a mért különbségek oszlopai (2. lépés), az infrahőmérő leolvasásai (3. lépés),
  a hőmérleg-modell (4. lépés), a 24 órás görbe és a műholdas pontok (5. lépés), a hűtés számai (6. lépés) és a
  téralakító modell (7. lépés) mind innen jönnek. Budapest határa és a Duna valódi (Natural Earth); a városi
  keresztmetszet, a felszínek rajza és a főtér kitalált (lásd a végén).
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
- kitalált bélyeg: kitalált tér
- becslés bélyeg: becslés
- forrás jel: forrás
- rekonstrukció jel: rekonstrukció
- monda jel: monda
- illusztráció: illusztráció
- kertváros: kertváros
- lakótelep: lakótelep
- belváros: belváros
- park: park
- folyópart: Duna-part
- mező: mező (határ)
- csúszka óra: Óra
- óra kiírás: #:00

## 1. Tippelj: mennyivel melegebb?
Nyári éjszaka van, 23 óra, derült, szélcsendes idő. A város szélén már hűvös a levegő. Szerinted mennyivel melegebb ilyenkor a belváros? Tippelj!

==A belváros éjjel átlagosan {belvárosi többlet éjjel}-kal melegebb. Ez a **városi hősziget**: a város melegebb, mint a környéke.== De miért, és miért éppen éjjel?

### Feliratok
- tipp1 kérdés: Mennyivel melegebb éjjel 23-kor a belváros, mint a határ?
- tipp1 0: 0 °C
- tipp1 1: 1 °C
- tipp1 3: 3 °C
- tipp1 10: 10 °C
- éjjel 23: július, 23:00
- válasz 1: átlagosan # melegebb
- forrás 1: Különbség: Lelovics és mtsai, Légkör, 2011 (Budapest, 2001–2008) · keresztmetszet: vázlatos

## 2. Mérjük meg!
Budapesten négy állomás mér: kettő a belváros szélén, kettő a város szélén. 2001 és 2008 között a belvárosiak átlagosan {belvárosi többlet átlagosan}-kal voltak melegebbek. ==Éjjel a különbség {belvárosi többlet éjjel}, nappal viszont nulla körüli.== A hősziget tehát éjjel a legerősebb, nem a délutáni hőségben.

### Feliratok
- Budapest: Budapest
- Duna: Duna
- Kitaibel: Kitaibel Pál u.
- Lágymányos: Lágymányos
- Újpest: Újpest
- Lőrinc: Pestszentlőrinc
- belső jel: belvárosi állomás
- külső jel: külterületi állomás
- grafikon cím: Mennyivel melegebb a belváros?
- grafikon y: °C
- oszlop átlag: átlagosan
- oszlop nappal: nappal
- oszlop éjjel: éjjel
- nappal érték: 0 körül
- tévhit 2: „A hősziget a délutáni hőségben a legerősebb.”
- cáfolat 2: éjjel a legerősebb
- honnan típus: Honnan tudjuk?
- honnan cím: Mérőállomások Budapesten
- honnan mivel: Mivel?
- honnan mivel v: hőmérő 2 m magasan, árnyékban
- honnan hol: Hol?
- honnan hol v: 2 belvárosi, 2 külterületi állomás
- honnan mikor: Mikor?
- honnan mikor v: 2001–2008, derült napokon
- honnan ki: Ki mérte?
- honnan ki v: OMSZ (ma HungaroMet), ELTE
- forrás 2: Forrás: Lelovics, Pongrácz, Bartholy, Dezső: Légkör 56 (2011) · állomások helye: hozzávetőleges · térkép: Natural Earth

### Adatok
<!-- forrás (az alábbiakra): Lelovics E., Pongrácz R., Bartholy J., Dezső Zs. (2011): A budapesti városi hősziget elemzése: műholdas és állomási mérések összehasonlítása. Légkör 56(2): 55–59 (met.hu/metadmin/newspaper/2012/02/legkor-2011-2.pdf), lekérdezve: 2026-12-07. „A belvárosi állomások átlagosan 0,75 °C-kal melegebbek, mint a külterületiek.” Belvárosi: Kitaibel Pál utca, Lágymányos (a belváros szélén); külterületi: Újpest, Pestszentlőrinc. A különbségek a MODIS-műholdak áthaladásának idejére (kb. 10:30, 13:30, 22:30, 1:30 helyi idő) és csak derült napokra vonatkoznak. Éjjel: a műholdas havi átlagos különbség „nagyrészt 1–2 °C”, „az állomási mérések alapján számított havi átlagos különbségek ezt kb. 1 °C-kal haladják meg” → kb. 2–3 °C; nappal az állomási különbség „0 °C alatti”. Tényszám forrásmegjelöléssel. -->
- belvárosi többlet átlagosan: 0,75 °C
- belvárosi többlet éjjel: 2–3 °C

## 3. Infrahőmérővel nappal
2018 júliusában egyetemisták infrahőmérővel mérték Újbudán a Bikás park és a Móricz Zsigmond körtér felszíneit. Melyik volt a legforróbb? Tippelj!

==A napos sportpálya-burkolat (rekortán) {legforróbb pont}-ig hevült, a gyep, a nád és a tó {zöld és víz nappal} között maradt.== Árnyékban ugyanez a burkolat több mint {árnyék hatása}-kal hűvösebb.

### Feliratok
- tipp3 kérdés: Melyik felszín volt a legforróbb egy napos júliusi napon?
- tipp3 aszfalt: aszfaltút
- tipp3 beton: panelház fala
- tipp3 rekortán: futópálya
- tipp3 gyep: gyep
- f tó: tó
- f gyep: gyep
- f nád: nád
- f aszfalt: aszfaltút
- f beton: panelház fala
- f rekortán: futópálya (napon)
- f árnyék: futópálya (árnyékban)
- infrahőmérő: infrahőmérő
- skála: felszín hőmérséklete (°C)
- kattints: Kattints egy felszínre!
- mért cím: # – mért érték
- mért átlag: napos nappali átlag: #
- mért árnyék: árnyékban: #
- mért csúcs: a legmelegebb pont: #, 13–14 óra
- tévhit 3: „Ugyanaz a Nap süt rájuk: a fű és az aszfalt egyformán meleg.”
- forrás 3: Forrás: Dezső, Rumpler, Pongrácz, Bartholy: ELTE Meteorológiai Füzetek 30 (2018) · rajz: vázlatos

### Adatok
<!-- forrás (az alábbiakra): Dezső Zs., Rumpler D., Pongrácz R., Bartholy J. (2018): Felszínhőmérsékleti mérések Budapest XI. kerületében. ELTE Meteorológiai Füzetek 30: 43–50, doi:10.31852/EMF.30.2018.043.050 (nimbus.elte.hu/oktatas/metfuzet/EMF030/PDF/05-Dezso-etal.pdf), lekérdezve: 2026-12-07. Mérés: 2018. július 2. 13 óra – július 5. 14 óra, naponta 9–10, 13–14, 17–18 és 21–22 óra között, Voltcraft IR-280 infrahőmérővel. „A legmagasabb 61,2 °C (Bikás park szürke rekortán – 2018.07.03. 13–14h)”; a tó, a gyep és a nád napos nappali átlaga „19 °C és 25 °C között”; a rekortán, a panelház betonja és az aszfaltút napos nappali átlaga „40 °C és 50 °C között”; „megfelelő árnyékolás mellett” a rekortán felszínhőmérséklete „19 °C és 24 °C közötti”; a napos és az árnyékos rész között „15 °C-ot meghaladó különbséget mértünk egy fánál, valamint a piros, a szürke és a kék rekortán felületek esetén”. Tényszám forrásmegjelöléssel. -->
- legforróbb pont: 61,2 °C
- zöld és víz nappal: 19–25 °C
- napos burkolat nappal: 40–50 °C
- árnyékos rekortán: 19–24 °C
- árnyék hatása: 15 °C

## 4. Miért tárol hőt a város?
Nézzük egy négyzetméter hőmérlegét! A sötét burkolat több napfényt nyel el, és nincs növény, ami párologtatva hűtene. A beton és a kő a hőt elraktározza. ==Éjjel a szűk utcákból lassan sugárzik ki: a levegő melegebb marad.== A számok kitaláltak, a mintázat valódi. Húzd az óra-csúszkát!

### Feliratok
- város panel: belváros, 1 m²
- mező panel: mező, 1 m²
- tárolt hő: tárolt hő
- napfény: elnyelt napfény
- párolgás: párolgás
- hőleadás: hőleadás
- hulladékhő: hulladékhő
- egység: 1 egység = a déli napfény 1 %-a
- leadás cím: A levegőnek átadott hő most:
- leadás város: belváros: #
- leadás mező: mező: #
- szorzó: belváros ≈ # × mező
- tévhit 4: „Főleg az autók és a klímák melegítik a várost.”
- cáfolat 4: a hulladékhő a kisebb rész
- éjjel érv: a hősziget éjjel a legerősebb, amikor kevés autó jár
- forrás 4: Modell kerek, kitalált paraméterekkel · mintázat: Oke 1982; Dezső és mtsai 2018 · napkelte, napnyugta: Budapest, július 1.

### Adatok
<!-- kitalált példa -->
<!-- forrás (az alábbiakra): kitalált, kerek modellparaméterek (terv 02 brief: „modell”; units: relatív). Egy egység = a déli napsugárzás 1 %-a. A mintázat valódi: a város felszíne kevesebb napfényt ver vissza, kevesebbet párologtat, több hőt tárol, és a szűk utcákból („utcakanyon”) lassabban sugároz ki (T. R. Oke (1982): The energetic basis of the urban heat island. Quarterly Journal of the Royal Meteorological Society 108: 1–24; a magyar összefoglaló ábra: Dezső és mtsai 2018, 1. ábra). A hulladékhő a modellben a napi elnyelt napfény kb. 8 %-a; nyári nagyságrendje részben ellenőrzött (São Paulo: a nettó sugárzás kb. 9 %-a nyáron – Ferreira, de Oliveira, Soares 2011, Theoretical and Applied Climatology 104: 43–56, csak az összefoglaló alapján). -->
- elnyelés a városban: 85 % (modell)
- elnyelés a mezőn: 77 % (modell)
- párolgás a városban: 8 % (modell)
- párolgás a mezőn: 45 % (modell)
- hulladékhő a városban: 3 % (modell)
- hőleadás a városban: 12 %/óra (modell)
- hőleadás a mezőn: 35 %/óra (modell)
- nappal: 4,8–20,75 h
<!-- forrás: Budapest, 2026. július 1.: napkelte 4:48, napnyugta 20:45 (közép-európai nyári idő), csillagászati táblázatok (pl. HungaroMet / timeanddate.com), lekérdezve: 2026-12-07; órában, kerekítve -->

## 5. A város 24 órája
Húzd végig a napot! Délben a burkolat tüzes, de a levegő a belvárosban és a határban majdnem egyforma. ==Éjjel a mező gyorsan lehűl, a belváros „púpja” megmarad.== A műhold a felszín hőmérsékletét méri: az nappal is {műhold nappal}-kal melegebb a belvárosban. A felszín és a levegő hőmérséklete nem ugyanaz.

> megjegyzés: A műholdképekről: 1. lecke.

### Feliratok
- óra jel: #:00
- különbség cím: belváros − határ
- különbség y: °C
- különbség x: óra (nyári idő)
- levegő jel: levegő (modell, a mérések szerint)
- műhold jel: felszín (műhold, nyári havi átlag)
- púp: hősziget
- belváros hőfok: belváros: #
- mező hőfok: határ: #
- központ jel: a belváros közepén nyáron nappal: > #
- forrás 5: Levegő: modell (Lelovics és mtsai 2011 mintázatával) · felszín: Pongrácz és mtsai, MODIS 2001–2017, MET Napok 2018

### Adatok
<!-- kitalált példa -->
<!-- forrás (az alábbiakra): kitalált, kerek modellparaméterek egy derült, szélcsendes júliusi napra (terv 02 brief: „modell”). A görbe alakja a mérések szerint: a léghőmérséklet-különbség nappal nulla körüli, éjjel 2–3 °C (Lelovics és mtsai 2011, 2. lépés); a modell éjjeli csúcsa ennek közepe. A határ legalacsonyabb és legmagasabb hőmérséklete egy meleg nyári nap valószerű, kerek értéke, nem mért adat. -->
- határ legalacsonyabb: 17 °C (modell)
- határ legmagasabb: 31 °C (modell)
- hősziget éjjel a modellben: 2,5 °C (modell)
<!-- forrás (az alábbiakra): Pongrácz R., Bartholy J., Breuer H., Dezső Zs., Dian Cs.: városklíma-előadás, MET Napok 2018 (met.hu/doc/rendezvenyek/metnapok-2018/16-Pongracz.pdf), lekérdezve: 2026-12-07. Terra/Aqua MODIS felszínhőmérséklet, Budapest, 2001–2017, a városi és a környéki képpontok havi átlagának különbsége: „DÉLELŐTT és DÉLUTÁN: Maximum: 3-4 °C (nyár)”, „ESTE és HAJNAL: Maximum: 2,5-3,5 °C”; „Centrum: … nyári, nappali max.: >5 °C”. A műholdak áthaladása (helyi nyári időben) kb. 11, 14, 23 és 2 óra körül. Tényszám forrásmegjelöléssel. -->
- műhold nappal: 3–4 °C
- műhold éjjel: 2,5–3,5 °C
- műhold központ: 5 °C

## 6. Mi hűt?
A fa árnyéka a burkolatot több mint {árnyék hatása}-kal hűti, egy park levegője nappal átlagosan {park hűtése nappal}-kal hűvösebb. A növény és a víz párologtat. ==Hőség idején főleg az időseknek megterhelő, ha éjjel sem hűl le a lakás.== A hősziget helyi jelenség, nem a globális felmelegedés, de hőhullámban erősítik egymást.

### Feliratok
- k1 cím: fa árnyéka
- k1 szám: több mint # hűvösebb burkolat
- k1 sor: a napot a lomb fogja fel
- k2 cím: park
- k2 szám: nappal átlagosan # hűvösebb levegő
- k2 sor: sok vizsgálat átlaga
- k3 cím: víz és növény
- k3 sor: a párolgás hőt von el
- k4 cím: világos tető, zöldtető
- k4 sor: kevesebb napfényt nyel el
- tévhit 6: „Egy-két fa nem számít.”
- cáfolat 6: minden árnyékos folt hűvösebb
- forrás 6: Fa árnyéka: Dezső és mtsai 2018 · park: Bowler és mtsai, Landscape and Urban Planning, 2010

### Adatok
- park hűtése nappal: 0,94 °C
<!-- forrás: D. E. Bowler, L. Buyung-Ali, T. M. Knight, A. S. Pullin (2010): Urban greening to cool towns and cities: A systematic review of the empirical evidence. Landscape and Urban Planning 97: 147–155, doi:10.1016/j.landurbplan.2010.05.006 (metaanalízis: egy park nappal átlagosan 0,94 °C-kal hűvösebb, mint egy nem zöld hely), lekérdezve: 2026-12-07 (a szám az összefoglalóból és másodlagos összefoglalókból; részben ellenőrzött). -->

## 7. Tervezd át a teret!
Ez egy kitalált főtér, 10 × 6 mezőre osztva. Kattints egy mezőre: aszfalt → világos kő → gyep → fa. A modell kiírja a délutáni átlagos felszínhőmérsékletet és az éjjeli hőleadást. ==A fa és a gyep hűt, de öntözni, gondozni kell.== A számok a mért tartományok közepéből jönnek.

### Feliratok
- anyag aszfalt: aszfalt
- anyag világos: világos kő
- anyag gyep: gyep
- anyag fa: fa
- gomb aszfalt: csupa aszfalt
- gomb vegyes: vegyes
- gomb fa: sok fa
- tér cím: Kitalált főtér (10 × 6 mező)
- kattints 7: Kattints egy mezőre!
- eredmény felszín: délutáni átlagos felszín: #
- eredmény éjjel: éjjeli hőleadás: #
- eredmény viszonyítás: (100 % = csupa aszfalt)
- fenntartás cím: Gondozás
- fenntartás fa: fák: # (lombhullás, metszés)
- fenntartás gyep: gyep: # mező (öntözés, nyírás)
- forrás 7: Modell: a mért tartományok közepe (Dezső és mtsai 2018) · a világos kő és az éjjeli hőleadás: kitalált érték

### Adatok
<!-- kitalált példa -->
<!-- forrás (az alábbiakra): kitalált, kerek modellparaméterek (terv 02 brief: „a mért tartományok közepéből”). Aszfalt: a 40–50 °C-os napos nappali átlag közepe; gyep: a 19–25 °C közepe; fa alatt: az árnyékos rekortán 19–24 °C-ának közepe (Dezső és mtsai 2018). A világos kőre a forrás csak annyit mond, hogy „a világos színűek sokkal kedvezőbb termikus tulajdonságokkal rendelkeznek”: a 38 °C kitalált. Az éjjeli hőleadás (aszfalt; világos kő; gyep; fa) aránya kitalált, csak a sorrend valószerű. -->
- aszfalt délután: 45 °C (modell)
- világos kő délután: 38 °C (modell)
- gyep délután: 22 °C (modell)
- fa alatt délután: 22 °C (modell)
- éjjeli hőleadás: 100; 85; 35; 55 % (modell)

## 8. Értékek és döntés
A tér szélén öreg platánsor áll: ez **természeti érték**, a természet adta kincs. A kőburkolatos tér és a szobor műemlék: **kulturális érték**, az emberek alkotása. ==Az önkormányzati ülésen mindkettőt védeni kell.== Ki mondja melyik érvet? Rakd a kártyákat a helyére!

### Feliratok
- platán: öreg platánsor
- műemlék: műemlék tér
- természeti jel: természeti érték
- kulturális jel: kulturális érték
- z lakók: lakók
- z műemlék: műemlékvédő
- z költség: pénzügyi bizottság
- é árnyék: árnyék kell a padokhoz
- é éjszaka: hűvösebb éjszakát akarunk
- é kő: a régi kőburkolat érték
- é látszik: a szobor maradjon szabadon
- é öntözés: az öntözés pénzbe kerül
- é gondozás: a fákat gondozni kell
- gomb megoldás 8: Megoldás
- gomb újra 8: Újra
- ülés cím: Önkormányzati ülés: hogyan hűtsük a teret?
- forrás 8: Kitalált tér és szereplők · a tanterv javaslata: szituációs játék – önkormányzati ülés

## 9. Összefoglalás: a lánc
Rakd sorba a kártyákat! ==Sötét, vízzáró burkolat → nappal elnyelt és tárolt hő → éjjeli lassú leadás → meleg éjszaka.== Az ellenszer az árnyék és a párolgás. Hol van még ilyen? A te lakóhelyeden is: kisvárosban, faluközpontban is van hősziget, csak gyengébb.

> megjegyzés: Nézd meg a lakóhelyedet egy térképes alkalmazás 3D-nézetében!

### Feliratok
- hely 1: 1.
- hely 2: 2.
- hely 3: 3.
- hely 4: 4.
- hely 5: 5.
- k burkolat: sötét, vízzáró burkolat
- k elnyel: nappal sok napfényt nyel el
- k tárol: a beton és a kő tárolja a hőt
- k lead: éjjel lassan adja le
- k éjszaka: meleg éjszaka a városban
- gomb megoldás: Megoldás
- gomb újra: Újra
- ellenszer cím: Az ellenszer
- ellenszer sor: árnyék (fa) és párolgás (növény, víz)
- hol cím: Hol van még ilyen?
- hol sor 1: Minden településen, ahol sok a burkolat:
- hol sor 2: a kisvárosban is, csak gyengébb.
- tévhit 9: „Hősziget csak a nagyvárosban van.”

<!--
  Vitatott / bizonytalan pontok:
  - Az állomási különbségek (0,75 °C; éjjel kb. 2–3 °C; nappal 0 alatti) a MODIS-műholdak áthaladásának négy
    időpontjára és csak derült napokra vonatkoznak, nem a teljes napra és minden időjárásra (Lelovics és mtsai 2011).
    Felhős, szeles időben a hősziget gyenge. A két „belvárosi” állomás (Kitaibel Pál utca, Lágymányos) valójában a
    belváros szélén van – a valódi belső-városi különbség valószínűleg nagyobb. A lecke „átlagosan” és „derült napokon”
    alakot ír.
  - A műholdas felszíni értékek (3–4 °C nappal, 2,5–3,5 °C este és hajnalban) a 2001–2017-es havi idősor nyári
    maximumai a teljes város átlagára, nem egy pontra; a központban nyáron nappal több mint 5 °C. A felszíni és a
    léghőmérsékleti hősziget két különböző mennyiség – a lecke ezt kimondja.
  - Az infrahőmérős mérések négy napra és két helyszínre (Bikás park, Móricz Zsigmond körtér) vonatkoznak; az átlagok
    a napos részek nappali (9–10, 13–14, 17–18 órás) méréseinek átlagai. A 3. lépés „nappali átlag” feliratot ír.
  - TERVHIBA (javítva): a terv szerint „a fa árnyékában több mint 15 °C-kal hűvösebb”. A forrás szerint a napos és az
    árnyékos rész között egy fánál (a fa felszínén) és a rekortánfelületeken volt 15 °C-nál nagyobb a különbség; a
    lecke ezért a burkolat (rekortán) napos és árnyékos részét veti össze, és „a fa árnyéka a burkolatot hűti” alakot ír.
  - A park hűtése (0,94 °C) egy nemzetközi metaanalízis átlaga, Budapestre nem mért szám; a hatás a park méretétől,
    a széltől, az öntözéstől függ.
  - A hulladékhő (autók, klíma, fűtés) szerepe városonként és évszakonként változik: télen és nagyon sűrű
    belvárosokban nagyobb. Nyáron, Budapesten a hősziget fő oka a felszín és a beépítés; a lecke ezt a mérésekkel
    (éjjeli csúcs, kevés forgalom) támasztja alá, a modell számai kitaláltak.
  - Kisebb településeken is van hősziget, gyengébb: T. R. Oke (1973): City size and the urban heat island.
    Atmospheric Environment 7: 769–779 (a hősziget legnagyobb értéke a népességgel nő). A lecke számot nem ír.
  - Egészség: a lecke egy semleges mondatot ír (idősek, éjjeli pihenés), tanácsot nem ad. Globális felmelegedés:
    a hősziget helyi jelenség; hőhullámban a kettő hatása összeadódik (IPCC AR6 WGI, 10. fejezet, Box 10.3 – városi
    klíma).

  Modell-egyszerűsítések és források:
  - Keresztmetszet (1., 5. lépés): vázlatos; a zónák sorrendje a terv szerint. A léghőmérséklet a 5. lépésben modell: a
    határ napi menete két fél koszinuszhullám (17 °C 5 órakor, 31 °C 15 órakor); a belváros többlete nappal 0, este
    17 és 22 óra között 2,5 °C-ra nő, hajnalban 3 és 9 óra között eltűnik. A többi zóna ennek egy része (kertváros 40 %,
    lakótelep 70 %, park 50 %, Duna-part 60 %); nappal a park és a Duna 0,94, illetve 0,8 °C-kal hűvösebb a
    napsütés arányában. A felszínek infraszíne ebből és egy kitalált napi melegedésből jön (csak szín, szám nincs).
  - Hőmérleg (4. lépés, FoldBudget): egy-egy tároló (tárolt hő) a belváros és a mező 1 m²-ére. Be: elnyelt napfény
    (85 % / 77 % a napsugárzásból, amely napkeltétől napnyugtáig szinuszosan nő és csökken, delelő 100 egység), a
    városban hulladékhő (állandó 3 egység). Ki: párolgás (8 % / 45 % a napsugárzásból), hőleadás a levegőnek (a
    tárolt hő 12 % / 35 %-a óránként – a kisebb érték a hőt tároló betont és a szűk utcát jelenti). Rögzített lépés
    0,01 óra, explicit Euler, 72 órán át; a lecke a 3. napot mutatja (addigra a napi ciklus beáll, L.checks()), és a
    mérleget a FoldBudget.check ellenőrzi. Elhanyagolva: szél, felhő, a levegő saját hőmérséklete, a talaj mélyebb
    rétegei.
  - Téralakító (7. lépés): a 60 mező délutáni felszínhőmérsékletének egyszerű átlaga; az éjjeli hőleadás a mezőnkénti
    kitalált arányok átlaga (100 % = csupa aszfalt). A fák lombja itt csak a saját mezőjét árnyékolja.
  - Budapest határa: Natural Earth 1:10m (FOLD_MEGYEK); Duna: Natural Earth 1:10m (TORT_MAP_KARPAT). Az állomások
    helye hozzávetőleges, a cím szerint (Kitaibel Pál u. 1., ELTE Lágymányos, Újpest, Pestszentlőrinc – Gilice tér).
-->
