# Build és QA – 4. javítókör

Ebben a körben azokat a hibákat kerestem, amelyek gyártás közben észrevétlenül átcsúsznak, és kiszűrtem a téves
riasztásokat. Érintett fájlok: `tools/build_lesson.py`, `tools/qa_lesson.py`, `leckek/README.md`,
`leckek/SZERZODES.md`, és új próbafájlok a `tools/tests/` alatt (`kor4-adatok.*`, `kor4-hibak.*`, `qa-kor4.html`).
A motorhoz (`shared/`) és a modulblokkokhoz nem nyúltam. Négy leckében javítottam valódi hibát (lásd lent).

## 1. „kb. kb.” – becsült adat elé írt becslésszó

**Hiba:** a becsült adat (`- lakosság: kb. 25 ezer fő`, `- piramis: Kr. e. 2560 körül`) a kimenetben már
„kb.”-vel jön (`s` = „kb. 25 ezer fő”). Ha a panelszöveg vagy egy felirat is becslésszót ír elé, a kimenet
„kb. kb. 25 ezer fő” vagy „mintegy kb. …” lesz.

**Döntés: build-HIBA, nincs automatikus javítás.** Ha a build csendben lenyelné a szót, a tanár a `.md`-ben mást
látna, mint a vásznon. A mondat sem mindig maradna helyes: „≈ {x}” jel nélkül, „mintegy {x}” szó nélkül olvasva
mást jelent. A javítás egyetlen szó törlése, és az üzenet pontosan megmondja, melyiké. Ha az adat valójában nem
becslés, az adatsort kell javítani – ezt is jelzi.

**Mit fog meg:** becsült `{kulcs}` előtt áll `kb.`, `kb`, `cca.`, `ca.`, `~`, `≈`, `mintegy`, `körülbelül`,
`nagyjából`, `hozzávetőleg(esen)`, `megközelítőleg`, `durván` vagy `nagyságrendileg`, illetve utána `körül` áll. A
jelölést (`**`, `==`) és a szóközt átlépi. A lépéscímekben, a panel blokkjaiban és a feliratok értékében is keres.

**A QA** (szövegszinten, futás közben) a vásznon és a panelen keresi a „kb. kb.” / „mintegy kb.” mintát
(`ÍRÁSMÓD`). Így megtalálja azt is, amit a build nem lát: egy JS-ből becsült értékkel kitöltött „kb. #” feliratot.

## 2. „..” – ponttal végződő érték után pont

**Hiba:** a dátumérték ponttal végződik („1001. január 1.”), és a mondatvégi `{kulcs}.` után „1.." lesz.

**Döntés: automatikus javítás.** A helyesírási szabály szerint a mondatzáró pont a sorszámnévi pont után elmarad.
Ez az érték változásakor is helyes marad: ha a tanár az értéket „1001”-re javítja, a pont visszajön. A build
lenyeli a fölösleges pontot, és info-sort ír róla. A „...” és a „…” érintetlen marad; ha az érték „..”-ra végződik,
a build nem nyúl hozzá. A panelen és a feliratokban is működik.

**Toldalék kötőjellel** (`{dátum}-án`) „25.-én” lenne. Ezt nem lehet gépileg jól ragozni, ezért figyelmeztetés,
javaslattal („{dátum} napján”).

**A QA** a `..` mintát keresi a vásznon és a panelen, a „...” és a „…” kivételével.

## 3. Téves „tizedespont” riasztások

Az új `DecimalPoint` szűrő (`build_lesson.DECIMAL_POINT`) a következőket nem nézi tizedesszámnak:

| eset | példa |
|---|---|
| URL | `https://…/v1.2/…`, `www.…` |
| DOI | `10.1038/nature12345`, `doi:10.…` |
| licenc | `CC BY 4.0`, `CC BY-SA 4.0`, `CC0 1.0`, `ODbL 1.0`, `OGL 3.0`, `GPL 3.0`, … |
| csupa nagybetűs név + szám | `RCP4.5`, `SSP2-4.5`, `TREMOD 6.61c` |
| verzió | `v1.2`, `1.2 verzió` |
| több ponttal tagolt szám | `1.2.3` |

A valódi tizedespontot továbbra is jelzi: `3.14 m`, `pH 7.4`, `CO2 3.5 t`, és `RCP4.5 és 2.5 m` esetén a `2.5`-öt.
A szűrőt a build feliratellenőrzése, a math-szöveg ellenőrzése és a QA is használja (a QA a build modulból tölti
be, így a két eszköz egyformán ítél).

**Újdonság:** eddig a tizedespontot csak a feliratokban és a `"math": true` leckék panelszövegében kereste a
build. Most minden panelszövegben keresi, a `` `kód` `` részeket kihagyva. A meglévő leckékben ez egyetlen új
riasztást sem adott, viszont négy régi téves riasztás eltűnt: `06-aram:93`, `12-szahel:83` és `:141`,
`13-amazonas:170`.

## 4. Nem használt kulcs

**Hiba:** a `.md`-ben van egy felirat vagy adat, amit a lecke kódja nem olvas. Ilyenkor a tanár hiába javítja.

**Működés:** a build átnézi a lecke HTML-jét (a spec-blokk nélkül) és a helyi `<script src>` fájlokat (a térkép-,
adat- és modulfájlokat). Ugyanazt a szkriptfájlt csak egyszer indexeli. A `.content.js` és a `lesson.js` kimarad.
Egy kulcsot használtnak vesz, ha:
- szó szerint szerepel string-literálként vagy objektumkulcsként,
- `{hivatkozásként}` szerepel a címben, egy lépéscímben, a panelszövegben vagy egy felirat értékében,
- **generált névként** illeszkedik. Ide tartoznak az előtag + szám (`'sor ' + i`, `` `sor ${i}` ``, `/^sor \d+$/`),
  az előtag + elválasztó (`'kapcsolat ' + név`), a toldalék (`név + ' felirat'`) és a köztes szó (`a + ' – ' + b`)
  esetei. Elválasztó a szóköz, a `-`, az `_` és a `.`.

Adathalmaz típusú adatnál nem ellenőriz, és próbaoldalakon sem, ahol nincs `Lesson.create`.

**Zaj:** leckénként **egy** összesítő figyelmeztetés („N kulcs nem szerepel …”), legfeljebb 12 kulccsal. Kikapcsolás:
`"unusedKeys": false` a lesson-spec-ben, csak bizonyos kulcsokra `"unusedKeys": ["kulcs", …]`, egy futásra pedig
`--no-unused`.

**Eredmény a 275 leckén:** 102 lecke, összesen 207 kulcs. Szúrópróbával ellenőrizve ezek valóban halott kulcsok
(pl. `fizika-7-8/03` „légzsák”, „öv”, „modell bélyeg”). Tantárgyanként (lecke/kulcs):

| tárgy | lecke | kulcs | | tárgy | lecke | kulcs |
|---|---|---|---|---|---|---|
| biológia 7–8 | 6 | 14 | | kémia 9–10 | 11 | 23 |
| biológia 9–10 | 10 | 19 | | magyar 5–6 | 6 | 7 |
| digitális kultúra | 1 | 1 | | matematika 5–6 | 4 | 6 |
| fizika 7–8 | 5 | 6 | | matematika 7–8 | 5 | 8 |
| fizika 9–10 | 7 | 10 | | matematika 9–10 | 5 | 6 |
| földrajz 7–8 | 4 | 9 | | természettudomány | 1 | 1 |
| földrajz 9–10 | 6 | 11 | | történelem 5–6 | 8 | 21 |
| kémia 7–8 | 5 | 8 | | történelem 7–8 | 10 | 28 |
| | | | | történelem 9–10 | 8 | 29 |

A kulcsokat nem töröltem (nem ebbe a körbe tartozik). A sorozatgazdák a figyelmeztetések alapján takaríthatnak.

## 5. Szókorlát (55 szó) – build és QA egyformán

**A feladat feltevése nem állt:** a build eddig is beleszámolta a `> megjegyzés` és a `> értelmezés` dobozt a
szószámba, a QA pedig egyáltalán nem számolt szót. A változtatások:
- A build üzenete most kiírja a dobozok részét is („62 szó …; ebből 12 szó a „> megjegyzés” … dobozban – az is
  beleszámít”). A számolás módja nem változott.
- A QA a build számát olvassa (`content.steps[].words`), és ugyanazt a korlátot használja (`maxWords` a spec-ből,
  alapból 55). Lépésenként `SZÓ:` figyelmeztetést ad, az első `--at` képnél. Két külön számolás így nem térhet el.

## 6. Dokumentáció – a forrás-megjegyzés helye, a felirathossz

**A forrás-megjegyzés helye.** A build az adatsor **után** (vagy vele egy sorban) álló `<!-- forrás: … -->`
megjegyzést számítja az adathoz. Az adat elé csak a `<!-- forrás (az alábbiakra): … -->` blokk-megjegyzés
kerülhet. A README és a SZERZODES eddig ezt nem mondta ki, ezért a sorozatokban előfordult, hogy a megjegyzés az
adatsor fölött állt, és így minden forrás egy adattal elcsúszott. A dokumentációba bekerült egy helyes és egy
helytelen példa.

**Új figyelmeztetés, a megjegyzés sorára:** ha egy sima forrás-megjegyzés nem adatsor mögött áll, és a következő
adatsornak nincs saját forrása, a build jelzi: „a forrás-megjegyzés a(z) „X” adatsor ELŐTT áll …”. A forrás nélküli
adatnál pedig hozzáteszi, ha a fölötte álló megjegyzés valószínűleg neki szólt. Ha a következő adatsornak saját
forrása van, vagy blokk áll fölötte, nem riaszt. A blokk-megjegyzés adatsor után továbbra is érvényes forrás, ezért
nincs új „hiányzó forrás” riasztás.

**Hét meglévő lecke érintett** (valódi elcsúszás, szúrópróbával ellenőrizve). A forrásszövegeket nem írtam át,
mert hogy melyik melyik adathoz tartozik, azt a sorozat szerzőjének kell eldöntenie:
`foldrajz-7-8/15-ovek-vandorlasa:277`, `foldrajz-9-10/09-ovezetesseg:54`, `foldrajz-9-10/11-fejlettseg:168`,
`termeszettudomany-5-6/03-meres:141`, `termeszettudomany-5-6/17-idojaras:50`, `tortenelem-7-8/06-pengo:75`,
`tortenelem-9-10/14-ujranepesules:445`.

**Felirathossz:** a README és a SZERZODES most leírja, hogy a felirat alapértelmezett maximuma 32 karakter, és
a spec-ben a `null` is 32-t jelent.

## 7. QA – grafikus ikonok ütközése (nem valósítottam meg)

**Mi a gond:** a QA ütközésvizsgálata az `L.marks`-ra épül, ebben csak a szövegek vannak. A modulok ikonjai
(emberke, gyár, hajó, …) sima canvas-rajzolások, nincs nevük és dobozuk.

**Miért nem megy a motor és a modulok nélkül:**
- Elfoghatnánk a canvas `fill`/`stroke`/`drawImage` hívásait, és lementhetnénk a dobozukat. Csakhogy egy
  ikonpath nem különböztethető meg a háttértől (térkép, diagram, tengely, sáv). Ez a szöveg alatti háttér miatt
  minden térképes és grafikonos leckén riasztana.
- Pixel-összehasonlítással (szöveggel és szöveg nélkül) sem dönthető el, hogy egy ütközés baj-e vagy szándékos
  (felirat a sáv fölött).

**Mi kellene hozzá (javaslat, nem valósítottam meg):**
1. A motorba egy opcionális API, pl. `L.box(x, y, w, h, {name, kind: 'icon'})`. Ez egy `L.boxes` listába ír,
   amelyet a motor képkockánként ürít, ahogy az `L.marks`-ot.
2. A modulok ikonrajzolói hívják ezt (ez ikonrajzolónként egy-egy sor).
3. A QA ellenőrzi az ikon × szöveg és az ikon × ikon átfedést, a glif- és méretellenőrzés pedig az ikonokra nem
   fut.

Ez visszafelé kompatibilis: amelyik lecke nem hívja, annál semmi sem változik. Mivel a motort és a modulokat is
érinti, a felhasználó döntése.

## Tesztek

| mit | hol | futtatás |
|---|---|---|
| ponttal végződő érték, a ponttal végződő hónap, „...” / „…”, felirat dátummal, tizedesszűrő (DOI, CC, RCP, TREMOD, URL; valódi `3.14 m`), generált kulcsnevek, a forrás helyes helye | `tools/tests/kor4-adatok.md/.html` (hibátlan) | `python3 tools/build_lesson.py --selftest` |
| ≈ / kb. / mintegy / körül + becsült adat (4 hiba); tizedespont felirat- és panelszövegben, `{dátum}-án`, a forrás rossz helye, forrás nélküli adat a csúszás jelzésével, 2 halott kulcs, 62 szavas lépés 12 szavas megjegyzéssel (7 figyelmeztetés); `unused=False`; `key_in_code` 11 eset | `tools/tests/kor4-hibak.md/.html` | ugyanaz |
| a QA szövegpróbái: „kb. kb.” a vásznon, „mintegy kb.” a panelen, „..” a vásznon és a panelen, `3.14 m`, `SZÓ` (`maxWords` 50) | `tools/tests/qa-kor4.html` (próbaoldal) | `python3 tools/qa_lesson.py tools/tests/qa-kor4.html` → 0 hiba, 6 várt figyelmeztetés |

A `--selftest` (a 3. kör tesztjeivel együtt) hibátlan. A `qa-kor3.html` és a `qa-karb1.html` továbbra is 0 hibát ad.

## Visszafelé kompatibilitás

- **Build:** a változtatás előtti és az új `build_lesson.py` is lebuildelte mind a **275 leckét** egy-egy ideiglenes
  mappába. Egyik sem bukott el. A `.content.js`-ek bájtra azonosak, négy szándékos változás kivételével:
  - `tortenelem-5-6/10-allamalapitas`: „1001. január 1..” → „1.”, „1038. augusztus 15..” → „15.” (lenyelt pont),
  - `tortenelem-9-10/03-monoteizmus`: „303. február 23..” → „23.” (lenyelt pont),
  - `biologia-7-8/02-mely-ido` és `kemia-7-8/07-ionok-kristalyok`: a `.md` javítása miatt (lásd lent).

  A helyben futtatott `--all` után a `git status` csak ezt a négy `.content.js`-t és a két `.md`-t mutatja
  módosítottnak.
- **Figyelmeztetések a régihez képest:** +102 összesítő a nem használt kulcsokról, +7 „forrás-megjegyzés az
  adatsor ELŐTT”, +1 „{dátum}-én” (`foldrajz-7-8/09-polder:244`, „28.-én” lenne). Kikerült 4 téves tizedespont.
  Egy szöveg változott (`fizika-7-8/01-suruseg`: a szókorlát-üzenet most kiírja a megjegyzés részét).
- **QA:** az új ellenőrzések csak figyelmeztetnek. Mintavételes QA az új eszközzel
  (`--at 1.5,settle --back --review 3 --states --det`): `foldrajz-7-8/16-valuta`, `biologia-9-10/11-immun`,
  `magyar-5-6/09-nepmese` – mind „✓ nincs hiba”.
- **Futásidejű pásztázás:** mind a 275 lecke minden lépését nyugalmi állapotban végigléptettem, és a vásznon
  (`L.marks`) és a panelen a QA két új szövegmintáját („kb. kb.” stb., „..”) kerestem: a javítások után **egy
  találat sincs** (7 perc). Így a JS-ből kitöltött „kb. #” feliratok között sincs kettőzött becslés.

## Javított leckék

| lecke | hiba | javítás a `.md`-ben |
|---|---|---|
| `biologia-7-8/02-mely-ido` (1. lépés) | „1 másodperc ≈ {egy másodperc}” → „≈ kb. 52 500 év” | „1 másodperc pedig {egy másodperc}” |
| `kemia-7-8/07-ionok-kristalyok` | „{grafit szublimál} körül” → „kb. 3640 °C körül” | „{grafit szublimál}-on gázzá válik” |
| `tortenelem-5-6/10-allamalapitas`, `tortenelem-9-10/03-monoteizmus` | „..” mondat végén | a build lenyeli (a `.md` változatlan) |

**Nem javítottam** (más hibatípus): `foldrajz-7-8/09-polder:244` „{Elzáró-gát átadása}-én” → „1932. május 28.-én”.
Javaslat: „{Elzáró-gát átadása} napján”.

## Futásidő

| futás | idő |
|---|---|
| `--selftest` | ~0,1 s |
| `--all --check --no-unused` | ~2,2 s |
| `--all --check` (a nem használt kulcsokkal) | ~5,2 s (a szkriptfájlok indexét gyorsítótárazza) |
| QA egy leckén (`--at 1.5,settle --back --review 3 --states --det`) | ~1,5 perc |
