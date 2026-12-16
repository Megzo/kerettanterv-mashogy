# Pilot: Digitális kultúra 11. – gyártási metrikák

A sorozat 2026-12-16-án készült, a Természettudomány 11. után közvetlenül, a felhasználó távollétében. Ez a 11–12-es
sorozatok közül az utolsó.

- **Körülmények:** **egyetlen párhuzamos hullám**, mint az előző négy 11–12-es sorozatnál. A tervező al-ügynök után
  mind a 17 lecke al-ügynöke egyszerre indult. A terv commitja 19:41 (`d643070`), benne a szerződés 35. fejezete.
  Gazdalecke és új közös modul nincs. A leckék meglévő modulokat vesznek át, bájtra azonosan, md5-tel ellenőrizve
  (terv 4.1; a DigSheet csak v1.2 lehet). Az új rajzolók `JELÖLT` blokkok a lecke saját kódjában, a terv adta
  névtérrel. A hullám elején még a Természettudomány 11. utolsó leckéi is futottak.
- **Token / idő:** az al-ügynökök összesített tokenszáma és futásideje a Claude Code jelentéséből származik. A
  koordináló fő munkamenet nincs benne.
- **Koordinátori ellenőrzés:** minden leckén újrafuttatott build és QA (`--at settle --back`, 0 hiba), és minden
  lépés kontaktlapját átnéztem.
- **Tartalmi elv:**
  - a brief nem forrás;
  - minden állítás elsődleges dokumentációból (Python, PostgreSQL, SQLite, WHATWG, RFC, W3C), szabványból,
    jogszabályból (GDPR) vagy tudományos cikkből jön;
  - minden tábla kitalált és seedelt adat, „kitalált adatok” bélyeggel;
  - a valódi programok viselkedését „modell” bélyeg jelzi;
  - márka- és programnév nincs a vásznon.

| # | lecke | lépés | token | idő | QA | megjegyzés |
|---|---|---|---|---|---|---|
| 01 | aknakereso | 9 | 119 690 | 24,4 perc | ✓ (`L.checks` 13) | JELÖLT **DigGrid**. Kétdimenziós lista, szomszédszámolás, lépésenkénti finomítás, a −1 index körbefordulása, tesztelés (3/5 → 5/5). Valódi Python 3-mal ellenőrizve. **Briefhiba:** az első IndexError az oszlopindexen jön (`t[4][6]`) |
| 02 | rendezes-hatekonysag | 9 | 94 935 | 28,0 perc | ✓ (`L.checks` 26) | JELÖLT **DigSortRace**. Kiválasztásos és összefésülő rendezés a DigCode-ban, a körök háromszöge, log–log grafikon, „gyorsabb gép” tévhit. Neumann-hivatkozás Knuth 1970 alapján. **Tervjavítás:** az összefésülő ×12–16 (nem „alig több, mint tízszer”); a „rövidebb program” tévhit kimaradt |
| 03 | tili-toli | 9 | 348 624 | 22,1 perc | ✓ (`L.checks` 16) | JELÖLT **DigPuzzle**. Állapottér, szélességi keresés (saját BFS: 181 440 állapot, 31 lépés), paritás (Johnson & Story 1879) |
| 04 | esemenyvezerelt | 9 | 238 603 | 34,6 perc | ✓ (`L.checks` 15) | JELÖLT **DigForm**, **DigEvents**. Objektum, vezérlő, eseménysor és hurok, kezelő, `int()` és ValueError, egyszerre egy kezelő. **Tervjavítás:** a DigCode-ban nincs `try`, ezért a kezelő megszakad; `'2' * 1500` → 1503 karakter |
| 05 | veletlen-kulonbseg | 9 | 110 115 | 23,8 perc | ✓ (`L.checks` 19) | JELÖLT **DigPerm**. Permutációs próba, álvéletlen (Park–Miller 1988, ellenőrző érték). **Briefhiba:** a különbség 1/6-os rácson van, nem 1/12-esen |
| 06 | anonim-adat | 9 | 158 311 | 33,0 perc | ✓ (`L.checks` 23) | JELÖLT **DigCrowd**. GDPR 4. cikk 1. pont és (26) szó szerint, kvázi-azonosítók, Sweeney 87 %, Golle 61/63 % („vitatott”), Rocher 99,98 % („modellbecslés”), álnevesítés ≠ anonimizálás, általánosítás. **Tervjavítás:** irányítószám helyett kitalált lakókörzet |
| 07 | erintesi-cel | 9 | 82 743 | 25,4 perc | ✓ (`L.checks` 14) | JELÖLT **DigTarget**. Fitts-törvény (Shannon-alak, MacKenzie 1992), saját mérés, ujj vagy egér, WCAG 2.2 2.5.8 (24 × 24), alkalmazásspecifikáció |
| 08 | sorkizaras | 9 | 194 689 | 32,9 perc | ✓ (`L.checks` 22) | JELÖLT **DigJustify**. Mohó tördelés ↔ egész bekezdés (Knuth–Plass, `tex.web` képletei), folyó, magyar elválasztás, hasábszélesség. **Tervjavítás:** a keskeny hasábra vonatkozó állítás nem robusztus; az optimális tördelés a legnagyobb lyukakat tünteti el |
| 09 | kozos-szerkesztes | 9 | 134 774 | 35,9 perc | ✓ (`L.checks` 15) | JELÖLT **DigCollab**, **DigDiff**. Műveletátalakítás (OT, egyszerűsítve; teljes TP1-próba), szerver-sorrend, változáskövetés, verzió-összevetés (LCS), kollaboráció ↔ kooperáció |
| 10 | csv-import | 9 | 154 089 | 33,4 perc | ✓ (`L.checks` 19; 5 elfogadott build-figyelmeztetés: nyers CSV-szöveg tizedesponttal) | JELÖLT **DigCsv**. Tagolójel, idézőjel (RFC 4180), tizedesjel, típusfelismerés; génnevekből dátum (Ziemann 2016: 704/3597), új génnevek (Bruford 2020) |
| 11 | kimutatas | 9 | 120 636 | 29,8 perc | ✓ (`L.checks` 31) | JELÖLT **DigPivot**. Kimutatás négy polccal, kereszttábla, szűrő, arány, diagram, képlet ↔ kimutatás-frissítés. **Tervjavítás:** a KIMETSZ a belső szóközt nem törli, ezért második lépésként HELYETTE kell |
| 12 | anscombe | 9 | 100 178 | 24,1 perc | ✓ (`L.checks` 20) | JELÖLT **DigFit**. Anscombe négy adatsora, legkisebb négyzetek, kilógó pont, vonal ↔ pont, diagramtípus a kérdéshez. **Briefhibák:** a METSZ/MEREDEKSÉG argumentumsorrendje (y; x); a statisztika csak 2 tizedesre egyezik; III ↔ IV felcserélve |
| 13 | tablakapcsolat | 9 | 135 976 | 34,6 perc | ✓ (`L.checks` 23) | JELÖLT **DigSchema**. Redundancia, módosítási/beszúrási/törlési anomália, felbontás három táblára, kulcs, 1:N és sok–sok kapcsolat |
| 14 | osszekapcsolas | 9 | 127 937 | 29,1 perc | ✓ (`L.checks` 22) | JELÖLT **DigJoin**. Belső és bal oldali kapcsolás (40 → 39 sor), nem kulcs mezőn sokszorozódás (40 → 46), szövegként tárolt idő, kifüggesztett menetrend (GTFS mint forrás) |
| 15 | osszesito-lekerdezes | 9 | 139 482 | 35,6 perc | ✓ (`L.checks` 19) | JELÖLT **DigQuery**. WHERE ↔ HAVING, összesítő függvények, üres ≠ 0, több mező szerinti csoportosítás, kapcsolt tábla, jelentés. **Briefhiba:** a „csak véletlenül” tipp kétértelmű. **Koordinátori javítás:** a jelentés „darabszám” oszlopa „sorok” lett, mert COUNT(*), és az 5. lépés épp azt tanítja, hogy a pont mező darabszáma kisebb |
| 16 | modositas-torles | 9 | 108 473 | 26,6 perc | ✓ (`L.checks` 24) | JELÖLT **DigIntegrity**. Hozzáfűzés, módosítás WHERE-rel és nélküle, árva sorok, nincs / tiltás / kaszkád (PostgreSQL, SQLite dokumentáció), archiválás, jogosultság és napló. **Tervjavítás:** a 3. lépés példája ütközött a 13. leckével, ezért lecserélve |
| 17 | szinkron-mentes | 9 | 87 937 | 31,6 perc | ✓ (`L.checks` 19) | JELÖLT **DigSync**. A szinkron tükör, ütköző másolat, verzióelőzmény, kártevő, 3-2-1 + 1 leválasztva, szerepek, visszaállítási próba. **Tervjavítás:** a 3-2-1 utolsó tagja „máshol tárolt”, a leválasztott példány külön ajánlás (NCSC 2019, CISA 2023) |

## Összesítés

- **Al-ügynökök:** 18 (1 terv + 17 lecke), a leckék **egyszerre** futottak. Javítókör nem kellett, a koordinátor
  egy leckén javított (15: jelentés oszlopfeje).
- **Falióra:** a terv commitjától (19:41) az utolsó lecke commitjáig (20:20) **39 perc** a 17 leckére. Előtte a terv
  kb. 25 perc volt. Az első kész lecke 22, az utolsó 36 perc után jött.
- **Token:** az al-ügynökök összesen **2 634 844** tokent használtak (terv 177 652, leckék 2 457 192). Egy lecke
  83–349 ezer tokenbe került, átlagosan kb. 145 ezerbe. Ez a legolcsóbb 11–12-es sorozat.
- **Al-ügynök-idő:** a terv 24,6 perc, a leckék összesen 505 perc (**8,4 óra**), egy lecke átlagosan **29,7
  perc**.
- **`L.checks`:** összesen 340, leckénként 13–31. Több lecke a modell eredményét a DigSheet saját képleteivel (11,
  12), kimerítő kereséssel (03, 08), független számítással (09: LCS, TP1) vagy valódi Python-futással (01, 04)
  veti össze.
- **Modulok:** új közös modul nincs. Átvett modulok (bájtra azonos, md5 ellenőrizve): TtTipp v1.1 (mind a 17),
  DigSheet v1.2, DigCode v1.0, DigUI v1.1, DigDoc v1.1, MatGraf v1.1, MatChart v1.1, BioPlot v1.2, TortCards v1.1.
- **`JELÖLT` blokkok (19, egységesítésre):** DigGrid (01), DigSortRace (02), DigPuzzle (03), DigForm, DigEvents
  (04), DigPerm (05), DigCrowd (06), DigTarget (07), DigJustify (08), DigCollab, DigDiff (09), DigCsv (10),
  DigPivot (11), DigFit (12), DigSchema (13), DigJoin (14), DigQuery (15), DigIntegrity (16), DigSync (17).
  Névütközés nem volt.
- **A briefben talált hibák és pontosítások:** a leckék többségében. Jellemzően:
  - a brief egy függvény vagy program viselkedését rosszul írta le (01, 11, 12, 15);
  - egy szám nem jött ki a futásból (02, 04, 05);
  - egy példa ütközött egy másik leckével (16);
  - a forrás definíciója más (17: 3-2-1).
- **Lektor:**
  - kötelező a 06-ban (adatvédelmi szakember vagy jogász) és a 17-ben (adatbiztonsági szakember);
  - ajánlott a 02, 04 (informatikus), 08 (tipográfus), 09 (elosztott rendszerek) és 07 (ergonómus) leckében.
- **Ismétlődő motor-, build- és modulhiányok:**
  - **Build:** kell egy kódfelirat-mód (B1) a kód-, SQL- és CSV-feliratokhoz, hogy a tizedespont ne adjon
    figyelmeztetést, és a `_` ne kelljen escape-elni (01, 10, 15, 16). A 13 és 14 szerint panelszövegben a `\_`
    kerülendő.
  - **DigSheet:** hiányzik az idő típus (14), a KIMETSZ, HELYETTE és DARAB2 (11, 15) és a statisztikai függvények
    (12). Az oszlopszélesség nem igazodik a tartalomhoz (06, 14).
  - **DigCode:** hiányzik a `try`/`except`, az attribútum és az osztály (04), valamint a tuple-csere (03).
  - **DigDoc:** hiányzik a `del`/`ins` futam szerzőszínnel (09). **MatChart:** nincs csoportosított és halmozott
    oszlop (11).
  - **Modullá emelésre javasolt:**
    - DigSchema + DigJoin + DigIntegrity + DigQuery: egy adatbázis-modul, a 13–16. lecke közös tábla- és
      ER-rajzolója;
    - DigCsv;
    - DigForm (a DigUI-ba);
    - DigEvents;
    - DigDiff;
    - DigSync;
    - DigJustify.
