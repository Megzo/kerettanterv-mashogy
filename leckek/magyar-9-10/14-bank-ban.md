# Mit tud Bánk – és mikor tudja meg?
tantárgy: Magyar nyelv és irodalom · évfolyam: 9–10. · témakör: 13. IX. A felvilágosodás irodalma

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/magyar-9-10/14-bank-ban.md

  A DARAB SZERKEZETE: Előversengés + 5 szakasz (Katona a felvonást „szakasznak” hívja). A jelenetek száma
  szakaszonként a „jelenetek száma” adat. A jelölés „szakasz/jelenet”, római számmal: I/14 = első szakasz,
  14. jelenet; az Előversengés jele „Elő”. A jelenetek számozása a mai kiadásoké (lásd a lap alján).

  RÉSZEK: a vásznon a jeleneteket 17 részbe vonjuk össze (a „részek” sor, „;”-vel elválasztva, sorrendben).
  Minden jelenet pontosan egy részbe essen, kihagyás és átfedés nélkül – a lecke ezt ellenőrzi. A „rész név N”
  sorok a részek rövid tartalma (a csúszka mellett jelennek meg).

  KI MIT TUD („tud …” sorok): az A tény a Melinda-szál („Ki tudja, hogy Ottó Melindát akarja?”), a B tény a
  haza-szál („Ki tud a pártütésről?”); a sor vége a szereplő. Az érték a tudás változása, „·”-tal elválasztva:
  „sejti I/5 · tudja I/14” = az I/5-ben gyanítja, az I/14-től tudja. „–” = a darabban nem derül ki, hogy tudna
  róla. A szint csak „sejti” vagy „tudja” lehet; a jelenetjel létező jelenet legyen, és a „sejti” ne essen
  ugyanabba a részbe, mint a „tudja”. Ez a lecke OLVASATA (a vásznon bélyeg jelzi) – az indoklás a lap alján.

  A „hely …” sorok: melyik jelenetben történik az esemény (a vásznon a szalagon jelenik meg).

  IDÉZETEK: Kner Izidor kiadása (Gyoma, 1921) betűhűen, a régi írásmóddal (a sorok kisbetűvel kezdődnek,
  setét, tekéntet, lészen, épittet). A nevek írásmódja a feliratokban a mai (Biberach; a kiadásban Bíberách).
  Feliratban a # jel helyére a lecke számot vagy szöveget ír.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: A szöveg válaszol
- magyarázat felirat: Válasz
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp – nézzük a szöveget!
- rossz tipp felirat: Sokan gondolják így – nézzük a szöveget!
- olvasat bélyeg: egy lehetséges olvasat
- sematikus bélyeg: sematikus rajz
- régi írásmód bélyeg: régi írásmód
- forrás felirat: Katona József: Bánk bán · Kner Izidor kiadása, Gyoma 1921
- mű felirat: Katona József (#): Bánk bán (#)
- név Bánk: Bánk
- név Melinda: Melinda
- név Gertrudis: Gertrudis
- név Ottó: Ottó
- név Biberach: Biberach
- név Petur: Petur
- név Tiborc: Tiborc
- név Endre: Endre király
- név néző: a néző
- név Myska: Myska bán
- szakaszjelek: I II III IV V
- előversengés jel: Elő
- szakasz felirat: #.
- jelenet kód: #/#
- szakasz sor: szakasz
- jelenet sor: jelenet
- részek: Elő; I/1–3; I/4–6; I/7–9; I/10–12; I/13–14; II/1–2; II/3; III/1–2; III/3; III/4–6; IV/1–3; IV/4–6; IV/7; IV/8–9; V/1–4; V/5–6
- rész név 1: Előversengés: Ottó és Biberach
- rész név 2: lakoma, Petur titka
- rész név 3: Bánk hazaér; a jelszó; Tiborc
- rész név 4: Biberach; Ottó és Melinda
- rész név 5: Bánk látja őket; Gertrudis
- rész név 6: a porok; Bánk hallgatózik
- rész név 7: az összeesküvők Peturnál
- rész név 8: Biberach hírt hoz
- rész név 9: Bánk és Melinda
- rész név 10: Tiborc panasza
- rész név 11: Biberach halála
- rész név 12: a levél; Izidóra
- rész név 13: Melinda és Bánk a királynénál
- rész név 14: Bánk és Gertrudis
- rész név 15: a felkelés
- rész név 16: a király hazatér
- rész név 17: „ártatlan”; Melinda halála
- tény A: Ki tudja, hogy Ottó Melindát akarja?
- tény B: Ki tud a pártütésről?
- szál A: a Melinda-szál
- szál B: a haza-szál
- tud A Bánk: sejti I/5 · tudja I/14
- tud A Melinda: tudja I/9
- tud A Gertrudis: tudja I/12
- tud A Ottó: tudja Elő
- tud A Biberach: tudja Elő
- tud A Petur: tudja I/3
- tud A Tiborc: –
- tud A Endre: tudja V/5
- tud A néző: tudja Elő
- tud B Bánk: sejti I/4 · tudja II/2
- tud B Melinda: –
- tud B Gertrudis: sejti IV/1 · tudja IV/8
- tud B Ottó: tudja IV/8
- tud B Biberach: sejti I/5 · tudja II/3
- tud B Petur: tudja I/2
- tud B Tiborc: tudja II/2
- tud B Endre: tudja V/2
- tud B néző: sejti I/3 · tudja II/1
- jel sejti: sejti
- jel tudja: tudja
- jel semmi: nem tud róla
- hely jelszó: I/5
- hely kihallgat: I/14
- hely összeesküvés: II/2
- hely álmos: III/1
- hely tiborc: III/3
- hely tett: IV/7
- hely ártatlan: V/5
- hely halál: V/6
- esemény jelszó: „Melinda” a jelszó
- esemény kihallgat: kihallgatja a tervet
- esemény összeesküvés: az összeesküvők közt
- esemény álmos: „álmos volt” – gyanú
- esemény tiborc: Tiborc panasza
- esemény tett: megöli a királynét
- esemény ártatlan: „ártatlan” – későn
- esemény halál: Melinda halála

### Adatok
- jelenetek száma: 14; 3; 6; 9; 6
<!-- forrás: a darab szövege: hu.wikisource „Bánk bán” (Első–Ötödik szakasz, a jelenetcímek) és MEK 00723
     (Interpopulart, 1995); a kettő egyezik: 14 + 3 + 6 + 9 + 6 = 38 jelenet, előttük az Előversengés; a Kner-kiadás
     (Gyoma 1921, MEK 16988) nem számozza a jeleneteket; megszámolva: 2026-12-11 -->
- Katona életévei: 1791–1830
<!-- forrás: en.wikipedia, József Katona („11 November 1791, Kecskemét – 16 April 1830, Kecskemét”); a halál napja a
     Kner-kiadás utószavában is: „1830 április 16-án”; lekérdezve: 2026-12-11 -->
- keletkezés: 1815–1819
<!-- forrás: hu.wikipedia, Bánk bán (dráma): az első változat az Erdélyi Múzeum pályázatára (határidő 1815), a
     második, végleges változat 1819-re készült el; a Kner-kiadás „Jegyzés”-e: „Irám Kecskeméten, Jakab-hava 2-ikán
     1819.”; lekérdezve: 2026-12-11 (részben: az 1815-ös év másodlagos forrásból) -->
- történet éve: 1213
<!-- forrás: a Kner-kiadás személyjegyzéke: „Történt 1213-ik esztendő vége felé.”; a V/2-ben felolvasott levél
     keltezése is „1213.”; ellenőrizve: 2026-12-11 -->

## 1. Mikor tudja meg Bánk?
Katona József drámájában a király távol van, az országot **Bánk bán**, Magyarország nagyura vezeti. Amikor hazatér, még nem tudja, hogy a királyné öccse, Ottó a feleségét, Melindát akarja megszerezni. ==Mikor tudja meg Bánk biztosan, mi készül?==

> megjegyzés: A jelenetek számozása (I/14 = első szakasz, 14. jelenet) a mai kiadásoké; Katona a felvonást szakasznak hívja.

### Feliratok
- tipp kérdés: Mikor tudja meg Bánk biztosan, mit akar Ottó?
- tipp hazaér: amint hazaér (I/4)
- tipp kihallgat: az 1. szakasz végén (I/14)
- tipp melinda: csak Melindától (III/1)
- szalag felirat: Előversengés + # szakasz, # jelenet
- bánk sor: Bánk tudása (Melinda-szál):
- belép felirat: hazaér, és hallja: „Melinda” a jelszó
- kihallgat felirat: kihallgatja Ottó tervét
- mondja Bánk I/14: Bánk, a rejtekajtóból kilépve (I/14):

<!-- idézet: Katona József: Bánk bán (1819), I. szakasz 14. jelenet (Bánk bán, a rejtek ajtóból kilépve) · szöveg: Kner Izidor kiadása, Gyoma 1921 (MEK 16988; szkennelt kép: archive.org bnkbndrma00kato), 43. o.; összevetve: hu.wikisource „Bánk bán/Első szakasz” (eltérés: „Valának! - Egy királyné és - Melinda - / Oh, oh!”; a sor eleje nagybetűs, „Oh” – a lecke a Kner-kiadást követi) · szerző † 1830 · közkincs -->
### Idézet
- bank királyné: Egy királyné és — Melinda / ó, ó!

## 2. Két szál, egy dráma
A darab egy **előversengésből** és öt **szakaszból** áll. Két szál fut benne: a **Melinda-szál** (Ottó vágya, Bánk becsülete) és a **haza-szál** (a békétlen urak összeesküvése a királyné meráni rokonai ellen). Petur már az elején egy mondatba köti a kettőt. ==Tévhit, hogy a Bánk bán csak féltékenységi dráma.==

### Feliratok
- szál cím: Két szál, egy dráma
- szál A leírás: Ottó vágya, Bánk becsülete
- szál B leírás: a békétlenek összeesküvése
- összeér felirat: itt ér össze a két szál: #
- mondja Petur I/3: Petur, titokban (I/3):
- mondja Bánk I/14 haza: Bánk (I/14):
- tévhit féltékeny: A Bánk bán féltékenységi dráma.
- cáfolat féltékeny: magánélet és haza egyszerre
- történet felirat: a történet ideje: # vége

<!-- idézet: Katona József: Bánk bán (1819), I. szakasz 3. jelenet (Petur Mikhálnak és Simonnak) · szöveg: Kner Izidor kiadása, Gyoma 1921 (MEK 16988), 21. o.; összevetve: hu.wikisource „Bánk bán/Első szakasz” (eltérés: „Nagy - nagy, ami fenn forog / Játékon” – vessző, nagybetű) · szerző † 1830 · közkincs -->
### Idézet
- petur haza: Nagy — nagy ami fenn forog / játékon: a haza és Melinda.

<!-- idézet: Katona József: Bánk bán (1819), I. szakasz 14. jelenet (Bánk bán egyedül) · szöveg: Kner Izidor kiadása, Gyoma 1921 (MEK 16988), 44. o.; összevetve: hu.wikisource „Bánk bán/Első szakasz” (eltérés: „De hát Melinda! oh! hát a haza! / Itten Melindám, ottan a hazám -”) · szerző † 1830 · közkincs -->
### Idézet
- bank melindám: De, hát Melinda! ó! hát a haza! / Itten Melindám, ottan a hazám —

## 3. Ki mit tud – és mikor?
A **tudás-mátrix** – mint a Hamlet-leckében – megmutatja, ki mit tud: szaggatott kör – sejti, telt kör – tudja. Húzd a csúszkát a jeleneteken át, válts a két szál között, és kattints egy névre: alul az ő két szála látszik. ==Ki tudja meg utoljára az igazat?==

### Feliratok
- mátrix cím: Ki mit tud – és mikor?
- rész csúszka: jelenet
- tény gomb A: Melinda-szál
- tény gomb B: haza-szál
- most felirat: #
- választott felirat: # tudása:
- kattints felirat: kattints egy névre!

## 4. Biberach, a hírhordó
Biberach „lézengő ritter”: mindkét tábortól hall valamit, és mindkettőnek elad valamit. Ő adja Ottónak a porokat, ő küldi haza Bánkot. A **rezonőr** olyan szereplő, aki kívülről, józanul kommentálja a cselekményt.

> értelmezés: Sokan rezonőrnek olvassák: kimondja a darab kegyetlen igazságait. Mások cselszövőnek látják, aki a saját haszna szerint mozgatja a szálakat.

### Feliratok
- biberach cím: Biberach, a „lézengő ritter”
- tábor udvar: az udvar
- tábor urak: a békétlenek
- bib nyíl 1: I/5: kihallgatja a jelszót
- bib nyíl 2: I/13: porokat ad Ottónak
- bib nyíl 3: II/3: hazaküldi Bánkot
- bib nyíl 4: III/6: haldokolva vall
- mondja Biberach I/7: Biberach egyedül (I/7):
- mondja Biberach II/3: Biberach, kimenet (II/3):

<!-- idézet: Katona József: Bánk bán (1819), I. szakasz 7. jelenet (Biberach egyedül) · szöveg: Kner Izidor kiadása, Gyoma 1921 (MEK 16988), 31. o. (a kiadás ritkított betűvel emeli ki); összevetve: hu.wikisource „Bánk bán/Első szakasz” (eltérés: „Ott van a haza, / Hol a haszon” – nagybetű, dőlt kiemelés) · szerző † 1830 · közkincs -->
### Idézet
- bib haszon: Ott van a haza, / hol a haszon

<!-- idézet: Katona József: Bánk bán (1819), II. szakasz 3. jelenet (Biberach, kimenet) · szöveg: Kner Izidor kiadása, Gyoma 1921 (MEK 16988), 66. o.; összevetve: hu.wikisource „Bánk bán/Második szakasz” (eltérés: „Egyik csak nyerni fog!” – szórend) · szerző † 1830 · közkincs -->
### Idézet
- bib egyik: És — jó ez is. Csak egyik nyerni fog!

## 5. Tiborc kétszer szól
Tiborc, a szegény paraszt kétszer szólna Bánkhoz. Először Bánk csak Melindára gondol, oda sem figyel. A harmadik szakaszban Tiborc a nép nyomorát panaszolja – és Bánk ráébred, hogy a hazáról megfeledkezett. ==Tévhit, hogy Tiborc csak mellékszereplő.==

> megjegyzés: A merániakat a darab a magyar szereplők szemével mutatja – ez a dráma nézőpontja, nem történeti ítélet.

### Feliratok
- tiborc cím: Tiborc kétszer szól
- első alkalom: I/6 – Bánk nem figyel rá
- második alkalom: III/3 – Bánk ráébred
- mondja Tiborc I/6: Tiborc (I/6):
- mondja Bánk III/3: Bánk (III/3):
- mondja Tiborc III/3: Tiborc panasza (III/3):
- kihagyás jel: […]
- figyelem felirat: Bánk figyelme:
- figyelem melinda: Melinda
- figyelem haza: a haza
- tévhit tiborc: Tiborc csak mellékszereplő.
- cáfolat tiborc: ő hozza vissza Bánkhoz a haza-szálat

<!-- idézet: Katona József: Bánk bán (1819), I. szakasz 6. jelenet (Tiborc) · szöveg: Kner Izidor kiadása, Gyoma 1921 (MEK 16988), 25. o.; összevetve: hu.wikisource „Bánk bán/Első szakasz” (eltérés: „Oh, én szerelmes istenem! hiszen / Nem is figyelmez rám”) · szerző † 1830 · közkincs -->
### Idézet
- tib figyelmez: Ó, én szerelmes Istenem! hiszen / nem is figyelmez rám

<!-- idézet: Katona József: Bánk bán (1819), III. szakasz 3. jelenet (Bánk; Tiborc) · szöveg: Kner Izidor kiadása, Gyoma 1921 (MEK 16988), 76–77. o.; összevetve: hu.wikisource „Bánk bán/Harmadik szakasz” (eltérés: nagybetűs sorkezdés; „Épittet”, „Feleség- és porontyainkat”, „Ficánkolódnak - tegnap”) · szerző † 1830 · közkincs -->
### Idézet
- bank felejt: Ha! — ezt hogy elfelejthetém — istenem!
- bank hazám: Magyar hazám! —
- tib házak: Ő cifra és márványos házakat / épittet; és mi — csaknem megfagyunk / kunyhónk sövényfalai közt —
- tib lovon: A jó merániak legszebb lovon / ficánkolódnak,
- tib befogni: nekünk / feleség s porontyainkat kell befogni,

## 6. Ahol a két szál összeér
A negyedik szakasz 7. jelenetében Bánk megátkozza Ottót és a szülőföldjét. Gertrudis tőrt ragad: „ne bántsd hazámat!” – az ő hazája Meránia. Bánk a Melinda-szálon felel: „Kerítő!”, kicsavarja a kezéből a tőrt, és leszúrja. ==Kint ekkor tör ki a felkelés.==

### Feliratok
- összeér cím: Ahol a két szál összeér
- mondja Gertrudis IV/7: Gertrudis, tőrt ragadva (IV/7):
- mondja Bánk IV/7: Bánk (IV/7):
- haza jelentés: az ő hazája: Meránia
- kerítő jelentés: Bánk Melinda miatt felel
- mondja Myska IV/8: Myska bán, kintről (IV/8):
- mondja Gertrudis IV/8: Gertrudis utolsó szavai (IV/8):
- későn felirat: a figyelmeztetés későn jön

<!-- idézet: Katona József: Bánk bán (1819), IV. szakasz 7. jelenet (Gertrudis; Bánk) · szöveg: Kner Izidor kiadása, Gyoma 1921 (MEK 16988), 121. o.; összevetve: hu.wikisource „Bánk bán/Negyedik szakasz” (eltérés: „Hitvány, ne bántsd hazámat!” – vessző; „Én? - Kerítő!”) · szerző † 1830 · közkincs -->
### Idézet
- gert hazám: Hitvány! ne bántsd hazámat!
- bank kerítő: Én? — Kerítő!

<!-- idézet: Katona József: Bánk bán (1819), IV. szakasz 8. jelenet (Myska bán, még kívül; Gertrudis) · szöveg: Kner Izidor kiadása, Gyoma 1921 (MEK 16988), 122–123. o.; összevetve: hu.wikisource „Bánk bán/Negyedik szakasz” (eltérés: „Igy - ártatlanul...”) · szerző † 1830 · közkincs -->
### Idézet
- myska pártütés: Mentsd meg magad királyné! Pártütés!
- gert ártatlanúl: Így ártatlanúl . . .

## 7. Bűnös-e Gertrudis?
A néző többet tud Bánknál: hallja, hogy Ottó a királynét is elaltatta. Bánk csak a tett után tudja meg, hogy a királyné ártatlan volt. ==Válts a nézőpontok között, és dönts!==

> értelmezés: Egyik olvasat: Gertrudis ártatlan áldozat – Biberach haldokolva megesküszik erre. Másik: részben felelős – maga mondja Ottónak: „nem tiltottam soha / tőled szerelmet”.

### Feliratok
- bűnös cím: Bűnös-e Gertrudis?
- nézőpont gomb bánk: Bánk szemével
- nézőpont gomb néző: a néző szemével
- tett felirat: IV/7: a tett
- mondja Bánk I/14 kártya: Bánk (I/14):
- mondja Bánk III/1: Bánk (III/1):
- mondja Izidóra IV/2: Izidóra (IV/2):
- mondja Myska V/5: Myska bán (V/5):
- lát felirat: Bánk hallja
- nem lát felirat: Bánk nincs ott
- későn lát felirat: Bánk a tett után hallja
- néző lát felirat: a néző hallja
- vélemény kérdés: Szerinted bűnös Gertrudis?
- vélemény 1: ártatlan
- vélemény 2: részben felelős
- vélemény 3: bűnös
- vélemény visszajelzés: Mindegyik mellett szól érv – keresd a szövegben!

<!-- idézet: Katona József: Bánk bán (1819), III. szakasz 1. jelenet (Bánk egyedül, miután Melinda elsietett) · szöveg: Kner Izidor kiadása, Gyoma 1921 (MEK 16988), 71. o.; összevetve: hu.wikisource „Bánk bán/Harmadik szakasz” (egyezik) · szerző † 1830 · közkincs -->
### Idézet
- bank álmos: És a királyné álmos volt! — Nem-é?

<!-- idézet: Katona József: Bánk bán (1819), IV. szakasz 2. jelenet (Izidóra Gertrudisnak) · szöveg: Kner Izidor kiadása, Gyoma 1921 (MEK 16988), 92. o.; összevetve: hu.wikisource „Bánk bán/Negyedik szakasz” (eltérés: „Italt adott mindkettőtöknek Ottó.”) · szerző † 1830 · közkincs -->
### Idézet
- izi ital: italt adott mind kettőtöknek Ottó.

<!-- idézet: Katona József: Bánk bán (1819), V. szakasz 5. jelenet (Myska bán a királynak, Bánk jelenlétében) · szöveg: Kner Izidor kiadása, Gyoma 1921 (MEK 16988), 141. o.; összevetve: hu.wikisource „Bánk bán/Ötödik szakasz” (nagybetűs sorkezdés) · szerző † 1830 · közkincs -->
### Idézet
- myska ártatlan: Igen; mivelhogy a Nagyasszonyunk / ártatlan.

## 8. Ötös jambus
Katona **ötös jambusban** írt: rímtelen sorokban, soronként öt jambussal (rövid–hosszú). Bánk felkiáltása a jelszó hallatán szabályos ötös jambus. Az idézett 1921-es kiadás régies írásmódot őriz: a sorok kisbetűvel kezdődnek, és régies szóalakok is vannak benne. ==Tévhit, hogy a Bánk bán prózában íródott.==

> megjegyzés: A rövid és hosszú szótagokról bővebben: magyar 9–10/11, Hamlet.

### Feliratok
- vers cím: Ötös jambus
- sor felirat: Bánk a jelszó hallatán (I/5):
- melinda szótagok: Me·lin·da szép mo·csok·ta·lan ne·ve
- szótagszám felirat: # szótag, # versláb
- jambus felirat: ∪ — = jambus (rövid–hosszú)
- régies cím: régies szóalakok a kiadásban:
- régies setét: setét → sötét
- régies tekéntet: tekéntet → tekintet
- régies lészen: lészen → lesz
- mondja Petur I/4: Petur (I/4):
- mondja Biberach I/13: Biberach (I/13):
- tévhit próza: A Bánk bán prózában íródott.
- cáfolat próza: rímtelen ötös jambus

### Adatok
- melinda metrum: ∪ — | ∪ — | ∪ — | ∪ — | ∪ ×
<!-- A sor szótagjainak hossza (a lecke szkandálása; lektor nézze át): Me (rövid) | lin (n + d: helyzeti hosszúság) |
     da (rövid: „da-szép”, sz egy hang) | szép (hosszú magánhangzó) | mo (rövid: cs egy hang) | csok (k + t) |
     ta (rövid) | lan (n + n) | ne (rövid) | ve (sorvég: ×). Szabályos ötös jambus, rövid helyen nincs hosszú
     magánhangzó. -->

<!-- idézet: Katona József: Bánk bán (1819), I. szakasz 5. jelenet (Bánk) · szöveg: Kner Izidor kiadása, Gyoma 1921 (MEK 16988), 24. o.; összevetve: hu.wikisource „Bánk bán/Első szakasz” (eltérés: „Melinda szép, mocsoktalan neve / Ma szemfedélűl szolgál egy setétben” – vessző, nagybetű) · szerző † 1830 · közkincs -->
### Idézet
- bank neve: Melinda szép mocsoktalan neve
- bank setét: ma szemfedélűl szolgál egy setétben

<!-- idézet: Katona József: Bánk bán (1819), I. szakasz 4. jelenet (Petur Bánknak) · szöveg: Kner Izidor kiadása, Gyoma 1921 (MEK 16988), 24. o.; összevetve: hu.wikisource „Bánk bán/Első szakasz” (eltérés: „A jelszónk lészen: Melinda!” – kettőspont) · szerző † 1830 · közkincs -->
### Idézet
- petur lészen: A jelszónk lészen, Melinda!

<!-- idézet: Katona József: Bánk bán (1819), I. szakasz 13. jelenet (Biberach Ottónak, súgva) · szöveg: Kner Izidor kiadása, Gyoma 1921 (MEK 16988), 42. o. (az előző sor vége: „mutass előtte ki-”); összevetve: hu.wikisource „Bánk bán/Első szakasz” · szerző † 1830 · közkincs -->
### Idézet
- bib tekéntet: derült tekéntetet — kérj engedelmet —

## 9. Mit tud Bánk – és mikor?
Bánk a Melinda-szálon előbb sejt, aztán tud – de a királyné szerepéről nem tud mindent. A haza-szálat Tiborc hozza vissza hozzá. A végén a királyné bosszulói Bánk házára törnek, és Melinda meghal. Bánk egyedül marad. ==Szerinted felelős Bánk azért, ami történt?==

### Feliratok
- összegzés cím: Mit tud Bánk – és mikor?
- tipped felirat: A te tipped:
- nincs tipp felirat: Még nem tippeltél (1. lépés).
- véleményed felirat: Gertrudisról ezt gondolod:
- nincs vélemény felirat: Még nem döntöttél (7. lépés).
- mondja Bánk V/6: Bánk a darab végén (V/6):

<!-- idézet: Katona József: Bánk bán (1819), V. szakasz 6. jelenet (Bánk, Melinda holtteste mellett) · szöveg: Kner Izidor kiadása, Gyoma 1921 (MEK 16988), 147. o.; összevetve: hu.wikisource „Bánk bán/Ötödik szakasz” (egyezik) · szerző † 1830 · közkincs -->
### Idézet
- bank vesztes: Nincs a teremtésben vesztes, csak én!

<!-- Vitatott / bizonytalan pontok:
  - Szövegkiadás: Kner Izidor kiadása, Gyoma 1921 („Bánk bán, dráma öt szakaszban”, Király György utószavával;
    MEK 16988, a katalógus szerint nem jogvédett; szkennelt kép: archive.org bnkbndrma00kato). Katona † 1830 –
    közkincs. Az idézett sorokat a szkennelt oldalképpel vetettük össze (az OCR ritkított neveket és hibákat tartalmaz).
    Második szövegtanú: hu.wikisource „Bánk bán” (modernizált helyesírás, nagybetűs sorkezdés; a forráskiadást a lap
    nem nevezi meg) és MEK 00723 (Interpopulart, 1995) a jelenetszámozáshoz. Az eltéréseket az egyes idézetek
    forrásmegjegyzése sorolja fel; tartalmi eltérés: II/3 „Csak egyik nyerni fog!” (Kner) – „Egyik csak nyerni fog!”
    (wikisource). Hogy a Kner-kiadás mennyire követi az 1820-as első kiadást, nem ellenőriztük *(ellenőrizendő)*.
  - Megjelenés: a Kner-utószó szerint a mű 1821-es évszámmal, valójában 1820 őszén jelent meg (Trattner, Pest);
    hu.wikipedia: „nyomtatásban … 1820-ban jelent meg”. A terv „1821”-e a címlap éve. Az ősbemutatót (hu.wikipedia:
    1833. február 15., Kassa; a Kner-utószó 1834-et és Egressyt említi) a lecke nem közli.
  - Jelenetszámozás: a mai kiadások (wikisource, MEK 00723) 14 + 3 + 6 + 9 + 6 jelenetet számolnak; a Kner-kiadás nem
    számoz. A 17 rész a lecke összevonása.
  - A tudás-mátrix a lecke olvasata (bélyeg a vásznon). Indoklás: Bánk I/4-ben Peturtól hall a titokról („Te is /
    Bele vagy keveredve”) – sejti a pártütést; az I/5-ben hallja, hogy Melinda neve a jelszó – sejti, hogy Melindával
    valami készül; az I/14-ben, a rejtekajtóból kilépve: „Egy királyné és — Melinda” – tudja (hogy pontosan mit
    hallott az I/12–13-ból, a szöveg nem mondja ki; Biberach az I/13-ban súgva beszél). A II/2-ben az összeesküvők
    közt van – tudja. Melinda az I/9-ben utasítja el Ottót. Gertrudis az I/12-ben Ottótól hallja („hogyan / lehessen
    enyim Melinda szive?”). Ottó és Biberach az Előversengésben beszél róla; a néző ott hallja. Petur: I/3 („a haza és
    Melinda”); a pártütés szervezője, első jelenete az I/2. Tiborc a III/3-ban mondja el, hogy Bánk után ő is bement
    az összeesküvők közé („én is tehát utánad mentem”) – II/2; hogy Ottó szándékáról tudna, nem derül ki. Biberach
    az I/5-ben kihallgatja a jelszót (sejti), a II/3-ban maga is az összeesküvők közt van (tudja). Gertrudis: az
    IV/1-ben egy már elolvasott levelet tart; az V/2-ben derül ki, hogy az asztalán talált levél pártütéstől óv –
    ezért „sejti” (olvasat); az IV/8-ban Myska kiáltja: „Pártütés!” – tudja. Ottó az IV/8-ban menekül a lázadók elől.
    Endre király: V/2 (Solom jelentése és a levél), V/5 (Myska elmondja Biberach vallomását). A néző az I/3-ban
    Petur titkolózásából sejti, a II/1-ben az összeesküvők közt tudja.
  - Bánk tudása az I/14-ben: a lecke szerint ekkor „tudja”, mit akar Ottó; a királyné szerepéről viszont téved – a
    III/1-ben is ingadozik („De istenemre, lehetetlen mégis ez”). A 7. lépés kártyái ezt a különbséget mutatják.
  - Az IV/2-ben Izidóra Gertrudisnak mondja el, hogy Ottó „mind kettőtöknek” italt adott; Bánk nincs jelen. Az V/5-ben
    Myska a király előtt, Bánk jelenlétében idézi Biberach esküjét („a királyné ártatlan”).
  - Értelmezésként jelölve: Biberach mint rezonőr vagy cselszövő (4. lépés); Gertrudis bűnössége (7. lépés); Bánk
    figyelmének mérlege Tiborc két jelenetében (5. lépés, sematikus rajz, olvasat).
  - Kényes tartalom: Melinda meggyalázását a lecke nem részletezi (a panel nem írja le; a III/1-ben Melinda csak
    annyit mond: „én bűntelen vagyok”). A gyilkosság és a halálesetek egy-egy tényszerű mondatban, kép nélkül. A
    merániak ábrázolása a darab nézőpontja (5. lépés, megjegyzés).
  - Szkandálás (8. lépés): a „melinda metrum” a lecke jelölése (helyzeti hosszúság kézzel), a lektor nézze át. Hogy a
    dráma sorai általában mennyire szabályosak, a lecke nem állítja.
-->

<!-- Szakmai ellenőrzés: magyartanár (ajánlott, nem kötelező), dátum: –, ajánlás verziója: – (még nincs lektorálva: a tudás-mátrix szintjei, a jelenetek összevonása, Gertrudis bűnösségének két olvasata és a szkandálás ellenőrzendő) -->
