# Karbantartás – 1. kör

A Kémia 9–10 és a Biológia 9–10 gyártásából összegyűlt motor-, build-, MatText- és fonthiányok javítása
(a részletek: `pilot/kemia-9-10/METRIKAK.md`, `pilot/biologia-9-10/METRIKAK.md`, „Ismert … hiányok”).

## A. Motor, build, font

Érintett fájlok: `shared/lesson.js`, `shared/matek/mtext.js`, `tools/build_lesson.py`, `tools/build_fonts.py`,
`shared/fonts/jetbrains-mono-math.woff2`, `shared/fonts/noto-sans-math.woff2`, `shared/lesson.css` (a generált
`unicode-range` blokk), `leckek/README.md`, `leckek/SZERZODES.md`, `shared/fonts/README.md`; új próbák a
`tools/tests/` alatt (`karb1-adatok.*`, `karb1-hibak.*`, `qa-karb1.html`, + 6 eset az `mx-cases.js`-ben).
Leckét nem írtam át.

### A1. Motor – `U.rng`: korrelált közeli seedek

**Igény:** a `U.rng(1)`, `U.rng(2)`, `U.rng(3)`… első értéke ≈ 0 és egymáshoz közeli (a xorshift a kis seedet
nem keveri össze) – pl. a KemCell ionjai egy oszlopba kerültek, a biológia 04-ben a lecke maga hash-elte a seedet.

**Megoldás (opt-in):** a meglévő sorozat bitre változatlan (minden lecke determinisztikus képe ettől függ).
Új:

```js
U.rngh(seed)              // = U.rng(seed, {mix: true}) – seed-keveréssel; szám vagy szöveg seed ('ion-' + i)
U.rng(seed, {mix: true})  // ugyanaz
U.hash(x)                 // → 32 bites egész: számra splitmix32-véglegesítő, szövegre FNV-1a + ugyanaz
```

A `U.rng(seed)` második argumentum nélkül (vagy nem `{mix: true}` objektummal) a régi kódsort futtatja. A seedek
1…40 első értéke a régi `U.rng`-gel mind < 0,01, az `U.rngh`-val egyenletesen szór (próbaoldal, lent). A
`SZERZODES.md` új kódhoz az `U.rngh`-t ajánlja.

**Nyitva:** a biológia `BioPop.rng` (a leckékbe másolt modul) ugyanígy korrelált; a modul következő változata
hívhatja az `U.rngh`-t (a meglévő leckék másolatát nem írtam át).

### A2. Motor – `L.pill` és a `b` opció

**Igény:** az `L.pill` a `b: 'top'`-ot figyelmen kívül hagyja (a doboz közepe mindig `y`-on áll).

**Kik adnak át `b`-t?** `grep` szerint kb. 1070 hívás `b: 'middle'`-t (ez a mostani viselkedés), és 4 lecke mást:
`biologia-7-8/03-szelekcio` (3× `top`), `kemia-7-8/12-viztisztitas` (3× `top`, 1× `bottom`),
`biologia-9-10/02-elet-eredete` (1× `alphabetic`), `biologia-9-10/09-populaciogenetika` (9× `top`, 2× `bottom`).
Mind a 19 hívás a dobozközépre van igazítva (a 09-ben szó szerint: „a pill a megadott y-ra KÖZÉPRE igazodik”, `p1 = y + 32`).
A `b` tiszteletben tartása ezeknél 19–20 px-es elcsúszást okozna.

**Döntés: opt-in.** A négy lecke kerülőútjának egyszerűsítése (a hatástalan `b` törlése, vagy az `y` átszámolása)
a `kemia-7-8/12-viztisztitas`-t is érintené, amelyben KemTx/KemOrg-modul van – azt ebben a körben a B. rész
szerkeszti, nem nyúlhattam hozzá. Ezért:

```js
Lesson.create({ pillB: true, … })   // új leckében ajánlott (mint a resetCtx)
L.pill(s, x, y, { b: 'top' })       // y = a doboz teteje; 'bottom': az alja; 'alphabetic': a szöveg alapvonala
                                    // (közelítőleg: y − h/2 − 0,27·s a doboz teteje); 'middle' / nincs b: a közepe
```

`pillB` nélkül a viselkedés változatlan, de egy nem `'middle'` `b`-re a motor leckénként egyszer `console.warn`-t ír
(„csak Lesson.create({pillB: true}) mellett hat”) – a QA csak a konzol*hibát* számolja, így a négy lecke QA-ja nem
romlik, a következő szerző viszont látja a csapdát. A négy lecke hatástalan `b`-je ártalmatlan; ha egyszer
`pillB: true`-ra állnak át, a `b`-ket törölni kell (vagy az `y`-t a doboz tetejére számolni).

### A3. Build + MatText – kémiai jelölés

**(a) Törtes együttható.** A `.md`-ben:

```markdown
- hidrogén égése: H2(g) + ½ O2(g) → H2O(f)
- hidrogén égése: H2 + 1/2 O2 → H2O            ← ugyanaz: a kimenetben ½
- etán égése: C2H6 + 7/2 O2 → 2 CO2 + 3 H2O
```

Együttható: Unicode-törtjel (½ ⅓ ⅔ ¼ ¾ ⅕ … ⅞) vagy `számláló/nevező`. Kimenet: a tagban `"k": 0.5`
(lebegőpontos) + `"kq": [1, 2]`; a `"s"`-ben Unicode-törtjel, ha van ilyen (½ ⅓ ¾ …, mindhárom font rajzolja), különben
`7/2`. A mérleg pontos törtekkel számol (`H2 + ⅓ O2 → H2O` → „bal oldalon 2/3 O, jobb oldalon 1 O”). Hiba: nem
egyszerűsített (`2/4` → „egyszerűsítsd: 1/2”), egész értékű (`2/1`), vegyes szám (`1½` → „írj áltörtet: 3/2”).
Egész együtthatónál nincs `kq`, és a `k` egész marad (a régi kimenet bájtra azonos).

**(b) A „)” utáni index szövegben.** `(H_2O)_(m)`, `(C_6H_(10)O_5)_n`: eddig csak képletben (`` `…` ``) volt index,
szövegben „_(m)” maradt (a `kemia-9-10/12-szenhidratok` ezért `fixSub`-bal javította a fát). Most a MatText
(v1.3) és a build `Mx`-e szövegben is leszedi; a panelen `(H<sub>2</sub>O)<sub>m</sub>`. A kémiai **felirat**
Unicode-átírása változatlan: ahol a betűs index Unicode-dal nem írható (`…)_n`), a build a régi szabály szerint írja
át a többi indexet (`(C₆H₁₀O₅)_n + n H₂O → …`), a `)_n`-t a MatText szedi le a vásznon; számjegyes indexnél most
Unicode lesz (`(NH4)_2` → `(NH₄)₂`). A szénhidrát-lecke `fixSub`-ja ezután üresjárat (a fa ugyanaz – a lecke képe nem
változik); a kerülőút a lecke következő szerkesztésekor törölhető.

**(c) Gyökpont az `equation` / `formula` adatban.** `Cl• + O3 → ClO• + O2`, `•OH`, `•O–O•`, `O2•^-`: a `•` (U+2022)
a képletben bárhol állhat, az atomszámot nem érinti; két atom között `–` (nagykötőjel) kötésvonal. Kimenet: a tagban
(ill. a formula adatban) `"rad"`: a gyökpontok száma – csak ha van. A `·` (középpont) továbbra is a kristályvíz jele.

### A4. Build – a feliratok és az adatok közös névtere

**Igény:** azonos kulcs nem lehet a `### Feliratok` és az `### Adatok` alatt is (`biologia-9-10/16-karpat-medence`).

**Vizsgálat:** a lecke-API valójában szétválasztott: `L.lab(k)` → `content.labels`, `L.num/L.val/L.dat(k)` →
`content.data`, `L.quote(k)` → `content.quotes`, a panel `{kulcs}`-a csak adatra mutat. Egy névtérben van viszont:
(1) a `.md` elemzése (`doc["items"]`), (2) a `content.src` (kulcs → `.md`-sor), amelyből a review mód
(`L.tx(…, {k})`, `L.slider({k})`, `L.button(…, k)`) a sort kiírja, és (3) a `SZERZODES.md` kulcsnév-szabálya
(„a Feliratok és az Adatok közös névtérben vannak”), amelyre a leckék már épülnek.

**Döntés: marad egy névtér**, egyértelmű hibaüzenettel és dokumentációval. A szétválasztáshoz a `k` opciót minősíteni
kellene (`{k: 'adat:lápi póc'}`) vagy a `content.src`-t kettévágni – ez a review mód minden hívóját érintené, és a tanár
szempontjából is rosszabb: a review mód egy kulcsra két sort mutatna. Az átnevezés (`lápi póc` / `lápi póc felirat`)
egy perc. Új üzenetek:

- `.md`: „„X” kulcs kétszer szerepel (először: 10. sor) – egyszer a ### Feliratok, egyszer a ### Adatok alatt. A
  feliratok, az adatok és az idézetek kulcsai egy névtérben vannak (…): nevezd át az egyiket a .md-ben ÉS a lecke
  HTML-jében, pl. „X felirat” / „X cím”.” (azonos szakaszon belüli ismétlésnél a régi rövid üzenet);
- lesson-spec: ha egy kulcs a `"labels"` és a `"data"` alatt is szerepel, most hiba (eddig a felirat hiánya csendben
  átcsúszott: a build nem jelezte, a lecke futáskor „Hiányzó tartalomkulcs”-ot írt).

A `leckek/README.md` „Szabályok” pontja leírja.

### A5. Font – ▽ (és ▼)

A forrásfontok megvannak a gépen (`sources/fonts/`, a manifest hash-ével ellenőrizve). A ▽ ▼ (U+25BC–25BD) a
**JetBrains Mono upstreamben megvan** → a `TARGET_RANGES`-be vettem; a JetBrains Mono a saját rajzát kapja
(`jetbrains-mono-math`), a Fraunces és a Bricolage – amelyekben nincs – a Noto Sans Math-ét (mint eddig a △-et).

A `build_fonts.py` eddig minden futáskor minden fontfájlt újraírt (a fontTools új `head.modified` időbélyeget tesz
bele: változatlan bemenetre is 8 „módosult” bináris). Most a meglévő fájllal táblánként összeveti (időbélyeg és
ellenőrzőösszeg nélkül), és egyezésnél nem írja felül. Így csak a `jetbrains-mono-math.woff2` (+ ▼ ▽) és a
`noto-sans-math.woff2` (+ ▼ ▽) változott; a régi jelek rajza bennük azonos (fontTools, kifejtett körvonalak
összevetése: 131 + 389 jel, 0 eltérés). Egyik meglévő lecke sem rajzol ▽-et vagy ▼-et (a `grep` találatai
megjegyzésekben vannak; a 11-immun végül ▽ nélkül készült), így leckekép ettől nem változik.

### Tesztek

| mit | hol | futtatás |
|---|---|---|
| törtes együttható (½, 1/2, 7/2), gyök (egyenlet, formula, •O–O•, O₂•⁻), „)_” a feliratban és a panelen | `tools/tests/karb1-adatok.md/.html` (hibátlan, értékek) | `python3 tools/build_lesson.py --selftest` |
| vegyes szám, nem egyszerűsített és egész tört, törtes mérleghiba, rossz kötésvonal, névtér-ütközés (spec és `.md`) | `tools/tests/karb1-hibak.md/.html` (8 várt hiba) | ugyanaz |
| „)_” szövegben, ½ és • sima szöveg – a Python és a JS elemző ugyanazt adja | `tools/tests/mx-cases.js` (+6 eset; 80/80) | `--selftest` és `python3 tools/qa_lesson.py tools/tests/mtext.html` |
| `U.rng` régi sorozat, `U.rngh`/`U.hash`, `L.pill` `pillB`-vel és nélküle (+ `console.warn`), MatText „)_”, ▽ ▼ ½ ⅓ • a három fontban | `tools/tests/qa-karb1.html` | `python3 tools/qa_lesson.py tools/tests/qa-karb1.html` → 0 hiba, 0 GLIF |

A próbák a régi eszközökkel elbuknak: a régi `mtext.js`-sel az `mtext.html` 4 esetet jelez eltérőnek; a régi
`lesson.js`-sel a `qa-karb1.html` el sem indul (`U.rngh` nincs); a régi fontokkal 6 GLIF-figyelmeztetést ad (▽ ▼
mindhárom családban).

### Visszafelé kompatibilitás

- **Build:** a változtatás előtti és az új `build_lesson.py`-vel is lebuildeltem mind a 259 leckét (minden
  `NN-*.md`, amelynek van `.html` párja) egy-egy ideiglenes másolatban: a `.content.js`-ek **259/259 bájtra
  azonosak**, és egyeznek a repóban lévőkkel; a hiba-/figyelmeztetés-/info-napló is azonos. Az új mezők (`kq`, `rad`)
  csak az új szintaxisnál jelennek meg; a `)_` új szabálya egyetlen meglévő `.md`-t sem érint (a két előfordulás a
  12-szenhidratok feliratában van, ott a Unicode-átírás a régi szabállyal fut). `--selftest`: minden rendben.
- **Motor + MatText + font, képen:** 11 lecke (biológia 7–8/03, 9–10/02, 04, 09; fizika 7–8/06; történelem 5–6/17;
  matematika 9–10/13; magyar 5–6/09; földrajz 9–10/08; kémia 9–10/12 – MatText + `fixSub`; kémia 7–8/12 – `L.pill`
  `b`-vel), köztük minden `b`-t átadó `L.pill`-es és több `U.rng`-s. Alapkép a változtatás ELŐTT, a régi `shared/`-del,
  ugyanazokról a leckefájlokról; rögzített képkockaidővel (a QA `DET_INIT`-je), minden lépés 0,5 / 1,5 mp-nél és
  nyugalomban, + minden `__qaStates` állapot: **510 kép, a vászonterület (x 0–1380) mind a 510-en képpontra azonos**.
  A panelen 39 képen van eltérés – ez a panel CSS-beúszásának valós idejű időzítése: két régi–régi futás közt is
  ugyanígy jelentkezik (matematika 9–10/13: 17 kép), a képeken a panelszöveg egyszer még üres, egyszer már kint van.
- **QA** (`--at 1.5,settle --back --review 3 --states --det`), a 10 mintaleckén az új motorral: mind **0 hiba**.
  (Az alapfutásban a kémia 9–10/12 a 2. lépés 1,5 mp-es képén egy átmeneti feliratátfedést jelzett – ez valós idejű
  köztes kép, az új futásban nem jött elő; a változtatástól független.) `qa-karb1.html` és `mtext.html`: 0 hiba.
- A `kemia-7-8/12-viztisztitas` és a többi kémiai leckefájl érintetlen (a B. rész szerkeszti őket).
