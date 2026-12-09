# Karbantartás 2 – E: földrajz- és magyar modulok, BioPlot jelmagyarázat (2026-12-09)

Forrás: a hibák a `pilot/foldrajz-7-8/METRIKAK.md`, `pilot/magyar-7-8/METRIKAK.md` és a
`pilot/digitalis-kultura-7-8/METRIKAK.md` (BioPlot-jelmagyarázat) listájából. A `shared/`-hez, a `tools/`-hoz, a
TtTipp- és Tort\*-modulokhoz (és a leckéken belüli kerülőútjaikhoz) nem nyúltam (A és B rész).

## Érintett modulok és fájlok

Minden modul új verziót kapott: a fejlécben `· v<…> · karbantartás 2026-12-09`, a leírás végén változásnapló. A
blokkot szkript cserélte minden használó leckében (a `/* ── MODUL: … (Név)` sortól a `/* ── MODUL VÉGE` sor végéig,
leckénként pontosan egy blokk). Előtte minden modulnak egyetlen változata volt; utána is minden másolat bájtra azonos:

| modul | régi | új | md5 | leckék |
|---|---|---|---|---|
| FoldBudget | v1.0 `d75f49e4` | **v1.1** | `78d67527863af2e46ae14a07943c0e2f` | 8: földrajz 7–8 02, 03, 04, 08, 09, 12, 13, 16 |
| FoldSection | v1.0 `a8dc4937` | **v1.1** | `384e577cda5b9ed234e80def2264ae60` | 21: földrajz 7–8 03, 04, 07, 08, 09, 10; földrajz 9–10 02, 03, 04, 06, 07, 08, 09; kémia 7–8 12; tt 5–6 01, 06, 10, 11, 12, 15, 16 |
| FoldRelief | v1.0 `c128716c` | **v1.1** | `34e04605c339613a9a4173409c0c1561` | 4: földrajz 7–8 03, 04, 05, 07 |
| FoldChart | v1.0 `92a03151` | **v1.1** | `fcd4514675c9d67fc82cc3ee244e3487` | 47: földrajz 7–8 01–06, 08–16; földrajz 9–10 02, 04, 06, 08–15; tt 5–6 03, 14, 16; történelem 7–8 02, 03, 06, 07, 09, 12, 13, 14, 15, 17; történelem 9–10 02, 03, 04, 05, 10, 12, 14, 15 |
| FoldClimate | v1.0 `b4ee5f6c` | **v1.1** | `0034aeb8717b1538af3c0adf11bc520d` | 8: biológia 7–8 05; földrajz 7–8 03, 12, 14, 15; földrajz 9–10 09; tt 5–6 03, 17 |
| MagAgrajz | v1.0 `68740fb7` | **v1.1** | `bc5b45a611855f3a1a3c196878f4feb1` | 3: magyar 7–8 01, 02, 03 |
| MagStory | v1.0 `28c524df` | **v1.1** | `a6751a503acbdfd187fe3db923027991` | 10: magyar 5–6 09, 11, 13, 15, 17; magyar 7–8 08, 12, 13, 16, 17 |
| BioPlot | v1.1 `8cfac999` | **v1.2** | `0f70af8dc04e4b69d4a165c249ab40f1` | 53: biológia 7–8 (11), biológia 9–10 (16), dk 5–6 07, 08, 14; dk 7–8 07, 09; kémia 7–8 04, 10, 11, 12, 14; kémia 9–10 (9); tt 5–6 03, 08–13 |

Leckekód (a blokkokon kívül) nem változott. Dokumentáció: `leckek/SZERZODES.md` 15., 18., 25., 26., 27. fejezet
(„Karbantartás 2” pontok, a régi md5-ök helyett az újak). A `leckek/README.md`-ben nincs modul-API, nem változott.

## E1. FoldBudget v1.1

**Igény:** a mérlegoszlop „−0”-t ír; `NaN` csendben „–”; a `check` tűrése; a nyíl `eps`-e; a láncrészecskék a futás
végén megállnak; az `at()` egész-lépés konvenciója (a 03 `Math.min(m, 11.999)`); a vödör oldalsó felirata a fogantyú
alá kerül; a pénztárca fedélvonala a skálával szintjelnek látszik; a tartály-osztás egysége nem kapcsolható; túlfolyás `{to}` (saját kód kellett).

**Megoldás:**
- **JAVÍTÁS (alapértelmezés):** `balance` – a többlet/hiány pill csak akkor jelenik meg, ha a különbség a kiírt
  tizedesre kerekítve nem 0, és a sáv csak a nagyságrendhez mért zajküszöb fölött (`max(mx · 1e-6, q.eps)`). A „−0”
  nem az `U.fmt`-ből jött (az nem ad „−0”-t), hanem a `.md`-feliratok literális előjeléből („−#”) és a 0-ra kerekedő
  különbségből.
- **JAVÍTÁS:** `fmt` – `null` → „–” (mint eddig); `NaN` / ∞ / nem szám → „–” és **egyszer** `console.error` üzenetenként
  (a QA hibaként jelzi – eddig csendben „–” lett).
- **JAVÍTÁS:** a vödör `side: 'left' | 'right'` jelölőfelirata a perem mellett (x ∓ (w · 0,12 + 14)), nem a fogantyú
  íve alatt. (A 03 a feliratot `s: ''`-vel kikapcsolja és maga írja – a képe nem változik.)
- `store.overflow: 'id'` – a `max` fölötti többlet a megnevezett készletbe folyik, `túlfolyás:<id>` áramként
  (a mérleg és a `check` beszámítja), láncolható (v → g → h, legfeljebb n+1 menet lépésenként). Overflow nélkül a
  régi vágó út fut, bitre azonos eredménnyel (node-próba).
- `at(R, t, {left: true})` – egész lépéshatáron az előző lépés árama (t1-ben is az utolsó lépésé); az alap a régi.
- `check(R, {rel})` – tűrés = `rel · max(1e-12, nagyság, |ΔS|) + 8 · ε · max|S| · (n+1)`; a nagy (10⁹) készlet apró
  áramánál a v1.0 téves hibát adott (`err 2,3e−3`), a v1.1 nem; a szándékosan elrontott mérleget továbbra is jelzi.
- `tank`: `lid: 'fül'` (pénztárca-fül csattal – ívelt, nem olvasható szintjelnek; `false`: nincs; alap: a régi vonal), `tickUnit` (pl. `''` – az osztások
  egység nélkül).
- `arrow({eps})`, `chain({eps})` – ennél kisebb áram „nincs” (szaggatott, halvány; részecske sincs).
- `chain({clock: L.st})` – a részecskék ideje (alap a modellidő, ami t1-ben megáll); `chain({left: true})` – az
  `at(…, {left})` áramai.

**Döntés:** a pill-elrejtés, a `NaN`-jelzés és a vödör-felirat helye alapértelmezés (egyértelmű hibák); minden más
opt-in. A tűrés-képlet csak szélesebb a régi `1e-6`-nál nagy készletnél, kicsinél (≤ 10³) ugyanaz a nagyságrend.

**Node-próba** (`v1.0` ↔ `v1.1` ugyanazon modellen): overflow nélkül a `run` kimenete és az `at()` 33 időpontban
bitre azonos; túlfolyás-lánc (eső 1/lépés, v max 2 → g max 3 → h): t = 10-ben v = 2, g = 3, h = 5, `check` ok;
`at(5)` → 3, `at(5, {left})` → 1, `at(12, {left})` → 3; `fmt(NaN)` → „–” + egy `console.error`.

## E2. FoldSection v1.1

**Igény:** az `axisZ` ~130 px-t foglal a rect bal oldalán – dokumentálni/számolni; vízfelszín-opció; zsilip-segéd (ha
olcsó); `vexStamp` szelvény nélkül.

**Megoldás:**
- `S.axisZ({…, measure: true})` → `{x, y, w, h, margin}` rajz nélkül (a feliratok tényleges szélessége + a cím); a
  rajzoló hívás ugyanezt adja vissza. A leírásban: a rect bal oldalán `margin` px kell (próbaoldalon „−400” feliratokkal
  és címmel 120 px).
- `S.water(szint, {P, bed, from, to, tilt, pivot, wave, t, pat, fill, a, line, w})` – vízfelszín (dőléssel,
  hullámmal) a meder fölött; csak ahol a felszín a meder fölött van, ott fest és húz vonalat.
- `FoldSection.vexStamp(L, x, y, T, {vex, color})` – statikus, szelvény nélkül; az `S.vexStamp` erre delegál.

**Döntés:** zsilip-/vízszint-segéd nem készült (két minta van, és másképp rajzolnak: a 09-polder szivattyús
vízszintje és a 10-vizi-ut interaktív zsilipkamrája – közös API-hoz kevés) → Nyitva.

## E3. FoldRelief v1.1

**Igény:** a `drawContours` `every`-je a szintlista sorszáma szerint vastagít, nem a magasság szerint.

**Megoldás (alapértelmezés):** `step = q.step || |z₁ − z₀|`; vastag, ha `round(z / step)` osztható `every`-vel. Ugyanez
dönti el, melyik szintvonal kap feliratot. 0-tól (vagy a lépés többszörösétől) induló szintsornál az eredmény a régi.

**Döntés:** alapértelmezés (egyértelmű hiba: 30-tól induló 10-es szintsornál a 70, 120 … lett vastag, nem az 50,
100 …). Az egyetlen `every`-t használó lecke (05-telepulesek: 20, 40, … `every: 5`) képe nem változik.

## E4. FoldChart v1.1

**Igény:** a negatív oszlop értékfelirata az oszlopba/alapvonalra lóg; kategóriánkénti szín (a 14-penz pozitív és
negatív oszlopokat külön hívással színez); a `cursor` felirata ütközik a tengelycímmel; `stack` negatív értékekkel;
tartományoszlop; az `a` szorzó-jellege nincs leírva.

**Megoldás:**
- **JAVÍTÁS (alapértelmezés):** `bars` – negatív összegű oszlop (nem log tengelyen) felirata az oszlop alja alá
  (`top + 10`, felül igazítva), **ha a rajzterület aljáig elfér**; különben a v1.0 helyén marad. Az első változat
  feltétel nélkül tette alá – a 14-penz inflációs grafikonján (−0,1 %, `ys.min` −2) a felirat így az x-tengelyre
  csúszott (rosszabb), ezért került be a helyfeltétel.
- `bars({colOf(i, j, v)})` – szín kategóriánként / értékenként.
- `stack({neg: true})` – előjeles halmozás: a pozitív rétegek fölfelé, a negatívak lefelé halmozódnak.
- `C.rangeBar(xs, lo, hi, {bw, c, cols, colOf, fa, stroke, mid, midC, y2, a})` – lebegő oszlop lo…hi között
  (pl. havi min–max), opcionális középjellel.
- `cursor({dodge: true, ly})` – az `axes` eltárolja a címek dobozát (`C.titles`); a kurzorfelirat, ha ütközne, a cím
  mellé tér ki vékony vezetővonallal. `ly`: a felirat magassága.
- Leírás: minden rajzoló `o.a`-ja szorzó (a bejövő `globalAlpha` × `a`).

**Döntés:** a negatív felirat helye alapértelmezés (hiba), de csak ahol elfér – a meglévő leckék képe így nem
változik (a 14-penz −0,1-es oszlopa alatt nincs hely; az `ys.min` lejjebb vétele a lecke szerkesztőjének döntése).
Minden más opt-in. A 14-penz szétválogatott hívása marad
(a `colOf` kiváltaná, de a rajzolási sorrend és így a kép pár px-lel változhat).

## E5. FoldClimate v1.1

**Igény:** a diagram nem tud hónapot kiemelni (a földrajz 7–8 METRIKAK modulhiánya).

**Megoldás:** `draw(D, {hi: hónap | [hónapok], dim: .35})` – a többi hónap oszlopa és száraz sávja halványabb, a
kiemelt oszlop tintakeretet, a hőmérséklet-pont gyűrűt kap, a hónapbetű vastag. `hi` nélkül a régi rajz.

## E6. MagAgrajz v1.1

**Igény:** a `clauses` lánc nem tör sort (kicsinyít); a vessző kötőszó-pill mellett a pill után, B elé kerül
(„A – és –, B”), alárendelt tagmondatnál a doboz bal szélén kívül, a semmiben áll.

**Megoldás:**
- `clauses(…, {wrap: true, rowGap})` – a szülő nélküli lánc sorokba tör, ha nem fér el `box.w`-ben (kicsinyítés
  csak, ha egy sor így sem fér el, és a betű ≥ 24 px marad); a sorok balra igazítva, a sorvégi kapcsolat töröttvonal
  (az előző tagmondat jobb széle → le a sorközbe → balra → be a következő elé); `lay.rows`.
- **JAVÍTÁS:** mellérendelésnél kötőszó-pill (vagy sortörés) mellett a vessző az előző tagmondat doboza után áll, a
  vonal és a pill előtt („A, – és – B”); kötőszó nélkül B előtt (mint eddig). Alárendelt tagmondat vesszője a doboz
  belsejében, a szöveg előtt („, hogy …”; a doboz ennyivel szélesebb).

**Döntés:** a vessző-javítás alapértelmezés; a meglévő lecke (03-osszetett-mondat) kötőszó-pill és alárendelt vessző
nélkül hívja a `clauses`-t, a képe nem változik. A 03 saját `layKM`-je (két sor kézi elrendezése) marad – a `wrap`
kiváltaná, de a sortörés helye és a vonal útja más.

## E7. MagStory v1.1

**Igény:** `lanes` – a név az alap-y-on, részleges szál nincs; `net` – csúcs nem rejthető, egy szereplő színe nem
állítható / az oldalváltás nem színez, a gyűrű kezdőszöge fix, a szolgál-él a szerelem-éllel azonos ívre esik;
`arc` – a jelölőtű a doboz fölé lóg; `strip` – egysoros nevek; review-mód kulcs a sávnevekhez.

**Megoldás (mind opt-in):**
- `lanes({spans: {id: [fi, ti]}, nameAt: 'start', k})` – részleges szál (késői kezdetnél pötty; a kurzor-ív csak
  élő szálak között), a név a szál elejének magasságában; `k`: az egységfeliratok tartalék kulcsa.
- `net({vis, color, sideColor: 'current', bend})`: `vis` – csúcs elrejtése/áttűnése (az élei vele halványulnak, 0-nál
  a pos-ból és a hit-ből is kimarad); `color(id, k)` / `chars[].c` – saját szín; `sideColor: 'current'` – az aktuális
  oldal (sideAt) színe; `bend: {fajta: szorzó}` – az él ívének iránya (−1: a másik oldalra). `sides[].startAngle`.
- `arc({top})` – ha a tű feje e fölé érne, a tű a görbe alá fordul (lefelé halmozva).
- `strip` – a cellanév „\n”-nél több soros; `wrap: true` – a nem férő név két sorba (különben kicsinyít, mint eddig);
  `k`: tartalék kulcs.
- Review mód: az egységfeliratok (`lanes`, `timing`) a `units[].name` kulcsát viszik.

## E8. BioPlot v1.2 – jelmagyarázat alfája

**Igény:** a `legend` `a`-ja szorozza a bejövő `globalAlpha`-t (a dk 7–8 07-kalibralas `al(1)` + `a: a * GA`
kerülőúttal rajzol).

**Megoldás:** `legend(…, {a, abs: true})` – abszolút alfa; leírás: az `a` alapból szorzó (mint minden BioPlot-
rajzolónál).

**Döntés:** az alapérték marad (szorzó): ez egységes a többi rajzolóval (`axes`, `line`, `vline`, `band` …), és a
meglévő leckék erre épülnek – a váltás képet változtatna. A 07-kalibralas kerülőútja marad (az `abs: true` ugyanazt
adja – új leckében ezt használd).

## Ellenőrzés

- **Képek, determinisztikusan** (a QA `DET_INIT`-je: rögzített képkockaidő, `L.st` közvetlenül), minden lépésről 0,5 /
  1,5 mp-nél és nyugalomban, plusz minden `__qaStates` állapot, a vászonterületen (x 0–1380; a panel DOM-áttűnése
  terhelésfüggő, ezért kimarad). Alapkép: a HEAD fájljai külön fában; új kép: a csere után. **119 lecke, 5782 képpár.**
  - Első kör: 5777 azonos, **5 eltérő** – mind a földrajz 9–10 `14-penz` 2. lépése (0,5 / 1,5 / 5,5 mp, két állapot):
    a −0,1 %-os inflációs oszlop felirata az új alapértelmezéssel az oszlop alá, egyenesen az x-tengely vonalára
    került (az `ys.min` −2, alatta nincs hely) – rosszabb, mint a régi. Javítva (E4: csak ha elfér).
  - Végső állapot: **5782/5782 azonos** (a 14-penz újrafotózva: 55/55 azonos). Egyetlen meglévő lecke képe sem
    változott: a két FoldBudget-alapértelmezés (pill, vödörfelirat), a FoldRelief vastag szintvonala és a MagAgrajz
    vessző-javítása a meglévő hívásokban nem lép működésbe (a pill 0-nál a mostani leckékben is üres volt, a 03 a
    vödörfeliratot kikapcsolja, a 05 szintsora 0-tól indul, a 03-osszetett-mondat kötőszó-pill nélkül hív).
  - A FoldBudget és a MagStory utolsó javítása (`chain({left})`, `arc` lefelé halmozása) az első képkör közben került
    be; mindkettő opt-in. A már lefotózott 3 FoldBudget-leckét (08, 09, 12) újrafotóztam – azonos.
- **Új opciók képe** (külön próbaoldal a nyolc új modullal, lecke nélkül, 5 lap): FoldBudget vödör jelölőfelirattal,
  pénztárca `lid: 'fül'` + `tickUnit: ''` a régi mellett, `arrow({eps})` ↔ eps nélkül, mérleg 10,2 ↔ 10,4 (a sáv
  jelzi, a pill a kerekítés miatt nincs), túlfolyás-lánc `clock`/`left`; FoldSection `water` (dőlés, hullám, két
  medence), `axisZ` + `measure` (a doboz pontosan a feliratokat és a címet fedi, 120 px), `vexStamp` szelvény nélkül;
  FoldRelief 30-tól induló szintsor `every: 5` (vastag: 50, 100, 150, 200); FoldChart negatív feliratok, `colOf`,
  `cursor({dodge})` a tengelycím mellett, `rangeBar` középjellel, `stack({neg})`; FoldClimate `hi`; MagAgrajz `wrap`
  (két sor, töröttvonal), vessző a kötőszó-pill előtt, alárendelt vessző a dobozban; MagStory `net` (`vis`,
  `startAngle`, `bend`, `chars[].c`), `lanes` (`spans`, `nameAt`), `strip` (`wrap`, „\n”), `arc({top})`; BioPlot
  `legend` `abs` ↔ szorzó. Ezek nyomán javítva: az `arc` lefelé fordított tűi nem a felfelé állók sorszámával
  halmozódnak (az első lefelé tű közvetlenül a görbe alatt), a FoldBudget `chain` kapott `left` opciót.
- **Node-próba** (FoldBudget v1.0 ↔ v1.1): lásd E1 – overflow nélkül bitre azonos `run` és `at`; túlfolyás-lánc,
  `check` nagy készleten, rontott mérleg, `fmt(NaN)` rendben.
- **QA** (`tools/qa_lesson.py <html> --at 1.5,settle --back --review 3 --states --det`), mind a 119 leckén, hármas
  párhuzamossággal (a gép erősen terhelt volt): 116 „✓ nincs hiba”, 3 hibás → egyenként újrafuttatva:
  - földrajz 7–8 `07-medence`: „flow futásideje < 150 ms: 162,3” (a lecke saját időmérő `L.checks`-e, terhelés) →
    egyedül ✓;
  - magyar 7–8 `01-mondatresz-agrajz`: szórend-animáció közbeni átfedés (t = 1,5, „félúton” állapot) → egyedül ✓;
  - biológia 9–10 `08-ket-gen`: 4. lépés t = 1,5 – a két elrendeződés áttűnés közbeni feliratai fedik egymást
    (9 átfedés) – egyedül is ✗, **de a HEAD változat ugyanígy** (a régi fájlon futtatva ugyanaz a 9 átfedés), és a
    determinisztikus képei a régiekkel képpontra azonosak. Nem a karbantartás okozza (a lecke csak a BioPlot-ot
    használja ebből a körből, a jelmagyarázatot nem érinti a változás) → Nyitva.
  - a 14-penz (FoldChart utolsó javítása után) egyedül újrafuttatva: ✓ nincs hiba.
  Összesen: **118/119 ✓**, 1 meglévő, nem e körből eredő hiba.
- **Modul-md5:** lásd a táblázatot – mind a nyolc modul minden másolata azonos (az `extract` szkript leckénként
  pontosan egy blokkot talált). A TtTipp és a Tort\*-modulok blokkjai nem változtak (a diff csak a nyolc modul
  blokkjain belül van).

## Nyitva

- **Zsilip-/vízszint-segéd (FoldSection):** nem készült – a polder (09) és a vízi út (10) saját rajza túl különböző
  egy közös API-hoz; ha egy újabb lecke kéri, a `S.water` + saját kapu-rajz elég.
- **Kerülőutak, amelyek maradtak** (a csere képet változtatna, vagy a lecke szándékosan mást rajzol):
  - földrajz 7–8 `02-hosziget` `near0` (a nyíl „nincs” állapota → `arrow({eps})` kiváltaná);
  - `08-gleccser` a 0,5 alatti különbséget `null`-ra állítja („−0” ellen) → a v1.1 `balance` már magától nem ír
    „−0”-t;
  - `03-homokhatsag` `Math.min(m, 11.999)` (→ `at(…, {left: true})`) és a vödör saját „tele” felirata (`s: ''`);
  - `16-valuta` `resting` egész-ellenőrzése; földrajz 9–10 `14-penz` pozitív/negatív oszlopok két hívással (→
    `colOf`);
  - magyar 7–8 `03-osszetett-mondat` `layKM` (→ `clauses({wrap})`);
  - dk 7–8 `07-kalibralas` jelmagyarázat `al(1)` + `a: a * GA` (→ `abs: true`).
  Új leckében már az új opciók használandók.
- **MagStory `lanes` `nameAt: 'start'`:** a név a bal oszlopban marad, csak a magassága követi a szál elejét – ha két
  szál eleje közel esik (a `meet`-húzás miatt), a nevek fedhetik egymást; a lecke a `pull`-lal vagy a sorrenddel
  oldja meg.
- **A „−0” valódi forrása** a `.md`-feliratok literális előjele („−#”); a modul most nem írja ki a 0-ra kerekedő
  különbséget, de a feliratok előjeles alakja (pl. „a polder ürül: −#”) szerkesztői döntés.
- **földrajz 9–10 `14-penz`, inflációs grafikon:** a −0,1 %-os oszlop felirata a nullvonalon ül (alatta az `ys.min`
  −2 miatt nincs hely; a v1.1 itt szándékosan a régi helyén hagyja). Javítás a leckében: `ys.min` lejjebb (pl. −4) –
  képváltozás, szerkesztői döntés.
- **biológia 9–10 `08-ket-gen` QA:** a 4. lépés t = 1,5 képén áttűnés közbeni feliratátfedés (9) – a HEAD-en is, és
  egyedül futtatva is. Nem e kör hibája; a lecke áttűnését (vagy a QA-időpontot) kellene rendezni.
