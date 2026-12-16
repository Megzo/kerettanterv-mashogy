# Pilot: Történelem 11–12. – gyártási metrikák

A sorozat 2026-12-16-án készült, a Magyar 11–12. után közvetlenül, a felhasználó távollétében.

- **Körülmények:** **egyetlen párhuzamos hullám**, mint a matematikánál és a magyarnál: a tervező al-ügynök után
  mind a 17 lecke al-ügynöke egyszerre indult (a terv commitja 18:20). Gazdalecke és új közös modul nincs; a
  leckék meglévő modulokat vesznek át (bájtra azonosan, md5-tel), az új rajzolók `JELÖLT` blokkok a lecke saját
  kódjában (terv 4.3, szerződés 33.). A hullám második felében a Természettudomány 11. tervezője, majd 17
  leckeügynöke is futott párhuzamosan.
- **Token / idő:** az al-ügynök összesített tokenszáma és futásideje a Claude Code jelentéséből; a koordináló fő
  munkamenet nincs benne.
- **Koordinátori ellenőrzés:** minden leckén újrafuttatott build és QA (`--at settle --back`, 0 hiba), minden lépés
  kontaktlapja átnézve; szúrópróba a számokon (17: KSH nemzetiségi sorok; 13: Szakolczai 341 = 229 + 112).
- **Vitatott tartalom:** a terv szerkesztői elve szerint minden áldozat- és menekültszám **tartomány**, a rajzon is
  (sáv, nem számláló), legalább két forrással; az értelmező kérdéseknél két olvasat azonos keretben.

| # | lecke | lépés | token | idő | QA | megjegyzés |
|---|---|---|---|---|---|---|
| 01 | szocialis-kerdes | 9 | 230 384 | 36,5 perc | ✓ (`L.checks` 13) | TtTipp, TortTimeline, TortSource, TortCards, MatChart; JELÖLT **TortSuffrage** (háromosztályos választójog), **TortIdeaPlane** (eszmék tere). Porosz 1908: 4/14/82 %, Kiáltvány, erfurti program, Rerum novarum (latin + saját fordítás), Bismarck. **Briefhibák:** 1883. jún. 15. a törvény kelte; a szocialistatörvény kelte X. 21.; a „proletárdiktatúra” szó nincs a Kiáltványban (Marx 1875) |
| 02 | kiegyezes-rendszere | 9 | 143 206 | 50,8 perc | ✓ (`L.checks` 17) | + TortState, MatChart; JELÖLT **TortQuota**, **TortPartyPlane**. Döntési gép (delegációk, 3 üzenetváltás, együttes ülés vita nélkül – 1867:XII 35–36. §), kvóta 1868–1917, pártok a 67↔48 tengelyen, választójog, nemzetiségi törvény, Cassandra-levél. **Briefhibák:** 33 3/49 % (nem 2/49); a 2 %-os előlevonás az 1872:IV-től; a 20 + 40 megosztás a két ház határozatában van, nem a törvényben |
| 03 | juliusi-valsag | 9 | 237 200 | 42,6 perc | ✓ (`L.checks` 28) | + TortMap v1.3, MatChart; JELÖLT **TortCrisisNet** (döntési háló), **TortBalance** (erőforrás-mérleg). Közös minisztertanács jegyzőkönyve (ÖAW, Tisza szavai eredetiben), ultimátum, láncreakció, 231. cikk, Broadberry–Harrison. **Briefhibák:** az ultimátum du. 5 órakor; Tisza fordulata júl. 19. (nem „14. körül”) |
| 04 | hatarmegvonas | 9 | 322 805 | 43,8 perc | ✓ (`L.checks` 15) | + TortMap, MatChart, TortTerr; JELÖLT **TortBorderCase** (határszakasz-nagyító). Öt szakasz (Partium, Csallóköz, Sátoraljaújhely, Ipoly, Sopron), utódállamok népszámlálásai, Apponyi ↔ Beneš (FRUS), vesztesek összevetése. Terror: vörös 400–630, fehér 1000–4000. **Briefhibák:** a „Clemenceau-jegyzék” név nem igazolható; Sopron 15 334 (nem 15 534) |
| 05 | vilagvalsag | 9 | 229 456 | 40,4 perc | ✓ (`L.checks` 16) | + MatChart; JELÖLT **TortSpiral** (Kindleberger-spirál). Dow −89 %, dominó-modell, Lebergott ↔ Darby, német munkanélküliség, három válasz, holodomor (2,6–3,9 M rekonstrukció / 3,5–5 M korábbi) és kazah éhínség (1,3–1,5 M). **Briefhibák:** „harmadára” az ÉRTÉK, a mennyiség csak ~¼-del esett; a zsidók kiszorítása nem munkahelyteremtés |
| 06 | korlatozott-parlamentarizmus | 9 | 242 754 | 35,1 perc | ✓ (`L.checks` 16) | + MatChart, TortParl, TortMap, TortTerr; JELÖLT **TortBallot** (nyílt ↔ titkos szavazókör). 199/46 hely, 81,2 % nyíltan, Közép-Európa tíz fordulata, két olvasat, bethleni konszolidáció, Klebelsberg (épület ≠ tanterem). **Briefhibák:** a 199/46 az 1925:XXVI szerinti; Litvánia dec. 17., Románia febr. 10. |
| 07 | mozgaster | 9 | 229 105 | 37,5 perc | ✓ (`L.checks` 22) | + TortMap, TortTerr; JELÖLT **TortLanes** (öt ország párhuzamos sávja). Revízió és ára, D1–D5 döntési pontok, Kassa két olvasata, Don (tartományok), 1944 kiugrási kísérletek. **Briefhibák:** a 95 715 a *szovjet* front vesztesége; szlovák hadba lépés jún. 24.; bolgár fordulat szept. 9. |
| 08 | holokauszt-europa | 9 | 314 241 | 44,7 perc | ✓ (`L.checks` 18) | + TortMap, TortTerr; JELÖLT **TortChain** (felelősségi lánc + mentőháló). Európa 5,3–6 M, Magyarország 500–565 ezer, roma 250–500 ezer (HU: Karsai ~1000 ↔ roma szerzők sávja), Wannsee előtt, Budapest 1944 ősze, embermentők. Szó szerinti idézet nincs. **Briefhibák:** az 5,6–5,9 M valójában Gutman–Rozett 5,59–5,86; a Bársony-becslés nincs a megadott tanulmányban; Perlasca 3500 forrás nélkül |
| 09 | kitelepitesek | 9 | 296 985 | 52,3 perc | ✓ (`L.checks` 23) | + TortMap, TortTerr; JELÖLT **TortFlow** (sávos nyíl: mag = alsó, sáv = felső becslés). Potsdam XII. (eredeti + fordítás), 33/1945 (cseh eredeti), 12330/1945. ME, számlálólap-modell, Délvidék „ki számolt?” létra, öt jogalap. **Briefhibák:** Potsdam aug. 1.; malenkij robot alsó 200 ezer; Kárpátalja felső 50 ezer |
| 10 | gyarmatok-felszabadulasa | 9 | 370 271 | 48,7 perc | ✓ (`L.checks` 42) | FoldChoro, FoldChart; JELÖLT nincs. 51 → 193 ENSZ-tag térképen (mind a 193 felvételi dátum), India 1947, Kína 1949 (éhínség 16,5–45 M), Izrael 1948 (két elbeszélés, menekült 520–850 ezer), Afrika éve, súlypont-eltolódás (WDI, Maddison). **Briefhiba:** Oroszország részesedése csökkent – nem „új súlypont” |
| 11 | tervgazdasag | 9 | 246 133 | 39,4 perc | ✓ (`L.checks` 14) | + TortState, MatChart; JELÖLT **TortPlan** (tervasztal). Beruházási lépcső ×3,1, KSH volumenindexek (lakossági fogyasztás 99,8), reáljövedelem, kuláklista, MDP KV 1953-as számai (850/650/387 ezer). **Briefhibák:** a „760 ezres amnesztia” a 760 ezer pénzbírsággal keveredett; a „kosár feleannyi” wow nem igaz. Hortobágy 7,3–8,5 ezer ↔ 7–8/10: 7,2–10 ezer – összehangolandó |
| 12 | forradalom-vilagpolitika | 9 | 229 024 | 34,7 perc | ✓ (`L.checks` 12) | + TortCards, TortState; JELÖLT **TortLanes** (Budapest–Moszkva–világ sávok), **TortDemands**. Malin-jegyzetek, a fordulat okt. 31., sorrend (döntés → semlegesség), ENSZ 1004 (50 : 8 : 15), menekült 150–194 ezer, követelések 1989–91-ben. **Koordinátori javítás:** a „most” vonal a jobb szélső feliratokat takarta → a feliratok alá került |
| 13 | kadari-alku | 9 | 210 095 | 33,1 perc | ✓ (`L.checks` 15) | JELÖLT **TortDeal**. Megtorlás (225–229 kivégzett 1956-os ügyben; 341 összesen), téeszesítés, új gazdasági mechanizmus, „kádári alku”. **Briefhibák:** „350” = a 341 összes; a 22 / 13 ezer forrás nélkül → kihagyva; tsz-tagság 169 ezer |
| 14 | kelet-nyugat-ollo | 9 | 250 907 | 43,9 perc | ✓ (`L.checks` 17) | + TortMap, FoldChart, TortTerr; JELÖLT **TortGap** (olló-mérő). Maddison 2023 (CC BY 4.0) három szomszédpáron, olajár, adósság ×5,0, a blokk felbomlása térképen 1989 → 1993, Jugoszlávia, Srebrenica 7–8 ezer (ICTY). **Briefhibák:** a lengyel adósság forrás nélkül → kihagyva; az ES–PL vonal 1955–61 között többször keresztez |
| 15 | targyalasos-forradalom | 9 | 222 176 | 38,0 perc | ✓ (`L.checks` 14) | + TortCards, MatChart, TortState; JELÖLT **TortTable**, **TortMagnify**. Kerekasztal felülnézetből, népszavazás nagyítóval (6101 ↔ 6404 – OGY ↔ NVI), pártállamból jogállam, transzformációs válság. 1955 után élt politikus neve nélkül. **Briefhiba:** a 2. és 4. kérdést az OGY már előtte eldöntötte |
| 16 | eu-dontes | 9 | 234 054 | 38,8 perc | ✓ (`L.checks` 18) | + FoldChoro, TortState; JELÖLT **TortQMV** (minősített többség kalkulátor). A Tanács 2026-os népességtáblája, mélyítés–bővítés, intézmények, Alaptörvény (szó szerint). A miniszterelnöki lista nem hivatalos forrásból, az utolsó sor 2026-os hírforrásból – „frissítendő” bélyeggel. EUMSZ-cikkszámok saját ismeretből |
| 17 | hanyan-vagyunk | 9 | 187 587 | 30,3 perc | ✓ (`L.checks` 14) | JELÖLT **TortCount**. KSH nemzetiségi sorok, Kemény-féle roma becslések sávban, szomszéd országok statisztikai hivatalai. **Briefhibák:** 1893 = 274 940; 2001-től több nemzetiség vallható |

## Összesítés

- **Al-ügynökök:** 18 (1 terv + 17 lecke), a leckék **egyszerre**. Javítókör nem kellett; a koordinátor egy
  leckén javított (12: a „most” vonal takarta a feliratokat).
- **Falióra:** a terv commitjától (18:20) az utolsó lecke commitjáig (19:15) **55 perc** a 17 leckére – a terv
  ~41 perce előtte. Az első kész lecke 30, az utolsó 52 perc után jött. A leckék ~25 %-kal tovább futottak, mint a
  magyarnál (átlag 40,6 ↔ 30,8 perc): több forrásellenőrzés, térkép és tartomány.
- **Token:** al-ügynökök összesen **4 499 988** (terv 303 605, leckék 4 196 383; leckénként 143–370 ezer, átlag
  ~247 ezer).
- **Al-ügynök-idő:** a terv 41 perc, a leckék 691 perc (**11,5 óra**); egy lecke átlagosan **40,6 perc**.
- **Forráskeret:** a hullám közepén a WebSearch-keret elfogyott (06, 01, 07, 15, 16, 05, 14, 09 jelezte); az
  ügynökök ismert URL-ek közvetlen letöltésével fejezték be, a csak lexikoni szinten ellenőrzött tényeket a `.md`
  „részben” / „ellenőrizendő” jelzéssel adja át a lektornak.
- **Szerzői jog:** szó szerint csak jogszabály, nemzetközi szerződés, hivatalos jegyzőkönyv (ÖAW, FRUS, ENSZ) és
  közkincs szöveg (Marx, Engels, XIII. Leó, Kossuth, Wilson, Apponyi, Beneš, Gandhi, Roosevelt) – mind saját
  fordítással. A 08, 07 és 13 szó szerinti idézet nélkül készült. Fotó nincs.
- **Modulok:** új közös modul nincs. Átvett (bájtra azonos, md5 ellenőrizve): TtTipp v1.1, TortTimeline v1.1,
  TortSource v1.1 (szinte mind), TortCards v1.1, MatChart v1.1, TortMap v1.3, TortTerr v1.0, TortState v1.1,
  TortParl, FoldChoro v1.2, FoldChart v1.1.
- **`JELÖLT` blokkok (egységesítésre):** TortSuffrage, TortIdeaPlane (01), TortQuota, TortPartyPlane (02),
  TortCrisisNet, TortBalance (03), TortBorderCase (04), TortSpiral (05), TortBallot (06), TortLanes (07) +
  TortLanes (12 – a terv 0/13 döntése szerint **szándékosan** két független változat, összevetendő), TortDemands
  (12), TortChain (08), TortFlow (09), TortPlan (11), TortDeal (13), TortGap (14), TortTable, TortMagnify (15),
  TortQMV (16), TortCount (17). Nem tervezett névütközés nem volt: a magyar sorozat tanulsága (a nevet a terv adja
  meg) működött.
- **A briefben talált hibák:** 16 leckében (a 16-os csak pontosított). Jellemzően: jogszabály vagy dokumentum
  kelte ↔ elfogadása (01, 03, 06, 09), egy szám forrása vagy értelmezése (05, 07, 08, 11, 13, 17), a valós adat nem
  igazolja a brief „wow”-ját (05, 11, 14), forrás nélküli becslés (04, 08, 09, 13, 14 → kihagyva vagy tartomány).
- **Más leckékkel egyeztetendő számok:** holodomor (05 ↔ 7–8/05), holokauszt-összesítő és roma áldozatok
  (08 ↔ 7–8/08), Hortobágy (11 ↔ 7–8/10).
- **Lektor:** mind a 17 leckénél kötelező (terv), a 04, 05, 08, 09, 10, 14, 15 kettőt kér (pl. holokausztkutató +
  romológus, a délszláv háborúk kutatója + gazdaságtörténész).
- **Ismétlődő motor-, build- és modulhiányok:**
  - **TortSource / TtTipp:** nincs „vitatott” és „frissítendő” bélyeg a TortSource-ban (07, 03, 16 a TtTipp.stamp-et
    használta); a TtTipp-ben nincs csúszkás / logaritmikus tipp (05, 15).
  - **TortCards:** a tálca megoldás után nem rejthető (05, 08, 16), a pontozás nem kapcsolható ki (07).
  - **TortTimeline:** az `auto` elrendezés közeli eseményeknél (1–16 nap) egymásra tesz vagy kártyán át vezet
    (04, 08, 15).
  - **TortMap / TortTerr:** a folyók a kitöltés alá kerülnek (04), közös 1914-es határdekóder (03), „minden egység
    egy csoportban” lekérdezés (09), nézetenkénti rövid országnév (14).
  - **Build:** `quotes` kulcs a spec-ben (15), „frissítendő” adatok listája (16).
  - **Modullá emelésre javasolt:** TortLanes (07 + 12), TortFlow, TortQMV, TortSuffrage, TortGap (→ FoldChart),
    TortCrisisNet, TortBalance, TortTable, TortMagnify.
