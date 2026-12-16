# Miért lett a mérési adatból dátum? – adatimportálás, tagolás, típusfelismerés, számformátum
tantárgy: Digitális kultúra · évfolyam: 11. · témakör: 6. Táblázatkezelés

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-11/10-csv-import.md

  A „csv 01” … „csv 07” sorok a kitalált mérőállomás CSV-fájljának sorai, SZÓ SZERINT (vessző a tagolójel, pont a
  tizedesjel, idézőjel a vesszőt tartalmazó mező körül) – ezért a build tizedespont-figyelmeztetése itt szándékos.
  Minden táblázat, oszlopszám, típus és átlag a lecke importáló modelljének (DigCsv) és táblázatmodelljének (DigSheet)
  számolása ezekből a sorokból; kézzel beírt eredmény nincs. Ha egy sort átírsz, a vászon is változik, és az
  önellenőrzés szól, ha a sor nem 4 mezős.
  A „Tippelj!” lépésekben (1., 4.) a panel első bekezdése a kérdés; a második elmosódva látszik, és csak a tipp után
  válik olvashatóvá.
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
- kitalált bélyeg: kitalált adat
- fájl felirat: nyers szöveg: meres.csv
- csv 01: azonosito,hely,homerseklet,szel
- csv 02: 007,"Kert, észak",3.5,12
- csv 03: 007,"Kert, észak",4.25,9
- csv 04: 012,Tető,12.5,23
- csv 05: 012,Tető,18,17
- csv 06: 031,"Udvar, fa alatt",21.4,5
- csv 07: 031,"Udvar, fa alatt",9.75,8
- típus általános: általános
- típus szöveg: szöveg
- típus szám: szám
- típus dátum: dátum
- átlag felirat: átlag
- átlag képlet: =ÁTLAG(C2:C#)
- zéróosztó hiba: #ZÉRÓOSZTÓ!
- ablak cím: importálás – beállítások
- tagolójel felirat: tagolójel
- idézőjel felirat: idézőjel
- tizedesjel felirat: tizedesjel
- oszloptípus felirat: oszloptípus
- pontosvessző chip: ; pontosvessző
- vessző chip: , vessző
- szóköz chip: szóköz
- tizedesvessző chip: , vessző
- tizedespont chip: . pont
- idézőjel be felirat: figyeli
- idézőjel ki felirat: nem figyeli
- oszlopszám felirat: # oszlop · # sor
- mezőszám felirat: # mező (a fejlécben #)
- nyers felirat: nyers: „#”
- érték felirat: a cellában: #
- szabály szám: illik a számmintára (tizedesjel: #)
- szabály dátum: illik a dátummintára: hónap.nap
- szabály szöveg: egyik minta sem illik → szöveg
- szabály kényszer: az oszlop típusa: szöveg
- szabály nem illik: nem illik az oszlop típusához → szöveg
- vezető nulla felirat: a vezető nullák elvesztek
- kattints cella felirat: Kattints egy cellára!

## 1. Tippelj! Hány oszlop lesz?
Egy kitalált mérőállomás **CSV-fájlt** ad: minden mérés egy sor, a mezőket vessző választja el, a tizedesjel pont. A lecke importálója magyar beállítással pontosvesszőt vár tagolójelnek. Hány oszlopot csinál ebből?

==Egyet.== Pontosvessző nincs a fájlban, ezért minden sor egyetlen cellába kerül – és hibaüzenet sincs.

### Feliratok
- tipp kérdés: Hány oszlopot csinál ebből az importáló?
- tipp kérdés 2: Beállítás: tagolójel pontosvessző, tizedesjel vessző
- négy tipp: # oszlopot
- egy tipp: # oszlopot
- öt tipp: # oszlopot
- beállítás sor: tagolójel: # · tizedesjel: #
- eredmény helye felirat: az importálás eredménye
- eredmény 1 felirat: # oszlop – minden sor egy cellában
- nincs hiba felirat: hibaüzenet: nincs

## 2. A CSV csak szöveg
A **CSV** (vesszővel tagolt értékek) sima szövegfájl: betűk egymás után. Csak két jelnek van szerepe: a **sorvég** új sort kezd, a **tagolójel** új mezőt. ==Típus, formátum, oszlopszélesség nincs a fájlban.== Az **adatimportálás** az a lépés, amely ebből táblázatot épít. Húzd a csúszkát, és kövesd az olvasót!

### Feliratok
- olvasó csúszka: olvasó helye
- olvasó felirat: olvasó: #. sor, #. mező
- kész felirat: kész: # sor, soronként # mező
- idézőjelen belül felirat: idézőjelen belül
- jel tagoló: tagolójel → új mező
- jel sorvég: sorvég → új sor
- jel idézőjel: idézőjel → a mező széle
- nincs benne cím: Ami nincs a fájlban:
- nincs típus: típus
- nincs formátum: formátum
- nincs szélesség: oszlopszélesség

## 3. Rossz tagolójel: csendes hiba
Az importáló nem nézi, értelmes-e az eredmény: azt a jelet keresi, amelyet beállítottál. Pontosvesszővel egy oszlop lesz, szóközzel a helynév is szétesik. ==A tagolójelet a fájlt író eszköz választotta== – az importnál ehhez kell igazodni. Próbáld ki mindhármat!

> megjegyzés: A te programodban a nevek és a jelek kicsit eltérhetnek.

### Feliratok
- tagolójel pontosvessző gomb: Tagolójel: pontosvessző
- tagolójel vessző gomb: Tagolójel: vessző
- tagolójel szóköz gomb: Tagolójel: szóköz
- egy oszlop magyarázat: a tagolójel nem fordul elő
- szétesett magyarázat: a szóköz a helyneveket is vágja
- jó tagolás magyarázat: annyi mező, ahány a fejlécben

## 4. Tévhit: ugyanaz az adat?
Ugyanez a fájl, vesszővel tagolva, a tizedesjel maradt vessző. Mi lesz a „`"3.5"`” mezőből?

Az **általános** oszlopban az importáló mintát illeszt: **szám**, dátum, **logikai** (IGAZ/HAMIS), különben **szöveg**. ==A „`"3.5"`” itt nem szám, de illik a dátummintára: március 5.== A 007-ből 7 lesz. Hibaüzenet nincs, az átlag mégis képtelen.

### Feliratok
- tipp kérdés 4: Mi lesz a „#” mezőből az importálás után?
- tipp kérdés 4 2: tizedesjel: vessző · oszloptípus: általános
- szám tipp: # (szám)
- szöveg tipp: „#” (szöveg)
- dátum tipp: # (dátum)
- tévhit kérdés: Amit megnyitok, az ugyanaz az adat?
- tévhit válasz: Nem: az importáló találgat
- csendes felirat: hibaüzenet nincs – az átlag mégis képtelen

### Adatok
- import éve: 2026
<!-- forrás: modell – a lecke importálója a csak hónapot és napot tartalmazó dátumhoz ezt az évet írja (a valódi programok jellemzően az aktuális évet; ez a lecke modelljének döntése, nem mért adat) -->

## 5. Valódi eset: génnevekből dátumok
Ez nem kitalált gond. Kutatók génlistáiban egyes génnevek dátummá alakultak: SEPT2-ből „2-Sep” lett. Egy {vizsgálat éve}-os vizsgálat {vizsgált folyóiratok} folyóirat {első év} és {utolsó év} közötti cikkeit nézte át: ==a génlistás táblázatot közlő {vizsgált cikkek} cikkből {érintett cikkek} tartalmazott dátummá vagy számmá alakult génnevet.== {átnevezés éve} óta az érintett emberi gének új nevet kaptak.

### Feliratok
- cikkek cím: # cikk génlistás táblázattal, #–#
- cikk egység felirat: 1 négyzet = 1 cikk
- arány felirat: # / # = # %
- érintett felirat: hibás génnévvel
- átalakulás cím: génnév → dátum (példák, #)
- gén 1: SEPT2
- gén 1 dátum: 2-Sep
- gén 2: MARCH1
- gén 2 dátum: 1-Mar
<!-- forrás: Ziemann, M., Eren, Y., El-Osta, A.: Gene name errors are widespread in the scientific literature. Genome Biology 17, 177 (2016), doi:10.1186/s13059-016-1044-7, https://pmc.ncbi.nlm.nih.gov/articles/PMC4994289/, lekérdezve: 2026-12-16 – a cikk példái: SEPT2 → „2-Sep”, MARCH1 → „1-Mar” -->
- átnevezés cím: új nevek (#)
- régi név 1: SEPT1
- új név 1: SEPTIN1
- régi név 2: MARCH1
- új név 2: MARCHF1
<!-- forrás: Bruford, E. A. et al.: Guidelines for human gene nomenclature. Nature Genetics 52, 754–758 (2020), doi:10.1038/s41588-020-0669-3, https://pmc.ncbi.nlm.nih.gov/articles/PMC7494048/ (Box 3: „all symbols that auto-converted to dates … have been changed”, „SEPT1 is now SEPTIN1; MARCH1 is now MARCHF1”), lekérdezve: 2026-12-16 -->
- forrás felirat: Forrás: Ziemann, Eren, El-Osta: Genome Biology, 2016 · Bruford és mtsai: Nature Genetics, 2020

### Adatok
- vizsgálat éve: 2016
<!-- forrás: Ziemann, Eren, El-Osta, Genome Biology 17, 177 (2016. augusztus 23.), https://pmc.ncbi.nlm.nih.gov/articles/PMC4994289/, lekérdezve: 2026-12-16 -->
- vizsgált folyóiratok: 18
<!-- forrás: uo. – „Supplementary files in Excel format from 18 journals published from 2005 to 2015 were programmatically screened”, lekérdezve: 2026-12-16 -->
- első év: 2005
<!-- forrás: uo., lekérdezve: 2026-12-16 -->
- utolsó év: 2015
<!-- forrás: uo., lekérdezve: 2026-12-16 -->
- vizsgált cikkek: 3597
<!-- forrás: uo. – „7467 gene lists attached to 3597 published papers”, lekérdezve: 2026-12-16 -->
- érintett cikkek: 704
<!-- forrás: uo. – „gene name errors in 987 supplementary files from 704 published articles”; a cikk szerint az arány 19,6 % – a lecke 704/3597-ből számolja, és az önellenőrzés ezzel veti össze; lekérdezve: 2026-12-16 -->
- átnevezés éve: 2020
<!-- forrás: Bruford és mtsai, Nature Genetics 52, 754–758 (2020), https://pmc.ncbi.nlm.nih.gov/articles/PMC7494048/, lekérdezve: 2026-12-16 -->

## 6. Beállítás oszloponként
A fájl leírása szerint a tizedesjel **pont**, az azonosító **szöveg**: a vezető nulla is adat. ==Ha az oszlop típusát te adod meg, az importáló nem találgat.== A színcsík a típust mutatja. A **számformátum** és a **dátumformátum** ezután jön: csak a megjelenést szabja meg. Állítsd be!

> megjegyzés: Érték és formátum: 9–10. évf., 15. lecke.

### Feliratok
- tizedespont gomb: Tizedesjel: pont
- azonosító szöveg gomb: Azonosító: szöveg
- alapra gomb: Vissza az alapbeállításra
- rendben felirat: minden mező a várt típusú
- hibás felirat: # mező nem a várt típusú
- típus kattints felirat: a típusra kattintva is válthatsz

## 7. Az idézőjel nem dísz
A „Kert, észak” helynévben vessző van. Az idézőjel jelzi: ==az idézőjelen belüli vessző nem tagol==, a mező egyben marad. Kapcsold ki az idézőjel figyelését! Az érintett sorok egy mezővel hosszabbak lesznek, a hőmérséklet a szél oszlopába csúszik, és az átlag csak a maradék sorokból számol. Hibaüzenet most sincs.

### Feliratok
- idézőjel ki gomb: Idézőjel figyelése: ki
- idézőjel be gomb: Idézőjel figyelése: be
- szétcsúszott felirat: # sor szétcsúszott
- egy mező felirat: idézőjelben: egy mező
- átlag összevetés felirat: átlag idézőjellel: # · nélküle: #

## 8. Kétezer sor
Egy valódi mérési napló hosszú: itt {sorok száma} sor. **Nagy adathalmazt** cellánként nem lehet átnézni. ==Egy rossz beállítás minden sort elront, a jó mindet rendbe teszi== – kézzel csak a gyanús sorokat kell megnézni. Itt egy sorból hiányzik egy mező. Váltogasd a beállítást!

> megjegyzés: Ha az ékezetek romlanak el (Ã©), az karakterkódolás: 7–8. évf., 8. lecke.

### Feliratok
- alap gomb: Alapbeállítás
- helyes gomb: Helyes beállítás
- nagy fájl felirat: mérési napló: # sor
- négyzet felirat: 1 négyzet = 1 sor, a C oszlop típusa
- db szám: szám: #
- db dátum: dátum: #
- db szöveg: szöveg: #
- db hiányos: hiányos sor: #
- nagy darab képlet: =DARAB(C2:C#)
- nagy átlag képlet: =ÁTLAG(C2:C#)
- hibás sor felirat: #. sor: egy mező hiányzik
- csúszott felirat: a szél értéke került a C oszlopba
- gyanús felirat: ezt az egy sort kell kézzel megnézni

### Adatok
- sorok száma: 2000
<!-- forrás: kitalált példa – a lecke kódja seedelt generátorral állítja elő a sorokat a fenti hét sor mintájára -->

## 9. Összefoglaló: szövegből táblázat
A CSV szöveg, a táblázatot az importáló építi. Négy döntés kell hozzá: tagolójel, idézőjel, tizedesjel, oszloptípus. ==Amit nem állítasz be, azt az importáló találgatja – és a rossz találat csendben átírja az adatot.== Import után ellenőrizd: annyi oszlop lett-e, ahány mező, és jobbra állnak-e a számok.

> megjegyzés: Gyűjtsetek nyílt mérési adatot CSV-ben, és importáljátok kétféle beállítással!

### Feliratok
- összefoglaló cím: Szövegből táblázat: négy döntés
- importálás nyíl: importálás
- következmény tagoló: ha rossz: egy oszlop vagy szétesés
- következmény idézőjel: ha rossz: szétcsúszó sorok
- következmény tizedes: ha rossz: dátum vagy szöveg
- következmény típus: ha rossz: 007-ből 7
- összegzés szabály: Amit nem állítasz be, azt találgatja.
- ellenőrzés cím: Import után ellenőrizd:
- ellenőrzés 1: annyi oszlop, ahány mező a fejlécben
- ellenőrzés 2: a számok jobbra igazodnak
- ellenőrzés 3: a vezető nullák megmaradtak

<!--
  Tanári megjegyzések és források:
  - KITALÁLT PÉLDA: a mérőállomás, a helynevek („Kert, észak”, „Tető”, „Udvar, fa alatt”), az azonosítók és minden
    mérési érték kitalált; a 8. lépés 2000 sorát a lecke kódja seedelt generátorral állítja elő ugyanezekből a mintákból
    („kitalált adat” bélyeg). Valódi állomásra, iskolára, személyre nem utal.
  - A CSV-formátum: Y. Shafranovich, RFC 4180 – Common Format and MIME Type for Comma-Separated Values (CSV) Files,
    IETF, 2005. október (Informational), https://www.rfc-editor.org/rfc/rfc4180, lekérdezve: 2026-12-16 (saját
    fordításban): minden rekord külön sor, a mezőket vessző választja el, a vesszőt, idézőjelet vagy sortörést
    tartalmazó mezőt idézőjelbe kell tenni, a mezőn belüli idézőjelet megkettőzni. Adattípusról az RFC nem szól – a
    típust mindig az importáló határozza meg. A lecke importálója ezt a szabályt követi (a mező elején álló idézőjel
    nyit; a "" egy idézőjel), a tagolójel választható (vessző, pontosvessző, szóköz).
  - MODELL-egyszerűsítések (a lecke importálójának szabályai kitaláltak; a valódi programok hasonlóan, de eltérően
    találgatnak, és az alapbeállításuk a gép területi beállításától is függhet):
    · „általános” típusnál a sorrend: szám → dátum → logikai (IGAZ/HAMIS) → szöveg; a mezőt nem vágja le (szóköz is
      a mező része);
    · szám: számjegyek, előtte esetleg mínuszjel, utána a beállított tizedesjellel törtrész („007” → 7);
    · dátum: ÉÉÉÉ.HH.NN / ÉÉÉÉ-HH-NN, és vessző-tizedesjelnél a „hónap.nap” alak is (a „3.5” → március 5., a „21.4”
      nem, mert nincs 21. hónap) – az évet az „import éve” adat adja;
    · kényszerített típusnál (szöveg, szám, dátum) a nem illő mező szöveg marad, és a vizsgáló „nem illik”-et ír ki;
    · a sorvég egyetlen jel (a CRLF/LF különbség, a többsoros idézőjeles mező, a karakterkódolás nincs a modellben).
  - A táblázat a DigSheet modell: a dátum napsorszám (dátumformátummal mutatva), az ÁTLAG a szöveget kihagyja, a
    dátumot (számot) beleszámolja – ezért lesz a 4. lépés „átlaghőmérséklete” több tízezer. A te programodban a
    függvénynevek és a jelek kicsit eltérhetnek.
  - A 9–10. évfolyam szerződése szerint valódi program furcsaságát (1900-as szökőév, 15 jegyes kijelzés) a lecke
    nem tanítja; a valódi esetet csak a forrásolt génnév-történet képviseli, programnév nélkül. (A Ziemann-cikk egy
    elterjedt táblázatkezelőt nevez meg; a cikk szerint egy másik, online táblázatkezelő begépeléskor nem alakította át
    a génneveket. A 704 cikk hibái között dátummá és lebegőpontos számmá alakult azonosítók is vannak – a panel ezért
    mondja: „dátummá vagy számmá”.) A 2021-es folytatás (Abeysooriya és mtsai, PLoS Comput Biol) magasabb arányt
    talált – ezt a lecke nem használja (nem néztük meg elsődleges forrásban).
  - Kapcsolódás: kódolás, „Ã¡” – 7–8. évf., 8. lecke (08-weblap); szövegként tárolt szám – 7–8. évf., 12. lecke
    (12-rendezes-fuggveny, 7. lépés); érték és formátum, a dátum mint szám – 9–10. évf., 15. lecke (15-formatum-ertek,
    4. és 6. lépés). Ez a lecke az importálást és a típusfelismerést teszi hozzá.
  - Óraötlet (kerettanterv: „közérdekű adatok gyűjtése különböző forrásokból”): nyílt adatportálról letöltött CSV
    importálása két beállítással, a két eredmény összevetése oszlopszámmal, DARAB-bal, átlaggal.
-->
<!-- licenc: valódi adatsor nincs; a 5. lépés számai (18, 2005–2015, 3597, 704) és génnevei a megnevezett cikkekből
     idézett tények, hivatkozással. -->
<!--
  > tervjavítás: a brief 1. tippje „3 / 1 / 4” oszlop; a lecke fájlja 4 mezős (azonosító, hely, hőmérséklet, szél),
    ezért a válaszok 4 / 1 / 5 (az 5 = a vesszőt tartalmazó helynév szétesése). A helyes válasz változatlanul az 1.
  > tervjavítás: a brief 7. lépésének „Kovács, Anna” mezője helyett helynév („Kert, észak”) áll – a lecke így nem
    mutat személynevet (terv 1.3).
  > tervjavítás: a brief 5. lépése szerint a génneveket „dátummá alakította … a cikkek kb. ötödében”; a cikk szerint a
    704 érintett cikk (19,6 %) hibái dátummá és lebegőpontos számmá alakult génnevek együtt.
-->
