# Miért nem rakható ki minden összekevert tili-toli? – vektor, invariáns, tesztadat előállítása
tantárgy: Digitális kultúra · évfolyam: 11. · témakör: 1. Algoritmizálás, formális programozási nyelv használata

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-11/03-tili-toli.md

  A programok soronként feliratok („lep 01” = a lépés-program 1. sora, „kev” = a keverő, „inv” = az inverziószámláló,
  „jav” = a javított keverő vége). Egy sor legfeljebb 40 karakter; a sor eleji » jel egy behúzási szint (4 szóköz).
  A programokat a lecke valóban lefuttatja (DigCode-értelmező): a kimenet, a változók értéke a futásból jön. A „#” jel a
  kódsorban: ide írja a lecke a pillanatnyi táblát, a magot vagy a kattintott rekesz számát.
  Az ezer keverést a lecke saját JavaScript-kódja végzi, PONTOSAN a „kev” program szabályával és generátorával; az
  önellenőrzés összeveti az első három keverést az értelmező futásával. Ha a „kev” sorait átírod, a vásznon a nagy futás
  NEM változik – az önellenőrzés jelzi az eltérést.
  A # jel a többi feliratban: a lecke ide írja a számot (a futásból vagy az adatokból).
  Az 1. lépés „Tippelj!” lépés: a panel 2. bekezdése csak a tipp után olvasható.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: lefuttatom
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp! Nézzük meg!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- egyszerűsítve bélyeg: egyszerűsítve
- kód kimenet: kimenet
- kód név fej: név
- kód érték fej: érték
- kirakható felirat: kirakható
- nem kirakható felirat: nem kirakható
- páros felirat: páros
- páratlan felirat: páratlan
- paritás felirat: paritás
- inverzió felirat: inverziók: #
- vektor felirat: a tábla vektorként (az üres hely: 0)
- index felirat: index
- keverés sorszám felirat: #. keverés
- tengely darab: darab

## 1. Kirakható-e minden keverés?
A **tili-toli** 3 × 3-as tábláján 8 csempe és egy üres hely van: csak az üres hely melletti csempe csúszhat be. A program véletlen sorrendbe rakja a csempéket. Kirakható-e mindig?

Nem: a véletlen sorrend ==az esetek kb. felében kirakhatatlan==. Hibaüzenet nincs – ez **csendes hiba**.

> megjegyzés: Hogyan kevernéd meg te?

### Feliratok
- tipp kérdés 1: Véletlen sorrend: kirakható-e mindig?
- tipp 1 mindig: mindig
- tipp 1 fele: az esetek kb. felében
- tipp 1 soha: szinte soha
- kirakott felirat: kirakott állás
- keverés felirat: véletlen sorrend
- próba felirat: az első # keverés – kirakható?
- számláló felirat: kirakható: # / #

## 2. A tábla mint vektor
A program a táblát **vektor**ban tárolja: egy 9 elemű, 0-tól indexelt listában (a 0 az üres hely). Az `"i"` indexű rekesz sora `"i // 3"`, oszlopa `"i % 3"`. Egy **lépés**: az üres hely és egy szomszédos csempe cseréje. Kattints egy csempére: a program lefut, és ==csak szomszédot cserél==.

> megjegyzés: A 01-es lecke a rácsot listák listájaként tárolja.

### Feliratok
- cím 2: A tábla = egy 9 elemű lista
- sor oszlop felirat: # // 3 = # (sor) · # % 3 = # (oszlop)
- kattints felirat: kattints egy csempére!
- csere felirat: szomszéd – csere
- nincs csere felirat: nem szomszéd – nincs csere
- lep 01: t = #
- lep 02: c = #
- lep 03: u = t.index(0)
- lep 04: sor = abs(u // 3 - c // 3)
- lep 05: osz = abs(u % 3 - c % 3)
- lep 06: if sor + osz == 1:
- lep 07: »t[u] = t[c]
- lep 08: »t[c] = 0
- lep 09: print(t)

## 3. Keverés szabályos lépésekkel
Első ötlet: a kirakott állásból {lépéses keverés hossza} véletlen, **szabályos lépés**. Minden lépés visszacsinálható, ezért ==az így kevert tábla mindig kirakható==: a lépéseket fordított sorrendben visszajátszva újra rendben lesz. A keverő így csak olyan állást állít elő, amely a kirakottból elérhető.

### Feliratok
- cím 3: # lépés előre – # lépés vissza
- előre felirat: előre: # / # lépés
- vissza felirat: vissza: # / # lépés
- kirakva felirat: újra kirakva
- napló felirat: a lépések naplója
- másik lépéssor gomb: Másik lépéssor

### Adatok
- lépéses keverés hossza: 100 lépés

## 4. Keverés sorrenddel – ezerszer
Második ötlet: a csempék **véletlen sorrend**be. A generátor a **mag**ból számol: ugyanaz a mag ugyanazt a sorrendet adja. A lecke {keverések száma} keverést állít elő **tesztadat**ként, és egy ellenőrző program mindegyikről eldönti, kirakható-e. ==Kb. a fele nem az.== Állíts másik magot: az arány megmarad.

### Feliratok
- cím 4: # keverés – # tesztadat
- kev 01: x = #
- kev 02: t = [1, 2, 3, 4, 5, 6, 7, 8, 0]
- kev 03: for i in range(8, 0, -1):
- kev 04: »x = 16807 * x % 2147483647
- kev 05: »j = x % (i + 1)
- kev 06: »s = t[i]
- kev 07: »t[i] = t[j]
- kev 08: »t[j] = s
- kev 09: print(t)
- első futás felirat: az 1. keverés az értelmezőben
- arány felirat: kirakható: # %
- újra gomb: Keverj újra!
- mag csúszka: véletlenmag (x kezdőértéke)

### Adatok
- keverések száma: 1000
- véletlenmag: 7
- generátor szorzója: 16807 <!-- forrás: Park, S. K. – Miller, K. W.: Random number generators: good ones are hard to find. Communications of the ACM 31(10), 1988, 1192–1201, https://doi.org/10.1145/63039.63042 (bibliográfiai adatok a Crossref-rekordból, a cikk szövegét nem láttam; a szorzó és a modulus másodlagos forrásból: https://en.cppreference.com/w/cpp/numeric/random/linear_congruential_engine, std::minstd_rand0 = linear_congruential_engine<…, 16807, 0, 2147483647>, „adopted as Minimal standard in 1988 by Park and Miller”), lekérdezve: 2026-12-16 -->
- generátor modulusa: 2147483647 <!-- forrás: mint fent (2^31 − 1), lekérdezve: 2026-12-16 -->

## 5. Számoljuk meg az inverziókat!
Mi választja szét a két csoportot? Olvasd a csempéket sorban, az üres helyet kihagyva. **Inverzió** egy pár, amelyben a nagyobb szám áll elöl. A két egymásba ágyazott ciklus minden párt megnéz, és megszámolja az inverziókat – ez a **megszámlálás** típusfeladat. Az ívek a megszámolt párok. A ==paritás== dönt.

### Feliratok
- cím 5: Hány pár áll fordított sorrendben?
- inv 01: t = #
- inv 02: db = 0
- inv 03: for i in range(9):
- inv 04: »for j in range(i + 1, 9):
- inv 05: »»if t[i] > t[j] > 0:
- inv 06: »»»db = db + 1
- inv 07: print(db, db % 2)
- pár inverzió felirat: t[#] = # > t[#] = # – inverzió
- pár rendben felirat: t[#] = #, t[#] = # – nem inverzió
- újra futtat gomb: Futtasd újra!

## 6. Tévhit: csak elég sokáig kell próbálkozni
Sokan gondolják így. Lépj a táblán! Az inverziók száma változik, a paritás nem: vízszintes lépés nem változtat a sorrenden, függőleges lépés egy csempét két másik mellett visz el: ±2 vagy 0. A kirakott állás 0 inverziós, páros – ==páratlanból sosem lesz páros==. Ez egy **invariáns**.

### Feliratok
- cím 6: Próbálkozz – a paritás marad
- vízszintes felirat: vízszintes lépés: a sorrend nem változik
- függőleges felirat: függőleges lépés: 2 csempén át, #
- napló inverzió felirat: inverziók lépésenként
- véletlen lépések gomb: 20 véletlen lépés
- vissza alap gomb: Vissza a kiinduló álláshoz
- cél felirat: a cél: 0 inverzió, páros

## 7. Teljes ellenőrzés: minden állás
Tesztadat helyett most ==az összes állás==. A program a kirakott állásból **szélességi bejárással** halad: előbb az 1 lépésre levő állásokat sorolja fel, aztán a 2 lépésre levőket, és így tovább. A vászon számai a bejárásból jönnek. Húzd a csúszkát!

> megjegyzés: A 4 × 4-es táblán a szabály bonyolultabb: ott az üres hely sora is számít.

### Feliratok
- cím 7: Az összes sorrend – bejárva
- összes felirat: 9! = # sorrend
- elérhető felirat: elérhető: #
- legtávolabbi felirat: legtávolabbi: # lépés
- páros mind felirat: páros inverziójú: # – mind elérhető
- páratlan egy sem felirat: páratlan inverziójú: # – egy sem
- tengely távolság: lépésszám a kirakott állástól
- tengely állások: állások száma
- példa felirat: egy # lépésre levő állás
- távolság csúszka: távolság a kirakott állástól

## 8. Javítás és újrateszt
**Hibajavítás**: ha keverés után páratlan az inverziószám, a keverő felcseréli az 1-es és a 2-es csempét. Ez a csere pontosan egy pár sorrendjét fordítja meg, így a paritás páros lesz. Kapcsold be a javított keverőt, és futtasd újra a tesztet: ==mind kirakható==.

> megjegyzés: Kézzel két-három keverést próbálnál ki. A gépi teszt mindet megnézi.

### Feliratok
- cím 8: A javított keverő – újra tesztelve
- jav 01: t = #
- jav 02: db = 0
- jav 03: for i in range(9):
- jav 04: »for j in range(i + 1, 9):
- jav 05: »»if t[i] > t[j] > 0:
- jav 06: »»»db = db + 1
- jav 07: if db % 2 == 1:
- jav 08: »a = t.index(1)
- jav 09: »b = t.index(2)
- jav 10: »t[a] = 2
- jav 11: »t[b] = 1
- jav 12: print(t)
- hibás keverő felirat: eredeti keverő
- javított keverő felirat: javított keverő
- teszt bukott felirat: teszt: # kirakhatatlan – hibás
- teszt sikeres felirat: teszt: mind a # kirakható
- javítás gomb: Javított keverő be
- javítás ki gomb: Javított keverő ki

## 9. Összefoglalás
A véletlen sorrend hibája csendes: nincs hibaüzenet, csak kirakhatatlan tábla. A kulcs egy **invariáns**, amit egyetlen lépés sem változtat meg: az inverziók paritása. A hibát ==sok, gépi előállítású tesztadat== mutatta meg, a szabályt pedig a teljes bejárás ellenőrizte.

> megjegyzés: Rokon leckék: a dk 5–6/09 (labirintus) a tesztelést robottal, a dk 9–10/03 teszttáblával mutatja.

### Feliratok
- cím 9: Amit egy lépés nem változtat meg
- összegzés vektor felirat: inverziók: # – páratlan
- szabály felirat: Amit egy lépés nem változtat meg, az a kirakhatóság kulcsa.
- teszt szabály felirat: Teszteld sok, gépi előállítású adattal!

<!-- Tanári megjegyzések és források:
  A matematikai tétel: Johnson, W. W. – Story, W. E.: Notes on the „15” Puzzle. American Journal of Mathematics 2(4),
  1879, 397–404, https://doi.org/10.2307/2369492 (bibliográfiai adatok a Crossref-rekordból, lekérdezve 2026-12-16; a cikk szövegét
  nem láttam: a tartalmát – Johnson: a páratlan permutáció nem érhető el; Story: minden páros elérhető – másodlagos
  forrásból, a MathWorld „15 Puzzle” szócikkéből és a Wikipédia „15 puzzle” szócikkéből ismerem). A lecke ezt nem
  idézi, hanem a saját bejárásával ellenőrzi: a 3 × 3-as táblán a kirakott állásból (1 2 3 / 4 5 6 / 7 8 _) elérhető
  állások pontosan a páros inverziójúak (a 9! = 362 880 sorrend fele), és a legtávolabbi 31 lépésre van. Saját
  ellenőrzés (2026-12-16, Python 3.14, szélességi bejárás mind a 362 880 sorrendre): 181 440 elérhető állás, a
  legnagyobb távolság 31 lépés (2 ilyen állás van), és minden sorrendre igaz: elérhető ⇔ páros inverziószám (az üres
  hely nélkül). A lecke ugyanezt JavaScriptben újraszámolja, és az önellenőrzés (L.checks) összeveti.
  A 15-ös kirakó történetéről (díj, „15-őrület”) a lecke szándékosan nem állít semmit: elsődleges forrást nem néztem meg.

  4 × 4-es tábla: ott az inverziók paritása mellett az üres hely sora is számít (páros szélességű táblán egy függőleges
  lépés három csempét ugrik át, így a paritás változik). A lecke csak egy mondatban említi.

  A generátor: x ← 16807 · x mod (2^31 − 1) – a Park–Miller-féle „minimal standard” Lehmer-generátor (Communications of
  the ACM 31(10), 1988; a cikk szövegét nem láttam, a szorzót és a modulust a C++ szabványkönyvtár minstd_rand0
  leírásából – cppreference.com – vettem). Az „x % (i + 1)” vágás enyhén torzít (a 2^31 − 2 lehetséges érték nem
  osztható minden i + 1-gyel) – ezért a kódnézet „egyszerűsítve” bélyeget kap; a kirakhatóság aránya ettől nem változik
  érdemben. A Fisher–Yates-keverés (hátulról, minden elemet egy előtte álló vagy saját helyére cserél) az üres helyet is
  keveri; 3 × 3-as táblán az üres hely helye nem számít a kirakhatóságba (páratlan szélesség).
  A 7-es mag, az ezer keverés, a 100 lépéses lépéssor a lecke választása (kitalált tesztadat). A mag csúszkával 1–200
  között állítható; a kirakható arány minden magnál közel 50 %.

  Az „ellenőrző program” (4. és 8. lépés) a teljes bejárás táblázatából dönti el, hogy egy állás elérhető-e – nem
  kirakási lépéssort keres. A 6. lépés véletlen lépései ugyanazzal a generátorral, rögzített maggal készülnek.

  Miben tér el a DigCode a valódi Pythontól: a lecke programjai mind a részhalmazban vannak (lista, index, abs, range
  három paraméterrel, láncolt összehasonlítás „t[i] > t[j] > 0”); a cserét segédváltozóval írjuk (a Pythonban
  megszokott „t[i], t[j] = t[j], t[i]” alakot – tuple – a DigCode nem ismeri). A valódi Python random modulja más
  generátort használ: ugyanazzal a maggal más sorrendet adna, a kirakhatóság aránya ugyanúgy kb. 50 %.

  Kapcsolódó leckék: dk 5–6/09 (labirintus: tesztelés, hibakeresés robottal), dk 9–10/03 (teszttábla, határesetek);
  a sorozatban 01 (rács, index), 02 (rendezés hatékonysága), 05 (keverés mint véletlen próba).

  Tervjavítás: nincs – a brief számai (181 440, 31, a paritásszabály) a lecke bejárásával egyeznek; a Park–Miller-
  hivatkozás (a briefben „ellenőrizendő”) bibliográfiailag ellenőrizve, a cikk szövege nem.

  Beszélgetésindító: miért nem elég „mindig páros”-at ellenőrizni a keverő után – mi lenne, ha a tábla 4 × 4-es lenne?
  Milyen más javítás jöhet szóba (újrakeverés, amíg páros nem lesz)? Mennyi az átlagos keverések száma így?
-->
