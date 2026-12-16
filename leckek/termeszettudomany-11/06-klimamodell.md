# Ha az időjárást két hétre sem lehet előre jelezni, az éghajlatot hogyan? – káosz, energiamérleg, attribúció
tantárgy: Természettudomány · évfolyam: 11. · témakör: 4. Változó éghajlat · programok: Biológia 11., Fizika 1., Földrajz 5., Kémia 5.

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/termeszettudomany-11/06-klimamodell.md

  ÉVENTE FRISSÍTENDŐ: a HadCRUT5 és az IGCC idősor (a 06-klimamodell.html DATA blokkja), valamint az
  „emberi kényszer 2025” és az „emberi melegedés 2025” sor (a következő IGCC-kiadásból).

  A lecke három modellt mutat, mindhármat „modell” vagy „hasonlat” bélyeggel:
  1. Lorenz-rendszer (2–3. és 9. lépés): HASONLAT a kaotikus rendszerre, nem légkörmodell; az időegysége nem nap.
     Rögzített lépésű RK4 (Δt = 0,01), a futás az init()-ben / a csúszka mozgatásakor előre kiszámolva.
  2. Kétrétegű energiamérleg-modell (4–7. és 9. lépés): az IPCC AR6 WG1 7. fejezetének emulátor-alakja
     (felső óceánréteg + légkör, mélyóceán; Geoffroy et al. 2013 paramétereivel, ahogy az AR6 7. fejezet kódja
     alapértelmezésként használja). A vásznon a H tag = ε·γ·(T − T_mély) – a mélyóceán hőfelvétele.
     Amit elhagy: földrajzi eloszlás, felhők és légkörzés külön, szén-körforgás, a kényszer bizonytalansága
     (a medián ERF-sorral fut), a belső változékonyság (El Niño stb.) – ezért a modellgörbe simább, mint a mérés.
     A modell 1850-ben 0-ról indul, és az eredményt az 1850–1900-as átlagához vonatkoztatja (mint a mérést).
  3. A 7. lépés sávja: ugyanez a modell az érzékenység tartományának két szélével – csak az érzékenység
     bizonytalanságát mutatja, a kényszerét (főleg az aeroszolokét) nem.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: Kísérlet
- magyarázat felirat: Magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- hasonlat bélyeg: hasonlat – nem légkörmodell
- modell bélyeg: modell – egyszerűsített
- vázlatos bélyeg: vázlatos
- újra gomb: Újraindítás
- pálya A: A pálya
- pálya B: B pálya
- hőmérséklet tengely: eltérés az 1850–1900-as átlagtól (°C)
- mért jel: mért (HadCRUT5)
- bizonytalanság jel: a mérés 95 %-os sávja
- modell jel: modell
- csak természetes jel: csak természetes kényszer
- minden kényszer jel: természetes + emberi kényszer

### Adatok
- Lorenz σ: 10 <!-- forrás: E. N. Lorenz (1963): Deterministic Nonperiodic Flow. J. Atmos. Sci. 20(2), 130–141, doi:10.1175/1520-0469(1963)020<0130:DNF>2.0.CO;2, 7. szakasz (136. o.); a cikk szkennelt példányában megnézve 2026-12-16 -->
- Lorenz b: 8/3 <!-- forrás: Lorenz (1963), 7. szakasz: „b = 8/3”, lekérdezve: 2026-12-16 -->
- Lorenz r: 28 <!-- forrás: Lorenz (1963), 7. szakasz: „the slightly supercritical value r = 28”, lekérdezve: 2026-12-16 -->
- Lorenz kritikus r: 24,74 <!-- forrás: Lorenz (1963), 7. szakasz: r = 470/19 = 24,74 (a stacionárius áramlás instabilitásának határa); a lecke L.checks()-ben a (34) képletből újraszámolja, lekérdezve: 2026-12-16 -->
- érzékenység legjobb becslése: 3 °C <!-- forrás: IPCC AR6 WG1 SPM (2021), A.4.4, https://www.ipcc.ch/report/ar6/wg1/downloads/report/IPCC_AR6_WGI_SPM.pdf, lekérdezve: 2026-12-16 -->
- érzékenység valószínű tartománya: 2,5–4 °C <!-- forrás: IPCC AR6 WG1 SPM (2021), A.4.4 („likely range of 2.5°C to 4°C”), lekérdezve: 2026-12-16; második forrás: S. C. Sherwood et al. (2020): An Assessment of Earth's Climate Sensitivity Using Multiple Lines of Evidence. Rev. Geophys. 58, e2019RG000678, doi:10.1029/2019RG000678 – absztrakt (Crossref): 66 %-os tartomány 2,6–3,9 K, 5–95 %: 2,3–4,7 K; lekérdezve: 2026-12-16 -->
- érzékenység nagyon valószínű tartománya: 2–5 °C <!-- forrás: IPCC AR6 WG1 SPM (2021), A.4.4 („very likely range … between 2°C … and 5°C”), lekérdezve: 2026-12-16; vö. Sherwood et al. (2020), 5–95 %: 2,3–4,7 K (lásd fent) -->
- CO₂-duplázás kényszere: 3,93 W/m² <!-- forrás: IPCC AR6 WG1 Technical Summary (2021): a CO₂ megkétszereződésének ERF-je 3,9 ± 0,5 W/m² (TS.3.1); a pontos 3,93 = 3,0 °C × 1,31 W/(m²·°C) a TS Box TS.7 1. ábrájának leírásából (ECS 3,0 °C, visszacsatolási paraméter −1,31), https://www.ipcc.ch/report/ar6/wg1/downloads/report/IPCC_AR6_WGI_TS.pdf, lekérdezve: 2026-12-16 -->
- visszacsatolási paraméter: 1,31 W/(m²·°C) <!-- forrás: IPCC AR6 WG1 TS, Box TS.7, 1. ábra leírása („feedback parameter of –1.31 W m–2 °C–1”, ECS 3,0 °C), lekérdezve: 2026-12-16 -->
- emberi kényszer 2025: 3,10 W/m² <!-- forrás: Indicators of Global Climate Change 2025 (IGCC-2025a), adatsor: doi:10.5281/zenodo.21494229 (2026-07-22), effective-radiative-forcing … annual-mean-timeseries, „anthro”, p50, 2025; CC BY 4.0; a 2025-ös érték az adatsor szerint még előzetes; lekérdezve: 2026-12-16 -->
- emberi kényszer 2025 tartománya: 2,35–3,83 W/m² <!-- forrás: IGCC-2025a (mint fent), „anthro”, p05 és p95, 2025, lekérdezve: 2026-12-16 -->
- mért melegedés 2010–2019: 1,06 °C <!-- forrás: IPCC AR6 WG1 SPM (2021), 11. lábjegyzet („The observed warming to 2010–2019 is 1.06 [0.88 to 1.21] °C”), lekérdezve: 2026-12-16 -->
- mért melegedés 2010–2019 tartománya: 0,88–1,21 °C <!-- forrás: IPCC AR6 WG1 SPM (2021), 11. lábjegyzet; nagyon valószínű (90 %-os) tartomány, lekérdezve: 2026-12-16 -->

## 1. Tippelj: meddig látunk előre?
Az időjárás-előrejelzés számítógépes modellel készül: a mai mérésekből a fizika egyenletei számolják ki a következő napokat. Meddig **használható** ez nálunk? Tippelj!

A mai legjobb modellekkel {előrejelzési határ}. Ha a kezdőállapotot ==tízszer pontosabban== ismernénk, legfeljebb {hosszabbítás} jönne hozzá. Miért ilyen kevés?

### Feliratok
- kérdés 1: Hány napra előre használható az időjárás-előrejelzés?
- tipp 3 nap: kb. 3 nap
- tipp 10 nap: kb. 10 nap
- tipp 1 hónap: kb. 1 hónap
- tipp 2 hónap: kb. 2 hónap
- nap tengely: napok előre
- határ felirat: gyakorlati határ: #
- hosszabbítás felirat: + legfeljebb #, ha a kezdőállapotot tízszer pontosabban ismernénk
- köd felirat: utána: csak valószínűségek
- miért kérdés: Miért nem lehet egy hónapra előre?
- miért válasz: A légkör kaotikus: a mérések apró hibái napról napra felnőnek. A következő lépés egy egyszerű modellen mutatja meg, hogyan.
- forrás 1: Forrás: Zhang és mtsai (2019), J. Atmos. Sci. 76, 1077–1091 (az absztrakt alapján)

### Adatok
- előrejelzési határ: kb. 10 nap <!-- forrás: F. Zhang, Y. Q. Sun, L. Magnusson, R. Buizza, S.-J. Lin, J.-H. Chen, K. Emanuel (2019): What Is the Predictability Limit of Midlatitude Weather? J. Atmos. Sci. 76(4), 1077–1091, doi:10.1175/JAS-D-18-0269.1 – absztrakt („a skillful forecast lead time of midlatitude instantaneous weather is around 10 days”), Crossref-metaadat, lekérdezve: 2026-12-16 -->
- hosszabbítás: 5 nap <!-- forrás: Zhang és mtsai (2019), absztrakt („Reducing the current-day initial-condition uncertainty by an order of magnitude extends the deterministic forecast lead times … by up to 5 days”), lekérdezve: 2026-12-16 -->

## 2. Hajszálnyi eltérés: káosz
A **Lorenz-modell** (1963) három egyenlete egy alulról melegített folyadékréteg áramlását írja le, nagyon leegyszerűsítve.

Két pálya indul, hajszálnyi eltéréssel. Egy ideig együtt futnak, aztán ==szétválnak==: ez a **káosz**. Tízszer pontosabb kezdés csak pár időegységet nyer.

### Feliratok
- cím 2: Két pálya, hajszálnyi eltéréssel
- vetület felirat: a pályák x–z vetülete
- lorenz 1: [[dx/dt]] = σ(y − x)
- lorenz 2: [[dy/dt]] = x(r − z) − y
- lorenz 3: [[dz/dt]] = xy − bz
- paraméterek: σ = #, b = #, r = #
- t tengely: t (időegység)
- x tengely: x
- szétvált felirat: szétváltak: t ≈ #
- eltérés felirat: kezdeti eltérés: #
- eltérés tengely: kezdeti eltérés
- szétválás tengely: szétválás ideje
- meredekség felirat: 10× pontosabban: csak + # időegység
- átlag felirat: hat különböző kezdőhely átlaga
- kezdeti eltérés csúszka: A kezdeti eltérés (x-ben)
- eltérés szavak: egy tized, egy század, egy ezred, egy tízezred, egy százezred, egy milliomod, egy tízmilliomod, egy százmilliomod, egy milliárdod

### Adatok
- kezdeti eltérés kitevője: −5 <!-- forrás: kitalált példa (a csúszka kezdőértéke: 10⁻⁵) -->
- szétválási küszöb: 8 <!-- forrás: kitalált példa – „szétváltak”, ha a két pálya távolsága a 3D térben nagyobb 8 egységnél (az attraktor kb. 40 egység széles) -->

## 3. Ötven pálya: a felhő megmarad
Most ötven pálya indul szinte ugyanonnan. Egy-egy pontot hamar nem lehet követni, a **felhő alakja** mégis ugyanaz marad.

Az **időjárás** a pillanatnyi állapot, az **éghajlat** ==a sok állapot statisztikája==. Erősítsd a „fűtést” (*r*)! A felhő és az átlag elmozdul – ez a változás már kiszámítható.

### Feliratok
- cím 3: Ötven pálya: a felhő megmarad
- egy pálya felirat: egy pálya: követhetetlen
- eloszlás cím: a z értékek eloszlása
- átlag z felirat: átlag: z = #
- régi átlag felirat: r = # mellett: z = #
- időjárás kártya: Időjárás: hol van MOST egy pont? – kaotikus.
- éghajlat kártya: Éghajlat: a felhő és az átlag – stabil, a fűtéssel eltolható.
- r felirat: r = #
- r csúszka: A „fűtés” erőssége (r)

### Adatok
- pályák száma: 50 <!-- forrás: kitalált példa (a brief szerint 50 kezdőpont) -->
- együttes szórása: 0,001 <!-- forrás: kitalált példa – a kezdőpontok legfeljebb ennyivel térnek el egymástól koordinátánként (seed: 606) -->

## 4. A modell belseje: energiamérleg
A **klímamodell** a fizika törvényeit futtatja számítógépen; a lényege az **energiamérleg**. Ha a Föld több energiát kap, mint amennyit kisugároz (ez a **kényszer**, W/m²-ben), melegszik, amíg a kisugárzás utol nem éri.

Itt két doboz: felső óceánréteg és mélyóceán. A mély lassan nyeli el a hőt, ==ezért késik== a melegedés.

### Feliratok
- cím 4: Energiamérleg, két dobozban
- mérleg képlet: C · [[ΔT/Δt]] = F − λT − H
- kényszer nyíl: kényszer F
- kisugárzás nyíl: kisugárzás-többlet λT
- hőfelvétel nyíl: H: a mélyóceán hőfelvétele
- felső doboz: felső réteg: T = # °C
- mély doboz: mélyóceán: # °C
- arány felirat: A doboz magassága a hőkapacitással arányos: a mélyóceán kb. 13-szor nagyobb.
- egyensúly felirat: egyensúly: F/λ = # °C
- felső görbe: felső réteg (T)
- mély görbe: mélyóceán
- év utána tengely: év a kényszer bekapcsolása után
- felmelegedés tengely: ΔT (°C)
- kényszer 2025 kártya: Emberi kényszer 2025-ben: # (#)
- duplázás kártya: Kétszer annyi CO₂, mint 1750-ben: 3,93 W/m²
- kényszer csúszka: Hirtelen kényszer (F)
- duplázás gomb: kétszer annyi CO₂
- forrás 4: Forrás: IPCC AR6 WG1 (2021), 7. fejezet modellje; kényszer: IGCC 2025 (CC BY 4.0)

### Adatok
- felső réteg hőkapacitása: 8,2 W·év/(m²·°C) <!-- forrás: IPCC AR6 WG1 7. fejezet kódja (IPCC-WG1/Chapter-7, src/ar6/twolayermodel, MIT licenc; „cmix 8.2 – Geoffroy et al., 2013, Part II”), https://github.com/IPCC-WG1/Chapter-7, lekérdezve: 2026-12-16 -->
- mélyóceán hőkapacitása: 109 W·év/(m²·°C) <!-- forrás: mint fent („cdeep 109.0”), lekérdezve: 2026-12-16 -->
- hőcsere-együttható: 0,67 W/(m²·°C) <!-- forrás: mint fent („gamma_2l 0.67”), lekérdezve: 2026-12-16 -->
- mélyóceán-hatékonyság: 1,28 <!-- forrás: mint fent („eff 1.28”; Geoffroy et al. 2013, J. Climate 26, 1859–1876), lekérdezve: 2026-12-16 -->

## 5. Mérés és modell, 1850–2025
A fekete vonal a **mért** globális átlaghőmérséklet. A modell ugyanazt az egyenletet kapja, a mért kényszerekkel.

==Kapcsold ki őket egyenként!== Melyik kell ahhoz, hogy a modell kövesse a mérést? Figyeld a vulkánkitörések utáni lehűlést is.

> megjegyzés: Az üvegházhatás: fizika 7–8., 14. lecke.

### Feliratok
- cím 5: Mérés és modell, 1850–2025
- kényszer tengely: kényszer (W/m²)
- Nap gomb: Nap
- vulkánok gomb: vulkánok
- üvegházgázok gomb: üvegházgázok
- aeroszolok gomb: aeroszolok és egyéb
- összes kényszer jel: összesen
- forrás 5: Forrás: Met Office Hadley Centre & UEA CRU, HadCRUT.5.2.0.0 (OGL v3) · kényszer: IGCC 2025 (CC BY 4.0)

## 6. Tévhit: „csak egy természetes ciklus”
Ha csak a Napot és a vulkánokat kapcsoljuk be, a modell ==ellapul==, a mérés elhúz mellőle. Az emberi kényszerekkel együtt visszaadja.

Ez az **attribúció**: az okok szétválasztása. Az IPCC (2021) szerint 2010–2019-re az emberi eredetű melegedés {emberi melegedés 2010–2019}, a természetes tényezőké közel nulla.

> megjegyzés: Az állítást cáfoljuk, nem az embert.

### Feliratok
- cím 6: Természetes ciklus?
- tévhit 6: „A melegedés csak természetes ciklus.”
- csak természetes felirat: Nap + vulkánok: ellapul
- minden kényszer felirat: + emberi kényszer: követi
- attribúció cím: IPCC AR6: mi okozta a melegedést 1850–1900 → 2010–2019?
- °C felirat: °C
- sor mért: mért melegedés
- sor emberi: emberi eredetű összesen
- sor üvegház: üvegházgázok
- sor aeroszol: aeroszolok és egyéb emberi
- sor természetes: természetes (Nap, vulkánok)
- sor belső: belső ingadozás
- tartomány jel: sáv: valószínű tartomány (a méréseknél 90 %)

### Adatok
- emberi melegedés 2010–2019: 1,07 °C <!-- forrás: IPCC AR6 WG1 SPM (2021), A.1.3 („best estimate of 1.07°C”), lekérdezve: 2026-12-16 -->
- emberi melegedés 2010–2019 tartománya: 0,8–1,3 °C <!-- forrás: IPCC AR6 WG1 SPM, A.1.3 („likely range … 0.8°C to 1.3°C”), lekérdezve: 2026-12-16 -->
- üvegházgázok hatása: 1,0–2,0 °C <!-- forrás: IPCC AR6 WG1 SPM, A.1.3 („well-mixed GHGs contributed a warming of 1.0°C to 2.0°C”, valószínű), lekérdezve: 2026-12-16 -->
- aeroszolok hatása: −0,8; 0,0 °C <!-- forrás: IPCC AR6 WG1 SPM, A.1.3 („other human drivers (principally aerosols) contributed a cooling of 0.0°C to 0.8°C”, valószínű), lekérdezve: 2026-12-16 -->
- természetes hatás: −0,1; 0,1 °C <!-- forrás: IPCC AR6 WG1 SPM, A.1.3 („natural drivers changed global surface temperature by –0.1°C to +0.1°C”, valószínű), lekérdezve: 2026-12-16 -->
- belső változékonyság: −0,2; 0,2 °C <!-- forrás: IPCC AR6 WG1 SPM, A.1.3 („internal variability changed it by –0.2°C to +0.2°C”, valószínű), lekérdezve: 2026-12-16 -->

## 7. Az érzékenység: tartomány, nem egy szám
Mennyit melegszik a Föld, ha a CO2 kétszeresére nő, és megvárjuk az egyensúlyt? Ez az **éghajlati érzékenység**. Az IPCC legjobb becslése {érzékenység legjobb becslése}, valószínű tartománya {érzékenység valószínű tartománya}.

Húzd a csúszkát! A modellgörbe sávvá szélesedik. ==A bizonytalanság nem tudatlanság==: számszerű tartomány.

### Feliratok
- cím 7: Az érzékenység: tartomány
- valószínű jel: valószínű (2,5–4 °C)
- nagyon valószínű jel: nagyon valószínű (2–5 °C)
- skála cím: Éghajlati érzékenység (CO₂ kétszeresére, egyensúlyban)
- skála egység: °C
- érzékenység jel: a csúszka: # °C
- lambda kiírás: λ = 3,93 W/m² / érzékenység = # W/(m²·°C)
- modell 2010 kiírás: modell 2010–2019: # °C · mért (IPCC): # °C (#)
- érzékenység csúszka: Éghajlati érzékenység

## 8. Honnan tudjuk?
**Mérés:** hőmérők a szárazföldön, hajókon és bójákon, 1850 óta. **Kényszer:** évente frissített nemzetközi értékelés. **Érzékenység:** több független bizonyíték.

Egy valódi klímamodell ==sok alrendszert== kapcsol össze, és egyre bővül. A jövőt **forgatókönyvek** (SSP) szerint számolja: mennyi lesz a kibocsátás.

> megjegyzés: A forgatókönyvek eredménye: biológia 9–10. / 17. lecke, 7. lépés.

### Feliratok
- cím 8: Honnan tudjuk?
- alr légkör: légkör (szél, felhő, sugárzás)
- alr aeroszol: aeroszolok
- alr óceán: óceán (áramlás, hő)
- alr tengeri jég: tengeri jég
- alr szárazföld: szárazföld, növényzet
- alr jégtakaró: jégtakaró
- alr szén: szénkörforgás
- rács felirat: A modell a Földet cellákra osztja; minden cellában a fizika egyenletei számolnak.
- honnan cím: Ki mérte, hogyan, mennyire biztos?
- honnan mérés cím: Hőmérséklet – HadCRUT5
- honnan mérés: Met Office Hadley Centre és East Anglia-i Egyetem: szárazföldi állomások és tengerfelszín (hajók, bóják), 1850-től, 95 %-os bizonytalansági sávval.
- honnan kényszer cím: Kényszer – IGCC 2025
- honnan kényszer: Évente frissített nemzetközi értékelés az IPCC módszerével: emberi kényszer 2025-ben # (5–95 %: #).
- honnan érzékenység cím: Érzékenység – IPCC AR6 (2021)
- honnan érzékenység: Folyamatok, mért melegedés, őséghajlat és modellek együtt: valószínű tartomány #.
- honnan emberi cím: Emberi eredetű melegedés 2025-ben
- honnan emberi: IGCC 2025: # (5–95 %: #) – több független attribúciós módszer összevetése.
- forgatókönyv felirat: A jövő: forgatókönyvek (SSP) – biológia 9–10. / 17.
- forrás 8: Forrás: Morice és mtsai (2021); IGCC 2025 (CC BY 4.0); IPCC AR6 WG1 (2021)

### Adatok
- emberi melegedés 2025: 1,38 °C <!-- forrás: IGCC-2025a, temperature-attribution … headline, „Annual, anthropogenic, 2025”, p50; doi:10.5281/zenodo.21494229, CC BY 4.0, lekérdezve: 2026-12-16 -->
- emberi melegedés 2025 tartománya: 1,1–1,7 °C <!-- forrás: IGCC-2025a, mint fent, p05 és p95, lekérdezve: 2026-12-16 -->

## 9. Összefoglalás
- **Időjárás** = állapot: kaotikus, kb. két hétnél tovább nem látunk.
- **Éghajlat** = statisztika: a kényszerre kiszámíthatóan válaszol.
- A modell ==csak az emberi kényszerrel együtt== adja vissza a mért melegedést (attribúció).
- {érzékenység valószínű tartománya}: az érzékenység valószínű tartománya.

> megjegyzés: Vita: mit jelent egy „90 %-os esély” egy előrejelzésben?

### Feliratok
- cím 9: Időjárás, éghajlat, modell – egy képen
- össz időjárás: Időjárás = állapot
- össz időjárás 2: Két hajszálnyira eltérő kezdés szétfut: napokra előre jelezhető.
- össz éghajlat: Éghajlat = statisztika
- össz éghajlat 2: A felhő és az átlaga stabil; a „fűtés” eltolja: előre jelezhető.
- össz attribúció: Mérés ↔ modell
- össz attribúció 2: Csak természetes kényszerrel (szaggatott) ellapul; az emberivel követi a mérést.
- fok jel: °C
- össz érzékenység: Érzékenység: valószínű tartomány #, legjobb becslés #

<!-- Vitatott / bizonytalan pontok:
  - Az éghajlati érzékenység: tartomány, nem pont (2,5–4 °C valószínű, 2–5 °C nagyon valószínű – IPCC AR6 SPM A.4.4;
    második forrás: Sherwood et al. 2020, 66 %: 2,6–3,9 K, 5–95 %: 2,3–4,7 K – a két értékelés összhangban van, az AR6
    részben erre épül, ezért nem teljesen független). A sáv csak ezt a bizonytalanságot mutatja, a kényszerét
    (aeroszolok) nem.
  - Emberi eredetű kényszer: IGCC 2025a: 3,10 [2,35–3,83] W/m² (2025); az IPCC AR6 SPM A.4.1 2019-re 2,72 [1,96–3,48]
    W/m²-t ad – más év (2019 ↔ 2025) és más kiadás; a vásznon csak az IGCC-érték van.
  - Emberi eredetű melegedés: két forrás, két időpont: IPCC AR6 (2010–2019: 1,07 °C, 0,8–1,3 °C) és IGCC 2025a
    (2025: 1,38 °C, 1,1–1,7 °C, 5–95 %). A két szám nem ellentmond: más időszak, más kiadás.
  - A modell „csak természetes” görbéje 2010–2019-re kb. +0,13 °C – kicsit az IPCC valószínű tartománya (−0,1…+0,1 °C)
    fölött; oka az egyszerű modell és az, hogy 1850–1900-ban több volt a nagy vulkánkitörés. Ezt a vásznon nem írjuk
    ki számmal; a tanári megbeszéléshez jó példa a modell korlátjára.
  - A modell ECS = 3 °C-kal 2010–2019-re kb. 1,16 °C-ot ad (a mért 1,06 °C, 0,88–1,21 °C tartományában). A lecke nem
    állítja, hogy a múltból ki lehetne számolni az érzékenységet: az aeroszol-kényszer bizonytalansága ezt erősen korlátozza.
  - Zhang et al. (2019): a 10 napos gyakorlati határ és a „legfeljebb kb. 5 nap” csak az absztraktból (Crossref) –
    a cikk teljes szövegét nem láttuk. A „két hét” (cím) ennek a kettőnek az összege, kerekítve.
  - Lorenz (1963): a paramétereket a cikk szkennelt példányának 136. oldalán néztük meg (σ = 10, b = 8/3, r = 28,
    kritikus r = 470/19 = 24,74). A cikkben a Rayleigh-paraméter jele r; a mai könyvek gyakran ρ-t írnak.
  - A 2. lépés „10× pontosabban: + kb. 2,5 időegység” saját számolás (6 kezdőhely átlaga, lineáris illesztés a
    kitevőre); csak a modellre érvényes, az időegység nem nap.
  - Kihagyva (forrás nélkül nem írjuk ki): WMO 2025-ös összesítő; a HadCRUT5 helyett más adatsorok egyedi értékei;
    a klímamodellek rácsfelbontása és fejlődésük évszámai (a 8. lépés vázlata szám nélkül, „vázlatos” bélyeggel).
  - A Berkeley Earth adatsorát licence (CC BY-NC 4.0) miatt nem használjuk.
> tervjavítás: A brief „egydobozos modell (C · dT/dt = F − λT)”-t kér. Egy dobozzal (kis C) az érzékenység valószínű
  tartományából (λ = 0,98–1,57) a modell a mért 2010–2019-es melegedést kb. 1,3–2-szer túllőné (saját számolás:
  1,45–2,15 °C a mért 1,10 °C helyett), mert hiányzik a mélyóceán késleltetése.
  A lecke ezért az IPCC AR6 7. fejezetének kétrétegű emulátorát használja (felső réteg + mélyóceán), az ott
  alapértelmezett paraméterekkel; a vásznon a második doboz egyetlen H taggal jelenik meg.
> tervjavítás: A brief „λ-csúszkát” kér; a csúszka az éghajlati érzékenységet állítja (2–5 °C, az IPCC tartományai
  ezen a skálán vannak megadva), a λ = 3,93 W/m² / érzékenység a kiírásban látszik.
> tervjavítás: A brief 1. lépésének csúszkás tippje (1–60 nap) helyett a kötelező TtTipp gombos tippje (3 nap / 10 nap /
  1 hónap / 2 hónap); a feloldás a vásznon az 1. lépésben, a magyarázat a 2.-ban.
> tervjavítás: A brief a mért melegedést 2011–2020-ra adja (1,09 [0,95–1,20] °C, SPM A.1.2); az attribúciós számok
  (1,07 °C) viszont 2010–2019-re vonatkoznak. Az összevetéshez a lecke az SPM 11. lábjegyzetének 2010–2019-es mért
  értékét használja: 1,06 [0,88–1,21] °C.
> tervjavítás: A HadCRUT5 „aktuális változata” 2026-12-16-án a 5.2.0.0 (2026-09-18). A korábbi 5.0.2.0 éves fájljában a
  2025-ös sor csak január–februárt tartalmazza (1,55 °C helyett a teljes év 1,43 °C) – ezt nem szabad használni.
> tervjavítás: A brief az IGCC 2025a adatsort „Forster et al.” néven említi; a Zenodo-rekord (doi:10.5281/zenodo.21494229)
  szerzői sorrendje Smith, Walsh, Gillett et al.; a lecke így hivatkozza.
-->

<!-- licenc:
  - HadCRUT.5.2.0.0 (a HTML DATA blokkjában: hc, hcLo, hcHi): „HadCRUT.5.2.0.0 data were obtained from
    http://www.metoffice.gov.uk/hadobs/hadcrut5 on 2026-12-16 and are © British Crown Copyright, Met Office 2021,
    provided under an Open Government License, http://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/”.
    Hivatkozás: Morice, C. P. et al. (2021): An updated assessment of near-surface temperature change from 1850:
    the HadCRUT5 data set. JGR Atmospheres 126, e2019JD032361, doi:10.1029/2019JD032361.
  - IGCC-2025a (sun, vol, ghg, aer; a 2025-ös értékek): Smith, C., Walsh, T., Gillett, N. et al.: Indicators of Global
    Climate Change 2025, doi:10.5281/zenodo.21494229, CC BY 4.0. Az összevonás (ghg, aer) saját számolás.
  - IPCC AR6 WG1 számok: idézés (SPM, TS), a szöveg saját fordítás/összefoglalás.
  - A modellparaméterek: IPCC-WG1/Chapter-7 (MIT licenc), Geoffroy et al. (2013).
  - Minden ábra saját rajz a fenti számokból; ábrát, fotót nem vettünk át.
-->

<!-- Szakmai ellenőrzés: klimatológus / légkörfizikus, dátum: –, ajánlás verziója: – (még nincs lektorálva: az energiamérleg-modell egyszerűsítései és paraméterei, a „csak természetes” görbe értelmezése, az attribúció leírása és az IPCC-tartományok, a káosz–éghajlat megkülönböztetés és a Lorenz-hasonlat határai, a 10 napos előrejelzési határ megfogalmazása) -->
