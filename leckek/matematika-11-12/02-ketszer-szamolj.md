# Hány pókerkéz van? – számold meg kétszer!
tantárgy: Matematika · évfolyam: 11–12. · témakör: 2. Kombinatorika, gráfok

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/matematika-11-12/02-ketszer-szamolj.md
  Feliratban a # jel helyére a lecke számot ír (pl. „# kéz” → „2 598 960 kéz”).
  Minden eredményt (kezek száma, sorrendek, pókerkezek, anagrammák, a Pascal-háromszög sorai) a lecke maga is
  kiszámol, és piros sávval jelez, ha a .md-ben írt érték nem egyezik.
  A binomiális együttható jelölése: a panelen „(n alatt a k)” (a build képletként nem ismeri); a vásznon a kétszintes,
  zárójeles alakot a lecke rajzolja.
  A vásznon kódban rögzített: a számok és műveleti jelek a képletekben, a kártyák színjelei (rajzolt ♠ ♥ ♦ ♣),
  a tengely beosztásai, az a és b betűk a 7. lépésben, a csúcsok kezdőbetűi (a nevek első betűje).
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: számoljuk ki
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- bizonyítás bélyeg: bizonyítás
- mérés bélyeg: mérés
- kéz sablon: # kéz
- lapértékek: 2 3 4 5 6 7 8 9 10 J Q K A
- nevek: Anna, Bence, Csilla, Dani, Emese, Feri, Gergő
<!-- A lapértékek jele a nemzetközi (J, Q, K, A); a magyar francia kártyán gyakori a B (bubi), D (dáma), K (király),
     Á (ász) is – szóközzel elválasztva átírható, a sorrend: 2-től ászig. A nevek kitalált példák; az első név („Anna”)
     a Pascal-azonosság „kitüntetett” embere – ha átírod, a 6. lépés szövegét és feliratait is igazítsd. -->

## 1. Hány ötlapos kéz van?
Egy 52 lapos pakliból öt lapot kapsz. A sorrend nem számít, csak az, *melyik* öt lap van nálad. Hány különböző kéz van? Tippelj!

{kezek száma} – több mint kétmillió. Aki 300 milliót tippelt, sorrendben számolt: ==ugyanazt a kezet sokszor számolta.==

> megjegyzés: A kártya itt csak számolási példa: nincs tét, nincs pénz.

### Feliratok
- tipp kérdés: Hány különböző ötlapos kéz van 52 lapból?
- tipp kicsi: kb. 300 ezer
- tipp közép: kb. 2,6 millió
- tipp nagy: kb. 300 millió
- új kéz gomb: Új leosztás
- pakli felirat: 52 lap
- kezed felirat: a kezed: 5 lap, sorrend nélkül

### Adatok
- kezek száma: 2 598 960
<!-- (52 alatt az 5) = 52 · 51 · 50 · 49 · 48 / 120 = 2 598 960 (Python: math.comb(52, 5)). -->

## 2. Sorrendben számolva – aztán osztunk
Sorrendben húzva az első lap 52-féle, a második 51-féle… ez {sorrendes húzások} sorrend. De ugyanaz az öt lap `5! = 120` sorrendben jöhet: ==minden kezet 120-szor számoltunk, ezért osztunk.== **Faktoriális:** `n! = 1 · 2 · … · n`.

**Binomiális együttható:** (n alatt a k) = `n! / (k! · (n − k)!)`, az n elemű halmaz k elemű részhalmazainak száma.

### Feliratok
- cím 2: Sorrendben húzva – aztán osztva
- k csúszka: kihúzott lapok (k)
- sorrendben felirat: sorrendben:
- sorrend sablon: # sorrend
- ugyanaz sablon: ugyanazt a kezet # sorrendben húzhatod
- kupac felirat: egy kupacba omlik: 1 kéz
- tévhit felirat: tévhit: a sorrend is számít
- osztás felirat: sorrendben : k! = sorrend nélkül
- binom felirat: binomiális együttható

### Adatok
- sorrendes húzások: 311 875 200
<!-- 52 · 51 · 50 · 49 · 48 = 311 875 200; 311 875 200 : 120 = 2 598 960. A csúszka k = 1…5 értékeire:
     52 : 1 = 52; 2652 : 2 = 1326; 132 600 : 6 = 22 100; 6 497 400 : 24 = 270 725; a lecke mindet maga számolja. -->

## 3. MATEMATIKA – hány szó rakható ki?
A MATEMATIKA 10 betűjéből `10!` sorrend jön ki – de nem ennyi szó. Három A, két M és két T van benne: ha két A-t felcserélsz, ugyanaz a szó marad. ==Minden szót `3! · 2! · 2! = 24`-szer számoltunk==, tehát {anagrammák száma} **anagramma** (betűcserés szó) van.

képlet: [[10! / 3! · 2! · 2!]]

> megjegyzés: Számold ki a saját neved anagrammáit!

### Feliratok
- cím 3: Hány szót rakhatsz ki a MATEMATIKA betűiből?
- anagramma szó: MATEMATIKA
- indexek gomb: Számozás be/ki
- keverés gomb: Keverd össze!
- index felirat: számozott betűkkel: # különböző sorrend
- index nélkül felirat: számozás nélkül: 1 szó
- tévhit szó: tévhit: 10! = # szó
- szó sablon: # szó

### Adatok
- anagrammák száma: 151 200
<!-- MATEMATIKA: M 2, A 3, T 2, E 1, I 1, K 1 → 10! / (3! · 2! · 2!) = 3 628 800 / 24 = 151 200
     (Python: len(set(itertools.permutations('MATEMATIKA'))) = 151 200). A lecke a betűket a feliratból számolja. -->

## 4. Ritka kezek: melyik mennyi?
Szorzási elvvel számolunk. Póker (négy egyforma): az érték 13-féle, az ötödik lap 48-féle – {póker kezek} kéz. Full: a drill értéke és színei, majd a pár értéke és színei – {full kezek}. ==A rangsor épp a ritkaság sorrendje:== a ritkább kéz az erősebb – ezt itt kiszámoltuk, nem elhittük.

> megjegyzés: Kattints egy sorra! A logaritmikus tengelyen minden beosztás tízszeres.

### Feliratok
- cím 4: Melyik kéz mennyire ritka?
- színsor név: színsor
- póker név: póker
- full név: full
- flöss név: flöss
- sor név: sor
- drill név: drill
- két pár név: két pár
- pár név: egy pár
- magas lap név: magas lap
- színsor út: legkisebb lap (10-féle) · szín (4)
- póker út: érték (13) · ötödik lap (48)
- full út: drill: érték, 3 szín · pár: érték, 2 szín
- flöss út: szín · 5 érték a 13-ból − színsorok
- sor út: legkisebb lap · 5 lap színe − színsorok
- drill út: érték, 3 szín · 2 másik érték, színük
- két pár út: 2 érték, színeik · ötödik lap (44)
- pár út: érték, 2 szín · 3 másik érték, színük
- magas lap út: 5 különböző érték, nem sor · nem flöss
- skála gomb: Lineáris / logaritmikus
- kéz csúszka: kéz
- log felirat: logaritmikus skála: minden beosztás 10-szeres
- lin felirat: lineáris skála: a ritka kezek nem is látszanak
- összesen sablon: összesen: # = (52 alatt az 5)
- esély sablon: átlagosan minden #. kéz
- ritkább felirat: ritkább ⇒ erősebb (kiszámolva)
- erősebb felirat: erősebb
- gyakoribb felirat: gyakoribb

### Adatok
- póker kezek: 624
- full kezek: 3744
- flöss kezek: 5108
- sor kezek: 10 200
- két pár kezek: 123 552
<!-- A kezek nevei a magyar szóhasználatban eltérhetnek (flöss = flush, szín; sor = sor, straight; drill = drill, terc;
     póker = négy egyforma). A flöss és a sor itt a színsorok NÉLKÜL számol (a színsor külön sor a rangsorban);
     a sorba az A-2-3-4-5 is beletartozik (10-féle legkisebb lap: A, 2, …, 10).
     Szorzási elvvel: színsor 10 · 4 = 40; póker 13 · 48 = 624; full 13 · 4 · 12 · 6 = 3744;
     flöss 4 · 1287 − 40 = 5108; sor 10 · 4^5 − 40 = 10 200; drill 13 · 4 · 66 · 16 = 54 912;
     két pár 78 · 6 · 6 · 44 = 123 552; egy pár 13 · 6 · 220 · 64 = 1 098 240; magas lap (1287 − 10) · (1024 − 4) = 1 302 540.
     Összeg: 2 598 960. Python, mind a 2 598 960 kéz végigszámolva (itertools.combinations), 2026-12-16: mind egyezik. -->

## 5. Kiválasztani = otthagyni
Öt lapot kiválasztani ugyanaz, mint 47-et a pakliban hagyni: minden kézhez pontosan egy „maradék” tartozik, és fordítva. Ezért (52 alatt az 5) = (52 alatt a 47). Általában ==(n alatt a k) = (n alatt az n − k)==: ugyanazokat a képeket számoltuk meg kétféleképpen.

> megjegyzés: Húzd a csúszkát, aztán olvasd fordítva: most a kékek számítanak.

### Feliratok
- cím 5: Kiválasztani = otthagyni
- kézben sablon: a kézben: # lap
- pakliban sablon: a pakliban marad: # lap
- k5 csúszka: kiválasztott emberek (k)
- fordítva gomb: Olvasd fordítva
- csapat sablon: # fős csapat
- maradék sablon: # fős maradék
- bizonyítás 5: Minden k fős csapathoz pontosan egy n − k fős maradék tartozik, és fordítva – ugyanazokat a képeket számoljuk.

## 6. Anna benne van, vagy nincs
Válassz k embert n közül. Két eset van, és kizárják egymást: ==Anna benne van== – a többi k − 1 helyre n − 1 emberből választunk –, vagy nincs benne – mind a k-t a többi n − 1 közül. Így minden szám a fölötte álló kettő összege: ez a **Pascal-háromszög**.

> megjegyzés: Kattints a háromszög egy elemére!

### Feliratok
- cím 6: Pascal-háromszög – két esetre bontva
- anna benne: Anna benne van
- anna nincs: Anna nincs benne
- n6 csúszka: emberek (n)
- k6 csúszka: kiválasztottak (k)
- sok felirat: n > 6: itt csak a darabszám
- szélső felirat: a szélén mindig 1: csak egy mód van
- bizonyítás 6: Minden k fős csapatban Anna vagy benne van, vagy nincs – a két csoport együtt az összes csapat, átfedés nélkül.

## 7. Honnan jönnek az együtthatók?
Szorozd ki: `(a + b)(a + b)(a + b)`. Mindhárom zárójelből `a`-t vagy `b`-t választasz: 8 szorzat. Ahány zárójelből `b`-t veszel, annyi lesz `b` kitevője, és erre (3 alatt a k) mód van. ==Az együtthatók 1, 3, 3, 1: a Pascal-háromszög 3. sora.== A sor összege `2^n`.

> megjegyzés: A 10. sor: 1, 10, 45, 120, 210, 252, … – összege {10. sor összege}.

### Feliratok
- cím 7: Honnan jönnek az együtthatók?
- n7 csúszka: kitevő (n)
- b darab sablon: # db b
- szorzat sablon: összesen # szorzat

### Adatok
- 10. sor összege: 1024
<!-- (a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3; a 10. sor elemei math.comb(10, k), összegük 2^10 = 1024. -->

## 8. Hét ember, mindenki három kézfogás?
Hét ember mindegyike pontosan háromszor fogjon kezet. Lehetséges? Tippelj!

Gráfban az ember csúcs, a kézfogás él. A **csúcs fokszáma** a belőle induló élek száma. Minden él két csúcsnál számít, így ==a fokszámok összege az élszám kétszerese==, páros. De `7 · 3 = 21` páratlan – lehetetlen.

### Feliratok
- tipp kérdés 8: Hét ember mindegyike pontosan 3-szor foghat kezet?
- lehetséges tipp: lehetséges
- lehetetlen tipp: lehetetlen
- törlés gomb: Mind törlése
- próba gomb: Próbáld: mindenki 3
- fokösszeg sablon: fokszámok összege: #
- élszám sablon: élek száma: #, kétszerese: #
- páratlan sablon: páratlan fokú csúcs: # db
- kattints felirat: Kattints két emberre: él lesz köztük, vagy törlődik.
- próba felirat: Valaki mindig kilóg: itt # csak # kezet fog.
- bizonyítás 8: Minden él két csúcs fokszámába számít bele, ezért az összeg páros. 7 · 3 = 21 páratlan – nincs ilyen gráf.

## 9. Számold meg kétszer!
- **Sorrend:** a sorrendes szám a sorrend nélküli `k!`-szorosa.
- **Kiválasztani = otthagyni:** (n alatt a k) = (n alatt az n − k).
- **Anna benne van, vagy nincs:** a Pascal-háromszög.
- **Élenként kétszer:** fokszámösszeg = 2 · élszám.

==Ha ugyanazt kétféleképpen számolod meg, a két eredmény egyenlő: így születik az azonosság.==

> megjegyzés: Kapcsolódik: matek 9–10\/03 és 7–8\/02.

### Feliratok
- cím 9: Számold meg kétszer!
- ö sorrend: sorrendben = k! · sorrend nélkül
- ö komplementer: kiválasztani = otthagyni
- ö pascal: Anna benne van, vagy nincs
- ö fokszám: élenként kétszer
- ö fokszám képlet: fokszámösszeg = 2 · élszám

<!-- Matematikai ellenőrzés (2026-12-16, Python 3: math.comb, math.perm, math.factorial; itertools.combinations a teljes
     52 lapos paklin – mind a 2 598 960 ötlapos kéz osztályozva; itertools.permutations('MATEMATIKA') halmaza):
  - (52 alatt az 5) = 2 598 960; 52 · 51 · 50 · 49 · 48 = 311 875 200 = 120 · 2 598 960.
  - k = 1…5: sorrendben 52, 2652, 132 600, 6 497 400, 311 875 200; k! = 1, 2, 6, 24, 120; sorrend nélkül 52, 1326, 22 100,
    270 725, 2 598 960.
  - kezek: színsor 40, póker 624, full 3744, flöss 5108, sor 10 200, drill 54 912, két pár 123 552, egy pár 1 098 240,
    magas lap 1 302 540; összeg 2 598 960; a gyakoriság a rangsor szerint szigorúan nő.
  - MATEMATIKA: 151 200 különböző betűsor.
  - Pascal-háromszög 10. sora: 1, 10, 45, 120, 210, 252, 210, 120, 45, 10, 1; összege 1024.
  - Hét csúcs, mind 3-as fok: fokösszeg 21 páratlan → nincs ilyen gráf. A „próba” gráf (10 él) fokszámai 3, 3, 3, 3, 3, 3, 2.
  A lecke futás közben ugyanezeket számolja (egész aritmetika, mind 2^53 alatt; a kezeket képlettel, a kis eseteket –
  részhalmazok, szorzatok, anagramma-számozások – felsorolással), és L.checks()-szel veti össze. -->

<!-- kitalált példa: a nevek (Anna, Bence …) és a 8. lépés kézfogásai kitaláltak. -->

<!-- Tanári megjegyzések:
  - Jelölés: a binomiális együttható a panelen „(n alatt a k)”; a tankönyvek a kétszintes zárójeles alakot használják, ezt
    a vásznon a lecke rajzolja. A faktoriális definíciója: 0! = 1 (a 6. lépés szélein (n alatt a 0) = 1).
  - A pókerkezek magyar nevei eltérhetnek (flöss/szín, drill/terc); a „sor” és a „flöss” a színsorok nélkül számol.
  - A 2. lépés hányadosa (mindig k!) a csúszkával megfigyelt szabályszerűség („mérés”), amit a panel az „egy kéz k!
    sorrendje” érvvel indokol. Bizonyít a lecke: az 5. (kiválasztani = otthagyni), a 6. (Pascal-azonosság) és a 8. lépés
    (fokszámösszeg), mindhárom kétféle összeszámlálással.
  - Kapcsolódó leckék: matek 9–10/03 (fa-diagram, kézfogások száma, Pascal-háromszög kitekintésként), matek 7–8/02
    (rácsutak). A szerencsejátékot a lecke semlegesen kezeli: csak összeszámlálás, tét nélkül.
  - Tanórai ötlet (a kerettanterv javasolt tevékenysége): anagramma a tanulók neveiből – a 3. lépés szavát (anagramma szó)
    át lehet írni egy tanuló nevére (legfeljebb 10 betű; a lecke a betűk ismétlődéséből számol, de az „anagrammák száma”
    adatot is át kell írni). -->
