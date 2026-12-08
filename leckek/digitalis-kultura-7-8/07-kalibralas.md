# Miért téved a robot a másik teremben? – mérési napló és kalibrálás
tantárgy: Digitális kultúra · évfolyam: 7–8. · témakör: 3. Robotika

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-7-8/07-kalibralas.md

  A blokkok felirata a „… blokk” kulcsokból jön; a # a paraméter helye (szám, változó, lista, kifejezés).
  A változók és a listák felirata a „… változó” kulcsokból jön. A programok szerkezete a kódban van.
  A robot mozgása és a fényszenzor értékei a lecke modelljéből jönnek (determinisztikus szimuláció,
  seedelt zajjal): ha egy adatot átírsz, a napló, a táblázat, a küszöb és a robot útja is változik – a gép
  számol, kézi eredmény nincs. A QA-ellenőrzés jelzi, ha egy lépés állítása már nem igaz.
  A táblázat képletei (… képlet) a B2:B21 tartományra hivatkoznak: ez a napló 20 sora.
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
- kitalált bélyeg: kitalált adatok
- blokknyelv bélyeg: a lecke saját blokkjai
- program felirat: A PROGRAM
- változók felirat: A VÁLTOZÓK
- mért felirat: #
- küszöb felirat: küszöb: #
- idő tengely: idő (s)
- fény tengely: mért fény
- fehér felirat: fehér padló
- fekete felirat: fekete vonal
- követi felirat: a vonalon marad
- elveszítette felirat: elveszítette a vonalat
- teremfény csúszka: Teremfény (%)
- futtatás gomb: Futtatás
- igaz felirat: IGAZ
- hamis felirat: HAMIS
- kör felirat: #. kör
- napló változó: napló
- idő oszlop: idő (s)
- fény oszlop: fény
- < blokk: # < #

### Adatok
- fehér padló értéke: 90 (modell)
<!-- forrás: modell – a fényszenzor 0–100-as skáláján, sötét teremben; ugyanaz, mint a dk 5–6/08-vonalkoveto leckében. A valódi érték szenzoronként, padlónként és megvilágításonként más. -->
- fekete vonal értéke: 10 (modell)
<!-- forrás: modell – mint fent (dk 5–6/08-vonalkoveto) -->
- régi küszöb: 50 (modell)
<!-- forrás: modell – a sötét teremben mért fehér (90) és fekete (10) közepe; a dk 5–6/08-vonalkoveto leckében ez volt a küszöb -->
- A terem fénye: 10 % (modell)
<!-- forrás: modell – a lecke saját fénymodellje (DigRobot v1.2): a terem fénye a mért értéket a skála teteje felé tolja; 10 %-nál a fehér 91, a fekete 19 -->
- B terem fénye: 50 % (modell)
<!-- forrás: modell – mint fent; 50 %-nál a fehér 95, a fekete 55: az 50-es küszöb alatt már semmi sincs -->
- mérési zaj: 3 (modell)
<!-- forrás: modell – minden mérés legfeljebb ennyivel tér el (felfelé vagy lefelé) a pontos értéktől; seedelt, ezért minden futás ugyanazt adja -->
- vonal szélessége: 2 cm (becslés)
<!-- forrás: becslés – mint a dk 5–6/08-vonalkoveto leckében (kb. 2 cm széles fekete szalag vagy nyomtatott vonal) -->
- robot sugara: 6 cm (modell)
<!-- forrás: modell – mint a dk 5–6/07-szenzor és 08-vonalkoveto leckében -->
- robot sebessége: 20 cm/s (modell)
<!-- forrás: modell – mint a dk 5–6/08-vonalkoveto leckében (vonalkövetés) -->
- vezérlési ütem: 100 ms (modell)
<!-- forrás: modell – mint a dk 5–6/08-vonalkoveto leckében: ennyi időnként mér és dönt a robot; a valódi robotok ennél sűrűbben mérnek -->
- átállási idő: 0,05 s (modell)
<!-- forrás: modell – mint a dk 5–6/08-vonalkoveto leckében (a motorok nem azonnal veszik fel az új sebességet) -->
- szenzor előretolása: 5 cm (modell)
<!-- forrás: modell – mint a dk 5–6/08-vonalkoveto leckében -->
- mérőfolt átmérője: 2 cm (modell)
<!-- forrás: modell – mint a dk 5–6/08-vonalkoveto leckében; itt a folt egyenletesen átlagol (sima profil) -->

## 1. Tippelj! Ugyanaz a program, másik terem
Az **A** teremben a robot követi a vonalat: ha a mért fény **50 alatt** van, feketének veszi. A program és a pálya ugyanaz, csak a **B** terem világosabb. ==Mit csinál ott a robot? Tippelj!==

A B teremben **elveszíti a vonalat**, és körbe forog. A program jó – ==a mérés lett más==.

### Feliratok
- robot kérdés felirat: Mit csinál a robot a világosabb B teremben?
- ugyanúgy tipp: ugyanúgy követi
- elveszíti tipp: elveszíti a vonalat
- lassabban tipp: lassabban megy
- a terem felirat: A TEREM · teremfény: # %
- b terem felirat: B TEREM · teremfény: # %
- vár felirat: tippelj – utána indul

## 2. Mit mér a fényszenzor?
A fényszenzor nem a színt látja: azt méri, **mennyi fény jut vissza** a padlóról. Ebbe ==a terem fénye is beleszámít==! Világos teremben a fekete is világosabbnak mér: a B teremben 55, a küszöb fölött. Állítsd a terem fényét!

> megjegyzés: A 0–100 skála a lecke modellje; a te robotod más skálát használhat.

### Feliratok
- közelkép felirat: A FÉNYSZENZOR KÖZELRŐL
- grafikon felirat: MIT MÉR FEHÉREN ÉS FEKETÉN?
- saját fény felirat: a szenzor fénye
- terem fény felirat: a terem fénye
- teremfény tengely: teremfény (%)
- összevetés felirat: # < #?
- a jel: A
- b jel: B
- nem látja felirat: itt a fekete is küszöb fölötti
- a terem gomb: A terem
- b terem gomb: B terem

## 3. A szenzor paraméterei
A szenzornak **paraméterei** vannak. *Mérési tartomány*: a teteje fölött mindent egyformának mér. *Felbontás*: a legkisebb különbség, amit észrevesz. *Mintavétel*: hányszor mér másodpercenként – ritkán mérve ==a keskeny vonal két mérés közé eshet==.

### Feliratok
- paraméterek felirat: EGY ÁTHALADÁS A VONAL FÖLÖTT – A SZENZOR SZEMÉVEL
- valódi felirat: a padló valójában
- mért pontok felirat: amit a szenzor feljegyez
- tartomány kártya: mérési tartomány: 0–#
- felbontás kártya: felbontás: # egység
- mintavétel kártya: mintavétel: # mérés/s
- telítés felirat: # fölött mindent #-nek mér
- lépcső felirat: lépcsős: a kis különbség eltűnik
- kimaradt felirat: a vonal két mérés közé esett!
- tartomány csúszka: Mérési tartomány teteje
- felbontás csúszka: Felbontás (egység)
- mintavétel csúszka: Mérés másodpercenként

## 4. Mérési napló
Kalibráljunk! A robot **lassan átmegy** a vonalon a B teremben, és tizedmásodpercenként feljegyzi, mit mért. Ez a **mérési napló**: soronként az idő és a mért érték. A grafikonon jól látszik a fehér padló és ==a vonal „völgye”==.

### Feliratok
- napló felirat: A MÉRÉSI NAPLÓ
- áthaladás felirat: B TEREM – ÁTHALADÁS A VONALON
- mérés gomb: Mérés indítása
- sorok felirat: # sor

### Adatok
- áthaladás sebessége: 5 cm/s (modell)
<!-- forrás: modell – a kalibráláshoz a robot lassan halad, hogy a vonalon is legyen több mérés -->
- naplózás köze: 0,1 s (modell)
<!-- forrás: modell – tíz mérés másodpercenként; 2 másodperc alatt ez 20 sor -->
- sorok száma: 20 (modell)
<!-- forrás: modell – a napló hossza (a táblázat képletei a B2:B21 tartományt, azaz ezt a 20 sort használják) -->

## 5. Feldolgozás táblázatban
A naplót táblázatban dolgozzuk fel. A `"=MIN(B2:B21)"` a legkisebb értéket adja – ez a vonal. A `"=MAX(B2:B21)"` a legnagyobbat – ez a padló. A küszöb a kettő ==közepe==: `"=(B22+B23)/2"`. Kattints egy cellára!

> megjegyzés: A te programodban a nevek és a jelek kicsit eltérhetnek.

### Feliratok
- feldolgozás felirat: A NAPLÓ ÉS A SZÁMOLÁS
- grafikon 5 felirat: A NAPLÓ GRAFIKONJA
- legkisebb cella: legkisebb
- legnagyobb cella: legnagyobb
- küszöb cella: küszöb
- B22 képlet: =MIN(B2:B21)
- B23 képlet: =MAX(B2:B21)
- B24 képlet: =(B22+B23)/2
- legkisebb vonal felirat: legkisebb: #
- legnagyobb vonal felirat: legnagyobb: #
- kattints felirat: kattints a B22, B23 vagy B24 cellára

## 6. Kalibrálás programmal
A robot ezt maga is kiszámolja: végignézi a napló **minden elemét**, és megjegyzi a legkisebbet és a legnagyobbat. A küszöb a közepük. Ezzel a küszöbbel ==a B teremben is a vonalon marad==. Állítsd a terem fényét: új napló, új küszöb!

### Feliratok
- napló lista felirat: A NAPLÓ · teremfény: # %
- próba felirat: PRÓBA A PÁLYÁN
- legyen blokk: legyen # értéke #
- ha blokk: ha # akkor
- ha vége: elágazás vége
- ismételd minden elemre blokk: minden # elemre ebben a listában: #
- ismételd minden elemre vége: ismétlés vége
- elem blokk: # #. eleme
- > blokk: # > #
- + blokk: # + #
- osztás blokk: # : #
- legkisebb változó: legkisebb
- legnagyobb változó: legnagyobb
- küszöb változó: küszöb
- m változó: m
- számol felirat: a program számolja a küszöböt…
- régi küszöbbel felirat: 50-es küszöbbel: elveszítené a vonalat
- régi is jó felirat: itt az 50-es küszöb is működne

## 7. Tévhit: több mérés átlaga mindig jobb?
A napos teremben a mérés **ugrál** (zaj): egy kiugró érték miatt a robot ==korán megállhat==. Segít, ha az utolsó néhány mérés **átlagát** nézi. De az átlag **késik**: gyorsan haladva a vonal elmosódik, és a robot átsiklik rajta. Próbáld ki!

### Feliratok
- napos felirat: NAPOS TEREM · teremfény: # % · zaj: ±#
- cél felirat: itt kell megállnia
- indításkor blokk: indításkor
- indításkor vége: program vége
- mindig blokk: ismételd mindig
- mindig vége: ismétlés vége
- ha-különben blokk: ha # akkor
- ha-különben közép: különben
- ha-különben vége: elágazás vége
- átlagolt fény blokk: az utolsó # mérés átlaga
- állj blokk: állj meg
- menj blokk: menj #
- előre opció: előre
- egy mérés felirat: egy-egy mérés
- átlag felirat: az utolsó # mérés átlaga
- korán felirat: korán megállt – egy kiugró mérés miatt
- vonalon felirat: a vonalon állt meg
- túlment felirat: későn állt meg, túlment
- átsiklott felirat: átsiklott a vonalon
- átlag csúszka: Átlagolt mérések száma
- robot sebesség csúszka: A robot sebessége (cm/s)

### Adatok
- napos terem fénye: 70 % (modell)
<!-- forrás: modell – a lecke fénymodelljében 70 %-nál a fehér 97, a fekete 73; a kalibrált küszöb a közepük, 85 -->
- erős zaj: 15 (modell)
<!-- forrás: modell – a napos teremben (változó napfény, vibráló fény) a mérés ennyivel is eltérhet; szándékosan nagy, hogy a hatása látsszon -->
- kezdő sebesség: 10 cm/s (modell)
<!-- forrás: modell – lassabb a vonalkövetésnél, hogy a megállás jól látsszon -->

## 8. Hol van még kalibrálás?
Sok eszközt kalibrálni kell. A **konyhai mérleg** nullázáskor a tál tömegét veszi nullának. A telefon **iránytűjét** megzavarja a közeli vas és mágnes – ilyenkor körbeforgatást kérhet. Az **automatikus fényerő** a környezet fényét méri. Mindegyik ==mér, és a méréshez igazodik==.

### Feliratok
- példák felirat: MÉR, ÉS A MÉRÉSHEZ IGAZODIK
- mérleg kártya: Konyhai mérleg
- mérleg szöveg: Nullázás: a tál a nulla – utána csak a lisztet méri.
- mérleg kijelző: # g
- nullázás felirat: NULLÁZ
- iránytű kártya: A telefon iránytűje
- iránytű szöveg: A vas és a mágnes elhangolja. Körbeforgatva újra beáll.
- észak felirat: É
- fényerő kártya: Automatikus fényerő
- fényerő szöveg: A környezet fényét méri, és ahhoz állítja a kijelzőt.
- sötét felirat: sötét szoba
- napfény felirat: napsütés

### Adatok
- tál tömege: 250 g
<!-- forrás: kitalált példa (egy üres keverőtál) -->
- liszt tömege: 120 g
<!-- forrás: kitalált példa -->

## 9. Összefoglaló képben
A szenzor értéke **a környezettől is függ**. Ezért **mérünk**, **rögzítünk** (napló), **feldolgozunk** (legkisebb, legnagyobb, közép) és **beállítunk** (küszöb). Új teremben ==újra kalibrálunk==. Több mérés átlaga simább, de késik.

### Feliratok
- összegzés felirat: AMIT MEGTANULTUNK
- mér kártya: MÉR
- mér szöveg: A szenzor a padlót és a terem fényét együtt méri.
- rögzít kártya: RÖGZÍT
- rögzít szöveg: Mérési napló: soronként az idő és az érték.
- feldolgoz kártya: FELDOLGOZ
- feldolgoz szöveg: Legkisebb, legnagyobb – a küszöb a közepük.
- beállít kártya: BEÁLLÍT
- beállít szöveg: A küszöb a programba kerül. A robot a mért adatokhoz igazodik.
- újra felirat: új terem → újra kalibrálunk
- átlag tanulság felirat: Több mérés átlaga: simább, de késik.

<!-- Tanári megjegyzések és források:
  - A lecke a dk 5–6/08-vonalkoveto folytatása: ott a küszöb (50) egyszerűen adott volt, itt mérésből jön.
    Tévhitek, amelyekre a lecke épít: „a szenzor a színt méri” (1–2.); „ami egyszer működött, mindig
    működik” (1.); „a küszöb egy »helyes« szám” (5–6.); „több mérés átlaga mindig jobb” (7.).
  - A fénymodell (DigRobot v1.2, MODELL): mért = padló + teremfény · (100 − padló), és ehhez a zaj. Szavakkal:
    a terem fénye a skála tetejéig hátralévő részt tölti ki – a fekete erősen „világosodik”, a fehér alig.
    A valódi szenzor görbéje más (és szenzoronként más); a lényeg ilyen: világosabb teremben a fehér és a
    fekete közti különbség csökken, és mindkettő nő. A „teremfény %” a modell paramétere, nem luxban mért érték.
  - Az 1. lépésben a robot ugyanazzal az 50-es küszöbbel fut mindkét teremben; a B-ben a fekete vonalon is
    55 körüli értéket mér, ezért mindig „fehéret lát”, és körbe forog. A modellben kb. 40 % teremfénytől
    tér le a vonalról (ezt a lecke ellenőrzése is futtatja).
  - A 3. lépés a szenzor három paraméterét külön mutatja, zaj nélkül. A mintavétel csúszkájánál a mérések
    a mérési idők közepén vannak (1 mérés/s-nál 0,5 s-kor és 1,5 s-kor) – ilyenkor a vonal két mérés közé esik.
  - A napló (4.) a modellből jön, seedelt zajjal (±3); a B teremben 52 és 98 a legkisebb és a legnagyobb, a
    küszöb 75. A 6. lépés programja ugyanebből a listából számol, a táblázat (5.) is – a lecke ellenőrzi,
    hogy a három (táblázat, blokkprogram, közvetlen számolás) ugyanazt adja.
  - A 7. lépés modellje: az egyenes pályán a robot addig megy előre, amíg az utolsó N mérés átlaga a küszöb
    alá nem esik. Egy méréssel a zaj miatt korán megáll; 3 mérés átlagával lassan haladva a vonalon áll meg;
    gyorsan haladva a vonal csak 2–3 mérésig van a szenzor alatt, az átlag nem mindig éri el a küszöböt, és a
    robot átsiklik (a beégetett zajjal 15, 25 és 30 cm/s-nál átsiklik, 20-nál épp a vonal szélén áll meg – ez a
    zaj szerencséje). A konkrét határok a seedelt zajtól függenek; az irány (simább, de késik) általános.
  - A 8. lépés példái általános ismeretek (a konyhai mérleg nullázó gombja, a telefonok iránytű-kalibrálása,
    az automatikus fényerő fényérzékelője); a pontos lépések eszközönként mások. A mérleg számai kitaláltak.
-->
