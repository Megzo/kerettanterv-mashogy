# Kinek van igaza: Antigonénak vagy Kreónnak?
tantárgy: Magyar nyelv és irodalom · évfolyam: 9–10. · témakör: 7. III. A görög irodalom

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/magyar-9-10/07-antigone.md

  A DARAB SZERKEZETE: 13 rész – prologosz, parodosz (a kar bevonulása), öt epeiszodion (párbeszédes jelenet), öt
  sztaszimon (kardal), exodosz. A „sorok N” adat a görög eredeti sorszámai (Perseus, Storr-féle szöveg); a
  részhatárok a kardalok versszakpárjai és a be- és kilépések szerint, egy-két sor eltérés kiadásonként lehet.

  A SZÍNEN LÉVŐK („színen N” sorok): a szereplők nevei vesszővel, PONTOSAN úgy írva, ahogy a „név …” feliratban
  állnak (különben az önellenőrzés hibát jelez). A „néma N” sor: a színen van, de nem szól (a táblázatban
  sraffozva). A görög szöveg nem ír színi utasítást; a be- és kilépések a Csiky-kiadás utasításai és a szöveg
  szerint vannak megadva (pl. a 2. és a 4. kardal alatt Kreón a színen marad: „Kreon hátra vonul.”).

  A SZÍNÉSZEK („színész N” sorok): egy lehetséges elosztás a kilenc beszélő szerepre. A kód ellenőrzi, hogy egy
  színész két szerepe soha nem kell egyszerre (finomabb, sorszám szerinti beosztással).

  NEVEK: a feliratokban a mai magyar átírás (Antigoné, Iszméné, Kreón, Haimón, Teiresziász, Eurüdiké,
  Polüneikész); az idézetekben Csiky Gergely 1899-es szövegének írásmódja (Polynikes, Kreon, Haemon).
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: Szerepek és színészek
- magyarázat felirat: Válasz
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- olvasat bélyeg: egy lehetséges olvasat
- elosztás bélyeg: egy lehetséges elosztás
- felosztás bélyeg: egy lehetséges felosztás
- sematikus bélyeg: sematikus rajz
- forrás felirat: Szophoklész: Antigoné · Csiky Gergely fordítása (Franklin, 1899)
- név Antigoné: Antigoné
- név Iszméné: Iszméné
- név Kreón: Kreón
- név őr: Őr
- név Haimón: Haimón
- név Teiresziász: Teiresziász
- név hírnök: Hírnök
- név Eurüdiké: Eurüdiké
- név szolga: Szolga
- név kar: Kar
- egység 1: Prologosz
- egység 2: Parodosz
- egység 3: 1. epeiszodion
- egység 4: 1. sztaszimon
- egység 5: 2. epeiszodion
- egység 6: 2. sztaszimon
- egység 7: 3. epeiszodion
- egység 8: 3. sztaszimon
- egység 9: 4. epeiszodion
- egység 10: 4. sztaszimon
- egység 11: 5. epeiszodion
- egység 12: 5. sztaszimon
- egység 13: Exodosz
- színen 1: Antigoné, Iszméné
- színen 2: Kar
- színen 3: Kreón, Őr, Kar
- színen 4: Kar
- színen 5: Őr, Antigoné, Kreón, Iszméné, Kar
- színen 6: Kreón, Kar
- néma 6: Kreón
- színen 7: Kreón, Haimón, Kar
- színen 8: Kar
- színen 9: Antigoné, Kreón, Kar
- színen 10: Kreón, Kar
- néma 10: Kreón
- színen 11: Teiresziász, Kreón, Kar
- színen 12: Kar
- színen 13: Hírnök, Eurüdiké, Kreón, Szolga, Kar
- színész 1: Antigoné, Haimón, Teiresziász, Hírnök
- színész 2: Iszméné, Őr, Eurüdiké, Szolga
- színész 3: Kreón
- zóna theatron: theatron (nézőtér)
- zóna orkhésztra: orkhésztra
- zóna szkéné: szkéné
- zóna parodosz: parodosz

### Adatok
- keletkezés: Kr. e. 441 körül
<!-- forrás: en.wikipedia, Antigone (Sophocles play): „written … in either 442 or 440 BC”, az infoboxban „c. 441 BC”;
     lekérdezve: 2026-12-11 (részben: másodlagos forrás; a pontos év vitatott) -->
- szerepek száma: 9
<!-- forrás: a Csiky-fordítás szereplőlistája (Antigone, Ismene, Kreon, Őr, Haemon, Tiresias, Hirmondó, Eurydike,
     Szolga) – a kar és a néma kísérők nélkül; a görög szövegben ugyanez a kilenc beszélő -->
- színészek száma: 3
<!-- forrás: Arisztotelész, Poétika 1449a (Perseus, tlg0086.tlg034): Aiszkhülosz kettőre emelte a színészek számát,
     „hármat és a díszletfestést Szophoklész” vezette be; lekérdezve: 2026-12-11 (részben: hagyomány) -->

## 1. Kilenc szerep – hány színész?
Az *Antigoné* **tragédia**: komoly drámai mű, amelynek hősei elbuknak. Kilenc beszélő szerepe van. A görög színészek maszkot viseltek. Hány színész játszotta a kilenc szerepet?

Legfeljebb **három**: a maszk cseréjével ugyanaz a színész több szereplő lett. Mellettük a **kar** – éneklő, táncoló csoport – kommentálta a történteket. A lecke egy lehetséges szereposztást mutat.

### Feliratok
- tipp kérdés: Kilenc beszélő szerep – hány színész játszotta őket?
- tipp 2: kettő
- tipp 3: három
- tipp 9: kilenc, szerepenként egy
- kilenc szerep felirat: kilenc beszélő szerep (a karon kívül)
- színész felirat: #. színész
- Arisztotelész felirat: Arisztotelész (Poétika): a harmadik színészt Szophoklész vezette be.
- színpad tévhit: A görög színpadon sokan beszélnek egyszerre.
- színpad cáfolat: legfeljebb 3 színész + a kar

## 2. A görög színház
A kar az **orkhésztrában**, a kör alakú tánctérben áll; a színészek a díszletépület, a szkéné előtt játszanak. A darab párbeszédes jelenetek (**epeiszodionok**) és kardalok (**sztaszimonok**) váltakozása. Húzd a csúszkát: ki van éppen a színen?

### Feliratok
- színház cím: A görög színház – ki van a színen?
- rész csúszka: rész
- rész számláló: #. rész a #-ből
- fajta kar: kardal
- fajta jelenet: jelenet
- sorok felirat: #. sor (görög)
- sorszám megjegyzés: Sorszám: a görög eredetié; a fordítás sorai eltérnek.
- a színen felirat: A színen (a karon kívül):
- csak a kar felirat: csak a kar énekel
- mi történik 1: Antigoné elmondja Iszménének a tilalmat.
- mi történik 2: A vének a győzelmet ünneplik.
- mi történik 3: Kreón rendelete; az őr jelenti: valaki temetett.
- mi történik 4: Kardal az emberről.
- mi történik 5: Antigonét elfogják; vita Kreónnal.
- mi történik 6: Kardal Labdakosz házának átkáról.
- mi történik 7: Haimón az apjával vitatkozik.
- mi történik 8: Kardal Erósz hatalmáról.
- mi történik 9: Antigoné búcsúja; elvezetik.
- mi történik 10: Kardal bezárt mitikus hősökről.
- mi történik 11: Teiresziász jóslata; Kreón enged.
- mi történik 12: Kardal Dionüszoszhoz.
- mi történik 13: Hírnökök: három halál; Kreón gyásza.

### Adatok
- sorok 1: 1–99
- sorok 2: 100–161
- sorok 3: 162–331
- sorok 4: 332–375
- sorok 5: 376–581
- sorok 6: 582–625
- sorok 7: 626–780
- sorok 8: 781–800
- sorok 9: 801–943
- sorok 10: 944–987
- sorok 11: 988–1114
- sorok 12: 1115–1154
- sorok 13: 1155–1353
<!-- forrás: a görög szöveg sorszámai: Perseus Digital Library, Sophocles: Antigone (ed. F. Storr, 1912;
     canonical-greekLit tlg0011.tlg002.perseus-grc2, CC BY-SA), utolsó sor: 1353; lekérdezve: 2026-12-11.
     A részhatárok a lecke beosztása a kardalok és a be- és kilépések szerint (a 4. rész a 332–375. sor kardala;
     a 376–383. sor anapesztusai Antigoné bevezetését kísérik – ezt a lecke az 5. részhez számolja). -->

## 3. Az alaphelyzet: egy tilalom
Az **expozíció** a kiinduló helyzetet mutatja be. Oidipusz fiai egymást ölték meg: Eteoklész a várost védte, Polüneikész megtámadta. Kreón, az új király, megtiltja Polüneikész eltemetését. Antigoné el akarja temetni, Iszméné nem mer segíteni. Kreón első beszéde **monológ**: egy szereplő hosszan beszél. Az iskolában ma többnyire más fordítást olvastok.

### Feliratok
- expo cím: Az alaphelyzet: egy tilalom
- mű felirat: Szophoklész: Antigoné (#)
- név Oidipusz: Oidipusz
- név Iokaszté: Iokaszté
- név Eteoklész: Eteoklész
- név Polüneikész: Polüneikész
- testvérek felirat: testvérek
- jegyesek felirat: jegyesek
- eltemetve felirat: eltemetve
- temetetlen felirat: temetetlen
- fivérek felirat: egymást ölték meg
- akar cím: Ki mit akar?
- akar Antigoné: Antigoné: eltemetni a bátyját
- akar Iszméné: Iszméné: nem szembeszállni
- akar Kreón: Kreón: rend a városban
- mondja Antigoné prologosz: Antigoné Iszménének (prologosz):
- mondja Kreón ep1: Kreón a véneknek (1. epeiszodion):

<!-- idézet: Szophoklész: Antigoné (Kr. e. 441 körül), 26–28. sor (Csiky-fordításban a prologosz, Antigoné) · szöveg: Csiky Gergely fordítása, Sophokles: Antigone, 3. kiadás, Franklin-Társulat, Budapest, 1899 (Project Gutenberg 64403); összevetve: ugyanennek a kiadásnak a szkennelt képe (Bayerische Staatsbibliothek, MDZ bsb12034444, 6. kép) · szerző † Kr. e. 406 körül · fordító † 1891 · közkincs -->
### Idézet
- an tilalom: De Polynikest, a boldogtalant, / Sem eltemetni, megsiratni sem szabad,

<!-- idézet: Szophoklész: Antigoné (Kr. e. 441 körül), 182–183. sor (1. epeiszodion, Kreón) · szöveg: Csiky Gergely fordítása, Franklin-Társulat, 1899, 3. kiadás (Project Gutenberg 64403); összevetve: a kiadás szkennelt képe (MDZ bsb12034444, 14. kép) · szerző † Kr. e. 406 körül · fordító † 1891 · közkincs -->
### Idézet
- kr barát: S ki bárminő barátját jobban szereti / Honánál, nyomorult embernek tartom azt.

## 4. Két törvény a mérlegen
A **konfliktus** ellentétes akaratok, értékek ütközése. Antigoné az istenek íratlan törvényére és a testvéri szeretetre hivatkozik, Kreón a város rendjére és a hazaáruló büntetésére. **Dialógus**ukban (párbeszédükben) soronként felelnek egymásnak. Húzd a mondatokat a serpenyőkbe: ki mondta? ==Tévhit, hogy Antigoné a jó, Kreón a rossz.==

### Feliratok
- mérleg cím: Két törvény a mérlegen
- serpenyő Antigoné: Antigoné: istenek, család
- serpenyő Kreón: Kreón: város, törvény
- mérleg pont: # / # a helyén
- egyensúly felirat: mindkét serpenyő megtelt
- jó tévhit: Antigoné a jó, Kreón a rossz.
- jó cáfolat: két jogos igény ütközik
- megoldás gomb: Mutasd a megoldást
- újra gomb: Újra

<!-- idézet: Szophoklész: Antigoné (Kr. e. 441 körül), 453–455. sor (2. epeiszodion, Antigoné) · szöveg: Csiky Gergely fordítása, Franklin-Társulat, 1899, 3. kiadás (Project Gutenberg 64403); összevetve: a kiadás szkennelt képe (MDZ bsb12034444, 26. kép) · szerző † Kr. e. 406 körül · fordító † 1891 · közkincs -->
### Idézet
- an parancsodat: Parancsodat nem tarthatám oly nagyra, én / Halandó, hogy miatta megtagadjam a / Nagy istenek örök, nem irt törvényeit.

<!-- idézet: Szophoklész: Antigoné (Kr. e. 441 körül), 511., 518., 520. és 523. sor (2. epeiszodion, Antigoné és Kreón sorról sorra felelő párbeszéde) · szöveg: Csiky Gergely fordítása, Franklin-Társulat, 1899, 3. kiadás (Project Gutenberg 64403); összevetve: a kiadás szkennelt képe (MDZ bsb12034444, 29–30. kép) és a kép szövegfelismerése (MDZ IIIF-keresés: „érdemel”, „gyülöletre”) · szerző † Kr. e. 406 körül · fordító † 1891 · közkincs -->
### Idézet
- an testvért: Testvért szeretni nem rossz, nem szégyenletes.
- kr honát: Honát eladva ez, hont védve halt meg az.
- kr érdemel: Nem érdemel egy sorsot a jó és gonosz.
- an szeretetre: Nem gyülöletre: szeretetre születém.

<!-- idézet: Szophoklész: Antigoné (Kr. e. 441 körül), 672. sor (3. epeiszodion, Kreón Haimónnak) · szöveg: Csiky Gergely fordítása, Franklin-Társulat, 1899, 3. kiadás (Project Gutenberg 64403); összevetve: a kiadás szkennelt képe (MDZ bsb12034444, 38. kép) · szerző † Kr. e. 406 körül · fordító † 1891 · közkincs -->
### Idézet
- kr fejetlenség: Fejetlenségnél rosszabb nincs az ég alatt;

## 5. Ki áll együtt a színen?
Sorok: szereplők, oszlopok: a darab részei; színes a cella, ha az illető a színen van. Antigoné és jegyese, Haimón egyszer sem találkozik. Kattints két névre!

> értelmezés: Az erkölcsi olvasat szerint ez nem szerelmi, hanem erkölcsi tragédia. A színpadgyakorlati olvasat szerint így akár ugyanaz a színész játszhatta mindkettőt.

### Feliratok
- mátrix cím: Ki áll együtt a színen?
- kattints felirat: Kattints két névre!
- soha felirat: # és # egyszer sem áll együtt a színen
- együtt felirat: # és #: # közös rész
- további felirat: – és még # ilyen pár van
- jelmagyarázat színen: a színen van
- jelmagyarázat néma: a színen van, de nem szól
- jelmagyarázat kardal: kardal
- mátrix olvasat felirat: a jelentése: egy lehetséges olvasat
- alap pár gomb: Antigoné és Haimón

## 6. Mit mond a kar?
A kar nem semleges mesélő: a thébai vének maguk is mérlegelnek. Eleinte elfogadják Kreón parancsát, később mindkét felet meghallgatják, Teiresziász után pedig sürgetik a királyt. Az első kardal az emberről szól: sok nagyszerű van, de az ember a legnagyobb.

### Feliratok
- kar cím: Mit mond a kar?
- skála bal: Kreónnak enged
- skála jobb: Kreónt inti

<!-- idézet: Szophoklész: Antigoné (Kr. e. 441 körül), 213. sor (1. epeiszodion, a kar Kreónnak) · szöveg: Csiky Gergely fordítása, Franklin-Társulat, 1899, 3. kiadás (Project Gutenberg 64403); összevetve: a kiadás szkennelt képe (MDZ bsb12034444, 15. kép) · szerző † Kr. e. 406 körül · fordító † 1891 · közkincs -->
### Idézet
- kar hatalmad: Hatalmad van reá, a törvényt te hozod,

<!-- idézet: Szophoklész: Antigoné (Kr. e. 441 körül), 332–333. sor (1. sztaszimon, a kar) · szöveg: Csiky Gergely fordítása, Franklin-Társulat, 1899, 3. kiadás (Project Gutenberg 64403); összevetve: a kép szövegfelismerése (MDZ bsb12034444, IIIF-keresés: „nagyszerű”) · szerző † Kr. e. 406 körül · fordító † 1891 · közkincs -->
### Idézet
- kar ember: Sok nagyszerű van e földön, / Köztük az ember a legnagyobb.

<!-- idézet: Szophoklész: Antigoné (Kr. e. 441 körül), 471. sor (2. epeiszodion, a kar) · szöveg: Csiky Gergely fordítása, Franklin-Társulat, 1899, 3. kiadás (Project Gutenberg 64403); összevetve: a kép szövegfelismerése (MDZ bsb12034444, 27. kép, IIIF-keresés: „daczában”) · szerző † Kr. e. 406 körül · fordító † 1891 · közkincs -->
### Idézet
- kar dacza: A lány daczában apja dacza újra él;

<!-- idézet: Szophoklész: Antigoné (Kr. e. 441 körül), 724–725. sor (3. epeiszodion, a kar) · szöveg: Csiky Gergely fordítása, Franklin-Társulat, 1899, 3. kiadás (Project Gutenberg 64403); összevetve: a kiadás szkennelt képe (MDZ bsb12034444, 40. kép) · szerző † Kr. e. 406 körül · fordító † 1891 · közkincs -->
### Idézet
- kar bölcsen: Ha jól beszél, tanulhatsz tőle oh király! / Mint tőled ő. Mindketten bölcsen szóltatok.

<!-- idézet: Szophoklész: Antigoné (Kr. e. 441 körül), 1100–1101. sor (5. epeiszodion, a kar Kreónnak) · szöveg: Csiky Gergely fordítása, Franklin-Társulat, 1899, 3. kiadás (Project Gutenberg 64403); összevetve: a kiadás szkennelt képe (MDZ bsb12034444, 59. kép) · szerző † Kr. e. 406 körül · fordító † 1891 · közkincs -->
### Idézet
- kar siess: Siess és mentsd ki sirboltjából a leányt, / A holt testnek pedig adj tisztes temetést.

## 7. A fordulat: túl késő
A vak jós, Teiresziász figyelmezteti Kreónt: az istenek haragszanak. Kreón enged – ez a **tetőpont**, a darab fordulópontja –, de már késő. A **megoldás**: Antigoné, Haimón és Eurüdiké meghal. Haláluk a színen kívül történik; hírnök mondja el. ==Tévhit, hogy a csúcspont egy színpadi halál.==

### Feliratok
- fordulat cím: A fordulat: túl késő
- mondja Kreón ep5: Kreón Teiresziász jóslata után (5. epeiszodion):
- jós felirat: Teiresziász: az istenek haragszanak – Kreón enged.
- sziklasír felirat: a sziklasír (a városon kívül)
- palota felirat: a palota belseje
- hírnök beszéli el: a hírnök beszéli el
- szolga beszéli el: a szolga beszéli el
- holttest felirat: A holttesteket megmutatják – a halált nem.
- mondja kar ex: a kar (exodosz):
- halál tévhit: A csúcspont egy színpadi halál.
- halál cáfolat: a halál a színen kívül történik

<!-- idézet: Szophoklész: Antigoné (Kr. e. 441 körül), 1096–1097. sor (5. epeiszodion, Kreón) · szöveg: Csiky Gergely fordítása, Franklin-Társulat, 1899, 3. kiadás (Project Gutenberg 64403); összevetve: a kiadás szkennelt képe és szövegfelismerése (MDZ bsb12034444, 59. kép, IIIF-keresés: „engedni”) · szerző † Kr. e. 406 körül · fordító † 1891 · közkincs -->
### Idézet
- kr engedni: Nehéz engedni, ámde sokkal súlyosabb / Átkot viselni, ellenállva vakmerőn.

<!-- idézet: Szophoklész: Antigoné (Kr. e. 441 körül), 1270. sor (exodosz, a kar Kreónnak) · szöveg: Csiky Gergely fordítása, Franklin-Társulat, 1899, 3. kiadás (Project Gutenberg 64403); összevetve: a kiadás szkennelt képe és szövegfelismerése (MDZ bsb12034444, 68. kép, IIIF-keresés: „fájdalom”) · szerző † Kr. e. 406 körül · fordító † 1891 · közkincs -->
### Idézet
- kar későn: Ah fájdalom! későn látod be a helyest.

## 8. Két olvasat
Kinek van igaza? Válts a gombokkal, aztán dönts! A **katarzis** a néző megrendülése és megtisztulása.

> értelmezés: A hegeli olvasat szerint két jogos, de egyoldalú igény ütközik, ezért mindkét fél elbukik. A lelkiismereti olvasat – a zsarnokság elleni ellenállás hagyománya – szerint Antigoné igaza mellett az istenek is kiállnak.

### Feliratok
- olvasat cím: Kinek van igaza?
- hegeli gomb: a hegeli olvasat
- lelkiismeret gomb: a lelkiismereti olvasat
- hegeli bal: család, istenek
- hegeli jobb: város, törvény
- lelkiismeret bal: lelkiismeret
- lelkiismeret jobb: egy ember parancsa
- hegeli név: a hegeli olvasat
- lelkiismeret név: a lelkiismereti olvasat
- hegeli összeg: Két jogos, de egyoldalú igény ütközik.
- lelkiismeret összeg: A lelkiismeret erősebb a zsarnok parancsánál.
- mondja kar ep3: a kar (3. epeiszodion):
- mondja Haimón: Haimón (3. epeiszodion):
- vélemény kérdés: És te? Kinek adsz igazat?
- vélemény Antigoné: Antigonénak
- vélemény Kreón: Kreónnak
- vélemény mindkettő: mindkettőnek
- vélemény visszajelzés: Mindegyik védhető – érvelj a szövegből!
- katarzis felirat: katarzis: megrendülés és megtisztulás

<!-- idézet: Szophoklész: Antigoné (Kr. e. 441 körül), 737. sor (3. epeiszodion, Haimón) · szöveg: Csiky Gergely fordítása, Franklin-Társulat, 1899, 3. kiadás (Project Gutenberg 64403); összevetve: a kiadás szkennelt képe (MDZ bsb12034444, 41. kép) · szerző † Kr. e. 406 körül · fordító † 1891 · közkincs -->
### Idézet
- hai ország: Nem ország az, mely egy ember tulajdona.

## 9. A dráma szerkezete
A **drámai szerkezet** egy lehetséges felosztása: expozíció, bonyodalom, kibontakozás, tetőpont, megoldás. A darab egy helyen, egy nap alatt, egy cselekményszálon játszódik. Ezt később, Arisztotelészre hivatkozva, **hármas egység**nek nevezték el. Kilenc szerep, három színész, egy kar.

### Feliratok
- összegzés cím: A dráma szerkezete
- szakasz 1: expozíció
- szakasz 2: bonyodalom
- szakasz 3: kibontakozás
- szakasz 4: tetőpont
- szakasz 5: megoldás
- hármas egység felirat: hármas egység:
- egység hely: hely: a palota előtt
- egység idő: idő: egy nap
- egység cselekmény: cselekmény: egy szál
- szereplők összeg: # szerep · # színész · egy kar
- tipped felirat: A te tipped:
- nincs tipp felirat: Még nem tippeltél (1. lépés).
- olvasatod felirat: A te válaszod: igazat adsz
- nincs vélemény felirat: Még nem döntöttél (8. lépés).

### Adatok
- szakaszhatárok: 1; 3; 5; 11; 12
<!-- forrás: a lecke felosztása (tankönyvi hagyomány, nem a dráma adata): expozíció = prologosz és parodosz,
     bonyodalom = 1. epeiszodion és 1. sztaszimon (a tilalom megszegése), kibontakozás = 2–4. epeiszodion a
     kardalokkal, tetőpont = Teiresziász-jelenet (Kreón fordulata), megoldás = 5. sztaszimon és exodosz. A számok
     az egyes szakaszok első részének sorszáma (1–13). -->

<!-- Vitatott / bizonytalan pontok:
  - Fordítás: Csiky Gergely (1842–1891) fordítása, 3. kiadás, Franklin-Társulat, 1899 (Project Gutenberg 64403, a
    Google Books szkennelés átirata). Csiky halálának éve (1891. november 19.) két forrásban: en.wikipedia (Gergely
    Csiky) és Store norske leksikon (snl.no, Gergely Csiky) / Wikidata Q166952; lekérdezve: 2026-12-11. A második,
    független szövegtanú ugyanennek a kiadásnak a müncheni példánya (Bayerische Staatsbibliothek, MDZ bsb12034444):
    a kiválasztott sorokat a szkennelt képen és az MDZ szövegfelismerésében is ellenőriztük. A nyomtatott „En” (É
    ékezet nélkül, a betűtípus miatt) a PG-szövegben „Én”; az idézett sorokban más eltérés nincs. Az 519. és 520.
    sor („Hades honában…”, „Nem érdemel…”) a szkennelés szövegfelismerésében is szerepel. Az iskolában ma többnyire
    Trencsényi-Waldapfel Imre fordítását olvassák (nem közkincs: nem idézzük).
  - Ókori szerző: a „szerző † Kr. e. 406 körül” csak tájékoztató; a közkincs-állapotot a fordító † éve dönti el.
  - Sorszámok: a görög eredetiéi (Perseus, Storr 1912). Csiky fordítása nem soronként követi az eredetit, ezért a
    hely a tartalom szerint azonosított. A 572. sort („Oh kedves Haemon…”) Csiky Iszménének adja, a Perseus-szöveg
    Antigonénak – ismert vitás sorelosztás; a lecke nem idézi, a színen-listát nem érinti (mindketten a színen
    vannak).
  - A színen lévők: a görög szövegben nincs színi utasítás; a be- és kilépések Csiky kiadásának utasításai szerint.
    Vitatható: Kreón a 2. és a 4. kardal alatt a színen marad (Csiky: „Kreon hátra vonul.”, és nincs kilépés a
    4. kardal előtt) – más kiadások kiléptetik. A 13. részben a „Szolga” a görög „exangelosz” (második hírnök); egyes
    értelmezések szerint azonos az első hírnökkel.
  - „Sosem együtt”: Antigoné és Haimón tényleg nem áll együtt a színen, de nem ez az egyetlen ilyen pár (a
    táblázat a többit is megszámolja). A terv briefje csak ezt a párt említette.
  - Szereposztás: a három színész között a szerepek elosztása nem maradt fenn; a lecke egy lehetséges elosztást
    mutat, amelyet a kód a sorszám szerinti beosztáson ellenőriz. Az a gondolat, hogy Antigonét és Haimónt ugyanaz
    a színész játszhatta, csak lehetőség („színpadgyakorlati olvasat”), nem tény.
  - A harmadik színész bevezetése: Arisztotelész, Poétika 1449a (a hagyomány; más ókori forrás Aiszkhülosznak is
    tulajdonítja). A keletkezés éve (Kr. e. 442 vagy 440, „441 körül”) becslés.
  - A hármas egység: Arisztotelész csak a cselekmény egységét és az „egy napkeringés” idejét említi; a hely
    egységét a reneszánsz és a klasszicista elmélet tette szabállyá – a panel ezért mondja: „később”.
  - Értelmezésként jelölve: a kar „skálája” (6. lépés, bélyeg), a két olvasat a mátrixhoz (5.) és a hegeli /
    lelkiismereti olvasat (8.), a szerkezeti felosztás (9., bélyeg).
  - Érzékeny tartalom: a három halál egy mondatban, kép és módja nélkül; a holttestek bemutatását csak kimondjuk.
  - A „mi történik N” sorok rövid tartalmi összefoglalók (a lecke saját szövege), nem idézetek.
-->

<!-- Szakmai ellenőrzés: magyartanár (ajánlott, nem kötelező), dátum: –, ajánlás verziója: – (még nincs lektorálva:
     a két olvasat megfogalmazása, a szerkezeti felosztás, a színen-listák és a szereposztás) -->
