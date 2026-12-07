# Mennyi marad a 100 euródból, ha oda-vissza váltod?
tantárgy: Földrajz · évfolyam: 7–8. · témakör: 8. Életünk és a gazdaság: a pénz és a munka világa

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/foldrajz-7-8/16-valuta.md
  A számok az animációt is vezérlik: a példaárfolyamok (3–5. lépés), a pénz körútja és a pénztárca (4. lépés), a két
  ajánlat görbéi (5. lépés), az EKB-árfolyamgörbe (6. lépés), a kirándulás költségterve (7. lépés) mind innen jönnek.
  Valódi adat: az EKB éves átlagai és a napi referenciaárfolyam (2. és 6. lépés). Kitalált: a pénzváltó árfolyamai, a
  két ajánlat és a kirándulás tételei (lásd a végén).
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: nézzük meg
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- példa bélyeg: példa
- vázlatos bélyeg: vázlatos
- modell bélyeg: modell
- becslés bélyeg: becslés
- forrás jel: forrás
- rekonstrukció jel: rekonstrukció
- monda jel: monda
- illusztráció: illusztráció
- euró jel: €
- forint jel: Ft
- pénzváltó: pénzváltó
- vétel röviden: vétel
- eladás röviden: eladás
- euró bankjegy: # €
- forint bankjegy: # Ft

### Adatok
<!-- kitalált példa -->
<!-- forrás (az alábbiakra): kitalált, kerek példa (terv 16 brief, „Döntés”: vételi 385, eladási 410 Ft/€, kb. 6 % rés). A két árfolyam közepe (397,5 Ft/€) a 2025-ös EKB-éves átlag (397,77 Ft/€) közelében van, ezért valószerű; a mai (2026. decemberi) középárfolyam ennél alacsonyabb (2. lépés). A valódi rés váltónként, valutánként és naponta más – a lecke ezt kimondja. Valódi szolgáltató árfolyamát nem idézzük. Lekérdezve: 2026-12-07. -->
- kiinduló összeg: 100 €
- vételi árfolyam: 385 Ft/€
- eladási árfolyam: 410 Ft/€

## 1. Tippelj: mennyi marad?
Nyárról megmaradt {kiinduló összeg}. Itthon egy pénzváltóban forintra váltod, aztán meggondolod magad, és visszaváltod euróra. Szerinted mennyi euród lesz? Tippelj!

==Csak kb. {maradék egy kör után} marad: a két váltás kb. 6 eurót „leharapott”.== Hová lett a pénz? Ezt nézzük meg.

### Feliratok
- tipp1 kérdés: Mennyi euród lesz a két váltás után?
- tipp1 100: 100 €
- tipp1 95: 95 €
- tipp1 90: 90 €
- tipp1 80: 80 €
- kör kezdet: oda: euró → forint
- kör vég: vissza: forint → euró
- válasz 1: marad: #
- elveszett 1: elveszett: #
- forrás 1: Árfolyamok: kitalált, kerek példa (a 2025-ös EKB-átlag körül) · bankjegyek: vázlatos jelkép

### Adatok
- maradék egy kör után: 93,90 €
<!-- forrás: levezetett: 100 € × 385 Ft/€ = 38 500 Ft; 38 500 Ft / 410 Ft/€ = 93,902… € ≈ 93,90 € (a lecke L.checks()-e újraszámolja), 2026-12-07 -->

## 2. Valuta, deviza, árfolyam
A **pénz** az, amivel fizetünk, és amiben értéket tartunk. A külföldi pénz neve készpénzben **valuta**, bankszámlán **deviza**. ==Az árfolyam megmutatja, hány forintot ér egy euró.== Az Európai Központi Bank (EKB) és a Magyar Nemzeti Bank minden munkanapon közzéteszi a hivatalos **középárfolyamot**.

> megjegyzés: Feladat: nézd meg a mai árfolyamot!

### Feliratok
- valuta cím: valuta
- valuta sor: készpénz: bankjegy, érme
- deviza cím: deviza
- deviza sor: számlapénz: kártya, utalás
- árfolyam cím: árfolyam
- árfolyam sor: 1 € = #
- árfolyam dátum: EKB-középárfolyam
- számolás cím: Mennyit ér a 100 €?
- számolás sor: # € × # = #
- számolás megjegyzés: középárfolyamon, váltási díj nélkül
- tévhit 2: „A valuta és a deviza ugyanaz.”
- cáfolat 2: valuta = készpénz, deviza = számlapénz
- honnan típus: Honnan tudjuk?
- honnan cím: Az EKB referenciaárfolyama
- honnan ki: Ki közli?
- honnan ki v: az Európai Központi Bank
- honnan mikor: Mikor?
- honnan mikor v: minden munkanap, kb. 14:10-es állapot
- honnan hogyan: Hogyan?
- honnan hogyan v: a jegybankok napi egyeztetése
- honnan hol: Hol nézhető meg?
- honnan hol v: az EKB és az MNB honlapján
- forrás 2: Forrás: ECB statistics (EXR, napi referenciaárfolyam) · bankjegy, kártya: vázlatos jelkép

### Adatok
<!-- forrás (az alábbiakra): ECB Data Portal, EXR.D.HUF.EUR.SP00.A (Hungarian forint/Euro, ECB reference exchange rate, 2.15 pm C.E.T.), data-api.ecb.europa.eu, lekérdezve: 2026-12-07; felhasználás: „Source: ECB statistics”, változtatás nélkül. A 2026. december 1–7. napi értékei 368,55–369,65 Ft/€ között voltak. -->
- friss árfolyam: 369,35 Ft/€ (2026, frissítendő)
- friss árfolyam napja: 2026. december 7.

## 3. Két árfolyam: vételi és eladási
A pénzváltó két árfolyamot ír ki. A **vételi** árfolyamon megveszi tőled az eurót, az **eladási** árfolyamon eladja neked. ==A vételi kisebb: a különbség az árrés, ebből él a váltó.== A **valutaváltás** tehát nem ingyenes. Ezek a számok kitaláltak, de a valódi táblákon is két szám áll. Kattints!

> megjegyzés: Kártyás fizetésnél is van átváltás.

### Feliratok
- tábla cím: Pénzváltó – kitalált tábla
- tábla valuta: valuta
- tábla vétel: vételi
- tábla eladás: eladási
- tábla euró: euró (EUR)
- közép jel: közép: #
- árrés jel: árrés: # Ft
- gomb eladok: Eurót adok el
- gomb veszek: Eurót veszek
- kattints 3: Kattints egy gombra a panelen!
- eladok sor 1: te adsz: 1 €
- eladok sor 2: a váltó ad: #
- eladok sor 3: a vételi árfolyam számít
- veszek sor 1: te adsz: #
- veszek sor 2: a váltó ad: 1 €
- veszek sor 3: az eladási árfolyam számít
- nézőpont: A nevet a váltó szemszögéből adják!
- forrás 3: Árfolyamok: kitalált, kerek példa · a valódi rés váltónként és naponta más

## 4. A pénz körútja
Kövesd a {kiinduló összeg}-t! Forintra váltva {forint egy váltás után} lesz belőle, visszaváltva {maradék egy kör után}. ==Minden váltásnál az árrés leharap egy darabot: oda-vissza kb. 6 %.== A bal oldali tartály mutatja, mennyit ér a pénzed középárfolyamon. Nyomd meg: „Még egy kör”!

### Feliratok
- állomás eleje: nálad van
- állomás közepe: forintra váltva
- állomás vége: euróra visszaváltva
- váltás 1: vételi: #
- váltás 2: eladási: #
- kör jel: #. kör
- pénztárca: a pénzed értéke (€)
- pénztárca érték: középárfolyamon
- váltó kassza: a váltónál maradt (€)
- árrés nyíl: árrés
- napló cím: Mennyi euród van?
- napló kezdet: kezdetben
- napló sor: #. kör után
- tévhit 4: „Oda-vissza váltva ugyanannyi marad.”
- cáfolat 4: körönként kb. 6 % elvész
- gomb kör: Még egy kör
- gomb újra 4: Újra
- forrás 4: Modell kitalált, kerek példaárfolyammal · forintra kerekítve

### Adatok
- forint egy váltás után: 38 500 Ft
<!-- forrás: levezetett: 100 € × 385 Ft/€ = 38 500 Ft (a lecke L.checks()-e újraszámolja), 2026-12-07 -->

## 5. „Díjmentes” váltás?
Két kitalált ajánlat. Az „A” kisebb réssel dolgozik, de minden váltásért {A díja} díjat kér. A „B” díjmentes, viszont nagyobb a rése. ==A díjmentes váltás sem ingyenes: az ára a résben van.== Melyik jobb, ha {tipp összeg}-t veszel? Tippelj, aztán húzd a csúszkát!

### Feliratok
- tipp5 kérdés: Melyik ajánlat olcsóbb, ha 50 eurót veszel?
- tipp5 A: „A”: kis rés + díj
- tipp5 B: „B”: díjmentes
- ajánlat A: „A”: eladási #, díj #
- ajánlat B: „B”: eladási #, díjmentes
- grafikon 5 cím: Mennyibe kerül maga a váltás?
- grafikon 5 y: Ft
- grafikon 5 x: ennyi eurót veszel (€)
- grafikon 5 magyarázat: amennyivel többet fizetsz, mint középárfolyamon
- vonal A: „A”
- vonal B: „B”
- fordulópont: # felett az „A” olcsóbb
- csúszka összeg: Összeg
- összeg kiírás: # €
- fizetsz A: „A”-nál fizetsz: #
- fizetsz B: „B”-nél fizetsz: #
- olcsóbb A: az „A” olcsóbb, ennyivel: #
- olcsóbb B: a „B” olcsóbb, ennyivel: #
- egyforma: a kettő ugyanannyi
- tévhit 5: „A díjmentes váltás ingyenes.”
- cáfolat 5: a díj a résbe van építve
- forrás 5: Ajánlatok: kitalált, kerek példa · középárfolyam: a két példaárfolyam közepe

### Adatok
<!-- kitalált példa -->
<!-- forrás (az alábbiakra): kitalált, kerek példa (terv 16 brief, 5. lépés: „kisebb rés + díj vagy nagyobb rés + díj nélkül – melyik jobb 50 €-nál és 500 €-nál?”). A „B” ajánlat a 3. lépés példaárfolyamát (410 Ft/€) használja. Levezetett: a két ajánlat 1000 Ft / (410 − 405) Ft/€ = 200 €-nál egyforma (L.checks()), 2026-12-07. -->
- A eladási árfolyam: 405 Ft/€
- A díja: 1000 Ft
- tipp összeg: 50 €
- nagy összeg: 500 €

## 6. Az árfolyam változik
A görbe az EKB éves átlagait mutatja: 2008 óta egy euró forintban mért ára több mint másfélszeresére nőtt. ==Ha egy euróért több forint kell, a forint gyengült.== Egy {példaár euróban}-s szállás euróban ugyanannyi, forintban viszont az évtől függ. Húzd az évcsúszkát! 2026-ban a forint erősödött.

### Feliratok
- grafikon 6 cím: Hány forint egy euró? (éves átlag)
- grafikon 6 y: Ft/€
- friss pont: 2026. dec. 7.: #
- csúszka év: Év
- év kiírás: #
- napi jel: napi érték
- összeg cím: Egy #-s szállás forintban
- összeg sor: #: #
- gyengült jel: a forint gyengült
- erősödött jel: erősödött
- forrás 6: Forrás: ECB statistics (EXR, éves átlag 2008–2025; napi: 2026. dec. 7.)

### Adatok
- EUR/HUF éves átlag: 2008: 251,51 · 2009: 280,33 · 2010: 275,48 · 2011: 279,37 · 2012: 289,25 · 2013: 296,87 · 2014: 308,71 · 2015: 310,00 · 2016: 311,44 · 2017: 309,19 · 2018: 318,89 · 2019: 325,30 · 2020: 351,25 · 2021: 358,52 · 2022: 391,29 · 2023: 381,85 · 2024: 395,30 · 2025: 397,77 Ft/€
<!-- forrás: ECB Data Portal, EXR.A.HUF.EUR.SP00.A (Hungarian forint/Euro, ECB reference exchange rate, éves átlag), data-api.ecb.europa.eu, lekérdezve: 2026-12-07; felhasználás: „Source: ECB statistics”, változtatás nélkül, két tizedesre kerekítve. Frissítendő: a 2026-os éves átlag 2027 elején jelenik meg. -->
- példaár euróban: 100 €
<!-- forrás: kitalált, kerek példaár (egy szállás ára euróban), 2026-12-07 -->

## 7. Osztálykirándulás költségterve
Kitalált terv: két éjszaka Bécsben. A busz forintban, a szállás és a belépők euróban fizetendő. A **családi költségvetés** is így készül: bevétel és kiadás egy mérlegen. ==Ha drágul az euró, a terv hiányba billenhet.== Húzd a csúszkákat!

### Feliratok
- mérleg cím: Kétéjszakás kirándulás Bécsbe (kitalált)
- bevétel: bevétel
- kiadás: kiadás
- tétel szülők: szülők befizetése
- tétel osztálypénz: osztálypénz
- tétel süti: sütivásár
- tétel busz: busz (forintban)
- tétel szállás: szállás (euróban)
- tétel belépők: belépők (euróban)
- többlet: többlet: #
- hiány: hiány: #
- euró cím: Az euróban fizetett rész
- euró sor: # × # = #
- fordul cím: A terv eddig az árfolyamig bírja:
- fordul érték: #
- skála cím: árfolyam (Ft/€)
- most jel: most
- rendben: rendben, van tartalék
- szűkös: még rendben, de kevés a tartalék
- billen: hiány – nem fér bele!
- csúszka árfolyam: Árfolyam
- árfolyam kiírás: # Ft/€
- csúszka létszám: Létszám
- létszám kiírás: # fő
- csúszka szállás: Szállás egy éjre, fejenként
- szállás kiírás: # €
- forrás 7: Kitalált terv kerek számokkal · az árfolyam a csúszkán állítható

### Adatok
<!-- kitalált példa -->
<!-- forrás (az alábbiakra): kitalált, kerek példa (terv 16 brief, 7. lépés: „a kirándulás tételei – kitalált példa”). A „szűkös tartalék” határa: ha a többlet az euróban fizetett rész 5 %-ánál kisebb, a jelző sárga. Levezetett (alapállapot): euróban 26 × (2 × 28 + 22) = 2028 €, 400 Ft/€-on 811 200 Ft; kiadás 1 331 200 Ft, bevétel 1 376 000 Ft, többlet 44 800 Ft; a terv kb. 422 Ft/€-ig bírja (L.checks()), 2026-12-07. -->
- létszám: 26 fő
- szülői befizetés fejenként: 46 000 Ft
- osztálypénz: 120 000 Ft
- sütivásár: 60 000 Ft
- busz: 520 000 Ft
- szállás fejenként egy éjre: 28 €
- éjszakák: 2 éj
- belépők fejenként: 22 €
- tervezési árfolyam: 400 Ft/€
- szűkös tartalék: 5 %

## 8. Miért van árfolyam?
A forintot a Magyar Nemzeti Bank, az eurót az EKB bocsátja ki. A kettő a devizapiacon cserél gazdát. ==Ha sokan keresik az eurót, drágul; ha sokan kínálják, olcsóbb lesz.== Ebben a kereskedelem, a turizmus és a kamatok is számítanak: a világ gazdasága összefügg. Az euróövezet országai között nincs váltás.

### Feliratok
- kínálat cím: eurót kínálnak
- kínálat 1: export: külföldre eladott áru
- kínálat 2: ide érkező turisták
- kereslet cím: eurót keresnek
- kereslet 1: import: külföldről vett áru
- kereslet 2: külföldre utazók
- gomb export: Több export
- gomb utazás: Több külföldi utazás
- gomb alap 8: Egyensúly
- euró drágul: az euró drágul: több forint kell érte
- euró olcsóbb: az euró olcsóbb lesz: a forint erősödik
- egyensúly jel: kereslet = kínálat
- tévhit 8: „Az árfolyamot a bank dönti el.”
- cáfolat 8: a piac alakítja, a váltó csak a rést teszi hozzá
- euróövezet: Ausztria → Németország: nincs váltás (euróövezet)
- forrás 8: Vázlatos kép: a valódi árfolyamot sok tényező együtt alakítja

## 9. Összefoglalás: három szabály
Rakd sorba a lánc kártyáit! ==Két árfolyam → árrés → minden váltás veszteség → csak egyszer, átgondoltan válts.== A három szabály: a vételi és az eladási árfolyam különbözik; a fölösleges váltás pénzbe kerül; a költségtervben legyen árfolyam-tartalék. Hol van még ilyen? A használtkönyv-boltban is.

### Feliratok
- hely 1: 1.
- hely 2: 2.
- hely 3: 3.
- hely 4: 4.
- hely 5: 5.
- k két: két árfolyam: vételi < eladási
- k rés: a különbség az árrés
- k harap: minden váltásnál elvész egy rész
- k kör: oda-vissza: kb. 6 % veszteség
- k egyszer: csak egyszer, átgondoltan válts
- gomb megoldás: Megoldás
- gomb újra: Újra
- szabály cím: Három szabály
- szabály 1: 1. A vételi és az eladási árfolyam különbözik.
- szabály 2: 2. A fölösleges oda-vissza váltás pénzbe kerül.
- szabály 3: 3. A költségtervben legyen árfolyam-tartalék.
- hol cím: Hol van még ilyen?
- hol sor 1: A használtkönyv-bolt is olcsóbban veszi meg
- hol sor 2: a könyvedet, mint amennyiért eladja.

<!--
  Vitatott / bizonytalan pontok:
  - A készpénzes valutaváltás valódi vételi–eladási rése: hivatalos, friss, összesítő forrás nincs (a terv szerint egy
    2010-es vizsgálat valutánál 5–7 %-ot talált – ellenőrizetlen, a lecke nem közli). A lecke kerek, kitalált példát
    használ („példa” bélyeg), és kimondja, hogy a valódi rés váltónként, valutánként és naponta más.
  - A tranzakciós illetéket és az egyéb díjakat a lecke nem tárgyalja; az 5. lépés „díja” egy kitalált, váltásonkénti
    fix díj.
  - Kártyás fizetés: egy semleges mondat (3. lépés, megjegyzés), ajánlás és szolgáltatónév nélkül. Ha a tanár ennél
    többet mond róla, pénzügyi oktató lektorálása ajánlott (terv 2. fejezet: „ajánlott, nem kötelező”).
  - A 8. lépés kereslet–kínálat képe vázlatos: a forint árfolyamát a kereskedelem és a turizmus mellett a kamatok, a
    befektetők várakozásai és a jegybank döntései is alakítják; a lecke ezt egy mondatban kimondja, számot nem ad.
  - Az EKB „referenciaárfolyama” középárfolyam jellegű tájékoztató árfolyam; az MNB saját hivatalos árfolyamot közöl
    (a kettő kissé eltérhet). A lecke az EKB-sort használja, mert a felhasználási feltétele egyértelmű („Source: ECB
    statistics”); az MNB-t csak megnevezi.
  - TERVHIBA (kiegészítve): a terv adatsora 2025-tel zárul (397,77 Ft/€). 2026 decemberében az EKB napi
    referenciaárfolyama kb. 369 Ft/€, vagyis 2026-ban a forint jelentősen erősödött. A lecke a 2026. december 7-i napi
    értéket külön pontként mutatja („napi érték”), és a panel kimondja, hogy 2026-ban a forint erősödött. A példaárfolyam
    (385/410) ezért a 2025-ös átlaghoz illik, nem a mai árhoz – a forrássor ezt jelzi.

  Modell-egyszerűsítések és források:
  - Pénz körútja (4. lépés, FoldBudget): két készlet – a pénzed értéke középárfolyamon (€) és a váltónál maradt árrés
    (€); egy áram, az árrés. A k-adik váltás (k = 0, 1, …) a [k, k + 1) időszakban egyenletesen viszi át a veszteséget:
    forintra váltásnál az érték (1 − 385 / 397,5)-ed részét, euróra váltásnál az (1 − 397,5 / 410)-ed részét. Rögzített
    lépés 0,01, 10 váltás (5 kör); a mérleget a FoldBudget.check ellenőrzi (L.checks()). Egy kör után az érték pontosan
    100 × 385 / 410 = 93,90 €. A kiírt forintösszeg egész forintra kerekítve (a valóságban a készpénzt 5 forintra
    kerekítik – elhanyagolva).
  - Két ajánlat (5. lépés): „A”: 405 Ft/€ + 1000 Ft díj váltásonként; „B”: 410 Ft/€, díj nélkül. A „váltás ára” =
    a fizetett forint − az összeg × 397,5 Ft/€ (a 3. lépés példaárfolyamainak közepe).
  - Árfolyam-idősor (6. lépés): EKB éves átlagok 2008–2025 (EXR.A.HUF.EUR.SP00.A), két tizedesre kerekítve; a 2026-os
    pont egyetlen napi érték (2026. december 7.), nem éves átlag. A „100 €-s szállás” csak az árfolyam hatását mutatja
    (az euróban mért árak változását, az inflációt elhanyagolja – a panel ezt „euróban ugyanannyi” alakban mondja).
  - Költségterv (7. lépés): bevétel = létszám × befizetés + osztálypénz + sütivásár; kiadás = busz + létszám × (éjszakák ×
    szállás + belépők) × árfolyam. A kísérők költsége, a biztosítás, az étkezés és a váltás árrése elhanyagolva. A
    „meddig bírja” árfolyam: (bevétel − busz) / (az euróban fizetett rész).
  - Bankjegyek: saját, vázlatos jelkép, nem valódi bankjegykép (terv 16 brief, Buktatók).

  Tanterv-kapcsolat: „Adatgyűjtés internetről valutaárfolyamokkal kapcsolatosan” (2., 6. lépés), „Osztálykirándulás
  költségtervének elkészítése csoportmunkában” (7. lépés). Nem ismétli: föld 9–10/14 (költségvetés, kamatos kamat,
  hitel), matek 7–8/05 (bankszámla, kamat).
-->
