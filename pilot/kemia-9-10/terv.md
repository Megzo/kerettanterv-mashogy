# Pilot: Kémia 9–10. (gimnázium) – a leckesor terve

Forrás: [`kerettanterv/kemia/9-10.md`](../../kerettanterv/kemia/9-10.md) (NAT 2020, 4 évfolyamos
gimnázium, 7 témakör, 102 óra). Az idézetek szó szerint onnan valók; a forrás `<sub>`/`<sup>`
jelölését (CO<sub>2</sub>, dm<sup>3</sup>) itt Unicode-dal írjuk (CO₂, dm³). Összevetésre: a hatosztályos
változat ([`9-10-hatosztalyos.md`](../../kerettanterv/kemia/9-10-hatosztalyos.md)) 8 témakörre bontja
ugyanazt az anyagot (a nemfémek és a fémek külön témakör, az 1. témakör 8 óra); a tanulási eredmények
lényegében azonosak, ezért a leckék mindkét iskolatípusban használhatók, csak a fejléc témakörszáma
más. A lecke-formátum: [`leckek/SZERZODES.md`](../../leckek/SZERZODES.md) – az 1–10., a 13., a 16. és a
**24.** (Kémia 9–10.) fejezet.

> A felhasználó a terv írásakor nem volt elérhető. A döntéseket indoklással rögzítjük
> (**Döntés:** jelölés), hogy átnézéskor egyenként felülbírálhatók legyenek. A számpéldák
> Pythonnal ellenőrizve: **2026-12-03** (a forrásmegjelölt tényszámokat nem számoltuk újra, csak a
> belőlük levezetett értékeket).

> **Kapcsolat a meglévő sorozatokkal.** A Kémia 7–8. (14 lecke, `leckek/kemia-7-8/`), a Fizika 7–8.
> és 9–10. sorozat elkészült. A kulcsvizuál **nem ismétlődhet**: minden brief „Ne ismételd” sora
> megmondja, mit kell elkerülni. A 9–10. ott kezd, ahol a 7–8. abbahagyta: a jelenséget most
> **számolva** is megmutatjuk (mol, koncentráció, pH, reakcióhő, elektródpotenciál, egyensúly), és a
> szerves kémiában a szerkezetből jósolunk tulajdonságot.

## 1. Bevezető

A pilot **16 leckéje** a 7 témakör mindegyikét lefedi. A formátum a megszokott: 6–9 lépés,
1920×1080-as színpad, bal oldalt animáció vagy szimuláció, jobb oldalt magyarázó panel, világos,
papírszerű háttér, kivetítésre.

**Célcsoport: 15–16 éves gimnazisták.** A kerettanterv bevezetője szerint ebben a korban „a tanulók
többsége már képes az elvont fogalmak befogadására, és igényli a logikus gondolkodást”, a humán
érdeklődésűeket viszont „csak úgy lehet” megnyerni, „ha folyamatosan a mindennapi életből vett
példákkal … szembesítjük őket”. Ezért:

1. **Hétköznapi rejtélyből modell.** Minden lecke egy megfogható, meglepő helyzettel indul
   (pezsgő szóda, hűtőtasak, megfeketedett ezüstkanál, érő banán, megecetesedő bor), és a végén
   kimondja a kémiai törvényt egyenlettel vagy képlettel is.
2. **Kvantitatív lépés minden leckében.** Legalább egy számolás, amelyet a vászon élőben végez
   el, csúszkával (m → n → N; c → pH; ΔH lépcsői; E° különbsége). A kiírt szám mindig a
   lefuttatott modellből jön, ugyanazzal a konstanssal, amelyet a `### Adatok` ad.
3. **A három szint (makro – részecske – jel) a 7–8.-ból öröklődik** (lásd `pilot/kemia-7-8/terv.md`
   5. fejezet), de a jelszint súlya nő: a tanterv most már kéri, hogy a tanuló „a kémiai reakciókat
   szimbólumokkal írja le”.
4. **„Tippelj előbb!”** pillanat és **tévhit-lépés** minden leckében; a tévhitet a szimuláció vagy a
   számolás cáfolja, nem csak a panel mondja ki.

**Hol ad egy animáció többet a tankönyvnél?** (a) térbeli szerkezet, amelyet forgatni kell
(molekulaalak, izomerek, keményítő és cellulóz); (b) dinamikus folyamat, amely „nyugalomnak
látszik” (egyensúly: oda és vissza egyszerre zajlik); (c) láthatatlan elektronforgalom (redoxi,
galvánelem, elektrolízis); (d) nagyságrendek (6 · 10²³, egy oxóniumion 550 millió vízmolekulára);
(e) energialépcsők (Hess-tétel).

**Kiválasztási elv.**

1. **Arányosság:** 102 óra / 16 lecke ≈ 6,4 óra leckénként. Elsődleges hozzárendelés: 1. témakör
   (14 óra) 3 lecke · 2. (20 óra) 4 · 3. (25 óra) 4 · 4. (9 óra) 1 · 5. (17 óra) 2 · 6. (12 óra) 1 ·
   7. (5 óra) 1. A 2., 5. és 6. témakör ezen felül másodlagosan is szerepel (pl. az elektrolízis a
   14-ben, a műtrágya a 13-ban, a műanyag a 09-ben, az üzemanyag a 08-ban).
   **Döntés:** az 1. témakör arányán felül 3 leckét kap (a mol, a molekulaalak és a másodrendű kötés
   minden későbbi lecke alapja), a 6. témakör eggyel kevesebbet – az óráinak nagy része
   címkeolvasás, vita és prezentáció, amihez nem kell animáció.
2. **Ahol a tanterv maga kér szimulációt vagy animációt:** „Animációk és szimulációk keresése … a
   kémiai egyensúlyok és a Le Châtelier-féle legkisebb kényszer elvének demonstrálására” (05),
   „Animáció keresése vagy készítése a hidrátburok kialakulásának bemutatására” (04), „Animáció
   keresése az ionvándorlás szemléltetésére” (07, 14), „Animáció készítése a gázok, folyadékok és
   szilárd anyagok szerkezetének és mozgásformáinak szemléltetésére” (03), „Az alumíniumgyártást
   bemutató animáció keresése” (14).
3. **Ne ismételjük a 7–8.-at.** A héjmodell, a periódusos rendszer, a molekulák Lewis-képe, az
   ionrács, a tűzháromszög, a lilakáposzta, a titrálási görbe, a kőolaj-lepárlás, a szappan és a
   vízkő kész. Ahol a 9–10. tanterv ugyanazt kéri (pl. „ismeri a fémrács szerkezetét”), a lecke
   `> megjegyzés:`-ben hivatkozik a 7–8. leckére, és nem csinál új kulcsvizuált.
4. **Kevés új modul.** A 7–8. sorozat 14 közös modult épített (`KemMol`, `KemTx`, `KemRx`, `KemLab`
   …). Ez a sorozat **3 új modult** (`KemOrg`, `KemEq`, `KemCell`) és **2 visszafelé kompatibilis
   bővítést** (`KemTx` v1.2, `KemMol` v1.2) tervez, mindegyiket pontosan egy gazdaleckében (4. fejezet).

**Mit hagyunk ki?** A kiselőadás-, poszter-, vita- és projekttémákat (tanórai tevékenység), a
tudománytörténeti anyaggyűjtést, a laboratóriumi kísérletek kivitelezését (a leckék csak megmutatják
és értelmezik), valamint az élvezeti szerek, drogok és doppingszerek témáját (a 7–8. sorozat
indoklásával: prevenciós kérdés, tanórai beszélgetésre hagyjuk). A teljes lefedettség: 7. fejezet.

A leckék sorszáma a kerettanterv sorrendjét követi; a **gyártási sorrend** ettől eltér (4.4).
A *(frissítendő)* jelzésű adat évről évre változik, az *(ellenőrizendő)* jelzésűhöz a gyártó
ügynöknek forrást kell keresnie, és a `.md` `<!-- -->` megjegyzésébe írnia. A *(kitalált példa)*
jelzésű szám „kitalált adat” bélyeget kap a vásznon.

## 2. A leckék

| # | slug | fő kérdés – téma („wow”) | témakör | modulok | nehézség |
|---|---|---|---|---|---|
| 01 | `01-mol` | Hány molekula van egy korty vízben? – anyagmennyiség, mól, moláris tömeg, izotópok, Avogadro-törvény (a légzsák gáza) | 1 (+2) | KemTx, KemMol, KemLab, BioPlot | 2 |
| 02 | `02-molekulaalak` | Miért hajlott a vízmolekula, és miért egyenes a szén-dioxid? – elektronegativitás, kötéspolaritás, molekulaalak, polaritás | 1 | **KemMol v1.2 gazda**, KemTx | 3 |
| 03 | `03-masodrendu-kotesek` | Miért forr a víz 100 °C-on, ha a nehezebb kén-hidrogén már −60 °C-on gáz? – másodrendű kötések, forráspont, oldhatóság | 1 | KemMol v1.2, Reszecske, BioPlot | 2 |
| 04 | `04-termokemia` | Miért hűl le magától a hűtőtasak, és miért melegít a kézmelegítő? – reakcióhő, termokémiai egyenlet, Hess-tétel, oldáshő | 2 (+1) | KemTx v1.2, KemRx (diagram), KemRacs, BioPlot | 2 |
| 05 | `05-egyensuly` | Miért pezseg fel a szóda, ha kinyitod – és miért jobban a meleg? – dinamikus egyensúly, Le Châtelier-elv | 2 | **KemEq gazda**, **KemTx v1.2 gazda**, KemLab, BioPlot | 3 |
| 06 | `06-sav-bazis` | Miért enyhíti a szódabikarbóna a gyomorégést? – Brønsted-elmélet, autoprotolízis, pH és koncentráció, erős és gyenge sav | 2 (+1) | KemTx v1.2, KemMol v1.2, KemPH, KemLab | 2 |
| 07 | `07-redoxi-galvanelem` | Hogyan lesz újra fényes a megfeketedett ezüstkanál – és honnan jön a citromelem árama? – redoxireakció, oxidációs szám, redukáló sor, Daniell-elem | 2 (+5) | **KemCell gazda**, KemTx v1.2, KemAtom | 3 |
| 08 | `08-izomeria` | Hányféle C₈H₁₈ létezik, és melyikből lesz jó benzin? – alkánok, homológ sor, izoméria, szerkezeti képlet és vonalábra | 3 (+6) | **KemOrg gazda**, KemMol, KemTx, BioPlot | 3 |
| 09 | `09-eten-polimer` | Mi a közös az érő banánban és a nejlonzacskóban? – etén, kettős kötés, addíció, polimerizáció, benzol | 3 (+6) | KemOrg, KemMol, KemTx | 2 |
| 10 | `10-alkohol-ecet` | Miért lesz ecet a nyitva felejtett borból? – alkoholok, oxidációs lánc: alkohol → aldehid → karbonsav, keton, éter | 3 | KemOrg, KemMol v1.2, KemTx, KemGHS | 2 |
| 11 | `11-eszter-amin` | Mitől gyümölcsillatú a cukorka – és miért teszünk citromot a halra? – karbonsavak, észterek, aminok, amidok | 3 (+4) | KemOrg, KemEq, KemTx v1.2 | 2 |
| 12 | `12-szenhidratok` | Ugyanaz a szőlőcukor: miért ehető a kenyér, és miért nem a fa? – szénhidrátok, kondenzáció, hidrolízis | 4 | KemOrg, KemMol, KemTx | 3 |
| 13 | `13-ammonia` | Hogyan lesz a levegőből kenyér? – nitrogén, ammónia, Haber–Bosch-eljárás, műtrágya | 5 (+2, 6) | KemEq, KemTx v1.2, KemMol, BioPlot, KemGHS | 2 |
| 14 | `14-aluminium` | Miért volt kincs az alumínium, ha ez a földkéreg leggyakoribb féme? – redukáló sor, fémek előállítása, elektrolízis | 5 (+2, 6) | KemCell, KemTx v1.2, KemRacs, KemGHS | 2 |
| 15 | `15-mesz` | Hogyan lesz a mészkőből mész, majd újra kő? – égetett és oltott mész, habarcs, beton, cseppkő | 6 (+5) | KemTx v1.2, KemEq, KemLab, KemGHS | 2 |
| 16 | `16-ozonlyuk` | Hogyan bont el egyetlen klóratom százezer ózonmolekulát? – freonok, katalitikus ciklus, montreali jegyzőkönyv, zöld kémia | 7 (+3, 5) | KemOrg, KemMol, KemTx, BioPlot | 2 |

Nehézség = gyártási nehézség (1 = kevés elem; 2 = egy közepes szimuláció; 3 = új modul vagy kényes
pontosság). Vastagon: ott épül a modul (4. fejezet).

Témakörönként (elsődleges): 1 → 01, 02, 03 · 2 → 04, 05, 06, 07 · 3 → 08, 09, 10, 11 · 4 → 12 ·
5 → 13, 14 · 6 → 15 · 7 → 16.

Lektort kér (`"review"` a spec-ben, 24. fejezet): **06** (egészségügyi állítás: gyomorégés,
szódabikarbóna), **10** (metanol-mérgezés), **14** (ha az ajkai vörösiszap-katasztrófa megjegyzése
bekerül) – a brief „Lektor” sora szerint.

---

## 3. Briefek

Minden brief: **Fejléc** · **Tanulási cél** (a kerettanterv sorai szó szerint) · **Tévhitek** ·
**Kulcsvizuál** · **Lépésvázlat** (6–9 lépés, az utolsó összefoglaló) · **Tippelj előbb!** ·
**Interaktív** · **Adatok** (a `### Adatok` rétegbe; ezek vezérlik az animációt) · **Modulok** ·
**Ne ismételd** · **Buktatók** · **Lektor**. A „7–8/NN” a `leckek/kemia-7-8/` leckéire, a
„fiz 7–8/NN”, „fiz 9–10/NN” a fizikaleckékre hivatkozik.

Fejléc minden leckében (a témakör címe szó szerint a kerettantervből):
`tantárgy: Kémia · évfolyam: 9–10. · témakör: N. <témakör címe>`.

### 01 · `01-mol` – Hány molekula van egy korty vízben?

- **Fejléc:** `témakör: 1. Az anyagok szerkezete és tulajdonságai`
- **Tanulási cél:** „ismeri az anyagmennyiség és a mól fogalmát, érti bevezetésük szükségességét, és
  egyszerű számításokat végez m, n és M segítségével” · „ismeri az atom felépítését, az elemi
  részecskéket, valamint azok jellemzőit, ismeri az izotópok legfontosabb tulajdonságait” · „ismeri
  Avogadro gáztörvényét, és egyszerű számításokat végez gázok térfogatával standard körülmények között”
  · tevékenység: „egy korty vagy egy csepp vízben lévő vízmolekulák hozzávetőleges számának kiszámítása”
  · „„Avogadro-kocka” készítése kartonból 1 mól gáz térfogatának szemléltetésére” · (2.) „Egyszerű,
  életszerű, a gyakorlati szempontból is releváns sztöchiometriai feladatok megoldása a
  reakcióegyenlet alapján”.
- **Tévhitek:** a mól tömegegység („1 mól = 1 gramm”); 1 mól vas és 1 mól víz ugyanannyit nyom; a
  relatív atomtömeg egész szám kell legyen (a 35,45 „mérési hiba”); a nagyobb molekulájú gáz
  ugyanakkora nyomáson nagyobb térfogatot foglal el; az Avogadro-szám „csak egy nagy szám”, el
  sem képzelhető.
- **Kulcsvizuál:** egy **„darabszámláló mérleg”**: a serpenyőkre 1-1 mólnyi anyag kerül (18 g víz,
  58,44 g só, 342,3 g répacukor, 55,85 g vas, 256,5 g kén) – a tömegük és a térfogatuk nagyon más, a
  mérleg fölötti számláló mindegyiknél ugyanazt mutatja: 6,022 · 10²³. Egy nagyító (KemLab.lens)
  közben a részecskéket mutatja. Később egy 29 cm élű „Avogadro-kocka” (24,5 dm³), amelybe
  felváltva hélium, nitrogén, szén-dioxid kerül: a kocka mérete nem változik, a mérleg igen.
- **Lépésvázlat:** 1) Tippelj: hány molekula van egy korty (20 g) vízben? (csúszka 10³…10³⁰,
  logaritmikus) · 2) A nagyságrend: ha minden molekula 1 mm-es homokszem lenne, a Föld egész
  felszínét kb. 1,3 m vastagon borítaná · 3) Darabszám helyett mól: a „tucat” mintájára egy
  csomagméret, `N_A` = 6,022 · 10²³ 1/mol (Avogadro-szám) · 4) Moláris tömeg: a mérleg, `n = m/M`;
  miért más a tömeg, ha ugyanannyi a részecske (képlet: sor) · 5) Miért 35,45 a klór relatív
  atomtömege? – izotópok: ³⁵Cl és ³⁷Cl súlyozott átlaga · 6) Gázok: Avogadro-törvény – azonos
  nyomáson és hőmérsékleten 1 mól bármely gáz 24,5 dm³ (a kocka) · 7) Alkalmazás: mennyi anyag kell
  egy 60 dm³-es légzsákhoz? (2 NaN₃ → 2 Na + 3 N₂; `n(N₂)` → `n(NaN₃)` → `m`) · 8) Összefoglaló:
  m ⇄ n ⇄ N és V (gáznál).
- **Tippelj előbb!:** az 1. lépés csúszkája (a tipp rögzül, a felfedés gombra), a 2. lépésben a
  homokszem-hasonlat „Mekkora kupac lenne?” (Gellért-hegy / Magyarország / a Föld – kártyák).
- **Interaktív:** tömeg-csúszka (anyagválasztóval: víz, só, cukor, vas, kén) → élő `n` és `N`;
  izotóparány-csúszka (⁷⁵⁄₂₅ körül) → a relatív atomtömeg élőben; a kockában gázválasztó (He, N₂, CO₂,
  bután) → tömeg és sűrűség; légzsák-térfogat csúszka (30–150 dm³) → a szükséges tömeg.
- **Adatok** (ellenőrizve 2026-12-03): `N_A` = 6,022 140 76 · 10²³ 1/mol (SI-definíció, 2019) ·
  M(H₂O) = 18,02 g/mol · 20 g víz → 6,69 · 10²³ molekula · 1 mm³/molekula → 6,69 · 10¹⁴ m³ ≈
  669 000 km³ → a Föld 510,1 millió km²-es felszínén ≈ 1,31 m vastag réteg · M: NaCl 58,44 · szacharóz
  342,30 · S₈ 256,48 · Fe 55,85 · NaN₃ 65,01 · CO₂ 44,01 g/mol · kockacukor 4 g *(kitalált példa)* →
  0,0117 mol, 7,04 · 10²¹ molekula · vascsipesz 10 g *(kitalált példa)* → 0,179 mol, 1,08 · 10²³ atom ·
  klór: ³⁵Cl 34,968 85 (75,76 %), ³⁷Cl 36,965 90 (24,24 %) → 35,453 (IUPAC/CIAAW) · moláris térfogat
  25 °C, 101,325 kPa: 24,465 dm³/mol ≈ 24,5 (kocka éle 29,0 cm); 0 °C-on 22,41 · sűrűség 25 °C-on:
  He 0,164 · levegő 1,184 · CO₂ 1,799 g/dm³ · légzsák 60 dm³ *(≈, ellenőrizendő: vezetőoldali légzsák
  jellemző térfogata)* → n(N₂) = 2,45 mol → n(NaN₃) = 1,63 mol → 106 g · felfúvódás ≈ 30 ms
  *(ellenőrizendő)*. Relatív atomtömegek: a közös `KEM_ELEMEK` táblából (IUPAC).
- **Modulok:** KemTx (képletek, egyenlet), KemMol (vízmolekula a nagyítóban), KemLab (mérleg helyett
  saját rajz + lens), BioPlot (logaritmikus „nagyságrend-tengely” a tipphez). Új modul nincs.
- **Ne ismételd:** 7–8/05 (zoom a sókristálytól az atomig, „milyen kicsi az atom” léptékcsík) – itt
  nem méret, hanem **darabszám**; 7–8/01 (fecskendő, gázrészecskék). fiz 9–10/05 (gáz részecskékkel,
  hőmérséklet) – a gáztörvény itt csak az Avogadro-törvény, nyomás–hőmérséklet nélkül.
- **Buktatók:** **mól** a mennyiség neve a szövegben („1 mól víz”), **mol** a mértékegység jele
  („2,5 mol”) – AkH. A légzsák: a valódi gázfejlesztő többlépéses (a keletkező nátriumot más
  anyagok kötik meg), a gáz forró; a lecke „modell” bélyeggel a 25 °C-os, első lépéses számolást
  mutatja, és kimondja, hogy a nátrium-azid mérgező, a mai légzsákok többsége más gázfejlesztőt
  használ *(ellenőrizendő)*. Nincs robbanás-animáció, a felfúvódás sematikus. A „standard
  körülmény” a hazai tankönyvi konvenció (25 °C, 101,325 kPa → 24,5 dm³/mol); az IUPAC standard
  nyomása 100 kPa (→ 24,79 dm³/mol) – `> megjegyzés:`.
- **Lektor:** nem kell.

### 02 · `02-molekulaalak` – Miért hajlott a vízmolekula, és miért egyenes a szén-dioxid?

- **Fejléc:** `témakör: 1. Az anyagok szerkezete és tulajdonságai`
- **Tanulási cél:** „ismeri a molekulaképződés szabályait, ismeri az elektronegativitás fogalmát, és
  érti a kötéspolaritás lényegét, a kovalens kötést jellemzi száma és polaritása szerint, megalkotja
  egyszerű molekulák szerkezeti képletét, ismeri a legalapvetőbb molekulaalakokat (lineáris,
  síkháromszög, tetraéder, piramis, V-alak), valamint ezek meghatározó szerepét a molekulák
  polaritása szempontjából” · tevékenység: „Egyszerű molekulák felismerése a modelljük alapján, a
  molekula alakjának és polaritásának meghatározása”.
- **Tévhitek:** a molekula olyan lapos, mint a füzetbeli rajza (a CH₄ „kereszt” 90°-kal); a
  vízmolekula azért hajlott, mert „a két H taszítja egymást”; ha egy molekulában poláris kötés van,
  a molekula is poláris (CO₂, CCl₄!); a nem kötő elektronpár „nem számít” az alakban.
- **Kulcsvizuál:** **léggömbmodell 3D-ben**: a központi atomhoz kötött 2, 3, 4 „lufi” (elektronpár-
  domén) magától a legtávolabbi elrendeződésbe áll – egyenes, síkháromszög, tetraéder. Utána a lufik
  egy része atomot kap, a többi nem kötő pár marad: a tetraéderből piramis (NH₃) és V-alak (H₂O)
  lesz. A kötések színe az elektronegativitás-különbség szerint tintából cinóberbe vált, a
  molekulán δ+ / δ− jelek, és egy **eredő** nyíl mutatja, poláris-e az egész (CO₂-nél a két nyíl
  kioltja egymást).
- **Lépésvázlat:** 1) Tippelj: poláris-e a CO₂, ha mindkét kötése poláris? · 2) Elektronegativitás:
  ki húzza jobban a közös párt? – a periódusos rendszerben jobbra és felfelé nő · 3) Kötéspolaritás:
  apoláris (H–H, Cl–Cl), poláris (H–Cl), és a határ felé: ionos (Na–Cl) · 4) A lufik: miért 109,5° a
  metán szöge? · 5) Nem kötő pár is lufi: NH₃ piramis (≈ 107°), H₂O V-alak (104,5°) · 6) Két és
  három domén: CO₂ lineáris (kettős kötés = egy domén), BF₃ síkháromszög · 7) Molekulapolaritás =
  a kötésdipólusok összege – CO₂ és CCl₄ apoláris, H₂O, NH₃, CHCl₃ poláris · 8) Összefoglaló:
  a kötés + az alak együtt dönt.
- **Tippelj előbb!:** az 1. lépés (igen / nem gomb), a 7. lépésben a 6 molekula polaritása kártyákon,
  mielőtt az eredő nyíl megjelenik.
- **Interaktív:** molekulaválasztó (CH₄, NH₃, H₂O, CO₂, BF₃, HCl, CCl₄, CHCl₃) – **húzással
  forgatható** 3D-modell (pálcika ↔ kalotta csúszka); „Lufi / atom” kapcsoló doménenként (a diák
  maga cserél egy kötő párt nem kötőre, és nézi az alakváltást); EN-különbség kijelző két kiválasztott
  atomra.
- **Adatok:** elektronegativitás (Pauling-skála, **iskolai, egytizedes** értékek – **Döntés**, a
  magyar tankönyvekhez igazítva; a pontosabb CRC-érték a megjegyzésben): H 2,1 · C 2,5 · N 3,0 ·
  O 3,5 · F 4,0 · Cl 3,0 · S 2,5 · B 2,0 · Na 0,9 *(ellenőrizendő a használt tankönyvvel)* ·
  kötésszög: CH₄ 109,5° · NH₃ 106,7° · H₂O 104,5° · BF₃ 120° · CO₂ 180° (NIST CCCBDB) · dipólusmomentum
  (D, CRC): H₂O 1,85 · NH₃ 1,47 · HCl 1,11 · CHCl₃ 1,04 · CO₂, CH₄, CCl₄, BF₃ 0.
- **Modulok:** **KemMol v1.2 – itt születik** (4.3): új sablonok, δ-jelek, kötésdipólus és eredő,
  EN-színezés, nem kötő pár 3D-lebenyként, `KemMol.vsepr`. KemTx (képletek).
- **Ne ismételd:** 7–8/06 (Lewis-kép, közös elektronpár kialakulása, H₂O/CH₄/CO₂ kötésszög egy lépésben
  „A molekula térben”) – itt a Lewis-kép csak kiindulópont, a súly a **domének taszításán** és a
  **polaritáson** van; a 7–8/06 molekulaépítő asztalát nem rajzoljuk újra.
- **Buktatók:** a VSEPR-modell (lufimodell) modell – „modell” bélyeg; a kettős kötés egy domén. A
  polaritásnyíl iránya tankönyvenként eltér (fizikus: − → +; kémikus: keresztezett talpú nyíl a
  negatív vég felé) – **Döntés:** elsődleges a δ+ / δ− jelölés, a nyíl kémikus-konvenciós, a
  jelmagyarázat a `### Feliratok` alatt (a tanár átírhatja). Az iskolai EN-értékekből a
  „ionos kötés 1,7 fölött” szabály csak ökölszabály – a panel így nevezi.
- **Lektor:** nem kell.

### 03 · `03-masodrendu-kotesek` – Miért forr a víz 100 °C-on, ha a nehezebb kén-hidrogén már −60 °C-on gáz?

- **Fejléc:** `témakör: 1. Az anyagok szerkezete és tulajdonságai`
- **Tanulási cél:** „meghatározza egyszerű molekulák polaritását, és ennek alapján következtet a
  közöttük kialakuló másodrendű kémiai kötésekre, valamint oldhatósági jellemzőikre, érti, hogy a
  moláris tömeg és a molekulák között fellépő másodrendű kötések minősége hogyan befolyásolja az
  olvadás- és forráspontot, ezeket konkrét példákkal támasztja alá” · „érti a „hasonló a hasonlóban
  jól oldódik” elvet” · tevékenység: „Az olvadáspont, a forráspont, valamint oldhatósági adatok
  elemzése, kapcsolat keresése az anyag szerkezete és tulajdonságai között”.
- **Tévhitek:** forraláskor a molekulák szétesnek (H₂O → H + O); a hidrogénkötés egy kovalens kötés,
  amelyben hidrogén van; a nehezebb molekula mindig magasabb hőmérsékleten forr; a „hasonló a
  hasonlóban” azt jelenti, hogy azonos elemekből áll.
- **Kulcsvizuál:** a **hidridek forráspont-grafikonja** (14., 15., 16., 17. csoport, 2–5. periódus):
  a CH₄-sor szépen emelkedik, a H₂O, a HF és az NH₃ pontja „kiugrik”. Egy húzható kapcsoló
  „kikapcsolja” a hidrogénkötést: a víz pontja a többi trendjére esik (≈ −80 °C), és mellette egy
  részecskeablakban a folyékony víz molekulái szétrepülnek. Jobb oldalt a molekulák közötti
  vonzás három fajtája egymás mellett (diszperziós, dipólus–dipólus, hidrogénkötés) szaggatott
  vonalakkal, erősséggel arányos vastagsággal.
- **Lépésvázlat:** 1) Tippelj: hány fokon forrna a víz hidrogénkötés nélkül? (csúszka −150…+150 °C) ·
  2) Forraláskor mi szakad el? – a molekulák egymástól válnak el, a molekulán belüli kötés marad (rövid,
  a 7–8/06-ra utal) · 3) Diszperziós kölcsönhatás: nagyobb molekula, nagyobb vonzás – a CH₄-sor ·
  4) Dipólus–dipólus: a poláris molekulák egymás felé fordulnak (02 kapcsolat) · 5) Hidrogénkötés:
  N, O, F + rajta ülő H – a grafikon kiugró pontjai · 6) Az alak is számít: n-pentán 36 °C, neopentán
  10 °C (azonos M) · 7) „Hasonló a hasonlóban”: a jód a benzinben oldódik, a vízben alig; az alkohol
  mindkettőben – a kölcsönhatások „cseréje” a részecskeablakban · 8) Összefoglaló.
- **Tippelj előbb!:** az 1. lépés csúszkája; a 6. lépésben „melyik forr magasabban?” két izomerrel.
- **Interaktív:** a grafikonon csoportválasztó és „H-kötés ki/be” kapcsoló; a részecskeablakban
  hőmérséklet-csúszka (Reszecske, `attract` erőssége a kölcsönhatás fajtájától) – a forrás egy
  küszöb fölött indul; a 7. lépésben oldószerválasztó (víz / benzin / alkohol) a jódra és a sóra.
- **Adatok** (forráspont, °C, 1013 hPa; CRC „Physical Constants of Inorganic Compounds” –
  *ellenőrizendő a gyártáskor, a források 1–2 °C-ot eltérnek*): CH₄ −161,5 · SiH₄ −111,9 · GeH₄ −88,1 ·
  SnH₄ −51,8 · NH₃ −33,3 · PH₃ −87,8 · AsH₃ −62,5 · SbH₃ −17 · H₂O 100,0 · H₂S −59,6 · H₂Se −41,3 ·
  H₂Te −2 · HF 19,5 · HCl −85,1 · HBr −66,4 · HI −35,4 · pentánizomerek: n-pentán 36,1 · izopentán
  (2-metilbután) 27,8 · neopentán (2,2-dimetilpropán) 9,5 · M(H₂O) 18,02, M(H₂S) 34,08 g/mol ·
  a víz „hidrogénkötés nélküli” forráspontja a 16. csoport trendjéből: **≈ −80 °C (becslés;
  a H₂S–H₂Se egyenese −78 °C, a 3–5. periódus lineáris illesztése −92 °C, ellenőrizve 2026-12-03)**.
- **Modulok:** KemMol v1.2 (molekulák δ-jelekkel, dipólus), Reszecske (részecskeablak, vonzással),
  BioPlot (forráspont–periódus grafikon). A molekulák közti szaggatott vonal: saját kód.
- **Ne ismételd:** 7–8/06 7. lépés („Erős belül, gyenge kívül: forraláskor mi szakad el?”) – itt
  ez csak egy rövid emlékeztető lépés, a súly a **három fajta** másodrendű kötés összevetésén és a
  grafikonon van; 7–8/04 („Mi miben oldódik?” táblázat) – a 7. lépés új oldószerpárral és
  részecskeszinten; fiz 7–8/01 (a jég úszik) – a jég sűrűsége nem kerül elő; fiz 7–8/06 (forrásplató).
- **Buktatók:** a „hidrogénkötés nélküli víz” forráspontja extrapoláció – „becslés” bélyeg, a két
  módszer eredményét a megjegyzés adja. A részecskeablak kvalitatív (2D, kevés részecske) – „modell”.
  A hidrogénkötés vonala szaggatott, sosem azonos a kovalens kötés vonalával.
- **Lektor:** nem kell.

### 04 · `04-termokemia` – Miért hűl le magától a hűtőtasak, és miért melegít a kézmelegítő?

- **Fejléc:** `témakör: 2. Kémiai átalakulások`
- **Tanulási cél:** „konkrét reakciókat termokémiai egyenlettel is felír, érti a termokémiai egyenlet
  jelentését, ismeri a reakcióhő fogalmát, a reakcióhő ismeretében megadja egy reakció
  energiaváltozását, energiadiagramot rajzol, értelmez, ismeri a termokémia főtételét és jelentőségét
  a többlépéses reakciók energiaváltozásának meghatározásakor” · (1.) „érti a halmazállapot-változások
  lényegét és energiaváltozását” · (1.) tevékenység: „Animáció keresése vagy készítése a hidrátburok
  kialakulásának bemutatására” · (2.) tevékenység: „Adatok, grafikonok, leírt jelenségek tapasztalatainak
  értelmezése a termokémia tárgyköréből”.
- **Tévhitek:** a hűtőtasak „hideget termel”; az oldódás mindig hőelnyelő (vagy mindig hőtermelő);
  a negatív reakcióhő „kevesebb energiát” jelent, tehát hűt; a reakcióhő attól függ, milyen úton
  jutunk el a termékig; az exoterm reakció magától, azonnal végbemegy.
- **Kulcsvizuál:** két tasak egymás mellett, hőmérővel: a **hűtőtasakban** ammónium-nitrát oldódik
  (a hőmérő esik), a **kézmelegítőben** vaspor oxidálódik (emelkedik). A nagyítóban az oldódás
  részecskeszinten: az ionrácsból kiszakadó ionok köré vízmolekulák állnak (hidrátburok). Jobb
  oldalt egy **energialépcső** (Hess-ábra, valódi kJ/mol skálával): a rács felbontása fel
  (+787 kJ/mol a NaCl-nál), a hidratáció le (−783 kJ/mol) – az eredő kis különbség.
- **Lépésvázlat:** 1) Tippelj: 25 g sót szórunk 100 g vízbe – hidegebb vagy melegebb lesz, és mennyivel?
  (NH₄NO₃ / NaCl / CaCl₂ választható) · 2) Hőt elnyel vagy lead: endoterm és exoterm, a rendszer és a
  környezet (a tasak „a hőt a kezedből veszi el”) · 3) Az oldódás két lépés: rácsbontás (energia
  kell) + hidratáció (energia szabadul) – a hidrátburok · 4) A termokémiai egyenlet: állapotjel, ΔH
  előjele és mértékegysége (kJ/mol) · 5) Az oldáshő lépcsője: NaCl ≈ 0, NH₄NO₃ +, CaCl₂ − · 6) A
  kézmelegítő: 4 Fe(sz) + 3 O₂(g) → 2 Fe₂O₃(sz), ΔH = −1648 kJ – grammonként 7,4 kJ · 7) Hess-tétel:
  a C → CO → CO₂ és a C → CO₂ ugyanoda ér (−110,5 + (−283,0) = −393,5 kJ/mol) · 8) Összefoglaló:
  az energia nem vész el, csak helyet cserél.
- **Tippelj előbb!:** az 1. lépés (só + irány + becsült ΔT csúszka), a felfedés után a modell számol.
- **Interaktív:** sóválasztó (NH₄NO₃, NaCl, CaCl₂, NaOH – a NaOH csak „tanári bemutató” bélyeggel,
  maró) és tömeg-csúszka (5–40 g / 100 g víz) → élő hőmérő a modellből; a 7. lépésben a két út
  húzható „lépcsőként” – az eredő mindig ugyanaz; a kézmelegítőben vastömeg-csúszka → kJ.
- **Adatok** (ellenőrizve 2026-12-03): oldáshő végtelen hígításra, 25 °C (CRC „Enthalpy of Solution of
  Electrolytes”, *ellenőrizendő a kiadással*): NH₄NO₃ +25,69 · NaCl +3,88 · CaCl₂ −81,33 · NaOH −44,51
  kJ/mol · NaCl rácsentalpia ≈ 787 kJ/mol (Born–Haber, CRC) → hidratáció ≈ −783 kJ/mol · képződéshő
  (NIST-JANAF/CODATA): CO −110,53 · CO₂ −393,51 · Fe₂O₃ −824,2 kJ/mol → CO → CO₂: −282,98 kJ/mol ·
  4 Fe + 3 O₂: −1648,4 kJ → 7,38 kJ/g vas · hűtőtasak-modell: 25 g NH₄NO₃ (0,312 mol) 100 g vízben →
  8,0 kJ → ΔT ≈ −15 °C (a 125 g oldat fajhőjét a víz 4,18 J/(g·°C)-jével közelítve, hőcsere nélkül);
  30 g → −18 °C · CaCl₂ 20 g / 100 g víz → +29 °C (ugyanígy) · M(NH₄NO₃) 80,04, M(CaCl₂) 110,98 g/mol.
- **Modulok:** KemTx v1.2 (termokémiai egyenlet állapotjellel), KemRacs (ionrács bomlása a
  nagyítóban, `melt`/`gas` nélkül – az ionok egyenként válnak le: saját kód a rács fölött), KemRx
  (`KemRx.diagram` csak a 2. lépés minőségi ábrájához), BioPlot (a Hess-lépcső kJ/mol tengelye).
- **Ne ismételd:** 7–8/08 (exoterm–endoterm a gyufával, minőségi energiadiagram, katalizátor) – itt
  **számskálás** diagram és Hess-tétel; 7–8/04 (oldódás, oldhatósági görbe) – itt az oldódás
  **energiája**; fiz 9–10/05 (első főtétel, belső energia) – a „rendszer–környezet” szóhasználat
  egyezzen vele, de a pumpa nem kerül elő.
- **Buktatók:** az ammónium-nitrát **csak a hűtőtasak** összetevőjeként szerepel (sok tasakban
  karbamid van – *ellenőrizendő*); más felhasználását (műtrágya: 13) nem kapcsoljuk ide. A tasakot
  nem bontjuk ki, tartalmát nem kóstoljuk – `> megjegyzés:`. A modell hőcsere nélküli, a fajhő
  közelítő – „modell” bélyeg; a valódi tasak pár fokkal kevésbé hűl. A ΔH jele tankönyvenként ΔH vagy
  ΔᵣH – a `### Feliratok` alá, átírható. A kJ/mol a **felírt egyenletre** vonatkozik: a 6. lépésben a
  −1648 kJ a 4 mól vasra – a panel kimondja.
- **Lektor:** nem kell.

### 05 · `05-egyensuly` – Miért pezseg fel a szóda, ha kinyitod – és miért jobban a meleg?

- **Fejléc:** `témakör: 2. Kémiai átalakulások`
- **Tanulási cél:** „ismer egyirányú és egyensúlyra vezető kémiai reakciókat, érti a dinamikus
  egyensúly fogalmát, ismeri és alkalmazza az egyensúly eltolásának lehetőségeit Le Châtelier elve
  alapján” · „ismeri a kémiai reakciók csoportosítását többféle szempont szerint: …, iránya, …” ·
  tevékenység: „A kémiai egyensúly szemléltetése szénsavas üdítőital segítségével” · „Animációk és
  szimulációk keresése az interneten a kémiai egyensúlyok és a Le Châtelier-féle legkisebb kényszer
  elvének demonstrálására”.
- **Tévhitek:** egyensúlyban „megáll” a reakció; egyensúlyban a két oldalon ugyanannyi anyag van;
  a zárt palackban nincs oldott gáz, csak a buborék; a kinyitáskor „a gáz kiszabadul a vízből”, és
  ennyi (pedig a buborékképződés a túltelítettség miatt percekig tart); a hűtő „bezárja” a gázt.
- **Kulcsvizuál:** egy szódásüveg (vagy PET-palack) metszete: fent a gáztér, lent a folyadék, a
  nagyítóban mindkettő részecskéi. A határfelületen a CO₂-molekulák **mindkét irányban** átlépnek
  – minden átlépés egy rövid villanás (oda: kékeszöld, vissza: cinóber). Mellette élő
  **sebességgrafikon**: az oldódás és a kiválás sebessége közeledik, majd egyenlő lesz – a
  darabszám-görbe vízszintes, de a villanások nem állnak le. Az egyenlet fölött a ⇌ két félnyila a
  pillanatnyi sebességgel arányos vastagságú.
- **Lépésvázlat:** 1) Tippelj: melyik pezseg ki jobban – a hűtőből vett vagy a napon felejtett
  szóda? · 2) A zárt palack: CO₂(g) ⇌ CO₂(aq) – mindkét irány zajlik · 3) Dinamikus egyensúly: a két
  sebesség egyenlő, a mennyiségek állandók (grafikon) · 4) Kinyitás: a gáztér nyomása leesik – a
  „kiválás” győz, buborékok (Le Châtelier: a rendszer csökkenti a kényszert) · 5) Hőmérséklet:
  melegben kevesebb gáz fér el – több pezsgés (az oldódás exoterm) · 6) Visszacsavarod a kupakot:
  új egyensúly, kevesebb oldott gázzal · 7) A szénsav: CO₂ + H₂O ⇌ H₂CO₃ – ettől savanykás a szóda
  (pH ≈ 3,6, a 06 kapcsolata) · 8) Egyirányú és egyensúlyra vezető reakciók (égés vs. szóda) ·
  9) Összefoglaló: a legkisebb kényszer elve három kényszerrel.
- **Tippelj előbb!:** az 1. lépés (két palack, választás); a 4. lépés előtt „mi lesz a buborékkal,
  ha visszacsavarod?”.
- **Interaktív:** „Kupak” gomb (nyit / zár), hőmérséklet-csúszka (4–35 °C) → a modell sebességei és
  az oldott CO₂ g/dm³-ben; „Rázd meg!” gomb (a buborékképződés gyorsul – csak a sebesség, az
  egyensúlyi érték nem változik: tévhit-cáfolat); a 3. lépésben „villanások ki/be” (látszik, hogy
  a vízszintes görbe mögött is zajlik a csere).
- **Adatok** (ellenőrizve 2026-12-03): CO₂ Henry-állandó 25 °C: 0,0334 mol/(dm³·bar), hőmérséklet-
  függés d ln k / d(1/T) = 2400 K (Sander 2015, Atmos. Chem. Phys. 15, 4399) → 1 bar CO₂ alatt:
  4 °C 2,71 · 20 °C 1,69 · 25 °C 1,47 · 35 °C 1,13 g/dm³ · szénsavas ital oldott CO₂-tartalma ≈ 7 g/dm³
  *(≈, ellenőrizendő; iparági „térfogat” egységben 3–4)* → 0,159 mol/dm³ → a fenntartásához szükséges
  CO₂-nyomás: 4 °C 2,6 · 20 °C 4,2 · 35 °C 6,2 bar · nyitott palack egyensúlya a levegővel (420 ppm
  CO₂ *(frissítendő)*): ≈ 0,7 mg/dm³ (ezért „ízetlen” lesz) · szénsavas oldat pH-ja a modellben
  (K₁ = 4,45 · 10⁻⁷, 0,159 mol/dm³): ≈ 3,6.
- **Modulok:** **KemEq – itt születik** (4.2), **KemTx v1.2 – itt születik** (4.3: ⇌ súlyozott
  félnyilakkal, állapotjel, oxidációs szám API), KemLab (palack, hőmérő, nagyító), BioPlot
  (sebesség- és darabszám-grafikon).
- **Ne ismételd:** 7–8/04 (telített oldat, oldhatósági görbe KNO₃-mal) – itt gáz oldódása, és a lényeg
  a **kétirányúság**; 7–8/11 (esővíz pH 5,6) – csak megjegyzés.
- **Buktatók:** a darabszámok a determinisztikus megoldás kerekítései, az egyedi átlépések seedből
  sorsoltak (KemEq) – a QA `--det`. A Henry-törvény és a K egyenlete **nem** kell a diáknak (nem
  szerepel a 9–10. tanulási eredmények között): a panel arányokat mond, nem képletet. A
  hőmérséklet hatását a modell az oldódás és a kiválás sebességének arányával állítja be (a
  van ’t Hoff-függés a kódban, a panelen „melegben kevesebb fér el”). A buborék a valóságban
  gócokon képződik (érdes fal) – egy mondat a megjegyzésben, a „Rázd meg!” gombhoz.
- **Lektor:** nem kell.

### 06 · `06-sav-bazis` – Miért enyhíti a szódabikarbóna a gyomorégést?

- **Fejléc:** `témakör: 2. Kémiai átalakulások`
- **Tanulási cél:** „ismeri a fontosabb savakat, bázisokat, azok nevét, képletét, Brønsted sav-bázis
  elmélete alapján értelmezi a sav és bázis fogalmát, ismeri a savak és bázisok erősségének és
  értékűségének jelentését, konkrét példát mond ezekre a vegyületekre, érti a víz sav-bázis
  tulajdonságait, ismeri az autoprotolízis jelenségét és a víz autoprotolízisének a termékeit” ·
  tevékenység: „Hígítási sor készítése erős savból és bázisból, a pH megállapítása indikátorpapírral, a
  pH és az oldat oxóniumion-koncentrációja közötti kapcsolat áttekintése” · (1.) „egyszerű számítási
  feladatokat old meg az oldatok köréből (tömegszázalék, anyagmennyiség-koncentráció,
  tömegkoncentráció)”.
- **Tévhitek:** a sav az, amiben H van (CH₄? NH₃?); a tiszta vízben nincs ion; az erős sav = tömény
  sav (és a gyenge = híg); a pH 1-es oldat kétszer olyan savas, mint a pH 2-es; a szódabikarbóna
  „elnyeli” a savat, és nem keletkezik semmi.
- **Kulcsvizuál:** **protonátadás közelről**: egy HCl-molekula hidrogénionja (proton) átugrik egy
  vízmolekula nem kötő párjára – oxóniumion lesz (KemMol v1.2 H₃O⁺ sablon); a proton útja cinóber
  ív. Később egy hígítási sor 6 kémcsőben (10-szeres hígítások), mindegyik fölött a
  részecskeablak „1 oxóniumion jut … vízmolekulára” számlálóval, alatta a pH-skála (KemPH.bar).
  A gyomor-jelenetben a hidrogén-karbonát-ion veszi fel a protont, szén-dioxid-buborékok szállnak fel.
- **Lépésvázlat:** 1) Tippelj: mennyi gáz keletkezik egy kiskanál (5 g) szódabikarbónából a gyomorban?
  · 2) Brønsted: a sav protont ad, a bázis protont vesz fel – HCl + H₂O → H₃O⁺ + Cl⁻ ·
  3) A víz kétarcú (amfoter): NH₃-nak sav, HCl-nak bázis; autoprotolízis 2 H₂O ⇌ H₃O⁺ + OH⁻ · 4) A
  tiszta vízben is van ion: 10⁻⁷ mol/dm³ – egy oxóniumion kb. 550 millió vízmolekulára · 5) pH =
  −lg [H₃O⁺]: a hígítási sor – tízszeres hígítás, +1 pH (`képlet:`) · 6) Erős és gyenge: 0,1 mol/dm³
  sósav pH 1,0, ugyanilyen ecetsav pH 2,9 (csak 1,3 %-a ad protont) · 7) Egy- és többértékű: HCl,
  H₂SO₄, H₃PO₄ – hány protont adhat · 8) A gyomorban: HCO₃⁻ + H₃O⁺ → 2 H₂O + CO₂ – ≈ 1,5 dm³ gáz
  (böfögés), és a fölösleg lúgosít · 9) Összefoglaló.
- **Tippelj előbb!:** az 1. lépés (térfogat-csúszka: 1 cm³ … 10 dm³, logaritmikus).
- **Interaktív:** a hígítási sorban „Hígítsd tízszeresére!” gomb (élő pH és ion/molekula arány);
  koncentráció-csúszka (10⁻⁴…1 mol/dm³) erős / gyenge sav kapcsolóval (a pH a modellből); a
  gyomor-jelenetben szódabikarbóna-tömeg csúszka (0–5 g) → elfogyó sav (oszlop) és CO₂-térfogat.
- **Adatok** (ellenőrizve 2026-12-03): víz ionszorzata `K_v` = 1,0 · 10⁻¹⁴ (25 °C) · tiszta víz
  [H₃O⁺] = 1,0 · 10⁻⁷ mol/dm³ · a víz 55,35 mol/dm³ (25 °C) → 5,5 · 10⁸ vízmolekula / oxóniumion ·
  ecetsav `K_s` = 1,75 · 10⁻⁵ (CRC, 25 °C) → 0,1 mol/dm³: pH 2,88, disszociáció 1,3 %; 0,01 mol/dm³:
  pH 3,39, 4,1 % · gyomorsav pH 1,5–3,5 *(ellenőrizendő; élettani forrás, lektor)* · pH 1,5 →
  0,0316 mol/dm³ · szódabikarbóna M(NaHCO₃) = 84,01 g/mol · 5 g *(kitalált példa: kiskanál)* →
  0,0595 mol → CO₂ 1,46 dm³ (25 °C), 1,52 dm³ (37 °C) · 200 cm³ pH 1,5-ös gyomornedv *(kitalált
  példa)* 0,0063 mol H₃O⁺-ját 0,53 g szódabikarbóna közömbösíti.
- **Modulok:** KemMol v1.2 (H₃O⁺, NH₄⁺ sablon, protonátadás), KemTx v1.2 (⇌, ionok), KemPH (skála,
  `KemPH.ions`, `perWater`), KemLab (kémcsősor, nagyító).
- **Ne ismételd:** 7–8/10 (lilakáposzta-sor, indikátorválasztó, titrálási görbe, közömbösítés
  cseppenként, szúnyogcsípés) – itt **nincs** indikátorszín-játék és titrálás; a pH-skála csak
  eszköz, a súly a **protonátadáson** és a **koncentráció ↔ pH** számoláson van.
- **Buktatók:** a tankönyvek egy része „hidrogénion”-t ír (H⁺) – **Döntés:** a 9–10.-ben H₃O⁺
  (oxóniumion), egyszer kimondva, hogy a „H⁺” ennek rövidítése. A „sav-bázis” kötőjeles alak a
  tanterv írásmódja. A gyógyszeres tanácsot **nem** adunk: a panel a kémiát mondja, egészségügyi
  állítás (pl. „gyakori használata nem ajánlott”) csak forrással és lektorral. A gyenge sav pH-ja a
  másodfokú egyenletből, nem a √(K·c) közelítésből – a kód és a brief számai egyezzenek.
- **Lektor:** igen – egészségügyi állítás (spec `"review": ["egészség"]`).

### 07 · `07-redoxi-galvanelem` – Hogyan lesz újra fényes a megfeketedett ezüstkanál – és honnan jön a citromelem árama?

- **Fejléc:** `témakör: 2. Kémiai átalakulások`
- **Tanulási cél:** „konkrét példákon keresztül értelmezi a redoxireakciókat oxigénfelvétel és
  oxigénleadás alapján, ismeri a redoxireakciók tágabb értelmezését elektronátmenet alapján is, …
  eldönti egy egyszerű redoxireakció egyenlete ismeretében az elektronátadás irányát, az oxidációt és
  redukciót, megadja az oxidálószert és a redukálószert” · „tisztában van az elektrokémiai
  áramforrások felépítésével és működésével, ismeri a Daniell-elem felépítését és az abban végbemenő
  folyamatokat, az elem áramtermelését” · (5.) „érti a fémek redukáló sorának felépülését” ·
  tevékenység: „Egyszerű galvánelemek (pl. Daniell-elem) összeállítása, gyümölcselemek készítése, a
  bennük végbemenő redoxireakciók értelmezése”.
- **Tévhitek:** oxidáció = oxigénfelvétel (és csak az); a citromelem energiája a citromból jön; az
  áram a galvánelemben „elfogy”, az elektronok elhasználódnak; az ion töltése és az oxidációs szám
  ugyanaz a jel (Fe³⁺ = „+3”); a sóhíd elektronokat vezet.
- **Kulcsvizuál:** a **megfeketedett ezüstkanál** egy alufóliával bélelt tálban, forró
  szódabikarbónás vízben: a fekete réteg (Ag₂S) eltűnik. A nagyítóban az **elektronok** (kékeszöld
  pöttyök) az alumíniumtól az ezüstionokhoz vándorolnak. Aztán a két „fél” szétválik: egy
  **Daniell-elem** (KemCell) – cinklemez cink-szulfát-oldatban, rézlemez réz-szulfát-oldatban,
  sóhíd, vezeték, voltmérő; a vezetékben elektronok, az oldatban és a sóhídban ionok vándorolnak,
  a cinklemez vékonyodik, a rézlemez vastagodik.
- **Lépésvázlat:** 1) Tippelj: honnan jön a citromelem energiája – a citromból vagy a fémekből? ·
  2) A régi értelmezés: oxigénfelvétel (Mg égése) és -leadás · 3) Az új: elektronleadás = oxidáció,
  elektronfelvétel = redukció – mindig együtt · 4) Oxidációs szám: könyvelés az elektronokról (+3 a
  vegyjel fölött ≠ Fe³⁺ töltés) · 5) Az ezüstkanál: Al ad, Ag⁺ (az Ag₂S-ben) kap – ki az oxidálószer,
  ki a redukálószer? · 6) Redukáló sor: cink a réz-szulfát-oldatban bevonatosodik, fordítva nem ·
  7) Válaszd szét a két felet: Daniell-elem – az elektron a vezetéken megy át, munkát végez (1,10 V)
  · 8) A citromelem: a cink oxidálódik, a citromlé csak elektrolit – a cink fogy · 9) Összefoglaló.
- **Tippelj előbb!:** az 1. lépés (két gomb); a 6. lépésben „melyik fém von be melyiket?”
  fémpár-kártyákon, mielőtt a szimuláció mutatja.
- **Interaktív:** fémpárválasztó a galvánelemhez (Mg, Al, Zn, Fe, Pb, Cu, Ag, Au; két legördülő) →
  élő E = E°(katód) − E°(anód), az elektronáramlás iránya és az anód/katód felirat; „Kapcsold
  össze!” gomb (zárt áramkör → áram, a lemezek változnak); sóhíd ki/be (kivéve az áram leáll –
  tévhit-cáfolat); a 4. lépésben oxidációsszám-kitöltő (a diák kattintással ad előjelet).
- **Adatok** (standardpotenciál, V, 25 °C; CRC „Electrochemical Series”): Mg²⁺/Mg −2,37 · Al³⁺/Al −1,66 ·
  Zn²⁺/Zn −0,76 · Fe²⁺/Fe −0,44 · Pb²⁺/Pb −0,13 · H⁺/H₂ 0 · Cu²⁺/Cu +0,34 · Ag⁺/Ag +0,80 · Au³⁺/Au +1,50
  · Ag₂S/Ag −0,69 · ellenőrizve 2026-12-03: Daniell 1,10 V · Zn–Ag 1,56 V · Mg–Cu 2,71 V · Al–Ag₂S 0,97 V ·
  citromelem (Zn–Cu) mért feszültsége ≈ 0,9 V *(ellenőrizendő mérési érték – „kitalált adat” bélyeg, ha
  nincs forrás)* · egyenletek: 2 Mg + O₂ → 2 MgO · Zn + Cu²⁺ → Zn²⁺ + Cu · 3 Ag₂S + 2 Al + 6 H₂O →
  6 Ag + 2 Al(OH)₃ + 3 H₂S *(ellenőrizendő: a szokásos tankönyvi/ismeretterjesztő egyenlet)*.
- **Modulok:** **KemCell – itt születik** (4.2), KemTx v1.2 (`KemTx.ox` – oxidációs szám a vegyjel
  fölött; a 05-ből), KemAtom (elektron-pötty stílus, `sphere`).
- **Ne ismételd:** 7–8/09 (égés, rozsda, korrózióvédelem, „melyik fém bírja?”) – itt nincs
  rozsdásodó szög és tűzháromszög; fiz 7–8/08 és fiz 9–10/07 (áramkör, feszültség mint potenciál-
  domborzat) – a voltmérő és a vezeték egyszerű, a fizikai áramkör-magyarázat nem ismétlődik.
- **Buktatók:** az ezüsttisztítás **otthon is** elvégezhető konyhai anyagokkal (alufólia,
  szódabikarbóna, forró víz) – a panel: szellőztess (kén-hidrogén-szag), a forró vízzel vigyázz,
  ne kóstold; a réz-szulfát-oldatos kísérletek **tanári bemutató** bélyegesek (GHS07, GHS09). A
  Daniell-elem részecskeképe: a Zn²⁺-ionok a lemezről oldatba lépnek, a Cu²⁺ kiválik; a sóhídban
  **ionok** vándorolnak (anion az anód felé) – ne elektronok. Az áram iránya (technikai) és az
  elektronáramlás iránya ellentétes – egy mondat. Az oxidációs szám előjele **elöl** (+3), az
  ion töltéséé **hátul** (3+) – szerkesztői elv 5.3.
- **Lektor:** nem kell.

### 08 · `08-izomeria` – Hányféle C₈H₁₈ létezik, és melyikből lesz jó benzin?

- **Fejléc:** `témakör: 3. A szén egyszerű szerves vegyületei`
- **Tanulási cél:** „ismeri a szerves vegyületeket felépítő organogén elemeket, érti a szerves
  vegyületek megkülönböztetésének, külön csoportban tárgyalásának az okát, az egyszerűbb szerves
  vegyületeket szerkezeti képlettel és összegképlettel jelöli” · „ismeri a telített szénhidrogének
  homológ sorának felépülési elvét és fontosabb képviselőiket, ismeri a metán fontosabb
  tulajdonságait, … ismeri és egy-egy kémiai egyenlettel leírja az égés, a szubsztitúció és a hőbontás
  folyamatát” · „érti az izoméria jelenségét, példákat mond konstitúciós izomerekre” · (6.) „példát
  mond motorhajtó anyagokra, ismeri a töltőállomásokon kapható üzemanyagok típusait és azok
  felhasználását” · (4.) tevékenység: „A konstitúciós képlettől a vonalábráig”.
- **Tévhitek:** ugyanaz az összegképlet = ugyanaz az anyag; a szerkezeti képlet a molekula
  „fényképe” (a lánc egyenes, a szögek 90°-osak); egy lánc „elforgatva” már másik izomer; az
  oktánszám a benzin oktántartalma; a 95-ös benzin „erősebb”, több energiát ad.
- **Kulcsvizuál:** **izomer-építő asztal**: 4–8 szénatom, a diák húzással köti össze őket (max. 4
  kötés / szén); a modul a hidrogéneket magától kiegészíti, és kanonikus kulcs alapján kiírja: „új
  izomer” vagy „ez már megvan – csak elforgattad”. Egy sáv számolja, hányat talált a lehetséges
  2 / 3 / 5 / 9 / 18-ból. Minden molekula háromféle képben: szerkezeti képlet (minden atom) →
  csoportos (CH₃–CH₂–…) → **vonalábra** – folytonos átmenettel (morf), és 3D-ben forgatható pálcikamodell.
- **Lépésvázlat:** 1) Tippelj: hány különböző C₈H₁₈-molekula létezik? · 2) A metán: tetraéder, a
  szerves vegyületek „négy karú” szénatomja (organogén elemek) · 3) Homológ sor: CₙH₂ₙ₊₂ – egy CH₂-vel
  hosszabb (forráspont-trend csak egy mondat, 7–8/14) · 4) Képletírás: összegképlet → szerkezeti →
  csoportos → vonalábra · 5) Izoméria: a bután két alakja (forráspont −0,5 °C és −11,7 °C) · 6) Építs
  izomert! – C₅H₁₂ (3) és C₆H₁₄ (5); a szám robban: C₁₀H₂₂-ből 75, C₂₀H₄₂-ből 366 319 · 7) Reakciók
  egy-egy egyenlettel: égés, szubsztitúció (CH₄ + Cl₂ → CH₃Cl + HCl, fényben), hőbontás · 8) Az
  oktánszám: a mérce két izomer – n-heptán 0, izooktán 100; az elágazó lánc egyenletesebben ég ·
  9) Összefoglaló.
- **Tippelj előbb!:** az 1. lépés (szám-csúszka 1–100), felfedés a 6. lépés végén (18).
- **Interaktív:** izomer-építő (KemOrg) a 6. lépésben, C₄–C₇ választóval; képtípus-csúszka (szerkezeti
  ↔ vonalábra) minden molekulánál; 3D-forgatás húzással; a 8. lépésben „benzinkút-oszlop”: 95 / 98 /
  100 – a kijelzőn az izooktán–n-heptán keverékarány, amely ugyanígy kopogna.
- **Adatok** (ellenőrizve 2026-12-03, az izomerszám saját felsorolással n ≤ 10-ig; C₂₀: OEIS A000602):
  izomerszám C₄ 2 · C₅ 3 · C₆ 5 · C₇ 9 · C₈ 18 · C₉ 35 · C₁₀ 75 · C₂₀ 366 319 · forráspont (°C, CRC):
  bután −0,5 · izobután (2-metilpropán) −11,7 · n-heptán 98,4 · izooktán (2,2,4-trimetilpentán) 99,2 ·
  n-oktán 125,7 · oktánszám definíció szerint: n-heptán 0, izooktán 100 (kutatási oktánszám, RON) ·
  hazai benzinfajták: 95 és 100 *(frissítendő, ellenőrizendő)* · C–H 109 pm, C–C 154 pm, ∠HCH 109,5°.
- **Modulok:** **KemOrg – itt születik** (4.2), KemMol (3D-rajz a `KemOrg.mol3d`-ből), KemTx
  (egyenletek), BioPlot (izomerszám-oszlop, log-tengely).
- **Ne ismételd:** 7–8/14 (lepárlótorony, lánchossz–forráspont grafikon, krakkolás, 1 liter benzin →
  2,3 kg CO₂, műanyag) – itt **nincs** torony és forráspontgrafikon; a hőbontás csak egyenlet. 7–8/08
  (metán égése atom-átrendeződéssel) – az égés csak egyenlet.
- **Buktatók:** az izomerek a **konstitúció** szerint számítanak (sztereoizoméria nincs a 9–10.-ben –
  a C₇-nél egy királis izomer is van: a lecke nem tér ki rá, a szám a konstitúciós 9). Az oktánszám
  magyarázata **minőségi**: „az elágazó molekulájú benzin a sűrítéskor később gyullad öngyulladással
  – kevésbé kopog” – a motortechnika nem téma (`> megjegyzés:`). A C₂₀-szám nem saját számolás – a
  megjegyzés jelzi. Az izomer-építő kanonikus kulcsa a QA-ban: `L.checks()` – C₄…C₈ felsorolás
  darabszáma = 2, 3, 5, 9, 18.
- **Lektor:** nem kell.

### 09 · `09-eten-polimer` – Mi a közös az érő banánban és a nejlonzacskóban?

- **Fejléc:** `témakör: 3. A szén egyszerű szerves vegyületei`
- **Tanulási cél:** „ismeri a telítetlen szénhidrogének fogalmát, az etén és az acetilén szerkezetét
  és fontosabb tulajdonságait, ismeri és reakcióegyenletekkel leírja a telítetlen szénhidrogének
  jellemző reakciótípusait, az égést, az addíciót és a polimerizációt” · „felismeri az aromás
  szerkezetet egy egyszerű vegyületben, ismeri a benzol molekulaszerkezetét és fontosabb
  tulajdonságait, tudja, hogy számos illékony aromás szénhidrogén mérgező” · „példát mond közismert
  halogéntartalmú szerves vegyületre (pl. kloroform, vinil-klorid, freonok, DDT, tetrafluoretén), és
  ismeri felhasználásukat” · (6.) „ismeri a polimerizáció fogalmát, példát ad monomerekre és
  polimerekre”.
- **Tévhitek:** a kettős kötés kétszer olyan erős, mint az egyszeres, ezért stabilabb; az etén
  mesterséges, ipari anyag (a növények is termelik!); a polimer „összeragasztott” molekulák keveréke;
  a benzol kettős kötései „ugrálnak” két helyzet között; a PVC és a PE ugyanaz.
- **Kulcsvizuál:** egy **papírzacskó** banánnal és zöld paradicsommal: a banánból kis etén-
  molekulák szivárognak (a nagyítóban 3D, síkalkatú C=C), a paradicsom napok alatt piroslik
  (időcsúszka). Aztán a kettős kötés „kinyílik”: a második (π) kötés felhasad, és egy brómmolekula
  vagy hidrogén **addícionálódik**; végül sok etén kapcsolódik egymáshoz – **polimerizációs lánc**
  nő a képernyőn (morf: monomer → ismétlődő egység), mellette a zacskó fóliája.
- **Lépésvázlat:** 1) Tippelj: miért érik gyorsabban a zöld paradicsom egy zacskóban, ha banán is van
  mellette? · 2) Az etén: C₂H₄, sík molekula, kettős kötés (KemOrg, 3D) · 3) A kettős kötés nem
  „dupla erős”: C=C 614 kJ/mol < 2 × 348 – a második kötés gyengébb, felnyitható · 4) Addíció:
  brómos víz elszíntelenedése (tanári bemutató) – a telítetlenség próbája; hidrogénezés · 5) Az
  acetilén: hármas kötés, lineáris; hegesztőláng · 6) Polimerizáció: n CH₂=CH₂ → (–CH₂–CH₂–)ₙ –
  polietilén; vinil-klorid → PVC, tetrafluoretén → teflon · 7) A benzol: hat egyforma kötés,
  delokalizált elektronok – aromás; mérgező · 8) Összefoglaló.
- **Tippelj előbb!:** az 1. lépés (három magyarázat-kártya: „meleg”, „nedvesség”, „gáz a banánból”).
- **Interaktív:** időcsúszka (0–5 nap) zárt / nyitott zacskóval és banánnal vagy anélkül (a modell
  érési indexe); „Addíció” gomb (Br₂ / H₂ / HCl választóval – a termék KemOrg-képpel); „Lánc”
  gomb + monomer-választó (etén / vinil-klorid / tetrafluoretén) – a polimer ismétlődő egysége
  kiemelve; 3D-forgatás.
- **Adatok:** átlagos kötésentalpia (kJ/mol, Atkins: Physical Chemistry táblázata *(ellenőrizendő a
  kiadással)*): C–C 348 · C=C 614 · C≡C 839 · kötéshossz (pm): C–C 154 · C=C 134 · C≡C 120 · benzol 139
  · forráspont: etén −103,7 °C (CRC) · az etén érést indító koncentrációja ≈ 0,1–1 ppm nagyságrend
  *(ellenőrizendő: Saltveit 1999, Postharvest Biology and Technology 15, 279–292)* · a polietilén
  láncában 10³–10⁵ monomer *(≈, ellenőrizendő)* · oxi-acetilén láng ≈ 3100 °C *(ellenőrizendő)*.
- **Modulok:** KemOrg (szerkezet, vonalábra, `mol3d`, polimer ismétlődő egység), KemMol (3D), KemTx
  (egyenletek), KemGHS (tanári bemutató bélyeg, bróm: GHS05/06/09 valósághűen).
- **Ne ismételd:** 7–8/14 6. lépés („Műanyag: óriásmolekula” – polietilén lánca jelképesen) és
  7–8/13 (KemLanc szappanlánc) – itt a polimer a **kettős kötés felnyílásából** épül, az addíció
  mechanizmusa a lényeg; a lánc nem a KemLanc jelképe, hanem KemOrg-szerkezet.
- **Buktatók:** az érés biológiája (hormon) egy mondat, a kémia a lényeg. A brómos víz **tanári
  bemutató** (a bróm mérgező, maró) – a kísérletet nem írjuk le receptként. A benzol: „rákkeltő”
  (IARC 1. csoport) – tárgyilagos, forrással. A margarin-hidrogénezés csak `> megjegyzés:` (a
  transzzsír egészségügyi kérdése nem téma). A kötésentalpiák átlagértékek – „≈”.
- **Lektor:** nem kell.

### 10 · `10-alkohol-ecet` – Miért lesz ecet a nyitva felejtett borból?

- **Fejléc:** `témakör: 3. A szén egyszerű szerves vegyületei`
- **Tanulási cél:** „ismeri és vegyületek képletében felismeri a legegyszerűbb oxigéntartalmú funkciós
  csoportokat: a hidroxilcsoportot, az oxocsoportot, az étercsoportot” · „ismeri az alkoholok
  fontosabb képviselőit (metanol, etanol, glikol, glicerin), azok fontosabb tulajdonságait, élettani
  hatásukat és felhasználásukat” · „felismeri az aldehidcsoportot, ismeri a formaldehid
  tulajdonságait, az aldehidek kimutatásának módját, felismeri a ketocsoportot, ismeri az aceton
  tulajdonságait, felhasználását” · tevékenység: „Pálcikamodellek használata egyszerű konstitúciós
  izomer vegyületek molekulaszerkezetének a modellezésére, az etanol és a dimetil-éter
  összehasonlítása” · „Médiatartalmak keresése a metanol-mérgezések kapcsán”.
- **Tévhitek:** az alkohol (etanol) lúgos, mert OH van benne; a metanol „gyengébb alkohol”, ezért
  kevésbé veszélyes; az ecet a bor romlása (baktérium nélkül, magától); ugyanaz az összegképlet
  ugyanazt a tulajdonságot jelenti (etanol vs. dimetil-éter); a házilag főzött pálinka „természetes,
  tehát egészséges”.
- **Kulcsvizuál:** egy **oxidációs lépcső**: etanol → etanal (acetaldehid) → ecetsav, minden lépcsőn
  a szénatom „elveszít” két hidrogént vagy kap egy oxigént (KemOrg-morf, a változó csoport cinóber
  gyűrűvel), mellette egy nyitott borosüveg és egy ecetanya-hártya (makro). Párhuzamos,
  halványabb lépcső: metanol → formaldehid → hangyasav – ugyanez a lánc a májban is lejátszódik.
- **Lépésvázlat:** 1) Tippelj: kell-e levegő ahhoz, hogy a borból ecet legyen? · 2) A hidroxilcsoport:
  etanol és dimetil-éter – ugyanaz a C₂H₆O, forráspont 78 °C vs. −25 °C (hidrogénkötés, 03) ·
  3) Az alkoholcsalád: metanol, etanol, glikol, glicerin – egyre több OH, egyre sűrűbb, édesebb
  (oldhatóság, forráspont) · 4) Oxidáció: alkohol → aldehid (oxocsoport a lánc végén) · 5) Aldehid →
  karbonsav: az ecetsav; ezüsttükörpróba (tanári bemutató, animáció) · 6) Ha az oxocsoport a lánc
  közepén van: keton – az aceton (körömlakklemosó) · 7) A metanol csapdája: ugyanez a lánc a májban
  formaldehidet és hangyasavat ad – ezért mérgező kis mennyiségben is · 8) Összefoglaló:
  funkciós csoport → tulajdonság.
- **Tippelj előbb!:** az 1. lépés (igen / nem / mindegy), a 2. lépésben „melyik forr magasabban?”.
- **Interaktív:** molekulaválasztó (8 vegyület) – húzással forgatható 3D, a funkciós csoport
  kiemelése (KemOrg `hl`); „Oxidáld!” gomb lépcsőnként, a változó atomok morffal; a 3. lépésben a
  „hány OH?” csúszka (1–3) → forráspont, viszkozitás-ikon; levegő-kapcsoló a borosüvegen
  (zárva: nem ecetesedik – a modell ecetsav-tartalma időben).
- **Adatok** (forráspont, °C, CRC): metanol 64,7 · etanol 78,3 · dimetil-éter −24,8 · etanal 20,1 ·
  ecetsav 117,9 · aceton 56,1 · etilénglikol 197,3 · glicerin 290 (bomlik) · ellenőrizve 2026-12-03:
  12 térfogat%-os bor *(kitalált példa)* → 94,7 g/dm³ etanol → teljes oxidációnál 123,5 g/dm³
  ecetsav (≈ 12 %-os ecet; M(etanol) 46,07, M(ecetsav) 60,05 g/mol) · hazai ételecet 10 %, az
  ecetsav 20 %-os is kapható *(ellenőrizendő)* · egyenlet: C₂H₅OH + O₂ → CH₃COOH + H₂O.
- **Modulok:** KemOrg (képletek, morf, `mol3d`, funkciós csoportok), KemMol v1.2 (a C–O és O–H kötés
  δ-jelei), KemTx (egyenlet), KemGHS (metanol: GHS02, GHS06, GHS08 – valósághűen; tanári bélyeg).
- **Ne ismételd:** 7–8/01 (alkohol + víz térfogat-kontrakció), 7–8/02 (bor desztillációja, 78 °C-os
  plató) – itt **nincs** lepárlás és elegyítés.
- **Buktatók:** **biztonság**: a metanol-lépés tárgyilagos – nincs mérgezett ember, nincs „halálos
  adag” szám (ha mégis kell, csak forrással és lektorral); a helyes cselekvés: gyanú esetén 112 /
  orvos; a pálinkafőzés **nem** recept (nincs hőmérséklet, eszköz, „előpárlat levágása” útmutató) –
  a vitatémát a lecke egy kérdéssel nyitja meg (`> megjegyzés:`). Az ezüsttükörpróba csak animáció,
  „tanári bemutató” bélyeggel (a reagens állás közben veszélyessé válhat – recept nincs). Az ecetsav-
  baktérium (Acetobacter) egy mondat; a valódi ecet nem 100 %-os átalakulás – „modell”.
- **Lektor:** igen – mérgezés (spec `"review": ["mérgezés"]`).

### 11 · `11-eszter-amin` – Mitől gyümölcsillatú a cukorka – és miért teszünk citromot a halra?

- **Fejléc:** `témakör: 3. A szén egyszerű szerves vegyületei`
- **Tanulási cél:** „ismeri és vegyületek képletében felismeri a karboxilcsoportot és az
  észtercsoportot, ismeri az egyszerűbb és fontosabb karbonsavak (hangyasav, ecetsav, zsírsavak)
  szerkezetét és lényeges tulajdonságait” · „az etil-acetát példáján bemutatja a kis szénatomszámú
  észterek jellemző tulajdonságait, tudja, hogy a zsírok, az olajok, a foszfatidok, a viaszok
  egyaránt az észterek csoportjába tartoznak” · „szerkezetük alapján felismeri az aminok és az amidok
  egyszerűbb képviselőit, ismeri az aminocsoportot és az amidcsoportot” · „analógiás gondolkodással
  következtet a szerves vegyület tulajdonságára a funkciós csoportja ismeretében”.
- **Tévhitek:** a „mesterséges aroma” más anyag, mint a gyümölcsben lévő; az észterképzés
  egyirányú, minden sav elfogy; a zsír és az észter két külön dolog; a halszag a romlás jele (a
  friss halnak is van amin-szaga, kisebb mértékben); a citrom „elfedi” a szagot.
- **Kulcsvizuál:** **molekulaillat-polc**: üvegcsék (körte, banán, ananász, körömlakklemosó), mindegyik
  fölött az észter vonalábrája, a sav- és az alkoholrész más színnel. Az észterképzés morfja:
  ecetsav + etanol → etil-acetát + víz – a vízmolekula az OH-ból és a H-ból „kiválik”. Egy KemEq-
  egyensúlyablak: oda- és visszaalakulás, a végén ⅔ észter. A második jelenet: egy hal a tányéron,
  illékony trimetil-amin molekulák szállnak fel; citromlé-cseppek után a molekulák ionná alakulnak,
  és a felszínen maradnak.
- **Lépésvázlat:** 1) Tippelj: 1 mól ecetsavat és 1 mól etanolt összeöntünk – hány %-a lesz észter? ·
  2) A karboxilcsoport: hangyasav, ecetsav, zsírsavak (hosszú lánc) – miért savas? (protonleadás, 06)
  · 3) Észterképzés: sav + alkohol ⇌ észter + víz (kondenzáció) · 4) Egyensúly: ⅔ észter, ⅓ marad – az
  egyensúly eltolható (vízelvonás, fölösleg; 05) · 5) Illat és tulajdonság: kis, illékony, vízben
  rosszul oldódó molekulák (nincs OH → nincs H-kötés) · 6) A zsír is észter: glicerin + 3 zsírsav ·
  7) Aminok: az ammónia rokonai – a halszag; sav hatására ammóniumsó (nem illékony) · 8) Amidcsoport:
  sav + amin → amid – a fehérjék és a nejlon kötése (12 kapcsolat) · 9) Összefoglaló.
- **Tippelj előbb!:** az 1. lépés (0 / 33 / 50 / 67 / 100 %), felfedés a 4. lépésben a KemEq-ablakkal.
- **Interaktív:** az egyensúlyablakban kiindulási arány-csúszka (alkohol fölösleg 1–5×) → az
  egyensúlyi észterarány a modellből; „Vizet elvon” gomb (Le Châtelier); az illatpolcon
  molekulaválasztó (az alkohol- és savrész kiemelése); a hal-jelenetben „Citrom” gomb.
- **Adatok** (ellenőrizve 2026-12-03): észterképzés egyensúlyi állandója (ecetsav + etanol) K ≈ 4
  (Berthelot és Péan de Saint-Gilles, 1862 – tankönyvi érték) → egyenlő anyagmennyiségből 2/3 észter;
  2-szeres alkoholfölöslegnél 0,845 (≈ 85 %), 5-szörösnél ≈ 0,95 · forráspont (°C, CRC): etil-acetát
  77,1 · izoamil-acetát (banán, körte) 142 · etil-butanoát (ananász) 121 · ecetsav 117,9 · trimetil-amin
  2,9 · illatpárok *(ellenőrizendő: Fenaroli's Handbook of Flavor Ingredients vagy hasonló)*.
- **Modulok:** KemOrg (vonalábra, morf, `hl` funkciós csoportokra), KemEq (észterképzés egyensúlya;
  a 05-ből), KemTx v1.2 (⇌).
- **Ne ismételd:** 7–8/13 (szappan: zsír + lúg, micella, KemLanc) – az észter-hidrolízis csak egy
  mondat; 06 (protonátadás) – csak hivatkozás.
- **Buktatók:** a K ≈ 4 szobahőmérsékletű, kénsavas katalízises tankönyvi érték – „≈”, a megjegyzés
  idézi. Az észterképzés kénsav-katalizátora csak egy mondat (nincs recept). Az illatpárosítás
  egyszerűsítés (egy gyümölcs illata sok anyag keveréke) – `> megjegyzés:`. Az amin–sav reakció
  sav-bázis reakció (06 kapcsolat) – a panel így nevezi. Ellenőrzés: 2-szeres fölösleg: x²/((1−x)(2−x))
  = 4 → x = 0,845.
- **Lektor:** nem kell.

### 12 · `12-szenhidratok` – Ugyanaz a szőlőcukor: miért ehető a kenyér, és miért nem a fa?

- **Fejléc:** `témakör: 4. Az életműködések kémiai alapjai`
- **Tanulási cél:** „ismeri a biológiai szempontból fontos szerves vegyületek építőelemeit (kémiai
  összetételét, a nagyobbak alkotó molekuláit)” · „ismeri a szénhidrátok legalapvetőbb csoportjait,
  példát mond mindegyik csoportból egy-két képviselőre, ismeri a szőlőcukor képletét, összefüggéseket
  talál a szőlőcukor szerkezete és tulajdonságai között, … összehasonlítja a keményítő és a cellulóz
  molekulaszerkezetét és tulajdonságait, valamint szerepüket a szervezetben és a táplálékaink között”
  · fogalmak: „kondenzáció, hidrolízis” · tevékenység: „keményítő kimutatása Lugol-oldattal” · „A
  szőlőcukor-molekula térbeli szerkezetének modellezése”.
- **Tévhitek:** a szénhidrát „szén + víz” keveréke (a név becsap); minden szénhidrát édes; a
  keményítő és a cellulóz két különböző építőkőből áll; a hidrolízis során fogy a tömeg; a
  „cukormentes” termékben nincs szénhidrát.
- **Kulcsvizuál:** két lánc egymás alatt, ugyanazokból a szőlőcukor-gyűrűkből (Haworth-képlet,
  KemOrg-stílusban): a **keményítő** α-kötései miatt a lánc csavarvonalba tekeredik, a **cellulóz**
  β-kötései miatt egyenes, és a szomszédos láncok hidrogénkötésekkel szálakká állnak össze. Egy
  „enzim-olló” csak az α-kötést tudja elvágni – a kenyér szétesik szőlőcukorra, a fa nem. A
  hidrolízisnél minden vágásba egy vízmolekula épül be (tömegszámláló).
- **Lépésvázlat:** 1) Tippelj: 100 g keményítőből hány g szőlőcukor lesz teljes hidrolízissel – kevesebb,
  ugyanannyi vagy több? · 2) A szőlőcukor: C₆H₁₂O₆, nyílt lánc ⇄ gyűrű (vizes oldatban szinte mind
  gyűrű) · 3) Sok OH: édes, vízben jól oldódik (H-kötés, 03) · 4) Kondenzáció: két gyűrű összekapcsolódik,
  egy víz kilép – diszacharid (maltóz; répacukor: szőlőcukor + gyümölcscukor) · 5) Keményítő:
  α-kötések, csavarvonal – a jód belefér (Lugol-próba: kék) · 6) Cellulóz: β-kötések, egyenes láncok,
  szál – a papír, a pamut, a fa · 7) Az emésztés: hidrolízis – az enzim csak az α-kötést vágja · 8)
  Összefoglaló: ugyanaz az építőkő, más kötés, más világ.
- **Tippelj előbb!:** az 1. lépés (kevesebb / ugyanannyi / több), felfedés a 7. lépésben a
  tömegszámlálóval (111 g).
- **Interaktív:** „Kapcsold!” gomb (kondenzáció, egyenként), α/β kapcsoló (a lánc alakja vált); „Olló”
  (enzim) gomb – keményítőn vág, cellulózon „nem fér hozzá”; Lugol-csepp gomb (kék szín csak a
  keményítőnél); 3D-forgatás a 2. lépésben (szék alakú gyűrű).
- **Adatok** (ellenőrizve 2026-12-03): M(C₆H₁₂O₆) = 180,16 g/mol · ismétlődő egység C₆H₁₀O₅ 162,14 g/mol
  → 100 g keményítő → 111,1 g szőlőcukor · vizes oldatban a nyílt láncú forma < 1 %, α : β ≈ 36 : 64
  *(ellenőrizendő: Lehninger, Principles of Biochemistry)* · egyenletek: n C₆H₁₂O₆ → (C₆H₁₀O₅)ₙ +
  n H₂O (kondenzáció), visszafelé hidrolízis.
- **Modulok:** KemOrg (a gyűrű Haworth-képe saját kód a KemOrg rajzstílusával; oldalcsoportok
  KemOrg-gal), KemMol (3D szék alakú gyűrű: saját koordinátákkal `KemMol.make`), KemTx (egyenlet).
- **Ne ismételd:** biologia-7-8/12 (a bél felülete) és biologia-7-8 emésztés-témája – itt **nincs**
  emésztőrendszer-ábra, csak a molekulaszint; 7–8/04 (cukor oldódása teában) – a 3. lépés a H-kötésre
  utal, nem oldódás-animáció.
- **Buktatók:** a fehérjéket és a lipideket ez a lecke nem tárgyalja (7. fejezet: tartalék) – az
  összefoglaló egy mondatban mondja, hogy a fehérje ugyanígy, kondenzációval épül (11: amidkötés).
  A Haworth-képlet konvenció (a gyűrű síkja ferdén, a vastag él elöl) – a panel megnevezi. A
  „kérődzők megemésztik a füvet” – egy mondat: baktériumaik enzimjei vágják a β-kötést. Az α/β
  ábrázolása (OH lent / fent a Haworth-képen) a tankönyvi konvenció – tanár ellenőrizze.
- **Lektor:** nem kell.

### 13 · `13-ammonia` – Hogyan lesz a levegőből kenyér?

- **Fejléc:** `témakör: 5. Elemek és szervetlen vegyületeik`
- **Tanulási cél:** „ismeri és jellemzi a nitrogént, az ammóniát, a nitrogén-dioxidot és a
  salétromsavat” · (6.) „ismeri a legfontosabb (N-, P-, K-tartalmú) műtrágyák kémiai összetételét,
  előállítását és felhasználásának szükségességét” · (2.) „ismeri és alkalmazza az egyensúly
  eltolásának lehetőségeit Le Châtelier elve alapján” · (2.) „érti a katalizátorok hatásának elvi
  alapjait” · tevékenység: „„Haber és Bosch ammóniaszintézise”” · fogalom: „szökőkút-kísérlet” · (6.)
  „Érvelő vita a műtrágyázás szükségességének kérdéséről”.
- **Tévhitek:** a növények a levegő nitrogénjét közvetlenül felveszik; ha a reakció exoterm, a
  magasabb hőmérséklet több terméket ad; a katalizátor eltolja az egyensúlyt; az üzem azért dolgozik
  450 °C-on, mert ott a legtöbb az ammónia.
- **Kulcsvizuál:** **„levegőből kenyér” lánc**: N₂-molekulák (hármas kötés – erős) a levegőben → a
  reaktorban hidrogénnel, vaskatalizátoron → NH₃ → műtrágya-zsák → búzakalász → kenyér. A reaktor
  mellett két csúszka (hőmérséklet, nyomás) és egy KemEq-ablak (N₂ + 3 H₂ ⇌ 2 NH₃: négy
  részecskéből kettő lesz), alatta élő **hozam-térkép** (BioPlot): az egyensúlyi ammónia-arány a
  hőmérséklet és a nyomás függvényében – és egy második görbe: mennyi idő alatt áll be.
- **Lépésvázlat:** 1) Tippelj: milyen hőmérsékleten lesz a legtöbb ammónia – 25, 200 vagy 450 °C-on?
  · 2) A nitrogén: a levegő 78 %-a, mégis „elérhetetlen” – N≡N 945 kJ/mol · 3) A szintézis:
  N₂ + 3 H₂ ⇌ 2 NH₃, exoterm (ΔH = −92 kJ/mol) · 4) Nyomás: 4 részecskéből 2 – nagy nyomás több
  ammóniát ad (Le Châtelier) · 5) Hőmérséklet: hidegben több ammónia, de lassan – a kompromisszum
  400–450 °C · 6) A katalizátor: gyorsít, de nem tol (a hozam-térkép nem változik, csak a beállás
  ideje) · 7) Az ammónia: szúrós szagú, vízben nagyon jól oldódik – szökőkút-kísérlet (tanári
  bemutató); bázis (06) · 8) Műtrágya: NH₃ → salétromsav → ammónium-nitrát; az emberiség kb. fele a
  Haber–Bosch-nitrogénből él · 9) Összefoglaló.
- **Tippelj előbb!:** az 1. lépés (3 gomb), felfedés az 5. lépésben.
- **Interaktív:** hőmérséklet- (25–600 °C) és nyomás-csúszka (1–300 bar) → az egyensúlyi NH₃-arány
  a modellből és a beállási idő (a katalizátor kapcsolójával); „Katalizátor ki/be” – a hozam-térkép
  nem változik, a beállás gyorsul; a 7. lépésben „szökőkút” gomb (animáció, bélyeggel).
- **Adatok** (ellenőrizve 2026-12-03 – **modell**: ideális gáz, állandó ΔH és ΔS, 1 : 3 betáplálás):
  ΔH = −91,88 kJ (2 mol NH₃-ra), ΔS = −198,1 J/K (NIST: NH₃ −45,94 kJ/mol, S°: NH₃ 192,77, N₂ 191,61,
  H₂ 130,68 J/(mol·K)) · egyensúlyi NH₃-moltört (%) 200 bar-on: 300 °C 68 · 400 °C 46 · 450 °C 37 ·
  500 °C 28; 400 °C-on: 50 bar 23 · 100 bar 34 · 300 bar 53; 25 °C, 1 bar: 94 · a valódi (nem ideális)
  értékek kisebbek – *ellenőrizendő: Larson és Dodge (1923) mérései, vagy Appl: Ammonia (Wiley-VCH,
  1999)* · ipari körülmények: 400–500 °C, 150–300 bar, vaskatalizátor *(≈)* · N≡N kötésenergia ≈ 945
  kJ/mol (CRC) · ammónia oldhatósága ≈ 700 térfogat / 1 térfogat víz (20 °C) *(ellenőrizendő)* · a
  világ népességének ≈ 48 %-a a Haber–Bosch-nitrogénből táplálkozik (Erisman et al. 2008, Nature
  Geoscience 1, 636–639) *(frissítendő)* · a levegő N₂-tartalma 78,08 térfogat% (a 7–8/11 adata).
- **Modulok:** KemEq (N₂ + 3 H₂ ⇌ 2 NH₃, a 05-ből), KemTx v1.2 (⇌, egyenletek), KemMol (N₂, H₂, NH₃
  3D), BioPlot (hozam–hőmérséklet görbék több nyomásra), KemGHS (ammónia: GHS04, GHS05, GHS06, GHS09
  *(ellenőrizendő a CLP-besorolással)*, tanári bélyeg).
- **Ne ismételd:** 7–8/11 (a levegő összetétele 100 részecskés ablakban) – itt a levegőből csak a
  N₂ kell, a „levegőablak” nem ismétlődik; 7–8/12 (nitrát a kútvízben) – a környezeti oldal egy
  mondat; 05 (a szóda egyensúlya) – a Le Châtelier itt **alkalmazás**, nem új fogalom.
- **Buktatók:** a hozam-térkép **modell** (ideális gáz) – bélyeg és megjegyzés; ne írjunk a
  valóságot állító pontos %-ot. Az ammónium-nitrát robbanékonyságát és a hadi felhasználást **nem**
  részletezzük (egy mondat a „kettős arcról”, recept nélkül). A szökőkút-kísérlet csak animáció
  „tanári bemutató” bélyeggel (ammóniagáz: mérgező, maró). A NO₂ és a salétromsav csak a lánc egy-egy
  lépése (egyenlettel), nem külön kísérlet.
- **Lektor:** nem kell.

### 14 · `14-aluminium` – Miért volt kincs az alumínium, ha ez a földkéreg leggyakoribb féme?

- **Fejléc:** `témakör: 5. Elemek és szervetlen vegyületeik`
- **Tanulási cél:** „ismeri a fémek helyét a periódusos rendszerben, megkülönbözteti az alkálifémeket,
  az alkáliföldfémeket, ismeri a vas, az alumínium, a réz, valamint a nemesfémek legfontosabb
  tulajdonságait” · „használja a fémek redukáló sorát a fémek tulajdonságainak megjóslására,
  tulajdonságaik alátámasztására” · „ismer eljárásokat fémek ércekből történő előállítására (vas,
  alumínium)” · (2.) „ismeri az elektrolizáló cella felépítését és az elektrolízis lényegét a
  hidrogén-klorid-oldat grafitelektródos elektrolízise kapcsán, érti, hogy az elektromos áram
  kémiai reakciók végbemenetelét segíti, példát ad ezek gyakorlati felhasználására
  (alumíniumgyártás, galvanizálás)” · (6.) „érti, hogy a fémek többsége a természetben vegyületek
  formájában van jelen, ismeri a legfontosabb redukciós eljárásokat (szenes, elektrokémiai
  redukció), ismeri a legfontosabb ötvözeteket, érti az ötvözetek felhasználásának előnyeit”.
- **Tévhitek:** az alumínium ritka fém, ezért volt drága; az elektrolízis „szétszedi az áramot”; a
  galvánelem és az elektrolizáló cella ugyanaz; az alumínium nem korrodál (valójában oxidréteg
  védi); az újrahasznosítás ugyanannyi energiát igényel, mint a gyártás.
- **Kulcsvizuál:** a **redukáló sor lépcsője** (a 07 E°-értékeivel): a fémek a lépcsőn ülnek, az
  „elektronfelvétel nehézsége” fölfelé nő. Az arany fent, „magától” is fém; a vas középen – a szén
  (szén-monoxid) le tudja hozni (nagyolvasztó); az alumínium lent – ide csak az **áram** ér le.
  Utána egy **Hall–Héroult-kád** metszete (KemCell 'elektrolizis' módban): olvadt kriolitban
  alumínium-oxid, alul olvadt alumínium, fent fogyó szénanódok, CO₂-buborékok; az elektronszámláló
  mutatja: minden Al-atomhoz 3 elektron.
- **Lépésvázlat:** 1) Tippelj: mennyi villamos energia kell egy üdítősdoboznyi (15 g) alumíniumhoz? ·
  2) Gyakori, mégis drága volt: a földkéreg 8 %-a alumínium – de csak vegyületben · 3) A redukáló sor:
  aki lent van, nehezen kap vissza elektront (07 kapcsolat) · 4) A vas: szenes redukció, Fe₂O₃ + 3 CO →
  2 Fe + 3 CO₂ · 5) Az alumíniumnál a szén kevés: kell az áram – elektrolízis, a galvánelem fordítottja
  (sósav-elektrolízis vázlata: H₂ a katódon, Cl₂ az anódon) · 6) A kád: Al³⁺ + 3 e⁻ → Al; Faraday:
  1 kg-hoz 10,7 millió coulomb · 7) Újrahasznosítás: az energia kb. 5 %-a – ezért értékes a doboz ·
  8) Bevonat és ötvözet: galvanizálás, duralumínium; az oxidréteg védelme · 9) Összefoglaló.
- **Tippelj előbb!:** az 1. lépés (energia-csúszka 0,001–10 kWh, logaritmikus), felfedés a 6.
  lépés után (≈ 0,2 kWh – egy 10 W-os LED-lámpa kb. 21 órán át).
- **Interaktív:** fémválasztó a lépcsőn (melyik redukálószer elég: szén / hidrogén / áram – a modell
  az E°-ből dönt, minőségi szabállyal); áramerősség-csúszka a kádon → kiváló tömeg időben (Faraday);
  „Új vagy újrahasznosított?” kapcsoló → energiaoszlopok; a 5. lépésben a sósav-cella pólusváltó
  gombja (melyik elektródon mi fejlődik).
- **Adatok** (ellenőrizve 2026-12-03, ahol számolt): a földkéreg tömegszázaléka: O 46,1 · Si 28,2 ·
  Al 8,23 · Fe 5,63 (CRC „Abundance of Elements in the Earth’s Crust”) · `F` = 96 485 C/mol · 1 kg Al
  = 37,06 mol → 1,073 · 10⁷ C · 4,2 V-os cellafeszültséggel *(≈, ellenőrizendő)* 12,5 kWh (elméleti
  modell) · valós villamosenergia-igény ≈ 13–15 kWh/kg *(frissítendő: International Aluminium
  Institute statisztika)* · újrahasznosítás ≈ 5 % *(ellenőrizendő: IAI / European Aluminium)* ·
  üdítősdoboz ≈ 15 g *(≈, kitalált példa)* → 15 g × 14 kWh/kg = 0,21 kWh ≈ 21 h egy 10 W-os LED-del ·
  Al₂O₃ olvadáspontja 2072 °C, a kriolitos olvadék ≈ 950–970 °C *(ellenőrizendő)* · Hall és Héroult,
  1886 (egymástól függetlenül) · E°: lásd 07.
- **Modulok:** KemCell (elektrolizáló cella; a 07-ből), KemTx v1.2 (ionegyenletek, oxidációs szám),
  KemRacs (fémrács a 8. lépés ötvözetéhez, `fem`), KemGHS (klór: tanári bélyeg).
- **Ne ismételd:** 7–8/09 (korrózió, „melyik fém bírja”, bevonat és ötvözés a rozsda ellen) – a 8.
  lépés rövid, a hangsúly az **előállításon** van; 7–8/07 (fémrács, vezetés) – csak hivatkozás;
  07 (galvánelem) – a cella-rajz ugyanaz (KemCell), de itt külső áramforrás hajt.
- **Buktatók:** a sósav-elektrolízis **tanári bemutató** (klórgáz) – csak vázlat, recept nélkül; a
  vízbontás és a hypo-előállítás nem kerül elő. A „III. Napóleon alumínium evőeszköze” csak
  `> megjegyzés:`, „a hagyomány szerint”. Az ajkai vörösiszap-katasztrófa (2010) **Döntés:**
  legfeljebb egy tárgyilagos megjegyzés forrással (a timföldgyártás mellékterméke) – áldozatok,
  képek nélkül; ha bekerül, lektor. A 4,2 V-os modellfeszültség és a valós fogyasztás eltérését a
  panel kimondja (hőveszteség, a kád fűtése).
- **Lektor:** csak ha az ajkai megjegyzés bekerül (spec `"review": ["környezeti katasztrófa"]`).

### 15 · `15-mesz` – Hogyan lesz a mészkőből mész, majd újra kő?

- **Fejléc:** `témakör: 6. Kémia az ipari termelésben és a mindennapokban`
- **Tanulási cél:** „érti a mészkőalapú építőanyagok kémiai összetételét és átalakulásait (mészkő,
  égetett mész, oltott mész), ismeri a beton alapvető összetételét, előállítását és felhasználásának
  lehetőségeit, ismeri a legfontosabb hőszigetelő anyagokat” · (5.) „ismeri a szén oxidjainak (CO,
  CO₂) a tulajdonságait, élettani hatását, valamint a szénsavat és sóit, a karbonátokat” · (6.)
  tevékenység: „A cseppkőképződés kísérleti modellezése, a cseppkő kísérleti úton történő vizsgálata”
  · (6.) „érti, hogy az ipari (vegyipari) termelés során különféle, akár a környezetre vagy szervezetre
  káros anyagok is keletkezhetnek”.
- **Tévhitek:** a habarcs „kiszárad”, mint a sár (valójában kémiailag köt, CO₂-t vesz fel); a mész
  és a mészkő ugyanaz; az oltott mész ártalmatlan, mert „csak fehér festék”; a cement CO₂-kibocsátása
  csak az égetés tüzelőanyagából jön.
- **Kulcsvizuál:** a **mész körforgása** körben: mészkő (CaCO₃) → égetés 900 °C fölött → égetett mész
  (CaO) + CO₂ ↑ → oltás vízzel (gőz, forróság) → oltott mész (Ca(OH)₂) → habarcs a falon, CO₂-t vesz
  fel a levegőből → újra CaCO₃. Minden állomáson egy tömegmérleg és egy nyíl az energiával (ΔH). A
  körön kívül egy ág: a cseppkőbarlang, ahol a CO₂-dús víz oldja, majd a csepp kiválasztja a meszet
  (KemEq-ablak: CaCO₃ + CO₂ + H₂O ⇌ Ca²⁺ + 2 HCO₃⁻).
- **Lépésvázlat:** 1) Tippelj: 1 tonna mészkő égetésekor hány kg CO₂ távozik? · 2) Mészégetés:
  CaCO₃ → CaO + CO₂, endoterm (+179 kJ/mol) – a tömeg 44 %-a gázként megy el · 3) Oltás: CaO + H₂O →
  Ca(OH)₂, erősen exoterm – a víz forrásig melegedhet; maró (GHS05) · 4) A habarcs köt: Ca(OH)₂ + CO₂ →
  CaCO₃ + H₂O – évekig tart, a friss vakolat „izzad” · 5) A kör bezárul – de a kemence tüzelőanyaga
  pluszt ad · 6) A cement és a beton: cement + homok + kavics + víz; a cementgyártás a világ CO₂-
  kibocsátásának kb. 8 %-a · 7) Cseppkő: ugyanez a reakció oda-vissza (⇌), a barlang levegőjének
  CO₂-tartalma dönt (05 kapcsolat) · 8) Összefoglaló (+ hőszigetelők egy mondatban).
- **Tippelj előbb!:** az 1. lépés (kg-csúszka 0–1000), felfedés a 2. lépésben (440 kg).
- **Interaktív:** a körön bármely állomásra kattintva a reakció részecskeszinten és egyenlettel;
  mészkőtömeg-csúszka → CaO és CO₂ tömege élőben; az oltásnál vízmennyiség-csúszka → hőmérséklet a
  modellből (forrásnál plató); a cseppkőnél a barlangi CO₂-csúszka → oldódik / kiválik.
- **Adatok** (ellenőrizve 2026-12-03; képződéshők NIST/CODATA: CaCO₃ (kalcit) −1207,6 · CaO −634,9 ·
  Ca(OH)₂ −985,2 · CO₂ −393,51 · H₂O(f) −285,83 kJ/mol): mészégetés +179,2 kJ/mol · oltás −64,5 kJ/mol ·
  karbonátosodás −114,7 kJ/mol · 1 kg CaO oltáshője ≈ 1150 kJ · M: CaCO₃ 100,09, CaO 56,08 g/mol →
  1 t mészkő → 560 kg CaO + 440 kg CO₂ · bomlási hőmérséklet (p(CO₂) = 1 bar) ≈ 900 °C *(ellenőrizendő)*
  · cementgyártás ≈ 8 % a globális CO₂-kibocsátásból (Lehne és Preston: Making Concrete Change,
  Chatham House, 2018) *(frissítendő)*.
- **Modulok:** KemTx v1.2 (állapotjel, ⇌), KemEq (cseppkő-egyensúly, a 05-ből), KemLab (kemence, hőmérő),
  KemGHS (CaO, Ca(OH)₂: GHS05, GHS07 *(ellenőrizendő a CLP-vel)*).
- **Ne ismételd:** 7–8/13 (vízkő a vízforralóban, vízlágyítás) és 7–8/11 (márványszobor savas esőben)
  – a karbonát oldódása itt a **cseppkő** felől, a vízkő csak egy mondat; 7–8/09 (égés) – az égetés
  tüzelőanyaga csak megjegyzés.
- **Buktatók:** **biztonság**: az oltás maró és forró – „tanári bemutató” bélyeg, szemvédelem; a
  meszelés otthoni munkája nem recept. A 3. lépés hőmérséklet-modellje hőcsere nélküli – „modell”.
  A cement kémiája (kalcium-szilikátok) egyszerűsítve: „a cement is mészkőből készül, agyaggal” – a
  megjegyzés mondja ki, hogy a beton kötése nem a habarcsé (hidratáció, nem karbonátosodás).
- **Lektor:** nem kell.

### 16 · `16-ozonlyuk` – Hogyan bont el egyetlen klóratom százezer ózonmolekulát?

- **Fejléc:** `témakör: 7. Környezeti kémia és környezetvédelem`
- **Tanulási cél:** „példákkal szemlélteti az emberiség legégetőbb globális problémáit (globális
  éghajlatváltozás, ózonlyuk, ivóvízkészlet csökkenése, energiaforrások kimerülése) és azok kémiai
  vonatkozásait” · „ismeri a légkört érintő globális környezeti problémák kémiai hátterét és ezen
  problémák megoldására tett erőfeszítéseket” · „ismeri a zöld kémia lényegét, a környezetbarát
  folyamatok előtérbe helyezését” · (5.) „ismeri az ózont mint az oxigén allotróp módosulatát, ismeri
  mérgező hatását (szmogban) és UV-elnyelő hatását (ózonpajzsban)” · (3.) „példát mond közismert
  halogéntartalmú szerves vegyületre (pl. kloroform, vinil-klorid, freonok, DDT, tetrafluoretén), és
  ismeri felhasználásukat”.
- **Tévhitek:** a freonok mérgezőek, azért tiltották be (épp az ártalmatlanságuk miatt terjedtek el);
  egy kis szennyezés csak kis kárt okoz (a katalitikus ciklus „megsokszorozza”); az ózonlyuk az
  üvegházhatás oka (7–8/11 már cáfolta – itt csak egy mondat); a betiltás után a lyuk azonnal bezárul.
- **Kulcsvizuál:** **a klóratom körpályája**: egy Cl-atom (zöld) a sztratoszférában egy
  körforgásban újra és újra ózont bont – minden körben egy O₃ + O → 2 O₂, a Cl visszatér. Egy
  számláló pörög (10, 100, … 100 000), amíg a Cl egy „tárolómolekulába” (HCl) nem kerül. Előtte a
  freonmolekula (CCl₂F₂, KemOrg/KemMol 3D) évekig emelkedik, és az UV letöri róla a klóratomot.
  Utána egy idővonal-grafikon: a légköri klórtartalom és az ózonlyuk mérete 1980–2060, a montreali
  jegyzőkönyvvel.
- **Lépésvázlat:** 1) Tippelj: hány ózonmolekulát bont el egyetlen klóratom? (10 / 1000 / 100 000) ·
  2) A freon: nem ég, nem mérgező, nem reagál – ezért volt „csodaanyag” (hűtők, spray-k) · 3) A
  stabilitás csapda: lebomlás nélkül feljut a sztratoszférába, évtizedekig marad · 4) Fent az UV
  leszakítja a klórt · 5) A katalitikus ciklus: Cl + O₃ → ClO + O₂; ClO + O → Cl + O₂ – a klór nem
  fogy (katalizátor, 7–8/08 kapcsolat) · 6) Miért a Déli-sarkon, tavasszal? (poláris sztratoszférikus
  felhők – egy mondat) · 7) Montreali jegyzőkönyv (1987): betiltás, és a lassú gyógyulás (≈ 2066) ·
  8) Zöld kémia: olyan anyagot tervezni, amely a használat után lebomlik – a helyettesítők is
  üvegházgázok lettek (kigali kiegészítés) · 9) Összefoglaló.
- **Tippelj előbb!:** az 1. lépés (3 gomb), felfedés az 5. lépésben a számlálóval.
- **Interaktív:** ciklussebesség- és „tároló” valószínűség-csúszka (a Cl átlagos élettartama a
  ciklusban → hány O₃ fogy; a modell a 100 000-es EPA-nagyságrendhez kalibrálva); idővonal-csúszka
  (1970–2070) a klór- és ózongörbén; freon/helyettesítő választó (CFC-12, HFC-134a, HFO-1234yf –
  légköri élettartam és ózonkárosító hatás kártyán).
- **Adatok:** egy klóratom > 100 000 ózonmolekulát bonthat el (US EPA: Basic Ozone Layer Science) ·
  CFC-12 légköri élettartama ≈ 100 év (WMO Scientific Assessment of Ozone Depletion 2022)
  *(ellenőrizendő)* · az ózonlyuk leírása 1985 (Farman, Gardiner, Shanklin, Nature) · montreali
  jegyzőkönyv 1987, a kigali kiegészítés 2016 · az antarktiszi ózonréteg várható helyreállása ≈ 2066
  (WMO/UNEP 2022 – a 7–8/11 adata) *(frissítendő)* · Molina, Rowland (1974) és Crutzen – Nobel-díj 1995.
- **Modulok:** KemOrg (freon szerkezete), KemMol (CCl₂F₂, O₃, O₂, Cl 3D), KemTx (ciklus egyenletei),
  BioPlot (idővonal-grafikon).
- **Ne ismételd:** 7–8/11 (az ózonréteg magassága, „fent pajzs, lent méreg”, ózonlyuk ≠ üvegház, a
  Dobson-egység) – itt a **mechanizmus** (katalitikus ciklus) és a **szabályozás** a téma; fiz 7–8/14
  (üvegházhatás) – csak a 8. lépés egy mondata.
- **Buktatók:** a ciklus két egyenlete **gyökös** lépés – a „klóratom” szó elég, a gyök fogalma nem
  kell. A „100 000” nagyságrend, nem pontos szám – „≈” és forrás. A grafikon adatsora (klórterhelés,
  lyukméret) csak forrással (NASA Ozone Watch, WMO) – ha nincs letöltve, „vázlat” bélyeg és
  sematikus görbe, számok nélkül. A zöld kémia példája tárgyilagos (nem reklám).
- **Lektor:** nem kell.

---

## 4. Építőkockák és gyártási sorrend

A modulszabályok a szerződés 16. fejezete szerint: egy modul **pontosan egy gazdaleckében** születik
(vagy bővül), MODUL-blokkban, API-leírással; minden más lecke **bájtra azonosan** másolja a
legfrissebb gazdától (`diff` a két blokk között). A leckeügynök a `shared/` és a `tools/` alá nem ír.

### 4.1 Átvett modulok (változtatás nélkül)

| Modul | Forrás (másolás innen) | Leckék |
|---|---|---|
| `MatText`, `MatQ` | `shared/matek/mtext.js` (`<script src>` a `lesson.js` után) – a KemTx erre épül | mind |
| `KEM_ELEMEK`, `KemTx` (v1.1 → a 05 után v1.2), `KemAtom` | `leckek/kemia-7-8/05-atom-hejak.html` (a 13 másolat azonos, ellenőrizve 2026-12-03) | mind |
| `KemMol` (v1.1 → a 02 után v1.2) | `leckek/kemia-7-8/06-molekulak.html` | 01, 03, 06, 08–13, 16 |
| `Reszecske`, `KemLab` | `leckek/kemia-7-8/01-reszecskemodell.html` | 01, 03, 05, 06, 15 |
| `KemRx` | `leckek/kemia-7-8/08-kemiai-reakcio.html` (csak a `KemRx.diagram` kell) | 04 |
| `KemRacs` | `leckek/kemia-7-8/07-ionok-kristalyok.html` | 04, 14 |
| `KemPH` | `leckek/kemia-7-8/10-sav-bazis.html` | 06 |
| `KemGHS` | `leckek/kemia-7-8/10-sav-bazis.html` | 04, 07, 09, 10, 13, 14, 15 |
| `BioPlot` (grafikon) | `leckek/kemia-7-8/04-oldodas.html` (a 21 másolat azonos) | 01, 03, 04, 05, 08, 13, 16 |

**Döntés – grafikon:** a kémia-sorozat a **BioPlot**-ot használja (a 7–8. kémia is ezt; van
logaritmikus tengelye – pH, koncentráció, izomerszám, nagyságrend –, oszlopa, jelmagyarázata), nem a
fizika 9–10 MatPlot-ját. A két modul egy leckében nem keveredik.

Függőségi sorrend a `<script>`-ben: `lesson.js` → `mtext.js` → `KEM_ELEMEK` → `KemTx` → `KemAtom` →
`KemMol` → (`Reszecske` → `KemRx`) → `KemOrg` / `KemEq` / `KemCell` → a többi → a lecke kódja.

### 4.2 Új modulok (3, mindegyik egy gazdaleckével)

#### `KemOrg` – szerves szerkezet · gazda: **08-izomeria**

Szerves molekula gráfként: beolvasás, összegképlet, kanonikus kulcs (izomer-azonosság), 2D-elrendezés,
háromféle képlet folytonos átmenettel, funkcióscsoport-felismerés, 3D-molekula a KemMol számára.
Függ: lesson.js, MatText, KemTx, KemAtom, KemMol. Szöveget csak `L.tx`/`KemTx.tx` útján ír.

```
KemOrg.parse('CC(C)C') → g          // mini-SMILES: C N O S F Cl Br I, = és # kötés, () elágazás,
                                    //   gyűrűzárás számjeggyel (C1CCCCC1), 'c' aromás gyűrű (benzol: c1ccccc1);
                                    //   implicit H a vegyértékből (C 4, N 3, O 2, S 2, halogén 1); töltés [NH3+], [O-]
   g = {atoms: [{el, h, q, x, y}], bonds: [[i, j, rend]], ring: [...], err: null | 'üzenet'}
KemOrg.formula(g) → 'C₄H₁₀'          // Hill-sorrend (C, H, majd betűrend), KemTx-kompatibilis
KemOrg.atoms(g) → {C: 4, H: 10}       // a build formula-típusával azonos eredmény
KemOrg.key(g) → 'kanonikus kulcs'     // konstitúció szerinti azonosság (fánál AHU-kód a centrumból,
                                     //   gyűrűnél kanonikus rangsorolás); elforgatott/tükrözött rajz → azonos kulcs
KemOrg.isomers(n) → [g…]             // az összes CₙH₂ₙ₊₂ váz n ≤ 10-ig (QA: 1, 1, 1, 2, 3, 5, 9, 18, 35, 75 darab)
KemOrg.layout(g, o) → g              // 2D: a leghosszabb lánc cikcakkban (120°), elágazások kifelé,
                                     //   gyűrű szabályos sokszög; o.main (főlánc atomindexei), o.flip, o.angle
KemOrg.draw(L, g, x, y, o) → {atoms: [{x, y}], box}
   o.mode   'szerkezeti' (minden atom és kötés) | 'csoportos' (CH₃–CH₂–OH) | 'vonal' (vonalábra);
            o.morph = {to: mód, p: 0..1} folytonos átmenet (a H-k behúzódnak, a C-betűk elhalványulnak)
   o.bl (kötéshossz px, alap 64) · o.s (betűméret, alap 30; az index a KemTx szabályával) · o.alpha
   o.hl  atomindexek VAGY funkcióscsoport-nevek ['OH', 'CHO', 'CO', 'COOH', 'COO', 'NH2', 'CONH', 'C=C',
         'C#C', 'O'(éter), 'X'(halogén)] → cinóber gyűrű/ív (kiemelés gyűrűvel, nem kitöltéssel)
   o.part   fn(atomindex) → szín (pl. az észter sav- és alkoholrésze) · o.k (md-kulcs a vegyjelekhez)
   o.repeat {from, to, n}  polimer ismétlődő egység: szögletes zárójel és n index (09)
KemOrg.groups(g) → [{kind: 'OH', atoms: [...]}, …]   funkcióscsoport-felismerés (a fenti nevekkel)
KemOrg.mol3d(g, o) → KemMol-molekula (Å)   ideális geometria a fáról: sp³ 109,5°, sp² 120°, sp 180°,
                                     //   anti konformáció, C–C 1,54 / C=C 1,34 / C≡C 1,20 / C–H 1,09 / C–O 1,43 /
                                     //   C=O 1,21 / O–H 0,96 Å; gyűrű csak 'benzol' és 'ciklohexán' (szék) sablonból;
                                     //   rajz: KemMol.draw(L, m, x, y, {view: 1 | 2, rot})
KemOrg.build(L, o) → B               // izomer-építő (08): o.n (szénszám), o.box; húzással kötés két C között
   B.g (az aktuális gráf) · B.valid (összefüggő, ≤ 4 kötés) · B.key · B.found (kulcsok halmaza) · B.reset()
   B.draw(o) · B.events(L) – a `L.pointer`-ből; állapota az eseménynaplóból újraszámolható (--det)
```

A 09–12 és a 16 csak a `parse`, `formula`, `layout`, `draw`, `groups`, `mol3d` függvényt használja;
a Haworth-gyűrű (12) a lecke saját kódja a KemOrg stílusával. QA a gazdában: `L.checks()` – az
`isomers(4…8)` darabszáma, a `formula` egyezése a `.md` formula-adatával, a `key` invarianciája
elforgatásra.

#### `KemEq` – egyensúly-szimulátor · gazda: **05-egyensuly**

Megfordítható reakciók tömeghatás-kinetikával, **rögzített lépésű előintegrálással** (az `enter`-kor és
eseménykor táblázatba, soha nem a képkocka `dt`-jével), részecskekép seedből: a darabszám a
determinisztikus megoldás kerekítése, az egyedi átalakulások (oda és vissza) a pillanatnyi sebességek
szerint sorsolt villanások – egyensúlyban is látszik, hogy mindkét irány zajlik. Függ: lesson.js,
KemMol (rajz), KemAtom (golyó). Nem használja a Reszecske ütközéses motorját.

```
const E = KemEq.create({
  seed: 5, dt: 1 / 200, tmax: 120,
  rooms: {gaz: {x, y, w, h, V: 1}, oldat: {x, y, w, h, V: 1}},      // „szobák” (egy szoba is lehet)
  species: {CO2g: {room: 'gaz', n0: 40, draw: 'CO2'}, CO2aq: {room: 'oldat', n0: 0, draw: 'CO2'}},
                                         // draw: KemMol-sablon vagy fn(ctx, x, y, r, faj)
  rx: [{l: {CO2g: 1}, r: {CO2aq: 1}, kf: 0.4, kb: 0.1},           // l ⇌ r; több reakció is; '∅' termék = távozik
       {l: {CO2g: 1}, r: {'∅': 1}, kf: 0, kb: 0, id: 'szelep'}],
});
E.at(t, events) → {n: {CO2g, CO2aq}, rate: [{f, b}]}   // events (időrendben): [{t, set: {kf, kb, rx: i}},
                                         //   {t, room: 'gaz', V: 4}, {t, add: {CO2aq: 10}}] – determinisztikus,
                                         //   visszafelé is (a táblázat újraszámolódik, ha egy múltbeli esemény változott)
E.series(faj, t0, t1, n) → [[t, db]]     // grafikonhoz (BioPlot.line)
E.rates(i, t0, t1, n) → [[t, f, b]]      // oda- és visszaalakulás sebessége (1/s) – a „két görbe összeér” ábra
E.flips(t0, t1) → [{t, i, from, to, x, y}]   // egyedi átalakulások a villanásokhoz (seedből, mindkét irányban)
E.eq(o?) → {CO2g, CO2aq}                  // az egyensúlyi darabszám a mostani paraméterekkel (numerikusan)
E.reset()                                 // enter(L)-ben
E.draw(L, t, o)                           // részecskék a szobákban: zárt képletű, seedből vándorló helyek;
                                          //   o.alpha · o.flash (villanás hossza, s) · o.hl(faj) · o.scale
KemEq.arrow(L, x1, y, x2, o)              // ⇌ súlyozott félnyilakkal: o.wf, o.wb (0..1, a két sebesség aránya)
                                          //   – a KemTx v1.2 eq ⇌-jét hívja, itt csak kényelmi rövidítés
```

Részecske-azonosság: A ⇌ B típusnál a részecske megmarad (helye folytonos, csak a szobája vált); több
részecskés reakciónál (A + B ⇌ C + D, N₂ + 3 H₂ ⇌ 2 NH₃) a megszűnők és a keletkezők a reakció
helyén villannak. QA a gazdában: `L.checks()` – egyensúlyban `|f − b| / f < 2 %`, a darabszám
megegyezik az `E.eq()`-val (±1), az `E.at(t)` oda-vissza léptetve azonos.

#### `KemCell` – elektrokémiai cella · gazda: **07-redoxi-galvanelem**

Galvánelem és elektrolizáló cella egy rajzolóval: két főzőpohár (vagy egy kád), elektródok, sóhíd,
vezeték, mérő/áramforrás; elektronok a vezetékben, ionok az oldatban és a sóhídban, elektród fogyása és
bevonatosodása, gázfejlődés. Zárt képletű (minden a megadott `t`-ből és `q` töltésmennyiségből).
Függ: lesson.js, KemTx (feliratok, ionok), KemAtom (`sphere`), KemLab (főzőpohár-stílus – a KemLab
függvényeit hívja, nem másolja).

```
const C = KemCell.layout({x, y, w, h, kind: 'galvan' | 'elektrolizis' | 'kad',
                          left: {el: 'Zn', ion: 'Zn²⁺', sol: '#…', gas: null},
                          right: {el: 'Cu', ion: 'Cu²⁺', sol: '#…', gas: null},   // gas: 'H₂' | 'Cl₂' | 'O₂' | 'CO₂'
                          bridge: true, device: 'V' | 'izzo' | 'telep' | null})
   → {anode: {x, y0, y1, side}, cathode: {...}, wire: [[x, y]…], bridge: [[x, y]…], box}
KemCell.draw(L, C, o)        // edények, oldatok, elektródok, sóhíd, vezeték, eszköz; o.labels: {anod, katod, hid,
                             //   eszkoz, bal, jobb} → {s, k}; o.closed (zárt áramkör), o.a
KemCell.electrons(L, C, t, o)   // pöttyök a vezetékben az anódtól a katód felé; o.I (0..1 sebesség), o.dir
KemCell.ions(L, C, t, o)        // kationok a katód, anionok az anód felé (oldat + sóhíd); o.I, o.show
KemCell.plate(L, C, q, o)       // q (0..1): az anód vékonyodik, a katód vastagodik (bevonat színe: o.coat)
KemCell.bubbles(L, C, t, o)     // gázbuborékok a megadott elektródon
KemCell.emf(an, cat, E0) → V    // E°(katód) − E°(anód); E0 = {Zn: −0,76, …} a .md-ből
KemCell.mass(I, t, M, z) → g    // Faraday: I · t · M / (z · F) – a 14 élő tömegéhez
```

QA a gazdában: a feszültségkijelzés = `emf` (az adatokkal), elektronok csak a vezetékben, ionok csak az
oldatban/sóhídban (`L.checks()`: a pöttyök helye a geometriából), nyitott áramkörnél nincs mozgás.

### 4.3 Bővítések (visszafelé kompatibilisek, egy-egy gazdával)

#### `KemTx` v1.2 · gazda: **05-egyensuly**

- `KemTx.eq` és `KemTx.check` elfogadja a **⇌** (és `<=>`) jelet: vektoros, két félnyíl (felül jobbra,
  alul balra); új opciók `o.wf`, `o.wb` (0..1, a két félnyíl vastagsága – az egyensúly eltolódásának
  jelzése), `o.acF`, `o.acB` (színük). A `check` a ⇌-et nyílként kezeli.
- **Állapotjel:** a tag végén `(g)`, `(f)`, `(sz)`, `(aq)` – 0,6-os méretben, az alapvonalon, halvány
  tintával; `o.state: false` elrejti. A `parse`/`check` levágja (az atomszámba nem számít).
- **Oxidációs szám:** `KemTx.ox(L, s, x, y, o) → {x, y, w, h, marks: [{el, ox, x, y}]}` – a képlet
  vegyjelei fölött kisebb (0,55×), kékeszöld számok, előjel **elöl** (+3, −2, 0); `o.ox`: tömb
  vegyjelenként, vagy `'auto'` (elem 0; O −2 (peroxid nem); H +1 (fémhidrid nem); F −1; 1. csoport +1;
  2. csoport +2; a maradék a töltésből, ha egyértelmű – különben `null` és `console.error`).
- Az 1.1-es hívások változatlan képet adnak (QA: a 7–8. leckék egyike a v1.2 blokkal is hibátlan).

#### `KemMol` v1.2 · gazda: **02-molekulaalak**

- Új sablonok (kísérleti gázfázisú geometria, NIST CCCBDB): `BF3`, `BeCl2`, `CCl4`, `CHCl3`, `CH2O`,
  `HCN`, `H2S`, `HF`, `H3O+`, `NH4+`, `CCl2F2`, `C2H4`, `C2H2`.
- `KemMol.EN[el]` – elektronegativitás (alap: iskolai egytizedes Pauling-értékek, a lecke a `.md`-ből
  felülírhatja); `KemMol.vsepr(nKötő, nNemkötő) → {shape: 'linearis' | 'sikharomszog' | 'tetraeder' |
  'piramis' | 'V-alak', angle, dirs: [[x, y, z]…]}`.
- `KemMol.draw` új opciói: `o.en` (0..1: a kötés színe az EN-különbség szerint tintából cinóberbe),
  `o.delta` (0..1: δ+ / δ− jelek az atomok mellett, `o.deltaK` kulcs), `o.lobes` (0..1: a nem kötő
  elektronpárok 3D-lebenyként – a „lufimodell”), `o.dip` (0..1: kötésdipólus-nyilak és eredő; a nyíl
  konvenciója `o.dipConv: 'kemikus' | 'fizikus'`, alap kémikus).
- `KemMol.dipole(mol) → [x, y, z]` – az eredő a kötésdipólusok vektorösszegéből (EN-különbség ×
  irány; modellegység, nem debye – a panel így mondja).

### 4.4 Gyártási sorrend – párokban (legfeljebb 2 párhuzamos lecke)

Minden kör két lecke, két ügynök, leckénként egy commit. Egy körben a két lecke **nem bővítheti
ugyanazt** a modult; a felhasználó lecke csak olyan modult vesz át, amelynek a gazdája egy korábbi
körben már commitolva van.

| Kör | Lecke A | Lecke B | Új / bővített modul | Átvesz (korábbi körből) |
|---|---|---|---|---|
| 1 | **08-izomeria** (3) | **05-egyensuly** (3) | KemOrg (08) · KemEq, KemTx v1.2 (05) | – (csak 7–8-as modulok) |
| 2 | **02-molekulaalak** (3) | **07-redoxi-galvanelem** (3) | KemMol v1.2 (02) · KemCell (07) | KemTx v1.2 |
| 3 | 06-sav-bazis (2) | 09-eten-polimer (2) | – | KemMol v1.2, KemTx v1.2 · KemOrg |
| 4 | 10-alkohol-ecet (2) | 14-aluminium (2) | – | KemOrg, KemMol v1.2 · KemCell, KemTx v1.2 |
| 5 | 11-eszter-amin (2) | 13-ammonia (2) | – | KemOrg, KemEq, KemTx v1.2 · KemEq, KemTx v1.2 |
| 6 | 03-masodrendu-kotesek (2) | 04-termokemia (2) | – | KemMol v1.2 · KemTx v1.2 |
| 7 | 01-mol (2) | 12-szenhidratok (3) | – | KemTx v1.2 · KemOrg |
| 8 | 15-mesz (2) | 16-ozonlyuk (2) | – | KemEq, KemTx v1.2 · KemOrg, KemMol v1.2 |

Indoklás: az 1. kör a két legtöbbször használt új modul gazdája (KemOrg: 6 lecke, KemEq: 4 lecke +
a ⇌, amely 6 leckében kell). A 2. kör a két kisebb modul (KemMol-bővítés: 5 felhasználó, KemCell: 2) –
a 07-nek kell a 05 `KemTx.ox`-a. A 3–5. kör párjai egy-egy modult próbálnak ki „másik kéz alatt”
(a 09 a KemOrg-ot, a 14 a KemCell-t, a 11 és a 13 a KemEq-et). A 01 modulfüggetlen, ezért kerülhet
későre; a 12 a KemOrg legnehezebb (gyűrűs) felhasználója, a 08 és a 10 tapasztalata után jön.

**A koordinátor teendője körönként:** (1) a gazdalecke commitja után a modulblokk API-jának átnézése
és rögzítése (a következő kör ügynökei innen másolnak); (2) `diff` a felhasználó leckék modulblokkjai
és a gazda között; (3) bővítési igény (a jelentésekből) csak a gazdában, új verziószámmal, és a
korábbi felhasználók frissítése külön, egyeztetett lépésben. Ha egy gazdalecke elakad, a ráépülő
pár a következő körre csúszik, a helyére egy modulfüggetlen lecke (01, 03, 04) lép előre.

---

## 5. Szerkesztői elvek – eltérések és kiegészítések

Alap: `pilot/kemia-7-8/terv.md` 5. fejezet (a három szint egységes jelölése, a modell becsületessége,
antropomorfizmus helyett energia, kemofóbia ellen felelősen, tévhit-lépés minden leckében) és a
szerződés 13. fejezete (biztonsági elv, magyar nevek, atomszínek). Ami a 9–10.-ben **más vagy új**:

1. **Hangnem.** Tegező, kérdező, gimnazistáknak: lehet egy mondat „miért van ez így?” mélységig,
   de egy lépés egy gondolat (≤ 55 szó, cél 40–50). Minden leckében **legalább egy élő számolás**
   (csúszka → a vászon számol), a képlet egyszer `képlet:` sorban, a betűk jelentése egy mondatban.
2. **Mennyiségek és jelölés** (**Döntés**, a hazai tankönyvek szerint; a tanár a `### Feliratok`-ban
   átírhatja): anyagmennyiség `n`, mértékegysége **mol** – a szövegben a neve **mól** (AkH.: „1 mól
   víz”, de „2,5 mol”); moláris tömeg `M` (g/mol); részecskeszám `N`; Avogadro-szám `N_A` = 6,022 · 10²³
   1/mol (a tanterv „Avogadro-szám”-ot ír – az SI neve Avogadro-állandó, egy megjegyzésben); moláris
   térfogat `V_m` = 24,5 dm³/mol (25 °C, 101,325 kPa – „standardállapot” a tankönyvi értelemben);
   anyagmennyiség-koncentráció `c` (mol/dm³; az „M” rövidítést nem használjuk); reakcióhő `ΔH`
   (kJ/mol, a felírt egyenletre); standardpotenciál `E°` (V). Mennyiség dőlt, egység és vegyjel
   álló; tizedesvessző, valódi mínusz, normálalak `6,022 · 10²³` (szerződés 23. fejezet szerint).
   A koncentrációt szögletes zárójellel csak a pH képletében írjuk: `pH = −lg [H₃O⁺]`.
3. **Egyenlet, ⇌ és állapotjel – most már kell.** A tanterv szerint a tanuló „a kémiai reakciókat
   szimbólumokkal írja le”, ezért a **képletes egyenlet az elsődleges**; szóegyenlet csak új,
   ismeretlen nevű anyagoknál (szerves vegyületek első előfordulása), egyszer. A **⇌** csak valódi
   egyensúlynál (05, 06 autoprotolízis, 11, 13, 15 cseppkő); máshol →. **Állapotjel** `(g)`, `(f)`,
   `(sz)`, `(aq)` kötelező a termokémiai egyenletben (04) és ahol a fázis maga a lényeg (05: CO₂(g) ⇌
   CO₂(aq), 15); máshol elhagyjuk, hogy a képlet olvasható maradjon. Ionegyenlet (Zn + Cu²⁺ → Zn²⁺ +
   Cu) a redoxi- és sav-bázis-leckékben; a töltésmérleg is egyezzen.
4. **Oxidációs szám** (07, 14): a vegyjel **fölött**, kisebb, kékeszöld, az előjel **elöl** (+3, −2, 0)
   – az ion töltése a vegyjel jobb felső sarkában, az előjel **hátul** (Fe³⁺). A különbség a 07-ben
   tévhit-lépés. Vegyületnévben római szám: vas(III)-oxid.
5. **Szerves képletek** (08–12, 16): első előfordulásnál mindig a **szerkezeti képlet** (minden atom),
   utána morffal a **csoportos** (CH₃–CH₂–OH), és csak a 08 után a **vonalábra** (a tanterv szava:
   „A konstitúciós képlettől a vonalábráig”). Vonalábrán a heteroatom és a rajta lévő H mindig
   kiírva (–OH, –NH₂), a szénlánc cikcakk 120°-kal. A funkciós csoport kiemelése cinóber gyűrű/ív
   (nem kitöltés – az oxigén piros). Nevek a hazai nevezéktan szerint, a tanterv alakjában: etén,
   acetilén, etanol, metanol, etanal (acetaldehid), aceton, ecetsav, etil-acetát, dimetil-éter,
   trimetil-amin, 2,2,4-trimetilpentán (izooktán), szőlőcukor (glükóz) – a köznapi név zárójelben
   egyszer.
6. **3D-molekula.** Kis molekulánál (≤ ~20 atom) húzással forgatható KemMol-modell (pálcika ↔
   kalotta csúszka), mélységi rendezéssel; nincs WebGL. A 3D-nézet induló szöge olyan, hogy a lényeg
   (szög, sík, lánc) **forgatás nélkül** is látsszon – a QA a nyugalmi képet fotózza.
7. **Modell-bélyegek.** „modell” (szimulációs egyszerűsítés: KemEq-sebességek, ideális gáz, hőcsere
   nélküli hőmérő), „becslés” (extrapoláció, 03), „vázlat” (nem méretarányos ábra, pl. reaktor,
   kád), „kitalált adat” (+ `<!-- kitalált példa -->`). A bélyeg a `KemGHS.stamp` `'szemleltetes'`
   stílusa, a szövege a `.md`-ből.
8. **Biztonság – kiegészítés a 7–8.-hoz.** Csak **tanári bemutató** bélyeggel, recept (mennyiség,
   lépéssor) nélkül: brómos víz (09), ezüsttükörpróba (10), szökőkút-kísérlet (13), sósav-elektrolízis
   és klór (14), égetett mész oltása (15), réz-szulfát-oldatos kísérletek (07), NaOH oldása (04).
   **Nem részletezzük:** a nátrium-azid kezelését (01 – csak „mérgező”), az ammónium-nitrát más
   felhasználását (04, 13 – egy tárgyilagos mondat legfeljebb), a házi pálinkafőzést (10 – vitakérdés,
   nem útmutató), a metanol „halálos adagját” (forrás és lektor nélkül nincs szám). Otthoni kísérlet
   csak konyhai anyagokkal: ezüstkanál-tisztítás alufóliával és szódabikarbónával (07), szódás
   palack (05), ecet és szódabikarbóna (06). Egészségügyi állítás (gyomorégés, mérgezés) csak
   forrással és lektorral; a helyes cselekvés: 112, orvos, gyógyszerész. Áldozat-, sérülés- vagy
   robbanásanimáció nincs (a légzsák felfúvódása sematikus).
9. **Tudománytörténet** (Avogadro, Haber és Bosch, Hall és Héroult, Molina és Rowland): egy mondat
   vagy `> megjegyzés:`, legendánál „a hagyomány szerint”. Portré nincs. A Haber-életmű hadi oldala
   egy tárgyilagos mondat legfeljebb.

---

## 6. Build- és szerződés-kiegészítési igények

### 6.1 A helyzet (próbalecke a scratchpadon, 2026-12-03)

A `tools/build_lesson.py` egy `"chem": true` próbaleckén:

- **Működik:** `formula` és `equation` adat ionokkal (`CH3COOH + H2O → CH3COO^- + H3O^+` – atom- és
  töltésmérleg ✓); `number` adat a `g/mol`, `mol/dm³`, `kJ/mol` (negatívval), `dm³/mol`, `1/mol`, `mol`
  egységekkel; normálalak (`1,0 · 10^−14`, `6,022 · 10^23 1/mol`); `series`; a panelen a ⇌ szövegként
  megmarad, a képletek `<sub>`/`<sup>`-t kapnak; `` `n = m/M` ``, `[[m/M]]` és a `képlet:` sor kémialeckében
  is működik. A **⇌ glifje** a fontkészletben megvan (Noto Sans Math, mindhárom családban – a
  `shared/lesson.css` unicode-range-ei szerint).
- **Nem működik:**
  1. `equation` adatban a **⇌** hiba („a reakcióegyenletben nyíl áll (→ vagy ->), nem = vagy ⇌”);
  2. **állapotjel** az `equation`/`formula` adatban hiba (`H2(g)`: „váratlan jel g”);
  3. a panelen és a feliratban az ASCII **`Na^+(aq)`** nem alakul át (marad `Na^+(aq)`), a Unicode
     `Na⁺(aq)` igen;
  4. a backtick-képletben (`` `pH = -lg[H_3O^+]` ``) a **vegyjelek és a „pH” dőltek** lesznek (*pH*,
     *H*₃*O*⁺, *NH*₃) – kémiában a vegyjel és a pH álló;
  5. **kristályvíz** (`CuSO4·5H2O`) a `formula` adatban hiba;
  6. az `…egyenlet` végű kulcsú feliratra a build figyelmeztet, ha nincs benne `→` – a ⇌-es egyenletre is
     szólna;
  7. a `"math"` és a `"chem"` egyszerre nem lehet `true` (ez **rendben van**: a kémialeckéhez nem kell a
     `"math"`, a fenti képletjelölés enélkül is működik).

### 6.2 Igények a `tools/build_lesson.py`-hoz (pontos leírás – a szkriptet ez a terv nem módosítja)

> **Állapot (2026-12-03):** B1–B7 kész (build-bővítés, lásd szerződés 24. fejezet és a szkript fejléce); a meglévő 226 lecke `.content.js`-e bájtra változatlan. A lenti „átmeneti megoldás” már nem kell.

| # | Igény | Viselkedés | Prioritás / ki használja |
|---|---|---|---|
| B1 | `equation`: **⇌** és `<=>` | a nyílkeresés `→|->|⇌|<=>`; kimenet `"rev": true`, a `s` szövegben `⇌`; mérlegellenőrzés változatlan; a hibaüzenet csak `=`-re marad | magas · 05, 06, 11, 13, 15 |
| B2 | **Állapotjel** `formula`/`equation` tagon | a tag végén `(g)`, `(f)`, `(sz)`, `(aq)` (kisbetű, ezek pontosan) levágva elemez, kimenet tagonként `"state": "g"`, a `s` szövegben megmarad; a `formula` adatban ugyanígy. Más zárójeles utótag továbbra is hiba | magas · 04, 05, 15 |
| B3 | ASCII-ion + állapotjel a szövegben | `Na^+(aq)`, `SO4^2-(aq)` → `Na⁺(aq)`, `SO₄²⁻(aq)` (panel: `<sup>`), mint a Unicode-alaknál; `info:` sor | közepes · 04, 05, 06 |
| B4 | **Kémiailag tudatos `…` képlet** `"chem"` leckében | a backtick-képletben (1) a `pH`, `pOH`, `lg`, `ln` álló; (2) a szögletes zárójelben és a `c(…)`, `n(…)`, `m(…)`, `M(…)`, `N(…)`, `V(…)` zárójelében álló érvényes képlet (`H3O^+`, `H_3O^+`, `NH3`, `CO2`) **álló** vegyjelekkel, valódi indexszel; (3) a többi betű változatlanul dőlt (`n = m/M`). A JS-oldal (`MatText.parse` `{chem: true, math: true}`) ugyanígy – a `tools/tests/mx-cases.js` próbaesetei bővüljenek. | magas · 01, 04, 06, 14 |
| B5 | Kristályvíz a `formula`-ban | `CuSO4·5H2O` (vagy `* 5 H2O`) → atomok összeadva, `s`: `CuSO₄ · 5 H₂O` | alacsony · tartalék (rézgálic) |
| B6 | `…egyenlet` kulcsú felirat-figyelmeztetés | `→` **vagy** `⇌` elfogadva | B1-gyel együtt |
| B7 | Egység-álnevek | `mol/dm3` → `mol/dm³`, `dm3/mol` → `dm³/mol`, `g/dm3` → `g/dm³` (`UNIT_ALIASES`), a feliratban is | alacsony |

Amíg B1–B4 nincs kész, a lecke **átmeneti megoldása** (24. fejezet): a ⇌-es vagy állapotjeles
egyenlet `### Feliratok` alatti Unicode-szöveg (pl. `- egyensúly egyenlet: CO₂(g) ⇌ CO₂(aq)`), a
mérlegét a lecke `L.checks()`-ben `KemTx.check`-kel ellenőrzi (a v1.2 már érti a ⇌-et és az
állapotjelet), és a `.md` `<!-- -->` megjegyzése jelzi, hogy build-ellenőrzés nincs rajta; a
backtick-képletben a vegyjelet és a pH-t `"…"` közé tesszük (álló szöveg), vagy a képletet a
backtick-en kívül írjuk (`H3O^+` a sima szövegben helyes). A B1–B4 elkészülte után a koordinátor
a leckéket `equation`-adatra állítja át.

### 6.3 QA-kiegészítés (`tools/qa_lesson.py`) – javaslat

- **Q1** (alacsony): kémialeckében figyelmeztetés, ha a vásznon `L.tx`-szel írt szövegben Unicode
  alsó index (₀–₉) van – a képletet a `KemTx`/`MatText` szedje (a mostani glifpróba ezt nem jelzi, mert
  a glif megvan).
- **Q2:** a meglévő `--det`, `--states` és `L.checks()` elég; új kapcsoló nem kell.

---

## 7. Lefedettség

| Témakör (óra) | Leckék | Fontos, **nem lefedett** tanulási eredmény / fejlesztési feladat |
|---|---|---|
| 1. Az anyagok szerkezete és tulajdonságai (14) | 01, 02, 03, (04: oldódás, hidrátburok) | **a radioaktivitás és a radioaktív izotópok felhasználása** (fiz 9–10/11 lefedi; az izotóp csak a 01-ben); a Bohr-modell és a periódusos rendszer (7–8/05); **az ionok és az ionrács, az összetett ionok képlete** (7–8/07 – az összetett ionok csak a 06, 13, 15 egyenleteiben); a fémes kötés és az atomrács (7–8/07); a **tömegkoncentráció és a tömegszázalék számolása** (a mol/dm³ a 05-ben és a 06-ban szerepel); a halmazállapotok összevetése (7–8/01) |
| 2. Kémiai átalakulások (20) | 04, 05, 06, 07, (14: elektrolízis, 13: egyensúly) | a reakciók csoportosítása (csak a 05 egy lépésében); a reakciósebesség és az „egy tényező” elve (7–8/08 és a 13 katalizátora); **a többértékű savak közömbösítési görbéje**; az akkumulátor, a tüzelőanyag-cella (Oláh György) és az „elektromos autó 0 % emisszió” vita; a vízbontás, a cink-jodid és a hypo elektrolízise |
| 3. A szén egyszerű szerves vegyületei (25) | 08, 09, 10, 11, (16: freon) | a metán szempontrendszeres jellemzése csak a 08 egy lépésében; a halogénezett vegyületek közül a DDT, a kloroform (csak felsorolás); a formaldehid tulajdonságai (a 10 egy mondata); a foszfatidok, viaszok (a 11 egy mondata) |
| 4. Az életműködések kémiai alapjai (9) | 12, (11: zsír mint észter, amidkötés) | **a fehérjék szerkezete (elsődleges–negyedleges), a denaturáció és a kicsapás**; az aminosavak; a lipidek részletesen; az enzimek (csak a 12 „ollója”) |
| 5. Elemek és szervetlen vegyületeik (17) | 13, 14, (07: redukáló sor, 15: karbonátok, 16: ózon) | **a hidrogén (durranógáz), a halogének (klór, HCl, NaCl), a kén, a kén-dioxid és a kénsav, a foszfor és a gyufa**; a gyémánt és a grafit (7–8/07), a szén-monoxid (7–8/09); az alkáli- és alkáliföldfémek reakciói; a fémvegyületek listája (NaCl, Na₂CO₃, Na₃PO₄, Ca₃(PO₄)₂, CuSO₄) |
| 6. Kémia az ipari termelésben és a mindennapokban (12) | 15, (14: fémek előállítása, 13: műtrágya, 09: műanyag, 08: üzemanyag) | **mérgek és a dózis, tudomány és áltudomány**; az élelmiszerek összetevői és címkéje, az E-számok; a gyógyszerek; a növényvédő szerek (bordói lé); a bioüzemanyagok; a mosószerek és a vízkeménység (7–8/13); az élvezeti szerek, drogok, dopping (szándékosan kihagyva, 1. fejezet) |
| 7. Környezeti kémia és környezetvédelem (5) | 16, (15: cement-CO₂, 14: újrahasznosítás) | a természetes vizek és a víztisztítás (7–8/12); a talaj; **a hulladék és a szemét**; a XX. század környezeti katasztrófái (projekttéma) |

A sáv általános céljai közül jól lefedett: a szerkezet → tulajdonság gondolkodás (02, 03, 08, 10, 11,
12), az egyensúly és az energia mennyiségi szemlélete (04, 05, 13), a mindennapi kontextus. Gyengén
lefedett: a kísérletezés (a leckék csak bemutatják), a vita- és prezentációs feladatok (a leckék
alapot adnak: 10 – pálinkafőzés, 13 – műtrágyázás, 14 – újrahasznosítás).

**Tartalék-jelöltek** (fontossági sorrendben, ha a pilot után folytatódik a sor):

1. `feherjek` – „Miért nem lesz újra átlátszó a megfőtt tojásfehérje?” – aminosavak, a szerkezet
   szintjei, denaturáció, kicsapás (4.; KemOrg, KemMol).
2. `meregek-dozis` – „Mitől méreg a méreg – és mi marad a százszoros hígításban?” – a dózis szerepe,
   természetes és szintetikus mérgek, a homeopátiás hígítás molekulaszáma (12C → 10⁻²⁴) mint tudomány
   és áltudomány kérdése (6.; lektor kell).
3. `gyufa-ken` – „Hogyan gyullad meg a gyufa?” – vörösfoszfor, Irinyi János, kén és kén-dioxid,
   kénsav (5.).
4. `asvanyviz-koncentracio` – „Mennyi kalcium van egy pohár ásványvízben?” – mg/dm³, mmol/dm³,
   tömegszázalék a címkéről (1.).
5. `halogenek-klor` – „Miért szagos az uszoda?” – klór, hypo, HCl, NaCl; fertőtlenítés (5., 6.).
6. `hulladek` – „Mi lesz a szemétből?” – hulladék és szemét, szelektív gyűjtés, lebomló műanyag (7.).

**Meglévő anyagok** (saját ismeret, nincs ellenőrizve): PhET (*Molecule Shapes*, *Molecule
Polarity*, *Reactants, Products and Leftovers*, *Acid-Base Solutions*, *pH Scale*, *Build a
Molecule*), részben magyarul; az NKP 9–10. kémia digitális tankönyvei. A mi változatunk magyar,
kivetítésre optimalizált, és egy-egy tévhitre és élő számolásra épül.
