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

## B. Kémiai modulok

Érintett modulok (a leckékbe bájtra azonosan másolt blokkok, `/* ── MODUL: … ──` … `/* ── MODUL VÉGE ── */`):
**KemTx v1.3** (29 lecke: a kémia 7–8 mind a 13, a kémia 9–10 mind a 16), **KemOrg v1.1** (6), **KemCell v1.1** (2),
**KemEq v1.1** (4). A fejlécben az új verziószám („karbantartás 2026-12-06”), a dokumentációs megjegyzés végén
rövid változásnapló. A blokkokat szkript cserélte minden leckében; utána a négy modul minden másolata bájtra
azonos (md5: KemTx `3c5231db…` ×29, KemOrg `6400e6ac…` ×6, KemCell `45ea7fb8…` ×2, KemEq `7a45cb23…` ×4).
A `shared/`-hez, a buildhez és a fontokhoz nem nyúltam (A. rész).

**A régi KemTx-változat.** A kémia 7–8 13 leckéjében még a v1.1-es KemTx volt (forrás: `kemia-7-8/05-atom-hejak`),
a 9–10-ben a v1.2. A v1.2 visszafelé kompatibilis, és a v1.3 csak a `KemTx.ox`-ot változtatja, amelyet a 7–8 nem hív –
ezért mind a 29 lecke a v1.3-at kapta. A 7–8 13 leckéjének mind a 734 rögzített képe képpontra azonos maradt.

### B1. KemOrg – nyitott vegyérték és `repeat`

**Hiba:** a nyitott vegyérték (polimer ismétlődő egysége, kondenzációs darab) az utolsó szabad irányba került, ez a
szerkezeti képletben lefelé mutat. A `repeat` n-indexe mindig a „to” atomnál volt. A 09-eten-polimer `fixRepeat`, a
11-eszter-amin `fixRepeat` + `openToward` függvénnyel fordította ki.

**Megoldás:** ha nincs `o.main`, és legalább két nyitott atom van, a főlánc az első és az utolsó nyitott atom közti
út. A nyitott vegyérték a főlánc folytatásába mutat, kifelé (a lánc végén vízszintesen), a H-k a maradék helyekre
kerülnek. Az n index a jobb oldali (nagyobb x-ű) végnél áll. A nyitott vegyérték nélküli molekulák elrendezése
változatlan (a 08-izomeria és a 12-szenhidratok képe ettől nem változik).

**API:** nincs új opció; ez az új alapértelmezés.

**Leckék:**
- 09-eten-polimer: a `fixRepeat` törölve, a `gRep` sima `KemOrg.layout`.
- 11-eszter-amin: a `fixRepeat` és az `openToward` törölve.

Látható változás: a PVC ismétlődő egységében a Cl most felül van, alul a H (eddig a `fixRepeat` a lefelé álló
nyitott vegyérték helyére tette a Cl-t). Kémiailag mindkettő helyes; a Cl-gyűrű a jobb zárójel mellett ugyanúgy
elfér.

### B2. KemOrg – a vegyjelek függőleges helye és a függőleges kötések

**Hiba:** a vegyjeleket a KemTx `middle`-igazítással írta. JetBrains Monóban ekkor a nagybetű y − 0,48·s és
y + 0,25·s között van, nem az atom y-ja körül középen. A függőleges kötés viszont mindkét irányban 0,36·s-nál állt meg.
- Lefelé a kötés belelógott az alsó betű két szára közé. A 10-alkohol-ecet és a 16-ozonlyuk clip-maszkkal vágta le.
- Az első javítás (a lefelé álló H-nál a kötés 2 px-lel a betű teteje fölött áll meg) a belelógást megszüntette.
  A koordinátor átnézése szerint viszont a lefelé álló kötés így szinte pötty lett, a felfelé álló kb. 2,5×
  hosszabb (pl. 09-eten-polimer 05, a C alatti H-k; 11-eszter-amin 03).

**Megoldás:**
- Minden vegyjel (atom, H, csoportfelirat) `alphabetic` alapvonallal, y + 0,365·s-nél áll. Így a nagybetű
  (Chromiumban mérve: H 0,73 em, a kerek C/O 0,74 em + 0,01 alul) függőleges közepe az atom y-ján van.
- A függőleges kötésvég a nagybetű dobozától 3 px-re áll meg, fel- és lefelé egyformán
  (`CAP·s/2 + 3 px + vonalvastagság/2`). Ferde iránynál a vízszintes és a függőleges korlát közül a szigorúbb
  számít. A vízszintes kötésvég változatlan.
- A H külön ága megszűnt.

Eredmény: a fel- és lefelé álló kötések egyforma hosszúak. Az eddig szinte láthatatlan rövid függőleges kötések a
kis kártyákon (10) most látszanak. Minden betű pár px-lel lejjebb kerül (s = 30-nál kb. 3,5 px).

**API:** nincs.

**Leckék:** a 10-alkohol-ecet és a 16-ozonlyuk `orgDraw`-jából kikerült a kivágás, a kitöltéses kiemelés maradt.
A 10-ben és a 16-ban eltűnt a régi kivágás által hagyott pötty is a H fölött.

### B3. KemOrg – `o.hl` kiemelőgyűrű

**Hiba:** a stadion alakú gyűrű sarokíve belevágott a szélső betűkbe (a 09 C=C-gyűrűje a H-ba, a hangyasav
COOH-gyűrűje a C alatti H-ba), a Cl/Br körüli gyűrű a betűkhöz simult. A 11 ezért saját `hlBox`-szal rajzolt.

**Megoldás:**
- a sarok sugara a stadiontól (0,9 · fél magasság) addig csökken, amíg minden betű tintadoboza legalább 3 px-lel
  a gyűrűn belül van;
- a kétbetűs vegyjel (Cl, Br) a szélességével számít;
- függőlegesen a gyűrű a nagybetű dobozához igazodik (±(0,375·s + 4 px), plusz 10 px ráhagyás), nem a
  `middle`-igazítás aszimmetrikus dobozához – a gyűrű és a kitöltés a betűk körül középen van;
- a szénhez kötött H csak a `CHO`, a `C=C`, a `C#C` és az indexes kiemelés része (a hangyasav –COOH-jában nem);
- a nevek közt atomindex-tömb is állhat.

**API (visszafelé kompatibilis bővítés):** `hl: ['COO', [6, 7], [0]]` – minden tömb külön gyűrű.

**Leckék:** a 11-eszter-amin `hlBox` függvénye törölve. Mind a 8 hívása `hl:` opció lett a `KemOrg.draw`-ban,
a hangyasav, a nejlon és az összefoglaló gyűrűi is.

### B4. KemOrg – H a nyitott vegyértékű darabon (11-eszter-amin)

A B1 megoldja: a kondenzáció két darabjának (sav + alkohol, sav + amin) nyitott vegyértéke a párja felé néz, a H-k
a maradék helyeken vannak. Az `openToward` törölve, a `g1`/`g2` sima `gOf(...)`.

### B5. KemCell – a telep iránya

**Hiba:** a `device: 'telep'` + pólusa mindig balra került, az `anode: 'right'` beállítást figyelmen kívül hagyta.
A 14-aluminium fordított polaritásnál saját, tükrözött telepet rajzolt (`batteryR`).

**Megoldás:** a telep a layout anódjához igazodik: `anode: 'right'` esetén a + pólus (a hosszú lemez és a + jel)
jobbra kerül.

**API:** új `KemCell.battery(L, x, y, r, {a, flip})`, a telep rajza önállóan (`r`: a lemezek fél-magassága;
a `draw` 0,8 · `dev.r`-rel hívja).

**Leckék:** a 14-aluminium `batteryR` függvénye törölve.
- 5. lépés: mindkét polaritás a modul `'telep'`-jét használja.
- Hall–Héroult-kád: `KemCell.battery(…, {flip: true})`.

Képen a telep képpontra azonos a korábbi saját rajzzal.

### B6. KemCell – `ions()` kezdőhelyek

**Hiba:** a `U.rng(seed·1000 + k·13 + 1)` első értéke közeli magokra szinte azonos (xorshift), ezért a golyók
egy oszlopban indultak. A 07-ben ez látszott, a 14 saját `ionsSpread`-del kerülte meg.

**Megoldás:** a modulon belül a mag előbb egy 32 bites keverőn (murmur3 `fmix32`) megy át:
`U.rng(mix32(seed·1000 + ri·97 + k·13 + 1))`. A modul nem függ az A. rész új `U.rngh`-jától, így a régi
`lesson.js`-sel is fut. A sóhíd golyói és a buborékok változatlanok.

**API:** nincs.

**Leckék:**
- 14-aluminium: az `ionsSpread` törölve. A három hívás `KemCell.ions(…, {n: 6 / 12 / 10})` lett; a darabszám
  ugyanannyi, mint a saját változatban.
- 07-redoxi-galvanelem: nem kellett módosítani, a golyók most szétszórva indulnak.

### B7. KemCell – az `eszkoz` felirat

**Hiba:** az eszközfelirat (pl. „áramforrás”) az eszköztől jobbra, a `max` szélességre összenyomva jelent meg; ha
nem fért el, 22 px alá ment. A 14-aluminium ezért saját `L.tx`-et írt az eszköz fölé.

**Megoldás:** ha jobbra 22 px-es betűvel nem fér el, és nincs voltmérő, a felirat középre igazítva az eszköz fölé
kerül. A `labels.eszkoz.pos` (`'right'` | `'above'`) kikényszeríti a helyét.

**Leckék:**
- 14-aluminium: az „áramforrás” a `labels.eszkoz`-ba került (5. és 8. lépés), a saját `L.tx` törölve; képen 0–2 px
  az eltérés.
- 07-redoxi-galvanelem: voltmérője van, ezért ott a felirat jobbra marad, ahogy eddig; a kép változatlan.

### B8. KemEq – NaN kis nyomáson és magas hőmérsékleten

**Hiba:** nagy kf / kb mellett a rendszer merev, és a rögzített lépésű RK4 felrobbant (NaN, sérült anyagmérleg).
Az `E.eq()` explicit iterációja ugyanígy járt. Node-próba a 13-ammonia paramétereivel: a v1.0 450 °C / 1 bar és
600 °C / 1 bar mellett NaN-t ad.

**Megoldás:**
- Minden lépés előtt a modul becsli a merevséget (a numerikus Jacobi-mátrix Gerschgorin-korlátja · dt).
- Ha ez nagyobb, mint 2,5, az RK4 helyett implicit lépés jön: visszafelé Euler, Newton-iterációval, nemnegatív és
  anyagmérleg-tartó csillapítással.
- Nem merev esetben a kód útja és az eredmény bitre a régi.
- Az `E.eq()` a régi úton indul, és ellenőrzi az egyensúlyt (|f − b| ≤ 10⁻⁶ · (f + b)). Ha nem teljesül, növekvő
  lépésű implicit iterációra vált.

**API:** új `KemEq.stats = {stiff, eqImplicit}` – csak diagnosztika. A hívónak nem kell kb-plafon.

**Leckék:**
- 13-ammonia: a `KBMAX` plafon **marad**, csak a megjegyzése változott. Most már nem a numerika miatt kell, hanem
  az olvashatóság miatt: plafon nélkül 700 °C / 1 bar mellett másodpercenként több ezer átalakulás-villanás
  lenne, és az oldal belassul (a próbában 21 s).
- A plafonnal a 13 egyetlen beállítása sem merev (`stats.stiff = 0`), így a képe bitre azonos.
- 05-egyensuly, 11, 15: változatlanok.

### B9. KemTx.ox – hamis átfedés kis méretnél

**Hiba:** az oxidációs szám alapvonala a képlet dobozának teteje fölött 0,12 · os-sel volt, a szám ereszkedője
(0,24 · os) így belelógott a vegyjel QA-dobozába. Kis méretnél (os = 22 px-es alsó korlát) a QA ezt átfedésnek
mérte. A 07-redoxi-galvanelem ezért saját `L.tx`-szel, a 14-aluminium saját `oxF`-fel írta a számokat.

**Megoldás:** az alapvonal 0,24 · os + 2 px-lel van a doboz teteje fölött; a visszaadott doboz is ehhez igazodik.
A számok kb. 0,12 · os + 2 px-lel feljebb kerülnek.

**Leckék:**
- 07-redoxi-galvanelem: a 4. lépés oxidációs számai `KemTx.ox(…, {ox: oxFor5(f), oxK: …})`-ból jönnek; a saját
  kód törölve.
- 14-aluminium: az `oxF` törölve; a 4. lépésben a `KemTx.ox` írja a számokat, a régi `oxF`-nél 2–4 px-lel lejjebb.

### Ellenőrzés

- **Képek, determinisztikusan.** Rögzített képkockaidővel (a `requestAnimationFrame` lecserélve, `L.st`
  közvetlenül), minden lépésről 0,8 / 1,5 / 3 mp-nél és nyugalomban, plusz minden `__qaStates` állapotról, a
  vászonterületen (x 0–1380). Ugyanarról a leckefájlról két futás képpontra azonos.
  - Alapkép: a HEAD fájljai.
  - Új kép: a csere és a leckejavítások után.
  - 29 lecke, **1669 képpár**.
- **Eredmény:**
  - **1479 azonos**: a kémia 7–8 mind a 13 leckéje; a 9–10-ben a 01–06, 12, 13 és 15.
  - **190 eltérő** 7 leckében (07, 08, 09, 10, 11, 14, 16).
  - Az eltérő képek 114 egyedi kivágásra estek össze. Mindet megnéztem (régi | új, kis eltérésnél nagyítva).
  - Mind a fenti, szándékolt változás: H-kötésvég, gyűrű, nyitott vegyérték / PVC, ionok, oxidációs szám.
  - Romlást nem találtam. A 10 GHS-piktogramján 2 px élsimítási eltérés van, a kivágás megszűnése miatt.
- **Hiba, amit a képpróba fogott meg.** Az első változatban a 11-eszter-amin 2. lépésében egy törölt változó
  (`d`) a következő sorban még kellett (ReferenceError). Javítottam, a lecke újrafotózva.
- **QA** a repóban, mind a 29 leckén (`--at 1.5,settle --back --review 3 --states --det`): **29/29 „✓ nincs hiba”**. Hármas párhuzamos futásban a 11-eszter-amin a 3. lépés „eleje” állapotában
  egy átmeneti betűátfedést jelzett (H × H, C × C, O × O). Ugyanezt az alapfutás is jelezte, a változtatás előtti
  fájlon, terhelés alatt. Egyedül futtatva hibátlan; ez valós idejű áttűnési kép.
- **Modul-md5:** mind a négy modul minden másolata azonos (lásd fent).
- **Utólagos KemOrg-javítás (B2, B3 függőleges rész).** Csak a KemOrg-blokk és a 6 KemOrg-lecke változott.
  - Képpár az előző KemOrg v1.1 és az új között, ugyanazzal a determinisztikus rögzítéssel:
    08: 34 eltérő / 28 azonos; 09: 28 / 31; 10: 46 / 15; 11: 43 / 15; 16: 12 / 48; 12: 0 / 53.
  - A 12-szenhidratok nem változik: a Haworth-gyűrűt és a láncot a lecke saját kódja rajzolja (lásd Nyitva).
  - Az eltérő képeket mind megnéztem (régi | új). Ellenőriztem:
    - a fel- és lefelé álló kötések egyforma hosszát;
    - a kettős kötéseket (C=O, C=C);
    - a `hl` gyűrűket és kitöltéseket (hangyasav, nejlon, észter/amid, 10 és 16 kártyái);
    - az `[ ]n` zárójeleket és a feliratok illeszkedését.
  - Romlást nem találtam.
  - QA a 6 leckén a repóban: 5/5 „✓ nincs hiba”.
  - A 11-eszter-amin megint a 3. lépés „eleje” állapotát jelezte (H × H, C × C, O × O). A gép terhelése ekkor
    kb. 10 volt, mert más ügynökök is futottak. Ugyanilyen terhelés mellett a HEAD-beli (változtatás előtti) fájl
    ugyanezt és még 4 hasonlót jelzett.
  - Ez a terhelésfüggő áttűnési kép (lásd fent), nem a változtatás hibája; az állapot képe tiszta.

### Nyitva

- A `KemEq` merev ága csak akkor fut, ha a plafon nélküli beállítás merev. Új leckében plafon nem kell, de a
  villanásszámot (olvashatóság) a leckének kell korlátoznia, ha a sebességi állandók nagyok.

- A 12-szenhidratok saját Haworth-/lánckódja (`haworth()`, `grp()`) ugyanúgy `middle`-igazítással írja a
  betűket, és a lefelé álló kötése közel ér a betűhöz. A KemOrg-javítás ezt nem érinti. Ha zavaró, a leckében
  ugyanígy javítható (alapvonal y + 0,365·s, a kötésvég a nagybetű dobozától 3 px-re).

## C. Biológiai modulok és TortMap

Érintett modulok (a leckékbe bájtra azonosan másolt blokkok): **BioPlot v1.1** (51 lecke), **TortMap v1.2** (52),
**BioBody v1.1** (9), **BioCell v1.1** (8), **BioFlow v1.2** (8), **BioPop v1.1** (8), **BioProt v1.1** (5),
**BioGene v1.1** (5), **BioDNS v1.1** (4). A fejlécben az új verziószám („karbantartás 2026-12-06”), a
dokumentációs megjegyzés végén rövid változásnapló. A blokkokat szkript cserélte (a fejléc-sortól a
`/* ── MODUL VÉGE` sor végéig, leckénként pontosan egy blokkot). Minden új képesség új opció: a régi hívás ugyanazt
a képet adja. A `shared/`-hez, a buildhez és a fontokhoz nem nyúltam.

**A 14 közös kémialecke.** A BioPlot 14 kémialeckében is megvan (kemia-7-8: 04, 10, 11, 12, 14; kemia-9-10: 01,
03, 04, 05, 08, 10, 13, 15, 16), amelyeket a B rész szerkesztett. Ezekben a cserét a B commitja (`7cd7f38`) után
végeztem, az arról készült új alapképhez mérve.

### C1. BioPlot – log-tengely és a ⁻

**Igény:** a log-tengely monó osztásfeliratában „nincs ⁻” (kémia 15-mesz, biológia).
**Mi volt valójában:** a JetBrains Mono rajzolja a ⁻-t (U+207B a `jetbrains-mono-math` részhalmazban, a 2026-11-23-i
fontkészlet óta – renderpróbával ellenőrizve). A hiba az volt, hogy a log-tengely alapfelirata tizedestört, és
10⁻⁴ alatt „0,0000”-ra kerekedett; a leckék ezért írták saját kézzel a 10⁻ⁿ feliratot.
**Megoldás:** `xa/ya.exp: true` → 10ⁿ alakú felirat (10⁻⁶ … 10³, valódi ⁻); ha nincs megadva, a modul akkor
váltja 10ⁿ alakra az egész tengelyt, ha van rajta 10⁻⁴-nél kisebb osztás (eddig ott hibás volt a felirat, más
képet ez nem érint); `exp: false`: soha. Új segédek: `BioPlot.sup(n)`, `BioPlot.pow10(v)`.
**Döntés:** a meglévő leckék képe nem változik (az 51 lecke egyikében sincs ilyen tengely alapfelirattal). A
kemia-9-10/15-mesz saját, `qa: false`-os 10ⁿ-feliratciklusa törölve; a tengely
`fmt: (v) => (v >= 1 ? fmt(v) : BioPlot.pow10(v))`-vel maga írja (az „1” marad „1”). Képváltozás: a 3. lépés
8 képén a felirat Bricolage helyett JetBrains Mono (mint a lecke többi tengelyfelirata), és most a QA is
ellenőrzi. A „nincs ⁻ glif” mondat a SZERZODES 25. fejezetéből törölve.

### C2. BioPlot – a tengelycím és a magas oszlop értéke

**Igény:** a `bars` értékfelirata egy magas oszlopnál az y-tengely nevébe ütközik (biologia-9-10/07-egy-betu).
**Megoldás:** `bars` `vin: 'auto' | true | false`. `'auto'` (alap): ha az oszlop fölé írt érték doboza a tengelynév
dobozába ütközne, az érték az oszlop tetején belülre kerül (a betűszín az oszlop színéhez igazodik); ütközés
nélkül minden a régi. Új: `pl.nameBox('x' | 'y')` – a tengelynév doboza saját ütközésvizsgálathoz.
**Döntés:** alapértelmezett javítás (ütközés nélkül bitre a régi kép). A 07-egy-betu saját oszlopait (lekerekített
sarok, log-alap 0,1, oszloponkénti halványítás) **meghagytam**: a `bars` ezeket nem tudja, az átírás a képet
megváltoztatná; a saját „belül, ha magas” szabálya jól működik.

### C3. BioDNS – `endLabel`, betűk kis lépcsőnél, `align` szélesség

- **`endLabel` exportálva:** `BioDNS.endLabel(L, '5′', x, y, {a, s, c, k})` (a régi pozicionális alak is megy).
  07-egy-betu: a saját 5′/3′ `L.tx`-ek helyett ezt hívja – a kép képpontra azonos.
- **Betűk kis bp-nél:** a `ladder` / `replicate` / `transcribe` `o.ls` (betűméret, ≥ 22) és `o.rw` (bázisdoboz
  szélessége) opciót kap; alapból minden a régi (a 22 px-es betű csak bp ≥ 37,5-nél fér el, kisebb bp-nél
  `ls: 22`-vel kérhető). A 07 `BP7 = 37,5` elrendezését nem bántottam (a lecke így jó).
- **`align`:** `o.fit` – a teljes szélesség px-ben a különbségszám-oszloppal együtt; a cellaszélesség ebből adódik
  (legfeljebb `o.cw`). A G-ben új: `W`, `countW`, `cw`. `fit` nélkül a régi.

### C4. BioProt – lánc szétszórt helyről, kis alakok, `dock`

- **`polymer(…, {from: [[x, y, rot]…], rate, stagger, draw})`:** az alakok a saját szétszórt helyükről úsznak a
  láncbeli helyükre (az i. alak `smooth(p · rate − i · stagger)` szerint), a helyeket visszaadja. 07-egy-betu: a
  saját `floorProt`-ciklus helyett ezt hívja (a lebegés a `from`-ban) – **képpontra azonos**.
- **Kis méret:** `drawShape` / `drawLigand` / `dock` `o.relief` (a zseb- és dudormélység szorzója) és `o.lw`;
  `BioProt.small(s)` → ajánlott `{relief, lw}` 30–80 px-es alakhoz (s ≥ 80: a régi alap). Alapból a régi kép.
- **`dock(…, {draw: false})`:** csak a helyzetet számolja (a visszaadott objektum `off`-fal bővült). 11-immun: a
  „0×0-s vágóterület” trükk helyett ezt használja.
- **`dock` `o.a` → ligandum:** eddig csak a fehérjére hatott, a ligandum és a termékek teljes erővel látszottak
  (új: `o.la` a ligandum külön szorzója). **Alapértelmezett javítás** – egyetlen hívó adott `a`-t: a 11-immun
  5. lépése, ahol a halványuló BCR mellett a ligandum is halványul; a lecke az antigén „testét” is vele halványítja
  (`bodyA`). Ez a teljes képváltozás (3 kép).

### C5. BioGene.chromo – testvérkromatidák, két szín

**Megoldás:** `o.sister` 0..1 (két kromatida ±(w/2 + 1) · sister távolságra, a második alfája · sister – pontosan
a 04-sejtciklus-rak `chr3`-képlete), `o.col2`, `o.segs` / `o.segs2: [{from, to, col}]` (szakaszok a hossz
mentén a tetejétől; elforgatva is). A visszaadott objektumban `xs` (a kromatidák közepe).
**Leckék:** 04-sejtciklus-rak `chr3` → egy hívás `sister`-rel; 08-ket-gen `chr2` → `sister: 1`, a `hrod` két
vágóterületes cseréje → `segs`. A 04 képe képpontra azonos, a 08-é 2 képen < 1 px élsimítással tér el.

### C6. BioCell – fibroblaszt, eritroblaszt, membránionok

- **`typed` / `morph`:** új `'fibroblaszt'` (orsó, lapos mag, kollagénrostok a sejt alatt – a 05-ossejt saját
  rajzáról) és `'eritroblaszt'` (vörösvérsejt-előd: kerek, kisebb, tömör sötét mag, pirosodó plazma). A típusok
  kaphatnak saját magszínt (`nucC`) és alárajzolt réteget (`under`); a régi típusok képe bitre a régi.
- **05-ossejt-szovetek:** a saját `fibro()` törölve, a kötőszöveti sejt `typed('fibroblaszt')`; a
  „vörösvérsejt-előd” eddig `morph('őssejt', 'vörösvérsejt', .3)`-pótlék volt, most `typed('eritroblaszt')`, és
  a 3. lépés sejtváltása ezeknél is valódi `morph` (eddig áttűnés). Képváltozás: a 3. lépés eritroblaszt-állapota
  (tömör, sötét mag – szakmailag ez a helyes), a fibroblaszt-ikonok 8–14 képponton (sokszögfelbontás), a szövettani
  nagyítás fibroblasztjai alig láthatóan.
- **`membrane` ionjai:** a pöttyök kikerülik a fehérjéket (`avoid`, alap 14 px ráhagyás), `o.t` (idő) mellett
  ±`bob` px-et ringanak, `r` (sugár), `label: false`, és a visszaadott objektum `ions: [{x, y, j, i, side}]`.
  Ionokat egyetlen lecke sem kért a modultól (a 13-szinapszis emiatt rajzolta maga), így ez alapértelmezett
  javítás. A 13-szinapszis saját rajzát meghagytam (más seedből szór, az átírás a képet megváltoztatná).

### C7. BioFlow – sebességprofil

`BioFlow.profile(c, x, y, r, v, o)` – parabolikus profil: alapvonal, 2n + 1 nyíl, a nyílvégeket összekötő görbe;
`o = {col, w, dash, n = 4 (0: csak görbe), base, bw, aw, head, min, rot, a}` → `{pts, at(e)}`; `BioFlow.vprof(e)
= 1 − e²`. A 10-erek saját profilrajza két hívásra rövidült – **képpontra azonos**.

### C8. BioBody – petefészek

Új **`szaporodás`** réteg a `LAYERS` végén (szín `#8c4a32`, kitöltés `#f6d9c6`, a SZERZODES 14. fejezet
színkódjában is): `petefészek` (két ellipszis u = ±0,052, v = 0,497 – a 12-ciklus saját rajzával egyező hely;
horgony: a test bal petefészke), `petevezeték`, `méh`. Csak akkor látszik, ha a lecke kéri a réteget – az alap
sziluett nemileg semleges marad. A 12-ciklus saját petefészkét meghagytam (vastagabb körvonal, más kitöltési
mód; a modul a következő leckéknek kell).

### C9. BioPop.rng – korrelált közeli seedek

**Döntés: opt-in.** A `BioPop.rng(seed)` sorozatából él mind a 8 lecke ágens-, rács- és együttes-szimulációja: a
csere minden képüket megváltoztatná. Új: `BioPop.rngh(seed)` = `rng(seed, {mix: true})` (ugyanaz a hash, mint a
`Lesson.U.hash` – a modul a motor nélkül is fut, ezért saját másolat; próbával egyeztetve), `BioPop.hash(x)`,
`agents({mix: true})`, `grid({mix: true})` (a `run()` újraindításkor is a kevert seedet állítja vissza),
`ensemble(make, n, seed, {mix: true})` → `seed_i = hash(seed + 7919 · i)`. A SZERZODES új kódhoz az `rngh`-t ajánlja.

### C10. TortMap.labels – előzményfüggő címkehely

**Igény:** a `labels` megjegyezte a címke előző irányát (`memo`), ezért ugrásnál / visszalépésnél más lett a kép
(16-karpat-medence: rögzített `dirs`-szel kerülte meg).
**Megoldás:** a hely alapból csak a bemenettől függ (a közeli helyek a `dirs` sorrendjében, az első szabad); a régi
viselkedés `o.sticky: true`-val kérhető (kameramozgás közben kevesebbet ugrál, de előzményfüggő). A kimenet
dobozai `dir`-t is adnak.
**Döntés:** alapértelmezett javítás – az előzményfüggés a QA `--det`-jét és a review-képeket is bizonytalanná
tette. A 16-karpat-medence `dirs: ['C']`-je maradt (tájnevek középen: ez tartalmi döntés is).
**Képváltozás:** 52 leckéből 19-ben, 67 képen – mind olyan képkocka, amelyet a régi kód egy korábbi képkocka
választásával rajzolt. Mindet végignéztem (régi | új): a címke most a horgonyához közelebbi, alapirányú helyen
áll, átfedés vagy kilógó címke nincs; egy esetben (20-szabadsagharc 2. lépés vége, „Windisch-Grätz serege”) a
címke vezetővonallal távolabb kerül, mert a közeli helyeket a magasabb prioritású címkék foglalják – a régi
kép ott a korábbi képkockák „szerencséjéből” jött.

### Ellenőrzés

- **Képek, determinisztikusan**, mint a B-ben (rögzített képkockaidő, minden lépés 0,5 / 1,5 mp-nél és
  nyugalomban, plusz minden `__qaStates` állapot; vászonterület x 0–1380). Alapkép: a HEAD fájljai.
  91 lecke (a 14 kémialecke nélkül), **4075 képpár**; a 14 kémialecke külön, a B utáni állapothoz: **719 képpár**.
- **Modulcsere után:** 4005 azonos, 70 eltérő – 67 TortMap-kép (19 lecke, C10) és 3 kép a 11-immunban (C4, `o.a`).
  A biológiai modulok minden más képe képpontra azonos.
- **A 14 kémialecke:** 711 azonos, 8 eltérő – mind a 15-mesz 3. lépésének log-tengelye (C1). Megnéztem.
- **Leckejavítások után** (04, 05, 07, 08, 10, 11): 04, 07, 10 képpontra azonos; 08: 2 kép < 1 px; 05: 18 kép
  (C6); 11: 3 kép (C4, a test is halványodik). Mindet megnéztem.
- **Próbaoldal** (nem commitolt, a modulok új változatával): ionok a fehérjék mellett, testvérkromatidák,
  kicserélt szakasz elforgatva, fibroblaszt / eritroblaszt / morph, profil (elforgatva is), szaporodás réteg,
  10ⁿ tengely, oszlopérték belül, lánc szétszórt helyről, `small`, `endLabel`, `align fit`; `BioPop.hash` =
  `U.hash` (7 bemenet), régi `rng` változatlan, `ensemble` régi/kevert seed – 0 eltérés, 0 JS-hiba.
- **QA** a repóban, mind a 105 leckén (`--at 1.5,settle --back --review 3 --states --det`): **105/105 „✓ nincs hiba”**.
  Négy- és hármas párhuzamos futásban négy lecke jelzett; egyenként újrafuttatva:
  - biologia-9-10/03-dns-feherje és 08-ket-gen: valós idejű (t = 1,5 mp) áttűnési kép, terhelés alatt – egyedül hibátlan
    (a 08 a régi fájllal is ugyanazt az áttűnést mutatja, csak más pillanatban).
  - tortenelem-7-8/05-diktaturak, „norilszk” állapot: **a TortMap-változás következménye** – a sarkkör-címke a kijelölt
    tábor kártyája alá került (a régi kódnál a memória véletlenül máshová tette). Javítva: a kártya helye a címkézés
    előtt számolódik, és `avoid`-ként átadja (2 állapotkép változott, jó irányba).
  - tortenelem-5-6/16-eger, 6. lépés: **régi hiba** (a HEAD-fájllal is jelez) – a nap-kiírás pillje a bal szélen
    eltakarta az „óra” tengelyfeliratot. Javítva: a pill nem megy a tengely bal széle elé (2 kép).
  - A 14 kémialecke mind hibátlan.
- **Modul-md5:** minden másolat azonos – BioPlot `8cfac999…` ×51, TortMap `4d4f8d20…` ×52, BioBody `f1f782eb…` ×9,
  BioCell `97c8eb7d…` ×8, BioFlow `f606f2a8…` ×8, BioPop `72bb25ff…` ×8, BioProt `e2a8124f…` ×5, BioGene `4a64b9e8…` ×5,
  BioDNS `2a23b147…` ×4.

### Nyitva

- A 07-egy-betu saját oszlopai, a 12-ciklus saját petefészke és a 13-szinapszis saját ionjai maradtak (C2, C6,
  C8): mind működik, az átírás csak képváltozást hozna.
- A `TortMap.labels` determinisztikus változata nem „emlékszik”: kameramozgás közben egy címke küszöbhelyzetben
  irányt válthat (a régi memória ezt csillapította). A képeken nem láttam zavaró ugrást; ha egy leckében mégis,
  ott `sticky: true` – állóképes (review-) képhez nem ajánlott.
