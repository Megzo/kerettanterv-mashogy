# Névtelen-e egy adat, ha kitöröljük belőle a nevet? – személyes adat, kvázi-azonosító, álnevesítés, GDPR
tantárgy: Digitális kultúra · évfolyam: 11. · témakör: 2. Információs társadalom, e-Világ

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-11/06-anonim-adat.md

  A „Tippelj!” lépésekben (1., 6.) a panel első bekezdése a kérdés; a többi elmosódva látszik, és csak a tipp után
  válik olvashatóvá.
  Az iskola, a 600 diák és minden táblaérték kitalált: a lecke kódja generálja egy rögzített kezdőértékből (mag) a
  „### Adatok” alatti modellparaméterekből (évfolyamok, osztályok, létszám, lakókörzetek). Minden darabszám, arány,
  csoportméret a lecke számolása – a vásznon és a panelen nincs kézzel beírt eredmény. A „lánynevek” és a „fiúnevek”
  csak keresztnevek, vesszővel elválasztva; valódi személyre nem utalnak.
  A „#” jelek helyére a lecke számot ír: a számukat ne változtasd.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: lefuttatom
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp! Nézzük meg!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- kitalált bélyeg: kitalált adatok
- vitatott bélyeg: vitatott
- modellbecslés bélyeg: modellbecslés
- lánynevek: Anna, Réka, Zoé, Lili, Emese, Nóra, Flóra, Kata, Panna, Hanna, Villő, Luca, Dóra, Eszter, Sára, Petra, Csenge, Zsófia, Bianka, Kamilla
- fiúnevek: Márk, Máté, Dániel, Ábel, Olivér, Bence, Levente, Zsombor, Ádám, Bálint, Gergő, Botond, Marcell, Áron, Kristóf, Benedek, Noel, Zalán, Milán, Dávid
- lány érték: lány
- fiú érték: fiú
- körzet érték: #. körzet
- kód érték: D-#
- évfolyam érték: #. évf.
- törölt érték: –
- generált adat: a lecke kódja generálja (kitalált)
- név mező: név
- kód mező: kód
- születési dátum mező: születési dátum
- nem mező: nem
- osztály mező: osztály
- születési év mező: születési év
- hónap–nap mező: hónap, nap
- lakókörzet mező: lakókörzet
- közérzet mező: közérzet
- egyedi számláló: egyedi sor: # / # (#)
- egy diák felirat: egy diák

### Adatok
- évfolyamok száma: 4
<!-- forrás: kitalált példa (a lecke modellje: 4 évfolyamos gimnázium, 9–12. évfolyam) -->
- osztályok évfolyamonként: 6
<!-- forrás: kitalált példa -->
- osztálylétszám: 25 fő
<!-- forrás: kitalált példa -->
- lakókörzetek száma: 8
<!-- forrás: kitalált példa -->
- idősebbek aránya: 12 %
<!-- forrás: kitalált példa (modell: a diákok ennyi része egy évvel idősebb az évfolyam névleges korosztályánál) -->

## 1. Tippelj! Névtelen lett a tábla?
Egy iskolai kérdőív táblájából kitöröltük a neveket. Maradt a születési dátum, a nem és az osztály. Hány diák azonosítható egyértelműen, név nélkül is?

==Szinte mindenki.== Egy diákkal ritkán született valaki ugyanazon a napon az osztályában – és ha mégis, a nem többnyire szétválasztja őket. A sor név nélkül is egyetlen emberre illik.

### Feliratok
- tipp kérdés: Töröltük a neveket. Maradt: születési dátum, nem, osztály.
- tipp kérdés 2: A # diákból hány azonosítható egyértelműen?
- senki tipp: szinte senki
- fele tipp: nagyjából a fele
- mindenki tipp: szinte mindenki
- pötty felirat: egy pötty = egy diák (# pötty)
- neveket töröltük felirat: a nevet töröltük
- maradt felirat: a tábla első sorai – egy sor egy diák

## 2. Mi a személyes adat?
A **GDPR** az Európai Unió általános adatvédelmi rendelete. Szerinte **személyes adat** minden információ, amely azonosított vagy azonosítható emberre vonatkozik. Azonosítható az is, akit ==közvetett módon, több adat együtt== jelöl ki. Az egyenként ártatlan, együtt azonosító mezőket a szakirodalom **kvázi-azonosítónak** hívja.

> megjegyzés: A „mi a személyes adat?” alapjai: 5–6. évfolyam, 15. lecke (digitális lábnyom).

### Feliratok
- gdpr 4-1 hely: GDPR 4. cikk 1. pont – a rendelet hivatalos magyar szövegéből
- gdpr 4-1 idézet: „személyes adat”: azonosított vagy azonosítható természetes személyre („érintett”) vonatkozó bármely információ; azonosítható az a természetes személy, aki közvetlen vagy közvetett módon, különösen valamely azonosító, például név, szám, helymeghatározó adat, online azonosító vagy a természetes személy testi, fiziológiai, genetikai, szellemi, gazdasági, kulturális vagy szociális azonosságára vonatkozó egy vagy több tényező alapján azonosítható;
- kiemelés 1: „közvetlen vagy közvetett módon”
- kiemelés 2: „egy vagy több tényező alapján”
- közvetlen cím: közvetlenül: egy mező is elég
- közvetlen azonosító felirat: közvetlen azonosító
- közvetett cím: közvetett módon: több mező együtt
- kvázi-azonosító felirat: kvázi-azonosítók
- egyenként felirat: egyenként ártatlanok, együtt kijelölnek

## 3. A tömeg szűrése
Minden bekapcsolt mező **szűr**: a kiválasztott diák csoportjában csak az marad, aki abban is egyezik vele. Az osztály után {osztálylétszám} marad, a nem után kb. a fele, a születési évvel és nappal ==egyetlen pötty==. Kapcsold a mezőkártyákat, és kattints más pöttyökre is: mekkora a csoportjuk?

### Feliratok
- szűrés cím: Mezőnként szűrünk
- kiválasztott felirat: a kiválasztott diák – név nélkül
- csoport felirat: a csoportja: # fő
- egyedül felirat: egyedül áll a tömegben
- egyedi sáv felirat: egyedi ezekkel a mezőkkel: # / # diák
- első sorok felirat: a csoport első sorai (a név áthúzva: nincs a táblában)
- kattints pöttyre felirat: Kattints egy pöttyre vagy egy kártyára!
- következő mező gomb: + következő mező
- alaphelyzet gomb: mezők törlése

## 4. Hány diák egyedi?
Most az egész táblát nézzük: egy sor **egyedi**, ha a választott mezőkben senki mással nem egyezik. Az osztály és a nem együtt senkit sem jelöl ki. A születési dátum egymaga a többséget, ==a három mező együtt szinte mindenkit==. Kattints a mezőkészletekre, és hasonlítsd össze őket!

### Feliratok
- egyedi cím: Az egész tábla: hány sor egyedi?
- egyedi magyarázat: egyedi: a választott mezőkben senki mással nem egyezik
- egyedi jel felirat: egyedi sor
- van párja felirat: van párja
- oszlop érték: # diák (#)
- kattints oszlopra felirat: Kattints egy mezőkészletre!
- következő készlet gomb: következő mezőkészlet

## 5. Honnan tudjuk? Valódi vizsgálatok
Amerikai népszámlálási adatokon Sweeney (2000) azt találta, hogy az irányítószám, a nem és a születési dátum a lakosság {sweeney arány}-át egyedivé teszi; Golle (2006) ugyanerre {golle 1990}-ot kapott. ==A pontos arány vitatott, az irány nem.== Rocher és szerzőtársai (2019) modellje szerint {rocher jellemzők} jellemzővel szinte bárki visszaazonosítható.

> megjegyzés: Amerikai adatok – az arány országonként más.

### Feliratok
- vizsgálatok cím: Valódi vizsgálatok: irányítószám + nem + születési dátum
- vizsgálatok alcím: a lakosság hány százaléka egyedi ezekkel a mezőkkel?
- usa felirat: amerikai népszámlálási adatok – nem magyar
- golle 1990 jel: Golle, 1990: #
- golle 2000 jel: Golle, 2000: #
- sweeney jel: Sweeney, 1990: #
- sweeney cím: Sweeney (2000)
- sweeney mezők: 5 jegyű irányítószám, nem, születési dátum; 1990-es népszámlálás
- sweeney részlet: valószínűleg egyedi: # lakos a # közül
- sweeney forrás: Carnegie Mellon Egy., 2000
- golle cím: Golle (2006)
- golle mezők: ugyanezek a mezők, újraszámolva (1990, 2000)
- golle részlet: Az eltérést a szerző nem tudta megmagyarázni: az első vizsgálat módszerét nem ismerte részletesen.
- golle forrás: WPES-konferencia, 2006
- rocher cím: Rocher és mtsai (2019)
- rocher mezők: modell: demográfiai jellemzők, hiányos (mintavételezett) adathalmazban
- rocher részlet: # jellemzővel az amerikaiak ennyi része helyesen visszaazonosítható – becslés a modellből
- rocher forrás: Nature Communications, 2019

### Adatok
- sweeney arány: 87 %
<!-- forrás: L. Sweeney: Simple Demographics Often Identify People Uniquely. Carnegie Mellon University, Data Privacy Working Paper 3, Pittsburgh, 2000, 1. Abstract – https://dataprivacylab.org/projects/identifiability/paper1.pdf, lekérdezve: 2026-12-16 (a PDF teljes szövege megnézve) -->
- sweeney egyedi: 216 millió
<!-- forrás: ugyanott: „87% (216 million of 248 million)”, lekérdezve: 2026-12-16 -->
- sweeney népesség: 248 millió
<!-- forrás: ugyanott (1990-es amerikai népszámlálás összesítő adatai), lekérdezve: 2026-12-16 -->
- golle 1990: 61 %
<!-- forrás: P. Golle: Revisiting the Uniqueness of Simple Demographics in the US Population. WPES '06 (ACM Workshop on Privacy in the Electronic Society), Alexandria, 2006 – https://crypto.stanford.edu/~pgolle/papers/census.pdf, lekérdezve: 2026-12-16 (a PDF teljes szövege megnézve) -->
- golle 2000: 63 %
<!-- forrás: ugyanott, 1. fejezet és absztrakt („in 1990 (resp. 2000), only 61% (resp. 63%)”), lekérdezve: 2026-12-16 -->
- rocher arány: 99,98 %
<!-- forrás: L. Rocher, J. M. Hendrickx, Y.-A. de Montjoye: Estimating the success of re-identifications in incomplete datasets using generative models. Nature Communications 10, 3069 (2019) – https://www.nature.com/articles/s41467-019-10933-3, lekérdezve: 2026-12-16 (absztrakt és cikk; licenc: CC BY 4.0) -->
- rocher jellemzők: 15
<!-- forrás: ugyanott (absztrakt: „99.98% of Americans would be correctly re-identified in any dataset using 15 demographic attributes”), lekérdezve: 2026-12-16 -->

## 6. Tévhit: kód a név helyett
Tippelj: ha a név helyére kód kerül, anonim lesz az adat?

==Nem.== Ez **álnevesítés**: a kód a külön tárolt kulcstáblával visszaköthető, ezért a rendelet szerint az adat személyes marad. És kulcstábla nélkül is működik a szűrés: a kvázi-azonosítók egy pöttyre szűkítenek. **Anonim** csak az az adat, amely észszerűen nem köthető emberhez.

### Feliratok
- tévhit kérdés: A név helyére kód került. Anonim lett az adat?
- anonim tipp: igen, anonim
- személyes tipp: nem, még személyes adat
- kiadott tábla felirat: a kiadott tábla – név helyett kód
- kulcstábla felirat: kulcstábla – külön tárolva
- hozzáfér felirat: aki hozzáfér: kód → név
- elzárva felirat: elzárva
- nélküle is felirat: kulcstábla nélkül is: # fő
- álnevesítés pill: álnevesítés ≠ anonimizálás
- gdpr 26 hely: GDPR, (26) preambulumbekezdés – a hivatalos magyar szövegből
- gdpr 26 idézet: „Az álnevesített személyes adatok, amelyeket további információ felhasználásával valamely természetes személlyel kapcsolatba lehet hozni, azonosítható természetes személyre vonatkozó adatnak kell tekinteni.”
- elzár gomb: kulcstábla elzárása / feloldása

## 7. Általánosítás
Kiadás előtt **általánosíthatunk**: nap helyett hónap vagy év, osztály helyett évfolyam. A legkisebb csoport nő, az egyedi sorok fogynak. De ==minél általánosabb az adat, annál kevesebbet tudsz meg belőle==: a védelem és a hasznosság egymás ellen dolgozik. A ritka sor marad egyedi a legtovább.

### Feliratok
- általánosítás cím: Kiadás előtt: általánosítás
- dátum csúszka: születési dátum
- osztály csúszka: osztály
- dátum nap szint: teljes dátum
- dátum hónap szint: év és hónap
- dátum év szint: csak év
- dátum törölve szint: dátum törölve
- osztály szint: osztály
- évfolyam szint: évfolyam
- osztály törölve szint: osztály törölve
- ritka felirat: a ritka sor egyedi marad
- védelem cím: védelem
- legkisebb csoport felirat: legkisebb csoport: # fő
- egyedi sor felirat: egyedi sor: # / #
- részletesség cím: részletesség
- csoportok felirat: megkülönböztethető csoport: #
- log skála felirat: a sávok logaritmikus skálán
- golle valódi cím: Valódi adat (USA, 2000): irányítószám + nem + … – egyedi
- golle nap felirat: teljes dátum
- golle hónap felirat: év és hónap
- golle év felirat: csak év

### Adatok
- golle nap: 63,3 %
<!-- forrás: Golle 2006 (lásd fent), Table 1: „Fraction of the U.S. population uniquely identifiable by {gender, location, date of birth}”, 5 jegyű irányítószám, 2000-es népszámlálás, lekérdezve: 2026-12-16 -->
- golle hónap: 4,2 %
<!-- forrás: ugyanott, Table 1, „Year and month of birth”, lekérdezve: 2026-12-16 -->
- golle év: 0,2 %
<!-- forrás: ugyanott, Table 1, „Year of birth”, lekérdezve: 2026-12-16 -->

## 8. Mit tesz az adatkezelő?
Az **adatkezelő** dönti el, mire és hogyan kezeli az adatot. Csak a célhoz szükséges mezőt gyűjti (**adattakarékosság**), kiadás előtt általánosít, és ellenőrzi a legkisebb csoportot. **Adatbiztonság**: az adat védelme jogosulatlan hozzáférés és elvesztés ellen. ==Húzd a mezőket a helyükre!==

> megjegyzés: Kérdőívnél nézd meg: mi kötelező, és mire kell?

### Feliratok
- adatkezelő cím: Kiadás előtt: mit teszel a mezővel?
- cél felirat: a kérdőív célja: közérzet évfolyamonként és életkor szerint
- nem zóna: nem kéred
- nem alcím: a célhoz nem kell
- ált zóna: általánosítod
- ált alcím: év, évfolyam
- tart zóna: megtartod
- tart alcím: ezért van a kérdőív
- név kártya: név
- e-mail kártya: e-mail-cím
- lakcím kártya: lakcím
- diákigazolvány kártya: diákigazolvány-szám
- születési dátum kártya: születési dátum
- osztály kártya: osztály
- közérzet kártya: közérzet (1–5)
- pontszám felirat: # / # jó helyen
- húzd felirat: Húzd a kártyákat a helyükre!
- lépés 1 felirat: csak a szükséges mező
- lépés 2 felirat: általánosítás
- lépés 3 felirat: legkisebb csoport ellenőrzése
- lépés 4 felirat: + hozzáférés szerepkörhöz kötve
- megoldás gomb: Mutasd a megoldást

## 9. Összefoglaló: névtelen ≠ anonim
Név nélkül is azonosít, ha több hétköznapi mező együtt szűr. A kód a név helyett csak álnevesítés: az adat személyes marad. ==Anonim csak az, ami észszerűen nem köthető emberhez.== Az általánosítás a csoportokat növeli, a részletességet csökkenti. **Információvédelem**: gondoskodni arról, hogy az információ csak ahhoz jusson el, akinek szól.

### Feliratok
- összefoglaló cím: Névtelen ≠ anonim
- összegzés fő: # fő
- össz álnevesítés cím: álnevesítés: kód + kulcstábla
- össz álnevesítés szöveg: A kulcstáblával visszaköthető, a kvázi-azonosítók nélküle is szűrnek: az adat személyes marad.
- össz anonim cím: anonim adat
- össz anonim szöveg: Észszerűen nem köthető emberhez. Ehhez a kvázi-azonosítókat is általánosítani kell és a legkisebb csoportot ellenőrizni – de ez sem mindig elég.
- össz általánosítás cím: általánosítás: védelem ↔ részletesség
- össz k felirat: legkisebb csoport: # fő
- össz csoport felirat: csoport: #

<!--
  Tanári megjegyzések és források:
  - KITALÁLT PÉLDA: az iskola, a 600 diák, a nevek (csak keresztnevek), az osztályok, a lakókörzetek, a kódok és a
    közérzet-válaszok kitaláltak; a lecke kódja generálja egy rögzített kezdőértékből (a „kitalált adatok” bélyeg
    jelzi). A születési dátumok modellje: a (9 + g). évfolyam névleges korosztálya (2011 − g). szeptember 1-jétől egy
    év, a diákok „idősebbek aránya” része egy évvel idősebb. Ez nem valódi korösszetétel, csak hihető szóródás.
  - Minden arány, csoportméret és darabszám a lecke számolása (L.checks: a csoportosítás és a páronkénti összevetés
    ugyanazt az egyedi-számot adja). Más kezdőértékkel a számok kicsit mások, a kép ugyanaz: a születési dátum + nem +
    osztály 25 fős osztályokban szinte mindenkit egyedivé tesz.
  - GDPR = az Európai Parlament és a Tanács (EU) 2016/679 rendelete (általános adatvédelmi rendelet), CELEX
    32016R0679. A vásznon idézett szövegek szó szerint a hivatalos magyar változatból: HL L 119., 2016. 5. 4., és az
    egységes szerkezetű szöveg (C1–C3 helyesbítésekkel, CELEX 02016R0679-20160504) – a 4. cikk 1. és 5. pontja a
    kettőben azonos. Letöltve a Kiadóhivatal adattárából (publications.europa.eu, a CELEX-azonosítóval),
    2026-12-16; az eur-lex.europa.eu aznap gépi lekérésre üres oldalt adott.
    - 4. cikk 5. pont: „„álnevesítés”: a személyes adatok olyan módon történő kezelése, amelynek következtében további
      információk felhasználása nélkül többé már nem állapítható meg, hogy a személyes adat mely konkrét természetes
      személyre vonatkozik, feltéve hogy az ilyen további információt külön tárolják, és technikai és szervezési
      intézkedések megtételével biztosított, hogy azonosított vagy azonosítható természetes személyekhez ezt a
      személyes adatot nem lehet kapcsolni;”
    - (26) preambulumbekezdés (az anonim adatról): „Az adatvédelem elveit ennek megfelelően az anonim információkra
      nem kell alkalmazni, nevezetesen olyan információkra, amelyek nem azonosított vagy azonosítható természetes
      személyre vonatkoznak, valamint az olyan személyes adatokra, amelyeket olyan módon anonimizáltak, amelynek
      következtében az érintett nem vagy többé nem azonosítható.” – ugyanez a bekezdés szerint az azonosíthatóság
      megítélésekor az összes objektív tényezőt (költség, idő, elérhető technológia) figyelembe kell venni; a lecke
      „észszerűen nem köthető emberhez” fordulata ennek parafrázisa, nem jogi definíció.
    - 5. cikk (1) c): az adatoknak „a szükségesre kell korlátozódniuk („adattakarékosság”)”.
    - Jogi tanácsot a lecke nem ad; jogkövetkezményről, bírságról nem szól. A konkrét adatkezelés megítélése mindig
      a célon, a jogalapon és a körülményeken múlik.
  - VITATOTT SZÁM (tartomány, két forrás): ugyanarra a három mezőre (5 jegyű irányítószám, nem, teljes születési
    dátum) Sweeney (2000) 87 %-ot (1990), Golle (2006) 61 %-ot (1990) és 63 %-ot (2000) kapott; Golle az eltérést nem
    tudta megmagyarázni, mert az első vizsgálat adatgyűjtésének és elemzésének részletei nem ismertek. A lecke a
    61–87 %-os tartományt „vitatott” bélyeggel mutatja. Mindkét PDF teljes szövegét megnéztük (2026-12-16).
  - Rocher és mtsai (2019) száma MODELLBECSLÉS (generatív kopula-modell, 210 populáción validálva): „99.98% of
    Americans would be correctly re-identified in any dataset using 15 demographic attributes” (saját fordításban: az
    amerikaiak 99,98 %-a helyesen visszaazonosítható lenne bármely adathalmazban 15 demográfiai jellemző alapján). Ez
    más kérdés, mint a népszámlálási egyediség – a lecke ezért külön kártyán, „modellbecslés” bélyeggel mutatja. A cikk
    CC BY 4.0 licencű; a lecke csak a számot és a saját összefoglalóját közli.
  - Golle (2006) 1. táblázata (2000-es népszámlálás, 5 jegyű irányítószám + nem mellett): csak születési év 0,2 %,
    év és hónap 4,2 %, teljes dátum 63,3 % egyedi; megyei szinten 0,0 %, 0,2 %, 14,8 %. A 7. lépés kártyája az
    irányítószámos sort mutatja: a valódi adaton is így hat az általánosítás.
  - A „k-anonimitás” szakszó (Sweeney, L.: k-Anonymity: A Model for Protecting Privacy. International Journal on
    Uncertainty, Fuzziness and Knowledge-Based Systems 10(5), 2002, 557–570) a vásznon „legkisebb csoport” néven
    szerepel. Ha a kiadott táblában minden csoport legalább k fős, a tábla k-anonim; a lecke csúszkája ezt a k-t
    mutatja. Ismert korlát: ha egy csoport minden tagja ugyanazt válaszolta, a válasz a csoportból is kiderül – ezért
    „ez sem mindig elég”.
  - A „kvázi-azonosító” a szakirodalom szava (angolul quasi-identifier), a rendelet nem használja; a rendelet
    „közvetett” azonosításról beszél.
  - MODELL-egyszerűsítések: a „védelem” sáv a legkisebb csoport mérete, a „részletesség” sáv a megkülönböztethető
    csoportok száma – mindkettő logaritmikus skálán; ezek szemléltető mérőszámok, nem szabványos mutatók. A valódi
    kiadás előtti értékelés ennél több szempontot néz (pl. ritka válaszok, más nyilvános adatokkal való
    összekapcsolhatóság, a kiadás címzettje).
  - A lecke az adatkezelő szemszögéből beszél: nem mutat valódi adatbázist, valódi összekapcsolást, és nem ad lépéseket
    valódi emberek visszaazonosításához. Az amerikai irányítószám 5 jegyű és kisebb területet jelöl, mint egy magyar
    4 jegyű irányítószám általában – a számok nem vihetők át magyar adatra.
  - A 8. lépés „helyes” zónái a kitűzött célhoz (közérzet évfolyamonként és életkor szerint) tartoznak; más célnál más
    a jó döntés (pl. ha a válaszadót később értesíteni kell, kell elérhetőség – de azt a kiadott táblába akkor sem
    tesszük).
  > tervjavítás: a brief mezőkártyái közt „irányítószám-körzet” szerepel; a lecke kitalált „lakókörzetet” (1–8.) használ, hogy
    valódi magyar irányítószám (valódi település) ne jelenjen meg. A 7. lépés „évtized” szintje 14–18 éveseknél
    értelmetlen (mindenki ugyanabba az évtizedbe esne) – helyette „dátum törölve”. A brief a GDPR 4. cikk 5. pontját is
    idézendőnek jelöli; a vászon a (26) preambulumbekezdés álnevesítésről szóló mondatát idézi (rövidebb, és pont a
    tévhitet cáfolja), a 4. cikk 5. pont szövege fent, a tanári megjegyzésben áll. A brief *(részben)* jelű számai
    (Sweeney 87 %, 216/248 millió; Golle 61 % és 63 %; Rocher 99,98 %, 15 jellemző, Nature Communications 10, 3069)
    az elsődleges forrásban megnézve helyesek.
  - Kapcsolódás: digitális lábnyom, „mi a személyes adat?” – 5–6. évfolyam 15. lecke; profil és ajánló – 7–8.
    évfolyam 14. lecke; digitális személyazonosság, elektronikus aláírás – 9–10. évfolyam 6. lecke; adattábla,
    jogosultság, szerepkörök – 9–10. évfolyam 17. lecke.
-->

<!-- licenc: a valódi számok (Sweeney 2000; Golle 2006; Rocher és mtsai 2019, CC BY 4.0) tények, a cikkek megnevezésével; a GDPR-szöveg hivatalos uniós jogszabály (szó szerint idézve); minden táblaadat kitalált. -->

<!-- Szakmai ellenőrzés: adatvédelmi szakember vagy jogász, dátum: –, ajánlás verziója: – (még nincs lektorálva: a személyes adat, az álnevesítés és az anonim adat GDPR szerinti megfogalmazása a panelen és a vásznon; az azonosíthatósági számok (Sweeney, Golle, Rocher) értelmezése és a „vitatott” tartomány; a 8. lépés zónái; hogy a lecke nem ad útmutatót valós adat visszaazonosításához) -->
