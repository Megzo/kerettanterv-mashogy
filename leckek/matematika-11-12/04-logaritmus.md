# Hány jegyű a legnagyobb ismert prím? – racionális kitevő, exponenciális függvény, logaritmus
tantárgy: Matematika · évfolyam: 11–12. · témakör: 4. Hatvány, gyök, exponenciális függvény, logaritmus

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/matematika-11-12/04-logaritmus.md
  Képlet a szövegben `…` között (2^3 → 2³, * → ·, - → −, <= → ≤, log_2 → log₂).
  Jelölés: lg = 10-es alapú, log_a = a alapú logaritmus; ⌊…⌋ = egészrész.
  Feliratban a # jel helyére a lecke számot ír.
  A vásznon megjelenő értékeket (hatványok, gyökök, logaritmusok, a jegyek száma, a logarléc leolvasása)
  a lecke maga számolja; az „eredmény” jellegű adatokat (lg 2, ∛2, 2^√2, log₂ 5, a rekordprím jegyeinek
  száma) újraszámolja, és eltérésnél piros hibasávot mutat. A panelszöveg képleteiben a számok szó szerint
  állnak: ha egy adatot átírsz, a hozzá tartozó szöveget is írd át.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: számoljuk ki
- magyarázat felirat: eredmény
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp!
- rossz tipp felirat: Sokan gondolják így – számoljuk ki!
- bizonyítás bélyeg: bizonyítás
- mérés bélyeg: szemléltetés, nem bizonyítás
- elv bélyeg: elv – a definíciót indokolja
- tengely x: x
- tengely y: y

## 1. Hány jegyű a rekordprím?
2024-ben a GIMPS önkéntes számítógép-hálózata megtalálta a **legnagyobb ismert prímet**: `2^136279841 − 1`. Hány számjegyből áll? Tippelj!

Egyetlen szorzással kiszámoljuk. Ehhez a hatványozást kiterjesztjük, majd megfordítjuk: ==ez a logaritmus==.

> megjegyzés: A rekord frissítendő. Egész kitevő: matek 9–10\/04.

### Feliratok
- tipp kérdés: A legnagyobb ismert prím (2024):
- tipp kérdés 2: Hány számjegyből áll?
- tipp 4: kb. 4 millió
- tipp 41: kb. 41 millió
- tipp 136: kb. 136 millió
- rekord cím: a szám eleje és vége
- eleje: eleje:
- vége: vége:
- hány jegy: ? számjegy
- 8. lépésben: Kiszámoljuk a 8. lépésben.
- felfedezés: GIMPS, 2024. október 12.

### Adatok
- prím kitevője: 136279841 <!-- forrás: https://www.mersenne.org/primes/ (GIMPS, a Mersenne-prímek táblázata, 52. sor: M136279841, 41 024 320 jegy, 2024. okt. 12., Luke Durant), lekérdezve: 2026-12-16 -->
- jegyek száma: 41 024 320 (2024, frissítendő) <!-- forrás: https://www.mersenne.org/primes/, lekérdezve: 2026-12-16; a lecke a kitevőből újraszámolja -->

## 2. Mi legyen a `2^(1/2)`?
Ismerjük: `2^0 = 1`, `2^1 = 2`, `2^2 = 4`. Mi legyen a `2^(1/2)`? Csábító: „a 2 fele, azaz 1”. De a **permanencia-elv** szerint a hatványozás azonosságai törtkitevőre is maradjanak érvényben. Akkor `(2^(1/2))^2 = 2^1`, tehát ==`2^(1/2) = √2 ≈ {gyök 2}`.== Ez nem tétel: így érdemes definiálni.

> megjegyzés: Húzd a csúszkát! Minden új pont a két szomszédja **mértani közepe**.

### Feliratok
- felezés csúszka: felezések száma
- tévhit fele: a 2 fele?
- tévhit kártya: Ha a 2 fele, azaz 1 lenne:
- nem 1: (2^(1/2))^2 = 1^2 = 1 != 2
- azonosság cím: azonosság marad:
- mértani közép: mértani közép:
- nem számtani: a számtani közép (egyenes) túl nagy
- új pontok: pontok száma: #

### Adatok
- gyök 2: 1,4142 <!-- forrás: saját számolás (Python, 2026-12-16): √2 = 1,41421356…; a lecke újraszámolja -->

## 3. Harmadok: az n-edik gyök
Ugyanígy `(2^(1/3))^3 = 2`, tehát `2^(1/3) = ∛2`: az a pozitív szám, amelynek köbe 2. Általában ==`a^(m/n)` az `a^m` **n-edik gyöke**== (`a > 0`), pl. `2^(2/3) = ∛4`. A hagyomány szerint egy jóslat kétszer akkora oltárt kért Délosz lakóitól; ha az oltár kocka, élét `∛2 ≈ {köbgyök 2}`-szeresére kell növelni.

> megjegyzés: Ez a **déloszi probléma**: körzővel és vonalzóval nem szerkeszthető.

### Feliratok
- n csúszka: a nevező (n)
- harmadolópont: a kitevő n egyenlő részre osztva
- térfogat 1: térfogat: 1
- térfogat 2: térfogat: 2
- él 1: él: 1
- él 2: él: ∛2 ≈ #
- oltár: kétszer akkora kocka
- n-edik gyök: `2^(1/#)` = a 2 #. gyöke ≈ #

### Adatok
- köbgyök 2: 1,2599 <!-- forrás: saját számolás (Python, 2026-12-16): ∛2 = 1,25992104…; a lecke újraszámolja -->
<!-- A déloszi legenda: Theón (Szmirna) Eratoszthenész Platonikosz című művét idézi – a déloszi jóslat egy kétszer
     akkora oltárt követelt egy járvány idején (a MacTutor kb. Kr. e. 430-ra teszi, a Platón-epizód kronológiailag
     kétséges). A forrás nem mondja, hogy az oltár kocka alakú – a lecke ezért írja: „ha az oltár kocka”.
     forrás: https://mathshistory.st-andrews.ac.uk/HistTopics/Doubling_the_cube/, lekérdezve: 2026-12-16.
     A szerkeszthetetlenséget P. Wantzel bizonyította (1837) – ezt a lecke nem részletezi. -->

## 4. Irracionális kitevő
És a `2^(√2)`? A `√2 = 1,41421…` nem tört, de **racionális közelítései** igen: `2^1,4`, `2^1,41`, `2^1,414`… Ezek értelmesek, és ==egy számhoz tartanak: ez a `2^(√2) ≈ {2 gyök 2 hatvány}`.== A kitevő alsó és felső közelítése közrefogja a hatványt. Nagyíts rá!

> megjegyzés: Ez szemléltetés: a pontos bizonyítás felsőbb matematika.

### Feliratok
- jegy csúszka: tizedesjegyek száma a kitevőben
- alsó: alsó
- felső: felső
- közrefog: a hatvány e kettő között van
- nagyítás: nagyítás: ×#

### Adatok
- 2 gyök 2 hatvány: 2,6651 <!-- forrás: saját számolás (Python, 2026-12-16): 2^√2 = 2,66514414…; a lecke újraszámolja -->

## 5. Az exponenciális függvény
Most már minden valós x-re értelmes az `a^x` (`a > 0`). Az `x |-> a^x` az **exponenciális függvény**. Húzd az alapot! Minden görbe átmegy a `(0; 1)` ponton, mert `a^0 = 1`. Ha `a > 1`, nő; ha `0 < a < 1`, csökken. Tévhit, hogy eléri a 0-t: ==`a^x` mindig pozitív.==

> megjegyzés: Az `a = 1` alap unalmas: `1^x = 1` állandó.

### Feliratok
- alap csúszka: alap (a)
- nő: a > 1: szigorúan nő
- csökken: 0 < a < 1: szigorúan csökken
- állandó: a = 1: állandó
- tükörkép: y = (1/a)^x
- tükör y: tükörkép az y tengelyre
- mindig pozitív: mindig pozitív:
- közös pont: (0; 1)
- értelmezés: értelmezési tartomány: ℝ
- értékkészlet: értékkészlet: ]0; ∞[

### Adatok
- kezdő alap: 2 <!-- forrás: kitalált példa (a csúszka kezdőértéke) -->

## 6. Megfordítva: a logaritmus
Fordítsuk meg a kérdést: hányadik hatványa a 2-nek a 8? A **logaritmus**: `log_a b` az a kitevő, amelyre a-t emelve b-t kapunk. ==`log_2 8 = 3`, mert `2^3 = 8`.== A `log_2 x` grafikonja a `2^x` görbéjének tükörképe az `y = x` egyenesre. Csak pozitív számnak van logaritmusa: `x > 0`.

> megjegyzés: Húzd a csúszkát: `2^x = 5` megoldása `x = log_2 5 ≈ {log2 5}`.

### Feliratok
- b csúszka: b (a 2 hányadik hatványa?)
- tükör: tükrözés az y = x egyenesre
- exp név: y = 2^x
- log név: y = log_2 x
- csak pozitív: x ≤ 0: nincs logaritmus
- példa log: `log_2 8 = 3`, mert `2^3 = 8`
- megoldás: 2^x = #
- megoldás 2: x = log_2 #

### Adatok
- log2 5: 2,3219 <!-- forrás: saját számolás (Python, 2026-12-16): log₂ 5 = 2,32192809…; a lecke újraszámolja -->
- kezdő b: 5 <!-- forrás: kitalált példa (a csúszka kezdőértéke) -->

## 7. Szorzás összeadással: a logarléc
A hatványozás azonosságából ==`lg(x · y) = lg x + lg y`== (bizonyítás a vásznon). A **logarléc** két `lg`-skála: a hosszak összeadódnak. Ha a felsőt `lg 2`-vel eltolod, a 3 alatt 6 áll. Összegre nincs ilyen szabály: `lg(2 + 3) != lg 2 + lg 3`.

### Feliratok
- bizonyítás cím: Miért lesz a szorzásból összeadás?
- legyen: legyen `x = 10^p` és `y = 10^q`
- szorzat sor: `x · y = 10^p · 10^q = 10^(p + q)`
- tehát: tehát `lg(x · y) = p + q = lg x + lg y`
- x csúszka: x (a felső skála eltolása)
- y csúszka: y (a futó vonal helye)
- skála C: C
- skála D: D
- lg skála: lg
- leolvasva: leolvasva: # · # ≈ #
- tévhit cím: Az összegre nem működik:
- tévhit sor 1: lg(2 + 3) = lg 5 ≈ #
- tévhit sor 2: lg 2 + lg 3 = lg 6 ≈ #
- húzd: ↔ húzd

### Adatok
- lg 2: 0,3010 <!-- forrás: saját számolás (Python, 2026-12-16): lg 2 = 0,30102999…; a lecke újraszámolja -->
- lg 3: 0,4771 <!-- forrás: saját számolás (Python, 2026-12-16): lg 3 = 0,47712125…; a lecke újraszámolja -->
- lg 5: 0,6990 <!-- forrás: saját számolás (Python, 2026-12-16): lg 5 = 0,69897000…; a lecke újraszámolja -->
- lg 6: 0,7782 <!-- forrás: saját számolás (Python, 2026-12-16): lg 6 = 0,77815125…; a lecke újraszámolja -->
- logarléc x: 2 <!-- forrás: kitalált példa (a felső skála kezdő eltolása) -->
- logarléc y: 3 <!-- forrás: kitalált példa (a futó vonal kezdőhelye) -->
<!-- Napier: Mirifici logarithmorum canonis descriptio, 1614 (forrás: https://mathshistory.st-andrews.ac.uk/Biographies/Napier/,
     lekérdezve: 2026-12-16). Logarléc: Gunter 1620-ban logaritmikus skálát rajzolt, Oughtred 1630-ban kör alakú,
     1632-ben két skálás logarlécet készített (forrás: https://mathshistory.st-andrews.ac.uk/Biographies/Oughtred/,
     lekérdezve: 2026-12-16; más források 1622-t írnak) – ezért a lecke a logarléc évét nem írja ki. -->

## 8. Hány jegyű?
Egy N pozitív egész **k-jegyű**, ha `10^(k−1) <= N < 10^k`, ezért ==jegyeinek száma `⌊lg N⌋ + 1`==. Ha `N = 2^p`, akkor `lg N = p · lg 2`; ugyanígy az **áttérés**: `log_2 N = lg N / lg 2`. A rekordnál `⌊136279841 · lg 2⌋ + 1 = {jegyek száma}`. A −1 nem számít: `2^p` nem 10 hatványa.

> megjegyzés: Húzd a p csúszkát: a gép a `2^p` minden jegyét kiírja.

### Feliratok
- p csúszka: p (a kitevő)
- jegyek: # jegy
- képlet jegyek: ⌊# · lg 2⌋ + 1 = #
- áttérés szorzó: log_2 N = lg N / lg 2 ≈ # · lg N
- rekord: a rekordprím
- rekord számolás: # · 0,30102999… ≈ #
- rekord eredmény: # számjegy
- oldalak: kb. # oldal, ha egy oldalra 3000 jegy fér

### Adatok
- áttérési szorzó: 3,3219 <!-- forrás: saját számolás (Python, 2026-12-16): 1 / lg 2 = log₂ 10 = 3,32192809…; a lecke újraszámolja -->
- kezdő p: 1000 <!-- forrás: kitalált példa (a csúszka kezdőértéke) -->

## 9. Összefoglalás: egy egyenlet, három kérdés
Az `a^x = b` egyenletben három mennyiség van. Ha b az ismeretlen: **hatványozás**; ha a: **gyökvonás**; ha x: **logaritmus**. ==A logaritmus kitevőt keres==, azonosságai a hatványozáséiból jönnek: a szorzásból összeadás lesz. Ezzel számoltuk ki egy {jegyek száma} jegyű prím jegyeinek számát.

### Feliratok
- össz egyenlet: a^x = b
- össz alap: alap
- össz kitevő: kitevő
- össz érték: hatványérték
- össz hatvány: b ismeretlen: hatványozás
- össz gyök: a ismeretlen: gyökvonás
- össz log: x ismeretlen: logaritmus
- össz kérdés hatvány: 2^3 = b
- össz kérdés gyök: a^3 = 8
- össz kérdés log: 2^x = 8
- össz példa hatvány: 2^3 = 8
- össz példa gyök: ∛8 = 2
- össz példa log: log_2 8 = 3
- össz azonosság 1: `a^(m/n)` = az `a^m` n-edik gyöke
- össz azonosság 2: `lg(x · y) = lg x + lg y`
- össz azonosság 3: jegyek száma: `⌊lg N⌋ + 1`

<!-- Matematikai ellenőrzés (2026-12-16, Python 3 decimal modullal, 60 jegyes pontossággal, és a lecke L.checks()
     kampójával, amely minden QA-képnél lefut):
  - lg 2 = 0,301029995663981…; 136 279 841 · lg 2 = 41 024 319,9453180467…, egészrésze + 1 = 41 024 320 (= GIMPS-adat).
    Lebegőpontosan (JS, double) ugyanez 41 024 319,945318…: a törtrész 0,945 messze van az egésztől, a kerekítési
    hiba (≈ 10⁻⁸) nem számít. A szám eleje 10^0,945318046… = 8,816943275… → „881 694…”; a vége
    2^136279841 mod 10^15 = …706 219 486 871 552, így 2^p − 1 vége „…486 871 551” (a lecke BigInt-tel, gyors hatványozással
    számolja). A −1 nem csökkenti a jegyek számát: ha 2^p k-jegyű, 10^(k−1) ≤ 2^p, és 2^p ≠ 10^(k−1) (nem osztható 5-tel),
    így 2^p − 1 ≥ 10^(k−1).
  - √2 = 1,41421356…; ∛2 = 1,25992105…; ∛4 = 1,58740105…; 2^√2 = 2,66514414…; 2^1,4 = 2,63901582…, 2^1,5 = 2,82842712…,
    2^1,41 = 2,65737163…, 2^1,414 = 2,66474965…, 2^1,4142 = 2,66511909…, 2^1,4143 = 2,66530381….
  - log₂ 5 = 2,32192809…; 1 / lg 2 = 3,32192809…; lg 3 = 0,47712125…, lg 5 = 0,69897000…, lg 6 = 0,77815125…;
    lg 2 + lg 3 = 0,77815125… = lg 6 ≠ lg 5.
  - 2^p jegyeinek száma (BigInt-tel kiírva, megszámolva) = ⌊p · lg 2⌋ + 1 minden 1 ≤ p ≤ 2000-re (a lecke init-je
    ellenőrzi); 2^100 = 1 267 650 600 228 229 401 496 703 205 376 (31 jegy).
  - 41 024 320 / 3000 ≈ 13 674,8 → kb. 13 675 oldal.
  - A felezőpontok: 2^((x₁ + x₂)/2) = √(2^x₁ · 2^x₂) – a lecke minden kirajzolt pontra összeveti Math.pow-val. -->

<!-- Tanári megjegyzések:
  - Történeti érdekesség (megjegyzésnek): Napier 1614-ben adta ki logaritmustábláját (Mirifici logarithmorum canonis
    descriptio); logaritmikus skálát Gunter rajzolt 1620-ban, logarlécet Oughtred készített (MacTutor szerint 1630,
    kör alakú; más források 1622-t írnak) – a lecke a vásznon ezért nem ír évszámot a logarléchez.
  - A permanencia-elv itt definíciót indokol (nem tétel); a panel és az „elv” bélyeg így mondja.
  - A 4. lépés (irracionális kitevő) szemléltetés: a hatvány a monotonitás miatt a két közelítő hatvány közé esik;
    a határérték pontos fogalma nem a 11. évfolyam anyaga.
  - Az e alapú (ln) logaritmust a 4 évfolyamos kerettanterv nem tanítja – a lecke nem használja.
  - A „déloszi probléma” hagyomány, nem dokumentált esemény; a lecke „a hagyomány szerint” kerettel írja.
  - A rekordprím adata gyorsan avul (2024-es rekord, 2026-12-16-án még érvényes): új Mersenne-prím esetén a
    „prím kitevője” és a „jegyek száma” adatot, a tippek számait és a 8. lépés „136279841” képletét kell átírni.
  - Kapcsolódó leckék: matek 9–10/04 (egész és negatív kitevő, normálalak, papírhajtogatás), matek 9–10/07
    (függvénytranszformációk, inverz tükrözés), matek 9–10/01 (√2 irracionalitása) – ezeket a lecke nem ismétli. -->
