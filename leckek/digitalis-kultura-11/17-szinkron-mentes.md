# Ha minden a felhőben van, hogyan veszhet el a dolgozat? – szinkronizálás, mentés, jogosultság
tantárgy: Digitális kultúra · évfolyam: 11. · témakör: 8. A digitális eszközök használata

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-11/17-szinkron-mentes.md

  Az 1. lépésben a panel első bekezdése a kérdés; a második elmosódva látszik, és csak a tipp után válik olvashatóvá.
  A feliratokban a # helyére a lecke számot vagy nevet ír (változatszám, darabszám, nap) – a #-ek számát ne változtasd.
  Minden eszköz, fájl, szereplő és az írásnapló kitalált példa; a szinkronizálás, a verzióelőzmény, a kártevő hatása és
  a jogosultság a lecke saját, egyszerűsített modellje (lásd a tanári megjegyzést a fájl végén).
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
- kitalált bélyeg: kitalált példa
- laptop név: laptop
- telefon név: telefon
- gép név: iskolai gép
- felhő név: felhőtárhely
- lemez név: mentési lemez
- dolgozat fájl: dolgozat
- jegyzet fájl: jegyzet
- plakát fájl: plakát
- ütköző fájl: # – ütköző
- változat jel: v#
- visszaállított jel: v# (v#)
- csatlakoztatva felirat: csatlakoztatva
- törölve felirat: törölve
- leválasztva felirat: leválasztva
- olvasó szerep: olvasó
- megjegyző szerep: megjegyző
- szerkesztő szerep: szerkesztő
- elv felirat: A legkisebb szükséges jog elve
- rekesz 1: példány (1 eredeti + 2 mentés)
- rekesz 2: különböző adathordozón
- rekesz 3: példány máshol, nem otthon
- rekesz 4: ajánlás: legalább egy leválasztva

## 1. Tippelj! Törlés a közös mappában
A **felhőszolgáltatás** egy szolgáltató szerverein tárolja a fájljaidat. A laptopod, a telefonod és az iskolai gép ugyanazt a mappát használja. Mi lesz, ha a laptopon törlöd a dolgozatot?

==Mindenhonnan eltűnik.== A **szinkronizálás** minden eszközre ugyanazt az állapotot viszi – a törlést is.

### Feliratok
- tipp kérdés: A laptopon törlöd a dolgozatot a közös mappából.
- tipp kérdés 2: Mi lesz a telefonon és a felhőben?
- megmarad tipp: megmarad mindkettőn
- mindenhol tipp: mindenhol eltűnik
- csak felhő tipp: csak a felhőben marad

## 2. Szinkronizálás = tükör
A szinkronizálás **tükröz**: nem dönti el, melyik változás szándékos és melyik tévedés. ==Az átírást és a törlést is továbbviszi.== A törölt fájl egy ideig a felhő **lomtárában** marad – meddig, az szolgáltatónként más. Próbáld ki!

> megjegyzés: A felhő egy adatközpont gépe: dk 5–6/05, dk 9–10/14.

### Feliratok
- tükör cím: A szinkronizálás tükröz
- tükör alcím: Minden változás minden eszközre átmegy – a hiba is.
- átírás jel: átírás
- törlés jel: törlés
- visszahozás jel: visszahozás
- lomtár cím: lomtár a felhőben
- lomtár üres felirat: üres
- lomtár megjegyzés: egy ideig visszahozható
- töröl gomb: Törlés (laptop)
- átír gomb: Átírás (iskolai gép)
- lomtár gomb: Vissza a lomtárból

## 3. Ütközés: kié a jó?
Két gép **offline** (hálózat nélkül) szerkeszti ugyanazt a dolgozatot. Visszakapcsoláskor a felhőben két változat találkozik. A modell egyiket sem dobja el: a később érkezőből **ütköző másolat** lesz. ==A sorrendet az érkezés dönti el, nem a tartalom.== Melyik a jobb? Azt neked kell átnézned.

> megjegyzés: A valódi szolgáltatások az ütközést eltérően kezelik.

### Feliratok
- offline felirat: offline
- offline jel: offline
- online jel: online
- átír jel: átír
- megérkezik jel: megérkezik
- ütközés jel: ütközés
- ütközés eredmény: Előbb érkezett: # – ez maradt a „dolgozat”
- laptop előbb gomb: A laptop kapcsolódik előbb
- gép előbb gomb: Az iskolai gép előbb

## 4. Verzióelőzmény: vissza az időben
Sok felhőtárhely a korábbi változatokat is megőrzi: ez a **verzióelőzmény**. Egy régebbi pontra visszaállhatsz – a visszaállítás maga is új változat lesz, és szinkronizálódik. ==A tár korlátos: időben és darabszámban.== A modell az utolsó {megőrzött változatok} változatot tartja meg. Kattints egy pöttyre!

### Feliratok
- előzmény cím: A dolgozat verzióelőzménye a felhőben
- megőrzött jel: megőrzött változat
- kiesett jel: kiesett
- mostani jel: a mostani
- visszaállítás jel: visszaállítás
- korlát felirat: A modell az utolsó # változatot őrzi meg – a régebbiek kiesnek.
- pötty kattints felirat: Kattints egy pöttyre: visszaállítás!
- új változat gomb: Új változat mentése
- előzmény alaphelyzet gomb: Alaphelyzet

### Adatok
- megőrzött változatok: 5 (modell)
<!-- forrás: a lecke modellje (kitalált érték); a valódi határ szolgáltatónként és előfizetésenként eltér, ezért a lecke konkrét napszámot és darabszámot nem állít -->

## 5. Tévhit: „A felhő a mentésem”
Egy **digitális kártevő** titkosítja a laptop fájljait: olvashatatlanok lesznek. ==A szinkronizálás a titkosított változatot is mindenhová átviszi.== A csatlakoztatott lemezt a kártevő közvetlenül eléri, a **leválasztottat** nem. A verzióelőzmény segíthet, de nem biztos.

> megjegyzés: Kártevő és telepítési forrás: dk 9–10/07.

### Feliratok
- tévhit 5: „Ami a felhőben van, az mentve van.”
- tévhit válasz 5: A szinkronizálás a titkosított változatot is továbbviszi.
- olvasható cím: olvasható fájlok
- olvasható felirat: #/#
- verzió remény felirat: A verzióelőzmény segíthet – ha a jó változat még benne van.
- leválaszt gomb: Lemez leválasztva
- csatlakoztat gomb: Lemez csatlakoztatva

## 6. A 3-2-1 szabály – és ami kimarad belőle
A **mentés** (biztonsági másolat) független példány. Egy ajánlott szabály: {példányok száma} példány, {adathordozók száma} különböző adathordozón, ebből {máshol tárolt példányok száma} máshol. Az alapbeállítás teljesíti – ==mégis futtasd le a kártevőt!== Ami csatlakoztatva van, azt egyszerre éri el. Ezért ajánlják: legalább {leválasztott példányok száma} példány legyen **leválasztva**.

### Feliratok
- szabály forrás felirat: 3-2-1: US-CERT, 2012 · +1 leválasztva: NCSC, 2019
- eredeti kártya: eredeti a laptopon
- ugyanott kártya: másolat ugyanazon a lemezen
- felhő kártya: szinkronizált felhőmappa
- fiók kártya: külső lemez a fiókban
- rokon kártya: külső lemez egy rokonnál
- belső lemez felirat: belső lemez
- külső lemez felirat: külső lemez
- felhő hordozó felirat: felhő
- otthon felirat: otthon
- máshol felirat: máshol
- lemezhiba gomb: Lemezhiba
- tűz gomb: Tűz vagy beázás otthon
- kártevő gomb: Kártevő
- próba felirat: Próba: #
- elveszett jel: elveszett
- megmaradt jel: megmaradt
- kártevő magyarázat felirat: A kártevő mindent elér, ami csatlakoztatva van – a szinkronizált felhőmappát is.
- megmaradt felirat: megmaradt: # példány
- semmi felirat: egy példány sem maradt!
- próbáld felirat: Válassz egy bajt a gombokkal – mi marad meg?
- kártya kattints felirat: Kattints egy kártyára: be- vagy kikapcsolod a példányt.
- rekesz szám: #/#

### Adatok
- példányok száma: 3
<!-- forrás: Ruggiero, P. – Heckathorn, M. A.: Data Backup Options. US-CERT (Carnegie Mellon University), 2012, 1. és 6. o., https://www.cisa.gov/sites/default/files/publications/data_backup_options.pdf, lekérdezve: 2026-12-16 -->
- adathordozók száma: 2
<!-- forrás: Ruggiero – Heckathorn: Data Backup Options, US-CERT, 2012, 1. o. („Keep the files on 2 different media types”), lekérdezve: 2026-12-16 -->
- máshol tárolt példányok száma: 1
<!-- forrás: Ruggiero – Heckathorn: Data Backup Options, US-CERT, 2012, 1. o. („Store 1 copy offsite”), lekérdezve: 2026-12-16 -->
- leválasztott példányok száma: 1
<!-- forrás: NCSC (UK): Offline backups in an online world, blog, 2019-08-13, https://www.ncsc.gov.uk/blog-post/offline-backups-in-an-online-world („at least one backup offline”), lekérdezve: 2026-12-16 -->

## 7. Megosztás és jogosultság
Megosztáskor **jogosultságot** adsz: az olvasó megnézi, a megjegyző hozzá is szól, a szerkesztő írhat és törölhet. ==A szerkesztő törlése mindenkinél látszik.== A **legkisebb szükséges jog** elve: mindenki annyit kapjon, amennyi a feladatához kell. Állítsd be a szerepeket, és próbáld ki a balesetet!

> megjegyzés: A link-megosztás veszélye: dk 5–6/05.

### Feliratok
- közös mappa név: közös mappa
- bori név: Bori
- dani név: Dani
- emma név: Emma
- bori monogram: B
- dani monogram: D
- emma monogram: E
- bori feladat: feladata: elolvassa a kész munkát
- dani feladat: feladata: megjegyzéseket ír
- emma feladat: feladata: megírja a fejezetét
- kevés jog felirat: kevés a feladatához
- több jog felirat: több a szükségesnél
- elég jog felirat: épp elég
- jogtábla cím: Ki mit tehet? (a modell szabálya)
- lát jog: lát
- megjegyez jog: hozzászól
- ír jog: ír
- töröl jog: töröl
- túl sok jog felirat: A szükségesnél több jog: # főnek
- baleset tiltva felirat: Bori törlése nem sikerült: nincs hozzá joga.
- baleset megtörtént felirat: Bori törölt – a dolgozat mindenkinél eltűnt.
- baleset próbáld felirat: Bori véletlenül törölni próbál – mi lesz?
- baleset gomb: Bori véletlenül töröl
- legkisebb jog gomb: Legkisebb jogok

## 8. Próbáld ki a visszaállítást!
Egy mentés annyit ér, amennyit vissza tudsz állítani belőle. ==Próbáld ki előre, ne a baj napján!== Minél ritkábban mentesz, annál több munka vész el – húzd a csúszkát. Védekezz is: frissítsd az eszközeidet, és légy óvatos a váratlan mellékletekkel. Ha baj van: **Kérj segítséget egy felnőttől vagy az iskola informatikusától.**

### Feliratok
- napló cím: Írásnapló: a dolgozat hossza napról napra
- oldal tengely: oldal
- nap tengely: nap
- baj felirat: a baj napja
- mentés jel felirat: mentés
- visszaállítva felirat: Visszaállítás a #. nap végi mentésből
- nincs mentés felirat: Nincs mentés a baj előtt
- elveszett felirat: elveszett: # nap munkája, # oldal
- próba cím: A visszaállítás próbája – előre, nyugodt napon
- próba lépés 1: Válassz ki egy fájlt a mentésből.
- próba lépés 2: Állítsd vissza egy külön mappába.
- próba lépés 3: Nyisd meg: olvasható és friss?
- gyakoriság csúszka: Milyen gyakran mentesz?
- minden nap felirat: minden nap
- naponta felirat: # naponta
- próba gomb: Visszaállítási próba

### Adatok
- írás hossza: 20 (modell)
<!-- forrás: kitalált példa – a dolgozat írásának napjai -->
- baj napja: 17 (modell)
<!-- forrás: kitalált példa – ezen a napon vész el a laptop tartalma -->
- alap mentési gyakoriság: 7 (modell)
<!-- forrás: kitalált kezdőérték a csúszkához -->

## 9. Összefoglalás
A szinkronizálás tükör, nem mentés: a hibát is lemásolja. A verzióelőzmény segít, de korlátos. ==A valódi mentés független:== 3-2-1, legalább egy példány leválasztva, és kipróbált visszaállítás. Megosztáskor a legkisebb szükséges jogot add.

> megjegyzés: Kapcsolódik: dk 5–6/05 (felhő, megosztás), dk 9–10/07 (kártevő), dk 9–10/14 (szerver).

### Feliratok
- összefoglaló cím: Szinkron, mentés, jogosultság
- össz tükör cím: Tükör ≠ mentés
- össz tükör felirat: a szinkron mindenhová viszi
- össz mentés felirat: leválasztva: ép
- össz verzió cím: Verzióelőzmény
- össz verzió felirat: Egy korábbi pontra visszaállhatsz – de csak arra, ami még megvan.
- össz szabály cím: 3-2-1 + 1 leválasztva
- össz jog cím: Három jogosultság

<!-- Tanári megjegyzések és források:
  Források (megnézve 2026-12-16):
  - 3-2-1 szabály: Ruggiero, P. – Heckathorn, M. A.: Data Backup Options. US-CERT, 2012 (© Carnegie Mellon University,
    „Produced for US-CERT”), https://www.cisa.gov/sites/default/files/publications/data_backup_options.pdf – az 1. és a
    6. oldalon: 3 példány (1 eredeti + 2 mentés), 2 különböző adathordozó-típus, 1 példány máshol („offsite”, pl. az
    otthonon vagy a cégen kívül). Saját fordítás, a szabály tényként (nem szó szerinti idézet). Ugyanez a kiadvány a belső
    lemezen tartott másolatról: a folyamatos mentés „csendben” a hibát és a kártevőt is átviheti a másolatra (saját
    fordítás, „Rolling backups can silently propagate any corruption or malware…”, 2. o.).
  - A szabály eredete: a kiadvány 1. lábjegyzete Peter Krogh: The DAM Book (2. kiad., O’Reilly, 2009, 207. o.) művére
    hivatkozik. Krogh könyvét nem láttuk – ez másodlagos forrásból (a US-CERT-kiadvány lábjegyzetéből) való.
  - Leválasztott mentés: NCSC (UK), „Offline backups in an online world”, blog, 2019-08-13,
    https://www.ncsc.gov.uk/blog-post/offline-backups-in-an-online-world – „legalább egy mentés legyen mindig offline”,
    és: a 3-2-1 nem követeli meg, hogy bármelyik példány offline legyen (saját fordítás). Ugyanitt: zsarolóvírusos
    incidensekben a csatlakoztatott USB- és hálózati mentési lemezek, illetve a csatlakoztatott felhőtárhely is
    titkosítva lett. CISA #StopRansomware Guide (2023): „Maintain offline, encrypted backups of critical data”, és
    rendszeresen próbáld ki a mentések elérhetőségét és épségét (https://www.cisa.gov/stopransomware/ransomware-guide).
  - A szinkronizálás továbbviszi a titkosított fájlt: NCSC, Mitigating malware and ransomware attacks (közzétéve
    2020-02-13, átnézve 2021-09-09), https://www.ncsc.gov.uk/guidance/mitigating-malware-and-ransomware-attacks – a
    felhőszolgáltatások gyakran azonnal szinkronizálnak, miután a fájlokat titkosított másolat váltotta fel; ajánlott
    olyan szolgáltatás, amely a korábbi változatokat nem törli azonnal; tudd, hogyan állítasz vissza, és rendszeresen
    próbáld ki (saját fordítás). Ugyanitt: frissítések telepítése, amint megjelennek. A hatóságok nem javasolják a
    váltságdíj kifizetését („Law enforcement do not encourage, endorse, nor condone the payment of ransom demands.”) –
    ezt a lecke a diákoknak nem mondja, csak a tanár kontextusa.
  - Kerettanterv (11. évfolyam, 8. témakör): a lecke a „felhőszolgáltatások, szinkronizálás, jogosultságok”, „digitális
    kártevők és védekezés ellenük” fogalmakat és az „Állományok kezelése és megosztása a felhőben, jogosultságok
    kiosztása, kezelése” tartalmat dolgozza fel.
  Kitalált példák: minden eszköz, fájl, szereplő (Bori, Dani, Emma), a rokon, az írásnapló (20 nap, naponta 0–3 oldal,
  seedelt generátor) és a baj napja.
  MODELL-egyszerűsítések:
  - A szinkronmodell: változásonként feltöltés a felhőbe, onnan letöltés a többi online eszközre; offline eszköz a
    visszakapcsoláskor tölti fel a változásait, majd letölti a többiét. Az időzítés szemléltetés, a valóságban
    másodpercek–percek.
  - Ütközés: a modellben a később érkező változat lesz „ütköző másolat”. A valódi szolgáltatások ezt eltérően kezelik
    (másolat, összefésülés, az utolsó írás nyer) – a lecke nem állítja, hogy egy konkrét szolgáltatás így működik.
  - Lomtár és verzióelőzmény: a megőrzés ideje és darabszáma szolgáltatónként és előfizetésenként eltér; a lecke
    szándékosan nem ad napszámot. A modell az utolsó 5 változatot tartja meg (kitalált érték). A visszaállítás új
    változatot hoz létre (sok szolgáltatásban így van, de nem mindenhol).
  - Kártevő: csak a hatás (a fájlok olvashatatlan, titkosított változatra cserélődnek); terjedés, működés, váltságdíj
    nincs. A modellben a kártevő a laptopot és a hozzá csatlakoztatott lemezt éri el közvetlenül, a többi eszközre a
    szinkronizálás viszi át. A valóságban a verzióelőzmény gyakran segít – a lecke ezt „segíthet, de nem biztos” formában
    mondja.
  - 3-2-1: a „2 különböző adathordozó” a lecke három típusával (belső lemez, külső lemez, felhő) számol – a US-CERT
    kiadvány is külön tárgyalja a belső lemezt, a külső / cserélhető adathordozót és a felhőt. A három baj (lemezhiba,
    tűz/beázás otthon, kártevő) leegyszerűsített: a kártevő a modellben minden csatlakoztatott példányt elér (a
    szinkronizált felhőmappát is, verzióelőzmény nélkül számolva).
  - Jogosultság: három általános szerep (olvasó, megjegyző, szerkesztő); a valódi szolgáltatások neve és a szerepek
    pontos jogai eltérnek (van, ahol a megjegyző szerep hiányzik, vagy a törlés a tulajdonosé). Az órán használt
    felhőtárhelyen ezt a megosztás beállításainál találjátok.
  - Visszaállítás: a mentés a nap végén készül; a baj napján (17.) még nem volt aznapi mentés.
  Ellenőrizetlen / kihagyott: kártevőről, adatvesztésről a lecke számot nem közöl (friss, megnevezett forrást nem
  kerestünk hozzá – a brief szerint nem kell). A „ne fizess” tanács csak itt, a tanári megjegyzésben szerepel.
  > tervjavítás: a 3-2-1 utolsó tagja a forrásban „offsite” (máshol tárolt), nem „leválasztva”; a leválasztott példányt
    külön ajánlás (NCSC 2019, CISA 2023) kéri – a lecke ezt két külön rekeszként mutatja.
  > tervjavítás: a US-CERT-kiadvány nem „amerikai kormányzati kiadvány” közkincsként: a lábléc szerint © 2012 Carnegie
    Mellon University, „Produced for US-CERT”. A lecke csak a szabályt (tényt) használja, saját fordításban.
-->

<!-- licenc: a leckében nincs valódi adatsor; a 3-2-1 és az „1 leválasztva” szabály tény, saját fordításban, a forrás
     megnevezésével. Minden más adat kitalált (seedelt). -->

<!-- Szakmai ellenőrzés: online biztonsági / adatbiztonsági szakember, dátum: –, ajánlás verziója: – (még nincs
     lektorálva: a hangnem (tájékoztat, nem ijesztget); a szinkronmodell és az ütközés általános érvényessége; a
     kártevő ábrázolása csak hatásában; a 3-2-1 és a „legalább egy leválasztva” ajánlás megfogalmazása; a három
     jogosultsági szerep és a legkisebb szükséges jog elve; a 8. lépés védekezési tanácsai és a segítségkérő mondat) -->
