# Hogyan tanul egy gép? – mesterséges neuron, gradiensmódszer, túltanulás
tantárgy: Természettudomány · évfolyam: 11. · témakör: 8. Jövőképek · programok: Fizika 2., Fizika 4.

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/termeszettudomany-11/17-gepi-tanulas.md

  A gépadat (hőmérséklet, rezgés, „rendben” / „hibás”) KITALÁLT: a lecke kódja seedből sorsolja
  (MatRand), és a lecke maga tanítja be a neuront és a hálót a megnyitáskor. A kiírt hibaszámok a lecke
  saját számolásai (L.checks ellenőrzi őket).
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: Mérés
- magyarázat felirat: Magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- kitalált bélyeg: KITALÁLT ADAT
- modell bélyeg: MODELL
- hasonlat bélyeg: HASONLAT
- tengely hőmérséklet: hőmérséklet (°C)
- tengely rezgés: rezgés (mm/s)
- rendben felirat: rendben
- hibás felirat: hibás
- rossz oldalon felirat: rossz oldalon:
- kimenet felirat: kimenet
- bemenet hőmérséklet: hőmérséklet
- bemenet rezgés: rezgés

### Adatok
- tanítópontok száma: 40 <!-- forrás: kitalált adat, a lecke kódja sorsolja (MatRand, seed 9), 2026-12-16 -->
- tesztpontok száma: 400 <!-- forrás: kitalált adat, a lecke kódja sorsolja (MatRand, seed 9999), 2026-12-16 -->

## 1. Tippelj: hány idegsejt dolgozik a fejedben?
A **mesterséges intelligencia** (MI) emberi gondolkodást igénylő feladatot – felismerést, döntést – old meg. Ma többnyire **mesterséges neuronokból** áll.

Egy 2009-es számlálás szerint egy felnőtt agyában =={idegsejtek száma}== idegsejt van. A mi neuronunk egyetlen lesz – és mégis tanul.

### Feliratok
- tipp kérdés: Nagyságrendileg hány idegsejt van egy felnőtt agyában?
- tipp százmillió: kb. 100 millió
- tipp egymilliárd: kb. 1 milliárd
- tipp százmilliárd: kb. 100 milliárd
- tipp egybillió: kb. 1 billió
- log skála felirat: logaritmikus skála: minden osztás tízszeres
- mért érték felirat: mérés: # ± # milliárd
- honnan cím: Honnan tudjuk?
- honnan szöveg: Azevedo és munkatársai (2009) felnőtt férfiak agyszövetét sejtmag-oldattá alakították, festették az idegsejtek magjait, és mintákban megszámolták őket.
- mítosz felirat: A gyakran idézett „100 milliárd” addig nem ilyen számláláson alapult.
- pötty felirat: 1 pötty = 1 milliárd idegsejt

### Adatok
- idegsejtek száma: 86,1 milliárd <!-- forrás: Azevedo F. A. C. et al., Equal numbers of neuronal and nonneuronal cells make the human brain an isometrically scaled-up primate brain, J Comp Neurol 513(5):532–541, 2009, doi:10.1002/cne.21974, https://pubmed.ncbi.nlm.nih.gov/19226510/ (absztrakt, NCBI E-utilities), megnézve: 2026-12-16 -->
- idegsejtek szórása: 8,1 milliárd <!-- forrás: ugyanott, az absztrakt „86.1 ± 8.1 billion” értéke (átlag ± szórás, felnőtt férfiak), megnézve: 2026-12-16 -->

## 2. Egy mesterséges neuron
A **mesterséges neuron** a bemeneteit egy-egy **súllyal** szorozza, összeadja, és ha az összeg pozitív, 1-et ad ki. Frank Rosenblatt {perceptron éve}-ban írta le, **perceptron** néven.

képlet: `z = w_1 x_1 + w_2 x_2 + b`

Az idegsejt csak ==hasonlat==: a valódi impulzusokkal jelez, és vegyi úton változik. A neuron nem ért semmit – számol.

> megjegyzés: Az idegsejt és a szinapszis működése: biológia 9–10\/13.

### Feliratok
- neuron cím: mesterséges neuron
- idegsejt cím: idegsejt (vázlat)
- súly felirat: súlyok
- összeg felirat: összeg
- küszöb felirat: küszöb
- dendrit felirat: dendritek
- sejttest felirat: sejttest
- axon felirat: axon
- hiányzik cím: Ami a hasonlatból hiányzik:
- hiányzik 1: időben futó elektromos impulzusok
- hiányzik 2: vegyi jelátvitel a szinapszisokban
- hiányzik 3: sokkal több bemenet, sokféle sejt
- vastag felirat: vastag vonal = nagy súly

### Adatok
- perceptron éve: 1958 <!-- forrás: Rosenblatt F., The perceptron: A probabilistic model for information storage and organization in the brain, Psychological Review 65(6):386–408, 1958, doi:10.1037/h0042519 (Crossref-metaadat), megnézve: 2026-12-16 -->

## 3. A feladat: rendben van-e a motor?
Egy gyár motorjain két dolgot mérünk: a **hőmérsékletet** és a **rezgést**. Szakember jelölte meg, melyik motor volt rendben, melyik hibás. Ezek a **tanítóadatok** (kitalált adat).

A neuron egy **egyenessel** vágja ketté a síkot: egyik oldal „rendben”, a másik „hibás”. ==Állítsd be kézzel!== Hány pont marad rossz oldalon?

### Feliratok
- dőlés csúszka: Az egyenes dőlése (°)
- eltolás csúszka: Az egyenes eltolása
- kézi cím: Kézzel
- hibás oldal felirat: ide „hibás”
- rendben oldal felirat: ide „rendben”

## 4. Tanulás: lépésenként lefelé a hibán
**Gépi tanulás**: a gép a példákból maga állítja be a súlyait. Kiszámolja, merre nő a hiba a leggyorsabban (**gradiens**), és a súlyokat ==kicsit az ellenkező irányba tolja==.

képlet: `w_(új) = w − η · g`

> megjegyzés: η a lépés mérete: {tanulási ráta}.

### Feliratok
- lépés csúszka: Tanítási lépés
- tengely lépés: lépés
- tengely hiba: rossz oldalon (%)
- lépés felirat: lépés:
- következő felirat: a következő lépés iránya

### Adatok
- tanulási ráta: 0,4 (modell) <!-- forrás: modellparaméter, saját választás (logisztikus neuron, teljes adaton számolt gradiens), 2026-12-16 -->
- tanítási lépések: 80 (modell) <!-- forrás: modellparaméter, saját választás, 2026-12-16 -->

## 5. Ha nem egyenes a határ: rejtett réteg
A motor hibás, ha túl meleg **vagy** túl erősen rezeg: a határ megtörik, egy egyenes nem követi. Tegyünk a bemenet és a kimenet közé **rejtett réteget**.

Minden rejtett neuron egy egyenest húz (szaggatott), a kimenet ezeket ==összegzi – így lesz görbe a határ==. Ez már **neurális hálózat**.

### Feliratok
- rejtett csúszka: Rejtett neuronok száma
- rejtett réteg felirat: rejtett réteg
- háló cím: a hálózat
- rejtett egyenes felirat: egy rejtett neuron határa

## 6. Tévhit: a legjobb modell a tanítóadatot is hibátlanul tudja?
Növeld a neuronok számát! A határ kígyózni kezd, ==minden tanítópontot eltalál – a teszthiba mégis nő==. Ez a **túltanulás**: a háló a zajt is megjegyzi.

Honnan tudjuk? **Teszthalmazon** mérünk, amelyet a tanítás nem lát.

> megjegyzés: Kis példa, a görbe nem sima; nagy hálóknál is kell teszt.

### Feliratok
- neuronok csúszka: Rejtett neuronok
- tanítóhiba felirat: tanítóhiba
- teszthiba felirat: teszthiba
- tengely neuronok: rejtett neuronok száma
- tengely százalék: hiba (%)
- tanítópont felirat: tanítópont
- tesztpont felirat: tesztpont
- legjobb felirat: itt a legkisebb a teszthiba
- túltanulás felirat: túltanulás
- teszt kártya: A teszthalmaz: a tanítás nem látja, ezért ezen derül ki, mennyire jó a modell új adaton.

## 7. A gép objektív?
Most csak **télen** gyűjtöttünk tanítóadatot (kitalált adat). Télen a hibás motorok a melegebbek, ezért a neuron főleg a hőmérsékletre figyel.

Nyáron minden motor melegebb: a rendben lévőket is ==hibásnak jelöli==. A modell azt tanulja meg, ami az adatban van – a hiányt is. Kapcsold át egész évi adatra!

> megjegyzés: Emberekről szóló adatnál így igazságtalan döntés születhet.

### Feliratok
- tél gomb: Tanítás: csak téli adat
- egész év gomb: Tanítás: egész évi adat
- tél felirat: téli mérés
- nyár felirat: nyári mérés
- nem látta felirat: ezeket a tanítás nem látta
- tévesen felirat: nyáron rendben, mégis „hibás”:
- tanítva felirat: tanítva:

## 8. Honnan jön? Fizikai Nobel-díj, 2024
Az ötlet régi: {logikai neuron éve}-ban McCulloch és Pitts logikai idegsejt-modellt írt le. **John Hopfield** egy fizikai rendszerek mintájára működő hálót, **Geoffrey Hinton** a statisztikus fizika eszközeivel tanuló gépet alkotott.

Ezért kaptak {Nobel-díj dátuma} napján ==fizikai Nobel-díjat==.

> megjegyzés: Hopfield és Hinton élő szerzők: a vásznon a hivatalos indoklás áll, saját fordításban.

### Feliratok
- esemény 1943: logikai idegsejt-modell
- esemény 1958: perceptron
- esemény 1982: Hopfield-háló
- esemény 1985: Boltzmann-gép
- esemény 1986: hiba-visszaterjesztés
- esemény 2024: fizikai Nobel-díj
- név 1943: McCulloch és Pitts
- név 1958: Rosenblatt
- név 1982: Hopfield
- név 1985: Ackley, Hinton, Sejnowski
- név 1986: Rumelhart, Hinton, Williams
- név 2024: Hopfield és Hinton
- indoklás cím: A Nobel-díj indoklása (saját fordítás):
- indoklás: „a mesterséges neurális hálózatokkal végzett gépi tanulást lehetővé tevő alapvető felfedezésekért és találmányokért”
- fizika felirat: Hopfield-háló: a tárolt minta egy „energiavölgy” alja – mint egy fizikai rendszer nyugalmi állapota.

### Adatok
- logikai neuron éve: 1943 <!-- forrás: McCulloch W. S., Pitts W., A logical calculus of the ideas immanent in nervous activity, Bulletin of Mathematical Biophysics 5(4):115–133, 1943, doi:10.1007/BF02478259 (Crossref-metaadat), megnézve: 2026-12-16 -->
- Hopfield-háló éve: 1982 <!-- forrás: Hopfield J. J., Neural networks and physical systems with emergent collective computational abilities, PNAS 79(8):2554–2558, 1982, doi:10.1073/pnas.79.8.2554 (Crossref-metaadat), megnézve: 2026-12-16 -->
- Boltzmann-gép éve: 1985 <!-- forrás: Ackley D. H., Hinton G. E., Sejnowski T. J., A learning algorithm for Boltzmann machines, Cognitive Science 9(1):147–169, 1985, doi:10.1207/s15516709cog0901_7 (Crossref-metaadat), megnézve: 2026-12-16 -->
- visszaterjesztés éve: 1986 <!-- forrás: Rumelhart D. E., Hinton G. E., Williams R. J., Learning representations by back-propagating errors, Nature 323(6088):533–536, 1986, doi:10.1038/323533a0 (Crossref-metaadat), megnézve: 2026-12-16 -->
- Nobel-díj dátuma: 2024. október 8. <!-- forrás: Nobel Prize API, https://api.nobelprize.org/2.1/nobelPrize/phy/2024 (dateAwarded: 2024-10-08; motivation: „for foundational discoveries and inventions that enable machine learning with artificial neural networks”), megnézve: 2026-12-16; sajtóközlemény: https://www.nobelprize.org/prizes/physics/2024/press-release/ -->

## 9. Összefoglalás: súly, gradiens, teszt
- A neuron **súlyozott összeget** képez, és küszöböz.
- A tanulás a hibát csökkenti: a súlyok a ==gradiens== ellenében lépnek.
- Több neuron görbe határt tud – de a túl sok **túltanul**: ezért kell teszthalmaz.
- Amit az adat nem mutat, azt a modell sem tudja.

> megjegyzés: Vitára: mire használnád, és mire nem?

### Feliratok
- össz neuron: súlyozott összeg + küszöb
- össz tanulás: lépések a hiba csökkenése felé
- össz réteg: rejtett réteg → görbe határ
- össz teszt: teszthalmaz a túltanulás ellen
- össz adat: hiányos adat → torzított döntés
- tény felirat: Tény
- tény szöveg: a háló súlyokkal számol, a példákból tanul, és a hibája teszthalmazon mérhető.
- érték felirat: Értékkérdés
- érték szöveg: mire használjuk, ki dönt az eredménye alapján, és ki felel, ha téved?
- lehetőség felirat: lehetőség: mintát talál nagy adatban, amit ember nem győz átnézni
- kockázat felirat: kockázat: a hiányos vagy torzított adat hibáját gépi gyorsasággal ismétli

<!-- Vitatott / bizonytalan pontok:
  - Az idegsejtszám (86,1 ± 8,1 milliárd) egyetlen vizsgálat átlaga ± szórása, felnőtt férfiak agyából; a vizsgálat
    mintanagyságát és a résztvevők korát csak az absztraktból nem láttam (a cikk teljes szövegét nem nyitottam meg) – a
    vásznon ezért nincs mintanagyság. Nem vitatott szám, de egy kutatócsoport mérése; a „100 milliárd” a korábbi,
    gyakran idézett kerekítés (az absztrakt is így említi).
  - A „Honnan tudjuk?” kártya módszerleírása (sejtmag-oldat, az idegsejtmagok festése, mintás számlálás) az izotróp
    frakcionálás (isotropic fractionator, NeuN-jelölés) absztraktbeli megnevezésén alapul, saját összefoglalás.
  - Túltanulás: a teszthiba U-alakja a rejtett neuronok száma szerint ebben a kis, zajos példában látszik; nagy
    hálóknál ismert a „kettős leszállás” (double descent), ahol a teszthiba a nagyon nagy méretnél újra csökkenhet –
    a lecke ezért csak annyit mond: „Kis példa, a görbe nem sima; nagy hálóknál is kell teszt.” Ebben a példában a
    teszthiba kb. 20 % → 11 % (3 neuron) → kb. 18–20 % (8–32 neuron), a tanítóhiba 8 neurontól 0. Lektor nézze meg.
  - A 8. lépés fizikai kapcsolata (Hopfield-háló ↔ fizikai rendszer energiája; Boltzmann-gép ↔ statisztikus fizika)
    másodlagos forrásból: J. L. Miller, Nobel prize highlights neural networks' physics roots, Physics Today, 2024. dec. 1.,
    https://physicstoday.aip.org/news/nobel-prize-highlights-neural-networks-physics-roots (megnézve: 2026-12-16), és a
    Hopfield-cikk címéből. A nobelprize.org sajtóközleménye 2026-12-16-án 403-at adott: a díjindoklás szövegét a Nobel
    Prize API-ból vettem (szó szerint egyezik a brief idézetével).
  - Az indoklás saját fordítás (nem hivatalos magyar szöveg).
  - A brief Hinton nevét „Geoffrey E. Hinton” alakban adja; a Nobel API „Geoffrey Hinton” – a lecke ezt írja.
  - Ellenőrizetlenül maradt / kihagyva: az idegsejtenkénti szinapszisszám (nincs a vásznon), a 2–3. tévhithez kapcsolt
    valós esetek (cég- és terméknév nélkül, ezért szándékosan kitalált példa).
-->

<!-- Modell-egyszerűsítések és források:
  - Minden gépadat kitalált: a „rendben” / „hibás” címke a lecke kódjában egy lekerekített sarkú határ szerint („túl
    meleg VAGY túl erős rezgés”, szuperellipszis), a határ közelében logisztikus zajjal sorsolódik (seed 9: 40 tanítópont,
    seed 9999: 400 tesztpont; a 7. lépés téli/nyári adata seed 21 és 22). A seedet úgy választottuk, hogy a túltanulás
    jól látsszon (a 9. seed a 16 kipróbáltból) – ez szemléltetés, nem mérési eredmény.
  - 3–4. lépés: egyetlen logisztikus neuron (szigmoid kimenet, kereszt-entrópia hiba), a teljes tanítóadaton számolt
    gradienssel, rögzített tanulási rátával (0,4), 80 lépés, rögzített kezdősúlyokkal. A vásznon a rosszul besorolt
    pontok aránya látszik; a gép egy ehhez közeli, de sima hibamértéket csökkent (enélkül nem lenne gradiens).
    Rosenblatt 1958-as perceptronja ennél egyszerűbb javítási szabályt használt, és lépcsős küszöböt.
  - 5–6. lépés: 2 → H → 1 háló (tanh rejtett neuronok, szigmoid kimenet), Adam-módszerrel (a gradiensmódszer gyorsított
    változata) 1500 lépés, tanulási ráta 0,05, seedelt kezdősúly (seed 11). A rejtett neuronok szaggatott „egyenese”
    a neuron 0-szintje.
  - A 7. lépés neuronja szintén egy logisztikus neuron, 400 lépés, ráta 1,5.
  - Minden tanítás a lecke megnyitásakor egyszer, előre lefut; a rajz a lépésszám és a csúszkák zárt függvénye.
-->

<!-- licenc: a lecke nem tartalmaz átvett adatsort; a gépadat kitalált, a lecke kódja sorsolja. Az idegsejtszám és az
  évszámok tudományos közlések számai, idézéssel. A Nobel-indoklás a Nobel Prize API szövege (saját fordításban). -->

<!-- Szakmai ellenőrzés: MI-kutató, dátum: –, ajánlás verziója: – (még nincs lektorálva: a gradiensmódszer és a túltanulás leírása, a „kettős leszállás” megjegyzés, az idegsejt–neuron hasonlat határai, a 8. lépés fizikai kapcsolata) -->
