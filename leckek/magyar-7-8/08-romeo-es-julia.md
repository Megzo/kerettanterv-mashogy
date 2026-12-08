# Hány nap alatt történik a Romeo és Júlia?
tantárgy: Magyar nyelv és irodalom · évfolyam: 7–8. · témakör: 9. I. Korok és portrék

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/magyar-7-8/08-romeo-es-julia.md

  A DARAB SZERKEZETE: Előhang (Kar), öt felvonás, 24 szín (I: 5, II: 6, III: 5, IV: 5, V: 3). A lecke a színekre
  „felvonás/szín” alakban hivatkozik (III/1 = harmadik felvonás, 1. szín). A számozás a Kosztolányi-fordítás
  MEK-kiadásáé (MEK 00492); a Szász Károly-féle fordítás (MEK 04583) és az angol eredeti (Project Gutenberg 1513)
  számozása ugyanez.

  AZ IDŐ ADATAI („idő …” sorok): két szám pontosvesszővel. Az első a NAP (0 = vasárnap, 1 = hétfő, 2 = kedd,
  3 = szerda, 4 = csütörtök, 5 = péntek), a második az ÓRA, amikor a szín (nagyjából) kezdődik. A pöttyök a vásznon
  ezekből a számokból kerülnek a helyükre – ha átírod, a rajz is megváltozik.
  A darabban egyetlen napot neveznek meg „mai” napként: a III/4-ben Capulet kérdésére Páris azt feleli: „Hétfő.”
  Visszafelé számolva (a II/2 és a II/3 között egy éjszaka telik el) az I/1 vasárnap reggel van. A többi napot a
  szöveg időjelzéseiből (kilenc óra, dél, este, hajnal, „holnap szerda van”) számoljuk. Ahol a szövegben nincs
  órajelzés, az óra becslés – a megjegyzés megmondja.

  AZ V. FELVONÁS KÉT OLVASATA („A” és „B” sorok): a kutatás és a tanítás kétféleképp számol.
  A: az V. felvonás szerda délután–éjjel játszódik, a vége csütörtök hajnal (4 nap). Érv: Boldizsár a temetés után
     „lóhalálba” indul, Romeo „ma éjjel” utazik (V/1). Így számol pl. a Shakespeare Navigators kronológiája.
  B: az V. felvonás csütörtökön játszódik, a vége péntek hajnal (5 nap). Érv: Lőrinc barát 42 órát mond (IV/1),
     és az őr szerint Júliát „két napja” temették el (V/3).
  Egyik sem illik hibátlanul minden időjelzéshez: ezt a lecke ki is mondja (7. lépés).
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: Napokba hullanak
- magyarázat felirat: Válasz
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- olvasat bélyeg: egy lehetséges olvasat
- forrás felirat: Shakespeare: Romeo és Júlia · Kosztolányi Dezső fordítása (MEK 00492)
- nap 0: vasárnap
- nap 1: hétfő
- nap 2: kedd
- nap 3: szerda
- nap 4: csütörtök
- nap 5: péntek
- napszak hajnal: hajnal
- napszak reggel: reggel
- napszak délelőtt: délelőtt
- napszak délután: délután
- napszak este: este
- napszak éjjel: éjjel
- felvonás felirat: felvonás
- szín 1: Utcai csetepaté; a herceg tilalma
- szín 2: Páris megkéri Júlia kezét
- szín 3: Júlia anyja a házasságról beszél
- szín 4: Romeo és barátai álarcban a bálba
- szín 5: A bál: Romeo és Júlia találkozik
- szín 6: Romeo átmászik a kert falán
- szín 7: Júlia ablaka alatt: titkos fogadalom
- szín 8: Lőrinc barát vállalja az esketést
- szín 9: A dajka Romeótól hozza a választ
- szín 10: Júlia a dajkára vár
- szín 11: Titkos esküvő a barát cellájában
- szín 12: Tybalt megöli Mercutiót, Romeo Tybaltot
- szín 13: Júlia megtudja: Romeót száműzték
- szín 14: Romeo a barát cellájában
- szín 15: Capulet kitűzi: csütörtökön esküvő
- szín 16: Hajnali búcsú; Júlia nemet mond
- szín 17: Lőrinc barát terve
- szín 18: Capulet szerdára hozza előre
- szín 19: Júlia egyedül, éjjel
- szín 20: Hajnali készülődés a lakodalomra
- szín 21: Júliát halottnak hiszik
- szín 22: Mantova: Romeo gyászhírt kap
- szín 23: A levél nem jutott el Romeóhoz
- szín 24: A sírbolt; a két család kibékül
- név Romeo: Romeo
- név Júlia: Júlia
- név Montague: Montague
- név Capulet: Capulet
- név Capuletné: Capuletné
- név Tybalt: Tybalt
- név Benvolio: Benvolio
- név Mercutio: Mercutio
- név Páris: Páris
- név herceg: a herceg
- név Lőrinc: Lőrinc barát
- név dajka: a dajka
- név Boldizsár: Boldizsár
- ház Montague: a Montague-ház
- ház Capulet: a Capulet-ház
- ház Verona: Verona
- szakasz 1: alapszituáció
- szakasz 2: bonyodalom
- szakasz 3: tetőpont
- szakasz 4: késleltetés
- szakasz 5: megoldás
- fordulópont jel: fordulópont
- feszültség felirat: feszültség

### Adatok
- idő I/1: 0; 9
<!-- forrás: I/1 – Benvolio: „Most múlt kilenc.” (angolul: „But new struck nine.”) -->
- idő I/2: 0; 14
<!-- forrás: I/2 – nincs órajelzés; a „ma este” tartandó bál előtt, napközben (becslés) -->
- idő I/3: 0; 19
<!-- forrás: I/3 vége: „a vendégek meggyöttek, a vacsorát föltálalták” (az óra becslés) -->
- idő I/4: 0; 20
<!-- forrás: I/4 – az álarcosok a bálba tartanak (az óra becslés) -->
- idő I/5: 0; 21
<!-- forrás: I/5 – a bál, este (az óra becslés) -->
- idő II/1: 0; 23
<!-- forrás: II/1 – a bál után, éjjel (az óra becslés) -->
- idő II/2: 0; 23,5
<!-- forrás: II/2 – éjjel; Júlia: „Hány órakor / Küldjek tehozzád majd reggel?” Romeo: „Kilenckor.” -->
- idő II/3: 1; 5
<!-- forrás: II/3 – Lőrinc barát: „Nevet az éjre a kékszemű reggel” (hajnal) -->
- idő II/4: 1; 11,5
<!-- forrás: II/4 – a dajkát kilenckor küldték (II/5), az angolban Mercutio: „the prick of noon” (dél); Kosztolányi
     tréfásan „éjfélre” fordítja -->
- idő II/5: 1; 12,5
<!-- forrás: II/5 – Júlia: „három hosszú óra / Múlt el kilenctől délig” -->
- idő II/6: 1; 14
<!-- forrás: II/4 – Romeo: „hogy gyónni menjen. Ma délután.” -->
- idő III/1: 1; 15
<!-- forrás: III/1 – Benvolio: „Forró a nap” (délután; az óra becslés) -->
- idő III/2: 1; 16
<!-- forrás: III/2 – Júlia az éjszakát várja (délután; az óra becslés) -->
- idő III/3: 1; 20
<!-- forrás: III/3 – este, a barát cellájában (az óra becslés) -->
- idő III/4: 1; 23
<!-- forrás: III/4 – Capulet: „Későre jár”; Páris: „Hétfő.” -->
- idő III/5: 2; 5
<!-- forrás: III/5 – hajnal (fülemüle vagy pacsirta) -->
- idő IV/1: 2; 10
<!-- forrás: IV/1 – Lőrinc barát: „holnap szerda van” (kedd; az óra becslés) -->
- idő IV/2: 2; 18
<!-- forrás: IV/2 – Capuletné: „Már este van.”; Capulet: „holnap lesz az esküvő” -->
- idő IV/3: 2; 22
<!-- forrás: IV/3 – kedd éjjel, Júlia egyedül a szobájában (az óra becslés) -->
- idő IV/4: 3; 3
<!-- forrás: IV/4 – Capulet: „Már hajnalt csöndítenek, három óra.” -->
- idő IV/5: 3; 6
<!-- forrás: IV/5 – szerda reggel (az óra becslés) -->
- idő V/1 A: 3; 16
<!-- forrás: A olvasat: Boldizsár a temetés után „lóhalálba” jön (V/1), Romeo: „ma éjjel utazom” (becslés) -->
- idő V/2 A: 3; 22
<!-- forrás: A olvasat: Lőrinc barát: „Júlia ébred három óra múlva” (V/2) (becslés) -->
- idő V/3 A: 3; 23,5
<!-- forrás: A olvasat: éjszaka a sírboltban (becslés) -->
- hajnal A: 4; 5
<!-- forrás: A olvasat: V/3 vége – a herceg: „Zord békülést hoz e mogorva reggel” (csütörtök hajnal) -->
- idő V/1 B: 4; 14
<!-- forrás: B olvasat: csütörtök napközben (becslés) -->
- idő V/2 B: 4; 22
<!-- forrás: B olvasat: csütörtök éjjel (becslés) -->
- idő V/3 B: 4; 23,5
<!-- forrás: B olvasat: éjszaka a sírboltban; az őr: „két napja eltemettünk” (becslés) -->
- hajnal B: 5; 5
<!-- forrás: B olvasat: V/3 vége, péntek hajnal -->
- tetszhalál ideje: 42 óra
<!-- forrás: IV/1 – Lőrinc barát: „Fekszel te így negyvenkét óra hosszat” (angolul: „two and forty hours”; Szász
     Károly fordításában: „két egész napig”) -->
- feszültség: 2,5; 1,2; 1,2; 1,5; 2,8; 2; 2,4; 2; 2; 2,2; 2,6; 5; 4; 4,2; 3,6; 4,2; 3,6; 3,2; 4; 3; 3,8; 4,2; 4,4; 4,6
<!-- forrás: a lecke olvasata (nem a dráma adata): színenként mennyire feszült a helyzet, 0–5 skálán. Csúcs: III/1. -->

## 1. Hány nap?
Shakespeare *Romeo és Júlia* című drámája öt **felvonásból** és 24 **színből** áll. A szín a dráma kis egysége: egy helyszín, egy jelenet. Tippelj: mennyi idő telik el az első színtől az utolsóig? ==A tipped rögzül==, utána a színek a napjukba hullanak.

### Feliratok
- tipp kérdés: Hány nap alatt történik a Romeo és Júlia?
- tipp 1 nap: egyetlen nap
- tipp 5 nap: 4–5 nap
- tipp hónap: egy hónap
- tipp év: egy év
- huszonnégy szín: a 24 szín, sorban
- színek felirat: # szín
- hétfő kérdés felirat: Capulet: milyen nap van ma?
- V kérdőjel: szerda vagy csütörtök éjjel?
- játékidő felirat: a színpadon: #
- Brooke felirat: Brooke versében (#): #
- szerző felirat: William Shakespeare (#)

<!-- idézet: William Shakespeare: Romeo és Júlia (1591–1595 között), III. felvonás 4. szín · szöveg: Kosztolányi Dezső fordítása, MEK 00492 (Interpopulart, 1995; a MEK az Európa 1989-es kiadásával ellenőrizte); összevetve: Szász Károly fordítása, MEK 04583 („Mi van ma?” – „Hétfő, jó uram.”) és az angol eredeti, Project Gutenberg 1513 („what day is this?” – „Monday, my lord.”) · szerző † 1616 · fordító † 1936 · közkincs -->
### Idézet
- rj hétfő: Hétfő.

### Adatok
- játékidő: 2 óra
<!-- forrás: Előhang – „Ezt mondja el a kétórás darab.” (angolul: „the two hours’ traffic of our stage”) -->
- Brooke-vers éve: 1562
<!-- forrás: en.wikipedia, Romeo and Juliet: Arthur Brooke, The Tragical History of Romeus and Juliet (1562);
     lekérdezve: 2026-12-08 (részben: másodlagos forrás) -->
- Brooke cselekményideje: 9 hónap
<!-- forrás: en.wikipedia, Romeo and Juliet: „Shakespeare's Romeo and Juliet spans a period of four to six days, in
     contrast to Brooke's poems spanning nine months.”; lekérdezve: 2026-12-08 (részben: másodlagos forrás) -->
- Shakespeare évei: 1564–1616
<!-- forrás: hu.wikipedia / en.wikipedia, William Shakespeare; közismert -->

## 2. Két ház, egy város
Az **alapszituáció** a kiinduló helyzet: Veronában két előkelő család, a Montague és a Capulet ház gyűlöli egymást. Köztük **közvetítők** járnak: Júlia dajkája és Lőrinc barát. Kattints a szereplőkre! ==Tévhit, hogy Júlia felnőtt nő:== a dajka szerint még nincs tizennégy éves (I/3).

### Feliratok
- háló cím: Ki kicsoda Veronában?
- kattints felirat: Kattints egy szereplőre!
- közvetítő felirat: közvetítő
- lap Romeo: Montague fia
- lap Júlia: Capuleték leánya; még nincs tizennégy éves (I/3)
- lap Montague: a Montague-ház feje
- lap Capulet: a Capulet-ház feje, Júlia apja
- lap Capuletné: Júlia anyja
- lap Tybalt: Capuletné unokaöccse; Romeót párbajra hívja (III/1)
- lap Benvolio: Romeo barátja és rokona
- lap Mercutio: a herceg rokona, Romeo barátja
- lap Páris: ifjú nemesúr, a herceg rokona; Júlia kérője
- lap herceg: Escalus, Verona hercege; megtiltja a csetepatét (I/1)
- lap Lőrinc: Ferenc-rendi barát; titokban összeadja a szerelmeseket
- lap dajka: Júlia dajkája; ő viszi az üzeneteket Romeónak
- lap Boldizsár: Romeo szolgája; ő viszi a hírt Mantovába (V/1)
- jelmagyarázat ellenség: ellenség
- jelmagyarázat család: család
- jelmagyarázat barát: barát
- jelmagyarázat szerelem: szerelem
- jelmagyarázat szolgál: neki szolgál
- kor tévhit: Júlia felnőtt nő.
- kor cáfolat: A dajka szerint: „Még nincs tizennégy.” (I/3)

### Adatok
- kapcsolat 1: Capulet – Montague: ellenség (I/1–V/2)
- kapcsolat 2: Montague – Romeo: család (I/1–V/3)
- kapcsolat 3: Capulet – Júlia: család (I/1–V/3)
- kapcsolat 4: Capuletné – Tybalt: család (I/1–III/1)
- kapcsolat 5: Benvolio – Romeo: barát (I/1–III/1)
- kapcsolat 6: a herceg – Mercutio: család (I/1–III/1)
- kapcsolat 7: a herceg – Páris: család (I/1–V/3)
- kapcsolat 8: a dajka – Júlia: szolgál (I/3–V/3)
- kapcsolat 9: Mercutio – Romeo: barát (I/4–III/1)
- kapcsolat 10: Tybalt – Romeo: ellenség (I/5–III/1)
- kapcsolat 11: Romeo – Júlia: szerelem (I/5–V/3)
- kapcsolat 12: Lőrinc barát – Romeo: barát (II/3–V/3)
- kapcsolat 13: Lőrinc barát – Júlia: barát (II/6–V/3)
- kapcsolat 14: Boldizsár – Romeo: szolgál (V/1–V/3)
- kapcsolat 15: Capulet – Montague: barát (V/3)
<!-- forrás: a Kosztolányi-fordítás szereplőlistája (Személyek) és a színek: Capuletné unokaöccse Tybalt; Mercutio
     és Páris a herceg rokona; Lőrinc és János Ferenc-rendi barátok; Boldizsár Romeo szolgája. Tybalt és Mercutio a
     III/1-ben hal meg, Benvolio utoljára a III/1-ben szerepel. A 15. sor a kibékülés (V/3: „Ó, Montague bátyám, add a
     kezed”); a lecke ezt „barát” vonallal rajzolja. Benvolio: az angol szereplőlista szerint Montague unokaöccse; a MEK
     szereplőlistája „a herceg rokona”-ként írja – a lecke csak annyit mond: Romeo barátja és rokona. -->
- Júlia kora: 13 év
<!-- forrás: I/3 – a dajka: „Még nincs tizennégy.”, „Vasas Szent Péter éjén lesz tizennégy” (Capuletné szerint ez „Két
     hét / És pár nap múlva” lesz); I/2 – Capulet: „Tizennégy év se múlt fölötte el” -->

## 3. Bonyodalom: a bál
A **bonyodalom** indítja el a konfliktust. A **konfliktus** ellentétes akaratok ütközése. A Capulet-bálon Romeo és Júlia egymásba szeret, és csak utána tudják meg, ki a másik. ==Nézd meg az órát:== mennyi idő telik el a bál és a titkos esküvő között?

### Feliratok
- bál cím: A báltól az esküvőig
- óra felirat: # óra
- bál alcím: I/5 – II/6, vasárnap este – hétfő délután
- dajka felirat: A dajka elárulja, ki a fiú:
- Júlia felel felirat: Júlia (I/5):
- konfliktus felirat: konfliktus: szerelem ↔ családi gyűlölet

<!-- idézet: William Shakespeare: Romeo és Júlia (1591–1595 között), I. felvonás 5. szín · szöveg: Kosztolányi Dezső fordítása, MEK 00492 (Interpopulart, 1995; Európa 1989 alapján ellenőrizve); összevetve: Szász Károly fordítása, MEK 04583 („Szerelmem sarja hát egy gyűlölt névnek? / Korán láttam, s ah későn ismerém meg!”) és az angol eredeti (Project Gutenberg 1513: „My only love sprung from my only hate! / Too early seen unknown, and known too late!”) · szerző † 1616 · fordító † 1936 · közkincs -->
### Idézet
- rj dajka: A neve Romeo, egy Montague,
- rj gyűlölet: Ó, gyűlölet, te anyja szerelemnek.
- rj korán: Korán láttam meg s későn ösmerem meg.

## 4. Tetőpont: egy forró hétfő
Húzd a csúszkát a színeken! A **tetőpont** a feszültség csúcsa: a III/1-ben Tybalt megöli Mercutiót, Romeo pedig Tybaltot. A herceg száműzi Romeót. Ez egyben **fordulópont**: innen minden a vég felé fordul. ==Mindez az esküvő napján történik.==

### Feliratok
- ív cím: Feszültség színről színre
- szín csúszka: szín
- most felirat: a szín ideje:
- kattints szín: Kattints a görbére, vagy húzd a csúszkát!

## 5. Monológ és dialógus
A **monológ** egy szereplő hosszabb, magában mondott beszéde. A **dialógus** párbeszéd. Júlia ablaka alatt (II/2) Romeo titokban hallja Júlia monológját. A III/5-ben ==a hajnal a téma==: fülemüle szólt vagy pacsirta? Ha már reggel van, Romeónak mennie kell.

### Feliratok
- monológ cím: monológ
- dialógus cím: dialógus
- monológ hely: II/2 · vasárnap éjjel
- dialógus hely: III/5 · kedd hajnal
- félre felirat: Romeo magában (Júlia nem hallja):
- éj felirat: éjjel szól:
- reggel felirat: reggel szól:
- fülemüle felirat: fülemüle
- pacsirta felirat: pacsirta

<!-- idézet: William Shakespeare: Romeo és Júlia (1591–1595 között), II. felvonás 2. szín · szöveg: Kosztolányi Dezső fordítása, MEK 00492 (Interpopulart, 1995; Európa 1989 alapján ellenőrizve); összevetve: Szász Károly fordítása, MEK 04583 („Oh Romeo! mért vagy te Romeo? / Tagad meg atyádat, és lökd el neved’.”) és az angol eredeti (Project Gutenberg 1513) · szerző † 1616 · fordító † 1936 · közkincs -->
### Idézet
- rj mért: Ó, Romeo, mért vagy te Romeo?
- rj tagadd: Tagadd meg az atyád, neved hajítsd el,
- rj hallgassak: Hallgassak-e vagy szóljak-e neki?

<!-- idézet: William Shakespeare: Romeo és Júlia (1591–1595 között), III. felvonás 5. szín · szöveg: Kosztolányi Dezső fordítása, MEK 00492 (Interpopulart, 1995; Európa 1989 alapján ellenőrizve); összevetve: Szász Károly fordítása, MEK 04583 („Nem a pacsirta volt, ha’ fülmile,” – „Pacsirta volt, a reggel hírnöke,”) és az angol eredeti (Project Gutenberg 1513) · szerző † 1616 · fordító † 1936 · közkincs -->
### Idézet
- rj fülemüle: A fülemüle volt, nem a pacsirta,
- rj pacsirta: Pacsirta volt ez, a reggel heroldja,

## 6. A véletlenek lánca
Tévhit: a tragédiát a gonoszság okozza. Rakd a láncszemeket abba a sorrendbe, ahogy a darabban következnek! A barát terve okos, de ==a sietség és a véletlenek== sorra elrontják.

> értelmezés: A sietség és a véletlen együtt teszi a szerelmet tragédiává.

### Feliratok
- lánc cím: A véletlenek lánca
- láncszem 1: Romeo megöli Tybaltot, száműzik.
- láncszem 2: Capulet csütörtökre ígéri Júliát.
- láncszem 3: Lőrinc barát terve: tetszhalál.
- láncszem 4: Capulet szerdára hozza előre.
- láncszem 5: Romeo csak a gyászhírt kapja meg.
- láncszem 6: A levél nem jutott el: ragály.
- lánc pont: # / # a helyén
- megoldás gomb: Megoldás
- újra gomb: Újrakezdem
- gonosz tévhit: A tragédiát a gonoszság okozza.
- gonosz cáfolat: Sietség és véletlenek láncolata.
- sietés felirat: Capulet még az I/2-ben:
- sietés utána: … a III/4-ben: három nap múlva esküvő.

<!-- idézet: William Shakespeare: Romeo és Júlia (1591–1595 között), I. felvonás 2. szín · szöveg: Kosztolányi Dezső fordítása, MEK 00492 (Interpopulart, 1995; Európa 1989 alapján ellenőrizve); összevetve: Szász Károly fordítása, MEK 04583 („Két nyár díszét hagyjuk hervadni még,”) és az angol eredeti (Project Gutenberg 1513: „Let two more summers wither in their pride”) · szerző † 1616 · fordító † 1936 · közkincs -->
### Idézet
- rj két nyár: Előbb fonnyadjon el két nyár virága,

## 7. Szerda vagy csütörtök?
A **megoldás**: a sírboltnál a két család kibékül, egy borús hajnalon. De melyik hajnalon? A szöveg időjelzései nem egyeznek: ==a kutatók is kétféleképp számolnak.== Kapcsolj a két olvasat között!

> értelmezés: Shakespeare nem naptárt vezetett: a néző a sietséget érzi, nem az órákat számolja.

### Feliratok
- olvasat cím: Melyik hajnalon ér véget?
- A gomb: A: szerda éjjel
- B gomb: B: csütörtök éjjel
- A oszlop: A mellett szól:
- B oszlop: B mellett szól:
- tetszhalál felirat: # (IV/1)
- összesen felirat: vasárnap 9 órától: # óra ≈ # nap
- megoldás felirat: A herceg (V/3):

<!-- idézet: William Shakespeare: Romeo és Júlia (1591–1595 között), IV/1, V/1 és V/3 · szöveg: Kosztolányi Dezső fordítása, MEK 00492 (Interpopulart, 1995; Európa 1989 alapján ellenőrizve); összevetve: Szász Károly fordítása, MEK 04583 (IV/1: „S e látszatában a / Dermedt halálnak két egész napig lészsz” – Szász két napot ír 42 óra helyett; V/1: „S rendelj lovat: ma éjjel utazom.”; V/3: „Két napja már temetve fekszik itt.”, „Bús békülést hoz így e gyászos reggel,”) és az angol eredeti (Project Gutenberg 1513; MIT Shakespeare: „Thou shalt continue two and forty hours”, „Who here hath lain this two days buried”) · szerző † 1616 · fordító † 1936 · közkincs -->
### Idézet
- rj ma éjjel: S fogadj lovat: ma éjjel utazom.
- rj negyvenkét: Fekszel te így negyvenkét óra hosszat,
- rj két napja: […] kit már két napja eltemettünk.
- rj zord: Zord békülést hoz e mogorva reggel,

## 8. Reneszánsz dráma – két fordításban
A reneszánsz drámának két fő fajtája: a **tragédia** hősei elbuknak, a **vígjáték** (például a *Szentivánéji álom*) lakodalommal zárul. Ugyanaz a sor két fordításban másképp szól. A történetből balett, musical és film is készült: ezek az **adaptációk**. Melyik fordítás szól jobban neked, és miért?

### Feliratok
- fordítás cím: Egy sor – három szöveg
- tragédia felirat: tragédia: a hősök elbuknak
- vígjáték felirat: vígjáték: lakodalom a végén
- vígjáték példa: Szentivánéji álom
- tragédia példa: Romeo és Júlia
- eredeti felirat: angol eredeti
- Kosztolányi felirat: Kosztolányi Dezső
- Szász felirat: Szász Károly
- másik sor gomb: Másik sor
- adaptáció felirat: adaptációk (csak címek):
- adaptáció 1: Prokofjev: Romeo és Júlia (balett)
- adaptáció 2: West Side Story (musical)
- adaptáció 3: Zeffirelli: Romeo és Júlia (film, 1968)
- adaptáció 4: Luhrmann: Romeo + Juliet (film, 1996)
- fordítás kérdés: Melyik fordítás szól jobban neked?

<!-- idézet: William Shakespeare: Romeo és Júlia (1591–1595 között), Előhang (Kar), 12. sor · szöveg: Kosztolányi Dezső fordítása, MEK 00492 (Interpopulart, 1995; Európa 1989 alapján ellenőrizve); összevetve: Szász Károly fordításával (MEK 04583) – a két fordítás itt szándékosan eltér, a lecke egymás mellé teszi őket · szerző † 1616 · fordító † 1936 · közkincs -->
### Idézet
- rj kétórás: Ezt mondja el a kétórás darab.

<!-- idézet: William Shakespeare: Romeo és Júlia (1591–1595 között), Prolog és I. felvonás 5. szín · szöveg: Szász Károly fordítása, Shakspere színművei (Ráth Mór, 1886; MEK 04583, az Arcanum „William Shakespeare összes művei” elektronikus kiadásából); összevetve: Kosztolányi Dezső fordítása, MEK 00492 (más fordítás: csak a hely és a jelentés egyezését lehet összevetni) · szerző † 1616 · fordító † 1905 · közkincs -->
### Idézet
- sz kétórás: Szinünk két-órai látványa ma.
- sz korán: Korán láttam, s ah későn ismerém meg!

<!-- idézet: William Shakespeare: Romeo and Juliet (1591–1595 között), Prologue 12. sor és I. felvonás 5. szín · szöveg: Project Gutenberg 1513; összevetve: The Complete Works of William Shakespeare (MIT, shakespeare.mit.edu) – betűre azonos, csak az aposztróf egyenes („hours'”) · szerző † 1616 · közkincs -->
### Idézet
- en kétórás: Is now the two hours’ traffic of our stage;
- en korán: Too early seen unknown, and known too late!

## 9. Néhány nap, öt felvonás, egy lánc
A szerkezet: alapszituáció, bonyodalom, tetőpont, késleltetés, megoldás. Az idő **sűrített**: a négy-öt nap a színpadon {játékidő}. ==A cselekményt a véletlenek lánca hajtja.== Te hol törnéd el a láncot?

### Feliratok
- összegzés cím: Néhány nap, öt felvonás, egy lánc
- tipped felirat: A te tipped:
- nincs tipp felirat: Még nem tippeltél (1. lépés).
- dráma válasza: a dráma szerint: 4–5 nap
- sűrítés felirat: #–# nap történetidő → # a színpadon

<!-- Vitatott / bizonytalan pontok:
  - Szövegforrás: a magyar idézetek Kosztolányi Dezső fordításából (MEK 00492: Interpopulart, Szentendre, 1995; a MEK
    az Európa Könyvkiadó 1989-es kiadásával ellenőrizte) valók, betűhűen. Második, független Kosztolányi-kiadást nem
    sikerült elérni; minden idézett helyet összevetettünk Szász Károly fordításával (MEK 04583, Ráth Mór, 1886 – az
    Arcanum kiadásából) és az angol eredetivel (Project Gutenberg 1513; MIT Shakespeare). A felvonás- és színszámozás
    mindhárom szövegben azonos. Szász Károlynál a nevek: Julia, Paris, Tybált; Kosztolányinál: Júlia, Páris, Tybalt –
    a lecke Kosztolányi alakjait használja.
  - Fordítási eltérések, amelyek az időszámítást érintik: (1) a II/4-ben az angol „prick of noon” (dél) Kosztolányinál
    „pont éjfélre áll” (tréfa) – a lecke a II/5 „kilenctől délig” sorára támaszkodik; (2) a IV/1 „two and forty hours”
    Kosztolányinál „negyvenkét óra”, Szásznál „két egész nap”.
  - A napok: csak a III/4 nevezi meg a mai napot („Hétfő.”). A vasárnap ebből visszaszámolva következik (a II/2 és a II/3
    között egy éjszaka telik el). Az órák nagy része becslés (a „forrás” megjegyzés jelzi), a napok nem.
  - Az V. felvonás napja vitatott (A: szerda éjjel / csütörtök hajnal; B: csütörtök éjjel / péntek hajnal). A lecke
    mindkettőt mutatja, egyiket sem nevezi helyesnek. Az A olvasatban Júlia kb. egy nap múlva ébred, nem 42 óra múlva;
    a B olvasatban a 42 óra csütörtök délután letelik, az ébredés mégis éjjel van. A Wikipédia (en) „négy–hat napot”
    ír; a Shakespeare Navigators (shakespeare-navigators.ewu.edu/romeo/Chron.html) négy napot, csütörtök hajnalig;
    G. T. Tanselle: Time in Romeo and Juliet, Shakespeare Quarterly 15.4 (1964) – a cikket nem láttuk.
  - A szerkezeti szakaszok határa (alapszituáció I/1–I/4, bonyodalom I/5–II/6, tetőpont III/1, késleltetés III/2–IV/5,
    megoldás V/1–V/3) tankönyvi hagyomány, nem a dráma adata; más tankönyv a „kibontakozás” szakaszt külön veszi, vagy
    a fordulópontot máshová teszi. A tetőpont = fordulópont (III/1) a lecke választása.
  - Értelmezésként jelölve: a feszültséggörbe (bélyeg: „egy lehetséges olvasat”), „A sietség és a véletlen együtt teszi
    a szerelmet tragédiává” (6.), „Shakespeare nem naptárt vezetett…” (7.), a nyitott kérdések (8., 9.).
  - Júlia életkora: tény a szövegből (I/2, I/3), a lecke minősítés nélkül mondja ki. A halál a vásznon csak szöveg
    (szín-összefoglaló), ábrázolás nélkül; a szer és a fegyver nem jelenik meg.
  - Brooke verse (1562) és a „kilenc hónap”: en.wikipedia (részben: másodlagos forrás). A keletkezés (1591–1595 között)
    és az első kiadás (1597): en.wikipedia.
  - Adaptációk: csak cím, kép és idézet nélkül. A Zeffirelli- (1968) és a Luhrmann-film (1996) éve en.wikipedia; a
    balett és a musical éve nincs kiírva.
  - A „szín N” sorok rövid tartalmi összefoglalók (a lecke saját szövege), nem idézetek.
-->

<!-- Szakmai ellenőrzés: dramaturg vagy magyartanár (ajánlott, nem kötelező), dátum: –, ajánlás verziója: – (még nincs
     lektorálva: a színek napokra osztása és a becsült órák, az V. felvonás két olvasata, a szerkezeti szakaszhatárok,
     a véletlenlánc sorrendje, a két fordítás összevetése) -->
