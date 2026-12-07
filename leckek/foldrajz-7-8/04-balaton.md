# Hogyan lehet a Balaton egyik végén egy méterrel magasabb a víz, mint a másikon?
tantárgy: Földrajz · évfolyam: 7–8. · témakör: 3. Magyarország földrajza

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/foldrajz-7-8/04-balaton.md
  A számok az animációt is vezérlik: a két vízmérce a Kyrill idején, a hosszmetszet (hossz, átlagmélység,
  a Tihanyi-kút), a szél-modell (a 2007-es esethez igazítva), a vízlengés (lengésidő), a vízmérleg oszlopai, a
  szabályozás határai és a vízszint-modell (csúszkák, szélső értékek) mind innen jönnek. A domborzat valódi
  (ETOPO-rács), a tó körvonala a Natural Earth-ből jön, a meder alakja vázlatos (lásd a végén).
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: nézzük meg
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- modell bélyeg: modell
- vázlatos bélyeg: vázlatos
- kitalált bélyeg: kitalált paraméter
- torzítás: függőleges torzítás #×
- méretarányos: méretarányos
- km: # km
- Keszthely: Keszthely
- Balatonfűzfő: Balatonfűzfő
- mélység m: mélység (m)

### Adatok
<!-- forrás (az alábbiakra): Varga György – Kravinszkaja Gabriella – Jakus Ádám (OVF, KDTVIZIG): Gondolatok a Balaton vízháztartásáról és vízszint-szabályozásáról az éghajlatváltozás tükrében. Meteorológiai Tudományos Napok, Budapest, 2018. november 22–23. (előadás), „A Balaton és vízgyűjtője geometriai jellemzői (75 cm-es vízállás mellett)”: hosszúság 76,5 km, átlagos szélesség 7,5 km, átlagos mélység 3,36 m (és: összes tófelület 588,5 km², térfogat 1,978 km³, vízgyűjtő 5775 km²), https://www.met.hu/doc/rendezvenyek/metnapok-2018/14-VargaGy.pdf, lekérdezve: 2026-12-07. Tényszám forrásmegjelöléssel. A vizeink.hu tervezési adatlapja másképp kerekít (77 km, átlag 7,8 km széles, 3–4 m mély, 594 km², 1,98 km³ – ezt a területet használja a tt 5–6/16); a lecke csak az OVF-előadás számait használja, a területet nem írja ki. -->
- Balaton hossza: 76,5 km
- Balaton átlagos szélessége: 7,5 km
- Balaton átlagos mélysége: 3,36 m

## 1. Tippelj: mekkora a különbség?
Egy viharban mekkora lehet a vízszint különbsége a Balaton két vége között? Tippelj!

==2007 januárjában, a Kyrill viharciklon idején Balatonfűzfőn {Kyrill Balatonfűzfő}, Keszthelyen csak {Kyrill Keszthely} volt a vízállás: {Kyrill szintkülönbség} a különbség!== Ugyanazon a tavon, ugyanabban az órában.

> megjegyzés: A „cm” itt nem mélység: a siófoki vízmérce nullpontjától mért magasság.

### Feliratok
- tipp1 kérdés: Viharban mekkora lehet a szintkülönbség a tó két vége között?
- tipp1 2: 2 cm
- tipp1 20: 20 cm
- tipp1 100: 1 m
- Balaton: Balaton
- Siófok: Siófok
- Tihanyi-félsziget: Tihanyi-félsziget
- Balaton-felvidék: Balaton-felvidék
- Kis-Balaton: Kis-Balaton
- Zala: Zala
- Sió: Sió
- magasság cím: tengerszint feletti magasság
- magasság egység: # m
- vízmérce cím: Vízállás a tó két végén
- nyugalom: szélcsendben
- Kyrill felirat: Kyrill, 2007. január 18–19.
- különbség: különbség: #
- szél DNy: délnyugati szél
- honnan típus: Honnan tudjuk?
- honnan cím: Vízmérce
- honnan mivel: Mivel?
- honnan mivel v: automata vízszintmérővel a parton
- honnan hol: Hol?
- honnan hol v: Keszthely, Balatonfűzfő és más partok
- honnan mihez: Mihez képest?
- honnan mihez v: a siófoki vízmérce nullpontjához
- forrás 1: Forrás: Kravinszkaja G. (2007), Légkör 52(2) · domborzat: NOAA ETOPO 2022 · tó, folyók: Natural Earth

### Adatok
<!-- forrás (az alábbiakra): Kravinszkaja Gabriella (Balatoni Vízügyi Kirendeltség): A Kyrill viharciklon hatása és lecsengése a Balatonon. Légkör 52 (2007) 2. szám, 9–11. o., https://epa.hu/03900/03956/00007/pdf/EPA03956_legkor_2007_2.pdf, lekérdezve: 2026-12-07: 2007. január 18-án a légnyomás csökkenése és a délnyugati szél hatására Keszthely térségéből a „100 cm körüli” vízfelszín kimozdult, és „mérhetően 50 cm-t csökkent (47 cm-ig)”; „a folyamatos DNy-i szél a vizet a Fűzfői öbölbe sodorta, ahol a vízszint elérte a 148 cm-t. A mérhető vízszintkülönbség 101 cm volt” (19-én éjjel 2 és 5 óra között); a méteres különbség kb. 20 óra alatt alakult ki; a széllökések „20 m/s közeli, és feletti” értékek voltak. A keszthelyi érzékelő 47 cm alatt nem mér, így ott a víz lehetett még alacsonyabb is. A 101 cm-t a BLKI (G.-Tóth L., 2011, lásd a 4. lépést) is közli. Tényszám forrásmegjelöléssel (KDTVIZIG/OVF-mérés). -->
- Kyrill előtti vízállás: kb. 100 cm
- Kyrill Balatonfűzfő: 148 cm
- Kyrill Keszthely: 47 cm
- Kyrill szintkülönbség: 101 cm
- siófoki nullpont: 103,41 m
<!-- forrás: G.-Tóth László (MTA BLKI): Tudomány – áltudomány – tudományos tévedés? Áltudomány 2010/07, https://www.blki.hun-ren.hu/sites/default/files/Altudomany_2010_07.pdf, lekérdezve: 2026-12-07: a hivatalos vízmérce 1863 óta Siófokon van, „0” pontja 1960-tól a Balti-tenger (Kronstadt) középszintje felett 103,41 m. -->

## 2. Egy hatalmas, de lapos tál
A Balaton {Balaton hossza} hosszú, átlagosan {Balaton átlagos szélessége} széles, de csak {Balaton átlagos mélysége} mély. A legmélyebb pontja, a Tihanyi-kút is csak {Tihanyi-kút mélysége}. ==Ha egy 1 m hosszú tálca lenne, a vize {tálca vízmélysége} mély volna – nagyjából egy hajszál vastagsága.== A metszeten a mélységet több mint ezerszeresére nagyítjuk.

### Feliratok
- metszet 2 cím: Hosszmetszet Keszthelytől Balatonfűzfőig
- Tihanyi-kút: Tihanyi-kút
- vízfelszín: vízfelszín
- tómeder: tómeder
- hajszálvékony: Ez a Balaton, méretarányosan
- tálca: Ha a tó 1 m hosszú tálca lenne:
- tálca víz: a víz # mély volna
- tévhit 2: „A Balaton mély tó.”
- adat hossz: hossz: #
- adat szélesség: átlagos szélesség: #
- adat mélység: átlagos mélység: #
- adat kút: legmélyebb pont: #
- gomb méretarányos: Méretarányos nézet
- gomb torzított: Torzított nézet
- forrás 2: Forrás: Varga Gy. és mtsai (2018), OVF · Tihanyi-kút: MTA BLKI (2011) · a meder alakja vázlatos

### Adatok
- Tihanyi-kút mélysége: kb. 11–13 m
<!-- forrás: G.-Tóth László (MTA BLKI, 2011): A Balaton a Föld legnagyobb ingája (Áltudomány 2011/09), https://www.blki.hun-ren.hu/sites/default/files/Altudomany_2011_09.pdf, lekérdezve: 2026-12-07: a lengések „sebes áramlása kotorta ki 11 m mélyre a medret a szűk tihanyi szorosban”. Más források 12–13 m-t írnak (terv 04, részben ellenőrizve), ezért a lecke tartományt ír; a metszet a tartomány közepével (12 m) rajzol. -->
- tálca vízmélysége: 0,044 mm
<!-- forrás: levezetett szám: 3,36 m / 76,5 km = 1 : 22 800, így 1 m-es tálcán 1000 mm / 22 800 ≈ 0,044 mm; a lecke a hosszból és az átlagmélységből számolja és ellenőrzi (L.checks). Egy emberi hajszál kb. 0,02–0,1 mm vastag. -->

## 3. A szél tolja a vizet
A szél súrlódik a víz felszínén, és magával húzza a felső vízréteget. A sekély tóban nincs hová kitérnie: ==a túlsó végen feltorlódik, a szél felőli végen lesüllyed.== A vízfelszín megbillen. Kétszer erősebb szél kb. négyszer nagyobb billenést okoz. Próbáld ki a szélirányt is!

> megjegyzés: A modell a 2007-es viharhoz van igazítva.

### Feliratok
- csúszka szél: Széllökések
- szél kiírás: # km/h
- gomb DNy: délnyugati szél
- gomb ÉNy: északnyugati szél
- gomb ÉK: északkeleti szél
- szél felirat: szél: #
- szélcsend: szélcsend
- metszet 3 cím: A vízfelszín a hosszmetszeten
- billenés: különbség: #
- tévhit 3: „A víz felszíne mindig vízszintes.”
- tengely: a tó hossztengelye
- keresztben: ez a szél inkább keresztben fúj
- forrás 3: Modell: a feltorlódás a széllökés négyzetével arányos, a 2007-es esethez igazítva (Kravinszkaja, 2007)

### Adatok
- Kyrill széllökései: kb. 72 km/h
<!-- forrás: Kravinszkaja (2007), lásd az 1. lépést: a széllökések az éjszakai órákban „20 m/s közeli, és feletti” értékek voltak; 20 m/s = 72 km/h. Modellparaméter: a 101 cm-es különbséghez tartozó széllökés. A szélirány a forrás szerint délnyugati. -->
- szél modell max: 80 km/h (modell)
<!-- forrás: a csúszka felső határa (modell). A modell: különbség = 101 cm · (széllökés / 72 km/h)² · cos(a szél és a tó hossztengelye közti szög) / cos(a délnyugati szél szöge). A 80 km/h-nál kapott kb. 125 cm már a mért esetek fölötti, modellbeli érték. -->

## 4. A tó, mint egy óriási kád
Ha a szél eláll, a feltorlódott víz visszafolyik, de túllendül, mint a hinta. ==A víz ide-oda leng: egy teljes lengés kb. {lengésidő}.== Közben lassan lecsillapodik. Ez nem „eresztés”: a víz nem fogy, csak egyik végéből a másikba áramlik.

> megjegyzés: Vannak kisebb lengések is: Kenese és Tihany között egy lengés 1 óra 57 perc.

### Feliratok
- gomb elengedés: Elengedés
- csúszka idő: Idő az elengedés óta
- idő kiírás: # óra
- metszet 4 cím: Egy állóhullám a tó hosszában
- szél tart: a szél még tartja a vizet
- elengedve: # órával a szél elállta után
- grafikon 4 cím: Vízállás a két végen (cm)
- óra tengely: óra
- egy lengés: egy lengés: #
- forrás 4: Lengésidő: MTA BLKI (G.-Tóth L., 2011) · modell: egyetlen csillapodó állóhullám

### Adatok
- lengésidő: 12 óra
<!-- forrás: G.-Tóth László (MTA BLKI, 2011), lásd a 2. lépést: „a tó tengelyében létrejövő egycsomós hosszirányú ingás periódusideje 12 óra. A kilengés nagysága pedig egy méter is lehet.” Ugyanitt: Keszthely és a Tihanyi-félsziget között kétcsomós lengés 2 óra 23 perc, Balatonkenese és Tihany között egycsomós 1 óra 57 perc, kétcsomós 1 óra, a Keszthelyi-öbölben keresztirányú 43 perc; lekérdezve: 2026-12-07. -->
<!-- kitalált példa -->
- lecsengési idő: 12 óra (modell)
<!-- forrás: kitalált, kerek modellparaméter: ennyi idő alatt csökken a lengés nagysága kb. harmadára (e-ad részére). Kravinszkaja (2007) szerint a Kyrill utáni lengések kb. másfél nap alatt csengtek le (a vihar 36 óránál tovább hatott) – ezzel nagyjából egyezik. -->

## 5. Honnan jön a víz, és hová lesz?
Melyik viszi el a legtöbb vizet a Balatonból? Tippelj!

A tóba eső hullik, és patakok ömlenek bele: a befolyó víz {Zala aránya}-át a Zala hozza. ==A legtöbb vizet a párolgás viszi el: évente {párolgás}, majdnem egy méternyi vízréteget.== A Sión ennél kevesebb távozik.

> megjegyzés: Egy forró nyári napon 0,5–1 cm is elpárolog.

### Feliratok
- tipp5 kérdés: Melyik viszi el a legtöbb vizet a Balatonból?
- tipp5 Sió: a Sió
- tipp5 párolgás: a párolgás
- tipp5 szivárgás: a szivárgás
- tó tartály: a Balaton
- eső be: eső a tóra
- befolyók be: befolyók
- párolgás ki: párolgás
- Sió ki: Sió-csatorna
- vízhasználat ki: vízkivétel
- ebből Zala: ebből a Zala: #
- mérleg cím: Egy átlagos év (1921–2017)
- bevétel: bevétel
- kiadás: kiadás
- többlet: többlet: #
- hiány: hiány: #
- tómm: mm: vízréteg a tó felszínén
- tévhit 5: „A víz a Sión át fogy el.”
- forrás 5: Forrás: Varga Gy. és mtsai (2018), OVF: vízmérleg 1921–2017 · Zala: vizeink.hu (ÁKK)

### Adatok
<!-- forrás (az alábbiakra): Varga Gy. és mtsai (2018), lásd a Közös szakaszt: „Vízháztartási tényező … 1921–2017 átlag (tómm/év)”: csapadék 617, hozzáfolyás 851, párolgás 896, természetes vízkészlet-változás +572, vízeresztés (a Sión) 553, vízelhasználás 28 tómm/év. (A tómm a tó felszínére vetített vízréteg mm-ben.) Lekérdezve: 2026-12-07. Tényszámok forrásmegjelöléssel, adatsor nem. -->
- csapadék a tóra: 617 mm
- befolyók: 851 mm
- párolgás: 896 mm
- Sió vízeresztés: 553 mm
- vízhasználat: 28 mm
- Zala aránya: 45 %
<!-- forrás: Vízgyűjtő-gazdálkodási terv, Balaton tervezési egység általános földrajzi és árvízhidrológiai jellemzése (ÁKK), vizeink.hu, https://vizeink.hu/wp-content/uploads/2021/05/akk/1/Balaton_tervezesi_egyseg_altalanos_foldrajzi_es_arvizhidrologiai_jellemzese.pdf, lekérdezve: 2026-12-07: a Zala „a tó vízutánpótlásának 45%-át szállítja”. A lecke a befolyók 45 %-aként számolja (851 mm · 0,45 ≈ 383 mm). -->
<!-- forrás: a megjegyzés (0,5–1 cm egy meleg nyári napon): G.-Tóth L. (MTA BLKI, 2010), Áltudomány 2010/07 (lásd az 1. lépést). -->

## 6. Ki szabályozza a vízszintet?
Siófoknál a Sió-zsilip engedi a tó vizét a Sió-csatornán át a Dunába. A vízügy egy sávban tartja a vízállást: ma nyáron legfeljebb {nyári felső határ}. ==Csak kiengedni lehet, feltölteni nincs miből.== 2000 és 2003 között a zsilip három és fél évig zárva volt – a tó mégis kb. 1 m-t apadt.

### Feliratok
- csúszka vízállás: Vízállás
- vízállás kiírás: # cm
- zsilip: Sió-zsilip
- Duna: Duna
- Sió-csatorna: Sió-csatorna
- vízmérce: siófoki vízmérce
- nullpont: 0 cm = # a Balti-tenger szintje fölött
- sáv 1995: 1995–2016: #
- nyári határ: ma nyáron legfeljebb #
- zsilip nyitva: A zsilip nyitva: a többlet a Dunába megy
- zsilip zárva: A zsilip zárva
- feltöltés: feltöltés a Dunából: nincs
- tévhit 6: „Ha kell, feltöltik.”
- forrás 6: Forrás: MTA BLKI (2010) · Varga Gy. és mtsai (2018), OVF · a csatorna és a zsilip vázlatos

### Adatok
- szabályozási sáv 1995-től: 70–110 cm
<!-- forrás: G.-Tóth L. (MTA BLKI, 2010), Áltudomány 2010/07 (lásd az 1. lépést): a szabályozás határai „1977–1995 között +70 és +100 cm, 1995-től pedig +70 és +110 cm”; ugyanitt: 2000 és 2003 között „a Sió-zsilip három és fél éven át le volt zárva”, és „egy métert apadt a Balaton tükre”. A zsilipet 1863-ban adták át (a lecke nem írja ki). -->
- nyári felső határ: 120 cm
<!-- forrás: Varga Gy. és mtsai (2018), lásd a Közös szakaszt: a módosított üzemelési engedély szerint „november és február között 110 cm, március–április hónapokban 115 cm, május és október között 120 cm átlagvízállás tartható, a minimum szint eltörlésre került”; a próbaüzem 2016. február 18. – 2018. augusztus 9. között zajlott. Az engedély 2019 februárja óta érvényes (infostart.hu, 2020-04-10), a 120 cm-es napi átlagos maximumra a Veszprém Vármegyei Kormányhivatal 2025-ös határozata is hivatkozik. Lekérdezve: 2026-12-07. -->
- felső határ havonta: 110; 110; 115; 115; 120; 120; 120; 120; 120; 120; 110; 110 cm
<!-- forrás: Varga Gy. és mtsai (2018), lásd a nyári felső határt: november–február 110 cm, március–április 115 cm, május–október 120 cm (a módosított üzemelési engedély szerint tartható átlagvízállás), lekérdezve: 2026-12-07. -->

## 7. Száraz évek
Egy év a modellben. Ha a párolgás többet visz el, mint amennyi eső és befolyó jön, ==a vízszint süllyed, és a zsilip ezen nem segít.== A legkisebb mért vízállás {2003-as minimum} volt ({2003-as minimum napja}). Húzd a csúszkákat!

### Feliratok
- csúszka eső: Eső a tóra (mm/év)
- csúszka befolyók: Befolyók (mm/év)
- csúszka párolgás: Párolgás (mm/év)
- évi kiírás: # mm
- gomb átlagos: Átlagos év
- gomb száraz: Legszárazabb
- gomb nedves: Legcsapadékosabb
- grafikon 7 cím: Vízállás egy év alatt (cm, siófoki vízmérce)
- hónapok: J; F; M; Á; M; J; J; A; Sz; O; N; D
- vonal felső határ: felső határ
- minimum 2003: 2003: #
- kezdő: január 1.: #
- év vége: év végén: #
- Sión ki: a Sión kiengedve: #
- mérleg évre: eső + befolyók − párolgás
- mérleg évre 2: − vízkivétel = #
- következmény cím: Ha 70 cm alá apad:
- következmény 1: a strandokon messzebb a víz
- következmény 2: a kikötőkben kevés a víz a hajóknak
- következmény 3: a nádas szárazra kerül
- következmény 4: melegebb víz, romolhat a minősége
- szélsők: a mért szélső értékek együtt – ilyen év még nem volt
- forrás 7: Modell: Varga Gy. és mtsai (2018) vízmérlege · minimum: OVF (2025) · a hónapok egyformák (egyszerűsítés)

### Adatok
<!-- forrás (az alábbiakra): Varga Gy. és mtsai (2018), lásd a Közös szakaszt: az 1921–2017-es évek legkisebb és legnagyobb értéke (tómm/év): csapadék 309–929, hozzáfolyás 236–1974, párolgás 723–1073. A három szélső érték nem ugyanabban az évben fordult elő; a „Legszárazabb” és a „Legcsapadékosabb” gomb együtt mutatja őket. -->
- csapadék szélső értékei: 309–929 mm
- befolyók szélső értékei: 236–1974 mm
- párolgás szélső értékei: 723–1073 mm
- 2003-as minimum: 23 cm
- 2003-as minimum napja: 2003. október 4.
<!-- forrás: Országos Vízügyi Főigazgatóság közleménye (2025. október), idézi: telex.hu, 2025-10-06 („Vízügy: Pánikra nincsen ok, a Balaton egy sekély tó”) és economx.hu, 2025-10-06: a legalacsonyabb érték, 23 cm, 2003. október 4-én volt; lekérdezve: 2026-12-07. Más sajtóforrás 2003. szeptember 1-jét írja – az OVF dátumát használjuk. Tényszám forrásmegjelöléssel. -->
<!-- kitalált példa -->
- kezdő vízállás: 100 cm (modell)
<!-- forrás: kitalált, kerek modellparaméter: a vízállás január 1-jén. -->

## 8. Nyár és tél a Balatonon
A sekély víz gyorsan felmelegszik: nyáron akár {legmelegebb víz} is lehet. Télen gyorsan lehűl, és jellemzően befagy. ==De nem minden télen: volt jégmentes tél is.== A tó a vidék legfontosabb **erőforrása**: amit a természet ad, és az ember használ. A turisták többsége nyáron jön – a fenntartható fejlesztés ezen változtatna.

### Feliratok
- gomb nyár: Nyár
- gomb tél: Tél
- vízoszlop cím: Egy vízoszlop a tó közepén
- jég felirat: jég: #
- víz meleg: a víz akár #
- méretarány oszlop: méretarányos: 3,36 m víz, rajta a jég
- tény meleg: legmelegebb víz: # (#)
- tény jég: a jég jellemzően # vastag
- tény leghosszabb: leghosszabb jégborítás: # (#)
- tény jégmentes: jégmentes tél volt pl.: #
- leghosszabb jégborítás tele: 1962/63
- jégmentes telek: 1950/51 · 1989/90 · 2006/07
- tévhit 8: „Minden télen befagy.”
- turizmus cím: Fenntartható idegenforgalom
- turizmus 1: elő- és utószezon: tavasszal és ősszel is
- turizmus 2: tiszta víz: szennyvíz nem jut a tóba
- turizmus 3: a nádas védelme: szűri a vizet, élőhely
- forrás 8: Forrás: vizeink.hu, Balaton tervezési egység (ÁKK) · a vízoszlop rajza vázlatos

### Adatok
<!-- forrás (az alábbiakra): Vízgyűjtő-gazdálkodási terv, Balaton tervezési egység (ÁKK), vizeink.hu (lásd az 5. lépést), lekérdezve: 2026-12-07: „az eddig mért legmagasabb hőmérséklete 31°C (2006. július 28-án) volt. A tó vize télen jellemzően befagy, ilyenkor a jégréteg vastagsága eléri a 20–30 cm-t. A balatoni jégpáncél leghosszabb ideig 110 napig tartott (1962/63), de előfordultak jégnélküli telek is (1950/51, 1989/90, 2006/07).” Tényszámok forrásmegjelöléssel. A felsorolás nem teljes (a lecke „pl.”-t ír): a befagyás gyakoriságát a lecke nem közli. -->
- legmelegebb víz: 31 °C
- legmelegebb víz napja: 2006. július 28.
- jég vastagsága: 20–30 cm
- leghosszabb jégborítás: 110 nap

## 9. Összefoglalás: a lánc
Rakd sorba a kártyákat: hogyan lesz a szélből méteres szintkülönbség? ==Sekély, hosszú tó és erős szél a hossza mentén: nagy kilengés.== A vízállást hosszabb távon a mérleg dönti el: eső + befolyók − párolgás − Sió.

Hol van még ilyen? A Fertő még sekélyebb.

### Feliratok
- hely 1: 1.
- hely 2: 2.
- hely 3: 3.
- hely 4: 4.
- hely 5: 5.
- k sekély: sekély, hosszú tó
- k szél: erős szél a tó hosszában
- k torlódik: túlsó végen feltorlódik
- k eláll: eláll a szél, visszalendül
- k leng: ide-oda leng, lecseng
- gomb megoldás: Megoldás
- gomb újra: Újra
- hol cím: Hol van még ilyen?
- hol 1: A Fertő még sekélyebb: átlagosan # mély.
- hol 2: Egy 2020-as viharban a két vége között # volt a különbség.
- mérleg képlet: eső + befolyók − párolgás − Sió − vízkivétel = a vízállás változása
- forrás 9: Fertő: Osztrák Mezőgazdasági, Erdészeti, Regionális és Vízügyi Minisztérium (BMLUK), hidrográfia

### Adatok
<!-- forrás (az alábbiakra): Bundesministerium für Land- und Forstwirtschaft, Klima- und Umweltschutz, Regionen und Wasserwirtschaft (BMLUK), Hydrographie – Chronik besonderer Ereignisse: „Ebbe und Flut am Neusiedler See”, https://www.bmluk.gv.at/themen/wasser/wasser-oesterreich/hydrographie/chronik-besonderer-ereignisse/wasserverlagerung-neusiedler-see.html, lekérdezve: 2026-12-07: a Fertő (Neusiedler See) „durchschnittliche Tiefe von nur einem Meter”; 2020. február 5-én délután a Petra vihar északnyugati szele után Apetlonnál (déli part) 115,92 m, Neusiedlnél (északi part) 114,76 m (Adria felett) volt a vízszint, „um 1,16 m weniger”. Tényszám forrásmegjelöléssel. -->
- Fertő átlagos mélysége: kb. 1 m
- Fertő szintkülönbsége: 116 cm

<!--
  Vitatott / bizonytalan pontok:
  - A Tihanyi-kút mélysége: a BLKI (2011) 11 m-t ír, más források 12–13 m-t; a lecke „kb. 11–13 m”-t ír, a metszet
    12 m-rel rajzol.
  - A 101 cm-es különbség okát a BLKI (2011) a Kyrill „légnyomástorlódásának” tulajdonítja, Kravinszkaja (2007) a
    légnyomás csökkenésének és a délnyugati szélnek együtt. A lecke a szelet mutatja (a 3. lépés modellje csak a
    szelet számolja); a légnyomás hatását nem bontja külön.
  - A 2003-as minimum dátuma: az OVF 2025-ös közleménye október 4-ét, egy 2023-as sajtócikk szeptember 1-jét írja.
  - A lengésidő (12 óra) a BLKI ismeretterjesztő összefoglalójából van; egy ELTE-s diákprojekt 11–12,5 órát említ.
  - A jégmentes telek felsorolása a vizeink.hu adatlapjáról (2021) van, és nem teljes: azóta is lehettek enyhe,
    részben jégmentes telek. A lecke ezért „pl.”-t ír, és a befagyás gyakoriságát nem közli.
  - Eltérés a tervtől: (1) a terv „erős északnyugati szelet” írt a kulcsvizuálhoz – a 2007-es esetben délnyugati
    szél fújt (Kravinszkaja 2007), ez fúj a tó hossztengelye mentén; az északnyugati szél inkább keresztben fúj.
    (2) A Balaton-120 próbaüzem a terv szerint 2016-01-01 – 2018-06-30 volt; az OVF-előadás szerint 2016. február 18.
    – 2018. augusztus 9. (a 2016-01-01 – 2018-06-30 az értékelt időszak). (3) A „2025-ös vízjogi engedély” helyett:
    az engedély 2019 februárja óta érvényes, a 2025-ös kormányhivatali határozat erre a 120 cm-es maximumra
    hivatkozik. (4) A „+70 cm” alsó határt a módosított engedély eltörölte (Varga 2018) – a lecke ezért csak a felső
    határt mondja ki a mai szabályozásra.

  Modell-egyszerűsítések és források:
  - Térkép: domborzat NOAA ETOPO 2022 (közkincs), shared/foldrajz/domborzat-karpat.js, 1′-es hu-rács (FoldRelief);
    a tó körvonala, a Zala és a Sió Natural Earth 1:10m (közkincs), shared/tort/map-karpat.js (0,003°-os
    egyszerűsítéssel). A települések helye kézi (néhány km pontosságú).
  - Hosszmetszet (2–4. lépés): a tengely kézzel húzott vonal Keszthelytől a Tihanyi-szoroson át Balatonfűzfőig, a
    hosszát a lecke 76,5 km-re igazítja. A meder alakja VÁZLATOS: kelet felé enyhén mélyülő tál, a partoknál 1,5 km-es
    rézsűvel, a Tihanyi-szorosban egy kb. 2 km széles, 12 m mély gödörrel; a lecke úgy méretezi, hogy a metszet
    átlagos mélysége 3,36 m legyen (L.checks). Függőleges torzítás: a bélyeg kiírja (kb. 1300×).
  - Szél-modell (3. lépés): a két vég közti különbség = 101 cm · (v / 72 km/h)² · cos α / cos α₀, ahol α a szél
    iránya és a tó hossztengelye (Keszthely → Balatonkenese, kb. 65°-os irányszög) közti szög, α₀ a délnyugati
    szélé. A felszín alakja egyetlen koszinuszhullám (a két vég ±fele a különbségnek, a közepén nem változik); a
    nyugalmi szint a 2007-es két mért érték közepe, (47 + 148) / 2 = 97,5 cm, így a 2007-es széllel a vízmércék
    pontosan 47 és 148 cm-t mutatnak (a 4. lépés lengése is innen indul). A 3–4. lépés metszete csak a felső 4,5 m-t
    mutatja (a Tihanyi-kút lelóg), hogy a billenés látsszon; a torzítást a bélyeg kiírja. Csak
    a hossztengely menti szélösszetevő számít; a valóságban a parti öblök, a keresztirányú lengés és a légnyomás is
    hat. A feltorlódás a valóságban órák alatt alakul ki (2007-ben kb. 20 óra) – a leckében néhány mp alatt.
  - Vízlengés (4. lépés): egyetlen csillapodó állóhullám, η(x, t) = −A · cos(π x / 76,5 km) · cos(2π t / 12 h) ·
    e^(−t / 12 h), A = 101 cm / 2. Hullámegyenlet és Merian-képlet nincs (a valódi tó alakja miatt rossz periódust
    adna). A lecsengési idő kitalált (lásd fent).
  - Vízmérleg (5. lépés): az 1921–2017-es átlagok; a bevétel (1468 mm) és a kiadás (1477 mm) különbsége 9 mm
    (hosszú távon a tó szintje alig változott). A befolyókból a Zala 45 %-a levezetett (383 mm).
  - Vízszint-modell (7. lépés, FoldBudget): egy készlet (vízállás cm-ben), havi lépés 0,01 hónap, explicit Euler.
    Az éves eső, befolyás, párolgás és vízkivétel (28 mm) egyenletesen oszlik el a hónapokra (valójában a párolgás
    nyáron, a befolyás tavasszal nagyobb). A Sió-zsilip a havi felső határ fölötti vizet engedi le (havonta a
    többlet ötszörösével, kitalált ütem; a zsilip 80 m³/s-os kapacitása a csúszkák tartományában nem korlátoz). Mm →
    cm: a tó felszínére vetített vízréteg (1 tómm = 0,1 cm a vízmércén). Minden futás mérlegét a lecke ellenőrzi
    (FoldBudget.check, relatív hiba < 1e-9).
  - Levezetett számok (2026-12-07, a lecke futás közben számolja, L.checks): 148 − 47 = 101 cm; 3,36 m / 76,5 km ≈
    1 : 22 800 → 0,044 mm; átlagos évben 617 + 851 − 896 − 28 = +544 mm; a legszárazabb értékekkel
    309 + 236 − 1073 − 28 = −556 mm (100 cm-ről kb. 44 cm-re).
  - Vízoszlop (8. lépés): 3,36 m víz és 25 cm jég méretarányosan; a nyári és a téli kép vázlatos.
-->
