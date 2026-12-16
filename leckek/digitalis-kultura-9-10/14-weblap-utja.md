# Mi történik, amíg a weblap betöltődik? – webcím, DNS, IP-cím, HTTP, szerver, tartalomkezelő rendszer
tantárgy: Digitális kultúra · évfolyam: 9–10. · témakör: 8. Publikálás a világhálón

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-9-10/14-weblap-utja.md

  Az 1. és a 7. lépésben a panel első bekezdése a kérdés; a többi elmosódva látszik, és csak a tipp
  után válik olvashatóvá.
  Minden webcím, gépnév, IP-cím, fájlnév, hír és személy KITALÁLT. A webcímek .example és .test
  végűek (RFC 2606), az IP-címek a dokumentációs tartományokból valók (RFC 5737). A böngésző, a szerver
  és a szerkesztőfelület semleges rajz; valódi böngésző, tárhely-, DNS- vagy tartalomkezelő szolgáltató
  neve, logója, képernyője nem szerepel.
  A „#” jel helyére a lecke számot vagy szöveget ír: a számuk és a sorrendjük maradjon.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: kipróbálom
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp! Nézzük meg!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- modell bélyeg: modell
- kitalált bélyeg: kitalált
- lassítva bélyeg: lassítva
- webcím: https://iskola.example/hirek/kirandulas
- gépnév: iskola.example
- iskola IP: 192.0.2.10
- géped felirat: a te géped
- szerver felirat: az iskola webszervere
- kérések felirat: kérések: #
- idő felirat: idő: # ms
- lap fejléc: Iskolai hírek
- menü 1: Hírek
- menü 2: Étlap
- menü 3: Rólunk
- hír cím: Őszi kirándulás
- hír szöveg: Pénteken a 9.b a hegyekbe megy.
- indulás címke: Indulás:
- indulás régi: 7:30
- indulás új: 8:00
- lap 1 útvonal: /hirek/kirandulas
- lap 2 útvonal: /hirek/ebed
- lap 2 cím: Heti étlap
- régi útvonal: /kirandulas
- fájl css: /stilus.css
- fájl js: /menu.js
- fájl címer: /kepek/cimer.svg
- fájl betű 1: /betuk/cim.woff2
- fájl betű 2: /betuk/szoveg.woff2
- fájl fotó: /kepek/kirandulas-#.jpg
- jelentés 200: rendben – itt a lap
- jelentés 301: elköltözött – itt keresd:
- jelentés 404: nincs ilyen lap
- jelentés 500: hiba a szerveren
- állomás géped: a géped
- állomás névfeloldó: névfeloldó
- állomás gyökér: gyökér
- állomás tld: .example névszerver
- állomás ns: iskola.example névszerver
- névfeloldó alcím: a hálózatod névfeloldója
- dns felirat: DNS
- szerverterem felirat: tárhely – más gépe

### Adatok
- oda-vissza idő: 30 ms (modell)
<!-- forrás: a lecke saját modellje – egy kérés útja oda és vissza; minden út ugyanannyi (egyszerűsítés) -->
- sávszélesség: 20 Mbit/s (modell)
<!-- forrás: a lecke saját modellje – a letöltések egyenlően osztoznak rajta -->

## 1. Hány kérés egy lap?
Beírod a webcímet (a böngésző tetején), Enter. ==Hány külön kérés indul a gépedről, mire a lap teljesen megjelenik? Tippelj!==

A lap nincs a gépeden: egy távoli gép, a **szerver** küldi el, amikor a **böngészőprogram** kéri. Előbb a lap szövegét, aztán sorban mindent, amire hivatkozik. Figyeld a számlálót!

### Feliratok
- tipp kérdés 1: Hány kérés indul, mire a lap megjelenik?
- egy tipp: egyetlen egy
- pár tipp: kettő-három
- sok tipp: egy tucatnál több
- megjelent felirat: a lap kész

## 2. A webcím három része
A **webcím** (URL) három részből áll. A **protokoll** a beszélgetés szabálya: a `"https"` a titkosított HTTP (dk 7–8/05). A **gépnév** (domain) megmondja, melyik gép, az **útvonal**, hogy melyik lap rajta. ==A gépnevet jobbról balra olvasd: `"example"`, azon belül `"iskola"`.== Válts webcímet!

### Feliratok
- jelenet 2 cím: Mit mond el egy webcím?
- url 2: https://klub.example/tagok.html
- url 3: http://proba.test/
- protokoll név: protokoll
- protokoll mit: milyen szabály szerint?
- gépnév név: gépnév
- gépnév mit: melyik gép?
- útvonal név: útvonal
- útvonal mit: melyik lap a gépen?
- nincs útvonal: (a kezdőlap)
- titkos felirat: titkosított kapcsolat
- nyílt felirat: titkosítás nélkül
- szint felirat: #. szint
- olvasd felirat: jobbról balra olvasd
- másik webcím gomb: Másik webcím

## 3. DNS: a névből IP-cím
A hálózaton a gépek számmal, **IP-címmel** találják meg egymást. A **DNS** (névfeloldás) fordít: a **névfeloldó** a fa tetején, a **gyökérnél** kezdi; mindegyik szint a következőhöz küldi. ==A választ megjegyzi (**gyorsítótár**): legközelebb nem kérdez végig.== Próbáld ki!

> megjegyzés: A gyökérnek {gyökérnevek száma} neve van (A–M), mögöttük a világon sok gép.

### Feliratok
- jelenet 3 cím: Ki tudja a címet?
- névfa felirat: a nevek fája
- napló fejléc: üzenetek
- üzenet kérdés: iskola.example címe?
- üzenet gyökér: kérdezd a .example névszerverét!
- üzenet tld: kérdezd az iskola névszerverét!
- üzenet ns: iskola.example = #
- fa example: .example
- fa test: .test
- fa iskola: iskola.example
- fa klub: klub.example
- fa próba: proba.test
- gyorsítótár felirat: gyorsítótár
- gyorsítótárból felirat: a gyorsítótárból
- üzenetek felirat: üzenetek: #
- első gomb: Első látogatás
- második gomb: Második látogatás

### Adatok
- gyökérnevek száma: 13
<!-- forrás: root-servers.org, „The 13 root name servers are operated by 12 independent organisations”, lekérdezve: 2026-12-16 -->

## 4. HTTP: kérés és válasz
Az IP-cím birtokában a böngésző **kérést** küld a szervernek a **HTTP** szabályai szerint: `"GET"` (kérem) és az útvonal. A **válasz** állapotkóddal kezdődik: `"200"` – rendben, jön a lap. ==A régi címre `"301"` jön: „elköltözött, itt keresd” – a böngésző magától újra kér.== Válassz útvonalat!

### Feliratok
- jelenet 4 cím: Kérés megy, válasz jön
- kérés felirat: kérés
- válasz felirat: válasz
- lapok felirat: lapok a szerveren
- elköltözött felirat: elköltözött ide:
- újra kér felirat: a böngésző magától újra kér
- 1 útvonal gomb: /hirek/kirandulas
- 2 útvonal gomb: /hirek/ebed
- régi útvonal gomb: /kirandulas (régi cím)

## 5. Egy lap – sok kérés
Megjött a lap **HTML-kódja**. A böngésző olvassa, és minden hivatkozásért – stíluslap (13. lecke), program, kép – ==újabb kérést küld==. A betűfájlokra a stíluslap hivatkozik: azok csak utána indulnak. A végén a böngésző mindebből rajzolja ki a lapot. Hány fénykép legyen a galériában?

> megjegyzés: Egy 2024-es mérésben a középső (medián) weblap mobilon {medián kérésszám} kérést küldött.

### Feliratok
- jelenet 5 cím: Ki hivatkozik kire?
- hivatkozza felirat: a HTML hivatkozza
- stíluslap hivatkozza felirat: a stíluslap hivatkozza
- vár felirat: kérés úton
- jön felirat: letöltés
- idő tengely felirat: idő (ms)
- betöltve felirat: kész: # ms
- fotók csúszka: fényképek a galériában

### Adatok
- fotók száma: 8
<!-- forrás: a lecke kitalált lapja -->
- HTML mérete: 30 kB
<!-- forrás: a lecke kitalált lapja (kitalált fájlméret) -->
- stíluslap mérete: 20 kB
<!-- forrás: a lecke kitalált lapja (kitalált fájlméret) -->
- program mérete: 40 kB
<!-- forrás: a lecke kitalált lapja (kitalált fájlméret) -->
- címer mérete: 6 kB
<!-- forrás: a lecke kitalált lapja (kitalált fájlméret) -->
- betűfájl mérete: 40 kB
<!-- forrás: a lecke kitalált lapja (kitalált fájlméret) -->
- fénykép mérete: 160 kB
<!-- forrás: a lecke kitalált lapja (kitalált fájlméret) -->
- medián kérésszám: 66 (2024, frissítendő)
<!-- forrás: HTTP Archive, Web Almanac 2024, Page Weight fejezet: „The median page makes 71 requests on desktop and 66 on mobile” (2024. októberi mérés), https://almanac.httparchive.org/en/2024/page-weight, lekérdezve: 2026-12-16 -->

## 6. A lap kéréskor készül
Az iskolai honlapon nincs `"kirandulas.html"` fájl. A szerveren **tartalomkezelő rendszer** fut: kéréskor a **sablonba** – közös fejléc, menü, stílus – beírja az **adatbázis** rekordját, ==és ebből készül a HTML==. A szerkesztő űrlapon ír, fájlt nem tölt fel. Írd át a hírt, aztán kérd le újra!

### Feliratok
- jelenet 6 cím: Sablon + rekord = HTML
- szerkesztő ablak: szerkesztőfelület
- mező cím: Cím
- mező indulás: Indulás
- mező szöveg: Szöveg
- mentve felirat: mentve az adatbázisba
- adatbázis felirat: adatbázis – egy rekord
- sablon felirat: sablon
- sablon 1: <h1>\{cím\}</h1>
- sablon 2: <p>Indulás: \{indulás\}</p>
- sablon 3: <nav> közös menü </nav>
- kész html felirat: kész HTML – most készült
- régi lap felirat: a nyitva hagyott lap még a régi
- átír gomb: Átírom: indulás 8:00
- visszaír gomb: Visszaírom: indulás 7:30
- lekér gomb: Lekérem újra

## 7. „404 – elromlott az internet?”
A böngésző ezt írja: `"404 Not Found"`. ==Mi romlott el? Tippelj!==

A kérés **eljutott** a szerverig – az internet működik –, a szerver válaszolt: ilyen útvonalú lap nincs. Elírt gépnévnél a DNS felel: nincs ilyen név, és a kérés el sem indul a szerverhez. ==Minden hibát egy másik állomás jelez.== Próbáld ki mind a négyet!

### Feliratok
- tipp kérdés 7: A böngésző azt írja: 404. Mi romlott el?
- internet tipp: nincs internet
- név tipp: rossz a gépnév
- lap tipp: a lap nincs a szerveren
- hálózat állomás: hálózat
- internet felirat: internet
- működik felirat: működik
- itt akadt el felirat: itt akadt el
- elírt név gomb: elírt gépnév
- elírt útvonal gomb: elírt útvonal
- szerverhiba gomb: hiba a szerveren
- nincs hálózat gomb: nincs hálózat
- elírt név: iskolaa.example
- elírt útvonal: /hirek/kirandulsa
- nincs név üzenet: nincs ilyen gépnév
- nincs hálózat üzenet: nincs hálózati kapcsolat
- böngésző írja felirat: a böngésző ezt írja:

## 8. Publikálás: más gépén, sok másolatban
Amit publikálsz, egy **tárhelyre**, más szerverére kerül – a **felhő** is más gépe (dk 5–6/05). Minden megnyitás egy kérés: ==a látogató gépére másolat érkezik==, ezért a törlés a meglévő másolatokat nem tünteti el. ==Feltöltés előtt gondold végig a három kérdést== (dk 7–8/16).

### Feliratok
- jelenet 8 cím: Feltöltöd – és utána?
- te felirat: te
- látogató 1: Anna
- látogató 2: Bence
- látogató 3: Csilla
- monogram 1: A
- monogram 2: B
- monogram 3: C
- te monogram: Te
- fotó felirat: osztálykép
- másolat felirat: másolat
- megmaradt felirat: megmaradt
- törölve felirat: törölve a szerverről
- feltölt gomb: Feltöltöm
- megnyit gomb: Hárman megnyitják
- töröl gomb: Törlöm a szerverről
- jog kártya cím: Szerzői jog
- jog kártya szöveg: Saját kép, vagy szabad felhasználni?
- képmás kártya cím: Képmás
- képmás kártya szöveg: Aki rajta van, beleegyezett?
- adat kártya cím: Személyes adat
- adat kártya szöveg: Nincs rajta cím, telefonszám?

## 9. Összefoglalás
Egy betöltés hat állomása: név, IP-cím a DNS-től, HTTP-kérés, válasz állapotkóddal és HTML-lel, újabb kérések minden hivatkozásért, végül a böngésző kirajzolja. ==A lap nem a gépeden van: kéréskor jön, és sokszor kéréskor készül.== Amit publikálsz, mindenkihez másolatként jut el.

### Feliratok
- összefoglaló cím: Egy weblap útja hat lépésben
- állomás 1 cím: név
- állomás 1 szöveg: beírod a webcímet
- állomás 2 cím: IP-cím
- állomás 2 szöveg: a DNS lefordítja a gépnevet
- állomás 3 cím: kérés
- állomás 3 szöveg: GET és az útvonal
- állomás 4 cím: válasz
- állomás 4 szöveg: állapotkód és HTML
- állomás 5 cím: további kérések
- állomás 5 szöveg: stíluslap, program, képek
- állomás 6 cím: megjelenítés
- állomás 6 szöveg: a böngésző kirajzolja
- tanulság 1: kéréskor jön – sokszor kéréskor készül
- tanulság 2: amit publikálsz, másolatban terjed

<!--
  Tanári megjegyzések és források:
  - KITALÁLT: az iskola honlapja (iskola.example), a klub (klub.example – a 13. lecke kitalált klubja),
    a proba.test, az iskolaa.example elírás, a hír, az útvonalak és a fájlnevek, Anna, Bence, Csilla.
    A webcímek RFC 2606 szerinti fenntartott nevek (.example, .test; RFC 2606, 1999. június,
    https://www.rfc-editor.org/rfc/rfc2606.html, megnézve 2026-12-16); az IP-címek az RFC 5737
    dokumentációs tartományaiból valók (192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24; RFC 5737, 2010.
    január, https://www.rfc-editor.org/rfc/rfc5737.html, megnézve 2026-12-16). A lecke csak a
    192.0.2.10-et írja ki (az iskola webszervere).
  - DNS: a névtér fa, a teteje a gyökér; a névszerver vagy választ ad, vagy egy, a kérdezett névhez
    „közelebbi” névszerverre irányít tovább; a névfeloldó a választ a TTL (élettartam) idejéig a
    gyorsítótárában tartja (RFC 1034, 1987. november, 3.1, 3.6, 4.1 és 5.3.3,
    https://www.rfc-editor.org/rfc/rfc1034.html, megnézve 2026-12-16). Nem létező névre a válasz
    „Name Error” (RFC 1035, RCODE 3; köznapi neve NXDOMAIN). A gyökér: 13 név (A–M), 12 független
    üzemeltető; a példányok száma változik, ezért a lecke nem írja ki (root-servers.org, megnézve
    2026-12-16: 2060 példány).
  - EGYSZERŰSÍTÉS (a DNS-ben): a lecke egy névfeloldót és három szintet mutat. A géped és a böngésző
    is tart gyorsítótárat; a névfeloldót jellemzően a hálózat üzemeltetője (otthon az internet-
    szolgáltató, iskolában a hálózat) adja. A fa kitalált részlet: a valódi gyökér alatt sok száz
    legfelső szintű tartomány van; a .example és a .test fenntartott, a valódi interneten nem
    oldódik fel.
  - HTTP: az állapotkódok jelentése az RFC 9110 (HTTP Semantics, 2022) szerint: 200 OK (15.3.1),
    301 Moved Permanently – az új cím a válasz Location fejlécében (15.4.2), 404 Not Found (15.5.5), 500
    Internal Server Error (15.6.1); öt osztály: 1xx tájékoztató, 2xx sikeres, 3xx átirányítás, 4xx
    ügyféloldali hiba, 5xx szerverhiba (MDN, HTTP response status codes,
    https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status, megnézve 2026-12-16). A kérést a
    lecke a HTTP/1.1 szöveges alakjában mutatja (GET útvonal, Host fejléc); a mai böngészők gyakran
    HTTP/2-t vagy HTTP/3-at használnak, amely ugyanezeket a jelentéseket tömörebb, nem szöveges
    formában viszi.
  - EGYSZERŰSÍTÉS (a hálózatban): a TCP-kapcsolat felépítése, a HTTPS titkosításának kézfogása, az
    IP-csomagok (dk 5–6/05) és a portok kimaradnak. A böngésző saját gyorsítótára is kimarad: a
    valóságban a már letöltött stíluslapot, képet a böngésző gyakran újra fel tudja használni, ezért a
    második megnyitás kevesebb kérést küldhet.
  - A betöltési MODELL (5. lépés): minden kérés egy oda-vissza időt vár (30 ms), aztán a letöltések a
    sávszélességen (20 Mbit/s = 2,5 kB/ms, 1 kB = 1000 bájt) egyenlően osztoznak. A fájlméretek
    kitaláltak. A lecke a kéréseket és az időt ebből számolja: 8 fényképnél 14 kérés. Valódi böngésző
    más sorrendben, részben előre is kérhet, és a fájlokat tömörítve kaphatja. Az időtengely a
    lecke modellje, nem mérés.
  - Valódi weblapok (HTTP Archive, Web Almanac 2024, Page Weight: 2024. októberi mérés, a lapok
    középső értéke asztali gépen 71, mobilon 66 kérés – https://almanac.httparchive.org/en/2024/page-weight,
    megnézve 2026-12-16). A 2025-ös kiadás szövegében 77 / 72, ábráin 73 / 68 áll – ezért a lecke a
    2024-es, egyértelmű számot használja; frissítendő.
  - Tartalomkezelő rendszer: a lecke a dinamikus lapkészítést mutatja (sablon + adatbázis-rekord →
    HTML kéréskor). Sok rendszer a kész lapot egy ideig tárolja (gyorsítótár), és vannak „statikus”
    webhelyek is, amelyeket előre legenerálnak fájlokká. A szerkesztőfelület semleges rajz, valódi
    termék nélkül; a tanár a saját iskolája rendszerén mutatja meg (programnév nélkül).
  - A 7. lépés négy hibája: nincs hálózat (a gép el sem éri a névfeloldót – a böngésző saját
    hibaüzenete), elírt gépnév (a DNS „nincs ilyen név” választ ad – a böngésző saját üzenete, nem
    HTTP-kód), elírt útvonal (404), hiba a szerveren (500). A böngészők hibaüzeneteinek szövege eltér.
  - Publikálás: a 8. lépés nem jogi tanács. Szerzői jog, képmás, személyes adat részletesen: dk 7–8/16
    (mém); a felhő mint adatközpont, megosztás, jogosultság: dk 5–6/05. A „törlés” csak a szerveren
    levő példányt törli; a látogatók által letöltött, elmentett, továbbküldött másolatokat nem.
  - Kapcsolódás: csomagok, cím, felhő – dk 5–6/05; titkosítás, lakat (a lakat a kapcsolatról szól,
    nem az oldal becsületéről) – dk 7–8/05; a weblap szerkezete, HTML – dk 7–8/08; tanúsítvány – 06;
    akadálymentesség – 12; stíluslap, kaszkád, több lapból álló webhely – 13.
-->
