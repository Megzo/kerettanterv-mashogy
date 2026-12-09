# Karbantartás 2 – D: a digitális kultúra modulok (2026-12-09)

Forrás: a hibák a `pilot/digitalis-kultura-7-8/METRIKAK.md` „Modul- és motorhibák” listájából, a
`pilot/digitalis-kultura-5-6/METRIKAK.md`-ből és `EGYSEGESITES.md`-ből. A `shared/`-hez, a `tools/`-hoz, a TtTipp- és
Tort\*-modulokhoz (és a leckéken belüli kerülőútjaikhoz) nem nyúltam (A és B rész).

## Érintett modulok és fájlok

Minden modul új verziót kapott: a fejlécben `· v<…> · karbantartás 2026-12-09`, a leírás végén változásnapló. A
blokkot szkript cserélte minden használó leckében (a `/* ── MODUL: … (Név)` sortól a `/* ── MODUL VÉGE` sor végéig,
leckénként pontosan egy blokk). Utána minden másolat bájtra azonos:

| modul | régi változat(ok) | új | md5 | leckék |
|---|---|---|---|---|
| DigBlock | v1.1 `03e7c84a` (dk 5–6 ×7), v1.2 `a6202b5e` (dk 7–8 ×5), v1.3 `f470b15a` (04) | **v1.4** | `43a0c378fed8b9a005fbeabf28ce7da1` | 13: dk 5–6 01, 02, 03, 04, 07, 08, 09; dk 7–8 01, 02, 03, 04, 06, 07 |
| DigRobot | v1.1 `35c90f04` (dk 5–6 ×5), v1.2 `c83b38f6` (dk 7–8 ×3) | **v1.3** | `28b1bd0906810b5a08aa17d380806fd6` | 8: dk 5–6 02, 04, 07, 08, 09; dk 7–8 03, 06, 07 |
| DigSheet | v1.0 `971a4cd7` | **v1.1** | `8f70c98f8da07193878f5cb7901053f1` | 4: dk 7–8 07, 11, 12, 13 |
| DigUI | v1.0 `f1db216d` | **v1.1** | `af7da50d437b10be39eb18c1b93581df` | 10: dk 5–6 04, 05, 06, 15, 16; dk 7–8 05, 08, 14, 15, 16 |
| DigPixel | v1.0 `f273cb2f` | **v1.1** | `20aa0244894994b2efdfbe548f2e0dea` | 5: dk 5–6 13, 14, 16; dk 7–8 10, 17 |
| MatGraf | v1.0 `1aed606e` | **v1.1** | `8efb7df31135b964e0f94519ec7bb037` | 9: dk 5–6 01, 06, 17; dk 7–8 06, 09, 16; matematika-7-8/02; matematika-9-10/03, 15 |

Leckekód (a blokkokon kívül): `digitalis-kultura-7-8/03-eljaras` (`inner` → `DigBlock.part`),
`digitalis-kultura-7-8/07-kalibralas` (`nf()`). Dokumentáció: `leckek/SZERZODES.md` 16., 19., 28. fejezet. A
`leckek/README.md`-ben nincs modul-API, nem változott.

A dk 5–6 leckéi eddig a v1.1-es DigBlockot és DigRobotot tartották (a dk 7–8 szerződése szerint „nem frissülnek”).
A v1.2 és a v1.3 visszafelé kompatibilis, ezért mind a 13, illetve mind a 8 lecke ugyanazt a változatot kapta – ez
a karbantartás alapfeltétele (egy javítás minden másolatba). Előpróba (külön fában, csak a v1.3 DigBlock + v1.2
DigRobot, minden más változatlan): 624 kép, 623 azonos, 1 eltérő – a szándékolt v1.3-as korlát-pill-javítás (lásd
D1, Nyitva).

## D1. DigBlock v1.4

**Igény:** a „saját” kategória színe = a „vezérlés” okkere; az `editor` kiemelése nem követi a futást a
definícióba; a `tollszín` nem fogad kifejezést; a `DigBlock.list` nem tör sort, az index nem tolható; a
`DigBlock.text` ligatúra; a korlát-pill (v1.3-ban javítva). A v1.1/v1.2-t használó leckék egységesítése.

**Megoldás (csak új opciók, a régi hívás képe ugyanaz):**
- `DigBlock.bind({cat: {saját: '#…'}})` – kategóriaszín felülírása a leckében; `DigBlock.def(op, {col: '#…'})` – egy
  blokk saját színe (sáv, ikon, sín, kifejezéskeret). A belső `CAT[B.cat]` helyett mindenütt `bcol(B)`.
- `DigBlock.part(R, {def: mélység, fn} | {prefix, root})` – a futás nézete egy definíció- vagy részletszerkesztőre:
  `Ed.draw({run: DigBlock.part(R, {def: 1}), t})`. A futó blokk kerete, a pipák, a „#. kör” és az IGAZ/HAMIS a
  definíció törzsének blokkjain jelenik meg, amíg a főprogram hívása tart. Opciók: `loops`, `tests`, `done`
  (alap true), `end`.
- `tollszín` (és minden választó / irány helyén) kifejezés is állhat, ha az érték-blokk:
  `['tollszín', ['változó', 'szín']]` – a futás kiértékeli, a világ az értéket kapja.
- `DigBlock.list(…, {wrap: n, rowGap, i0})` – legfeljebb n doboz egy sorban, a többi a következő sorba tör; `i0` az
  első kiírt index (pl. a lista második fele 11-től). Visszaad: `rows`, `h` (a teljes magasság). `wrap` nélkül a
  v1.3 rajza.
- Ligatúra: a JetBrains Mono `>=` → `≥` összevonása a fontban van – az A rész kezeli; a modul nem kerüli meg (a 12,
  13 `NOLIG` kerülőútja marad, amíg a font nem változik).

**Döntés:** a „saját” szín alapértéke marad (a szerződés 19. szerint a „saját” blokk tinta kerettel, halvány okker
sávval különül el; új szín alapértelmezésként minden dk 5–6 képet megváltoztatna). A korlát-pill a v1.3 óta a
jelzések után áll – ez a dk 5–6 leckékben most jelenik meg először.

**Lecke-kerülőút:** a `03-eljaras` saját `inner()` leképezése helyett `D.part(R, {def: depth, fn})` (a viselkedés
azonos; a 03 definícióiban nincs feltétel, így a `tests` leképezése nem ad új jelzést). Megmaradt (a csere képet
változtatna, vagy más a szemantika): 03 `frameVars` (paraméterértékek a doboz animációja nélkül), 03 saját
`'tollszín sorszám'` blokkja (a .md feliratai miatt), 06 `subRun` (a hamis szakasz jelzéseit is eldobja, üres
frames), 01 saját korlát-pill és `R.T − 1e-3` rajz, 07 `logRows` (két `list` hívás saját indexfelirattal – `wrap`/`i0`
kiváltaná, de a sorköz és az indexek helye pár px-lel változna).

**Node-próba:** a v1.3 és a v1.4 kimenete a 04-klonok 6 próbaszkriptjén szóról szóra azonos (`out13` = `out14`); új
próba (`part` def/prefix, `tollszín` kifejezéssel a világig, `bind({cat})`, `def({col})`, `list` wrap) – mind
rendben.

## D2. DigRobot v1.3

**Igény:** a `motor` minden pontos mozdulat után forgás nélküli ütemet tesz; a `fromProg` `{k}` literál; a `draw`
tollnyoma csak `run` mellett; minden akadály barna téglalap; a `mindig` ciklus nem törli az IGAZ/HAMIS jelzéseket.

**Megoldás:**
- **JAVÍTÁS (alapértelmezés):** a `fromProg` ciklusai (`mindig`, `amíg`, `ismételd`) minden új körben törlik a törzs
  alatti IGAZ/HAMIS és „#. kör” jelzést – ahogy a `DigBlock.run` (v1.1 óta). Node-próba: `mindig [ha k < 3 [ha k <
  2 …]]` – v1.2-ben a 3. körtől a belső `ha` régi IGAZ-a kint maradt (`[false, true]`), v1.3-ban csak a külső HAMIS.
- `fromProg(P, {exactBeat: false})` (opt-in): ha a körben pontos mozdulat (lépj, fordulj, várj) volt, a kör végén
  nincs külön, mozdulatlan ütem. Próba: `ismételd 3 [lépj 1, fordulj 90]` 3,26 s → 3,20 s (körönként egy dt). Az
  alapérték a v1.2 ütemezése: a 06 `r.dec`-felismerése éppen erre az ütemre épül, átállítás képet változtatna.
- `tollszín`: név vagy a paletta sorszáma (1-től, körbe; számalakú szöveg is) – `W.penCol(v)` → név | null,
  `world({palette: […]})` (alap: tinta, cinóber, kékeszöld, lila, okker, kék). A `fromProg` a kifejezést kiértékeli
  (DigBlock v1.4).
- `draw({trail: R, trailT})` – a toll nyoma egy nyomvonalból `run` nélkül is (eddig a `trail` csak kész ponttömb).
- Akadály: `{…, look: 'puha'}` (lila, lekerekített – táska, párna), `fill`, `col`, `draw: false` (a lecke rajzolja).
  A `kind: 'puha'` (ultrahang-elnyelés) önmagában nem változtat a rajzon.
- `{k}` literál: **dokumentálva, nem hiba** – a `DigBlock.run` is a .md szövegét adja; a kulcsot (átnevezésbiztos
  összevetéshez) a `fromProg(P, {lab: (k) => k})` adja (a 06 így használja).

**Döntés:** az ütem-javítás opt-in (a meglévő leckék időzítése és a 06 állapotgép-felismerése rá épül); a
jelzéstörlés alapértelmezés (egyértelmű hiba, a képeket lásd lent). A 06 `bag()` (saját táska-rajz) és `room()`
marad – a `look: 'puha'` kiváltaná, de más képet adna.

## D3. DigSheet v1.1

**Igény:** az átlós `deps`-nyíl átmegy a köztes cellák szövegén; `sortAnim` átfedés; dokumentáció: SZUM a szűrt
sorokra, „12 ” szövegként, üres tartomány MIN/MAX = 0.

**Megoldás:**
- `deps` / `copyAnim` `{route: 'rács'}` – átlós helyzetben tört vonal a cellahatárokon: a forrás oldalélén
  függőlegesen, a cél sora fölötti (alatti) sorhatáron vízszintesen, be a célcella bal ötödénél, nyílheggyel. Az
  alapérték (`'egyenes'`) a v1.0 rajza; a soron és oszlopon belüli nyíl nem változik.
- `sortAnim`: a helyben maradó sorok kártyái előbb, a mozgók fölöttük rajzolódnak (v1.0: sorrendben – a mozgó kártya
  a helyben maradó alá bukhatott); `{cover: true}` – a tartományt előbb papírral fedi.
- Dokumentálva, a Microsoft-súgóval összevetve (2026-12-09):
  - a SZUM a szűréssel rejtett sort is számolja – a valódi táblázatkezelőkben is; a rejtett sort a RÉSZÖSSZEG
    (SUBTOTAL) hagyja ki („ignores any rows that are not included in the result of a filter”) → a modell helyes;
  - MIN/MAX szám nélküli tartományra 0 („If the arguments contain no numbers, MIN returns 0”) → helyes;
  - „12 ” (záró szóközzel) a modellben szöveg: ez a **modell döntése**. A valódi programok begépeléskor jellemzően
    számnak veszik; a „szövegként tárolt szám” leginkább importból (nem törő szóköz) vagy szövegformátumú cellából
    jön. A lecke ne állítsa, hogy a szóközös begépelés szöveget ad (a 12-es lecke szövegét nem vizsgáltam újra –
    lásd Nyitva).

**Döntés:** a `route: 'rács'` opt-in. A meglévő leckék nyilai nem estek köztes cella szövegére olyan mértékben, hogy
az alapértelmezés váltása megérte volna (minden táblázatkép változott volna).

**Node-próba:** a 11-es lecke 95 próbája a v1.0-val és a v1.1-gyel is átmegy.

## D4. DigUI v1.1

**Igény:** `para` `o.a` itt igazítás (máshol alfa); a `phone` alapszélessége kis magasságnál keskeny; a `browser`
keskeny ablakban 22 px alá kicsinyítené a címet.

**Megoldás:**
- `para({align})` – az igazítás egyértelmű neve. A régi `a: 'center'` (szöveg) ugyanígy igazít; **szám** `a` most alfa
  (`ga() · a`, save/restore – mint a többi DigUI-rajzolónál). Alfa nélkül a hívó `globalAlpha`-ja marad (v1.0).
- `phone({screen: arány})` – a képernyő szélesség/magasság arányából méretezi a keretet; `w` és `screen` nélkül a
  v1.0 (h · 0,5).
- **JAVÍTÁS (alapértelmezés):** a `browser` webcíme és a `window` címe, ha 22 px-en nem fér el, „…”-tal vágva – eddig
  a `max` opció a betűt 22 px alá kicsinyítette (a vetítési alsó határ alá). Ami elfér, változatlan.

## D5. DigPixel v1.1

**Igény:** kilógó `src`-nél üres rács.

**Megoldás:** `view` / `grid` `{clamp: true}` – a kilógó ablakot a képbe tolja (nagyobb ablaknál a kép széléig vágja,
a cél-téglalap arányosan kisebb, `V.w`/`V.h` ezt adja). Alap: a v1.0 – a képen kívül nincs rács, szám, kiemelés;
a sáv `o.bg` színű vagy átlátszó. Ez most a leírásban is áll (a 10-bezier és a 17-tomorites `bg: '#fffaf1'`-vel
használja, ez a dokumentált út).

## D6. MatGraf v1.1

**Igény:** egysoros körfelirat; élfelirat nincs.

**Megoldás:**
- Csúcsfelirat (`tree`, `graph`): „\n” mentén több sor, függőlegesen középre (`o.lh`, alap 1,1). Egysoros felirat a v1.0
  hívása.
- `graph({elabel(e, back), eoff, els})` – élfelirat papírkártyán az él közepén (`eoff`: eltolás a normális irányában),
  `els` ≥ 22 px, csak a teljesen kirajzolt élen. Kétirányú élnél (`dbl > 0`) kétszer hív: `back = false` az i → j
  nyíl oldalán, `true` a j → i nyílén, a kártya az él mellé kerül.

**A két matekleckét** (matematika-7-8/02, matematika-9-10/03, 15) átnéztem: egyik sem rajzol saját élfeliratot vagy
többsoros csúcsfeliratot, a képük nem változott. A 06-allapotgep saját `nodeLabel` (szótördelés a kör szélességére)
és élfelirat-pillje (eltolás a pill méretével, „hot” kiemelés) marad: a `elabel`/„\n” kiváltaná, de a pillek
helye és stílusa változna.

## D7. 07-kalibralas `nf()`

**Igény:** `nf = (v) => U.fmt(Math.round(v * 10) / 10)` – a komment szerint „legfeljebb 1 tizedes”, de az `U.fmt`
alapból 0 tizedesre kerekít.

**Döntés és megoldás:** a küszöb a legkisebb és a legnagyobb mért érték átlaga, ez lehet x,5 – a kiírt szám ekkor
nem egyezne a programban számolttal. Javítva: `U.fmt(r, Number.isInteger(r) ? 0 : 1)` (egész érték egész marad).
Képváltozás: a 6. lépés küszöb-pillje „küszöb: 90” → „küszöb: 89,5” (a mért 89,5 most pontosan látszik).

## Ellenőrzés

- **Képek, determinisztikusan** (a QA `DET_INIT`-je: rögzített képkockaidő, `L.st` közvetlenül), minden lépésről 0,5 /
  1,5 mp-nél és nyugalomban, plusz minden `__qaStates` állapot, a vászonterületen (x 0–1380). Alapkép: a HEAD fájljai
  (ugyanarról a fájlról két futás képpontra azonos – a 06-on 48/48). Új kép: a csere és a leckejavítások után.
  34 lecke, **1712 képpár: 1708 azonos, 4 eltérő** – mindet megnéztem (régi | új):
  - dk 5–6 `02-ciklus` 8. lépés, `korlát` állapot: a „végtelen ciklus?” pill a pipa UTÁN áll (DigBlock v1.3-as
    javítás; eddig a pipát takarta). Ára: a pill jobb vége ~30 px-lel a jobb oldali világpanel bal keretére lóg (lásd
    Nyitva). Olvasható, a QA nem jelez.
  - dk 7–8 `06-allapotgep` 4. lépés (settle): a második `ha` előző körből maradt „IGAZ” jelzése eltűnt – a kör
    most az első ágat futtatta, a második feltételt ki sem értékelte (DigRobot v1.3 jelzéstörlés – szándékolt).
  - dk 7–8 `07-kalibralas` 6. lépés, 3. állapot: „küszöb: 90” → „küszöb: 89,5” (D7).
  - dk 7–8 `12-rendezes-fuggveny` 8. lépés 0,5 mp: a rendezés-animáció legelején a helyben maradó és a mozgó kártyák
    rétegsorrendje (D3) – egy 1 px-es cellavonal másik kártyáé lett, szemmel nem látható különbség.
  - Minden más azonos: a DigUI-, DigPixel-, MatGraf-, DigSheet-leckék (a 12 egy képét kivéve), a 03-eljaras
    (`inner` → `part`) és a dk 5–6 DigBlock/DigRobot-leckéi (a 02 egy állapotát kivéve) képpontra.
- **Hiba, amit a képpróba fogott meg:** a `list` első `wrap`-változata wrap nélkül `0 · Infinity = NaN` x-et adott –
  a 01, 02, 07 (dk 7–8) listái eltűntek (60 eltérő kép). Javítva, a három lecke újrafotózva: azonos.
- **Új opciók képe** (külön próbaoldal a betöltött leckékben, a modulok rajzolva, a leckekód nélkül): MatGraf kétsoros
  csúcsfelirat és élfelirat (egy- és kétirányú), DigRobot `look: 'puha'` / `col` / `fill` akadály és `trail: R`
  (tollszín 3 → kékeszöld, 4 → lila), DigBlock `list({wrap: 6, i0: 11, hi})`, DigSheet `route: 'rács'`, DigUI levágott
  webcím és ablakcím, `phone({screen})`, `para({align, a: szám})`, DigPixel `clamp`. Ezek nyomán finomítva: a
  többsoros csúcsfelirat a körbe illeszkedik (o.ls nélkül), a tördelt lista reflektora az alsó sorban nem lóg a
  felső doboz(ok)ra.
- **Node-próbák:** DigBlock v1.3 = v1.4 a 04-klonok próbáin; v1.4 új próba rendben; DigRobot v1.3 próba (jelzéstörlés,
  `exactBeat`, `penCol`, paletta, `tollszín` kifejezéssel) rendben – a jelzéstörlés-próba a v1.2-n elbukik (ez volt a
  hiba); DigSheet 95/95 a v1.0-val és a v1.1-gyel.
- **QA** (`tools/qa_lesson.py <html> --at 1.5,settle --back --review 3 --states --det`), mind a 34 leckén: **34/34 „✓ nincs hiba”** (az `L.checks()` minden képnél lefut – mind zöld). A hármas párhuzamos futásban a dk 5–6 `04-valtozo` 5. lépés t = 1,5 egy átmeneti feliratátfedést jelzett („tizenegy” × „típusa: szöveg”); egyedül futtatva hibátlan, és a determinisztikus képe az alapképpel azonos – terhelésfüggő áttűnési kép.
- **Modul-md5:** lásd a táblázatot – minden modul minden másolata azonos (TtTipp `fa839199` ×118 változatlan).

Megjegyzés: a közös QA-venv (`qavenv`) ebben a környezetben hiányos volt (nincs `bin/`, nincs Playwright); a képek és a
QA egy saját, ideiglenes venvvel futottak (Playwright 1.65.3, a gépen lévő Chromium 1255).

## Nyitva

- **dk 5–6 `02-ciklus` 8. lépés, korlát:** a pipa utáni „végtelen ciklus?” pill ~30 px-lel a világpanel keretére lóg
  (a fordulj-blokk vége és a panel között ~170 px van, a pill ~190 px). Leckeoldali javítás: a harmadik sáv
  szerkesztőjét keskenyebbre venni vagy a panelt jobbra tolni – ez a lépés minden képét változtatná; modul-oldalon egy
  „pill a ciklus vége mellé” opció kellene. Kicsi, de valós átfedés – a koordinátor döntése.
- **Kerülőutak, amelyek maradtak** (a csere képet változtatna): 01 saját korlát-pill; 03 `frameVars`, saját
  `'tollszín sorszám'` blokk; 06 `subRun`, `bag()`, `nodeLabel`, élfelirat-pillek; 07 `logRows` (→ `list({wrap, i0})`);
  10 és 17 DigPixel `bg` (ez most a dokumentált út); 12, 13 `NOLIG` (font – A rész). Új leckében már az új opciók
  használandók.
- **DigSheet „12 ”:** a modell szövegnek veszi; a 12-es lecke szövegét nem vizsgáltam újra, hogy állít-e erről a valódi
  programokra vonatkozó tényt.
- **DigSheet `route: 'rács'`:** több hivatkozás ugyanabba a célcellába ugyanott fut be (a cél bal ötöde) – ha egy
  leckében sok hivatkozás fut egy cellába, eltolás kellhet.
- **„Saját” blokkszín:** csak opció; ha a sorozat külön színt akar (pl. zöld), az a 19. fejezet és minden kép
  változása – szerkesztői döntés.
