# Ha tízszer annyi az adat, tízszer tovább tart a rendezés? – rendezőalgoritmusok, lépésszám, hatékonyságvizsgálat
tantárgy: Digitális kultúra · évfolyam: 11. · témakör: 1. Algoritmizálás, formális programozási nyelv használata

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-11/02-rendezes-hatekonysag.md

  A programok soronként feliratok („kv 01” = a kiválasztásos rendezés 1. sora, „oe 01” = az összefésülő rendezésé).
  Egy sor legfeljebb 40 karakter; a sor eleji » jel egy behúzási szint (4 szóköz). Mindkét programot a lecke
  valóban lefuttatja (a lecke Python-részhalmaz értelmezőjével), a 2. és a 4. lépés számlálója a futásból jön. Ha egy
  sort átírsz, a futás is változik – az önellenőrzés jelzi, ha a futás már nem egyezik a vászon modelljével.
  A # jel a feliratokban: a lecke ide írja a számot (a futásból, a modellből vagy az adatokból).
  Az 1. lépés „Tippelj!” lépés: a panel első bekezdése a kérdés, a többi csak a tipp után olvasható.
  Minden összehasonlításszám, idő és arány a lecke számolása – a vásznon és a panelen nincs kézzel beírt eredmény.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: lefuttatom
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp! Nézzük meg!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- modell bélyeg: modell
- lassítva bélyeg: lassítva
- kiválasztásos név: kiválasztásos rendezés
- összefésülő név: összefésülő rendezés
- beszúrásos név: beszúrásos rendezés
- összehasonlítás felirat: # összehasonlítás
- kész jel: kész
- elemszám csúszka: elemszám (n)
- futtasd gomb: Futtasd
- lépés gomb: Lépés
- idő ns: # ns
- idő µs: # µs
- idő ms: # ms
- idő mp: # mp
- idő perc: # perc
- idő óra: # óra
- idő nap: # nap
- idő év: # év
- szám millió: # millió
- szám milliárd: # milliárd
- szám billió: # billió

### Adatok
<!-- forrás (az alábbiakra): a lecke beállítása (modell) – a véletlen listák magja; nem mért adat -->
- véletlenmag: 7

## 1. Tippelj! Ezerszer annyi név – mennyi idő?
Egy program {minta elemszám} rendezésével {minta idő} alatt végez. Mennyi idő kell {nagy elemszám} rendezéséhez?

A **rendezés** gyakori **típusfeladat**. Az egyik programmal ==napokig tart==, a másikkal egy óránál is kevesebb.

### Feliratok
- tipp kérdés 1: # név rendezése # mp. És # névé?
- tipp 1 tízszeres: kb. # perc – ezerszer annyi
- tipp 1 négyzetes: kb. # nap
- tipp 1 függ: attól függ, melyik program
- minta felirat: # név rendezése
- stopper felirat: eltelt: # mp
- idő tengely felirat: mennyi ideig tart # név rendezése?
- jel 1 mp: 1 mp
- jel 1 perc: 1 perc
- jel 1 óra: 1 óra
- jel 1 nap: 1 nap
- jel 1 hét: 1 hét
- ezerszeres felirat: ezerszer annyi idő: #
- kiválasztásos idő felirat: kiválasztásos: #
- összefésülő idő felirat: összefésülő: #

### Adatok
<!-- forrás (az alábbiakra): a tipp feltevése (modell) – a lecke kitalált helyzete, nem mért idő -->
- minta elemszám: 100 név
- minta idő: 1 mp
- nagy elemszám: 100 000 név

## 2. Időt mérjünk vagy lépést számoljunk?
A **hatékonyságvizsgálat** azt nézi, hogyan nő a munka az adat méretével. Stopperrel mérjük? Az idő a géptől, a nyelvtől, a terheléstől is függ. Mi az **összehasonlításokat** számoljuk: a `"hasonlit"` minden `"a[j] < a[m]"` előtt eggyel nő. ==A lépésszám géptől független.== A **kiválasztásos rendezés** minden körben a maradék legkisebbjét cseréli előre.

### Feliratok
- cím 2: Mit számolunk? Az összehasonlításokat
- kv 01: def kivalaszt(a):
- kv 02: »hasonlit = 0
- kv 03: »for i in range(len(a) - 1):
- kv 04: »»m = i
- kv 05: »»for j in range(i + 1, len(a)):
- kv 06: »»»hasonlit += 1
- kv 07: »»»if a[j] < a[m]:
- kv 08: »»»»m = j
- kv 09: »»x = a[i]
- kv 10: »»a[i] = a[m]
- kv 11: »»a[m] = x
- kv 12: »return hasonlit
- lista felirat: a lista a futás közben
- számláló felirat: hasonlit = #
- változók felirat: i = # · j = # · m = #
- hasonlít jel: a[j] < a[m] ?
- csere jel: csere
- helyén felirat: a helyén
- futás vége felirat: kész: # összehasonlítás
- kör sáv felirat: összehasonlítások körönként

## 3. Kétszer annyi elem – négyszer annyi munka
Az első körben a program n − 1 összehasonlítást végez, aztán eggyel kevesebbet, és így tovább. A körök egy **háromszöget** rajzolnak: összesen n · (n − 1) / 2. Kétszer annyi elemnél a háromszög mindkét oldala kétszeres, a területe ==kb. négyszeres==. Ez a **négyzetes** növekedés. Húzd a csúszkát!

### Feliratok
- cím 3: A körök háromszöge
- kör felirat: egy sor = egy kör
- háromszög felirat: n = #: # összehasonlítás
- kétszer felirat: kétszer annyi elem
- szorzó felirat: ×#
- felbontás felirat: # = 4 · # + #

## 4. Összefésülés: felezz, rendezz, fésüld össze
Az **összefésülő rendezés** felezi a listát, a feleket ugyanígy rendezi (**rekurzió**: a függvény önmagát hívja), majd összefésüli: mindig a két lista elejéből a kisebbet veszi. Szintenként legfeljebb n összehasonlítás, kb. log₂ n szint: ==legfeljebb kb. n · log₂ n==.

> megjegyzés: Felezés: dk 7–8/01. Összefésüléssel rendező programot Neumann János már 1945-ben írt.

### Feliratok
- cím 4: Felezés, majd összefésülés
- oe 01: def rendez(a):
- oe 02: »if len(a) < 2:
- oe 03: »»return a
- oe 04: »b = rendez(a[:len(a) // 2])
- oe 05: »c = rendez(a[len(a) // 2:])
- oe 06: »e = []
- oe 07: »while len(b) > 0 and len(c) > 0:
- oe 08: »»if b[0] <= c[0]:
- oe 09: »»»e.append(b.pop(0))
- oe 10: »»else:
- oe 11: »»»e.append(c.pop(0))
- oe 12: »return e + b + c
- felezés felirat: felezés
- fésülés felirat: összefésülés
- szint felirat: +#
- korlát felirat: szintenként ≤ #, # szint: ≤ #
- összesen felirat: a futás: # összehasonlítás
- másik gomb: Másik sorrend

## 5. A verseny: ugyanaz a lista, ugyanaz a tempó
Mindkét program ugyanazt a listát kapja, ==egy összehasonlítás egy ütem==. Fent a kiválasztásos, lent az összefésülő; a cinóber keret a két éppen összehasonlított elem. Állítsd az elemszámot 64-re, és figyeld a számlálókat: a különbség nem állandó, hanem nő.

### Feliratok
- cím 5: Rendezőverseny
- tempó felirat: 1 mp = # összehasonlítás
- arány felirat: arány: ×#

## 6. Tévhit: egy gyorsabb gép mindent megold
Sokan gondolják: elég egy gyorsabb gép. Tegyük a kiválasztásos rendezést egy {gyorsítás}-szer gyorsabb gépre, az összefésülőt a lassúra! Kis adatnál a gyors gép nyer, de a négyzetes munka gyorsabban nő: ==egy elemszám fölött a lassú gép előz==. A tempók modellek.

### Feliratok
- cím 6: Gyors gép, lassú program
- gyors sáv felirat: kiválasztásos · #× gyorsabb gép
- lassú sáv felirat: összefésülő · lassú gép
- egyforma sáv felirat: kiválasztásos · ugyanilyen gép
- gyorsabb jel: gyorsabb
- gyorsítás csúszka: a gyors gép gyorsítása
- sáv tengely felirat: elemszám (log. skála)
- gyors nyer felirat: itt a gyors gép nyer
- lassú nyer felirat: itt a lassú gép nyer
- előzés felirat: előzés kb. # elemnél
- előzés nincs felirat: a lassú gép mindenhol nyer
- tempó 6 felirat: lassú gép: # összehasonlítás/mp
- most felirat: most: n = #

### Adatok
<!-- forrás (az alábbiakra): a lecke beállítása (modell) – a gépek tempója nem mért érték, nagyságrendi szemléltetés -->
- lassú gép tempója: 100 millió összehasonlítás/mp
- gyorsítás: 1000

## 7. Lépésszám és méret egy grafikonon
Mindkét tengely **logaritmikus**: minden osztás tízszeres. Ez az algoritmusok **elemzése**: a kiválasztásos egyenese meredek, tízszer annyi adat ==százszor annyi összehasonlítás==. Az összefésülőé alig meredekebb a „tízszeres” vonalnál. A kiválasztásosét nagy n-re képlet adja: nála a sorrend nem számít.

### Feliratok
- cím 7: Hogyan nő a munka?
- tengely n: elemszám (n)
- tengely db: összehasonlítás
- jel kiválasztásos: kiválasztásos
- jel összefésülő: összefésülő (futás)
- jel tízszeres: tízszeres növekedés
- kiolvasás cím: n = #
- kiolvasás kv: kiválasztásos: #
- kiolvasás oe: összefésülő: #
- tíz felirat: tízszer annyi adat:
- szorzó kv: kiválasztásos ×#
- szorzó oe: összefésülő ×#
- log bélyeg: log. skála

## 8. Mikor jó mégis az egyszerű?
A **beszúrásos rendezés** az új elemet balra cseréli, amíg a bal szomszédja nagyobb. Véletlen sorrendnél ez is négyzetes, de ==majdnem rendezett listán alig dolgozik== – kevesebbet, mint az összefésülő. Az adat is számít.

> megjegyzés: Táblázatban rendezni: dk 7–8/12.

### Feliratok
- cím 8: Az adat is számít
- kezdő felirat: kezdőállapot: #
- véletlen gomb: véletlen
- majdnem gomb: majdnem rendezett
- fordított gomb: fordított
- táblázat cím: összehasonlítás ennél a listánál

## 9. Összefoglalás
A hatékonyság nem stopperrel mért idő, hanem az, ahogyan a lépésszám az adattal nő. A négyzetes rendezés tízszer annyi adatnál százszor annyit dolgozik, az összefésülő valamivel többet, mint tízszer annyit. Gyorsabb gép ezt nem hozza be. Az adat is számít: majdnem rendezett listán az egyszerű is jó.

### Feliratok
- cím 9: Rendezés: nem mindegy, melyik
- tanulság 1 cím: lépést számolj
- tanulság 1 szöveg: Az összehasonlítások száma géptől független – ezzel lehet programokat összevetni.
- tanulság 2 cím: az ütem számít
- tanulság 2 szöveg: Kétszer annyi adat: a négyzetesnél négyszer, az n · log₂ n-esnél kicsit több mint kétszer annyi munka.
- tanulság 3 cím: az adat is számít
- tanulság 3 szöveg: Majdnem rendezett listán a beszúrásos rendezés alig dolgozik – ott jó az egyszerű.
- mini négyzetes: négyzetes
- mini nlogn: n · log₂ n
- összegző mondat: Hatékonyság: ahogyan a lépésszám az adattal nő.


<!-- Tanári megjegyzések és források:
  A lecke modellje (nem mért adat): a lépésszám az ÖSSZEHASONLÍTÁSOK száma. A valódi futásidőbe az adatmozgatás, a
  memória, a nyelv és a gép is beleszól – a lecke ezt a 2. lépésben kimondja, és ezért számol lépést. A „gép tempója”
  (lassú gép: 100 millió összehasonlítás/mp, a gyors gép ennek 1–10 000-szerese) nagyságrendi szemléltetés, „modell”
  bélyeggel; nem egy valódi gép mért értéke. A tipp „100 név 1 mp” feltevése is kitalált helyzet (a lassú tempó a
  szemléltetés kedvéért ilyen kicsi).

  Kitalált adatok: minden lista seedelt véletlen számsor (a „véletlenmag” adat); a tipp „nevei” csak elképzelt
  elemek. A 4. lépés „Másik sorrend” gombja új (seedelt) keverést ad. A 8. lépés „majdnem rendezett” listája a
  rendezett lista, amelyben kb. n/10 szomszédos pár helyet cserélt.

  Hogyan számol a lecke (minden kiírt szám a futásból):
  - A két Python-programot (kv, oe) a lecke értelmezője valóban lefuttatja: a 2. lépés számlálója a hasonlit változó
    értéke, a 4. lépésé az, ahányszor a „if b[0] <= c[0]:” sor lefutott. Az önellenőrzés 8 és 16 elemen összeveti
    ezeket a lecke JavaScript-modelljével (azonos hasonlítási sorrend): egyeznek.
  - A verseny (5., 8. lépés), a grafikon (7.) és a gépek (6.) számai a JavaScript-modell futásai. Az összefésülő
    lépésszáma adatfüggő: egy seedelt, egymillió elemű véletlen sorozat elejein mérve (10, 20, 50 … 1 000 000 elem).
    A kiválasztásos rendezés lépésszáma NEM függ a sorrendtől: mindig n · (n − 1) / 2 (a program szerkezetéből: az
    i. körben n − 1 − i összehasonlítás); a nagy n-ekre a lecke ezt a képletet használja, és 100, ill. 1000 elemen a
    valódi futással ellenőrzi.
  - Ellenőrző értékek (saját számolás, a lecke újraszámolja): 8 elem → 28, 100 → 4950, 10⁵ → 4 999 950 000
    összehasonlítás (kiválasztásos). Az összefésülő a lecke seedjével: 100 elem → 548, 10⁵ → 1 536 577, 10⁶ →
    18 675 207 (legfeljebb n · ⌈log₂ n⌉; az n · log₂ n becslés 10⁵-re kb. 1,66 millió). Ebből a tipp: ezerszer annyi idő
    1000 mp ≈ 17 perc; kiválasztásos: 1 mp · 4 999 950 000 / 4950 ≈ 1 010 091 mp ≈ 11,7 nap („kb. 12 nap”);
    összefésülő: 1 mp · 1 536 577 / 548 ≈ 2804 mp ≈ 47 perc. A 6. lépésben 1000-szeres gyorsításnál az előzés kb.
    27 000 elemnél van, 10 000-szeresnél kb. 340 000 elemnél.
  - Tízszer annyi adat (n/10 → n): a kiválasztásosnál ×100 körül, az összefésülőnél ×12–16 (kis n-nél a nagyobb);
    kétszer annyi adat: ×4, ill. kb. ×2,1. A lecke ezért mondja: „valamivel több, mint tízszer annyi”.
  - A 3. lépés felbontása pontos: a 2n elemes háromszög = 4 db n elemes háromszög + n cella az átlón
    (pl. 120 = 4 · 28 + 8).

  Szakkifejezések, amelyek a panelen nincsenek: a négyzetes rendezés O(n²), az összefésülő O(n · log n) lépésszámú
  (O-jelölés); a beszúrásos rendezés rendezett bemeneten n − 1, fordított bemeneten n · (n − 1) / 2 összehasonlítást
  végez (a 8. lépés „fordított” beállítása ezt mutatja). A beszúrásos rendezés programját a lecke nem mutatja (csak a
  JavaScript-modellje fut): a 2. lépés kiválasztásos programjának mintájára a diákok megírhatják.

  Miben tér el a lecke értelmezője és programja a valódi Pythontól: a lecke Python-részhalmazt futtat (nincs tuple,
  ezért a csere segédváltozóval történik). Az összefésülő program b.pop(0) hívása és a szeletek (a[:k]) a valódi
  Pythonban maguk is elemeket mozgatnak – a program az összehasonlítások szemléltetésére jó, futásidőre nem
  optimalizált. Valódi programban a beépített rendezést használjuk; az is összefésülésre épülő, de bonyolultabb módszer
  (a lecke ezt nem állítja a panelen).

  Neumann János: Knuth, D. E.: Von Neumann's First Computer Program. Computing Surveys 2(4), 1970, 247–260. A cikk
  Neumann 1945-ös kéziratát elemzi: egy tárolt programú géphez (EDVAC) írt programot, amely rendezett sorozatok
  összefésülésével rendez („sorting data into nondecreasing order”). Megnézve a cikk annotált teljes szövegén:
  https://fermatslibrary.com/s/von-neumanns-first-computer-program (lekérdezve: 2026-12-16). Az „összefésülő rendezés”
  (merge sort) név nem a cikkből, hanem a későbbi szóhasználatból való.

  Kapcsolódó leckék: dk 7–8/01 (felezés, bináris keresés – „kétszer annyi szám, eggyel több kérdés”), dk 7–8/02
  (típusalgoritmusok – a kiválasztásos rendezés körönként egy minimumkiválasztás), dk 7–8/12 (rendezés táblázatban).

  > tervjavítás: a brief tévhitje „A rövidebb program a gyorsabb” (a kiválasztásos rövid, az összefésülő hosszabb) a
    lecke Python-részhalmazában nem mutatható: mindkét program 12 soros. A lecke ezt a tévhitet nem mondja ki.
  > tervjavítás: a brief szerint az összefésülőnél tízszer annyi adat „alig több mint tízszer” annyi munka; a lecke
    futásai szerint ×12–16 (n/10 → n, n = 100 … 10⁶) – a lecke szövege: „valamivel több, mint tízszer annyit”.
  > tervjavítás: a brief 8. lépése kis adatnál is az egyszerű rendezés előnyét említi; a modellben 8 véletlen elemnél a
    beszúrásos átlagosan kb. 19, az összefésülő kb. 16 összehasonlítást végez (200 seedelt keverés átlaga) – kis
    adatnál a különbség elhanyagolható, de az egyszerű nem kevesebb; az előnye a valódi futásidőben (kevesebb
    adatmozgatás) jelentkezik, amit a lecke nem modellez, ezért a panel csak a majdnem rendezett
    listáról állít előnyt (az önellenőrzés: 64 elemen 69 < 192).
-->

<!-- Szakmai ellenőrzés: informatikus (ajánlott), dátum: –, ajánlás verziója: – (még nincs lektorálva: a lépésszámok
  és a „négyzetes” / „n · log₂ n-es” szóhasználat, a gépi tempó modellje, a Neumann-hivatkozás, a programok
  Python-alakja) -->
