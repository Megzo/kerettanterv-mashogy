# Hány sort ad két tábla összekapcsolása? – kapcsolómező, lekérdezés több táblából, menetrend
tantárgy: Digitális kultúra · évfolyam: 11. · témakör: 7. Adatbázis-kezelés

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-11/14-osszekapcsolas.md

  A menetrend KITALÁLT (kitalált példa): egy busz-„vonal”, kitalált megállók köznévi nevekkel, hat járat.
  A három tábla sorai a „megálló N”, a „járat N” és az „útvonal N” feliratokból jönnek; a megállási idő tábla
  40 sorát a lecke kódja számolja ki (a járat indulási ideje + az útvonal menetideje percben). Minden sorszám,
  darabszám és eredmény a lecke lekérdezőmotorjának számolása – a vásznon és a panelen nincs kézzel beírt eredmény.
  - „megálló N”: azonosító; név; oldal (melyik irány járatai állnak meg itt).
  - „járat N”: azonosító; vonal; irány (a végállomás neve); indulás az első megállóból (Ó:PP vagy ÓÓ:PP); az
    első megálló azonosítója. A kezdő nulla („06:50”) SZÁNDÉKOS: az egész járat így, nullával írva kerül a
    táblába (a 7. lépés ezt használja). Az irány egy „útvonal” nevével egyezzen.
  - „útvonal N”: a végállomás neve; utána a megállók sorban, mindegyik mellett a menetidő percben az útvonal
    elejétől.
  - Az SQL-sorok (sql 1–7) a kártya lekérdezését írják le; a # jelek helyére a lecke a választott megállót,
    irányt és időt írja. Az önellenőrzés jelzi, ha az SQL más eredményt ad, mint a kártya.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: lefuttatom
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp! Nézzük meg!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- kitalált bélyeg: kitalált menetrend
- egyszerűsítve bélyeg: egyszerűsítve
- megálló tábla: megallo
- járat tábla: jarat
- megállási idő tábla: megallasi_ido
- megálló azonosító mező: megallo_id
- megálló neve mező: nev
- járat azonosító mező: jarat_id
- vonal mező: vonal
- irány mező: irany
- indulás mező: indulas
- névmásolat mező: megallo_nev
- típus szöveg: szöveg
- típus idő: idő
- tábla cím: # · # sor
- folytatás felirat: (folytatás)
- eredmény felirat: eredmény: # sor
- megálló 1: M1; Vasútállomás; mindkét irány
- megálló 2: M2; Piac tér; mindkét irány
- megálló 3: M3; Iskola; Kertváros felé
- megálló 4: M4; Posta; mindkét irány
- megálló 5: M5; Kórház; mindkét irány
- megálló 6: M6; Uszoda; mindkét irány
- megálló 7: M7; Kertváros; mindkét irány
- megálló 8: M8; Iskola; Vasútállomás felé
- járat 1: J1; 3; Kertváros; 6:40; M1
- járat 2: J2; 3; Vasútállomás; 06:50; M7
- járat 3: J3; 3; Kertváros; 7:33; M2
- járat 4: J4; 3; Vasútállomás; 7:25; M7
- járat 5: J5; 3; Kertváros; 9:52; M1
- járat 6: J6; 3; Vasútállomás; 9:58; M6
- útvonal 1: Kertváros; M1 0, M2 3, M3 5, M4 8, M5 11, M6 13, M7 16
- útvonal 2: Vasútállomás; M7 0, M6 3, M5 5, M4 8, M8 11, M2 13, M1 16
- megálló gomb: következő megálló
- irány gomb: másik irány
- alap megálló: Iskola
- alap irány: Vasútállomás
- óra formátum: #:00

### Adatok
- alap óra: 7 óra

## 1. Tippelj! Hány sor lesz?
Egy kitalált buszvonal menetrendje két táblában van. A **lekérdezés** egy eredménytáblát állít össze belőlük: a megállási idő minden sorához hozzáteszi a járat adatait. Hány sort kapunk?

==Annyit, ahány sor a megállási idő táblában van.== Minden megállási idő pontosan egy járathoz tartozik: minden sor egyszer talál párt, se többször, se egyszer sem.

### Feliratok
- tipp kérdés: A jarat tábla # sor, a megallasi_ido tábla # sor.
- tipp kérdés 2: Hány sort ad az összekapcsolásuk a jarat_id szerint?
- kevés tipp: # sor
- annyi tipp: # sor
- szorzat tipp: # sor
- kapcsolás felirat: kapcsolás: # = #

## 2. A kapcsolómező
A megállási idő tábla minden sora egy járat azonosítóját tárolja: ez a **kapcsolómező** (idegen kulcs). A járat táblában ugyanez az azonosító egyedi (elsődleges kulcs). A **kapcsolat** a két mező egyezése: ==egy eredménysor = egy megállási idő + a párja.== A járat adatai így annyiszor ismétlődnek, ahány megállója van. Kattints egy járatra!

### Feliratok
- elsődleges kulcs felirat: elsődleges kulcs
- idegen kulcs felirat: kapcsolómező (idegen kulcs)
- szűrt cím: # · ahol # = #
- eredmény cím: eredmény · # sor
- ismétlődik felirat: a járat adatai # sorban ismétlődnek
- összeg felirat: összesen: # = # sor
- kattints járat felirat: Kattints egy járatra!

## 3. Ha egy sor nem talál párt
Valaki elírt egy járatazonosítót: ilyen járat nincs. Kapcsold be az elírást! ==A sor csendben kimarad== – hibaüzenet nem jön, az eredmény hihető, csak hiányos. A „pár nélküli sorok” gomb megkeresi. A „párnélküliek is” mód megtartja a sort, a járat adatai helyén üres mezőkkel.

### Feliratok
- elírt azonosító: J7
- elírt sor: J4; M4
- elírás gomb: elírás be / ki
- páros mód gomb: csak a párosak
- teljes mód gomb: a párnélküliek is
- pár nélküli gomb: pár nélküli sorok
- nincs pár felirat: nincs pár
- hibaüzenet felirat: hibaüzenet: nincs
- üres felirat: (üres)
- pár nélküli cím: pár nélküli sorok: #
- mód felirat: mód: #

## 4. Tévhit: bármelyik közös mező jó
Tegyük fel, a megállási idő táblába a megálló neve is bekerült, és erre kötjük a megálló táblát. Csakhogy két „Iskola” megálló van, az út két oldalán. ==A név nem kulcs: minden iskolai sor két párt talál.== A sorok száma megnő, és egy indulás egyszerre az út két oldalán „áll”. Válts kapcsolómezőt!

### Feliratok
- tévhit kérdés 4: Bármelyik közös mező jó kapcsolómező?
- tévhit válasz 4: Nem: csak az egyedi kulcs
- azonosító kulcs gomb: kapcsolómező: azonosító
- név kulcs gomb: kapcsolómező: név
- kapcsolómező felirat: kapcsolómező: #
- két pár felirat: két pár
- egy indulás felirat: egy indulás, két sor:
- ellentmondás sor: # · # → # (#)

## 5. Három tábla egy kérdésre
„Mikor indul busz az Iskolától a Vasútállomás felé reggel 7 és 8 között?” A megálló neve a megálló táblában, az irány a járat táblában, az idő a megállási idő táblában van. ==A megállási idő tábla köti össze a másik kettőt:== két kapcsolómezője van. Kattints egy megállóra, és kövesd a vonalakat!

### Feliratok
- kérdés cím 5: Mikor indul busz?
- kérdés 5: megálló: # · irány: # · # és # között
- kattints megálló felirat: Kattints egy megállóra!
- talált felirat: # megállási idő · # a választott irányba · # az időszakban
- csíkok felirat: egy csík = egy sor

## 6. Lekérdezés több táblából
A lekérdezés előbb kapcsol a két kapcsolómezőn, aztán a **szűrési feltétel** szerint válogat, végül rendez. ==A feltétel bármelyik tábla mezőjére vonatkozhat==, mert a kapcsolás után egy sorban vannak. Az SQL szabványos lekérdezőnyelv: ugyanazt kéri, mint a kártya.

### Feliratok
- kártya cím: lekérdezés
- táblák sor: táblák
- kapcsolat sor: kapcsolat
- feltétel sor: feltétel
- rendezés sor: rendezés
- mezők sor: mezők
- ÉS felirat: ÉS
- növekvő felirat: növekvő
- sql 1: SELECT j.vonal, j.irany, i.indulas
- sql 2: FROM megallo m
- sql 3: JOIN megallasi_ido i ON i.megallo_id = m.megallo_id
- sql 4: JOIN jarat j ON j.jarat_id = i.jarat_id
- sql 5: WHERE m.nev = '#' AND j.irany = '#'
- sql 6: AND i.indulas >= '#' AND i.indulas < '#'
- sql 7: ORDER BY i.indulas;
- SQL gomb: SQL-mondat be / ki
- idő csúszka: az időszak kezdete
- kapcsolás után felirat: kapcsolás után: # sor
- szűrés után felirat: szűrés után: # sor
- egyezik felirat: kártya = SQL: mindkettő # sor
- nincs találat felirat: nincs ilyen indulás

## 7. Az idő nem szöveg
Az indulás **adattípusa** számít. Szövegként a gép betűnként hasonlít: a „10:06” a „7:01” elé kerül, és a „7:36” nem esik a „07:00” és a „08:00” közé. ==Csendes hiba: rossz sorrend, hiányzó sor, hibaüzenet nélkül.== Idő típusú mezőben a gép perceket hasonlít össze. Válts típust!

### Feliratok
- szöveg típus gomb: az indulas típusa: szöveg
- idő típus gomb: az indulas típusa: idő
- lista cím: # megálló, rendezve indulas szerint
- összevetés cím: melyik van előbb?
- szövegként felirat: szövegként: első eltérő jel
- időként felirat: időként: perc éjfél óta
- perc felirat: # perc
- előbb felirat: előbb: #
- szűrés feltétel felirat: feltétel: # ≤ indulas < #
- szűrés eredmény felirat: # sor
- kimaradt felirat: kimaradt: #
- csendes felirat: csendes hiba – nincs hibaüzenet

## 8. A kifüggesztett menetrend
A megállóban kifüggesztett menetrend nem egy nagy táblázat, hanem ==egy lekérdezés eredménye==: egy megálló, egy irány, óránként csoportosítva. Sok közlekedési szolgáltató a kapcsolt táblákat nyílt formátumban közzéteszi: ezek **közérdekű adatbázisok**. Válassz megállót és irányt!

### Feliratok
- fájl felirat: # · # sor
- nyílt formátum felirat: nyílt formátum: táblánként egy fájl
- lekérdezés nyíl felirat: lekérdezés
- kifüggesztett cím: # megálló
- kifüggesztett irány: # felé · vonal #
- óra fejléc: óra
- perc fejléc: perc
- nincs járat felirat: ebben az irányban nincs indulás

## 9. Összefoglaló: annyi sor, ahány pár
Az összekapcsolás a kapcsolómező egyező párjait fűzi össze: ==annyi sor, ahány pár.== A pár nélküli sor csendben kimarad, a nem kulcs mezőn a sorok megsokszorozódnak, a szövegként tárolt idő rosszul rendeződik. Ellenőrizd mindig a sorszámot!

> megjegyzés: Táblák, kulcs: 13. lecke. FKERES soronként: 9–10. évf., 16. lecke; szűrés egy táblán: 17. lecke.

### Feliratok
- összefoglaló cím: annyi sor, ahány pár
- összegzés 1: pár nélkül: csendben kimarad
- összegzés 2: nem kulcs mezőn: sokszoroz
- összegzés 3: szövegként tárolt idő: rossz sorrend
- összegzés szám: # sor → # sor

<!--
  Tanári megjegyzések és források:
  - KITALÁLT PÉLDA: a menetrend, a vonal, a járatok, a megállók és az időpontok kitaláltak (a „kitalált menetrend”
    bélyeg jelzi). A megállónevek köznevek; valódi település, közlekedési társaság, vonal nem szerepel.
  - Fogalmak: a vásznon „csak a párosak” és „a párnélküliek is” áll. Szakszóval ez a BELSŐ ÖSSZEKAPCSOLÁS (INNER JOIN)
    és a BAL OLDALI KÜLSŐ ÖSSZEKAPCSOLÁS (LEFT OUTER JOIN, itt: a megállási idő tábla minden sora megmarad, a pár nélküli
    sor járatmezői üresek – SQL-ben NULL). A magyar szakirodalom és az órán használt programok elnevezései eltérhetnek
    („illesztés”, „összekapcsolás”, „kapcsolás”).
  - A tipp „szorzat” válasza (6 × 40) a feltétel NÉLKÜLI összekapcsolás (Descartes-szorzat, CROSS JOIN) sorszáma: ez
    jön ki, ha a lekérdezésből kimarad a kapcsolat feltétele – érdemes megmutatni, miért a vonalak (a párok) számítanak.
  - A „rossz kapcsolómező” (4. lépés) valódi hibatípus: nem egyedi mezőn kötve a sorok megsokszorozódnak. A
    megállási idő táblába a név csak ehhez a lépéshez „kerül be” (a 13. lecke szerint ez redundancia volna).
  - SQL: az ISO/IEC 9075 szabvány írja le (ISO/IEC 9075-2:2023, SQL/Foundation, https://www.iso.org/standard/76584.html,
    megnézve 2026-12-16). A lecke saját motorja csak a használt részhalmazt értelmezi (SELECT … FROM … [LEFT] JOIN … ON
    … = … WHERE … AND … ORDER BY …); a szövegként vagy időként való összehasonlítást a mező típusa dönti el. Az órán
    használt adatbázis-kezelőben a nevek, az idézőjelek és az időliterál alakja eltérhet (pl. '07:00:00'). Hogy az SQL
    az érettségin pontosan milyen szinten kell, azt a lecke nem állítja – a hatályos részletes érettségi
    követelményben nézd meg.
  - Idő adattípus: a kerettanterv a 11. évfolyam adattípusai közt felsorolja az időt (szöveg, szám, dátum, idő,
    logikai). A modell az időt percben (éjfél óta) hasonlítja; a cella a beírt szöveget mutatja. Másodperc nincs
    (egyszerűsítés); a valódi rendszerek az időt egységes alakban tárolják és mutatják.
  - Nyílt menetrend-formátum (csak itt, a tanári megjegyzésben): a legelterjedtebb a GTFS (General Transit Feed
    Specification) – szöveges, vesszővel tagolt táblák, táblánként egy fájl: stops.txt (megállók), trips.txt
    (járatok), stop_times.txt (megállási idők: trip_id → trips.trip_id, stop_id → stops.stop_id kapcsolómezőkkel) és
    mások. A formátum időmezője „HH:MM:SS”, de a „H:MM:SS” alakot is elfogadja – a 7. lépés vegyes alakú
    időpontjai ezért életszerűek; éjfél után 24:00:00-nál nagyobb idő is állhat benne. A stop_name nem kell, hogy
    egyedi legyen (a stop_id igen) – ez a 4. lépés helyzete.
    Forrás: GTFS Schedule Reference, https://gtfs.org/documentation/schedule/reference/ (megnézve 2026-12-16). A
    gtfs.org nyitóoldala szerint „Over 10,000 agencies in 100+ countries use GTFS” (https://gtfs.org/, megnézve
    2026-12-16; saját fordításban: több mint 10 000 szolgáltató, több mint 100 országban használja) – a panel ezért
    mondja általánosan, hogy „sok közlekedési szolgáltató” közzéteszi. A specifikáció GitHub-tárolója (google/transit,
    ma a MobilityData gondozásában) Apache-2.0 licencű (https://github.com/google/transit, megnézve 2026-12-16).
    A leckében egyetlen valódi menetrendadat sincs.
  - MODELL-egyszerűsítések: egy vonal, hat járat, nyolc megálló; a végállomáson az „indulas” az érkezés ideje
    (a kifüggesztett menetrend – 8. lépés – a járat utolsó megállóját kihagyja, ahogy a valódi menetrendek). A 3. lépés
    elírása csak abban a lépésben él (a többi lépés a javított adattal számol).
  - Feladat a 3. lépéshez: honnan vennéd észre a hiányt, ha nem tudnád előre a sorszámot? (Összevetni a gyerektábla
    sorszámával; a pár nélküli sorokat külön lekérdezéssel keresni.)
  - Kapcsolódás: táblák, kulcs, kapcsolat szerkezete – 11. évfolyam, 13. lecke; FKERES, keresőtábla – 9–10. évfolyam,
    16. lecke; szűrés, ÉS/VAGY egy táblán – 9–10. évfolyam, 17. lecke; összesítő lekérdezés – 11. évfolyam, 15. lecke.
-->
