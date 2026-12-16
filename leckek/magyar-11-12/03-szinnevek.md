# Hány színt lát, aki magyarul beszél?
tantárgy: Magyar nyelv és irodalom · évfolyam: 11–12. · témakör: 3. Általános nyelvi ismeretek – a nyelv és a gondolkodás, nyelvtípusok

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/magyar-11-12/03-szinnevek.md

  IRODALMI SZÖVEG NINCS a leckében. A szakirodalomból csak tényt veszünk át, idézetet nem.

  A SZÍNTÁBLA (330 lapka) a World Color Survey (WCS) táblája: 40 színezet (oszlop) × 8 világosság (sor) és egy
  10 lapkás szürkeoszlop. A lapkák színe a WCS-archívum CIELAB-értékeiből számolt képernyőszín (a kód tartalmazza):
  csak közelítés, a kivetítő tovább torzítja. Forrás: WCS Data Archives (Cook – Kay – Regier),
  https://linguistics.berkeley.edu/wcs/data.html, cnum-vhcm-lab-new.txt – letöltve: 2026-12-16.

  A MAGYAR ÉS AZ ANGOL SZÍNTÉRKÉP (3., 5., 9. lépés) VALÓDI ADAT: Berlin és Kay (1969) egy-egy adatközlőjének
  megnevezései a 330 lapkán (WCS-archívum, BK-term.txt, a 8. nyelv: Hungarian, a 6.: English (American)); a fókuszok:
  BK-foci.txt. A kód ezeket betűkódként tartalmazza. Az adatközlő a „fehér”-et „fejér” alakban adta meg (az archívum
  átírása: fejer) – a lecke a mai „fehér” alakot írja.

  MODELL (bélyeggel jelölve): a 4. lépés fokozatai (a magyar adatközlő fókuszaihoz legközelebbi lapkák szerint
  felosztva), az orosz két kék határa és a dani két kategória (9. lépés). Ezek szemléltetők, nem mérési adatok.

  A KÁRTYÁK (5. lépés): a „… példák” sorokban a szavakat „·” választja el; a lecke ezekből rakja ki a kártyákat, és
  a sor neve dönti el, melyik oszlop a helyes. A 8. lépés kártyái ugyanígy.

  Feliratban a # jel helyére a lecke számot vagy szöveget ír.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: Válasz
- magyarázat felirat: Magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- modell bélyeg: modell
- egyszerűsített bélyeg: egyszerűsítve
- sematikus bélyeg: sematikus
- tévhit bélyeg: tévhit
- vitatott bélyeg: vitatott
- adat bélyeg: valódi adat · 1 adatközlő · 1969
- vetítés figyelmeztetés: A vetített szín csak közelítés – a feliratok számítanak.
- adathiba felirat: Ellenőrizd a .md-t: #
- tábla felirat: # színlapka · World Color Survey
- szín fehér: fehér
- szín fekete: fekete
- szín szürke: szürke
- szín piros: piros
- szín vörös: vörös
- szín rózsaszín: rózsaszín
- szín narancs: narancssárga
- szín sárga: sárga
- szín zöld: zöld
- szín kék: kék
- szín lila: lila
- szín barna: barna
- szín zöldkék: zöld-kék
- szín világos-meleg: világos-meleg
- szín sötét-hideg: sötét-hideg
- szín goluboj: goluboj
- szín szinyij: szinyij
- szín mili: mili
- szín mola: mola
- nyelv magyar: magyar
- nyelv angol: angol
- nyelv orosz: orosz
- nyelv dani: dani
- nyelv finn: finn
- nyelv német: német
- nyelv francia: francia
- nyelv olasz: olasz

## 1. Hány színnév kell 330 színhez?
Ez a {wcs színlapkák} lapka egy nagy nemzetközi felmérés táblája. Nem az árnyalatneveket keressük (*meggypiros*, *égkék*), hanem az **alapszínneveket**: a legáltalánosabb, mindenki által használt színszavakat. ==Hány alapszínneve van a magyarnak?== Tippelj!

A válasz: {us alapszín} vagy {bk alapszín}. Hogy melyik, azon a kutatók ma is vitatkoznak – az 5. lépésben kiderül, miért.

### Feliratok
- tipp kérdés: Hány alapszínneve van a magyarnak?
- tipp 5: kb. 5
- tipp 11: 11 vagy 12
- tipp 30: kb. 30
- tipp 100: több mint 100
- válasz bk: Berlin és Kay (#): #
- válasz us: Uusküla és Sutrop (#): #
- színnevek felirat: Színnév viszont rengeteg van: egy budapesti felmérésben # különböző.
- vita felirat: a vörösön múlik

### Adatok
<!-- forrás: WCS Data Archives (R. Cook, P. Kay, T. Regier), https://linguistics.berkeley.edu/wcs/data.html: „an average of 24 native speakers of each of 110 unwritten languages were asked (1) to name each of 330 Munsell chips” – letöltve: 2026-12-16. A lecke a beépített táblában is megszámolja a lapkákat. -->
- wcs színlapkák: 330
<!-- forrás: Berlin, B. – Kay, P.: Basic Color Terms (1969), 95. o. – Uusküla, M. – Sutrop, U.: Preliminary Study of Basic Colour Terms in Modern Hungarian. Linguistica Uralica 43 (2007) 2, 102–123., itt 102–103. o. (kirj.ee, letöltve: 2026-12-16): Berlin és Kay egyetlen adatközlővel 12 alapszínnevet állapított meg (piros és vörös). A lecke a beépített BK-adatban is megszámolja a magyar színneveket. -->
- bk alapszín: 12
<!-- forrás: Uusküla – Sutrop 2007, 102. o. (absztrakt) és 117–118. o.: „exactly 11 basic colour terms in modern Hungarian” – piros, kék, zöld, sárga, fehér, fekete, lila, barna, szürke, rózsaszín, narancssárga; a vörös nem alapszínnév. -->
- us alapszín: 11
<!-- forrás: Uusküla – Sutrop 2007, 106. o.: „As the result of tests 3432 colour names were collected, among them 595 different Hungarian colour names.” -->
- us színnevek: 595
<!-- forrás: Uusküla – Sutrop 2007, 104. o.: Budapest, 2002. október 22–31., 40 adatközlő. -->
- us éve: 2007
- us alanyok: 40
<!-- forrás: Uusküla – Sutrop 2007, 104. o. (lásd fent): 40 adatközlő, Budapest. -->

## 2. Hasonlít a szó a dologra?
Sokan gondolják, hogy a szó illik a dologhoz. A **nyelvi jel** kétoldalú: a **jelölő** (hangsor, betűsor) egy **jelölt** fogalomra utal. A kapcsolat ==önkényes==, megegyezésen alapul, ezért mond minden nyelv mást. Kivétel a hangutánzó szó – kapcsolj át a kakukkra! A jelek együtt **jelrendszert** alkotnak.

<!-- forrás (szavak): en.wiktionary.org „tree” (large woody plant) és „cuckoo” fordítástáblái: fa, puu, tree, Baum, arbre, albero; kakukk, käki, cuckoo, Kuckuck, coucou, cuculo – lekérdezve: 2026-12-16. -->

### Feliratok
- jel cím: A nyelvi jel két oldala
- jelölő felirat: jelölő: hangsor, betűsor
- jelölt felirat: jelölt: fogalom
- fogalom fa: a fa fogalma
- fogalom kakukk: a kakukk fogalma
- fa gomb: A fa
- kakukk gomb: A kakukk
- fa magyar: fa
- fa finn: puu
- fa angol: tree
- fa német: Baum
- fa francia: arbre
- fa olasz: albero
- kakukk magyar: kakukk
- kakukk finn: käki
- kakukk angol: cuckoo
- kakukk német: Kuckuck
- kakukk francia: coucou
- kakukk olasz: cuculo
- önkényes felirat: hat nyelv – hat egészen más szó
- hangutánzó felirat: hangutánzó szó – a hangsorok hasonlók
- tévhit 2: Tévhit: a szó hasonlít a dologra.

## 3. Hol ér véget a zöld?
A színek folytonosan mennek át egymásba. ==A határt nem a szín húzza meg, hanem a nyelv.== Húzd a csúszkát oda, ahol szerinted a zöld véget ér! Nincs rossz válasz. Utána nézd meg, hol húzta Berlin és Kay magyar adatközlője.

> megjegyzés: A vetített szín nem mérőeszköz, a kivetítő torzít. Ha színtévesztő vagy, a feliratokra figyelj.

### Feliratok
- határ csúszka: A te határod
- határ érték: a #. oszlop után
- adatközlő gomb: Mutasd az adatközlő határát
- te határod: a te határod
- adatközlő határa: a magyar adatközlő határa: #. oszlop
- határ zöld: zöld
- határ kék: kék
- határ kérdés: Hol ér véget a zöld, hol kezdődik a kék?

## 4. Milyen sorrendben jönnek a színnevek?
**Alapszínnév**: egyetlen szó, nem egy másik szín fajtája, és bármire mondható (a *szőke* csak hajra). Berlin és Kay ({bk éve}) {bk kísérleti nyelvek} nyelvet vizsgált. ==A sorrend szerintük kötött:== ha egy nyelvnek három alapszínneve van, a harmadik a piros. Húzd a csúszkát!

> megjegyzés: Egyszerűsített modell. A {wcs nyelvek} nyelvet felmérő World Color Survey finomította a sorrendet; a módszert sokan bírálták.

### Feliratok
- fok csúszka: Alapszínnevek száma
- fok érték: # alapszínnév
- fok cím: Berlin és Kay sorrendje
- fok lánc 1: fehér, fekete
- fok lánc 2: piros
- fok lánc 3: zöld vagy sárga
- fok lánc 4: a másik
- fok lánc 5: kék
- fok lánc 6: barna
- fok lánc 7: lila, rózsaszín, narancssárga, szürke

### Adatok
<!-- forrás: WCS Data Archives, BK-term-README.txt: „naming data for all 20 languages appearing in Appendix 1 of Basic Color Terms” (Berlin – Kay 1969) – letöltve: 2026-12-16. -->
- bk éve: 1969
- bk kísérleti nyelvek: 20
<!-- forrás: Uusküla – Sutrop 2007, 102. o.: a teljesen kifejlett rendszerben (VII. fokozat) „they number eleven in total”; a fokozatok sorrendje uo. és en.wikipedia.org „Linguistic relativity and the color naming debate” (lekérdezve: 2026-12-16). -->
- bk legtöbb: 11
<!-- forrás: WCS Data Archives (lásd az 1. lépésnél). -->
- wcs nyelvek: 110
<!-- forrás: WCS Data Archives: „110 unwritten languages” (lásd az 1. lépésnél), letöltve: 2026-12-16. -->

## 5. Piros vagy vörös?
A szótár szerint a *piros* élénkebb, a *vörös* sötétebb. A használat mégsem csak a színen múlik: ==van, amit csak az egyikkel mondunk.== Rendezd a kártyákat! Alapszín-e a vörös? Berlin és Kay egyetlen adatközlője szerint igen, egy {us alanyok} fős budapesti felmérés ({us éve}) szerint nem.

> megjegyzés: Egy korpuszvizsgálat ({bt éve}) szerint a vörös inkább átvitt értelmű, állandósult kapcsolatokban él.

<!-- forrás (szótár): A magyar nyelv értelmező szótára (Akadémiai Kiadó, 1959–1962), „piros” és „vörös” szócikk, ertelmezo.oszk.hu, lekérdezve: 2026-12-16. Saját összefoglalás, nem idézet. A példák a szócikkek példái közül valók: piros alma, piros tojás (húsvéti), piros paprika, piros (közlekedési lámpa: „piroson áll a jelző”); vörös hajú, vörös vérsejt, vörösen izzó vas, vörös répa; mindkettő: piros rózsa / vörös rózsa, piros bor / vörös bor, piros arc (kipirult) / vörös arc. -->

### Feliratok
- piros példák: alma · húsvéti tojás · közlekedési lámpa · fűszerpaprika
- vörös példák: haj · vérsejt · izzó vas · répa
- mindkettő példák: rózsa · bor · arc
- zóna piros: piros …
- zóna vörös: vörös …
- zóna mindkettő: mindkettő
- kártya cím: Melyik szó illik hozzá?
- megoldás gomb: Megoldás
- újra gomb: Újra
- piros vörös cím: Az 1969-es magyar adatközlő pirosa és vöröse
- lapkák felirat: # lapka
- vita bk: Berlin és Kay (#): 12 alapszín
- vita us: Uusküla és Sutrop (#): 11

### Adatok
<!-- forrás: WCS Data Archives, BK-term.txt, 8. nyelv (Hungarian): a PI (piros) és a VO (vörös) kódú lapkák száma, saját számolás – letöltve: 2026-12-16. A lecke a beépített adatból is megszámolja. -->
- bk piros lapkák: 8
- bk vörös lapkák: 7
<!-- forrás: BK-term.txt, 8. nyelv, a VO kódú lapkák száma (lásd fent), saját számolás. -->
<!-- Benczes, R. – Tóth-Czifra, E.: The Hungarian Colour Terms Piros and Vörös: A Corpus and Cognitive Linguistic Account. Acta Linguistica Hungarica 61 (2014) 2, 123–152. (absztrakt, ceeol.com, lekérdezve: 2026-12-16): „vörös is not a basic colour term of Hungarian”; a vörös inkább átvitt értelmű, szűkebb fogalomkörhöz kötött. -->
- bt éve: 2014
<!-- forrás: Benczes – Tóth-Czifra 2014 (lásd fent), ceeol.com, lekérdezve: 2026-12-16. -->

## 6. Gyorsabban lát, aki két kéket ismer?
Az oroszban kétféle kék van: a világosabb *goluboj* és a sötétebb *szinyij*. Winawer és társai ({winawer éve}) mérték: melyik alsó négyzet egyezik a felsővel? Az orosz beszélők ==gyorsabban döntöttek, ha a két kék a határ két oldalára esett==, az angolok nem. Szóbeli zavaró feladat közben az előny eltűnt.

### Feliratok
- orosz cím: Két orosz kék – egy gyorsabb döntés
- csík felirat: magyar átírással; világosabb ↔ sötétebb
- feladat felirat: Melyik alsó egyezik a felsővel?
- azonos felirat: egy kategórián belül
- határ felirat: a határon át
- idő felirat: döntési idő
- gyorsabb felirat: gyorsabb
- nincs különbség felirat: nincs különbség
- nyelv gomb orosz: Orosz beszélők
- nyelv gomb angol: Angol beszélők
- zavarás nincs: Nincs zavarás
- zavarás szóbeli: Szóbeli zavarás
- zavarás térbeli: Térbeli zavarás
- kísérlet forrás: Winawer és mtsai (#), PNAS
- angolul egy felirat: angolul mindkettő: blue

### Adatok
<!-- forrás: Winawer, J. – Witthoft, N. – Frank, M. C. – Wu, L. – Wade, A. R. – Boroditsky, L.: Russian blues reveal effects of language on color discrimination. PNAS 104 (2007) 19, 7780–7785, PMC1876524 (absztrakt az Europe PMC-ből, lekérdezve: 2026-12-16): „Russian speakers were faster to discriminate two colors when they fell into different linguistic categories” · „this category advantage was eliminated by a verbal, but not a spatial, dual task” · „English speakers … did not show a category advantage”. Az oszlopok sematikusak, számot a lecke nem ír ki. -->
- winawer éve: 2007

## 7. Tévhit: száz szó a hóra
Sokan hallották: „az eszkimóknak száz szavuk van a hóra”. Boas {boas éve}-ben {boas hószavai} szót említett; a szám a továbbadásban nőtt. Ráadásul az inuit nyelvekben egy tőből toldalékkal rengeteg szóalak lesz – mit számolunk? A **nyelvi relativitás** erős változatát (==a nyelv megszabja, mit láthatunk==) a kísérletek nem igazolják; a gyengét igen.

### Feliratok
- hó cím: Hány szó van a hóra?
- mítosz felirat: „100 szó a hóra”
- boas felirat: Boas (#): # példa
- boas 1: aput – hó a földön
- boas 2: qana – hulló hó
- boas 3: piqsirpoq – hordott hó
- boas 4: qimuqsuq – hótorlasz
- számol cím: Mit számolunk szónak?
- számol tő gomb: A töveket
- számol alak gomb: A szóalakokat
- számol magyar gomb: És a magyarban?
- számol tő: grönlandi szótár (#): # tő a hóra
- számol alak: egy főnévtőnek # toldalékos alakja van
- számol magyar: hó · hópehely · hódara · havas eső · hófúvás · hótorlasz · latyak · lavina
- számol magyar felirat: a magyarban is sok szó van a hóra – és egyik sem „primitív”
- erős cím: erős változat
- erős szöveg: A nyelv megszabja, mit láthatunk.
- erős ítélet: nem igazolódott
- gyenge cím: gyenge változat
- gyenge szöveg: A nyelv befolyásolja, mire figyelünk, mit döntünk gyorsan.
- gyenge ítélet: mérhető (6. lépés)

### Adatok
<!-- forrás: Boas, F.: Handbook of American Indian Languages, Part 1 (1911), Introduction, a „words for snow in Eskimo” bekezdés (aput, qana, piqsirpoq, qimuqsuq) – két archive.org-szkenn szövegrétege (handbookofameric01boas, introductiontoh00boasgoog), lekérdezve: 2026-12-16. A magyar jelentés saját fordítás. -->
- boas éve: 1911
- boas hószavai: 4
<!-- forrás: Pullum, G. K.: The Great Eskimo Vocabulary Hoax (1991) – részlet a Carnegie Mellon egyetemi oldalán (andrew.cmu.edu/course/88-301/introduction/eskimo_snow_words.html, lekérdezve: 2026-12-16): Schultz-Lorentzen grönlandi szótára (1927) két tövet ad (qanik, aput); A. Woodbury szerint egy főnévtőnek kb. 280 toldalékos alakja van. Másodlagos forrás (részben ellenőrizve). -->
- grönlandi szótár éve: 1927
<!-- forrás: Pullum 1991 (lásd fent): C. W. Schultz-Lorentzen grönlandi szótára, 1927. -->
- grönlandi tövek: 2
<!-- forrás: Pullum 1991 (lásd fent): qanik, aput. -->
- főnévi alakok: kb. 280
<!-- forrás: Pullum 1991 (lásd fent), A. Woodbury közlése: „about 280 different inflectional forms” egy főnévtőnek. -->

## 8. Minden jelrendszer nyelv?
Jelrendszer sok van, de a közlekedési lámpa néhány jele csak arról szól, ami épp most van. A **jelnyelv** viszont önálló, teljes értékű nyelv, saját nyelvtannal; az egyes **gesztusok** (bólintás, integetés) nem alkotnak nyelvet. Rendezd a kártyákat!

> megjegyzés: Jelnyelv: magyar 7–8/04. Nyelvtípus, nyelvcsalád: magyar 7–8/06 és 9–10/02.

<!-- forrás (jelnyelv): 2009. évi CXXV. törvény a magyar jelnyelvről és a magyar jelnyelv használatáról, 3. § (1) (net.jogtar.hu; a magyar 7–8/04 lecke forrása, ott lekérdezve: 2026-12-08). -->

### Feliratok
- jelrendszer cím: Nyelv vagy más jelrendszer?
- zóna nyelv: nyelv
- zóna jelrendszer: más jelrendszer
- nyelv példák: magyar jelnyelv · angol · latin · eszperantó
- jelrendszer példák: közlekedési lámpa · KRESZ-táblák · kottaírás · a méhek tánca
- jelnyelv felirat: a magyar jelnyelv törvény szerint önálló nyelv (#)
- kód cím: Kód (Bernstein, #)
- kód korlátozott: korlátozott: közös tudásra épít, sok marad kimondatlanul
- kód kidolgozott: kidolgozott: mindent kimond, a kívülálló is érti
- típus cím: Nyelvtípusok
- típus agglutináló: agglutináló: toldalék toldalék után (magyar)
- típus izoláló: izoláló: a szó nem változik (vietnami)
- típus flektáló: flektáló: egy végződés, több jelentés (latin)

### Adatok
<!-- forrás: 2009. évi CXXV. törvény (lásd fent). -->
- jelnyelvi törvény éve: 2009
<!-- forrás: Bernstein, B.: Class, Codes and Control, Vol. 1 (1971); en.wikipedia.org „Basil Bernstein” (lekérdezve: 2026-12-16): a korlátozott és a kidolgozott kód fogalmát az 1960-as években vezette be, a fogalompárt sokan bírálták. Részben ellenőrizve (másodlagos forrás). -->
- bernstein éve: 1971

## 9. Összefoglaló
A **nyelvi jel** önkényes, ezért minden nyelv máshol húzza meg a színek határát: kettő, tizenegy vagy tizenkét kategóriánál. ==A szem ugyanazt látja, a nyelv másképp csoportosítja== – és ez a gyenge hatás mérhető. Válts nyelvet! Te hol húztad a zöld határát, és mit tippeltél az elején?

### Feliratok
- össz cím: Ugyanaz a 330 szín – négy nyelv határaival
- össz magyar: magyar · Berlin–Kay-adatközlő, 1969
- össz angol: angol · Berlin–Kay-adatközlő, 1969
- össz orosz: orosz · az angol adat, kettéosztott kékkel
- össz dani: dani · két kategória
- tipped felirat: a te tipped: #
- nincs tipp felirat: nem tippeltél
- határod felirat: a te zöld–kék határod: # oszlop
- nem húztad felirat: a zöld–kék határt nem húztad meg
- fogalom 1: nyelvi jel
- fogalom 2: jelölő ↔ jelölt
- fogalom 3: önkényesség
- fogalom 4: alapszínnév
- fogalom 5: nyelvi relativitás (gyenge)
- fogalom 6: jelnyelv
- fogalom 7: kód

### Adatok
<!-- forrás: Heider, E. R. – Olivier, D. C.: The structure of the color space in naming and memory for two languages. Cognitive Psychology 3 (1972), 337–354; Roberson, D. – Davidoff, J. – Davies, I. R. L. – Shapiro, L. R.: Color categories: Confirmation of the relativity hypothesis (kézirat, Aston repozitórium, 4. o.: „Some languages have been reported to use as few as two terms to describe all visible colors (Rosch Heider, 1972)”); a két dani szó (mili: sötét-hideg, mola: világos-meleg): en.wikipedia.org „Color term” (Saunders 1992 nyomán) – lekérdezve: 2026-12-16. Részben ellenőrizve. -->
- dani alapszínnevek: 2

<!-- Vitatott / bizonytalan pontok (tanári review):
  - Idézett irodalmi szöveg nincs; a szakirodalomból a lecke csak tényt vesz át, saját szavakkal. A Boas-féle négy
    inuit szó a forrás átírásában áll (aput, qana, piqsirpoq, qimuqsuq); a magyar jelentés saját fordítás. Boas †1942,
    a művet nem idézzük, csak a szavakat.
  - A magyar alapszínnevek száma VITATOTT: Berlin és Kay (1969) egyetlen, az USA-ban élő adatközlővel 12-t talált
    (piros és vörös); Uusküla és Sutrop (2007, 40 adatközlő, Budapest) 11-et; Bogatkin-Uusküla és Sutrop (2004, 125
    adatközlő, észtül) és Benczes – Tóth-Czifra (2014, korpusz) szerint a vörös nem alapszínnév; egy nyelvjárási
    vizsgálat (Kolon) szerint igen. A brief MacLaury – Almási – Kövecses (1997, Semiotica 114) cikkét említi: a
    tartalmát nem láttuk, a lecke nem hivatkozik rá. A lecke ezért „11 vagy 12”-t ír, és kimondja a vitát.
  - A piros–vörös szótári különbség (élénkebb/világosabb ↔ sötétebb) az ÉrtSz szócikkeinek saját összefoglalása;
    az ÉrtSz szövegét nem idézzük. A kártyák példái a szócikkek példái; a „mindkettő” oszlop szavaihoz a szótár
    mindkét színnevet hozza. A „piros bor” az ÉrtSz-ben piros 1. jelentésének példája. Más szótár (ÉKsz²) eltérhet.
  - A 4. lépés fokozatai a Berlin–Kay-féle 1969-es sorrendet követik egyszerűsítve (a „zöld vagy sárga” közül a
    modell a zöldet hozza előbb; a 8–11. fokozat négy színe között nincs sorrend). A lapkák felosztása MODELL: minden
    lapka ahhoz a színhez kerül, amelynek fókusza (a magyar adatközlő legjobb példája) a CIELAB-térben a legközelebb
    van. A korai fokozatok neve (világos-meleg, sötét-hideg, zöld-kék) leíró, nem egy létező nyelv szava. A későbbi
    kutatás (Kay – Maffi 1999, World Color Survey) a sorrendet módosította, és a „szürke” helyét is vitatja.
  - A 3. lépés adatközlői határa a valódi adat (az utolsó „zöld” és az első „kék” lapka között). Az oszlopszám a
    WCS-tábla színezet-oszlopa (1–40).
  - Az orosz két kék határa (6., 9. lépés) MODELL: a lecke a világossági sorok szerint osztja ketté az angol
    adatközlő „blue” tartományát (a goluboj a világosabb). Winawer és mtsai a valódi határt orosz adatközlőkkel
    mérték; a számokat a lecke nem veszi át, az oszlopok csak az irányt mutatják (sematikus). Átírás: голубой →
    goluboj, синий → szinyij (magyar átírás; a cikk angol átírása: goluboy, siniy).
  - A dani két kategóriája (mili, mola) másodlagos forrásból (Wikipedia, Saunders 1992 nyomán); az, hogy a dani két
    alapszínnevű, Heider – Olivier (1972) és Roberson és mtsai alapján. A felosztás MODELL. Lektor ellenőrizze.
  - A „száz hószó”: Boas 1911 négy szava ellenőrizve (két szkenn); a szám növekedését Martin, L. (1986): „Eskimo
    Words for Snow”: A Case Study in the Genesis and Decay of an Anthropological Example. American Anthropologist 88
    (2), 418–423. írta le (a cím és az adatok a Crossrefből, a szöveget nem láttuk). A 2 tő és a kb. 280 alak Pullum
    (1991) esszéjének egyetemi oldalon közölt részletéből van (másodlagos). Az „eszkimó” szó csak a tévhit
    idézőjeles mondatában szerepel; egyébként: inuit.
  - Nyelvi relativitás: az erős (determinista) és a gyenge változat szétválasztása tankönyvi egyszerűsítés; a
    lecke „a kísérletek nem igazolják” / „mérhető” fogalmazással él, és nem nevez meg élő kutatót.
  - Bernstein kódelmélete vitatott (deficitelmélet-vád); a lecke „vitatott” bélyeggel, egy-egy sorban mutatja.
  - A nyelvtípus-sorok (agglutináló – magyar, izoláló – vietnami, flektáló – latin) a szokásos tankönyvi példák;
    a részletek a magyar 7–8/06 leckében.
  - A 8. lépés kártyái: az eszperantó tervezett nyelv (nyelvnek számít); a méhtánc állati kommunikáció.
  - Kivetítés: a WCS-lapkák Munsell-színei a képernyő színterén kívül is esnek (a legtelítettebbek); a lecke
    levágja őket, ezért a vetített szín csak közelítés – a panel és a vászon is kimondja.
-->

<!-- Szakmai ellenőrzés: kognitív nyelvész (ajánlott), dátum: –, ajánlás verziója: – (még nincs lektorálva: a
  színnév-kutatás egyszerűsítése, a Berlin–Kay-fokozatok modellje, a nyelvi relativitás két változata, a piros–vörös
  vita és a kártyák besorolása, a dani adat, az orosz átírás) -->
