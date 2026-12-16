# Pilot: Természettudomány 11. – gyártási metrikák

A sorozat 2026-12-16-án készült, a Történelem 11–12. után közvetlenül, a felhasználó távollétében.

- **Körülmények:** **egyetlen párhuzamos hullám**, mint az előző három 11–12-es sorozatnál: a tervező al-ügynök után
  mind a 17 lecke al-ügynöke egyszerre indult (a terv commitja 19:05, `83caf9b`, benne az index B1–B2 javítása a
  „11” évfolyamhoz). Gazdalecke és új közös modul nincs; a leckék meglévő modulokat vesznek át (bájtra azonosan,
  md5-tel), az új rajzolók `JELÖLT` blokkok a lecke saját kódjában (terv 4.3, szerződés 34.). A hullám alatt a
  Történelem 11–12. utolsó leckéi, majd a Digitális kultúra 11. tervezője és 17 leckeügynöke is futott.
- **Token / idő:** az al-ügynök összesített tokenszáma és futásideje a Claude Code jelentéséből; a koordináló fő
  munkamenet nincs benne.
- **Koordinátori ellenőrzés:** minden leckén újrafuttatott build és QA (`--at settle --back`, 0 hiba), minden lépés
  kontaktlapja átnézve.
- **Tartalmi elv:** a brief nem forrás – minden szám elsődleges vagy tudományos forrásból (IPCC, ügynökségi adat,
  cikk, jogszabály), bizonytalan számnál tartomány a rajzon is; ami modell vagy kitalált adat, bélyeget kap.

| # | lecke | lépés | token | idő | QA | megjegyzés |
|---|---|---|---|---|---|---|
| 01 | kontrollcsoport | 9 | 368 296 | 22,0 perc | ✓ (`L.checks` 11) | JELÖLT **TtTrial**, **TtDilute**. Kontrollcsoport, placebo, hígítás. Az NHMRC 2015 helyett EASAC 2017 (az NHMRC nem volt elérhető); Cochrane csak absztrakt. Egy glif-figyelmeztetés: a ⁻ hiányzik a JetBrains Monóból |
| 02 | mrns-vakcina | 9 | 89 610 | 21,9 perc | ✓ (`L.checks` 11) | JELÖLT **TtMrna**. Karikó–Weissman, elutasított ötlettől a Nobel-díjig. **Briefhiba:** Karikó Szolnokon született |
| 03 | aral-to | 9 | 195 675 | 32,7 perc | ✓ (`L.checks` 23) | JELÖLT **TtBasin** (tómedence mért szint–terület görbével). Vízmérleg-modell (1989-ig követi a mérést, utána kimondva eltér), só marad, vízlábnyom, Kokarali-gát. **Tervjavítás:** a tipp a 2014-es 10,4 %; 1960-as pontos számok Micklin és mtsai 2020-ból |
| 04 | utaskilometer | 9 | 158 389 | 30,4 perc | ✓ (`L.checks` 20) | JELÖLT **TtSankey**. DOE/EPA (Wayback-mentés), DESNZ 2026 (OGL), IPCC AR5 Annex III, EEA. **Briefhibák:** a 29,5 g/km termelés + hálózati veszteség; az EV „> 77 %”-a csak fékenergia-visszanyeréssel → 65–69 % |
| 05 | erc-telefon | 9 | 143 730 | 31,1 perc | ✓ (`L.checks` 22) | JELÖLT **TtOre**. Határérték-ércminőség, meddőhegy log–log, városi bányászat. A brief két forrás nélküli állítása kihagyva. **Koordinátori javítás:** a 7. lépésben az „aranyérc” feliratot áthúzta a görbe → a görbe fölé került |
| 06 | klimamodell | 9 | 291 763 | 38,0 perc | ✓ (`L.checks` 18) | JELÖLT **TtLorenz**, **TtEbm**. Lorenz-káosz, kétrétegű energiamérleg-modell, HadCRUT5.2 (OGL) ↔ modell, IGCC 2025 kényszerek, attribúció, ECS-sáv. **Tervjavítás:** egydobozos modell helyett kétrétegű (egy dobozzal 1,45–2,15 °C jönne a mért 1,10 helyett). **Koordinátori javítás:** a bélyeg szövege csonka volt („egyszerűsít”) |
| 07 | jegkorszakok | 9 | 273 307 | 46,8 perc | ✓ (`L.checks` 23) | JELÖLT **TtOrbit** (Berger-képlet). Milanković-pálya, 65° É, Bereiter 800 ezer éves CO₂-sor, visszacsatolási hurok, középkori meleg időszak / kis jégkorszak régiónként. **Tervjavítás:** a BL91 mai excentricitása eltér → mai pálya az NSSDC-ből |
| 08 | szelsosegek | 9 | 90 900 | 26,6 perc | ✓ (`L.checks` 20) | JELÖLT **TtBell**. Eltolt harang, farok, IPCC SPM.6 sávok, attribúció. **Briefhibák:** az SPM.6 az év legmelegebb napjáról szól; a csúszka a legmelegebb nap eltolása, nem a globális melegedés; a sajtóbeli „4×” nincs a Stott-absztraktban |
| 09 | elo-bolygo-index | 9 | 132 245 | 30,8 perc | ✓ (`L.checks` 29) | JELÖLT **TtLpi**, **TtMass**. Mértani átlag, LPR 2026 (−73,2 %, −78…−67), a Leung–Buschke-vita („vitatott”), biomassza-négyzetek (Bar-On 2018, Greenspoon 2023). **Pontosítás:** Leung egy korábbi LPI-re vonatkozik |
| 10 | szazszorszep-vilag | 9 | 175 101 | 28,4 perc | ✓ (`L.checks` 11) | JELÖLT **TtDaisy**. Teljes Watson–Lovelock 1983 modell, hiszterézis, gyenge ↔ erős Gaia-olvasat, oxigén (jól alátámasztott) ↔ CLAW (nem igazolódott) |
| 11 | romlas-pazarlas | 9 | 200 997 | 34,5 perc | ✓ (`L.checks` 16) | JELÖLT **TtGrowth**, **TtFoodChain**. Baktériumnövekedés (modell), WHO veszélyzóna, a két dátumjelölés (1169/2011/EU szó szerint), FAO-veszteség ↔ UNEP-hulladék (nem adható össze). A brief „wow”-mondata pontatlan → kihagyva |
| 12 | dozis | 9 | 147 560 | 44,3 perc | ✓ (`L.checks` 12) | JELÖLT **TtDose**. Paracelsus (közkincs, eredeti + saját fordítás), dózis–hatás görbe, LD50, CLP-kategóriák, három természetes anyag valódi LD50-je (HSDB). Emberi adag nincs, vészhelyzetre csak 112 |
| 13 | hajlam | 9 | 111 579 | 36,4 perc | ✓ (`L.checks` 22) | JELÖLT **TtTwins**, **TtLiability**. Ikermódszer, NCD-RisC (+11,0 cm), Jelenkovic 2016, Yengo 2022, küszöbmodell, relatív ↔ abszolút kockázat. Nincs rassz/IQ |
| 14 | aszteroida | 9 | 209 866 | 42,4 perc | ✓ (`L.checks` 14) | JELÖLT **TtDeflect**. Becsapódási gyakoriság, CNEOS, d ≈ Δv·t (körpályán 3·Δv·t), DART (−33,0 ± 1,0 perc, β 2,2–4,9), kréta–tercier („vitatott” vulkanizmus). **Briefhibák:** Didymos 761 m (nem 780); 96 % (nem 95) |
| 15 | gps-relativitas | 9 | 148 644 | 36,5 perc | ✓ (`L.checks` 20) | JELÖLT **TtClock**. −7,2 / +45,8 / +38,6 µs/nap Ashby 2003 állandóiból, NTS-2, IS-GPS-200N frekvencia, átfordulás 9545 km-nél |
| 16 | mikromuanyag | 9 | 298 457 | 45,4 perc | ✓ (`L.checks` 13) | JELÖLT **TtFrag**. Aprózódás (8ⁿ), méretskála, PET-lánc (KemMol v1.2), EN 13432 ↔ tengervíz (Bagheri 2017), PETáz/MHETáz. **Briefhiba:** a 8,7 % a termelés alapanyaga, nem újrahasznosítási arány. Az OECD 2022 nem volt elérhető → kimaradt |
| 17 | gepi-tanulas | 9 | 164 327 | 29,2 perc | ✓ (`L.checks` 12) | JELÖLT **TtNeuron**. Mesterséges neuron, gradiensmódszer, rejtett réteg, túltanulás, torzított adat (kitalált motoradat), 2024-es fizikai Nobel-díj (Nobel API) |

## Összesítés

- **Al-ügynökök:** 18 (1 terv + 17 lecke), a leckék **egyszerre**. Javítókör nem kellett; a koordinátor két
  leckén javított (05: felirat a görbén; 06: csonka bélyegszöveg).
- **Falióra:** a terv commitjától (19:05) az utolsó lecke commitjáig (19:52) **47 perc** a 17 leckére – a terv
  ~36 perce előtte. Az első kész lecke 22, az utolsó 47 perc után jött.
- **Token:** al-ügynökök összesen **3 529 890** (terv 329 444, leckék 3 200 446; leckénként 90–370 ezer, átlag
  ~188 ezer).
- **Al-ügynök-idő:** a terv 36 perc, a leckék 577 perc (**9,6 óra**); egy lecke átlagosan **34,0 perc**.
- **`L.checks`:** összesen 297, leckénként 11–29.
- **Forráskeret:** több ügynök a WebSearch-keret kimerülése vagy 403-as oldalak miatt közvetlen letöltésre,
  Wayback-mentésre, PMC- vagy NCBI-változatra váltott; ami csak absztraktból ellenőrzött, azt a `.md` jelzi.
- **Adatlicenc:** átvett adatsor csak szabadon újraközölhető forrásból (HadCRUT5 – OGL, IGCC – CC BY, Berger &
  Loutre – CC BY, NOAA/NASA/USGS – közkincs, DESNZ – OGL); Berkeley Earth nincs. Ipari szövetség adata (16)
  bélyeggel. Fotó nincs.
- **Modulok:** új közös modul nincs. Átvett (bájtra azonos, md5 ellenőrizve): TtTipp v1.1 (mind a 17), BioPlot
  v1.2, BioPop v1.1, BioZoom, MatRand, MatPlot v1.1, MatChart v1.1, FoldBudget v1.1, FoldChart v1.1, TortMap v1.3,
  TortGlobe v1.1, FizVec, KEM_ELEMEK, KemPSE, KemGHS, KemTx, KemAtom, KemMol v1.2, TtIkon.
- **`JELÖLT` blokkok (22, egységesítésre):** TtTrial, TtDilute (01), TtMrna (02), TtBasin (03), TtSankey (04),
  TtOre (05), TtLorenz, TtEbm (06), TtOrbit (07), TtBell (08), TtLpi, TtMass (09), TtDaisy (10), TtGrowth,
  TtFoodChain (11), TtDose (12), TtTwins, TtLiability (13), TtDeflect (14), TtClock (15), TtFrag (16), TtNeuron
  (17). Névütközés nem volt (a neveket a terv adta).
- **A briefben talált hibák / pontosítások:** a legtöbb leckében. Jellemzően: a forrás definíciója más, mint a
  brief egyszerűsítése (04, 08, 16), egy szám pontatlan (02, 14), forrás nélküli „wow” (05, 11 → kihagyva), a
  javasolt modell nem adja vissza a mérést (06 → kétrétegű).
- **Lektor:** kötelező a terv szerint a 01, 02, 06, 07, 08, 11, 12, 13 leckében; a 03 (hidrológus) és a 05
  (geológus) ügynöke is kötelezőnek jelölte; a többiben ajánlott.
- **Ismétlődő motor-, build- és modulhiányok:**
  - **Build:** a `range` típus nem fogad negatív határt (06, 09) és `°`-os egységet (07); 12 értékes jegyre kerekít
    (15).
  - **TtTipp:** nincs „késleltetett feloldás” (több lépéssel később) – 12, 15 megkerülte.
  - **MatPlot / FoldChart:** nincs logaritmikus tengely és felső indexes felirat (15); a JetBrains Monóban nincs ⁻
    (01, 05, 06); a FoldChart második y-tengelye nem kapcsolható ki (07).
  - **KemGHS:** a palackcímke rövid (12). **TtIkon:** nincs haszonállat- és emberikon (09).
  - **Modullá emelésre javasolt:** TtSankey, TtNeuron, TtOrbit, TtLorenz/TtEbm, TtGrowth, TtDose + TtBell +
    TtLiability (közös eloszlás-modul), TtBasin, TtFrag.
