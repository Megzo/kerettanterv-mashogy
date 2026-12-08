# Hány blokkból rajzolsz meg egy egész utcát? – eljárás, paraméter, függvény
tantárgy: Digitális kultúra · évfolyam: 7–8. · témakör: 1. Algoritmizálás és blokkprogramozás

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-7-8/03-eljaras.md

  A blokkok felirata a „… blokk” kulcsokból jön; a # a paraméter helye (szám, változó, kifejezés).
  A változók felirata a „… változó” kulcsokból, a szöveges kódnézeté a „… kód” kulcsokból jön.
  A programok szerkezete és a házak alakja a kódban van; a méretek és a térköz a lenti Adatok-sorokból.
  A blokkszámokat (hosszú program, rövid program, javítandó blokkok) a lecke maga számolja meg a
  programokból; az Adatok-sorbeli szám csak a panelszövegbe kerül, és az önellenőrzés összeveti a számolással.
  Az 1. lépés „Tippelj!” lépés: a panel első bekezdése a kérdés, a második csak a tipp után olvasható.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: kipróbálom
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp! Nézzük meg!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- modell bélyeg: modell
- blokknyelv bélyeg: a lecke saját blokkjai
- utca felirat: AZ UTCA
- program felirat: A PROGRAM
- definíció felirat: A DEFINÍCIÓ
- változók felirat: A VÁLTOZÓK
- futtatás gomb: Futtatás
- egy lépés gomb: Egy lépés
- alaphelyzet gomb: Alaphelyzet
- sebesség csúszka: Sebesség
- lassú felirat: lassú
- normál felirat: normál
- gyors felirat: gyors
- azonnal felirat: azonnal
- kör felirat: #. kör
- indításkor blokk: indításkor
- indításkor vége: program vége
- lépj blokk: lépj # lépést
- fordulj blokk: fordulj # # fokot
- jobbra opció: jobbra
- balra opció: balra
- ismételd blokk: ismételd #-szor
- ismételd vége: ismétlés vége
- ismételd változóval blokk: ismételd: # legyen #-től #-ig
- ismételd változóval vége: ismétlés vége
- tollat fel blokk: tollat fel
- tollat le blokk: tollat le
- tollszín blokk: tollszín: #
- tollszín sorszám blokk: tollszín a palettáról: #
- tinta opció: tinta
- cinóber opció: cinóber
- kékeszöld opció: kékeszöld
- lila opció: lila
- okker opció: okker
- kék opció: kék
- + blokk: # + #
- · blokk: # · #
- i változó: i
- méret változó: méret
- szín változó: szín
- oldal változó: oldal
- ház blokk: ház: méret # szín #
- tető blokk: tető: oldal # szín #
- tető definíció blokk: eljárás tető # #
- tető definíció vége: eljárás vége
- blokkszám felirat: # blokk
- paletta felirat: A PALETTA
- házak száma csúszka: Házak száma
- utca csomópont: utca
- ház csomópont: ház
- odébb csomópont: odébb lép
- két fal csomópont: két fal
- tető csomópont: tető

### Adatok
- házak száma: 5 ház
<!-- forrás: kitalált példa (a lecke utcája) -->
- alapméret: 20
<!-- forrás: kitalált példa (az i-edik ház mérete: i · méretlépés + alapméret) -->
- méretlépés: 20
<!-- forrás: kitalált példa -->
- térköz: 20 lépés
<!-- forrás: kitalált példa (két ház között ennyit lép a robot felemelt tollal) -->
- hosszú program blokkszáma: 92 blokk
<!-- forrás: a lecke megszámolja (DigBlock.count) – az önellenőrzés összeveti -->
- rövid program blokkszáma: 18 blokk
<!-- forrás: a lecke megszámolja: főprogram + a ház, a tető és a házméret definíciója – az önellenőrzés összeveti -->

## 1. Öt ház, minden mozdulat kiírva
A robot tollal öt házat rajzol egy utcába. Minden mozdulat külön blokk: nincs ismétlés, nincs saját blokk. ==Hány blokkból áll a program? Tippelj!==

**{hosszú program blokkszáma}, majdnem száz.** Pedig mind az öt ház ugyanaz a mozdulatsor, csak más a méret és a tetőszín. A hosszabb program nem gondosabb: nehezebb átnézni és javítani.

### Feliratok
- blokk kérdés felirat: Öt ház, minden mozdulat külön blokkban.
- blokk kérdés 2 felirat: Hány blokkból áll a program (az indítás nélkül)?
- húsz tipp: kb. 20
- ötven tipp: kb. 50
- száz tipp: kb. 100
- számláló felirat: eddig lefutott: # blokk
- egy ház felirat: egy ház: # blokk

## 2. Eljárás: egy név a sok blokknak
Az egy házat rajzoló blokkokat egy **eljárás** fogja össze: saját blokk, saját névvel. A **definíció** egyszer leírja, mit csinál; a programban már csak a nevével **hívjuk**. ==Figyeld: amikor a főprogram a ház blokkhoz ér, a definíció blokkjai futnak.==

### Feliratok
- ház egyszerű blokk: ház
- ház egyszerű definíció blokk: eljárás ház
- ház egyszerű definíció vége: eljárás vége
- kiírva blokk felirat: kiírva: # blokk
- eljárással blokk felirat: eljárással: # + # = # blokk

### Adatok
- egyforma ház mérete: 60 lépés
<!-- forrás: kitalált példa -->

## 3. Paraméter: ugyanaz a ház, más méretben
Eddig minden ház egyforma volt. A **paraméter** a hívásnál átadott érték: a ház blokk most megkapja a méretet. A definícióban a méret **változóként** áll, és csak a hívás idejére kap értéket. ==Kattints a programban a méretre: bal fele kisebb, jobb fele nagyobb!==

### Feliratok
- ház méret blokk: ház: méret #
- ház méret definíció blokk: eljárás ház #
- ház méret definíció vége: eljárás vége
- üres felirat: (csak a hívás alatt)

### Adatok
- kis ház mérete: 40 lépés
<!-- forrás: kitalált példa -->
- nagy ház mérete: 80 lépés
<!-- forrás: kitalált példa (a 3. lépésben ez a legnagyobb választható méret is) -->

## 4. Két paraméter és a ciklusváltozó
Most két paraméter van: méret és szín. Mindkettőt az ismétlés változója, az **i** adja: az i-edik ház mérete i · {méretlépés} + {alapméret}, a tető színe a paletta i-edik színe. ==Húzd a csúszkát: hány ház legyen az utcában?==

### Feliratok
- ház szín blokk: ház: méret # szín #
- ház szín definíció blokk: eljárás ház # #
- ház szín definíció vége: eljárás vége

## 5. Felülről lefelé, alulról felfelé
A nagy feladatot részekre bontjuk: az utcát házakra, a házat falakra és tetőre, ezeket blokkokra. Ez a **lépésenkénti finomítás**: felülről lefelé tervezünk. Az **alulról felfelé építkezés** fordítva halad: kész, kipróbált darabokból rakjuk össze az egészet. ==Kapcsolj a két irány között!==

> megjegyzés: Projektmunkában így osztjátok szét a részfeladatokat.

### Feliratok
- felülről gomb: Felülről lefelé
- alulról gomb: Alulról felfelé
- felülről felirat: FELÜLRŐL LEFELÉ: előbb a terv, aztán a részletek
- alulról felirat: ALULRÓL FELFELÉ: előbb a darabok, aztán az egész
- szorzó felirat: #-szor
- terv felirat: még csak terv

## 6. Egy hiba a tetőben – hány helyen javítsd?
A tető eljárásában egy fordulás rossz irányba mutat: mind az öt tető befelé, a házba rajzolódik. ==Kattints a hibás irányra a tető definíciójában!== Egyetlen javítás mind az öt házat rendbe teszi. A hosszú programban {javítandó blokkok}ot kellene egyenként átírni.

### Feliratok
- javítás gomb: Javítsd a tetőt
- hibás felirat: rossz irány: a tető befelé rajzolódik
- javított felirat: javítva – mind az öt ház rendben
- itt felirat: az eljárásban: 1 helyen
- ott felirat: kiírva: # helyen
- hosszú hibák felirat: A HOSSZÚ PROGRAMBAN

### Adatok
- javítandó blokkok: 15 blokk
<!-- forrás: a lecke megszámolja a hosszú programban (házanként a tető három fordulása) – az önellenőrzés összeveti -->

## 7. Függvény: kiszámolja a méretet
Az i · {méretlépés} + {alapméret} kétszer is kell: a ház méretéhez és a továbblépéshez. A **függvény** is saját blokk, de nem rajzol: **értéket ad vissza**. A házméret(i) egy számot ad. Az eljárás csinál valamit, a függvény kiszámol valamit. ==Írd át a számokat a függvényben!==

### Feliratok
- házméret blokk: házméret #
- add vissza blokk: add vissza #
- házméret definíció blokk: függvény házméret #
- házméret definíció vége: függvény vége
- táblázat felirat: AZ ÉRTÉKEK
- i oszlop: i
- érték oszlop: házméret(i)
- eljárás kártya: ELJÁRÁS – csinál valamit
- eljárás kártya 2: a ház blokk rajzol
- függvény kártya: FÜGGVÉNY – értéket ad vissza
- függvény kártya 2: a házméret blokk egy számot ad

## 8. Ugyanez szövegesen
Sok programozási nyelvben a programot szövegként írjuk. A szerkezet ugyanaz: az eljárás és a függvény neve, zárójelben a paraméterek, a **behúzás** mutatja, mi van az ismétlés belsejében. ==Figyeld, melyik sor fut éppen!==

> megjegyzés: Az órán használt programban a kulcsszavak és a jelek másképp néznek ki.

### Feliratok
- kód felirat: A PROGRAM SZÖVEGESEN
- eljárás kód: eljárás #:
- függvény kód: függvény #:
- indításkor kód: indításkor:
- ismételd változóval kód: ismételd # = #-től #-ig:
- ismételd kód: ismételd #-szor:
- ház kód: ház(#, #)
- tető kód: tető(#, #)
- házméret kód: házméret(#)
- lépj kód: lépj(#)
- fordulj kód: fordulj(#, #)
- tollat fel kód: tollat fel
- tollat le kód: tollat le
- tollszín kód: tollszín(#)
- tollszín sorszám kód: tollszín a palettáról(#)
- add vissza kód: add vissza #
- blokkos felirat: UGYANEZ BLOKKOKKAL

## 9. Összefoglalás
**Eljárás:** elnevezett blokksorozat, amely csinál valamit. **Paraméter:** a hívásnál átadott érték. **Függvény:** kiszámol és értéket ad vissza. A feladatot felülről lefelé részekre bontjuk, a darabokat alulról felfelé rakjuk össze. =={hosszú program blokkszáma} helyett {rövid program blokkszáma} – és a hibát egy helyen javítod.==

### Feliratok
- összegzés eljárás: ELJÁRÁS
- összegzés eljárás 2: elnevezett blokksorozat
- összegzés paraméter: PARAMÉTER
- összegzés paraméter 2: a hívásnál adott érték
- összegzés függvény: FÜGGVÉNY
- összegzés függvény 2: értéket ad vissza
- összegzés finomítás: FINOMÍTÁS
- összegzés finomítás 2: részekre bontás
- kiírva felirat: KIÍRVA
- eljárásokkal felirat: ELJÁRÁSOKKAL
- függvény példa felirat: házméret(#) = #

<!-- Tanári megjegyzések és források:
  - Kitalált példa: az utca öt háza, a méretek (40, 60, 80, 100, 120 lépés: i · 20 + 20) és a térköz (20 lépés).
    A „lépés” a lecke robotjának hosszegysége; a robot a lecke modellje (felülnézeti, tollas asztali robot,
    mint a dk 5–6/02-ciklus leckében) – súrlódás, kerékcsúszás, akkumulátor nincs benne.
  - Minden blokkszámot a lecke számol meg a programokból (DigBlock.count: az utasítások száma, az
    indításkor-blokk és a definíciók fejléce nélkül). A hosszú program öt háza: házanként 2 · 2 fal-blokk,
    1 tollszín, 3 · 2 tető-blokk, 1 tollszín vissza, 2 · 2 fal-blokk = 16; a házak között 3 blokk (tollat fel,
    lépj, tollat le) – összesen 5 · 16 + 4 · 3 = 92. A rövid program: főprogram 5, ház 7, tető 5, házméret 1 = 18.
    Az önellenőrzés (L.checks) azt is összeveti, hogy a rövid és a hosszú program pontosan ugyanazt rajzolja.
  - A brief „több mint 100” blokkot írt a helyes tippnek; a lecke saját hosszú programja 92 blokk, ezért a
    tippek: kb. 20 / kb. 50 / kb. 100. Ablakkal, ajtóval 100 fölé menne, de azokhoz sok tollfelemelő
    helyezkedés kellene, ami elvinné a figyelmet.
  - A „tetőmagasság (méret)” függvény helyett „házméret (i)” szerepel: a háromszög alakú tető magasságához
    gyökvonás kellene, a lecke blokknyelvében nincs ilyen blokk. A házméret függvény értékét a program kétszer
    használja (a ház méretéhez és a továbblépéshez) – ez mutatja, miért jó egy számolást névvel ellátni.
  - A hibás blokk a tető eljárásában van (a brief ablakot írt; ablak nincs a házon). A hosszú programban
    házanként a tető három fordulását kellene átírni: 5 · 3 = 15 blokk.
  - A 4. lépés csúszkája 1–6 házig megy (a brief 1–8-at írt): a robotnak hat tollszíne van, a 7. háztól a
    színek ismétlődnének.
  - Az 5. lépés fája a lecke saját rajza (nem a matematika-sorozat gráfrajzolója), mert a kártyákon a
    programok kis rajza áll. A „két fal” rész a házban kétszer szerepel: a ház a két alsó-jobb fallal kezd,
    a tető után a felső-bal falakkal zár (a felső él így kétszer rajzolódik – ugyanott).
  - A blokknyelv a lecke saját nyelve; az órán használt környezetben a saját blokk (eljárás) készítése más
    menüből történik, a paraméter neve, a „függvény” és az „add vissza” blokk pedig másképp nézhet ki,
    vagy (egyes blokkos környezetekben) nincs is visszaadott értékű saját blokk. A szöveges kódnézet
    (8. lépés) valódi programozási nyelvet nem utánoz.
-->
