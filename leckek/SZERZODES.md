# Szerződés lecke-készítőknek

Ezt a fájlt + a briefedet kapod. Minden, ami egy lecke elkészítéséhez kell, itt van.
Mintalecke: `leckek/fizika-7-8/01-suruseg.{html,md}` – nézd meg, mielőtt elkezded.

## 1. Cél és mérce

12–18 éveseknek szóló, **kivetített** (16:9, világos terem) interaktív lecke egy kerettantervi
témakörhöz. Két mérce egyszerre: legyen benne **„wow”** (meglepő kép, valódi fizikai/matematikai
modell, élő interakció), és a diák **tényleg értse meg** (egy gondolat lépésenként, tévhit
kimondva és megcáfolva, a végén összefoglalás). 6–9 lépés. A számok valódiak és pontosak,
a modell legyen becsületes (ha egyszerűsítesz, a panelszöveg mondja ki).

**Ne ugorj át ok-okozati lépést.** Minden „ezért” mögött legyen ott a mechanizmus, vagy
hagyd ki az állítást. Rossz: „a jég kisebb sűrűségű, *ezért* fagynak be a tavak felülről”
(a hideg felülről jön; a sűrűség azért számít, mert a jég fent marad és szigetel – ha
lesüllyedne, a tó alulról töltődne fel jéggel). Ha egy következtetéshez a leckében nem
szereplő tudás kell, ne állítsd egy mondatban.

## 2. Fájlok

```
leckek/<tárgy>-<sáv>/NN-slug.html        kód: rajz, mozgás, geometria + lesson-spec
leckek/<tárgy>-<sáv>/NN-slug.md          MINDEN tanár által olvasott szöveg és tényadat
leckek/<tárgy>-<sáv>/NN-slug.content.js  generált (python3 tools/build_lesson.py …), commitolva
shared/lesson.js, shared/lesson.css, shared/fonts/   közös motor – NE módosítsd (csak egyeztetve)
```

Offline, dupla kattintásra működjön: csak sima `<script src>` tagek, **nincs** CDN, fetch/XHR,
ES-modul, külső kép. Képet kóddal rajzolj (canvas), adatot JS-fájlba tegyél.
A repó publikus: abszolút útvonal, név, e-mail nem kerülhet egyetlen fájlba sem.

## 3. HTML-váz

```html
<!doctype html><html lang="hu"><head><meta charset="utf-8">
<title>…</title>
<link rel="stylesheet" href="../../shared/lesson.css">
<script type="application/json" id="lesson-spec">
{ "steps": 8,
  "labels": { "jéghegy": 20, "úszik": null },                       // felirat → max. karakter (null = 32)
  "data":   { "jég sűrűsége": {"unit": "g/cm³", "min": 0.8, "max": 1.0} } }
</script></head><body>
<script src="NN-slug.content.js"></script>
<script src="../../shared/lesson.js"></script>
<script>
(function () { 'use strict';
const U = Lesson.U, F = Lesson.FONTS; let L, c;
L = Lesson.create({
  content: window.LESSON_CONTENT, home: false,
  steps: [ { settle: 6, enter(L) {}, controls(L) {} }, … ],   // cím+szöveg a .md-ből jön
  init(Lx) { L = Lx; c = L.ctx; },
  draw(Lx) { /* háttér + jelenetek áttűnéssel */ },
});
})();
</script></body></html>
```

A spec a **szerződés a .md és a kód között**: minden kulcs, amit a kód használ, benne van;
a build hibát ad hiányzó, fölösleges, túl hosszú, rossz egységű vagy tartományon kívüli
értékre. A JSON-ban nem lehet megjegyzés (a fenti `//` csak magyarázat).

## 4. Motor-API (shared/lesson.js – a fájl tetején részletesen)

- Színpad 1920×1080 logikai px, letterbox. `L.ctx` már skálázva. Vizuális terület **x 0–1360**;
  1380–1896 között a panel takar.
- Idő: `L.st` (mp a lépésbe lépés óta), `L.t`, `L.dt` (≤ 0,05), `L.step`, `L.sp` (simított
  lépésindex áttűnéshez), `L.dir` (+1/−1), `L.prog(a, b)`.
- Lépés: `settle` (mp, ennyi után nyugalmi az állapot – visszalépéskor innen indul, a QA ezt
  fotózza), `enter(L)` (állítsd vissza a szimulációt), `leave(L)`, `controls(L)`.
- Vezérlők: `L.slider({label, k, min, max, step, value, format, onInput, live})`,
  `L.button(label, fn, k)` – a `k` a .md-kulcs (review módhoz). A `controls` alapból az `enter` ELŐTT
  fut: kezdőértéket közvetlenül az adatból (`L.num`) vegyen. **Új leckében:** `Lesson.create({ enterFirst: true, … })`
  – a `controls` az `enter` UTÁN fut, így a csúszka kezdőértéke a visszaállított állapotból (`S.x`) jöhet (a régi
  leckékben nem alapértelmezés: több régi lecke `enter()`-je a már létező csúszkákra támaszkodik). Ha a csúszka mögötti
  érték magától is mozog (automatikus animáció, lejátszás), add meg a `live: () => S.x`-et: a motor minden képkockán
  a csúszkát és a kiírást ehhez igazítja (amíg a diák nem húzza; az `onInput`-ot nem hívja) – saját szinkronkód nem
  kell. A csúszka kezelője
  `{el, input, set(v, o), get()}`: `set(v)` csak a csúszkát és a kiírt értéket állítja, **nem**
  hívja az `onInput`-ot; `set(v, {fire: true})` hívja is (pl. `__qaStates`-ben: a csúszka és az
  állapot együtt mozog). `L.sliders` az aktuális lépés csúszkái (`L.sliders[k]` a kulcs szerint).
- Mutató: `L.pointer` `{x, y, down, inside}`; egy gyors (egy képkockán belüli) kattintásnál a
  `down` a `draw` előtt már újra `false` – kattintásra ezért a **`L.pointer.pressed`** (lenyomás
  volt az előző képkocka óta; `px, py`: hol), felengedésre a `released` figyeljen, vagy az
  `events` sor (`[{type: 'down'|'up', x, y, button, ts}]`); ezeket a motor a `draw` után üríti. Saját
  `pointerdown`-figyelő nem kell. A `ts` az esemény ideje ms-ban (`performance.now()`-skála) – képkockánál
  pontosabb időméréshez (reakcióidő: `ev.ts` − az inger megjelenésekor mért `performance.now()`;
  `L.now` az aktuális képkocka időbélyege ugyanezen a skálán).
- Nyugalom (`idle`): ha a jelenetben egy `L.st`-hez kötött átmenet a lépés `settle`-je **után** is fut
  (tipikusan: visszalépéskor a `settle`-től induló kamera-áttűnés), add meg:
  `Lesson.create({idle: (L) => L.st >= camEnd, …})` – a QA (`--det`, `--back`, settle-kép) addig vár.
  A kép nem változik tőle.
- Tartalom: `L.lab(k)` felirat · `L.num(k)` szám · `L.unit(k)` · `L.val(k, d?)` → „0,92 g/cm³”.
  Hiányzó kulcsra az `L.lab`, `L.quote`, `L.num`/`val`/`dat` egyformán viselkedik: kulcsonként egy konzolhiba
  („Hiányzó tartalomkulcs”, a QA ✗) és `⟨k⟩`. Nem kötelező feliratnál: `L.has(k)` (true/false, hiba nélkül), vagy
  `L.lab(k, def)` / `L.quote(k, def)` – hiányzó kulcsnál csendben a `def`.
- Szöveg a vásznon: **csak `L.tx(s, x, y, o)` / `L.pill(s, x, y, o)`** – ezekből tudja a QA és a
  review mód, hol van felirat. `o`: `s` px, `w` vastagság, `f` (`F.D` Fraunces, `F.B` Bricolage,
  `F.M` JetBrains Mono), `i` dőlt, `a` igazítás, `b` alapvonal, `c` szín, `ls` betűköz,
  `max` (szélesség, fölötte kicsinyít), `k` md-kulcs vagy kulcslista, `qa: false` (szándékos
  átfedés, pl. képletjel a dobozban). `L.pill`: `bg`, `bd`, `pad`, `r` – a doboz a szöveghez méreteződik;
  `max`-szal a kicsinyített szöveghez (a doboz szélessége legfeljebb `max` + 2·`pad`). Az `y` a doboz **közepe**;
  a `b` (`'top'`: `y` a doboz teteje, `'bottom'`: az alja, `'alphabetic'`: a szöveg alapvonala) csak
  `Lesson.create({ pillB: true, … })` mellett hat – új leckében kapcsold be (nélküle a motor figyelmen kívül
  hagyja, és egyszer `console.warn`-t ír).
  A QA forgatott feliratnál (`c.rotate` után `L.tx`) a forgatott téglalappal számol (függőleges
  tengelycímhez nem kell `qa: false`), és a pill dobozát is: ha egy pill egy másik feliratot takar,
  az átfedés.
  **Sortörés, szorítás (v2.3):** `wrap: W` – a szöveg W px széles sorokra törik (szóközön és `\n`-en; sorköz `lh`, alap
  1,25·`s`); a `b` horgony: `'alphabetic'`/`'top'` – az első sor áll `y`-on, `'middle'` – a blokk közepe, `'bottom'` – az
  utolsó sor alja. `clamp: true` (vagy margó px) – a felirat / pill doboza a 0–1360 × 0–1080 területen belül marad
  (eltolja; forgatott vásznon nem hat). Mindkettő `L.tx`-en és `L.pill`-en is; visszaad: `{x, y, w, h, n}`. Saját
  `wrapText`/`fitLabel` helyett ezt használd. Ha a `max` 22 px alá kicsinyítene, a motor `console.warn`-t ír (a QA
  ✗-ként jelzi) – adj `wrap`-et vagy több helyet.
  **Ikon, blokk, kártya a QA-nak (v2.3):** `L.qaBox(x, y, w, h, 'név', {inner: true})` – nem rajzol, csak bejelenti a
  dobozt (az aktuális transzformációval): a QA jelzi, ha egy felirat belelóg, vagy két doboz egymásra csúszik.
  `inner: true` – a dobozon teljesen belül álló felirat (a kártya saját szövege) rendben van.
- `U`: `clamp, lerp, smooth, inOut, out, outBack, rng(seed), rngh(seed), hash(x), rgba, mix, fmt(v, d)`
  (`rngh` = seed-keveréses `rng`: új kódban ezt használd, a közeli seedek – `rngh(i)` – is függetlenek; a sima
  `rng(1)`, `rng(2)`… első értéke ≈ 0, korrelált)
  (magyar szám: `fmt(-3.14159, 2)` → „−3,14”, `fmt(19300)` → „19 300”).

## 5. Tartalom (.md) – szabályok

Formátum: `leckek/README.md` „A .md formátuma”. Röviden: `# Cím`, metaadat-sor
(`tantárgy: … · évfolyam: … · témakör: …`), `## Közös`, `## N. Lépéscím` + bekezdések,
`képlet:`, `- felsorolás`, `> megjegyzés:`, `### Feliratok` és `### Adatok` (`- kulcs: érték`).

- **Minden** diák által látott szöveg a .md-ben van (panel, vászonfeliratok, gombok, csúszkák).
  Kivétel csak: tengelyszámok, képletjelek (ρ, m, V), mértékegység-jelek – ezek `qa`/review
  szerint „kódban rögzítettek”.
- Minden **tényadat**, amitől az animáció függ (sűrűség, évszám, hőmérséklet), `### Adatok`
  alatt van, és a kód onnan olvassa. Panelszövegben `{kulcs}`-csal hivatkozz rá.
- Kulcs: olvasható magyar kifejezés (`jég sűrűsége`), nem változik. Felirat ≤ 32 karakter,
  kivéve, ha a spec mást ír (`"labels": {"cím": 60}`; `null` = 32).
- Minden `.md`-kulcsot használjon a kód (vagy `{kulcs}`-ként a szöveg): a build figyelmeztet a nem használt kulcsra
  (4. kör). Generált kulcsnévnél (`'hely ' + i`) a heurisztika általában felismeri; ha mégsem, `"unusedKeys": false`
  vagy a kulcsok listája a spec-ben. Becsült adat `{kulcs}`-a elé ne írj „kb.”-t (build-hiba: „kb. kb.”); ponttal
  végződő adat után a mondatzáró pont elmarad (a build intézi); `{dátum}-án` helyett fogalmazz át.
- Panel: lépésenként **≤ 55 szó** (a `> megjegyzés:` is beleszámít), rövid mondatok, tegező, kérdező hang. Legyen benne egy
  `==kiemelés==` a lényegre. `> megjegyzés:` = tanári tipp / feladat / érdekesség.
- Magyar írásmód: tizedesvessző (3,14), valódi mínusz (−), „magyar idézőjel”, nagygondolatjel (–),
  szám és mértékegység között szóköz (10 g, 92 %), kivéve a szögfokot (15°).
- Index, kitevő, képlet a panelen: `F_fel`, `x^2`, `` `x^2 - 4x + 3 = 0` ``, `[[a/b]]` – a build alakítja
  át (táblázat: `leckek/README.md` „Képlet, tört, kitevő…”); ne írj saját megoldást. A vásznon
  ugyanezt a jelölést a `MatText.draw` szedi (`shared/matek/mtext.js`, 12. fejezet). A `#` címben is
  írható (ott Unicode lesz: `` `x^2` `` → x², kémiában `H2O` → H₂O).

## 6. Megjelenés – világos téma (kötelező)

Kivetítőn, világos teremben: **meleg papír háttér, sötét tinta**. Nincs sötét mód, nincs tiszta
fehér nagy felület (vakít), nincs halvány pasztell kulcselemen.

| szerep | szín | használat |
|---|---|---|
| papír | `#f7f1e6` → `#efe6d6` radiális + rács `rgba(28,36,64,.045)` / 40 px | háttér |
| kártya | `#fffaf1`, keret `rgba(28,36,64,.16)` | dobozok, táblázatok |
| tinta | `#1c2440` | fő szöveg, vonalak |
| halvány tinta | `#565d72` | másodlagos szöveg (≥ 22 px!) |
| cinóber | `#c8401c` | fő kiemelés, a lényeg |
| kékeszöld | `#0a6f86` | második kiemelés |
| jó / rossz | `#1d7a45` / `#b3261e` | igaz–hamis, úszik–elmerül |
| víz | kitöltés `rgba(70,150,215,.30→.50)`, vonal `#1b5a94` | |

- Szöveg a papíron ≥ 4,5 : 1 kontraszt. Tárgyak kitöltése lehet világos, de **körvonal mindig
  sötét változat** (2,5–3 px). Fehér szöveg csak telített háttéren (pill).
- Betűk: cím/kiemelt mondat Fraunces (dőlt is), felirat Bricolage, szám/egység JetBrains Mono.
  A panel CSS-ét ne írd felül (kivétel: apró `.lp-text` finomhangolás a lecke `<style>`-jában).

## 7. Elrendezés

- Vizuális terület x 0–1360, y 0–1080; hagyj ~40 px margót.
- Vászonfelirat **≥ 22 px** (kivetítés!), fő címke 26–28 px, jelenetcím 40–58 px.
- Szöveghez igazodó doboz (`L.pill`, `L.measure`), **soha fix dobozméret** – Windowson a fontok
  szélesebbek lehetnek, mint headless Linuxon. Hosszabb feliratnál adj `max`-ot.
- Felirat ne fedjen felirat; vezetővonal (szaggatott) a távoli címkéhez.

## 8. Animáció és állapot

- Az állapot a **lépésindexből és `L.st`-ből számolható** (zárt képlet: `clamp((st − t0)/d)`,
  csillapított beállás képlettel), ne képkockánkénti összegzésből. Így a QA az `L.st` beállításával
  bármely pillanatot lefotózhatja, és a visszaléptetés is jó.
- Interakció után (csúszka, gomb): jegyezd fel a kiinduló állapotot és `L.st`-t, onnan zárt
  képlettel menj a célba. `enter(L)` mindent alaphelyzetbe állít.
- Jelenetek áttűnése: `w = clamp(1 − |L.sp − i|·2)`, a jelenet a saját utolsó idejét kapja
  (lásd a mintalecke `draw`-ját). Új elem: 0,4–0,8 s beúszás; egy lépés ≤ ~8 s alatt nyugalomba ér.
- Kiemelés/elhalványítás: ami épp nem fontos, halványuljon (α ≈ 0,15–0,3), ne tűnjön el.
- **Vászonállapot:** a motor alapból csak a transzformációt állítja vissza képkockánként; a többi
  (`globalAlpha`, `lineCap`/`lineJoin`, `setLineDash`, `shadow*`, `textAlign`, `font`…) az előző
  képkocka végéről átszivárog – ez rontja a `--det` próbát, és az első képkocka másképp néz ki.
  **Új leckében kapcsold be:** `Lesson.create({ resetCtx: true, … })` → minden képkocka előtt
  alapállapot (mint egy friss vásznon; `L.resetCtx()` kézzel is hívható). Ekkor minden rajzoló
  függvény maga állítsa be, amit használ (pl. `c.lineCap = 'round'`). A meglévő leckékben azért
  nincs alapból, mert több közülük tudtán kívül a szivárgó `'round'` vonalvégre támaszkodik.

## 9. QA – kötelező, minden körben

```bash
python3 tools/build_lesson.py leckek/<…>/NN-slug.md
python3 tools/qa_lesson.py leckek/<…>/NN-slug.html --at 1.5,settle --back --review 3
```

- A kimenet lépésenként egy sor; minden `✗` sort javíts (JS-hiba, panel-túlcsordulás, panel
  alá lógó / 22 px alatti / átfedő felirat, hiányzó kulcs).
- **Nézd meg az összes képet** (`build/qa/NN-slug/`): a QA csak a szövegeket ellenőrzi, az
  alakzat–szöveg ütközést, a csúnya arányokat, az olvashatatlan színt csak te látod.
  A korai (`1.5`) képeken az animáció közbenső állapota, a `-vissza` képeken a visszalépés látszik.
- Próbáld ki az interakciókat is (szélső értékek!), pl. Playwrighttal: csúszka `fill`, gomb `click`,
  utána `__lesson.st += 5`, képernyőkép. **Minden interaktív lépésnél legalább két szélső
  állapotot fotózz, és vesd össze a kiírt számot a rajzzal** (pl. 0,99 g/cm³-es hajó pereme a
  vízszintnél legyen, ne alatta). Egy fizikai mennyiség rajza és számítása **ugyanabból a
  geometriai konstansból** dolgozzon – két, hasonló, de eltérő tartály-/skálaobjektum
  tipikus hibaforrás.
- Ellenőrizd a review módot (`review-*.png`): minden felirat lila keretes (van kulcsa).
- A QA ezeket is nézi (`!` = figyelmeztetés, nem rontja a kilépési kódot): a fontokból hiányzó
  karakter (glif – a unicode-range és a fontfájl tényleges tartalma szerint is), 300 ms-nál lassabb
  `enter()`, matekleckében tizedespont/kötőjel-mínusz a vásznon, kattintás nélkül létrehozott
  `AudioContext`. Hiba (`✗`): kattintás nélkül induló hang, gépi felolvasás (`speechSynthesis`). Kapcsolók: `--det` (determinizmus: ugyanannál az `L.st`-nél oda-vissza léptetve
  ugyanaz a kép? – ha a lecke ad `idle`-t, a nyugalomig vár), `--states`
  (`window.__qaStates = {3: [{name: 'min', set(L) {…}}]}`, a kulcs 1-alapú lépésszám – szélső
  állapotok fotója; a `set(L)` közvetlenül az exponálás előtt fut, `L.st = settle` után, így
  `S.t0 = L.st − 2` = „2 mp-cel az indítás után”; `{st: 3.2}` más időpontot, `{wait: 600}` hosszabb
  várakozást ad; a QA figyelmeztet, ha egy állapot nem változtatott a képen),
  `--poke '{…}'` (a lecke `L.poke(o)`-ja), `--data` (az adatok listája). A panel CSS-áttűnéseit (beúszás,
  elmosás) a QA minden fotó előtt a végükre ugratja. Figyelmeztetés még: „HELYŐRZŐ” (a vásznon kitöltetlen `#`
  maradt), „MOTOR” (a motor `console.warn`-ja, pl. `clamp` forgatott vásznon).
  Ha a lecke ad `L.checks()` függvényt (→ `[{name, ok, got, want}]`), minden képnél lefut.
- **Ugrópróba** (alapból fut, `--no-jump` kihagyja, `--jump-only` csak ezt futtatja): 1. → utolsó,
  utolsó → 1., véletlen ugrások (számbillentyű: áttűnés közben a **köztes jelenetek is
  rajzolódnak, az `enter()`-jük nélkül**), és betöltés közvetlenül `#N`-re. Minden jelenet `draw`-ja
  működjön akkor is, ha a lépésébe még nem léptünk be: a jelenetállapotot az `init()`-ben hozd
  létre (az `enter()` csak visszaállítsa), vagy őrizd (`if (!S) return`). Egy `draw`-ban dobott hiba
  leállítja a motor főciklusát – a lecke megfagy.

## 10. Kész, ha

- [ ] `build_lesson.py` hiba és figyelmeztetés nélkül fut; a `.content.js` friss.
- [ ] `qa_lesson.py … --back` ✓ minden lépésen; minden képet megnéztél.
- [ ] Minden diák által látott szöveg és tényadat a `.md`-ben; a tényadatok ellenőrzött,
      valós értékek (forrást a `.md` `<!-- -->` megjegyzésében adj meg, ha nem közismert).
- [ ] Világos téma a fenti palettával; ≥ 22 px feliratok; nincs fix dobozméret.
- [ ] Lépésenként ≤ 55 szó; van tévhit-lépés és összefoglaló lépés; van legalább egy valódi
      interakció (csúszka/gomb), amely a modellt mozgatja.
- [ ] Offline, dupla kattintással megy; a `shared/` változatlan (vagy a változás egyeztetett,
      visszafelé kompatibilis, és a `lesson.js` fejlécében dokumentált).
- [ ] Rövid jelentés: lépések listája, ismert gyengeségek, mennyi ideig tartott.

## 11. Történelem-kiegészítés (5–6. évfolyam)

Történelemleckénél a fenti szabályok ezekkel együtt érvényesek. **Kötelező olvasmány:**
`pilot/tortenelem-5-6/terv.md` 4. fejezet (szerkesztői elvek: főáram, monda, eredetkérdések,
háborúk, határok, anakronizmus) és a saját briefed a 3. fejezetben.

- **Mappa, fejléc:** `leckek/tortenelem-5-6/NN-slug.{html,md,content.js}`; metaadat-sor:
  `tantárgy: Történelem · évfolyam: 5–6. · témakör: N. <a kerettanterv témakörének címe>`.
- **10–12 évesek:** lépésenként **≤ 45 szó** – a spec-be írd: `"maxWords": 45`. Rövid mondatok,
  új fogalom **félkövéren**, egy mondattal megmagyarázva.
- **Három réteg, három jelölés** (minden leckében egységesen, a vásznon és a forráskártyán):
  - *forrás* (kortárs vagy későbbi írott forrás, tárgyi lelet): kékeszöld `#0a6f86` folytonos
    keret, 2,5 px;
  - *rekonstrukció* (történészek, régészek következtetése): tinta `#1c2440` **szaggatott** keret
    (8/6 px), 2,5 px;
  - *monda, hagyomány*: okker kartus – keret `#8f5a0c` (5,1 : 1 a papíron), kitöltés
    `rgba(201,150,60,.16)`, lekerekített/csigás sarok.
  A réteg neve kis feliratként (`forrás` / `rekonstrukció` / `monda`) a keret sarkában is álljon.
  Vallási szövegeknél (bibliai történetek) és élő hagyománynál a felirat `hagyomány`, ne `monda`.
  A tárgyi lelet maga `forrás`; a belőle levont következtetés (pl. egy elterjedési térkép)
  `rekonstrukció`.
- **Bélyegek:** „vázlatos” (kézi határ, vázlatos térkép), „illusztráció” (stilizált alak, jelenet),
  „becslés” (bizonytalan szám). `L.pill`, Bricolage 22 px, 600, betűköz 0,08 em, kisbetű, −3°-kal
  elforgatva, háttér `#fffaf1`, keret 2 px – „vázlatos”/„illusztráció”: halvány tinta `#565d72`,
  „becslés”: okker `#8f5a0c`. A bélyeg szövege is a `.md`-ből jön (felirat-kulcs).
- **„Honnan tudjuk?”** – minden leckében legalább egy lépés vagy forráskártya: ki írta / mi a
  lelet, mikor keletkezett, **hány évvel az esemény után**, résztvevő vagy kortárs volt-e.
- **Új adattípusok** (`leckek/README.md`, a részletek a `tools/build_lesson.py` fejlécében). Spec:
  `"data": {"Róma alapítása": {"type": "year"}, "Pest": {"type": "coord", "box": [9, 42, 30, 51]},
  "sereg": {"type": "range", "unit": "fő"}, "forradalom": {"type": "date"}}`.
  `L.val(k)` a magyar alakot adja („Kr. e. 753”, „kb. 50–70 ezer fő”); `L.dat(k)` a teljes objektumot:
  évszám `{v: −753, a: −752}` (eltelt évek: `b.a − a.a`), dátum `{ymd, a}` (`a`: tört év az
  idővonalhoz), koordináta `{lat, lon}`, tartomány `{lo, hi, v, u}`; becslésnél `est: true`
  (→ „becslés” bélyeg vagy „kb.”). Minden évszám, dátum, helyszín és létszám, amelyet a vászon
  mutat, `### Adatok` alatt legyen – ettől javítható a tanárnak az idővonal és a térkép.
- **Térképadat:** `shared/tort/map-karpat.js` (1:10m), `map-mediterran.js` (1:50m), `map-vilag.js`
  (1:110m, gömbhöz), `map-orszaghatarok.js` (mai határok – csak halvány, kikapcsolható, „mai
  határok” feliratú réteg); vetületek és dekódolás: `shared/tort/proj.js` (`TortProj.lcc`, `ortho`,
  `view`, `fit`, `trace`). Formátum, ajánlott vetület-paraméterek, példa: `shared/tort/README.md`.
  A folyók és partok mai állapotúak: `modern` jelű tározót/csatornát régi korban hagyd el, a
  szabályozás előtti vizeket „vázlatos” saját réteg mutassa. Közkincs, más térképet (atlaszlap,
  tankönyvi kép) ne vegyél át; a „Made with Natural Earth” a `.md` megjegyzésébe kerüljön.
- **Új közös modulok leckén belül:** a térképmotor, az időszalag, a forráskártya és a jelenet-metszet
  (terv.md 5. fejezet) először a referencialeckében készül, a lecke `<script>`-jében **külön,
  jól elhatárolt blokkban** (`/* ── MODUL: Térkép ── */ … /* ── MODUL VÉGE ── */`), saját
  névtérrel (pl. `const TortMap = (() => { … })();`), a blokk elején rövid API-leírással, a
  lecke-specifikus kódra való hivatkozás nélkül – hogy változtatás nélkül átemelhető legyen a
  `shared/tort/` alá. A `shared/` módosítása továbbra is csak egyeztetve.
- **Minden `.md`** végén `<!-- Vitatott / bizonytalan pontok: … -->` blokk a tanári review-hoz,
  forrásokkal (bizonytalan számnál: honnan, mennyire bizonytalan).

## 12. Matematika-kiegészítés (5–6. és 9–10. évfolyam)

Matematikaleckénél a fenti szabályok ezekkel együtt érvényesek. **Kötelező olvasmány:** a
saját sávod terve – `pilot/matematika-5-6/terv.md` (3. briefek, 4. modulok API-ja és gyártási
sor) vagy `pilot/matematika-9-10/terv.md` (3. briefek, 4. szerkesztői elvek, 5. modulok).
A *(5–6)* / *(9–10)* jelű pont csak arra a sávra vonatkozik.

- **Mappa, fejléc:** `leckek/matematika-5-6/…` ill. `leckek/matematika-9-10/…`; metaadat-sor:
  `tantárgy: Matematika · évfolyam: 5–6. · témakör: N. <a kerettanterv témakörének címe>`.
  Spec: `"math": true`; *(5–6)* `"maxWords": 45`, *(9–10)* 55 (alap). Egy képletszakasz, tört,
  hatvány 1 szónak számít, a `képlet:` sor 3-nak.
- **Jelölés a `.md`-ben (egységes, mindkét sávban):** képlet `` `…` `` között vagy `képlet:` sorban
  (`*` → ·, `-` → −, `<=` `>=` `!=` `~=` `|->` `=>` `<=>` `+-` → ≤ ≥ ≠ ≈ ↦ ⇒ ⇔ ±, `pi` → π,
  `NN ZZ QQ RR` → ℕ ℤ ℚ ℝ, `√(…)`/`gyök(…)`, a betűk – a görög kisbetűk (α, β, γ′) is – dőltek,
  `sin lg log max…`, a π és a görög nagybetűk (Δ, Σ, Ω) állók);
  kitevő `2^3`, `10^-3`, `2^(n+1)`; index `x_1`, `D_f`; tört a szövegben is `3/4` (álló), vegyes
  szám `2 1/3`, emeletes tört `[[a + b/2]]` vagy a `képlet:` sorban `(a + b) / (2a)`; halmaz
  `{1; 2; 3}`, pont `A(2; −3)`, intervallum `[a; b]`, `]a; b[` – pontosvesszővel, mert a vessző
  tizedesvessző. A build figyelmeztet: `3*4`, `5 - 3`, `3.14`, `30'`, `(3, 2)`, `cm2`, és ha sor
  `>`-vel kezdődik (az megjegyzésdoboz – egyenlőtlenség `` `x > 3` `` alakban). Szög `45°`, `30′`;
  arány `2 : 3`; százalék `25 %`; ezres tagolás 5 jegytől (`U.fmt`): 4527, de 12 000. Közelítő
  értéknél „≈”, sosem „=”.
- **Szaknyelv:** szorzás `·`, osztás `:`, negatív szám zárójelben a műveleti jel után
  (`3 − (−5)`); pont nagy dőlt betű, egyenes kis dőlt, szög görög betű; a háromszög `a, b, c`
  oldala az `A, B, C` csúccsal szemben; `ℕ` tartalmazza a 0-t; `e ∥ f`, `e ⊥ f`. *(9–10)* A
  nevezetes pontok betűi `### Feliratok` alatt legyenek (tankönyvenként eltérnek).
- **A vásznon** matematikai szöveget (tört, kitevő, index, gyök, képlet) **csak a `MatText.draw`**
  szed: `<script src="../../shared/matek/mtext.js"></script>` a `lesson.js` után;
  `MatText.draw(L, L.lab('megoldás'), x, y, {s: 34, k: 'megoldás', math: true})`. A darabokat
  `L.tx`-szel írja, kulccsal (QA, review). Unicode-kitevő (⁵) vagy kézzel rakott darabok helyett
  is ezt használd. Betűk: szám, műveleti jel JetBrains Mono (`o.f`), változó dőlt Fraunces (`o.vf`),
  magyarázó felirat Bricolage. Méret: tört részei az alap 0,8-szorosa → alap ≥ 28 px; kitevő
  0,65-szöröse → alap ≥ 34 px. A hiányzó jeleket (π, ≤, ∈…) a fontkészlet unicode-range-dzsel
  pótolja; a QA jelzi, ha valami mégis kiesik.
- **Pontos számolás:** törtekkel `MatQ` (racionális aritmetika: `MatQ(1, 2).add(MatQ(1, 3))`,
  `.str('mixed')`, `.dec()` → periódus), nem lebegőpontosan. Tizedes alakot csak kiíráskor
  kerekíts, és akkor „≈”. Kifejezés-adat (`expr`) kiértékelése: `MatText.evalExpr(L.dat(k).tree,
  {x: 2})` / `MatQ.evalExpr` – `eval` nincs.
- **Bemenet az `.md`-ben, eredmény a kódban.** A feladat adatai `### Adatok` alatt (`frac`, `point`,
  `list`, `expr`, `ratio`, `"int": true`, `"dim": "terület"`); az eredményt a kód számolja. Ha egy
  eredmény a panelen is szerepel (`{összeg}`), az is adat, és a kód ellenőrzi:
  `MatText.check(L, 'összeg', várt)` – eltérésnél hibasáv, a QA elkapja.
- **A rajz maga a bizonyíték.** Minden kiírt mért érték a rajzolt geometriából vagy a lefuttatott
  szimulációból számolódik, ugyanazzal a konstanssal; a kerekítés egy közös függvényen megy át
  (`U.fmt`, ≤ 2 tizedes, szög 1). Szándékosan nem méretarányos ábra „vázlat” bélyeget kap.
  *(9–10)* Ami csak mér, „mérés” bélyeget kap; a bizonyító lépés „bizonyítás” (cinóber keret),
  a végén `∎`; a panel kimondja, ha egy állítást a lecke nem bizonyít.
- **A tévhitet ellenpélda cáfolja a vásznon** (1/2 + 1/3 ≠ 2/5: a 2/5 szalagja rövidebb az 1/2-énél).
  *(5–6)* Legyen egy „Tippelj előbb!” pillanat.
- **Szerepek színekkel:** adott elem tinta; vizsgált elem és eredmény cinóber (eredmény 3,5 px);
  második elem kékeszöld; segédvonal halvány tinta 2 px. Halmazok A cinóber, B kékeszöld, C okker
  `#8f5a0c`, kitöltés α 0,16–0,24, a kiemelt rész sraffozva is. Előjel: pozitív cinóber, negatív
  kékeszöld. Grafikon: tengely tinta 2,5 px nyíllal, rács `rgba(28,36,64,.08)`, fő görbe 4 px
  cinóber, a görbe vágva és szakadásnál megszakítva; nyílt végpont üres, zárt teli karika.
  Rajzlap: 40 px-es rács; egységnégyzetnél az egység 40 px többszöröse, erősebb rács.
- **Húzható elem:** látható fogantyú ≥ 12 px, találati sugár ≥ 28 px, húzás közben élő érték;
  egészre/rácsra ugrik, ahol a tananyag kéri; pályán marad; elfajuló helyzetben halványul, és
  `.md`-felirat jelzi. Billentyűvel/csúszkával is elérhető. Az `enter(L)` visszaállítja. A szélső
  helyzeteket a QA-val fotózd: `window.__qaStates` + `--states`.
- **Véletlen:** csak `U.rngh(seed)` / `U.rng(seed)` (ill. a `MatRand`) – egymás utáni seedekhez (`seed + i`) az
  `U.rngh`; az n-edik kísérlet a seedből és n-ből
  számolható; a kiírt gyakoriság a kirajzolt kísérletekből jön; 10 000 kísérletet ne
  képkockánként szimulálj. QA: `--det`.
- **Kitalált és valós adat:** kitalált példa `<!-- kitalált példa -->` (*(9–10)* a vásznon
  „kitalált adat” bélyeg); valós adat forrással és dátummal a megjegyzésben.
- **Modulok:** a `shared/matek/mtext.js` kész. A többi `Mat…` modul (`MatLine`, `MatPlot`,
  `MatGeo`, `MatFrac`, `MatRand`, `MatVenn`, `MatFv`, `MatSzerk`…) a 16. fejezet szerint, a terv
  4./5. fejezetének API-jával. A 9–10 terv `MatKeplet` modulja nem készül külön: az a `MatText.draw`.
- **Minden `.md`** végén *(5–6)* `<!-- Tanári megjegyzések: … -->` (kitalált számok,
  egyszerűsítések, tankönyvi jelöléseltérés), *(9–10)* `<!-- Matematikai ellenőrzés: … -->`
  (számpéldák, tételek, mivel ellenőrizted, dátum).

## 13. Kémia-kiegészítés (7–8. évfolyam)

**Kötelező olvasmány:** `pilot/kemia-7-8/terv.md` 5. fejezet (szerkesztői elvek) és a saját
briefed (3. fejezet).

- **Mappa, fejléc:** `leckek/kemia-7-8/…`; `tantárgy: Kémia · évfolyam: 7–8. · témakör: N. …`.
  Spec: `"chem": true`.
- **Képlet a `.md`-ben:** ASCII-ként (`H2O`, `Ca(OH)2`, `Na^+`, `SO4^2-`, `->`) vagy Unicode-dal
  (`H₂O`, `Na⁺`, `→`); a build a panelre `<sub>`/`<sup>`-t, a feliratba Unicode-ot tesz, és minden
  átalakítást `info:` sorban kiír – nézd át (vitamin- vagy útjelzés-szerű szavakat, pl. `B12`,
  nem alakít át; egyedi esetben `\` elé). Adat: `formula` (`{"atoms": …, "charge": …}`) és
  `equation` (a build ellenőrzi az atom- és töltésmérleget). Mol, ⇌, állapotjel nincs.
- **A vásznon:** a Unicode-alak (`H₂O`, `Na⁺`) `L.tx`-szel is helyesen jelenik meg (a fontkészlet
  lefedi); egyenlethez és nagy képlethez `MatText.draw(L, L.lab('reakció'), x, y, {chem: true,
  s: 34})` – valódi index, a QA-nak egy kulccsal. A `KemTx`, ha kell, erre épüljön.
- **Szóegyenlet először** („metán + oxigén → szén-dioxid + víz”), a képletes egyenlet kiegészítő.
- **Három szint:** makro (természetes színek), részecske (csak nagyítóban/részecskeablakban,
  tintakeret, „nagyítás · szemléltetés” felirat a `.md`-ből), jel (JetBrains Mono).
- **Magyar nevek** (AkH., nevezéktan): szén-dioxid, nátrium-klorid; nátriumion, kloridion;
  Na⁺-ion. Ionvegyületnél nincs „molekula”. Antropomorf szó („szeretne”) nincs.
- **Atomszínek** a `KemMol.EL` szerint (H fehér, C fekete, O piros, N kék, Cl zöld, S sárga,
  Na lila), sötét körvonallal; kiemelés gyűrű/fényudvar (cinóber), nem kitöltés.
- **A modell becsületessége:** a részecskerajz mérete, távolsága, sebessége nem arányos – ahol
  félrevezethet, a panel kimondja; a Bohr-modell „modell”.
- **Biztonság (kötelező; részletek: terv 5. fejezet):** veszélyes kísérlet soha nem recept
  (nincs mennyiség, lépéssor, látványos robbanás), „NE PRÓBÁLD KI” (keret `#b3261e`) vagy
  „tanári bemutató” bélyeggel, a veszély okát mutatja. Otthon csak konyhai anyag, azzal is:
  nem kóstoljuk, nem szagoljuk, szemvédelem. A helyes cselekvést írjuk (fedő, szellőztetés, 112).
  GHS-jel csak valósághű. Biztonsági szám (gyulladási hőmérséklet, határérték) forrással.
- **Részecskeszimuláció:** determinisztikus visszajátszás (`S.at(L.st, events)`), az események
  időbélyeggel naplózva, az `enter(L)` üríti; nem `L.dt`-vel léptetve. QA: `--det`.
- **Minden `.md`** végén `<!-- Modell-egyszerűsítések és források: … -->`.

## 14. Biológia-kiegészítés (7–8. évfolyam)

**Kötelező olvasmány:** `pilot/biologia-7-8/terv.md` – a saját briefed (3.), a modulok (4.) és a
teljes kiegészítés-szöveg (7. fejezet: emberi test, szaporodás, egészség, evolúció, emberi
sokféleség – ezek a szerkesztői elvek kötelezők).

- **Mappa, fejléc:** `leckek/biologia-7-8/…`; `tantárgy: Biológia · évfolyam: 7–8. · témakör: N. …`.
  ≤ 55 szó; új fogalom félkövéren, egy mondattal.
- **„Honnan tudjuk?”** lépés vagy kártya minden leckében; elavult tankönyvi számnál az újabb, az
  eltérést kimondva.
- **Emberi test:** stilizált, nemileg semleges, nem szexualizált alak; több testalkat, egyik sem
  „ideális”; semleges bőrtónus; nincs vér, sérülés, ijesztgetés. Szaporodás csak a kerettanterv
  szintjén, sematikus metszetrajzzal.
- **Szervrendszer-színkód** (egyszerre ≤ 3 rendszer színes): oxigéndús vér `#c0392b`,
  oxigénszegény vér `#7b2440` (**soha nem kék**), levegő/O₂ `#0a6f86` (CO₂ `#565d72`), tápanyag
  `#8f5a0c`, kiválasztás `#6b6a12`, ideg `#2a4d9b`, hormon `#7b4fa0`, csont `#ece1c9`/`#6b5a3e`,
  izom `#e3a593`/`#8c3b2a`, szaporodás `#f6d9c6`/`#8c4a32` (BioBody v1.1 `szaporodás` réteg).
- **Egészség, elsősegély:** minden egészségügyi szám forrással; nincs egyéni tanács, márka. Az
  elsősegély az ERC/MRT aktuális ajánlása szerint, a számok és a lépések sorrendje `### Adatok`
  alatt; spec `"review": ["elsősegély"]` → a build kéri a `<!-- Szakmai ellenőrzés: <szerep>,
  <dátum>, <ajánlás verziója> -->` blokkot (név nélkül). 112; az utolsó lépés gyakorlati képzésre bíztat.
- **Evolúció, sokféleség:** tudományos keretben, elágazó bokor (nincs „majomtól emberig” sor),
  célelvű szavak nélkül; egy emberi faj, folytonos változatosság, nincs tipológiai ábra.
- **Számok:** mikro `µ` (nem `u`; a build az `um`-ot átírja); nagy szám szóval (`480 millió`);
  **billió = 10¹²** – angol forrásból kétszer ellenőrizd; élettani adat tartománnyal és kire
  vonatkozik: `60–100/perc` (`range`), ütem `70/perc`; `"dim": "térfogat"` stb., ha az egység
  változhat (a `range` típus is fogad `dim`-et: `60–90 µm` → `blo`, `bhi`, `base` méterben).
- **Szimulációk** (populáció, öröklődés, járvány): csak `U.rng(seed)`; az `enter()`-ben vagy az
  interakció után előre lefut (≤ 200 ms – a QA 300 ms fölött szól), a rajz az `L.st` szerinti
  pillanatot mutatja; „Újra” új seedet ad, a QA az alapseeddel fotóz (`--det`). A panel kimondja,
  ha az eredmény a véletlentől függ, és ha a modell didaktikus.
- **Képek csak saját rajzból** (canvas); állatkísérlet, boncolás nincs.

## 15. Földrajz-kiegészítés (9–10. évfolyam)

**Kötelező olvasmány:** `pilot/foldrajz-9-10/terv.md` 4. fejezet (modulok, adatfájlok), a saját
briefed (3.) és a teljes kiegészítés-szöveg (7. fejezet – a 7. „Határok, nevek” és a 8. „Érzékeny
témák” pont kötelező). A Történelem-kiegészítésből érvényes: bélyegstílus, térképadat, „mai
határok” réteg.

- **Mappa, fejléc:** `leckek/foldrajz-9-10/…`; `tantárgy: Földrajz · évfolyam: 9–10. · témakör: N. …`.
  Spec: `"sources": true`. A kerettanterv fogalma első előfordulásakor félkövér; topográfiai
  név a kerettanterv írásmódjával.
- **Négyféle adat:** *mért* (forrássorral), *becslés* („kb.” / „becslés” bélyeg), *előrejelzés*
  (szaggatott vonal 8/6 px vagy sáv, „előrejelzés” bélyeg kékeszöld kerettel, forrás + kiadás +
  változat), *modell* („modell” bélyeg halvány tinta; a panel kimondja, mit hagy el). Kézi
  áramlás, partvonal: „vázlatos”.
- **Az adat éve a `.md`-ben:** `- világ népessége: 8,2 milliárd fő (2025, frissítendő)`,
  `(2050, előrejelzés)`, `(modell)` → `L.dat(k).yr / .upd / .proj / .model`; a kód ebből
  rajzolja a bélyeget és a forrássor évét. `python3 tools/build_lesson.py --stale` listázza a
  2 évnél régebbi „frissítendő” adatokat.
- **Forrás a `.md`-ben:** minden adat mellé `<!-- forrás: <hivatkozás>, lekérdezve: ÉÉÉÉ-HH-NN,
  licenc -->` ugyanabban vagy a következő sorban (az adatsor **után**, nem előtte), vagy a szakasz elején
  egyszer `<!-- forrás (az alábbiakra): … -->` (csak ez vonatkozik az alatta álló adatokra); a build szól, ha
  hiányzik, és ha egy forrás-megjegyzés az adatsor elé került (`leckek/README.md`). A vásznon minden diagram és tematikus
  térkép alatt forrássor („Forrás: <intézmény, adatkészlet>, <év>”, Bricolage 22 px, egy
  `forrás …` felirat-kulcsból).
- **Nagy adat** a `shared/foldrajz/<id>.js` alatt (`tools/build_geodata.py`, fejlécben forrás,
  licenc, verzió); a `.md` `dataset` típusú adattal hivatkozik rá (`- korfa: ENSZ WPP 2024`, spec
  `{"type": "dataset", "id": "korfa-wpp2024"}` – a szöveg a forrássor rövid neve; a build
  ellenőrzi, hogy a fájl létezik, és a benne írt évszám a fájl fejlécének verziójában is szerepel). Amit a
  panel kimond vagy a vászon kiemel, az `### Adatok` alatt is szerepel. Havi sorozat: `list`
  (`"len": 12`); időzóna: `utc`; mély idő: `ago`; koordináta: `coord`.
- **Lépték és vetület:** keresztmetszetnél „függőleges torzítás N×” bélyeg, és legalább egyszer
  méretarányos nézet. Globális folyamat gömbön (`TortProj.ortho`) vagy egyenlő területű
  vetületen (`TortProj.equalEarth`); Mercatoron területet nem hasonlítunk. Log. tengelyen
  „log. skála” felirat.
- **Színek:** szekvenciális papír → cinóber / kékeszöld, 4–6 osztály; divergens kékeszöld ↔ papír
  ↔ cinóber értelmes középponttal; „nincs adat” halvány sraffozás; ország nem kap „jó” zöld /
  „rossz” piros színt; meleg/hideg áramlás cinóber / `#1b5a94`.
- **Érzékeny témák semlegesen, adattal** (migráció ENSZ/UNHCR-fogalmakkal, fejlettség
  mutatókkal, éghajlatváltozás az IPCC AR6 konszenzusa szerint, pénzügyben nincs márka/ajánlás,
  katasztrófa tisztelettel) – a terv 7. fejezet 8. pontja szerint.
- **Licenc:** közkincs vagy nyílt (CC BY, ODC-BY, CC BY 3.0 IGO), nevezéssel a `.md`-ben és a
  forrássorban; más csak jóváhagyással. Kép, atlaszlap, műholdfelvétel nem kerül be.
- **QA:** modellnél mindkét szélső beállítás (`--states`) és kézi ellenőrző számolás; gömbnél a
  hátoldal is; időcsúszkánál az első és az utolsó adatév; `--data` kiírja az adatok évét és jelölőit.
- **Karbantartás 2 (2026-12-09):** a FoldChart, FoldSection, FoldClimate (és a 7–8-as FoldRelief, FoldBudget)
  v1.1 – md5 és új opciók: 26. fejezet, „Karbantartás 2”.

## 16. Közös modulok és párhuzamos gyártás

- **Kész közös fájlok** (betöltés sima `<script>`-tel, a `lesson.js` után): `shared/matek/mtext.js`
  (`MatText`, `MatQ`), `shared/tort/proj.js` + térképadatok, `shared/foldrajz/*.js` adatkészletek.
  Ezeket a leckeügynök **nem módosítja**; hiba vagy hiány esetén a jelentésében jelzi
  (fájl, függvény, mi kellene, miért).
- **Új tantárgyi modul** (pl. `MatLine`, `KemMol`, `Reszecske`, `BioTest`, `FoldSection`) először a
  terv szerinti **referencialeckében** készül, a lecke `<script>`-jében külön blokkban:
  `/* ── MODUL: Számegyenes (MatLine) · forrás: matematika-5-6/03-…, 2026-11-23 ── */ … /* ── MODUL VÉGE ── */`,
  saját névtérrel (`const MatLine = (() => { … })();`), a blokk elején API-leírással, a
  lecke-specifikus kódra való hivatkozás nélkül.
- **Átvétel:** a többi lecke a blokkot **bájtra azonosan** másolja az eddigi legfrissebb leckéből
  (ellenőrzés: `diff` a két blokk között). Ha bővíteni kell, csak visszafelé kompatibilisen, a
  fejlécben jelezve, és a jelentésben kiemelve – a koordinátor viszi vissza a referenciába, majd
  (több átvétel után) a `shared/` alá. Párhuzamos változatot ne írj.
- **Párhuzamos munkában** a leckeügynök csak a saját leckéjének fájljait írja
  (`leckek/<tárgy>-<sáv>/NN-slug.{md,html,content.js}`); a `shared/` és a `tools/` alá nem ír,
  a `build_index.py`-t nem futtatja. Build **csak a saját leckére**:
  `python3 tools/build_lesson.py leckek/<…>/NN-slug.md` – a `--all` más, épp készülő leckék
  fájljait is újraírná. QA a saját `--out` mappába (vagy az alapértelmezett `build/qa/<lecke>/`-ba).
- **Build- vagy QA-igény** (új adattípus, jelölés, QA-ellenőrzés) a jelentésbe kerül, nem a
  `tools/`-ba; addig a lecke a meglévő típusokkal és egy `<!-- -->` megjegyzéssel old meg mindent.
- **Karbantartási kör** (pl. `pilot/KARBANTARTAS-1.md`, `pilot/karbantartas-2/`): a modul új verziót kap (fejléc:
  `· v<…> · karbantartás <dátum>`, a leírás végén rövid változásnapló), és szkript cseréli **minden** használó
  leckében – utána minden másolat bájtra azonos, bármelyik leckéből átvehető. Új képesség = új opció (a régi hívás
  ugyanazt a képet adja); alapértelmezést csak egyértelmű hibánál változtat, és akkor minden érintett képet
  megnéz. A digitális kultúra moduljainak aktuális md5-je: 28. fejezet, „Karbantartás 2”.
- **Karbantartás 2 – TtTipp és TortCards (2026-12-09):** minden használó lecke ugyanazt a változatot másolja, bármelyik
  leckéből átvehető; új lecke ezt veszi át (a fejezetek régi `fa839199` / `2c411077` md5-je helyett): **TtTipp v1.1**
  `304da404` (118 lecke), **TortCards v1.1** `029721b3` (70 lecke; a `tortenelem-5-6/18-gozgep` más API-jú
  `c2a85a56` változata nem változott, és továbbra sem vehető át). A teljes API a blokkok elején; részletek:
  `pilot/karbantartas-2/B1.md`.
  - TtTipp, javítások (alapértelmezés): a `tipHide` után a tippsor nem marad végleg rejtett – a lecke később
    megjelenített saját gombja (`b.style.display = ''`) a sort is visszahozza, a `parentNode.style.display`-kerülőút
    nem kell; a `tipHead` `q2` sorának `#`-jelei is kitöltődnek (a `qv` maradéka vagy `qv2`).
  - TtTipp, új opciók: `Tip(keys, ok, {veil0, vals, click})` – elmosás az 1. bekezdéstől, a válaszfeliratok `#`-jelei,
    kattintható vásznas válaszsor; `tipGroup(P1, P2)` – egy lépés több tippje (a panel addig elmosva, amíg mind meg
    nincs válaszolva); `panelVeil(on, from)`; `tipControls(P, {row, cap, compact, gate})` – új gombsor, kis
    felirat a sor fölött, kisebb gombok (3 tipp + 1 saját gomb elfér), a lépés többi vezérlője rejtve a tippig;
    `tipFeedback(P, …, 'auto', …, {k})` – a válaszsor után, ha nem fér, alá (nem ütközik a 3. gombbal), saját
    felirat-kulcs, `ok: null` (vélemény-tipp: csak `k`-val rajzol); `stamp(kind, x, y, {a, k, qa})` – a visszaadott
    doboz a régi (forgatott keretbeli, láncoláshoz), `.stage` a színpadi befoglaló doboz és a 4 sarok; `qa: true`
    a QA-átfedésvizsgálatba veszi; az alfa abszolút (`ga() · a`).
  - TortCards, javítás (alapértelmezés): a zóna keretén túllógó zónacím a belső szélességre kicsinyít (≥ 22 px; a
    meglévő leckékben ilyen nincs).
  - TortCards, új opciók: `wrap: 'auto'` – a tálca vagy a saját zónája keretén 8 px-nél többel túllógó kártya 2–3
    sorba tör (ha így sem fér: kicsinyít, ≥ 22 px; a tálca legyen elég magas, pl. `tray.h: 'auto'`), `wrap: px` –
    legnagyobb kártyaszélesség, kézi sortörés `\n`; alap: `false` (a v1.0 képe); `title: {s, y, x, f, w, c, max,
    wrap}` és zónánként `tt` – a zónacím helye/mérete, `wrap: true` két sorba tör; `head: 'auto'` – a fejléc a címből;
    `tray.pack: true` – a tálca maradéka átrendeződik (nincs lyuk); `tray.h: 'auto'`, `g.tray`.
- **Karbantartás 2 – történelmi modulok (2026-12-09):** minden használó lecke (történelem, földrajz, magyar,
  biológia, digitális kultúra) ugyanazt a változatot másolja, bármelyik leckéből átvehető – új lecke ezeket veszi át
  (a fejezetenkénti „Modulok – átvétel” sorok régi md5-jei helyett): **TortMap v1.3** `eae9eab8` (67 lecke),
  **TortTimeline v1.1** `b69f9ccd` (81), **TortSource v1.1** `a1c5bb55` (88). Részletek: `pilot/karbantartas-2/B2.md`.
  - TortMap: `map.frame(v, [x, y, w, h])` – kis (kártyán vágott) térképnél a lon/lat-doboz a téglalapból (a
    `frameIn`/`mapIn`-féle `map.vb`-újraszámolás helyett); `TortMap.fit(proj, pontok | gyűrűk, R, pad)` – a pontok
    vetített befoglalójára illeszt (kúpvetületen a lon/lat-doboz túl nagy); Equal Earth: a perem mögé eső nézetnél a
    doboz a teljes Föld, a partvonal és a `map.line` a varraton (lon0 ± 180°) megszakad (eddig vízszintes vonal futott
    át a képen – saját `seamSplit` nem kell); `line`/`region` `dense: fok` (hosszú él a vetületen ívben),
    `TortMap.densify`; `labels(…).dropped` (a kimaradt címkék id-je), `must: true` címkénél `console.error`, ha nem
    fér el; `create({seam: true})` – a rétegek határán (pl. a map-europa szélén) nincs halvány varrat a szárazföldön
    (új leckében ajánlott).
  - TortTimeline: a szövegek (felirat, korszaknév, kártyacím, dátum, `hint`, `mini` `cap`/`ends`) sima stringként is
    megadhatók (`{s, k: null}` helyett), `{k}` alakban a `L.lab(k)`-ból jönnek; `draw`/`cards`/`drawPins`/`mini`
    `abs: true` – abszolút alfa (az `al(1); …({a: GA * A})` kerülőút helyett); kártya `side: -1 | 1` (a jel bal vagy
    jobb oldalán); `tl.cards(items, {auto: true, rows, gap, pitch})` – automatikus sorkiosztás, a kártyák és a
    vezetővonalak nem fedik egymást; a `cards` a helyeket visszaadja (`[{x, y, w, h, row, xe}]`).
  - TortSource: a kártyasorba nem férő szó kötőjellel törik (lehetőleg szótaghatáron, különben betűhatáron; a
    margóba épp belógó szó egyben marad; a lecke saját `S.wrap`-hívása csak `slack`-kel tör); a cím 22 px alá
    kicsinyítés helyett sorokba törik; a tört évszám (pl. 1348,46) lefelé kerekítve jelenik meg; Kr. e. esemény
    mellett a lejegyzés dátuma „Kr. u.” jelölést kap; `compact: true` (kisebb kártya), `S.cardSize(q)`; bélyeg saját
    felirattal/színnel (`stamp({s, k, c}, …)`, pl. piros „vitatott”); `ev.stampDy` (a bélyeg függőleges eltolása).

## 17. Természettudomány-kiegészítés (5–6. évfolyam)

**Kötelező olvasmány:** `pilot/termeszettudomany-5-6/terv.md` – a saját briefed (3. fejezet), a
modulok és a forrásleckék (4. fejezet). Ahol a lecke más sorozat modulját vagy témáját használja, ott
annak a tantárgyi fejezete is érvényes (pl. a 13. Kémia biztonsági pontja, a 14. Biológia emberi
test pontja, a 15. Földrajz forrássora) – ez a fejezet csak a 10–12 évesekre vonatkozó eltéréseket
és kiegészítéseket adja.

- **Mappa, fejléc:** `leckek/termeszettudomany-5-6/NN-slug.{html,md,content.js}`; metaadat-sor:
  `tantárgy: Természettudomány · évfolyam: 5–6. · témakör: N. <a kerettanterv témakörének címe>`.
  Spec: `"maxWords": 45`; ha a lecke valódi mért adatot mutat diagramon vagy térképen:
  `"sources": true`; a 02-es leckében `"review": ["tűzvédelem"]`, a 13-asban `"review": ["egészség"]`.
- **Nyelv 10–12 éveseknek.** Rövid mondatok (legfeljebb kb. 15 szó), tegező, kérdező hang. Lépésenként
  egy új fogalom, **félkövéren**, egy egyszerű mondattal megmagyarázva. Csak a kerettanterv
  fogalomlistájának szintjén: ami ott nincs (pl. elektron, fotoszintézis, szublimáció, LAI), az
  legfeljebb a `> megjegyzés:`-ben kerül elő, „ezt majd 7–8. osztályban tanulod” formában. Nagy
  számot hasonlattal is adj („kb. 230 kg – mint három felnőtt”). A hasonlat is tényadat, ezért a kód
  számolja ki, vagy az `### Adatok` alatt szerepel. Latin fajnév csak a `.md` megjegyzésében. Idegen szó
  helyett a magyar („ásványi anyag”, nem „minerál”).
- **„Tippelj!” → kísérlet → magyarázat.** Minden leckében legalább egy jóslat a kísérlet előtt:
  2–4 `L.button` a `.md` `tipp …` kulcsaival (a felirat-kulcsok vége `… tipp`, `… gomb`). A
  választásig a megoldás nem látszik; utána a vásznon „a te tipped” jel (cinóber keret) és a helyes
  válasz. Ha rossz volt a tipp, nem jár érte szidás, a panel így folytatja: „Sokan gondolják így – nézzük meg!”.
  Az állapot a lépés `enter(L)`-jében törlődik. QA: `__qaStates` `tipp-jó` és `tipp-rossz` állapottal.
- **Kísérlet-bélyegek** (a KemGHS bélyegstílusával, a szöveg a `.md`-ből): „otthon is kipróbálhatod”
  (kékeszöld keret) – csak veszélytelen, konyhai anyaggal; „felnőttel együtt” (okker `#8f5a0c`) –
  forró víz, kés, üveg, vízpart; „tanári bemutató” – tűz, sav, áram; „NE PRÓBÁLD KI” (`#b3261e`) –
  amit a lecke csak a veszély megértéséért mutat. Minden valódi kísérlet rajzán legyen pontosan egy
  bélyeg.
- **Biztonsági elv.** Veszélyes kísérletet a lecke soha nem mutat követendőként: nincs
  mennyiség, lépéssor, látványos robbanás vagy lángolás. A veszély okát mutatja meg (pl. a vízcsepp
  gőzzé robban a forró olajban), és a helyes cselekvést írja le (fedő, gázcsap, 112, szellőztetés,
  kimenni). Kötelező mondatok, ahol a téma előkerül: a konnektorral (230 V) nem kísérletezünk; a
  Napba soha nem nézünk (szemüveggel, távcsővel, telefonnal sem); kis erős mágnes nem kerül a
  szánkba; villámláskor nem állunk fa alá, és kijövünk a vízből; a jégre és a vízpartra csak felnőttel;
  a gombát és a bogyót nem kóstoljuk meg; vegyszert nem szagolunk és nem kóstolunk. A tűz ábrázolása
  jelzésszerű: nincs égő ember, sérült, áldozat; a füst stilizált. Segélyhívó: 112.
- **Élőlények ábrázolása.** Saját, stilizált rajz (`TtIkon`), felismerhető hazai fajok a hivatalos
  magyar nevükkel (az `.md`-ben). Nincs emberi arc, ruha, mosoly, rajzfilmszem, és nincs antropomorf
  szó („a róka gonosz”, „a növény szeretne”, „a hóvirág bátor”): a „siet” vagy „keres” szót csak
  idézőjelben vagy magyarázattal használjuk (a hóvirág „siet” = korán virágzik, amíg fény jut le). A
  ragadozás jelzésszerű: a zsákmány halványul vagy eltűnik, nincs vér, tetem, szenvedés. A pusztuló
  halak halványulnak. Az arányok nem méretarányosak – ha félrevezető lehet, „nem méretarányos”
  bélyeg. A „kártevő”, „gyom” szó mellett egyszer elhangzik: „az ember szempontjából”. Védett fajnál
  a „ne szedd le / ne zavard” üzenet indoklással szerepel, nem tiltásként. Élő állattal végzett
  kísérletet a lecke nem mutat. Ha a kerettanterv megfigyelést javasol (giliszta, csiga), a megjegyzés
  kíméletes, rövid megfigyelést és visszaengedést kér.
- **Az ember ábrázolása.** A Biológia-kiegészítés (14.) emberi test pontja érvényes (semleges
  `BioBody`, több alkat, egyik sem „ideális”, semleges bőrtónus, szervrendszer-színkód). A
  10–12 évesekre vonatkozó kiegészítések: nincs testsúly-, BMI-, kalória- vagy „ideális” méretcél, és
  ételt sem minősítünk „rossz”-nak. Az étrendet a hivatalos ajánlás arányaival mutatjuk, pontozás
  nélkül. Kamaszkorról csak a növekedési ugrás és az, hogy „mindenkinél máskor kezdődik”. Nemi jelleg
  nem jelenik meg, a lelki változásokról egy semleges, támogató mondat szól. Egyéni tanácsot a lecke nem
  ad („ha valami aggaszt, kérdezd meg az orvost, a védőnőt vagy a szüleidet”). Egészségügyi szám
  csak forrással és tartománnyal, megnevezve, kire vonatkozik (10–12 évesek, felnőttek).
- **A modell becsületessége.** Minden egyszerűsített szimuláció (növekedés, erózió, szukcesszió,
  eutrofizáció, füst, futás, energiafalu, homokasztal) „modell” bélyeget kap, és a panel egy
  mondatban kimondja, mit hagy el. A kitalált helyszín és adat (Tóvölgy, a kitalált nap, a falu)
  `<!-- kitalált példa -->` és a vásznon „kitalált” bélyeg. A részecskék csak a nagyítóban
  („nagyítás · szemléltetés”, Kémia-kiegészítés) jelennek meg.
- **Adatok, források.** A valódi adat forrással, évvel, és ahol kell, „frissítendő” jelöléssel
  szerepel (a Földrajz-kiegészítés szerint; a forrássor a vásznon diagramnál és tematikus térképnél
  kötelező). Ugyanaz a tény a sorozatokban ugyanaz a szám: ha egy másik lecke már tartalmazza (pl. a
  tengelyferdeség, Budapest éghajlati adatai, a Föld kora, a papucsállatka mérete), vedd át onnan, és
  a megjegyzésben nevezd meg a leckét. A kerekítést a panel jelzi („kb.”).
- **Kapcsolódás más sorozatokhoz.** Ahol a téma 7–10. osztályos változata már elkészült (a terv.md
  1. fejezetének táblázata), ott ne ismételd a részleteit. A `> megjegyzés:` egy mondatban nevezze
  meg a folytatást („7. osztályban a fizikában…”).
- **Kulcsnevek** (a Feliratok és az Adatok közös névtérben vannak): az adatkulcs egy főnévi
  kifejezés a mennyiséggel („jég sűrűsége”, „Budapest hőmérséklete”); a felirat-kulcs végén a szerepe
  áll („… cím”, „… gomb”, „… csúszka”, „… tipp”, „… bélyeg”, „… felirat”). Kettőspont nem lehet a
  kulcsban.
- **Modulok:** a `TtIkon` (referencia: `10-erdo`) és a `TtMuszer` (referencia: `03-meres`) a
  16. fejezet szerint, a terv 4.2 pontjának API-jával. A blokkhatár egységesen
  `/* ── MODUL: <név> (<Névtér>) · forrás: termeszettudomany-5-6/NN-slug, <dátum> ── */` …
  `/* ── MODUL VÉGE: <név> ── */`. A többi modult (4.1 táblázat) bájtra azonosan vedd át. A SKY
  („ÉGBOLT-MODUL”) blokkot a saját, nem szabványos jelölőivel együtt másold.
- **Minden `.md`** végén `<!-- Tanári megjegyzések és források: … -->` blokk: kitalált példák,
  modell-egyszerűsítések, bizonytalan számok (honnan, mennyire bizonytalan), a tankönyvektől eltérő
  jelölés vagy beosztás (pl. a földrészek száma, a magassági színek határai). A 02-es és a 13-as
  leckében ezen felül `<!-- Szakmai ellenőrzés: <szerep>, <dátum>, <ajánlás verziója> -->` (név nélkül).

## 18. Magyar nyelv és irodalom-kiegészítés (5–6. évfolyam)

Magyarleckénél a fenti szabályok ezekkel együtt érvényesek. **Kötelező olvasmány:**
`pilot/magyar-5-6/terv.md` – a saját briefed (3. fejezet) és a modulok API-vázlata (4. fejezet). A
build-jelölések a terv 5. fejezetéhez képest egyszerűbbek: **ez a fejezet és a `leckek/README.md`
„Magyar nyelv és irodalom” szakasza a mérvadó.**

- **Mappa, fejléc:** `leckek/magyar-5-6/NN-slug.{html,md,content.js}`; metaadat-sor:
  `tantárgy: Magyar nyelv és irodalom · évfolyam: 5–6. · témakör: N. <a kerettanterv témakörének címe>`.
  Spec: `"maxWords": 45`, irodalomleckében `"interpretive": true`. Rövid mondatok, tegező hang, új
  fogalom **félkövéren**, egy mondattal megmagyarázva.
- **Build-jelölések** (részletek és példák: `leckek/README.md`; a mezők: a `tools/build_lesson.py` fejléce):
  - `### Idézet` blokk (bármely `##` alatt), soronként `- kulcs: szöveg`; a kulcs olvasható
    (`jv 1/1` = János vitéz 1. fejezet 1. sor). A sorban `|` = sormetszet (a megjelenő szövegből eltűnik).
    A blokk **előtt** kötelező: `<!-- idézet: <szerző>: <mű> (<év>), <hely> · szöveg: <kiadás/MEK-szám/URL> · szerző † <év> · közkincs -->`
    (népköltészet: `népköltészet · gyűjtő † <év>`; kerettanterv-szöveg: `jogszabály`; fordításnál a
    `fordító † <év>` is). A build **hibát ad**, ha a forrásmegjegyzés, a `szöveg:` vagy a † év hiányzik,
    vagy ha bármely † év + 70 ≥ az idei év (védett). A JS-ben: `L.quote(k)` (szöveg), `L.quoteDat(k)`
    (`{s, syl, v: a magánhangzók indexei, cut, ci, ref}`); a review mód a sorát mutatja.
  - **Verssor-ellenőrzés** a specben: `"quoteSets": {"jv": {"syll": 12, "cut": 6, "lines": 24}}` (a
    `jv …` kulcsú sorokra; `"syll": [8, 6]` soronként váltakozik) vagy `"quotes": {"jv 1/1": {…}}`. A
    szótagszám = a magánhangzók száma (az *y* csak a spec `"yVowel"` listájának szavaiban). Eltérés
    (szótagszám, metszet) **hiba**, kivéve, ha a sor végén ott a `<!-- szótagszám: 11, a forrásban is -->`
    (a számnak egyeznie kell) vagy `<!-- eltérés: … -->` megjegyzés – ekkor figyelmeztetés.
  - **Rím és metrum kézzel jelölve**, a build nem elemez: `### Adatok` alatt `- jv rímképlet: aabb`
    (spec `{"type": "rhyme", "quotes": "jv"}` vagy `"lines": [...]`; x = rímtelen; versszakonként
    ismétlődik) – figyelmeztet, ha egy rímpár utolsó magánhangzója eltér. `- huszt 1 metrum: — ∪ ∪ | — ∪ ∪ | — ×`
    (spec `{"type": "metrum", "line": "huszt 1"}`; `-` `u` `x` is írható) – hiba, ha a jelek száma ≠
    a sor szótagszáma; figyelmeztet, ha hosszú magánhangzó (á é í ó ő ú ű) ∪ helyen áll. A
    helyzeti hosszúságot (rövid magánhangzó + két mássalhangzó) a build **nem** számolja: azt a `.md`
    jelöli, és a tanári review ellenőrzi.
  - **Szóelem:** `- kertészeknek: kert + ész (képző) + ek (jel) + nek (rag)` (`{"type": "morph"}`;
    fajta: tő, képző, jel, rag, kötőhangzó, előtag; változatlista külön adatként: `-ban/-ben (rag)`).
    Hiba: rag után jel vagy képző; figyelmeztetés: hangrend-eltérés (kivétel, pl. *célba*: a sor végére
    `<!-- ingadozó -->`). **Ejtés:** `- kútba: kútba [kúdba]` (`"pron"`). **Szereplőkapcsolat:**
    `- Gergely és Éva: Gergely – Éva: szerelem (I–V)` (`"rel"`; fajta: barát, ellenség, család,
    szerelem, szolgál, vezet; a szereplők és az egységek: spec `"rel": {"people": [...], "units": [...]}`).
  - **`> értelmezés: …`** a panelen „Egy lehetséges olvasat” fejlécű doboz (`shared/lesson.css`
    `.interp`), a szókorlátba beleszámít. `"interpretive": true` mellett a build figyelmeztet, ha
    nincs a leckében ilyen doboz és kérdéssel végződő lépés sem.
- **Szerzői jog – kötelező (a repó nyilvános).**
  - Szó szerint csak **közkincs** szöveg idézhető: a szerző halálát követő év január 1-jétől
    számított 70 év letelt (Szjt. 31. §), 2026-ban a legkésőbb 1955-ben elhunytaké. Közkincs pl.
    Petőfi (†1849), Arany (†1882), Kölcsey (†1838), Vörösmarty (†1855), Csokonai (†1805), Fazekas
    (†1828), Jókai (†1904), Ady (†1919), Gárdonyi (†1922), Móra (†1934), Juhász Gyula és József
    Attila (†1937), Karinthy és Dsida (†1938), Reményik (†1941), Radnóti (†1944), Molnár Ferenc
    (†1952), Ilosvai, Tinódi, Szendrey Júlia.
  - **Védett** (legfeljebb cím + egy-két mondatos saját szavas utalás): Weöres Sándor, Kányádi
    Sándor, Nemes Nagy Ágnes, Nagy László, Ágh István, Szabó Magda, Fekete István, Lázár Ervin,
    Kittenberger Kálmán (†1958, 2029-től közkincs), Széchenyi Zsigmond, O. Nagy Gábor, Illyés Gyula
    (népmese-feldolgozásai is!), és **minden mai vagy 70 éven belül elhunyt fordító fordítása**
    (Ovidius, Saint-Exupéry, Defoe, görög mítoszok, modern Biblia-fordítások). Bibliai szöveg csak
    Károli Gáspár 1590-es fordításából idézhető, egyébként saját összefoglaló, leíró keretben.
  - A **népköltészet** közkincs, de a szöveg csak közkincs **gyűjtésből vagy kiadásból** vehető át
    (pl. Arany László, Benedek Elek, Kriza János) – a gyűjtő † éve a forrásmegjegyzésben.
  - A szöveget **két független kiadásból** vesd össze (pl. MEK + Wikisource), az eltérést a
    megjegyzésben jelezd. Emlékezetből soha ne idézz.
  - Filmet, rajzfilmet, előadást, illusztrációt (Jankovics, Fábri, Várkonyi stb.) csak címmel
    említs. Kép csak saját canvas-rajz; közkincs festmény legfeljebb hivatkozásként. Térkép: a
    `shared/tort/` adatai; utcatérkép csak saját, „vázlatos” bélyegű rajz (OSM-adat nem: ODbL).
- **A szöveg hűsége.** Az idézet a forráskiadás írásmódjával marad (*Kukoricza*, *Taljánország*,
  *kislyány*): ne modernizáld, ne „javítsd”; zavaró régi írásmódnál „régi írásmód” bélyeg (felirat).
  Versszakot ne rövidíts kipontozás nélkül; kihagyás: „[…]”. A szótagszám-eltérést ne simítsd el:
  mutasd meg, és mondd ki, hogy a költő nem gép.
- **Helyesírás:** *A magyar helyesírás szabályai* (AkH.), 12. kiadás (2015) – vagy az épp érvényes
  (gyártás előtt ellenőrizd); vitás esetben a HUN-REN NYTI helyesírási portálja. Szabályt a
  pontszámával idézz a `.md` megjegyzésében (`<!-- AkH. 12. § … -->`). Kiejtés szögletes zárójelben,
  a betűk szerint ([kúdba]), IPA-jelek nélkül (a build figyelmeztet).
- **Nyelvtani rendszer.** A szófaji csoportosítás, a magánhangzók besorolása, a szóelemek neve
  tankönyvenként eltér: a lecke a briefben megadott rendszert követi, a `.md` megjegyzése rögzíti,
  és a panel egyszer kimondja: „Más tankönyvben ezt másképp is csoportosíthatják.” A modul nem ragoz
  és nem elemez szabadon: minden alakot, szóelemzést és kivételt a `.md` ad meg (`morph`, `pron`).
- **Nyelvi sokszínűség.** A köznyelvi normát mutatjuk be, de a nyelvjárás, a természetes kiejtés
  és a beszélt nyelv nem „hiba”: „helytelen” helyett „a köznyelvben / a helyesírásban így írjuk”.
  Nyelvjárást, beszédhibát, akcentust nem teszünk nevetségessé. Kitalált szót (pl. `07`) egy második
  ember nézzen át (ne hasonlítson durva, csúfolódó vagy létező szóra).
- **Értelmezési sokszínűség.** Ami értelmezés (rejtett üzenet, szerkezeti besorolás, motívum
  jelentése), az `> értelmezés:` dobozban vagy „egy lehetséges olvasat” felirattal jelenik meg;
  tényként csak a szövegből ellenőrizhető állítás. Ne írd: „a költő ezt akarta mondani”. Értelmező
  feladatnál a gép **nem pontoz** hibának egy eltérő, de védhető választ: összeveti a `.md`
  olvasatával, és kérdést tesz fel. Minden irodalomleckében van nyitott kérdés („Te hogyan döntenél?”).
- **Irodalom és történelem.** Történeti eseményhez kötődő műnél (*Egri csillagok*, *Toldi*, *A walesi
  bárdok*, *Himnusz*) válaszd el a regényt/mondát a történeti ténytől (a 11. fejezet „forrás /
  rekonstrukció / monda” jelöléseivel), és hivatkozz a történelemleckére (`leckek/tortenelem-5-6/16-eger`),
  ne ismételd meg. Háború, halál, kegyetlenség jelzésszerű: nincs vér, nincs égő alak; a veszteséget
  szöveg és csend mutatja. Nemzeti jelképet (Himnusz, Szózat) nem teszünk játékká, és nem torzítunk.
- **Hang.** Csak a `MagHang` modulon át: szintetizált dallam, magánhangzó, zörej, kopogás. Nincs
  felvett emberi hang, gépi felolvasás (TTS), más szerző zenéje. A hang csak kattintásra indul (▶),
  mérsékelt hangerővel; az `AudioContext` is csak a kattintáskor jön létre. **A lecke hang nélkül is
  teljes** (dallamvonal, szótagpötty, kopogássáv). A QA hangpróbája: kattintás nélkül létrehozott
  `AudioContext` → `!`, kattintás nélkül induló hang vagy `speechSynthesis` → `✗`.
- **Glifek.** A QA magyarleckében glifpróbát futtat (ő ű ‚ ’ „ ” – — ∪ × [ ] mind a négy
  fontváltozatban), és a vászon/panel minden jelét a fontfájl tényleges tartalma szerint is nézi
  („tartalékfontra esik” → cseréld a jelet). A rövid szótag jele a ∪ (U+222A), nem a ⏑ vagy a ˘.
- **Színkódok** (minden leckében egységesek):
  | mit | szín |
  |---|---|
  | tő | tinta `#1c2440` keret, kártya-kitöltés |
  | képző | kékeszöld `#0a6f86` |
  | jel | okker `#8f5a0c` |
  | rag | cinóber `#c8401c` |
  | kötőhangzó | halvány tinta `#565d72`, kisebb betű |
  | rímpárok | a: cinóber · b: kékeszöld · c: okker · d: lila `#7b4fa0` |
  | magas / mély hangrend | kékeszöld / okker (vegyes: mindkettő csíkban) |
  | szófajok (a szó aláhúzása) | ige `#c8401c` · főnév `#0a6f86` · melléknév `#7b4fa0` · számnév `#8f5a0c` · határozószó `#2a4d9b` · névmás `#6b6a12` · igenév: az ige színe szaggatva · viszonyszó, mondatszó `#565d72` |
  A szóelemek kitöltött csempék, a szófajok aláhúzások. A rímszín a sorvég utolsó magánhangzójától a
  sor végéig tart (`L.quoteDat(k).v` utolsó eleme).
- **Verssor a vásznon:** legalább 26 px, a szótagpötty és az ütemjel felirata legalább 22 px; hosszú
  sornál mindig `max`. Ha egy versszak nem fér ki, lapozz versszakonként, ne kicsinyíts. Sort ne
  törj két képernyősorra jelölés nélkül (ha kell: behúzott folytatás + „↩”).
- **Új közös modulok leckén belül:** a `MagText`, `MagMorph`, `MagVers`, `MagHang` és `MagStory`
  (terv 4. fejezet) először a referencialeckében készül, külön blokkban
  (`/* ── MODUL: Verstan (MagVers) · forrás: magyar-5-6/10-janos-vitez-vers, <dátum> ── */ … /* ── MODUL VÉGE ── */`),
  `Mag…` névtérrel és API-leírással (16. fejezet). A történelemmodulokat (TortMap, TortGlobe,
  TortTimeline, TortSource, TortCards, TortScene) bájtra azonosan vedd át a legfrissebb leckéből.
  **Karbantartás 2 (2026-12-09):** a MagStory v1.1 (md5 és új opciók: 27. fejezet, „Karbantartás 2”).
- **Minden `.md`** végén `<!-- Vitatott / bizonytalan pontok: … -->` blokk a tanári review-hoz: a
  szövegforrás(ok) és eltéréseik, a választott tankönyvi rendszer, az értelmezésként jelölt
  állítások, a kitalált szavak listája (ha van).

## 19. Digitális kultúra-kiegészítés (5–6. évfolyam)

Digitális kultúra-leckénél a fenti szabályok ezekkel együtt érvényesek. **Kötelező olvasmány:**
`pilot/digitalis-kultura-5-6/terv.md` – a saját briefed (3. fejezet), a modulok API-vázlata (4. fejezet).
A 17. fejezet (Természettudomány) „Tippelj!”-pontja és nyelvi pontja itt is érvényes, az alábbi
eltérésekkel.

- **Mappa, fejléc:** `leckek/digitalis-kultura-5-6/NN-slug.{html,md,content.js}`; metaadat-sor:
  `tantárgy: Digitális kultúra · évfolyam: 5–6. · témakör: N. <a kerettanterv témakörének címe>`.
  Spec: `"maxWords": 45`; valódi adatnál `"sources": true`; a 06, 15, 16 leckében
  `"review": ["online biztonság"]`. A slug az egész repóban egyedi (a QA-mappa `build/qa/<slug>/`).
- **Fogalom, nem kezelés.** A lecke nem szoftverkezelési útmutató: nincs menüút, gyorsbillentyű,
  valódi program vagy weboldal képernyőképe, logója. A vászon a mögöttes működést mutatja (réteg, szám,
  csomag, próbálkozás); a valódi programra a `> megjegyzés:` egy mondattal utal („az órán használt
  programban ezt a … beállításnál találod” – programnév nélkül).
- **Nyelv 10–12 éveseknek.** Rövid mondatok, tegező hang, új fogalom **félkövéren**, egy mondattal. A
  kerettanterv szavait használjuk (fájl, mappa, felhőszolgáltatás, blokkprogramozás, prezentáció,
  rasztergrafika); angol szakszó csak a megjegyzésben, egyszer, zárójelben. Gépre, robotra nem
  mondunk emberi igét: a robot nem „lát”, „gondolkodik”, „akar” – **érzékel, mér, a program szerint
  dönt**; a kereső nem „tudja” – **keres, sorba rendez**.
- **„Tippelj!” → kipróbálom → magyarázat.** Minden leckében legalább egy jóslat a futtatás előtt, a
  TtTipp modullal (17. fejezet). Programleckében a tipp jellemzően: „mit rajzol / hová kerül / kijut-e”.
  QA: `__qaStates` `tipp-jó` és `tipp-rossz`.
- **Blokknyelv (DigBlock).** Saját vizuális nyelv: papír alapú blokk tinta szöveggel, bal oldalt
  kategóriasáv rajzolt ikonnal, a tartalmazó blokk behúzással, kategóriaszínű sínnel és „… vége” záró
  sávval. **Tilos:** a Scratch (vagy más környezet) neve a vásznon és a panelen, macskája, kirakós-fülei,
  kategóriaszínei, fehér betű színes blokkon. A blokkfelirat magyar felszólító ige a `.md`-ből
  (`<op> blokk` kulcs, `#` a paraméterhely). Ugyanaz a program mindenhol ugyanúgy néz ki: lecke-saját
  blokkrajz nincs.
- **Determinisztikus futás.** A program nyomvonalát (`DigBlock.run`, `DigRobot.motor`) a lecke a
  programból és a világból számolja ki egyszer, és **az időből** rajzol (`R.at(t)`, a futás órája
  `L.st`-ből – `DigBlock.clock`). Nincs képkockánként halmozott állapot, nincs `Math.random` (csak
  seedelt `U.rng`). Minden futás léptethető („egy lépés”), és van lépéskorlát (végtelen ciklusnál
  „végtelen ciklus?” jelzés, nem lefagyás). A futó blokk cinóber keretet kap, a feltétel kiírja: IGAZ /
  HAMIS. A lépés `enter()`-je visszaállítja a lépés alapprogramját (a diák módosítása nem viszi át a
  következő lépésre). QA-állapotok: `fut-közben`, `fut-vége`, és ahol van: `hibás-program`, `töréspont`,
  `korlát`.
- **A robot (DigRobot).** Felülnézeti, műszaki rajz: kör test, két kerék, irányjelző ék, a szenzorok a
  helyükön. **Nincs arc, szem, mosoly**, és az ultrahangos szenzor sem két kör („szem”). Ütközés:
  stilizált koccanás, semmi nem törik. A szimuláció „modell” bélyeget kap, és a panel egyszer kimondja,
  mit hagy el (súrlódás, akkumulátor, kerékcsúszás).
- **Online biztonság és etika (05, 06, 15, 16, és ahol előkerül).**
  - **Hangnem:** tájékoztat, nem ijesztget. Nincs sötét alak, figyelő szem, „ragadozó”, „hacker” mint
    figura, áldozatot hibáztató mondat. A veszély a másolhatóság, az összerakhatóság és a próbálgatás –
    nem egy gonosz szereplő.
  - **Segítségkérés:** ahol zaklatás, gyanús üzenet vagy kellemetlen tartalom előkerül, ott egy mondat:
    „Szólj egy felnőttnek, akiben megbízol.” A 15-ös leckében a Kék Vonal (116-111) is – a szám
    érvényességét gyártáskor ellenőrizd, és írd a forrást a megjegyzésbe. A szemlélőt is megszólítjuk
    („ne továbbítsd, szólj”).
  - **Zaklatás ábrázolása:** a bántó üzenet szövege nem jelenik meg – elmosott buborék (`DigUI.blurMsg`).
  - **Kitalált világ:** személy csak kitalált keresztnévvel és monogramos körrel (nincs arc, fotó);
    webcím csak `.example` (RFC 2606); IP-cím csak 192.0.2.x, 198.51.100.x, 203.0.113.x (RFC 5737);
    e-mail-cím csak `…@pelda.example`; telefonszám csak a 112 és a 116-111. Valódi cég, termék, közösségi
    oldal, kereső neve, logója, színvilága a vásznon nem jelenik meg; a tanári megjegyzésben csak
    forrásként, semlegesen.
  - **Jelszó:** a lecke soha nem mutat valódi, ismert vagy gyakori jelszót (a „123456”-típusú listát
    sem – az legfeljebb a tanári megjegyzésben). A példajelszó generált (seedelt), mellette a felirat:
    „ezt ne használd – mostantól nem titok”. Beviteli mező nincs: a jelszó csempékből épül. A
    próbálgatási sebesség „modell” bélyegű, nagyságrendi forrással.
  - **Álhír, keresés:** csak kitalált, ártalmatlan, iskolai témájú példa; nincs valódi hír, médium,
    közszereplő, politikai, egészségügyi vagy vallási téma. A terjesztőt nem minősítjük („hazug”,
    „buta”).
  - **Életkor, jog:** korhatárt (GDPR, szolgáltatói szabály) csak forrással, „szolgáltatónként eltér”
    kitétellel. Jogi tanácsot a lecke nem ad.
- **Szerzői jog.** Minden kép saját canvas-rajz; valódi fotó, képernyőkép, ikonkészlet nincs. Fontok: csak
  a projekt három fontja (a „talpas / talpatlan / egyenlő szélességű” bemutatása is ezekkel). Hang: csak
  szintetizált, a MagHang szabályai szerint (18. fejezet „Hang” pontja: csak kattintásra, mérsékelten,
  hang nélkül is teljes; az `AudioContext` csak a kattintáskor jön létre). Zene, felvett hang nincs. Ha a
  lecke a szerzői jogról szól (11), a példa forrásai kitaláltak.
- **Ikonok és jelek.** Minden ikon (▶, szünet, lakat, kuka, mappa, pipa, X, ¶, ·, →) **rajzolt útvonal**,
  nem Unicode-jel vagy emoji – a három fontban nincsenek benne, tartalékfontra esnének. Emoji sehol.
- **Számok, egységek.** 1 kB = 1000 bájt (SI); az 1024-es váltás (KiB) csak a megjegyzésben. A „bit” és a
  „bájt” kiírva; kB, MB, GB, TB nagy B-vel, a „k” kicsi. Nagy szám: hatványalak és szó („2,2 · 10¹⁴ –
  218 billió”, `DigBit.big`; hosszú skála: billió = 10¹²). Számolt érték (kombinációk, fájlméret, idő)
  mindig a kódból jön a `.md` alapadataiból (jelkészlet, sebesség, felbontás) – kézzel kiírt eredmény
  nincs (9. fejezet). A modellsebesség és a kitalált adat bélyeget kap.
- **Színkódok** (minden leckében egységesek):
  | mit | szín |
  |---|---|
  | blokk: esemény | tinta `#1c2440` |
  | blokk: mozgás | kékeszöld `#0a6f86` |
  | blokk: toll | lila `#7b4fa0` |
  | blokk: vezérlés (ciklus, elágazás, várj) | okker `#8f5a0c` |
  | blokk: érzékelés | kék `#2a4d9b` |
  | blokk: adat (változó) | olíva `#6b6a12` |
  | blokk: művelet | halvány tinta `#565d72` |
  | blokk: kimenet, bemenet (mondd, kérdezd) | bordó `#8a2f5b` |
  | blokk: saját (lecke-definiált lépés) | tinta keret, okker sáv halványan |
  | futó blokk, „a te tipped”, hiba | cinóber `#c8401c` |
  | IGAZ / HAMIS | kékeszöld / halvány tinta |
  | RGB-csatornák | vörös `#c62828` · zöld `#2e7d32` · kék `#1e5bc6` |
  | aktív / passzív lábnyom (15) | cinóber / kékeszöld |
- **Kapcsolódás.** Ha a téma más sorozatban megvan (fizika-7-8/12 hang, 13 színek; matematika-5-6/02 kettes
  számrendszer; matematika-9-10/03 fa-diagram; magyar-5-6/01 kommunikáció), ugyanaz a szám ugyanaz
  (pl. a hangsebesség 343 m/s), és a `> megjegyzés:` egy mondatban hivatkozik. A 7–8. évfolyamos
  folytatást („eljárás”, „vektorgrafika csomópontjai”, „tömörítés”) csak megnevezzük.
- **Modulok:** a `DigBlock` és a `DigRobot` (ref. `02-ciklus`; a DigRobot v1.1 szenzorai: `07-szenzor`), a
  `DigDoc` (ref. `10-formazas`), a `DigPixel` (ref. `13-pixel`), a `DigBit` (ref. `17-szamitogep`) és a
  `DigUI` (ref. `15-labnyom`) a 16. fejezet szerint, a terv 4.2 pontjának API-jával. A blokkhatár
  egységesen `/* ── MODUL: <név> (<Névtér>) · forrás: digitalis-kultura-5-6/NN-slug, <dátum> ── */` …
  `/* ── MODUL VÉGE: <név> ── */`. A többi modult (terv 4.1: TtTipp, MatGraf, TortCards, TortTimeline,
  TortMap, MagText, MagHang, BioPlot) bájtra azonosan vedd át, az ott megadott md5-tel ellenőrizve.
  **Karbantartás 2 (2026-12-09):** a dk 5–6 DigBlock-, DigRobot-, DigUI-, DigPixel- és MatGraf-blokkja is a
  legújabb közös változat (DigBlock v1.4, DigRobot v1.3, DigUI v1.1, DigPixel v1.1, MatGraf v1.1; md5 és API-
  újdonságok: 28. fejezet, „Karbantartás 2”). Új lecke ezeket veszi át, nem a fenti referencialeckék régi blokkját.
- **Minden `.md`** végén `<!-- Tanári megjegyzések és források: … -->` blokk: kitalált példák és
  személyek, modell-egyszerűsítések (a robot, a próbálgató gép, a kereső pontozása), a bizonytalan számok
  forrása és bizonytalansága, és az, hogy a lecke blokknyelve miben tér el az órán használt
  környezettől. A 06, 15, 16 leckében ezen felül `<!-- Szakmai ellenőrzés: <szerep>, <dátum> -->` (név
  nélkül).

## 20. Történelem-kiegészítés (7–8. évfolyam)

Történelemleckénél a 7–8. évfolyamon a fenti szabályok, a 11. fejezet (Történelem 5–6.) és ezek együtt érvényesek.
**Kötelező olvasmány:** `pilot/tortenelem-7-8/terv.md` – a 0. fejezet (döntések), az 1.3 pont (szerkesztői elvek),
a saját briefed (3. fejezet) és a modulok API-vázlata (4. fejezet).

- **Mappa, fejléc:** `leckek/tortenelem-7-8/NN-slug.{html,md,content.js}`; metaadat-sor:
  `tantárgy: Történelem · évfolyam: 7–8. · témakör: N. <a kerettanterv témakörének címe>`.
- **Panel:** lépésenként ≤ 55 szó (alapérték, nincs `maxWords`), a cél 40–50 szó; új fogalom **félkövéren**, egy
  mondattal. Spec: `"sources": true` minden leckében.
- **Rétegek és bélyegek:** a 11. fejezet szerint (forrás / rekonstrukció / hagyomány; „vázlatos”, „illusztráció”,
  „becslés”), kiegészítve: „vitatott” (okker, mint a „becslés”) és „modell”, „kitalált” (halvány tinta). „Honnan
  tudjuk?” minden leckében – a 20. századnál a statisztika forráskritikájával is: ki számolt, milyen kategóriával
  (anyanyelv vagy nemzetiség, egy vagy több válasz), mit titkoltak, mikor javították.
- **Vitatott kérdések:** ahol a szakirodalom vitatkozik (áldozatszám, létszám, felelősség megoszlása), a lecke
  **tartományt és legalább két forrást** mutat (`range`, „kb.”, „(becslés)”, „vitatott” bélyeg), és értékítélet
  helyett forrást, adatot, kérdést ad. Az értékelő fejlesztési feladatokat („Ítélet megfogalmazása…”, „Vélemény
  megfogalmazása…”) a lecke kérdésként adja a tanárnak (`> megjegyzés:` vagy záró kérdés), a vásznon tény áll. A
  népirtás és a háborús bűn ténye nem vita tárgya. A `.md` végén a `<!-- Vitatott / bizonytalan pontok: … -->` blokk
  kötelező (11. fejezet), forrással és a bizonytalanság mértékével.
- **Felelősség pontos alanya:** „a náci Németország”, „az SS”, „a magyar kormány”, „a csendőrség”, „a szovjet
  hadsereg”, „az NKVD” – nem „a németek”, „a magyarok”, „az oroszok”. Kollektív bűnösséget egyik irányban sem
  sugallunk (kitelepítések, Beneš-dekrétumok, délvidéki megtorlások – ugyanazzal a mércével).
- **Semlegesség:** pártpolitikai semlegesség, különösen 1990 után. Élő politikust nem értékelünk. 1990 után csak
  intézmény, alkotmányos működés és adat; kormányfő, köztársasági elnök neve csak tényszerű címkeként (név, hivatali
  idő). Valódi választási eredmény **szürke árnyalatokban**, a pártok mai színei és logói nélkül; a választási
  kalkulátor kitalált pártokkal („A párt” …), egy színárnyalat tónusaival és mintázattal. A rendszerváltás
  idővonala 2004-gyel zárul; utána legfeljebb a választások évei név nélkül.
- **Holokauszt, népirtás, háborús áldozatok: méltóság, nincs játékosítás.** Nincs pontszám, nincs „Tippelj!”
  áldozatszámra (a 08-ban csak forráskritikai kérdés), nincs látványos robbanás vagy villanás, nincs csúszka,
  amely áldozatszámot „lejátszik”, nincs animált halottszámláló, nincs vér, nincs kitalált áldozati történet,
  nincs hangeffektus. Az áldozatszám mindig forrással és tartománnyal áll; a térképes folyamat (deportálás)
  gombnyomásra, lassan, lépésenként halad. Áldozatot és embermentőt csak dokumentált forrásból, névvel és hellyel
  mutatunk. Ezek a leckék (08, és ahol a brief jelzi) **szakmai lektort kérnek**: spec `"review": ["történész",
  "emlékezetpedagógus"]` (08) vagy `"review": ["történész"]` (04, 05, 07, 10, 11, 13, 14) → a `.md` végén
  `<!-- Szakmai ellenőrzés: <szerep>, <dátum>, <ajánlás verziója> -->` (név nélkül); amíg nincs lektorálva:
  „dátum: –, (még nincs lektorálva)”.
- **Trianon:** tényadat forrással – terület, népesség, az 1910-es népszámlálás anyanyelvi adata, az utódállamok
  népszámlálása mellette (a KSH és a terv 04-es briefje szerinti számokkal). A győztesek és az utódállamok érvei
  és a magyar érvek egyaránt, azonos hangsúllyal. Sem revizionista, sem lekicsinylő hangnem. A szerződés neve a
  vásznon „trianoni békeszerződés”; a kerettanterv „békediktátum” kifejezését a lecke magyarázza (miért nevezi így a
  magyar szóhasználat). Az anyanyelvi adat mellett a forráskritika: anyanyelv ≠ nemzetiség, asszimilációs nyomás,
  a zsidóság magyar anyanyelvűként számolva.
- **Szerzői jog:** szó szerint csak közkincs szöveg idézhető – a szerző (és a fordító) legalább 70 éve halt meg,
  vagy hivatalos jogszabály- és szerződésszöveg (`### Idézet` + `<!-- idézet: … · szerző † <év> · közkincs -->`;
  jogszabálynál † nélkül; a build elutasítja, ha † + 70 ≥ az idei év). Közkincs eredeti, de nem közkincs fordítás
  esetén **saját fordítás**, így jelölve. Élő vagy 70 évnél frissebben elhunyt szerzőtől (pl. Churchill, Kádár
  János, Márton Áron, a DEGOB-jegyzőkönyvek, a kortárs visszaemlékezések) legfeljebb egy-két mondatos idézet a
  TortSource kártyán forrással, inkább **parafrázis** – nem `### Idézet` blokkban. Fotó, plakát, karikatúra,
  festmény, bankjegykép, térképlap nem kerül be; minden vizuál saját rajz. **Önkényuralmi jelkép**
  (horogkereszt, nyilaskereszt, sarló-kalapács, ötágú vörös csillag) nem rajzolódik ki: a szöveg megnevezi, a
  vásznon semleges „jelkép” helyőrző áll. Személyről nincs „hiteles” portré: sziluett vagy névkártya.
- **Térképek, határok:** történeti határ **csak** a `shared/tort/map-torthatar.js` (`TORT_HATAR`) csoportjaiból
  (TortTerr) vagy kézzel rajzolt, „vázlatos” bélyegű, dátumozott foltként/vonalként. A `TORT_HATAR` a Natural
  Earth (közkincs) mai közigazgatási egységeinek uniója és kézi vágóvonalak; minden csoportja vázlatos, a `notes`
  mezője megmondja, miben tér el. Európa-alaptérkép: `shared/tort/map-europa.js`. A hivatalos **területet és
  népességet** mindig az `### Adatok`-ból mutasd, soha ne a sokszögből számold. Frontvonal: a lecke kódjában
  kulcskockák (geometria), a dátumuk az `### Adatok` alatt; „vázlatos”, a `.md` megjegyzése felsorolja a
  felhasznált atlaszokat (csak egybevetés, onnan geometriát nem veszünk át). A HistoGIS, a CShapes, a tankönyvi
  atlaszok, az OSM és más térképszolgáltatások geometriája nem kerülhet a leckébe. Mai határ csak halvány,
  kikapcsolható, „mai határok” feliratú réteg; mai korszakról szóló térképen (EU, népszámlálás 2021–22) a mai
  országhatár a fő réteg. Helynév: a korabeli magyar név, első említéskor a mai hivatalos névvel (Kassa – ma
  Košice).
- **Számformátum magyarul:** tizedesvessző (54,5 %), valódi mínuszjel (−46 %), ezres tagolás nem törő szóközzel
  (437 402 – a build `U+202F`-et tesz), dátum „1944. március 19.”, tartomány nagygondolatjellel („500–565 ezer”),
  pénz „12 500 korona”, nagy szám szorzószóval („2,5 millió”); hatványalak (10²⁹) csak logaritmikus tengelyen és a
  `06-pengo` hiperinflációs lépéseiben. A számot az `L.val(k)` / `U.fmt` adja, kézzel formázott szám nincs a
  kódban.
- **Színek:** a 11. fejezet semleges oldalszínei (indigó `#3b4590`, szilva `#7d3a66`) háborús feleknél és
  tömböknél; nincs „jó” zöld és „rossz” piros. Pártállami „irányít” kapcsolat: bordó `#8a2f5b`; demokratikus
  ellenőrzés: kékeszöld `#0a6f86`. A 08-ban tompa paletta: tinta, papír, a forrás kékeszöldje, halvány okker.
- **Modulok:** a **TortTerr** (ref. `07-masodik-vilaghaboru`), a **TortCity** (ref. `02-dualizmus`), a **TortParl**
  és a **TortState** (ref. `16-demokracia`) a 16. fejezet szerint, a terv 4.2 pontjának API-jával; blokkhatár
  `/* ── MODUL: <név> (<Névtér>) · forrás: tortenelem-7-8/NN-slug, <dátum> ── */` … `/* ── MODUL VÉGE: <név> ── */`.
  A többi modult (terv 4.1: TtTipp, TortMap, TortTimeline, TortSource, TortCards, TortScene, TortGlobe, FoldChoro,
  FoldChart, MatChart, BioPlot) **bájtra azonosan** vedd át, az ott megadott md5-tel ellenőrizve; a TortSource
  `50d3c6fd…`/`134cb7b3…` és a TortCards `c2a85a56…` változata nem használható. A `shared/tort/` adatfájljait a
  leckeügynök nem módosítja (hiba vagy hiány: jelentés).
- **Kapcsolódás.** Ha a szám más leckében is szerepel (`foldrajz-9-10/10-nepesseg`, `14-penz`; a sorozaton belül
  04 ↔ 07 ↔ 14, 10 ↔ 14, 07 ↔ 08), ugyanaz a szám ugyanazzal a forrással áll, és a `> megjegyzés:` egy mondatban
  hivatkozik.
- **Kész, ha** (a 10. fejezeten felül): [ ] minden szám, dátum, helyszín az `### Adatok` alatt, forrással;
  [ ] bizonytalan szám tartománnyal és jelöléssel; [ ] van „Honnan tudjuk?” lépés; [ ] érzékeny tartalomnál nincs
  pontszám, áldozatszám-tipp, effektus, csúszka áldozatszámon; [ ] nincs önkényuralmi jelkép, fotó, plakát; [ ] a
  szó szerinti idézet közkincs vagy jogszabály; [ ] 1990 utáni tartalom intézmény és adat, szürke pártszínek;
  [ ] a történeti határ „vázlatos” és dátumozott; [ ] lektort kérő leckében ott a `Szakmai ellenőrzés` blokk.

## 21. Történelem-kiegészítés (9–10. évfolyam, gimnázium)

Történelemleckénél a 9–10. évfolyamon a fenti szabályok, a 11. (Történelem 5–6.) és a **20. (Történelem 7–8.)
fejezet** együtt érvényesek – ahol ez a fejezet mást mond, ez az irányadó. **Kötelező olvasmány:**
`pilot/tortenelem-9-10/terv.md` – a 0. fejezet (döntések), az 1.3 pont (szerkesztői elvek), a saját briefed (3. fejezet)
és a 4. fejezet (melyik modult melyik leckéből, melyik sorból másolod).

- **Mappa, fejléc:** `leckek/tortenelem-9-10/NN-slug.{html,md,content.js}`; metaadat-sor:
  `tantárgy: Történelem · évfolyam: 9–10. · témakör: N. <a kerettanterv témakörének címe>`. Panel ≤ 55 szó (cél 40–50),
  spec `"sources": true`; a lektort kérő leckékben `"review": [...]` a terv 2. táblája szerint.
- **Elemző szint:** a vásznon egy *mechanizmus* működjön (szavazás, adózás, ár, népesség, jogkörök), és a diák a
  kapcsolóval/csúszkával a következményt lássa. Az 5–6. évfolyam kulcsvizuálját (a brief „Ne ismételd” sora) nem
  ismételjük. Adat, becslés és **modell** a vásznon is elválik: a lecke saját modellje „modell” bélyeget kap, és a lépés
  kimondja, mit hagy ki.
- **„Honnan tudjuk?” forráskritikával:** ki írta, mikor, milyen céllal, mennyivel az esemény után, mit nem tudhatott.
- **Vitatott kérdések** (őstörténet, honfoglalás, hun–magyar kapcsolat, kettős honfoglalás, Szent Korona-tan, létszám- és
  népességbecslések, mohácsi vereség, a francia forradalom mérlege, a szabadságharc veresége): **konszenzus / vitatott /
  nem igazolt** – három külön jelölés; vitánál legalább két nézőpont, értékítélet helyett forrás, adat, kérdés.
  Áltudományos állítás nem jelenhet meg tényként; ha szerepel, csak elvetettként, a cáfolattal. A nyelvrokonság nem
  genetikai rokonság; a krónikás hun–magyar azonosság „hagyomány” réteg.
- **Vallások tárgyilagosan:** leíró keret („a … hite / tanítása szerint”), egyik vallás sem értékelve vagy rangsorolva;
  szent szöveg és élő hagyomány: „hagyomány” réteg. Reformáció és katolikus megújulás kiegyensúlyozottan.
- **Erőszak méltósággal** (keresztes háborúk, inkvizíció, pogromok, rabszolgaság, gyarmatosítás, hódoltság, terror,
  megtorlás): a 20. fejezet szabályai szerint – nincs pontszám, effektus, animált számláló, vér, kitalált áldozati
  történet, „Tippelj!” áldozatszámra; csatát nem játszunk le (térkép, erőviszony, forrás).
- **Szerzői jog:** az ókori, középkori, kora újkori eredeti szöveg közkincs, de **a modern fordítása gyakran nem** – szó
  szerint csak az eredetiből készült **saját fordítás** (így jelölve, a megjegyzésben a felhasznált kiadással) vagy 1955-ben
  vagy előbb elhunyt fordító munkája idézhető; bizonytalanságnál parafrázis. Jogszabályszöveg † nélkül. Portré nincs
  (sziluett, pecsét, névkártya).
- **Térképek, határok:** 1914 előtti történeti határ **nincs** a `TORT_HATAR`-ban, új közös adatfájl nem készül. Ókori,
  középkori, kora újkori terület, hódoltság, front: **leckén belül rajzolt, lágy szélű sokszög** (`TortMap.region`),
  „vázlatos” bélyeggel és dátummal; a töréspontok helységnévvel a kódban, a kulcshelyek `coord`-ként az `### Adatok`
  alatt, a `.md` két egybevetett atlaszt nevez meg (geometriát onnan nem veszünk át). A középkori–kora újkori Magyar
  Királyság kerete a `mo1914hsz` csoporttal közelíthető, **„vázlatos – az 1914-es határral közelítve”** felirattal, az
  eltérések a `.md`-ben. Terület és népesség mindig az `### Adatok`-ból.
- **Színek:** háborús feleknél indigó `#3b4590` / szilva `#7d3a66` (+ egy harmadik semleges tónus sraffozással);
  népcsoportoknál, felekezeteknél egymáshoz hasonló semleges tónusok mintával – nincs „jó” és „rossz” szín. A TortState
  bordó „irányít” nyila itt egy kézbe vont hatalmat is jelölhet (princeps, forradalmi diktatúra) – a jelmagyarázat
  kimondja; a TortParl tónusai nem pártokat jelölhetnek (vagyoni osztály, követutasítás) – szintén kimondva.
- **Modulok:** **új közös modul nincs**, referencialecke nincs. Minden modult (TtTipp, TortTimeline, TortSource, TortMap,
  FoldChart, TortParl, TortState, TortTerr, TortCards, MatChart) **bájtra azonosan** a terv 4.1 táblája szerinti
  forrásleckéből veszel át, md5-tel ellenőrizve. Ami új rajz, modell vagy szimuláció, az leckén belüli kód, **MODUL-jelölés
  nélkül**, a modulblokkok után. Modulhibát a saját példányodban javíts, és írd a metrikasorba.
- **Számformátum:** a 20. fejezet szerint; ókori évszám „Kr. e. 508”, évszázad „Kr. e. 5. század közepe”, perjeles év
  („Kr. e. 508/507”, „1000/1001”) a szövegben, a `year` adat egy évet tartalmaz.
- **Kész, ha** (a 10. és a 20. fejezeten felül): [ ] a brief „Ne ismételd” sora teljesül; [ ] minden modell „modell” vagy
  „kitalált” bélyeges, és a lépés kimondja a korlátját; [ ] vitatott kérdésnél konszenzus / vitatott / nem igazolt jelölés
  és legalább két nézőpont; [ ] vallási tartalom leíró keretben; [ ] szó szerinti idézetnél a fordító is rendben (saját
  fordítás vagy † ≤ 1955); [ ] minden kézi sokszög „vázlatos”, dátumozott, töréspontjai kommentezve, két atlasz a `.md`-ben;
  [ ] a modulblokkok md5-je egyezik a terv 4.1 táblájával (vagy az eltérés a metrikasorban).

## 22. Matematika-kiegészítés (7–8. évfolyam)

Matematikaleckénél a 7–8. évfolyamon a fenti szabályok és a **12. fejezet** (Matematika) együtt érvényesek; a *(5–6)*
jelű pontok (pl. „Tippelj előbb!”) itt is, a *(9–10)* jelűek nem kötelezők. **Kötelező olvasmány:**
`pilot/matematika-7-8/terv.md` – a saját briefed (3. fejezet), a szerkesztői elvek (4.) és a modultábla (5.1).

- **Mappa, fejléc:** `leckek/matematika-7-8/NN-slug.{html,md,content.js}`; metaadat-sor:
  `tantárgy: Matematika · évfolyam: 7–8. · témakör: N. <a kerettanterv témakörének címe>`.
  Spec: `"math": true`, **`"maxWords": 50`** (cél 35–45 szó); ≤ 10 lépés, cél 8–9.
- **Korosztály (13–14 év):** konkrét helyzetből általános szabály, a végén betűvel is, ha a tanterv kéri. Formális
  bizonyítás nem cél, de a „miért” néhány lépéses érveléssel elhangzik; ami csak mérés vagy kísérlet, „mérés”
  bélyeget kap, és a panel megmondja, hol bizonyítják majd. Minden leckében „Tippelj előbb!” pillanat és tévhit-lépés.
- **Ne ismételd:** a brief „Ne ismételd” sorában felsorolt 5–6-os és 9–10-es kulcsvizuál nem jöhet újra (pl. a 10-es
  Pitagorasz-lecke nem bizonyít átdarabolással, a 03-as nem hozza a kabócákat).
- **Modulok – átvétel:** minden `Mat…` modult a terv 5.1 táblájában megadott **forrásleckéből** másolj, a
  `/* ── MODUL: … ── */` sortól a `/* ── MODUL VÉGE ── */` sorig, bájtra azonosan (ellenőrzés: `diff`); a függőséget
  (pl. MatCon előtt MatGeo és MatSzerk) előbb. A blokkot nem szerkeszted; ami hiányzik, a lecke saját kódja pótolja,
  és a jelentés megnevezi.
- **Új modul** csak a két kijelölt: **MatTiles** (gazda: `06-gondoltam-egy-szamot`) és **MatEdeny** (gazda:
  `08-grafikon-vaza`), a 16. fejezet szerinti blokkban. A párhuzamos gyártás miatt más 7–8 lecke ezeket nem veszi át;
  harmadik új modult ne vezess be (a leckén belüli rajzoló kód nem modul, nem kap MODUL-jelölést).
- **Adat:** pénzügyi példában (05) valós bank, díj, kamatláb nincs – „kitalált adat” bélyeg. Tankönyvenként eltérő
  definíció (speciális négyszögek, 09) és jelölés (periódus, lnko/lkkt) a `### Feliratok`, ill. a `.md` megjegyzés
  alá kerül; a lektort kérő leckék (05, 09, 10) jelentése ezt külön kiemeli.
- **Minden `.md`** végén `<!-- Matematikai ellenőrzés: … -->` (számpéldák, mivel ellenőrizted, dátum) és – ha van –
  `<!-- kitalált példa -->`.

## 23. Fizika-kiegészítés (9–10. évfolyam, gimnázium)

Fizikaleckénél a 9–10. évfolyamon a fenti szabályok és a 16. fejezet érvényesek; a képletjelölés a **12. fejezet**
szerint (a matematikai „bizonyítás”/MatQ-szabályok nem kötelezők). **Kötelező olvasmány:** `pilot/fizika-9-10/terv.md`
– a saját briefed (3. fejezet), a szerkesztői elvek (4.) és a modulok (5.).

- **Mappa, fejléc:** `leckek/fizika-9-10/NN-slug.{html,md,content.js}`; metaadat-sor:
  `tantárgy: Fizika · évfolyam: 9–10. · témakör: N. <a kerettanterv témakörének címe>`. Spec: `"math": true`, panel ≤ 55 szó
  (alap, cél 40–50); 6–9 lépés, az utolsó összefoglaló; a lektort kérő leckékben (05, 07, 11) `"review": [...]` a brief szerint.
- **Mértékegység, SI:** minden mennyiség SI-ben számolva; a kiírásban szám és egység között szóköz (`9,81 m/s²`, `20 °C`,
  `300 K`; szög `42°` szóköz nélkül), összetett egység szorzóponttal (`N·m`, `J·s`, `kg·m/s`), egység mindig álló. Közlekedési
  sebesség km/h-ban **és** m/s-ban. Magyar tizedesvessző, valódi mínusz (−), ezres tagolás 5 jegytől (`U.fmt`); nagy/kicsi szám
  normálalakban `3,00 · 10^8 m/s` (a vásznon `MatText.draw`, nem Unicode-kitevő). Közelítő érték „≈”, sosem „=”.
  Az `### Adatok` alatt is írható normálalak (2026-12-02 óta): `- Planck-állandó: 6,626 · 10^−34 J·s` – a spec egysége a
  valódi egység (`"unit": "J·s"`, min/max SI-értékben), a `num()` a teljes értéket adja (6,626e−34), az `L.val()` a kész
  „6,626 · 10⁻³⁴ J·s” szöveget. Új egységek a buildben és a MatTextben: fm, pm, µs, ns, eV, keV, MeV, GHz, THz.
- **Jelölés:** mennyiség dőlt betű (`v`, `F`, `m`), index álló szöveg (`F_k`, `E_m`, `v_0`, `W_ki`); konstans `g`, `h`, `c`, `k`,
  `γ` (gravitációs állandó). A tankönyvenként eltérő jelölések (erőindexek, közegellenállás `F_k`, a munka előjele az első
  főtételben, `γ` vagy `G`) a `### Feliratok` alá kerülnek, hogy a tanár átírhassa. **Vektor:** a vásznon nyíl (irány + a
  hossza rögzített skálán arányos a nagysággal, a skála leckén belül állandó), a szövegben a nagysága dőlt betűvel; nyíl a betű
  fölött nem kell. Színszerep: erő tinta `#1c2440` 4 px, **eredő erő cinóber** 6 px, sebesség kékeszöld `#0a6f86`, gyorsulás okker
  `#8f5a0c`; töltés: pozitív cinóber, negatív (elektron) kékeszöld; mezővonal halvány tinta.
- **Egyenlet a panelen:** egy lépésben legfeljebb egy `képlet:` sor; a képlet mellett a betűk jelentése egy mondatban.
  A vásznon képlet csak `MatText.draw`-val (`<script src="../../shared/matek/mtext.js">` a `lesson.js` után).
- **Grafikon:** MatPlot (terv 5.1, bájtra azonos másolat); tengelynév „mennyiség (egység)” alakban (`t (s)`, `v (m/s)`) a
  `### Feliratok`-ból; rács és beosztás „szép” lépéssel, az origó felirata `null`; a fő görbe cinóber 4 px, a mért/szimulált pont
  teli karika; a jelenet és a grafikon ugyanabból az állapotból (`L.st`) rajzol, időben szinkronban.
- **Valódi modell:** a mozgást/mezőt az egyenlet számolja; zárt képlet, ahol van (szabadesés, `tanh`-os határsebesség, bomlás
  seedből sorsolt időpontokkal); ahol nincs, **rögzített lépésű** integrálás `enter`-kor vagy csúszkaváltáskor előre táblázatba
  (soha nem a képkocka `dt`-jével – headless alatt lassított). Véletlen csak `U.rng(seed)`. Ami egyszerűsítés, „modell”
  bélyeg; nem méretarányos ábra „vázlat” bélyeg; kitalált szám „kitalált adat” bélyeg + `<!-- kitalált példa -->`.
- **Modulok:** MatPlot/MatText átvétele a terv 5.1 szerint; **új modul csak a FizVec**, kizárólag a gazdaleckében
  (`03-ejtoernyo`), a terv 5.2 API-jával. Más lecke a nyilat saját kódban rajzolja, MODUL-jelölés nélkül.
- **Biztonság:** áram, villám, tűz, sugárzás – tárgyilagos hang, nincs áldozat-/sérülés-/robbanásanimáció, a veszélyes
  kísérlet „ne próbáld ki otthon” megjegyzést kap; élettani küszöb, dózis, magatartási szabály csak forrással és dátummal.
- **QA-kiegészítés:** [ ] a csúszkák és gombok szélső állapotai lefotózva (`window.__qaStates` + `--states`), a késői állapotok
  `__lesson.st` beállításával; [ ] **fizikai önellenőrzés** a kódban: a kiírt értékek egyeznek a brief számpéldáival (pl.
  határsebesség, `h_min = 2,5 · R`, körsebesség, `N` 3 felezési idő után) – eltérésnél hibasáv, amit a QA elkap; megmaradó
  mennyiségnél (energia, töltés) az összeg ≤ 0,5 %-on belül állandó; [ ] a nyílskála és a grafikon-tengely egységei egyeznek a
  felirattal; [ ] visszaléptetés után a szimuláció ugyanazt mutatja (`--det`).
- **Minden `.md`** végén `<!-- Fizikai ellenőrzés: … -->` (képletek, számpéldák, konstansok forrása, mivel ellenőrizted, dátum)
  és – ha van – `<!-- kitalált példa -->`.
- **Kész, ha** (a 10. fejezeten felül): [ ] a brief „Ne ismételd” sora teljesül; [ ] van „Tippelj előbb!” és tévhit-lépés;
  [ ] minden modell/vázlat/kitalált adat bélyeges, és a panel kimondja a modell korlátját; [ ] a MatPlot-blokk `diff`-je üres
  a forráshoz képest; [ ] a fizikai önellenőrzés nem jelez hibát.

## 24. Kémia-kiegészítés (9–10. évfolyam, gimnázium)

Kémialeckénél a 9–10. évfolyamon a fenti szabályok, a **13. fejezet** (jelölés, három szint, nevek, atomszínek,
biztonság) és a 16. fejezet érvényesek – az alábbi eltérésekkel. **Kötelező olvasmány:** `pilot/kemia-9-10/terv.md` –
a saját briefed (3. fejezet), a modulok (4.), a szerkesztői elvek (5.) és a build-helyzet (6.).

- **Mappa, fejléc:** `leckek/kemia-9-10/NN-slug.{html,md,content.js}`; metaadat-sor:
  `tantárgy: Kémia · évfolyam: 9–10. · témakör: N. <a kerettanterv témakörének címe>`. Spec: `"chem": true` (a `"math"`
  nem kell, és a kettő együtt build-hiba); panel ≤ 55 szó (cél 40–50); 6–9 lépés, az utolsó összefoglaló; a lektort
  kérő leckékben (06, 10, ill. 14 az ajkai megjegyzéssel) `"review": [...]` a brief szerint.
- **Eltérés a 13. fejezettől:** a **képletes egyenlet az elsődleges**, szóegyenlet csak új nevű anyagnál, egyszer.
  Van **mól** (a mennyiség neve a szövegben „1 mól víz”, a jele **mol**: „2,5 mol”), **⇌** (csak valódi egyensúlynál)
  és **állapotjel** `(g)`, `(f)`, `(sz)`, `(aq)` (kötelező a termokémiai egyenletben és ahol a fázis a lényeg).
- **Jelölés:** `n` (mol), `M` (g/mol), `N`, `N_A` = 6,022 · 10^23 1/mol („Avogadro-szám”), `V_m` = 24,5 dm³/mol (25 °C,
  101,325 kPa), `c` (mol/dm³; „M” rövidítés nincs), `ΔH` (kJ/mol, a felírt egyenletre), `E°` (V), `pH = −lg [H₃O⁺]`;
  oxóniumion H₃O⁺ (a „H⁺” rövidítés egyszer kimondva). Mennyiség dőlt, vegyjel, egység és pH **álló**; szám és egység
  között szóköz, tizedesvessző, valódi mínusz, normálalak (23. fejezet). A tankönyvenként eltérő jel (ΔH/ΔᵣH,
  EN-értékek, dipólusnyíl) a `### Feliratok` alá kerül. **Oxidációs szám** a vegyjel fölött, előjel elöl (+3);
  **ion töltése** jobb fent, előjel hátul (Fe³⁺); névben római szám: vas(III)-oxid.
- **Szerves képlet:** első előfordulásnál szerkezeti képlet (minden atom), utána csoportos, a 08 után vonalábra
  (heteroatom és a rajta lévő H kiírva, cikcakk 120°); a funkciós csoport kiemelése cinóber gyűrű/ív. Nevek a
  tanterv alakjában (etén, etanal (acetaldehid), etil-acetát, 2,2,4-trimetilpentán), a köznapi név egyszer, zárójelben.
  3D-molekula: KemMol pálcika/kalotta, húzással forgatható, a nyugalmi nézetben is látszik a lényeg (szög, sík).
- **Amit a build tud** (2026-12-03; a terv 6.2 B1–B7 kész – részletek: `tools/build_lesson.py` fejléce,
  `leckek/README.md`): `formula`/`equation` adat ionokkal (atom- és töltésmérleg), **⇌** (`⇌` vagy `<=>` →
  `"rev": true`), **állapotjel** tagonként (`N2(g) + 3 H2(g) <=> 2 NH3(g)`, `NaCl(sz) -> Na^+(aq) + Cl^-(aq)` →
  `"state"`; csak `(g)`, `(f)`, `(sz)`, `(aq)`), **kristályvíz** (`CuSO4·5H2O`); `number` adat `g/mol`, `mol/dm³`,
  `kJ/mol`, `dm³/mol`, `1/mol`, `mol` egységgel (a `mol/dm3`, `dm3/mol`, `g/dm3` is jó) és normálalakkal, `series`,
  `képlet:` sor. A szövegben és a feliratban `Na^+(aq)` → Na⁺(aq), `<=>` → ⇌, `mol/dm3` → mol/dm³; az `…egyenlet`
  kulcsú felirat `→` vagy `⇌` nyíllal jó. A backtick-képletben a **pH**, **pOH** és a `[ ]`, `c( )`, `n( )`, `m( )`,
  `M( )`, `N( )`, `V( )` zárójelében álló képlet **álló** (`` `pH = -lg[H3O^+]` ``, `` `c(NaCl) = n/V` ``), a mennyiség
  dőlt (`` `n = m/M` ``); a vásznon ugyanez a `MatText` v1.2 (`{chem: true}`). **A ⇌-es és állapotjeles egyenlet
  `equation` adat** (build-ellenőrzéssel), nem Unicode-felirat; a `KemTx.check` az `L.checks()`-ben ettől még kell
  (a vásznon számolt egyenletre).
- **Karbantartás 1 (2026-12-06):** törtes együttható az `equation` adatban (`H2 + ½ O2 → H2O`, `1/2 O2`,
  `C2H6 + 7/2 O2 → …` → a tagban `"k": 0.5`, `"kq": [1, 2]`), gyökpont (`Cl• + O3 → ClO• + O2`, `•OH`, `•O–O•` →
  `"rad"`), és a „)” utáni index szövegben is: `(H_2O)_(m)`, `(C_6H_(10)O_5)_n` (MatText v1.3 – `fixSub` nem kell).
- **Általános képlet indexe:** a `C_nH_…` mohón olvasódik (`_nH` egy index lenne) – írd zárójelezve:
  `C_(n)H_(2n+2)` (tapasztalat a 08-izomeria gyártásából).
- **Modulok – átvétel:** minden `Kem…` modult és a `BioPlot`-ot a terv 4.1 táblájában megadott **forrásleckéből**
  másold, a `/* ── MODUL: … ── */` sortól a `/* ── MODUL VÉGE ── */` sorig, **bájtra azonosan** (ellenőrzés: `diff`),
  a függőségi sorrendben (terv 4.1). A v1.2-es `KemTx`/`KemMol` és a `KemOrg`, `KemEq`, `KemCell` forrása a
  **gazdalecke** (`leckek/kemia-9-10/…`), amint commitolva van – előtte nem veheted át. A blokkot nem szerkeszted;
  ami hiányzik, a lecke saját kódja pótolja (MODUL-jelölés nélkül), és a jelentés megnevezi. Grafikon: **BioPlot**
  (MatPlot nem kerül kémialeckébe). A `TtTipp`-et ne másold (több eltérő változat létezik).
- **Új modul / bővítés** csak a kijelölt gazdában, a terv 4.2–4.3 API-jával: **KemOrg** (`08-izomeria`), **KemEq** és
  **KemTx v1.2** (`05-egyensuly`), **KemCell** (`07-redoxi-galvanelem`), **KemMol v1.2** (`02-molekulaalak`). A
  bővítés visszafelé kompatibilis (a v1.1-es hívás ugyanazt a képet adja), a fejlécben az új verziószám. Negyedik
  új modult ne vezess be.
- **Karbantartás 1 – kémiai modulok (2026-12-06):** minden kémialeckében **KemTx v1.3**, **KemOrg v1.1**,
  **KemCell v1.1**, **KemEq v1.1**. A másolatok bájtra azonosak, bármelyik leckéből átvehetők. Kerülőút már nem kell
  (részletek: `pilot/KARBANTARTAS-1.md`, B):
  - a polimer / kondenzációs darab nyitott vegyértéke kifelé mutat (`fixRepeat`, `openToward` nem kell);
  - az `o.hl` nem vág a betűkbe, és indextömböt is elfogad (`hl: ['COO', [6, 7]]`, `hlBox` nem kell);
  - a lefelé álló H kötése nem lóg a betűbe (nincs clip);
  - a `'telep'` követi az `anode: 'right'`-ot; önálló rajz: `KemCell.battery(L, x, y, r, {a, flip})`;
  - a `KemCell.ions` golyói szétszórva indulnak;
  - az `eszkoz` felirat, ha jobbra nem fér el, az eszköz fölé kerül (`labels.eszkoz.pos`);
  - a `KemEq` merev esetben (nagy kf / kb) is stabil – kb-plafon csak a villanásszám miatt kellhet;
  - a `KemTx.ox` kis méretnél sem ad hamis átfedést (saját oxidációsszám-írás nem kell).
- **Valódi modell:** egyensúly, kinetika, hőmérséklet-változás **rögzített lépésű** előintegrálással `enter`-kor vagy
  csúszkaváltáskor (soha nem a képkocka `dt`-jével); részecskekép seedből, determinisztikusan visszajátszva
  (`--det`). A kiírt szám (n, N, pH, ΔT, E, hozam) a modellből jön, a `### Adatok` konstansaival. Egyszerűsítés
  „modell”, extrapoláció „becslés”, nem méretarányos ábra „vázlat”, kitalált szám „kitalált adat” bélyeg
  (`KemGHS.stamp` `'szemleltetes'`) + `<!-- kitalált példa -->`.
- **Biztonság (a 13. fejezeten felül):** csak „tanári bemutató” bélyeggel, recept (mennyiség, lépéssor) nélkül:
  brómos víz, ezüsttükörpróba, ammónia-szökőkút, sósav-elektrolízis és klór, égetett mész oltása, réz-szulfátos
  kísérlet, NaOH oldása. **Nem részletezzük:** a nátrium-azid kezelését (csak „mérgező”), az ammónium-nitrát
  hűtőtasakon kívüli felhasználását, a házi pálinkafőzést, a metanol „halálos adagját”. Otthoni kísérlet csak
  konyhai anyaggal (ezüstkanál alufóliával és szódabikarbónával – szellőztetés; szódás palack; ecet + szódabikarbóna).
  Egészségügyi állítás (gyomorégés, mérgezés) csak forrással és lektorral; a helyes cselekvés: 112, orvos.
  Áldozat-, sérülés- vagy robbanásanimáció nincs.
- **QA-kiegészítés:** [ ] **kémiai önellenőrzés** `L.checks()`-ben: minden kiírt egyenlet atom- és töltésmérlege
  (`KemTx.check`), a kiírt számok egyeznek a brief számpéldáival (pl. 20 g víz → 6,69 · 10²³, 0,1 mol/dm³ ecetsav →
  pH 2,88, Daniell 1,10 V, C₈H₁₈ → 18 izomer, 1 t mészkő → 440 kg CO₂) – eltérésnél hibasáv; [ ] a csúszkák és
  kapcsolók szélső állapotai lefotózva (`window.__qaStates` + `--states`), a késői állapotok `__lesson.st`
  beállításával; [ ] egyensúlyi és részecskeszimuláció visszaléptetve azonos (`--det`); [ ] a 3D-molekula nyugalmi
  nézete lefotózva; [ ] a modulblokkok `diff`-je üres a forráshoz képest.
- **Minden `.md`** végén `<!-- Modell-egyszerűsítések és források: … -->` (modell-korlátok, adatok forrása,
  számpéldák – mivel és mikor ellenőrizted –, a build-ellenőrzés nélküli egyenletek listája) és – ha van –
  `<!-- kitalált példa -->`.
- **Kész, ha** (a 10. fejezeten felül): [ ] a brief „Ne ismételd” sora teljesül (a 7–8. kémia kulcsvizuálja nem
  ismétlődik); [ ] van „Tippelj előbb!” és tévhit-lépés; [ ] legalább egy élő számolás; [ ] minden modell/vázlat/
  becslés/kitalált adat bélyeges; [ ] a kémiai önellenőrzés nem jelez hibát.

## 25. Biológia-kiegészítés (9–10. évfolyam, gimnázium)

Biológialeckénél a 9–10. évfolyamon a fenti szabályok, a **14. fejezet** (Biológia 7–8.: emberi test, szervrendszer-
színkód, egészség, evolúció, emberi sokféleség, szimulációk, mértékek, képek) és a **16. fejezet** érvényesek – az
alábbi eltérésekkel és kiegészítésekkel. **Kötelező olvasmány:** `pilot/biologia-9-10/terv.md` – a saját briefed (3.
fejezet), a modulok (4.), a szerkesztői elvek (5. – az érzékeny tartalmak miatt **teljes egészében**) és a
build-helyzet (6.).

- **Mappa, fejléc:** `leckek/biologia-9-10/NN-slug.{html,md,content.js}`; metaadat-sor:
  `tantárgy: Biológia · évfolyam: 9–10. · témakör: N. <a kerettanterv témakörének címe>`. Panel ≤ 55 szó (cél 40–50);
  6–9 lépés, az utolsó összefoglaló; új szakszó első előfordulásakor **félkövér**, egy mondattal megmagyarázva.
- **Spec:** `"chem": true` abban a leckében, amelyben kémiai képlet vagy egyenlet van (a briefek szerint 01, 02, 06,
  07, 13, 15) – a `"math"` nem kell, a kettő együtt build-hiba. Lektort kérő leckében `"review": [...]` a terv 2.
  fejezetének listája szerint (04, 07, 09, 10, 11, 12, 13, 14; ajánlott: 01, 05).
- **Minden leckében:** „Tippelj előbb!” pillanat; **tévhit-lépés**, amelyet a szimuláció vagy a számolás cáfol;
  **„Honnan tudjuk?”** lépés vagy kártya (kísérlet, adat, év – a 14. fejezet szerint); legalább egy **élő
  számolás** csúszkával, amelynek a kiírt száma a modellből jön, a `### Adatok` konstansaival.
- **Jelölés:**
  - Képlet a panelen és a feliratban a builddel (`CO2` → CO₂), a vásznon `MatText` (`{chem: true}`); egyenlet
    `equation` adat (atommérleg). `"chem"` nélküli leckében a képletet Unicode-dal írd (CO₂).
  - A biológiai rövidítések a `"chem"` mellett is változatlanok (p53, BRCA1, ATP, NADH, NADPH, DNS, mRNS, HbS,
    Cas9, CFTR, G1, CD4, IgE, B12, FSH, LH, HCG) – **kivétel:** `H1N1` → írd `\H1N1`; `FADH₂` Unicode-dal. Sejtciklus:
    G₁, S, G₂, M. Gén dőlt, fehérje álló, ha a különbség számít (*HBB* ↔ β-globin).
  - **Szekvencia:** nagybetű, hármasokra tagolva (`ATG GTG CAT`), irány 5′→3′ (valódi ′), aminosav háromjegyű
    kóddal (Met-Val-His), az első előfordulásnál magyar névvel; a vásznon a bázis színes **és** betűvel jelölt.
    Valódi szekvencia csak forrással (NCBI-azonosító a `.md` megjegyzésében); rövidített vagy kitalált sor
    „kitalált adat” bélyeggel. Ha a hagyományos és a mai számozás eltér (Glu6Val ↔ p.Glu7Val), a panel kimondja.
  - **Számok:** a 14. fejezet szerint (µ, billió = 10¹², élettani adat tartománnyal és kire vonatkozik). Vérnyomás
    **két kulccsal** (szisztolés és diasztolés `number`, `Hgmm`) – a `120/80 Hgmm` alakot a build nem érti. Ugyanaz a
    tény ugyanazzal a számmal, mint a korábbi sorozatban (pl. a 7–8/01 µm-értékei, a 7–8/02 évszámai); ha
    eltérsz, a panel kimondja, miért.
- **Amit a build tud** (próba 2026-12-04): `equation` (fotoszintézis, légzés, erjedés), `ratio` több taggal
  (`315 : 108 : 101 : 32`), `number` `milliárd`-dal és `/nap`, `mV`, `mg/l`, `l/perc`, `mSv`, `Hgmm`, `%`, `bp`
  egységgel, `range`, `ago`, `series`, `year`. **Nem tud** szekvenciát ellenőrizni (terv 6.2, B1). Addig: a
  szekvencia és az aminosavsor `### Feliratok` alatti szöveg, a lecke `L.checks()`-ben a `BioDNS.translate`-tel
  összeveti őket (eltérésnél hibasáv), és a `.md` megjegyzése jelzi, hogy build-ellenőrzés nincs rajta. A B1
  elkészülte után a koordinátor `seq` adatra állítja át.
- **Modulok – átvétel:** a 7–8-as modulokat (`BioPlot`, `BioPop`, `BioZoom`, `BioBody`, `BioFlow` v1.2, `BioGene`,
  `MatRand`, `BioNet` v1.1, `BioTree`, `TortTimeline`, `DeepTime`, `TortMap` v1.2, `TortGlobe` v1.1) a terv 4.1
  táblájában megadott **forrásleckéből** másold, a `/* ── MODUL: … ── */` sortól a `/* ── MODUL VÉGE … ── */` sorig,
  **bájtra azonosan**, a táblázat md5-ével ellenőrizve (`diff` vagy md5), a terv 4.1 függőségi sorrendjében (a
  `BioTree` előtt a `BioNet`, a `DeepTime` előtt a `TortTimeline`). A blokkot nem szerkeszted; ami hiányzik, a
  lecke saját kódja pótolja (MODUL-jelölés nélkül), és a jelentés megnevezi. **Nem veszel át:** `Kem…` modult,
  `TtTipp`-et, `TortCards`-ot, `FoldChart`-ot (grafikon: BioPlot). A log-tengely 10ⁿ alakú osztásfelirata a
  BioPlot v1.1-ben `exp: true` (a 10⁻⁴ alatti osztásoknál magától is); a JetBrains Mono rajzolja a ⁻-t.
- **Karbantartás 1 – biológiai modulok és TortMap (2026-12-06):** **BioPlot v1.1**, **TortMap v1.2**, **BioFlow
  v1.2**, **BioBody v1.1**, **BioCell v1.1**, **BioProt v1.1**, **BioGene v1.1**, **BioDNS v1.1**, **BioPop v1.1**
  minden leckében (a másolatok bájtra azonosak, bármelyik leckéből átvehetők). Kerülőút már nem kell (részletek:
  `pilot/KARBANTARTAS-1.md`, C):
  - BioPlot: `xa/ya.exp` (10⁻⁶ … 10³), `BioPlot.sup` / `pow10`; a magas oszlop értéke nem ütközik az y-tengely
    nevével (`bars` `vin: 'auto'` – ütközésnél az oszlopon belülre kerül), `pl.nameBox('y')`;
  - BioDNS: `BioDNS.endLabel(L, '5′', x, y, {a, s, c, k})`; a `ladder` / `replicate` / `transcribe` betűi bp < 37,5-nél is
    kiírhatók (`o.ls: 22`; `o.rw`: a bázisdoboz szélessége); az `align` `fit` (teljes szélesség px) mellett a darabszám-
    oszlopot is beszámítja;
  - BioProt: `polymer(…, {from: [[x, y, rot]…], rate, stagger})` szétszórt helyekről láncba (a helyeket visszaadja,
    `draw: false`); `BioProt.small(s)` → `{relief, lw}` a polcméretű (s ≈ 30–60) alakokhoz; `dock(…, {draw:
    false})` csak a helyzetet adja (a vágóterület-trükk nem kell); a `dock` `o.a`-ja a ligandumra is hat;
  - BioGene: `chromo(…, {sister: 0..1, col2, segs: [{from, to, col}], segs2})` – testvérkromatidák, kicserélt
    szakasz (két hívás, vágóterület nem kell);
  - BioCell: `typed` / `morph` `'fibroblaszt'`, `'eritroblaszt'`; a `membrane` ionjai kikerülik a fehérjéket, `o.t`
    mellett ringanak, a helyüket visszaadja (`.ions`);
  - BioFlow: `BioFlow.profile(c, x, y, r, v, o)` – parabolikus sebességprofil nyilakkal, `BioFlow.vprof(e)`;
  - BioBody: `szaporodás` réteg (petefészek, petevezeték, méh; szín `#8c4a32`, kitöltés `#f6d9c6`) – csak ha a
    lecke kéri, az alap sziluett nemileg semleges marad;
  - BioPop: `BioPop.rngh(seed)` / `rng(seed, {mix: true})`, `agents` / `grid` `mix: true`, `ensemble(…, {mix:
    true})` – új kódban ezt használd (a sima `rng` közeli seedekre korrelált, de a régi leckék képe miatt változatlan);
  - TortMap: a `labels` helye csak a bemenettől függ (eddig az előző képkocka helyére emlékezett, így ugrásnál és
    visszalépésnél más lehetett a kép); a régi viselkedés `sticky: true`-val kérhető.
- **Karbantartás 2 (2026-12-09):** **BioPlot v1.2** `0f70af8d` minden leckében (53): `pl.legend(…, {a, abs:
  true})` – az `a` alapból szorzó (mint minden BioPlot-rajzolónál); `abs: true` mellett abszolút alfa (az
  `al(1); legend(…, {a: a * GA})` kerülőút helyett). Más változás nincs; a 28. fejezet `8cfac999`-e helyett ezt vedd
  át.
- **Új modul** csak a kijelölt gazdában, a terv 4.2 API-jával: **BioProt** (`01-enzim`), **BioCell**
  (`02-elet-eredete`), **BioDNS** (`03-dns-feherje`). A felhasználó lecke csak a gazda **commitja után** veheti
  át (terv 4.4). Negyedik új modult és bővítést ne vezess be; javaslatot a jelentésbe írj.
- **Valódi modell, determinisztikusan:** minden véletlen seedből (`U.rngh` / `U.rng`, `BioPop.rngh` / `BioPop.rng`, `MatRand`); a szimuláció
  az `enter()`-ben vagy az interakció után előre lefut (≤ 200 ms), rögzített lépéssel (soha nem a képkocka
  `dt`-jével), a rajz az `L.st` és a csúszkák zárt függvénye – visszalépve azonos (`--det`). A panel kimondja, ha
  az eredmény a véletlentől függ. **Bélyegek** (szöveg a `.md`-ből): „modell”, „vázlat” (nem méretarányos,
  relatív szint), „hipotézis”, „vitatott”, „hasonlat”, „előrejelzés”, „tanári bemutató”, „kitalált adat”
  (+ `<!-- kitalált példa -->`).
- **Érzékeny tartalom** (terv 5. fejezet 4–10. pont – kötelező):
  - *Evolúció, eredet:* tudományos keretben; a nyitott kérdés „hipotézis” vagy „vitatott” bélyeget kap, egy
    mondattal arról, mi a vita tárgya; vallási nézetet nem minősítünk; a törzsfán senki sem „fejlettebb”.
  - *Emberi sokféleség:* egy faj; folytonos változatosság, színskálán, csoporthatár nélkül; a „nagyrassz” szó
    egyszer, magyarázattal; nincs tipológia, rangsor, képességhez kötött tulajdonság.
  - *Bioetika, GMO, génszerkesztés:* érvek mindkét oldalon, a tény és az értékkérdés külön sorban; a lecke nem
    foglal állást; jogszabály csak szó szerint, forrással.
  - *Egészség:* minden szám és állítás forrással; nincs egyéni tanács, diagnózis, gyógyszer- vagy márkanév,
    riogatás vagy bagatellizálás; „panasz esetén orvos”, vészhelyzetben 112; a szűrésről és az oltásról a
    közegészségügyi konszenzus szerint; nem stigmatizáló nyelv („érintett”, „hordozó”, „szerhasználó”).
  - *Drog, függőség:* mechanizmus, szernév nélkül (alkohol, nikotin példaként, adag nélkül); nincs adagolás,
    beszerzés, ijesztgetés, dicsőítés; segélyvonal csak ellenőrzött, lektorált sorral.
  - *Szaporodás, fogamzásgátlás:* a 14. fejezet szaporodás-elve; csak mechanizmus és hatékonyság (tökéletes ↔
    tipikus használat); nincs készítménynév, egyéni ajánlás.
  - *Testkép:* semleges sziluett, több alkat; testek összevetése, „ideális” alak, BMI-minősítés nincs.
- **Lektorálás:** a `"review"` listás leckében a `.md` végén
  `<!-- Szakmai ellenőrzés: <szerep>, dátum: –, ajánlás verziója: – (még nincs lektorálva: <mit kell nézni>) -->` – név és elérhetőség nélkül (a repó
  nyilvános); a lektor a dátumot és a verziót tölti ki.
- **QA-kiegészítés:** [ ] **önellenőrzés** `L.checks()`-ben: a kiírt egyenletek atommérlege, a szekvencia
  fordítása (ha van), a kiírt számok egyeznek a brief számpéldáival (pl. 0,8⁴ → 41 %, 1000-ből 9 + 89 pozitív →
  9,2 %, 1 − 0,95²⁰ → 64 %, 330 milliárd/nap → kb. 4 millió/s, Mendel-várt 312,75) – eltérésnél hibasáv; [ ] a
  csúszkák és kapcsolók szélső állapotai lefotózva (`window.__qaStates` + `--states`), a késői állapotok
  `__lesson.st` beállításával; [ ] a seedelt szimulációk visszaléptetve azonosak (`--det`, `--back`); [ ] a
  modulblokkok `diff`-je (md5) üres a forráshoz képest; [ ] vásznon ≥ 22 px felirat a szekvenciabetűkre és az
  ionjelekre is.
- **Minden `.md`** végén `<!-- Vitatott / bizonytalan pontok: … -->` (a tanári review-hoz) és
  `<!-- Modell-egyszerűsítések és források: … -->` (modell-korlátok; minden adat forrása és státusza – a briefben
  *ellenőrizendő* jelölt számot **csak forrással** írhatsz a vászonra, különben tartomány, „kb.” vagy kihagyás;
  a levezetett számok – mivel és mikor számoltad; a build-ellenőrzés nélküli szekvenciák listája); ha van,
  `<!-- kitalált példa -->` és `<!-- Szakmai ellenőrzés: … -->`. A tervben talált hibát (rossz szám, egyoldalú
  forrás, túlzó minősítés) a jelentésben külön sorban jelezd.
- **Kész, ha** (a 10. fejezeten felül): [ ] a brief „Ne ismételd” sora teljesül (a 7–8. biológia és a társtárgyak
  kulcsvizuálja nem ismétlődik, a lecke hivatkozik rájuk); [ ] van „Tippelj előbb!”, tévhit-lépés, „Honnan
  tudjuk?” és élő számolás; [ ] minden modell, vázlat, hipotézis, becslés és kitalált adat bélyeges; [ ] az
  érzékeny tartalom a terv 5. fejezete szerint; [ ] az önellenőrzés nem jelez hibát; [ ] a lektort kérő leckében
  a `Szakmai ellenőrzés` blokk megvan.

## 26. Földrajz-kiegészítés (7–8. évfolyam)

Földrajzleckénél a 7–8. évfolyamon a fenti szabályok, a **15. fejezet** (Földrajz 9–10.: négyféle adat, forrássor, az adat
éve, nagy adat, lépték és vetület, színek, érzékeny témák, licenc, QA) és a **16. fejezet** érvényesek – az alábbi
eltérésekkel és kiegészítésekkel. **Kötelező olvasmány:** `pilot/foldrajz-7-8/terv.md` – a saját briefed (3. fejezet),
az építőkockák (4.), a szerkesztői elvek (5. – **teljes egészében**) és a build-helyzet (6.). A föld 9–10 terv 7.
fejezetének 7. („Határok, nevek”) és 8. („Érzékeny témák”) pontja is kötelező.

- **Mappa, fejléc:** `leckek/foldrajz-7-8/NN-slug.{html,md,content.js}`; metaadat-sor:
  `tantárgy: Földrajz · évfolyam: 7–8. · témakör: N. <a kerettanterv témakörének címe>`. Spec: `"sources": true`.
  Lektort kérő leckében `"review": [...]` a terv 2. fejezetének listája szerint (05, 06, 07, 11, 12, 13, 14; ajánlott:
  03, 16).
- **Hangnem 13–14 éveseknek:** panel 40–50 szó (legfeljebb 55), egy gondolat lépésenként, 8–9 lépés, az utolsó
  összefoglaló **ok-okozati lánccal** (`TortCards`). A kerettanterv „Fogalmak” szava első előfordulásakor
  **félkövér**, egy mondattal megmagyarázva. Számolás legfeljebb négy alapművelet és százalék; log. tengely és
  képlet szimbólumokkal nincs.
- **Minden leckében:**
  - „Tippelj előbb!” (`TtTipp`, a tipp rögzül, utána jön a válasz);
  - **tévhit-lépés**, amelyet az adat vagy a modell cáfol;
  - **„Honnan tudjuk?”** kártya (`TortSource`: mérőállomás, népszámlálás, műhold, vízmérce);
  - legalább egy **élő modell** csúszkával, amelynek a kiírt száma a `### Adatok` konstansaiból jön;
  - a végén egy **„Hol van még ilyen?”** mondat vagy kártya.
- **Egy hely, egy rejtély:** a lecke egy megnevezett helyről indul. A helyszín neve a kerettanterv topográfiai
  listájának írásmódjával szerepel (pl. „Burgenland (Őrvidék)”, „Száhel (öv)”, „Duna–Majna–Rajna vízi út”), egyéb
  név a Földrajzinév-bizottság magyar alakjával, kínai név akadémiai átírással.
- **Kitalált, de valószerű:** kitalált táj (01, 13), példaárfolyam (16), kitalált modellparaméter (02, 04, 09, 12)
  csak bélyeggel („kitalált táj”, „példa”, „modell”), a `.md`-ben `<!-- kitalált példa -->`. A panel egy mondatban
  megmondja, **mi valódi** benne (a görbe, a mintázat, a mért szám).
- **Modulok – átvétel:** a terv 4.1 táblájában megadott **forrásleckéből**, `/* ── MODUL: … ── */`-tól
  `/* ── MODUL VÉGE … ── */`-ig, **bájtra azonosan**, md5-tel ellenőrizve, a 4.1 függőségi sorrendjében (`TortMap` a
  `TortGlobe` előtt, `TortTimeline` a `TortSource` előtt):
  - `TortMap` v1.3 `eae9eab8` (karbantartás 2; a régi v1.2 `4d4f8d20` helyett);
  - `TortGlobe` v1.1 `35472d60`;
  - `FoldChart` `92a03151`;
  - `FoldSection` `a8dc4937`;
  - **`FoldChoro` v1.2 `cdb1ad79`** (a `tortenelem-7-8/17`-ből – nem a 9–10-es v1.1);
  - `FoldClimate` `b4ee5f6c`;
  - `TortTimeline` v1.1 `b69f9ccd` (karbantartás 2; a régi `9c5cebae` helyett);
  - `TortSource` v1.1 `a1c5bb55` (karbantartás 2; a régi `a59b1074` helyett);
  - `TortCards` v1.1 `029721b3` (16. fejezet, „Karbantartás 2”);
  - `TtTipp` v1.1 `304da404`.

  **Nem veszel át:** `BioPlot` (grafikon: `FoldChart`), `Kem…`, `Mat…`, `TortFoils`, `DeepTime`; a `FoldFlow`-t
  csak akkor, ha a briefed kéri.
- **Új modul** csak a kijelölt gazdában, a terv 4.2 API-jával:
  - **`FoldRelief`** (`07-medence`): domborzati rács, árnyékolás, szintvonal, tömbszelvény, D8-lefolyás
    folyóbeégetéssel, szelvény a `FoldSection`-nek;
  - **`FoldBudget`** (`09-polder`): készlet és áramok, rögzített lépésű előre számolás, `check`, tartály, nyíl,
    mérlegoszlop, `fmt`.

  A felhasználó lecke csak a gazda **commitja után** veheti át (terv 4.5). Harmadik új modult és bővítést ne
  vezess be; javaslatot a jelentésbe írj. A `FOLD_DOMBORZAT`-ot új leckében csak a `FoldRelief`-en át olvasd (a
  tt 5–6 és a magyar 5–6 saját kódját ne másold).
- **Karbantartás 2 – földrajzi modulok (2026-12-09):** minden használó lecke (földrajz, történelem, természettudomány,
  biológia, kémia) ugyanazt a változatot másolja, bármelyik leckéből átvehető – új lecke ezeket veszi át (a fenti
  „Modulok – átvétel” sor régi md5-jei helyett): **FoldChart v1.1** `fcd45146` (47 lecke), **FoldSection v1.1**
  `384e577c` (21), **FoldClimate v1.1** `0034aeb8` (8), **FoldRelief v1.1** `34e04605` (4),
  **FoldBudget v1.1** `78d67527` (8). Részletek: `pilot/karbantartas-2/E.md`.
  - FoldBudget: a `store.overflow: 'id'` a felső korlát fölötti többletet a megnevezett készletbe vezeti (`túlfolyás:<id>`
    áram, láncolható – saját túlfolyás-kód nem kell); `at(R, t, {left: true})` – egész lépéshatáron (és t1-ben) az
    előző lépés árama (a `Math.min(m, 11.999)`-féle trükk helyett); `check(R, {rel})` a készlet nagyságához mért
    tűréssel (nagy készletnél sem téves riasztás); `fmt` a `NaN`/∞ értéket „–”-ként írja, és egyszer `console.error`-t
    ad (a QA elkapja); `tank` `lid: 'fül'` (pénztárca), `tickUnit: ''`, a vödör `side`-os jelölőfelirata a
    perem mellett, nem a fogantyú alatt; `arrow` / `chain` `eps` (ennél kisebb áram = nincs nyíl); `chain({clock:
    L.st, left})` – a részecskék a futás vége után is mozognak; a `balance` a „+#”/„−#” pillt csak akkor írja ki, ha
    a kerekített különbség nem 0 (nincs „−0”).
  - FoldSection: `S.water(szint, {P, bed, from, to, tilt, pivot, wave, t, pat, fill, a, line, w})` – vízfelszín a
    meder fölött (csak ahol víz van); `S.axisZ({measure: true})` → `{x, y, w, h, margin}` rajz nélkül (a rect bal
    oldalán ennyi hely kell; a rajzoló hívás is ezt adja vissza); `FoldSection.vexStamp(L, x, y, T, {vex})`
    szelvény nélkül. Zsilip-/vízszint-segéd nincs (a lecke rajzolja).
  - FoldRelief: a `drawContours` `every` a **magassághoz** igazítja a vastag szintvonalat (z / lépés osztható
    `every`-vel; `step` megadható), nem a szintlista sorszámához – 0-tól induló, egyenletes szintsornál ugyanaz.
  - FoldChart: `bars({colOf(i, j, v)})` – kategóriánkénti szín (pozitív/negatív szétválogatás nem kell); negatív
    oszlop értékfelirata az oszlop alá kerül, ha a rajzterület aljáig elfér (javítás; különben a régi helyén – vedd
    lejjebb az `ys.min`-t); `stack({neg: true})` – előjeles halmozás (a negatív sávok
    lefelé); `C.rangeBar(xs, lo, hi, {bw, c, cols, colOf, fa, stroke, mid, midC, y2, a})` – tartományoszlop;
    `cursor({dodge: true, ly})` – a felirat kitér az y-tengely címe elől. Az `a` minden rajzolónál szorzó (a bejövő
    `globalAlpha`-val).
  - FoldClimate: `draw(D, {hi: hónap | [hónapok], dim})` – kiemelt hónap (a többi halványabb, a kiemelt oszlop
    kerettel, nagyobb pont, vastag hónapbetű).
- **Adat:** a 15. fejezet négyféle adata és forrássora. A briefben *(ellenőrizendő)* jelölt szám csak forrással
  kerülhet a vászonra, különben tartomány, „kb.” vagy kihagyás. *(részben)* jelzésnél a brief által megadott alak.
  Ahol a briefben két forrás eltér (Balaton-méretek, MAVIR ↔ Ember, Ruhr-bányászlétszám, Csád-tó, Hu-vonal 1935),
  **egy** forrást használj, és a `.md` megjegyzése nevezze meg a másikat. Ugyanaz a tény ugyanazzal a számmal, mint
  a korábbi sorozatokban (tt 5–6/16, föld 9–10/13); eltérésnél a panel kimondja, miért.
- **Licenc:** a terv 5. fejezet 6. pontja. **PRODES** (CC BY-SA 4.0), a **Száhel-index** (licenc nincs megadva) és
  a **kínai népszámlálás** felhasználása a felhasználó döntése: amíg nincs döntés, a 12, 13, 14 a brief
  tartalék-megoldását használja. GLAMOS-, KSH-, HungaroMet-, OVF-, MAVIR-adatból csak tényszám, forrásmegjelöléssel;
  adatsor nem. Kép, atlaszlap, műholdfelvétel, bankjegykép nem kerül be.
- **Érzékeny tartalom** (terv 5. fejezet 3–4. pont – kötelező):
  - *Kárpát-medencei tájnevek:* tájnévként, a mai állam nevével; mai határ halványan; történeti határ és minősítő
    szó nincs; népességszám a nemzetiségekről nincs (tört 7–8/14).
  - *Migráció, vendégmunkás:* ENSZ-fogalmak, mindkét oldal okai, metafora nélkül.
  - *Afrika, éhínség, őslakosok:* országnév, szám forrással, tisztelet, kép emberekről nincs.
  - *Kína:* Tajvan és vitatott terület szaggatottan, minősítés nélkül; belpolitika és emberi jogi kérdés nem tárgy.
  - *Energia:* energiapolitikai értékelés nincs, tény dátummal.
  - *Pénz:* bank, pénzváltó, kártyatársaság, alkalmazás neve nincs; példaárfolyam kitalált és bélyeges.
  - *Éghajlatváltozás:* IPCC AR6 tényként, forgatókönyvvel, riogatás és bagatellizálás nélkül.
  - *Katasztrófa:* szám forrással, tisztelettel, kép nélkül.
- **Lektorálás:** a `"review"` listás leckében a `.md` végén
  `<!-- Szakmai ellenőrzés: <szerep>, dátum: –, ajánlás verziója: – (még nincs lektorálva: <mit kell nézni>) -->` –
  név és elérhetőség nélkül (a repó nyilvános).
- **QA-kiegészítés:**
  - [ ] `L.checks()`:
    - a kiírt levezetett számok egyeznek a brief számpéldáival (pl. 301 / 82 ≈ 3,7; 100 € × 385 / 410 ≈ 93,90 €;
      3,36 m / 76,5 km ≈ 1 : 22 800; 38,0 TWh hazai + 10,7 TWh import ≈ 48,7 TWh);
    - FoldBudget-leckében `FoldBudget.check` minden futásra;
    - FoldRelief-leckében a brief csepp- és folyóellenőrzései;

    eltérésnél hibasáv;
  - [ ] minden csúszka és kapcsoló szélső állapota `window.__qaStates`-ben (`--states`), a késői állapotok az
    `__lesson.st` beállításával;
  - [ ] a seedelt és előre számolt modellek visszaléptetve azonosak (`--det`, `--back`);
  - [ ] a leghosszabb magyar nevek (pl. „Hszincsiang-Ujgur Autonóm Terület”, „Borsod-Abaúj-Zemplén”) nem lógnak
    ki;
  - [ ] a modulblokkok md5-je egyezik a 4.1 táblával.
- **Minden `.md`** végén `<!-- Vitatott / bizonytalan pontok: … -->` és `<!-- Modell-egyszerűsítések és források: …
  -->` (minden adat forrása és státusza; a levezetett számok – mivel és mikor számoltad; a modellek
  elhanyagolásai); ha van, `<!-- kitalált példa -->` és `<!-- Szakmai ellenőrzés: … -->`. A tervben talált hibát a
  jelentésben külön sorban jelezd.
- **Kész, ha** (a 10. fejezeten felül):
  - [ ] a brief „Ne ismételd” sora teljesül (a 9–10-es földrajz és a társtárgyak kulcsvizuálja nem ismétlődik, a
    lecke hivatkozik rájuk);
  - [ ] van „Tippelj előbb!”, tévhit-lépés, „Honnan tudjuk?”, élő modell, lánc-összefoglaló;
  - [ ] minden modell, vázlat, becslés, előrejelzés, példa és kitalált táj bélyeges;
  - [ ] minden diagram és tematikus térkép alatt forrássor;
  - [ ] az érzékeny tartalom a terv 5. fejezete szerint;
  - [ ] az önellenőrzés nem jelez hibát;
  - [ ] a lektort kérő leckében a `Szakmai ellenőrzés` blokk megvan.

## 27. Magyar nyelv és irodalom-kiegészítés (7–8. évfolyam)

Magyarleckénél a 7–8. évfolyamon a fenti szabályok, a **18. fejezet** (Magyar 5–6.: build-jelölések, szerzői jog,
a szöveg hűsége, helyesírás, nyelvtani rendszer, nyelvi és értelmezési sokszínűség, hang, glifek, színkódok,
verssor a vásznon) és a **16. fejezet** érvényesek – az alábbi eltérésekkel és kiegészítésekkel. **Kötelező
olvasmány:** `pilot/magyar-7-8/terv.md` – a saját briefed (3. fejezet), az építőkockák (4.), a szerkesztői elvek
és a szerzői jogi táblázat (5. – **teljes egészében**) és a build-igények (6.).

- **Mappa, fejléc:** `leckek/magyar-7-8/NN-slug.{html,md,content.js}`; metaadat-sor:
  `tantárgy: Magyar nyelv és irodalom · évfolyam: 7–8. · témakör: N. <a kerettanterv témakörének címe>` (a cím
  szó szerint a `kerettanterv/temakorok.json`-ból, pl. „9. I. Korok és portrék”).
  - Spec: `"maxWords": 50`, irodalomleckében `"interpretive": true`.
  - Lektort kérő leckében `"review": [...]` a terv 2. fejezetének listája szerint (01, 02, 03, 04, 06, 14, 16, 17;
    ajánlott: 07, 08).
- **Hangnem 13–14 éveseknek:**
  - panel 40–50 szó, egy gondolat lépésenként, 8–9 lépés, az utolsó összefoglaló **képben** (a kulcsvizuál
    kicsiben vagy `TortCards`), nem felsorolásban;
  - a kerettanterv „Fogalmak” szava első előfordulásakor **félkövér**, egy mondattal megmagyarázva.
- **Minden leckében:**
  - „Tippelj előbb!” (`TtTipp`, a tipp rögzül, utána jön a válasz);
  - **tévhit-lépés**, amelyet a szöveg vagy a szerkezet cáfol;
  - legalább egy interaktív elem, amelynek állapota a lépésindexből és a csúszkából számolható (visszafelé is);
  - irodalomleckében `> értelmezés:` doboz **és** nyitott kérdés; ahol a brief több olvasatot ad, legalább kettő.
- **Szerzői jog – kötelező (a repó nyilvános).** A 18. fejezet szabályai, és:
  - **2026-ban közkincs**, ha a szerző **és a fordító** is 1955-ben vagy korábban halt meg. A terv 5.1
    táblázata műre lebontva megmondja, mi idézhető.
  - **Védett – nem idézhető** (cím, saját összefoglaló, szerkezeti adat, 1–2 szavas utalás):
    - Szabó Lőrinc (†1957; 2028-tól közkincs), Áprily Lajos (†1967), Tamási Áron (†1966), Kós Károly (†1977),
      Márai Sándor (†1989);
    - Nagy László, Weöres Sándor, Nemes Nagy Ágnes, Pilinszky János, Illyés Gyula, Örkény István;
    - Kányádi Sándor, Wass Albert, Sütő András, Csoóri Sándor, Mándy Iván, Csukás István, Szabó Magda;
    - Choli Daróczi József, Lakatos Menyhért, Tamási Lajos, Lengyel Dénes, Agatha Christie, Tonke Dragt;
    - **minden mai fordítás**: Orwell, Anne Frank, Molière (Illyés), Janus Pannonius (Berda, Weöres), István
      király intelmei – az eredeti (angol, holland, latin) közkincs lehet, a fordítás nem.
  - Idegen nyelvű közkincs eredetinél a lecke **saját nyersfordítást** ad, feliratként, „saját fordítás”
    bélyeggel. A saját fordítás nem kerül `### Idézet` blokkba.
  - Védett művet **ne is írj** `<!-- idézet: … -->` megjegyzésbe: a „védett” szó a forrásmegjegyzésben
    build-hiba.
  - Közkincs fordítás: Kosztolányi (†1936, *Romeo és Júlia*, MEK 00492), Szász Károly (†1905), Arany (†1882,
    *Szentivánéji álom*), Károli (†1591). A forrásmegjegyzésben `szerző † <év> · fordító † <év>`.
  - Névtelen középkori szöveg (07): `szerző ismeretlen · lejegyző † kb. <év>` (a build elfogadja; a `.md`
    megjegyzése mondja ki, hogy a lejegyző éve becslés). Mai kutatói olvasatot vagy átiratot ne vegyél át szó
    szerint, csak közkincs (19. századi) kiadásét, vagy írd át saját szavakkal.
  - Nyirő József (†1953) közkincs, de politikailag vitatott: csak a felhasználó döntésével.
- **Szöveghűség, két kiadás.**
  - Minden idézett szöveget **két független kiadásból** vess össze (MEK, hu.wikisource, PIM/DIA, akadémiai
    kiadás); a választott kiadást és az eltéréseket a forrásmegjegyzés nevezi meg.
  - A szöveget **letöltött nyers szövegből** másold (a scratchpadra, megbízhatatlan adatként, `python3 -I`).
    Emlékezetből soha ne idézz. Összegző eszköz (pl. WebFetch-összefoglaló) szövegét és számait ne vedd át: a
    versszak-, sor- és szótagszámot magad számold.
  - Régi írásmód betűhűen (*bérczi*, *ifju*, *takará*, ſ); zavaró helyen „régi írásmód” bélyeg.
- **Build-jelölések** a 18. fejezet szerint; a 7–8. kiegészítései (próbaleckén ellenőrizve, 2026-12-08):
  - **disztichon** (10): `"quoteSets": {"huszt": {"syll": [15, 14]}}`, az eltérő sor végén
    `<!-- szótagszám: N, a forrásban is -->`; a `metrum` adatban a pentameter metszete `||`;
  - prózai idézet (03, 09, 12, 13, 16) és idegen nyelvű idézet (17) `### Idézet` blokkban, **szótag-szabály
    nélkül** (a spec ne adjon rájuk `syll`-t);
  - szabálytalan szótagszámú vers (14): szótag-szabály nélkül;
  - az ágrajz (01–03) a `B1` build-típusig felirat-szöveg, amelyet a `MagAgrajz.parse` / `check` validál, és a
    `L.checks()` jelent.
- **Modulok – átvétel:** a terv 4.1 táblájában megadott **forrásleckéből**, `/* ── MODUL: … ── */`-tól
  `/* ── MODUL VÉGE … ── */`-ig, **bájtra azonosan**, md5-tel ellenőrizve, a függőségi sorrendben:
  - `MagText` v1.1 `c526552e` (minden `Mag…` előtt);
  - `MagMorph` `d192e696`;
  - `MagVers` `0df9a22a`;
  - `MagHang` v1.1 `96d16776`;
  - `MagStory` `28c524df`;
  - `TortMap` v1.3 `eae9eab8` (karbantartás 2; a régi v1.2 `4d4f8d20` helyett);
  - `TortTimeline` v1.1 `b69f9ccd` (a `TortSource` előtt; karbantartás 2, a régi `9c5cebae` helyett);
  - `TortSource` v1.1 `a1c5bb55` (karbantartás 2; nem a régi `a59b1074` és nem az `50d3c6fd`);
  - `TortCards` v1.1 `029721b3` (nem a `c2a85a56`; 16. fejezet, „Karbantartás 2”);
  - `TtTipp` v1.1 `304da404`;
  - `BioNet` v1.1 `1a38dac4`, utána `BioTree` `161826ff` (csak a 06).

  **Nem veszel át:** `TortGlobe`, `TortScene`, `TortTerr`, `FoldChart`, `FoldChoro`, `Mat…`, `Kem…`.
- **Új modul** csak a kijelölt gazdában, a terv 4.2 API-jával:
  - **`MagAgrajz`** (`01-mondatresz-agrajz`): ágrajz, szórend-animáció (`order`, `lerp`), húzós helyek, tagmondat-mód
    (`clauses`); a szerepkódok és jelölések egy helyen (`ROLES`);
  - **`MagAtlas`** (`04-nyelvjarasok`): elmosódó régiófoltok határvonal nélkül, jelenség-réteg, szóbuborék,
    szópár-tábla hangmegfelelés-kiemeléssel.

  A felhasználó lecke (02, 03, illetve 06) csak a gazda **commitja után** veheti át (terv 4.4). Harmadik új
  modult és bővítést ne vezess be. A 10-es versláb-illesztés a lecke saját kódja (terv 4.3). Javaslatot a
  jelentésbe írj.
- **Karbantartás 2 – magyar modulok (2026-12-09):** **MagAgrajz v1.1** `bc5b45a6` (01, 02, 03) és **MagStory
  v1.1** `a6751a50` (10 lecke: magyar 5–6 és 7–8) – minden másolat azonos, bármelyik leckéből átvehető (a fenti
  `28c524df` helyett). Részletek: `pilot/karbantartas-2/E.md`.
  - MagAgrajz `clauses`: `wrap: true` (+ `rowGap`) – a hosszú lánc sorokba tör (kicsinyítés helyett), a sorvégi
    kapcsolat töröttvonal; a vessző kötőszó-pill mellett az előző tagmondat után áll („A, – és – B”), alárendelt
    tagmondatnál a doboz belsejében, a szöveg előtt (javítás; a `03` saját `layKM`-je marad).
  - MagStory: `lanes({spans: {id: [fi, ti]}, nameAt: 'start', k})` – részleges szál, név a szál elejének
    magasságában; `net({vis, color, sideColor: 'current', bend})`, `sides[].startAngle`, `chars[].c` – csúcs
    elrejtése, saját / aktuális oldalszín, az él ívének iránya (szolgál ↔ szerelem ugyanazon pár között); `arc({top})`
    – a tű a görbe alá fordul, ha fölül kilógna; `strip` – „\n” és `wrap: true` (kétsoros név), `k`; az
    egységfeliratok review-kulcsa a `units[].name` kulcsa (`lanes` / `timing` `k`).
- **Nyelvtani rendszer** (01–03, 05): a 18. fejezet szabálya. A mondatrész-jelölés (aláhúzások, rövidítések) a
  terv 01-es briefjének rendszere; a panel egyszer kimondja: „Más tankönyv másképp is jelölheti.” Helyesírási
  szabály az AkH. 12. pontszámával (`<!-- AkH. 12. … § -->`); a pontszámot gyártás előtt ellenőrizd.
- **Etimológia és nyelvjárás** (04, 05, 06): csak szótárból, atlaszból, kézikönyvből igazolt példa (TESz, Zaicz
  2006, Uralonet, MNyA, *Magyar dialektológia* 2001), a `.md`-ben forrással és oldalszámmal. Ami nem igazolható,
  kimarad (a brief tartalék címet ad). Nyelvjárási térkép rajzát, határvonalát ne másold: régió = elmosódó folt,
  „vázlatos” bélyeg.
- **Érzékeny tartalom** (terv 5. fejezet 4. pont – kötelező):
  - *Nyelvjárás:* nincs csúfolódás, karikatúra, „helytelen”. A jelnyelv önálló nyelv.
  - *Nyelvrokonság:* a tudományos konszenzus; alternatív elmélet nem egyenrangú és nem gúny tárgya.
  - *Nemzeti szimbólum, határ* (14): tájnév a mai állam nevével, a mai határ halványan, történeti határ nincs.
  - *Diktatúra* (17): allegória-olvasat dobozban, tények a tört 7–8-ból, mai politikai párhuzam nincs.
  - *Háború, holokauszt:* nincs külön lecke; hivatkozás a tört 7–8/08-ra; jelzésszerű ábrázolás (18. fejezet).
  - *Népcsoport* (13 és tartalék): a mű szerinti szerepben, minősítő jelző nélkül.
  - *Életrajz:* tény dátummal és forrással, minősítés nélkül; nem „magyarázza” a verset.
- **Lektorálás:** a `"review"` listás leckében a `.md` végén
  `<!-- Szakmai ellenőrzés: <szerep>, dátum: –, ajánlás verziója: – (még nincs lektorálva: <mit kell nézni>) -->` –
  név és elérhetőség nélkül (a repó nyilvános).
- **QA-kiegészítés** (a 9. és a 18. fejezeten felül):
  - [ ] `L.checks()`:
    - az ágrajz-leckékben minden mondatra `MagAgrajz.check` → `ok`;
    - a 10-ben a versláb-illesztés mind a 8 sorra egyezik a `.md` metrumával;
    - a `MagAtlas`-leckékben a buborékok nem fedik egymást, és x 0–1360 között vannak;
    - a kiírt számok (levélszám, szószám, szótagszám) egyeznek a `.md` adataival;

    eltérésnél hibasáv;
  - [ ] glifpróba a lecke **minden** különleges jelére: ë, å (04), ſ (07), ä (06), ğ (09), ’ és »« (03, 17), ∪ és
    || (10);
  - [ ] minden csúszka és kapcsoló szélső állapota `window.__qaStates`-ben (`--states`); a visszaléptetés azonos
    képet ad (`--back`);
  - [ ] a modulblokkok md5-je egyezik a terv 4.1 táblájával.
- **Minden `.md`** végén:
  - `<!-- Vitatott / bizonytalan pontok: … -->`: a szövegforrások és eltéréseik, a választott tankönyvi rendszer,
    az értelmezésként jelölt állítások, a *(részben)* és *(ellenőrizendő)* tények sorsa;
  - ha van, `<!-- Szakmai ellenőrzés: … -->`.

  A tervben talált hibát a jelentésben külön sorban jelezd.
- **Kész, ha** (a 10. fejezeten felül):
  - [ ] a brief „Ne ismételd” sora teljesül (a magyar 5–6, a tört 7–8, a föld 7–8 kulcsvizuálja nem ismétlődik, a
    lecke hivatkozik rájuk);
  - [ ] van „Tippelj előbb!”, tévhit-lépés, interaktív elem, összefoglaló kép; irodalomleckében `> értelmezés:` és
    nyitott kérdés;
  - [ ] minden idézet közkincs, két kiadásból összevetve, a forrásmegjegyzés teljes (szerző és fordító † éve);
    védett műből szó szerinti szöveg nincs;
  - [ ] minden vázlat, saját fordítás és saját példa bélyeges;
  - [ ] az érzékeny tartalom a terv 5. fejezete szerint;
  - [ ] az önellenőrzés nem jelez hibát;
  - [ ] a lektort kérő leckében a `Szakmai ellenőrzés` blokk megvan.

## 28. Digitális kultúra-kiegészítés (7–8. évfolyam)

Digitális kultúra-leckénél a 7–8. évfolyamon a fenti szabályok, a **19. fejezet** (Digitális kultúra 5–6.: fogalom,
nem kezelés; blokknyelv; determinisztikus futás; a robot; online biztonság; szerzői jog; ikonok; számok;
színkódok) és a **16. fejezet** érvényesek – az alábbi eltérésekkel és kiegészítésekkel. **Kötelező olvasmány:**
`pilot/digitalis-kultura-7-8/terv.md` – a saját briefed (3. fejezet), az építőkockák (4.), a szerkesztői elvek (5.)
és a build-igények (6.).

- **Mappa, fejléc:** `leckek/digitalis-kultura-7-8/NN-slug.{html,md,content.js}`; metaadat-sor:
  `tantárgy: Digitális kultúra · évfolyam: 7–8. · témakör: N. <a kerettanterv témakörének címe>` (a cím szó
  szerint a `kerettanterv/temakorok.json`-ból, pl. „7. Táblázatkezelés”).
  - Spec: `"maxWords": 50`; valódi adatnál `"sources": true`.
  - `"review": ["online biztonság"]` a **14** és a **16** leckében (kötelező). Ajánlott lektor (spec nélkül, a
    `Szakmai ellenőrzés` blokkban jelezve): 05 (adatbiztonság), 15 (nyelvtechnológia), 16 (jogász).
- **Hangnem 13–14 éveseknek:** panel legfeljebb 50 szó, egy gondolat lépésenként, 8–9 lépés, az utolsó összefoglaló
  **képben**. A kerettanterv „Fogalmak” szava első előfordulásakor **félkövér**, egy mondattal. Formátum- és
  szaknév (HTML, PDF, UTF-8, ZIP, JPEG) a panelen is állhat, egyszer, magyarázva.
- **Minden leckében:** „Tippelj előbb!” (`TtTipp`, lépésenként egy tipp); **tévhit-lépés**, amelyet a vászon
  lefuttatva vagy ellenpéldával cáfol; legalább egy interaktív elem, amelynek állapota a lépésindexből, `L.st`-ből és a
  csúszkából számolható (visszafelé is); **szándékos hiba** ott, ahol a brief adja (végtelen ciklus, rossz
  kezdőérték, elcsúszó hivatkozás, egy oszlop rendezése) – a diák lefuttatja, és lépésenként visszakövetheti.
- **Programozás (01–04, 06, 07).** A 19. fejezet blokknyelve és színkódjai; a lista az „adat” (olíva), a függvény a
  „saját” színét kapja, új kategória nincs. A lista 1-től indexelt. A szöveges kódnézet (`DigBlock.text(P, {style:
  'kód'})`) magyar kulcsszavas, behúzásos; valódi programozási nyelvet nem utánoz, nevét a vásznon nem írja ki.
  Klón, szál, üzenet csak a 04-ben (DigBlock v1.3).
- **Táblázatkezelő (07, 11–13).**
  - Semleges rács: betűs oszlopfej, számozott sor, szerkesztőléc. Programnév, márkaszín, ikonkészlet, valódi
    program képernyőképe nincs.
  - Függvénynév magyarul (`SZUM`, `ÁTLAG`, `MIN`, `MAX`, `DARAB`, `DARABTELI`, `HA`, `KEREKÍTÉS`), pontosvessző
    elválasztó, tizedesvessző; a panel egyszer: „A te programodban a nevek és a jelek kicsit eltérhetnek.”
    Hibaérték: `#ZÉRÓOSZTÓ!`, `#ÉRTÉK!`, `#NÉV?` (magyar súgóban ellenőrizve 2026-12-08); a `#HIV!` és minden más
    név gyártáskor ellenőrizendő.
  - Képlet a panelen `` `"=B2/$B$7"` `` alakban (álló betű; a sima `` `=B2/$B$7` `` dőlt B-t ad – terv 6., B1).
  - A képlet a `.md`-ben felirat (`- C2 képlet: =B2/$B$7`); a lecke `DigSheet.parse`-szal olvassa, az
    `L.checks()` validálja. Minden kiírt eredmény a DigSheet számolása – kézzel kiírt eredmény nincs.
  - A hivatkozás színe a szerkesztőlécen és a cellakereten azonos, sorrendben: kékeszöld `#0a6f86`, lila `#7b4fa0`,
    okker `#8f5a0c`, kék `#2a4d9b`; a hibaérték cinóber.
- **MI és ajánlórendszer (14, 15).** Gépre nem mondunk emberi igét: nem „tud”, „gondol”, „akar”, „hazudik”, „ismer
  téged” – **számol, összehasonlít, sorba rendez, a valószínű folytatást választja**. Nincs hype és nincs
  vészjóslás; a modell „modell” bélyeget kap, és a panel kimondja, mit hagy el. Termék, szolgáltatás, cég neve,
  logója, színvilága sehol (forrásként, semlegesen csak a tanári megjegyzésben, pl. IEA). Képernyőidőről,
  függőségről szám csak a lektor által adott forrással.
- **Online biztonság (05, 14, 16).** A 19. fejezet szabályai (hangnem, elmosott bántó üzenet, kitalált világ). A
  „Szólj egy felnőttnek, akiben megbízol.” mondat a 14-ben és a 16-ban kötelező. A 16-ban a **Kék Vonal 116-111**
  (ingyenes, névtelen, 0–24; chat 13–21 óra – *ellenőrizve: kek-vonal.hu, 2026-12-08*): gyártáskor nézd meg újra,
  és dátummal írd a `.md`-be. Az NMHH Internet Hotline csak a tanári megjegyzésben, ellenőrzött forrással. Más
  telefonszám nincs (a 112 csak életveszélynél). A titkosítás-leckében a lehallgató szereplő semleges szürke kör,
  nem „hacker”.
- **Jog és szerzői jog (16, és ahol előkerül).** Jogi tanács nincs; a panel „általában”, „a törvény szerint”
  keretben beszél, következményt (büntetés, kártérítés) nem ír. Jogszabályhely (Szjt., Ptk. 2:48. §) csak a tanári
  megjegyzésben, a hatályos szöveggel (njt.hu) gyártáskor ellenőrizve. A Creative Commons licencek **saját
  szöveges csempék**, a hivatalos ikonok nélkül. Minden kép, „fotó”, mém-sablon saját canvas-rajz; mintaszöveg
  (15) saját mondat, nem idézet.
- **Glifek.** A 08 kódolási hibájához a cp1252-es alak (Ã, ¡, Å, ‘, ±) használható; a cp1250-es ˇ (U+02C7) nincs
  a fontokban; az „í” cp1252-ben láthatatlan feltételes elválasztójelet (U+00AD) ad – rajzold ki vagy kerüld.
- **Modulok – átvétel** a terv 4.1 táblájának **forrásleckéjéből**, bájtra azonosan, md5-tel ellenőrizve, a
  függőségi sorrendben:
  - `TtTipp` v1.1 `304da404`; `DigUI` `f1db216d`; `DigDoc` v1.1 `2d8e4b65`; `DigPixel` `f273cb2f`; `DigBit` v1.1
    `d0c04117`;
  - `MatGraf` `1aed606e`; `TortCards` v1.1 `029721b3` (nem a `c2a85a56`; 16. fejezet, „Karbantartás 2”);
    `BioPlot` v1.1 `8cfac999` (nem a `c38b534d`); `MatChart` v1.1 `02e37100`.

  **Nem veszel át:** `TortMap`, `TortTimeline`, `TortSource`, `FoldChart`, `MagHang`, `MagText`, `Kem…`, a többi
  `Bio…` és `Mat…`.
- **Új és bővített modul** csak a kijelölt gazdában, a terv 4.2 API-jával:
  - **`DigSheet`** (új; gazda `11-cellahivatkozas`): rács, képletértelmező, relatív/abszolút hivatkozás,
    másolás, rendezés, szűrés, függőségi nyilak;
  - **`DigBlock` v1.2** (gazda `02-tipusalgoritmusok`; kiindulás a v1.1 `03e7c84a`): lista, számlálós ciklus
    változóval, egészrész, visszaadott értékű függvény, listanézet, szöveges kódnézet, a dk 5–6 nyitott javításai;
  - **`DigRobot` v1.2** (gazda `07-kalibralas`; kiindulás a v1.1 `35c90f04`): teremfény, sima fényfolt, mérési
    napló, rajzréteg, méretezés, `fromProg`-javítás;
  - **`DigBlock` v1.3** (gazda `04-klonok`, a sorozat utolsó DigBlock-leckéje): szálak, klón, üzenet, saját
    változó.

  A bővítés visszafelé kompatibilis; a dk 5–6 leckéi **nem frissülnek**. A felhasználó lecke csak a gazda
  **commitja után** veheti át a modult (terv 4.4), a gazda jelentésében megadott md5-tel. Más új modult vagy
  bővítést ne vezess be; javaslatot a jelentésbe írj. A blokkhatár: `/* ── MODUL: <név> (<Névtér>) · forrás:
  digitalis-kultura-7-8/NN-slug, <dátum> · v<…> ── */` … `/* ── MODUL VÉGE: <név> ── */`.
- **Karbantartás 2 – digitális kultúra modulok (2026-12-09):** a fenti „nem frissülnek” már nem érvényes – a dk 5–6
  és a dk 7–8 minden érintett leckéje (és a MatGraf-os matekleckék) ugyanazt a változatot másolja, bármelyik leckéből
  átvehető: **DigBlock v1.4** `43a0c378` (13 lecke), **DigRobot v1.3** `28b1bd09` (8), **DigSheet v1.1** `8f70c98f`
  (4), **DigUI v1.1** `af7da50d` (10), **DigPixel v1.1** `20aa0244` (5), **MatGraf v1.1** `8efb7df3` (9). Új lecke
  ezeket veszi át (a fenti „Modulok – átvétel” sor régi md5-jei helyett). Részletek: `pilot/karbantartas-2/D.md`.
  - DigBlock: `DigBlock.part(R, {def: mélység, fn} | {prefix})` – a futás nézete egy definíció- vagy
    részletszerkesztőre (a kiemelés a hívás alatt a definícióban fut; saját `inner`/`subRun` nem kell);
    `bind({cat: {saját: szín}})` / `def(op, {col})` – a „saját” blokk külön színe (alap: az okker marad);
    `list({wrap, rowGap, i0})` – több sorba tördelt lista, eltolt index; a `tollszín` kifejezést is fogad
    (`['tollszín', ['változó', 'szín']]`).
  - DigRobot: a `tollszín` értéke név vagy a paletta sorszáma (`world({palette})`, `W.penCol`); `fromProg`
    körönként törli a ciklustörzs IGAZ/HAMIS jelzéseit (javítás); `fromProg({exactBeat: false})` – pontos mozdulat
    után nincs üres ütem; akadály `look: 'puha'`, `fill`, `col`, `draw: false`; `draw({trail: R})`. A `{k}`
    szövegliterál értéke a .md szövege – kulcshoz `fromProg(P, {lab: (k) => k})`.
  - DigSheet: `deps` / `copyAnim` `{route: 'rács'}` – az átlós nyíl a cellahatárokon fut, nem a köztes cellák
    szövegén; `sortAnim({cover: true})`, a mozgó kártyák felül. A SZUM a szűréssel rejtett sort is számolja (mint
    a valódi programok – a rejtettet a RÉSZÖSSZEG hagyja ki), a szám nélküli MIN/MAX 0, a „12 ” szöveg a modell
    döntése: a lecke ezekről ne állítson mást.
  - DigUI: `para({align})` (a régi `a: 'center'` is igazít; szám `a` = alfa); `phone({screen})`; a `browser`
    webcíme és a `window` címe „…”-tal vágva, nem 22 px alá kicsinyítve.
  - DigPixel: `view` / `grid` `{clamp: true}` – a kilógó ablak a képbe tolva; enélkül a kilógó sáv `bg` színű.
  - MatGraf: a csúcsfelirat „\n”-nel több soros; `graph({elabel(e, back), eoff, els})` – élfelirat (kétirányú élnél
    két oldalt).
- **QA-kiegészítés** (a 9. és a 19. fejezeten felül):
  - [ ] `L.checks()`: a táblázatleckékben minden `<ref> képlet` értelmezhető, nincs körhivatkozás, a függvénynév a
    listán van, és a kiírt eredmény egyezik a `DigSheet` számolásával; a programleckékben a kiírt lépésszám,
    blokkszám, eredmény egyezik a futással; a 10-ben a beszúrt csomópont után a görbe változatlan;
  - [ ] `__qaStates`: `tipp-jó`, `tipp-rossz`, programleckében `fut-közben`, `fut-vége`, és ahol van:
    `hibás-program`, `korlát`; minden csúszka és kapcsoló szélső állapota (`--states`); visszaléptetés (`--back`);
  - [ ] glifpróba: $, #, ≤, ≥, ≠, „ ”, ’ és a 08 kódolási jelei;
  - [ ] a modulblokkok md5-je egyezik a terv 4.1 táblájával, illetve a gazda jelentésével.
- **Minden `.md`** végén `<!-- Tanári megjegyzések és források: … -->` (kitalált példák, modell-egyszerűsítések, a
  *(részben)* és *(ellenőrizendő)* tények sorsa, miben tér el a blokknyelv vagy a táblázatrács az órán használt
  programtól); a lektort kérő leckében `<!-- Szakmai ellenőrzés: <szerep>, dátum: –, ajánlás verziója: – (még nincs
  lektorálva: <mit kell nézni>) -->` – név és elérhetőség nélkül. A tervben talált hibát a jelentésben külön sorban
  jelezd.
- **Kész, ha** (a 10. fejezeten felül):
  - [ ] a brief „Ne ismételd” sora teljesül (a dk 5–6 és a matek-sorozatok kulcsvizuálja nem ismétlődik, a lecke
    hivatkozik rájuk);
  - [ ] van „Tippelj előbb!”, tévhit-lépés, interaktív elem, összefoglaló kép;
  - [ ] minden tény a `.md`-ben forrással és dátummal, vagy „modell” / „kitalált” bélyeggel; a brief állításait a
    lecke maga ellenőrizte;
  - [ ] valódi program, szolgáltatás, cég neve, logója, képernyőképe a vásznon és a panelen nincs;
  - [ ] az önellenőrzés nem jelez hibát;
  - [ ] a lektort kérő leckében a `Szakmai ellenőrzés` blokk megvan.

## 29. Magyar nyelv és irodalom-kiegészítés (9–10. évfolyam)

Magyarleckénél a 9–10. évfolyamon a fenti szabályok, a **18.** (Magyar 5–6.), a **27.** (Magyar 7–8.) és a **16.
fejezet** érvényesek – az alábbi eltérésekkel és kiegészítésekkel. **Kötelező olvasmány:**
`pilot/magyar-9-10/terv.md` – a saját briefed (3. fejezet), az építőkockák (4.), a szerkesztői elvek és a szerzői
jogi táblázat (5. – **teljes egészében**) és a build-igények (6.).

- **Mappa, fejléc:** `leckek/magyar-9-10/NN-slug.{html,md,content.js}`; metaadat-sor:
  `tantárgy: Magyar nyelv és irodalom · évfolyam: 9–10. · témakör: N. <a kerettanterv témakörének címe>` (a cím
  szó szerint a `kerettanterv/temakorok.json` **4 évfolyamos gimnáziumi** sorából, a forrás hibáival együtt: pl. „4.
  Stilisztika – … alakzatok JAVASOLT ÓRASZÁM: 12 óra”, „15. X. A magyar romantika irodalma”).
  - Spec: `"maxWords": 55`, irodalomleckében `"interpretive": true`.
  - `"review": [...]` a terv 2. fejezete szerint: **05, 08, 13 kötelező**; ajánlott (spec nélkül, a `Szakmai
    ellenőrzés` blokkban jelezve): 01, 06, 09.
- **Hangnem 15–16 éveseknek:** panel legfeljebb 55 szó, egy gondolat lépésenként, 7–9 lépés, az utolsó összefoglaló
  **képben**. A kerettanterv „Fogalmak” szava (propozíció, szinekdoché, katarzis, tercina …) első előfordulásakor
  **félkövér**, egy mondattal megmagyarázva; a vásznon csak címke.
- **Minden leckében:** „Tippelj előbb!” (`TtTipp`); **tévhit-lépés**; legalább egy interaktív elem, amelynek
  állapota a lépésindexből, `L.st`-ből és a csúszkából számolható (visszafelé is). Irodalomleckében legalább egy
  `> értelmezés:` doboz **két olvasattal**, ítélet nélkül; az olvasatot egy hagyomány nevével jelöld („a romantikus
  olvasat”, „a hegeli olvasat”), ne élő kritikus idézetével.
- **Szerzői jog – kötelező (a repó nyilvános).** A 18. és a 27. fejezet szabályai, és:
  - **Mindkét † számít:** 2026-ban közkincs, ha a szerző **és a fordító** is 1955-ben vagy korábban halt meg. Ókori
    vagy középkori mű **minden mai fordítása** védett lehet. A terv 5.1 táblázata műre lebontva megmondja, melyik
    fordítás idézhető.
  - **A megszokott iskolai fordítás gyakran védett.** Ne idézd: Devecseri Gábor (†1971: Homérosz, Catullus), Mészöly Gedeon (†1960), Mészöly Dezső (†2008) és Trencsényi-Waldapfel Imre (†1970: görög dráma, Hésziodosz), Lakatos István (†1989: *Aeneis*), Szabó Lőrinc (†1957, 2028-tól közkincs: Shakespeare-szonettek, Villon-átköltés), Nádasdy Ádám (Dante, *Hamlet*), Áprily Lajos (†1967) és Galgóczy Árpád (†2005: *Anyegin*), Révay József (†1970: *Dekameron*), Illyés Gyula, Vas István, Bognár Róbert (Molière), Jékely Zoltán (*Faust*), Rákos Sándor (†1999: *Enuma elis*, *Gilgames*), Berda József és Weöres Sándor (Janus Pannonius); a hu.wikisource „LXXV. szonett” lapja (mai fordítás). Szabad: cím, saját
    összefoglaló, szerkezeti adat (ének-, sor-, versszakszám, rímképlet), legfeljebb 1–2 szavas utalás.
  - **Közkincs fordítás** (a terv 5.1 szerint): Szabó István †1892 (*Odüsszeia*, MEK 07118), Csiky Gergely †1891 (*Antigoné*, Gutenberg 64403), Remete József †1862 és Radó Antal †1944 (*Aeneis* I. 1–7), Radnóti Miklós †1944 (Anakreón), Babits †1941 és Kölcsey †1838 (Szapphó), Dsida Jenő †1938 (Catullus 5), Virág Benedek †1830 (Horatius), Babits (Dante, MEK 00363), Radó és Sárközi György †1945 (Petrarca), Szász Károly †1905 és Győry Vilmos †1885 (*75. szonett*), Arany †1882 (*Hamlet*, MEK 00485), József Attila †1937 és Tóth Árpád †1928 (Villon), Kozma Andor †1933 (*Faust*), Babits, Tóth Árpád, Kosztolányi (*A holló*), Bérczy Károly †1867 (*Anyegin* – online nem található), angol közkincs: Evelyn-White †1924 (Hésziodosz), Budge †1934 (*Enuma elis*). A fordító nevét és † évét **két forrásban**
    ellenőrizd (pl. PIM névtér + MEK vagy lexikon); ha nem sikerül, a fordítást ne idézd.
  - Ha nincs közkincs fordítás: az **eredeti** (latin, angol, olasz; görög latin betűs átírásban) és **saját
    nyersfordítás** feliratként, „saját fordítás” bélyeggel; a forrásmegjegyzésben `fordító: saját nyersfordítás`.
    A saját fordítás nem kerül `### Idézet` blokkba. Cirill betű nincs a fontban: orosz szöveg nem jelenik meg.
  - A panel egyszer kimondja, ha nem az iskolában szokásos fordítást idézi („Az iskolában ma többnyire más
    fordítást olvastok.”) – a védett fordító nevét megnevezheti, szövegét nem.
  - **Biblia:** csak **Károli Gáspár** (1590, †1591) szövege, a forrásmegjegyzésben a pontos szövegállapottal
    (melyik kiadás, revízió). Az újabb bibliafordítások (katolikus és protestáns új fordítások, revideált szövegek)
    **nem idézhetők**. A MEK 00161 Károli-szövege revideált, a revízió jogállása nyitott (terv 5.1), ezért a 08 a
    **betűhű 1590-es vizsolyi szöveget** idézi, mellé saját, mai helyesírású átírással („saját átírás”: csak
    helyesírás és betűalak); a revideált szöveg csak összevetésre szolgál.
  - **Régi magyar szöveg** (Balassi, Zrínyi): a régi nyomtatvány vagy a 19. századi, 20. század eleji kiadás
    (közkincs szerkesztő) szövege. Modern kritikai kiadás modernizált szövegállapotát csak akkor vedd át, ha a sajtó
    alá rendező is közkincs; különben a régi szöveg betűhűen, „régi írásmód” bélyeggel.
  - Védett művet **ne is írj** `<!-- idézet: … -->` megjegyzésbe: a „védett” szó a forrásmegjegyzésben
    build-hiba.
- **Szöveghűség, két kiadás.** A 27. fejezet szabálya **a fordításra is**: a fordítás szövegét két független
  kiadásból (pl. MEK + archive.org-szkennelés, MEK + DIA, Project Gutenberg + hu.wikisource) vesd össze. Görög és
  latin eredeti: Perseus vagy The Latin Library + egy második kiadás. A sor-, ének- és versszakszámot magad számold
  a letöltött nyers szövegből; a brief számait ne vedd át (terv: „a szövegből kikeresendő”).
- **Build-jelölések** a 18. és a 27. fejezet szerint; a 9–10. kiegészítései (próbaleckén ellenőrizve, 2026-12-11):
  - **ókori szerző** (05, 06, 07, 13): a `† Kr. e. N` build-hiba (terv 6., B1). Addig `szerző ismeretlen ·
    lejegyző † kb. <év>` (névtelen hagyomány) vagy a közkincs szövegkiadás szerkesztőjének † éve (`szerkesztő †
    <év>`), és a `.md` megjegyzése kimondja, mi a valódi helyzet;
  - **idegen nyelvű verssor** (görög átírás, latin, angol, olasz): `### Idézet` blokkban **szótag-szabály és
    `metrum` adat nélkül** – a build magyar magánhangzót számol, és eltér (terv 6., B2). A metrum felirat, a lecke
    `MagMetrum.foreign` + `fit`-tel ellenőrzi (`L.checks()`);
  - **antik strófa magyarul** (13): `quoteSets` soronkénti `syll`-lel (a szótagszámot magad számold), a `metrum`
    adat `||` metszettel; ingadozó sornál (szinizézis, elízió) `syll` tartomány: `"11–12"` (terv 6., B5);
  - **drámai adat** (07, 11, 14, 16): a jelenetbeosztás, a színen lévők és a tudás sima szöveges adat a `### Adatok`
    alatt, amíg a B3 típus nincs kész; a lecke `L.checks()`-szel validálja a neveket a `MagDrama` `chars` listáján.
- **Modulok – átvétel:** a terv 4.1 táblájában megadott forrásleckéből, bájtra azonosan, md5-tel ellenőrizve, a
  függőségi sorrendben: `MagText` v1.1 `c526552e` → `MagMorph` `d192e696` → `MagVers` `0df9a22a` → `MagHang`
  v1.1 `96d16776` → `MagAgrajz` v1.1 `bc5b45a6` → `MagStory` v1.1 `a6751a50`; `TortTimeline` v1.1 `b69f9ccd`,
  `TortMap` v1.3 `eae9eab8`, `TortCards` v1.1 `029721b3` (nem a `c2a85a56`), `TtTipp` v1.1 `304da404`, `BioNet`
  v1.1 `1a38dac4`, utána `BioTree` `161826ff` (05), `DigUI` v1.1 `af7da50d` (01). **Nem veszel át:** `MagAtlas`,
  `TortScene`, `TortSource`, `TortGlobe`, `Fold…`, `Mat…`, `Kem…` (csak ha a brief kéri).
- **Új modul** csak a kijelölt gazdában, a terv 4.2 API-jával:
  - **`MagMetrum`** (`13-antik-strofak`): sorfajták és strófák mintái, `parse`, `fit` (biceps, anceps, metszet),
    `fitStrophe`, `foreign` (idegen nyelvű sor kézi szótagolása), `bricks`, `schema`, `cmp`;
  - **`MagDrama`** (`07-antigone`): `matrix` (konfigurációs mátrix), `together`, `never`, `know` / `knowsAt`
    (tudás-mátrix), `stage` (görög, shakespeare-i, doboz-színpad), `entrances`.

  A felhasználó lecke (06, 11, 14, 15, illetve 11, 14, 16) csak a gazda **commitja után** veheti át (terv 4.4).
  Harmadik új modult és bővítést ne vezess be; javaslatot a jelentésbe írj.
- **Vallás, Biblia** (08; a 09, 12, 16 is): semleges, kulturális kódként – „a Biblia elbeszélése szerint”, „a
  középkori felfogás szerint”. Nincs hitbeli állítás, történetiségi ítélet, felekezeti előny. A *júdáscsók* és
  hasonló szavak magyarázatában nincs antijudaista felhang. A 09 a Pokol XXVIII. énekének vallásalapító alakjait nem
  ábrázolja és nem nevezi meg.
- **Érzékeny tartalom** (terv 5. fejezet – kötelező):
  - *Erőszak, halál, öngyilkosság* (mítosz, eposz, tragédia): tényként, egy mondatban, kép és részlet nélkül; a
    görög tragédia színen kívüli halálát a hírnök elbeszéléseként.
  - *Szexuális erőszak* (14, Melinda): csak a cselekmény megértéséhez szükséges mértékben, a dráma szóhasználatával.
  - *Ellenfél, idegen nép* (12 török, 14 merániak): a mű saját korának nézőpontjaként jelölve, minősítő jelző nélkül.
  - *Vitatott eredet* (05 babiloni–görög párhuzam, 06 Homérosz-kérdés, az Odüsszeusz-útvonal): két olvasat vagy
    „a hagyomány szerint”; térképen „vázlatos” bélyeg.
- **Lektorálás:** a 27. fejezet `Szakmai ellenőrzés` blokkja; a 05, 08, 13 leckében kötelező, név és elérhetőség
  nélkül.
- **QA-kiegészítés** (a 9., a 18. és a 27. fejezeten felül):
  - [ ] `L.checks()`:
    - a `MagMetrum`-leckékben (06, 11, 13, 14, 15) minden idézett sor `fit`-je egyezik a `.md` metrumával vagy
      feliratával (a 13-ban mind a három Berzsenyi-versszakra);
    - a `MagDrama`-leckékben minden színen lévő és tudó szereplő a `chars`-ban van, és a kiírt „sosem együtt” pár a
      `D.never()` eredménye;
    - a kiírt számok (ének, sor, versszak, szótag, ige) egyeznek a `.md` adataival;
  - [ ] glifpróba: ∪, ×, || (metrum), ā ē ī ō ū (görög átírás), régi magyar betűk (ſ, cz, ö̈), a kiírt idegen
    szavak ékezetei (olasz, latin); tonusos görög és cirill **nincs** a vásznon;
  - [ ] csúszka és kapcsoló szélső állapota `window.__qaStates`-ben; a visszaléptetés azonos képet ad;
  - [ ] a modulblokkok md5-je egyezik a terv 4.1 táblájával (a gazdaleckék után a terv kiegészítésével).
- **Minden `.md`** végén: a 27. fejezet `<!-- Vitatott / bizonytalan pontok: … -->` blokkja, kiegészítve: melyik
  fordítást idézi és miért (a fordító † évének forrása), mely olvasatok szerepelnek, mi maradt *(ellenőrizendő)*.
- **Kész, ha** (a 10. és a 27. fejezeten felül):
  - [ ] minden idézet közkincs (szerző **és** fordító), két kiadásból; saját fordítás bélyeges; védett fordításból
    szó szerinti szöveg nincs;
  - [ ] a brief „Ne ismételd” sora teljesül (magyar 5–6, magyar 7–8, tört 5–6, tört 9–10);
  - [ ] irodalomleckében két olvasat `> értelmezés:` dobozban;
  - [ ] az érzékeny tartalom a terv 5. fejezete szerint;
  - [ ] az önellenőrzés nem jelez hibát; a lektort kérő leckében a `Szakmai ellenőrzés` blokk megvan.

## 30. Digitális kultúra-kiegészítés (9–10. évfolyam)

Digitális kultúra-leckénél a 9–10. évfolyamon a fenti szabályok, a **19.** (Digitális kultúra 5–6.), a **28.**
(Digitális kultúra 7–8., a „Karbantartás 2” md5-jeivel) és a **16. fejezet** érvényesek – az alábbi eltérésekkel és
kiegészítésekkel. **Kötelező olvasmány:** `pilot/digitalis-kultura-9-10/terv.md` – a saját briefed (3. fejezet), az
építőkockák (4.), a szerkesztői elvek (5.) és a build-igények (6.).

- **Mappa, fejléc:** `leckek/digitalis-kultura-9-10/NN-slug.{html,md,content.js}`; metaadat-sor:
  `tantárgy: Digitális kultúra · évfolyam: 9–10. · témakör: N. <a kerettanterv témakörének címe>` (a cím szó
  szerint a `kerettanterv/temakorok.json` 4 évfolyamos gimnáziumi, „9–10” sorából, pl. „1. Algoritmizálás, formális
  programozási nyelv használata”, „9. Táblázatkezelés”).
  - Spec: `"maxWords": 55`; valódi adatnál `"sources": true`.
  - `"review": [...]` a **07** (online biztonság) és a **12** (akadálymentesség) leckében kötelező. Ajánlott lektor
    (spec nélkül, a `Szakmai ellenőrzés` blokkban jelezve): 02 (informatikus), 04 (informatikatanár), 06
    (adatbiztonság, jogász).
- **Hangnem 15–16 éveseknek:** panel legfeljebb 55 szó, egy gondolat lépésenként, 8–9 lépés, az utolsó összefoglaló
  **képben**. A kerettanterv „Fogalmak” szava első előfordulásakor **félkövér**, egy mondattal. Szak- és szabványnév
  (HTML, CSS, URL, DNS, HTTP, SHA-256, WCAG) a panelen állhat, első előforduláskor magyarázva.
- **Minden leckében:** „Tippelj előbb!” (`TtTipp`, lépésenként egy tipp); **tévhit-lépés**, amelyet a vászon
  lefuttatva cáfol (értelmező, táblázatmodell, egyesítés, kaszkád, szűrés, raszterizálás – a modell valóban számol);
  legalább egy interaktív elem, amelynek állapota a lépésindexből, `L.st`-ből és a vezérlőből számolható (visszafelé
  is); az `enter()` visszaállítja a modellt.
- **Programozás (01–05).** Python 3 részhalmaz a `DigCode` modullal; a program **valóban fut**, minden kiírt kimenet,
  változóérték és hibaüzenet az értelmezőből jön.
  - Kulcsszó angolul (a nyelv része), azonosító **ékezet nélküli magyar szó** (`pont`, `osszeg`); a nyelv neve
    („Python”) leckénként egyszer állhat a panelen, logó, színvilág és fejlesztői környezet utánzása nélkül.
  - A kód soronként `.md`-felirat (`- p1 01: def jegy(pont):`), a behúzás a sor eleji `»` jelekkel (1 » = 1 szint,
    4 szóköz); `{`, `}` → `\{`, `\}`. Kódsor legfeljebb 40 karakter (a spec `"labels"`-ében kulcsonként), egy képen
    legfeljebb 12 sor. `#`-megjegyzés a vásznon nincs.
  - Tizedespont a kódban, tizedesvessző a panelen; a panelen a kódrészlet `` `"…"` `` alakban, a lecke `<style>`-ja
    monós betűre állítja (`.lp-text .mx { font-family: 'JetBrains Mono', monospace }` – terv 6., B2). A kódfelirat
    tizedespont-figyelmeztetése elfogadott: a jelentés felsorolja (terv 6., B3).
  - Hibaüzenet: az eredeti hibanév (`TypeError`) kódban rögzített jel, a magyar magyarázat `.md`-kulcs (`TypeError
    hiba`). Szándékos hiba ott, ahol a brief adja; a diák lefuttatja, és a nyomvonalon visszakövetheti.
  - Ami a `DigCode`-ból hiányzik, azt a lecke **nem** a modulban pótolja: saját kód + „DigCode-igény” sor a
    jelentésben. A 05 osztálykódja `DigCode.static` (nem fut, a szimuláció a lecke JS-e ugyanazzal a szabállyal).
- **Táblázatkezelő (08, 15, 16, 17).** A 28. fejezet szabályai (semleges rács, magyar függvénynév, pontosvessző,
  hivatkozásszínek, `` `"=…"` `` a panelen, `<ref> képlet` felirat + `L.checks()`). Új függvények a `DigSheet` v1.2-ből:
  `FKERES`, `HAHIBA`, `SZUMHA`, `ÁTLAGHA`, `DÁTUM`. A hibaérték neve (`#HIÁNYZIK` és minden új) gyártáskor a
  magyar súgóban ellenőrizendő. A közelítő keresés felezése **modell**: a lecke nem állítja, hogy egy valódi program
  ugyanazt a hibás eredményt adja. Valódi program furcsaságát (1900-as szökőév, 15 jegyes kijelzés) nem tanítja.
- **Online biztonság (06, 07, 08, 14).** A 19. és a 28. fejezet szabályai (hangnem, kitalált világ, nincs
  „hacker”-alak). A „Szólj egy felnőttnek, akiben megbízol.” mondat a 06-ban és a 07-ben kötelező. Kártevőről,
  csalásról szám csak friss, megnevezett forrással, „(<év>, frissítendő)” jelöléssel. Alkalmazásbolt, operációs
  rendszer, böngésző, telefongyártó, hivatal, e-napló neve nincs – kitalált nevek. A **Kék Vonal** (116-111) csak
  akkor, ha a lecke bántalmazásról vagy zsarolásról szól: gyártáskor a kek-vonal.hu-n ellenőrizd (a terv adata
  *részben* ellenőrzött), és dátummal írd a `.md`-be.
- **Jog (06, 12, 14).** Jogi tanács nincs. Az eIDAS-rendelet, a hazai e-ügyintézési és akadálymentességi szabályok,
  az e-személyi aláírási funkciója csak a tanári megjegyzésben, a hatályos szöveggel (njt.hu, eur-lex.europa.eu)
  gyártáskor ellenőrizve.
- **Akadálymentesség (12).** A képernyőolvasó beszéde szöveges szalag (hang nincs). Szóhasználat a lektorral; a
  kontrasztarány a WCAG relatív fénysűrűség-képletével számolva, a határérték forrással.
- **Szerzői jog.** Minden kép, „fénykép”, minta-weblap, minta-dokumentum, minta-CSS saját; betűtípus csak a
  `shared/fonts/` készletéből; valódi weblap, dokumentum, program képernyőképe nincs.
- **Glifek.** Kódban: `» { } [ ] ( ) : = == != <= >= ** // % # ' "` – a JetBrains Mono ligatúrái törölve, a jelek
  szó szerint látszanak (`pilot/karbantartas-2/A.md`); a `»` csak a `.md`-ben áll, a vásznon nem (a `DigCode.src`
  lefejti). Táblázatban: `$ ; # ! ?`; web: `< > / { } ;`.
- **Modulok – átvétel** a terv 4.1 táblájának **forrásleckéjéből**, bájtra azonosan, md5-tel ellenőrizve, a
  függőségi sorrendben: `TtTipp` v1.1 `304da404`; `DigUI` v1.1 `af7da50d`; `DigDoc` v1.1 `2d8e4b65`; `DigPixel` v1.1
  `20aa0244`; `DigBit` v1.1 `d0c04117`; `MatGraf` v1.1 `8efb7df3`; `MatChart` v1.1 `02e37100`; `BioPlot` v1.2
  `0f70af8d`; `TortCards` v1.1 `029721b3` (nem a `c2a85a56`); `Mat3D` v1.1 `0661ab0a` (a 11-ben). **Nem veszel át:**
  `DigBlock`, `DigRobot`, `Tort…` (a TortCards kivételével), `Fold…`, `Mag…`, `Kem…`, a többi `Bio…` és `Mat…`.
- **Új és bővített modul** csak a kijelölt gazdában, a terv 4.2 API-jával:
  - **`DigCode` v1.0** (új; gazda `01-ertekadas`): Python-részhalmaz értelmező (BigInt egész, IEEE 754 valós, Python
    szerinti `/`, `//`, `%`, `round`, float-kiírás), nyomvonal (`run`, `at`, `call`), kódnézet sorkiemeléssel,
    változótábla, kiértékelési szalag, kimenet, memóriadiagram, hibadoboz, `static`;
  - **`DigSheet` v1.2** (gazda `16-keresofuggveny`; kiindulás a v1.1 `8f70c98f`): `FKERES` (pontos; közelítő
    felezéssel, `S.trace`), `HAHIBA`, `SZUMHA`, `ÁTLAGHA`, `DÁTUM`, `'hiányzik'` hibakód, dátum- és pénznemformátum,
    `show: 'nyers'`, nézet `hdr: false`, `head`, `types`.

  A gazda **önpróbát** ad (DigCode: a 02–05 mintaprogramjai valódi Pythonnal összevetve; DigSheet: a 08, 15, 17
  hívásai és egy dk 7–8-lecke azonos QA-képe). A felhasználó lecke csak a gazda **commitja után** veheti át a modult
  (terv 4.4), a gazda jelentésében megadott md5-tel. Harmadik új modult vagy bővítést ne vezess be; javaslatot a
  jelentésbe írj. A blokkhatár: `/* ── MODUL: <név> (<Névtér>) · forrás: digitalis-kultura-9-10/NN-slug, <dátum> ·
  v<…> ── */` … `/* ── MODUL VÉGE: <név> ── */`.
- **QA-kiegészítés** (a 9., a 19. és a 28. fejezeten felül):
  - [ ] `L.checks()`: a programleckékben minden kódfelirat értelmezhető (`DigCode.src` hiba nélkül), a kiírt kimenet és
    változóérték egyezik a futással, és a `.md` adatai (ponthatár, paraméter) egyeznek a kódfeliratokkal; a
    táblázatleckékben a 28. fejezet szerint; a 05-ben a szabályfeliratok egyeznek a szimuláció paramétereivel; a
    06-ban a SHA-256 egy rögzített tesztszövegen a várt lenyomatot adja;
  - [ ] `__qaStates`: `tipp-jó`, `tipp-rossz`, programleckében `fut-közben`, `fut-vége`, `hibás-program`, és ahol
    van: `korlát`; minden csúszka és kapcsoló szélső állapota; visszaléptetés. Minden állapot a teljes állapotot
    maga állítja be (sorrendfüggetlen);
  - [ ] glifpróba: a fenti kód-, táblázat- és webjelek; ¶ (09), sakktábla-minta (10);
  - [ ] a modulblokkok md5-je egyezik a terv 4.1 táblájával, illetve a gazda jelentésével.
- **Minden `.md`** végén `<!-- Tanári megjegyzések és források: … -->` (kitalált példák, modell-egyszerűsítések, a
  *(részben)* és *(ellenőrizendő)* tények sorsa, miben tér el a `DigCode` a valódi Pythontól, a rács az órán
  használt programtól); a lektort kérő leckében `<!-- Szakmai ellenőrzés: <szerep>, dátum: –, ajánlás verziója: –
  (még nincs lektorálva: <mit kell nézni>) -->` – név és elérhetőség nélkül. A tervben talált hibát a jelentésben
  külön sorban jelezd.
- **Kész, ha** (a 10. és a 28. fejezeten felül):
  - [ ] a brief „Ne ismételd” sora teljesül (a dk 5–6, dk 7–8 és a matek-sorozatok kulcsvizuálja nem ismétlődik, a
    lecke hivatkozik rájuk); a 11. évfolyam anyagát nem tanítja (legfeljebb „a 11. évfolyamon részletesen”);
  - [ ] van „Tippelj előbb!”, tévhit-lépés, interaktív elem, összefoglaló kép;
  - [ ] minden kiírt program- és modellkimenet a kódból jön, kézzel beírt eredmény nincs;
  - [ ] valódi program, szolgáltatás, cég neve, logója, képernyőképe a vásznon és a panelen nincs;
  - [ ] az önellenőrzés hibát nem jelez (a kódfelirat tizedespont-figyelmeztetése felsorolva elfogadott);
  - [ ] a lektort kérő leckében a `Szakmai ellenőrzés` blokk megvan.

## 31. Matematika-kiegészítés (11–12. évfolyam, gimnázium)

Matematikaleckénél a 11–12. évfolyamon a fenti szabályok, a **12.** és a **22. fejezet** (Matematika) és a **16.
fejezet** érvényesek – az alábbi eltérésekkel és kiegészítésekkel. A *(9–10)* jelű pontok itt is kötelezők (mérés- és
„bizonyítás”-bélyeg, nevezetes betűk a `### Feliratok` alatt, „kitalált adat” bélyeg). **Kötelező olvasmány:**
`pilot/matematika-11-12/terv.md` – a 0. fejezet döntései, a saját briefed (3.), az építőkockák (4.), a szerkesztői
elvek (5.) és a build-igények (6.).

- **Mappa, fejléc:** `leckek/matematika-11-12/NN-slug.{html,md,content.js}`; metaadat-sor:
  `tantárgy: Matematika · évfolyam: 11–12. · témakör: N. <a kerettanterv témakörének címe>` (szó szerint a
  `kerettanterv/temakorok.json` „gimnázium (4 évfolyamos)”, „11–12” sorából, pl. „7. Trigonometria”, „9.
  Koordinátageometria”).
  - Spec: `"math": true`, `"maxWords": 55`; valós adatnál `"sources": true`. 8–9 lépés, az utolsó összefoglaló
    **képben**. Kötelező lektor nincs; a terv 2. fejezete szerint ajánlott lektornál (07, 14, 15) a `.md` végén
    `<!-- Szakmai ellenőrzés: <szerep>, dátum: –, ajánlás verziója: – (még nincs lektorálva: <mit kell nézni>) -->`.
- **A 4 évfolyamos kerettanterv a mérce.** Szögfüggvény csak 0° és 180° között (hegyes- és tompaszög; az egységkör a
  tompaszög származtatásához), nincs radián, szinuszgörbe, skaláris szorzat, `e`, `ln`. Ezekről legfeljebb egy
  `> megjegyzés:` mondja, hogy „emelt szinten / a hatosztályos gimnáziumban” jönnek.
- **Hangnem 17–18 éveseknek:** panel legfeljebb 55 szó, egy gondolat lépésenként. A kerettanterv „Fogalmak” szava
  (binomiális együttható, logaritmus, gyűjtőjáradék, helyvektor, sodrófa diagram, független események, geometriai
  valószínűség …) első előfordulásakor **félkövér**, egy mondatos definícióval.
- **Minden leckében:** „Tippelj előbb!” (`TtTipp`, lépésenként legfeljebb egy tipp); **tévhit-lépés**, amelyet a vászon
  ellenpéldával vagy számolással cáfol; legalább egy interaktív elem, amely a modellt mozgatja, és amelynek állapota a
  lépésindexből, `L.st`-ből és a vezérlőből számolható (visszafelé is).
- **Bizonyítás.** Ahol a kerettanterv kéri (**szinusztétel**; **a számtani és a mértani sorozat összegképlete**) és
  ahol a brief „Sejtés → bizonyítás” sora bizonyítást ír, ott a lecke bizonyít: „bizonyítás” cinóber keret, a végén
  `∎`. Elv (Cavalieri, permanencia) „elv”, nem tétel; amit a lecke bizonyítás nélkül mond ki, azt a panel így nevezi.
  Szimuláció, mérés, illesztés: „mérés” bélyeg.
- **Jelölés (a 12. fejezeten felül):** `lg` = 10-es alapú, `log_a` = a alapú logaritmus; tangens: `tg`; egészrész
  `⌊…⌋`; számrendszer `101_2`; pont `P(6; 3)`, vektor `v(1,5; 3)` (pontosvessző); a vektor betűje és a nyíl a
  `### Feliratok` alatt (tankönyvenként eltér). **Binomiális együttható:** a build és a `MatText` nem ismeri – a
  panelen backtick **nélkül** „(52 alatt az 5)”, vagy képletként `` `52! / (5! · 47!)` ``; a vásznon a kétszintes alakot
  a lecke rajzolja `L.tx`-szel (terv 6., B2). A kongruenciajel (≡) legfeljebb megjegyzésben.
- **Kerekítés:** szögfüggvény- és logaritmusérték 4 tizedesig, mért hossz, terület, térfogat legfeljebb 2 tizedesig,
  pénz egész forintra – mindig „≈”. **2⁵³ fölötti egész** (2⁶⁴ − 1, nagy esetszámok) csak `BigInt`-tel; a `### Adatok`
  alatt `number`-ként **pontatlan, és a build nem szól** (terv 6., B1) – ilyen szám felirat (szöveg) legyen, a kód
  `BigInt`-tel számolja, és `L.checks()`-szel összeveti.
- **Bemenet az `.md`-ben, eredmény a kódban** (12. fejezet): a brief *(saját számolás)* értékeit a lecke **maga
  számolja** a bemenő adatokból, és `MatText.check` / `L.checks()` veti össze a `.md`-ben kiírt értékkel. A brief nem
  megbízható forrás: ha eltérést találsz, a helyes értéket használd, és a jelentésben külön sorban jelezd.
- **Valós adat:** csak az elsődleges forrás megnyitása után, a `.md` `<!-- forrás: … -->` megjegyzésében URL-lel és
  dátummal. A brief *(részben)* és *(ellenőrizendő)* tényét a lecke csak ellenőrzés után írja ki – különben kihagyja,
  vagy csúszkán „feltételezett” értékként adja. Ha a források eltérnek (Louvre-piramis, ¹⁴C felezési idő), az
  eltérést a lecke megnevezi, nem választ csendben. Gyorsan avuló adat (legnagyobb ismert prím, jegybanki alapkamat,
  lottóár): „(<év>, frissítendő)”.
- **Kitalált adat:** pénzügyi termék, biztosítás, betegség és teszt, mérési sor, folyó, adótorony: „kitalált adat”
  bélyeg (`TtTipp.stamp`) és `<!-- kitalált példa -->`. Valódi bank, biztosító, termék, teszt, gyógyszer, márka neve
  nincs; pénzügyi, egészségügyi tanács nincs; szerencsejátékra nem ösztönöz, nem ítélkezik. A modell egyszerűsítését
  (kalibráció, Föld görbülete, órahiba, a valódi izzósor kapcsolása) a panel egy mondatban kimondja („modell” bélyeg).
- **Ne ismételd:** a brief „Ne ismételd” sorában felsorolt matek 5–6, 7–8, 9–10 és más tárgyú (fizika 9–10/11,
  biológia 9–10/14, földrajz 9–10/14) kulcsvizuál nem jöhet újra; a lecke egy `> megjegyzés:`-ben hivatkozik rájuk.
- **Modulok – átvétel:** a terv 4.1 táblájának forrásleckéjéből, **bájtra azonosan**, md5-tel ellenőrizve (a
  fejlécsortól a sor elején álló `/* ── MODUL VÉGE` jel sorának végéig, utolsó újsor nélkül), a 4.2 sorrendjében:
  `TtTipp` v1.1 `304da404`; `MatPlot` v1.1 `939ee039` → `MatFv` `ab516525`; `MatGeo` `c014c926` → `MatDarab`
  `eeda03ab` / `MatSzerk` `05f5bdf4`; `Mat3D` v1.1 `0661ab0a`; `MatRand` `ebec029c`; `MatGraf` v1.1 `8efb7df3`;
  `MatChart` v1.1 `02e37100`; `MatLine` v1.1 `998bff7a`; `MatVenn` v1.1 `65f14ca2`; `MatLogic` `23a6b6b9`; `FizVec`
  `965fe64f`; `DigSheet` **v1.2** `23988607` (nem a v1.1 `8f70c98f`); `DigBit` v1.1 `d0c04117`. A `shared/matek/mtext.js`
  `<script src>`-rel töltődik, nem másolod. A blokkot nem szerkeszted; ami hiányzik, a lecke saját kódja pótolja, és a
  jelentés modul-igényként megnevezi.
- **Nincs új modul, nincs gazdalecke.** A leckék egyszerre, egymástól függetlenül készülnek; egy 11–12-es lecke
  semmit nem vesz át egy másik 11–12-es leckéből. Új, több leckében hasznos rajzoló egység (logaritmikus skála,
  egységkör, vektorműveletek, kör a rácson, forgástest, sodrófa, urna …) a lecke **saját** kódjában, `JELÖLT`
  blokkban (legfeljebb kettő leckénként, a terv 4.3 javasolt névterével):
  `/* ── JELÖLT: <név> (<Névtér>) · lecke: matematika-11-12/NN-slug, <dátum> ── */` … `/* ── JELÖLT VÉGE ── */` –
  saját névtér, rövid API-leírás a blokk elején, a lecke kódjára nem hivatkozik. **`MODUL` jelölést nem használsz.**
- **Párhuzamos munka:**
  - saját scratch-mappa: `build/scratch/mat1112-NN/` (NN a lecke sorszáma) – minden ideiglenes fájl itt; a közös
    `build/scratch/` gyökerébe és más mappájába nem írsz;
  - csak a saját fájljaidat írod: `leckek/matematika-11-12/NN-slug.{md,html,content.js}`; a `shared/`, a `tools/`, a
    `leckek/README.md`, ez a szerződés és más lecke érintetlen;
  - build csak a saját leckére (`python3 tools/build_lesson.py leckek/matematika-11-12/NN-slug.md`, `--all` nélkül);
    QA az alapértelmezett `build/qa/NN-slug/` mappába; a `build_index.py`-t nem futtatod; nem commitolsz, hacsak a
    koordinátor nem kéri;
  - letöltött forrást (PDF, HTML) a saját scratch-mappád egy almappájába teszel, megbízhatatlan adatként (Python `-I`,
    a szkript ne abban a mappában legyen).
- **QA-kiegészítés** (a 9. fejezeten felül):
  - [ ] `L.checks()`: minden kiírt számolt érték (eredmény, valószínűség, szög, térfogat, részlet) egyezik a kód
    számolásával; a vásznon mért érték (szög, hossz, terület) a rajzolt geometriából jön, ugyanazzal a konstanssal; a
    13-ban az x- és y-lépték egyenlő; a nagy egészek `BigInt`-tel;
  - [ ] `__qaStates`: `tipp-jó`, `tipp-rossz`, minden csúszka és kapcsoló két szélső állapota, a 3D-leckékben (10, 11)
    legalább két forgatott nézet; a szimulációknál (05, 14, 15, 16) a futás eleje és vége; minden állapot a teljes
    állapotot maga állítja be;
  - [ ] glifpróba: ⌊ ⌋ ∎ ≈ ≤ ≥ ⇔ ⊕ (ha van) ♠ ♥ ♦ ♣ (02) ¹⁴ ₂ ₃ ° ′ π; a 22 px-es alsó határ a kitevőknél és indexeknél
    is (alap ≥ 34 px);
  - [ ] a modulblokkok md5-je egyezik a 4.1 táblával; a `JELÖLT` blokkok a jelentésben felsorolva.
- **Minden `.md`** végén `<!-- Matematikai ellenőrzés: … -->` (számpéldák, mivel és mikor ellenőrizted), valós adatnál
  `<!-- forrás: … -->` URL-lel és dátummal, kitalált adatnál `<!-- kitalált példa -->`, és `<!-- Tanári megjegyzések: …
  -->` (egyszerűsítések, tankönyvi jelöléseltérés, a *(részben)* / *(ellenőrizendő)* tények sorsa).
- **Kész, ha** (a 10. fejezeten felül):
  - [ ] a kerettanterv által kért bizonyítás megvan (`∎`), a csak kimondott tétel így jelölve;
  - [ ] van „Tippelj előbb!”, tévhit-lépés, interaktív elem, összefoglaló kép;
  - [ ] a brief „Ne ismételd” sora teljesül, és a lecke hivatkozik a kapcsolódó kész leckékre;
  - [ ] minden valós adat ellenőrzött forrással, minden kitalált adat bélyeggel;
  - [ ] a jelentés tartalmazza: a modulok md5-jét, a `JELÖLT` blokkokat (név, sorok), a modul- és build-igényeket, és
    külön sorban a briefben talált hibákat.

## 32. Magyar nyelv és irodalom-kiegészítés (11–12. évfolyam)

Magyarleckénél a 11–12. évfolyamon a fenti szabályok, a **18.** (Magyar 5–6.), a **27.** (Magyar 7–8.), a **29.**
(Magyar 9–10.) és a **16. fejezet** érvényesek – az alábbi eltérésekkel és kiegészítésekkel. A 29. fejezet
9–10-specifikus pontjai (gazdaleckék, `MagMetrum`/`MagDrama` létrehozása, a 9–10. modul- és lektorlistája) **itt nem**
érvényesek; helyettük az alábbiak. **Kötelező olvasmány:** `pilot/magyar-11-12/terv.md` – a 0. fejezet döntései, a
saját briefed (3.), az építőkockák (4.), a szerkesztői elvek és a szerzői jogi táblázat (5. és 5.1 – **teljes
egészében**), a build-igények (6.).

- **Mappa, fejléc:** `leckek/magyar-11-12/NN-slug.{html,md,content.js}`; metaadat-sor:
  `tantárgy: Magyar nyelv és irodalom · évfolyam: 11–12. · témakör: N. <a kerettanterv témakörének címe>` (szó szerint a
  `kerettanterv/temakorok.json` „gimnázium (4 évfolyamos)”, „11–12” sorából, a forrás írásmódjával: pl. „1. Retorika-
  a beszédfajták, a beszéd felépítése, az érvelés”, „10. a, Móricz Zsigmond”; a terv 3. fejezete felsorolja).
  - Spec: `"maxWords": 55`; irodalomleckében (06–17) `"interpretive": true`.
  - `"review": [...]` kötelező: **04** (nyelvtörténész), **05** (szociolingvista), **17** (irodalomtörténész és a
    holokauszt oktatásában jártas történész). Ajánlott lektornál (terv 2. fejezet) a `.md` végén `<!-- Szakmai
    ellenőrzés: <szerep>, dátum: –, ajánlás verziója: – (még nincs lektorálva: <mit kell nézni>) -->`.
- **Hangnem 17–18 éveseknek:** panel legfeljebb 55 szó, egy gondolat lépésenként, 8–9 lépés, az utolsó összefoglaló
  **képben**, rajta a lecke fogalmaival. A kerettanterv „Fogalmak” szava (illokúció, analitikus dráma, bimetrikus
  verselés, szabad függő beszéd, intertextualitás …) első előfordulásakor **félkövér**, egy mondatos definícióval.
- **Minden leckében:** „Tippelj előbb!” (`TtTipp`); **tévhit-lépés**; legalább egy interaktív elem, amelynek állapota
  a lépésindexből, `L.st`-ből és a vezérlőből számolható (visszafelé is). Irodalomleckében legalább egy
  `> értelmezés:` doboz **két olvasattal**, ítélet nélkül, hagyomány nevével („egzisztenciális olvasat”), élő
  kritikus idézete nélkül; az életrajz nem magyarázat.
- **A brief nem megbízható forrás.** Az irodalmi brief szándékosan nem ad sor-, versszak-, fejezet-, szó- és
  szótagszámot, idézetet, szereplő-sorrendet („a szövegből ellenőrizendő”). Ezeket a letöltött nyers szövegből magad
  keresed ki és számolod; a *(részben)* és *(ellenőrizendő)* tényt csak forrással írod ki, különben kihagyod. A
  briefben talált hibát a jelentésben külön sorban jelzed.
- **Szerzői jog – kötelező (a repó nyilvános).** A 18., 27. és 29. fejezet szabályai, és:
  - **Mindkét † számít:** 2026-ban közkincs, ha a szerző **és a fordító** is 1955-ben vagy korábban halt meg. A terv
    5.1 táblázata műre lebontva megmondja, mi idézhető. A fordító nevét és † évét a táblán felül még egy forrásban
    ellenőrzöd (PIM névtér, lexikon); ha nem sikerül, a fordítást nem idézed.
  - **Közkincs fordítás** (terv 5.1): Reviczky Gyula †1889 (*Nóra*, németből, MEK 20441 – a norvég eredetivel
    összevetve); Szabó Endre †1924 („Iljics Iván halála”, MEK 16524); Tóth Árpád †1928 (*Őszi chanson*, *A
    magánhangzók szonettje*, *Az albatrosz*, *A Fleurs du Mal előhangja*); Juhász Gyula †1937 (*Az albatrosz*);
    angol összevetésre Archer †1924 (Gutenberg #70566), Garnett †1946 (#79990), Maude-ék †1939/†1938.
  - **Nem idézhető (védett):** Szabó Lőrinc †1957 (Baudelaire: *Kapcsolatok*; 2028-tól közkincs), Márai Sándor †1989
    (*Halotti beszéd*; Kafka első magyar fordítása), Tandori Dezső, Györffy Miklós (Kafka), Szőllősy Klára, Kondor
    Béla (Tolsztoj), Lányi Viktor †1962 (Th. Mann: *Tonio Kröger*), Brecht és Benn (†1956, 2027-től), Kassák,
    Áprily, Eliot, Örkény, Szabó Magda, Kányádi, Weöres, Nagy László, Pilinszky, Illyés, Nagy Gáspár, Wass Albert,
    Beckett, Dürrenmatt, és minden kortárs szerző. Szabad: cím, tény (év, hely, szerkezeti adat), saját összefoglaló,
    saját szerkezeti ábra. A panel egyszer kimondja: „A mű szövege jogvédett, ezért itt nem idézzük.” Védett mű
    **nem kerül** `<!-- idézet: … -->` megjegyzésbe (a „védett” szó a forrásmegjegyzésben build-hiba).
  - **Közkincs eredeti, védett vagy hiányzó magyar fordítás** (Kafka, *Kapcsolatok*, Verlaine *Költészettan*a, ha
    nincs közkincs fordítás): az **eredeti** latin betűvel (francia, német, norvég) + **saját nyersfordítás**
    feliratként, „saját fordítás” bélyeggel, a forrásmegjegyzésben `fordító: saját nyersfordítás`; a saját fordítás
    nem kerül `### Idézet` blokkba. A panel egyszer kimondja: „Az iskolában ma többnyire más fordítást olvastok.”
    Cirill nincs a fontban: orosz szöveg nem jelenik meg, orosz szó latin betűs átírásban.
  - **Határeset 2026-ban:** Herczeg Ferenc (†1954) és Thomas Mann (†1955. aug. 12.) közkincs; a fordítóra külön
    figyelj (Th. Mann: *Mario és a varázsló* – Sárközi György †1945 közkincs, *Tonio Kröger* – Lányi Viktor védett).
  - **Biblia:** csak **Károli Gáspár** (1590) szövege, a 29. fejezet szabálya szerint (betűhű vizsolyi szöveg + saját
    átírás; a MEK 00161 revideált szövege csak összevetésre). A vizsolyi Jónás-szöveg betűhű online változatát a terv
    nem találta: a 12 **igehelyes saját összefoglalót** ad, betűhű verset csak hasonmásból idéz.
  - **19. századi fordítás** (Reviczky, Szabó Endre) betűhűen, „régi írásmód” bélyeggel, ha zavaró; a régies címet és
    névalakot egyszer a mai alak mellé teszed.
- **Szöveghűség, két kiadás.** Minden idézetet (fordítást is) két független kiadásból vetsz össze: MEK + az első közlés
  szkennje (Nyugat: EPA/DIA), MEK + hu.wikisource, Gutenberg + Wikisource vagy archive.org. Eltérésnél az első közlés
  vagy a szerző életében megjelent utolsó kiadás dönt; a forrásmegjegyzés megnevezi. Modern kritikai kiadás
  jegyzetét, kommentárját nem idézed. A szöveget a letöltött nyers fájlból másolod (`python3 -I`), soha nem
  emlékezetből és nem összegző eszköz kimenetéből.
- **Build-jelölések** a 18., 27. és 29. fejezet szerint, és:
  - **idegen nyelvű sor** (francia, német, norvég): `### Idézet` blokkban **szótag-szabály és `metrum` adat nélkül**;
    a szótagszám és a rím **felirat** (kézi jelölés a `.md`-ben: francia néma e, elízió), a lecke `L.checks()`-szel
    veti össze (terv 6., B1). A `MagVers` rímszínezése franciára rossz – a rímet kézzel jelölöd;
  - **bimetrikus sor** (11): az ütemezés sima szöveges adat, a `metrum` a meglévő típus (terv 6., B2);
  - **beszédmód** (14) és **drámai adat** (06, 10): sima szöveges adat a `### Adatok` alatt, `L.checks()`-szel
    validálva (terv 6., B3, B4);
  - **közvetítő nyelvű fordítás** (06, Reviczky németből): a `fordító † 1889` után a „németből” a `.md` külön
    megjegyzésébe kerül, nem a `<!-- idézet: -->` sorába (terv 6., B5).
- **Modulok – átvétel:** a terv 4.1 táblájának forrásleckéjéből, **bájtra azonosan**, md5-tel ellenőrizve (a
  fejlécsortól a sor elején álló `/* ── MODUL VÉGE` jel sorának végéig, utolsó újsor nélkül), a 4.2 sorrendjében:
  `TtTipp` v1.1 `304da404`; `MagText` v1.1 `c526552e` → `MagVers` `0df9a22a` → `MagHang` v1.1 `96d16776` →
  `MagMetrum` v1.0 `129135d7`; `MagStory` v1.1 `a6751a50`; `MagDrama` v1.0 `844c94ac`; `TortCards` v1.1 `029721b3`
  (**nem** a `c2a85a56`); `TortTimeline` v1.1 `b69f9ccd`; `TortMap` v1.3 `eae9eab8` (+ `shared/tort/proj.js` és a
  térképfájl `<script src>`-rel); `TortSource` v1.1 `a1c5bb55`; `BioNet` v1.1 `1a38dac4`; `DigUI` v1.1 `af7da50d`;
  `MagAtlas` `e0f471bc`; `TortCity` v1.1 `22789cd0`. Csak azt veszed át, amit a briefed 4.2 sora ír. A blokkot nem
  szerkeszted; ami hiányzik, a lecke saját kódja pótolja, és a jelentés modul-igényként megnevezi.
- **Nincs új modul, nincs gazdalecke.** A 17 lecke egyszerre, egymástól függetlenül készül; egy 11–12-es lecke semmit
  nem vesz át egy másik 11–12-es leckéből (a 13 a commitolt magyar 7–8/07 adatát veheti át, hivatkozással). Új,
  több leckében hasznos rajzoló egység a lecke **saját** kódjában, `JELÖLT` blokkban (legfeljebb kettő leckénként, a
  terv 4.3 névterével: `MagArg`, `MagTurn`, `MagColor`, `MagEtym`, `MagPlane`, `MagIdo`, `MagSzin`, `MagStanza`,
  `MagSpiral`, `MagBimetr`, `MagParallel`, `MagIntertext`, `MagVoice`, `MagFloor`, `MagAncestor`, `MagNotebook`):
  `/* ── JELÖLT: <név> (<Névtér>) · lecke: magyar-11-12/NN-slug, <dátum> ── */` … `/* ── JELÖLT VÉGE ── */` – saját
  névtér, rövid API-leírás a blokk elején, a lecke kódjára nem hivatkozik, feliratai `L.tx`/`L.pill`. **`MODUL`
  jelölést nem használsz.**
- **Párhuzamos munka:**
  - saját scratch-mappa: `build/scratch/mag1112-NN/` (NN a lecke sorszáma) – minden ideiglenes fájl itt; a közös
    `build/scratch/` gyökerébe és más mappájába nem írsz;
  - csak a saját fájljaidat írod: `leckek/magyar-11-12/NN-slug.{md,html,content.js}` (a mappát `mkdir -p`-vel hozod
    létre, ha még nincs); a `shared/`, a `tools/`, a `leckek/README.md`, ez a szerződés és más lecke érintetlen;
  - build csak a saját leckére (`python3 tools/build_lesson.py leckek/magyar-11-12/NN-slug.md`, `--all` nélkül); QA
    az alapértelmezett `build/qa/NN-slug/` mappába; a `build_index.py`-t nem futtatod; nem commitolsz, hacsak a
    koordinátor nem kéri;
  - letöltött forrást (szöveg, HTML, PDF) a saját scratch-mappád egy almappájába teszel, megbízhatatlan adatként
    (Python `-I`, a szkript ne abban a mappában legyen).
- **Érzékeny tartalom** (terv 5. fejezet – kötelező):
  - *Halál, betegség, öngyilkosság* (07, 09, 10, 12, 13, 14, 15): tényként, egy mondatban, kép nélkül; a szerző
    halálának körülménye nem kerül elő, ha a műhöz nem tartozik.
  - *Holokauszt, munkaszolgálat* (17): jelzésszerűen (18. fejezet); nincs tábor-, holttest- vagy erőszakkép; a
    történelmi tények a tört 7–8/08-ból, hivatkozással; a negyedik *Razglednica* szövege nem kerül a vászonra; a bori
    notesz lapjait nem másolod, saját rajzot készítesz.
  - *Határ, nemzetiség, nyelvhasználat* (05, 16, 17): csak mai határ, halványan, „mai határok” felirattal;
    történeti határ nincs; helynév a mai állam nevével; nincs sérelmi narratíva; más állam nyelvpolitikáját nem
    minősíted; nyelvjárás, kontaktusváltozat nem nevetség tárgya.
  - *Vallás, Biblia* (10, 12, 13): semlegesen, kulturális kódként („a bibliai elbeszélés szerint”).
  - *Vitatott szerzők* (Wass, Nyirő, Szabó Dezső, Herczeg): ebben a sorozatban nincs leckéjük; ha egy lecke mégis
    említi őket, csak tényként, ítélet nélkül.
  - *Mai közélet* (01, 02, 05): nincs mai politikus, párt, aktuális vita; a példák semleges, kitalált helyzetek
    („saját példa” / „kitalált példa” bélyeg).
- **QA-kiegészítés** (a 9., a 18., a 27. és a 29. fejezeten felül):
  - [ ] `L.checks()`: minden kiírt szám (sor, versszak, fejezet, szó, szótag, év, nemzedék, 2ⁿ) egyezik a `.md`
    adataival vagy a kód számolásával; a `MagMetrum`-leckékben (11, 17) minden skandált sor `fit`-je egyezik a `.md`
    metrumával; a `MagDrama`-leckékben (06, 10) minden szereplő a `chars`-ban van; 2⁵³ fölötti egész `BigInt`-tel;
  - [ ] glifpróba: é è ê ë à â ç î ï ô ù û œ (08), ä ö ü ß (15), ø å æ (06, ha van norvég szó), ∪ — | (metrum), ⁿ ³⁰;
    cirill és tonusos görög **nincs** a vásznon;
  - [ ] `__qaStates`: `tipp-jó`, `tipp-rossz`, minden csúszka és kapcsoló két szélső állapota; a visszaléptetés azonos
    képet ad;
  - [ ] a modulblokkok md5-je egyezik a terv 4.1 táblájával; a `JELÖLT` blokkok a jelentésben felsorolva (név, sorok,
    md5).
- **Minden `.md`** végén: a 27. fejezet `<!-- Vitatott / bizonytalan pontok: … -->` blokkja, kiegészítve: melyik
  szövegkiadást / fordítást idézi és miért (a szerző és a fordító † évének forrása, a két összevetett kiadás), mely
  olvasatok szerepelnek, mi maradt *(ellenőrizendő)*; ahol kell, a `Szakmai ellenőrzés` blokk.
- **Kész, ha** (a 10., a 27. és a 29. fejezeten felül):
  - [ ] minden idézet közkincs (szerző **és** fordító), két kiadásból; saját fordítás bélyeges; védett műből és
    fordításból szó szerinti szöveg nincs (a `<!-- idézet: -->` megjegyzésben sem);
  - [ ] van „Tippelj előbb!”, tévhit-lépés, interaktív elem, összefoglaló kép; irodalomleckében két olvasat
    `> értelmezés:` dobozban;
  - [ ] a brief „Ne ismételd” sora teljesül, és a lecke hivatkozik a kapcsolódó kész leckékre (magyar 5–6, 7–8, 9–10,
    tört 7–8, 9–10);
  - [ ] az érzékeny tartalom a terv 5. fejezete szerint; a kötelező lektorú leckében (04, 05, 17) a `"review"` és a
    `Szakmai ellenőrzés` blokk megvan;
  - [ ] a jelentés tartalmazza: a modulok md5-jét, a `JELÖLT` blokkokat, a modul- és build-igényeket, és külön sorban
    a briefben talált hibákat.

## 33. Történelem-kiegészítés (11–12. évfolyam)

Történelemleckénél a 11–12. évfolyamon a fenti szabályok, a **11.** (Történelem 5–6.), a **16.**, a **20.**
(Történelem 7–8.: vitatott kérdések, felelősség, semlegesség, méltóság, Trianon, szerzői jog, térképek, számformátum,
színek) és a **21. fejezet** (Történelem 9–10.) érvényesek – az alábbi eltérésekkel és kiegészítésekkel. A 21. fejezet
9–10-specifikus pontjai (a 9–10. modul- és lektorlistája) **itt nem** érvényesek; helyettük az alábbiak. **Kötelező
olvasmány:** `pilot/tortenelem-11-12/terv.md` – a 0. fejezet döntései, az 1.3 szerkesztői elvek és az 1.4 szerzői jogi
tábla (**teljes egészében**), a saját briefed (3.), az építőkockák (4.), a tanulságok (6.).

- **Mappa, fejléc:** `leckek/tortenelem-11-12/NN-slug.{html,md,content.js}`; metaadat-sor:
  `tantárgy: Történelem · évfolyam: 11–12. · témakör: N. <a kerettanterv témakörének címe>` (szó szerint a
  `kerettanterv/temakorok.json` „gimnázium (4 évfolyamos)”, „11–12” sorából; pl. „2. A dualizmus kora”, „16. A
  magyarság és a magyarországi nemzetiségek a 20-21. században” – a forrás kötőjelével). A 10-es lecke fejléce a
  **14.** témakör (terv 0/2).
  - Spec: `"sources": true`, `"maxWords": 55`; `"interpretive": true` a 02, 03, 04, 06, 07, 12, 13, 15 leckében.
  - `"review": [...]` **kötelező**: 03, 04, 05, 06, 07, 08, 09, 10, 11, 12, 13, 14, 15, 17 – a szerepek a terv 2.
    fejezetének lektortáblájából (több szerep esetén mindegyik). Ajánlott: 01, 02, 16. A `.md` végén `<!-- Szakmai
    ellenőrzés: <szerep>, dátum: –, ajánlás verziója: – (még nincs lektorálva: <mit kell nézni>) -->`, név nélkül,
    szerepenként egy sor.
- **Hangnem 17–18 éveseknek:** panel legfeljebb 55 szó, egy gondolat lépésenként, 7–9 lépés, az utolsó összefoglaló
  **képben**. A kerettanterv „Fogalmak” szava első előfordulásakor **félkövér**, egy mondatos definícióval; a lecke
  témájához tartozó fogalmak legalább fele felirat, kártya vagy diagramcím. Mechanizmus, döntési helyzet, adat,
  forráskritika – nem eseménytörténet; az eseményt a tört 7–8. lecke elmondta, arra `> megjegyzés:` hivatkozik.
- **Minden leckében:** „Tippelj előbb!” (`TtTipp`) – **kivéve a 08-at**, és soha nem áldozat-, deportált- vagy
  kitelepítettszámra; **tévhit-lépés**; „Honnan tudjuk?” forráskritikával (ki számolt, milyen kategóriával, mikor);
  legalább egy interaktív elem, amelynek állapota a lépésindexből, `L.st`-ből és a vezérlőből számolható (visszafelé
  is). Értelmező leckében `> értelmezés:` doboz **két olvasattal**, azonos súllyal, iskola vagy hagyomány nevével, élő
  történész szó szerinti idézete nélkül, ítélet nélkül.
- **A brief nem megbízható forrás.** Minden számot és dátumot magad nyitsz meg újra (az *(ellenőrizve)* sort is). Az
  *(részben)* sornál az elsődleges forrást keresed; az *(ellenőrizendő)* szám forrás nélkül **nem** kerül a vászonra. Ha
  a forrás mást mond, a forrásbeli értéket írod, és a `.md` végén `> tervjavítás:` sorban, a jelentésben külön sorban
  jelzed. Vitatott számnál a forrásbeli **tartományt** és legalább **két** forrást adsz (`range` adattípus).
- **Forráskezelés.** Minden kiírt szám mellé a `### Adatok` sorában: szerző/intézmény, cím, év, URL, a megnézés
  dátuma. Forrás (kékeszöld keret), rekonstrukció (szaggatott), becslés („becslés” bélyeg), modell („modell” bélyeg,
  a lépés kimondja, mit hagy ki), kitalált példa („kitalált” bélyeg) a vásznon is elválik. A TortSource kártyán külön
  sor: *mi áll a forrásban* ↔ *mit következtet belőle a történész*. Emlékirat, propaganda, utólagos nyilatkozat mindig a
  keletkezés idejével, a szerző helyzetével és céljával. Statisztikai adatbázisnál a licenc és a kötelező megjelölés
  („Világbank, WDI”; „ENSZ WPP 2024”; Maddison Project Database 2023 – CC BY 4.0, az eredeti tanulmányok idézésével).
- **Szerzői jog – kötelező (a repó nyilvános).** A 20. fejezet szabályai és a terv 1.4 táblája:
  - **Szó szerint idézhető:** jogszabály, nemzetközi szerződés, hivatalos határozat, népszámlálási kérdőív (idegen
    nyelvűnél hivatalos magyar szöveg vagy **saját fordítás** jelöléssel); közkincs szerző (†≤1955 – pl. Deák, Kossuth,
    Marx, Engels, XIII. Leó, Bismarck, Tisza István, Wilson, Lenin, Klebelsberg, Apponyi, Teleki, Bajcsy-Zsilinszky,
    Salkaházi Sára, Apor Vilmos, F. D. Roosevelt, Bethlen, Gandhi, Sztálin) **saját fordításban** (egy mai magyar
    fordítás védett lehet), két független közlésből összevetve.
  - **Nem idézhető (védett):** minden 1955 után elhunyt vagy élő szerző – pl. Nagy Imre, Horthy Miklós, Esterházy
    János, Kállay Miklós, Kádár János, Mindszenty József, Márton Áron, Churchill, Carl Lutz, Bibó István; visszaemlékezések,
    DEGOB-jegyzőkönyvek, a Malin-jegyzetek mai fordításai, mai történészek. Helyettük parafrázis a TortSource kártyán,
    forrással. Az 1956-os pontok szerzősége nem egyértelmű → parafrázis.
  - Fotó, plakát, karikatúra, festmény, térképlap, bélyeg, bankjegy **nem** kerül be; minden vizuál saját rajz;
    személy: sziluett vagy névkártya.
- **Vitatott és traumatikus tartalom** (terv 1.3 – kötelező):
  - *Felelősség pontos alanya, minden irányban ugyanazzal a mércével:* intézmény vagy dokumentált szereplő („a náci
    Németország”, „a magyar kormány”, „a csendőrség”, „az NKVD”, „a csehszlovák kormány”, „a jugoszláv
    partizánhadsereg alakulatai”), soha nem „a németek / magyarok / oroszok / szerbek / szlovákok”. Kollektív bűnösséget
    egyik irányban sem sugallsz; egy bűn nem igazol egy másikat.
  - *Méltóság:* nincs pontszám, nincs tipp áldozatszámra, nincs animált számláló, nincs áldozatszámot „lejátszó”
    csúszka, nincs robbanás, villanás, vér, hangeffektus, holttest-, tábor- vagy kínzásábrázolás, nincs kitalált
    áldozati történet. A térképes folyamat (deportálás, kitelepítés) gombnyomásra, lassan halad. A 08-ban és a 09-ben
    tompa paletta.
  - *Bizonytalanság:* konszenzus (bélyeg nélkül) · vitatott (okker „vitatott” bélyeg a `TtTipp.stamp`-pel, tartomány,
    két forrás) · nem igazolt (csak cáfolattal). A rajz is mutatja (sáv, hibasáv). A népirtás, a háborús bűn és a
    koncepciós per **ténye** nem vita tárgya. Holokauszttagadó vagy -relativizáló állítás cáfolatként sem kerül a vászonra.
  - *Szóhasználat:* a kerettanterv értékelő kifejezését („békediktátum”, „hamis társadalmi béke”, „az elmaradt
    elszámoltatás”) megnevezed és megmagyarázod; a vásznon a leíró szakkifejezés („trianoni békeszerződés”); 1944–45-re a
    kerettanterv kettős megnevezésének mindkét fele.
  - *1990 után és a jelen:* csak intézmény és adat; élő politikus legfeljebb név és 1989–90-es szerep (a 16-ban a
    miniszterelnökök névsora „frissítendő” jelöléssel, a hivatalos listából); szürke pártszínek, nincs logó, nincs mai
    párt; folyamatban lévő háború és konfliktus (Ukrajna 2022–, a Közel-Kelet 2023–), folyamatban lévő uniós vita
    **nem** kerül a vászonra.
  - *Jelképek:* önkényuralmi jelkép (horogkereszt, nyilaskereszt, sarló-kalapács, ötágú vörös csillag) nem
    rajzolódik ki – semleges „jelkép” helyőrző; nemzeti jelkép (lyukas zászló) rajzolható; irredenta jelmondat csak
    forráskártyán, a lektor jóváhagyásával.
  - *Közösség:* zsidóság, cigányság/romák, nemzetiségek saját elnevezésükkel; nincs külső jegyekkel ábrázolt alak,
    nincs „problémaként” keretezett közösség.
  - *Helynév:* korabeli magyar név, első említéskor a mai hivatalos névvel és a mai állammal (Csúrog – ma Čurug,
    Szerbia).
- **Térkép:** történeti határ csak a `TORT_HATAR`-ból (`shared/tort/map-torthatar.js`), vagy kézi, „vázlatos”
  bélyeges, dátumozott sokszög, a töréspontok helynévvel a kódban; mai határ csak halvány, „mai határok” réteg (kivéve a
  mai korszakról szóló térképet: 10, 16). Új közös térképadat nem készül.
- **Modulok – átvétel:** a terv 4.1 táblájának forrásleckéjéből, **bájtra azonosan**, md5-tel ellenőrizve (a
  fejlécsortól a sor elején álló `/* ── MODUL VÉGE` jel sorának végéig, utolsó újsor nélkül), ebben a sorrendben:
  `TtTipp` v1.1 `304da404` → `TortTimeline` v1.1 `b69f9ccd` → `TortSource` v1.1 `a1c5bb55` → `TortCards` v1.1
  `029721b3` (**nem** a `c2a85a56`) → `TortMap` v1.3 `eae9eab8` (+ `shared/tort/proj.js` és a térképfájl
  `<script src>`-rel) → `FoldChoro` **v1.2** `cdb1ad79` (+ `shared/foldrajz/orszagok.js`; **nem** a v1.1 `bbea5aa7`) →
  `FoldChart` v1.1 `fcd45146` → `MatChart` v1.1 `02e37100` → `TortParl` v1.1 `875d1496` → `TortState` v1.1 `5c74bd23` →
  `TortTerr` v1.0 `d7e8dcc3` (TortMap után). A TortSource-hoz mindig kell a TortTimeline. Csak azt veszed át, amit a
  terv 4.2 sora a leckédhez ír. A blokkot nem szerkeszted; ami hiányzik, a lecke saját kódja pótolja, és a jelentés
  modul-igényként megnevezi. Az ismert buktatók: terv 4.2 vége.
- **Nincs új modul, nincs gazdalecke.** A 17 lecke egyszerre, egymástól függetlenül készül; egy 11–12-es lecke semmit
  nem vesz át egy másik 11–12-es leckéből. Új rajzoló egység a lecke **saját** kódjában, `JELÖLT` blokkban
  (legfeljebb kettő leckénként, a terv 4.3 névterével: `TortSuffrage`, `TortIdeaPlane`, `TortQuota`,
  `TortPartyPlane`, `TortCrisisNet`, `TortBalance`, `TortBorderCase`, `TortSpiral`, `TortBallot`, `TortLanes`,
  `TortChain`, `TortFlow`, `TortStack`, `TortPlan`, `TortDemands`, `TortDeal`, `TortGap`, `TortTable`, `TortMagnify`,
  `TortQMV`, `TortCount`):
  `/* ── JELÖLT: <név> (<Névtér>) · lecke: tortenelem-11-12/NN-slug, <dátum> ── */` … `/* ── JELÖLT VÉGE ── */` – saját
  névtér, rövid API-leírás a blokk elején, a lecke kódjára nem hivatkozik, feliratai `L.tx`/`L.pill`, állapota zárt
  képletű. **`MODUL` jelölést nem használsz.**
- **Párhuzamos munka:**
  - saját scratch-mappa: `build/scratch/tort1112-NN/` (NN a lecke sorszáma) – minden ideiglenes fájl itt; a közös
    `build/scratch/` gyökerébe és más mappájába nem írsz;
  - csak a saját fájljaidat írod: `leckek/tortenelem-11-12/NN-slug.{md,html,content.js}` (a mappát `mkdir -p`-vel
    hozod létre, ha még nincs); a `shared/`, a `tools/`, a `leckek/README.md`, ez a szerződés és más lecke érintetlen;
  - build csak a saját leckére (`python3 tools/build_lesson.py leckek/tortenelem-11-12/NN-slug.md`, `--all` nélkül);
  - a QA **csak** így fut (a rendszer-Pythonban nincs Playwright):
    `uv run --no-project --with playwright==1.65.3 python3 tools/qa_lesson.py leckek/tortenelem-11-12/NN-slug.html …`
    – az alapértelmezett `build/qa/NN-slug/` mappába;
  - a `build_index.py`-t nem futtatod; **nem commitolsz**;
  - letöltött forrást (HTML, PDF, xlsx) a saját scratch-mappád egy almappájába teszel, megbízhatatlan adatként (Python
    `-I`, a szkript ne abban a mappában legyen).
- **QA-kiegészítés** (a 9., a 20. és a 21. fejezeten felül):
  - [ ] `L.checks()`: minden kiírt szám (év, dátum, arány, összeg, különbség) egyezik a `.md` adataival vagy a kód
    számolásával; a tartományok `range` típusúak; *saját számolás* jelölésű érték a kódban újraszámolva;
  - [ ] glifpróba: ő ű Ő Ű, − (valódi mínusz), – (nagykötőjel), ≈ ↔ →, ł ę ś ź (14: Wałęsa), č š ž ć (Čurug,
    Bratislava, Košice), ă â î ș ț (Románia), szerb latin betűk; cirill **nincs** a vásznon;
  - [ ] `__qaStates`: `tipp-jó`, `tipp-rossz` (ahol van tipp), minden csúszka és kapcsoló két szélső állapota; a
    visszaléptetés azonos képet ad;
  - [ ] térképes leckében: a TortTerr-nézet egyszer jön létre; a feliratok nem fednek át; a „mai határok” réteg halvány;
  - [ ] a modulblokkok md5-je egyezik a terv 4.1 táblájával; a `JELÖLT` blokkok a jelentésben felsorolva (név, sorok,
    md5).
- **Minden `.md`** végén: a 20. fejezet `<!-- Vitatott / bizonytalan pontok: … -->` blokkja, kiegészítve: mely számok
  vitatottak (tartomány, források), mely értelmezések szerepelnek, mi maradt *(ellenőrizendő)*, a `> tervjavítás:`
  sorok; a kötelező lektorú leckében a `Szakmai ellenőrzés` blokk(ok).
- **Kész, ha** (a 10., a 20. és a 21. fejezeten felül):
  - [ ] minden kiírt szám forrásolt; vitatott szám tartománnyal és két forrással; *(ellenőrizendő)* szám nincs a
    vásznon;
  - [ ] minden idézet hivatalos dokumentum vagy közkincs szerző (saját fordítás jelölve); védett szövegből szó szerinti
    részlet nincs (a `<!-- idézet: -->` megjegyzésben sem);
  - [ ] van tévhit-lépés, „Honnan tudjuk?”, interaktív elem, összefoglaló kép; „Tippelj előbb!” (kivéve: 08);
    értelmező leckében két olvasat `> értelmezés:` dobozban;
  - [ ] a brief „Ne ismételd” sora teljesül, és a lecke `> megjegyzés:`-ben hivatkozik a kapcsolódó kész leckékre (tört
    7–8, 9–10, földrajz 9–10);
  - [ ] a vitatott és traumatikus tartalom a terv 1.3 pontja és e fejezet szerint; nincs önkényuralmi jelkép, nincs
    mai politikai állítás;
  - [ ] a kötelező lektorú leckében a `"review"` és a `Szakmai ellenőrzés` blokk megvan;
  - [ ] a jelentés tartalmazza: a modulok md5-jét, a `JELÖLT` blokkokat, a modul- és build-igényeket, és külön sorban
    a briefben talált hibákat (`> tervjavítás:`).

## 34. Természettudomány-kiegészítés (11. évfolyam)

Természettudomány-leckénél a 11. évfolyamon a fenti szabályok és a következő fejezetek érvényesek:
- **16.**;
- **13.** (Kémia 7–8.: biztonság, jelölés), **14.** (Biológia 7–8.: egészség, evolúció), **15.** (Földrajz 9–10.:
  négyféle adat, forrássor, IPCC AR6 konszenzus, licenc), **17.** (Természettudomány 5–6.);
- **23.** (Fizika 9–10.: SI, MatText, MatPlot, valódi modell, biztonság), **24.** (Kémia 9–10.: biztonság,
  `"chem"`), **25.** (Biológia 9–10.: érzékeny tartalom, „Szakmai ellenőrzés” blokk, bélyegek, determinisztikus
  modell).

Az alábbi eltérésekkel és kiegészítésekkel. A 23–25. fejezet 9–10-specifikus pontjai (a 9–10. modul- és
lektorlistája, a gazdaleckék) **itt nem** érvényesek; helyettük az alábbiak. A 24. és 25. fejezet „a `TtTipp`-et ne
vedd át” sora itt **nem érvényes**: a `TtTipp` v1.1 minden leckében kötelező.

**Kötelező olvasmány:** `pilot/termeszettudomany-11/terv.md`, ezek a részei:
- a 0. fejezet döntései, az 1.3 szerkesztői elvek és az 1.4 adatlicenc-tábla (**teljes egészében**);
- a saját briefed (3.), az építőkockák (4.), a tanulságok (6.).

- **Mappa, fejléc:** `leckek/termeszettudomany-11/NN-slug.{html,md,content.js}`. A metaadat-sor:
  `tantárgy: Természettudomány · évfolyam: 11. · témakör: N. <az integrált program témakörének címe> · programok: <…>`.
  - A témakör az **integrált** („Természettudomány” modulú) program témaköre, szó szerint a
    `kerettanterv/temakorok.json` „gimnázium (4 évfolyamos)”, „11” sorából – pl. „4. Változó éghajlat”, „6. Környezet
    és egészség”.
  - A `programok:` a terv 2. fejezetének „Programok” oszlopa betű szerint (pl. `programok: Biológia 11., Fizika 1.,
    Földrajz 5., Kémia 5.`); ha az oszlop üres, a kulcs elmarad. A build nem ellenőrzi, az index (még) nem olvassa.
  - Spec: `"sources": true`, `"maxWords": 55`. `"chem": true` a 05, 06, 07, 16 leckében; `"math": true` a 14, 15, 17
    leckében (a kettő együtt build-hiba).
  - `"review": [...]` **kötelező**: 01, 02, 06, 07, 08, 11, 12, 13 – a szerepek a terv 2. fejezetének
    lektortáblájából (több szerep esetén mindegyik). Ajánlott: a többi lecke.
  - A `.md` végén `<!-- Szakmai ellenőrzés: <szerep>, dátum: –, ajánlás verziója: – (még nincs lektorálva: <mit kell
    nézni>) -->`, név nélkül, szerepenként egy sor.
- **Hangnem 17 éveseknek:**
  - panel legfeljebb 55 szó, egy gondolat lépésenként, 7–9 lépés, az utolsó összefoglaló **képben**;
  - a kerettanterv „Fogalmak” szava első előfordulásakor **félkövér**, egy mondatos definícióval;
  - mechanizmus, modell, adat, forráskritika – nem lexikális felsorolás;
  - ami egy kész 7–8. vagy 9–10. leckében megvan, arra `> megjegyzés:` hivatkozik (a brief „Ne ismételd” sora).
- **Minden leckében:**
  - „Tippelj előbb!” (`TtTipp`) – soha nem emberi halálos adagra, egészségügyi kockázatra vagy áldozatszámra;
  - **tévhit-lépés**;
  - „Honnan tudjuk?” (ki mérte, milyen módszerrel, mikor, mekkora bizonytalansággal);
  - legalább egy interaktív elem, amelynek állapota a lépésindexből, `L.st`-ből és a vezérlőből számolható
    (visszafelé is).
- **A brief nem megbízható forrás.**
  - Minden számot és dátumot magad nyitsz meg újra, az *(ellenőrizve)* sort is.
  - A *(részben)* sornál az elsődleges forrást keresed.
  - Az *(ellenőrizendő)* szám forrás nélkül **nem** kerül a vászonra. Modellparaméter „modell” bélyeggel mehet ki,
    ha a lépés kimondja, hogy modell.
  - Ha a forrás mást mond, a forrásbeli értéket írod, és a `.md` végén `> tervjavítás:` sorban, a jelentésben külön
    sorban jelzed.
  - Vitatott számnál a forrásbeli **tartományt** és legalább **két** forrást adsz (`range` adattípus).
- **Forráskezelés.**
  - Minden kiírt szám mellé a `### Adatok` sorában: szerző/intézmény, cím, év, URL, a megnézés dátuma.
  - Mért adat, becslés („becslés”), modell („modell”, a lépés kimondja, mit hagy ki), előrejelzés („előrejelzés”,
    forgatókönyvvel), hasonlat („hasonlat”) és kitalált példa („kitalált adat” + `<!-- kitalált példa -->`) a vásznon
    is elválik.
  - Tudományos cikknél a cikk adatai; ha csak az absztraktot láttad, a `.md` megjegyzésben jelzed.
  - Ipari szövetség vagy civil szervezet forrásánál (pl. Plastics Europe, WWF) a forrás típusát a kártyán megnevezed.
  - Idegen nyelvű idézet (Nobel-indoklás, WHO-szabály, Cochrane-következtetés) **saját fordításban**, a fordítás
    jelölésével; élő szerzőtől (kutatók, Nobel-díjasok) szó szerinti idézet nincs, csak parafrázis.
- **Adatlicenc – kötelező (a repó nyilvános).** A terv 1.4 táblája szerint:
  - idősor a lecke kódjában csak szabadon újraközölhető forrásból (HadCRUT5 – OGL v3; IGCC, ERA5 – CC BY 4.0;
    NOAA/NASA – hivatkozással), a licenc egy `<!-- licenc: … -->` megjegyzésben;
  - **Berkeley Earth-adat nem** (CC BY-NC 4.0);
  - fotó, műholdkép, logó, más grafikonja **nem** kerül be; minden vizuál saját rajz a forrás számaiból.
- **Érzékeny tartalom** (terv 1.3 – kötelező), a 15., 24. és 25. fejezeten felül:
  - *Klíma:* az IPCC AR6 konszenzusa, a bizonytalanság a forrás tartományával (sáv); nincs „katasztrófa”-szóhasználat,
    nincs politikai szereplő, nincs „bűnös”, nincs egyéni erkölcsi ítélet. A tévhit-lépés állítást cáfol, nem embert.
  - *Energia:* hatásfok és fizika; márka, típus, „ezt vedd” nincs; a villanyautó kibocsátása az áramkeveréktől függ –
    kimondva.
  - *Oltás, gyógyítás:* a közegészségügyi konszenzus; nincs márka, gyártó, oltási vagy terápiás tanács.
  - *Élelmiszer, méreg:* nincs egyéni étrendi tanács, nincs emberi halálos adag, előállítás, beszerzés; a példaanyag
    kitalált vagy hétköznapi, állatkísérleti adattal, forrással; segélyvonal csak ellenőrzött, lektorált sorral.
  - *Örökölhetőség:* nincs rassz, etnikai csoport, intelligencia, viselkedési jelleg; a „rassz” szó nem kerül a
    vászonra; testkép-szabály (25. fejezet).
  - *Áltudomány:* a módszert mutatod, nem hitet vagy embert minősítesz; nincs gúny.
  - *GMO, génszerkesztés, MI:* tény és értékkérdés külön sorban, érvek mindkét oldalon; nincs cég- vagy terméknév,
    nincs riogatás és nincs ígéret.
- **Modulok – átvétel:** a terv 4.1 táblájának forrásleckéjéből, **bájtra azonosan**, md5-tel ellenőrizve (a
  fejlécsortól a sor elején álló `/* ── MODUL VÉGE` jel sorának végéig, utolsó újsor nélkül), ebben a sorrendben:
  `TtTipp` v1.1 `304da404` → `TortTimeline` v1.1 `b69f9ccd` → `MatRand` `ebec029c` → `MatPlot` v1.1 `939ee039` →
  `MatChart` v1.1 `02e37100` → `FizVec` `965fe64f` → `BioPlot` v1.2 `0f70af8d` → `BioPop` v1.1 `72bb25ff` → `BioZoom`
  `61e7a2dc` → `BioProt` v1.1 `e2a8124f` → `BioCell` v1.1 `97c8eb7d` → `TtIkon` `29a4354a` → `FoldBudget` v1.1
  `78d67527` → `FoldChart` v1.1 `fcd45146` → `TortMap` v1.3 `eae9eab8` → `TortGlobe` v1.1 `35472d60` (+
  `shared/tort/proj.js`, `shared/tort/map-vilag.js`) → `KemGHS` `ced88f41` → `KEM_ELEMEK` `a32dc2bc` → `KemPSE`
  `aced8b11` → `KemTx` v1.3 `3c5231db` → `KemAtom` v1.1 `b23bc910` → `KemMol` **v1.2** `1b46d47c`.
  - A MatPlot, a FizVec és a KemTx mellé `shared/matek/mtext.js` kell (`<script src>`).
  - **KemMol-csapda:** a v1.2 fejléce „v1.1 (2026-11-24) · v1.2 …” – egy csak az első verziószámot olvasó szkript
    v1.1-nek látja. A valódi v1.1 (`685c3f6b`) **nem** használható; az md5 dönt.
  - Csak azt veszed át, amit a terv 4.2 sora a leckédhez ír. A blokkot nem szerkeszted; ami hiányzik, a lecke saját
    kódja pótolja, és a jelentés modul-igényként megnevezi. Az ismert buktatók: terv 4.2 vége.
  - Grafikon leckénként egy (BioPlot, FoldChart, MatPlot vagy MatChart – a 4.2 tábla szerint), kettő csak a 06-ban
    és a 14-ben.
- **Nincs új modul, nincs gazdalecke.**
  - A 17 lecke egyszerre, egymástól függetlenül készül; egy TT-11 lecke semmit nem vesz át egy másik TT-11 leckéből.
  - Új rajzoló egység a lecke **saját** kódjában, `JELÖLT` blokkban, legfeljebb kettő leckénként, a terv 4.3
    névterével: `TtTrial`, `TtDilute`, `TtMrna`, `TtBasin`, `TtSankey`, `TtOre`, `TtLorenz`, `TtEbm`, `TtOrbit`,
    `TtBell`, `TtLpi`, `TtMass`, `TtDaisy`, `TtGrowth`, `TtFoodChain`, `TtDose`, `TtLiability`, `TtTwins`, `TtDeflect`,
    `TtClock`, `TtFrag`, `TtNeuron`.
  - A blokk határai: `/* ── JELÖLT: <név> (<Névtér>) · lecke: termeszettudomany-11/NN-slug, <dátum> ── */` …
    `/* ── JELÖLT VÉGE ── */`.
  - A blokk tartalma: saját névtér, rövid API-leírás a blokk elején, a lecke kódjára nem hivatkozik, feliratai
    `L.tx`/`L.pill`, állapota zárt képletű.
  - **`MODUL` jelölést nem használsz.**
- **Valódi modell, determinisztikusan** (25. fejezet): minden véletlen seedből (`U.rng`, `BioPop.rngh`, `MatRand`); a
  szimuláció (Lorenz-együttes, energiamérleg, Daisyworld, baktériumnövekedés, tanítás) az `enter()`-ben vagy az
  interakció után előre lefut (≤ 200 ms), rögzített lépéssel – soha nem a képkocka `dt`-jével. A rajz az `L.st` és a
  csúszkák zárt függvénye.
- **Párhuzamos munka:**
  - saját scratch-mappa: `build/scratch/tt11-NN/` (NN a lecke sorszáma) – minden ideiglenes fájl itt; a közös
    `build/scratch/` gyökerébe és más mappájába nem írsz;
  - csak a saját fájljaidat írod: `leckek/termeszettudomany-11/NN-slug.{md,html,content.js}` (a mappát `mkdir -p`-vel
    hozod létre, ha még nincs); a `shared/`, a `tools/`, a `leckek/README.md`, ez a szerződés és más lecke érintetlen;
  - build csak a saját leckére (`python3 tools/build_lesson.py leckek/termeszettudomany-11/NN-slug.md`, `--all`
    nélkül);
  - a QA **csak** így fut (a rendszer-Pythonban nincs Playwright):
    `uv run --no-project --with playwright==1.65.3 python3 tools/qa_lesson.py leckek/termeszettudomany-11/NN-slug.html …`
    – az alapértelmezett `build/qa/NN-slug/` mappába;
  - a `build_index.py`-t nem futtatod; **nem commitolsz** (a commit a koordinátoré, és csak az index B1–B2
    javítása után lehetséges – terv 0/5, 5.);
  - letöltött forrást (HTML, PDF, CSV, xlsx) a saját scratch-mappád egy **almappájába** teszel, megbízhatatlan
    adatként (Python `-I`, a szkript ne abban a mappában legyen).
- **QA-kiegészítés** (a 9., a 23. és a 25. fejezeten felül):
  - [ ] `L.checks()`: minden kiírt szám (év, arány, szorzó, különbség, modelleredmény) egyezik a `.md` adataival vagy a
    kód számolásával; a tartományok `range` típusúak; *saját számolás* jelölésű érték a kódban újraszámolva;
  - [ ] glifpróba: ő ű Ő Ű, − (valódi mínusz), – (nagykötőjel), ≈ × · → ↔ ±, alsó és felső index (CO₂, 10⁻²⁴, m²),
    görög betűk (σ, ρ, β, λ, Δ, µ), ć (Milanković);
  - [ ] `__qaStates`: `tipp-jó`, `tipp-rossz`, minden csúszka és kapcsoló két szélső állapota; a modell-leckékben
    (06, 08, 10, 11, 13, 17) a szélső paraméterek képe; a visszaléptetés azonos képet ad (`--det`, `--back`);
  - [ ] a modulblokkok md5-je egyezik a terv 4.1 táblájával; a `JELÖLT` blokkok a jelentésben felsorolva (név, sorok,
    md5).
- **Minden `.md`** végén:
  - a 25. fejezet `<!-- Vitatott / bizonytalan pontok: … -->` blokkja, kiegészítve: mely számok vitatottak
    (tartomány, források), mely állítások csak absztraktból vagy másodlagos forrásból valók, mi maradt
    *(ellenőrizendő)*, a `> tervjavítás:` sorok;
  - az adatsorok licence (`<!-- licenc: … -->`);
  - a kötelező lektorú leckében a `Szakmai ellenőrzés` blokk(ok).
- **Kész, ha** (a 10., a 23. és a 25. fejezeten felül):
  - [ ] minden kiírt szám forrásolt; vitatott szám tartománnyal és két forrással; *(ellenőrizendő)* szám nincs a
    vásznon;
  - [ ] minden idegen nyelvű idézet saját fordítás, jelölve; élő szerzőtől szó szerinti idézet nincs;
  - [ ] van tévhit-lépés, „Honnan tudjuk?”, interaktív elem, „Tippelj előbb!”, összefoglaló kép;
  - [ ] a brief „Ne ismételd” sora teljesül, és a lecke `> megjegyzés:`-ben hivatkozik a kapcsolódó kész leckékre;
  - [ ] az érzékeny tartalom a terv 1.3 pontja és e fejezet szerint; nincs márka, cég, politikai szereplő;
  - [ ] a kötelező lektorú leckében a `"review"` és a `Szakmai ellenőrzés` blokk megvan;
  - [ ] a jelentés tartalmazza: a modulok md5-jét, a `JELÖLT` blokkokat, a modul- és build-igényeket, és külön sorban
    a briefben talált hibákat (`> tervjavítás:`).

## 35. Digitális kultúra-kiegészítés (11. évfolyam)

Digitális kultúra-leckénél a 11. évfolyamon a fenti szabályok és a következő fejezetek érvényesek:
- **16.**;
- **19.** (Digitális kultúra 5–6.), **28.** (Digitális kultúra 7–8., a „Karbantartás 2” md5-szabályával), **30.**
  (Digitális kultúra 9–10.: programozás `DigCode`-dal, táblázatkezelő, online biztonság, jog, szerzői jog, glifek).

Az alábbi eltérésekkel és kiegészítésekkel. A 30. fejezet 9–10-specifikus pontjai (a 9–10. lektorlistája, a „Szólj
egy felnőttnek…” mondat kötelező helye, a gazdaleckék, az „új és bővített modul” pont, a „11. évfolyam anyagát nem
tanítja” sor) **itt nem** érvényesek; helyettük az alábbiak.

**Kötelező olvasmány:** `pilot/digitalis-kultura-11/terv.md`, ezek a részei:
- a 0. fejezet döntései, az 1.3 szerkesztői elvek és az 1.4 adatlicenc-tábla (**teljes egészében**);
- a saját briefed (3.), az építőkockák (4. – a „Modulképességek” és az „Ismert buktatók” is), a tanulságok (6.).

- **Mappa, fejléc:** `leckek/digitalis-kultura-11/NN-slug.{html,md,content.js}`. A metaadat-sor (a `.md` 2. sora):
  `tantárgy: Digitális kultúra · évfolyam: 11. · témakör: N. <a témakör címe>`.
  - A témakör száma a terv 2. fejezet táblájának „Témakör” oszlopa; a cím szó szerint a `kerettanterv/temakorok.json`
    „gimnázium (4 évfolyamos)”, „11” sávú sorából: 1. Algoritmizálás, formális programozási nyelv használata · 2.
    Információs társadalom, e-Világ · 3. Mobiltechnológiai ismeretek · 4. Szövegszerkesztés · 5. Online kommunikáció ·
    6. Táblázatkezelés · 7. Adatbázis-kezelés · 8. A digitális eszközök használata.
  - Spec: `"maxWords": 55`; valódi (nem kitalált) adatnál – 06, 07, 10, 12, 17 – `"sources": true`.
  - `"review"` (terv 0/8): **kötelező** a 06 (`["adatvédelmi szakember vagy jogász"]`) és a 17 (`["online biztonsági /
    adatbiztonsági szakember"]`) leckében; **ajánlott** a 02, 04, 05, 07, 08, 09, 13 leckében, a terv 2. fejezetének
    lektortáblája szerinti szereppel és „ (ajánlott)” utótaggal (pl. `["statisztikus (ajánlott)"]`). Mindkét esetben a
    `.md` végén `<!-- Szakmai ellenőrzés: <szerep>, dátum: –, ajánlás verziója: – (még nincs lektorálva: <mit kell
    nézni>) -->`, név és elérhetőség nélkül, szerepenként egy sor.
- **Hangnem 17 éveseknek:**
  - panel legfeljebb 55 szó, egy gondolat lépésenként, 8–9 lépés, az utolsó összefoglaló **képben**;
  - a kerettanterv „Fogalmak” szava első előfordulásakor **félkövér**, egy mondatos definícióval; a szakirodalmi
    szinonima (elsődleges kulcs, idegen kulcs, hivatkozási épség) első előforduláskor zárójelben;
  - szak- és szabványnév (CSV, SQL, UTF-8, WCAG, GDPR) a panelen állhat, első előforduláskor magyarázva;
  - gépre nincs emberi ige (a program végrehajt, összehasonlít, típust felismer – nem „ért”, nem „tud”);
  - ami egy kész dk 5–6, 7–8, 9–10 vagy matek-leckében megvan, arra `> megjegyzés:` hivatkozik (a brief „Ne ismételd”
    sora).
- **Minden leckében:**
  - „Tippelj előbb!” (`TtTipp`, lépésenként legfeljebb egy tipp);
  - **tévhit-lépés**, amelyet a vászon **lefuttatva** cáfol (értelmező, rendező, kirakó, importáló, lekérdezőmotor,
    tördelő, szinkronmodell – a modell valóban számol); a 11. évfolyam tipikus hibája a **csendes** hiba (hibaüzenet
    nélküli rossz eredmény) – ahol a brief ilyet ad, a lecke ezt mutatja;
  - legalább egy interaktív elem, amelynek állapota a lépésindexből, `L.st`-ből és a vezérlőből számolható (visszafelé
    is); az `enter()` visszaállítja a modellt.
- **A brief nem megbízható forrás.**
  - Minden számot, nevet, dátumot, függvénynevet és modulképességet magad ellenőrzöl, az *(ellenőrizve)* sort is.
  - A *(részben)* sornál az elsődleges forrást nyitod meg; ha nem elérhető, a `.md` megjegyzésében jelzed, honnan van.
  - Az *(ellenőrizendő)* szám és állítás forrás nélkül **nem** kerül a vászonra és a panelre.
  - A *(saját számolás)* érték **ellenőrző érték**: a lecke kódja újraszámolja, és `L.checks()`-szel összeveti; a
    `.md`-be nem másolod be eredményként.
  - Ahol a brief azt írja, „a modellből számolandó”, ott a briefben nincs szám – a lecke futása adja.
  - Ha a forrás vagy a modul mást mond, a forrást/modult követed, és a `.md` végén `> tervjavítás:` sorban, a
    jelentésben külön sorban jelzed.
  - Vitatott számnál (06: azonosíthatósági arányok) a forrásbeli **tartományt** és legalább **két** forrást adsz,
    „vitatott” bélyeggel.
- **Forráskezelés.**
  - Minden kiírt valódi szám mellé a `### Adatok` sorában: szerző/intézmény, cím, év, URL, a megnézés dátuma.
  - Mért adat, becslés („becslés”), modell („modell”, a lépés kimondja, mit hagy el), kitalált példa („kitalált” bélyeg
    + `<!-- kitalált példa -->`) a vásznon is elválik.
  - Tudományos cikknél a cikk adatai; ha csak az absztraktot vagy másodlagos forrást láttál, a `.md` megjegyzésében
    jelzed.
  - Jogszabály (GDPR) csak a hatályos magyar hivatalos szövegből (eur-lex.europa.eu, CELEX 32016R0679), szó szerinti
    idézet a cikkszámmal; szabvány (WCAG) és angol nyelvű forrás **saját fordításban**, a fordítás jelölésével; élő
    szerzőtől szó szerinti idézet nincs, csak parafrázis.
- **Adatlicenc – kötelező (a repó nyilvános).** A terv 1.4 táblája szerint:
  - valódi adatsor csak szabadon közölhető forrásból (Anscombe-négyes: számadat, a cikk megnevezésével), a licenc vagy
    a feltétel egy `<!-- licenc: … -->` megjegyzésben;
  - minden más tábla (diákok, olvasók, könyvek, menetrend, mérések, kérdőív) **kitalált**, seedelt, a lecke kódja
    generálja; valódi személy, iskola, település, közlekedési társaság, könyvtár neve nincs (közkincs szerző műve
    könyvcímként mehet, a halálozási év ellenőrzésével);
  - fotó, képernyőkép, logó, más grafikonja **nem** kerül be; minden vizuál saját rajz.
- **Termék és nyelv** (terv 0/3, 0/4, 1.3):
  - programnév, szolgáltatásnév, márka, logó, kezelőfelület-utánzat a vásznon és a panelen nincs; általános fogalom
    („táblázatkezelő”, „adatbázis-kezelő”, „felhőtárhely”); valódi programra csak a tanári megjegyzés hivatkozhat,
    forrásként, semlegesen;
  - **programozás (01–05):** a 30. fejezet „Programozás” pontja változatlanul (`DigCode`, `»` behúzás, `\{ \}`,
    legfeljebb 40 karakteres sor, legfeljebb 12 sor egy képen, tizedespont a kódban, eredeti hibanév kódban rögzítve);
    véletlen csak a Python-kódban álló saját generátorral (maggal), a JS-oldali nagy futás ugyanazzal a generátorral, és
    `L.checks()`: az első futások egyeznek a `DigCode` kimenetével; osztály, eseménykötés, attribútum `DigCode.static`;
    grafikus könyvtár, fejlesztőkörnyezet neve nincs;
  - **táblázatkezelő (06, 10–16):** a 28. és a 30. fejezet szabályai; a katalóguson kívüli függvényt (`KIMETSZ`,
    `KORREL`, `METSZ`, `MEREDEKSÉG`, szórás) a lecke a `DigSheet.fn` nyilvános bővítési pontján veszi fel (ez nem
    modulmódosítás), a magyar nevét gyártáskor a magyar súgóban ellenőrzöd; a panel egyszer kimondja: „A te programodban
    a nevek és a jelek kicsit eltérhetnek.”;
  - **SQL (13–16):** a lekérdezés elsődleges alakja a lekérdezés-kártya; kapcsolóval egy sor SQL (kulcsszó angolul,
    nagybetűvel; tábla- és mezőnév ékezet nélküli magyar szó), `.md`-feliratként (`- sql 3: SELECT …`); a lecke saját
    motorja értelmezi a használt részhalmazt, és `L.checks()`: a kártya és az SQL-felirat eredménye azonos; az
    érettségi követelményre csak ellenőrzött forrással hivatkozol.
- **Érzékeny tartalom** (terv 1.3 – kötelező), a 19., 28. és 30. fejezeten felül:
  - *Személyes adat (06):* csak kitalált populáción; az adatkezelő szemszögéből (mit kell kiadás előtt tenni); valódi
    adatbázis, valódi összekapcsolás, visszaazonosítási útmutató **nincs**; jogi tanács, jogkövetkezmény, bírság nincs;
  - *Kártevő, adatvesztés (17):* csak hatásában (a titkosított fájl szinkronizálódik); terjedési mód, technikai
    részlet, váltságdíj fizetésének módja nincs; hangnem: tájékoztat, nem ijesztget; nincs „hacker”-alak, sötét
    kapucni, figyelő szem; szám csak friss, megnevezett forrással, „(<év>, frissítendő)”;
  - *Segítségkérés (17):* „Kérj segítséget egy felnőttől vagy az iskola informatikusától.” – a 19. fejezet mondatának
    17 évesekhez igazított változata; Kék Vonal nincs (egyik lecke sem szól bántalmazásról, zsarolásról);
  - *Statisztika (05, 12):* „bizonyítja”, „igazolja”, „szignifikáns” szó a vásznon és a panelen nincs; a p-érték csak
    a tanári megjegyzésben; a ritka eredmény sem mond okot – kimondva;
  - *Mérés a diákon (07):* a mért idő nem tárolódik, nincs rangsor, verseny, egészségügyi állítás;
  - *MI:* nem témája a sorozatnak; ha egy lecke említi, a 28. fejezet MI-szabályai (két oldal, nincs hype, nincs
    vészjóslás).
- **Modulok – átvétel:** a terv 4.1 táblájának forrásleckéjéből, **bájtra azonosan**, md5-tel ellenőrizve (a
  fejlécsortól a sor elején álló `/* ── MODUL VÉGE` jel sorának végéig, `\n`-nel összefűzve, utolsó újsor nélkül), ebben
  a sorrendben: `TtTipp` v1.1 `304da404` → `DigCode` v1.0 `aac729d2` → `DigSheet` **v1.2** `23988607` → `DigUI` v1.1
  `af7da50d` → `DigDoc` v1.1 `2d8e4b65` → `MatGraf` v1.1 `8efb7df3` → `MatChart` v1.1 `02e37100` → `BioPlot` v1.2
  `0f70af8d` → `TortCards` v1.1 `029721b3`.
  - **Nem** használható: a `DigSheet` v1.1 (`8f70c98f`, a dk 7–8-ban) és a régi `TortCards` (`c2a85a56`).
  - Csak azt veszed át, amit a terv 4.2 sora a leckédhez ír. A blokkot nem szerkeszted; ami hiányzik, a lecke saját
    kódja pótolja, és a jelentés modul-igényként megnevezi. A modulképességeket és az ismert buktatókat a terv 4.2
    sorolja fel – a modulfejlécben magad is ellenőrzöd.
- **Nincs új modul, nincs gazdalecke, nincs modulbővítés.**
  - A 17 lecke egyszerre, egymástól függetlenül készül; egy DK-11 lecke semmit nem vesz át egy másik DK-11 leckéből.
  - Új rajzoló egység a lecke **saját** kódjában, `JELÖLT` blokkban, legfeljebb kettő leckénként, a terv 4.3
    névterével: `DigGrid` (01), `DigSortRace` (02), `DigPuzzle` (03), `DigForm` és `DigEvents` (04), `DigPerm` (05),
    `DigCrowd` (06), `DigTarget` (07), `DigJustify` (08), `DigCollab` és `DigDiff` (09), `DigCsv` (10), `DigPivot`
    (11), `DigFit` (12), `DigSchema` (13), `DigJoin` (14), `DigQuery` (15), `DigIntegrity` (16), `DigSync` (17). Más
    nevet nem vezetsz be; a meglévő `Dig…` nevek (és a `DigPage`) foglaltak.
  - A blokk határai: `/* ── JELÖLT: <név> (<Névtér>) · lecke: digitalis-kultura-11/NN-slug, <dátum> ── */` …
    `/* ── JELÖLT VÉGE ── */`.
  - A blokk tartalma: saját névtér, rövid API-leírás a blokk elején, a lecke kódjára nem hivatkozik, feliratai
    `L.tx`/`L.pill`, állapota zárt képletű.
  - **`MODUL` jelölést nem használsz.**
- **Valódi modell, determinisztikusan:** minden véletlen seedből (a 03 és a 05 a Python-kód saját generátorával,
  máshol `U.rng`); a nagy futás (ezer keverés, a 181 440 állás bejárása, 2000 sor csoportosítása, összekapcsolás) az
  `enter()`-ben vagy az interakció után előre, szinkron lefut (≤ 300 ms, gyorsítótárral), soha nem a képkocka
  `dt`-jével; a rajz az `L.st`, a lépés és a vezérlők zárt függvénye. A 07 valódi mérése az `ev.ts`-ből számol, az
  `enter()` törli a naplót.
- **Párhuzamos munka:**
  - saját scratch-mappa: `build/scratch/dk11-NN/` (NN a lecke sorszáma) – minden ideiglenes fájl itt; a közös
    `build/scratch/` gyökerébe és más mappájába nem írsz;
  - csak a saját fájljaidat írod: `leckek/digitalis-kultura-11/NN-slug.{md,html,content.js}` (a mappát `mkdir -p`-vel
    hozod létre, ha még nincs); a `shared/`, a `tools/`, a `leckek/README.md`, az `index.html`, ez a szerződés, a
    tervek és más lecke érintetlen;
  - build csak a saját leckére (`python3 tools/build_lesson.py leckek/digitalis-kultura-11/NN-slug.md`, `--all`
    nélkül);
  - a QA **csak** így fut (a rendszer-Pythonban nincs Playwright):
    `uv run --no-project --with playwright==1.65.3 python3 tools/qa_lesson.py leckek/digitalis-kultura-11/NN-slug.html …`
    – az alapértelmezett `build/qa/NN-slug/` mappába;
  - a `build_index.py`-t nem futtatod; **nem commitolsz** (a commit a koordinátoré; az index B1–B2 javítása már a
    `tools/build_index.py`-ban van – terv 5.);
  - letöltött forrást (HTML, PDF, CSV) a saját scratch-mappád egy **almappájába** teszel, megbízhatatlan adatként
    (Python `-I`, a szkript ne abban a mappában legyen);
  - a forrásellenőrzést a munka **elején** végzed (a keresési keret a hullám közben elfogyhat); ami nem sikerül,
    *(ellenőrizendő)* marad, és nem kerül a vászonra.
- **QA-kiegészítés** (a 9., a 19., a 28. és a 30. fejezeten felül):
  - [ ] `L.checks()`: minden kiírt szám, sorszám, kimenet és statisztika egyezik a futással (DigCode, lekérdezőmotor,
    DigSheet) vagy a `.md` adataival; a *(saját számolás)* jelölésű ellenőrző értékek a kódban újraszámolva; a 13–16-ban
    a kártya és az SQL-felirat eredménye azonos; a 03 és a 05 JS-futása egyezik a `DigCode` első futásaival;
  - [ ] `__qaStates`: `tipp-jó`, `tipp-rossz`; programleckében `fut-közben`, `fut-vége`, és ahol van, `hibás-program`;
    minden csúszka és kapcsoló két szélső állapota; a 03 és a 05 „ezer keverés kész” állapota; a 07 kitalált
    mintaméréssel; a visszaléptetés azonos képet ad (`--det`, `--back`); minden állapot a teljes állapotot maga
    állítja be;
  - [ ] glifpróba: a 30. fejezet kód- és táblázatjelei; SQL: `* = <> <= >= ( ) , ; '`; CSV: `, ; "` és a sorvég jele;
    `−` (valódi mínusz), `–`, `≈ × · → ↔ ≤ ≥`, alsó és felső index (log₂, 10⁶, 2³¹), ő ű Ő Ű;
  - [ ] a kód- és SQL-feliratok sem kisebbek 22 px-nél; ami nem fér ki, kevesebb sorral jelenik meg;
  - [ ] a modulblokkok md5-je egyezik a terv 4.1 táblájával; a `JELÖLT` blokkok a jelentésben felsorolva (név, sorok,
    md5).
- **Minden `.md`** végén:
  - a 30. fejezet `<!-- Tanári megjegyzések és források: … -->` blokkja, kiegészítve: mely számok vitatottak
    (tartomány, források), mely állítások csak absztraktból vagy másodlagos forrásból valók, mi maradt
    *(ellenőrizendő)*, miben egyszerűsít a modell (és miben tér el egy valódi programtól), a `> tervjavítás:` sorok;
  - az adatsorok licence (`<!-- licenc: … -->`), ha van valódi adatsor;
  - a `"review"`-t kérő leckében a `Szakmai ellenőrzés` blokk(ok).
- **Kész, ha** (a 10., a 28. és a 30. fejezeten felül):
  - [ ] minden kiírt valódi szám forrásolt; vitatott szám tartománnyal és két forrással; *(ellenőrizendő)* szám és
    állítás nincs a vásznon és a panelen;
  - [ ] minden idegen nyelvű idézet saját fordítás, jelölve; jogszabály szó szerint a hatályos magyar szövegből;
  - [ ] van tévhit-lépés (lefuttatva), interaktív elem, „Tippelj előbb!”, összefoglaló kép;
  - [ ] a brief „Ne ismételd” sora teljesül, és a lecke `> megjegyzés:`-ben hivatkozik a kapcsolódó kész leckékre;
  - [ ] nincs márka, program-, szolgáltatás- és cégnév a vásznon és a panelen; nincs személyes adat; minden tábla
    kitalált vagy licencelt;
  - [ ] az érzékeny tartalom a terv 1.3 pontja és e fejezet szerint; a `"review"` és a `Szakmai ellenőrzés` blokk a 0/8
    szerint megvan;
  - [ ] a jelentés tartalmazza: a modulok md5-jét, a `JELÖLT` blokkokat, a modul- és build-igényeket (pl. B1
    kódfelirat-mód a CSV- és SQL-feliratokra), és külön sorban a briefben talált hibákat (`> tervjavítás:`).
