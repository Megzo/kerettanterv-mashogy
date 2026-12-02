# Pilot: Matematika 7–8. – a leckesor terve

Forrás: [`kerettanterv/matematika/7-8.md`](../../kerettanterv/matematika/7-8.md) (NAT 2020,
általános iskola, 12 témakör, 204 óra). Az idézetek szó szerint onnan valók. A lecke-formátum:
[`leckek/SZERZODES.md`](../../leckek/SZERZODES.md) – az 1–10., a **12.** (Matematika), a 16. és a
**22.** (Matematika 7–8.) fejezet.

> **Kapcsolat a két meglévő sorozattal.** A Matematika 5–6. (18 lecke) és 9–10. (15 lecke)
> elkészült; a közös eszközkészlet (17 leckén belüli modul + `shared/matek/mtext.js`) kész és
> minden másolata bájtra azonos (5. fejezet). A 7–8. **nem ír új közös alapmodult**, hanem
> átvesz. A két szomszédos sáv leckéit **nem ismételjük**: minden brief „Ne ismételd” sora
> megmondja, melyik meglévő lecke kulcsvizuálját kell elkerülni.

## 1. Bevezető

A pilot **14 leckéje** a 7–8. osztályos matematika mind a 12 témakörét lefedi; két témakör (3.
számelmélet–hatvány–gyök, 8. síkbeli alakzatok) két-két leckét kap. A formátum a megszokott:
≤ 10 lépés (cél 8–9), 1920×1080-as színpad, bal oldalt animáció, jobb oldalt panel, világos
„rajzlap” (kockás füzet-rács, tintavonalak).

**Célcsoport: 13–14 évesek.** A tanterv szerint ebben a sávban „nagyobb hangsúlyt kap az
elvonatkoztatás”, és elvárás „a megsejtett összefüggések indoklásának igénye”. Ezért:

1. **Szemléltetés → általánosítás.** Minden lecke egy konkrét, megfogható helyzetből indul
   (fogaskerék, kerek asztal, váza, pohárjáték), és a végén kimondja az általános szabályt
   (betűvel, ha a tanterv már kéri: `n` oldalú hasáb, `a · x + b`).
2. **Indoklás, de nem formális bizonyítás.** A 9–10 „sejtés → bizonyítás” jelölését
   enyhítve vesszük át: ami csak mérés vagy kísérlet, „mérés” bélyeget kap; ahol egy rövid
   érvelés elég (miért ismétlődik a maradék, miért nyer a tükörstratégia), azt a lecke
   **lépésenként elmondja** – a tanterv „néhány lépésből álló bizonyítási gondolatsort”
   kér (2. témakör).
3. **Egy „Tippelj előbb!” pillanat** leckénként (az 5–6-ból), mert ebben a korban a
   tévhit kimondása és megcáfolása a fő motor.

**Hol ad itt valódi belátást az animáció?** (a) gép, amely ciklusba fut: a maradékóra (01),
a fogaskerekek (03); (b) mozgás ↔ grafikon szinkronban: a futók (07) és a töltődő váza (08);
(c) húzható alakzat, amely élőben vált kategóriát: a négyszögcsalád (09), a kör és az egyenes
(10); (d) játék a gép ellen, amelynek a stratégiája maga a matematika: a pohárjáték (11), a
cinkelt kocka (14); (e) algebrai csempék, amelyek a kifejezés-átalakítást kézzelfoghatóvá
teszik (06).

**Mit hagyunk ki?** Rutinszámolást (átváltási gyakorlás, egyenletrendezés sorozatban), a
tanórai tevékenységeket (projektmunka, adatgyűjtés, „bírósági tárgyalás”, NIM, kiselőadás),
és amit egy szomszédos sáv már jól megcsinált (lásd a „Ne ismételd” sorokat).

**Gyártás.** Mind a 14 lecke **egyszerre, párhuzamosan** készül, leckénként egy ügynökkel. Ezért
új közös modul a sorozaton belül **nem terjedhet** (nincs „előbb a referencia, aztán az
átvevők” sorrend): a két új modul (5.2) csak a saját gazdaleckéjében születik, jól elhatárolt
blokkban, későbbi átvételre.

## 2. A leckék

| # | slug | cím | témakör |
|---|---|---|---|
| 01 | `01-tizedes-tortek` | Hol ismétlődik az 1/7? – racionális számok, véges és végtelen tizedes törtek | 1 |
| 02 | `02-kerek-asztal` | Hányféleképpen ülhettek le a kerek asztalhoz? – összeszámlálás, gráfok, „minden” és „van olyan” | 2 |
| 03 | `03-fogaskerekek` | Mikor áll újra szemben a két jel? – prímtényezős felbontás, lnko, lkkt | 3 |
| 04 | `04-negyzetgyok` | Kirakható-e négyzetbe 50 csempe? – hatvány, négyzetszám, négyzetgyök | 3 |
| 05 | `05-szazalek-penzugy` | Melyik bankszámla olcsóbb? – százalék, kamat, keverés | 4 |
| 06 | `06-gondoltam-egy-szamot` | Honnan tudja a bűvész a gondolt számodat? – betűs kifejezések, egyenlet | 5 |
| 07 | `07-mozgasos-feladat` | Mikor éri utol a biciklis a gyalogost? – szöveges feladatok modellel | 6 |
| 08 | `08-grafikon-vaza` | Milyen gyorsan telik meg a váza? – megfeleltetés, grafikon | 7 |
| 09 | `09-negyszogek` | Négyzet-e a rombusz? – négyszögek családja, szögek, terület | 8 |
| 10 | `10-pitagorasz-kor` | Hogyan jelöl ki derékszöget egy csomós kötél? – Pitagorasz-tétel és a kör részei | 8 |
| 11 | `11-kozeppontos-tukrozes` | Hogyan nyerhetsz mindig a pohárjátékban? – középpontos tükrözés, nagyítás | 9 |
| 12 | `12-hasab-terfogat` | Hány liter fér a dobozba? – hasáb, gúla, gömb, térfogat | 10 |
| 13 | `13-diagramok` | Melyik diagram melyik táblázat? – oszlop-, kör-, vonal- és pontdiagram | 11 |
| 14 | `14-cinkelt-kocka` | Cinkelt-e a kocka? – gyakoriság, relatív gyakoriság, esély | 12 |

**Építőkocka és nehézség** (1 = egy fő vizuál; 2 = közepes modul vagy új interakció; 3 = új
modul vagy több szinkron nézet):

| # | átvett modulok | új (leckén belül) | nehézség |
|---|---|---|---|
| 01 | MatLine, MatVenn, MatText/MatQ | maradékóra (saját) | 2 |
| 02 | MatGraf, MatLogic (opcionális) | ültetés-forgatás (saját) | 2 |
| 03 | MatVenn, MatText | fogaskerék (saját) | 2 |
| 04 | MatGeo, MatText | csempe-rács (saját) | 2 |
| 05 | MatPlot, MatChart, MatFrac | – | 2 |
| 06 | MatBalance, MatText | **MatTiles** (új modul, gazda) | 3 |
| 07 | MatPlot, MatFrac (szakaszos ábra) | futópálya (saját) | 2 |
| 08 | MatPlot | **MatEdeny** (új modul, gazda) | 3 |
| 09 | MatGeo, MatVenn, MatDarab | – | 3 |
| 10 | MatGeo, MatText | csomós kötél (saját) | 2 |
| 11 | MatGeo, MatSzerk, MatCon, MatTrans | pohárjáték (saját) | 3 |
| 12 | Mat3D | lapcsúsztatás (saját) | 2 |
| 13 | MatChart, MatPlot | – | 2 |
| 14 | MatRand, MatChart | – | 2 |

Témakörönként: 1 → 01 · 2 → 02 · 3 → 03, 04 · 4 → 05 (+ 12: térfogat-mértékegységek, 08:
fordított arányosság) · 5 → 06 · 6 → 07 · 7 → 08 · 8 → 09, 10 · 9 → 11 · 10 → 12 · 11 → 13 ·
12 → 14.

---

## 3. Briefek

Minden brief: **Tanulási cél** (a kerettanterv sora idézve) · **Tévhitek** · **Lépésvázlat**
(≤ 10) · **Kulcsvizuál** · **Interaktív** · **Modulok** (honnan másolod) · **Ne ismételd** ·
**Adatok** (mit kell ellenőrizni) · **Lektor** (ha kell). A „Számpéldák” Pythonnal ellenőrizve
(2026-12-02); a gyártó ügynök a saját példáit is ellenőrizze, és a `.md` végén
`<!-- Matematikai ellenőrzés: … -->` megjegyzésben rögzítse.

Fejléc minden leckében (a témakör címe szó szerint a kerettantervből):
`tantárgy: Matematika · évfolyam: 7–8. · témakör: N. <témakör címe>`.

### 01 · `01-tizedes-tortek` – Hol ismétlődik az 1/7? – racionális számok, véges és végtelen tizedes törtek

- **Fejléc:** `témakör: 1. Halmazok, számhalmazok`
- **Tanulási cél:** „ismeri a racionális számokat, tud példát végtelen nem szakaszos tizedes
  törtre” · „Véges és végtelen szakaszos tizedes törtek ismerete” · „Természetes számok, egész
  számok, racionális számok halmazának ismerete, halmazábrájuk elkészítése” · „számokat,
  számhalmazokat, halmazműveleti eredményeket számegyenesen ábrázol”.
- **A lényeg:** az írásbeli osztásnál a maradék csak 0, 1, …, q − 1 lehet, ezért legfeljebb
  q lépés után **ismétlődnie kell** → minden tört véges vagy szakaszos. Véges csak akkor, ha
  a (tovább nem egyszerűsíthető) nevező prímtényezői csak 2 és 5.
- **Tévhitek:** „ha sok jegy jön, előbb-utóbb úgyis abbamarad”; „0,999… kisebb 1-nél”
  (csak `> megjegyzés:` – nem kell bizonyítani); „a 0,1010010001… szakaszos, mert ismétlődik
  benne az 1”; „ℕ, ℤ, ℚ három külön halmaz” (valójában egymásba skatulyázva).
- **Lépésvázlat:** 1) Tippelj: véget ér-e az 1/7 tizedes alakja? · 2) Az osztógép: jegyek és
  maradékok · 3) A maradékóra: 7 hely, a maradék körbejár (1 → 3 → 2 → 6 → 4 → 5 → 1) ·
  4) Melyik nevezőnél áll meg? (csak 2 és 5) · 5) Tévhit: „ismétlődik benne valami” ≠
  szakaszos – a 0,1010010001… · 6) ℕ ⊂ ℤ ⊂ ℚ halmazábra, a számok beröppennek ·
  7) Számegyenesen: halmaz, metszet, unió, komplementer (pl. `]−2; 3]` és `[1; 5]`) ·
  8) Összefoglaló.
- **Kulcsvizuál:** az osztás „szalagja” fent jegyenként íródik; alatta a **maradékóra** – q pont
  körben, a nyíl ugrál a maradékok között, és amikor egy pont másodszor világít, a szalagon a
  szakasz cinóber íve megjelenik.
- **Interaktív:** számláló- és nevező-csúszka (nevező 2–40): élő osztás, maradékóra,
  periódushossz, „véges / szakaszos” címke; a nevező prímtényezői (MatText) mellette – a 2 és 5
  kékeszöld, a többi cinóber. Gomb: „Még egy jegy”.
- **Modulok:** MatLine (5–6/08-tizedes-tortek), MatVenn (5-6/01-halmazok), `mtext.js` (MatQ
  `.dec()` adja a periódust – ezzel ellenőrizd a saját osztógépedet). A maradékóra saját kód.
- **Ne ismételd:** 9–10/01 (√2 irracionalitása, nagyítás a számegyenesen) – itt **nincs √2-
  bizonyítás**; a nem szakaszos példa a konstruált 0,1010010001…, a √2 és a π csak említés.
  5–6/08 (tizedes törtek helye a számegyenesen).
- **Adatok/számpéldák:** 1/7 = 0,(142857), maradékok 1, 3, 2, 6, 4, 5; periódushossz: 1/3 → 1,
  1/11 → 2, 1/13 → 6, 1/17 → 16, 1/19 → 18; 1/6 = 0,1(6), 1/12 = 0,08(3), 3/40 = 0,075 (véges).
  A szakasz jelölése tankönyvenként eltér (pont a jegy fölött vagy zárójel) – Feliratokba.
- **Lektor:** nem kell.

### 02 · `02-kerek-asztal` – Hányféleképpen ülhettek le a kerek asztalhoz? – összeszámlálás, gráfok, „minden” és „van olyan”

- **Fejléc:** `témakör: 2. Matematikai logika, kombinatorika, gráfok`
- **Tanulási cél:** „Konkrét helyzethez kötött sorba rendezési problémák megoldása kör mentén
  is” · „Az összes eset összeszámlálása során rendszerezési sémák használata: táblázat,
  ágrajz, szisztematikus felsorolás” · „konkrét szituációkat szemléltet gráfok segítségével” ·
  fogalmak: „„minden”, „van olyan”, gráf, gráf csúcsa, gráf éle”.
- **Tévhitek:** kör mentén ugyanannyi ültetés van, mint egy sorban; egyforma golyóknál is
  4 · 3 · 2 · 1 sorrend van; a „Nem mindenki ismer mindenkit” tagadása „Senki sem ismer
  senkit”; egy állítás igazolásához elég egy példa (a „minden”-hez nem, a „van olyan”-hoz igen).
- **Lépésvázlat:** 1) Tippelj: 4 barát, kerek asztal – hány ültetés? · 2) Sorban: ágrajz, 24 ·
  3) Forgasd el az asztalt! – a 4 elforgatás egybeesik → 24 / 4 = 6 · 4) Egyforma golyók:
  2 piros, 2 kék – az összeolvadó sorrendek → 6 · 5) Útvonalak a rácson: összeadogatás a
  kereszteződésekben · 6) Gráf: ki kit ismer? · 7) „Minden” vagy „van olyan” – igaz vagy hamis?
  · 8) Tagadás: „nem mindenki…” = „van olyan, aki nem…” · 9) Összefoglaló.
- **Kulcsvizuál:** a 24 sorrend kártyája rácsban; „Forgasd el!” gombra az asztal-ikonok
  forognak, és az egymásba forgatható négyesek egy-egy cinóber kupacba repülnek (6 kupac).
  Ugyanez az összeolvasztás a golyóknál (kék golyók cseréje nem ad újat).
- **Interaktív:** (1) létszám-csúszka 3–6 (sor: n · (n−1) · …, kör: ugyanez / n; 6-nál a
  kártyák helyett köteg). (2) Gráfszerkesztő: 5–6 név (Feliratok) körben, kattintással él
  be/ki; 4 állítás („Mindenkinek van ismerőse”, „Van, aki mindenkit ismer”, „Van, aki senkit
  sem ismer”, „Mindenkinek pontosan 2 ismerőse van”) élő igaz/hamis jelzéssel, a tanúcsúcs
  vagy az ellenpélda kiemelésével.
- **Modulok:** MatGraf (9–10/03-fa-diagram: ágrajz, körgráf-elrendezés; függ a MatRand-tól
  csak a fejléce szerint – nézd meg); MatLogic (9–10/02-halmazok-logika) **opcionális** az
  igaz/hamis jelvényekhez. Az asztalforgatás saját kód. A rács-útvonal saját, kis rács.
- **Ne ismételd:** 9–10/03 (öltözék-fa, dobogó vs. bizottság, kézfogás-gráf, bajnokság) –
  ezért itt **nincs** kézfogás és körmérkőzés; 5–6/18 (három korong ágrajza).
- **Adatok/számpéldák:** 4 fő sorban 24, körben 6 (tükörképet különbözőnek számolva – a panel
  mondja ki); 5 fő körben 24, 6 fő körben 120. 2 piros + 2 kék golyó: 6; 3 piros + 2 kék: 10.
  Rács 3 jobbra + 3 fel: 20 út; 4 + 3: 35. A nevek kitaláltak.
- **Lektor:** nem kell.

### 03 · `03-fogaskerekek` – Mikor áll újra szemben a két jel? – prímtényezős felbontás, lnko, lkkt

- **Fejléc:** `témakör: 3. Számelméleti ismeretek, hatvány, négyzetgyök`
- **Tanulási cél:** „el tudja készíteni összetett számok prímtényezős felbontását 1000-es
  számkörben” · „meghatározza természetes számok legnagyobb közös osztóját és legkisebb közös
  többszörösét” · „Legnagyobb közös osztó alkalmazása törtek egyszerűsítésére” · „Legkisebb
  közös többszörös alkalmazása közös nevező meghatározására” · „Eratoszthenészi szita”.
- **Tévhitek:** az lkkt a két szám szorzata (12 · 18 = 216, pedig 36); az lnko és az lkkt
  „ugyanaz a módszer, csak más irányban” – pedig az egyik a **közös** prímtényezőket, a másik az
  **összeset** (a legnagyobb kitevővel) veszi; az 1 prím.
- **Lépésvázlat:** 1) Két fogaskerék, egy-egy festett fog: tippelj, hány fordulat után
  találkoznak újra? · 2) Számoljuk a fogakat: közös többszörös · 3) Eratoszthenész szitája
  (1–100, animált kihúzás) · 4) Prímtényezős fa → színes „prímrudak” (2 piros, 3 kék, 5 sárga…)
  · 5) Két szám rúdjai egy halmazábrán: metszet = lnko, unió = lkkt · 6) Tévhit: lkkt ≠ szorzat
  · 7) Alkalmazás: 84/126 egyszerűsítése lnko-val, közös nevező lkkt-vel · 8) Összefoglaló.
- **Kulcsvizuál:** két egymásba kapaszkodó fogaskerék (fogszám a csúszkáról), a festett fogak
  pályáját számláló kíséri; a találkozásnál cinóber villanás és a megtett fogszám = lkkt.
  A prímrudak egymás mellé csúsznak; a közös rudak a halmazábra metszetébe repülnek.
- **Interaktív:** fogszám-csúszkák (6–40, egész): forgatás gomb, élő lkkt és fordulatszám
  (lkkt / fogszám); a prímrudak és a halmazábra élőben frissül. Második csúszkapár az
  egyszerűsítéshez (számláló, nevező ≤ 1000).
- **Modulok:** MatVenn (5–6/01-halmazok) – a tartományokba prímrudakat (pöttyként) helyez;
  `mtext.js` (törtek, kitevő). A fogaskerék saját kód: a fogak **geometriája** és a számolt
  találkozás ugyanabból a fogszámból jön (QA: a kirajzolt helyzet a lkkt-edik fognál zárjon).
- **Ne ismételd:** 5–6/03 (téglalap-sütik, felcsavart számegyenes, „mikor szól a kettő
  együtt?” villogás, **kabócák 13/17 év**, legnagyobb közös csempe) – a kabóca **nem** jöhet.
- **Adatok/számpéldák:** 12 és 18 fog: lnko 6, lkkt 36 → 3 és 2 fordulat. 360 = 2^3 · 3^2 · 5,
  84 = 2^2 · 3 · 7: lnko 12, lkkt 2520. 84/126 = 2/3 (lnko 42). A „prímrudak” színei a 12.
  fejezet szerint cinóber/kékeszöld/okker + egy negyedik semleges (a rúdon a szám is
  rajta, ne csak a szín jelöljön).
- **Lektor:** nem kell.

### 04 · `04-negyzetgyok` – Kirakható-e négyzetbe 50 csempe? – hatvány, négyzetszám, négyzetgyök

- **Fejléc:** `témakör: 3. Számelméleti ismeretek, hatvány, négyzetgyök`
- **Tanulási cél:** „pozitív egész számok pozitív egész kitevőjű hatványát kiszámolja” ·
  „négyzetszámok négyzetgyökét meghatározza” · „Négyzet kirakása kisebb egybevágó
  négyzetekkel” · „Négyzet területéből a négyzet oldalának meghatározása, ha a terület
  mérőszáma négyzetszám” · „prímtényezős felbontás felírása hatványokkal, mértékegységek
  átváltása, számrendszerek helyi értékeinek felírása”.
- **Tévhitek:** `2^5 = 10` (alap · kitevő); `√50 = 25` (felezés); „a négyzetgyök a szám fele
  vagy harmada”; `3^2 = 2^3`; minden szám négyzetgyöke egész.
- **Lépésvázlat:** 1) Tippelj: 50 csempéből lesz-e teljes négyzet? · 2) Kirakás: 49 megy, 1
  marad – négyzetszám · 3) A négyzetszámok „L” rétegei: 1 + 3 + 5 + … (páratlanok összege) ·
  4) Négyzetgyök: területből oldal (`√144 = 12`) · 5) Tévhit-pár: `2^5` ≠ 10, `√50` ≠ 25 – a
  rajz cáfolja · 6) Hatvány = ismételt szorzás: `2^n` négyzetlapokból (felezett lap, kettőző
  rács) · 7) Prímtényezők hatványokkal: `3600 = 2^4 · 3^2 · 5^2` – négyzetszám, mert minden
  kitevő páros; `√3600 = 2^2 · 3 · 5 = 60` · 8) Hatványok a mértékegységekben és a helyi
  értékben (`1 m^2 = 10^4 cm^2`, `3 · 10^2 + 4 · 10 + 7`) · 9) Összefoglaló.
- **Kulcsvizuál:** egységcsempék repülnek egy rácsra, a lehető legnagyobb négyzetbe; a
  maradék cinóber. A páratlan „L” rétegek színsávokban rakódnak egymásra (hagymahéj).
- **Interaktív:** csempeszám-csúszka 1–200: legnagyobb beférő négyzet, maradék, és ha nincs
  maradék, `√n` kiírva. Második csúszka (7. lépés): szám ≤ 1000 → prímtényezők kitevővel, a
  páros kitevők zöld pipával, „négyzetszám?” jelzés.
- **Modulok:** MatGeo (5–6/14-haromszogek) a rácshoz és sokszögekhez, `mtext.js` (kitevő,
  gyökjel, `MatText.draw`). A csempe-rács saját kód. **Nem** használja a 06 új MatTiles
  modulját (párhuzamos gyártás).
- **Ne ismételd:** 5–6/12 (négyzetszámok pöttyökből, Gauss), 9–10/04 (papír félbehajtása,
  normálalak), 9–10/01 (√2). A nem négyzetszám gyöke itt csak „két egész közé esik” (7 és 8
  közé a √50), az irracionalitás nem téma.
- **Adatok/számpéldák:** 7^2 = 49, 50 − 49 = 1; 12^2 = 144; 42^2 = 1764; 3600 = 2^4 · 3^2 · 5^2,
  √3600 = 60; 2^5 = 32, 2^10 = 1024; 1 m² = 10 000 cm² = 10^4 cm².
- **Lektor:** nem kell.

### 05 · `05-szazalek-penzugy` – Melyik bankszámla olcsóbb? – százalék, kamat, keverés

- **Fejléc:** `témakör: 4. Arányosság, százalékszámítás`
- **Tanulási cél:** „ismeri a százalék fogalmát, gazdasági, pénzügyi és mindennapi élethez
  kötődő százalékszámítási feladatokat megold” · „Valóságos helyzetekhez kötődő
  százalékszámítás: áremelés, leárazás, egyszerű kamat, keverési feladatok megoldása” ·
  „Banki ajánlatok (ügyfélcsomagok, számlavezetési, megbízási és tranzakciós díjak)
  összehasonlításával kapcsolatos feladatok megoldása”.
- **Tévhitek:** a keverék töménysége a két töménység átlaga (10 % és 20 % → 15 %, pedig a
  mennyiség súlyoz); 2 %-ról 3 %-ra emelt kamat „1 %-kal” nőtt (1 **százalékpont**, de 50 %-kal);
  a kisebb havidíjú számla mindig olcsóbb.
- **Lépésvázlat:** 1) Tippelj: két számlacsomag – melyik olcsóbb neked? · 2) A százalék mint
  szorzó (`×1,04`, `×0,85`) – 100-as tábla · 3) Egyszerű kamat: évente ugyanannyi – oszlopok ·
  4) Két díjszabás grafikonon: havidíj + tételenkénti díj, a metszéspont · 5) Te hány utalást
  indítasz? – csúszka · 6) Keverés: 2 dl 10 %-os + 3 dl 20 %-os · 7) Tévhit: a 15 % – a
  „sókockák” megszámolva 16 % · 8) Százalék vagy százalékpont? · 9) Összefoglaló.
- **Kulcsvizuál:** két számla költségvonala MatPlot-on (x: utalás/hó, y: Ft/hó); a
  metszéspontnál a vonalak színe cserél; keverésnél két pohár, bennük megszámolható „só-
  pöttyök” (10 % = minden 10. pötty), összeöntve a pöttyök újrarendeződnek.
- **Interaktív:** utalásszám-csúszka (0–20): mindkét havi költség élőben, „ez olcsóbb” jelzés;
  keverés: a két mennyiség csúszkája (1–5 dl), az eredmény töménysége a pöttyökből számolva
  (`MatQ`, pontos tört → kerekítve „≈”).
- **Modulok:** MatPlot (5–6/09-aranyossag), MatChart (5–6/17-statisztika; kamat-oszlopok),
  MatFrac (5–6/06-tortek; 100-as tábla), `mtext.js`.
- **Ne ismételd:** 5–6/10 (+20 % majd −20 % ≠ eredeti, „visszakapod az árat?”) – ez a tévhit
  **nem** lehet a fő tévhit; legfeljebb egy mondat utalás.
- **Adatok/számpéldák:** *kitalált* díjszabás: A: 300 Ft/hó + 100 Ft/utalás, B: 1000 Ft/hó,
  utalás díjtalan → 7 utalásnál egyenlő (1000 Ft). Egyszerű kamat: 100 000 Ft, évi 4 %, 5 év →
  20 000 Ft kamat. Keverés: (2 · 10 % + 3 · 20 %) / 5 = 16 %. Kamat 2 % → 3 %: +1 százalékpont
  = +50 %. **Valós bankot, valós díjat, valós kamatot ne nevezz meg** (elavul, reklám); a
  vásznon „kitalált adat” bélyeg.
- **Lektor:** pénzügyi szóhasználat (számlavezetési díj, tranzakciós díj, kamat) – tanár nézze.

### 06 · `06-gondoltam-egy-szamot` – Honnan tudja a bűvész a gondolt számodat? – betűs kifejezések, egyenlet

- **Fejléc:** `témakör: 5. Szöveges feladatok előkészítése`
- **Tanulási cél:** „egyszerű betűs kifejezésekkel összeadást, kivonást végez, és
  helyettesítési értéket számol” · „egy- vagy kéttagú betűs kifejezést számmal szoroz, két
  tagból közös számtényezőt kiemel” · „egyismeretlenes elsőfokú egyenletet lebontogatással és
  mérlegelvvel megold” · tevékenység: „„Gondoltam egy számot” játék”.
- **Tévhitek:** `2(x + 3) = 2x + 3` (csak az első tagot szorozza); `3x + 2 = 5x`
  (nem egynemű tagok összevonása); a betű „egy bizonyos szám”, nem változó; a lebontogatásnál a
  műveleteket ugyanabban a sorrendben kell visszacsinálni.
- **Lépésvázlat:** 1) Gondolj egy számot! – a bűvészgép (+3, ×2, −4, :2, −gondolt) mindig 1-et ad
  · 2) Miért? – a gondolt szám egy **x-rúd**, a többi egységkocka · 3) Szorzás: `2 · (x + 3)` két
  sor csempe → `2x + 6` · 4) Tévhit: `2x + 3` – a hiányzó 3 kocka a rajzon · 5) Összevonás:
  csak egynemű tagok (`3x + 2` nem `5x`) · 6) Kiemelés: `4x + 6 = 2 · (2x + 3)` – a csempék két
  egyforma sorba rendeződnek · 7) Visszafelé: lebontogatás (a gép fordított sorrendben) ·
  8) Mérlegelv: `3x + 4 = x + 10` · 9) Összefoglaló.
- **Kulcsvizuál:** a „bűvészgép” vízszintes futószalag, rajta a csempék (x-rúd cinóber, egység
  kékeszöld) minden művelettel átrendeződnek; a gondolt szám a rúd belsejében rejtve, a végén a
  rudak eltűnnek, és csak az 1 kocka marad.
- **Interaktív:** (1) „gondolt szám” csúszka (1–20): a gép számokkal is lefut, a csempe-kép
  mellette – minden értéknél ugyanaz jön ki. (2) Saját gép: a 2–4 műveletet gombokkal
  választod, a gép kiírja a kifejezést, és megmondja, „bűvészgép”-e (az x kiesik-e).
  (3) Mérleg: „mindkét oldalról vegyél el” gombok.
- **Modulok:** **MatTiles – új modul, ennek a leckének a gazdája** (5.2); MatBalance
  (9–10/06-egyenletrendszer) a mérleglépéshez; `mtext.js`.
- **Ne ismételd:** 5–6/11 (szakaszos ábra, visszafelé gondolkodás, mérlegelv bevezetése),
  9–10/06 (tyúk–nyúl, egyenletrendszer), 9–10/05 (nevezetes azonosságok területtel). A mérleg
  itt csak egy lépés.
- **Adatok/számpéldák:** gép: `((x + 3) · 2 − 4) : 2 − x = 1` minden x-re; `3x + 4 = x + 10`
  → `x = 3`. A gép műveletei `### Adatok` alatt (`list` vagy `expr`), a kód ellenőrzi, hogy az
  x kiesik (`MatText.check`).
- **Lektor:** nem kell.

### 07 · `07-mozgasos-feladat` – Mikor éri utol a biciklis a gyalogost? – szöveges feladatok modellel

- **Fejléc:** `témakör: 6. Szöveges feladatok`
- **Tanulási cél:** „matematikából, más tantárgyakból és a mindennapi életből vett egyszerű
  szöveges feladatokat következtetéssel vagy egyenlettel megold” · „Különböző szövegekhez
  megfelelő modell készítése (például szakaszos ábrázolás, visszafelé gondolkodás, táblázat,
  szabadkézi vázlatrajz, betűs kifejezések felírása)” · „Ellenőrzés a szövegbe való
  visszahelyettesítéssel” · „gyakorlati problémák megoldása során előforduló mennyiségeknél
  becslést végez”.
- **Tévhitek:** az átlagsebesség a két sebesség átlaga (oda 60, vissza 40 km/h → 50; valójában
  48); „a gyorsabb rögtön utoléri”; ellenőrzés = az egyenletbe helyettesítés (a **szövegbe**
  kell).
- **Lépésvázlat:** 1) Tippelj: a gyalogos 8:00-kor indul 5 km/h-val, a biciklis 8:30-kor
  15 km/h-val – hánykor éri utol? · 2) Vázlatrajz: az út egy szakasz, rajta a két futó ·
  3) Táblázat: idő → megtett út mindkettőnek · 4) Grafikon: két egyenes, a metszéspont ·
  5) Egyenlet: `5t = 15(t − 0,5)` · 6) Ellenőrzés a szövegben + becslés („kb. negyedóra”) ·
  7) Tévhit: oda-vissza átlagsebesség · 8) Szembe jönnek: ugyanaz a módszer, más modell ·
  9) Összefoglaló.
- **Kulcsvizuál:** felül vízszintes „útszalag”, rajta a két figura; alul az út–idő grafikon,
  amelyen egy függőleges „most” vonal fut a mozgással szinkronban. A metszésnél cinóber pont
  mindkét nézetben egyszerre.
- **Interaktív:** sebesség- és késés-csúszkák (gyalogos 3–7 km/h, biciklis 10–25 km/h, késés
  0–60 perc); lejátszás gomb; az utolérés ideje és helye élőben, ha egyáltalán utoléri (ha a
  késés túl nagy egy rögzített úthosszon – pl. 6 km-es iskolaút –, felirat: „nem éri utol
  az iskoláig”). Oda-vissza: két csúszka (oda, vissza), az átlag a teljes útból / teljes időből.
- **Modulok:** MatPlot (5–6/09-aranyossag), MatFrac (5–6/06-tortek; szakaszos ábra a
  `bar`-ral a 2. lépéshez), `mtext.js`. A futópálya saját kód; a figura helye és a grafikon
  pontja **ugyanabból** az `s(t)` függvényből számolódik.
- **Ne ismételd:** 5–6/11 (szakaszos ábra mint fő vizuál), 9–10/06 (egyenletrendszer).
- **Adatok/számpéldák:** utolérés 8:45-kor, 3,75 km-nél (`5 · 0,75 = 15 · 0,25 = 3,75`);
  oda-vissza 60 és 40 km/h, 120 km út → 2 h + 3 h → 240 / 5 = 48 km/h. Nevek, helyszín
  kitalált.
- **Lektor:** nem kell.

### 08 · `08-grafikon-vaza` – Milyen gyorsan telik meg a váza? – megfeleltetés, grafikon

- **Fejléc:** `témakör: 7. A függvény fogalmának előkészítése`
- **Tanulási cél:** „konkrét halmazok elemei között megfeleltetést hoz létre” · „értéktáblázatok
  adatait grafikusan ábrázolja” · „egyszerű grafikonokat jellemez” · „Egyszerű grafikonok
  jellemzése: növekedés-csökkenés, szélsőérték, tengelyekkel való metszéspont” · „Különböző
  grafikonok közül az egyenes és a fordított arányosság grafikonjának kiválasztása”.
- **Tévhitek:** a grafikon a helyzet „képe” (egy domb alakú grafikon nem dombot jelent;
  a váza alakja nem azonos a görbe alakjával – a keskeny rész **gyorsabb**, meredekebb);
  minden növekvő grafikon egyenes arányosság; a fordított arányosság grafikonja csökkenő
  egyenes.
- **Lépésvázlat:** 1) Megfeleltetés: a szabálygép (ki → be), találd ki a szabályt! ·
  2) Értéktáblázat → pontok · 3) Egyenletes vízsugár, henger alakú váza: egyenes az origón át
  (egyenes arányosság) · 4) Tippelj: milyen grafikont ad a kúpos / gömbös váza? ·
  5) Lejátszás: a görbe meredeksége = a vízszint sebessége · 6) Tévhit: a grafikon nem a váza
  képe · 7) Grafikon jellemzése: nő, csökken (kiöntés), maximum, metszéspont · 8) Fordított
  arányosság: ugyanannyi víz, egyre szélesebb henger → a magasság (vagy: azonos területű
  téglalapok `a · b = 24`) · 9) Összefoglaló: grafikon-párosító.
- **Kulcsvizuál:** bal oldalt a váza keresztmetszete, benne emelkedő vízszint; jobb oldalt a
  magasság–idő grafikon élő rajzolással, a vízszint és a grafikon pontja vízszintes szaggatott
  vonallal összekötve.
- **Interaktív:** vázaválasztó (henger, alul széles, alul keskeny, gömbhas, „homokóra”) és
  saját váza: 4–5 húzható szélesség-fogantyú a profilon; vízsugár-csúszka. Párosító: 4 váza ↔ 4
  grafikon, kattintással.
- **Modulok:** MatPlot (5–6/09-aranyossag); **MatEdeny – új modul, ennek a leckének a gazdája**
  (5.2). Ha a görbéhez kell, a MatFv (9–10/07) **nem** szükséges – a MatPlot görberajzolója
  elég.
- **Ne ismételd:** 5–6/09 (kifli-táblázat, torpedó, „összekössük a pontokat?”), 9–10/07
  (függvénytranszformációk). A fordított arányosság itt egy lépés.
- **Adatok/számpéldák:** henger: `h = Q · t / A` (A az alapterület) – egyenes; a görbe minden
  profilnál `V(h) = ∫ A(y) dy` numerikus inverzéből (lásd MatEdeny); a kirajzolt váza és a
  számolás **ugyanabból a profiltömbből** dolgozzon. `a · b = 24`: (1; 24), (2; 12), (3; 8),
  (4; 6), (6; 4)…
- **Lektor:** nem kell.

### 09 · `09-negyszogek` – Négyzet-e a rombusz? – négyszögek családja, szögek, terület

- **Fejléc:** `témakör: 8. Síkbeli alakzatok`
- **Tanulási cél:** „ismeri a négyszögek tulajdonságait: belső és külső szögek összege, konvex
  és konkáv közti különbség, átló fogalma” · „ismeri a speciális négyszögek legfontosabb
  tulajdonságait, ezek alapján elkészíti a halmazábrájukat” · „meghatározza háromszögek és
  speciális négyszögek kerületét, területét” · „Háromszögek külső szögeinek összege”.
- **Tévhitek:** a négyzet nem téglalap / nem rombusz („mert van neve”); a rombusz egy
  „elfordított négyzet”; a konkáv négyszög szögösszege nem 360°; a deltoid területe = két
  oldal szorzata; a külső szögek összege a csúcsok számával nő.
- **Lépésvázlat:** 1) Tippelj: négyzet-e a rombusz? rombusz-e a négyzet? · 2) Húzd a csúcsot!
  – a négyszög élő tulajdonságlistája (párhuzamos oldalpárok, egyenlő oldalak, derékszögek,
  szimmetriatengelyek, átlók) · 3) A családfa halmazábrán: a pötty élőben vándorol a
  tartományok között · 4) Konvex vagy konkáv: átló kívül · 5) Belső szögösszeg 360° – konkávra
  is · 6) Külső szögek: körbesétálunk, és pontosan egyszer fordulunk körbe (360°) ·
  7) Területek átdarabolással: trapéz → paralelogramma (két példány), deltoid és rombusz
  `e · f / 2` (téglalap fele) · 8) Tévhit: oldal · oldal a rombusznál · 9) Összefoglaló.
- **Kulcsvizuál:** nagy négyszög négy húzható csúccsal; mellette a hét speciális négyszög
  halmazábrája (paralelogramma ⊃ rombusz, téglalap; négyzet a metszetben; trapéz a
  legnagyobb; deltoid ⊃ rombusz; húrtrapéz ⊃ téglalap), egy cinóber pötty mutatja, hol tart
  az éppen húzott négyszög. Külső szögeknél egy „teknős” nyíl körbejár, fordulásai egy közös
  pont körüli színes körcikkekbe gyűlnek, amelyek kiadnak egy teljes kört.
- **Interaktív:** húzható csúcsok rácsra ugrással (40 px) és „ragadás” a speciális helyzetekbe
  (párhuzamos, egyenlő, derékszög – ±tűrés, felirattal); gombok „Csinálj belőle rombuszt / …”.
  Terület: magasság-csúszka a trapéznál, az átdarabolás lejátszása.
- **Modulok:** MatGeo (5–6/14-haromszogek), MatVenn (5–6/01-halmazok; ha a 7 tartományos
  családfa nem fér bele a 2–3 halmazos MatVennbe, a halmazábra **saját** egymásba ágyazott
  lekerekített téglalapokkal készül – ezt jelezd a jelentésben), MatDarab (9–10/01-gyok-ketto;
  átdarabolás), `mtext.js`.
- **Ne ismételd:** 5–6/14 (háromszög szögösszege letépett sarkokkal, négyszög 360°
  felbontással), 5–6/13 (paralelogramma, háromszög területe), 9–10/12 (sokszögek szögösszege,
  parketta). A 360° itt a konkáv esettel és a külső szögekkel új.
- **Adatok/számpéldák:** trapéz a = 10, c = 6, m = 4 → 32; rombusz e = 8, f = 6 → 24, oldal 5
  (3–4–5, utalás a 10-re); a speciális négyszög-definíciók **tankönyvenként eltérnek**
  (trapéz: „legalább egy” párhuzamos oldalpár; deltoid: konvex-e) – a lecke a kerettanterv
  halmazábra-szemléletét követi (a négyzet rombusz is, téglalap is), és a `.md` megjegyzésben
  rögzíti a választott definíciókat.
- **Lektor:** **igen** – a definíciók (trapéz, deltoid, húrtrapéz) és a halmazábra a használt
  tankönyvcsaládhoz igazítandó.

### 10 · `10-pitagorasz-kor` – Hogyan jelöl ki derékszöget egy csomós kötél? – Pitagorasz-tétel és a kör részei

- **Fejléc:** `témakör: 8. Síkbeli alakzatok`
- **Tanulási cél:** „ismeri a Pitagorasz-tételt és alkalmazza számítási feladatokban” · „ismeri
  a kör részeit; különbséget tesz egyenes, félegyenes és szakasz között” · tevékenységek:
  „Derékszög kijelölése csomós kötéllel”, „Pitagoraszi számhármasok keresése” · fogalmak:
  „körvonal, körlap, középpont, sugár, húr, átmérő, szelő, érintő, körcikk”.
- **Tévhitek:** `a + b = c` vagy `c = a + b − 1`; a tétel minden háromszögre igaz; az átfogó
  bármelyik oldal lehet (nem: a derékszöggel szemközti); a húr és a szelő ugyanaz (a húr
  szakasz, a szelő egyenes); az érintő „kicsit belemetsz” a körbe.
- **Lépésvázlat:** 1) Tippelj: 12 egyenlő közű csomó – milyen háromszöget feszíts ki, hogy
  derékszög legyen? · 2) A kötél kifeszítése: 3–4–5 · 3) Négyzetek az oldalakon – egységnégyzetek
  megszámolva: 9 + 16 = 25 (**mérés**, a bizonyítás a 9–10. évfolyamon) · 4) Húzd a csúcsot:
  hegyes / derék / tompa szögnél `a^2 + b^2` <, =, > `c^2` · 5) Számhármasok vadászata ·
  6) Alkalmazás: létra a falnál / tévé képátlója · 7) A kör részei: egyenes közelít a körhöz –
  kívül, érintő, szelő; húr, átmérő · 8) Húr hossza Pitagorasszal (`r = 5`, távolság 3 → húr 8)
  · 9) Összefoglaló.
- **Kulcsvizuál:** egy 12 csomós kötél (pöttyös hurok) három „karóra” feszül; a karók
  húzhatók a csomókra ugrva, és amikor 3–4–5 jön ki, a derékszögjel kigyullad. Az oldalakra
  rajzolt négyzetek egységrácsa megszámolható.
- **Interaktív:** (1) kötél-karók húzása (csomóra ugrik). (2) Háromszög húzható csúccsal,
  élő `a^2 + b^2` és `c^2` két „területoszlopként”. (3) Számhármas-kereső: `a`, `b` csúszka
  (1–30), egész-e a `c`? (4) Kör: egyenes-távolság csúszka (0 … 1,5 r): 2 / 1 / 0 metszéspont,
  élő húrhossz.
- **Modulok:** MatGeo (5–6/14-haromszogek): húzható pont, szögív, derékszögjel, kör;
  `mtext.js` (`a^2`, `√`). A kötél saját kód.
- **Ne ismételd:** 9–10/09 (a tétel bizonyításai átdarabolással) – **nincs átdarabolós
  bizonyítás**; 9–10/11 (Thalész, érintő szerkesztése). 9–10/01 (√2).
- **Adatok/számpéldák:** 3–4–5, 5–12–13, 8–15–17, 7–24–25, 6–8–10 (többszörös). 55 hüvelykes
  tévé: 55 · 2,54 = 139,7 cm átló, 16 : 9 → ≈ 121,8 cm × ≈ 68,5 cm. Létra: 5 m, a fal tövétől
  3 m → 4 m magasra ér. Kör: r = 5, d = 3 → fél húr 4, húr 8.
- **Lektor:** a „egyiptomi kötélfeszítők” története **nem igazolt** hagyomány – ha szerepel,
  csak „a hagyomány szerint” kerettel, `> megjegyzés:`-ben; tényként ne.

### 11 · `11-kozeppontos-tukrozes` – Hogyan nyerhetsz mindig a pohárjátékban? – középpontos tükrözés, nagyítás

- **Fejléc:** `témakör: 9. Transzformációk, szerkesztések`
- **Tanulási cél:** „megszerkeszti alakzatok tengelyes és középpontos tükörképét” ·
  „Középpontos tükrözés ismerete és alkalmazása” · „Középpontosan szimmetrikus alakzatok
  felismerése” · „Szimmetria stratégiával nyerhető játékok, például kerek asztalra poharak
  elhelyezése” · „felismeri a kicsinyítést és a nagyítást hétköznapi helyzetekben”.
- **Tévhitek:** a középpontos tükrözés „két tengelyes tükrözés tetszőleges tengellyel”
  (csak merőleges tengelyekkel – legfeljebb megjegyzés); a középpontos tükörkép „fordított
  körüljárású” (nem: ez 180°-os forgatás, a körüljárás marad); a középpontosan szimmetrikus
  alakzatnak tengelye is van (paralelogramma: nincs); a tükörkép szakasza máshol párhuzamos
  „csak véletlenül”.
- **Lépésvázlat:** 1) Játsszunk! Te kezdesz… a gép mindig nyer · 2) A gép titka: középre tett,
  aztán mindig a tükörhelyre · 3) Középpontos tükrözés: a pont, a középpont és a kép egy
  egyenesen, egyenlő távol · 4) Szerkesztés körzővel és vonalzóval (animált) · 5) Mi marad meg?
  hossz, szög, körüljárás; a szakasz képe párhuzamos · 6) Tévhit: fordított körüljárás? –
  tengelyes vs. középpontos egymás mellett · 7) Középpontosan szimmetrikus alakzatok:
  paralelogramma (átlók felezik egymást), kártyalap, S betű · 8) Nagyítás egy pontból: arány-
  csúszka – a −1-nél a középpontos tükrözés (kitekintés) · 9) Összefoglaló: most te kezdj!
- **Kulcsvizuál:** kerek asztal felülnézetből, rajta a szabad pohárhelyek (180°-ra szimmetrikus
  ponthalmaz, a középpont is hely); a gép lépésénél egy szaggatott vonal fut a diák poharától a
  középponton át a tükörhelyig.
- **Interaktív:** (1) a pohárjáték kattintással (diszkrét, szimmetrikus helyek, kb. 15–25;
  a gép seedből determinisztikus; a 9. lépésben a diák kezd és ő nyerhet). (2) Húzható
  háromszög és középpont, élő tükörkép. (3) Nagyítási arány-csúszka (−2 … 3).
- **Modulok:** MatGeo (5–6/14-haromszogek), MatSzerk (9–10/10-nevezetes-pontok), MatCon
  (5–6/15-tukrozes-szerkesztes; feltétele a MatGeo és a MatSzerk **előtte**), MatTrans
  (9–10/12-egybevagosag-parketta; forgatás/tükrözés időparaméterrel). A játék saját kód.
- **Ne ismételd:** 5–6/15 (tengelyes tükrözés, hajtás, felezőmerőleges), 9–10/12 (két
  tükrözés egymásutánja, parketta), 9–10/13 (hasonlóság, torony magassága). A nagyítás itt
  egy lépés, „felismerés” szinten.
- **Adatok/számpéldák:** a játék szabálya a `.md`-ben (ki kezd, mi a vesztés); a helyek
  geometriája kódban. Nagyítás: arány 2 → kétszeres távolság; −1 → középpontos tükörkép.
- **Lektor:** nem kell.

### 12 · `12-hasab-terfogat` – Hány liter fér a dobozba? – hasáb, gúla, gömb, térfogat

- **Fejléc:** `témakör: 10. Térgeometria`
- **Tanulási cél:** „ismeri a kocka, a téglatest, a hasáb és a gúla következő tulajdonságait:
  határoló lapok típusa, száma, egymáshoz viszonyított helyzete; csúcsok, élek száma;
  lapátló, testátló” · „egyenes hasáb felszínét és térfogatát képlet segítségével kiszámolja;
  a képleteket megalapozó összefüggéseket érti” · „ismeri a gömb tulajdonságait” · (4.)
  „Terület, térfogat, űrtartalom szabványmértékegységeinek ismerete és átváltása”.
- **Tévhitek:** a magasabb doboz több liter (a keskeny, magas vs. lapos, széles); a hasáb
  térfogata `a · b · c` akkor is, ha az alap háromszög; a gúla „hegyes hasáb”, ugyanannyi éle
  van; 1 m³ = 100 liter; a gömbnek „végtelen sok éle” van.
- **Lépésvázlat:** 1) Tippelj: a magas vagy a lapos doboz fér több? · 2) A hasáb: alap ×
  magasság – rétegek egységkockákból · 3) Nem téglalap alap: háromszög- és hatszög-hasáb;
  `V = T_alap · m` · 4) Kártyapakli: elcsúsztatva a térfogat nem változik (kitekintés) ·
  5) Háló és felszín: két alap + palást (kiterített téglalap) · 6) `n` oldalú hasáb és gúla:
  csúcsok, élek, lapok csúszkával · 7) Mértékegységek: `1 dm^3 = 1 l`, `1 m^3 = 1000 l` ·
  8) A gömb: nincs éle, csúcsa; minden pontja egyenlő távol; a Föld szélességi körei ·
  9) Összefoglaló.
- **Kulcsvizuál:** forgatható hasáb, amely egységkocka-rétegekből épül fel; a rétegek száma =
  magasság. Az `n`-csúszkánál a hasáb és a gúla egymás mellett, a számláló-táblázat élőben.
- **Interaktív:** (1) méret-csúszkák (a, b, m) – térfogat literben és dm³-ben, felszín;
  „Töltsd meg” animáció. (2) `n` csúszka 3–10 (hasáb: `2n` csúcs, `3n` él, `n + 2` lap; gúla:
  `n + 1`, `2n`, `n + 1`). (3) Elcsúsztatás-csúszka a paklinál (csak a megjelenés változik,
  a kiírt térfogat nem).
- **Modulok:** Mat3D (5–6/16-testek): vetítés, forgatás, festő-algoritmus, háló hajtogatása,
  egységkockák; `mtext.js`. A gömböt Mat3D-vel vagy 2D árnyalással – ha a Mat3D nem tud
  gömböt, saját 2D rajz (jelentésben jelezd).
- **Ne ismételd:** 5–6/16 (kocka hálói, „melyikből lesz kocka”, 1 l = 1 dm³ mint fő vizuál,
  kétszer akkora kocka) – az 1 dm³ = 1 l itt csak egy lépés, a hangsúly a nem téglatest
  hasábon, az `n`-es általánosításon és az 1 m³-en; 9–10/13 (hasonló testek térfogata).
  A gúla térfogata **nem** tananyag (csak tulajdonságai).
- **Adatok/számpéldák:** 1 m³ = 1000 dm³ = 1000 l; 1 dm³ = 1000 cm³; két *kitalált* doboz:
  10 × 10 × 30 cm = 3 l és 20 × 20 × 10 cm = 4 l (a lapos a nagyobb). Föld-adat (sugár ≈ 6371 km,
  ha szerepel) – forrással.
- **Lektor:** nem kell.

### 13 · `13-diagramok` – Melyik diagram melyik táblázat? – oszlop-, kör-, vonal- és pontdiagram

- **Fejléc:** `témakör: 11. Leíró statisztika`
- **Tanulási cél:** „értelmezi a táblázatok adatait, az adatoknak megfelelő ábrázolási módot
  kiválasztja, és az ábrát elkészíti” · „különböző típusú diagramokat megfeleltet egymásnak” ·
  „megadott szempont szerint adatokat gyűjt ki táblázatból, olvas le … diagramról, majd
  rendszerezés után következtetéseket fogalmaz meg” · „átlagot számol, megállapítja a
  leggyakoribb adatot (módusz), a középső adatot (medián), és ezeket összehasonlítja” ·
  fogalmak: „oszlopdiagram, kördiagram, vonaldiagram, pontdiagram”.
- **Tévhitek:** a kategóriák pontjait vonallal összekötni értelmes (mit jelent a „körte és
  alma közötti” pont?); a kördiagram szeletei nem kell, hogy 100 %-ot adjanak; ha a pontdiagram
  pontjai együtt nőnek, az egyik **okozza** a másikat (cipőméret és olvasási sebesség – mindkettő
  az életkorral nő); a medián a táblázat középső sora (rendezni kell).
- **Lépésvázlat:** 1) Egy táblázat, négy kép – tippelj, melyik illik hozzá! · 2) Oszlop ↔ kör:
  ugyanaz az adat, rész–egész · 3) Párosító: 3 kördiagram, 3 oszlopdiagram · 4) Vonaldiagram:
  időben változó adat (hőmérséklet egy napon) – mit jelent a meredekség? · 5) Tévhit: vonal a
  kategóriák között · 6) Pontdiagram: két adat egy gyerekről (magasság–kartávolság) ·
  7) Tévhit: együtt nő ≠ okozza · 8) Átlag, medián, módusz ugyanazon az adaton – melyik mit
  mond? · 9) Összefoglaló: melyik adathoz melyik diagram?
- **Kulcsvizuál:** az adat-táblázat sorai „repülnek” a diagramba: oszlopokká nőnek, majd az
  oszlopok kördiagram-szeletekké hajlanak (MatChart oszlop ↔ kör morf); a pontdiagramnál
  minden pont egy táblázatsorból villan elő.
- **Interaktív:** (1) diagramtípus-váltó gombok ugyanarra az adatra, a nem illő típusnál
  piros „mit jelentene?” felirat. (2) Párosító kattintással. (3) A pontdiagram egy pontja
  húzható – a „trendet” jelző egyenes nem kell; a medián/átlag/módusz jelzővonalak élőben.
- **Modulok:** MatChart (5–6/17-statisztika: oszlop, kör, vonal, pont, morf, átlag/medián/módusz
  vonal), MatPlot (5–6/09-aranyossag) a pontdiagram tengelyeihez, ha a MatChart pontdiagramja
  kevés.
- **Ne ismételd:** 5–6/17 (hogyan jöttök iskolába, kockatornyok-átlag, kiugró adat), 9–10/14
  (diagramtrükkök, csonka tengely, „kinek hazudik az átlag”).
- **Adatok/számpéldák:** minden adat *kitalált*, „kitalált adat” bélyeggel (osztály 24 fő,
  kedvenc gyümölcs, egy nap hőmérséklete óránként, 12 gyerek magassága és kartávolsága cm-ben).
  A kördiagram szögeit a kód számolja a gyakoriságból (`f / n · 360°`), MatQ-val.
- **Lektor:** nem kell.

### 14 · `14-cinkelt-kocka` – Cinkelt-e a kocka? – gyakoriság, relatív gyakoriság, esély

- **Fejléc:** `témakör: 12. Valószínűség-számítás`
- **Tanulási cél:** „ismeri a gyakoriság és a relatív gyakoriság fogalmát. Ismereteit
  felhasználja a „lehetetlen”, a „biztos” és a „kisebb/nagyobb eséllyel lehetséges”
  kijelentések megfogalmazásánál” · „valószínűségi játékokban érti a lehetséges kimeneteleket,
  játékában stratégiát követ” · tevékenység: „Kocka alakú … doboz egyik lapjára belül
  nehezéket ragasztunk; dobások eredményének megfigyelésével ki kell találni, melyik lapra
  ragasztottunk nehezéket” · „„Nem hiszem” páros játék” (dodekaéder, prím vs. összetett).
- **Tévhitek:** 10 dobásból két 6-os → „cinkelt” (kis mintán a relatív gyakoriság nagyon
  ingadozik); sok dobás után a relatív gyakoriság **pontosan** 1/6 lesz; a gyakoriság és a
  relatív gyakoriság ugyanaz; dodekaéderen a prím az esélyesebb.
- **Lépésvázlat:** 1) Lehetetlen, biztos, esélyesebb – skála; „Nem hiszem!”: dodekaéder, prím
  vagy összetett? · 2) Számoljuk meg: 5 prím, 6 összetett, az 1 egyik sem · 3) Gyakoriság és
  relatív gyakoriság: táblázat · 4) Két kocka, az egyik cinkelt – 10 dobás után tippelj! ·
  5) Tévhit: 10 dobás nem elég – a relatív gyakoriság ugrál · 6) 100, 1000, 10 000 dobás: a
  görbék beállnak · 7) Detektív: melyik lapra került a nehezék? · 8) Stratégia: zsetonok az
  eseménykártyákra · 9) Összefoglaló.
- **Kulcsvizuál:** két kocka egymás mellett, alattuk egy-egy oszlopdiagram a relatív
  gyakoriságokkal és egy vízszintes 1/6-os szaggatott vonal; mellette a „relatív gyakoriság –
  dobásszám” vonal (log-lépték), ahogy a hat görbe beáll.
- **Interaktív:** „Dobj 1 / 10 / 100 / 1000 / 10 000-szer”; „Új kocka” (új seed, más lap a
  cinkelt); tipp-gombok a hat lapra, a megfejtés csak tipp után. Eseménykártyák (páros, 6-os,
  ≥ 5, prím) 10 zsetonnal; a kártyák nyerési aránya a lejátszott dobásokból.
- **Modulok:** MatRand (5–6/18-valoszinuseg: kocka seedből, az n-edik dobás zárt alakban,
  gyakoriságtábla), MatChart (5–6/17-statisztika), MatPlot (5–6/09) a konvergenciagörbéhez
  (log-x a MatPlot `lerpView` konvenciója szerint vagy saját skála). 10 000 dobás **nem**
  képkockánként.
- **Ne ismételd:** 5–6/18 (két kocka összege, a 7 nyer, „jár már az írás?”), 9–10/15
  (Galton-deszka, klasszikus modell). A „folyón átkelés” játék itt **nem** jön (az 5–6/18
  összeg-játéka).
- **Adatok/számpéldák:** cinkelt *modell* (kitalált): a nehezékkel szemközti lap esélye 0,25,
  a többié 0,15 (összeg 1); a „szabályos” 1/6 ≈ 0,167. Dodekaéder 1–12: prím 2, 3, 5, 7, 11
  (5 db), összetett 4, 6, 8, 9, 10, 12 (6 db). A valódi nehezékes kocka viselkedése nem mért
  adat: a panel mondja ki, hogy ez **modell**.
- **Lektor:** nem kell.

---

## 4. Szerkesztői elvek

Az 5–6 és a 9–10 elvei érvényesek (12. fejezet), a 7–8 korosztályhoz igazítva:

1. **Panel ≤ 50 szó lépésenként:** spec `"maxWords": 50` (a 12. fejezet szerint egy
   képletszakasz 1, a `képlet:` sor 3 szó). Cél 35–45 szó. Rövid mondat, tegező, kérdező hang,
   egy `==kiemelés==` lépésenként.
2. **≤ 10 lépés**, cél 8–9; az utolsó összefoglaló. Van **„Tippelj előbb!”** pillanat (a
   tipp gombbal vagy csúszkával rögzül, a felfedés csak utána), és van **tévhit-lépés**, amelyet
   a vásznon ellenpélda cáfol.
3. **Konkrétból általános.** A szabályt a végén betűvel is kimondjuk, ha a tanterv kéri (`n`
   oldalú hasáb, `T_alap · m`, `a · x + b`). A formális bizonyítás nem cél; a „mérés”
   bélyeg jelzi, ha valamit csak mértünk (pl. Pitagorasz 10-es lecke), és a panel megmondja,
   hol tanulják majd a bizonyítást.
4. **Becsületes számok.** Minden kiírt érték a rajzolt geometriából vagy a lefuttatott
   modellből jön, ugyanazzal a konstanssal; törtekkel `MatQ`; „≈” kerekítésnél. Kitalált adat:
   „kitalált adat” bélyeg a vásznon + `<!-- kitalált példa -->`. Valós cég-, bank-, márkanév,
   ár nincs.
5. **Egy gondolat, egy ábra.** Ami épp nem fontos, halványul (α 0,15–0,3).
6. **Történeti anekdota** (Eratoszthenész, egyiptomi kötél, Pitagorasz) csak „a hagyomány
   szerint” kerettel, `> megjegyzés:`-ben.
7. **Jelölés** a 12. fejezet szerint (tizedesvessző, `A(2; −3)`, `]a; b[`, `·`, `:`, valódi
   mínusz). Tankönyvenként eltérő jelölés (szakasz-jel a periódusnál, lnko/lkkt írásmódja:
   `(a; b)` / `[a; b]` vagy „lnko(a; b)”) a `### Feliratok` alatt legyen, hogy a tanár átírhassa.
   Javaslat: „lnko(84; 126)”, „lkkt(12; 18)”.
8. **Jogvédett kép nincs**; minden ábra kóddal rajzolt.

---

## 5. Építőkockák

### 5.1 Átvett modulok – honnan másolod

Minden modul **bájtra azonos** blokkban él a meglévő leckékben (2026-12-02-én ellenőrizve: minden
példány azonos md5). Másold a **forrásleckéből** a teljes blokkot a
`/* ── MODUL: … (Név) · forrás: … ── */` sortól a `/* ── MODUL VÉGE ── */` sorig, a leckéd
`<script>`-jébe, a lecke-specifikus kód elé, **változtatás nélkül**; utána `diff`-fel ellenőrizd.
Az API a blokk elején van – olvasd el. A függőséget (jobb oszlop) **előbb** másold be.

| Modul | Mit tud (röviden) | Forráslecke (másolás innen) | Függ | 7–8 leckék |
|---|---|---|---|---|
| `MatText`, `MatQ` | képletszedés a vásznon, racionális aritmetika | `shared/matek/mtext.js` (`<script src>`) | – | mind |
| MatLine | számegyenes, zoom, intervallum | `leckek/matematika-5-6/08-tizedes-tortek.html` | MatText | 01 |
| MatVenn | 2–3 halmazos ábra, elemek | `leckek/matematika-5-6/01-halmazok.html` | – | 01, 03, 09 |
| MatPlot | koordináta-rendszer, görbe, pont | `leckek/matematika-5-6/09-aranyossag.html` | MatText | 05, 07, 08, 13, 14 |
| MatGeo | síkgeometria, húzható pont, szögív | `leckek/matematika-5-6/14-haromszogek.html` | MatText | 04, 09, 10, 11 |
| MatDarab | átdarabolás kulcskockákkal | `leckek/matematika-9-10/01-gyok-ketto.html` | MatGeo | 09 |
| MatSzerk | szerkesztő-motor (függőségi gráf) | `leckek/matematika-9-10/10-nevezetes-pontok.html` | MatGeo | 11 |
| MatCon | körző–vonalzó-animáció, receptek | `leckek/matematika-5-6/15-tukrozes-szerkesztes.html` | MatGeo, MatSzerk | 11 |
| MatTrans | transzformációk időparaméterrel | `leckek/matematika-9-10/12-egybevagosag-parketta.html` | MatGeo | 11 |
| MatFrac | törtmodellek, 100-as tábla, szakaszos ábra | `leckek/matematika-5-6/06-tortek.html` | MatText, MatQ | 05, 07 |
| MatExpr | kifejezésfa (ha kell) | `leckek/matematika-5-6/04-muveleti-sorrend.html` | MatText, MatQ | (06 opcionális) |
| Mat3D | testek, háló, egységkockák | `leckek/matematika-5-6/16-testek.html` | – | 12 |
| MatChart | oszlop, kör, vonal, pont, morf | `leckek/matematika-5-6/17-statisztika.html` | MatQ | 05, 13, 14 |
| MatRand | véletlen kísérlet seedből | `leckek/matematika-5-6/18-valoszinuseg.html` | – | 14 |
| MatBalance | kétkarú mérleg | `leckek/matematika-9-10/06-egyenletrendszer.html` | MatText | 06 |
| MatGraf | fa- és körgráf | `leckek/matematika-9-10/03-fa-diagram.html` | (MatRand: csak hivatkozás a fejlécben) | 02 |
| MatLogic | igazságtábla, logikai jelvény | `leckek/matematika-9-10/02-halmazok-logika.html` | MatText, MatVenn | (02 opcionális) |

Ha egy modul nem tud valamit, **ne módosítsd** a blokkot: írd meg a hiányzó részt a leckéd
saját kódjában (a modul API-jára építve), és a jelentésben jelezd (modul, függvény, mi kellene).
Ha mégis bővíteni kell, csak visszafelé kompatibilisen, a fejlécben jelezve (16. fejezet).

### 5.2 Új modulok (legfeljebb kettő, gazdaleckével)

| Modul | Mit tud | Gazdalecke | Későbbi átvevők (nem ebben a körben) |
|---|---|---|---|
| **MatTiles** · algebrai csempék | x-rúd (változó hossz, rejtett érték), egységkocka, (opcionális) x²-lap; csempekészlet ↔ kifejezés (`{x: 2, c: 6}` ↔ `2x + 6`); sorokba rendezés (szorzás, kiemelés), egynemű tagok csoportosítása, ellentétes párok (+/−) kioltása, átrendezés zárt képletű áttűnéssel (`prog` 0→1); a kirajzolt csempék száma = a kifejezés együtthatói (önellenőrzés) | **06-gondoltam-egy-szamot** | 04 (négyzetrács), 9–10/05, 11–12 polinomok |
| **MatEdeny** · edény-töltés | forgástest-profil (`[[y, r], …]` töréspontok vagy húzható fogantyúk) → keresztmetszet `A(y)`, `V(h)` numerikus integrállal, `h(V)` inverz felezéssel; egyenletes befolyásnál `h(t)`; edény és vízszint rajza; a görbe a MatPlot-ra rajzolható mintavételezett pontsorként | **08-grafikon-vaza** | 12 (űrtartalom), fizika (közlekedőedény, nyomás) |

Mindkettő a 16. fejezet szerinti blokkban, saját névtérrel, API-leírással a blokk elején,
lecke-specifikus hivatkozás nélkül:
`/* ── MODUL: Algebrai csempék (MatTiles) · forrás: matematika-7-8/06-gondoltam-egy-szamot, <dátum> ── */`.
Mivel minden lecke párhuzamosan készül, **más 7–8 lecke ezeket most nem veszi át**; a 04 és a
12 saját, kis kóddal oldja meg, amire szüksége van.

Leckén belüli, nem általánosított elemek: maradékóra (01), asztalforgatás (02), fogaskerék
(03), csempe-rács (04), futópálya (07), csomós kötél (10), pohárjáték (11), lapcsúsztatás
(12).

### 5.3 Gyártás

Mind a 14 lecke egyszerre. Szabályok (16. fejezet): az ügynök csak a saját
`leckek/matematika-7-8/NN-slug.{md,html,content.js}` fájljait írja; build csak a saját leckére
(`python3 tools/build_lesson.py leckek/matematika-7-8/NN-slug.md`), QA a saját mappájába;
`build_index.py`-t nem futtat, `shared/`, `tools/` nem módosul. Új build/QA-igény a jelentésbe.

---

## 6. Build-igények

Új build-funkció **nem kell**: a 12. fejezet jelölése (képletszakasz, kitevő, gyök, tört,
`frac`, `list`, `expr`, `point`, `"int": true`) és a spec `"math": true`, `"maxWords": 50`
mindent lefed. Megfigyelendő (jelentésbe, ha előjön):

- a periódusjel (pont a jegy fölött) a panelen nem szedhető – a 01 zárójeles alakot használ
  (`0,(142857)`), a vásznon felülvonást rajzolhat;
- `lnko(84; 126)` – a pontosvesszős pár ne ütközzön a `point` adattípussal (felirat, nem adat);
- százalékpont/százalék egymás mellett (05) – a szóköz a `%` előtt kötelező.

---

## 7. Lefedettség

| Témakör (óra) | Lecke | Fontos, **nem lefedett** rész |
|---|---|---|
| 1. Halmazok, számhalmazok (12) | 01 | halmazba rendezés több szempont szerint és részhalmazok felsorolása (5–6/01, 9–10/02 lefedi a szemléletet); logikai szita |
| 2. Logika, kombinatorika, gráfok (18) | 02 | stratégiai/logikai játékok (NIM, Einstein-fejtörő) – tanórai; ábrák színezése; kiválasztás sorrenddel/nélkül (9–10/03 viszi) |
| 3. Számelmélet, hatvány, gyök (18) | 03, 04 | – (a Pitagorasz-tétel a 10-ben) |
| 4. Arányosság, százalék (22) | 05, (08: fordított arányosság), (12: térfogat-mértékegységek) | áremelés/leárazás láncolata (5–6/10); megtakarítás/hitel csak az egyszerű kamatig; levegő összetétele, páratartalom; **idő- és tömeg-mértékegységek átváltása** |
| 5. Szöveges feladatok előkészítése (16) | 06 | helyettesítési érték gyakorlása; kifejezés ↔ szöveg párosítás („dominó”) csak egy lépésben |
| 6. Szöveges feladatok (22) | 07 | **pénzügyi tudatosság** (bér, adó, háztartási költségvetés) – csak a 05 érinti; közös munka, keverés (a 05-ben) |
| 7. A függvény fogalmának előkészítése (12) | 08 | valódi adatsorok grafikonjai (reklám, bank) |
| 8. Síkbeli alakzatok (20) | 09, 10 | háromszög-területek gyakorlása; körcikk csak megnevezve |
| 9. Transzformációk, szerkesztések (20) | 11 | **több feltételnek megfelelő szerkesztés diszkusszióval**; a dinamikus geometriai szoftver használata (tanórai) |
| 10. Térgeometria (20) | 12 | testek építése nézetekből/alaprajzból (5–6/16); lapátló, testátló csak említve; gömbi geometria (narancs) |
| 11. Leíró statisztika (12) | 13 | saját adatgyűjtés (projekt) |
| 12. Valószínűség-számítás (12) | 14 | szerencsekerék, golyók zsákban; 21-ezés |

**Tartalék-jelöltek:** (1) `szerkesztes-diszkusszio` – „hány háromszög felel meg?” húzható
adatokkal (9.; MatSzerk, MatCon); (2) `haztartasi-koltsegvetes` – bevétel–kiadás, bruttó–nettó
egyszerűsített modellel (6.; MatChart; lektor kell az adószabályok miatt); (3) `mertekegysegek`
– idő, tömeg, hosszúság egy „helyiérték-csúszkán” (4.; MatLine).

**Meglévő anyagok** (saját ismeret, nincs ellenőrizve): GeoGebra (négyszögek, középpontos
tükrözés), PhET (*Plinko Probability*, *Area Model Algebra*, *Equality Explorer*), az NKP 7–8.
osztályos digitális matematikatankönyvei; a „váza-töltés” grafikonfeladat a matematikadidaktika
ismert klasszikusa (Shell Centre) – a mi változatunk saját, kódból rajzolt.
