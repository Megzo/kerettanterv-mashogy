# Hogyan számolja ki az aknakereső a szomszédos aknákat? – kétdimenziós lista, lépésenkénti finomítás, függvény, tesztelés
tantárgy: Digitális kultúra · évfolyam: 11. · témakör: 1. Algoritmizálás, formális programozási nyelv használata

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-11/01-aknakereso.md

  A programok soronként feliratok: „t” = a tábla felépítése (2. lépés), „a1” = az aknas() függvény hibás változata,
  „b” = a belul() függvény, „a2” = az aknas() javított változata, „sz” = a szomszedok() függvény, „tb” = a tabla()
  függvény. Egy sor legfeljebb 40 karakter; a sor eleji » jel egy behúzási szint (4 szóköz). A programokat a lecke
  értelmezője (DigCode) valóban lefuttatja: minden kiírt szám, keret, hibaüzenet és teszteredmény a futásból jön.
  A # jel a feliratokban: a lecke ide írja a számot (a futásból vagy a táblából).
  A tábla aknáit a lecke generálja a „tábla magja” és az „aknák száma” adatból (kitalált tábla). A lecke úgy
  választja a magot, hogy a bal felső sarok három szomszédja közül pontosan egy legyen aknás, és a hibás program
  ennél többet számoljon; ha a megadott mag ezt nem teljesíti, a következő megfelelőt veszi (az önellenőrzés kiírja).
  Az 1. lépés „Tippelj!” lépés: a panel első bekezdése a kérdés, a második csak a tipp után olvasható.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: lefuttatom
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp! Nézzük meg!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- kitalált bélyeg: kitalált tábla
- gyorsítva bélyeg: gyorsítva
- kód név fej: név
- kód típus fej: típus
- kód érték fej: érték
- típus int: egész
- típus list: lista
- kód hibás sor felirat: #. sor
- IndexError hiba: A túl nagy index nem létezik: a program leáll.
- kattints felirat: Kattints egy cellára!
- hívás felirat: szomszedok(t, #, #) → #
- hívás hiba felirat: szomszedok(t, #, #) → hiba
- db felirat: db = #
- index cella: t[#][#]
- index hely: sor #, oszlop #
- index érték: érték: #
- index nincs: nincs ilyen
- átfordul felirat: a −1 a túlsó szél
- kívül felirat: kívül: 0
- várt felirat: helyesen: #
- csendes felirat: nincs hibaüzenet – csendben rossz
- a1 01: def aknas(t, r, o):
- a1 02: »return t[r][o]
- sz 01: def szomszedok(t, r, o):
- sz 02: »db = 0
- sz 03: »for dr in range(-1, 2):
- sz 04: »»for do in range(-1, 2):
- sz 05: »»»if dr != 0 or do != 0:
- sz 06: »»»»db += aknas(t, r + dr, o + do)
- sz 07: »return db
- b 01: def belul(n, r, o):
- b 02: »return 0 <= r < n and 0 <= o < n
- a2 01: def aknas(t, r, o):
- a2 02: »if not belul(len(t), r, o):
- a2 03: »»return 0
- a2 04: »return t[r][o]

### Adatok
<!-- forrás (az alábbiakra): a lecke választása (kitalált tábla) – nem mért adat -->
- aknák száma: 8
- tábla magja: 8

## 1. Mit ír ki a program a sarokba?
Az aknakereső minden mezőbe beírja, hány akna van körülötte. A bal felső sarok három szomszédja közül egy aknás. A kész program mit ír ki a sarokba?

A program ==többet ír ki, mint 1==, és hibát sem jelez. Pedig a sarok mellett csak egy akna van. Honnan jön a többi? Lépésenként kiderítjük, és megjavítjuk.

### Feliratok
- tipp kérdés 1: Mit ír ki a program a bal felső sarokba?
- tipp 1 egy: 1-et
- tipp 1 több: 1-nél többet
- tipp 1 hiba: hibaüzenetet
- kész program fej: a kész program
- sarok szomszéd felirat: a sarok mellett: # akna

## 2. A tábla a gépben: lista a listában
A gép nem rácsot tárol, hanem **kétdimenziós listát**: olyan listát, amelynek minden eleme egy sor. Egy sor **vektor**, azaz egydimenziós lista. `"t[2][3]"`: ==előbb a sor, aztán az oszlop==. Ez az **adatok absztrakciója**: a mezőből csak 1 (akna) vagy 0 marad. A cella **elemi** adat (egy egész szám), a sor és a tábla **összetett** (lista).

### Feliratok
- cím 2: A tábla a gépben: lista a listában
- t 01: t = []
- t 02: t.append([#, #, #, #, #, #])
- t 03: t.append([#, #, #, #, #, #])
- t 04: t.append([#, #, #, #, #, #])
- t 05: t.append([#, #, #, #, #, #])
- t 06: t.append([#, #, #, #, #, #])
- t 07: t.append([#, #, #, #, #, #])
- t 08: sor = t[#]
- t 09: x = t[#][#]
- sor fej: sor
- oszlop fej: oszlop
- elemi felirat: elemi
- összetett felirat: összetett
- sor tag: t[#]: egy sor (vektor)
- cella tag: t[#][#]: egy cella

## 3. Lépésenkénti finomítás
A **lépésenkénti finomítás** a feladatot részfeladatokra bontja, azokat még kisebbekre, amíg egy rész már egyszerű. A legkisebb részekből **függvény** lesz: névvel hívható programrész, amely a paramétereiből értéket ad vissza (`"return"`). ==Egy kis függvény külön is kipróbálható.==

> megjegyzés: Ugyanez házakkal, blokkokkal: dk 7–8/03.

### Feliratok
- cím 3: A feladat fája – a levelekből függvény lesz
- finomítás nyíl: finomítás: egyre kisebb részek
- fa gyökér: Számold ki minden mező számát!
- fa 1: végig minden cellán
- fa 2: egy cella: hány akna van körülötte?
- fa 11: két ciklus: sor, oszlop
- fa 21: a 8 szomszéd bejárása
- fa 22: egy szomszéd aknás-e?
- fv tabla: tabla(t)
- fv szomszedok: szomszedok(t, r, o)
- fv aknas: aknas(t, r, o)
- fv tabla le: új lista: minden mező száma
- fv szomszedok le: 0–8: hány aknás szomszéd
- fv aknas le: 1, ha akna, különben 0

## 4. Egy cella, nyolc szomszéd
A `"szomszedok(t, r, o)"` két egymásba ágyazott ciklussal bejárja a cella körüli 3 × 3-as keretet: a `"dr"` és a `"do"` értéke −1, 0 és 1. Magát a cellát kihagyja (`"if"`). Minden szomszédra meghívja az `"aknas"` függvényt, és az eredményt a `"db"` számlálóhoz adja. ==Kattints egy cellára==, és léptesd soronként!

### Feliratok
- cím 4: Egy cella, nyolc szomszéd
- következő gomb: Következő sor
- végig gomb: Futtasd végig
- kihagyja felirat: magát kihagyja

## 5. Tévhit: a rácson kívül hibaüzenet jön
Most a bal felső sarok: `"r = 0"`, így `"r + dr"` lehet −1. A Pythonban a negatív index ==a lista végéről számol==: `"t[-1]"` az utolsó sor. Nincs hibaüzenet, a keret átfordul a túlsó szélre, a szám csendben rossz. A jobb alsó sarokban viszont a túl nagy index nem létezik: `"IndexError"`. Ugyanaz a hiba, két tünet.

### Feliratok
- cím 5: Tévhit: a rácson kívül hibaüzenet jön
- bal sarok gomb: Bal felső sarok
- jobb sarok gomb: Jobb alsó sarok

## 6. Javítás: határfeltétel egy függvényben
A **határfeltétel** megmondja, mely indexek érvényesek. A `"belul"` egy láncolt összehasonlítással dönt: `"0 <= r < n"`. Az `"aknas"` előbb megkérdezi, és a táblán kívüli mezőt 0-nak veszi. A `"szomszedok"` változatlan: ==a javítás egyetlen helyen történt==. Próbáld ki a sarkokon!

### Feliratok
- cím 6: Javítás: határfeltétel egy függvényben
- határ be gomb: Határfeltétel: be
- határ ki gomb: Határfeltétel: ki
- változatlan felirat: szomszedok(t, r, o): változatlan
- új függvény felirat: új függvény
- javított felirat: javított

## 7. Tesztelés: a mintaadatot mi állítjuk elő
**Tesztelés**: ismert bemenettel lefuttatjuk a programot, és összevetjük a várt eredménnyel. A **mintaadatot** úgy állítjuk elő, hogy a szélsőséges helyeket is lefedje: sarok, szél, közép, üres és tele tábla. A hibás változat három teszten átmegy: ==csak a sarok és a szél buktatja le==.

> megjegyzés: Határeset és teszttábla elágazásnál: dk 9–10/03.

### Feliratok
- cím 7: Öt kis tábla, öt teszt
- teszt fej eset: eset
- teszt fej tábla: tábla
- teszt fej cella: cella
- teszt fej várt: várt
- teszt fej kapott: kapott
- eset sarok: sarok
- eset szél: szél
- eset közép: közép
- eset üres: üres
- eset tele: tele
- változat hibás felirat: a hibás változat
- változat javított felirat: a javított változat
- hibás gomb: A hibás változat tesztelése
- javított gomb: A javított változat tesztelése
- teszt összegzés: # / # teszt egyezik
- kattints sor felirat: Kattints egy sorra!

## 8. Alulról felfelé: az egész tábla
Most fordítva haladunk: **alulról felfelé építkezünk**. A kész, tesztelt `"szomszedok"` függvényből épül a `"tabla(t)"`: két egymásba ágyazott ciklus minden cellára meghívja, és az eredményeket egy új kétdimenziós listába gyűjti. A rács számai sorban kitöltődnek. ==Kipróbált darabokból rakjuk össze az egészet.==

### Feliratok
- cím 8: Kész darabokból az egész tábla
- tb 01: def tabla(t):
- tb 02: »szamok = []
- tb 03: »for r in range(len(t)):
- tb 04: »»sor = []
- tb 05: »»for o in range(len(t)):
- tb 06: »»»sor.append(szomszedok(t, r, o))
- tb 07: »»szamok.append(sor)
- tb 08: »return szamok
- végrehajtott felirat: végrehajtott sor: #
- szamok fej: szamok – az új lista
- újra gomb: Újra

## 9. Összefoglalás
A tábla kétdimenziós lista: előbb a sor, aztán az oszlop. A feladatot lépésenként finomítjuk, a részekből függvény lesz. A negatív index csendben a túloldalt olvassa – ezt csak a szélsőséges mintaadat mutatja meg. A tesztelt függvényekből alulról felfelé épül a kész program.

> megjegyzés: Kapcsolódó leckék: dk 7–8/02 (típusalgoritmusok), dk 9–10/04 (lista mint hivatkozás).

### Feliratok
- cím 9: Rács, függvény, teszt
- össz 1 cím: 1. feladatfa
- össz 1 szöveg: Részfeladatokra bontás, amíg egyszerű nem lesz.
- össz 2 cím: 2. függvények
- össz 2 szöveg: Minden levélből egy kis, külön hívható függvény.
- össz 3 cím: 3. teszt
- össz 3 szöveg: Sarok, szél, közép, üres, tele – várt és kapott.
- össz 4 cím: 4. egész tábla
- össz 4 szöveg: Két ciklus a tesztelt függvénnyel.
- hibás sarok felirat: hibás: #
- javított sarok felirat: javított: #
- sarok cím: a bal felső sarok két állapota

<!-- Tanári megjegyzések és források:
  Kitalált példa: a 6 × 6-os tábla és aknái (a lecke U.rngh álvéletlen-generátora a „tábla magja” adatból; nem egy
  valódi játék táblája), valamint a 7. lépés öt 4 × 4-es teszttáblája (a lecke kódja rakja össze őket, szándékosan:
  sarok, alsó szél, közép, üres, tele). Az aknakereső játékszabályából csak annyi kell, hogy minden mezőben a
  szomszédos (8 irányú) aknák száma áll; ez a kerettanterv javasolt tevékenysége („játékos feladatok (pl. tili-toli,
  aknakereső, memory)”), nem egy konkrét program leírása. Robbanás, „akna” mint fegyver nem jelenik meg: az akna
  rajzolt játékjel.

  Python-ellenőrzés (2026-12-16, Python 3.14): a negatív index a lista végéről számol (t[-1] az utolsó sor), a túl nagy
  index IndexError-t ad („list index out of range”). Forrás: Python Software Foundation, The Python Standard Library,
  „Common Sequence Operations”, 3. és 8. megjegyzés (negatív i vagy j esetén len(s) + i áll a helyén; IndexError, ha i a
  sorozaton kívül esik), https://docs.python.org/3/library/stdtypes.html, megnézve: 2026-12-16 (saját fordítás). A lecke programjai (a1, sz, b, a2, tb) valódi Pythonban ugyanazt
  adják, mint a vásznon: a hibás változat a bal felső sarokra a túlsó szél aknáit is számolja, a jobb alsó sarokban
  IndexError-ral leáll (a jobbra eső, 6-os oszlopindexnél); a javított változat minden cellára a helyes számot adja.
  A lecke önellenőrzése (L.checks) a vásznon kiírt számokat a lecke saját, független JavaScript-számolásával veti össze
  (a „várt” oszlop is ebből jön, nem a tesztelt programból).

  Miben tér el a DigCode a valódi Pythontól: csak részhalmaz (nincs tuple, szótár, osztály, import, try, listaértelmezés
  – ezért a tabla() ciklussal és append-del épít); a függvény nem érték; a kiírt hiba magyar magyarázat, a hibanév
  (IndexError) eredeti. A lecke a függvényeket közvetlenül hívja (DigCode.call) a táblával – ez ugyanaz, mintha a
  print(szomszedok(t, 0, 0)) sort futtatnánk. A „négyzetes tábla” feltevés: a belul() a sorok számát (len(t)) használja
  az oszlopokra is; téglalap alakú táblánál len(t[0]) kellene.

  Modell-egyszerűsítés: a rács a lista szemléltetése – a memóriában a lista sorokra mutató hivatkozások listája (dk
  9–10/04). A 8. lépés futása gyorsítva látszik (közel háromezer végrehajtott sor).

  Kapcsolódó leckék: dk 7–8/02 (típusalgoritmusok: összegzés, megszámlálás – itt a db számláló a megszámlálás), dk 7–8/03
  (eljárás, paraméter, felülről lefelé / alulról felfelé blokknyelven), dk 9–10/03 (határeset, teszttábla elágazásnál),
  dk 9–10/04 (lista mint hivatkozás, a [[0] * 3] * 3 csapda); a sorozatban 03 (tili-toli: tesztadat előállítása,
  invariáns).

  Beszélgetésindító: miért nem vette észre a hibát az „üres” és a „tele” teszt? (Üres táblán a túloldalt is 0 van; a
  tele tábla középső cellájának nincs a rácson kívüli szomszédja.) Melyik további teszt mutatná ki a hibát egy
  téglalap alakú táblán?
-->
