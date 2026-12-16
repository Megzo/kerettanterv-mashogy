# Pilot: Digitális kultúra 11. (gimnázium, 4 évfolyamos) – a leckesor terve

tantárgy: Digitális kultúra · évfolyam: 11.

Forrás: [`kerettanterv/digitalis-kultura/11.md`](../../kerettanterv/digitalis-kultura/11.md) és
[`_bevezeto-9-11.md`](../../kerettanterv/digitalis-kultura/_bevezeto-9-11.md) (NAT 2020, Digitális kultúra 9–11.
évfolyam, Oktatási Hivatal, `Digitalis_kultura_K.docx`, letöltve 2026-11-12; a 11. évfolyam 8 témakör, 68 óra). Az
idézőjeles kerettanterv-sorok szó szerint onnan valók, a forrás elírásaival együtt (7.2). A zárójeles szám (pl. „(6.)”)
jelzi, ha az idézet nem a lecke fő témaköréből jön.

A lecke-formátumot a [`leckek/SZERZODES.md`](../../leckek/SZERZODES.md) határozza meg, ezekkel a fejezetekkel:
- 1–10., 16.;
- 19. (Digitális kultúra 5–6.), 28. (Digitális kultúra 7–8., a „Karbantartás 2” md5-jeivel), 30. (Digitális kultúra 9–10.);
- **35.** (Digitális kultúra 11.) – ez a terv 8. fejezete.

Előzmény a [`pilot/digitalis-kultura-9-10/terv.md`](../digitalis-kultura-9-10/terv.md) (ott épült a `DigCode` és a
`DigSheet` v1.2). A párhuzamos, egy hullámos gyártás mintáját a [`pilot/termeszettudomany-11/terv.md`](../termeszettudomany-11/terv.md)
és a [`pilot/tortenelem-11-12/terv.md`](../tortenelem-11-12/terv.md) adja.

> A terv írásakor a felhasználó nem volt elérhető. A döntéseket indoklással rögzítjük (**Döntés:** jelölés), hogy
> átnézéskor egyenként felülbírálhatók legyenek.
>
> **A tényadatok státusza:**
> - *(ellenőrizve)*: elsődleges vagy hivatalos forrásban megnézve **2026-12-16**-án (a forrás a sor végén);
> - *(részben)*: csak keresési összefoglaló, kivonat vagy másodlagos forrás alapján (a kiadói oldalak – Springer,
>   Nature, PMC, eur-lex – aznap gépi lekérésre nem adtak tartalmat); gyártáskor nyisd meg az elsődlegeset;
> - *(ellenőrizendő)*: nincs megerősítve; a lecke csak forrással írhatja ki, különben kihagyja;
> - *(saját számolás)*: a terv Pythonnal (3.14) számolta; a lecke a kódjában újraszámolja, és `L.checks()`-szel
>   összeveti – **ellenőrző érték**, nem a `.md`-be másolandó adat;
> - *(modell)*: a lecke didaktikus modellje – „modell” bélyeg, a lépés kimondja, mit hagy el;
> - *(kitalált példa)*: szemléltető adat – „kitalált” bélyeg, a `.md`-ben is így jelölve.
>
> **A brief nem megbízható forrás.** A korábbi sorozatokban a briefek kb. 70 %-ában találtak hibát a gyártók
> (`pilot/digitalis-kultura-9-10/METRIKAK.md`: 11 tervhiba 17 leckében; tört 11–12: 16/17). Ez a terv ezért **kevés
> kész számot ad**: ahol a lecke saját modellel számol (rendezés, keverés, kimutatás, összekapcsolás), a brief nem ad
> eredményt („a modellből számolandó”); a modulképességet a modulblokk fejléce alapján írtuk le (4.2), nem emlékezetből –
> mégis: **a gyártó minden állítást, nevet, számot és modulképességet maga ellenőriz**, és az eltérést `> tervjavítás:`
> sorban jelzi.

> **Kapcsolat a meglévő sorozatokkal.** A **Digitális kultúra 5–6., 7–8. és 9–10.** (3 × 17 lecke) az előzmény. A 11.
> évfolyam ugyanazokat a `Dig…` modulokat használja, a kész kulcsvizuálokat **nem ismétli**, hanem `> megjegyzés:`-ben
> hivatkozik rájuk („dk 7–8/NN”):
>
> | Kész lecke | ott | itt (11.) |
> |---|---|---|
> | dk 7–8/02 típusalgoritmusok | összegzés, megszámlálás, maximum (0-ról induló bajnok!), eldöntés, másolás blokknyelven | a típusalgoritmust **nem** tanítjuk újra; a **kétdimenziós lista** és a **lépésenkénti finomítás** az új (01) |
> | dk 7–8/01 bináris keresés | felezés, lépésszám, „kétszer annyi szám – kétszer annyi kérdés?” | **rendezés** lépésszáma, négyzetes ↔ n · log n, hatékonyságvizsgálat (02) – a felezésre egy mondat |
> | dk 9–10/01–04 (DigCode) | értékadás, típus, lebegőpontos szám, elágazás + teszttábla, lista mint hivatkozás | 2D lista és csendes negatív index (01), invariáns és tesztadat-előállítás (03), eseménykezelő függvény (04) |
> | dk 9–10/05 forgalmi dugó | szimuláció, objektum, paraméter, kezdőérték (mag) | **hipotézis vizsgálata** szimulációval (permutációs próba), a mag mint reprodukálhatóság (05) |
> | dk 9–10/03 elágazás-teszt | határeset, tesztválasztás | – (a teszttáblát nem ismételjük; 01, 03 a **tesztadat előállítását** mutatja) |
> | dk 5–6/15 lábnyom, dk 7–8/14 ajánló | aktív–passzív lábnyom, profil, „mi a személyes adat?” | **név nélkül is azonosítható**: kvázi-azonosító, álnevesítés ↔ anonimizálás (06) |
> | dk 9–10/07 app-engedélyek | engedély, homokozó, kártevő | – (nem ismételjük); a mobil témakörben a **kezelőfelület ergonómiája** (07) |
> | dk 9–10/12 akadálymentesség | képernyőolvasó, kontraszt, kisegítő lehetőségek | a **célméret** mint akadálymentességi követelmény egy mondatban (07) |
> | dk 5–6/10–11, dk 9–10/08–09 | formázás, stílus, elválasztás, körlevél, hosszú dokumentum | a **sorkizárás algoritmusa** (08); **közös szerkesztés**, változáskövetés, verzió (09) |
> | dk 7–8/11–13, dk 9–10/15–16 (DigSheet) | hivatkozás, rendezés, szűrés, HA, szimuláció, formátum, dátum, FKERES, SZUMHA | **importálás** és típusfelismerés (10), **kimutatás** és adattisztítás (11), **pontdiagram**, trendvonal (12) |
> | dk 9–10/17 adatbázis | adattábla, rekord, mező, típus, ÉS/VAGY/NEM, nézet, jogosultság, egy lépés összesítés | **táblakapcsolat** (13), **összekapcsolás** (14), **összesítő lekérdezés** (15), **módosítás és hivatkozási épség** (16) |
> | dk 7–8/17 tömörítés, dk 5–6/17 számítógép | tömörítés, bit, bájt, a gép részei | **szinkronizálás ≠ mentés**, felhő-jogosultság (17) |
>
> Más sorozatok: **matek 9–10/14** (8. lépés: korreláció ≠ ok-okozat – a 12 hivatkozza), **matek 11–12/14** (Simpson-
> paradoxon, súlyozott átlag – a 11 és a 15 **nem** ismétli), **matek 9–10/15** (Monte-Carlo, valószínűség – a 05
> hivatkozza), **tt 11/01** (kontrollcsoport, sorsolás – a 05 hivatkozza; a TT-11 sorozat e terv írásakor készül),
> **matek 11-12/07** (DigSheet a kamatszámításban).

---

## 0. Döntések (átnézendő)

1. **Döntés: 17 lecke**, az óraszám arányában (68 óra / 17 = 4 óra leckénként), mind a 8 témakörre legalább egy:

   | Témakör (óra) | Leckék | Óra/lecke |
   |---|---|---|
   | 1. Algoritmizálás, formális programozási nyelv használata (20) | 01, 02, 03, 04, 05 | 4 |
   | 2. Információs társadalom, e-Világ (4) | 06 | 4 |
   | 3. Mobiltechnológiai ismeretek (4) | 07 | 4 |
   | 4. Szövegszerkesztés (4) | 08 (+09: változáskövetés, verzió) | 4 |
   | 5. Online kommunikáció (2) | 09 | 2 |
   | 6. Táblázatkezelés (12) | 10, 11, 12 | 4 |
   | 7. Adatbázis-kezelés (20) | 13, 14, 15, 16 | 5 |
   | 8. A digitális eszközök használata (2) | 17 | 2 |

   - A két nagy témakör (algoritmizálás, adatbázis-kezelés: 40 óra) kilenc leckét kap; az adatbázis-kezelés négyet,
     mert a 11. évfolyam **új eleme** a strukturált adatbázis-kezelés (sávbevezető), és négy önálló mechanizmus van
     benne (kapcsolat, összekapcsolás, összesítés, épség).
   - **A szövegszerkesztés animálható** – de nem a kezelése. A két mechanizmus, amely a 9–10.-ben nem volt: a
     **sorkizárás algoritmusa** (tipográfia, 08) és a **közös szerkesztés** (változáskövetés, verzió, 09). A sablon,
     formanyomtatvány, irodalomjegyzék és ábrajegyzék beszúrása gyakorlat (7.1).
   - **Az online kommunikáció (2 óra)** a 09-et kapja (kollaboráció a felhőben): a „közösen használt dokumentum” és a
     „változások követése” a 4. témakör szava, a „kollaboráció, kooperáció, csapatmunka” és a „felhőalkalmazások
     használata” az 5.-é. A fejléc **5.** témakör, hogy az 5. témakör ne maradjon lecke nélkül az indexben; a 4.
     témakör a 08-at kapja. *Átnézendő:* a 09 fejléce lehet 4. is – akkor az 5. témakör üres.
   - **Elvetett ötletek** (7.3 tartalék): típusalgoritmusok közérdekű adatsoron (a dk 7–8/02 tévhitszinten is lefedi,
     a „0-ról induló bajnokot” is), laterális olvasás (a dk 5–6/16 8. lépése érinti), adatbázis-index (a dk 7–8/01
     felezésének ismétlése lenne).

2. **Döntés: 17 évesek, `"maxWords": 55`**. Egy lépés egy gondolat; a kerettanterv „Fogalmak” szava első
   előfordulásakor **félkövér**, egy mondatos definícióval. Szak- és szabványnév (CSV, SQL, UTF-8, WCAG, GDPR) a
   panelen állhat, első előforduláskor magyarázva. A 11. évfolyam a közép- és emelt szintű érettségire is készít
   (sávbevezető) – a fogalmak nevét a kerettanterv szavával írjuk (rekord, mező, lekérdezés, jelentés, kapcsolat), a
   szakirodalmi szinonimát (elsődleges kulcs, idegen kulcs, hivatkozási épség) első előforduláskor zárójelben.

3. **Döntés: programozás – a dk 9–10 Python-részhalmaza a `DigCode` v1.0-val** (01–05). Kulcsszó angolul, azonosító
   ékezet nélküli magyar szó, a program **valóban fut**, minden kiírt kimenet az értelmezőből jön. Ami a DigCode-ból
   hiányzik (osztály, `import`, `random`, attribútum), azt a lecke **nem** a modulban pótolja:
   - véletlen helyett a Python-kódban álló **saját lineáris kongruens generátor** (`x = 16807 * x % 2147483647`) – így
     a „kezdőérték” (mag) a kódban látható (03, 05);
   - osztály és eseménykötés helyett `DigCode.static` (látszik, nem fut) + a lecke saját szimulációja ugyanazzal a
     szabállyal (04);
   - nagy futás (1000 keverés, 10⁶ elem rendezése) a lecke saját JS-kódjában, a DigCode-futással kis bemeneten
     `L.checks()`-szel összevetve (02, 03, 05).

4. **Döntés: lekérdezés – kártyán, és mellette egy sor SQL.** Az adatbázis-leckékben (13–16) a lekérdezés elsődleges
   alakja a **lekérdezés-kártya** (mezők, táblák, feltétel, csoportosítás, rendezés – a dk 9–10/17 lekérdezés-építőjének
   folytatása). Egy kapcsolóval megjelenik a **szöveges alakja** egyetlen SQL-mondatként (`SELECT … FROM … WHERE …`):
   az SQL szabványos (ISO) lekérdezőnyelv, nem termék, és az érettségi gyakorlatában is előfordul *(ellenőrizendő: az
   érettségi követelmény pontos szövege – a lecke nem állítja, hogy kötelező)*. Kulcsszó angolul, nagybetűvel; tábla- és
   mezőnév ékezet nélküli magyar szó. A lekérdezést a lecke **saját motorja** futtatja; minden kiírt sor és szám a
   motorból jön. Adatbázis-kezelő program neve, kezelőfelülete, ikonja nincs. *Átnézendő:* ha a felhasználó nem kér
   SQL-t, a kapcsoló elhagyható (a briefek nem épülnek rá).

5. **Döntés: teljesen párhuzamos gyártás, egyetlen hullám** (4.4). Nincs gazdalecke, nincs új közös modul, nincs
   modulbővítés; a leckék nem függnek egymástól. Meglévő modul csak **bájtra azonosan**, md5-tel (4.1). Új rajzoló a
   lecke saját kódjában, `JELÖLT` blokkban, leckénként legfeljebb kettő, **a terv által kiosztott, egyedi `Dig…`
   névtérrel** (4.3) – a korábbi sorozatokban két gyártó néha ugyanazt a nevet választotta.

6. **Döntés: a meglévő modul hiányát a lecke kerüli meg** (a 9–10 METRIKAK „Ismert hiányok” listája – 4.2 végén):
   - `DigSheet.fn(név, impl)` – a modul **nyilvános bővítési pontja**: a lecke saját függvényt vehet fel a katalógusba
     (`KORREL`, `METSZ`, `KIMETSZ`) a modul módosítása nélkül; ez nem modulbővítés;
   - a `DigSheet.view` nem tud sorablakot és oszloprejtést → a lecke a megjelenítendő sorokból **külön, kis
     `DigSheet`-et** hoz létre (a nagy adat a lecke saját tömbje).

7. **Döntés: nincs márka, nincs valódi személy, nincs valódi adatbázis-tartalom** (1.3). Minden tábla-, menetrend-,
   kérdőív- és mérési adat **kitalált** (seedelt, a lecke kódja generálja), vagy szabadon közölhető (Anscombe-adatsor,
   1.4). Valódi program, szolgáltatás, cég neve, logója, képernyőképe a vásznon és a panelen nincs; a valódi esetet
   (génnevek dátummá alakulása) a panel program megnevezése nélkül, a tanári megjegyzés forrással mondja el.

8. **Döntés: lektor.** Kötelező (`"review"`): **06** (személyes adat, GDPR – adatvédelmi szakember vagy jogász) és
   **17** (kártevő, mentés, jogosultság – online biztonsági / adatbiztonsági szakember). Ajánlott: 02, 04, 05, 07, 08,
   09, 13 (2. fejezet, lektortábla). Spec: kötelezőnél `"review": ["<szerep>"]`, ajánlottnál `"review": ["<szerep>
   (ajánlott)"]` – mindkettőhöz a `.md` végén a `Szakmai ellenőrzés` blokk (a 9–10-ben az ügynökök ezt eltérően
   kezelték: egységesítés).

9. **Döntés: MI nincs a sorozatban.** A kerettanterv 11. évfolyama nem nevezi meg; a „személyi asszisztens” (5.
   témakör, Fogalmak) nem kap leckét. Ha egy lecke említi, a 28. fejezet MI-szabályai érvényesek (nincs emberi ige,
   nincs hype, nincs vészjóslás, két oldal).

10. **Döntés: slugok** a repóban egyediek (a `leckek/*/`, a `pilot/*/terv.md` és a `build/qa/` mappáival összevetve
    2026-12-16-án; a QA-mappa `build/qa/<NN-slug>/`).

11. **Döntés: az index – a B1–B2 javítás már a `tools/build_index.py`-ban van** (5. fejezet, a scratch-próba
    eredményével): a „11” évfolyam a „11–12” oszlopba, a „11” sávú, modul nélküli sorokhoz illeszkedik. A DK-11 leckék
    a gyártás után commitolhatók; `tools/`-javítás nem kell.

---

## 1. Bevezető

A sorozat **17 leckéje** a 17 éveseknek szól. A sávbevezető szerint a 11. évfolyamon „új elemként jelenik meg a
strukturált adatbázis-kezelés”, és „fontos szerepet kell kapniuk az olyan összetett problémák digitális eszközökkel
történő megoldásának, amelyek akár egy munkahelyen, akár egy felsőoktatási intézményben végzett kutatómunka során
felmerülnek”. A ritmus a korábbi sorozatoké: **Tippelj! → lefuttatom → magyarázat**. A 11. többlete: a diák **nagy
adatot és több szereplős rendszert** lát működni (több tábla, több szerkesztő, több eszköz, ezer futás), és a hiba
gyakran **csendes**: nincs hibaüzenet, csak rossz eredmény.

Formátum: 1920×1080-as színpad, 8–9 lépés, világos papírháttér, panel lépésenként **legfeljebb 55 szó**, az utolsó
lépés összefoglaló **képben**.

### 1.1 Hol ad egy animáció *valódi* belátást ebben a sávban?

| Belátás | Miért kell hozzá animáció | Lecke |
|---|---|---|
| A rács szélén a negatív index nem hibát ad, hanem csendben a túloldalt olvassa | a szomszédszámláló a sarokcellán lefut, a keret a rács túlsó szélére „ugrik” | 01 |
| Kétszer annyi adat négyszer annyi munka – vagy alig több | két rendező verseny közben, lépésszámláló; a lépésszám–méret görbe | 02 |
| A véletlenül összekevert tili-toli fele kirakhatatlan | ezer keverés, a kirakó dönt; az inverziók paritása lépésről lépésre változatlan | 03 |
| Az eseménykezelőt senki sem hívja – a program vár | kattintás → eseménysor → kezelő fut; a szövegmező „2”-je szöveg | 04 |
| Ekkora különbség a véletlenből is kijöhet? | a csoportcímkék ezerszer összekeverve; a különbségek hisztogramja és a mért érték helye | 05 |
| Név nélkül is egyedül állsz a tömegben | 600 kitalált diákból három mező után egy pötty marad | 06 |
| A kicsi, közeli gomb ugyanolyan nehéz, mint a nagy, távoli | a saját kattintásaid pontfelhője az egyenesre ül | 07 |
| A sorkizárt bekezdés lyukai nem a betűből, hanem a sortörés módjából jönnek | soronként mohó ↔ egész bekezdést mérlegelő tördelés, a szóközök színezve | 08 |
| Két ember ugyanabban a mondatban – és a két gépen más szöveg lesz | két művelet két sorrendben; a hely eltolása után azonos szöveg | 09 |
| A CSV-ben nincs típus – az importáló találgat | ugyanaz a nyers szöveg három beállítással három táblázat | 10 |
| Tízezer sorból egy kis táblázat – és egy szóköz új osztályt nyit | a sorok a csoportjukba repülnek; „9.a” és „9.a ” két kupac | 11 |
| Ugyanaz az átlag, szórás, korreláció – négy teljesen más adat | négy táblázat, egyforma statisztika, aztán a négy pontdiagram | 12 |
| Egy névváltozás 1 cella vagy 40 cella | redundáns tábla kiemelt ismétlésekkel → felbontás kapcsolt táblákra | 13 |
| Az összekapcsolás csendben elhagy vagy megsokszoroz sorokat | a kapcsolómező szerinti vonalak, az eredmény sorszáma élőben | 14 |
| Szűrés előtte vagy utána: más eredmény | a lekérdezés-folyam lépései, a csoportok átlaga a szűrés két helyén | 15 |
| Egy törlés lavinát indít – vagy árvákat hagy | szülő–gyerek rekordok vonalakkal; tiltás ↔ kaszkád ↔ árva | 16 |
| A szinkronizálás a hibát is lemásolja | három eszköz és a felhő: a törlés és a titkosított fájl mindenhová átmegy, a leválasztott mentés nem | 17 |

### 1.2 Kiválasztási elv

1. **Mechanizmus, nem kezelés.** Minden lecke egy működő modellt futtat (értelmező, rendező, kirakó, importáló,
   lekérdezőmotor, tördelő, szinkronizáló); menüút, gyorsbillentyű, programfelület nincs (19., 28. fejezet).
2. **Csendes hiba.** A 11. évfolyam tipikus hibája nem a hibaüzenet, hanem a hihető, rossz eredmény (negatív index,
   rossz kapcsolómező, típusfelismerés, szűrés helye) – a tévhit-lépés ezt futtatja le.
3. **Nem ismétel** – a dk 5–6, 7–8, 9–10 és a matek-sorozatok kész kulcsvizuálját a lecke csak hivatkozza (fenti tábla).
4. **Önállóan gyártható** – minden lecke egymaga kész; a kapcsolatok csak szövegesek.

### 1.3 Szerkesztői elvek

A 19., 28. és 30. fejezet szabályai **érvényesek**. Kiegészítések:

- **Nincs márka- és termékreklám.** Általános fogalom („táblázatkezelő”, „adatbázis-kezelő”, „felhőtárhely”,
  „közös szerkesztésű dokumentum”), nem egy program kezelőfelülete. Ha konkrét nyelv vagy formátum kell, szabad és
  szabványos: Python-részhalmaz (01–05), SQL (13–16), CSV (10), a WCAG (07). Programnév a vásznon és a panelen nincs; a
  tanári megjegyzésben forrásként, semlegesen.
- **Nincs személyes adat.** Minden név kitalált keresztnév vagy „olvasó 17”-jellegű azonosító; minden adattábla
  seedelt, kitalált („kitalált” bélyeg). Valós iskola, település, e-napló, menetrend-szolgáltató neve nincs. A 06
  kitalált populáción mutatja meg az azonosíthatóságot.
- **Adatvédelem, biztonság (06, 17): nincs „hogyan törj fel”.** A 06 az adatkezelő szemszögéből beszél (mit kell
  kiadás előtt tenni), valódi adatbázis összekapcsolását nem tanítja; a 17-ben a kártevő csak hatásában jelenik meg
  (a titkosított fájl szinkronizálódik), terjedési mód, technikai részlet, váltságdíj-fizetés módja nincs. Hangnem:
  tájékoztat, nem ijesztget; nincs „hacker”-alak, sötét kapucni, figyelő szem.
- **Segítségkérés:** a 17-ben (kártevő): „Kérj segítséget egy felnőttől vagy az iskola informatikusától.” – a 19.
  fejezet mondatának 17 évesekhez igazított változata. Kék Vonal nincs (bántalmazás, zsarolás egyik leckében sem
  témája).
- **Jog (06, 17).** Jogi tanács nincs; a GDPR-t a panel „a rendelet szerint” keretben, egy definícióval idézi (a
  hatályos magyar szöveg gyártáskor, eur-lex-ből, szó szerint); jogkövetkezmény, bírság nincs.
- **Statisztika (05, 12).** A p-érték helyett a panel azt mondja, amit a szimuláció mutat („ezer keverésből ennyi
  adott legalább ekkora különbséget”); „bizonyítja”, „igazolja” szó nincs. Lektor ajánlott.
- **Gépre nem mondunk emberi igét** (28. fejezet): a program **végrehajt, összehasonlít, találgat (típust felismer)**;
  az importáló nem „érti”, a lekérdezés nem „tudja”.
- **Szerzői jog.** Minden kép saját canvas-rajz; minta-szöveg (08, 09) saját mondat; minta-táblázat saját adat. Az
  Anscombe-adatsor számai tények (nem szerzői mű), a cikkre hivatkozással.

### 1.4 Adatforrások és licencek

| Adat | Forrás | Licenc / feltétel | Lecke |
|---|---|---|---|
| Anscombe-négyes (4 × 11 pont) | Anscombe, F. J.: Graphs in Statistical Analysis. *The American Statistician* 27(1), 1973, 17–21 | számadat, nem szerzői mű; a cikk megnevezésével *(részben – a számok a terv ismeretéből, a közölt statisztikákkal egyeznek; gyártáskor a cikkel vagy az R `datasets::anscombe` leírásával vesd össze)* | 12 |
| WCAG 2.2, 2.5.8 sikerkritérium | W3C, *Understanding SC 2.5.8 Target Size (Minimum)*, https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html | W3C-dokumentum, idézhető hivatkozással *(ellenőrizve)* | 07 |
| Azonosíthatósági arányok | Sweeney 2000; Golle 2006; Rocher, Hendrickx & de Montjoye 2019 (3. fejezet, 06) | csak a közölt számok, idézéssel *(részben)* | 06 |
| Génnevek dátummá alakulása | Ziemann, Eren & El-Osta 2016; Bruford et al. 2020 (3. fejezet, 10) | csak a közölt számok, idézéssel *(részben)* | 10 |
| 3-2-1 mentési szabály | Ruggiero & Heckathorn: *Data Backup Options*, US-CERT, 2012 | amerikai kormányzati kiadvány, hivatkozással *(részben)* | 17 |
| Minden más tábla | a lecke kódja generálja, maggal | kitalált – „kitalált” bélyeg | mind |

Fotó, képernyőkép, logó, más grafikonja **nincs**; minden vizuál saját rajz.

---

## 2. A leckék

| # | Slug | Cím | Témakör | Fő modulok | `JELÖLT` (4.3) | Nehézség | Lektor |
|---|---|---|---|---|---|---|---|
| 01 | `01-aknakereso` | Hogyan számolja ki az aknakereső a szomszédos aknákat? – kétdimenziós lista, lépésenkénti finomítás, függvény, tesztelés | 1 | TtTipp, DigCode, MatGraf | `DigGrid` | 2 | – |
| 02 | `02-rendezes-hatekonysag` | Ha tízszer annyi az adat, tízszer tovább tart a rendezés? – rendezőalgoritmusok, lépésszám, hatékonyságvizsgálat | 1 | TtTipp, DigCode, BioPlot | `DigSortRace` | 3 | ajánlott |
| 03 | `03-tili-toli` | Miért nem rakható ki minden összekevert tili-toli? – vektor, invariáns, tesztadat előállítása | 1 | TtTipp, DigCode, MatChart | `DigPuzzle` | 3 | – |
| 04 | `04-esemenyvezerelt` | Ki hívja meg a függvényt, ha a programban sehol sincs leírva? – objektum, vezérlő, esemény, eseménykezelő | 1 | TtTipp, DigCode, DigUI, MatGraf | `DigForm`, `DigEvents` | 3 | ajánlott |
| 05 | `05-veletlen-kulonbseg` | Kijöhet-e ekkora különbség a véletlenből is? – hipotézis vizsgálata szimulációval, kezdőérték | 1 | TtTipp, DigCode, BioPlot | `DigPerm` | 3 | ajánlott |
| 06 | `06-anonim-adat` | Névtelen-e egy adat, ha kitöröljük belőle a nevet? – személyes adat, kvázi-azonosító, álnevesítés, GDPR | 2 | TtTipp, DigSheet, TortCards | `DigCrowd` | 3 | **kötelező** |
| 07 | `07-erintesi-cel` | Miért nehéz eltalálni a kis gombot? – célméret, Fitts-törvény, ergonómia, alkalmazásspecifikáció | 3 | TtTipp, DigUI, BioPlot | `DigTarget` | 2 | ajánlott |
| 08 | `08-sorkizaras` | Honnan jönnek a lyukak a sorkizárt bekezdésben? – tipográfia, sortörés, elválasztás | 4 | TtTipp, DigDoc, BioPlot | `DigJustify` | 3 | ajánlott |
| 09 | `09-kozos-szerkesztes` | Hogyan írhat ketten egyszerre ugyanabba a mondatba? – kollaboráció, változáskövetés, verzió | 5 | TtTipp, DigDoc, DigUI | `DigCollab`, `DigDiff` | 3 | ajánlott |
| 10 | `10-csv-import` | Miért lett a mérési adatból dátum? – adatimportálás, tagolás, típusfelismerés, számformátum | 6 | TtTipp, DigSheet, DigUI | `DigCsv` | 2 | – |
| 11 | `11-kimutatas` | Hogyan lesz kétezer sorból egy kis táblázat? – csoportosítás, kimutatás, összesítés, adattisztítás | 6 | TtTipp, DigSheet, MatChart | `DigPivot` | 2 | – |
| 12 | `12-anscombe` | Ugyanaz az átlag, ugyanaz a trendvonal – ugyanaz az adat? – pontdiagram, trendvonal, diagramtípusok | 6 | TtTipp, DigSheet, BioPlot, TortCards | `DigFit` | 2 | – |
| 13 | `13-tablakapcsolat` | Miért nem írunk mindent egyetlen táblába? – redundancia, kulcs, táblakapcsolat | 7 | TtTipp, DigSheet, TortCards | `DigSchema` | 2 | ajánlott |
| 14 | `14-osszekapcsolas` | Hány sort ad két tábla összekapcsolása? – kapcsolómező, lekérdezés több táblából, menetrend | 7 | TtTipp, DigSheet | `DigJoin` | 2 | – |
| 15 | `15-osszesito-lekerdezes` | Miért más az eredmény, ha előbb szűrsz? – csoportosítás, összesítő függvények, üres érték, jelentés | 7 | TtTipp, DigSheet, MatChart | `DigQuery` | 2 | – |
| 16 | `16-modositas-torles` | Mi lesz a kölcsönzésekkel, ha töröljük az olvasót? – adatmódosítás, törlés, hivatkozási épség | 7 | TtTipp, DigSheet, DigUI | `DigIntegrity` | 2 | – |
| 17 | `17-szinkron-mentes` | Ha minden a felhőben van, hogyan veszhet el a dolgozat? – szinkronizálás, mentés, jogosultság | 8 | TtTipp, DigUI, TortCards | `DigSync` | 2 | **kötelező** |

A „Témakör” oszlop a `kerettanterv/temakorok.json` „gimnázium (4 évfolyamos)”, „11” sávú sorának sorszáma; ezt olvassa a
`build_index.py`. Nehézség = gyártási nehézség: 1 = egy fő vizuál; 2 = kész modulokra épülő modell vagy új
interakció; 3 = összetett `JELÖLT` (algoritmus + nagy futás + DigCode-összevetés), kényes tartalom vagy statisztika.

Témakörönként (elsődleges → lecke): 1 (20 óra) → 01, 02, 03, 04, 05 · 2 (4) → 06 · 3 (4) → 07 · 4 (4) → 08 (+09) ·
5 (2) → 09 · 6 (12) → 10, 11, 12 · 7 (20) → 13, 14, 15, 16 (+06) · 8 (2) → 17.

**Lektort kér** (`"review"` a specben; a `.md` végén a `Szakmai ellenőrzés` blokk, név nélkül, szerepenként egy sor):

| Lecke | Lektor | Mi miatt |
|---|---|---|
| **06** (kötelező) | adatvédelmi szakember vagy jogász | a személyes adat, az álnevesítés és az anonim adat GDPR szerinti megfogalmazása; az azonosíthatósági számok értelmezése; hogy a lecke nem ad útmutatót valós adat visszaazonosításához |
| **17** (kötelező) | online biztonsági / adatbiztonsági szakember | a zsarolóvírus hatásának ábrázolása (nem ijesztget, nincs technikai részlet), a 3-2-1 szabály, a verzióelőzmény korlátai, a megosztási jogosultságok tanácsai |
| 02 (ajánlott) | informatikus | a lépésszám ↔ futásidő megfogalmazása, a „négyzetes” és az „n · log n” szóhasználata O-jelölés nélkül |
| 04 (ajánlott) | informatikatanár | objektum, osztály, példány, tulajdonság, metódus, esemény, eseménykezelő szóhasználata (érettségi) |
| 05 (ajánlott) | statisztikus | a permutációs próba és az eredmény megfogalmazása p-érték-szó nélkül; a kis minta korlátai |
| 07 (ajánlott) | ergonómus vagy ember–gép kapcsolat (HCI) kutató | a Fitts-törvény alakja, a saját mérés korlátai, az érintőképernyős állítások |
| 08 (ajánlott) | tipográfus | a sorkizárás, a „folyó”, az elválasztás magyar szakszavai; a tördelő modell egyszerűsítései |
| 09 (ajánlott) | informatikus (elosztott rendszerek) | a műveleti transzformáció leegyszerűsítése, a „valódi szolgáltatások így vagy hasonlóan” megfogalmazás |
| 13 (ajánlott) | informatikatanár | kulcs, kapcsolat, redundancia, anomália szóhasználata (érettségi) |

---

## 3. Briefek

Minden brief tartalma: **Fejléc** (témakör, spec) · **Tanulási cél** (kerettanterv, szó szerint) · **Tévhitek** ·
**Kulcsvizuál** · **Lépésvázlat** (8–9 lépés, az utolsó összefoglaló kép) · **Tippelj előbb!** · **Interaktív** ·
**Adatok** (státusszal) · **Modulok** · **`JELÖLT`** · **Ne ismételd** · **Buktatók** · **Lektor** · **Érzékeny
tartalom**.

Közös minden briefben:

- **Fejléc:** `tantárgy: Digitális kultúra · évfolyam: 11. · témakör: N. <a témakör címe>` – a címek szó szerint a
  `kerettanterv/temakorok.json` „11” sávjából: 1. Algoritmizálás, formális programozási nyelv használata · 2.
  Információs társadalom, e-Világ · 3. Mobiltechnológiai ismeretek · 4. Szövegszerkesztés · 5. Online kommunikáció ·
  6. Táblázatkezelés · 7. Adatbázis-kezelés · 8. A digitális eszközök használata.
- **Spec:** `"maxWords": 55`; valódi (nem kitalált) adatnál `"sources": true`; `"review"` a 0/8 szerint.
  `Lesson.create({resetCtx: true, pillB: true, enterFirst: true, …})`.
- **Tippelj!** – `TtTipp`, lépésenként egy tipp; QA-állapot `tipp-jó`, `tipp-rossz`; három gombnál hosszabb válasz
  `tipControls` compact módban.
- **Tévhit-lépés** – a vászon **lefuttatva** cáfolja (értelmező, rendező, kirakó, importáló, lekérdezőmotor, tördelő).
- **Interaktív** – a modellt mozgatja; az állapot a lépésindexből, `L.st`-ből és a vezérlőből számolható (visszafelé
  is); az `enter()` visszaállítja; minden `__qaStates` elem a teljes állapotot maga állítja be.
- **Kód a vásznon** (01–05): a 30. fejezet szabályai (`DigCode.src` a `<prefix> NN` feliratokból, `»` behúzás,
  legfeljebb 40 karakter soronként, legfeljebb 12 sor egy képen, `#`-megjegyzés nincs, a kimenet az értelmezőből).
- **Táblázat a vásznon** (06, 10–16): a 28. fejezet szabályai (semleges rács, magyar függvénynév, pontosvessző,
  tizedesvessző, `` `"=…"` `` a panelen, a hivatkozás színei); adattábla-nézet: `DigSheet` v1.2 `{hdr: false, head: 1,
  types}`.
- **SQL a vásznon** (13–16, a 0/4 szerint): egy sor, `L.tx` JetBrains Mono, a `.md`-ben felirat (`- sql 3: SELECT …`);
  `L.checks()`: a lecke motorja az SQL-feliratot ugyanarra az eredményre értékeli, mint a kártyát (a motor csak a
  lecke által használt részhalmazt értelmezi; ami más, arra `console.error`).
- **Bélyegek** (`TtTipp.stamp`): „modell”, „kitalált”, „egyszerűsítve”, „lassítva”, „becslés”, „vitatott”.

Hivatkozások: „dk 5–6/NN”, „dk 7–8/NN”, „dk 9–10/NN”, „matek 9–10/NN”, „matek 11–12/NN”, „tt 11/NN” – a
`leckek/<tárgy>-<sáv>/NN-…` leckék.

### 01 · `01-aknakereso` – Hogyan számolja ki az aknakereső a szomszédos aknákat?

- **Fejléc:** `témakör: 1. Algoritmizálás, formális programozási nyelv használata`. Spec: `"maxWords": 55`.
- **Tanulási cél:**
  - „ismeri az elemi és összetett adattípusok közötti különbségeket”; Fogalmak: „vektor”, „adatok absztrakciója”;
  - „Egyszerű algoritmusok tervezése az alulról felfelé építkezés és a lépésenkénti finomítás elvei alapján”;
  - „Eljárások, függvények alkalmazása”;
  - „Tesztelés adott nyelvi környezetben, a program különböző kimeneteinek tesztelésére alkalmas mintaadatok előállítása
    és használata”;
  - javasolt tevékenység: „…játékos feladatok (pl. tili-toli, aknakereső, memory)”.
- **Tévhitek:**
  - „A tábla a gépben is egy rács.” (Lista, amelynek az elemei listák: `t[sor][oszlop]` – a sor az első index.)
  - „Ha a rácson kívülre nyúlok, hibaüzenetet kapok.” (Csak a túl nagy indexre; a **negatív** index a Pythonban a lista
    végéről számol – a sarokcella csendben a túlsó szél celláit is megszámolja. Ez a lecke fő csendes hibája.)
  - „Egy nagy feladatot egyben kell megírni.” (Lépésenkénti finomítás: feladat → részfeladatok → függvények; a kis
    függvény külön tesztelhető.)
  - „Ha a középső cellán jó, mindenhol jó.” (A mintaadat a **szélsőséges** helyeket is fedje: sarok, szél, közép,
    üres, tele.)
- **Kulcsvizuál:** bal oldalon egy 6 × 6-os aknakereső-rács (`DigGrid`): akna = rajzolt kis tüske-kör, a számolt
  cellában a szám. A vizsgált cella körül a **3 × 3-as szomszédsági keret**; a keret celláin végigfutó kiemelés a
  program aktuális `t[r][o]` hivatkozása. Mellette a `t[r][o]` → (sor, oszlop) „index-szalag”, jobbra a DigCode
  kódnézet és változótábla. Sarokcellánál a keret három cellája **átfordul** a rács túlsó szélére (szaggatott ív a
  sarok és a túloldali cella között) – így látszik, mit olvas a program.
- **Lépésvázlat:**
  1. *Tippelj!* A bal felső sarokcella szomszédjai közül egy aknás. A kész program mit ír ki a sarokba? (1 / ennél
     több / hibaüzenetet).
  2. **A tábla mint lista listája:** `t = [[0, 1, 0, …], …]`; `t[2]` egy sor, `t[2][3]` egy cella. **Elemi** (egész,
     logikai) és **összetett** adat (lista) – a változótábla a listát egy nyíllal mutatja, nem kiírva.
  3. **Lépésenkénti finomítás:** a „számold meg a szomszédos aknákat minden cellára” feladat fája (MatGraf.tree):
     minden cella → egy cella szomszédai → egy szomszéd aknás-e. A levelekből függvény lesz: `aknas(r, o)`,
     `szomszedok(r, o)`.
  4. A `szomszedok(r, o)` függvény a középső cellán fut: a keret 9 cellája sorban kigyullad, a számláló nő; a cella
     maga kimarad (`if dr != 0 or do != 0`).
  5. *Tévhit-lépés:* ugyanaz a függvény a **sarokcellán**: `t[-1][…]` nem hiba – a keret átfordul, a program a túlsó
     szél aknáit is számolja; a kiírt szám több, mint 1. A jobb alsó sarkon viszont `IndexError` (az eredeti hibanév
     kódban rögzített jel, a magyar magyarázat `.md`-kulcs). Ugyanaz a hiba két tünete.
  6. **Javítás:** határfeltétel egy függvényben – `belul(r, o)`: `0 <= r < n and 0 <= o < n` (láncolt
     összehasonlítás); a keret a rácson belül marad, a szám helyes.
  7. **Tesztelés mintaadattal:** öt kis tábla (sarok, szél, közép, üres, tele) – a `DigCode.call` minden esetet
     lefuttat, a teszttábla soronként „várt / kapott” (a „várt” értéket a lecke saját, független számolása adja).
  8. **Alulról felfelé:** a kész, tesztelt `szomszedok` függvényből épül az egész tábla kiszámolása (két egymásba
     ágyazott ciklus, új lista) – a rács számai sorban kitöltődnek.
  9. Összefoglaló képben: a feladatfa → függvények → teszt → egész tábla, és a sarokcella két állapota (hibás ↔ javított).
- **Tippelj előbb!** 1. lépés; helyes: „ennél több” (a modell adott, seedelt aknakiosztással: a túlsó szélen is van
  akna – a gyártó úgy választja a tábla aknáit, hogy a hibás eredmény > 1 legyen, és a kiírt szám a futásból jöjjön).
- **Interaktív:** cellaválasztás kattintással (a keret és a futás a választott cellára), „Következő sor” / „Futtasd
  végig”; a 6. lépésben „határfeltétel: ki / be” kapcsoló; a 7. lépésben tesztesetválasztó gombok.
- **Adatok:** nincs mért adat. A tábla seedelt, kitalált; a programok feliratokban (`p1 01` …). A futások eredménye a
  modellből számolandó (a brief nem ad számot).
- **Modulok:** TtTipp v1.1, DigCode v1.0 (`src`, `run`, `call`, `view`, `vars`, `err`), MatGraf v1.1 (`layout`,
  `tree` – a feladatfa).
- **`JELÖLT`:** `DigGrid` (4.3).
- **Ne ismételd:** dk 7–8/02 (típusalgoritmusok, „0-ról induló bajnok”), dk 7–8/03 (eljárás, paraméter – blokknyelv),
  dk 9–10/03 (határeset, teszttábla az elágazáshoz), dk 9–10/04 (lista mint hivatkozás, `[[0] * 3] * 3`) – itt a 2D
  index, a negatív index csendes hibája, a lépésenkénti finomítás és a mintaadat-előállítás az új.
- **Buktatók:**
  - A DigCode a negatív indexet a Python szerint kezeli (a modulfejléc: „indexelés a[i] (negatív is)”) – a gyártó
    ellenőrizze egy rövid futással, hogy a `t[-1][0]` a valódi Pythonnal azonos; ha a modul `t[r][o] = v` alakú
    értékadást nem enged, a sor `sor = t[r]` + `sor[o] = v` alakban áll.
  - Listaértelmezés (`[x for …]`) a DigCode-ban nincs – ciklus `append`-del.
  - A lépéskorlát 5000: a 6 × 6-os egész tábla kiszámolása (36 × 9 vizsgálat + ciklusok) férjen bele (a `maxSteps`
    emelhető); a nyomvonal mérete miatt a teljes futás a 8. lépésben gyorsítva, nem soronként.
- **Lektor:** nem kell.
- **Érzékeny tartalom:** nincs (az „akna” játékelem; robbanás-animáció nincs, a talált akna csak színt vált).

### 02 · `02-rendezes-hatekonysag` – Ha tízszer annyi az adat, tízszer tovább tart a rendezés?

- **Fejléc:** `témakör: 1. Algoritmizálás, formális programozási nyelv használata`. Spec: `"maxWords": 55`, `"review":
  ["informatikus (ajánlott)"]`.
- **Tanulási cél:**
  - „érti a típusalgoritmusok felhasználásának lehetőségeit”;
  - Fogalmak: „hatékonyságvizsgálat”, „típusfeladatok”, „elemzés”;
  - „Tesztelés, elemzés”;
  - „Adott feladathoz készült különböző megoldások közös megbeszélése”.
- **Tévhitek:**
  - „Tízszer annyi adat – tízszer annyi idő.” (Algoritmustól függ: a „mindenkit mindenkivel” rendezésnél kb. százszor,
    az összefésülésnél alig több mint tízszer.)
  - „Egy gyorsabb gép mindent megold.” (Ezerszer gyorsabb gép a négyzetes rendezést nagy adatnál nem hozza be – a
    modell számolja.)
  - „A rövidebb program a gyorsabb.” (A kiválasztásos rendezés rövid, az összefésülő hosszabb – mégis az utóbbi
    lépésszáma nő lassabban.)
  - „A hatékonyság a stopperrel mért idő.” (A lépésszám géptől független; az idő géptől, nyelvtől, terheléstől függ –
    a lecke összehasonlításokat számol, és ezt kimondja.)
- **Kulcsvizuál:** **rendezőverseny** (`DigSortRace`): két sáv egymás alatt, mindkettőben ugyanaz a 16 oszlop
  (magasság = érték). Fent a kiválasztásos (vagy buborék-) rendezés, lent az összefésülő; az éppen összehasonlított két
  oszlop cinóber keretet kap, a csere ívben mozog, a sáv mellett a lépésszámláló. Jobbra lent a **lépésszám–méret**
  grafikon (BioPlot, log–log tengely): két egyenes, más meredekséggel.
- **Lépésvázlat:**
  1. *Tippelj!* „100 név rendezése a modellben 1 másodperc. Mennyi 100 000 névé ugyanazzal a programmal?” (kb. 17
     perc / kb. 12 nap / attól függ, melyik programmal). A „17 perc” a tízszeres, a „12 nap” a négyzetes becslés – mindkét
     számot a lecke számolja a modellből.
  2. **Hatékonyságvizsgálat:** mit számolunk? Az összehasonlítást – a DigCode a kiválasztásos rendezést 8 elemen
     futtatja egy `hasonlit += 1` számlálóval; a számláló értéke az értelmezőből.
  3. A kiválasztásos rendezés **négyzetes**: minden körben a maradékból a legkisebbet keresi – a „háromszög” ábra
     (az összehasonlítások száma körönként csökken).
  4. **Összefésülés:** két rendezett fél összefésülése egy menetben; a felezés fája (a felezésről a dk 7–8/01 –
     hivatkozás). A program DigCode-ban, rekurzióval, 8 elemen.
  5. **A verseny:** 16, majd 64 elem, mindkét sáv fut; a számlálók – a különbség nő.
  6. *Tévhit-lépés:* „vegyünk ezerszer gyorsabb gépet” – csúszka: géptempó (modell, összehasonlítás/másodperc) és
     elemszám; a négyzetes program a gyors gépen is lassabb nagy adatnál, mint az összefésülő a lassún (a metszéspont a
     grafikonon).
  7. **Lépésszám–méret grafikon:** a két görbe log–log tengelyen; a meredekség a „kétszer annyi adat – négyszer annyi
     munka” szabály képe.
  8. **Mikor jó mégis az egyszerű?** Kis adatnál, és majdnem rendezett adatnál (a beszúrásos rendezés lépésszáma
     ilyenkor alig nő) – a hatékonyság az adattól is függ.
  9. Összefoglaló képben: a két sáv kicsiben, a grafikon, és a három szabály (lépést számolj; a növekedés üteme
     számít; az adat is számít).
- **Tippelj előbb!** 1. lépés; helyes: „attól függ, melyik programmal” – a feloldás az 5–7. lépés.
- **Interaktív:** „Lépés” / „Futtasd” a versenyhez; elemszám-csúszka (8–64 a rajzon, 10–10⁶ a grafikonon);
  géptempó-csúszka (6. lépés); kezdőállapot-választó: véletlen / majdnem rendezett / fordított (8. lépés).
- **Adatok:** *(saját számolás – ellenőrző érték, a lecke kódja számolja)*: a kiválasztásos rendezés összehasonlításai
  n elemre n(n − 1)/2 (8 → 28; 100 → 4950; 10⁵ → 4 999 950 000); az n · log₂ n becslés 10⁵-re ≈ 1,66 millió. A pontos
  összefésülő-számot a lecke **számolja** (adatfüggő). A géptempó **modell** (pl. 10⁸ összehasonlítás/s – „modell”
  bélyeg, nem mért érték). A tippben szereplő „17 perc” és „12 nap” a modellből számolandó.
- **Modulok:** TtTipp v1.1, DigCode v1.0 (8 elemű futások, rekurzió: a modul `RecursionError`-t 200 mélységnél ad),
  BioPlot v1.2 (log–log tengely, `line`, `point`, `vline`).
- **`JELÖLT`:** `DigSortRace` (4.3).
- **Ne ismételd:** dk 7–8/01 (felezés, „kétszer annyi szám – kétszer annyi kérdés?” – a tipp megfogalmazása ezért
  más), dk 7–8/12 (rendezés táblázatban, „a sor összetartozik”) – itt az algoritmusok **összevetése** az új.
- **Buktatók:**
  - O-jelölés a panelen nincs (legfeljebb a tanári megjegyzésben); „négyzetes”, „n · log n-es” szóval.
  - A nagy n-ek lépésszámát a lecke JS-e számolja ugyanazzal az algoritmussal; `L.checks()`: 8 és 16 elemen a JS és a
    DigCode számlálója egyezik.
  - A „12 nap” típusú szám csak a modell tempójával együtt, „modell” bélyeggel jelenhet meg.
- **Lektor:** ajánlott (informatikus).
- **Érzékeny tartalom:** nincs.

### 03 · `03-tili-toli` – Miért nem rakható ki minden összekevert tili-toli?

- **Fejléc:** `témakör: 1. Algoritmizálás, formális programozási nyelv használata`. Spec: `"maxWords": 55`.
- **Tanulási cél:**
  - „a feladat megoldásának helyességét teszteli”;
  - „A program helyessége, a helyes működés vizsgálata saját vagy más által készített algoritmusban, programban,
    tapasztalatok közös megbeszélése”;
  - „Tesztelés adott nyelvi környezetben, a program különböző kimeneteinek tesztelésére alkalmas mintaadatok előállítása
    és használata”;
  - Fogalmak: „vektor”, „hibajavítás”; javasolt tevékenység: „(pl. tili-toli, aknakereső, memory)”.
- **Tévhitek:**
  - „A keverés = a csempék véletlen sorrendbe rakása.” (A véletlen sorrend az esetek **felében** nem rakható ki – a
    lecke ezer keveréssel mutatja.)
  - „Ha elég sokáig próbálkozom, kirakom.” (Van, ami semmilyen lépéssorral nem érhető el: egy mennyiség – az inverziók
    száma paritása – egyetlen lépéstől sem változik.)
  - „Ha a program néhány próbán jól működött, helyes.” (A rossz keverő tíz próbából is adhat öt jót – a hibát a sok,
    gépi előállítású tesztadat fogja meg.)
- **Kulcsvizuál:** a **3 × 3-as tili-toli** (8 csempe + üres hely, `DigPuzzle`) nagyban. A csempék alatt ugyanaz
  **vektorként**: 9 rekesz egy sorban (`[1, 2, 3, 4, 5, 6, 7, 8, 0]`), a 0 az üres hely. Az **inverziópárokat** ívek
  kötik össze a vektor fölött (pár: nagyobb szám áll a kisebb előtt); mellette a számláló és a paritás-lámpa (páros /
  páratlan). Jobbra a keverőteszt oszlopdiagramja (MatChart): kirakható ↔ nem kirakható.
- **Lépésvázlat:**
  1. *Tippelj!* „A program véletlen sorrendbe rakja a 8 csempét. Kirakható-e mindig?” (mindig / az esetek kb. fele /
     szinte soha).
  2. **A tábla mint vektor:** a 3 × 3 rács egy 9 elemű lista; a sor és az oszlop az indexből (`i // 3`, `i % 3`). Egy
     lépés: az üres hely és egy szomszéd cseréje (a DigCode egy lépést lefuttat).
  3. **Keverés lépésekkel:** 100 véletlen, szabályos lépés a kirakott állásból – ez mindig visszafelé is kirakható.
  4. **Keverés sorrenddel:** a csempék véletlen sorrendbe (a Python-kód saját generátorral – 0/3). Ezer keverés, a lecke
     kirakója mindegyikről dönt: az oszlopdiagram kb. fele–fele.
  5. **Inverziók számolása:** két egymásba ágyazott ciklus a DigCode-ban (az üres helyet kihagyva); a vektor fölött az
     ívek sorban kigyulladnak, a számláló a változótáblában.
  6. *Tévhit-lépés:* „próbálkozz tovább” – a diák lépked a táblán; minden lépés után az inverziószám változik, de a
     **paritás-lámpa nem**: vízszintes lépés nem változtat a sorrenden, függőleges lépés egy csempét két másikon visz át
     (±2 vagy 0). A kirakott állás 0 inverziós (páros) – páratlan állásból sosem lesz páros.
  7. **Teljes ellenőrzés:** a lecke minden állást végigjár a kirakott állásból (szélességi bejárás): a 9! = 362 880
     sorrendből 181 440 érhető el, és mindegyik legfeljebb 31 lépésből (a számok a lecke kódjából).
  8. **Javítás és újrateszt:** a keverő vagy szabályos lépésekkel kever, vagy páratlan inverziónál két (nem üres)
     csempét felcserél; az ezer keverés tesztje: 100 % kirakható.
  9. Összefoglaló képben: a vektor az ívekkel, a paritás-lámpa, a két oszlopdiagram (hibás ↔ javított keverő), és a
     szabály: „amit egy lépés nem változtat meg, az a kirakhatóság kulcsa – teszteld sok gépi adattal”.
- **Tippelj előbb!** 1. lépés; helyes: „az esetek kb. fele”.
- **Interaktív:** a tábla csempéi kattinthatók (szabályos lépés); „Keverj 1000-et” gomb; magcsúszka a keverőhöz (más
  mag – más ezer keverés, az arány közel marad); a 8. lépésben „javított keverő” kapcsoló.
- **Adatok:** *(saját számolás, Python BFS 2026-12-16 – ellenőrző érték)*: a 3 × 3-as táblán a kirakott állásból 181 440
  állás érhető el a 362 880-ból; a legnagyobb távolság 31 lépés; egy állás pontosan akkor érhető el, ha az inverziók
  száma (az üres hely nélkül) páros – minden permutációra ellenőrizve. Az ezer keverés aránya a lecke futásából. A 4 × 4-es
  (15-ös) tábla szabálya más (az üres hely sora is számít) – a lecke csak egy mondatban említi, „4 × 4-en a szabály
  bonyolultabb” formában. Történeti állítás (a 15-ös kirakó és a kitűzött díj) csak ellenőrzött forrással, különben
  kimarad *(ellenőrizendő)*.
- **Modulok:** TtTipp v1.1, DigCode v1.0 (egy lépés, az inverziószámláló, a keverő 9 elemen), MatChart v1.1
  (oszlopdiagram).
- **`JELÖLT`:** `DigPuzzle` (4.3).
- **Ne ismételd:** dk 5–6/09 (labirintus: tesztelés, hibakeresés robottal), dk 9–10/03 (teszttábla) – itt az
  **invariáns** és a **gépi tesztadat** az új; a 01-es lecke negatív indexére nem épít.
- **Buktatók:**
  - A szélességi bejárás 181 440 állása JS-ben az `init()`-ben egyszer, gyorsítótárral fut (≤ 300 ms); ha lassabb,
    csak a paritást számolja, és a „31 lépés” a `.md` *(saját számolás)* adata, `L.checks()` nélkül.
  - A Python-kód keverője a saját generátorral (`x = 16807 * x % 2147483647`, Park–Miller-féle szorzó – *ellenőrizendő:
    Park & Miller 1988, CACM 31(10)*) – a `% (i + 1)` enyhén torzít: „egyszerűsítve” bélyeg vagy egy mondat a tanári
    megjegyzésben. A JS-keverő ugyanazt a generátort használja; `L.checks()`: az első 3 keverés a DigCode-dal egyezik.
- **Lektor:** nem kell.
- **Érzékeny tartalom:** nincs.

### 04 · `04-esemenyvezerelt` – Ki hívja meg a függvényt, ha a programban sehol sincs leírva?

- **Fejléc:** `témakör: 1. Algoritmizálás, formális programozási nyelv használata`. Spec: `"maxWords": 55`, `"review":
  ["informatikatanár (ajánlott)"]`.
- **Tanulási cél:**
  - „Objektumorientált szemlélet”; Fogalmak: „objektumorientáltság”, „eljárás, függvény”;
  - „Az alapvető vezérlők használata: címke, nyomógomb, szövegmező, jelölőnégyzet, rádiógomb a felhasználói felület
    programozásában alkalmazói jellegű feladatok során (pl. megrendelés beviteli felülete)”;
  - „A vizuális fejlesztő környezet alapvető osztályainak, azok jellemzőinek, tulajdonságainak, metódusainak használatát
    igénylő játékos feladatok”;
  - „Alapvető grafikus vezérlőelemek létrehozása és használata a felhasználó felület programozásában”.
- **Tévhitek:**
  - „A program felülről lefelé lefut, és vége.” (Az eseményvezérelt program felépíti a felületet, aztán **vár**; a
    kattintás eseményt tesz egy sorba, a hurok kiveszi, és meghívja a hozzá kötött függvényt.)
  - „A szövegmezőbe írt 2 szám.” (Szöveg: `'2' * 1500` a Pythonban 1500 karakteres szöveg, nem 3000 – a címkén ott a
    hosszú „2222…”.)
  - „A jelölőnégyzet és a rádiógomb ugyanaz.” (Jelölőnégyzetből több is bejelölhető, a rádiógomb-csoportból egy.)
  - „Az objektum egy dobozba rakott változó.” (Tulajdonság + metódus + esemény; a „Nyomógomb” osztályból több példány.)
- **Kulcsvizuál:** bal oldalon egy kitalált **rendelési űrlap** (`DigForm`): ablak (DigUI.window), címkék, egy
  szövegmező (darabszám), rádiógomb-csoport (méret), jelölőnégyzetek (feltét), nyomógomb („Rendelés”), eredménycímke.
  Jobbra fent az **eseménysor** szalagja (`DigEvents`): az események kártyaként érkeznek, a hurok egyenként kiveszi, és
  a kezelő neve kigyullad. Jobbra lent a DigCode kódnézet: a kezelőfüggvény, amely valóban fut.
- **Lépésvázlat:**
  1. *Tippelj!* „A 25 soros programban a `rendeles()` függvényt sehol sem hívja meg egyetlen sor sem. Mikor fut le?”
     (soha / a program végén / amikor megnyomják a gombot).
  2. **Objektum:** minden vezérlő objektum – a „Nyomógomb” **osztály** egy **példánya**; tulajdonságai (felirat,
     engedélyezett, látható), metódusai, eseményei (kattintás). Az űrlap objektumfája (MatGraf.tree): ablak → vezérlők.
  3. **Esemény és eseménykezelő:** a kattintás esemény; a felület felépítése után a program **vár**. A kötés sora
     (`DigCode.static`): „ehhez a gombhoz ez a függvény” – a hívást a futtatókörnyezet végzi.
  4. **A kezelő fut:** a kattintásra a `rendeles()` a vezérlők értékével (`DigCode.call`) kiszámolja az árat; a címke
     **tulajdonsága** változik.
  5. **Vezérlőválasztás:** egyet vagy többet? → rádiógomb ↔ jelölőnégyzet; szabad szöveg ↔ választás. A diák próbálja:
     a rádiógomb-csoportban egy kattintás a másikat kikapcsolja.
  6. *Tévhit-lépés:* a kezelő az `int()` nélkül: `darab * ar` → a címkén 1500 darab „2” (a DigCode kimenete). Javítás:
     `int(darab)`; „két” beírva → `ValueError` (az eredeti hibanév jel, a magyar magyarázat `.md`-kulcs) → a kezelő
     hibaszöveget ír a címkére.
  7. **Állapot a tulajdonságban:** a „Rendelés” gomb `engedélyezett` tulajdonsága csak akkor igaz, ha van méret és
     érvényes darabszám – egy második esemény (a szövegmező változása) állítja.
  8. **Események sorrendje:** gyors egymásutánban két esemény (változás, kattintás) a sorban – a hurok sorban dolgozza
     fel; egy lassú kezelő alatt a többi vár (a szalagon látszik).
  9. Összefoglaló képben: objektum (tulajdonság, metódus, esemény) → eseménysor → kezelő → új tulajdonságérték.
- **Tippelj előbb!** 1. lépés; helyes: „amikor megnyomják a gombot”.
- **Interaktív:** az űrlap vezérlői kattinthatók (rádiógomb, jelölőnégyzet, gomb); a szövegmező **nem** gépelhető –
  bemenetválasztó gombok (`2`, `12`, `két`, üres); a 8. lépésben „lassú kezelő” kapcsoló.
- **Adatok:** *(kitalált példa)* az árak és a termékek (a `.md` `### Adatok` alatt, „kitalált” bélyeg; a büfé vagy
  pizzéria neve nincs). A kezelő kimenete a DigCode-ból.
- **Modulok:** TtTipp v1.1, DigCode v1.0 (`static` a kötéshez és az osztályvázlathoz; `call` a kezelőhöz), DigUI v1.1
  (`window`, `button`, `card`, `icon`), MatGraf v1.1 (objektumfa).
- **`JELÖLT`:** `DigForm`, `DigEvents` (4.3).
- **Ne ismételd:** dk 5–6/04 (esemény blokknyelven: „ha rákattintanak”), dk 7–8/04 (klón, üzenet, esemény), dk 9–10/05
  (osztály `static`-ként, objektum a szimulációban) – itt a **vezérlők**, az **eseménysor** és a **szöveg a
  szövegmezőben** az új.
- **Buktatók:**
  - Grafikus könyvtár, fejlesztőkörnyezet neve nincs; a kötés sora és az osztály vázlata semleges, kitalált API
    (`gomb.kattintasra(rendeles)`) – a tanári megjegyzés kimondja, hogy a valódi környezetekben a név és a forma más.
  - A DigCode-ban nincs attribútum (`cimke.szoveg = …`) – a futó rész tiszta függvény (paraméter → visszaadott szöveg),
    az attribútum-írás `static`; a lecke a tulajdonságot a visszaadott értékkel állítja.
  - A 1500 karakteres szöveg a címkén „…”-tal vágva, a hossz kiírva (a DigCode-kimenetből számolva).
- **Lektor:** ajánlott (informatikatanár).
- **Érzékeny tartalom:** nincs.

### 05 · `05-veletlen-kulonbseg` – Kijöhet-e ekkora különbség a véletlenből is?

- **Fejléc:** `témakör: 1. Algoritmizálás, formális programozási nyelv használata`. Spec: `"maxWords": 55`, `"review":
  ["statisztikus (ajánlott)"]`.
- **Tanulási cél:**
  - „tapasztalatokkal rendelkezik hétköznapi jelenségek számítógépes szimulációjáról”;
  - „tapasztalatokat szerez a kezdőértékek változtatásának hatásairól a szimulációs programokban”;
  - „Hétköznapi és más tantárgyakhoz kapcsolódó problémák megoldása projektmunkában (pl. mérési eredmények
    feldolgozásával adott hipotézis vizsgálata, valószínűség-számítási feladatok, demográfiai modellek)”;
  - „Az algoritmus végrehajtásához szükséges adatok és az eredmények kapcsolata”.
- **Tévhitek:**
  - „Ha a két csoport átlaga különbözik, a beavatkozás hatott.” (Kis csoportnál a véletlen beosztás is ad különbséget –
    a kérdés, **milyen gyakran** ekkorát.)
  - „Egy szimuláció egy futás.” (Ezer futás eloszlást ad; egy futás csak egy pont belőle.)
  - „A véletlen a gépben teljesen kiszámíthatatlan.” (A program **kezdőértékből** (magból) számol: ugyanaz a mag →
    ugyanaz az eredmény – így ellenőrizhető; más mag → kicsit más szám, hasonló kép.)
  - „Ha ritka a véletlenben, akkor biztos a hatás.” (Ritka, nem lehetetlen; és a módszer nem mondja meg, **mi** okozta.)
- **Kulcsvizuál:** **címkekeverő** (`DigPerm`): 2 × 12 kitalált mérési pötty egy számegyenesen (pl. memóriajáték
  pontszáma „zenével” ↔ „csendben”), a két csoport átlaga vonallal, a különbség nyíllal. Keveréskor a címkék (színek)
  szétrepülnek és újra kiosztódnak, a pöttyök helyben maradnak; az új különbség egy pöttyként a **hisztogramra** esik
  (BioPlot). Ezer keverés után a mért különbség függőleges vonal a hisztogramon, mögötte a „legalább ekkora” rész
  kiemelve. Jobbra a DigCode kódnézet: a keverő és a saját generátor.
- **Lépésvázlat:**
  1. *Tippelj!* „A zenével játszók átlaga több ponttal jobb. Kijöhet-e ekkora különbség pusztán a véletlen beosztásból?”
     (szinte soha / néha / gyakran) – a helyes válasz a kitalált adatból számolandó; a gyártó úgy választja az adatot, hogy
     a válasz **ne** „szinte soha” legyen (a meglepetés: a különbség a véletlen keverések jelentős részében is előjön).
  2. **A kérdés átfogalmazása:** „ha a zene semmit sem számít”, a címke mindegy – akkor bármelyik beosztás ugyanúgy
     előfordulhatott volna.
  3. **Egy keverés a programban:** a DigCode lefuttatja a keverőt (saját generátor, 0/3) – a címkék új sorrendje, az új
     különbség a kimeneten.
  4. **Ezer keverés:** a lecke JS-e ugyanazzal a generátorral ezerszer kever; a hisztogram pöttyönként épül (gyorsuló
     ütemben).
  5. **Hol a mért érték?** A vonal a hisztogramon; „ezer keverésből ennyi adott legalább ekkora különbséget” – a szám a
     futásból.
  6. *Tévhit-lépés:* „egy futás elég” – a magcsúszka: ugyanaz a mag → ugyanaz a hisztogram (reprodukálható); más mag →
     a „legalább ekkora” arány kicsit mozog; 100 ↔ 10 000 keverés: a több futás stabilabb.
  7. **Más adat, más kép:** csúszka – a csoportok közti valódi eltolás (modell); nagy eltolásnál a mért érték a hisztogram
     szélére kerül, kicsinél a közepébe.
  8. **Mit nem mond meg?** A ritka eredmény sem bizonyít okot (a zenét választók mások lehettek – a sorsolás kérdéséről a
     tt 11/01); kis minta, sok próbálkozás → véletlen „felfedezés”.
  9. Összefoglaló képben: adat → kérdés („ha nincs hatás”) → ezer keverés → hisztogram → a mért érték helye; és a mag.
- **Tippelj előbb!** 1. lépés; a helyes válasz a lecke adatából (a gyártó ellenőrzi, hogy a szöveges kategóriák – „szinte
  soha” < 1 %, „néha” 1–20 %, „gyakran” > 20 % – a futás arányához illenek; a határokat a `.md` adja).
- **Interaktív:** „Keverj egyet” / „Keverj ezret”; magcsúszka; keverésszám-választó (100 / 1000 / 10 000); eltolás-csúszka
  (7. lépés).
- **Adatok:** *(kitalált példa)* 2 × 12 pontszám a `.md`-ben (`list` adat) – „kitalált” bélyeg; minden arány és
  különbség a lecke számolása. A generátor szorzója és modulusa (16807; 2³¹ − 1) *(ellenőrizendő: Park & Miller 1988)*;
  a lecke a generátort nevével csak a tanári megjegyzésben említi.
- **Modulok:** TtTipp v1.1, DigCode v1.0 (a keverő és a különbség-számolás egy futása), BioPlot v1.2 (`hist`, `vline`,
  `band`).
- **`JELÖLT`:** `DigPerm` (4.3).
- **Ne ismételd:** dk 9–10/05 (szimuláció, kezdőérték a forgalmi modellben), matek 9–10/15 (Monte-Carlo, gyakoriság),
  tt 11/01 (kontrollcsoport, sorsolás, regresszió az átlaghoz) – itt a **hipotézis vizsgálata programmal** az új; a
  „p-érték” szó csak a tanári megjegyzésben.
- **Buktatók:**
  - A DigCode a keverést kis listán, egyszer futtatja (`maxSteps` ≤ 5000); `L.checks()`: az első három JS-keverés
    egyezik a DigCode kimenetével.
  - A hisztogram osztásai a különbség lehetséges értékeihez igazodjanak (egész pontszámnál a különbség 1/12-es lépésű).
  - „Bizonyítja”, „igazolja”, „szignifikáns” szó a vásznon és a panelen nincs.
- **Lektor:** ajánlott (statisztikus).
- **Érzékeny tartalom:** nincs (a példa kitalált, nem egészségügyi).

### 06 · `06-anonim-adat` – Névtelen-e egy adat, ha kitöröljük belőle a nevet?

- **Fejléc:** `témakör: 2. Információs társadalom, e-Világ`. Spec: `"maxWords": 55`, `"sources": true`, `"review":
  ["adatvédelmi szakember vagy jogász"]`.
- **Tanulási cél:**
  - „tisztában van az e-Világ – e-szolgáltatások, e-ügyintézés, e-kereskedelem, e-állampolgárság, IT-gazdaság,
    környezet, kultúra, információvédelem – biztonsági és jogi kérdéseivel.”;
  - „a gyakorlatban alkalmazza az adatok védelmét biztosító lehetőségeket”;
  - „tisztában van a digitális személyazonosság és az információhitelesség fogalmával”;
  - „A személyes adatokkal kapcsolatos etikai szabályok és törvényi előírások”; Fogalmak: „GDPR, adatbiztonság,
    információvédelem”;
  - (7.) „hozzáférési jogosultság”.
- **Tévhitek:**
  - „Ha nincs benne név, névtelen.” (Néhány hétköznapi mező – születési dátum, nem, lakóhely – együtt sokszor egyetlen
    emberre illik: **kvázi-azonosító**.)
  - „A név helyett kód = anonim.” (Ez **álnevesítés**: a kulcstáblával visszafejthető, a rendelet szerint továbbra is
    személyes adat; anonim csak az, ami észszerűen nem köthető emberhez.)
  - „Egy mező semmit nem árul el.” (Egyenként nem; együtt szűrnek – a csoport mérete mezőnként zsugorodik.)
  - „A védelem ingyen van.” (Minél általánosabb az adat, annál kevesebbet lehet belőle megtudni – a hasznosság és a
    védelem egymás ellen dolgozik.)
- **Kulcsvizuál:** **a tömeg** (`DigCrowd`): 600 kitalált diák pöttyként, seedelt elrendezésben. Felül mezőkártyák
  (születési év, születési hónap–nap, nem, osztály, irányítószám-körzet); minden bekapcsolt kártya „szűr”: a kiválasztott
  diák (cinóber pötty) **csoportja** (akik minden bekapcsolt mezőben egyeznek vele) kiemelve marad, a többi elhalványul,
  és a csoport mérete nagy számmal kiírva. Alul a kitalált adattábla (DigSheet, név oszlop áthúzva) és egy sáv: hány
  diák egyedi ezekkel a mezőkkel.
- **Lépésvázlat:**
  1. *Tippelj!* „Egy iskolai kérdőív táblájából töröltük a neveket. Maradt: születési dátum, nem, osztály. A 600 diákból
     hány azonosítható egyértelműen?” (szinte senki / kb. a fele / szinte mindenki) – a helyes válasz a kitalált
     populációból számolandó.
  2. **Személyes adat** a rendelet szerint (GDPR 4. cikk 1. pont, szó szerint, gyártáskor ellenőrizve): nem csak a név –
     minden, ami **azonosítható** emberre vonatkozik.
  3. **A tömeg szűrése:** a kártyák egyenként – osztály (kb. 25-ös csoport) → nem → születési dátum → egy pötty. A csoport
     mérete élőben.
  4. **Hány egyedi?** Az egész táblán: a mezőkombinációnként egyedi sorok aránya (a lecke számolja) – a tipp feloldása.
  5. **Honnan tudjuk?** Valódi vizsgálatok, kártyán: Sweeney (2000) – az USA lakóinak 87 %-a egyedi irányítószám + nem +
     születési dátum alapján (1990-es népszámlálás); Golle (2006) – ugyanez 61–63 % (1990, 2000) → **vitatott**,
     tartomány, két forrás; Rocher és mtsai (2019) – modellbecslés: 15 jellemzővel 99,98 %. „A szám függ az országtól és
     az adattól” – kimondva.
  6. *Tévhit-lépés:* „kód a név helyett” – álnevesítés: a kulcstábla a másik fiókban; aki hozzáfér, visszafejti; a
     kulcstábla nélkül is a 3. lépés szűrése működik. **Álnevesítés ≠ anonimizálás.**
  7. **Általánosítás:** csúszka – a születési dátum helyett hónap, év, évtized; az irányítószám helyett körzet. A
     legkisebb csoport mérete (**k**) nő, a táblából kiolvasható információ csökken (két sáv: védelem ↔ hasznosság).
  8. **Mit tesz az adatkezelő?** Csak a szükséges mezőt gyűjti (adattakarékosság), a kiadás előtt általánosít, a
     hozzáférést szerepkörhöz köti (dk 9–10/17) – és a diák: kérdőívnél megnézi, mi kötelező.
  9. Összefoglaló képben: a tömeg három kártyával egy pöttyre szűkül; álnevesítés ↔ anonimizálás; a k-csúszka.
- **Tippelj előbb!** 1. lépés; a helyes válasz a kitalált populáció futásából (a gyártó a populációt úgy generálja, hogy a
  születési dátum eloszlása 3–4 évfolyamnyi korosztálynak feleljen meg; az egyedi arány a modellből, nem a briefből).
- **Interaktív:** mezőkártyák kapcsolói; a kiválasztott diák kattintással cserélhető; általánosítás-csúszka (7. lépés).
- **Adatok:**
  - GDPR 4. cikk 1. pont („személyes adat”), 5. pont („álnevesítés”), (26) preambulumbekezdés (anonim adat) – a magyar
    hivatalos szöveg *(ellenőrizendő – az eur-lex 2026-12-16-án gépi lekérésre üres oldalt adott; gyártáskor szó
    szerint, a CELEX 32016R0679 hatályos változatából)*;
  - Sweeney, L.: *Simple Demographics Often Identify People Uniquely*. Carnegie Mellon University, Data Privacy Working
    Paper 3, 2000 – 87 % (216 millió / 248 millió; 5 jegyű irányítószám, nem, születési dátum; 1990-es népszámlálási
    adat) *(részben – keresési összefoglaló; a PDF: dataprivacylab.org/projects/identifiability/paper1.pdf)*;
  - Golle, P.: *Revisiting the Uniqueness of Simple Demographics in the US Population*, 2006 – 61 % (1990), 63 % (2000)
    *(részben – crypto.stanford.edu/~pgolle/papers/census.html)*;
  - Rocher, L., Hendrickx, J. M., de Montjoye, Y.-A.: *Estimating the success of re-identifications in incomplete
    datasets using generative models*. Nature Communications, 2019 – 15 demográfiai jellemzővel az amerikaiak 99,98 %-a
    (modellbecslés) *(részben – a cikkszám és az oldal ellenőrizendő)*;
  - a 600 diák *(kitalált példa)*, seedelt; minden arány a lecke számolása.
- **Modulok:** TtTipp v1.1 (`stamp` – „vitatott”, „kitalált”, „modell”), DigSheet v1.2 (adattábla-nézet `hdr: false,
  head: 1`; a megjelenített sorok külön kis `DigSheet`-ben – 0/6), TortCards v1.1 (összefoglaló vagy a 8. lépés
  kártyái).
- **`JELÖLT`:** `DigCrowd` (4.3).
- **Ne ismételd:** dk 5–6/15 (lábnyom, „mi a személyes adat?”, öt ártatlan poszt), dk 7–8/14 (profil, ajánló), dk
  9–10/06 (digitális személyazonosság: aláírás), dk 9–10/17 (jogosultság) – itt az **azonosíthatóság mértéke** és az
  **álnevesítés ↔ anonimizálás** az új.
- **Buktatók:**
  - A lecke az adatkezelő szemszögéből beszél; **nem** mutat valódi adatbázist, valódi összekapcsolást, és nem ad
    lépéseket valódi emberek visszaazonosításához (1.3).
  - A „k-anonimitás” szó csak a tanári megjegyzésben (Sweeney 2002 – *ellenőrizendő*); a vásznon „a legkisebb csoport
    mérete”.
  - Az amerikai számok nem magyar adatok – a panel kimondja; a magyar irányítószám-rendszer más (4 jegy).
- **Lektor:** **kötelező** (adatvédelmi szakember vagy jogász).
- **Érzékeny tartalom:** személyes adat – csak kitalált populáción; jogi tanács nincs.

### 07 · `07-erintesi-cel` – Miért nehéz eltalálni a kis gombot?

- **Fejléc:** `témakör: 3. Mobiltechnológiai ismeretek`. Spec: `"maxWords": 55`, `"sources": true`, `"review":
  ["ergonómus vagy ember–gép kapcsolat (HCI) kutató (ajánlott)"]`.
- **Tanulási cél:**
  - „céljainak megfelelő alkalmazást választ, az alkalmazás funkcióira, kezelőfelületére vonatkozó igényeit
    megfogalmazza”;
  - „Alkalmazás kezelőfelületének és feladatainak specifikálása”; Fogalmak: „alkalmazásspecifikáció”;
  - javasolt tevékenység: „Mobilalkalmazások minősítése ergonómiai szempontok alapján”, „Egy tantárgyi cél érdekében
    fejlesztendő alkalmazás kezelőfelületének és funkcióinak meghatározása”;
  - (8.) „Ismeri az ergonomikus informatikai környezet jellemzőit”.
- **Tévhitek:**
  - „A kis gomb csak csúnyább, de ugyanúgy használható.” (Lassabb és több a melléérintés – mérhető.)
  - „A közeli gombot mindig gyorsabban érem el.” (A nehézség a **távolság és a méret arányától** függ: a kicsi, közeli
    és a nagy, távoli gomb lehet egyformán nehéz.)
  - „A jó felület az, amelyiken minden funkció egy képernyőn van.” (Több gomb → kisebb gombok → lassabb, hibásabb
    érintés; a specifikáció dönt a fontosságról.)
- **Kulcsvizuál:** **célpálya** (`DigTarget`): a vásznon kör alakú célok jelennek meg változó távolsággal és mérettel;
  a diák (vagy a tanár a kivetítőn) egérrel vagy érintéssel eltalálja őket. Minden találat egy pont a jobb oldali
  **pontfelhőben** (BioPlot): vízszintesen a nehézségi index, függőlegesen az idő; az illesztett egyenes élőben áll be.
  Mellette egy semleges telefon (DigUI.phone) két kitalált alkalmazásképernyővel (kis, zsúfolt ↔ kevesebb, nagyobb
  gomb).
- **Lépésvázlat:**
  1. *Tippelj!* Két gomb a vásznon: egy kicsi, közeli és egy nagy, távoli. „Melyiket éred el gyorsabban?” (a kicsit / a
     nagyot / nagyjából egyformán) – a két cél távolság/méret aránya azonos.
  2. **Mérj!** Tíz cél egymás után; a napló a saját időiddel (az időt a motor eseményideje adja: `ev.ts`).
  3. **A nehézség egy szám:** a távolság és a méret aránya – **Fitts-törvény**: idő ≈ a + b · log₂(távolság / méret + 1)
     *(a Shannon-féle alak – ellenőrizendő: MacKenzie 1992)*; „a” és „b” személytől és eszköztől függ.
  4. **A te egyenesed:** a pontfelhő és az illesztett egyenes; a kiírt „a” és „b” a saját mérésedből (QA-ban kitalált
     minta-mérés, „kitalált” bélyeggel).
  5. *Tévhit-lépés:* „a kis gomb csak csúnya” – két felület ugyanarra a feladatra: a kis gombos változatnál a mért idő és
     a melléérintések száma (modell: a találati szórás a célmérethez képest) – a vásznon lefuttatva.
  6. **Ujjal más:** az ujj nem pont – a takart terület és a pontatlanság miatt érintőképernyőn nagyobb cél kell
     (általános elv, szám nélkül); egérrel a képernyő széle „végtelen mély” cél *(ellenőrizendő megfogalmazás – a lektor
     nézze)*.
  7. **Követelmény:** az akadálymentességi irányelv (WCAG 2.2, 2.5.8): a cél legalább 24 × 24 CSS-képpont, kivételekkel
     (ellenőrizve) – a telefonrajzon a túl kicsi gombok cinóber kerettel.
  8. **Minősíts és specifikálj!** Szempontlista egy kitalált tanulós alkalmazáshoz (célméret, távolság a gyakori
     gombok között, egy képernyő – egy feladat, visszajelzés); a két képernyőt a diák pontozza (TortCards-szerű
     kártyarendezés helyett egyszerű kapcsolók).
  9. Összefoglaló képben: a pontfelhő az egyenessel, a két képernyő, és a specifikáció három sora.
- **Tippelj előbb!** 1. lépés; helyes: „nagyjából egyformán” (azonos arány → azonos nehézségi index; a lecke a saját
  mérésből is mutatja).
- **Interaktív:** a célpálya (valódi mérés kattintással); „Új mérés” gomb; célméret- és távolság-csúszka (a nehézségi
  index élőben); a 8. lépés kapcsolói.
- **Adatok:**
  - WCAG 2.2, 2.5.8 *Target Size (Minimum)*, AA szint: „The size of the target for pointer inputs is at least 24 by 24
    CSS pixels, except when: …” – a vásznon **saját fordításban** *(ellenőrizve: w3.org, Understanding SC 2.5.8,
    2026-12-16)*;
  - Fitts, P. M. (1954), *Journal of Experimental Psychology* 47(6); MacKenzie, I. S. (1992), *Human–Computer
    Interaction* 7 – a Shannon-féle alak *(ellenőrizendő)*;
  - a minta-mérés *(kitalált példa)*; „a” és „b” a mérésből – **nincs** kész szám a briefben.
  - Platformok tervezési irányelveinek célmérete (dp, pt) csak a tanári megjegyzésben, forrással, terméknév nélkül a
    vásznon *(ellenőrizendő)*.
- **Modulok:** TtTipp v1.1, DigUI v1.1 (`phone`, `button`, `card`), BioPlot v1.2 (`point`, `line`, tengelyek).
- **`JELÖLT`:** `DigTarget` (4.3).
- **Ne ismételd:** dk 9–10/07 (alkalmazásengedélyek, telepítés), dk 9–10/12 (akadálymentesség: képernyőolvasó,
  kontraszt), dk 5–6/12 (a jó diakocka: olvashatóság a hátsó sorból) – itt a **célméret mint mérhető ergonómia** és a
  **specifikáció** az új.
- **Buktatók:**
  - Kivetítőn az egér mozgása más, mint a telefonon az ujjé – a panel kimondja: a lecke az egérrel mér, a törvény alakja
    érintésnél is hasonló, a számok mások.
  - Az időmérés az `ev.ts`-ből (motor-API, 4. fejezet), nem a képkockából; a QA a mérést `__qaStates`-ben kitalált
    mintával tölti fel.
  - Reakcióidő-pontszám, rangsor, „ki a leggyorsabb” verseny nincs.
- **Lektor:** ajánlott (ergonómus / HCI).
- **Érzékeny tartalom:** nincs (a mérés nem tárolódik; egészségügyi állítás nincs).

### 08 · `08-sorkizaras` – Honnan jönnek a lyukak a sorkizárt bekezdésben?

- **Fejléc:** `témakör: 4. Szövegszerkesztés`. Spec: `"maxWords": 55`, `"review": ["tipográfus (ajánlott)"]`.
- **Tanulási cél:**
  - „Tipográfiai ismeretek”; Fogalmak: „bekezdésformázás”, „karakterformázás”, „oldal kialakítása”;
  - „speciális dokumentumokat hoz létre, alakít át és formáz meg”;
  - „ismeri egy adott feladat megoldásához szükséges digitális eszközök és szoftverek kiválasztásának szempontjait”;
  - (1.) „Algoritmus leírása egy algoritmusleíró eszköz segítségével”.
- **Tévhitek:**
  - „A sorkizárt szöveg mindig rendezettebb.” (Keskeny hasábban a sorkizárás nagy, egyenetlen szóközöket ad – a
    „folyók” lefelé futó fehér csíkok.)
  - „A lyukakat a betűtípus okozza.” (A **sortörés módja**: ugyanaz a szöveg, ugyanaz a betű, más tördelés → más
    szóközök.)
  - „A tördelő soronként dönt, és ennél jobb nincs.” (Az egész bekezdést mérlegelő tördelés néha egy korábbi sorba
    kevesebbet tesz, hogy a későbbiek ne essenek szét.)
  - „Elválasztás nélkül is mindegy.” (Az elválasztás finomabb töréspontot ad – a lyukak kisebbek.)
- **Kulcsvizuál:** **két hasáb egymás mellett** ugyanazzal a saját bekezdéssel (DigDoc-oldal, sorkizárva): bal oldalon a
  **mohó**, soronként döntő tördelés, jobb oldalon az **egész bekezdést mérlegelő** (`DigJustify`). Minden szóköz
  színezett sáv: halvány a normális, okker a nyújtott, cinóber a nagyon nyújtott; soronként egy kis „feszítettség”-oszlop
  a margón. A „folyót” egy függőleges, szaggatott ív emeli ki. Alul a sorok feszítettségének összege a két
  változatban (BioPlot-oszlop vagy szám).
- **Lépésvázlat:**
  1. *Tippelj!* Két sorkizárt hasáb, ugyanaz a szöveg és betű. „Miért lyukasabb az egyik?” (más a betű / más a
     sortörés / véletlen).
  2. **Sorkizárás:** a sor két széle egyenes; a sor maradék helyét a szóközök között osztja szét a program – a szóköz
     **rugalmas**. Balra zárt ↔ sorkizárt egy kapcsolóval.
  3. **Mohó tördelés:** soronként annyi szó, amennyi elfér – a sor a „Következő” gombra épül; a nyújtás sorról sorra
     kiírva.
  4. **A folyó:** egymás alatti nagy szóközök fehér csíkká állnak össze – a szem lefelé fut rajtuk.
  5. **Egész bekezdés:** a lehetséges töréspontok gráfja (minden szó vége egy csomópont, minden lehetséges sor egy él a
     „rossz-ság” értékével); a legkisebb összegű út (`DigJustify`) – egyszerűsítve, „modell” bélyeggel.
  6. *Tévhit-lépés:* „a betű okozza” – ugyanaz a betű és szöveg, csak a tördelő cserél: a folyó eltűnik vagy kisebb.
  7. **Elválasztás:** a feltételes elválasztás töréspontokat ad (a dk 5–6/11 elválasztására építve) – a nyújtás csökken.
  8. **Hasábszélesség:** csúszka – széles hasábnál a két módszer közel azonos; keskenynél nő a különbség → keskeny
     hasábhoz inkább balra zárt szöveg. A tipográfiai döntés szempontjai (hasáb, nyelv, elválasztás).
  9. Összefoglaló képben: a két hasáb kicsiben, a színezett szóközökkel, és a három szabály.
- **Tippelj előbb!** 1. lépés; helyes: „más a sortörés”.
- **Interaktív:** hasábszélesség-csúszka; elválasztás be/ki; tördelő: mohó ↔ egész bekezdés; a 3. lépésben soronkénti
  léptetés.
- **Adatok:** nincs mért adat. A minta-bekezdés **saját szöveg** (pl. a tördelésről magáról), magyarul, hosszú
  összetett szavakkal. A „rossz-ság” képlete *modell* (Knuth, D. E. – Plass, M. F.: *Breaking Paragraphs into Lines*.
  Software: Practice and Experience 11(11), 1981 – *ellenőrizendő*: a képlet és a hivatkozás; a lecke a saját,
  egyszerűsített változatát kimondja). A magyar tipográfiai szakszavak („folyó”, „lyukas sor”) *(ellenőrizendő – a
  lektor nézze)*.
- **Modulok:** TtTipp v1.1, DigDoc v1.1 (oldal, stílus, `sorkizárt` igazítás a mohó oldalhoz, `hyph`), BioPlot v1.2
  (feszítettség-oszlop).
- **`JELÖLT`:** `DigJustify` (4.3).
- **Ne ismételd:** dk 5–6/10 (szóközzel igazított cím), dk 5–6/11 (elválasztás, helyesírás-ellenőrző), dk 9–10/09
  (stílus, hosszú dokumentum, mező) – itt a **tördelés algoritmusa** az új.
- **Buktatók:**
  - A szélességeket a lecke `L.measure`-rel méri (Windowson más szélesség → más tördelés: rendben van, mert mindkét
    hasáb ugyanabból a mérésből számol). `L.checks()`: az egész bekezdést mérlegelő változat összege ≤ a mohóé.
  - Ellenőrizd, hogy a DigDoc sorkizárása és a `DigJustify` mohó változata ugyanazt a tördelést adja (ha nem, a mohó
    oldalt is a `DigJustify` rajzolja, és a DigDoc csak a keret).
  - Programnév (a ismert tördelőrendszerek neve) csak a tanári megjegyzésben.
- **Lektor:** ajánlott (tipográfus).
- **Érzékeny tartalom:** nincs.

### 09 · `09-kozos-szerkesztes` – Hogyan írhat ketten egyszerre ugyanabba a mondatba?

- **Fejléc:** `témakör: 5. Online kommunikáció` (0/1: a 4. témakör változáskövetése is itt). Spec: `"maxWords": 55`,
  `"review": ["informatikus – elosztott rendszerek (ajánlott)"]`.
- **Tanulási cél:**
  - „használja a két- vagy többrésztvevős kommunikációs lehetőségeket és alkalmazásokat”;
  - „A kollaboráció jellemzői, alkalmazási példák”; Fogalmak: „kollaboráció, kooperáció, csapatmunka”;
  - javasolt tevékenység: „Elektronikus kommunikáció szabályainak betartásával két- vagy többrésztvevős kommunikációs
    lehetőségek és felhőalkalmazások használata”;
  - (4.) „Közösen használt dokumentum kezelése, tárolása”; „Korrektúra alkalmazása, változások követése.
    Verziókövetés”; Fogalmak: „megosztott dokumentum, megjegyzés, korrektúra, változások követése”.
- **Tévhitek:**
  - „Egyszerre csak egy ember szerkesztheti, a többi vár.” (A közös szerkesztésnél mindenki helyben, azonnal ír; a
    műveletek később találkoznak.)
  - „Elég, ha mindkét gép megkapja a másik változtatását.” (Ha a művelet „a 7. helyre szúrj be” alakú, a másik
    beszúrása után a 7. hely már máshol van – a két gépen **más szöveg** lesz.)
  - „A változáskövetés két fájl összevetése.” (Követéskor a művelet szerzővel és idővel naplózódik; két kész verzió
    összevetése – a különbségkeresés – más eljárás.)
  - „A régi változat felülíródott.” (A verziótörténet visszaállítható pontokat őriz.)
- **Kulcsvizuál:** **két képernyő** (két DigUI-ablak, „Anna” és „Bence”, monogramos kör) ugyanazzal a mondattal,
  karakterhely-vonalzóval a szöveg alatt (`DigCollab`). Középen a „szerver” csíkja, ahol a műveletkártyák (`beszúr(7,
  "nagyon ")`, `töröl(12, 5)`) átkelnek. A naiv módnál a két képernyő szövege szétválik (cinóber különbség-kiemelés);
  transzformációval a kártya helye átszámolódik (a régi szám áthúzva, az új mellette), és a két szöveg azonos. Lent a
  **változáskövetés** sávja: beszúrás aláhúzva, törlés áthúzva, a szerző színével (`DigDiff` a verzió-összevetéshez).
- **Lépésvázlat:**
  1. *Tippelj!* „Anna a mondat elejére ír egy szót, Bence ugyanekkor a végéről töröl egyet. Mindkét gép megkapja a
     másikét. Ugyanaz lesz a szöveg a két gépen?” (igen / nem / attól függ).
  2. **Művelet:** a szerkesztés két fajtája – `beszúr(hely, szöveg)`, `töröl(hely, hossz)`; a hely a karakter sorszáma
     (vonalzó).
  3. *Tévhit-lépés:* naiv alkalmazás: mindkét gép a kapott műveletet változatlanul hajtja végre – a két szöveg eltér
     (lefuttatva, a különbség kiemelve).
  4. **A hely eltolása (transzformáció):** ha a másik előttem szúrt be, az én helyem annyival nő; ha előttem törölt,
     annyival csökken. A kártya új helye kiszámolódik – a két szöveg azonos. „Modell”, egyszerűsítve.
  5. **Egy sorrend:** a szerver minden műveletnek sorszámot ad; amit egy gép a saját változtatása után kap, azt
     transzformálja. Ütközés ugyanazon a helyen: egy szabály (pl. a korábbi sorszám nyer) dönt.
  6. **Változáskövetés:** ugyanaz a műveletnapló szerzővel és idővel – korrektúra-nézet (beszúrás aláhúzva, törlés
     áthúzva); elfogadás / elvetés gombbal; **megjegyzés** a margón.
  7. **Verziók és összevetés:** két mentett verzió különbsége szavanként (a leghosszabb közös rész megtartva, a többi
     beszúrás vagy törlés – `DigDiff`); visszaállítás egy régi verzióra.
  8. **Kollaboráció ↔ kooperáció:** ugyanazon a szövegen együtt dolgozni ↔ részekre osztani és a végén összerakni – két
     kis idővonal; mikor melyik jó (csapatmunka-szabályok: ki mit szerkeszt, megjegyzés, nem írjuk át szó nélkül a
     másikét).
  9. Összefoglaló képben: két képernyő, a transzformált kártya, a korrektúra-sáv, a verzió-idővonal.
- **Tippelj előbb!** 1. lépés; helyes: „attól függ” – a feloldás a 3–4. lépés (naiv: nem; transzformációval: igen).
- **Interaktív:** műveletválasztó gombok mindkét szereplőnek (beszúr / töröl, hely-csúszkával); „naiv ↔ transzformált”
  kapcsoló; a 6. lépésben elfogad/elvet; a 7. lépésben verzióválasztó.
- **Adatok:** nincs mért adat. A mondatok **saját szöveg**, a szereplők kitalált keresztnevek. A módszer forrása a
  tanári megjegyzésben: Ellis, C. A. – Gibbs, S. J.: *Concurrency control in groupware systems*. SIGMOD 1989
  *(ellenőrizendő)*; „a valódi szolgáltatások ezt vagy más módszert (pl. ütközésmentes adattípusokat) használnak” –
  általános megfogalmazás, terméknév nélkül.
- **Modulok:** TtTipp v1.1, DigDoc v1.1 (a korrektúra-nézet lapja – ha a DigDoc nem tud aláhúzott/áthúzott run-t
  színnel, a sáv a `DigDiff` saját rajza), DigUI v1.1 (`window`, `avatar`, `button`).
- **`JELÖLT`:** `DigCollab`, `DigDiff` (4.3).
- **Ne ismételd:** dk 5–6/05 (csomag, e-mail, felhő), dk 9–10/09 (hosszú dokumentum, mező), dk 9–10/14 (kérés–válasz a
  szerverrel) – itt a **párhuzamos szerkesztés** és a **változásnapló** az új.
- **Buktatók:**
  - A transzformáció egyszerűsített (két szereplő, egy szerver, karakteres műveletek); a panel kimondja.
  - A karakterhely 0-tól vagy 1-től: egyszer rögzítsd, és a vonalzó azt mutassa.
  - `L.checks()`: a transzformált mód minden gombkombinációra azonos szöveget ad a két gépen; a naiv mód a tipp
    példájában eltérőt.
- **Lektor:** ajánlott (informatikus – elosztott rendszerek).
- **Érzékeny tartalom:** nincs (a csapatmunka-szabályoknál nincs bántó tartalom).

### 10 · `10-csv-import` – Miért lett a mérési adatból dátum?

- **Fejléc:** `témakör: 6. Táblázatkezelés`. Spec: `"maxWords": 55`, `"sources": true`.
- **Tanulási cél:**
  - „Adatok bevitele különböző forrásokból”; Fogalmak: „adatimportálás; szöveg-, szám- és logikai típus;
    számformátumok, dátum- és időformátum”;
  - „Szám, szöveg, logikai típusok”;
  - „nagy adathalmazokat tud kezelni”;
  - javasolt tevékenység: „Az iskolai élethez és más tantárgyakhoz kapcsolódó, valamint közérdekű adatok gyűjtése
    különböző forrásokból”.
- **Tévhitek:**
  - „A CSV egy táblázat.” (Sima szöveg: sorok és elválasztójelek – típus, formátum, oszlopszélesség nincs benne.)
  - „Amit megnyitok, az ugyanaz az adat.” (Az importáló **találgat**: tagolójelet, tizedesjelet, típust – a rossz
    találat csendben átírja az adatot.)
  - „A 007 szám.” (Azonosító: szövegként kell beolvasni, különben a vezető nullák elvesznek.)
  - „Az idézőjel csak díszítés.” (Az idézőjelben álló vessző nem tagol: `"Kovács, Anna"` egy mező.)
- **Kulcsvizuál:** **nyers szöveg ↔ táblázat** (`DigCsv`): bal oldalon a CSV-fájl karakterei JetBrains Monóval, a
  tagolójelek (`,` `;`), az idézőjelek és a sorvégek kiemelve; jobb oldalon a DigSheet-rács, amelyet az importáló
  ebből épít. Középen az **import-beállítások** kártyája (tagolójel, tizedesjel, oszloponkénti típus: általános /
  szöveg / szám / dátum) – minden beállítás-váltás újraépíti a rácsot, a cellák típusa színcsíkkal.
- **Lépésvázlat:**
  1. *Tippelj!* Egy kitalált mérőeszköz CSV-je (vesszővel tagolt, ponttal tizedes) – „A magyar beállítású importáló
     (pontosvessző a tagolójel) hány oszlopot csinál belőle?” (3 / 1 / 4).
  2. **A CSV szöveg:** a nyers fájl kiemelt jelekkel – a sorvég új sor, a tagolójel új oszlop; minden más betű.
  3. **Rossz tagolójel:** a modell pontosvesszőt keres – minden sor egyetlen cellába kerül. Javítás: tagolójel =
     vessző.
  4. *Tévhit-lépés:* **típusfelismerés** – a modell a mezőkre mintát illeszt: a `3.5` tizedesvesszős beállításnál nem
     szám; a modell dátumnak ismeri fel (`3. 5.` → március 5.), a `007` számnak (→ 7). Csendes adatvesztés; a tanári
     megjegyzés: a modell szabályai kitaláltak, a valódi programok hasonlóan, de eltérően találgatnak.
  5. **Valódi eset:** kutatók génlistáiban a táblázatkezelő a génneveket dátummá alakította – egy vizsgálat szerint a
     génlistás mellékletű cikkek kb. ötödében; később a génnevek egy részét átnevezték (forrással, programnév nélkül a
     panelen).
  6. **Beállítás oszloponként:** tizedesjel = pont, az azonosító oszlop típusa = szöveg → helyes tábla; a cella
     típus-színcsíkja.
  7. **Idézőjel:** egy név oszlop `"Kovács, Anna"` mezővel – idézőjel nélkül a sor eggyel több oszlopra esik szét.
  8. **Nagy adat:** ugyanaz a beállítás 2000 soron – egy rossz sor (egy mezővel kevesebb) kiemelése; a szűrés és
     összegzés már a helyes típusokon (a dk 9–10/15 érték–formátum leckéjére hivatkozva). Karakterkódolás egy mondatban
     (dk 7–8/08).
  9. Összefoglaló képben: nyers szöveg → beállítások (tagoló, tizedes, típus, idézőjel) → tábla.
- **Tippelj előbb!** 1. lépés; helyes: „1”.
- **Interaktív:** az import-beállítások kártyája (tagolójel, tizedesjel, oszlopok típusa) – minden állás újraépíti a
  rácsot; a 7. lépésben „idézőjel be/ki”.
- **Adatok:**
  - a CSV-sorok *(kitalált példa)* – a `.md`-ben feliratként (`- csv 01: nap,homerseklet,azonosito`), a nyers alak
    szó szerint (a vesszők és pontok a feliratban; a build tizedespont-figyelmeztetése elfogadott, a jelentés felsorolja);
  - Ziemann, M., Eren, Y., El-Osta, A.: *Gene name errors are widespread in the scientific literature*. Genome Biology
    17, 177 (2016) – 18 folyóirat 2005–2015 közötti mellékletei, 3597 génlistás cikk, kb. egyötödükben hibás
    átalakítás *(részben – keresési összefoglaló; a kiadói oldal gépi lekérésre nem válaszolt)*;
  - Bruford, E. A. et al.: *Guidelines for human gene nomenclature*. Nature Genetics 52, 754–758 (2020) – pl. SEPT1 →
    SEPTIN1, MARCH1 → MARCHF1 *(részben – a példák sajtóösszefoglalóból; a gyártó a cikkben vagy a HGNC oldalán nézze
    meg)*.
- **Modulok:** TtTipp v1.1, DigSheet v1.2 (rács, `DigSheet.input` mint a cellatípus-modell alapja, `S.text`, típus-
  színcsík: `view {types}`), DigUI v1.1 (`window` az import-kártyához, `button`, `toggle`).
- **`JELÖLT`:** `DigCsv` (4.3).
- **Ne ismételd:** dk 7–8/08 (kódolás, UTF-8, „Ã¡”), dk 7–8/12 („ami számnak látszik…”), dk 9–10/15 (érték és
  formátum, dátum mint szám) – itt az **importálás** és a **típusfelismerés** az új.
- **Buktatók:**
  - A 9–10 szerződése szerint valódi program furcsaságát (1900-as szökőév, 15 jegyes kijelzés) nem tanítjuk; a
    típusfelismerés **modell**, a valódi esetet csak a forrásolt génnév-történet képviseli.
  - A CSV-feliratban a vessző és a pont szó szerint áll; ha a build valamit átalakítana (pl. `"` párosítás), a lecke
    saját escape-et használ, és a jelentés build-igényként jelzi.
- **Lektor:** nem kell.
- **Érzékeny tartalom:** nincs.

### 11 · `11-kimutatas` – Hogyan lesz kétezer sorból egy kis táblázat?

- **Fejléc:** `témakör: 6. Táblázatkezelés`. Spec: `"maxWords": 55`.
- **Tanulási cél:**
  - „táblázatkezelővel adatelemzést és számításokat végez”;
  - „Adatok elemzése, csoportosítása”; „Nagy adathalmazok kezelése. Keresés, rendezés, szűrés”; „Számítások végzése
    nagy adathalmazokon”;
  - „nagy adathalmazokat tud kezelni”; „az adatokat diagramon szemlélteti”;
  - javasolt tevékenység: „Összefüggések keresése nagyméretű adathalmazban a táblázatkezelő program eszközeivel”.
- **Tévhitek:**
  - „Csoportonkénti összeghez minden csoportra külön képlet kell.” (A **kimutatás** egy lépésben csoportosít és
    összesít – a SZUMHA-s megoldás (dk 9–10/16) csoportonként egy képlet.)
  - „A kimutatás 7 osztályt mutat, tehát 7 osztály van.” (Egy szóköz a „9.a ” végén vagy a „9. a” írásmód új csoportot
    nyit – **adattisztítás** kell.)
  - „A kimutatás átírja az adatot.” (Az adat érintetlen; a kimutatás egy nézet, amelyet a forrásból számol.)
  - „Egy kimutatás egy kérdés.” (A mezők áthúzásával ugyanaz az adat más kérdésre felel.)
- **Kulcsvizuál:** **mezőpolcok és a kupacok** (`DigPivot`): fent a kitalált iskolai könyvtár kölcsönzési naplója
  (DigSheet-ablak, 2000 sor görgetve – a lecke saját tömbjéből egy 12 soros ablak), a mezőnevek húzható kártyák. Alatta
  négy polc: **sor**, **oszlop**, **érték**, **szűrő**. Amikor a „évfolyam” a sor-polcra kerül, a naplósorok kis
  csíkokként a csoportjuk kupacába repülnek, és a kupac mellett az összeg/darabszám nő. Jobbra az eredmény-tábla és
  oszlopdiagramja (MatChart).
- **Lépésvázlat:**
  1. *Tippelj!* „2000 kölcsönzés, négy évfolyam. Hány képlet kell, hogy megtudd, melyik évfolyam kölcsönzött a
     legtöbbet?” (4 / 2000 / egy sem: egy kimutatás).
  2. **Csoportosítás:** az évfolyam a sor-polcra – a sorok a kupacokba repülnek; a csoport = azonos érték.
  3. **Összesítés:** az érték-polcon darabszám, összeg (kölcsönzési napok), átlag – a függvény kiválasztható.
  4. **Két dimenzió:** a műfaj az oszlop-polcra → kereszttábla (évfolyam × műfaj); a sor- és oszlopösszeg.
  5. *Tévhit-lépés:* az osztály a sor-polcon: **több** kupac, mint ahány osztály van – a „9.a ” (szóközzel) és a „9. a” külön
     kupac. Adattisztítás: a felesleges szóközök levágása (`KIMETSZ` – a lecke `DigSheet.fn`-nel veszi fel, a magyar név
     ellenőrizendő) és egységes írásmód → annyi csoport, ahány osztály.
  6. **Szűrő-polc és arány:** csak egy félév; a cella a végösszeg százalékában.
  7. **Diagram a kimutatásból:** oszlopdiagram – a kategória a sorpolcról, a magasság az értékből; csoportosított ↔
     halmozott.
  8. **Mikor melyik?** Ugyanaz SZUMHA-val (dk 9–10/16): képlet csoportonként, a forrás változását követi; a kimutatás
     gyors, de nézet. A lecke modelljében azonnal frissül – a valódi programban frissíteni kell *(ellenőrizendő –
     ha nem igazolható, a mondat elmarad)*.
  9. Összefoglaló képben: a négy polc, a kupacok, a kereszttábla és az adattisztítás két sora.
- **Tippelj előbb!** 1. lépés; helyes: „egy sem: egy kimutatás” (a SZUMHA-s megoldás 4 képlet – a 8. lépés).
- **Interaktív:** a mezőkártyák húzhatók a polcokra (vagy kattintással a következő polcra); az összesítő függvény
  választója; a 5. lépésben „adattisztítás be/ki”.
- **Adatok:** *(kitalált példa)* 2000 kölcsönzés, seedelt generátorral a lecke kódjában (évfolyam, osztály, műfaj,
  hónap, napok); a „piszkos” sorok aránya a `.md` adatában; minden összeg a lecke számolása. Valós könyvtár, iskola nincs.
- **Modulok:** TtTipp v1.1, DigSheet v1.2 (a látható ablak külön kis `DigSheet` – 0/6; `DigSheet.fn` a `KIMETSZ`-hez;
  a SZUMHA az ellenőrzéshez), MatChart v1.1 (oszlopdiagram).
- **`JELÖLT`:** `DigPivot` (4.3).
- **Ne ismételd:** dk 7–8/12 (rendezés, szűrés, „csoportosítás, kiemelés, diagram” egy lépésben), dk 9–10/16 (SZUMHA,
  feltételes statisztika), matek 11–12/14 (Simpson, súlyozott átlag – **nem** tévhit itt) – itt a **kimutatás** és az
  **adattisztítás** az új.
- **Buktatók:**
  - `L.checks()`: minden kimutatás-cella egyezik a lecke DigSheet-es SZUMHA/DARABTELI-ellenőrzésével (egy kis mintán a
    modulban, a 2000 soron a lecke JS-ében).
  - A DigSheet `DARABTELI` szövegfeltétele kis- és nagybetűtől független (modulfejléc) – a „9.A” tehát **nem** külön
    csoport a modulban; a tévhit-lépés csak a szóközös és a „9. a” változatot használja, és a kis-/nagybetűről nem állít.
- **Lektor:** nem kell.
- **Érzékeny tartalom:** nincs.

### 12 · `12-anscombe` – Ugyanaz az átlag, ugyanaz a trendvonal – ugyanaz az adat?

- **Fejléc:** `témakör: 6. Táblázatkezelés`. Spec: `"maxWords": 55`, `"sources": true`.
- **Tanulási cél:**
  - „az adatokat diagramon szemlélteti”; „Az adatok grafikus ábrázolási lehetőségei”;
  - Fogalmak: „diagram létrehozása, diagramtípusok, diagram-összetevők”, „függvények használata, függvény
    paraméterezése”;
  - „a problémamegoldás során függvényeket célszerűen használ”;
  - javasolt tevékenység: „Más tantárgyakhoz kapcsolódó projektben az adatok feldolgozása táblázatkezelő program
    segítségével, és következtetések levonása az eredményekből”.
- **Tévhitek:**
  - „Ha a statisztikák egyeznek, az adatok hasonlók.” (Anscombe négy adatsora: egyforma átlag, szórás, korreláció,
    trendvonal – négy teljesen más kép.)
  - „Magas korreláció = egyenes vonalú kapcsolat.” (A II. sor görbe, a IV. sorban egyetlen pont csinálja.)
  - „A trendvonalat az adat minden pontja egyformán húzza.” (Egy kilógó pont elfordíthatja – húzd meg!)
  - „Bármilyen adatra jó a vonaldiagram.” (A rendezetlen x-ekhez húzott vonal cikcakk; összefüggéshez pontdiagram
    kell.)
- **Kulcsvizuál:** **négy tábla, egy statisztika-kártya, négy diagram**: bal oldalon a négy adatsor (DigSheet,
  kicsiben), alattuk a közös statisztika-sor (`ÁTLAG`, szórás, `KORREL`, meredekség, metszéspont – a `DigFit` számolja,
  a cellák a DigSheet `fn`-bővítésével), mindegyik oszlopban ugyanaz a szám. Jobbra a 2 × 2 **pontdiagram** (BioPlot),
  egyenként felfedve, mindegyiken ugyanaz a trendvonal. A IV. ábra kilógó pontja húzható.
- **Lépésvázlat:**
  1. *Tippelj!* „Négy adatsor, mindegyikben 11 pont: az átlag, a szórás, a korreláció és a trendvonal mind egyezik.
     Hasonló-e a négy pontdiagram?” (igen / nem / nem tudni rajz nélkül).
  2. **A számok:** a négy tábla és a statisztika-sor – a függvények a táblázatból számolnak; ugyanaz a négy szám
     (kerekítve).
  3. **Pontdiagram és összetevői:** tengely, tengelycím, adatpont, cím, jelmagyarázat – az I. sor rajza.
  4. **A négy kép:** a II., III., IV. egyenként – görbe, egy kilógó pont, egyetlen pont vezérli.
  5. **Trendvonal:** a legkisebb négyzetek egyenese, egy mondatban („a függőleges eltérések négyzetösszege a
     legkisebb”) – a négyzetek kis rajza az I. soron.
  6. *Tévhit-lépés:* „a trendvonalat minden pont egyformán húzza” – a III. sor kilógó pontja húzható: az egyenes és a
     korreláció élőben fordul; visszahúzva egy pont nélkül más egyenes.
  7. **Diagramtípus a kérdéshez:** összevetés → oszlop; időbeli változás → vonal; rész–egész → kör / halmozott;
     összefüggés → pont. Ugyanaz az I. sor vonaldiagramon (a táblázat sorrendjében): cikcakk – lefuttatva.
  8. **Honnan tudjuk?** Anscombe 1973-ban szerkesztette a négy sort, hogy megmutassa: előbb rajzolj, aztán számolj. A
     korreláció és az ok-okozat kérdése a matek 9–10/14-ben – hivatkozás.
  9. Összefoglaló képben: a négy diagram kicsiben ugyanazzal az egyenessel, a statisztika-sor, és a diagramválasztó
     kártyák.
- **Tippelj előbb!** 1. lépés; helyes: „nem”.
- **Interaktív:** a négy diagram felfedése gombbal; húzható pont (6. lépés, BioPlot `drag`); diagramtípus-váltó (7.
  lépés).
- **Adatok:**
  - Anscombe-négyes, 4 × 11 (x, y) pár – *(részben: a terv a közismert értékeket használta; gyártáskor a cikkel – F. J.
    Anscombe: Graphs in Statistical Analysis. The American Statistician 27(1), 1973, 17–21 – vagy az R
    `datasets::anscombe` leírásával vesd össze)*. *(saját számolás, Python 2026-12-16 – ellenőrző érték)*: mind a négy
    sorra x átlaga 9, x mintabeli varianciája 11, y átlaga 7,50, y varianciája 4,12–4,13, a korreláció 0,816, a
    trendvonal y ≈ 3,00 + 0,500 · x. A lecke ezeket **számolja**, nem írja be.
  - A függvénynevek: `KORREL`, `METSZ` *(részben – a magyar súgó találati listájában)*, `MEREDEKSÉG`, a szórásfüggvény
    magyar neve *(ellenőrizendő)*. A lecke `DigSheet.fn`-nel veszi fel őket; a panel egyszer: „A te programodban a nevek
    és a jelek kicsit eltérhetnek.”
- **Modulok:** TtTipp v1.1, DigSheet v1.2 (négy kis tábla, `DigSheet.fn` – KORREL, METSZ, MEREDEKSÉG, szórás), BioPlot
  v1.2 (pontok, `line`, `drag`), TortCards v1.1 (diagramválasztó kártyák, 7. vagy 9. lépés).
- **`JELÖLT`:** `DigFit` (4.3).
- **Ne ismételd:** matek 9–10/14 (középértékek, szóródás, levágott tengely, „Együtt mozog – de oka-e?”), dk 9–10/15
  (kördiagram 140 %) – itt a **statisztika ↔ rajz** és a **diagramtípus választása** az új.
- **Buktatók:**
  - A „szórás” a táblázatkezelőkben kétféle (minta / sokaság) – a lecke egyet választ, és a tanári megjegyzés kimondja.
  - A kerekítés: a statisztika-sor 2–3 tizedesre kerekítve egyezik; a lecke nem állítja, hogy a nyers számok
    jegyre egyeznek.
  - Datasaurus-típusú újabb adatsor csak ellenőrzött licenccel *(ellenőrizendő)*; ha nincs, kimarad.
- **Lektor:** nem kell.
- **Érzékeny tartalom:** nincs.

### 13 · `13-tablakapcsolat` – Miért nem írunk mindent egyetlen táblába?

- **Fejléc:** `témakör: 7. Adatbázis-kezelés`. Spec: `"maxWords": 55`, `"review": ["informatikatanár (ajánlott)"]`.
- **Tanulási cél:**
  - „ismeri az adatbázis-kezelés alapfogalmait”; „Strukturált adattárolás”;
  - „Táblakapcsolatok létrehozása, felhasználása”; Fogalmak: „adatbázis, adattábla; sor, rekord; oszlop, mező;
    adattípus, kapcsolat”;
  - javasolt tevékenység: „Adott adathalmaz, például települési, népesedési adatok esetén érvelés az adathalmaz
    táblázatkezelővel vagy adatbázis-kezelő rendszerrel történő feldolgozása mellett”.
- **Tévhitek:**
  - „Egy nagy táblázat a legegyszerűbb.” (Ugyanaz az adat sokszor ismétlődik – **redundancia** –, és a módosításkor
    elég egyet kihagyni, hogy az adat ellentmondjon önmagának.)
  - „A név jó azonosító.” (Két azonos nevű olvasó; a név változhat – **kulcs** kell: egyedi, nem változó azonosító.)
  - „Több tábla = több munka.” (Egy adat egy helyen: a módosítás egy cella.)
  - „A kapcsolat egy vonal a rajzon.” (A gyerektábla mezője a szülőtábla kulcsát tárolja – a vonal ennek a képe.)
- **Kulcsvizuál:** **egy tábla → három tábla** (`DigSchema`): fent a kitalált iskolai könyvtár „mindent egybe”
  kölcsönzési táblája (DigSheet, kb. 40 sor): olvasó neve, osztálya, címe, könyv címe, szerzője, kölcsönzés dátuma. Az
  ismétlődő értékek azonos színnel kiemelve (egy olvasó adatai 7 sorban). Alul a felbontás: **olvasó**, **könyv**,
  **kölcsönzés** táblakártya a mezőlistával, kulcsjellel (rajzolt kulcs-ikon), és a kapcsolati vonal „1 – sok”
  jelöléssel. A sorok szétválnak és a kártyákba „úsznak”.
- **Lépésvázlat:**
  1. *Tippelj!* „A kitalált Réka új osztályba kerül. Hány cellát kell átírni a nagy táblában?” (1 / annyit, ahány
     kölcsönzése van / az egész oszlopot) – a szám a táblából számolandó.
  2. **Redundancia:** a kiemelés – ugyanaz az adat sokszor.
  3. **Anomáliák:** módosítás (egy sor kimarad → két osztály egy olvasónak), beszúrás (új könyv kölcsönzés nélkül nem
     vehető fel), törlés (az utolsó kölcsönzés törlésével elveszik a könyv adata) – mind lefuttatva a nagy táblán.
  4. **Felbontás:** olvasó, könyv, kölcsönzés tábla; minden adat egy helyen. Az olvasó tábla egy sora = egy olvasó.
  5. **Kulcs:** egyedi azonosító (`olvaso_id`) – az **elsődleges kulcs**; *tévhit-lépés*: két „Kiss Réka” a
     név-kulccsal összeolvad, az azonosítóval nem.
  6. **Kapcsolat:** a kölcsönzés tábla `olvaso_id` mezője a szülő kulcsára mutat (**idegen kulcs**); egy olvasó – sok
     kölcsönzés (1:N). A kapcsolati ábra vonala.
  7. **Sok–sok:** olvasó ↔ könyv sok–sok kapcsolat – a kölcsönzés tábla köti össze (kapcsolótábla); a dátum ide
     tartozik, nem az olvasóhoz és nem a könyvhöz.
  8. **Táblázat vagy adatbázis?** Érvelés kártyákkal: méret, több felhasználó, típusellenőrzés, kapcsolatok,
     jogosultság ↔ gyors számolás, diagram, egyszeri elemzés – a kitalált települési adat példáján.
  9. Összefoglaló képben: a nagy tábla kiemelt ismétlései → a három kártya a kulcsokkal és a vonalakkal.
- **Tippelj előbb!** 1. lépés; helyes: „annyit, ahány kölcsönzése van” (a szám a lecke táblájából; a 4. lépés után: 1).
- **Interaktív:** az olvasó átnevezése / átsorolása gombbal mindkét szerkezetben (a nagy táblában egy sort „elfelejt”
  – kapcsoló); a 3. lépés anomália-gombjai; a 8. lépés érvkártyái (TortCards).
- **Adatok:** *(kitalált példa)* olvasók, könyvek (kitalált címek, vagy közkincs szerzők valós művei – pl. 1955 előtt
  elhunyt magyar szerzők; a gyártó a halálozási évet egy forrásban ellenőrzi), kölcsönzések – seedelt. Minden darabszám
  a lecke számolása.
- **Modulok:** TtTipp v1.1, DigSheet v1.2 (táblák `hdr: false, head: 1, types`; a nagy tábla látható része külön kis
  `DigSheet`), TortCards v1.1 (érvkártyák).
- **`JELÖLT`:** `DigSchema` (4.3).
- **Ne ismételd:** dk 9–10/17 (adattábla, rekord, mező, típus, ÉS/VAGY szűrés), dk 7–8/12 („a sor összetartozik”) –
  itt a **több tábla** és a **kulcs** az új.
- **Buktatók:**
  - „Normálforma” szó csak a tanári megjegyzésben; a vásznon „egy adat egy helyen”.
  - Az SQL-kapcsoló (0/4) itt csak a táblák szerkezetét mutatja (`CREATE TABLE` nincs; legfeljebb egy `SELECT` a 6.
    lépésben) – a lekérdezés a 14–15. lecke témája.
- **Lektor:** ajánlott (informatikatanár).
- **Érzékeny tartalom:** nincs (kitalált olvasók; az olvasási szokás nem minősít).

### 14 · `14-osszekapcsolas` – Hány sort ad két tábla összekapcsolása?

- **Fejléc:** `témakör: 7. Adatbázis-kezelés`. Spec: `"maxWords": 55`.
- **Tanulási cél:**
  - „strukturáltan tárolt nagy adathalmazokat kezel, azokból egyedi és összesített adatokat nyer ki”;
  - „Lekérdezések készítése”; „Táblakapcsolatok létrehozása, felhasználása”; „Közérdekű adatbázisok elérése”;
  - Fogalmak: „lekérdezés”, „kapcsolat”, „szűrési feltétel”;
  - javasolt tevékenység: „Adatok szűrése, lekérdezése és nyomtatása online adatbázisokból, például menetrendekből, …”;
    „Adatok szűrése, lekérdezése és nyomtatása egytáblás és többtáblás adatbázisokból adatbázis-kezelő rendszer
    segítségével”.
- **Tévhitek:**
  - „Összekapcsolás után ugyanannyi sor marad.” (Annyi, ahány **pár** a kapcsolómezőn egyezik: kevesebb is lehet –
    a pár nélküli sor kimarad –, és több is – egy sorhoz több pár.)
  - „Ha egy sor nem talál párt, hibaüzenetet kapok.” (Csendben kimarad.)
  - „Bármelyik közös nevű mező jó kapcsolómező.” (A nem kulcs mezőn – pl. a megálló nevén, ha két megállónak azonos a
    neve – a sorok megsokszorozódnak.)
  - „A menetrend egy nagy táblázat.” (Több kapcsolt tábla: megálló, járat, megállási idő.)
- **Kulcsvizuál:** **két tábla, vonalak, eredmény** (`DigJoin`): bal oldalon a kitalált menetrend **járat** táblája,
  jobbra a **megállási idő** tábla (DigSheet, kicsiben). Minden egyező kapcsolómező-pár között vonal; a pár nélküli sor
  szürke, áthúzott „nincs pár” jellel. Lent az eredménytábla, sorai a vonalak mentén „összeállnak”; a sorszám élőben.
  A lekérdezés-kártya (táblák, kapcsolómező, feltétel, rendezés) és – kapcsolóval – egy sor SQL.
- **Lépésvázlat:**
  1. *Tippelj!* „A járat táblában 6 járat, a megállási idő táblában 40 sor. Hány sort ad az összekapcsolásuk a járat
     azonosítója szerint?” (6 / 40 / 240) – minden megállási idő pontosan egy járathoz tartozik; a sorszám a lecke
     motorjából.
  2. **Kapcsolómező:** a megállási idő minden sora egy járat azonosítóját tárolja – a vonalak.
  3. **A pár nélküli sor:** egy elírt azonosító → kimarad, hibaüzenet nincs. A kimaradó sor megtalálása: a „pár nélküli
     sorok” lekérdezés (a modellben: külön gomb).
  4. *Tévhit-lépés:* rossz kapcsolómező – a megálló **neve** szerint kötjük a megálló táblát, ahol két megálló neve
     azonos („Iskola” – két irányban): a sorok száma megnő; a vonalak elágaznak.
  5. **Három tábla:** megálló – megállási idő – járat; a kérdés: „Mikor indul járat az Iskola megállóból a Vasútállomás
     felé 7 és 8 óra között?”
  6. **Lekérdezés több táblából:** kapcsolás + szűrés (megálló, időtartomány) + rendezés (idő szerint); a kártya és a
     SQL egyezik; az eredmény a motorból.
  7. **Idő mint adattípus:** az indulási idő **idő** típusú mező – a „7:05” és a „07:05” szövegként rosszul rendeződik,
     időként jól (lefuttatva).
  8. **Közérdekű adat:** a menetrendet sok közlekedési társaság nyílt, kapcsolt táblás formátumban teszi közzé (a
     formátum neve és forrása a tanári megjegyzésben – *ellenőrizendő*); ugyanez a táblázatkezelőben FKERES-sel soronként
     (dk 9–10/16).
  9. Összefoglaló képben: két tábla vonalakkal → eredmény; a három jelenség (pár nélkül kimarad, rossz mező
     sokszoroz, idő típus) kártyán.
- **Tippelj előbb!** 1. lépés; helyes: „40” (minden gyerek-sornak egy párja van; a „6” és a „240” a két tipikus rossz
  kép). A kimaradó, elírt azonosítójú sor csak a 3. lépésben kerül az adatba (kapcsolóval), és onnan a sorszám 39.
- **Interaktív:** kapcsolómező-választó (azonosító / név); „pár nélküli sorok” gomb; a 6. lépésben megálló- és
  időtartomány-választó; SQL-kapcsoló.
- **Adatok:** *(kitalált példa)* menetrend: kitalált megállónevek (köznevek: „Iskola”, „Piac tér”, „Vasútállomás”),
  kitalált járatok; seedelt. Valós közlekedési társaság, település nincs. A nyílt menetrend-formátum (pl. a GTFS) leírása
  *(ellenőrizendő: a formátum hivatalos oldala és licenc-feltételei; csak a tanári megjegyzésben)*.
- **Modulok:** TtTipp v1.1, DigSheet v1.2 (táblák, `types` – szöveg, idő a típuscímkén; a DigSheet nem ismer idő
  típust: a rendezést a `DigJoin` motorja végzi, a cella szöveget mutat – a modell kimondja).
- **`JELÖLT`:** `DigJoin` (4.3).
- **Ne ismételd:** dk 9–10/16 (FKERES, keresőtábla), dk 9–10/17 (szűrés egy táblán) – itt az **összekapcsolás**
  sorszám-viselkedése az új.
- **Buktatók:**
  - „Belső összekapcsolás”, „külső összekapcsolás” szó csak a tanári megjegyzésben; a vásznon „csak a párosak” ↔ „a
    párnélküliek is” (ha a gyártó a külső kapcsolást egy lépésben mutatja).
  - `L.checks()`: a kártya, az SQL-felirat és a motor eredménye egyezik; a sorszámok a motorból.
- **Lektor:** nem kell.
- **Érzékeny tartalom:** nincs.

### 15 · `15-osszesito-lekerdezes` – Miért más az eredmény, ha előbb szűrsz?

- **Fejléc:** `témakör: 7. Adatbázis-kezelés`. Spec: `"maxWords": 55`.
- **Tanulási cél:**
  - „strukturáltan tárolt nagy adathalmazokat kezel, azokból egyedi és összesített adatokat nyer ki”;
  - „Függvényhasználat adatok összesítésére”; „Szűrési feltételek megadása”; „Jelentések készítése”;
  - Fogalmak: „összeg, átlag, szélsőérték, darabszám, szűrés, szűrési feltétel, logikai műveletek”, „jelentés”;
  - javasolt tevékenység: „Adott problémának megfelelő adattípusok választása, szűrési és lekérdezési feltételek,
    összesítő függvények alkalmazása egy adatbázis-kezelő programban”.
- **Tévhitek:**
  - „Mindegy, hogy előbb szűrök vagy előbb átlagolok.” (A sorok szűrése a csoportosítás **előtt** más kérdés, mint a
    csoportok szűrése **utána**.)
  - „Az üres mező nulla.” (Az üres érték kimarad az átlagból és a mező szerinti darabszámból – az átlag más lesz, mint
    nullával.)
  - „A darabszám mindig a sorok száma.” (A sorok darabszáma ↔ egy mező kitöltött értékeinek darabszáma.)
  - „A jelentés csak kinyomtatott lekérdezés.” (Csoportfejléc, részösszeg, végösszeg – a jelentés szerkezete.)
- **Kulcsvizuál:** **lekérdezés-folyam** (`DigQuery`): balról jobbra öt állomás – tábla → sorszűrés → csoportosítás →
  összesítés → csoportszűrés → rendezés; a sorok kis csíkként haladnak, a kiszűrtek leesnek, a csoportok kupacba
  állnak, az összesítő szám a kupac fölött. A sorszűrés kártyája áthúzható a csoportszűrés helyére – a folyam
  újrafut. Alul az eredmény (DigSheet) és egy oszlopdiagram (MatChart); kapcsolóval egy sor SQL.
- **Lépésvázlat:**
  1. *Tippelj!* Kitalált sportnapi eredmények (osztály, versenyző, pont). „A: előbb csak az 50 pont fölötti
     eredményeket tartjuk meg, aztán osztályátlagot számolunk. B: előbb osztályátlag, aztán az 50 fölötti átlagú
     osztályokat. Ugyanazokat az osztályokat kapjuk?” (igen / nem / csak véletlenül).
  2. **Csoportosítás és összesítés:** osztályonként összeg, átlag, legkisebb, legnagyobb, darabszám – a kupacok fölött.
  3. **Sorszűrés a csoportosítás előtt:** a feltétel sorokra; az átlagok megváltoznak (csak a jó eredmények átlaga).
  4. **Csoportszűrés utána:** a feltétel az összesített értékre; a csoportok maradnak vagy kiesnek. A két eredmény
     egymás mellett – a tipp feloldása.
  5. *Tévhit-lépés:* „az üres = 0” – egy kitalált versenyző pontja üres (nem indult): az átlag üressel ↔ nullával; a
     darabszám sorokra ↔ a pont mezőre (lefuttatva).
  6. **Több mező szerint:** osztály és versenyszám szerinti csoportok; a sorrend (rendezés) az összesített érték szerint.
  7. **Összesítés kapcsolt táblán:** az osztályfőnök neve egy másik táblából (a 14. lecke összekapcsolására egy
     mondattal hivatkozva) – az összekapcsolás az összesítés előtt történik.
  8. **Jelentés:** csoportfejléc, a csoport sorai, részösszeg, végösszeg – nyomtatható nézet; a jelentés a lekérdezés
     eredményéből épül.
  9. Összefoglaló képben: a folyam öt állomása, a két szűrőhely, és az üres érték szabálya.
- **Tippelj előbb!** 1. lépés; a helyes válasz a kitalált adatból (a gyártó úgy választja, hogy a két eredmény
  **különbözzön** – „nem”).
- **Interaktív:** a szűrőkártya áthúzása (vagy kapcsoló) a két hely között; küszöb-csúszka; összesítő függvény
  választója; „üres = 0” kapcsoló (5. lépés); SQL-kapcsoló (`WHERE` ↔ `HAVING`).
- **Adatok:** *(kitalált példa)* kb. 60 sor, seedelt; minden átlag és darabszám a lecke motorjából.
- **Modulok:** TtTipp v1.1, DigSheet v1.2 (eredménytábla; az ÁTLAG/DARAB ellenőrzéshez – a DigSheet a szöveget és az
  üreset kihagyja, mint a modell), MatChart v1.1 (oszlopdiagram).
- **`JELÖLT`:** `DigQuery` (4.3).
- **Ne ismételd:** dk 9–10/17 (7. lépés: rekordszám és átlag csoportonként), 11 (kimutatás – táblázatban), matek 11–12/14
  (Simpson) – itt a **szűrés helye** és az **üres érték** az új.
- **Buktatók:**
  - Az SQL `NULL` szót a vásznon „üres” helyettesíti; az SQL-sor kódban rögzített kulcsszavakkal, `.md`-felirattal.
  - `L.checks()`: a motor eredménye egyezik a lecke saját, független JS-számolásával és a DigSheet ÁTLAG/DARAB-bal.
- **Lektor:** nem kell.
- **Érzékeny tartalom:** nincs (a pontszámok kitaláltak; osztályok rangsorát a lecke nem minősíti).

### 16 · `16-modositas-torles` – Mi lesz a kölcsönzésekkel, ha töröljük az olvasót?

- **Fejléc:** `témakör: 7. Adatbázis-kezelés`. Spec: `"maxWords": 55`.
- **Tanulási cél:**
  - „a feladatmegoldás során az adatbázisba adatokat visz be, módosít és töröl, űrlapokat használ, jelentéseket nyomtat”;
  - „Adatok módosítása, hozzáfűzése, törlése”; „Táblakapcsolatok létrehozása, felhasználása”;
  - Fogalmak: „hozzáférési jogosultság”, „adattípus”, „kapcsolat”.
- **Tévhitek:**
  - „A törlés csak azt az egy sort érinti.” (Kapcsolt táblában a gyerek-sorok **árvák** maradnak – vagy a szabály
    szerint velük törlődnek, vagy a törlés meg sem történik.)
  - „A módosító lekérdezés az éppen kijelölt sort írja át.” (A **feltételnek** megfelelő összes sort; feltétel nélkül
    mindet.)
  - „Majd visszavonom.” (A végrehajtott módosító lekérdezésnek a modellben nincs visszavonás – előbb nézd meg szűréssel,
    és legyen mentés.)
  - „Törölni kell, ami már nem aktív.” (Gyakran jobb **archiválni**: egy „aktív” mező, a múlt adatai megmaradnak.)
- **Kulcsvizuál:** **szülő–gyerek fa** (`DigIntegrity`): bal oldalon az olvasó tábla, jobbra a kölcsönzés tábla
  (DigSheet), minden kölcsönzésből vonal az olvasójához. Törléskor a választott szabály szerint: **tiltás** (a törlés
  piros pecséttel elutasítva), **kaszkád** (a gyerek-sorok lavinaszerűen, egymás után elhalványulnak – a számláló fut),
  **szabály nélkül** (a gyerek-sorok vonala elszakad, a sor „árva” jelet kap). Fent a módosító lekérdezés kártyája
  (tábla, új érték, feltétel) és a hatókör-kiemelés: a feltételnek megfelelő sorok.
- **Lépésvázlat:**
  1. *Tippelj!* „Töröljük a kitalált Ádám olvasót. Három kölcsönzése van a kapcsolt táblában. Ha az adatbázisban nincs
     szabály a kapcsolatra, mi lesz velük?” (velük törlődnek / megmaradnak gazdátlanul / a törlés nem sikerül).
  2. **Hozzáfűzés:** új olvasó – a típus- és kulcsellenőrzés: dátummezőbe nem kerül szöveg, a már létező azonosító
     elutasítva.
  3. **Módosítás feltétellel:** „a 10.b osztály új neve 11.b” – a módosító lekérdezés a feltételnek megfelelő összes
     sort átírja; a hatókör előtte kiemelve.
  4. *Tévhit-lépés:* a feltétel lemarad → minden olvasó osztálya „11.b” (lefuttatva, a sorszám a motorból); visszavonás
     nincs – a mentésből visszaállítás. Szabály: előbb lekérdezés ugyanazzal a feltétellel, csak utána módosítás.
  5. **Törlés és árvák:** szabály nélkül a kölcsönzések megmaradnak, olvasó nélkül – a jelentésben „ismeretlen olvasó”.
  6. **Hivatkozási épség:** szabály a kapcsolatra – tiltás (amíg van kölcsönzés, nem törölhető) ↔ kaszkád (velük
     törlődnek). Kaszkád egy nagyobb láncon: osztály → diákok → kölcsönzések – a lavina számlálója.
  7. **Archiválás törlés helyett:** „aktív” logikai mező; a lekérdezések szűrnek rá; a múlt kölcsönzései megmaradnak.
  8. **Ki módosíthat?** Jogosultság szerepkörönként (olvasás, hozzáfűzés, módosítás, törlés) – a dk 9–10/17 szerepköreire
     egy mondattal; a módosítások naplója (ki, mikor, mit).
  9. Összefoglaló képben: a három törlési szabály egymás mellett, a feltételes módosítás hatóköre, az archiválás.
- **Tippelj előbb!** 1. lépés; helyes: „megmaradnak gazdátlanul” (szabály nélkül) – a 6. lépés mutatja a másik két
  választ mint szabályt.
- **Interaktív:** törlési szabály választója (nincs / tiltás / kaszkád); feltétel be/ki a módosító lekérdezésen; a 2.
  lépésben a beviendő értékek gombjai (jó / rossz típus / létező kulcs); SQL-kapcsoló (`UPDATE`, `DELETE`).
- **Adatok:** *(kitalált példa)* olvasók, osztályok, kölcsönzések – seedelt; minden darabszám a motorból.
- **Modulok:** TtTipp v1.1 (`stamp` – „elutasítva”, a saját felirattal), DigSheet v1.2 (táblák), DigUI v1.1 (`icon` –
  lock, trash, person; `button`).
- **`JELÖLT`:** `DigIntegrity` (4.3).
- **Ne ismételd:** dk 9–10/17 (8. lépés: négy szerepkör jogosultsága), 13 (kulcs, kapcsolat – csak hivatkozás) – itt a
  **módosító lekérdezés hatóköre** és a **hivatkozási épség** az új.
- **Buktatók:**
  - A „hivatkozási épség” a kerettanterv szava nem; a vásznon „a kapcsolat szabálya”, a szakszó első előforduláskor
    zárójelben (0/2).
  - Hogy egy valódi adatbázis-kezelő alapból melyik szabályt alkalmazza, a lecke **nem** állítja (rendszerenként eltér
    *(ellenőrizendő)*).
- **Lektor:** nem kell.
- **Érzékeny tartalom:** nincs.

### 17 · `17-szinkron-mentes` – Ha minden a felhőben van, hogyan veszhet el a dolgozat?

- **Fejléc:** `témakör: 8. A digitális eszközök használata`. Spec: `"maxWords": 55`, `"sources": true`, `"review":
  ["online biztonsági / adatbiztonsági szakember"]`.
- **Tanulási cél:**
  - „Felhőszolgáltatások igénybevétele, használata a csoportmunkában”; „Állományok kezelése és megosztása a felhőben,
    jogosultságok kiosztása, kezelése”;
  - Fogalmak: „felhőszolgáltatások, szinkronizálás, jogosultságok”, „digitális kártevők és védekezés ellenük”;
  - „tisztában van a digitális kártevők elleni védekezés lehetőségeivel”;
  - „önállóan használja az informatikai eszközöket, elkerüli a tipikus felhasználói hibákat, elhárítja az egyszerűbb
    felhasználói hibákat”;
  - javasolt tevékenység: „Az együttműködéshez szükséges állományok megosztása, szinkronizálása számítógépes hálózat
    segítségével”.
- **Tévhitek:**
  - „Ami a felhőben van, az mentve van.” (A **szinkronizálás** tükröz: a törlés és a rossz változat is átmegy minden
    eszközre.)
  - „Ha egy kártevő titkosítja a fájljaimat, a felhőben megmarad a jó.” (A titkosított változat is szinkronizálódik; a
    verzióelőzmény segíthet, de szolgáltatónként és ideig korlátos.)
  - „A megosztás link mindenkinek ugyanazt a jogot adja.” (Olvasó ↔ megjegyző ↔ szerkesztő; a szerkesztő mindenkinél
    törölhet.)
  - „Van mentésem, tehát biztonságban vagyok.” (Csak akkor, ha **független** – leválasztott vagy máshol tárolt –, és ha
    a visszaállítást kipróbáltad.)
- **Kulcsvizuál:** **három eszköz és a felhő** (`DigSync`): laptop, telefon, iskolai gép és középen a felhő (DigUI-
  ikonok és -keretek), mindegyiken ugyanaz a mappa fájlkártyákkal. A szinkronizálás nyilai lüktetnek; egy művelet
  (törlés, átírás, titkosítás) hulláma minden eszközre átfut. Jobbra a **verzió-idővonal** (pöttyök a mentési
  pontokon), lent egy leválasztott mentési lemez, amelyhez a hullám **nem** ér el. A 3-2-1 szabály három rekesze.
- **Lépésvázlat:**
  1. *Tippelj!* „A közös, szinkronizált mappában a laptopodon törlöd a dolgozatot. Mi lesz a telefonon és a felhőben?”
     (megmarad mindkettőn / mindenhol eltűnik / csak a felhőben marad).
  2. **Szinkronizálás = tükör:** a törlés hulláma átfut; a lomtár / törölt elemek (szolgáltatónként eltérő ideig – általános
     elv, szám nélkül) visszahozhatja.
  3. **Ütközés:** két gépen offline szerkesztés → a visszakapcsoláskor két változat (ütköző másolat); kié a jó?
  4. **Verzióelőzmény:** a felhő mentési pontjai – visszaállítás egy korábbi állapotra; korlátja: időben és darabszámban.
  5. *Tévhit-lépés:* „a felhő = mentés” – egy kártevő titkosítja a laptop fájljait (csak a hatás: a kártyák olvashatatlan
     mintára váltanak, „modell” bélyeg); a szinkron a titkosított változatot viszi tovább; a leválasztott mentés érintetlen.
  6. **3-2-1:** három példány, két különböző adathordozón, egy máshol (pl. leválasztva) – a rekeszek kitöltése; a
     szabály forrása a tanári megjegyzésben.
  7. **Megosztás és jogosultság:** olvasó / megjegyző / szerkesztő; egy szerkesztő törlése mindenkinél látszik; a
     **legkisebb szükséges jog** elve; link-megosztás ↔ személyre szóló.
  8. **Próbáld ki a visszaállítást!** Egy mentés csak akkor ér valamit, ha visszaállítható – a gyakorlat lépései
     (általános, termék nélkül) és a védekezés: frissítés, óvatosság a mellékletekkel (dk 9–10/07-re hivatkozva), és
     „Kérj segítséget egy felnőttől vagy az iskola informatikusától.”
  9. Összefoglaló képben: tükör ↔ mentés; a verzió-idővonal; a 3-2-1 rekeszek; a három jogosultság.
- **Tippelj előbb!** 1. lépés; helyes: „mindenhol eltűnik”.
- **Interaktív:** műveletválasztó (töröl / átír / titkosít); „leválasztott mentés be/ki” kapcsoló; a verzió-idővonal
  pöttyei kattinthatók (visszaállítás); a 7. lépésben jogosultság-választó szereplőnként.
- **Adatok:**
  - 3-2-1 szabály: Ruggiero, P. – Heckathorn, M. A.: *Data Backup Options*. US-CERT, 2012 *(részben – másodlagos
    források egybehangzóan; az eredeti PDF gyártáskor megnyitandó)*; a szabály eredete (Krogh, *The DAM Book*, 2009)
    *(ellenőrizendő)*;
  - kártevőről, adatvesztésről **szám nincs** – ha a gyártó mégis ír, csak friss, megnevezett forrással, „(<év>,
    frissítendő)” jelöléssel (30. fejezet);
  - minden fájl, eszköz, szereplő *(kitalált példa)*.
- **Modulok:** TtTipp v1.1, DigUI v1.1 (`window`, `phone`, `icon` – cloud, folder, trash, lock, shield, person, people,
  `card`), TortCards v1.1 (összefoglaló vagy a 8. lépés kártyái).
- **`JELÖLT`:** `DigSync` (4.3).
- **Ne ismételd:** dk 5–6/05 (felhő mint más gépe), dk 9–10/07 (kártevő, telepítési forrás), dk 9–10/14 (a felhő mint
  szerver), dk 7–8/17 (tömörítés) – itt a **szinkronizálás ↔ mentés** és a **megosztási jogosultság** az új.
- **Buktatók:**
  - Szolgáltatónév, a lomtár és a verzióelőzmény konkrét napszáma nincs (szolgáltatónként és előfizetésenként eltér).
  - A kártevő csak hatásában; terjedés, működés, váltságdíj fizetésének módja nincs (1.3). A „ne fizess” típusú tanács
    csak a tanári megjegyzésben, hivatalos forrással *(ellenőrizendő)*.
  - `L.checks()`: a szinkron-modell minden műveletsorra konzisztens (minden csatlakoztatott eszközön ugyanaz az állapot;
    a leválasztott mentés nem változik).
- **Lektor:** **kötelező** (online biztonsági / adatbiztonsági szakember).
- **Érzékeny tartalom:** kártevő – a 30. fejezet online biztonsági szabályai; hangnem: tájékoztat, nem ijesztget.

---

## 4. Építőkockák

### 4.1 Átvehető modulok (bájtra azonosan, md5-tel)

Az md5 a fejlécsortól (`/* ── MODUL: …`) a sor elején álló `/* ── MODUL VÉGE` jel sorának végéig számít, a sorok
`\n`-nel összefűzve, utolsó újsor nélkül (28. fejezet, „Karbantartás 2”). Ellenőrizve **2026-12-16**-án a gitben követett
`leckek/*/*.html` fájlokon (a „Leckék itt” oszlop: hány követett lecke tartalmazza bájtra azonosan). A sorszámok a
forrásleckében; ha a forrás közben változna, az md5 dönt.

| Modul | Verzió | md5 | Másold innen (sorok) | Függ | Leckék itt |
|---|---|---|---|---|---|
| `TtTipp` | v1.1 | `304da4049b85dbfb8ea68f194fbeaf2c` | `digitalis-kultura-9-10/17-adatbazis.html` 175–401 | – | 209 |
| `DigCode` | v1.0 | `aac729d2b83c51b500c5d50f3f45017a` | `digitalis-kultura-9-10/05-forgalmi-dugo.html` 460–1977 | – | 5 |
| `DigSheet` | **v1.2** | `2398860712a452f40ab704c1231f3c3e` | `digitalis-kultura-9-10/17-adatbazis.html` 403–1393 | – | 5 |
| `DigUI` | v1.1 | `af7da50d437b10be39eb18c1b93581df` | `digitalis-kultura-9-10/14-weblap-utja.html` 807–1432 | – | 17 |
| `DigDoc` | v1.1 | `2d8e4b654f53b79f0206112dc4732fda` | `digitalis-kultura-9-10/09-hosszu-dokumentum.html` 444–1187 | – | 7 |
| `MatGraf` | v1.1 | `8efb7df31135b964e0f94519ec7bb037` | `digitalis-kultura-9-10/14-weblap-utja.html` 489–805 | – | 13 |
| `MatChart` | v1.1 | `02e3710065229ffbf2fd7f1ac155933a` | `digitalis-kultura-9-10/16-keresofuggveny.html` 406–924 | (`MatQ` – nem kötelező; nélküle `meanQ: null`) | 45 |
| `BioPlot` | v1.2 | `0f70af8dc04e4b69d4a165c249ab40f1` | `digitalis-kultura-9-10/05-forgalmi-dugo.html` 1979–2245 | – | 58 |
| `TortCards` | v1.1 | `029721b306862f98c769a95468c03fcc` | `digitalis-kultura-9-10/10-raszter-vektor.html` 1264–1513 | – | 101 |

**Nem használható** (régi változat, más md5): `DigSheet` v1.1 `8f70c98f…` (a dk 7–8 leckéiben), `TortCards`
`c2a85a56…` (`tortenelem-5-6/18-gozgep`). Más modul (DigBit, DigPixel, DigBlock, DigRobot, Mat3D, MatRand, MatPlot) ebben
a sorozatban nem kell; ha egy gyártó mégis igényli, a jelentésben indokolja, és a fenti md5-szabállyal, a modul
legfrissebb, legtöbb leckében azonos változatát veszi át.

**Sorrend a HTML-ben** (ha több kell): `TtTipp` → `DigCode` → `DigSheet` → `DigUI` → `DigDoc` → `MatGraf` → `MatChart` →
`BioPlot` → `TortCards` → a lecke `JELÖLT` blokkjai → a lecke kódja.

### 4.2 Leckénként

| Lecke | Modulok sorrendben | Adatfájlok | `JELÖLT` |
|---|---|---|---|
| 01 | TtTipp, DigCode, MatGraf | – | `DigGrid` |
| 02 | TtTipp, DigCode, BioPlot | – | `DigSortRace` |
| 03 | TtTipp, DigCode, MatChart | – | `DigPuzzle` |
| 04 | TtTipp, DigCode, DigUI, MatGraf | – | `DigForm`, `DigEvents` |
| 05 | TtTipp, DigCode, BioPlot | – | `DigPerm` |
| 06 | TtTipp, DigSheet, TortCards | – | `DigCrowd` |
| 07 | TtTipp, DigUI, BioPlot | – | `DigTarget` |
| 08 | TtTipp, DigDoc, BioPlot | – | `DigJustify` |
| 09 | TtTipp, DigUI, DigDoc | – | `DigCollab`, `DigDiff` |
| 10 | TtTipp, DigSheet, DigUI | – | `DigCsv` |
| 11 | TtTipp, DigSheet, MatChart | – | `DigPivot` |
| 12 | TtTipp, DigSheet, BioPlot, TortCards | – | `DigFit` |
| 13 | TtTipp, DigSheet, TortCards | – | `DigSchema` |
| 14 | TtTipp, DigSheet | – | `DigJoin` |
| 15 | TtTipp, DigSheet, MatChart | – | `DigQuery` |
| 16 | TtTipp, DigSheet, DigUI | – | `DigIntegrity` |
| 17 | TtTipp, DigUI, TortCards | – | `DigSync` |

Külső adatfájl (`shared/…`) egyik leckének sem kell; minden adat a `.md`-ben vagy a lecke seedelt generátorában.

**Modulképességek – a fejlécből, nem emlékezetből** (a 9–10 METRIKAK tanulsága). Amit a briefek feltételeznek, és a
modulfejléc 2026-12-16-án mond:
- `DigCode` v1.0: indexelés `a[i]` (negatív is), szelet, `a[i] = …`, láncolt összehasonlítás (`0 <= x < n`), `str *
  int` ismétel, `int()` → `ValueError`, rekurzió (`RecursionError` > 200 mélység), lépéskorlát (`maxSteps`, a példában
  5000), `DigCode.call` (teszttábla), `DigCode.static` (látszik, nem fut). **Nincs:** tuple, dict, set, class, lambda,
  f-szöveg, import, try; a `sum` csak egész listára; a függvény nem adható át értékként. → A 04 a kötést és az osztályt
  `static`-ként mutatja; a 03 és a 05 a véletlent saját generátorral, a Python-kódban számolja.
- `DigSheet` v1.2: zárt függvénykatalógus (SZUM ÁTLAG MIN MAX DARAB DARABTELI HA KEREKÍTÉS FKERES HAHIBA SZUMHA ÁTLAGHA
  DÁTUM); **bővítés: `DigSheet.fn(név, impl, {min, max})`** – a lecke saját függvényt vesz fel (11: `KIMETSZ`; 12:
  `KORREL`, `METSZ`, `MEREDEKSÉG`, szórás); `DigSheet.input`, `DigSheet.row` (begépelt szöveg értelmezése – a 10 modellje
  erre építhet); nézet `{head: 1, types: {…}}`; a DARABTELI és az FKERES szövegnél kis- és nagybetűtől független.
  **Nincs:** sorablak, oszloprejtés (→ külön kis `DigSheet` a látható sorokból), idő típus (→ a 14 a saját motorjában).
- `DigUI` v1.1: phone, window, browser, card, button, toggle, avatar, icon (többek közt cloud, folder, trash, lock,
  shield, key, person, people, check, x, star, save) – **nincs** jelölőnégyzet, rádiógomb, szövegmező (→ a 04 `DigForm`
  rajzolja).
- `DigDoc` v1.1: mm-alapú oldal, stílusok, `align 'sorkizárt'`, `hyph`; a mérés `measureText`-tel. A 08 ellenőrzi, hogy a
  DigDoc sorkizárása mohó-e (ha nem azonos a `DigJustify` mohó változatával, a 08 mindkét hasábot a `DigJustify`-jal
  rajzolja).
- `BioPlot` v1.2: line, bars, `hist`, point, vline/hline, `band`, legend, log tengely (`xa.log`), `drag`.
- `MatGraf` v1.1: fa- és gráfelrendezés, többsoros csúcsfelirat. `MatChart` v1.1: oszlop-, kör-, pontdiagram,
  statisztika. `TortCards` v1.1: kártyák.

**Ismert buktatók** (9–10 METRIKAK, „Ismert hiányok”):
- a `DigCode.view` `sub` sora nem tördel → a magyarázó alsor rövid (≤ 40 karakter), vagy a lecke saját `L.tx`-je;
- a `DigCode` `mem()`-képében a feliratok 22 px alá eshetnek → a változótábla elég, a `mem()` csak a 01 (2D lista
  hivatkozása) és csak nagyítva;
- a kód-feliratok `»` behúzása és a `{}` → `\{ \}` escape (a build B1 kódfelirat-módja nincs kész) – 30. fejezet;
- a DigUI ikonkészlete zárt → hiányzó ikont a lecke saját kódja rajzol, `JELÖLT` nélkül, ha egyszeri.

### 4.3 `JELÖLT`-ek névtérrel

Minden név **egyedi** a repóban: a `leckek/**`, `shared/**`, `tools/**`, `pilot/**` és `index.html` fájlokban 2026-12-16-án
0 találat (`grep -w`); a meglévő `Dig…` nevek (DigBit, DigBlock, DigCode, DigDoc, DigPixel, DigRobot, DigSheet, DigUI) és
a METRIKAK-ban jövőbeli modulként említett `DigPage` kerülve.

| Jelölt | Névtér | Lecke | Mit tud | Később |
|---|---|---|---|---|
| Rácsnézet | `DigGrid` | 01 | n × m-es cellarács (érték, szín, jel), kiemelt keret (r, o, sugár) körbefordulással (negatív index), index-szalag; a cellák kattinthatók | modul-jelölt (tili-toli, kép mint mátrix, életjáték) |
| Rendezőverseny | `DigSortRace` | 02 | oszlopsor tömbből, összehasonlítás-kiemelés, csere ívben, lépésnapló lejátszása (`steps[]` → állapot `t` időpontban), számláló | – |
| Tili-toli | `DigPuzzle` | 03 | 3 × 3 tábla csempékkel, szabályos lépés, vektor-sáv inverzió-ívekkel, paritás-lámpa | – |
| Űrlapvezérlők | `DigForm` | 04 | címke, szövegmező (kijelzés), jelölőnégyzet, rádiógomb-csoport, nyomógomb (engedélyezett / tiltott) – a DigUI kiegészítése | modul-jelölt (a DigUI-ba) |
| Eseménysor | `DigEvents` | 04 | esemény-kártyák szalagja, hurok-mutató, a futó kezelő kiemelése, lassú kezelő alatti várakozás | – |
| Címkekeverő | `DigPerm` | 05 | két csoport pöttyei számegyenesen, címke-újraosztás animációja, a különbség nyíllal | – |
| Tömeg | `DigCrowd` | 06 | N pötty seedelt rácson, mezőszűrés (csoportméret), kiemelt egyed, általánosítás-szint | – |
| Célpálya | `DigTarget` | 07 | célok kiosztása (távolság, méret), találat-mérés `ev.ts`-ből, nehézségi index, mérési napló | – |
| Tördelő | `DigJustify` | 08 | mohó és egész bekezdést mérlegelő sortörés (legkisebb összegű út), szóköz-színezés, feszítettség-oszlop | – |
| Közös szerkesztés | `DigCollab` | 09 | két szöveg-képernyő karaktervonalzóval, műveletkártyák (beszúr / töröl), naiv ↔ transzformált alkalmazás | – |
| Különbség | `DigDiff` | 09 | szavankénti különbség (leghosszabb közös részsorozat), korrektúra-sáv (aláhúzás / áthúzás szerzőszínnel) | modul-jelölt (szövegverziók: magyar, történelem forráskritika) |
| CSV-importáló | `DigCsv` | 10 | nyers szöveg kiemelt jelekkel, tagolás (idézőjellel), tizedesjel, oszloptípus, típusfelismerő modell → `DigSheet` cellák | – |
| Kimutatás | `DigPivot` | 11 | mezőkártyák, négy polc, csoportosítás + összesítés (darab, összeg, átlag), kupac-animáció | modul-jelölt (a 15-tel közös motor) |
| Illesztés | `DigFit` | 12 | átlag, szórás, korreláció, legkisebb négyzetes egyenes; a maradékok négyzetei rajzban | – |
| Sémarajz | `DigSchema` | 13 | táblakártyák mezőlistával, kulcsjel, kapcsolati vonal 1–N jelöléssel, sor-szétválás animációja | modul-jelölt (a 14, 16 is használhatná) |
| Összekapcsolás | `DigJoin` | 14 | két tábla egyező sorai vonallal, pár nélküli sor jelölése, eredménytábla sorszámmal; mini-lekérdezőmotor (kapcsolás, szűrés, rendezés, SQL-részhalmaz) | – |
| Lekérdezés-folyam | `DigQuery` | 15 | állomások (szűrés, csoportosítás, összesítés, csoportszűrés, rendezés), sor-csíkok mozgása, üres érték kezelése, SQL-részhalmaz | modul-jelölt |
| Hivatkozási épség | `DigIntegrity` | 16 | szülő–gyerek vonalak, törlési szabály (nincs / tiltás / kaszkád), árva jel, módosító lekérdezés hatóköre | – |
| Szinkronizálás | `DigSync` | 17 | eszközök + felhő mappái, művelet-hullám, verzió-idővonal, leválasztott mentés, jogosultság szereplőnként | – |

A 13–16 négy saját lekérdezőmotort ír (`DigSchema`, `DigJoin`, `DigQuery`, `DigIntegrity`) – ez szándékos (0/5:
nincs gazdalecke); a „Később” oszlop jelzi, mit érdemes a gyártás után közös modullá vonni (6. fejezet).

### 4.4 Gyártási rend (egy hullám)

- A 17 lecke **egyszerre**, egymástól függetlenül készül; egy DK-11 lecke semmit nem vesz át egy másik DK-11 leckéből.
- Minden gyártó a saját scratch-mappájában dolgozik: `build/scratch/dk11-NN/` (NN a lecke sorszáma).
- Build csak a saját leckére: `python3 tools/build_lesson.py leckek/digitalis-kultura-11/NN-slug.md` (`--all` nélkül).
- QA csak így: `uv run --no-project --with playwright==1.65.3 python3 tools/qa_lesson.py
  leckek/digitalis-kultura-11/NN-slug.html …` (az alapértelmezett `build/qa/NN-slug/` mappába).
- A `build_index.py`-t gyártó nem futtatja, nem commitol (a koordinátor dolga).
- Becslés (tört 11–12, TT-11 alapján): kb. 40 perc és 250 ezer token leckénként; a WebSearch-keret a hullám közben
  elfogyhat → a forrásellenőrzést a gyártó a munka **elején** végzi, és ami nem sikerül, *(ellenőrizendő)* marad.

---

## 5. Build- és QA-igények

**Index (B1–B2) – nincs teendő.** A `tools/build_index.py` 2026-12-16-i állapota már tartalmazza a javítást:
- a `GRADES` „11–12” oszlopa a `{"11–12", "11", "12"}` sávokat fogadja (B1: a „11” évfolyam a „11–12” oszlopba kerül, és
  csak a „11” sávú sorok közül választ);
- a témakör-illesztés a modul nélküli sort is elfogadja (B2).

**Indexpróba** (`build/scratch/terv-dk-11/indexproba.py`: a `tools/build_index.py` függvényeit importálja, a `build()`-et
nem hívja, semmit nem ír):
- 1. sor és 3. sor a várt alakú; `PLAN_RE` → („Digitális kultúra”, „11”), a 3. sorra illeszkedik;
- a „## 2. A leckék” táblából **17 sor** (a lektortábla `**06**`-tal kezdődő sorai nem illeszkednek – jó);
- a `lessons()` 17 tervezett DK-11 sort ad; a B1–B2 logika mind a 17-et a `digkult/11–12` cella „11” sávú témaköréhez
  illeszti (**0 hiba**); témakörönként: 1 → 01–05, 2 → 06, 3 → 07, 4 → 08, 5 → 09, 6 → 10–12, 7 → 13–16, 8 → 17; **lecke
  nélküli témakör nincs**.

A gyártott lecke `.md`-jének 2. sora: `tantárgy: Digitális kultúra · évfolyam: 11. · témakör: N. <cím>` – a `HEAD_RE`
erre illik (évfolyam „11”, a témakör száma a 2. fejezet tábla „Témakör” oszlopa).

**Build-igények** (nem blokkolók; a gyártó megkerüli, a jelentésben jelzi):
- **B1 kódfelirat-mód** (30. fejezet óta nyitott): a `»` behúzás és a `\{ \}` escape helyett a build ismerje fel a
  kódfeliratot (`p1 01: …`), és ne alakítsa (tizedespont, idézőjel, mínuszjel). A 10 (CSV-sorok) és a 13–16 (SQL-sorok)
  ugyanebbe ütközik: a vessző, a pont, az idézőjel, a `*` és a `<>` szó szerint kell. Amíg nincs: a build
  figyelmeztetését a jelentés felsorolja, a felirat `L.checks()`-szel ellenőrzött.
- A `"review"` értéke szabad szöveg; a „(ajánlott)” utótagot a build nem különbözteti meg (0/8) – elég.

**QA-igények** (a 9. fejezeten felül):
- `__qaStates`: `tipp-jó`, `tipp-rossz`, minden kapcsoló és csúszka szélső állása; a 07 kitalált mintaméréssel; a 03 és
  a 05 a „ezer keverés kész” állapottal (a futás az állapotban **szinkron**, nem animáció közben fotózva).
- A kódnézet (01–05) és az SQL-sor (13–16) a 22 px-es feliratszabály alól **nem** kivétel; ha nem fér ki, kevesebb sor.
- `--det` és `--back`: a 03 és a 05 a magból mindig ugyanazt adja; a 07 mérés-naplója az `enter()`-ben törlődik.

---

## 6. Tanulságok – mit vettünk át, mit figyelünk

- **Egy hullám, kiosztott nevek** (tört 11–12, TT-11): működött; a névütközés a kiosztással megszűnt → itt is 4.3.
- **A brief tévedhet** (9–10: 11 tervhiba 17 leckében) → kevesebb kész szám, a modellek eredménye „a modellből
  számolandó”; minden *(saját számolás)* érték ellenőrző érték, nem `.md`-adat.
- **Ismétlés kerülése tévhitszinten** (9–10: a „14 lakat” a dk 5–6 ismétlése lett) → a briefek „Ne ismételd” sora
  konkrét lépésre hivatkozik (pl. dk 7–8/02 „0-ról induló bajnok”, dk 9–10/17 7. lépés).
- **Modulképesség a fejlécből** → 4.2 („Modulképességek”), a gyártó mégis ellenőrzi.
- **`"review"` egységesen** (0/8).
- **Gyártás után érdemes közös modullá vonni:** a 13–16 lekérdezőmotorját (`DigSchema` + `DigJoin` + `DigQuery` +
  `DigIntegrity` közös magja: táblák, kulcs, kapcsolás, csoportosítás, SQL-részhalmaz), a `DigForm` vezérlőit a
  `DigUI`-ba, a `DigGrid`-et és a `DigDiff`-et. Ez a következő karbantartási kör feladata, nem ennek a hullámnak.

---

## 7. Lefedettség

### 7.1 Ami a kerettantervből lefedett

| Témakör | Lefedett tartalom (a kerettanterv szavaival) | Lecke |
|---|---|---|
| 1. Algoritmizálás (20) | lépésenkénti finomítás, alulról felfelé építkezés, vektor, eljárások, függvények; tesztelés, mintaadatok; hatékonyságvizsgálat; objektumorientált szemlélet, vezérlők (címke, nyomógomb, szövegmező, jelölőnégyzet, rádiógomb); szimuláció, kezdőértékek, hipotézis vizsgálata | 01–05 |
| 2. e-Világ (4) | személyes adat, GDPR, adatbiztonság, információvédelem, digitális személyazonosság | 06 |
| 3. Mobiltechnológia (4) | kezelőfelület ergonómiai minősítése, alkalmazásspecifikáció | 07 |
| 4. Szövegszerkesztés (4) | tipográfia; (09:) közös dokumentum, korrektúra, változások követése, verziókövetés | 08, 09 |
| 5. Online kommunikáció (2) | kollaboráció, kooperáció, csapatmunka, felhőalkalmazások | 09 |
| 6. Táblázatkezelés (12) | adatimportálás, típusok, számformátum; nagy adathalmaz, csoportosítás, szűrés; diagramtípusok, diagram-összetevők, függvények | 10–12 |
| 7. Adatbázis-kezelés (20) | strukturált adattárolás, táblakapcsolat, kulcs; lekérdezés több táblából, közérdekű adat (menetrend); összesítő függvények, szűrési feltétel, jelentés; módosítás, hozzáfűzés, törlés, hozzáférési jogosultság | 13–16 |
| 8. Digitális eszközök (2) | felhőszolgáltatás, szinkronizálás, megosztás, jogosultságok; kártevők elleni védekezés (mentés) | 17 |

### 7.2 Ami nem kap leckét (és miért)

| Kerettanterv-elem | Miért nem | Hol van |
|---|---|---|
| Típusalgoritmusok (összegzés, másolás, eldöntés, maximumkiválasztás) önállóan | tévhitszinten kész | dk 7–8/02; a 01 és a 02 használja |
| Alkalmazások erőforrásigénye (3.) | mérés nélküli felsorolás lenne | gyakorlat; 7.3 |
| Irodalomjegyzék, ábrajegyzék, sablon, formanyomtatvány (4.) | kezelés, nem mechanizmus | gyakorlat; dk 9–10/09 |
| Felolvasóprogram, személyi asszisztens (5.) | képernyőolvasó kész; MI-tartalom nem cél (0/9) | dk 9–10/12 |
| Információkeresési stratégiák (5.) | kész | dk 5–6/16 |
| A gép fő egységei, fejlődési tendenciák (8.) | részben kész; a tendencia (Moore) forrásigényes | dk 5–6/17; 7.3 |
| Tömörítés (8.) | kész | dk 7–8/17 |
| Kártevők terjedése (8.) | kész; „hogyan törj fel” tilos | dk 9–10/07; a 17 a hatást mutatja |
| Ergonomikus munkakörnyezet (8.) | a 07 érinti (célméret); a testtartás nem animációs téma | 07 |

**A forrás szövege:** a briefek a kerettanterv sorait szó szerint idézik (a `kerettanterv/digitalis-kultura/11.md`
alapján, gépi összevetéssel ellenőrizve 2026-12-16-án); a forrás írásmódját (nagybetű, írásjel) nem javítjuk.

### 7.3 Tartalék ötletek (nem ebben a hullámban)

- **Memória és objektum** (a változó mint hivatkozás objektumokra) – ha a DigCode osztályt kap.
- **Moore-törvény** – tranzisztorszám log-tengelyen, forrásolt idősorral (licenc!).
- **Laterális olvasás** – forrásellenőrzés több fülön (a dk 5–6/16 folytatása).
- **Adatbázis-index** – B-fa, keresés lépésszáma (a dk 7–8/01 felezésére épülne).
- **Jelszó-újrahasznosítás láncreakciója** – csak hatásában, lektorral.
- **Felolvasóprogram szövegnormalizálása** („2024.” → „kétezer-huszonnegyedik”).
- **Idő típus a menetrendben** (24:10 – éjfél utáni járat) – ha a 14 nem fér bele.
- **Erőforrásigény** – akkumulátor- és adatforgalom-modell egy kitalált alkalmazásra.

### 7.4 Kapcsolódó kész leckék (hivatkozandók)

dk 5–6/11, 15, 16, 17 · dk 7–8/01, 02, 08, 12, 14, 17 · dk 9–10/03, 04, 05, 07, 09, 12, 15, 16, 17 · matek 9–10/14, 15 ·
matek 11–12/14 · tt 11/01 (készül).

---

## 8. Szerződés

A gyártásra a `leckek/SZERZODES.md` **35. fejezete** (Digitális kultúra-kiegészítés, 11. évfolyam) vonatkozik; ez a terv
annak „kötelező olvasmánya” (0., 1.3, 1.4 teljes egészében; a saját brief, a 4. és a 6. fejezet).
