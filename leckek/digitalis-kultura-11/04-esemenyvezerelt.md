# Ki hívja meg a függvényt, ha a programban sehol sincs leírva? – objektum, vezérlő, esemény, eseménykezelő
tantárgy: Digitális kultúra · évfolyam: 11. · témakör: 1. Algoritmizálás, formális programozási nyelv használata

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-11/04-esemenyvezerelt.md

  A programok soronként feliratok („f 01” = a felület programjának 1. sora, „k” = a számla() függvény, „e” = az
  ervenyes() függvény, „s” = az ellenőrzés kötése). Egy sor legfeljebb 40 karakter; a sor eleji » jel egy behúzási
  szint (4 szóköz).
  – Az „f” és az „s” programot a lecke csak MUTATJA (a lecke értelmezője osztályt, attribútumot, eseménykötést nem
    futtat): az eseményeket a lecke saját modellje kezeli, ugyanezzel a szabállyal. Ha ezeket a sorokat átírod, a
    vásznon a modell NEM változik – a lecke önellenőrzése jelzi, ha a felirat és a modell eltér.
  – A „k” és az „e” függvényt a lecke valóban lefuttatja (DigCode-értelmező) a vezérlők pillanatnyi értékével: minden
    kiírt ár, hibaüzenet és IGAZ/HAMIS a futásból jön. A „k” sorainak # jelei helyére az árak kerülnek (Adatok), a
    2. sorba pedig az „int(szoveg)” vagy – a 6. lépés hibás változatában – a „szoveg”.
  A rádiógombok felirata (kicsi, közepes, nagy) egyben az érték, amelyet a „k” függvény összehasonlít: ha átírod,
  a „k 03” és a „k 05” sort is írd át (az önellenőrzés jelzi az eltérést).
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
- modell bélyeg: modell
- lassítva bélyeg: lassítva
- kitalált bélyeg: kitalált árak
- ablak cím: Pizzarendelés
- darab felirat: Darabszám:
- méret felirat: Méret:
- feltét felirat: Feltét:
- kicsi felirat: kicsi
- közepes felirat: közepes
- nagy felirat: nagy
- sajt felirat: sajt
- gomba felirat: gomba
- rendelés gomb felirat: Rendelés
- fizetendő felirat: Fizetendő:
- sor felirat: eseménysor
- hurok felirat: eseményhurok
- vár felirat: vár eseményre
- nincs kezelő felirat: nincs kezelő
- kattintás esemény: kattintás
- változás esemény: változás
- kód kimenet: visszaadott érték
- kód név fej: név
- kód típus fej: típus
- kód érték fej: érték
- típus int: egész
- típus str: szöveg
- kód nincs változó: még nem futott
- kód hibás sor felirat: #. sor
- ValueError hiba: A szöveg nem alakítható egész számmá.
- bemenet 1: 2
- bemenet 2: 12
- bemenet 3: két
- üres gomb: üres
- kattints gomb: Kattintás a Rendelés gombra
- kattints felirat: kattints!
- f 01: def rendeles():
- f 02: »n = sajt.bejelolve + gomba.bejelolve
- f 03: »ar.szoveg = szamla(mezo.szoveg,
- f 04: »»meret.ertek, n)
- f 05: mezo = Szovegmezo('2')
- f 06: meret = Radiocsoport(MERETEK)
- f 07: sajt = Jelolonegyzet('sajt')
- f 08: gomba = Jelolonegyzet('gomba')
- f 09: gomb = Nyomogomb('Rendelés')
- f 10: ar = Cimke('')
- f 11: gomb.kattintasra(rendeles)
- f 12: esemenyre_var()
- k 01: def szamla(szoveg, meret, n):
- k 02: »db = #
- k 03: »if meret == 'kicsi':
- k 04: »»egyseg = #
- k 05: »elif meret == 'közepes':
- k 06: »»egyseg = #
- k 07: »else:
- k 08: »»egyseg = #
- k 09: »egyseg = egyseg + # * n
- k 10: »return str(db * egyseg) + ' Ft'

### Adatok
<!-- forrás (az alábbiakra): kitalált példa – az árak a lecke választása, nem egy valódi büfé vagy pizzéria árai -->
- kicsi ára: 1500 Ft
- közepes ára: 2000 Ft
- nagy ára: 2500 Ft
- feltét ára: 300 Ft
<!-- forrás (az alábbiakra): a lecke modellje (modell) – a kezelők futásideje lassítva, hogy a sor látható legyen; egy valódi kezelő jellemzően ezredmásodpercek alatt fut le -->
- kezelő ideje: 1,2 s
- lassú kezelő ideje: 3 s

## 1. Mikor fut le a rendeles()?
Ebben a 12 soros programban a `"rendeles()"` függvényt egyetlen sor sem hívja meg. Mikor fut le? Tippelj, aztán futtasd!

A program felépíti a felületet, aztán ==vár==. A `"def"` csak megadja a **függvényt**; a `"kattintasra(rendeles)"` zárójel nélkül csak átadja. A hívást a **futtatókörnyezet** végzi: amikor megnyomják a gombot.

### Feliratok
- tipp kérdés 1: Mikor fut le a rendeles() függvény?
- tipp 1 soha: soha
- tipp 1 végén: a program végén
- tipp 1 gomb: amikor megnyomják a gombot
- átadja felirat: átadja, nem hívja
- program vár felirat: a program itt vár
- hívja felirat: a futtatókörnyezet hívja

## 2. Minden vezérlő egy objektum
A felület minden eleme – a **vezérlő** – egy **objektum**: vannak **tulajdonságai** (felirat, bejelölve), **metódusai** (amit végre tud hajtani) és **eseményei** (ami történhet vele). Az **osztály** a minta, az objektum a **példánya**: a két jelölőnégyzet ugyanabból az osztályból készült. Ez az **objektumorientáltság**. ==Kattints egy vezérlőre!==

> megjegyzés: Osztály és példány: dk 9–10/05 (autók).

### Feliratok
- cím 2: Minden vezérlő egy objektum
- fa cím: az ablak objektumai osztályonként
- ablak csúcs: ablak
- példány felirat: a(z) # osztály példánya
- tulajdonság fej: tulajdonságok
- metódus fej: metódusok
- esemény fej: események
- mezo tulajdonságok: szoveg = '#' · engedelyezett = True
- mezo metódusok: valtozasra(kezelo) · torol()
- mezo események: változás
- meret tulajdonságok: ertek = '#' · lathato = True
- meret metódusok: kattintasra(kezelo) · kijelol(ertek)
- meret események: kattintás
- jelölő tulajdonságok: felirat = '#' · bejelolve = #
- jelölő metódusok: kattintasra(kezelo)
- jelölő események: kattintás
- gomb tulajdonságok: felirat = '#' · engedelyezett = #
- gomb metódusok: kattintasra(kezelo) · elrejt()
- gomb események: kattintás
- ar tulajdonságok: szoveg = '#'
- ar metódusok: elrejt()
- ar események: kattintás

## 3. Az esemény a sorba kerül
Minden kattintás egy **esemény**. A futtatókörnyezet sorba állítja; az **eseményhurok** egyenként kiveszi, és ha van hozzá kötött függvény – az **eseménykezelő** –, meghívja. ==Kattints a vezérlőkre!== Csak a gombhoz kötöttünk kezelőt: a többi esemény a mi kódunkból nem futtat semmit.

> megjegyzés: Blokknyelven: „ha rákattintanak” (dk 5–6/04, dk 7–8/04).

### Feliratok
- cím 3: Esemény → sor → hurok → kezelő
- kötés felirat: kötés: ehhez az eseményhez ez a kezelő
- hurok lépés 1: 1. vár, amíg üres a sor
- hurok lépés 2: 2. kiveszi a legrégebbi eseményt
- hurok lépés 3: 3. meghívja a kezelőjét, ha van

## 4. A kezelő fut, a tulajdonság változik
Kattintásra a `"rendeles()"` a vezérlők **tulajdonságaiból** olvas: szöveg, méret, feltétek. A számolást a `"szamla()"` függvény végzi, és szöveget ad vissza – ez lesz a címke új `"szoveg"` tulajdonsága. A kirajzolás a futtatókörnyezeté: ==a kezelő csak a tulajdonságot írja át.== Válts méretet, feltétet, darabszámot, és rendelj!

### Feliratok
- cím 4: A kezelő fut: szamla(…)
- hívás felirat: szamla('#', '#', #)
- tulajdonság régi felirat: ar.szoveg: régi érték
- tulajdonság új felirat: ar.szoveg: új érték

## 5. Egyet vagy többet?
Méretből egy kell, feltétből akármennyi. A **rádiógomb**-csoportban egy kattintás a korábbit kikapcsolja: az érték egyetlen szöveg. A **jelölőnégyzetek** függetlenek: mindegyik igaz vagy hamis. A **szövegmezőbe** bármi kerülhet, ezért ellenőrizni kell. ==Kattints a méretekre és a feltétekre!==

> megjegyzés: Mikor jobb választás a szövegmező helyett? Ha kevés, ismert értékből lehet választani.

### Feliratok
- cím 5: Rádiógomb, jelölőnégyzet, szövegmező
- rádió kártya cím: rádiógomb: pontosan egy
- jelölő kártya cím: jelölőnégyzet: bármennyi
- szöveg kártya cím: szövegmező: bármilyen szöveg
- n felirat: n = # (a bejelölt feltétek)
- ertek sor: meret.ertek = '#'
- bejelolve sor: #.bejelolve = #
- szoveg sor: mezo.szoveg = '#'
- kikapcsolt felirat: kikapcsolva
- bármi felirat: a „két” és az üres is beírható

## 6. Tévhit: a szövegmezőben szám áll
Kimaradt az `"int()"`. A mezőben „2”, a méret kicsi. Mit ír ki a címke?

A mező tulajdonsága **szöveg**: a `"szoveg * egyseg"` ==ismétel, nem szoroz== – hibaüzenet nélkül. Ez **csendes hiba**. Az `"int()"` átalakít, de a „két”-re `"ValueError"`: a kezelő megszakad.

> megjegyzés: Az input() is szöveget ad (dk 9–10/01).

### Feliratok
- tipp kérdés 6: A mezőben „#”, a méret #, nincs int(). Mit ír ki a címke?
- tipp 6 szám: # Ft
- tipp 6 hiba: hibaüzenetet
- tipp 6 más: egészen mást
- hossz felirat: # karakter hosszú szöveg
- ismétlés felirat: „#” ismételve # alkalommal
- megszakad felirat: a kezelő megszakad – a címke marad
- int ki gomb: int() nélkül
- int be gomb: int()-tel
- hibás változat felirat: hibás változat: nincs int()
- javított változat felirat: javított változat: int(szoveg)

## 7. Állapot a tulajdonságban
Jobb, ha a hibás rendelés el sem indulhat. A gomb `"engedelyezett"` tulajdonságát egy második kezelő állítja: a szövegmező **változás** eseménye és a méret kattintása hívja. Az `"ervenyes()"` minden jelet megnéz: csak számjegy lehet, és kell méret. ==Írd be a „két”-et: a gomb nem nyomható.==

> megjegyzés: Ez a **tesztelés** egy módja: mely bemenetekre kell működnie?

### Feliratok
- cím 7: A gomb tulajdonsága: engedelyezett
- tiltva felirat: a gomb tiltva – nincs kattintás esemény
- ervenyes hívás felirat: ervenyes('#', '#') → #
- e 01: def ervenyes(szoveg, meret):
- e 02: »if meret == '' or szoveg == '':
- e 03: »»return False
- e 04: »for jel in szoveg:
- e 05: »»if jel not in '0123456789':
- e 06: »»»return False
- e 07: »return int(szoveg) > 0
- s 01: def frissit():
- s 02: »gomb.engedelyezett = ervenyes(
- s 03: »»mezo.szoveg, meret.ertek)
- s 04: mezo.valtozasra(frissit)
- s 05: meret.kattintasra(frissit)

## 8. Egyszerre csak egy kezelő fut
Gyors kattintásoknál több esemény vár a sorban; a hurok sorrendben dolgozza fel őket. Kapcsold be a lassú kezelőt: amíg a `"rendeles()"` fut, ==a többi esemény vár, és az ablak sem frissül== – a kattintott rádiógomb is csak később vált. Ezért a kezelő legyen rövid. (A lecke modellje: egyetlen hurok.)

### Feliratok
- cím 8: Egy hurok – egyszerre egy kezelő
- idővonal cím: idővonal
- érkezik felirat: esemény érkezik
- fut felirat: a kezelő fut
- várakozik felirat: vár a sorban
- nem frissül felirat: az ablak nem frissül
- lassú be gomb: Lassú kezelő: bekapcsolás
- lassú ki gomb: Lassú kezelő: kikapcsolás
- újra gomb: Kattintássor újra
- idő tengely: idő (s)

## 9. Összefoglalás
Az eseményvezérelt program felépíti a felületet, aztán vár. A vezérlők objektumok: tulajdonság, metódus, esemény. Az esemény a sorba kerül, a hurok egyenként kiveszi, és meghívja a kötött kezelőt. A kezelő tulajdonságot ír át – ezt látod a képernyőn. A szövegmező tartalma szöveg: alakítsd át, és ellenőrizd.

### Feliratok
- cím 9: Ki hívja a függvényt? A futtatókörnyezet.
- össz 1 cím: objektum
- össz 1 szöveg: tulajdonság, metódus, esemény – osztályból példány
- össz 2 cím: eseménysor
- össz 2 szöveg: a hurok egyenként kiveszi, sorrendben
- össz 3 cím: kezelő
- össz 3 szöveg: a kötött függvény – rövid legyen
- össz 4 cím: új tulajdonság
- össz 4 szöveg: a felület ezt rajzolja ki
- össz szöveg figyelmeztetés: szövegmező = szöveg: int() + ellenőrzés

<!--
  Tanári megjegyzések és források:
  - Kitalált példa: a pizzarendelő űrlap, a termékek és az árak (kicsi 1500 Ft, közepes 2000 Ft, nagy 2500 Ft, feltét
    300 Ft) a lecke választása, nem egy valódi büfé vagy pizzéria árai („kitalált árak” bélyeg).
  - A felület programja („f”) és a kötések („s”) SEMLEGES, KITALÁLT API: Szovegmezo, Radiocsoport, Jelolonegyzet,
    Nyomogomb, Cimke, kattintasra(), valtozasra(), esemenyre_var(), a MERETEK lista (a három méret) nincs kiírva. A valódi
    grafikus könyvtárakban és fejlesztőkörnyezetekben a nevek és a forma más (pl. a kötés egy „command” paraméter vagy
    egy bind() hívás, a várakozás egy mainloop()-jellegű hívás), a gondolat ugyanaz: a függvényt átadjuk, nem hívjuk.
    Az órán használt környezetben ezt a vezérlő eseményeinél vagy tulajdonságainál találod.
  - Miben tér el a DigCode a valódi Pythontól: osztályt, attribútumot (mezo.szoveg), eseménykötést nem futtat – ezért az
    „f” és az „s” programot a lecke csak mutatja (DigCode.static), az eseményeket a lecke saját modellje kezeli. A „k”
    (szamla) és az „e” (ervenyes) tiszta függvény: a lecke a vezérlők értékével valóban lefuttatja, a kiírt ár,
    hibanév és IGAZ/HAMIS a futásból jön. Python 3.14-gyel ellenőrizve (2026-12-16): '2' * 1500 egy 1500 karakteres
    szöveg (a „ Ft”-tal 1503); int('két') és int('') → ValueError („invalid literal for int() with base 10”);
    szamla('12', 'nagy', 2) → '37200 Ft'; True + True == 2 (a bejelölt feltétek száma az „f 02” sorban).
  - A szöveg ismétlése: a Python dokumentációja szerint az „s * n” sorozatművelet „egyenértékű azzal, mintha s-t
    n-szer önmagához adnánk” (saját fordítás; Python Software Foundation: Built-in Types, Common Sequence Operations,
    https://docs.python.org/3/library/stdtypes.html, megnézve 2026-12-16).
  - Eseményhurok, egy kezelő egyszerre (8. lépés) – MODELL: a lecke egyetlen hurkot és egyetlen sort modellez; a
    felület frissítése is csak akkor történik meg, amikor a hurok szabad. Ezt egy valódi környezet dokumentációja így írja
    le (saját fordítás): a Tk-alapú felület „csak akkor reagál a felhasználói bemenetre … és csak akkor frissíti a
    képernyőt, ha éppen az eseményhurok fut”; „mivel egyszálú, az eseménykezelőknek gyorsan kell válaszolniuk, különben
    feltartják a többi esemény feldolgozását” (Python Software Foundation: tkinter – Python interface to Tcl/Tk,
    „Important Tk concepts” és „Threading model”, https://docs.python.org/3/library/tkinter.html, megnézve 2026-12-16).
    Ugyanez a dokumentáció megjegyzi, hogy más grafikus könyvtárakban a felület külön szálon futhat – a lecke ezért mondja
    ki, hogy ez a saját modellje. A kezelők futásidejét a lecke lassítja (1,2 s, a lassú kezelő 3 s – „lassítva” bélyeg);
    egy valódi kezelő jellemzően ezredmásodpercek alatt fut le.
  - A rádiógomb-csoport szabálya: a HTML szabvány szerint ha egy rádiógomb bejelölt állapotba kerül, „a csoport összes
    többi elemének bejelölt állapotát hamisra kell állítani” (saját fordítás; WHATWG HTML Living Standard, 4.10.5.1.16
    Radio Button state, https://html.spec.whatwg.org/multipage/input.html, megnézve 2026-12-16). A jelölőnégyzet
    kétállapotú, a többitől független vezérlő (uo., Checkbox state).
  - A hibakezelés: a DigCode-ban nincs try, ezért a lecke a hibát nem kezeli, hanem megelőzi (7. lépés: a gomb tiltva,
    amíg a bemenet érvénytelen). A ValueError után a kezelő megszakad (a címke értékadása nem fut le) – ez a Python
    szabálya. Hogy a valódi környezet ilyenkor mit ír ki és hová, környezetenként eltér; a lecke modelljében a program
    tovább vár a következő eseményre. Megbeszélhető: a try/except a kezelőn belül (a DigCode nem futtatja).
  - A 7. lépés ervenyes() függvénye szándékosan egyszerű: csak a 0–9 számjegyeket fogadja el (a „ 2” szóközzel vagy a
    „+2” is érvénytelen, bár az int() elfogadná); a 0 darab sem érvényes.
  - Fogalmak (kerettanterv, 11. évfolyam): objektumorientáltság, eljárás, függvény, tesztelés; a vezérlők (címke,
    nyomógomb, szövegmező, jelölőnégyzet, rádiógomb) a „megrendelés beviteli felülete” példán. Az „eljárás” szót a lecke
    nem használja külön: a rendeles() visszatérési érték nélküli függvény (eljárás), a szamla() és az ervenyes() értéket
    ad vissza – ez a különbség megbeszélhető.
  - Kapcsolódó leckék: dk 5–6/04 (esemény blokknyelven, „ha rákattintanak”), dk 7–8/04 (objektum, klón, esemény,
    üzenet; ütemező), dk 9–10/01 (az input() szöveget ad; TypeError, ValueError), dk 9–10/05 (osztály és példány a
    forgalomszimulációban). Ez a lecke a vezérlőket, az eseménysort és a szövegmező szövegét adja hozzá.
-->

<!-- Szakmai ellenőrzés: informatikatanár (ajánlott), dátum: –, ajánlás verziója: – (még nincs lektorálva: az objektum,
  osztály, példány, tulajdonság, metódus, esemény, eseménykezelő szóhasználata az érettségi követelményeihez mérve; a
  kitalált felület-API (kattintasra, valtozasra, esemenyre_var) érthetősége; a „futtatókörnyezet hívja a kezelőt”
  megfogalmazás; a 8. lépés egyhurkos modellje és a „az ablak nem frissül” mondat általánosíthatósága) -->
