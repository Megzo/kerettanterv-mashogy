# Pilot: Matematika 11–12. – gyártási metrikák

A sorozat 2026-12-16-án készült, Ultra-előfizetéssel, a heti keret utolsó napján (a felhasználó szerint előtte
~10 % volt elhasználva), a felhasználó távollétében.

- **Körülmények:** **egyetlen párhuzamos hullám** – a tervező al-ügynök után mind a 16 lecke al-ügynöke egyszerre
  indult (nincs 5 órás limit). Ezért a terv nem használ gazdaleckét és új közös modult: a leckék csak meglévő
  modulokat vesznek át (bájtra azonosan, md5-tel), az új rajzolók `JELÖLT` blokkok a lecke saját kódjában (terv 4.3).
- **Token:** az al-ügynök összesített tokenszáma a futás végi jelentésből; a koordináló fő munkamenet nincs benne.
  Ahol az ügynök kontextusa összefoglalásra került, a szám hiányos (≥). **Idő:** az al-ügynök futásideje a
  Claude Code jelentéséből (az ügynökök saját becslése – „1,5–3 óra” – rendre túlzó volt).
- **Koordinátori ellenőrzés:** minden leckén újrafuttatott build és QA (`--at settle --back`, 0 hiba), minden lépés
  kontaktlapja átnézve; a kulcsszámok szúrópróbája (lásd az összesítést).

| # | lecke | lépés | token | idő | QA | megjegyzés |
|---|---|---|---|---|---|---|
| 01 | nim | 9 | ≥130 288 | 34,8 perc | ✓ (`L.checks` 17 + 7 `MatText.check`) | MatLogic; játszma a gép ellen, V/N rács, kettes számrendszer oszloplámpákkal, igazságtábla 512 állással (64/0/0/448), A) és B) lemma, a két irány együtt, négykupacos játék. **Briefhiba:** a 6–7. lépés irány-felosztása rossz volt (mindkét irányhoz kell mindkét lemma) → 5: A), 6: B), 7: együtt. Bouton 1901 JSTOR-szkennel ellenőrizve. Igény: vászonra rajzolt +/− léptető; a `--det` törli a képmappát |
| 02 | ketszer-szamolj | 9 | ≥99 977 | 30,0 perc | ✓ (`L.checks` 26–27) | MatGraf; JELÖLT **MatBinom** (kétszintes binomiális jel, BigInt). Pókerkezek (mind a 2 598 960 Pythonnal), MATEMATIKA-anagramma, kiválasztás = otthagyás, Pascal „Anna benne van / nincs”, (a+b)ⁿ, kézfogás-gráf. **Briefhiba:** a 9–10/15-ben nincs Galton-deszka → hivatkozás 9–10/03, 7–8/02. Igény: binomiális jelölés a buildben és a MatTextben (B2), keskeny szóköz |
| 03 | maradekok | 9 | ≥102 284 | 29,4 perc | ✓ (`L.checks` 30) | MatVenn; JELÖLT **MatMod** (maradékóra, `powMod`, `orbit`). 427 427-trükk (1001 = 7·11·13), napok órája (2026. 12. 16. + 100 nap = 2027. 03. 26. péntek – koordinátor ellenőrizte), 7²⁰²⁶ (1713 jegy, vége 9), 9-es szabály bizonyítása, relatív prímek, számrendszerek. **Briefhiba:** 2026 = 2210001₃ (nem 2202001₃ – az 1999). Igény: egymásba ágyazott halmazok; a build az „5–6/03”-at törtnek veszi |
| 04 | logaritmus | 9 | ≥101 410 | 30,0 perc | ✓ (`L.checks` 17) | MatPlot, MatFv; JELÖLT **MatLog** (log. skála, lg-vonalzó). M136279841 eleje/vége BigInt-tel, 2^(1/2) permanenciával, déloszi kocka, 2^√2 közelítései, exponenciális és log. függvény, logarléc, ⌊lg N⌋ + 1 = 41 024 320 (mersenne.org, 2026-12-16; „frissítendő”). Brief rendben. Igény: MatText `2^√2` zárójel nélkül, ferde törtvonal kitevőben |
| 05 | radiokarbon | 9 | ≥80 209 | 33,2 perc | ✓ (`L.checks` ~20) | MatPlot, MatFv, MatRand; JELÖLT **MatLog** (féllogaritmikus tengely – a 04-étől független). Felezés, exponenciális egyenlet log₂-vel, Ötzi (T = 5568 / 5730 / 5700), 1 %-os küszöb (38 069 év), lineáris vs. exponenciális tévhit, illesztés, kihűlő tea. **Briefhibák:** 0,568 → 4676 év (nem 4682) – a lecke 0,5676-ot használ; a brief Kutschera 2014-et írt, a megnyitott elsődleges forrás Bonani 1994: 4550 ± 27 BP, Kr. e. 3359–3105 |
| 06 | gauss-buzaszem | 9 | ≥119 319 | 33,6 perc | ✓ (`L.checks` 20) | MatPlot, MatGeo, MatDarab; JELÖLT **MatSeq**. Sakktábla-legenda, számtani és mértani sorozat, kis Gauss két lépcsővel, eltolt kivonás, 26. mező (1,34 t), teljes tábla. **Briefhiba:** 790 Mt (2023-as adat) → FAO CSDB 2025: 843,9 Mt → **874 év** (nem 934); szemtömeg 30–50 mg (Nébih 2019); Gauss-anekdota „a hagyomány szerint”. Igény: ✗ hiányzik a Bricolage-ból, a ∎ nehézkes |
| 07 | kamat-hitel | 9 | 364 237 | 22,0 perc | ✓ (`L.checks` 18 + DigSheet + 24 `MatText.check`) | MatPlot, MatChart, **DigSheet v1.2** (240 soros törlesztési tábla); egyszerű/kamatos kamat, duplázódás (14,21 év), gyűjtőjáradék, annuitás (71 643 Ft – koordinátor ellenőrizte), kamatkockázat (százalékpont vs. százalék), futamidő-tévhit. **Briefhiba:** jegybanki alapkamat 2026-08-26 óta 5,50 % (nem 6,25 %; MNB, „frissítendő”). Igény: a DigSheet a „… képlet” végű kulcsokat táblázatképletnek veszi; kitevő törtben `s: 44` kell a 22 px-hez. Ajánlott lektor: pénzügyi oktatás |
| 08 | szogfuggvenyek | 9 | ≥104 837 | 34,0 perc | ✓ (`L.checks` 30 + 9 `MatText.check`) | MatGeo, MatPlot; JELÖLT **MatTrig** (egységkör). Rámpák, hasonlóság, egységkör + sin² + cos² = 1, pótszög, 8 %-os tábla → 4,57°, tompaszög tükrözéssel, terület két oldalból, „sin 2α ≠ 2 sin α”. Brief: a KRESZ nem mondja ki, hogy a 8 % vízszintes alapra vonatkozik → tg-értelmezés, megjegyzésben |
| 09 | szinusz-koszinusztetel | 9 | 182 158 | 37,6 perc | ✓ (`L.checks` ~49) | MatGeo, MatSzerk. Torony a folyón túl (96,59 m, 68,30 m – koordinátor ellenőrizte), szinusztétel sejtés + bizonyítás (tompaszögre is), koszinusztétel sávokkal, kétértelmű eset (64,15° / 115,85°), Everest: hat állomás átlaga 29 002 láb, ma 8848,86 m (2020), görbület 160 km-en ≈ 2,0 km. **Briefhibák:** a körző a C körül (nem B); 170 km → Gulatee 1952: kb. 100 mérföld ≈ 160 km. Igény: MatText `o.f` alapfont vegyes feliratnál |
| 10 | louvre-piramis | 9 | ≥94 501 | 27,9 perc | ✓ (`L.checks` 16) | Mat3D; JELÖLT **Mat3DAng** (térbeli szögjelölő). 28 élpár (18/2/8), egyenes–sík (40,3°) és sík–sík hajlásszög (50,2°), α > β bizonyítás, források összevetése (Louvre 21 m / 35 m, en/fr Wikipédia eltér; a Louvre „1000 m²”-e ≠ 35² = 1225 m² – megmutatva, nem feloldva; az en.wiki 51,52°-a a saját méreteinek ellentmond), palást 1913,51 m², V = 8575 m³, távolság a térben. Igény: MatText tördelés |
| 11 | archimedesz-gomb | 9 | 362 246 | 34,0 perc | ✓ (`L.checks` 23) | Mat3D, MatPlot; JELÖLT **MatRev** (forgástest). Sírkő + vízkiszorítás, forgástestek, Cavalieri (elvként), gömb = henger − 2 kúp (bizonyítás), gömbszalag = hengerszalag (mérés), vödör-tipp (csonkakúp), Föld (NASA) és gömbrakás (52,36 % / 74,05 %). Cicero Tusc. V. 64–65 ellenőrizve; Kepler 1611 / Hales 1998 csak másodlagos forrásból. Igény: Mat3D gömb, kúp, forgástest; a `Mat3D.draw` sok lapnál varratos |
| 12 | vektorok | 9 | ≥96 769 | 32,7 perc | ✓ (`L.checks` 25) | MatPlot, FizVec; JELÖLT **MatVec**. Átkelés a folyón (150 m-rel lejjebb), vektor fogalma, háromszög/paralelogramma-szabály (3,35 ≠ 4,5), koordináták, kivonás: 30°-kal a sodrás ellen, 115,47 s, számszoros, helyvektor, felezőpont/súlypont. Brief rendben. Igény: vektorjelölés a MatTextben; a MatPlot `P.rect` metódus neve csapda |
| 13 | kor-egyenes-gps | 9 | ≥112 289 | 39,1 perc | ✓ (`L.checks` 26) | MatPlot, MatFv; JELÖLT **MatCirc**. Kör egyenlete célba lövéssel, két kör közös pontjai, a két egyenlet különbsége egyenes (bizonyítás), harmadik torony → P(6; 3), mérési hiba, egyenes egyenlete, merőlegesség (m₁·m₂ = −1), körlapok közös része (≥ 5,59 km). Brief rendben; gps.gov 404 → NOAA geodéziai oktatóanyag |
| 14 | simpson | 8 | ≥81 289 | 30,7 perc | ✓ (`L.checks` 32) | MatChart, MatPlot, MatRand; JELÖLT **MatBox** (sodrófa). Charig 1986 vesekő-adatai (78 % vs. 83 %; kis kő 93/87, nagy kő 73/69 – a kiskő-számok az elsődleges forrás táblázatából, nem kivonással), súlyozott átlag, fordulópont 48 %, mintavétel (kitalált város), sodrófa és kiugró adat, négy főcím. Megjegyzés: Julious–Mullee 1994 a 234/270-et tévesen 83 %-nak írja. Literary Digest kihagyva (nem ellenőrizve). Ajánlott lektor: statisztikus |
| 15 | izzosor | 9 | 367 895 | 25,4 perc | ✓ (`L.checks` 18) | MatGraf, MatRand; JELÖLT **MatArea** (egységnégyzet). 0,99⁵⁰ ≈ 0,605, egységnégyzet (függetlenség = terület), „50 · 1 % = 50 %” tévhit, tartalék izzó és közös ok, de Méré (Pascal levele, 1654, ellenőrizve), két teszt fagráfon (9,17 % → 50,25 %). Igény: felülvonás (Ā) a MatTextben, `MatRand.runPlot` több görbével. Ajánlott lektor: orvos (8. lépés) |
| 16 | lotto | 9 | ≥85 939 | 26,0 perc | ✓ (`L.checks` 26) | MatRand, MatChart; JELÖLT **MatUrn**. C(90,5) = 43 949 268, Laplace-modell, visszatevéssel / nélküle, várható érték (visszafizetési arány csúszkán, „feltételezett”), „esedékes számok” tévhit, biztosítás (kitalált), 1000 játékos 10 éve. Forrás: Ötöslottó Részvételi Szabályzat (2026.11.24-től). **Briefhiba:** az 500 Ft-os ár a 2026.08.08-i sorsolástól él (nem augusztus 3-tól) |

## Összesítés

- **Al-ügynökök:** 17 (1 terv + 16 lecke), a leckék **egyszerre**. Javítókör nem kellett, a koordinátor egyik leckén
  sem javított.
- **Falióra:** a terv commitjától (16:38) az utolsó lecke commitjáig (17:21) **43 perc** a 16 leckére – a terv
  ~22 perce előtte. Az első kész lecke 22, az utolsó 39 perc után jött; a 16 párhuzamos QA (headless Chromium) a
  12 magos gépet nem akasztotta meg.
- **Token:** al-ügynökök összesen legalább **2 853 337** (terv 367 690, leckék ≥ 2 485 647). 13 lecke száma
  hiányos (kontextus-összefoglalás); a három teljes sor (07, 11, 15) átlaga ~365 ezer, ez közelebb lehet a valódi
  leckénkénti értékhez.
- **Al-ügynök-idő:** a terv 22 perc, a leckék 500 perc (**8,3 óra**); egy lecke átlagosan **31,3 perc**.
- **Koordinátori szúrópróba:** a 07 annuitása és gyűjtőjáradéka, a 10 szögei/palástja/térfogata és 28 élpárja,
  a 03 dátuma, 7²⁰²⁶-je és 2026₃-a, a 02 pókerkéz-gyakoriságai, a 05 Ötzi-évszámai és 10⁻³⁴⁶⁷-je, a 06 tonnája
  és 874 éve, a 09 tornya és görbülete, a 11 térfogatai, a 13 körkülönbsége, a 14 Charig-számai, a 15 fagráfja,
  a 16 várható értéke – mind egyezik.
- **Modulok:** új közös modul nincs. Átvett (bájtra azonos, md5 ellenőrizve): TtTipp v1.1 (16), MatPlot v1.1 (10),
  MatFv (3), MatGeo (3), MatDarab, MatSzerk, Mat3D v1.1 (2), MatRand (5), MatGraf v1.1 (2), MatChart v1.1 (3),
  MatVenn, MatLogic, FizVec, DigSheet v1.2.
- **`JELÖLT` blokkok (egységesítésre):** MatBinom (02), MatMod (03), MatLog (04) + féllogaritmikus MatLog (05 –
  **névütközés**, két külön változat), MatSeq (06), MatTrig (08), Mat3DAng (10), MatRev (11), MatVec (12),
  MatCirc (13), MatBox (14), MatArea (15), MatUrn (16). Egy karbantartási kör ezekből közös modult csinálhat
  (`shared/matek/`), a két MatLogot összevonva.
- **A briefben talált hibák** (a tanári review-nak érdemes elsőként látnia): elavult adat (06 búzatermés, 07
  alapkamat, 16 lottóár-dátum), számolási hiba (03 hármas számrendszer, 05 kor), másodlagos forrás vs. elsődleges
  (05 Ötzi, 09 távolság), szerkezeti hiba (01 bizonyítás felosztása, 09 körző középpontja), rossz kereszthivatkozás
  (02). **Tanulság ugyanaz, mint eddig:** a brief nem megbízható forrás; az elsődleges forrás megnyitását kérő
  szerződés-szabály (31. fejezet) működött.
- **Lektor:** kötelező nincs; ajánlott: 07 (pénzügyi oktatás), 14 (statisztikus), 15 (orvos, 8. lépés), 16 (a
  szerencsejáték hangneme).
- **Ismétlődő motor-, build- és modulhiányok:**
  - **QA-környezet:** a rendszer-Pythonban nincs Playwright; csak `uv run --no-project --with playwright==1.65.3`
    működik (az 1.66 olyan Chromium-revíziót kér, ami nincs telepítve). Mind a 16 ügynök magától találta meg –
    érdemes a szerződésbe írni.
  - **Build:** a „9–10/13” alakú leckehivatkozást törtnek szedi (`\/` kell – 03, 04, 05, 09).
  - **MatText:** binomiális együttható, felülvonás, vektornyíl, tördelés, keskeny szóköz, mértékegység szövegként
    hiányzik; a kitevőbe tett tört 22 px alá esik.
  - **MatPlot:** log. tengely (04, 05, 06), a `P.rect` metódusnév csapda (12, 13).
  - **Mat3D:** gömb, kúp, forgástest, szögjelölés (10, 11).
  - **Font:** a Bricolage-ból hiányzik a ✗.
