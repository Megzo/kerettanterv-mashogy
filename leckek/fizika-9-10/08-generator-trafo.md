# Hogyan jut el az erőmű árama a konnektorig? – indukció, generátor, transzformátor
tantárgy: Fizika · évfolyam: 9–10. · témakör: 10. Generátorok és motorok

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/fizika-9-10/08-generator-trafo.md

  Modell és egyszerűsítések:
  - 2. lépés: a tekercs mezeje két „mágneses töltés” (pólus) modelljével számolva – vázlat.
  - 3. lépés: egyenáramú motor kommutátorral; a forgás felfutása zárt képlettel (nem méretarányos).
  - 4. lépés: a tekercsen átmenő fluxus a mágnes helyzetének sima függvénye (modell), a kitérés −dΦ/dt-vel arányos.
  - 5. lépés: Φ = B · A · cos α, U = N · B · A · ω · sin α (α a tekercs normálisa és a mező szöge).
    A modell tekercse lassan forog (0,2–1 fordulat/s); a valódi generátor 50-et fordul másodpercenként.
  - 6. lépés: veszteség nélküli (ideális) transzformátor, ohmos fogyasztó helyett rögzített teljesítmény.
  - 7. lépés: egyetlen vezetékre egyszerűsítve (a háromfázisú hálózat és a meddő teljesítmény nélkül).
  - 8. lépés: a rezgés amplitúdója x = √2 · I / (n · e · A · ω), e = 1,602 · 10^−19 C (a kódban rögzített állandó).
-->

## Közös

### Feliratok
- modell: modell
- vázlat: vázlat – nem méretarányos
- lassítva: lassítva
- kitalált adat: kitalált adat
- pólus N: É
- pólus S: D
- tekercs: tekercs
- konnektor: konnektor
- erőmű: erőmű

### Adatok
- hálózati frekvencia: 50 Hz
- hálózati feszültség: 230 V
- csúcsfeszültség: 325 V

## 1. Tippelj: hogyan lesz a forgásból áram?
Az erőműben gőz vagy víz **forgat** egy tengelyt. A konnektorból mégis **áram** jön. Mi történik a kettő között?

Válassz egy tippet a gombokkal! ==A gép belsejét csak utána nyitjuk ki.==

> megjegyzés: Szavaztasd meg az osztályt, mielőtt bárki kattint.

### Feliratok
- kérdés: Hogyan lesz a forgásból áram?
- turbina: turbina
- forgó tengely: forgó tengely
- titok: ?
- tipp A: A forgás súrlódással töltést dörzsöl le
- tipp B: Egy erős mágnes magától áramot ad
- tipp C: Mágnes és tekercs mozog egymáshoz képest
- a te tipped: a te tipped
- helyes: helyes
- megoldás: Mozgás + mágnes + tekercs → feszültség
- tippelj: Válassz tippet a panel gombjaival!

## 2. Az áram mágneses mezőt kelt
Tekerj drótot egy vasszögre, és kapcsold be az áramot! Az **iránytűk** kifordulnak: ==az áram mágneses mezőt kelt==, a tekercs elektromágnes lesz.

Fordítsd meg az áramot: az iránytűk is megfordulnak. Kikapcsolva visszaállnak északra.

> megjegyzés: Ezen alapul a csengő és a relé.

### Feliratok
- áram gomb: áram be / ki
- irány gomb: áramirány megfordítása
- áram be: áram: BE
- áram ki: áram: KI
- iránytű: iránytű
- elem: elem
- észak: észak

## 3. A motor: áram + mező = erő
A mágnes mezejében az árammal átjárt vezetőre **erő** hat. A keret két oldalán ellentétes irányú erő ébred, ezért ==a keret forogni kezd==.

Félfordulatonként a **kommutátor** megfordítja az áramot, így a forgás folytatódik.

képlet: `F = B * I * l`

Itt *B* a mágneses indukció, *I* az áramerősség, *l* a vezető hossza.

### Feliratok
- motor gomb: áram be / ki
- erő: F
- mező: mágneses mező
- áram befelé: áram befelé
- áram kifelé: áram kifelé
- keret: forgó keret (oldalnézet)

## 4. Fordítva: a változás kelt feszültséget
Tolj egy mágnest a tekercsbe! A műszer kitér – de csak, ==amíg a mágnes mozog==. Ha bent áll, a mutató nullán van.

Nem a mágnes **jelenléte**, hanem a tekercsen átmenő mező **változása** kelt feszültséget: ez az **elektromágneses indukció**. Gyorsabb mozgás – nagyobb kitérés.

> megjegyzés: Faraday fedezte fel 1831-ben.

### Feliratok
- lassan be gomb: lassan be
- gyorsan be gomb: gyorsan be
- kihúz gomb: kihúzás
- műszer: feszültségmérő
- mozog: mozog → van feszültség
- áll: áll → nincs feszültség
- mágnes: mágnes

## 5. A generátor: forgó tekercs
A tekercs forog a mágnesek között. Figyeld, hány **indukcióvonal** megy át rajta!

képlet: `Φ = B * A * cos α`

==A feszültség akkor a legnagyobb, amikor épp nem megy át vonal==: ekkor változik leggyorsabban a fluxus. Gyorsabb forgás: nagyobb és sűrűbb hullám.

### Feliratok
- forgás csúszka: forgás (fordulat/s)
- tengely t: t (s)
- tengely Φ: Φ (mWb)
- tengely U: U (V)
- átmenő vonalak: átmenő vonal
- szög: α
- erőműben: erőműben:

### Adatok
- generátor fordulatszáma: 3000/perc
- modell forgási frekvenciája: 0,5 Hz
- modell menetszáma: 100 menet
- mágneses indukció: 0,5 T
- tekercs területe: 100 cm²

## 6. A transzformátor
Két tekercs közös vasmagon. Az egyik váltakozó árama **változó** mezőt kelt, ez a másikban feszültséget indukál.

képlet: `U_1 / U_2 = N_1 / N_2`

Az *N* a menetszám. ==A trafó nem termel energiát==: ahányszor nő a feszültség, annyiszor csökken az áram. A nagy feszültség életveszélyes!

### Feliratok
- primer csúszka: N₁ – első tekercs
- szekunder csúszka: N₂ – második tekercs
- vasmag: vasmag
- első tekercs: első tekercs
- második tekercs: második tekercs
- fogyasztó: fogyasztó
- teljesítmény be: be
- teljesítmény ki: ki
- feltranszformál: feltranszformál
- letranszformál: letranszformál
- ideális: veszteség nélküli modell

### Adatok
- első tekercs menetszáma: 1000 menet
- második tekercs menetszáma: 50 menet
- fogyasztó teljesítménye: 60 W

## 7. Miért kell 400 kV?
Az erőmű teljesítménye {szállított teljesítmény}. Mivel `P = U * I`, nagyobb feszültségen **kisebb áram** is elég.

A vezeték melegedése az áramtól függ:

képlet: `P_veszt = I^2 * R`

==Huszadannyi áram – négyszázad veszteség!== Tévhit tehát, hogy a nagyobb feszültség nagyobb veszteséget okoz. Kapcsolgasd a feszültséget!

### Feliratok
- 20 kV gomb: 20 kV
- 120 kV gomb: 120 kV
- 400 kV gomb: 400 kV
- feltranszformálás: feltranszformálás
- letranszformálás: letranszformálás
- város: város
- vezeték: távvezeték
- áram a vezetékben: áram a vezetékben
- veszteség: veszteség (hő)
- a teljesítmény: a szállított teljesítmény
- veszteség oszlopok: veszteség a vezetéken

### Adatok
- szállított teljesítmény: 100 MW <!-- kitalált példa -->
- vezeték ellenállása: 1 Ω <!-- kitalált példa: kb. 30–50 km hosszú nagyfeszültségű vezeték -->
- kisebb feszültség: 20 kV
- közepes feszültség: 120 kV
- nagyfeszültség: 400 kV

## 8. Az elektronok nem utaznak
Tévhit: az erőmű elektronjai eljutnak a konnektorig. Valójában ==az elektronok helyben rezegnek==, ezredmilliméternyit oda-vissza.

Az energiát a vezeték körüli elektromos és mágneses **mező** viszi, közel fénysebességgel.

> megjegyzés: Az elektronok legnagyobb sebessége itt csak kb. 1 mm/s – egy csiga gyorsabb. Mozgasd a csúszkát!

### Feliratok
- áram csúszka: áramerősség a vezetékben
- rézvezeték: rézvezeték (nagyítva)
- kitérés: egy elektron kitérése:
- sebesség: legnagyobb sebessége:
- távolság: erőmű → konnektor:
- energia: energia: a mező viszi →
- rezeg: ide-oda rezeg

### Adatok
- áramerősség: 10 A
- vezeték keresztmetszete: 1,5 mm²
- elektronsűrűség a rézben: 85/nm³
- erőmű távolsága: 100 km

## 9. Összefoglalás
Áram → mágneses mező → erő: ez a **motor**. Változó mező → feszültség: ez az **indukció**, erre épül a **generátor**. A **trafó** a feszültséget alakítja, energiát nem termel.

==Nagy feszültségen kis áram folyik, ezért kicsi a vezeték vesztesége.== Az elektronok helyben rezegnek, az energiát a mező viszi.

### Feliratok
- össz motor cím: Motor
- össz motor: áram + mező → erő → forgás
- össz gen cím: Generátor
- össz gen: forgás → változó mező → feszültség
- össz trafó cím: Transzformátor
- össz trafó: feszültség fel, áram le – energia marad
- össz vezeték cím: Távvezeték
- össz vezeték: nagy feszültség → kis áram → kis hő
- tanulság: Az erőmű nem elektront küld, hanem energiát.

<!-- Fizikai ellenőrzés (2026-12-02, Python + a lecke checks() függvénye):
  - 3000/perc kétpólusú (egy póluspárú) generátor: f = 3000 / 60 = 50 Hz.
  - Csúcsfeszültség: 230 V · √2 = 325,3 V ≈ 325 V.
  - Generátormodell: N = 100, B = 0,5 T, A = 100 cm² = 0,01 m² → N · B · A = 0,5 Wb;
    f = 1 Hz-en U_max = 2π · 0,5 ≈ 3,14 V; Φ_max (egy menet) = 5 mWb. α = 0°: Φ max, U = 0; α = 90°: Φ = 0, U max.
  - Trafó: 230 V · 50 / 1000 = 11,5 V; 60 W-nál I_1 ≈ 0,26 A, I_2 ≈ 5,2 A.
  - Távvezeték: 100 MW / 400 kV = 250 A; / 120 kV ≈ 833 A; / 20 kV = 5000 A; R = 1 Ω-mal a veszteség
    62,5 kW (0,06 %), ≈ 0,69 MW (0,69 %), 25 MW (25 %); 20 kV → 400 kV: 20-ad áram, 400-ad veszteség.
  - Elektronrezgés: n = 8,5 · 10^28 /m³ (réz), A = 1,5 mm², I = 10 A (effektív), 50 Hz:
    v_max = √2 · I / (n · e · A) ≈ 0,69 mm/s; kitérés = v_max / ω ≈ 2,2 µm.
-->
