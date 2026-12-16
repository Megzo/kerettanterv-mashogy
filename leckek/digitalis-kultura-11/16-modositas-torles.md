# Mi lesz a kölcsönzésekkel, ha töröljük az olvasót? – adatmódosítás, törlés, hivatkozási épség
tantárgy: Digitális kultúra · évfolyam: 11. · témakör: 7. Adatbázis-kezelés

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-11/16-modositas-torles.md

  Az 1. lépésben a panel első bekezdése a kérdés; a második elmosódva látszik, és csak a tipp után válik olvashatóvá.

  A kitalált iskolai könyvtár három táblája (minden rekord kitalált példa):
  - „olvasó N”: id; nev; osztaly – az id egész szám, egyedi (elsődleges kulcs); az osztaly az osztály tábla egy sora.
  - „kölcsönzés N”: id; olvaso_id; konyv; allapot – az olvaso_id egy olvasó id-je (idegen kulcs); az allapot a „kint
    érték” vagy a „vissza érték” szövege.
  - „osztály lista”: az osztaly tábla sorai, pontosvesszővel.
  Minden darabszám (hány kölcsönzés, hány sor módosul, hány árva marad, mennyi törlődik) a lecke számolása ezekből a
  sorokból – a vásznon nincs kézzel beírt eredmény.
  A „tipp olvasó”, a „módosítás olvasó” és a „törlés osztály” egy-egy rekordot / osztályt nevez meg: ha átírod, a
  tipp kérdését, a 3. és a 7. lépés panelszövegét és az „sql …” feliratokat is igazítsd (az önellenőrzés jelzi, ha a
  lekérdezés-kártya és az SQL-sor eredménye eltér).
  Az „sql …” feliratok szabványos SQL-mondatok (kulcsszó angolul, nagybetűvel; tábla- és mezőnév ékezet nélkül); a
  # jel helyére a lecke a kiválasztott azonosítót írja.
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
- modell bélyeg: modell
- elutasítva bélyeg: ELUTASÍTVA
- igaz érték: IGAZ
- hamis érték: HAMIS
- típus szám: szám
- típus szöveg: szöveg
- típus logikai: logikai
- olvasó tábla: olvaso
- kölcsönzés tábla: kolcsonzes
- osztály tábla: osztaly
- mező id: id
- mező nev: nev
- mező osztaly: osztaly
- mező aktiv: aktiv
- mező olvaso_id: olvaso_id
- mező konyv: konyv
- mező allapot: allapot
- kint érték: kint
- vissza érték: vissza
- tipp olvasó: Ádám
- módosítás olvasó: Bori
- törlés osztály: 12.c
- olvasó 1: 1; Ádám; 12.c
- olvasó 2: 2; Bori; 10.b
- olvasó 3: 3; Csenge; 9.a
- olvasó 4: 4; Dávid; 12.c
- olvasó 5: 5; Emma; 10.b
- olvasó 6: 6; Levente; 12.c
- olvasó 7: 7; Noémi; 9.a
- olvasó 8: 8; Zsófi; 12.c
- kölcsönzés 1: 1; 1; Toldi; kint
- kölcsönzés 2: 2; 2; Egri csillagok; kint
- kölcsönzés 3: 3; 1; A Pál utcai fiúk; kint
- kölcsönzés 4: 4; 3; János vitéz; vissza
- kölcsönzés 5: 5; 4; Az arany ember; kint
- kölcsönzés 6: 6; 2; Toldi; kint
- kölcsönzés 7: 7; 5; Légy jó mindhalálig; vissza
- kölcsönzés 8: 8; 6; Egri csillagok; kint
- kölcsönzés 9: 9; 1; Egri csillagok; vissza
- kölcsönzés 10: 10; 7; A Pál utcai fiúk; kint
- kölcsönzés 11: 11; 2; Az arany ember; kint
- kölcsönzés 12: 12; 8; János vitéz; kint
- kölcsönzés 13: 13; 4; Légy jó mindhalálig; vissza
- kölcsönzés 14: 14; 5; Toldi; kint
- osztály lista: 9.a; 10.b; 12.c
- árva felirat: árva
- sql gomb: SQL be/ki
- kártya tábla: tábla
- kártya új érték: új érték
- kártya feltétel: feltétel
- kártya szabály: szabály
- nincs feltétel: nincs
- módosítás kártya cím: módosító lekérdezés
- törlés kártya cím: törlő lekérdezés
- szabály nincs: nincs szabály
- szabály tiltás: tiltás
- szabály kaszkád: kaszkád
- kint db felirat: kint lévő könyv: #

## 1. Tippelj! Mi lesz a kölcsönzésekkel?
A kitalált könyvtár két táblája **kapcsolatban** áll: a kölcsönzés tárolja az olvasója azonosítóját (**idegen kulcs**). Ha a kapcsolatra nincs szabály, mi lesz Ádám kölcsönzéseivel, amikor töröljük őt?

==Megmaradnak gazdátlanul.== A tárolt azonosító már senkire sem mutat: ezek **árva** rekordok. Hibaüzenet nincs.

### Feliratok
- tipp kérdés: # elballagott: töröljük az olvasó táblából.
- tipp kérdés 2: Neki # kölcsönzése van. Mi lesz velük, ha nincs szabály?
- velük tipp: velük együtt törlődnek
- árva tipp: megmaradnak gazdátlanul
- nem tipp: a törlés nem sikerül
- árva összeg felirat: # kölcsönzés maradt olvasó nélkül
- nem mutat felirat: olvaso_id = # – nincs ilyen olvasó

## 2. Hozzáfűzés: mit enged be?
Új rekordot **hozzáfűzünk** az olvasó táblához. Minden mezőnek **adattípusa** van, az id pedig egyedi azonosító (**elsődleges kulcs**). ==A modell elutasítja a típushoz nem illő értéket és a létező kulcsot.== Próbáld ki!

> megjegyzés: Előzmény: 9–10. évfolyam 17., 11. évfolyam 13. lecke.

### Feliratok
- hozzáfűzés kártya cím: hozzáfűzés
- jelölt 1: 9; Hanna; 9.a
- jelölt 2: kilenc; Hanna; 9.a
- jelölt 3: 2; Hanna; 9.a
- sql jelölt 1: INSERT INTO olvaso VALUES (9, 'Hanna', '9.a')
- sql jelölt 2: INSERT INTO olvaso VALUES ('kilenc', 'Hanna', '9.a')
- sql jelölt 3: INSERT INTO olvaso VALUES (2, 'Hanna', '9.a')
- jelölt gomb: id = #
- új rekord felirat: új rekord
- elsődleges kulcs felirat: elsődleges kulcs
- elfogadva felirat: elfogadva – új sor a táblában
- típus hiba felirat: elutasítva: az id típusa szám
- kulcs hiba felirat: elutasítva: id = # már létezik

## 3. Módosítás: a feltétel dönti el
Bori visszahozta a könyveit. A **módosító lekérdezés** egy mező értékét írja át: allapot = vissza. ==Minden sort átír, amelyre a feltétel igaz==, nem csak azt, amelyiket nézed. A kiemelés előre mutatja a hatókört. Futtasd le! A te programodban a nevek és a jelek kicsit eltérhetnek.

### Feliratok
- sql módosítás: UPDATE kolcsonzes SET allapot = 'vissza' WHERE olvaso_id = 2
- végrehajt gomb: végrehajtom
- alaphelyzet gomb: alaphelyzet
- hatókör felirat: a feltétel # sorra igaz
- módosult felirat: # sor módosult
- feltétel olvasó felirat: (#)

## 4. Tévhit: ha lemarad a feltétel
Ugyanez a lekérdezés feltétel nélkül: ==minden sor módosul==, és a nyilvántartás szerint egyetlen könyv sincs kint. Hibaüzenet nincs. A modellben visszavonás sincs: csak a **mentésből** állíthatod vissza, és ami a mentés óta történt, elvész. Szabály: előbb lekérdezés ugyanazzal a feltétellel, csak utána módosítás.

### Feliratok
- sql feltétel nélkül: UPDATE kolcsonzes SET allapot = 'vissza'
- feltétel gomb: feltétel be/ki
- visszaállít gomb: visszaállítás a mentésből
- tévhit kérdés 4: A módosítás csak a kijelölt sort írja át?
- tévhit válasz 4: Nem: minden sort, amelyre a feltétel igaz
- nincs visszavonás felirat: visszavonás: nincs
- visszaállítva felirat: visszaállítva a reggeli mentésből
- mentés óta felirat: a mentés utáni munka is elveszett

## 5. Törlés: árvák a jelentésben
Szabály nélkül a törlés csak az olvasó sorát viszi el. A kölcsönzései megmaradnak, de az idegen kulcsuk már semmire sem mutat. ==A jelentésben „ismeretlen olvasó” áll==, a kint lévő könyvet nincs kitől visszakérni. Kattints egy olvasóra, és nézd meg, hány árva marad!

### Feliratok
- sql törlés olvasó: DELETE FROM olvaso WHERE id = #
- jelentés oszlop: jelentés: név
- ismeretlen felirat: ismeretlen olvasó
- kattints olvasó felirat: Kattints egy olvasó sorára!
- árva db felirat: árva: # sor, ebből kint: #

## 6. A kapcsolat szabálya
A kapcsolatra szabályt adhatsz, hogy ne maradjon árva (**hivatkozási épség**). **Tiltás:** amíg van kölcsönzése, az olvasó nem törölhető. **Kaszkád:** a kölcsönzései vele együtt törlődnek. ==A kaszkád tovább gördül:== az osztály törlése viszi a diákjait, azok pedig a kölcsönzéseiket. Válassz szabályt és törlendőt!

### Feliratok
- sql törlés osztály: DELETE FROM osztaly WHERE id = '#'
- nincs szabály gomb: szabály: nincs
- tiltás gomb: szabály: tiltás
- kaszkád gomb: szabály: kaszkád
- cél olvasó gomb: törlöm: #
- cél osztály gomb: törlöm: # osztály
- tiltás ok felirat: # sor hivatkozik rá
- lavina olvasó felirat: törölve: # olvasó, # kölcsönzés
- lavina osztály felirat: törölve: # osztály, # olvasó, # kölcsönzés
- árva szabály felirat: árva: # sor
- lánc felirat: osztaly → olvaso → kolcsonzes

## 7. Archiválás törlés helyett
Kaszkáddal Ádám kölcsönzései is eltűnnének, és a könyvtár statisztikája hiányos lenne. Jobb **archiválni**: egy logikai mező (aktiv) HAMIS lesz, a rekord megmarad. ==A napi lekérdezések csak az aktív olvasókat kérik== (aktiv = IGAZ), a múlt kölcsönzései megmaradnak. Hasonlítsd össze a kettőt!

### Feliratok
- sql archivál: UPDATE olvaso SET aktiv = FALSE WHERE id = #
- sql aktívak: SELECT * FROM olvaso WHERE aktiv = TRUE
- archivál gomb: archiválás
- kaszkád törlés gomb: törlés kaszkáddal
- archivált felirat: archivált
- aktívak felirat: aktív olvasók: #
- előzmény marad felirat: # kölcsönzése megmaradt
- előzmény törölve felirat: # kölcsönzése is törlődött

## 8. Ki módosíthat?
A **hozzáférési jogosultság** műveletenként adható: olvasás, hozzáfűzés, módosítás, törlés. ==Mindenki csak annyi jogot kapjon, amennyi a munkájához kell.== A **napló** minden módosítást rögzít: ki, mikor, mit, hány sort. Ebből derül ki, mikor futott a feltétel nélküli módosítás. Kattints egy szerepkörre!

> megjegyzés: Mit lát és mit ír egy szerepkör: 9–10. évfolyam, 17. lecke.

### Feliratok
- jogok cím: jogosultság szerepkörönként
- diák szerep: diák
- könyvtáros szerep: könyvtáros
- rendszergazda szerep: rendszergazda
- olvasás jog: olvasás
- hozzáfűzés jog: hozzáfűzés
- módosítás jog: módosítás
- törlés jog: törlés
- jogok diák: igen; nem; nem; nem
- jogok könyvtáros: igen; igen; igen; nem
- jogok rendszergazda: igen; igen; igen; igen
- legkisebb jog felirat: legkisebb szükséges jog
- napló cím: napló
- napló ki: ki
- napló mikor: mikor
- napló mit: mit
- napló sorok: sorok
- napló 1: könyvtáros; 08:05; hozzáfűzés: olvaso
- napló 2: könyvtáros; 08:20; módosítás: kolcsonzes
- napló 3: könyvtáros; 09:02; módosítás: kolcsonzes
- napló 4: rendszergazda; 09:40; visszaállítás mentésből
- napló 5: könyvtáros; 10:15; archiválás: olvaso
- napló gyanús felirat: feltétel nélkül – minden sor
- szerep kattints felirat: Kattints egy szerepkörre!

## 9. Összefoglaló: feltétel, szabály, archívum
Módosításnál és törlésnél ==a feltétel dönti el, mely sorok változnak== – előbb nézd meg lekérdezéssel. A kapcsolat szabálya dönti el, mi lesz a gyerek-sorokkal: árva marad, a törlés elutasítva, vagy velük törlődik. Ami csak inaktív, azt archiváld. A napló és a mentés teszi a hibát visszakövethetővé.

### Feliratok
- összefoglaló cím: módosítás, törlés, a kapcsolat szabálya
- össz hatókör cím: a feltétel dönti el, mely sorok
- össz feltétellel: WHERE-rel: # sor
- össz feltétel nélkül: WHERE nélkül: # sor
- össz nincs: a gyerek-sor árva marad
- össz tiltás: a törlés elutasítva
- össz kaszkád: a gyerek-sorok is törlődnek
- össz archív: archiválás: aktiv = HAMIS, az előzmény marad
- össz szabály: előbb SELECT ugyanazzal a feltétellel, aztán UPDATE vagy DELETE

<!--
  Tanári megjegyzések és források:
  - Minden olvasó, osztály, kölcsönzés, időpont és napló-bejegyzés KITALÁLT PÉLDA (a „kitalált adatok” bélyeg jelzi);
    a keresztnevek valós személyre nem utalnak, az iskola és a könyvtár kitalált. A könyvcímek közkincs művek címei
    (Arany János †1882, Petőfi Sándor †1849, Gárdonyi Géza †1922, Jókai Mór †1904, Móricz Zsigmond †1942 – hu.wikipedia.org,
    Móricz Zsigmond szócikk, megnézve 2026-12-16; Molnár Ferenc †1952 – hu.wikipedia.org, Molnár Ferenc (író) szócikk,
    megnézve 2026-12-16); a lecke csak a címet mutatja, szöveget nem idéz.
  - MODELL – a lecke saját, kicsi lekérdezőmotorja (a vásznon „modell” bélyeg). Ezt tudja: INSERT INTO … VALUES (…),
    UPDATE … SET … [WHERE mező = érték], DELETE FROM … [WHERE mező = érték], SELECT * FROM … [WHERE mező = érték];
    a feltétel csak egyenlőség. A típusellenőrzés három típust ismer (szám, szöveg, logikai). Tranzakció, zárolás,
    több felhasználó, NULL érték, ON UPDATE szabály, SET NULL / SET DEFAULT nincs benne. A lekérdezés-kártya és az
    SQL-sor ugyanazt a műveletet írja le; az önellenőrzés minden képnél összeveti a két eredményt.
  - A „kapcsolat szabálya” a szakirodalomban a hivatkozási épség (referenciális integritás) megőrzése: az idegen kulcs
    (FOREIGN KEY) megszorítás és a hozzá tartozó ON DELETE művelet. A PostgreSQL dokumentációja (PostgreSQL 19,
    5.5.5 Foreign Keys, https://www.postgresql.org/docs/current/ddl-constraints.html, megnézve 2026-12-16) a NO ACTION,
    RESTRICT (a lecke „tiltás”-a), CASCADE („kaszkád”), SET NULL és SET DEFAULT műveletet írja le; ott az alapértelmezés
    a NO ACTION, amely a hivatkozott sor törlését általában hibával elutasítja. Az SQLite dokumentációja
    (https://www.sqlite.org/foreignkeys.html, megnézve 2026-12-16) szerint ott az idegen kulcs ellenőrzése alapból ki
    van kapcsolva (PRAGMA foreign_keys = ON kapcsolja be) – ilyenkor a lecke „nincs szabály” esete áll elő, árva
    sorokkal. A lecke ezért NEM állítja, hogy egy valódi adatbázis-kezelő alapból melyik szabályt alkalmazza: ez
    rendszerenként és beállításonként eltér. Az órán használt programban a szabályt a kapcsolat beállításainál
    (pl. „hivatkozási integritás megőrzése”, „kapcsolódó rekordok kaszkádolt törlése”) találod – a nevek eltérhetnek.
  - Típusellenőrzés: a modell a szám típusú id mezőbe írt szöveget elutasítja. A valódi rendszerek többsége is (pl.
    PostgreSQL), de van, amelyik rugalmas típusú: az SQLite a deklarált típust csak ajánlásnak veszi, a szöveg
    bekerülhet egy INTEGER oszlopba (kivétel az INTEGER PRIMARY KEY oszlop) –
    https://www.sqlite.org/datatype3.html, megnézve 2026-12-16. Ezért a panel „a modell”-ről beszél.
  - UPDATE feltétel nélkül: a PostgreSQL leírása szerint az UPDATE „minden sorban” módosít, „amely a feltételnek
    megfelel” (https://www.postgresql.org/docs/current/sql-update.html, megnézve 2026-12-16, saját fordítás); feltétel
    nélkül tehát a tábla minden sorát. A „visszavonás nincs” a MODELL állítása: a valódi rendszerekben a még le nem zárt
    tranzakció visszagörgethető (ROLLBACK), a véglegesített módosítás viszont csak mentésből vagy naplóból állítható
    vissza; asztali adatbázis-kezelőkben a módosító lekérdezés a szerkesztés-visszavonással általában nem vonható
    vissza. Ezt a lecke nem részletezi – a tranzakció nem 11. évfolyamos kerettantervi fogalom.
  - Az SQL-sorban a logikai értéket TRUE / FALSE kulcsszó jelöli (a szabvány szerint); a táblarács a magyar IGAZ / HAMIS
    alakot mutatja. A „kint” / „vissza” szöveges állapot egyszerűsítés: valódi rendszerben inkább a visszahozás dátuma
    (üres = még kint) tárolódik. A kölcsönzés tábla a könyv címét tárolja; normalizált sémában egy könyv tábla
    azonosítóját tárolná (13. lecke) – itt az áttekinthetőség kedvéért egyszerűsítünk.
  - Az osztály tábla kulcsa az osztály jele (pl. 12.c). Egy valódi iskolai rendszerben az osztályt tanévenként
    azonosítanák; a kaszkád-lánc (osztály → olvasó → kölcsönzés) csak a lavina szemléltetése: valódi könyvtárban egy
    végzett osztályt archiválnának, nem kaszkáddal törölnének (7. lépés).
  - A jogosultsági tábla és a napló kitalált, egyszerűsített példa; a valódi rendszerekben a jogok táblánként,
    mezőnként, sőt soronként is adhatók, és a naplót külön, a módosítóktól védett helyen tárolják.
  - Kapcsolódás: adattábla, rekord, mező, típus, szerepkörök (lát / ír) – 9–10. évfolyam, 17. lecke; kulcs,
    kapcsolat, redundancia – 11. évfolyam, 13. lecke; összekapcsolás – 14. lecke; összesítés – 15. lecke.
  - Érettségi: a lecke nem állítja, hogy az SQL vagy egy adott művelet az érettségi követelménye (nem ellenőriztük).
> tervjavítás: a brief 3. lépésének példája („a 10.b osztály új neve 11.b” – minden olvasó sorában átírva) épp az a
    redundancia, amelyet a 13. lecke kerül, és ütközik a 6. lépés osztály → diákok → kölcsönzések láncával (ott az
    osztály külön tábla, a nevét egy helyen kellene átírni). Helyette: „Bori visszahozta a könyveit” – UPDATE a
    kölcsönzés táblán, feltétellel; a feltétel nélküli változat csendben minden kölcsönzést „vissza”-ra állít.
> tervjavítás: a brief 2. lépése dátummezőt említ („dátummezőbe nem kerül szöveg”); az olvasó táblában nincs dátum,
    ezért a típushiba a szám típusú id mezőn látszik (id = kilenc).
-->
