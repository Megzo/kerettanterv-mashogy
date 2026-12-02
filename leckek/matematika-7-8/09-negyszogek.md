# Négyzet-e a rombusz? – négyszögek családja, szögek, terület
tantárgy: Matematika · évfolyam: 7–8. · témakör: 8. Síkbeli alakzatok

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/matematika-7-8/09-negyszogek.md
  Feliratban a # jel helyére a lecke számot vagy nevet ír.
  Képlet a szövegben `…` között (* → ·); a vásznon a képlet-feliratokban [[számláló/nevező]] emeletes tört.

  A választott definíciók (a kerettanterv halmazábra-szemlélete, „befogadó” definíciók – LEKTOR!):
  - trapéz: olyan négyszög, amelynek van (legalább egy) párhuzamos oldalpárja → a paralelogramma is trapéz;
  - paralelogramma: két párhuzamos oldalpárja van;
  - téglalap: minden szöge derékszög; rombusz: minden oldala egyenlő; négyzet: téglalap és rombusz is;
  - deltoid: két-két szomszédos oldala egyenlő (van szimmetriaátlója) → a rombusz is deltoid, és a deltoid
    lehet konkáv is (a lecke a konkáv deltoidot is deltoidnak veszi);
  - húrtrapéz: olyan trapéz, amelynek a csúcsai egy körön vannak (= szimmetrikus trapéz) → a téglalap is
    húrtrapéz, a nem téglalap paralelogramma nem az (hiába egyenlők a „szárai”).
  Ebből következik a halmazábra: téglalap = paralelogramma ∩ húrtrapéz, rombusz = paralelogramma ∩ deltoid,
  négyzet = deltoid ∩ húrtrapéz, deltoid ∩ trapéz = rombusz. Ha a használt tankönyv másképp definiál
  (pl. trapéz: „pontosan egy” párhuzamos oldalpár; deltoid csak konvex), a panelszöveget és a 3. lépés
  definíciós feliratait írd át – a halmazábra rajza a kódban van, azt a lektor jelezze.
-->
<!-- kitalált példa -->

## Közös

### Feliratok
- tippelj: Tippelj előbb!
- húzd: Húzd a csúcsokat!
- elfajul: Itt már nem lenne négyszög!
- név négyzet: négyzet
- név téglalap: téglalap
- név rombusz: rombusz
- név paralelogramma: paralelogramma
- név húrtrapéz: húrtrapéz
- név deltoid: deltoid
- név trapéz: trapéz
- név általános: általános négyszög
- halmaz négyszögek: négyszögek
- halmaz trapézok: trapézok
- halmaz paralelogrammák: paralelogrammák
- halmaz húrtrapézok: húrtrapézok
- halmaz deltoidok: deltoidok
- halmaz rombuszok: rombuszok
- halmaz téglalapok: téglalapok
- halmaz négyzetek: négyzetek

## 1. Négyzet-e a rombusz?
A **rombusz** minden oldala egyenlő. A **négyzet** minden oldala is egyenlő, és minden szöge derékszög. ==Tippelj előbb!== Melyik állítás igaz a vásznon? Csak az egyik, mindkettő, vagy egyik sem?

> megjegyzés: Szavazzatok, mielőtt bárki megnyomja a gombot!

### Feliratok
- kérdés 1: Négyzet-e a rombusz?
- állítás 1: 1. „Minden rombusz négyzet.”
- állítás 2: 2. „Minden négyzet rombusz.”
- tipp csak 1: Csak az 1. igaz
- tipp csak 2: Csak a 2. igaz
- tipp mindkettő: Mindkettő igaz
- tipp egyik sem: Egyik sem igaz
- jó tipp: jó tipp!
- rossz tipp: nem talált
- rombusz cáfolat: nincs derékszöge: nem négyzet
- négyzet igazolás: 4 egyenlő oldal: rombusz is!
- derékszöggel: derékszöggel már négyzet
- elforgatva: elforgatva is négyzet

## 2. Húzd a csúcsot!
Húzd a csúcsokat! A rács pontjaira ugranak, és a különleges helyzetekbe „beragadnak”. A lista élőben mutatja a párhuzamos és egyenlő oldalakat, a derékszögeket, a szimmetriatengelyeket és az átlókat. ==Egy négyszögnek egyszerre több neve is lehet.==

> megjegyzés: A gombok átalakítják a négyszöget. Melyiknek van a legtöbb neve?

### Feliratok
- kérdés 2: Mit tud ez a négyszög?
- legszűkebb: a legszűkebb neve:
- neve még: neve még:
- nincs más neve: nincs más neve
- sor párhuzamos: párhuzamos oldalpár
- sor egyenlő: egyenlő oldalak
- sor derékszög: derékszögek
- sor tengely: szimmetriatengely
- sor felezik: az átlók felezik egymást
- sor merőleges: az átlók merőlegesek
- sor átló egyenlő: az átlók egyenlő hosszúak
- sor konvex: konvex (nincs homorú szöge)
- egyenlő mind: mind a 4
- egyenlő szemközti: 2-2 szemközti
- egyenlő szomszédos: 2-2 szomszédos
- egyenlő három: 3 egyenlő
- egyenlő kettő: 2 egyenlő
- egyenlő nincs: nincs
- ragad párhuzamos: párhuzamos!
- ragad egyenlő: egyenlő oldalak!
- ragad derékszög: derékszög!

## 3. A négyszögek családja
Itt: a **trapéznak** van párhuzamos oldalpárja, a **paralelogrammának** kettő. A **deltoid** két-két szomszédos oldala egyenlő. A **húrtrapéz** csúcsai egy körön vannak. ==A négyzet minden halmazban benne van: téglalap, rombusz, deltoid is.== Húzd a csúcsot, és kövesd a pöttyöt!

> megjegyzés: Tankönyvenként eltér: van, ahol a paralelogramma nem trapéz.

### Feliratok
- kérdés 3: A négyszögek családja
- most: most: #
- konkáv deltoid gomb: konkáv deltoid

## 4. Konvex vagy konkáv?
Az **átló** két nem szomszédos csúcsot köt össze; a négyszögnek kettő van. Ha mindkét átló a négyszögön belül fut, a négyszög **konvex**. ==Ha az egyik átló kívül fut, a négyszög konkáv (homorú):== van egy 180°-nál nagyobb szöge.

> megjegyzés: Lehet-e konkáv trapéz? És konkáv deltoid?

### Feliratok
- kérdés 4: Konvex vagy konkáv?
- konvex: konvex
- konkáv: konkáv (homorú)
- átló definíció: átló: két nem szomszédos csúcsot köt össze
- mindkét átló belül: mindkét átló belül fut
- átló kívül: az egyik átló kívül fut
- kívül: kívül!
- nagy szög: 180°-nál nagyobb szög
- van nagy szög: van 180°-nál nagyobb szöge
- nincs nagy szög: minden szöge kisebb 180°-nál
- konvex gomb: konvex példa
- konkáv gomb: konkáv példa

## 5. Konkáv négyszögben is 360°?
Konkáv négyszögben is ==a belső szögek összege {belső szögösszeg}.== A homorú csúcsból induló átló belül fut, és két háromszögre vágja: `2 * 180°`. A homorú csúcsnál a **180°-nál nagyobb** szöget kell mérni – aki a kisebbiket méri, kevesebbet kap.

> megjegyzés: A csúcsok úgy ugranak, hogy minden szög egész fok legyen.

### Feliratok
- kérdés 5: Konkáv négyszögben is 360°?
- szögösszeg: a négy belső szög együtt
- két háromszög: két háromszög
- tévhit konkáv: Konkávnál kevesebb?
- cáfolat konkáv: Nem: a homorú szög nagyobb 180°-nál!
- kisebbik: ha a kisebbik szöget méred:

### Adatok
- belső szögösszeg: 360°

## 6. Körbesétálunk
Egy teknős körbesétál a sokszögön. Minden csúcsnál annyit fordul, amennyi ott a **külső szög**. A fordulásokat egy pontba gyűjtjük. ==Mire visszaér, pontosan egyszer fordult körbe: {külső szögösszeg}.== Háromszögben, négyszögben, ötszögben is.

> megjegyzés: Mennyi a szabályos hatszög egy külső szöge?

### Feliratok
- kérdés 6: Hányat fordul a teknős?
- külső szög: külső szög
- fordulások: a fordulások egy pontban
- egy kör: pontosan egy teljes kör
- tévhit több csúcs: Több csúcs, több fordulás?
- cáfolat több csúcs: Nem: mindig egy teljes kör.
- háromszög gomb: háromszög
- négyszög gomb: négyszög
- ötszög gomb: ötszög
- sétálj gomb: Sétálj újra!

### Adatok
- külső szögösszeg: 360°

## 7. Terület átdarabolással
Két egyforma **trapéz** paralelogrammát ad: alapja `a + c`, magassága `m`. Ezért `T = (a + c) * m / 2` = {trapéz területe}. A **deltoid** köré írt téglalap sarkai éppen lefedik a deltoidot: ==`T = e * f / 2` = {deltoid területe}== – ugyanígy a rombusznál.

> megjegyzés: Húzd a magasság csúszkáját: hogyan változik a terület?

### Feliratok
- kérdés 7: Darabold át!
- trapéz cím: két egyforma trapéz
- deltoid cím: deltoid a téglalapban
- trapéz képlet: T = [[(a + c) · m/2]]
- deltoid képlet: T = [[e · f/2]]
- paralelogramma lesz: paralelogramma
- téglalap fele: a téglalap fele
- magasság csúszka: a trapéz magassága (m)
- lejátszás gomb: Játszd le újra!

### Adatok
- trapéz alsó alapja: 10 cm
- trapéz felső alapja: 6 cm
- trapéz magassága: 4 cm
- trapéz területe: 32 cm²
- deltoid szimmetriaátlója: 7 cm
- deltoid másik átlója: 6 cm
- deltoid területe: 21 cm²
<!-- (10 + 6) · 4 / 2 = 32; 7 · 6 / 2 = 21. A deltoid szimmetriaátlóját a másik átló 2 + 5 cm-re osztja (kódban).
     A trapéz felső alapja 1 cm-rel beljebb kezdődik, mint az alsó (kódban): így nem húrtrapéz. -->

## 8. Tévhit: oldal · oldal?
Sokan a rombusz területét `a * a`-val számolják: itt `5 * 5` = {oldal négyzete}. De a rombusz nem négyzet! Nyomd le a csúszkával: az oldal marad, ==a terület fogy.== Helyesen `T = e * f / 2` = {rombusz területe}, és `a * m` is ennyi. `a * a` csak a négyzetnél jó.

> megjegyzés: A deltoidnál sem a két oldal szorzata a terület!

### Feliratok
- kérdés 8: Oldal · oldal a rombusz területe?
- tévhit rombusz: Rombusz: T = a · a?
- cáfolat rombusz: csak a négyzetnél!
- rombusz csúszka: a rombusz magassága (m)
- négyzet gomb: Legyen négyzet!
- négyzet lett: most négyzet: a · a is jó
- négyzet szellem: az a · a négyzet

### Adatok
- rombusz oldala: 5 cm
- rombusz hosszabb átlója: 8 cm
- rombusz rövidebb átlója: 6 cm
- rombusz területe: 24 cm²
- oldal négyzete: 25 cm²
<!-- Az átlók merőlegesen felezik egymást: 4² + 3² = 5² → az oldal 5 cm (a 10. lecke Pitagorasz-tétele).
     T = 8 · 6 / 2 = 24 cm², a magasság 24 / 5 = 4,8 cm; a · a = 25 cm². -->

## 9. Összefoglalás
- **Halmazábra:** a négyzet téglalap és rombusz is; a rombusz paralelogramma és deltoid is.
- **Konkáv:** az egyik átló kívül fut.
- **Szögek:** belső összeg {belső szögösszeg}, külső összeg {külső szögösszeg}.
- **Terület:** trapéz `(a + c) * m / 2`, deltoid és rombusz `e * f / 2`.

==Egy négyszögnek több neve is lehet.==

### Feliratok
- kérdés 9: A négyszögek egy pillantásra
- össz belső: belső szögek: #
- össz külső: külső szögek: #
- össz trapéz: trapéz
- össz deltoid: deltoid, rombusz

<!-- Tanári megjegyzések:
  - LEKTOR: a definíciók (trapéz „legalább egy” párhuzamos oldalpár; deltoid konkáv is lehet; húrtrapéz = a csúcsai
    egy körön) és a halmazábra a használt tankönyvcsaládhoz igazítandó – lásd a fájl eleji megjegyzést.
  - A halmazábra egymást metsző lekerekített téglalapokból áll: a paralelogrammák jobb széle a trapézokéval
    egybeesik (kettős vonal), mert a deltoid ∩ trapéz pontosan a rombuszok halmaza – ez másképp nem rajzolható.
  - A 2–4. lépésben a csúcsok egész rácspontra ugranak; a tulajdonságokat a lecke pontos egész aritmetikával
    dönti el (párhuzamos: vektoriális szorzat 0, derékszög: skaláris szorzat 0, egyenlő: hossznégyzetek).
    „Ragadás”: a pöttyhöz közeli rácspontok közül az nyer, ahol több különleges viszony van.
  - Az 5–6. lépésben a csúcsok úgy ugranak, hogy minden szög egész fok legyen (a kiírt összeg így pontos).
  - Az 5. lépés két háromszögre vágása a homorú csúcsból induló átlóval új az 5–6. évfolyamhoz képest (ott csak
    említés); a 6. lépés teknős-sétája a külső szögek összegét háromszögre, négyszögre, ötszögre mutatja.
  - Tévhitek a vásznon: a négyzet nem rombusz (1.), konkávnál kevesebb a szögösszeg (5.), több csúcs több
    fordulás (6.), rombusz területe a · a (8.).
-->

<!-- Matematikai ellenőrzés (2026-12-02, kézi számolás + Node.js + a lecke L.checks() önellenőrzése, a QA minden képnél futtatja):
  - 1. lépés: a rombusz szögei 60°, 120°, 60°, 120° (a rajzolt csúcsokból); a jobb oldali alakzat négyzet (props()).
  - Halmazábra: négyzet ⇒ téglalap és rombusz; rombusz ⇔ paralelogramma ∧ deltoid; téglalap ⇔ paralelogramma ∧
    húrtrapéz; deltoid ∧ trapéz ⇒ rombusz – a lehetséges tartományok (0, 1, 3, 5, 7, 8, 11, 15) mind mintapéldával fotózva.
  - 5. lépés: konkáv példa 45° + 45° + 230° + 40° = 360°; konvex példa 75° + 80° + 115° + 90° = 360°; húzás után is
    egész fokok, összegük 360°. A kisebbik szöggel (130° a 230° helyett) 260° jönne ki.
  - 6. lépés: külső szögek – háromszög 120° + 130° + 110°, négyszög 80° + 95° + 85° + 100°, ötszög 65° + 75° + 70° +
    80° + 70°, mind 360°; a körcikkek a teknős irányai között, együtt egy teljes kör.
  - 7. lépés: (10 + 6) · 4 / 2 = 32 cm² (m = 1…8 cm: 8 · m); a két trapéz együtt 64 cm²-es paralelogramma, alapja
    16 cm. Deltoid: 7 · 6 / 2 = 21 cm², a téglalap 42 cm²; a négy sarok 180°-os forgatással pontosan a deltoidra kerül.
  - 8. lépés: 4² + 3² = 5²; 8 · 6 / 2 = 24 cm² = 5 · 4,8; a · a = 25 cm² csak m = 5 cm-nél (négyzet: e = f ≈ 7,07 cm).
-->
