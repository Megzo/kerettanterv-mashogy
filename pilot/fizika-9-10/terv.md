# Pilot: Fizika 9–10. (gimnázium) – a leckesor terve

Forrás: [`kerettanterv/fizika/9-10.md`](../../kerettanterv/fizika/9-10.md) (NAT 2020, 4 évfolyamos
gimnázium, 15 témakör, 170 óra). Az idézetek szó szerint onnan valók. A lecke-formátum:
[`leckek/SZERZODES.md`](../../leckek/SZERZODES.md) – az 1–10., a 16. és a **23.** (Fizika 9–10.) fejezet;
a képletjelölés a 12. fejezet szerint.

> **Kapcsolat a meglévő sorozattal.** A Fizika 7–8. (16 lecke, `leckek/fizika-7-8/`) elkészült. A két sáv
> kulcsvizuálja **nem ismétlődhet**: minden brief „Ne ismételd” sora megmondja, mit kell elkerülni. A 9–10.
> ott kezd, ahol a 7–8. abbahagyta: **kvantitatív modell** (egyenlet + valódi szimuláció), nem csak jelenség.

## 1. Bevezető

A pilot **12 leckéje** a 15 témakörből 12-t fed le elsődlegesen, kettőt részben (6., 7.); egy témakör (12.
Képek és látás) kimarad, mert a 7–8. sorozat három leckéje (10, 11, 13) már lefedi a magját (7. fejezet).
Egy lecke ≈ 14 tanóra anyagából egy „kulcsjelenet”.

**Célcsoport: 15–16 évesek, gimnázium.** A kerettanterv kifejezetten **nem képletközpontú** („elkerülhető a
főleg képletekre koncentráló … elméleti fizika szemléletű képzés”), de kéri a „legfontosabb fogalmak és
törvények helyes megértését” és „egyszerű számításokat”. Ezért:

1. **Jelenségből modell.** Minden lecke egy megfogható, meglepő helyzettel indul (ejtőernyős, tűzpumpa,
   madár a vezetéken), és a végén kimondja a törvényt képlettel is – egy-két képlet leckénként, nem több.
2. **Valódi modell, nem díszlet.** A vásznon a mozgást/mezőt a fizikai egyenlet számolja (pl. a hurok
   tetején `v ≥ √(g · R)`, a fotonenergia `E = h · f`, a bomlás `N = N_0 · (1/2)^(t/T)`). Minden kiírt szám a
   lefuttatott modellből jön. Ami egyszerűsítés, „modell” bélyeget kap, és a panel kimondja, mit hagy ki.
3. **„Tippelj előbb!”** pillanat és **tévhit-lépés** minden leckében; a tévhitet a vásznon a szimuláció
   cáfolja (pl. a nehéz és a könnyű ejtőernyős, az erős vörös fény).
4. **Grafikon** ott, ahol a tanterv kéri („grafikonokat értelmez”): élő x–t, v–t, U–t, N–t görbe a jelenet
   mellett, a **MatPlot** modullal (5.1).

**Mit hagyunk ki?** Mérést, kísérletezést, kiselőadást, adatgyűjtést, tudománytörténeti anyaggyűjtést (tanórai
tevékenység); és amit a 7–8. már jól megcsinált (inga, fékút, rakéta, áramkör alapjai, Joule-hő, földelés,
FI-relé, lencse és szem, színek, szivárvány, üvegház, Föld forgása, holdfázisok).

**Gyártás.** Mind a 12 lecke **egyszerre, párhuzamosan**, leckénként egy ügynökkel (5.3). Nincs
„referencia előbb, átvevők utána” sorrend: a kész MatPlot/MatText modult mindenki bájtra azonosan veszi át;
az egyetlen új modul (FizVec) csak a gazdaleckéjében születik.

## 2. A leckék

| # | slug | fő kérdés – téma („wow”) | témakör | nehézség |
|---|---|---|---|---|
| 01 | `01-szabadeses` | Mekkora sebességgel csapódik be? – szabadesés, egyenletesen gyorsuló mozgás (stroboszkópkép: 1 : 3 : 5 : 7) | 1 | 2 |
| 02 | `02-korbol-rezges` | Mi köze a körhintának a rugóhoz? – körmozgás, centripetális gyorsulás, rezgés (a körmozgás árnyéka rezeg) | 2 | 2 |
| 03 | `03-ejtoernyo` | Miért nem gyorsul tovább az ejtőernyős? – Newton-törvények, eredő erő, közegellenállás | 3 | 2 · **FizVec gazda** |
| 04 | `04-hullamvasut` | Milyen magasról kell indulni, hogy átjusson a hurkon? – munka, energiamegmaradás, munkatétel, teljesítmény | 4 (+7) | 2 |
| 05 | `05-tuzpumpa` | Meggyújtható-e a vatta egy pumpával? – belső energia, a hőtan első főtétele, megfordíthatatlanság | 5 (+6) | 3 |
| 06 | `06-villam` | Hová csap a villám, és miért véd az autó? – töltés, Coulomb-törvény, mező, csúcshatás, árnyékolás | 8 | 3 |
| 07 | `07-madar-vezetek` | Miért nem rázza meg az áram a madarat? – feszültség mint potenciálkülönbség, soros és párhuzamos kapcsolás | 9 | 2 |
| 08 | `08-generator-trafo` | Hogyan jut el az erőmű árama a konnektorig? – indukció, generátor, váltakozó áram, transzformátor | 10 | 3 |
| 09 | `09-radiohullam` | Miért más hosszú az FM-antenna, mint a wifié? – elektromágneses hullám, `c = λ · f`, spektrum, moduláció | 11 | 2 |
| 10 | `10-fotoeffektus` | Miért nem üt ki elektront a legerősebb vörös fény sem? – foton, fényelektromos jelenség | 13 | 2 |
| 11 | `11-felezesi-ido` | Mikor bomlik el ez az atom? – radioaktív bomlás, felezési idő, sugárzások, sugárvédelem | 14 | 2 |
| 12 | `12-newton-agyuja` | Miért nem esik le az űrállomás? – tömegvonzás, körsebesség, szökési sebesség, súlytalanság | 15 (+2) | 2 |

Nehézség = gyártási nehézség (1 egyszerű – 3 összetett szimuláció vagy kényes pontosság).
Lektort kér: **07** (érintésvédelem), **11** (sugárvédelem), **05** (gyulladási hőmérséklet) – 3. fejezet.

---

## 3. Briefek

Minden brief: **Fejléc** · **Tanulási cél** (a kerettanterv sorai idézve) · **Tévhitek** · **Kulcsvizuál** ·
**Lépésvázlat** (6–9 lépés, az utolsó összefoglaló) · **Interaktív** · **Adatok** (a `### Adatok` rétegbe;
ezek vezérlik az animációt) · **Modulok** · **Ne ismételd** · **Buktatók** · **Lektor**.
A számpéldák Pythonnal ellenőrizve (2026-12-02); a gyártó ügynök a saját példáit is ellenőrizze, és a `.md`
végén `<!-- Fizikai ellenőrzés: … -->` megjegyzésben rögzítse (23. fejezet).

Fejléc minden leckében (a témakör címe szó szerint a kerettantervből):
`tantárgy: Fizika · évfolyam: 9–10. · témakör: N. <témakör címe>`.

### 01 · `01-szabadeses` – Mekkora sebességgel csapódik be? – szabadesés, egyenletesen gyorsuló mozgás

- **Fejléc:** `témakör: 1. Egyszerű mozgások`
- **Tanulási cél:** „helyesen használja az út, a pálya és a hely fogalmát, valamint a sebesség, átlagsebesség,
  pillanatnyi sebesség, gyorsulás, elmozdulás fizikai mennyiségeket a mozgás leírására” · „ismeri a szabadesés
  jelenségét, annak leírását, tud esésidőt számolni, mérni, becsapódási sebességet számolni” · „egyszerű
  számításokat végez az állandó gyorsulással mozgó testek esetében”.
- **Tévhitek:** a nehezebb test gyorsabban esik; a sebesség és a megtett út arányos az idővel (kétszer annyi
  idő → kétszer annyi út); a pillanatnyi sebesség = átlagsebesség; a pálya legfelső pontján a gyorsulás 0.
- **Kulcsvizuál:** bal oldalt függőleges „stroboszkópfelvétel”: a golyó 0,1 s-onként felvillanó képei egyre
  távolabb – a közök aránya **1 : 3 : 5 : 7**; jobb oldalt szinkronban élő **x–t** (parabola) és **v–t**
  (egyenes) grafikon, a v–t alatti terület kitöltődik = megtett út.
- **Lépésvázlat:** 1) Tippelj: 20 m-ről mennyi idő alatt esik le, és milyen gyorsan csapódik be? (csúszka a
  tipphez) · 2) Stroboszkópkép: egyre nagyobb közök (1 : 3 : 5 : 7) · 3) v–t grafikon: egyenes, a meredeksége
  a gyorsulás `g` · 4) Az út a v–t alatti terület → `s = g/2 · t²` · 5) Becsapódási sebesség `v = √(2 · g · h)`,
  km/h-ban is · 6) Tévhit: nehéz és könnyű – légüres csőben és a Holdon (Apollo 15: kalapács és toll) együtt ·
  7) Feldobás: felfelé lassul, a csúcson v = 0, de a = g (v–t egyenes átmegy a nullán) · 8) Összefoglaló.
- **Interaktív:** magasság-csúszka (1–100 m), bolygóválasztó (Föld / Hold / Mars); „Felvillanás” gomb (új
  stroboszkópsor); a 7. lépésben a feldobási sebesség csúszkája (0–20 m/s).
- **Adatok:** `g` = 9,81 m/s² · Hold 1,62 m/s² · Mars 3,71 m/s² · stroboszkóp-köz 0,1 s · példamagasságok 20 m →
  2,02 s, 19,8 m/s (71 km/h); 30 m → 2,47 s, 24,3 m/s (87 km/h); 45 m → 3,03 s, 29,7 m/s (107 km/h).
- **Modulok:** MatPlot + MatText (5.1) – a két grafikon. A golyó és a stroboszkóp saját kód.
- **Ne ismételd:** 7–8/02 (golyó a félcsőben, „nehéz és könnyű golyó” energiaoszlopokkal) – itt a tömegfüggetlenség
  egy lépés, kinematikai (v–t) érveléssel; 7–8/03 (út–elmozdulás térképen).
- **Buktatók:** légellenállás nélkül számolunk – „modell” bélyeg, és a panel kimondja (a 03 lecke viszi tovább).
  A pisai ferde torony kísérlete csak „a hagyomány szerint” (`> megjegyzés:`). A stroboszkóp-pontok helye
  zárt képletből (`g/2 · t²`), nem képkockánkénti integrálásból.
- **Lektor:** nem kell.

### 02 · `02-korbol-rezges` – Mi köze a körhintának a rugóhoz? – körmozgás, centripetális gyorsulás, rezgés

- **Fejléc:** `témakör: 2. Ismétlődő mozgások`
- **Tanulási cél:** „ismeri az egyenletes körmozgást leíró fizikai mennyiségeket (pályasugár, kerületi sebesség,
  fordulatszám, keringési idő, centripetális gyorsulás), azok jelentését, egymással való kapcsolatát” ·
  „ismeri a periodikus mozgásokat (ingamozgás, rezgőmozgás) jellemző fizikai mennyiségeket … megállapítani az
  azt befolyásoló tényezőket”.
- **Tévhitek:** az egyenletes körmozgásnál nincs gyorsulás („a sebesség nem változik”); a kanyarban egy
  „kifelé húzó erő” hat (centrifugális erő mint valódi erő); ha elengedjük a pörgetett labdát, sugárirányban
  repül ki; a rugó rezgésideje a kitéréstől függ.
- **Kulcsvizuál:** felülnézetben körpályán forgó golyó, a kerületi sebesség (kékeszöld) és a középpont felé
  mutató gyorsulás (okker) nyila együtt forog; oldalról vetített fény a golyó **árnyékát** egy falra veti – az
  árnyék pontosan úgy mozog, mint mellette egy rugón rezgő test; alattuk a kitérés–idő szinuszgörbe íródik.
- **Lépésvázlat:** 1) Körhinta: sugár, keringési idő, fordulatszám, kerületi sebesség `v = 2 · π · r / T` ·
  2) Tévhit: állandó sebességnagyság, mégis gyorsul – a sebességvektor iránya változik (két egymás utáni
  nyíl különbsége befelé mutat) · 3) `a_cp = v² / r`; a befelé mutató erő (kötél, súrlódás, tartóerő) ·
  4) Elengedés: érintő irányban repül tovább (Tippelj előbb!) · 5) Vödör a fej fölött: a tetején `v ≥ √(g · r)` ·
  6) Az árnyék: a körmozgás vetülete rezgőmozgás – kitérés, amplitúdó, periódusidő, frekvencia ·
  7) Rugós rezgés: `T = 2 · π · √(m / D)` – a tömeg és a rugóállandó számít, a kitérés nem · 8) Csillapodás:
  az amplitúdó csökken, a periódusidő (közel) marad · 9) Összefoglaló.
- **Interaktív:** sugár- és fordulatszám-csúszka (körmozgás); „Elenged” gomb; tömeg-, rugóállandó- és
  amplitúdó-csúszka (rezgés); csillapítás-kapcsoló.
- **Adatok:** vödör `r` = 0,8 m → `v_min` ≈ 2,8 m/s, `T_max` ≈ 1,8 s · rugó `m` = 0,5 kg, `D` = 20 N/m →
  `T` ≈ 0,99 s · körhinta (kitalált adat) `r` = 6 m, `T` = 8 s · `g` = 9,81 m/s².
- **Modulok:** MatPlot + MatText (kitérés–idő görbe). Nyilak: saját kód (a FizVec csak a 03-ban, 5.2).
- **Ne ismételd:** 7–8/05 (fonalinga, „mitől függ a lengésidő”, hinta a Holdon) – itt **rugó**, és az inga csak
  egy mondat a panelen.
- **Buktatók:** a centrifugális erő csak „a forgó rendszerből nézve” – a lecke kívülről (inerciarendszerből)
  ír le, a megjegyzés említi. A rezgés és a körmozgás fázisa egyezzen (ugyanaz a `ω`, ugyanaz az `L.st`).
- **Lektor:** nem kell.

### 03 · `03-ejtoernyo` – Miért nem gyorsul tovább az ejtőernyős? – Newton-törvények, eredő erő, közegellenállás

- **Fejléc:** `témakör: 3. A közlekedés és sportolás fizikája`
- **Tanulási cél:** „tisztában van az erő mint fizikai mennyiség jelentésével, mértékegységével, ismeri a
  newtoni dinamika alaptörvényeit, egyszerűbb esetekben alkalmazza azokat a gyorsulás meghatározására” ·
  „egyszerűbb esetekben kiszámolja a mechanikai kölcsönhatásokban fellépő erőket (…), meghatározza az erők
  eredőjét” · „tisztában van a repülés elvével, a légellenállás jelenségével”.
- **Tévhitek:** ha a test mozog, a mozgás irányába erő hat; állandó sebességhez állandó (nem nulla) eredő erő
  kell; az ejtőernyő kinyitásakor az ugró „felfelé repül”; a nehezebb test mindig ugyanúgy esik (itt nem!).
- **Kulcsvizuál:** zuhanó ejtőernyős, rajta két erőnyíl – nehézségi erő (állandó) és közegellenállás (a
  sebességgel négyzetesen nő) –, mellette az **eredő** cinóber nyila zsugorodik nullára; jobbra élő v–t
  grafikon, amely a határsebességhez simul; ernyőnyitásnál az eredő felfelé fordul, a görbe leesik.
- **Lépésvázlat:** 1) Tippelj: hány km/h-val zuhan egy ejtőernyős 1 perc szabadesés után? · 2) Newton I.:
  eredő erő nélkül a sebesség állandó (űrszonda, jégkorong) · 3) Newton II.: `a = F_e / m` – erők összegzése
  nyilakkal · 4) Közegellenállás `F_k = ½ · ρ · C · A · v²` – a sebességgel nő · 5) Határsebesség: `F_k = m · g`,
  az eredő nulla, a v–t vízszintes (≈ 200 km/h) · 6) Testtartás: hason vagy fejjel lefelé – más `A` · 7) Ernyő:
  az eredő felfelé mutat, a test **lassul**, de lefelé halad tovább · 8) Newton III.: a levegő a testre, a test a
  levegőre (erőpár, két különböző testen) · 9) Összefoglaló.
- **Interaktív:** tömeg-csúszka (50–120 kg), testtartás-kapcsoló (hason / fejjel lefelé), „Ernyőnyitás” gomb,
  levegősűrűség-csúszka (magasság szerint, opcionális).
- **Adatok:** `m` = 80 kg · `ρ` = 1,2 kg/m³ · `C·A` hason ≈ 0,43 m² (→ `v_h` ≈ 55 m/s ≈ 198 km/h) · fejjel lefelé
  `C·A` ≈ 0,12 m² (→ ≈ 104 m/s) · nyitott ernyő `C·A` ≈ 52 m² (→ ≈ 5 m/s) · 95 %-os `v_h` hason ≈ 10 s alatt,
  ≈ 360 m úton · `g` = 9,81 m/s².
- **Modulok:** MatPlot + MatText (v–t); **FizVec – itt születik** (5.2), MODUL-blokkban.
- **Ne ismételd:** 7–8/03 (fékút, öv, légzsák), 7–8/04 (rakéta, lendület) – itt függőleges mozgás és
  erőegyensúly.
- **Buktatók:** a mozgásegyenletet ne képkockánként integráld: a `v(t)` zárt képlete
  `v = v_h · tanh(g · t / v_h)` (ernyőnyitás után a megfelelő `coth`/`tanh` alak, vagy rögzített lépésű
  előintegrált táblázat `enter`-kor). A nyílhossz skálája rögzített (px/N), a QA-képen ellenőrizd, hogy a
  határsebességnél a két nyíl egyforma. A 6. lépés `C·A` értékei becslések – „modell” bélyeg.
- **Lektor:** nem kell.

### 04 · `04-hullamvasut` – Milyen magasról kell indulni, hogy átjusson a hurkon? – munka, energiamegmaradás

- **Fejléc:** `témakör: 4. Az energia`
- **Tanulási cél:** „ismeri a mechanikai munka fogalmát, kiszámításának módját, mértékegységét, a helyzeti
  energia, a mozgási energia, a rugalmas energia, a belső energia fogalmát” · „konkrét esetekben alkalmazza a
  munkatételt, a mechanikai energia megmaradásának elvét a mozgás értelmezésére, a sebesség kiszámolására”;
  (7.) „teljesítmény, hatásfok” (fogalmak).
- **Tévhitek:** elég, ha a kocsi a hurok tetejének magasságáról indul (`h = 2 · R`); a sebesség a pálya alakjától
  függ, nem csak a magasságtól; a munka = erő · idő; a súrlódás „megsemmisíti” az energiát.
- **Kulcsvizuál:** oldalnézetű hullámvasút húzható kezdőmagassággal és körhurokkal; a kocsi mellett élő
  energiasávok (helyzeti, mozgási, belső); a hurok tetején a kocsi sebessége és a szükséges `√(g · R)` két
  jelölővel – ha kevés, a kocsi leválik és parabolán esik (a szimuláció mutatja).
- **Lépésvázlat:** 1) Tippelj: 10 m sugarú hurokhoz milyen magasról kell indulni? (csúszka) · 2) Munka `W = F · s`
  – a felvonó lánc munkája a helyzeti energia · 3) Lefelé: helyzetiből mozgási, `v = √(2 · g · Δh)` – a pálya
  alakja nem számít · 4) A hurok teteje: a pályán maradáshoz `v ≥ √(g · R)` (a 02 lecke kapcsolata) · 5) Ebből
  `h ≥ 2,5 · R` – a tévhit `2 · R` próbája: leválik · 6) Munkatétel súrlódással: a mozgási energia változása =
  az összes munka; a „hiány” belső energia · 7) Teljesítmény és hatásfok: a felvonó motorja (`P = W / t`) ·
  8) Valódi hurkok csepp alakúak (kisebb sugár fent) – kisebb terhelés lent · 9) Összefoglaló.
- **Interaktív:** kezdőmagasság húzható fogantyúval / csúszkával, hurokméret-csúszka (5–20 m), súrlódás-csúszka
  (0–0,05 gördülési együttható), „Indít” gomb.
- **Adatok:** `R` = 10 m → `h_min` = 25 m, fent `v` ≈ 9,9 m/s, lent ≈ 22,1 m/s, lent a terhelés `6 · m · g` ·
  kocsi + utasok (kitalált adat) 500 kg, felvonó 30 m 20 s alatt → `P` ≈ 7,4 kW (motorhatásfok 80 %
  → 9,2 kW felvett) · `g` = 9,81 m/s².
- **Modulok:** saját kód (pálya, energiasávok); FizVec nem (párhuzamos gyártás).
- **Ne ismételd:** 7–8/02 (félcső, rugós kilövő, energiaoszlopok, erőművi lánc) – itt **hurok + feltétel a
  tetőn**, a munkatétel számolva; az energiasáv más kinézetű (vízszintes sávok a pálya mellett).
- **Buktatók:** pontszerű kocsi, gördülő kerék forgási energiája nélkül – „modell”. A `h ≥ 2,5 · R` a pálya
  aljától mért magasság. A pálya mentén a mozgást ívhossz-paraméterrel, rögzített lépésű integrálással
  számold `enter`-kor előre (táblázat), a rajz ebből olvas `L.st` szerint. A csepp alakú hurok csak
  kvalitatív (klotoid említve).
- **Lektor:** nem kell.

### 05 · `05-tuzpumpa` – Meggyújtható-e a vatta egy pumpával? – belső energia, a hőtan első főtétele

- **Fejléc:** `témakör: 5. A melegítés és hűtés következményei`
- **Tanulási cél:** „ismeri a hőtan első főtételét, és tudja alkalmazni néhány egyszerűbb gyakorlati
  szituációban (palackba zárt levegő, illetve állandó nyomású levegő melegítése)” · „ismeri a Celsius- és az
  abszolút hőmérsékleti skálát” · „tisztában van a megfordítható és nem megfordítható folyamatok közötti
  különbséggel”; (6.) „a levegő mint ideális gáz viselkedésének legfontosabb jellemzői”.
- **Tévhitek:** melegedni csak hőközléssel lehet (a munkavégzés nem melegít); a hő és a hőmérséklet ugyanaz;
  az összenyomott gáz azért melegszik, mert „súrlódik a dugattyú”; ami egyszer szétterjedt, visszarendeződhet
  magától.
- **Kulcsvizuál:** átlátszó henger dugattyúval, benne részecskék (2D rugalmas golyók); a dugattyú gyors
  benyomásakor a visszapattanó részecskék **gyorsabbak** lesznek (a mozgó falról pattannak vissza), a
  részecskék színe hőmérséklet szerinti; mellette hőmérő (°C és K) és p–V diagram; a henger alján vattadarab,
  amely egy küszöb felett lángra lobban.
- **Lépésvázlat:** 1) Tippelj: hány °C lesz a levegő, ha gyorsan tizedére nyomod? · 2) Abszolút skála:
  0 K = −273,15 °C, a részecskék sebessége és `T` · 3) Állandó nyomású melegítés: a gáz tágul, munkát végez ·
  4) Palackba zárt levegő melegítése: nő a nyomás (`p / T` állandó) · 5) Első főtétel `ΔE_b = Q + W` – két út a
  belső energia növelésére · 6) Tűzpumpa: gyors összenyomás (`Q ≈ 0`), `W > 0` → forró gáz, a vatta meggyullad ·
  7) Fordítva: táguló gáz lehűl (szifonpatron, dezodor) · 8) Megfordíthatatlanság: a kiengedett gáz nem gyűlik
  vissza magától – csak a felvétel visszafelé lejátszása „furcsa” · 9) Összefoglaló.
- **Interaktív:** sűrítési arány csúszka (1–20), „Gyors / lassú” kapcsoló (lassúnál hőcsere a fallal → alig
  melegszik), „Lenyom” gomb; a 8. lépésben „Visszajátszás” gomb.
- **Adatok:** `T_1` = 20 °C · `γ` = 1,4 (levegő) · gyors (adiabatikus) összenyomás `T_2 = T_1 · (V_1/V_2)^0,4`:
  10× → ≈ 463 °C, 15× → ≈ 593 °C, 20× → ≈ 698 °C · vatta/papír gyulladása „néhány száz °C” (értéket lektor
  hagyja jóvá) · dízelmotor sűrítési aránya 15–22 (≈ értékek).
- **Modulok:** MatPlot + MatText (p–V diagram, hőmérő-skála). Részecskék: saját kód.
- **Ne ismételd:** 7–8/06 (halmazállapot-változás részecskerácsa, forrás); `iskola/fizika-hutes` (párolgás);
  földrajz-9-10/04 (felhőképződés: emelkedő levegő tágulása) – a 7. lépés csak utal rá.
- **Buktatók:** a részecskeszimuláció kvalitatív (kevés részecske), a kiírt hőmérséklet az adiabatikus képletből
  jön, nem a részecskék átlagából – „modell” bélyeg, a panel kimondja. A szimuláció determinisztikus
  (`U.rng(seed)`), az állapot `L.st`-ből számolható (a részecskéket az `enter` újraindítja, a dugattyúhelyzet
  zárt képlet). A `W` előjel-konvenciót (a gázon végzett munka pozitív) a `### Feliratok` alá tedd – tankönyvenként
  eltér.
- **Lektor:** igen – a gyulladási hőmérséklet és a „ne próbáld ki otthon” megjegyzés.

### 06 · `06-villam` – Hová csap a villám, és miért véd az autó? – töltés, Coulomb-törvény, mező

- **Fejléc:** `témakör: 8. Szikrák, villámok`
- **Tanulási cél:** „ismeri az elektrosztatikus alapjelenségeket (dörzselektromosság, töltött testek közötti
  kölcsönhatás, földelés), ezek gyakorlati alkalmazásait” · „érti Coulomb törvényét, egyszerű esetekben
  alkalmazza” · „tudja, hogy az elektromos kölcsönhatást az elektromos mező közvetíti” · „ismeri a villámok
  veszélyét, a villámhárítók működését, a helyes magatartást zivataros, villámcsapás-veszélyes időben”.
- **Tévhitek:** az autó a gumikerekek miatt véd; a villám kétszer nem csap ugyanoda; a töltés „elfogy”, ha
  érintjük; a töltött test csak a töltött testet vonzza (a semlegeset nem).
- **Kulcsvizuál:** két húzható ponttöltés körül élő erővonalkép (mezővonalak numerikusan követve), az erőnyilak
  hossza a Coulomb-törvényből; később egy vezető (autó, ház, csúcsos villámhárító) a felhő alatt: a töltések
  a felületen rendeződnek, a csúcson sűrűsödnek, a belsejében a mező nulla.
- **Lépésvázlat:** 1) Tippelj: két 1 µC-os töltés 10 cm-ről mekkora erővel taszítja egymást? · 2) Dörzselektromosság:
  elektronok kerülnek át, a töltés megmarad · 3) Coulomb-törvény `F = k · Q_1 · Q_2 / r²` – fele távolság,
  négyszeres erő · 4) A mező: erővonalak, a próbatöltésre ható erő · 5) Megosztás: a semleges papírdarab is
  vonzódik · 6) Vezető a mezőben: a töltések a felületre mennek, belül nincs mező (Faraday-kalitka – autó,
  repülő) · 7) Csúcshatás: a csúcson a legsűrűbb a töltés → villámhárító · 8) Zivatarban: hová ne állj (fa,
  nyílt terep), 30 s-os szabály (fény–hang késés) · 9) Összefoglaló.
- **Interaktív:** a két töltés húzható, nagyságuk és előjelük csúszkával; „Próbatöltés” gomb (követi a
  mezőt); a 6–7. lépésben a vezető alakja választható (gömb / autó / csúcs).
- **Adatok:** `k` ≈ 8,99 · 10^9 N·m²/C² · 1 µC, 1 µC, 10 cm → ≈ 0,9 N · elemi töltés 1,602 · 10^−19 C ·
  levegő átütési térerőssége ≈ 3 MV/m (száraz levegő, ≈ 3 kV/mm) · villám: csúcsáram jellemzően 20–30 kA,
  töltés néhány C (≈ értékek, `<!-- forrás -->`) · hang 343 m/s → 3 s ≈ 1 km.
- **Modulok:** saját kód (erővonal-követés, töltéseloszlás). FizVec nem.
- **Ne ismételd:** 7–8/08 (dörzselektromosság mint áramkör-bevezető, 1. lépés) – itt a 2. lépés rövid, a súly a
  Coulomb-törvényen és a mezőn van.
- **Buktatók:** a vezető felületi töltéseloszlása **kvalitatív** (egyszerű tükörtöltés vagy kis töltéspontokkal
  relaxált modell) – „modell” bélyeg. Erővonal-sűrűség ∝ térerősség: rögzített számú vonal / egységtöltés. A
  mező a töltéstől közvetlenül divergál – a vonalkövetést a töltés közelében vágd le (szingularitás). A
  „30 s-os szabály” és a magatartási tanács forrásra hivatkozzon (katasztrófavédelem), dátummal.
- **Lektor:** nem kell (de a magatartási tanácsot forrással).

### 07 · `07-madar-vezetek` – Miért nem rázza meg az áram a madarat? – feszültség, soros és párhuzamos kapcsolás

- **Fejléc:** `témakör: 9. Elektromosság a környezetünkben`
- **Tanulási cél:** „gyakorlati szinten ismeri az egyenáramok jellemzőit, a feszültség, áramerősség és ellenállás
  fogalmát” · „érti Ohm törvényét, egyszerű esetekben alkalmazza … Tudja, hogy az ellenállás függ a
  hőmérséklettől” · „értelmezni tud egyszerűbb kapcsolási rajzokat, ismeri kísérleti vizsgálatok alapján a
  soros és a párhuzamos kapcsolások legfontosabb jellemzőit” · „tisztában van az elektromos áram élettani
  hatásaival”.
- **Tévhitek:** a feszültség egy pontban „van” (nem két pont között); a nagy feszültségű vezeték mindenkit
  megráz, aki hozzáér; a sorba kötött izzók közül az első kapja a legtöbb áramot; párhuzamosan kötve több izzó
  nagyobb ellenállás.
- **Kulcsvizuál:** **potenciál-domborzat**: az áramkör vezetékei ferde nézetben magasságban rajzolva (magasság =
  potenciál), a telep „felemel”, az ellenállásokon „lejt”; a vezetékben áramló töltések; a madár két lába ugyanazon
  a „fennsíkon” áll (ΔU ≈ 0), a létrán álló ember egyik keze a fennsíkon, lába a „völgyben”.
- **Lépésvázlat:** 1) Tippelj: a 20 kV-os vezetéken ülő madáron mekkora áram folyik át? · 2) Feszültség =
  potenciálkülönbség: a domborzat, a telep mint „lift” · 3) Ohm-törvény `U = R · I` a lejtőn · 4) Soros
  kapcsolás: az áram mindenhol ugyanannyi, a feszültség megoszlik · 5) Párhuzamos kapcsolás: a feszültség
  ugyanannyi, az áram megoszlik, az eredő ellenállás csökken · 6) A madár: párhuzamosan a 5 cm-es vezetékdarabbal –
  a lábai közti ΔU ≈ 0,6 mV · 7) A létra: a test a vezeték és a föld közé kerül – nagy ΔU · 8) Az ellenállás
  függ a hőmérséklettől: a hideg izzószál bekapcsolási áramlökése · 9) Összefoglaló.
- **Interaktív:** kapcsoló soros/párhuzamos között; ellenállás-csúszkák (2 db); a madár húzható a vezeték
  mentén és a két vezeték közé (ott ΔU nagy – figyelmeztető szín, **nincs** áldozatanimáció).
- **Adatok:** telep (kitalált adat) 12 V · ellenállások 4 Ω és 8 Ω · alumínium sodronyvezeték ellenállása ≈ 0,12 Ω/km,
  áram 100 A, lábtávolság 5 cm → ΔU ≈ 0,6 mV · középfeszültség 20 kV · háztartási hálózat 230 V · izzószál
  (wolfram) hideg ellenállása ≈ 1/10–1/15-e a melegnek (≈).
- **Modulok:** saját kód (domborzat, áramló töltések). Kapcsolási rajz-jelölés: magyar szabvány szerinti jelkép
  (ellenállás téglalap).
- **Ne ismételd:** 7–8/08 (zárt áramkör, grafitbél, Ohm-törvény bevezetése), 7–8/09 (Joule-hő, kWh, biztosíték,
  **földelés, FI-relé, áramütés** lépései) – itt a földelés és az áramütés csak a 7. lépés egy mondata, a súly a
  potenciálkülönbségen és a kapcsolásokon van.
- **Buktatók:** **érintésvédelmi üzenet**: a 7. lépés figyelmeztet (vasúti felsővezeték, leszakadt vezeték –
  ne közelíts), élettani áramerősség-küszöböt csak forrással (`"review"`). A domborzat egyenáramú modell; a
  hálózat váltakozó – a panel kimondja (a 08 lecke viszi).
- **Lektor:** igen – érintésvédelem (spec `"review": ["érintésvédelem"]`).

### 08 · `08-generator-trafo` – Hogyan jut el az erőmű árama a konnektorig? – indukció, generátor, transzformátor

- **Fejléc:** `témakör: 10. Generátorok és motorok`
- **Tanulási cél:** „elektromágnes készítése közben megfigyeli és alkalmazza, hogy az elektromos áram mágneses
  mezőt hoz létre” · „megmagyarázza hogyan működnek az általa megfigyelt egyszerű felépítésű elektromos motorok:
  a mágneses mező erőt fejt ki az árammal átjárt vezetőre” · „ismeri az elektromágneses indukció jelenségének
  lényegét, fontosabb gyakorlati vonatkozásait, a váltakozó áram fogalmát” · „érti a generátor, a motor és a
  transzformátor működési elvét, gyakorlati hasznát”.
- **Tévhitek:** a mágnes jelenléte áramot kelt (nem a változás); a transzformátor „energiát termel”; nagyobb
  feszültség = nagyobb veszteség a vezetéken; a váltakozó áramban az elektronok az erőműtől a konnektorig
  utaznak.
- **Kulcsvizuál:** mágneses térben forgó tekercs (ferde nézet), a tekercsen áthaladó indukcióvonalak száma
  látványosan változik; mellette a fluxus és az indukált feszültség **U–t szinuszgörbéje** szinkronban (a
  feszültség akkor a legnagyobb, amikor a fluxus épp nulla); később távvezeték-lánc: erőmű → feltranszformálás
  → vezeték (melegedő szakasz) → letranszformálás.
- **Lépésvázlat:** 1) Tippelj: hogyan lesz a forgásból áram? · 2) Az áram mágneses mezőt kelt (elektromágnes,
  iránytű kitér) · 3) Motor: mező + áram → erő → forgás · 4) Fordítva: a **változó** mező feszültséget indukál
  (mágnes a tekercsben: csak mozgás közben) · 5) Generátor: forgó tekercs → szinuszos váltakozó feszültség,
  50 Hz · 6) Transzformátor: `U_1 / U_2 = N_1 / N_2`, a teljesítmény (közel) marad · 7) Miért nagyfeszültség?
  `P_veszt = I² · R` – 400 kV-on huszadannyi áram, négyszázad veszteség · 8) Az elektronok csak ide-oda rezegnek ·
  9) Összefoglaló.
- **Interaktív:** fordulatszám-csúszka (→ frekvencia és amplitúdó együtt nő), menetszám-csúszkák a
  transzformátorhoz, szállítási feszültség-kapcsoló (20 kV / 120 kV / 400 kV) élő veszteségkijelzéssel.
- **Adatok:** hálózati frekvencia 50 Hz · effektív 230 V, csúcs ≈ 325 V · szállított teljesítmény (kitalált adat)
  100 MW · 400 kV → 250 A; 20 kV → 5000 A (veszteség 400-szoros) · kétpólusú turbógenerátor 3000/perc.
- **Modulok:** MatPlot + MatText (U–t). Tekercs, indukcióvonalak: saját kód.
- **Ne ismételd:** 7–8/02 (erőművi lánc energiaátalakulásként), 7–8/09 (otthoni fogyasztás) – itt az
  átalakítás **mechanizmusa** (indukció) és a szállítás.
- **Buktatók:** a fluxus `Φ = B · A · cos(ω · t)`, az indukált feszültség `−dΦ/dt` szerint – a görbe fázisa
  egyezzen a tekercs rajzolt szögével (QA: 0°, 90° állás). Az elektron-sodródás sebessége (mm/s nagyságrend)
  csak megjegyzés. Lenz-törvény nem kötelező, legfeljebb egy mondat.
- **Lektor:** nem kell.

### 09 · `09-radiohullam` – Miért más hosszú az FM-antenna, mint a wifié? – elektromágneses hullám, `c = λ · f`

- **Fejléc:** `témakör: 11. A hullámok szerepe a kommunikációban`
- **Tanulási cél:** „ismeri az elektromágneses hullámok jellemzőit (frekvencia, hullámhossz, terjedési sebesség),
  azt, hogy milyen körülmények határozzák meg ezeket. A mennyiségek kapcsolatára vonatkozó egyszerű számításokat
  végez” · „ismeri az elektromágneses hullámok szerepét az információ- (hang-, kép-) átvitelben” · „tisztában
  van az elektromágneses hullámok frekvenciatartományaival … gyakorlati felhasználásával” · „érti, hogyan
  alakulnak ki és terjednek a mechanikai hullámok”.
- **Tévhitek:** a rádióhullám hang (hanghullám); a nagyobb frekvenciájú hullám gyorsabban terjed; a mobiljel és
  a fény teljesen különböző dolog; a wifi „sugárzás” ugyanolyan, mint a röntgen.
- **Kulcsvizuál:** egy antennából kifutó hullám (az E-tér nyilai egy vonal mentén, szinuszburok), mellette a
  vonalzó a hullámhosszt méri; alul az **elektromágneses spektrum** logaritmikus sávja (rádió → gamma) egy
  csúszó jelölővel, a hullámhossz léptékének tárgyai (futballpálya, ember, pénzérme, baktérium, atom).
- **Lépésvázlat:** 1) Tippelj: melyik terjed gyorsabban, az FM-rádió vagy a wifi jele? · 2) Mechanikai hullám
  kötélen: a hullám halad, a kötél pontjai helyben rezegnek · 3) `c = λ · f` – ugyanaz a sebesség, más
  hullámhossz · 4) Az antenna mérete ~ λ/4: FM ≈ 75 cm, mobil ≈ 8 cm · 5) Hogyan visz információt? Amplitúdó- és
  frekvenciamoduláció (hangjel ráültetve a vivőre) · 6) A spektrum: rádió, mikrohullám, infra, látható, UV,
  röntgen, gamma – ugyanaz a hullám, más `f` · 7) Mikrohullámú sütő és wifi: ugyanazon a sávon, más
  teljesítmény · 8) Tévhit: ionizáló és nem ionizáló – a határ az UV-ben (a 10 lecke viszi) · 9) Összefoglaló.
- **Interaktív:** frekvencia-csúszka logaritmikus skálán (100 kHz – 10^20 Hz) élő λ-val és léptéktárggyal;
  AM/FM-kapcsoló; „Hangjel” gomb (WebAudio nélkül is: hullámforma-rajz; ha WebAudio, csak gombra indul).
- **Adatok:** `c` ≈ 3,00 · 10^8 m/s (vákuumban) · FM-sáv 87,5–108 MHz (100 MHz → ≈ 3,0 m) · középhullám
  540 kHz → ≈ 555 m · mobil 900 MHz → ≈ 33 cm · wifi és mikrohullámú sütő 2,4 GHz → ≈ 12,5 cm · wifi 5 GHz →
  ≈ 6 cm · látható 380–750 nm · röntgen ≈ 0,01–10 nm.
- **Modulok:** MatText (képletek, normálalak a vásznon). Saját kód: hullám, spektrumsáv.
- **Ne ismételd:** 7–8/12 (hanghullám, húr, hangmagasság, WebAudio-hangszer) – itt a hang csak a moduláló jel;
  7–8/13 (látható színek).
- **Buktatók:** konkrét hazai rádióadó frekvenciáját (pl. középhullámú adó) csak ellenőrzött, dátumozott
  forrásból – `(frissítendő)`; ha bizonytalan, sávot írj, ne adót. A spektrum logaritmikus – a tengely
  10-hatványokkal (MatText). Egészségügyi állítás (mobil, 5G) csak forrással, mérlegelten.
- **Lektor:** nem kell.

### 10 · `10-fotoeffektus` – Miért nem üt ki elektront a legerősebb vörös fény sem? – foton, fényelektromos jelenség

- **Fejléc:** `témakör: 13. Az atomok és a fény`
- **Tanulási cél:** „tudja, hogy a fény elektromágneses hullám, és hogy terjedéséhez nem kell közeg” ·
  „megfigyeli a fényelektromos jelenséget, tisztában van annak Einstein által kidolgozott magyarázatával, a
  frekvencia (hullámhossz) és a foton energiája kapcsolatával” · „ismeri a digitális fényképezőgép működésének
  elvét”.
- **Tévhitek:** erősebb fény → több energia → előbb-utóbb kilöki az elektront; a fény intenzitása határozza meg
  a kilépő elektronok sebességét; a foton „kis golyó”, amelynek tömege van; a hullámkép és a részecskekép
  közül az egyik téves.
- **Kulcsvizuál:** fémlemez (cink) egy töltött elektroszkópon; balról fénynyaláb jön, a fotonok kis
  „hullámcsomagokként” csapódnak be, színük a hullámhossz szerinti; ha a foton energiája > kilépési munka,
  elektron repül ki (sebessége ∝ √(E_k)), az elektroszkóp lemezei összecsuknak; vörösnél – bármilyen erős –
  semmi.
- **Lépésvázlat:** 1) Tippelj: erős vörös lámpa vagy gyenge UV-lámpa süti ki az elektronokat? · 2) Hallwachs-
  kísérlet: negatív cinklemez, UV-fény → kisül · 3) Tévhit: erősebb vörös fény – semmi (az intenzitás-csúszka
  hiába) · 4) Einstein: a fény adagokban, fotonokban érkezik, `E = h · f` · 5) Kilépési munka: küszöbfrekvencia,
  `E_k = h · f − W_ki` · 6) Intenzitás = több foton → több elektron, nem gyorsabb · 7) Más fém, más küszöb
  (cink UV, cézium már sárgára) · 8) Alkalmazás: digitális kamera pixele fotonokat számol · 9) Összefoglaló.
- **Interaktív:** hullámhossz-csúszka (200–750 nm) a nyaláb színével, intenzitás-csúszka, fémválasztó (cink /
  nátrium / cézium); élő `E_k`–`f` grafikon, ahol a mért pontok egy egyenesre esnek (meredekség `h`).
- **Adatok:** `h` ≈ 6,626 · 10^−34 J·s · 1 eV ≈ 1,602 · 10^−19 J · `hc` ≈ 1240 eV·nm · cink `W_ki` ≈ 4,3 eV
  (küszöb ≈ 288 nm) · nátrium ≈ 2,3 eV · cézium ≈ 2,1 eV (≈ 590 nm) · fotonenergiák: 700 nm → 1,77 eV, 530 nm →
  2,34 eV, 400 nm → 3,10 eV, 254 nm → 4,88 eV. A kilépési munkák irodalmi értékei kissé eltérnek – forrással,
  „≈”.
- **Modulok:** MatPlot + MatText (`E_k`–`f` grafikon). Fotonok, elektroszkóp: saját kód.
- **Ne ismételd:** 7–8/13 (színek, prizma) – itt a szín csak a hullámhossz jelzése.
- **Buktatók:** a fotonok érkezése véletlen (Poisson) – `U.rng(seed)`, az n-edik foton időpontja seedből;
  intenzitás = beérkezési gyakoriság. A hullámhossz → RGB szín függvény a látható tartományon kívül szürke/lila
  „nem látható” jelzés. A Bohr-modell és a vonalas színkép **nem** fér bele (7. fejezet, tartalék).
- **Lektor:** nem kell.

### 11 · `11-felezesi-ido` – Mikor bomlik el ez az atom? – radioaktív bomlás, felezési idő, sugárvédelem

- **Fejléc:** `témakör: 14. Környezetünk épségének megőrzése`
- **Tanulási cél:** „ismeri az atommag felépítését, a nukleonok típusait, az izotóp fogalmát” · „ismeri a
  radioaktív sugárzások típusait, az alfa-, béta- és gamma-sugárzások leírását és tulajdonságait” · „ismeri a
  felezési idő, aktivitás fogalmát, a sugárvédelem lehetőségeit” · „ismeri a radioaktív izotópok néhány orvosi
  alkalmazását (nyomjelzés)”.
- **Tévhitek:** két felezési idő után minden elbomlik; egy adott atommag „öregszik”, és ezért bomlik el; a
  besugárzott tárgy maga is radioaktív lesz; minden sugárzás egyformán veszélyes / a radioaktivitás mindig
  mesterséges.
- **Kulcsvizuál:** 400 atommagból álló rács, mindegyik pont véletlenszerűen „kattan” át bomlott állapotba; mellette
  az N–t grafikon lépcsősen követi a sima `N_0 · (1/2)^(t/T)` görbét; egyetlen kiemelt mag – senki sem tudja,
  mikor bomlik. Később egy sugárforrás előtt papír, alumínium, ólom lap: melyik sugárzás hol akad el.
- **Lépésvázlat:** 1) Tippelj: 3 felezési idő után hány mag marad 400-ból? · 2) Az atommag: proton, neutron,
  izotóp (C-12, C-14) · 3) Egy mag: véletlen, nincs „öregedés” – minden pillanatban ugyanaz az esély · 4) Sok mag:
  a felezési idő, `N = N_0 · (1/2)^(t/T)` · 5) Tévhit: két felezési idő után nem nulla, hanem negyed ·
  6) Aktivitás: bomlás / s (Bq) – a felezéssel együtt csökken · 7) Alfa, béta, gamma: áthatolóképesség
  (papír, néhány mm alumínium, cm-es ólom) · 8) Orvosi nyomjelzés: rövid felezési idejű izotóp (Tc-99m) ·
  9) Összefoglaló.
- **Interaktív:** felezésiidő-választó (izotópok), „Indít / Megállít” gomb, magszám-csúszka (25 / 100 / 400 / 2500 –
  kevésnél nagyobb a szórás), árnyékoló-lapok húzhatók a sugárforrás elé.
- **Adatok:** Tc-99m ≈ 6,0 óra · I-131 ≈ 8,0 nap · Rn-222 ≈ 3,8 nap · Cs-137 ≈ 30 év · C-14 ≈ 5730 év ·
  U-238 ≈ 4,5 milliárd év · 400 mag, 3 felezési idő → várhatóan 50.
- **Modulok:** MatPlot + MatText (N–t). Bomlás: saját kód.
- **Ne ismételd:** `iskola/kemia-maghasadas` (hasadás, láncreakció, reaktor-k-tényező) – itt **nincs**
  láncreakció; maghasadás és fúzió csak az összefoglalóban egy mondat (7. fejezet).
- **Buktatók:** az i-edik mag bomlási ideje seedből, exponenciális eloszlással előre sorsolva (`enter`-kor) –
  így bármely `t`-re zárt állapot, és a visszaléptetés is jó. A „besugárzott tárgy nem lesz radioaktív” csak
  gamma/béta besugárzásra igaz (neutron-aktiválás kivétel) – a megjegyzés pontosítson. Dózisértékek (mSv) csak
  forrással (OSSKI/OAH), `(frissítendő)`.
- **Lektor:** igen – sugárvédelem (spec `"review": ["sugárvédelem"]`).

### 12 · `12-newton-agyuja` – Miért nem esik le az űrállomás? – tömegvonzás, körsebesség, súlytalanság

- **Fejléc:** `témakör: 15. A Világegyetem megismerése`
- **Tanulási cél:** „tudja, mit jelentenek a kozmikus sebességek (körsebesség, szökési sebesség)” · „érti a
  tömegvonzás általános törvényét, és azt, hogy a gravitációs erő bármely két test között hat” · „érti a testek
  súlya és a tömege közötti különbséget, a súlytalanság állapotát” · „ismeri a bolygók, üstökösök mozgásának
  jellegzetességeit”; (2.) a körmozgás centripetális gyorsulása.
- **Tévhitek:** az űrállomáson nincs gravitáció (valójában ≈ 89 %-a a felszíninek); a súly és a tömeg ugyanaz;
  ami kering, azt valami „tartja”; nagyobb sebességgel mindig messzebb jut, de végül leesik.
- **Kulcsvizuál:** Newton hegye a Földön (méretarányos Föld-kör), ágyú egyre nagyobb kezdősebességgel lő: a
  pályák (valódi gravitációs integrálással) egyre messzebb érnek földet, **7,9 km/s**-nál körpálya, felette
  ellipszis, **11,2 km/s**-nál elszökik; mellette a „szabadon eső” űrhajós mérlege nullát mutat.
- **Lépésvázlat:** 1) Tippelj: mekkora a gravitáció az ISS magasságában – 0 %, 50 % vagy 90 %? · 2) Tömegvonzás
  `F = γ · m_1 · m_2 / r²` – bármely két test között · 3) Newton ágyúja: egyre gyorsabb lövés · 4) Körsebesség:
  a gravitáció épp a centripetális erő, `v_1 = √(g · R)` ≈ 7,9 km/s · 5) Az ISS: 400 km magasan, 92 perc alatt
  kerül meg · 6) Súlytalanság: folyamatosan esik, a mérleg is vele – a súly nulla, a tömeg nem · 7) Nagyobb
  sebesség: ellipszispálya (Kepler-pálya) · 8) Szökési sebesség ≈ 11,2 km/s – üstökösök, szondák · 9) Összefoglaló.
- **Interaktív:** kezdősebesség-csúszka (0–12 km/s), „Tűz!” gomb (a pályák nyoma megmarad), a 6. lépésben
  „Mérleg a liftben / az űrállomáson” kapcsoló.
- **Adatok:** `γ` ≈ 6,674 · 10^−11 N·m²/kg² · `GM_Föld` ≈ 3,986 · 10^14 m³/s² · `R_Föld` ≈ 6371 km ·
  `v_1` ≈ 7,9 km/s · `v_2` ≈ 11,2 km/s · ISS ≈ 400 km (≈ 7,67 km/s, ≈ 92 perc, `g` ≈ 8,7 m/s² ≈ 89 %)
  `(frissítendő: az ISS pályamagassága változik)`.
- **Modulok:** saját kód (pályaintegrálás, Föld). Erőnyíl saját kód.
- **Ne ismételd:** 7–8/15 (Föld forgása, évszakok), 7–8/16 (holdfázisok, fogyatkozás).
- **Buktatók:** a pályát `enter`-kor és csúszkaváltáskor rögzített kis lépésű (pl. Velocity-Verlet, ≥ 2000 lépés)
  integrálással előre számold, a rajz `L.st` szerint olvas belőle; légellenállás nélkül – „modell” (a hegy
  méretaránytalanul magas: „vázlat” bélyeg). A körpálya ne „essen le” numerikus hiba miatt – QA-ellenőrzés:
  a 7,9 km/s-os pálya sugara egy kör után ≤ 0,5 %-kal tér el.
- **Lektor:** nem kell.

---

## 4. Szerkesztői elvek

1. **Panel ≤ 55 szó lépésenként** (alapérték, nincs `maxWords`), cél 40–50; `"math": true`, a képlet a
   12. fejezet jelölésével (`képlet:` sor 3 szó). Tegező, kérdező hang, egy `==kiemelés==` lépésenként.
2. **6–9 lépés**, az utolsó összefoglaló. Van „Tippelj előbb!” (a tipp rögzül, a felfedés csak utána) és
   tévhit-lépés, amelyet a szimuláció cáfol.
3. **Modell és valóság elválik.** A lecke modellje „modell” bélyeget kap, a panel egy mondatban kimondja, mit
   hagy ki (légellenállás, súrlódás, méretarány). Nem méretarányos ábra „vázlat” bélyeget kap.
4. **Becsületes számok.** Minden kiírt szám a lefuttatott modellből vagy az `### Adatok`-ból jön, ugyanazzal a
   konstanssal; kerekítés „≈”-vel. Kitalált adat: „kitalált adat” bélyeg + `<!-- kitalált példa -->`. Valós
   adat: forrás és dátum a megjegyzésben.
5. **Egy jelenet, egy gondolat.** Ami nem fontos, halványul (α 0,15–0,3).
6. **Biztonság.** Áram, villám, radioaktivitás, tűz: tárgyilagos, **nincs** áldozat-, sérülés- vagy
   robbanásanimáció; a veszélyes kísérlet „ne próbáld ki otthon” megjegyzést kap.
7. **Tudománytörténet** (Galilei, Newton, Hallwachs, Einstein, Rutherford) csak egy mondat vagy `> megjegyzés:`,
   legendánál „a hagyomány szerint”. Portré nincs.

---

## 5. Építőkockák

### 5.1 Átvett modulok – honnan másolod

| Modul | Mit tud | Forrás (másolás innen) | Függ | Leckék |
|---|---|---|---|---|
| `MatText`, `MatQ` | képletszedés a vásznon (tört, kitevő, index, gyök) | `shared/matek/mtext.js` (`<script src>`) | – | mind, ahol a vásznon képlet van |
| MatPlot | koordináta-rendszer, tengelynév, rács, `X()`/`Y()`, vágás – a görbét a lecke rajzolja | `leckek/matematika-5-6/09-aranyossag.html`, a `/* ── MODUL: Koordináta-rendszer (MatPlot) …` sortól a `/* ── MODUL VÉGE ── */`-ig | MatText | 01, 02, 03, 05, 08, 10, 11 |

Bájtra azonos másolat, `diff`-fel ellenőrizve (16. fejezet); a blokkot nem szerkeszted. Fizikai grafikonhoz:
`axis: {x: {s: L.lab('tengely t'), k: 'tengely t'}, y: …}`, `origin: null`, `fmt` alapértelmezett (tizedesvessző,
valódi mínusz). Ami hiányzik (pl. görgetett időtengely), a lecke saját kódja pótolja a MatPlot API-jára építve.

### 5.2 Új modul (egy, gazdaleckével) – FizVec · vektornyíl

Gazda: **`03-ejtoernyo`**, 16. fejezet szerinti blokkban:
`/* ── MODUL: Vektornyíl (FizVec) · forrás: fizika-9-10/03-ejtoernyo, <dátum> ── */ … /* ── MODUL VÉGE ── */`.
Mivel mind a 12 lecke párhuzamosan készül, **más lecke most nem veszi át** – a 02, 04, 06, 12 saját, kis
nyílrajzolót ír. Az API előre rögzítve, hogy a saját kód hasonló legyen, és később a FizVec-re cserélhető:

```
FizVec.arrow(L, x0, y0, x1, y1, o)        // képernyő-px; o = {c: szín, lw: 5, head: 18 (px), a: 1 (abszolút α),
                                          //   dash: null, label: {s, k} | 'szöveg', lpos: 'end' | 'mid', ldx, ldy}
                                          // nyílhegy a végponton; ha a hossz < head·1,2 → csak pötty (nulla vektor)
FizVec.vec(L, P, V, o)                    // P = [px, py] támadáspont, V = [vx, vy] fizikai érték (N, m/s…),
                                          //   o.scale (px / egység, KÖTELEZŐ, rögzített a leckén belül), y felfelé pozitív
FizVec.sum(L, P, list, o)                 // list = [V1, V2, …] → eredő rajza (alap: cinóber, lw 6); visszaadja [vx, vy]
FizVec.comp(L, P, V, dir, o)              // V felbontása dir irányú és arra merőleges összetevőre (szaggatott)
FizVec.len(V) · FizVec.add(A, B) · FizVec.scale(V, s)   // segédfüggvények
```
Színszerepek (23. fejezet): erő tinta (`#1c2440`, lw 4), eredő erő cinóber (`#c8401c`, lw 6), sebesség
kékeszöld (`#0a6f86`), gyorsulás okker (`#8f5a0c`). Felirat ≥ 24 px, a nyíl végén, ütközés esetén `ldx/ldy`.

### 5.3 Gyártás

Mind a 12 lecke egyszerre. Az ügynök csak a saját `leckek/fizika-9-10/NN-slug.{md,html,content.js}` fájljait
írja; build csak a saját leckére (`python3 tools/build_lesson.py leckek/fizika-9-10/NN-slug.md`), QA a saját
mappájába; `build_index.py`-t nem futtat, `shared/`, `tools/` nem módosul. Új build/QA-igény a jelentésbe.
Javasolt sorrend, ha nem fér el egyszerre 12 ügynök: először a 03 (FizVec), 01, 08, 11 (grafikonos minták),
utána a többi.

---

## 6. Build-igények

Új build-funkció **nem kell**: `"math": true` + a 12. fejezet jelölése lefedi a képleteket (`v_0`, `t²`,
`√(2 · g · h)`, `10^8`). Megfigyelendő (jelentésbe, ha előjön):

- összetett mértékegységek az `### Adatok`-ban (`m/s²`, `N·m²/C²`, `J·s`, `eV·nm`, `m³/s²`) – ha a build nem
  ismeri az egységcsaládot, a spec `"unit"` mezője szó szerint egyezzen;
- normálalak az adatban (`6,626 · 10^−34 J·s`) – ha a `number` típus nem érti, `<!-- -->` megjegyzés és a kód
  konstansa, a jelentésben jelezve;
- kémiai/izotópjelölés (C-14, Tc-99m) a 11-ben sima szöveg, nem `"chem"`.

---

## 7. Lefedettség

| Témakör (óra) | Lecke | Fontos, **nem lefedett** rész |
|---|---|---|
| 1. Egyszerű mozgások (12) | 01 | egyenletes mozgás számolási gyakorlása; mérés számítógéppel (tanórai) |
| 2. Ismétlődő mozgások (12) | 02, (12: centripetális erő) | ingaóra; a 7–8/05 fonalinga |
| 3. Közlekedés és sportolás (12) | 03 | **lendület-megmaradás** (7–8/04 kvalitatívan), súrlódás, **hidrosztatika, felhajtóerő** (7–8/07), repülés elve |
| 4. Az energia (10) | 04 | energiaforrások, napelem–napkollektor, táplálkozás energiája |
| 5. Melegítés és hűtés (12) | 05 | **hőtágulás**, fajhő, égéshő, halmazállapot-változás számolása (7–8/06 kvalitatívan) |
| 6. Víz és levegő (10) | (05: ideális gáz) | **a víz rendhagyó hőtágulása**, páratartalom, csapadék (földrajz-9-10/04), hővezetés–áramlás–sugárzás |
| 7. Gépek (9) | (04: teljesítmény, hatásfok) | **forgatónyomaték, emelő, egyensúly** |
| 8. Szikrák, villámok (10) | 06 | – |
| 9. Elektromosság (14) | 07, (7–8/08, 09) | akkumulátorok, lakáshálózat, idegi áramvezetés, orvosdiagnosztika |
| 10. Generátorok, motorok (10) | 08 | erőművek környezeti kockázata |
| 11. Hullámok, kommunikáció (14) | 09 | hangszerek, ultrahang, zajszennyezés (7–8/12 részben), lézer, holográfia |
| 12. Képek és látás (10) | – (7–8/10, 11, 13) | **görbe tükrök, valódi és látszólagos kép**, teljes visszaverődés, dioptria |
| 13. Az atomok és a fény (9) | 10 | **Rutherford-szórás, Bohr-modell, vonalas színkép**, elektronmikroszkóp |
| 14. Környezetünk épsége (12) | 11 | maghasadás és fúzió (iskola/kemia-maghasadas), ózonpajzs, üvegház (7–8/14) |
| 15. A Világegyetem (14) | 12 | Nap mint csillag, csillagfejlődés, nagyságrendek, táguló Univerzum |

**Tartalék-jelöltek** (fontossági sorrendben): (1) `gorbe-tukrok` – „Miért fejjel lefelé látod magad a
kanálban?” (12.; sugárkövetés, valódi/látszólagos kép); (2) `rutherford-bohr` – szórás aranyfólián és vonalas
színkép (13.); (3) `emelo-nyomatek` – libikóka és forgatónyomaték (7.; FizVec); (4) `to-4-fok` – miért nem
fagy be fenékig a tó (6.; sűrűség–hőmérséklet görbe, áramlás); (5) `felhajtoero-leggomb` (3.; hidrosztatika);
(6) `nagysagrendek` – atommagtól a galaxisig (15.).

**Meglévő anyagok** (saját ismeret, nincs ellenőrizve): PhET (*Forces and Motion*, *Masses and Springs*,
*Energy Skate Park*, *Charges and Fields*, *Faraday's Law*, *Radio Waves*, *Photoelectric Effect*, *Radioactive
Dating Game*, *Gravity and Orbits*), az NKP 9–10. fizika digitális tankönyvei. A mi változatunk magyar, kivetítésre
optimalizált, és egy-egy tévhitre épül.
