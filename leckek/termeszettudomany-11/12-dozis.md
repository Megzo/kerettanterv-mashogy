# Mitől méreg a méreg? – dózis, LD50, veszélyességi kategóriák
tantárgy: Természettudomány · évfolyam: 11. · témakör: 6. Környezet és egészség · programok: Kémia 2., Kémia 3.

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/termeszettudomany-11/12-dozis.md

  A lecke nem ír ki emberre vonatkozó adagot: minden LD50-érték állatkísérleti (patkány, szájon
  át), és a vásznon is így szerepel. Az „A” anyag és a hozzá tartozó görbék kitaláltak, „kitalált
  adat” és „modell” bélyeggel. Az 1. lépés tippje a 6. lépésben oldódik fel.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: mérés
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp! Nézzük meg, miért!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- modell bélyeg: modell
- kitalált bélyeg: kitalált adat
- dózis tengely: dózis (mg/ttkg, logaritmikus)
- hatás tengely: a reagáló egyedek aránya (%)
- A anyag felirat: „A” anyag (kitalált)
- LD50 jel: LD50
- patkány felirat: patkány, szájon át
- forrás CLP: Forrás: 1272/2008/EK (CLP) rendelet, I. melléklet, 3.1.1. táblázat
- H300 mondat: H300 – Lenyelve halálos.
- H301 mondat: H301 – Lenyelve mérgező.
- H302 mondat: H302 – Lenyelve ártalmas.
- H372 mondat: H372 – Ismétlődő vagy hosszabb expozíció esetén károsítja a szerveket.

### Adatok
<!-- forrás (az alábbiakra): Az Európai Parlament és a Tanács 1272/2008/EK rendelete (CLP), I. melléklet,
     3.1.1. táblázat (akut toxicitás, szájon át, ATE mg/ttkg), 2008; https://eur-lex.europa.eu/eli/reg/2008/1272/oj
     – az egységes szerkezetű angol szöveg a legislation.gov.uk és a reachonline.eu másolatában megnézve,
     lekérdezve: 2026-12-16. A CLP-ben négy kategória van, az 5. (GHS) kategóriát az EU nem vette át. -->
- 1. kategória határa: 5 mg/ttkg
- 2. kategória határa: 50 mg/ttkg
- 3. kategória határa: 300 mg/ttkg
- 4. kategória határa: 2000 mg/ttkg

## 1. Melyik a mérgezőbb?
Egy anyag mérgezőségét számmal is megadják: ez az **LD50**, egy állatkísérletben mért, testtömegre vetített adag. Az egyik üvegen {kis LD50}, a másikon {nagy LD50} áll.

==Melyik a mérgezőbb anyag?== A megoldás a 6. lépésben derül ki.

> megjegyzés: Szavaztassátok meg az osztályt, mielőtt megnyomod a gombot.

### Feliratok
- tipp kérdés: Két anyag LD50-je. Melyik a mérgezőbb?
- kis tipp: az # mg/ttkg-os
- nagy tipp: az # mg/ttkg-os
- bal üveg: „A” anyag
- jobb üveg: „B” anyag
- bal érték: LD50 = # mg/ttkg
- jobb érték: LD50 = # mg/ttkg
- kérdőjel: ?

### Adatok
- kis LD50: 5 mg/ttkg <!-- forrás: 1272/2008/EK (CLP) rendelet, I. melléklet, 3.1.1. táblázat: az 1. kategória
     felső határa szájon át 5 mg/ttkg; https://eur-lex.europa.eu/eli/reg/2008/1272/oj, lekérdezve: 2026-12-16 -->
- nagy LD50: 5000 mg/ttkg <!-- forrás: OECD, Guidance Document on Acute Oral Toxicity Testing (Series on Testing
     and Assessment No. 24, ENV/JM/MONO(2001)4), 2001, 10–11. bekezdés: a 420. és a 423. vizsgálati irányelv rögzített
     adagjai 5, 50, 300 és 2000 mg/ttkg, külön indoklással 5000 mg/ttkg is adható;
     https://ntp.niehs.nih.gov/sites/default/files/iccvam/suppdocs/feddocs/oecd/oecd-gd24.pdf, lekérdezve: 2026-12-16 -->

## 2. „A dózis teszi a mérget”
**Paracelsus** orvos {Paracelsus éve} körül írta le: nincs olyan anyag, amely önmagában méreg vagy ártalmatlan. Minden a **dózison** múlik – ugyanaz az anyag kis adagban hatástalan, nagyban ártalmas.

> megjegyzés: A mondat a harmadik védekezésében áll, nyomtatásban csak a halála után, {Paracelsus nyomtatása} évében jelent meg.

### Feliratok
- paracelsus eredeti: „Was ist das nit gifft ist? alle ding sind gift und nichts ohn gifft. Allein die dosis macht das ein ding kein gifft ist.”
- paracelsus fordítás: „Mi az, ami nem méreg? Minden dolog méreg, és semmi sincs méreg nélkül; egyedül az adag teszi, hogy valami ne legyen méreg.”
- paracelsus forrás: Paracelsus: Hét védekezés, harmadik védekezés (# körül; nyomtatva #) · saját fordítás
- kevés felirat: kevés
- sok felirat: sok
- nagyon sok felirat: nagyon sok
- nincs hatás felirat: nincs mérhető hatás
- hatás felirat: hatás jelentkezik
- ártalom felirat: ártalmas hatás
- ugyanaz az anyag: ugyanaz az anyag, háromféle adagban

### Adatok
- Paracelsus éve: 1538 <!-- forrás: Jeffrey Aronson: „Nothing is not a poison”, BMJ Opinion, 2019-08-09
     (a harmadik védekezés szövege óangol helyesírással, a keletkezés 1538, a kölni nyomtatás 1564);
     https://blogs.bmj.com/bmj/2019/08/09/jeffrey-aronson-when-i-use-a-word-nothing-is-not-a-poison/,
     lekérdezve: 2026-12-16. Paracelsus † 1541 – a szöveg közkincs; a fordítás saját. -->
- Paracelsus nyomtatása: 1564 <!-- forrás: ugyanaz a BMJ Opinion-cikk (2019-08-09): a Hét védekezés 1538-ban
     keletkezett, nyomtatásban 1564-ben, Kölnben jelent meg; lekérdezve: 2026-12-16 -->

## 3. A dózis–hatás görbe
Mérjük meg sok egyeden, mekkora adagnál jelenik meg a hatás! Az eredmény egy **S alakú görbe**: egy darabig szinte semmi, aztán meredeken emelkedik.

A vízszintes tengely ==logaritmikus==, mert a dózisok nagyságrendekben térnek el. Húzd a csúszkát!

> megjegyzés: Itt egy kitalált „A” anyag modellgörbéje látszik.

### Feliratok
- dózis csúszka: Beadott dózis
- reagált felirat: reagált: # %
- küszöb alatt felirat: a küszöb alatt szinte semmi
- meredek felirat: itt a legmeredekebb
- telítés felirat: szinte mindenki reagál
- dózis jel: dózis: # mg/ttkg

### Adatok
<!-- forrás (az alábbiakra): kitalált („A”) anyag, nem mérés; a görbe log-logisztikus modell
     (lásd a fájl végi megjegyzést) – a vásznon „kitalált adat” és „modell” bélyeggel. -->
- A anyag LD50: 40 mg/ttkg
- A anyag meredeksége: 2,5
- egyedek száma: 100

## 4. Száz egyed, száz küszöb
Nincs egyetlen közös küszöb: ==minden egyed másnál reagál==. Az **LD50** az a dózis, amelynél a vizsgált állatok fele elpusztul – vagyis a görbe közepe.

Nem „a halálos adag”, és nem emberre vonatkozik: függ a fajtól, a beadási módtól és a vizsgálat hosszától.

> megjegyzés: A pöttyök kitalált egyedek, nem emberek.

### Feliratok
- pöttyök cím: 100 kitalált egyed, eltérő érzékenységgel
- reagált pötty: reagált
- nem reagált pötty: nem reagált
- fele felirat: a fele: # egyed
- LD50 felirat: LD50 = # mg/ttkg
- számláló felirat: # / # egyed reagált

## 5. Akut vagy krónikus?
Az **akut mérgezés** egyetlen nagy adagtól alakul ki, a **krónikus** sok kicsi, ismételt adagtól – akár évek alatt.

A két görbe nem ugyanaz: a krónikus hatás ==jóval kisebb napi adagnál== kezdődik. A címkén is külön mondat jelzi. Kapcsolj a gombbal!

> megjegyzés: Mindkét görbe modell, kitalált anyaggal.

### Feliratok
- akut gomb: akut: egyszeri adag
- krónikus gomb: krónikus: napi adag
- akut cím: Egyetlen nagy adag
- krónikus cím: Napi adag, 90 napon át
- akut görbe: akut hatás
- krónikus görbe: krónikus hatás
- napi tengely: napi dózis (mg/ttkg, logaritmikus)
- címke cím: Két külön figyelmeztető mondat

### Adatok
- A anyag krónikus küszöbe: 1,5 mg/ttkg <!-- forrás: kitalált adat a modellhez (nem mérés); a krónikus görbe
     ugyanazzal a log-logisztikus alakkal, kisebb középértékkel – „kitalált adat” és „modell” bélyeggel. -->
<!-- A H-mondatok hivatalos magyar szövegének forrása: 1272/2008/EK (CLP) rendelet, III. melléklet; a H300/H301/H302
     és a H372 magyar alakja az Európai Bizottság SAMANCTA adatbázisában megnézve (H372-nél a hivatalos szöveg
     szögletes zárójeles helykitöltőket tartalmaz az expozíciós útra és a szervekre):
     https://ec.europa.eu/taxation_customs/dds2/SAMANCTA/HU/Safety/HP_HU.htm, lekérdezve: 2026-12-16 -->

## 6. A számból kategória lesz
A hatóság a mért számot sávokba osztja. Az uniós **CLP-rendelet** szerint szájon át négy kategória van; az első a legszigorúbb, {1. kategória határa}-ig.

Minél ==kisebb== a szám, annál mérgezőbb az anyag – ezért volt az {kis LD50}-os a veszélyesebb. Kattints egy sávra!

### Feliratok
- kategória cím: Akut toxicitás, szájon át – CLP-kategóriák
- kat1 felirat: 1. kategória
- kat2 felirat: 2. kategória
- kat3 felirat: 3. kategória
- kat4 felirat: 4. kategória
- fölötte felirat: nincs kategória
- kat1 határ: legfeljebb 5
- kat2 határ: 5–50
- kat3 határ: 50–300
- kat4 határ: 300–2000
- fölötte határ: több mint 2000
- veszély szó: VESZÉLY
- figyelem szó: FIGYELEM
- nincs jelzőszó: nincs akut toxicitási jelölés
- fölötte magyarázat: A GHS ajánl egy 5. sávot is (2000–5000 mg/ttkg); az EU nem vette át.
- ATE felirat: ATE = a becsült akut toxicitás; ha van mérés, az LD50
- kattints felirat: Kattints egy sávra!
- kis jelölő: # mg/ttkg
- nagy jelölő: # mg/ttkg

## 7. Tévhit: ami természetes, az ártalmatlan
A besorolás szempontjai között az **eredet** nem szerepel, csak a szám. Mind a három anyag természetes, mégis nagyságrendnyi a különbség: a konyhasó LD50-je a koffeinének ==kb. tizenhatszorosa==, a C-vitaminé a konyhasóénak is a négyszerese.

> megjegyzés: A „méregtelenítő kúrák” hatását klinikai bizonyíték nem támasztja alá; a szervezetben a máj és a vese végzi ezt a munkát.

### Feliratok
- tévhit mondat: „Ami természetes, az nem lehet mérgező.”
- tévhit cáfolat: Mind a három természetes – mégis nagyságrendnyi a különbség.
- arány felirat: a konyhasóé kb. #-szorosa a koffeinének
- koffein felirat: koffein
- konyhasó felirat: konyhasó
- C-vitamin felirat: C-vitamin (aszkorbinsav)
- koffein érték: # mg/ttkg
- konyhasó érték: # mg/ttkg
- C-vitamin érték: # mg/ttkg
- eredet felirat: természetes eredetű anyagok
- forrás LD50: Forrás: US NLM HSDB (PubChem)

### Adatok
- koffein LD50: 192 mg/ttkg <!-- forrás: Hazardous Substances Data Bank (HSDB) 36, „CAFFEINE”, nem humán
     toxicitási értékek: LD50 Rat oral 192 mg/kg; a PubChem gyűjteményében megnézve
     (https://pubchem.ncbi.nlm.nih.gov/source/hsdb/36), lekérdezve: 2026-12-16 -->
- konyhasó LD50: 3000 mg/ttkg <!-- forrás: Hazardous Substances Data Bank (HSDB) 6368, „SODIUM CHLORIDE”:
     LD50 Rat oral 3000 mg/kg; https://pubchem.ncbi.nlm.nih.gov/source/hsdb/6368, lekérdezve: 2026-12-16 -->
- C-vitamin LD50: 11 900 mg/ttkg <!-- forrás: Hazardous Substances Data Bank (HSDB) 818, „ASCORBIC ACID”:
     LD50 Rat oral 11,900 mg/kg; https://pubchem.ncbi.nlm.nih.gov/source/hsdb/818, lekérdezve: 2026-12-16 -->

## 8. Honnan tudjuk?
A medián halálos dózis fogalmát **Trevan** vezette be {Trevan éve}-ben. A mai vizsgálat néhány rögzített adaggal dolgozik, lépésenként {állat lépésenként} állattal: az eredmény ==tartomány, nem pontos szám==.

A régi próbához legalább {régi próba állatszáma} állat kellett.

> megjegyzés: A háztartási vegyszer maradjon az eredeti, címkés csomagolásában, gyerekektől elzárva; baj esetén hívd a 112-t.

### Feliratok
- honnan cím: Honnan tudjuk?
- trevan kártya: Trevan a szórást vizsgálva vezette be a medián halálos dózist (#).
- oecd kártya: A mai vizsgálat rögzített adagokkal dolgozik: # mg/ttkg.
- allat kártya: Lépésenként # állat, átlagosan # egy vizsgálatban (régen legalább #).
- tartomány kártya: Az eredmény egy sáv, nem pontos szám: a besorolás a sávból következik.
- biztonság kártya: Olvasd el a címkét · eredeti csomagolás · gyerekektől elzárva · 112
- bizonytalan felirat: a mért LD50 fajtól, kortól, beadási módtól is függ

### Adatok
- Trevan éve: 1927 <!-- forrás: J. W. Trevan: The error of determination of toxicity. Proceedings of the Royal
     Society of London B, 101(712), 483–514, 1927, doi:10.1098/rspb.1927.0030 – a cikk adatai a Crossref
     nyilvántartásából (https://api.crossref.org/works/10.1098/rspb.1927.0030); a cikk szövegét nem láttuk,
     a „medián halálos dózis” bevezetését másodlagos összefoglalók alapján írjuk. Lekérdezve: 2026-12-16 -->
- OECD rögzített adagok: 5; 50; 300; 2000 mg/ttkg
<!-- forrás (az alábbiakra): OECD, Guidance Document on Acute Oral Toxicity Testing (No. 24, ENV/JM/MONO(2001)4),
     2001: 10–11. bekezdés (rögzített adagok), 13. bekezdés (a 401. irányelv legalább 20 állata), 15. bekezdés
     (423.: lépésenként 3 állat, átlagosan 7), 19. bekezdés (a 420. és 423. tartománybecslést ad);
     https://ntp.niehs.nih.gov/sites/default/files/iccvam/suppdocs/feddocs/oecd/oecd-gd24.pdf, lekérdezve: 2026-12-16 -->
- állat lépésenként: 3
- átlagos állatszám: 7
- régi próba állatszáma: 20

## 9. Összefoglalás
- A „méreg” nem anyagfajta, hanem ==dózis kérdése==.
- Az **LD50** populációs, állatkísérleti szám – nem emberi adag.
- Az akut és a krónikus hatásnak más a görbéje.
- A veszélyességi kategória a számból jön, nem az eredetből.

> megjegyzés: Vitassátok meg: miért félrevezető a „vegyszermentes” felirat egy terméken?

### Feliratok
- összefoglaló cím: Egy anyag, egy görbe, egy sáv
- összefoglaló görbe: dózis–hatás görbe
- összefoglaló pöttyök: a populáció válasza
- összefoglaló sáv: CLP-kategóriák


<!--
  Vitatott / bizonytalan pontok (a tanári és a szakmai review-hoz):
  - A GHS 5. kategóriája (2000–5000 mg/ttkg): a 6. lépés kártyája kimondja, hogy a GHS ajánl ilyen sávot, az EU
    viszont nem vette át. Az EU négy kategóriája elsődleges forrásból ellenőrzött (CLP I. melléklet, 3.1.1. tábla).
    A GHS-sáv forrása az ENSZ GHS szövegének az ILO szerverén elérhető másolata (ghsc05.pdf, 1. táblázat és „e”
    jegyzet: orális 5/50/300/2000/5000, a 2000–5000 sáv az 5. kategória) – a kiadás (GHS-revízió) száma ebből a
    másolatból NEM azonosítható, ezért a mondat „a GHS ajánl” alakban, évszám nélkül szerepel. A terv ezt a tényt
    *(ellenőrizendő)*-ként jelölte; lektor nézze meg, hogy az aktuális GHS-revízió szerint is így van-e.
  - Trevan (1927): a cikk bibliográfiai adatai ellenőrzöttek (Crossref, doi:10.1098/rspb.1927.0030), a cikk teljes
    szövegét nem olvastuk (a kiadó oldala nem volt elérhető). Az, hogy a „medián halálos dózis” fogalmát ő vezette
    be, másodlagos forrásokon (áttekintő cikkek, lexikonok) alapul – a kártya ezért csak annyit mond, hogy a szórás
    vizsgálata közben vezette be.
  - A Paracelsus-idézet a harmadik védekezésből való, korabeli német helyesírással. A kiírt
    szöveget egy másodlagos forrás (BMJ Opinion, 2019) betűhű átírásából vettük, nem az 1564-es kölni nyomtatvány
    hasonmásából; az átírásban a „gift”/„gifft” alak nem egységes, így hagytuk. A modernizált német kiadások
    (pl. Peukert, Darmstadt 1965) más szóalakokat használnak – azok szövege nem közkincs, ezért nem idézzük.
    A BMJ-cikk külön felhívja a figyelmet arra, hogy az „alle ding” önmagában idézve kétértelmű: lehet, hogy
    Paracelsus a saját gyógyszereire gondolt. A lecke ezért a kérdő mondattal együtt idézi.
  - A koffein, a konyhasó és a C-vitamin LD50-je egyetlen másodlagos adatbázisból (HSDB, a PubChem gyűjteményében)
    való, patkányra, szájon át. Az irodalomban ezek az értékek vizsgálatonként szórnak (a koffeinnél 100–400 mg/ttkg
    nagyságrendben is közölnek adatokat); a lecke ezért a vásznon a „patkány, szájon át” megszorítást és a forrást is
    kiírja, és a 8. lépés kimondja, hogy a szám fajtól és beadási módtól függ. Lektor nézze meg, hogy a három érték
    a jelenlegi szakmai konszenzus szerint is így idézhető-e.
  - A koffein és a konyhasó sávba sorolása (3. kategória, illetve a 2000 mg/ttkg fölötti tartomány) a lecke saját
    besorolása a CLP 3.1.1. táblázatának határai alapján, az LD50-ből. A valódi, jogi osztályba sorolás az ATE-n és
    további adatokon múlik, és a gyártói bejelentések eltérhetnek – a lecke ezért „a számból adódó sáv” értelemben
    használja, jogi besorolást nem állít.
  - Méregtelenítés (7. lépés megjegyzése): Klein A. V., Kiat H.: Detox diets for toxin elimination and weight
    management: a critical review of the evidence. Journal of Human Nutrition and Dietetics 28(6), 675–686, 2015,
    doi:10.1111/jhn.12286 – az absztrakt szerint „very little clinical evidence” támasztja alá ezeket az étrendeket,
    és emberen nem végeztek randomizált, kontrollált vizsgálatot. Csak az absztraktot láttuk (PubMed, PMID 25522674,
    lekérdezve: 2026-12-16); a megfogalmazás saját összefoglaló, nem idézet. Lektor nézze meg a mondatot.

  Modell-egyszerűsítések és források:
  - Dózis–hatás modell (3., 4., 5., 9. lépés): log-logisztikus görbe, p(d) = 1 / (1 + (LD50 / d)^m), ahol m a
    meredekség (az „A” anyagnál 2,5 – kitalált). Ez a probit/logit modellek szokásos egyszerűsítése: a valódi
    kísérletben a görbét néhány adagpontra illesztik, konfidencia-intervallummal, és a meredekség anyagonként más.
    A lecke nem mutat konfidencia-sávot, és a hatás „igen/nem” típusú – a valóságban a hatás foka is változik.
  - A 100 egyed küszöbei a görbe kvantilisei (th_i = LD50 · (p_i/(1 − p_i))^(1/m), p_i = (i + 0,5)/100), seedelt
    sorrendben a rácson (MatRand, seed 1212). Így a reagáló pöttyök száma minden dózisnál pontosan a görbe értéke
    (az L.checks ezt ellenőrzi is: LD50-nél 50 egyed).
  - A krónikus görbe ugyanilyen alakú, kisebb középértékkel (1,5 mg/ttkg naponta, 90 napon át – kitalált). A
    valóságban a krónikus hatás végpontja is más (szervkárosodás, nem pusztulás), ezért a két görbe nem ugyanazt
    a tengelyt méri: a panel és a „modell” bélyeg ezt kimondja.
  - Az LD50 fogalma, a vizsgálati módszer és az állatszámok: OECD GD 24 (2001). A lecke nem mutat állatkísérletet,
    nem rajzol állatot, és nem ír le vizsgálati eljárást; a pöttyök semleges körök.
  - Emberre vonatkozó adag, halálos adag, előállítás, beszerzés, vegyi fegyver, gomba- vagy növényhatározás
    nincs a leckében. A biztonsági sor (8. lépés) általános, nem egyéni egészségügyi tanács; vészhelyzetre a 112
    szerepel. A toxikológiai tájékoztató szolgálat telefonszámát a lecke szándékosan nem írja ki (csak ellenőrzött,
    lektorált sorral kerülhetne be).

  > tervjavítás: a brief kulcsvizuálja három kitalált anyag („A”, „B”, „C”) görbéjét kéri egymás mellé; a leckében
    egyetlen kitalált anyag („A”) görbéje van, mellette a 100 pötty. Három szigmoid egy log-tengelyen 22 px-es
    feliratokkal kivetítőn olvashatatlan, és a lépés üzenete (egy anyag → egy görbe → egy sáv) egy görbével élesebb;
    a második anyag („B”, 5000 mg/ttkg) az 1. lépés tippjében és a 6. lépés jelölőjén szerepel.
  > tervjavítás: a brief 7. lépése „természetes és mesterséges anyagok kategóriái”-t kér kártyákon. A leckében három
    természetes anyag (koffein, konyhasó, C-vitamin) valódi, forrásolt LD50-je ül a log-tengelyen: a tévhitet az
    cáfolja, hogy már a természetes anyagok is nagyságrendekkel szórnak, és ehhez nem kell újabb (mesterséges)
    anyagokra forrást keresni. Növény- és gombamérgek neve szándékosan nem szerepel (24. fejezet).
  > tervjavítás: a brief 8. lépése „Mit tegyél?” (címke, csomagolás, 112). A lecke 8. lépése „Honnan tudjuk?” –
    a mérés módszere és korlátai (Trevan 1927, OECD rögzített adagok, fajfüggés) –, a biztonsági sor ezen belül,
    egy kiemelt mondatban. Indok: a módszertani korlát nélkül az LD50 varázsszámnak tűnik, a három soros biztonsági
    tanács viszont nem tölt ki egy lépést.
  > tervjavítás: a brief a Paracelsus-idézethez a zeno.org modernizált szövegét adja. A zeno.org nem volt elérhető,
    a modernizált kiadások szövege pedig nem közkincs (Peuckert, 1965), ezért a vásznon a korabeli helyesírású
    mondat áll egy betűhű átírásból, saját fordítással. A nyomtatás éve (1564) külön adat lett.
  > tervjavítás: a brief a valódi LD50-eket „csak ECHA vagy hasonló hivatalos adatlapról” kéri; a három érték végül
    a US NLM HSDB-ből (a PubChem gyűjteményében) való, mert az ECHA-adatlapok nem adtak egységesen hivatkozható,
    patkány–orális LD50-et. A faj és a beadási mód a vásznon ki van írva.
  > tervjavítás: a brief a GHS 5. kategóriáját *(ellenőrizendő)*-nek jelölte; forrás lett hozzá (az ENSZ GHS
    szövegének ILO-n elérhető másolata), ezért a 6. lépés kártyáján szerepel – a GHS-revízió száma nélkül.

  kitalált példa: az „A” anyag és minden hozzá tartozó szám (LD50, meredekség, krónikus küszöb, a 100 egyed).
-->

<!-- Szakmai ellenőrzés: toxikológus, dátum: –, ajánlás verziója: – (még nincs lektorálva: a dózis–hatás modell és a
     log-logisztikus görbe didaktikai pontossága, az LD50 értelmezése és a „nem a halálos adag” megfogalmazás, a
     CLP-kategóriák és a H-mondatok hozzárendelése, a GHS 5. kategóriájáról szóló mondat, a három valódi LD50-érték
     idézhetősége és a koffein–konyhasó összevetés, az akut ↔ krónikus összehasonlítás korlátai, a méregtelenítésről
     szóló megjegyzés, a 8. lépés biztonsági sora) -->
