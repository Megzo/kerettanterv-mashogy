# Hogyan nyerhetsz mindig a pohárjátékban? – középpontos tükrözés, nagyítás
tantárgy: Matematika · évfolyam: 7–8. · témakör: 9. Transzformációk, szerkesztések

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/matematika-7-8/11-kozeppontos-tukrozes.md
  Feliratban a # jel helyére a lecke számot vagy szót ír (pl. „szabad hely: #” → „szabad hely: 16”).
  A pohárhelyek elrendezése (23 hely, a középpontra szimmetrikusan) és a pohár mérete a kódban van;
  a „pohárhelyek száma” adatot a lecke összeveti a rajzzal.
  A pontok koordinátái a vászon négyzetrácsán értendők: 1 egység = 1 rácsnégyzet = 1 cm,
  x jobbra, y fölfelé nő; a (0; 0) a rajz közepe. A pontok betűi (P, P′, O, A, B, C…) a kódban vannak.
  Az eredményeket (P′ helye, a gép nyerő nyitásai) a lecke maga számolja, és piros sávval jelez,
  ha a .md-ben írt érték nem egyezik a számolásával.
-->

## Közös

### Feliratok
- tippelj: Tippelj előbb!
- tévhit: tévhit
- kitekintés: kitekintés
- mérés: mérés
- te: te
- gép: gép
- szabad hely: szabad hely: #
- te jössz: Te jössz!
- kattints: kattints egy szabad helyre
- gép lép: A gép lép…
- gép nyert: A gép nyert!
- te nyertél: Nyertél!
- nincs hely: Nincs több szabad hely.
- új játék gomb: Új játék
- középpont: középpont

### Adatok
- pohárhelyek száma: 23

## 1. Játsszunk!
Kerek asztalra felváltva tesztek le egy-egy poharat a jelölt helyekre. Pohár nem lóghat rá a másikra. **Aki már nem tud letenni, veszít.** A gép kezd. ==Tippelj előbb: ki nyer?== Utána kattints egy szabad helyre!

> megjegyzés: Játsszatok többször! Figyeljétek, hová tesz a gép.

### Feliratok
- kérdés 1: Ki nyer a pohárjátékban?
- tipp te gomb: Én nyerek
- tipp gép gomb: A gép nyer
- tipped te: a te tipped: te nyersz
- tipped gép: a te tipped: a gép nyer
- előbb tippelj: Előbb tippelj a gombokkal!
- jó tipp: jó tipp!
- rossz tipp: nem talált
- gép kezd: A gép kezd.
- szabály 1: felváltva tesztek
- szabály 2: pohár nem lóghat rá a másikra
- szabály 3: aki nem tud tenni, veszít

## 2. A gép titka
A gép először **középre** tett, aztán mindig a poharad **tükörhelyére**: a középponton át, ugyanolyan messze, a túloldalra. ==A gép lépése után az asztal képe szimmetrikus, ezért ha te le tudtál tenni, ő is tud.== A két pohár sosem ér össze: a közepet ő foglalta el.

> megjegyzés: A csúszkával visszanézheted a játszmát.

### Feliratok
- kérdés 2: Hová tesz a gép?
- visszajátszás csúszka: visszajátszás
- érv 1: 1. Az állás szimmetrikus.
- érv 2: 2. P szabad, így P′ is szabad.
- érv 3: 3. P és P′ nem ér össze.
- érv 1 magyarázat: minden pohárnak ott a párja
- érv 2 magyarázat: P párja üres volt
- érv 3 magyarázat: középen pohár áll
- fél fordulat: fél fordulat a középpont körül
- önmagába: az állás önmagába megy!
- pár sablon: #.

## 3. Középpontos tükrözés
A gép lépése **középpontos tükrözés**: P képe az a P′ pont, amelyre a `PP′` szakasz felezőpontja az O. ==P, O és P′ egy egyenesen van, és `OP = OP′`.== Rácson: ahány lépés P-től O-ig, annyi O-tól tovább. Ez 180°-os elforgatás O körül.

> megjegyzés: Húzd a pontokat! Mi a középpont képe?

### Feliratok
- kérdés 3: P, O, P′ – egy egyenesen, egyenlő távol
- jobbra: # jobbra
- balra: # balra
- fel: # fel
- le: # le
- forgatás 180: 180°-os forgatás
- önmaga: a középpont képe önmaga
- húzd: húzd a P-t és az O-t!

### Adatok
- P pont: P(−6; 3)
- O pont: O(−1; 1)
- P tükörképe: P′(4; −1)
<!-- P-től O-ig 5 jobbra és 2 le, O-tól ugyanennyit továbblépve: (−1 + 5; 1 − 2) = (4; −1). -->

## 4. Szerkesztés körzővel és vonalzóval
Szerkeszd meg az ABC háromszög tükörképét az O pontra! Minden csúcsra: **1.** vonalzóval egyenes a csúcson és O-n át; **2.** körző O-ba, nyílás a csúcsig; **3.** ív a túloldalon – a metszéspont a kép. ==A szakasz képe is szakasz, ezért elég a csúcsokat tükrözni.==

### Feliratok
- kérdés 4: Szerkesztés körzővel és vonalzóval
- lépés 1: 1. Vonalzó: egyenes a csúcson és O-n át
- lépés 2: 2. Körző O-ba, nyílás a csúcsig
- lépés 3: 3. Ív a túloldalon: itt a kép
- lépés 4: 4. A képeket összekötjük
- kész: kész!
- újra gomb: Szerkesztés újra

### Adatok
- A csúcs: A(−8; 0)
- B csúcs: B(−4; 4)
- C csúcs: C(−2; −1)
- szerkesztés középpontja: O(0; 0)

## 5. Mi marad meg?
Húzd a csúcsokat és az O-t! A kép oldalai és szögei ugyanakkorák, és a **körüljárás** is ugyanaz: a háromszög csak fél fordulatot tett a síkban. ==Minden szakasz képe párhuzamos az eredetivel, csak fordított irányú.== Ezért a kép **egybevágó** az eredetivel.

> megjegyzés: Mikor esik AB és A′B′ egy egyenesbe?

### Feliratok
- kérdés 5: Mi marad meg a tükrözéskor?
- oldalak: oldalak
- megmarad: hossz és szög megmarad
- ugyanaz: a körüljárás ugyanaz
- párhuzamos: párhuzamos, de fordított irányú
- elfajuló: elfajuló háromszög
- húzd 5: húzd a csúcsokat és az O-t!

## 6. Tévhit: fordított körüljárás?
Sokan azt hiszik, hogy a középpontos tükrözés is **megfordítja** a körüljárást. Nézd meg őket egymás mellett! A tengelyes tükörképhez ki kell fordítani a lapot. ==A középpontos tükrözés a síkban marad: 180°-os forgatás, a körüljárás nem változik.==

> megjegyzés: Két tengelyes tükrözés egymás után csak merőleges tengelyekkel ad középpontos tükrözést.

### Feliratok
- kérdés 6: Megfordul-e a körüljárás?
- tévhit mondat: „A középpontos tükörkép is fordított.”
- tengelyes: tengelyes tükrözés
- középpontos: középpontos tükrözés
- megfordul: a körüljárás megfordul
- nem fordul: a körüljárás ugyanaz
- tengely: tengely
- forgatás csúszka: elforgatás szöge
- 180 egyenlő: 180° = középpontos tükrözés

## 7. Középpontosan szimmetrikus alakzatok
Ha egy alakzat egy pont körüli 180°-os forgatással önmagába megy, **középpontosan szimmetrikus**; a pont a **szimmetria-középpont**. A paralelogramma ilyen: az átlói felezik egymást, így minden csúcs képe a szemközti csúcs. ==Tévhit: akkor tengelye is van. Ennek a paralelogrammának nincs!==

> megjegyzés: Keressetek a teremben ilyen alakzatot!

### Feliratok
- kérdés 7: Melyik megy önmagába fél fordulattal?
- paralelogramma: paralelogramma
- kártyalap: kártyalap
- S betű: S betű
- háromszög: szabályos háromszög
- kártya jel: 2
- S jel: S
- igen szimmetrikus: középpontosan szimmetrikus
- nem szimmetrikus: nem az
- átlók: az átlók felezik egymást
- tengely próba: tengely?
- nincs tengely: nincs szimmetriatengelye
- szimmetria-középpont: szimmetria-középpont
- forgatás csúszka 7: elforgatás szöge

## 8. Nagyítás egy pontból
Vigyünk minden pontot ugyanazon az O-ból induló félegyenesen **k-szor** olyan messzire! `k > 1` esetén **nagyítás**, `0 < k < 1` esetén **kicsinyítés**. Ha az arány {nagyítás aránya}, minden távolság és oldal ennyiszeresére nő. ==A −1-es arány a középpontos tükrözés.== Hétköznapi példa: lámpa és árnyék.

> megjegyzés: Hol látsz még kicsinyítést? Térkép, makett, fénykép…

### Feliratok
- kérdés 8: Nagyítás egy pontból
- arány csúszka: arány (k)
- nagyítás: nagyítás
- kicsinyítés: kicsinyítés
- helyben: minden pont helyben marad
- egy pontba: minden pont O-ba kerül
- tükrözés lesz: k = −1: középpontos tükrözés!
- túloldal: a kép O túloldalán van
- arány felirat: arány
- távolság O-tól: távolság O-tól

### Adatok
- nagyítás aránya: 2
- legkisebb arány: −2
- legnagyobb arány: 3

## 9. Összefoglalás: most te kezdj!
- **Középpontos tükrözés:** P, O, P′ egy egyenesen, `OP = OP′`; 180°-os forgatás.
- **Megmarad:** hossz, szög, körüljárás; a szakasz képe párhuzamos.
- **Szimmetrikus:** paralelogramma, kártyalap, S betű.
- **Nagyítás:** `k`-szoros távolság O-tól.

==Most te kezdesz: tégy középre, aztán mindig tükrözz!==

### Feliratok
- kérdés 9: Most te kezdesz!
- te kezdesz: Te kezdesz: kattints egy helyre!
- tanács: tipp: középre, aztán tükrözz!
- csak a közép: csak a középső nyitás biztos

### Adatok
- nyerő nyitások száma: 1
<!-- Ezen az asztalon a 23 nyitás közül csak a középső nyer biztosan (a lecke végigszámolja a játékfát). -->

<!-- kitalált példa: a pohárhelyek elrendezése, a háromszögek és a pontok koordinátái didaktikai példák. -->

<!-- Tanári megjegyzések:
  - A játék szabálya: felváltva tesztek le egy-egy poharat a jelölt helyekre; két pohár nem fedheti
    egymást (a középpontjuk távolsága legalább a pohár átmérője); aki nem tud letenni, veszít.
    A kerettanterv ezt „kerek asztalra poharak elhelyezése” néven említi; a lecke a helyeket előre
    kijelöli (23 hely), hogy a gép végig tudja számolni a játékot.
  - Az 1. lépésben a gép kezd, középre tesz, majd mindig tükröz – ez minden lépésre biztosan
    szabályos (2. lépés), ezért a gép mindig nyer. A 9. lépésben a diák kezd; a gép ekkor a teljes
    játékfát ismeri, és minden hibát kihasznál. A diák akkor nyer biztosan, ha középre tesz, aztán
    mindig tükröz.
  - Egy pohár a saját tükörhelyével csak akkor ütközne, ha a középponthoz közelebb lenne a pohár
    sugaránál – de ott a középső pohár miatt nincs szabad hely. Ezért kell a közepet elfoglalni.
  - A negatív arányú nagyítás (k < 0) nem tananyag; „kitekintés” bélyeggel szerepel, mert k = −1
    éppen a középpontos tükrözés.
  - A középpontosan szimmetrikus alakzat definíciója: van olyan pont, amelyre tükrözve az alakzat
    önmagába megy. A paralelogramma általában nem tengelyesen szimmetrikus; a téglalap és a rombusz
    (a paralelogramma különleges esetei) már igen.
-->

<!-- Matematikai ellenőrzés: P(−6; 3), O(−1; 1) → P′ = 2·O − P = (4; −1); A(−8; 0), B(−4; 4), C(−2; −1)
     tükörképe O(0; 0)-ra A′(8; 0), B′(4; −4), C′(2; 1); AB = √32 ≈ 5,66, BC = √29 ≈ 5,39, CA = √37 ≈ 6,08.
     A pohárjáték 23 helyén a teljes játékfát Pythonnal (memoizált keresés a szabad helyek halmazán) és a
     lecke L.checks() önellenőrzésével is végigszámoltam: az első játékos csak a középső nyitással nyer;
     a „középre, aztán tükrözz” stratégia minden lépésben szabályos lépést ad (egyik hely sem ütközik a
     tükörképével, csak ha a középsővel is ütközik). 2026-12-02. -->
