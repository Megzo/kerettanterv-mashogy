# Karbantartás – 2. kör (2026-12-09)

A Földrajz 7–8, a Magyar 7–8 és a Digitális kultúra 7–8 gyártásából összegyűlt modul-, motor-, build- és
QA-hiányok javítása. A hibák forrása a sorozatok `METRIKAK.md`-jének „Ismert hiányok” része, és néhány
régebbi, visszatérő tétel. A módszer ugyanaz, mint az 1. körben (`pilot/KARBANTARTAS-1.md`):

- a modul új verziót kap;
- szkript cseréli minden használó leckében, utána minden másolat bájtra azonos;
- új képesség = új opció;
- alapértelmezés csak egyértelmű hibánál változik, és akkor minden érintett kép átnézve;
- determinisztikus HEAD ↔ új képösszevetés;
- QA minden érintett leckén.

Újdonság a szervezésben: minden rész saját git-worktree-ben dolgozott, a koordinátor fésülte össze a main-be.
Egyszerre legfeljebb 2 ügynök futott.

## A részek

| rész | tartalom | jelentés |
|---|---|---|
| **A** | motor v2.3, build, QA, betűkészlet | [`karbantartas-2/A.md`](karbantartas-2/A.md) |
| **D** | digitális kultúra modulok: DigBlock v1.4, DigRobot v1.3, DigSheet / DigUI / DigPixel / MatGraf v1.1 | [`karbantartas-2/D.md`](karbantartas-2/D.md) |
| **E** | földrajz- és magyar modulok: FoldBudget / FoldSection / FoldRelief / FoldChart / FoldClimate v1.1, MagAgrajz / MagStory v1.1, BioPlot v1.2 | [`karbantartas-2/E.md`](karbantartas-2/E.md) |
| **B1** | TtTipp v1.1 („Tippelj!” és bélyegek), TortCards v1.1 | [`karbantartas-2/B1.md`](karbantartas-2/B1.md) |
| **B2** | TortMap v1.3, TortTimeline v1.1, TortSource v1.1 | [`karbantartas-2/B2.md`](karbantartas-2/B2.md) |

A modulok aktuális md5-je a `leckek/SZERZODES.md` 16., 19., 25–28. fejezetében van („Karbantartás 2”).

## Főbb változások

- **Betűkészlet:**
  - a JetBrains Mono nem fűz ligatúrát, pl. `->`, `!=`, `<=`;
  - új jelek: ȧ, ẏ (saját glifa), ſ, ʒ.
- **Motor (v2.3, mind opt-in):**
  - `L.tx`/`L.pill` `wrap`/`clamp`;
  - figyelmeztetés, ha a `max` 22 px alá kicsinyít;
  - `L.has`, `L.lab(k, def)` / `L.quote(k, def)`;
  - `Lesson.create({enterFirst})`, `L.slider({live})`;
  - QA-hoz `L.qaBox`.
- **Build:**
  - kevesebb téves riasztás (verziószámok, idézőjeles képletrész, forrás-megjegyzés az adatsor előtt);
  - a `#` helyőrzők számát a kóddal veti össze;
  - jelzi a kétszer álló kulcsot.
- **QA:**
  - a panel CSS-áttűnései fotó előtt a végükre ugranak;
  - új figyelmeztetések: „HELYŐRZŐ” és „MOTOR”;
  - az azonos állapotkép üzenete megnevezi az állapotot.
- **Alapértelmezett javítások, amelyek látszanak** (mindegyik képpár átnézve):
  - **TtTipp:** a `tipHide()` után a lecke saját gombja visszahozza a sort. Öt leckében megjelent a gomb, amelyre a panelszöveg épít:
    - dk 5–6 `05-csomagok` és `10-formazas`,
    - dk 7–8 `09-animacio`,
    - történelem 9–10 `02-romai-koztarsasag` és `07-arpad-kori-allam`.
  - **TortSource:**
    - a 22 px alá zsugorodó cím helyett kétsoros cím (földrajz 7–8 `11-ruhr`);
    - Kr. e. esemény mellett „Kr. u.” lejegyzési év (történelem 5–6 `01-idoszamitas`);
    - a tört év egész évként jelenik meg.
  - **TortMap:** Equal Earth-nél teljes Föld-doboz és varratkezelés. A meglévő leckék képe nem változott.
  - **FoldBudget:** nincs „−0”, NaN/∞ helyett „–” és QA-hiba. **FoldChart:** a negatív oszlop felirata az oszlop alá kerül, ha elfér.
  - **DigBlock:** a lépéskorlát-jelzés a blokk jelzései után áll.
- **Kivett kerülőutak:** csak ahol a kép bitre azonos maradt:
  - `frameIn`/`mapIn` → `MAP.frame(…, R)`: földrajz 7–8 10, 11, 13, 15, magyar 7–8 04, 06, 09, 14;
  - `fitCN` → `TortMap.fit`;
  - a `tipHide` utáni `parentNode.style.display`: öt lecke;
  - az összevont TortSource-változatok.

## A koordinátor leckejavításai

- **Helyőrzők** (az A rész új build-ellenőrzése találta):
  - matematika 9–10 `06-egyenletrendszer`: „pont # láb!”;
  - fizika 9–10 `11-felezesi-ido`: „# magból hány marad # T múlva?”;
  - digitális kultúra 7–8 `15-szojoslas`: a „#.” helyett „a szám = a mondat sorszáma”.

  A képek változatlanok (az első kettőnél), illetve a felirat érthetőbb lett (a harmadiknál).
- **dk 5–6 `02-ciklus`, 8. lépés:** a világpanelek 50 px-szel jobbra kerültek, a „végtelen ciklus?” jelzés nem lóg
  rájuk (a D rész nyitott tétele).

## Ellenőrzés

- Képösszevetés HEAD ↔ új részenként:

  | rész | képpár | vásznon eltérő |
  |---|---|---|
  | A (309 lecke) | 17 181 | 0 (a panelen csak a HEAD↔HEAD-del azonos zaj) |
  | E | 5 782 | 0 |
  | B1 | 6 237 | 0 (a panelen 19 állapot a `tipHide`-javításból) |
  | B2 | 4 621 | 7, mind szándékos (lásd fent) |
  | D | lásd `D.md` | |

- Az összefésülés után az összes `.md` újrabuildelve: 0 hiba, a `.content.js`-ek bájtra változatlanok. A modulok
  másolatai egységesek, pl. TtTipp `304da404` ×118, TortMap `eae9eab8` ×67, TortTimeline `b69f9ccd` ×81, TortSource
  `a1c5bb55` ×88, TortCards `029721b3` ×70; a gőzgép eltérő API-jú TortCards-a szándékosan maradt.
- **Teljes QA a main-en (mind a 309 lecke):** 4 szálon 303/309 ✓; a 6 bukót egyenként
  újrafuttatva **306/309 ✓**. A maradék 3 a HEAD motorral is ugyanígy bukik (lent, „Nyitva”); a többi 3 terhelésfüggő
  volt (dk 5–6 `16-alhir` állapotkép, magyar 7–8 `01-mondatresz-agrajz` és matematika 5–6 `15-tukrozes-szerkesztes`
  áttűnés közben).

## Költség

| rész | al-ügynök-token | munkaidő |
|---|---|---|
| A | 308 550 | ~5 óra |
| D | 268 058 | ~70 perc |
| E | 201 909 | ~2 óra 20 perc |
| B1 | 277 509 | ~2 óra 50 perc |
| B2 | 239 298 | ~2 óra |
| **összesen** | **1 295 324** | **~13 óra** |

Falióra kb. 7 óra (2026-12-09 délelőtt – délután), 2-es párhuzamossággal. A munkaidő nagy része a képsorozatok és a QA gépideje
volt a terhelt gépen.

## Nyitva

Részletesen a részek jelentésében. A fontosabbak:

- **Térképadatok** (B2): a világtérkép folyói és a Csád-tó, a Maas, a Schelde, a Majna és a Majna–Duna-csatorna, valamint a kínai székhely-koordináták. Ehhez új Natural Earth réteg és a `tools/build_mapdata.py` futtatása kell.
- **Szerkesztői döntést kér:**
  - két történelem 9–10 leckében kilóg egy kártya (`10-arforradalom`, `16-rendi-orszaggyules`): a `wrap: 'auto'` és magasabb tálca képet változtat (B1);
  - földrajz 9–10 `14-penz`: a −0,1-es felirat a nullvonalon ül (E);
  - a „−0” előjeles `.md`-feliratok (E);
  - a „Saját” blokkszín (D);
  - a hegyréteg alapszíne és a `seam: true` mint alapértelmezés (B2).
- **Opt-in maradt, alapértelmezés lehetne:**
  - `enterFirst` (kb. 40 lecke `enter()`-je épít a régi sorrendre – A);
  - TortCards `wrap` (B1);
  - TortMap `seam` (B2).
- **Alfa-kezelés:** a TortCards szorzó, a TtTipp és a TortTimeline `abs` abszolút. Az egységesítés minden képet érintene.
- **Kerülőutak, amelyek maradtak:** a csere képet változtatna. Részletek: D, E, B2.
- **Ismert, nem ebből a körből eredő QA-hibák:**
  - matematika 5–6 `09-aranyossag` és 9–10 `07-fuggveny-transzformacio`: a „0” pill az „O” feliraton;
  - történelem 5–6 `08-vandorlas`: determinizmus, 0,56 %;
  - biológia 9–10 `08-ket-gen`: átfedés áttűnés közben.
- **Terhelésfüggő bukások** (egyenként futtatva ✓):
  - földrajz 7–8 `07-medence` saját < 150 ms időmérése;
  - magyar 7–8 `01-mondatresz-agrajz` és matematika 5–6 `15-tukrozes-szerkesztes` áttűnés közben;
  - dk 5–6 `16-alhir` egy állapotképe.
