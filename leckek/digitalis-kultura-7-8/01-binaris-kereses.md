# Hány kérdésből találod ki a gondolt számot? – felezés, lépésszám, végtelen ciklus
tantárgy: Digitális kultúra · évfolyam: 7–8. · témakör: 1. Algoritmizálás és blokkprogramozás

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-7-8/01-binaris-kereses.md

  A blokkok felirata a „… blokk” kulcsokból jön; a # a paraméter helye (szám, változó, kifejezés).
  A változók felirata a „… változó” kulcsokból jön. A programok szerkezete a kódban van.
  A gondolt szám, a számok felső határa, a tesztszámok és a listák a lenti Adatok-sorokból jönnek:
  ha átírod őket, a programok futása és minden kiírt kérdésszám is változik – a gép számol.
  A „felezve legfeljebb” és a „beragadó számok” adat ELLENŐRZÖTT EREDMÉNY: a lecke kiszámolja, és ha
  nem egyezik az itt írttal, az önellenőrzés hibát jelez (ha a felső határt átírod, ezeket is igazítsd).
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
- kitalált bélyeg: kitalált adatok
- blokknyelv bélyeg: a lecke saját blokkjai
- gyorsítva bélyeg: gyorsítva
- program felirat: A PROGRAM
- változók felirat: A VÁLTOZÓK
- számegyenes felirat: A SZÁMOK 1-TŐL #-IG
- nagyító felirat: NAGYÍTÓ: AMI MÉG SZÓBA JÖN
- alsó zászló: alsó: #
- felső zászló: felső: #
- tipp nyíl: tipp: #
- kizárva felirat: kizárva
- kérdések felirat: # kérdés
- napló felirat: #? #
- nagyobb válasz: nagyobb
- kisebb válasz: kisebb
- talált válasz: talált!
- kattints felirat: kattints a vonalra: új gondolt szám
- bemenet felirat: bemenet: a gondolt szám
- legyen blokk: legyen # értéke #
- amíg blokk: ismételd, amíg #
- amíg vége: ismétlés vége
- ha-különben blokk: ha # akkor
- ha-különben közép: különben
- ha-különben vége: elágazás vége
- = blokk: # = #
- < blokk: # < #
- ≤ blokk: # ≤ #
- + blokk: # + #
- − blokk: # − #
- osztás blokk: # : #
- egészrész blokk: egészrész #
- állj blokk: állj meg
- nem blokk: nem #
- növeld blokk: növeld # értékét ennyivel: #
- alsó változó: alsó
- felső változó: felső
- tipp változó: tipp
- gondolt változó: gondolt
- kör felirat: #. kör
- igaz felirat: IGAZ
- hamis felirat: HAMIS
- korlát felirat: végtelen ciklus?
- futtatás gomb: Futtatás
- egy lépés gomb: Egy lépés
- alaphelyzet gomb: Alaphelyzet
- sebesség csúszka: Sebesség
- lassú felirat: lassú
- normál felirat: normál
- gyors felirat: gyors
- azonnal felirat: azonnal

### Adatok
- gondolt szám: 737
<!-- forrás: kitalált példa (a lecke „gondolt száma”; 1 és a felső határ között bármi lehet) -->
- számok felső határa: 1000
<!-- forrás: a lecke beállítása (a játék 1-től eddig a számig tart) -->
- felezve legfeljebb: 10 kérdés
<!-- forrás: számolt (a lecke minden számra lefuttatja a felezést; 1000 számnál a legrosszabb eset 10 kérdés, mert 2^9 = 512 < 1000 ≤ 1023 = 2^10 − 1; Pythonnal is ellenőrizve, 2026-12-08) -->
- lépéskorlát: 100 utasítás
<!-- forrás: a lecke futtatójának beállítása (lépéskorlát, hogy a végtelen ciklus ne fagyassza le az oldalt) -->

## 1. Ezer szám – hány kérdés?
Gondoltam egy számot 1 és {számok felső határa} között. Te kérdezel, én csak ennyit felelek: nagyobb, kisebb vagy talált. ==Legfeljebb hány kérdés kell, ha jól kérdezel? Tippelj!==

**Mindig a megmaradt számok közepére kérdezz!** Minden válasz kizárja a maradék felét. Így legfeljebb {felezve legfeljebb} kell – bármelyik számra.

### Feliratok
- gondoltam felirat: Gondoltam egy számot 1 és # között.
- kérdés felirat: Legfeljebb hány kérdésből találod ki?
- ötszáz tipp: kb. 500
- száz tipp: kb. 100
- tíz tipp: kb. 10
- rejtett szám felirat: ?

## 2. Sorban kérdezve
Az első ötlet: 1? 2? 3? … Ez a **lineáris keresés**: sorra veszi a számokat, és a „nagyobb” választ nem is használja. Ha a gondolt szám {gondolt szám}, a program pontosan ennyiszer kérdez. ==Kattints a számegyenesre, és válassz másik számot!==

> megjegyzés: A programban a válaszadót a „gondolt” változó helyettesíti.

### Feliratok
- legrosszabb felirat: legrosszabb esetben: # kérdés
- átlag felirat: átlagosan: # kérdés
- már kérdezte felirat: ezeket már kérdezte

## 3. Felezés: a gép kérdez
Gondolj egy számot! A gép mindig a megmaradt számok **közepére** kérdez, és a válaszod kizárja az egyik felét: a két zászló összébb jön. Ez a **bináris keresés**, magyarul felezéses keresés. ==Felelj a gombokkal, és figyeld a kérdések számát!==

> megjegyzés: Ha ellentmondasz magadnak, nem marad szám.

### Feliratok
- gondolj felirat: Gondolj egy számot 1 és # között!
- gép tipp felirat: A tippem: #. A te számod?
- talált felirat: Megvan: # – # kérdésből.
- ellentmondás felirat: Nem maradt szám – valamelyik válasz nem stimmelt.
- enyém nagyobb gomb: Az enyém nagyobb
- enyém kisebb gomb: Az enyém kisebb
- talált gomb: Talált!
- új játék gomb: Új játék

## 4. A felezés programja
Három változó dolgozik: **alsó**, **felső** és **tipp**. A ciklus addig ismétel, amíg alsó ≤ felső. A tipp a két határ közepe, lefelé kerekítve. Három eset van: talált, nagyobb, kisebb. Ez **többirányú elágazás**: egy „ha–különben” a másik „különben” ágában. ==Futtasd lépésenként!==

> megjegyzés: Elágazás az elágazásban: dk 5–6/03.

## 5. Kétszer annyi szám – kétszer annyi kérdés?
Nem: **csak eggyel több**. Minden kérdés megfelezi, ami szóba jön, ezért annyi kérdés kell, ahány tagú a felezési lánc 1-ig. Mivel 2^10 = 1024, {számok felső határa} számhoz {felezve legfeljebb} elég. ==Húzd a csúszkát egymillióig!==

> megjegyzés: Duplázás és hatvány: matek 9–10/04.

### Feliratok
- N csúszka: Hány szám közül?
- lánc felirat: FELEZÉSI LÁNC: ennyi szám jöhet még szóba
- diagram felirat: KÉRDÉSEK SZÁMA LEGROSSZABB ESETBEN
- tengely kérdések: kérdés
- tengely számok: hány szám közül
- sorban pill: sorban: # kérdés
- felezve pill: felezve: # kérdés

### Adatok
- N értékek: 10; 20; 50; 100; 200; 500; 1000; 2000; 5000; 10 000; 20 000; 50 000; 100 000; 200 000; 500 000; 1 000 000
<!-- forrás: a lecke beállítása (a csúszka állásai: 1–2–5 lépcső tíztől egymillióig) -->

## 6. „Egy apró javítás”
Valaki egyszerűsít: „legyen alsó értéke tipp”, a + 1 nélkül. Futtasd! A végén ugyanazt kérdezi újra és újra: a feltétel sosem lesz hamis. Ez a **végtelen ciklus** – a program hibája, nem a gépé. A futtató {lépéskorlát} után leállítja. ==Kapcsold vissza a + 1-et!==

> megjegyzés: Lépéskorlát: dk 5–6/02.

### Feliratok
- plusz egy gomb: + 1: ki / be
- ismétlés felirat: ugyanaz a kérdés újra!
- napló cím felirat: A KÉRDÉSEK SORBAN

## 7. Tesztelés: minden számra?
A **tesztelés** a programot kiválasztott bemenetekkel futtatja, és az eredményt összeveti a várttal. A széleket (1 és {számok felső határa}) mindig próbáld ki! A hibás változat nem csak a szélen bukik: {számok felső határa} számból {beragadó számok} esetén beragad. ==Kattints egy mozaikkockára!==

### Feliratok
- bemenet oszlop: bemenet
- várt oszlop: várt
- jó oszlop: jó változat (+ 1)
- hibás oszlop: hibás változat
- megvan cella: # (# kérdés)
- beragad cella: beragad
- saját sor: saját
- mozaik jó felirat: A JÓ VÁLTOZAT – kérdések száma
- mozaik hibás felirat: A HIBÁS VÁLTOZAT – hol ragad be?
- mozaik gomb: Mozaik: jó ↔ hibás változat
- beragad jel: beragad
- megtalálja jel: megtalálja
- hibás összesen felirat: # / # szám: beragad
- jó összesen felirat: # / # szám: ≤ # kérdés
- kevés felirat: 1 kérdés
- sok felirat: # kérdés

### Adatok
- tesztszámok: 1; 500; 501; 1000
<!-- forrás: a lecke tesztesetei (a két szél, a közép és a mellette álló szám) -->
- beragadó számok: 333
<!-- forrás: számolt (a lecke mind az 1000 számra lefuttatja a hibás változatot: 333-nál beragad – 2, 6, 9, 11 … 1000; Node-ban és Pythonnal is ellenőrizve, 2026-12-08) -->

## 8. Csak rendezett listán!
A felezés azért működik, mert a lista **rendezett**: ha a középső elem kisebb, a keresett csak tőle jobbra lehet. Ezért rendezett a szótár és a névsor. Rendezetlen listán a felezés téved: a {keresett szám} ott van, mégis kizárja. ==Válts keresett számot!==

### Feliratok
- rendezett változó: rendezett
- rendezetlen változó: rendezetlen
- keresett felirat: keresett szám: #
- középső felirat: középső: # → #
- jobbra felirat: jobbra keres
- balra felirat: balra keres
- megvan felirat: megvan, # kérdésből
- nincs felirat: „nincs benne” – pedig ott van!
- szerencse felirat: megvan – most szerencsével
- arány felirat: rendezetlenül # számból csak # akad meg
- keresett gomb: Másik keresett szám

### Adatok
- rendezett lista: 3; 8; 12; 17; 21; 26; 30; 34; 41; 47; 52; 58; 63; 71; 79
<!-- forrás: kitalált példa (15 szám növekvő sorrendben) -->
- rendezetlen lista: 41; 8; 63; 21; 79; 3; 52; 30; 17; 71; 12; 47; 26; 58; 34
<!-- forrás: kitalált példa (ugyanaz a 15 szám összekeverve; a lecke ellenőrzi, hogy ugyanazok a számok) -->
- keresett szám: 63
<!-- forrás: kitalált példa -->

## 9. Összefoglalás
{számok felső határa} számból felezve legfeljebb {felezve legfeljebb} kell, sorban akár {számok felső határa}. A felezés négy feltétele: a lista **rendezett**; a **közepére** kérdezel; a válasz egy felet **kizár**; és a tartomány minden körben **szűkül** – különben végtelen ciklus lesz. ==Tesztelj a széleken is!==

### Feliratok
- összegzés cím felirat: # SZÁMBÓL LEGFELJEBB
- sorban sáv: sorban: # kérdés
- felezve sáv: felezve: # kérdés
- kód felirat: A PROGRAM SZÖVEGES KÓDKÉNT
- rendezett szabály: rendezett lista
- rendezett leírás: kisebb balra, nagyobb jobbra
- közép szabály: a közepére kérdezel
- közép leírás: egészrész((alsó + felső) : 2)
- kizár szabály: a válasz kizár
- kizár leírás: az egyik fele kiesik
- szűkül szabály: minden körben szűkül
- szűkül leírás: tipp + 1 és tipp − 1
- legyen kód: # = #
- amíg kód: amíg #:
- ha-különben kód: ha #:
- ha-különben közép kód: különben:
- állj kód: állj meg
- egészrész kód: egészrész(#)

<!-- Tanári megjegyzések és források:
  - Kitalált példák: a gondolt szám (737), a 15 elemű lista és a keresett szám (63). Minden kiírt kérdésszám,
    a „legrosszabb eset”, az átlag, a felezési lánc, a teszttábla és a mozaik a lecke saját számolása (a programok
    futtatásával, ill. ugyanazzal a felezéssel JavaScriptben); az önellenőrzés (L.checks) a kettőt összeveti.
  - Ellenőrzött számok (Pythonnal is, 2026-12-08): a jó változat 1–1000 között minden számot legfeljebb 10 kérdésből
    talál meg (átlag 8,987); 1–100: legfeljebb 7 (átlag 5,8); 1 000 000: legfeljebb 20. A legrosszabb eset N számnál
    a felezési lánc hossza (N, N/2, N/4 … 1, lefelé kerekítve) – matematikailag ⌈log₂(N + 1)⌉, de a „logaritmus”
    szó a 9–10. évfolyam anyaga, ezért a panelen „ahány tagú a felezési lánc”. Sorban kérdezve legrosszabb esetben
    N kérdés, átlagosan (N + 1) : 2 (1000-nél 500,5).
  - A tervben (brief) az állt, hogy az „alsó = tipp” változat a 999-nél ragad be. Valójában a 999-et megtalálja, és
    1000 számból 333-nál ragad be (2, 6, 9, 11 … 1000; a 737-nél és a 501-nél is). Mindig akkor, amikor a tartomány két
    szomszédos számra szűkül (alsó = k, felső = k + 1), és a gondolt szám a nagyobbik: a tipp k, az alsó újra k lesz.
  - A „felső = tipp − 1” ág helyes; a hiba csak az „alsó” ágban van. A „tipp − 1” elhagyása (felső = tipp) más
    számoknál okozna végtelen ciklust – a 6. lépésben csak az egyik hibát mutatjuk.
  - A lecke programjában a „gondolt” változó a válaszadót helyettesíti (bemenet). Az órán a „kérdezd” blokkal és a
    válasz összevetésével a gép valódi kérdező is lehet.
  - A lépéskorlát (100 utasítás) a lecke futtatójának beállítása; a valódi blokkprogramozó környezetekben a végtelen
    ciklust kézzel kell leállítani (piros stop vagy hasonló gomb) – programonként eltér.
  - A blokknyelv a lecke saját nyelve; az „egészrész” blokk neve az órán használt környezetben más lehet (pl.
    „lefelé kerekítés”). A szöveges kódnézet (9. lépés) valódi programozási nyelvet nem utánoz.
  - A „szótár, névsor” rendezettsége ábécérendet jelent; a magyar ábécérend részletei (cs, sz, ékezetek) itt nem
    szerepelnek – a lecke számokkal mutatja a felezést.
-->
