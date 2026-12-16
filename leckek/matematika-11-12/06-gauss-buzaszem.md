# Elfér-e a világ búzatermése egy sakktáblán? – számtani és mértani sorozat, összegképletek
tantárgy: Matematika · évfolyam: 11–12. · témakör: 6. Sorozatok

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/matematika-11-12/06-gauss-buzaszem.md
  Képlet a szövegben `…` között (a_n → aₙ, q^n → qⁿ, * → ·, >= → ≥, ~= → ≈).
  A feliratokban a # jel helyére a lecke számot ír – a # jeleket hagyd meg.
  Minden eredményt (5050, a 26. mező, 1,34 t, 2^64 − 1, a tábla tömege, az évek száma, a „lehagyás” tagja)
  a lecke maga számol az Adatokból, és ha a lenti eredmény-adat nem egyezik a számolásával, piros hibasávot mutat.
  A panelszöveg képleteiben a számok szó szerint állnak (pl. a 7. lépés 0,04 g-ja és 24,58-a a 40 mg-os szemből jön):
  ha egy bemenő adatot átírsz, a hozzá tartozó panelszöveget is igazítsd.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: számolás
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- bizonyítás bélyeg: bizonyítás
- becslés bélyeg: becslés
- legenda bélyeg: legenda
- hagyomány bélyeg: hagyomány
- n tengely: n
- an jel: `a_n`
- mező sorszám: #.
- számtani név: számtani sorozat
- mértani név: mértani sorozat
- számtani képlet: `a_n = a_1 + (n − 1) · d`
- mértani képlet: `a_n = a_1 · q^(n − 1)`
- számtani összeg: `S_n = n · (a_1 + a_n)/2`
- mértani összeg: `S_n = a_1 · (q^n − 1)/(q − 1)`
- nagy szám: 18 446 744 073 709 551 615
- szem: # szem

### Adatok
<!-- forrás (az alábbiakra): a sakktábla 8 × 8 mezője; a példasorozatok választott, nem mért számok -->
- mezők száma: 64
- példa első tag: 2
- példa differencia: 3
- példa kvóciens: 2
- szemtömeg: 40 mg
<!-- forrás: Nébih, Őszi búza kisparcellás fajtaösszehasonlító kísérleti eredmények 2019 (az „Ezerszem-tömeg” oszlop:
     111 fajta-sor, 30,9–44,9 g, átlag kb. 37 g → egy szem 31–45 mg; a 40 mg kerekített, jellemző érték),
     https://portal.nebih.gov.hu/documents/10182/1279896/HL2019+%C5%91szi+b%C3%BAza.pdf/7a771721-d490-85df-070e-61fce8154dec ,
     lekérdezve: 2026-12-16 -->

## 1. Tippelj! Búza a sakktáblán
A legenda szerint a sakk feltalálója ezt kérte jutalmul: az első mezőre 1 búzaszemet, a másodikra 2-t, a harmadikra 4-et, és így tovább – minden mezőre kétszer annyit, mint az előzőre. Mennyi búza kerülne a {mezők száma} mezőre összesen?

==A világ mai éves búzatermésének több százszorosa.== A végén kiszámoljuk – egyetlen kivonással.

### Feliratok
- tipp kérdés: Mennyi búza kerül a # mezőre összesen?
- tipp zsák: néhány zsáknyi
- tipp vonat: egy tehervonatnyi
- tipp világ: több száz évnyi világtermés
- tábla fej mező: mező
- tábla fej szem: búzaszem
- duplázás: ·2
- szabály: minden mezőn kétszer annyi, mint az előzőn

## 2. Sorozat: függvény a pozitív egészeken
A mező sorszáma `n`, a rajta lévő szemek száma `a_n`. Ez egy **számsorozat**: a pozitív egészeken értelmezett függvény. Megadható **képlettel** (`a_n = 2^(n − 1)`) vagy **rekurzióval**: első tag, és szabály, hogyan lesz az előzőből a következő (`a_(n+1) = 2 · a_n`). ==A grafikonja különálló pontok.==

> megjegyzés: Fibonacci-sorozat: minden tag az előző kettő összege – ez is rekurzió.

### Feliratok
- számtani gomb: számtani
- mértani gomb: duplázás
- fibonacci gomb: Fibonacci
- fibonacci név: Fibonacci-sorozat
- képlettel: képlettel:
- rekurzióval: rekurzióval:
- képlet 2 szt: `a_n = # + (n − 1) · #`
- képlet 2 mt: `a_n = # · #^(n − 1)`
- képlet 2 fib: van, de bonyolult (Binet-képlet)
- rek 2 első: `a_1 = #`
- rek 2 szt: `a_(n+1) = a_n + #`
- rek 2 mt: `a_(n+1) = a_n · #`
- rek 2 fib első: `a_1 = a_2 = 1`
- rek 2 fib: `a_(n+2) = a_(n+1) + a_n`
- csak egész: csak egész n-hez tartozik tag – a pontokat nem kötjük össze
- függvény: `n |-> a_n`

## 3. Számtani sorozat
A **számtani sorozat** minden tagja az előzőnél ugyanannyival, a **differenciával** (`d`) nagyobb: `a_(n+1) = a_n + d`. Az `n`-edik tagig `n − 1` lépés vezet, ezért

képlet: a_n = a_1 + (n − 1) · d

==A pontok egy egyenesen vannak==, amelynek meredeksége `d`. Negatív `d`-vel a sorozat csökken.

### Feliratok
- a1 csúszka: első tag (a₁)
- d csúszka: differencia (d)
- tizedik tag: `a_10 = # + 9 · #`
- tizedik érték: `= #`
- növő: növekvő sorozat (d > 0)
- csökkenő: csökkenő sorozat (d < 0)
- állandó: állandó sorozat (d = 0)
- egyenes: a pontok egy egyenesen, meredekségük d

## 4. A kis Gauss: két lépcsőből téglalap
Tippelj: mennyi `1 + 2 + … + 100`?

Fordítsd a lépcső másolatát a tetejére: `n × (n + 1)`-es téglalap lesz. Így `2S = n(n + 1)`, ==`S = n(n + 1)/2`==, {Gauss n}-ra {Gauss összeg} – nem `100 · 100 : 2`. Ugyanígy párosítva bármely számtani sorozatra: `S_n = n · (a_1 + a_n)/2`.

> megjegyzés: A hagyomány szerint a kisiskolás Gauss számolt így.

### Feliratok
- tipp4 kérdés: Mennyi 1 + 2 + 3 + … + #?
- tipp4 a: #
- tipp4 b: #
- tipp4 c: #
- n csúszka: lépcső magassága (n)
- lépcső: 1 + 2 + … + n
- másolat: fordított másolat
- szélesség: `n = #`
- magasság: `n + 1 = #`
- kimarad: `n · n : 2` ezt a sort kihagyja
- biz 1: `S = 1 + 2 + … + n`
- biz 2: `S = n + (n − 1) + … + 1`
- biz 3: `2S = n · (n + 1)`
- biz 3 ok: minden oszlop n + 1 magas
- biz 4: `S = [[n(n + 1)/2]]`
- biz 100: `S_# = [[# · #/2]] = #`
- tévhit 4: `# · # : 2 = #`
- általában: általában (számtani sorozatra):

### Adatok
<!-- forrás (az alábbiakra): a hagyományos Gauss-feladat (1-től 100-ig); az összeg számolt érték -->
- Gauss n: 100
- Gauss összeg: 5050
- lépcső kezdő n: 6

## 5. Mértani sorozat
A **mértani sorozat** minden tagja az előző ugyanannyiszorosa – a **kvóciens** (`q`) szorosa: `a_(n+1) = a_n · q`.

képlet: a_n = a_1 · q^(n − 1)

A pontok görbén vannak. Tévhit: „ez csak egy gyorsabban növő számtani”. Nem: ==ha `q > 1` (és `a_1 > 0`), a mértani előbb-utóbb bármely számtanit lehagyja.== Növeld a `d`-t!

### Feliratok
- q csúszka: kvóciens (q)
- d5 csúszka: a számtani sorozat differenciája (d)
- mt jel: `a_1 = 1, q = #`
- szt jel: `a_1 = 1, d = #`
- lehagy: a #. tagtól kezdve a mértani a nagyobb
- soha jel: `q <= 1`:
- soha: a mértani sosem éri utol
- tévhit 5: Tévhit: „csak egy gyorsabban növő számtani”
- cáfolat 5: a görbe előbb-utóbb minden egyenest lehagy

### Adatok
<!-- forrás (az alábbiakra): választott példa (a csúszkák kezdőértéke); a „lehagyás” tagja számolt érték -->
- verseny differencia: 20
- lehagyás tagja: 9

## 6. A mértani sorozat összege: egy kivonás
Írd le az összeget, alá a `q`-szorosát egy hellyel eltolva! A két sor tagjai a szélek kivételével párban egyeznek, ==a kivonásnál kiesnek==: `q · S_n − S_n = a_1 · q^n − a_1`. Ha `q != 1`:

képlet: S_n = a_1 · (q^n − 1) / (q − 1)

A sakktáblán `a_1 = 1`, `q = 2`, `n = 64`: `S_64 = 2^64 − 1`.

### Feliratok
- betűkkel gomb: betűkkel
- táblán gomb: a sakktáblán (q = 2)
- kiesnek: párban egyeznek – kiesnek
- különbség: `q · S_n − S_n = a_1 · q^n − a_1`
- különbség tábla: `2 · S_# − S_# = 2^# − 1`
- feltétel: ha q ≠ 1, osszunk (q − 1)-gyel:
- tábla összeg: `S_# = 2^# − 1 =`
- tábla szem: búzaszem

## 7. Hányadik mezőn lesz egy tonna?
Egy szem kb. {szemtömeg}. Melyik az első mező, ahol legalább 1 tonna van?

képlet: 2^(n − 1) · 0,04 g >= 10^6 g

Tízes alapú **logaritmust** véve: `n − 1 >= lg(2,5 · 10^7) / lg 2 ~= 24,58`. ==Tehát a {tonnás mező}. mező az első==, rajta {tonnás tömeg} búza van. Érdekesség: minden mezőn eggyel több szem van, mint az összes előzőn együtt.

### Feliratok
- n7 csúszka: mező sorszáma (n)
- levezetés 1: `2^(n − 1) · # g >= 10^6 g`
- levezetés 2: `2^(n − 1) >= #`
- levezetés 3: `(n − 1) · lg 2 >= lg(#)`
- levezetés 4: `n − 1 >= lg(#) : lg 2 ~= #`
- levezetés 5: `n = #`: `2^# · # g ~=` #
- mező kártya: #. mező
- mezőn: ezen a mezőn:
- előzők: az előző # mezőn együtt:
- eggyel: eggyel kevesebb!
- skála 0: 1 g alatt
- skála 1: 1 g – 1 kg
- skála 2: 1 kg – 1 t
- skála 3: 1 t – 1000 t
- skála 4: 1000 t – 1 millió t
- skála 5: 1 millió – 1 milliárd t
- skála 6: 1 milliárd t fölött
- egység 0: mg
- egység 1: g
- egység 2: kg
- egység 3: t
- egység 4: ezer t
- egység 5: millió t
- egység 6: milliárd t
- egység 7: billió t
- tonnás jel: ≥ 1 t

### Adatok
<!-- forrás (az alábbiakra): számolt értékek (a lecke a szemtömegből újraszámolja és ellenőrzi) -->
- tonna küszöb: 1 t
- tonnás mező: 26
- tonnás tömeg: 1,34 t
- log hányados: 24,58

## 8. A teljes tábla: hány évnyi termés?
A táblán `2^64 − 1 ~= 1,8 · 10^19` szem van. Ha egy szem {szemtömeg}, ez kb. {tábla tömege}. A világ búzatermése ({világtermés éve}) {világtermés} volt. ==A tábla tehát kb. {évek száma} teljes világtermése.== Húzd a szemtömeget: a hazai fajták szeme 31–45 mg – a nagyságrend nem változik.

### Feliratok
- tömeg csúszka: egy búzaszem tömege (mg)
- számolás 1: `2^# − 1 ~= #` szem
- számolás 2: `· # mg ~=` #
- számolás 3: : # ≈ #
- év: év
- évente: /év
- négyzet jel: 1 négyzet = 1 év teljes világtermése
- létra cím: tömeg, logaritmikus skálán
- létra szem: 1 szem
- létra mező: #. mező
- létra világ: világtermés (1 év)
- létra tábla: a teljes tábla
- forrás 8: világtermés: FAO, #. évi becslés
- ezer év: 1000 év

### Adatok
- világtermés: 843,9 millió t (2025, frissítendő)
<!-- forrás: FAO Cereal Supply and Demand Brief, 2026. december 4.; a csatolt adattábla (csdb-data-2026-12.xlsx,
     „WORLD WHEAT MARKET”, Production, 2025/26 sor = a 2025-ös naptári év termése): 843,87 millió t (becslés);
     2023: 792,4 · 2024: 800,4 · 2026 (előrejelzés): 822,3 millió t. https://www.fao.org/worldfoodsituation/csdb/en ,
     lekérdezve: 2026-12-16. A FAOSTAT adatbázisa (https://www.fao.org/faostat/) automatikusan nem volt lekérdezhető. -->
- világtermés éve: 2025
<!-- forrás: mint fent (a FAO-adattábla 1/ lábjegyzete: „Production data refer to the calendar year of the first year shown”) -->
- tábla tömege: 7,4 · 10^11 t
<!-- forrás: számolt érték: (2^64 − 1) · 40 mg -->
- évek száma: 874 év
<!-- forrás: számolt érték: a tábla tömege osztva a világterméssel, egészre kerekítve -->
- szemtömeg min: 30 mg
<!-- forrás: a csúszka alsó határa, a Nébih 2019-es fajtakísérlet legkisebb ezerszemtömege (30,9 g) alatt -->
- szemtömeg max: 50 mg
<!-- forrás: a csúszka felső határa, a Nébih 2019-es fajtakísérlet legnagyobb ezerszemtömege (44,9 g) fölött -->

## 9. Összefoglalás: két sorozat, két trükk
Számtani sorozat: állandó különbség, a pontok egyenesen; összege két lépcsőből: `S_n = n · (a_1 + a_n)/2`. Mértani sorozat: állandó hányados, a pontok görbén; összege eltolt kivonásból: `S_n = a_1 · (q^n − 1)/(q − 1)`. ==Mindkét összegképletet bebizonyítottuk.==

> megjegyzés: A duplázás mint hatvány: matek 9–10\/04 (papírhajtogatás). Szabálykeresés: matek 5–6\/12.

### Feliratok
- össz szt lépés: állandó különbség: +d
- össz mt lépés: állandó hányados: ·q
- össz szt trükk: két lépcső → téglalap
- össz mt trükk: eltolt kivonás
- össz gauss: `1 + 2 + … + # = #`
- össz tábla: `1 + 2 + 4 + … + 2^# = 2^# − 1`
- össz évek: szem ≈ # év teljes világtermése

<!-- Matematikai ellenőrzés (2026-12-16, Python 3 + a lecke L.checks() kampója, BigInt-tel):
     1 + 2 + … + 100 = 100 · 101 / 2 = 5050; 100 · 100 / 2 = 5000 (a tévhit 50-nel kevesebb: egy n hosszú sor fele).
     A két lépcső: az i. oszlop i + (n + 1 − i) = n + 1 magas → n × (n + 1)-es téglalap, 2S = n(n + 1).
     Számtani: a_n = 2 + (n − 1) · 3 = 3n − 1 (2, 5, 8, …, 23); rekurzió és képlet n = 1…20-ra egyezik.
     Mértani összeg: q · S_n − S_n = a_1 q^n − a_1; S_n = a_1 (q^n − 1)/(q − 1), q ≠ 1. Próba: a_1 = 2, q = 3, n = 10:
     2 · (3^10 − 1)/2 = 59 048 (tagonként összeadva is).
     2^64 − 1 = 18 446 744 073 709 551 615 (BigInt); a 64. mezőn 2^63, az előző 63-on 2^63 − 1 szem.
     Tonna: 2^(n − 1) · 0,04 g ≥ 10^6 g ⇔ 2^(n − 1) ≥ 2,5 · 10^7 ⇔ n − 1 ≥ lg(2,5 · 10^7)/lg 2 = 7,39794/0,30103 ≈ 24,575
     → n − 1 = 25, n = 26; 2^25 · 0,04 g = 1 342 177,28 g ≈ 1,34 t (a 25. mezőn 0,67 t).
     A tábla: (2^64 − 1) · 40 mg ≈ 7,379 · 10^20 mg = 7,379 · 10^11 t; 7,379 · 10^11 / 8,4387 · 10^8 ≈ 874,4 → 874 év.
     30 mg-mal ≈ 656 év, 50 mg-mal ≈ 1093 év. 5. lépés: 2^(n − 1) > 1 + 20(n − 1) először n = 9-nél (256 > 161;
     n = 8: 128 < 141). A brief „≈ 934 év”-e 790 millió t-val számolt; a FAO 2025-ös becslésével (843,9 millió t) 874 év. -->

<!-- forrás: a legendáról és Gaussról.
     A búzaszem-legenda (a sakk feltalálója és az uralkodó) sok változatban él; a legkorábbi írott forrást a lecke nem
     ellenőrizte, ezért csak „a legenda szerint” mondja, nevet, helyet, évszámot nem ad.
     Gauss: a legkorábbi beszámoló Sartorius von Waltershausen emlékirata (Gauss zum Gedächtniss, 1856; egyes források
     1855-öt írnak); B. Hayes (American Scientist, 2006, „Gauss's Day of Reckoning”,
     https://www.americanscientist.org/node/4372 , keresési összefoglaló alapján, lekérdezve: 2026-12-16) szerint abban
     csak „egy számtani sor” szerepel, az „1-től 100-ig” későbbi kiszínezés – ezért a lecke „a hagyomány szerint” mondja. -->

<!-- Tanári megjegyzések:
     · A sorozat első tagja a_1 (a kerettanterv és a magyar tankönyvek szokása); a számsorozat a pozitív egészeken
       értelmezett függvény. A „kvóciens” és a „differencia” a kerettanterv szava; a tankönyvek „hányados”, „különbség”
       néven is említik.
     · A mértani sorozatnál a lecke q ≠ 0-t és a_1 ≠ 0-t hallgatólagosan feltesz; a „lehagyja” állítás a_1 > 0, q > 1
       esetére szól (a panel kimondja).
     · A 7. lépés logaritmusa a 11. évfolyam 4. témaköréből jön (lg = tízes alapú logaritmus); ha még nem tanultátok,
       a csúszkával próbálgatva is megtalálható a 26. mező.
     · A búzatömeg becslés („becslés” bélyeg): a szemtömeg fajtánként és évenként változik (a Nébih 2019-es
       kísérletében 31–45 mg); a világtermés éves ingadozása (2023–2025: 792–844 millió t) a választ csak kicsit
       módosítja – a nagyságrend (sok száz év) biztos.
     · Brief-eltérések: a búzakupac „kilépése a tábláról” és a zsák/vagon/hajó-összevetés helyett színskála és
       logaritmikus tömeglétra (a zsák, vagon, hajó tömegének nem néztünk forrást); az 5. lépésben az a_1 = 1 rögzített,
       a második csúszka a versenytárs számtani sorozat d-je (a tévhit cáfolatához).
     · (részben)/(ellenőrizendő) tények sorsa: ezerszemtömeg – Nébih 2019 alapján ellenőrizve; világtermés – FAO CSDB
       2026. decemberi adattábla (2025: 843,9 millió t); legenda – forrás nélkül, „a legenda szerint”; Gauss – „a
       hagyomány szerint”, a forrás és a kiszínezés a fenti megjegyzésben. -->
