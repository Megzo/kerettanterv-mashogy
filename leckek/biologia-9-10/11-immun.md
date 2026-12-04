# Honnan „tudja” az immunrendszer egy soha nem látott kórokozó alakját?
tantárgy: Biológia · évfolyam: 9–10. · témakör: 12. Emberi szervezet felépítése és működése – III. Érzékelés, szabályozás

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/biologia-9-10/11-immun.md

  A génszakaszok számát, a modell küszöbét, a válaszgörbe paramétereit, a kanyaró R0-ját és a
  pollenszezon dátumait a lecke az animációban is használja (szorzás, polc, görbe, naptár).
  A feliratokban a # jel helyére a lecke számot ír.
  A lecke nem sorolja fel a kötelező oltásokat, és nem ad egyéni egészségügyi tanácsot; gyógyszer-,
  oltóanyag- és márkanév nincs benne.
-->

## Közös

### Feliratok
- honnan tudjuk: HONNAN TUDJUK?
- bélyeg modell: modell
- bélyeg vázlat: vázlat · nem méretarányos
- bélyeg hasonlat: hasonlat
- bélyeg becslés: becslés
- tipped: a tipped: #
- antigén: antigén
- kötőhely: kötőhely
- B-sejt: B-sejt
- falósejt: falósejt
- kórokozó: kórokozó

### Adatok
- fehérjekódoló gének: 20 ezer
- illeszkedési küszöb: 75 %
<!-- A fehérjekódoló gének száma a 03-dns-feherje leckével azonos (GENCODE 41: 19 370 → „kb. 20 ezer”).
     Az illeszkedési küszöb a modell beállítása (a hat pontos alak-kód súlyozott egyezése, BioProt.fit), nem mért adat. -->

## 1. Tippelj: hányféle antitested van?
A kórokozók felszíne rengeteg különböző alakot mutat, és a legtöbbel még sosem találkoztál. Az **antitest** (ellenanyag) Y alakú fehérje, amely egy bizonyos alakhoz kötődik. ==Hányféle antitestet tud készíteni a szervezeted?== És honnan, ha csak kb. {fehérjekódoló gének} fehérjét kódoló génünk van?

> megjegyzés: Szavaztasd meg az osztályt a gombokkal!

### Feliratok
- kérdés 1: Hányféle antitestet tud készíteni a szervezeted?
- tipp ezer gomb: Kb. ezerfélét
- tipp millió gomb: Kb. milliófélét
- tipp milliárd gomb: Milliárdnál is többfélét
- mutasd gomb: Mutasd!
- várakozás 1: Tippelj a panel gombjaival!
- skála ezer: ezer
- skála millió: millió
- skála milliárd: milliárd
- skála billió: billió
- gének jel: fehérjét kódoló gének: #
- becslés sáv: becslések: #
- válasz 1: Milliárdnál is többféle – de nem mind külön génből.
- sokféle antitest: antitestek: mindegyik más alakhoz illik

### Adatok
- jelen lévő sokféleség: 1–1000 milliárd
<!-- forrás (sokféleség): a becslések módszertől függően eltérnek.
     – B. Briney és mtsai: Commonality despite exceptional diversity in the baseline human antibody repertoire,
       Nature 566, 393–397 (2019), doi:10.1038/s41586-019-0879-y: 10 ember összevont mintájában kb. 5 · 10^9 klonotípus
       (két becslővel egyezően); egyénenként az elméleti szekvencia-sokféleség 10^16–10^18 (lekérdezve: 2026-12-04).
     – IMGT (the international ImMunoGeneTics information system), „Immunoglobulin synthesis” oldal
       (imgt.org/IMGTindex/IGsynthesis.php, lekérdezve: 2026-12-04): egyénenként kb. 10^12 különböző antitest lehetséges.
     – Nobel Bizottság sajtóközleménye, 1987 (az MIT tükrözött másolata alapján, lekérdezve: 2026-12-04): „száz- meg
       százmillió” különböző antitest; egy felnőttben kb. 10^12 B-limfocita – ennél több féle egyszerre nem lehet jelen.
     A lecke ezért tartományt mutat: 10^9–10^12 („milliárd–billió”, billió = 10^12), „becslés” bélyeggel. -->

## 2. Az első vonal: bőr, bőrflóra, gyulladás
Első akadály a **bőr** és a **nyálkahártya**. A bőrön élő baktériumok, a **bőrflóra** nem ellenség: elfoglalja a helyet a kórokozók elől. Ha kórokozó jut a sebbe, **gyulladás** indul: az ér kitágul, a hely kipirosodik, megduzzad, és **falósejtek** kebelezik be a betolakodókat. ==Ez a veleszületett immunitás: gyors, de nem emlékszik.==

> megjegyzés: A gyulladás védekezés, nem hiba.

### Feliratok
- kérdés 2: Mi történik, ha egy kórokozó átjut a bőrön?
- seb gomb: Seb a bőrön
- újra gomb 2: Újra
- bőr: bőr (hám)
- bőrflóra: bőrflóra: elfoglalja a helyet
- seb: seb
- ér: hajszálér
- értágulat: gyulladás: tágul az ér, pír, duzzanat
- bekebelez: a falósejt bekebelez
- kórokozók száma: kórokozó a sebben: #
- elfogyott: a falósejtek eltakarították
- nem emlékszik: legközelebb is ugyanilyen gyors – nem tanul

## 3. Alak és illeszkedés
Az **antigén** olyan molekula, amelyet az immunrendszer felismer, például a kórokozó felszínén. Az antitest két karjának végén **kötőhely** van. Ha az alakja illik az antigén egy részletéhez, rákötődik, és megjelöli a kórokozót a falósejteknek. ==Az alak dönt, nem a kórokozó „neve”.== A kulcs–zár itt is hasonlat.

> megjegyzés: Modell: az alakot hat pont kódolja.

### Feliratok
- kérdés 3: Mihez kötődik egy antitest?
- illő gomb: Illő antigén
- más gomb: Más alakú antigén
- antitest: antitest
- kötve: kötve: megjelöli a kórokozót
- lepattan: nem illik: lepattan
- illeszkedés: illeszkedés: #
- alak-kód: hat pont: dudor vagy mélyedés
- enzimzseb: mint az enzim zsebe (1. lecke)
- modell 3: modell · hat pontos alak-kód

## 4. Kockadobás a génekkel
Minden **B-sejt** (antitestet készítő fehérvérsejt) egyféle kötőhelyet hord. Génje érés közben **génszakaszok** véletlen összeválogatásából áll össze, mint egy kockadobás. ==Kb. 150 szakaszból több mint kétmillió kombináció==, és az illesztéseknél még betűk is be- és kiesnek.

> megjegyzés: Húzd a csúszkát: mi lenne kevesebb szakasszal?

### Feliratok
- kérdés 4: Hogyan lesz ~150 szakaszból milliónyi kötőhely?
- nehézlánc: nehézlánc
- kappa: könnyűlánc (κ)
- lambda: könnyűlánc (λ)
- V szakaszok: V-szakaszok
- keverj gomb: Keverj!
- V csúszka: nehézlánc V-szakaszai
- összeállt: összeállt gén: V + D + J és V + J
- nehézlánc szorzat: nehézlánc: # × # × # = #
- könnyűlánc szorzat: könnyűlánc: # × # + # × # = #
- összes szorzat: kombináció: # × # = #
- szakaszok összesen: működő szakasz összesen: #
- illesztés: + pontatlan illesztés: becslés: #
- ha külön gén: külön génekkel # gén kellene (van: #)
- keverés száma: #. keverés
- honnan 4 a: Tonegawa Szuszumu (#):
- honnan 4 b: az érett B-sejtben az antitestgén
- honnan 4 c: szakaszai máshogy állnak, mint az
- honnan 4 d: embrió sejtjeiben. Nobel-díj: #.
- modell 4: modell · alak a kombinációból

### Adatok
- nehézlánc V: 46
- nehézlánc D: 23
- nehézlánc J: 6
- kappa V: 33
- kappa J: 5
- lambda V: 33
- lambda J: 5
- Tonegawa közleménye: 1976
- Tonegawa Nobel-díja: 1987
<!-- forrás (génszakaszok): IMGT Repertoire, „Number of human IG genes” táblázat
     (imgt.org/IMGTrepertoire/LocusGenes/genetable/human/geneNumber.html, utolsó frissítés: 2025-10-02, lekérdezve:
     2026-12-04), működő (F) gének egy haploid genomban: IGHV 46, IGHD 23, IGHJ 6, IGKV 33, IGKJ 5, IGLV 33, IGLJ 5.
     Az egyénenkénti szám kicsit eltér (pl. IGHV 40–46). Levezetve (Python, 2026-12-04): 46 · 23 · 6 = 6348;
     33 · 5 + 33 · 5 = 330; 6348 · 330 = 2 094 840 („több mint kétmillió”); 46 + 23 + 6 + 33 + 5 + 33 + 5 = 151
     („kb. 150”). Az L.checks() újraszámolja. A pontatlan illesztés (és a nehéz- és könnyűlánc párosodása) a valóban
     elérhető sokféleséget a becslések szerint 10^9–10^12 fölé viszi (1. lépés forrásai).
     forrás (Tonegawa): Nobel Bizottság sajtóközleménye, 1987 („for his discovery of the genetic principle for
     generation of antibody diversity”; az úttörő kísérlet közlése: 1976 – N. Hozumi, S. Tonegawa, PNAS 73, 3628–3632). -->

## 5. Klonális szelekció: a passzoló sejt osztódik
Tévhit, hogy a szervezet „kitalálja” az antitestet. A B-sejtek készen állnak, az antigén **kiválasztja**, amelyik illik rá. ==Ez a sejt osztódik: klón lesz belőle.== **Plazmasejtek** antitestet ontanak, **memóriasejtek** megmaradnak. Ez a **klonális szelekció** (Burnet, {Burnet elmélete}).

> megjegyzés: Tervezz kórokozót a csúszkával!

### Feliratok
- kérdés 5: Melyik B-sejt válaszol – és mi lesz vele?
- polc: kész B-sejtek, mindegyik más kötőhellyel
- alak csúszka: a kórokozó alakja
- alak szám: #. alak a 64-ből
- véletlen gomb: Véletlen kórokozó
- keres: keresi a passzoló sejtet…
- legjobb: legjobb illeszkedés: #
- tökéletes: tökéletes illeszkedés
- elég jó: nem tökéletes, de elég
- nincs elég jó: nincs elég jó sejt a polcon
- klón: klón: # osztódás → # sejt
- plazmasejt: plazmasejt: antitestet ont
- memóriasejt: memóriasejt: megmarad
- modell 5: modell · # sejt · valójában milliárdnyi

### Adatok
- Burnet elmélete: 1957
- osztódások (modell): 5
<!-- forrás (Burnet): F. M. Burnet: A modification of Jerne's theory of antibody production using the concept of
     clonal selection. Australian Journal of Science 20, 67–69 (1957); újraközölve: CA Cancer J Clin 26, 119–121 (1976)
     (University of Melbourne Archives; WEHI, lekérdezve: 2026-12-04). A klonális szelekció elméletét Talmage is
     javasolta 1957-ben. Az osztódások száma a modell beállítása (5 osztódás → 32 sejt); a valóságban a klón
     napok alatt sokkal nagyobb lesz. A plazmasejt–memóriasejt arány a rajzon vázlat. -->

## 6. Első és második találkozás
Elsőre napokig tart, mire a ritka passzoló sejtből nagy klón lesz. Másodszor memóriasejtek várnak: ==a válasz gyorsabb és nagyobb==. A **védőoltás** betegség nélkül hoz létre memóriát.

> megjegyzés: Kanyarónál a közösség kb. {kanyaró küszöbe}-ának kell védettnek lennie.

### Feliratok
- kérdés 6: Mikor gyorsabb a válasz?
- tipp első gomb: Tipp: elsőre
- tipp második gomb: Tipp: másodszorra
- tipp első szöveg: elsőre gyorsabb
- tipp második szöveg: másodszorra gyorsabb
- fertőzés gomb: Elsőre fertőzés
- oltás gomb: Elsőre oltás
- második csúszka: a 2. találkozás napja
- nap tengely: nap
- szint tengely: ellenanyag-szint (relatív, log)
- ellenanyag görbe: ellenanyag
- kórokozó görbe: kórokozó
- oltóanyag görbe: oltóanyag
- beteg sáv: beteg
- 1. találkozás jel: 1. találkozás
- 1. találkozás oltás jel: 1. találkozás: oltás
- 2. találkozás jel: 2. találkozás
- első csúcs: 1. válasz: csúcs a #. napon
- második csúcs: 2. válasz: csúcs # nap múlva, #-szor magasabb
- nem beteg: másodszor nem betegszik meg
- oltással: oltással: nincs betegség, mégis van memória
- válasz 6: Másodszorra: gyorsabb és nagyobb.
- vázlat 6: vázlat · a szintek relatívak
- tartomány 6: irodalom: első válasz késése #, másodiké #

### Adatok
- elsődleges válasz késése: 5–10 nap
- másodlagos válasz késése: 1–3 nap
- 1. válasz késése (modell): 6 nap
- 1. válasz csúcsa (modell): 12 nap
- 2. válasz késése (modell): 2 nap
- 2. válasz csúcsa (modell): 6 nap
- 2. válasz szorzója (modell): 20
- 2. találkozás (alap): 40 nap
- kanyaró R0: 15
- kanyaró küszöbe: 93 %
<!-- forrás (időzítés): A. K. Abbas, A. H. Lichtman, S. Pillai: Cellular and Molecular Immunology (Elsevier), az
     elsődleges és másodlagos ellenanyag-válasz jellemzőit összefoglaló ábra: késés az immunizálás után az elsődleges
     válaszban általában 5–10 nap, a másodlagosban 1–3 nap; a másodlagos válasz nagyobb, főleg IgG. (Másodlagos
     összefoglalóból, a lektor a tankönyv aktuális kiadásában ellenőrizze.) G. Mayer: Immunology, Chapter 8: Antibody
     formation (Microbiology and Immunology On-line, University of South Carolina, microbiologybook.org, lekérdezve:
     2026-12-04): a késési szakasz „usually 5 to 7 days”, a másodlagos válaszban rövidebb, a szint magasabb.
     A görbe vázlat: a modell paraméterei (6 és 2 nap késés, 12. napi és 6 nap múlva jövő csúcs, 20-szoros magasság)
     a tartományokon belül választott, nem mért értékek; az L.checks() ellenőrzi, hogy a görbe csúcsa a kiírt napra esik,
     és hogy a modellkésések a forrás tartományán belül vannak.
     forrás (közösségi védettség): a 7–8/16-jarvany lecke adatai és forrásai: kanyaró R0 12–18 (Anderson & May 1991;
     Guerra és mtsai, Lancet Infect Dis 2017), a lecke a tartomány közepét (15) használja; küszöb 1 − 1/R0 = 93,3 %
     → 93 % (az L.checks() újraszámolja). -->

## 7. Ne támadd magad!
A véletlen keverés a **saját** molekuláinkhoz illő kötőhelyeket is ad. Érés közben – a B-sejteknél a csontvelőben, a T-sejteknél a csecsemőmirigyben – ==a sajátra illeszkedő sejtek nagy része kiesik==. Ha a szűrés hibázik, a szervezet a saját szöveteit támadhatja: ez az **autoimmun betegség**.

> megjegyzés: Húzd a csúszkát: hány saját alakot kell elkerülni?

### Feliratok
- kérdés 7: Miért nem támadja meg az immunrendszer a saját sejtjeinket?
- saját molekulák: saját molekulák
- fiatal sejtek: fiatal B-sejtek a csontvelőben
- saját csúszka: saját alakok száma
- kiesik: kiesik: # / # sejt (#)
- marad: marad: # sejt
- hibás gomb: Hibás szűrés
- jó gomb: Pontos szűrés
- autoimmun: átjutott: a saját szövetet támadja
- honnan 7 a: Wardemann és mtsai (#):
- honnan 7 b: a fiatal B-sejtek #-a sajátot is felismert,
- honnan 7 c: az érett, még naiv B-sejteknek csak #-a.
- modell 7: modell · egy saját alakhoz 8 kód illik elég jól

### Adatok
- Wardemann közleménye: 2003
- önreaktív fiatal B-sejtek: 55–75 %
- önreaktív érett naiv B-sejtek: 5–20 %
- saját alakok (alap): 7
<!-- forrás: H. Wardemann és mtsai: Predominant autoantibody production by early human B cell precursors. Science 301,
     1374–1377 (2003), doi:10.1126/science.1086907, absztrakt: a korai éretlen B-sejtek antitestjeinek 55–75 %-a
     önreaktív; a nagy részük két ellenőrzőponton kiesik. Az érett naiv B-sejtek 5–20 %-a (egészséges kontroll):
     S. Yurasov és mtsai, J Exp Med 201, 703–711 (2005). Lekérdezve: 2026-12-04.
     A csecsemőmirigyben az érő T-sejtek nagy része elpusztul, de főként azért, mert nem ismeri fel a saját
     MHC-molekulákat (pozitív szelekció); a sajátra túl erősen illeszkedők kiesése (negatív szelekció) ennél kisebb rész.
     A panel ezért csak annyit mond, hogy a sajátra illeszkedő sejtek „nagy része kiesik”.
     Modell: alapállapotban 7 saját alakkal a polc 60 sejtjéből 37 (62 %) esik ki – a Wardemann-tartományon belül
     (az L.checks() ellenőrzi). -->

## 8. Allergia: túlzott válasz ártalmatlanra
Az **allergia** nem gyenge immunrendszer jele, hanem ==túlzott válasz egy ártalmatlan anyagra==, például virágporra. Elsőre **IgE** típusú antitest készül, és a **hízósejtekre** ül. Legközelebb a pollen két IgE-t összekapcsol, a hízósejt **hisztamint** ürít: orrfolyás, tüsszentés, könnyezés.

> megjegyzés: Panasznál orvos segít. Nehézlégzésnél, ájulásnál: {segélyhívó szám}!

### Feliratok
- kérdés 8: Miért tüsszent valaki a virágportól?
- első gomb: 1. találkozás
- második gomb: 2. találkozás
- pollen: parlagfű-pollen
- hízósejt: hízósejt
- IgE: IgE a hízósejten
- érzékenyítés: 1. találkozás: IgE készül – még nincs tünet
- összekapcsol: a pollen két IgE-t összekapcsol
- hisztamin: hisztamin
- tünet 1: orrfolyás
- tünet 2: tüsszentés, viszketés
- tünet 3: könnyezés
- naptár cím: parlagfű-pollen, 2024: 100 szem/m³ fölött
- hónapok: júl.; aug.; szept.; okt.
- csúcs jel: országos csúcs: #
- tévhit 8: nem gyenge, hanem túlzott válasz
- 112 jel: súlyos reakciónál: #

### Adatok
- pollenszezon kezdete 2024: 2024. augusztus 13.
- pollenszezon vége 2024: 2024. szeptember 19.
- pollencsúcs 2024: 2024. augusztus 26.
- segélyhívó szám: 112
<!-- forrás (parlagfű): NNGYK Aerobiológiai Hálózat: A magyarországi Aerobiológiai Hálózat tájékoztatója 2024
     (nnk.gov.hu): az országos napi átlag először augusztus 13-án, utoljára szeptember 19-én haladta meg a 100 szem/m³-t;
     az országos csúcs augusztus 26-án volt (548 szem/m³). Keresőtalálat összefoglalója alapján (a PDF közvetlenül nem
     volt letölthető), lekérdezve: 2026-12-04 – a lektor ellenőrizze. A szezon évről évre néhány nappal eltér.
     forrás (mechanizmus): OpenStax Anatomy and Physiology 2e, 21.6 (azonnali túlérzékenység): az allergénspecifikus IgE
     a hízósejtek felszínéhez kötődik (érzékenyítés); az allergén az IgE-ket összekapcsolja, a hízósejt hisztamint és
     más anyagokat ürít (lekérdezve: 2026-12-04). A 112 az egységes európai segélyhívó szám (a 10-erek leckével azonos). -->

## 9. Összefoglalás
- Első vonal: **bőr**, **bőrflóra**, **gyulladás**, falósejtek – gyors, de nem emlékszik.
- A **B-sejtek** kötőhelyei előre, véletlen génkeverésből készülnek: ==az antigén csak kiválaszt==.
- A passzoló sejt **klónja** antitestet termel, a **memóriasejtek** miatt a második válasz gyorsabb.
- A sajátra illeszkedő sejtek kiesnek; az **allergia** túlzott válasz.

> megjegyzés: A hazai oltási rendet az NNGYK évente közli. Panasz esetén fordulj orvoshoz!

### Feliratok
- összegzés cím: Mit tanultunk?
- ö1 cím: Első vonal
- ö1: bőr, bőrflóra, gyulladás, falósejt
- ö2 cím: Véletlen sokféleség
- ö2: génszakaszok keverése: milliárdnyi alak
- ö3 cím: Kiválasztás
- ö3: a passzoló sejt klónja válaszol
- ö4 cím: Memória
- ö4: másodszor gyorsabb – az oltás is ezt használja
- ö5 cím: Ne túl sokat, ne magad ellen
- ö5: önmagunk tűrése; az allergia túlzott válasz
<!-- NNGYK: Nemzeti Népegészségügyi és Gyógyszerészeti Központ – az életkorhoz kötötten kötelező és az ajánlott
     védőoltások rendjét évente a Védőoltási Módszertani Levélben teszi közzé (a 2026. évi: 2026. 03. 30., nnk.gov.hu;
     lekérdezve: 2026-12-04). A jogi háttér: 18/1998. (VI. 3.) NM rendelet. -->

<!-- Vitatott / bizonytalan pontok:
- Az antitest-sokféleség becslése forrásonként nagyságrendekkel eltér (10^9 jelen lévő klonotípus – 10^12 lehetséges –
  10^16–10^18 elméleti szekvencia). A lecke tartományt és „becslés” bélyeget mutat.
- Az első és második válasz napjai antigéntől, kórokozótól és oltóanyagtól függenek; a görbe vázlat.
- A T-sejtek (segítő T-sejtek) szerepe a B-sejt-aktiválásban és a T-sejtes immunitás kimarad: a lecke a B-sejtekre
  és az antitestre szűkít. A „szerzett immunitás” T-sejtes ágát a lektor kérheti egy mondatban.
- A V(D)J szó a tervnek megfelelően nem szerepel („génszakaszok keverése”); a V, D, J betű csak a szakaszok neveként.
- Az autoimmun és az allergia-mondat lektori jóváhagyást igényel (a tervben kötelező lektor).
- A láz: a lecke csak azt mondja, hogy a gyulladás védekezés; kezelési tanácsot nem ad.
-->

<!-- Modell-egyszerűsítések és források:
- 1. lépés: logaritmikus skála 1-től 10^13-ig; a tartomány a fenti forrásokból (becslés). A sokféle Y-rajz díszítés.
- 2. lépés: a bőr metszete vázlat, a kórokozók és a falósejtek mérete nem méretarányos; a kórokozó-számláló a rajzon
  látható, még be nem kebelezett kórokozókat számolja (az L.checks() összeveti).
- 3., 5. és 7. lépés: alak-kód modell (BioProt, 01-enzim): a kötőhely hat pontja dudor vagy mélyedés (64 alak);
  az illeszkedés a pontok súlyozott egyezése (közép 2, mellette 1,5, szél 1). Egy alakhoz 8 kód illik legalább 75 %-ban.
  A polc 60 B-sejtje seedből sorsolt kód; a valóságban milliárdnyi különböző sejt van, szinte minden antigénhez akad pár.
- 4. lépés: a szorzás a működő génszakaszok számából; a rajzon a kötőhely alakja a kombinációból (hash) jön – csak
  szemlélteti, hogy más kombináció más alakot ad. A nehéz- és a könnyűlánc együtt adja a kötőhelyet.
- 6. lépés: zárt képletű vázlatgörbék (késés, felfutás, lassú csökkenés), relatív log-skála. A kórokozó-görbe a modellben
  exponenciálisan nő, és az ellenanyag-szinttel arányosan pusztul (rögzített 0,05 napos lépés, előre számolva).
- 8. lépés: a hízósejt, az IgE és a pollen rajza vázlat; a naptár a 2024-es országos adatokból.
- Levezetett számok (2026-12-04, az L.checks() újraszámolja): 6348; 330; 2 094 840; 151; 1 − 1/15 = 93,3 %.
- Nincs a leckében szekvencia, egyenlet, gyógyszer-, oltóanyag- vagy márkanév.
-->

<!-- Szakmai ellenőrzés: immunológus vagy háziorvos, dátum: –, ajánlás verziója: – (még nincs lektorálva: az allergia
     mechanizmusa és a teendő-mondat (orvos, 112), az autoimmun mondat, a gyulladás/láz megfogalmazása, a védőoltás
     „főpróba” mondata, a válaszgörbe napjai, az antitest-sokféleség tartománya, a csecsemőmirigy-mondat) -->
