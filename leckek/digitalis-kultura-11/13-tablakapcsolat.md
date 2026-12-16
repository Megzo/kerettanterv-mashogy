# Miért nem írunk mindent egyetlen táblába? – redundancia, kulcs, táblakapcsolat
tantárgy: Digitális kultúra · évfolyam: 11. · témakör: 7. Adatbázis-kezelés

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-11/13-tablakapcsolat.md

  A „Tippelj!” lépésekben (1. és 7.) a panel első bekezdése a kérdés; a második elmosódva látszik, és csak a tipp
  után válik olvashatóvá.
  Az „olvasó N” sorok: név; osztály. A „könyv N” sorok: cím; szerző. Az olvasók és a könyvek kitaláltak, illetve
  közkincs szerzők valódi művei (a szerzők halálozási éve a lap végén). A kölcsönzéseket (ki, mit, mikor) a lecke
  kódja sorsolja a „kölcsönzés mag” értékéből – minden darabszám, sorszám és eredmény a lecke számolása, a vásznon
  és a panelen nincs kézzel beírt eredmény. Ha a mag mellett a sorsolás nem felel meg a lecke feltételeinek (Rékának
  van a legtöbb kölcsönzése, pontosan egy könyvet visznek el egyszer), a lecke a következő magot próbálja.
  A mezőnevek (olvaso_id, nev …) ékezet nélküliek, mert a lekérdezőnyelvben (SQL) így szokás. A panelszövegben az
  aláhúzás \_ alakban áll (a build különben alsó indexnek venné); a feliratokban sima _.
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
- olvasó 1: Kiss Réka; 10.b
- olvasó 2: Tóth Bence; 9.a
- olvasó 3: Varga Lili; 11.c
- olvasó 4: Nagy Dávid; 10.b
- olvasó 5: Fehér Anna; 9.b
- olvasó 6: Balogh Máté; 11.a
- olvasó 7: Szabó Noémi; 10.a
- olvasó 8: Horváth Ákos; 9.a
- új olvasó: Kiss Réka; 9.a
- Réka új osztálya: 10.c
- könyv 1: Egri csillagok; Gárdonyi Géza
- könyv 2: A Pál utcai fiúk; Molnár Ferenc
- könyv 3: Légy jó mindhalálig; Móricz Zsigmond
- könyv 4: A kőszívű ember fiai; Jókai Mór
- könyv 5: Édes Anna; Kosztolányi Dezső
- könyv 6: Szent Péter esernyője; Mikszáth Kálmán
- új könyv: János vitéz; Petőfi Sándor
- időszak kezdete: 2026. 09. 01.
- név mező: név
- osztály mező: osztály
- cím mező: a könyv címe
- szerző mező: szerző
- dátum mező: dátum
- nagy tábla cím: kölcsönzések – egyetlen táblában
- olvasó tábla: olvasó
- könyv tábla: könyv
- kölcsönzés tábla: kölcsönzés
- olvaso_id mező: olvaso_id
- konyv_id mező: konyv_id
- kolcsonzes_id mező: kolcsonzes_id
- nev mező: nev
- osztaly mező: osztaly
- cim mező: cim
- szerzo mező: szerzo
- datum mező: datum
- olvaso_nev mező: olvaso_nev
- egy felirat: 1
- sok felirat: N
- átsorolás gomb: Réka átsorolása: 10.b → 10.c
- átírt felirat: átírt cellák: #
- elsődleges kulcs felirat: elsődleges kulcs
- idegen kulcs felirat: idegen kulcs
- eredmény felirat: eredmény: # sor
- lekérdezés kártya: lekérdezés

### Adatok
- kölcsönzés mag: 3
- kölcsönzések száma: 24

## 1. Tippelj! Hány cellát kell átírni?
Egy kitalált iskolai könyvtár minden kölcsönzést **egyetlen nagy táblába** ír: az olvasó nevét, osztályát, a könyv címét, szerzőjét és a dátumot. Kiss Réka új osztályba kerül. Hány cellát kell átírni?

==Annyit, ahány sorban Réka szerepel:== minden kölcsönzése mellett ott áll az osztálya is. Ha egyet kihagyunk, a tábla ellentmond önmagának.

### Feliratok
- tipp kérdés: Kiss Réka új osztályba kerül.
- tipp kérdés 2: Hány cellát kell átírni a nagy táblában?
- egy tipp: 1 – egy cella
- sorai tipp: # – ahány sora van
- oszlop tipp: # – az egész oszlop
- futás felirat: a gép Réka minden sorát átírja

## 2. Redundancia: ugyanaz sokszor
Réka neve és osztálya minden kölcsönzésénél újra ott áll, a könyv címe és szerzője is. Ez a **redundancia**: ugyanaz az adat több helyen. ==Minden ismétlés egy újabb hely, ahol a javítás elmaradhat.== Kattints egy sorra, vagy válts a gombokkal: kiemelem, hol ismétlődik az olvasó vagy a könyv.

### Feliratok
- olvasók gomb: olvasók ismétlése
- könyvek gomb: könyvek ismétlése
- kattints sor felirat: Kattints egy sorra!
- sorban felirat: # sorban ugyanaz:
- ismétlés felirat: ismétlődő cella: # / #
- ismétlés magyarázat: első előfordulás + ismétlések

## 3. Anomáliák: három csendes hiba
Futtasd le a három műveletet a nagy táblán! **Módosítás:** egy sor kimarad, és Rékának két osztálya lesz. **Beszúrás:** az új könyv csak üres olvasóval fér be, és kölcsönzésnek számít. **Törlés:** az egyetlen kölcsönzésével a könyv adata is eltűnik. ==Egyik sem ad hibaüzenetet – csak rossz eredményt.==

### Feliratok
- módosítás gomb: módosítás
- beszúrás gomb: beszúrás
- törlés gomb: törlés
- válassz művelet felirat: Válassz műveletet!
- módosítás cím: módosítás: Réka átsorolása
- kimarad felirat: ez a sor kimaradt
- osztálya kérdés: Kiss Réka osztálya?
- osztálya válasz: # érték: #
- ellentmondás felirat: ellentmondás
- beszúrás cím: beszúrás: új könyv
- üres felirat: üres mező: #
- nem kölcsönzés felirat: ez a sor nem kölcsönzés
- kölcsönzés darab: hány kölcsönzés van?
- darab válasz: # sor – valójában #
- törlés cím: törlés: egy kölcsönzés
- könyvek darab: hány könyvünk van?
- könyvek válasz: # → #
- elveszett felirat: elveszett könyv:

## 4. Felbontás: három tábla
Bontsuk szét! Az **adatbázis** több **adattáblából** áll. Az olvasó tábla egy **rekordja** (sora) egy olvasó, a könyv tábláé egy könyv, a kölcsönzés tábláé egy kölcsönzés. Minden **mezőnek** (oszlopnak) **adattípusa** van. ==Minden adat egy helyen: Réka osztálya egyetlen cella.== Próbáld ki az átsorolást!

> megjegyzés: Adattábla, rekord, mező, típus: dk 9–10/17.

### Feliratok
- szétbontás felirat: egy tábla → három tábla
- egy helyen felirat: egy adat egy helyen
- típus szám: szám
- típus szöveg: szöveg
- típus dátum: dátum
- nagy táblában felirat: a nagy táblában: # cella

## 5. Tévhit: a név jó kulcs?
Új olvasó jön: még egy Kiss Réka, a 9.a-ból. Ha a név azonosít, a két Réka kölcsönzései összefolynak. A **kulcs** egyedi és nem változó azonosító; a tábla kulcsmezője az **elsődleges kulcs** (olvaso\_id). ==A név nem kulcs: lehet két egyforma, és meg is változhat.== Válts kulcsot, és nézd a lekérdezést!

### Feliratok
- tévhit kérdés: „A név jó azonosító.”
- tévhit válasz: Nem: két Kiss Réka is lehet
- név kulcs gomb: kulcs: a név
- id kulcs gomb: kulcs: olvaso_id
- lekérdezés 5: lekérdezés: Kiss Réka (10.b) kölcsönzései
- helyes felirat: helyesen: #
- nem egyedi felirat: a kulcs nem egyedi
- egyedi felirat: minden kulcs egyedi

## 6. Kapcsolat: a vonal mögött egy érték
A kölcsönzés tábla olvaso\_id mezője a szülőtábla kulcsát tárolja: ez az **idegen kulcs**. Egy olvasóhoz sok kölcsönzés tartozhat – ez az **1:N kapcsolat**. ==A vonal csak a kép: a kapcsolatot a tárolt érték adja.== Írd át egy kölcsönzés olvaso\_id-ját, és nézd, hová ugrik a vonal!

### Feliratok
- következő gomb: következő olvasó
- átír gomb: átírom: # → #
- sql gomb: SQL-alak
- kártya tábla: tábla: kölcsönzés
- kártya mező: mező: datum
- kártya feltétel: feltétel: olvaso_id = #
- sql 6: SELECT datum FROM kolcsonzes WHERE olvaso_id = #
- sql magyarázat: ugyanez lekérdezőnyelven (SQL)
- kattints olvasó felirat: Kattints egy olvasóra!
- vonal felirat: a vonal: olvaso_id = #

## 7. Sok–sok: a kapcsolótábla
Egy olvasó sok könyvet visz el, egy könyvet sok olvasó: ez **sok–sok kapcsolat**. Két tábla közvetlenül nem írja le – a kölcsönzés tábla köti össze őket (**kapcsolótábla**). Hová kerüljön a kölcsönzés dátuma?

==A dátum egy kölcsönzéshez tartozik==, nem az olvasóhoz és nem a könyvhöz – ezért a kapcsolótábla sorában a helye.

### Feliratok
- tipp kérdés 7: Hová kerüljön a kölcsönzés dátuma?
- olvasó tipp: olvasó táblába
- könyv tipp: könyv táblába
- kölcsönzés tipp: kölcsönzés táblába
- olvasó dátum felirat: Rékánál # dátum – melyik?
- könyv dátum felirat: # dátum egy könyvnél – melyik?
- kölcsönzés dátum felirat: egy sor – egy dátum
- kattints kör felirat: Kattints egy olvasóra vagy könyvre!
- olvasó kapcsolat felirat: #: # könyv
- könyv kapcsolat felirat: #: # olvasó

## 8. Táblázat vagy adatbázis?
Egy kitalált megye településeinek népesedési adatai: évente, településenként. Táblázatkezelővel vagy **adatbázis-kezelő** rendszerrel dolgozzunk? Húzd a kártyákat a helyükre! ==A táblázat gyors, egyszeri elemzésre jó; az adatbázis nagy, kapcsolt, sokak által írt adatra.==

> megjegyzés: Kérdezzétek meg: hol tartja a könyvtár, az iskola, egy webáruház az adatait?

### Feliratok
- példa felirat: kitalált megye: népesség településenként, évente
- táblázat zóna: táblázatkezelő
- táblázat alcím: gyors, egyszeri elemzés
- adatbázis zóna: adatbázis-kezelő
- adatbázis alcím: nagy, kapcsolt, közös adat
- kártya nagy: évtizedek, sok ezer sor
- kártya többen: többen viszik be egyszerre
- kártya típus: bevitelkor típusellenőrzés
- kártya kapcsolat: település – járás – megye táblák
- kártya jog: ki mit láthat, mit írhat
- kártya képlet: gyors számolás képlettel
- kártya diagram: diagram a népesség változásáról
- kártya egyszeri: egyszeri elemzés egy jelentéshez
- megoldás gomb: megoldás
- elölről gomb: elölről
- húzd felirat: Húzd a kártyákat a helyükre!
- pontszám felirat: # / # jó helyen

## 9. Összefoglaló: egy adat egy helyen
Egy nagy táblában ugyanaz az adat sokszor ismétlődik, és a módosítás, beszúrás, törlés csendben ellentmondást okoz. Felbontva minden adat egy helyen van. Az elsődleges kulcs egyedi, az idegen kulcs a szülő kulcsát tárolja. ==A sok–sok kapcsolatot egy kapcsolótábla oldja fel.==

> megjegyzés: Hogyan kapcsolja össze a lekérdezés a táblákat? A 14. leckében.

### Feliratok
- összefoglaló cím: egy tábla → kapcsolt táblák
- összegzés ismétlés: ismétlés → csendes hiba
- összegzés átsorolás: Réka átsorolása: # cella → 1 cella
- összegzés kulcs: elsődleges kulcs: egyedi, állandó
- összegzés idegen: idegen kulcs: a szülő kulcsa
- összegzés kapcsoló: sok–sok → kapcsolótábla
- összegzés választás: táblázat: elemzés · adatbázis: tárolás

<!--
  Tanári megjegyzések és források:
  - KITALÁLT PÉLDA: az iskolai könyvtár, az olvasók (nevek, osztályok), a kölcsönzések (ki, mit, mikor) és a megye
    kitaláltak; a „kitalált adatok” bélyeg jelzi. A nevek gyakori magyar nevek, valós személyre nem utalnak. A
    kölcsönzéseket a lecke kódja sorsolja a „kölcsönzés mag” értékéből (seedelt, mindig ugyanaz). Az olvasási szokás
    semmit nem minősít.
  - A könyvek közkincs szerzők valódi művei (csak a cím és a szerző neve szerepel). A szerzők halálozási éve
    (hu.wikipedia.org szócikkei, megnézve 2026-12-16): Gárdonyi Géza † 1922 (Egri csillagok, 1901); Molnár Ferenc
    † 1952 (A Pál utcai fiúk, 1907); Móricz Zsigmond † 1942 (Légy jó mindhalálig, 1920); Jókai Mór † 1904 (A
    kőszívű ember fiai); Kosztolányi Dezső † 1936 (Édes Anna, 1926); Mikszáth Kálmán † 1910 (Szent Péter
    esernyője, 1895); Petőfi Sándor † 1849 (János vitéz, 1844).
  - A „normálforma”, „normalizálás” szót a lecke szándékosan nem használja (a vásznon: „egy adat egy helyen”). A
    háttér: E. F. Codd: A Relational Model of Data for Large Shared Data Banks. Communications of the ACM 13(6),
    1970, 377–387 (doi:10.1145/362384.362685 – a bibliográfiai adatok keresési összefoglalóból, a cikk szövegét nem
    néztük meg); a módosítási, beszúrási és törlési anomália fogalma Codd 1971-es, „Further Normalization of the Data
    Base Relational Model” című írásához kötődik (csak másodlagos forrásból, en.wikipedia.org „Database
    normalization”, megnézve 2026-12-16). A lecke felbontása a harmadik normálformának felel meg; a szerző neve a
    könyv tábla attribútuma marad (külön szerző tábla akkor kellene, ha a szerzőnek is lennének saját adatai, vagy egy
    könyvnek több szerzője lehetne – jó vitakérdés).
  - Szóhasználat: a kerettanterv szavai (adatbázis, adattábla, rekord, mező, adattípus, kapcsolat) az elsők; a
    szakirodalmi szinonimák (elsődleges kulcs, idegen kulcs) első előfordulásukkor. Az „1:N” kapcsolatot a
    szakirodalom „egy-a-többhöz” kapcsolatnak is nevezi, a sok–sok kapcsolatot „több-a-többhöz” (N:M) kapcsolatnak.
  - MODELL-egyszerűsítések: a „nagy tábla” egy táblázat sorai (nincs típusellenőrzés, kulcs); a lekérdezések a lecke
    saját, kis motorjával futnak (osztály lekérdezése név szerint, sorok száma, különböző könyvek száma, kulcs szerinti
    szűrés). Az SQL-sor a motor által értelmezett részhalmaz (SELECT mező FROM tábla WHERE mező = szám); az órán
    használt adatbázis-kezelőben a lekérdezést űrlapon vagy rácsban is megadhatod, a nevek és a jelek kicsit
    eltérhetnek. A valódi adatbázis-kezelő a nem egyedi elsődleges kulcsot el sem fogadja (az 5. lépés „név kulcs”
    állása azt mutatja, mi lenne, ha a nevet mégis azonosítónak használnánk). Az azonosítók (olvaso\_id stb.)
    sorszámok; a valódi rendszerek is gyakran így osztják ki.
  - Az érettségi követelményeire a lecke nem hivatkozik.
  - Kapcsolódás: adattábla, rekord, mező, típus, szűrési feltétel – 9–10. évfolyam 17. lecke; a sor összetartozása
    rendezéskor – 7–8. évfolyam 12. lecke; két tábla összekapcsolása lekérdezésben – 11. évfolyam 14. lecke; a
    szülő törlése és a hivatkozási épség – 11. évfolyam 16. lecke.
-->

<!-- Szakmai ellenőrzés: informatikatanár, dátum: –, ajánlás verziója: – (még nincs lektorálva: a kulcs, kapcsolat, redundancia, anomália, kapcsolótábla szóhasználata; az 1:N és a sok–sok kapcsolat ábrázolása; a táblázat–adatbázis érvelés kártyái) -->
