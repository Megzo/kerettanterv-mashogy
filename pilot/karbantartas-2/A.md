# Karbantartás 2. kör – A rész: motor, build, QA, font

A Digitális kultúra 7–8, a Magyar 7–8 és a Földrajz 7–8 gyártásából összegyűlt „Ismert … hiányok” közül a motor, a
build, a QA és a fontok tételei (forrás: a három `pilot/*/METRIKAK.md`).

Ág: `worktree-agent-aec2bb2338ec3b4cd`, commit: „Karbantartás 2/A: motor v2.3, build, QA, font (ligatúra, ȧ ẏ ſ ʒ)”.
Leckét nem írtam át (a leckék `.content.js`-e is bájtra azonos).

## Érintett fájlok

`shared/lesson.js` (v2.3), `shared/lesson.css` (csak a generált `unicode-range` blokk), `shared/matek/mtext.js` (v1.4),
`shared/fonts/` (8 woff2 + README), `tools/build_fonts.py`, `tools/build_lesson.py`, `tools/qa_lesson.py`,
`leckek/README.md`, `leckek/SZERZODES.md`. Új próbák: `tools/tests/karb2-adatok.*`, `karb2-hibak.*`, `qa-karb2.html`,
+ 2 eset az `mx-cases.js`-ben.

A `shared/matek/mtext.js` nem szerepelt az A rész fájllistáján. Azért nyúltam hozzá, mert a backtickes képlet `\"`-es
javítását csak a buildben elvégezni megbontotta volna a Python–JS egyezést (`mx-cases.js`, mindkét oldal teszteli).
Csak a `"…"` álló szövegben a `\"` jelentése változott.

## 1. Font – ligatúrák (JetBrains Mono)

**Igény:** a JetBrains Mono a vásznon ligatúrát rajzol (`->` nyíl lesz, `>=` ≥), a leckék `ls: '0.1px'`-szel kerülték.

**Megoldás:**
- A `build_fonts.py` `strip_ligatures()` a `jetbrains-mono-latin.woff2`-ből törli a `calt`/`liga`/`clig`/`dlig` jellemzőt
  és a csak hozzájuk tartozó lookupokat (367 → 11 lookup).
- A `calt` kimenetei mind `.liga` glifák voltak (ellenőrizve), így más nem tűnik el.
- A latin-ext és a math fájlokban nincs ilyen jellemző. A Fraunces `fi`/`fl` (`liga`) marad.

**Döntés:** alapértelmezés-változás (egyértelmű hiba). Szándékos ligatúrát egyik lecke sem használ: `grep` és a kommentek
szerint csak a kerülőutak vannak meg (dk78 04-klonok `ls: '0.1px'`, 08-weblap, 12-rendezes és 13-szimulacio `NOLIG`).

**Képváltozás:** 0 a 309 leckében (lásd az ellenőrzést). Ahol ligatúrát adó jelsor volt, ott a kerülőút miatt eddig
sem lett ligatúra, és a panel szövegében sincs ilyen jelsor. A próbaoldalon (`qa-karb2.html` 1. lépés) a jelsorok most
szó szerint látszanak.

## 2. Font – hiányzó jelek: ȧ ẏ ſ ʒ, U+0307

**Megoldás:**
- **ȧ, ẏ:** egyik upstream fontban sincs előre komponálva (csak a Noto Sansban).
  - A `synth_dots()` a család saját a/y glifájából és az ė pontjából rak össze egy összetett glifát. A pont az ė-hez
    igazítva áll; a gvar fantompontokat és a HVAR-t is kezeli.
  - Bekerült: `fraunces-math` (+ dőlt), `bricolage-grotesque-math`, `jetbrains-mono-math`.
- **ſ, ʒ:** a Fraunces-hez a `stix-two-text-ext`-ből, a Bricolage-hoz és a Monóhoz a `noto-sans-ext`-ből jön.
- **U+0307:** a böngésző az a+U+0307 és y+U+0307 párt az előre komponált glifára cseréli (rendereléssel ellenőrizve).
  Más betű + U+0307 tartalékfontra esik, ezért a dokumentáció előre komponált betűt kér. A QA glifpróbája a magányos
  U+0307-et jelzi.
- A meglévő glifák rajza mind a 8 változott fájlban azonos (glifa-összevetés az alapértelmezett és a szélső
  tengelyértékeken: 0 eltérés).
- A `noto-sans-math` nem változott.
- A HEAD-szkript a régi fontokat változatlanul állítja elő.

**Döntés:** új jelek (bővítés); a meglévők nem változtak. Nagybetű (Ȧ, Ẏ) nincs benne.

## 3. Motor – szöveg

**Igény:** `L.pill`/`L.tx` sortörés és színpadra szorítás; a `max` csendben 22 px alá zsugorít; `L.lab`/`L.quote` hiányzó
kulcsnál.

**Megoldás (opt-in, v2.3):**
- `wrap: W` (sorköz: `lh`, alap 1,25·`s`). A `b` horgony: az első sor / a blokk közepe / az utolsó sor alja.
- `clamp: true | margó` – a doboz a 0–1360 × 0–1080 területen belül marad; forgatott vásznon nem hat (egyszer szól).
- Mindkettő `L.tx`-en és `L.pill`-en is működik, és `{x, y, w, h, n}`-t ad vissza.
- A több soros pill sorai egy `pg` csoportba kerülnek, így a QA nem jelzi, hogy egymást takarják.
- A `max` miatti 22 px alatti zsugorításra `console.warn` jön (szövegenként egyszer). A QA ezt eddig is ✗-ként jelezte
  („VÁSZON: … px < 22 px”), ezért a QA-ban nem ismétlődik.
- `L.has(k)`, `L.lab(k, def)`, `L.quote(k, def)`: hiányzó kulcsnál csendben a `def`-et adják.
  - Az `L.lab` és az `L.quote` eddig is egyformán viselkedett (konzolhiba + `⟨k⟩`); ez maradt, a fejléc dokumentálja.
- A régi `L.tx`-törzs változatlan (`tx1`); a `wrap`/`clamp` nélküli hívás ugyanazt az utat futja.

**Képváltozás:** 0.

## 4. Motor – `controls()` az `enter()` előtt

**Megoldás:** `Lesson.create({enterFirst: true})`, opt-in.
- A sorrend megfordítását nem vállaltam alapértelmezésnek: durva `grep` szerint kb. 40 lecke `enter()`-je hivatkozik csúszkákra.
  Fordított sorrendben ezek még nem létező csúszkát állítanának, vagy a csúszka a régi értéket mutatná.
- **Csúszka-szinkron (6d, motor-segéd):** `L.slider({…, live: () => S.x})`. A motor minden képkockán a draw után a
  csúszkát és a kiírást a `live()` értékéhez igazítja, amíg a diák nem húzza. Az `onInput`-ot nem hívja.

**Képváltozás:** 0.

## 5. Build

- **Tizedespont:** nem jelez a CC-licenc magyar nevére („Így add tovább! 4.0 Nemzetközi”), a `Creative Commons 4.0`-ra, a
  `4.0 verzió`/`változat`-ra, és a termék- és szabványnevekre (Web 2.0, Ipar 4.0, Bluetooth 5.0, Android 14.0, Python
  3.12). A valódi „3.0 m” továbbra is jelez.
- **„lezáratlan *”:** a keresés a képletek és az adatértékek visszaírása *előtt* fut, így a `` `"=B2*C2"` `` nem riaszt.
- **`\"` a képlet `"…"` szövegében:** szó szerinti idézőjel (Mx és MatText v1.4 egyformán, 2 új `mx-cases` eset).
- **„kb. kb.”, „..”:** a 4. kör már kezeli (hiba, ill. a „..” egy pontra rövidül) – nem változott.
- **Nem használt kulcs:** a 4. kör már kezeli.
- **Kétszer szereplő kulcs:**
  - Két lépés alatt továbbra is HIBA (az A rész szerint mindig jelezni kell). Az üzenet most megnevezi a két lépést, és
    a `## Közös` megoldást ajánlja.
  - Új figyelmeztetés: ugyanaz a kulcs kétszer a lesson-spec JSON egy objektumában (eddig a `json.loads` csendben
    eldobta az elsőt).
  - Új figyelmeztetés: két, csak a szóközökben eltérő `.md`-kulcs. A kis- és nagybetű eltérése szándékos lehet
    (ATHÉN/Athén, AA/Aa/aa gomb), ezért arra nem jelez.
- **`#` helyőrző:**
  - Ahol a kód a feliratot láncolt `.replace('#', …)`-szel tölti ki, a build összeveti a `#`-ek számával.
  - Regexes, `replaceAll` és saját `fill()` kitöltést nem követ; ezt a QA futásidőben nézi („! HELYŐRZŐ”).
  - Két valódi eltérést talált:
    - `matematika-9-10/06-egyenletrendszer` „pont annyi”: „pont 94 láb!” – a kód egy számot írna bele.
    - `fizika-9-10/11-felezesi-ido` „kérdés”: „400 magból … 3 T múlva?” – a kód két adatot írna bele, a felirat
      szövege rögzített.
- **Forrás-megjegyzés az adatsor előtt:** elfogadja. A két adatsor közti megjegyzés az előzőé, ha annak még nincs
  forrása, különben az alatta állóé.
  - A 6 meglévő „ELŐTT áll” figyelmeztetés eltűnt. Kettőt átnéztem kézzel (09-ovezetesseg, 03-meres): a forrás a jó
    adathoz került.
  - A `kor4-hibak` selftest elvárását ehhez igazítottam.
- **Dokumentálva** (build fejléce, README, SZERZODES):
  - a `> megjegyzés` beleszámít a szókorlátba (ezt már a 4. kör is jelezte),
  - a felirat alapértelmezett hossza 32 karakter (`DEFAULT_LABEL_MAX`),
  - `"syll": "11–12"` tartomány – **új képesség**, listában is; hibás értékre hiba,
  - a `quoteSets` és a `rhyme` `.p` tömbje.
- **Tesztek:** `karb2-adatok` (hibátlan) és `karb2-hibak` (4 hiba, 6 figyelmeztetés) a `--selftest`-ben;
  `✓ selftest: minden rendben`.
- **`.content.js`:** `build_lesson.py --all` után mind a 309 bájtra azonos (`git status` tiszta a `leckek/` alatt).
- **Build-figyelmeztetések a HEAD-hez képest:** −6 („ELŐTT áll”), +2 (a két helyőrző-eltérés).

## 6. QA

- **(a) Panel-áttűnés:** minden fotó előtt a panel véges CSS-animációi (beúszás 0,6 s, elmosás) a végükre ugranak
  (`PANEL_SETTLE_JS`). A vászon és a DOM-réteg animációit nem érinti.
- **(b) `L.qaBox(x, y, w, h, név, {inner})`:** opt-in. A QA jelzi, ha egy felirat a dobozba lóg, ha két doboz egymásra
  csúszik, vagy ha a doboz a panel alá lóg. A régi leckék nem hívják: 0 új hiba.
- **(c) Állapot:** a „! ÁLLAPOT … ugyanaz, mint a lépés alapképe” sor most megnevezi az állapotot és a lépést.
- **(d) Csúszka-szinkron:** lásd az `L.slider({live})`-t (4. pont).
- **Új figyelmeztetések** (nem rontják a kilépési kódot):
  - „! HELYŐRZŐ”: kitöltetlen `#` a vásznon. Jelsoros feliratra („! ? . * # 1”) nem szól.
  - „! MOTOR”: a motor `console.warn`-jai (`clamp` forgatva, `pillB` nélküli `b`).
- **Próbaoldal:** `tools/tests/qa-karb2.html --states --det --back`.
  - A lépésképeken 0 hiba.
  - Várt eredmények: „kicsi” állapot 2 ✗ (px), „atfedes” állapot 1 ✗ (`qaBox`), 1 „! HELYŐRZŐ”.
  - A `L.checks` ellenőrzései mind rendben: `enterFirst`, `live`, `wrap`/`clamp`-dobozok, `L.has`/`def`, konzolhiba nélkül.
- **Regresszió:** a `qa-karb1`, `qa-kor3`, `qa-kor4` próbaoldal változatlanul átmegy.

## Ellenőrzés

**Képösszevetés, HEAD ↔ új (motor + fontok)**
- Módszer:
  - 309 lecke, rögzített képkockaidővel (rAF-csere, seedelt `Math.random`).
  - Lépésenként `L.st` = 0,5 / 1,5 / settle esetén vászon-hash.
  - Settle-nél a panel képernyőképe is.
  - Minden `__qaStates`-állapot.
- **17 181 próba, ebből 170 eltérő pár (24 lecke) – mind zaj:**
  - a különbség legfeljebb 3 szintnyi (0–255 skálán), és csak a panelen jelentkezik (nav-nyilak, ill. a
    `backdrop-filter` elmosás alatti panelfelület);
  - a HEAD↔HEAD összevetés ugyanezeknél a leckéknél ugyanígy eltér (03-dns-feherje és 05-tuzpumpa ellenőrizve).
- Vásznon 0 eltérés, JS-hiba-eltérés 0.
- Az okonkénti mintavétel (> 50 kép) így nem volt szükséges: valódi (motor- vagy font-) okú eltérés nincs.
- **Érzékenységpróba:** ugyanez a mérőeszköz egy próbaoldalon kimutatja a font-változást (ligatúra eltűnik, ȧ a saját
  családjában) – az eszköz tehát lát fontkülönbséget.

**QA** (`--at 1.5,settle --back --review 3 --states --det`, 4 szálon)
- Első futás: 299/309 ✓.
- A 10 hibás leckét egyesével újrafuttattam: 5 rendben lett (terhelés okozta átmenet- és futásidő-hibák).
- 2 csak a második egyesével futtatásra lett jó: `biologia-9-10/08-ket-gen` (4. lépés, t = 1,5, áttűnés közben) és
  `kemia-9-10/11-eszter-amin` („eleje” állapot, 1 / 3 futásban). Időzítésfüggők; a teljes egyesével futtatás mindkettőnél
  ✓, és a HEAD QA-val is átmentek.
- 3 a HEAD motorral és a HEAD QA-val is ugyanígy hibás, tehát nem ebből a körből ered:
  - `matematika-5-6/09-aranyossag` és `matematika-9-10/07-fuggveny-transzformacio`: „0” pill takarja az „O” feliratot;
  - `tortenelem-5-6/08-vandorlas`: DETERMINIZMUS 0,56 %.
- **Eredmény: 306/309 ✓, 3 előzetesen is meglévő hiba.**
- Új figyelmeztetések a 309 leckében:
  - „! MOTOR” (`pillB` nélküli `b`) 8 leckében: a karbantartás 1-ben ismert 4 lecke + biologia-9-10/04, /10,
    kemia-9-10/10, tortenelem-9-10/04;
  - „! HELYŐRZŐ” 1 leckében: `digitalis-kultura-7-8/15-szojoslas` „ez a pár a #. mondatból” – jelmagyarázatnak szánt `#`,
    de a vásznon kitöltetlennek látszik; a D rész / szerző döntse el.

**md5**

| fájl | md5 |
|---|---|
| shared/lesson.js | 31774a1d5b784b06d1246ab8013125fc |
| shared/matek/mtext.js | 98b735fb4730781eb256d84e97b0051c |
| tools/build_lesson.py | 249606678bed57a67f1a42199290096d |
| tools/qa_lesson.py | b8146f2aeb28a85e01cb31f0deb80c52 |
| tools/build_fonts.py | d335ed555050f0204e241aa8d50805e1 |
| shared/fonts/jetbrains-mono-latin.woff2 | 9e12a74a6690ae8738cc4c3ef9ec57a6 |
| shared/fonts/jetbrains-mono-math.woff2 | 3a9d6014534c66572c4b3ec7a389d4bb |
| shared/fonts/fraunces-math.woff2 | c8f650dd223f09a1e5a72431f35350f7 |
| shared/fonts/fraunces-math-italic.woff2 | 67dc2f239314c829740bc2e7da47f4f9 |
| shared/fonts/bricolage-grotesque-math.woff2 | 197ab877e82c0ce6e19c26fb54571925 |
| shared/fonts/stix-two-text-ext.woff2 | 57f954810ce3f6220930eec52988e7df |
| shared/fonts/stix-two-text-ext-italic.woff2 | 14581788d03f87f47832342c8fc3356e |
| shared/fonts/noto-sans-ext.woff2 | 74f39d7e8aef516f296df1564a650fc6 |
| shared/lesson.css | a5cdc88d3b1a703c1900fc3835e38c6d |

## Kivett kerülőutak

Nincs. Az A rész leckét nem szerkeszthet. Fölöslegessé vált, a következő körben olcsón törölhető kerülőutak:
- `ls: '0.1px'` / `NOLIG`: dk78 04-klonok, 08-weblap, 12-rendezes, 13-szimulacio;
- saját sortörő (`wrapText`-szerű) függvények → `L.tx({wrap})`;
- saját csúszka-szinkron → `L.slider({live})`.

A kép a törlés után ugyanaz marad (ligatúra már nincs).

## Nyitva

- **`enterFirst` alapértelmezésként:** nem; kb. 40 lecke `enter()`-je a már létező csúszkára támaszkodik. Új leckéknek
  ajánlott.
- **Ȧ, Ẏ (nagybetű)** és **tetszőleges betű + U+0307:** nincs; igény esetén ugyanígy szintetizálható.
- **`#` helyőrző a buildben:** csak a láncolt `.replace('#', …)`-t követi; a leckénkénti `fill()`/`fillIn()` változatokat
  nem (a QA „HELYŐRZŐ” futásidőben látja).
- **Két lecke-hiba a buildből** (a szerzőknek): `matematika-9-10/06-egyenletrendszer` „pont annyi” és
  `fizika-9-10/11-felezesi-ido` „kérdés” – a helyőrző hiányzik a `.md`-ből.
- **Szinizézis-jelölés** (magyar): nincs, csak a `syll` tartomány.
- **A HEAD-ből örökölt 3 QA-hiba** (lásd fent) nem ennek a körnek a tárgya.

## Idő

Kb. 5 óra falióra, ebből kb. 2 óra a teljes képösszevetés és a QA gépideje (4 szálon).
