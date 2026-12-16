# Miért változott meg az én listám is? – lista, hivatkozás, másolat, paraméter
tantárgy: Digitális kultúra · évfolyam: 9–10. · témakör: 1. Algoritmizálás, formális programozási nyelv használata

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-9-10/04-lista-referencia.md

  A programok soronként feliratok („p1 01” = az 1. program 1. sora). A lecke ezeket a sorokat valóban lefuttatja
  (DigCode-értelmező): minden kiírt kimenet és a memóriadiagram minden nyila a futásból jön – ha egy sort átírsz, a
  vásznon az eredmény is megváltozik. Egy sor legfeljebb 40 karakter; a sor eleji » jel a behúzás (1 » = 4 szóköz).
  A # jel a feliratokban: a lecke ide írja a számot vagy a kódrészletet (a 3. lépésben a gomb, a 8.-ban a kattintás
  szerint).
  A 8. programban a „\[[” jelsor a „[[” (két nyitó szögletes zárójel): a „\” jel nélkül a build törtnek olvasná. A lecke
  a „\”-t elhagyja, a vásznon „[[” látszik.
  Az 1. és a 6. lépés „Tippelj!” lépés: a panel első bekezdése a kérdés, a többi csak a tipp után olvasható.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: lefuttatom
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp! Nézzük meg!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- egyszerűsítve bélyeg: egyszerűsített kép
- kód kimenet: kimenet
- kód nevek fej: nevek
- kód objektumok fej: objektumok a memóriában
- kód fő program: fő program
- szalag felirat: #. sor kiértékelése:
- következő sor gomb: Következő sor
- végig gomb: Futtasd végig
- újra gomb: Elölről

## 1. Mit ír ki ez a program?
Az `"a"` lista három számot tárol. Aztán `"b = a"`, és a `"b"` végére egy 4-est fűzünk. Mit ír ki a `"print(a)"`? Tippelj!

A kimenet `"[1, 2, 3, 4]"`: az `"a"` is megváltozott, pedig hozzá sem nyúltunk! A `"b = a"` tehát nem másolta le a listát. De akkor mit csinált? Ezt mutatja meg a következő lépés.

### Feliratok
- tipp kérdés 1: Mit ír ki a program?
- tipp 1 régi: #
- tipp 1 új: #
- tipp 1 hiba: hibaüzenetet
- p1 01: a = [1, 2, 3]
- p1 02: b = a
- p1 03: b.append(4)
- p1 04: print(a)
- csak b felirat: csak a b-hez fűztünk
- a is felirat: mégis az a változott meg

## 2. Két név, egy lista
Léptesd a programot! A `"[1, 2, 3]"` lista egy **objektum** a memóriában. Az `"a"` név csak **hivatkozik** rá – a név címke, nem doboz. A `"b = a"` nem készít új listát: egy második címkét tesz ugyanarra. A lista **összetett adat**, elemek **sorozata**; a szám, a szöveg, a logikai érték **elemi adat**.

### Feliratok
- cím 2: Két név, egy lista
- nyíl magyarázat: a nyíl = hivatkozás
- elemi cím: elemi adat
- elemi szöveg: egyetlen érték: 5, 'alma', True
- összetett cím: összetett adat
- összetett szöveg: több elem egy objektumban: [1, 2, 3]

## 3. Másolat: két külön lista
Ha tényleg két lista kell, kérj **másolatot**: a `"b = a.copy()"` új listát készít ugyanazokkal az elemekkel, és a `"b"` erre hivatkozik. Most az `"append"` csak a `"b"` listáját nyújtja meg, az `"a"` marad `"[1, 2, 3]"`. Váltogasd a két változatot a gombbal, és figyeld a nyilakat!

### Feliratok
- cím 3: Hivatkozás vagy másolat?
- másolat gomb: b = a.copy()
- közös gomb: b = a
- p3 01: a = [1, 2, 3]
- p3 02: b = #
- p3 03: b.append(4)
- p3 04: print(a)
- p3 05: print(b)
- p3 közös: a
- p3 másolat: a.copy()
- egy lista felirat: egy lista, két név
- két lista felirat: két külön lista

## 4. A szám nem változtatható meg
És a számmal? A `"y = x"` után mindkét név ugyanarra az 5-re hivatkozik. Az `"y = y + 1"` viszont nem az 5-öt írja át: kiszámolja a 6-ot, és az `"y"` nyilát az új objektumra fordítja. Az egész szám **nem változtatható meg**, a lista igen: az `"append"` ugyanazt az objektumot bővíti.

### Feliratok
- cím 4: Új objektum vagy ugyanaz bővül?
- p4 01: x = 5
- p4 02: y = x
- p4 03: y = y + 1
- p4 04: a = [5]
- p4 05: b = a
- p4 06: b.append(6)
- p4 07: print(x, y, a, b)
- állandó cím: nem változtatható meg
- állandó szöveg: egész, valós, szöveg, logikai: új érték = új objektum
- változó cím: megváltoztatható
- változó szöveg: lista: ugyanaz az objektum bővül, változik

## 5. Eljárás, amely a listán dolgozik
A `"hozzaad"` egy **eljárás**: nem ad vissza értéket, csak elvégez valamit. Híváskor saját keretet kap a memóriában, benne a **paraméterekkel**. A `"lista"` paraméter ugyanarra a listára hivatkozik, mint a kinti `"jegyek"`: az eljárás a hivatkozást kapja meg. Ezért a bővítés kint is látszik. A hívás végén a keret eltűnik.

### Feliratok
- cím 5: Mit kap meg a függvény?
- p5 01: def hozzaad(lista, elem):
- p5 02: »lista.append(elem)
- p5 03: jegyek = [5, 4]
- p5 04: hozzaad(jegyek, 3)
- p5 05: print(jegyek)
- keret felirat: a hívás saját kerete

## 6. Tévhit: a függvény mindent megváltoztat
A `"novel"` eggyel növelné a számot, az `"urit"` kiürítené a listát. Mit ír ki a program? Tippelj!

Egyik sem változott! A függvényben az `"="` csak a helyi nevet köti át egy új objektumra; a kinti név a régire mutat. A szabály: a lista **módosítása** (`"append"`) kint is látszik, az **új érték hozzárendelése** nem.

### Feliratok
- tipp kérdés 6: Mit ír ki a program?
- tipp 6 mind: 6 []
- tipp 6 lista: 5 []
- tipp 6 semmi: #
- p6 01: def novel(n):
- p6 02: »n = n + 1
- p6 03: def urit(lista):
- p6 04: »lista = []
- p6 05: szam = 5
- p6 06: sor = [1, 2, 3]
- p6 07: novel(szam)
- p6 08: urit(sor)
- p6 09: print(szam, sor)
- helyi felirat: csak a helyi név fordult át

## 7. A tiszta út: visszaadott érték
Ha a függvény új értéket számol, adja **vissza** (`"return"`), és a hívó döntse el, mit kezd vele: `"szam = novel(szam)"`. Így a `"sor"` sem változik meg váratlanul. A régebbi tankönyvek érték és cím szerinti átadást különböztetnek meg. A Python egyiket sem követi pontosan: a **hivatkozást adja át érték szerint**.

### Feliratok
- cím 7: A függvény adja vissza, a hívó dönt
- p7 01: def novel(n):
- p7 02: »return n + 1
- p7 03: def bovit(lista, elem):
- p7 04: »return lista + [elem]
- p7 05: szam = 5
- p7 06: sor = [1, 2, 3]
- p7 07: szam = novel(szam)
- p7 08: uj = bovit(sor, 4)
- p7 09: print(szam, sor, uj)
- átadás 1 cím: érték szerint
- átadás 1 szöveg: a függvény az érték másolatát kapja
- átadás 2 cím: cím szerint
- átadás 2 szöveg: a függvény magát a kinti változót kapja
- átadás 3 cím: a Python
- átadás 3 szöveg: a hivatkozás másolatát kapja – ugyanaz az objektum
- más nyelvek felirat: más nyelvekben

## 8. Csapda: az ülésrend
Ülésrendet tárolunk: lista a listában, soronként három hely. A `"[[0] * 3] * 3"` rövid, de csapda: a külső lista háromszor ugyanarra a sorra hivatkozik. Kattints egy helyre – mindhárom sorban megváltozik! A javítás: a `"for"` ciklus soronként új listát készít. Az **adatszerkezet** megválasztása is a program része.

### Feliratok
- cím 8: Hány hely foglalt?
- csapda fej: rövid, de csapda
- javítás fej: soronként új lista
- javítás gomb: Soronként új lista
- csapda gomb: Vissza a csapdához
- p8a 01: ulesrend = \[[0] * 3] * 3
- p8a 02: ulesrend[#][#] = 1
- p8a 03: print(ulesrend)
- p8b 01: ulesrend = []
- p8b 02: for i in range(3):
- p8b 03: »ulesrend.append([0] * 3)
- p8b 04: ulesrend[#][#] = 1
- p8b 05: print(ulesrend)
- rács cím: ülésrend, ahogy a program látja
- sor index felirat: sor
- hely index felirat: hely
- kattints felirat: Kattints egy helyre!
- változás felirat: # hely változott
- egy sor felirat: három hivatkozás, egy sor
- három sor felirat: három hivatkozás, három sor

### Adatok
- kezdő hely: 0; 0

<!-- forrás: a lecke beállítása (a terv 04-es briefje: ulesrend[0][0] = 1) -->

## 9. Összefoglalás
A név hivatkozás egy objektumra. A `"b = a"` nem másol: két név, egy lista – másolatot a `"copy()"` készít. A lista megváltoztatható, az egész szám nem. A függvény a hivatkozást kapja: a módosítás kint is látszik, az új érték hozzárendelése nem. A legtisztább, ha a függvény visszaadja az eredményt.

### Feliratok
- cím 9: Hivatkozás, másolat, paraméter
- szabály 1 cím: két név, egy lista
- szabály 1 szöveg: A b = a nem másol. Másolat: a.copy().
- szabály 2 cím: módosítás vagy új érték
- szabály 2 szöveg: Az append a közös listát változtatja, az = csak a nevet köti át.
- szabály 3 cím: a paraméter hivatkozás
- szabály 3 szöveg: A függvény a hivatkozást kapja. Tisztább út: return.

<!-- Tanári megjegyzések és források:
  A lecke programjai a DigCode v1.0 értelmezővel futnak (a Python 3 egy részhalmaza, a lecke saját kódja – nem a
  valódi Python). Minden kimenetet a Python 3.14.8 is ugyanígy ad (ellenőrizve 2026-12-16-án):
  b = a, b.append(4) → print(a): [1, 2, 3, 4]; b = a.copy() → [1, 2, 3] és [1, 2, 3, 4];
  x = 5, y = x, y = y + 1 → 5 6, a lista bővítése b-n át → [5, 6] [5, 6];
  hozzaad(jegyek, 3) → [5, 4, 3]; novel(szam), urit(sor) → 5 [1, 2, 3];
  szam = novel(szam), uj = bovit(sor, 4) → 6 [1, 2, 3] [1, 2, 3, 4];
  [[0] * 3] * 3 után ulesrend[0][0] = 1 → [[1, 0, 0], [1, 0, 0], [1, 0, 0]]; a for ciklusos változat →
  [[1, 0, 0], [0, 0, 0], [0, 0, 0]] (és minden kattintható helyre ugyanígy: 3, illetve 1 hely változik).

  Szóhasználat: a Python a paraméternek a hívó objektumára mutató hivatkozást adja át, érték szerint (a hivatkozás
  másolódik, az objektum nem). Ezért nem „hivatkozás szerinti” (cím szerinti) átadás: a függvényben a paraméternek
  adott új érték kint nem látszik (6. lépés). És nem is másolatot kap a függvény: a megváltoztatható objektum
  módosítása kint is látszik (5. lépés). A „hivatkozás szerinti átadás” kifejezést a lecke csak ebben a
  megkülönböztetésben használja (7. lépés: más nyelvekben, pl. Pascalban, van érték és cím szerinti paraméter).

  Modell-egyszerűsítések (a vásznon „egyszerűsített kép” bélyeg): a memóriadiagram a nevet, a hivatkozást (nyíl) és
  az objektumot mutatja. A lista elemeit a rekeszben írja ki, pedig valójában a lista is hivatkozásokat tárol az
  elemekre; a kis egészek közös objektumát és az objektumok azonosítóját (id) nem mutatja. A 8. lépés diagramja a
  lecke saját rajza (a külső lista függőlegesen áll, hogy a nyilak ne takarják a feliratokat).

  A copy() csak a külső listát másolja (sekély másolat): lista a listában esetén a belső sorok közösek maradnak.
  Ennek javítása (pl. soronként copy()) a 11. évfolyamon részletesen.

  Miben tér el a DigCode a valódi Pythontól (a lecke programjait nem érinti): csak részhalmaz (nincs tuple, szótár,
  osztály, import, try); a függvény nem érték; minden kiértékelt literál új objektum. Az is operátor és az id() nem
  része a leckének.

  Kapcsolódó leckék: dk 5–6/04 (változó mint doboz – itt a név címke), dk 7–8/02 (lista, gyűjtés), dk 7–8/03
  (függvény, paraméter); a sorozatban: 01 (értékadás, típusok), 03 (függvény, elágazás).

  Beszélgetésindító: mit ír ki a print(a), ha a b = a után b = b + [4] áll a b.append(4) helyett? (Az a marad
  [1, 2, 3]: a + új listát készít.) És ha b += [4]? (Az a is bővül: a += a listát helyben bővíti.)
-->

<!-- Szakmai ellenőrzés: informatikatanár (ajánlott), dátum: –, ajánlás verziója: – (még nincs lektorálva: az „érték
  szerinti” és a „cím (hivatkozás) szerinti” paraméterátadás szavai Python-környezetben; a „hivatkozást adja át érték
  szerint” megfogalmazás; az „eljárás” és a „függvény” megkülönböztetése a return alapján; a memóriadiagram
  egyszerűsítése – a listarekeszben álló elem, a kis egészek) -->
