# Miért öröklődik együtt két tulajdonság – és miért nem mindig?
tantárgy: Biológia · évfolyam: 9–10. · témakör: 8. Egyedszintű öröklődés

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/biologia-9-10/08-ket-gen.md

  Mendel számait, a várt arányt, Sturtevant térképhelyeit, a modellnépesség paramétereit és a genomleolvasás
  költségsorát a lecke az animációban is használja (oszlopdiagram, szimuláció, térkép, hisztogram, görbe).
  A feliratokban a # jel helyére a lecke számot vagy allél-jelet ír.
-->

## Közös

### Feliratok
- modell bélyeg: modell
- vázlat bélyeg: vázlat · nem méretarányos
- kitalált bélyeg: kitalált adat
- honnan cím: Honnan tudjuk?
- tévhit címke: TÉVHIT
- valójában címke: VALÓJÁBAN
- allél jelek: A = sárga, a = zöld · B = gömbölyű, b = ráncos
- sárga gömbölyű: sárga, gömbölyű
- zöld gömbölyű: zöld, gömbölyű
- sárga ráncos: sárga, ráncos
- zöld ráncos: zöld, ráncos
- várható 16: 16 utódból várhatóan:
- arány 9331: ≈ 9 : 3 : 3 : 1
- arány 31: = 3 : 1
- szó millió: millió
- szó milliárd: milliárd
<!-- Jelölés: a 7–8/14 leckéhez igazodva A = sárga (domináns), a = zöld; B = gömbölyű (domináns), b = ráncos. Mendel
     saját jelei (A/a a mag alakjára, B/b a színére) és a mai borsós szakirodalom jelei (R/r = gömbölyű/ráncos,
     I/i = sárga/zöld) eltérnek – a lecke az iskolai betűket használja. -->

## 1. Tippelj: két tulajdonság egyszerre
Mendel borsóinál két tulajdonságot követünk: a mag **színét** (sárga A, zöld a) és **alakját** (gömbölyű B, ráncos b); a nagybetűs a domináns. A **kétszeres hibrid** mindkét génre Aa, Bb. Ha önbeporzással szaporodik, ==milyen arányban jön ki a négyféle mag?== Tippelj a gombokkal!

### Feliratok
- kérdés 1: Két tulajdonság egyszerre – milyen arányban?
- szülők sor: szülők
- F1 sor: 1. utódnemzedék: mind sárga, gömbölyű
- F2 sor: 2. utódnemzedék (önbeporzás): ?
- tipp 1: 9 : 3 : 3 : 1
- tipp 2: 3 : 1
- tipp 3: 1 : 1 : 1 : 1
- tipp kérés: Tippelj a panel gombjaival!
- tipp gomb 1: 9 : 3 : 3 : 1
- tipp gomb 2: 3 : 1
- tipp gomb 3: 1 : 1 : 1 : 1
- válasz 1: Jó tipp – ha a két gén külön kromoszómán ül.
- válasz 2: Ez is előfordul: ha a két gén szorosan egymás mellett ül.
- válasz 3: Ez akkor jön ki, ha AaBb-t aabb-vel keresztezünk.
- válasz közös: Mendel 556 magja a 9 : 3 : 3 : 1-hez állt közel. De van, amikor 3 : 1 jön ki – ez a lecke kérdése.

## 2. Független öröklődés: négyféle ivarsejt
A két gén itt két külön kromoszómapáron ül. A meiózisban a párok az egyenlítő síkjában ==egymástól függetlenül állnak be==: két elrendeződés egyformán valószínű. Így négyféle ivarsejt keletkezik, mindegyik ¼ eséllyel. A 4 × 4-es táblában 16 egyformán valószínű cella van – ebből jön a **9 : 3 : 3 : 1**.

### Feliratok
- kérdés 2: Miért éppen 9 : 3 : 3 : 1?
- elrendeződés 1: 1. elrendeződés · 50 %
- elrendeződés 2: 2. elrendeződés · 50 %
- egyenlítő: egyenlítő
- meiózis csúszka: a meiózis előrehaladása
- négy fajta: 4 fajta ivarsejt, mindegyik ¼
- tábla cím: 16 egyformán valószínű cella
- vázlat 2: vázlat: a 2. osztódás nincs külön rajzolva

## 3. Honnan tudjuk? Mendel számai
Mendel {Mendel közlése}-ban közölte: {Mendel kéttényezős} magot számolt, összesen {Mendel összesen}. A várt arányból 556 magra 312,75 : 104,25 : 104,25 : 34,75 jön. ==Tévhit, hogy pontosan ennyinek kell kijönnie==: minden mag külön „sorsolás”. A pöttyök {szimulált kísérletek} gépi kísérletet mutatnak 556-556 maggal. Mendel számai a véletlen ingadozásán belül vannak.

### Feliratok
- kérdés 3: Pontosan 9 : 3 : 3 : 1-nek kell kijönnie?
- tengely magok: magok száma
- mendel jel: Mendel (#)
- várt jel: várt
- szimulált jel: egy gépi kísérlet (556 mag)
- táblázat fej osztály: magfajta
- táblázat fej mendel: Mendel
- táblázat fej várt: várt
- táblázat fej sorsolt: # gépi kísérlet
- tévhit 3: pontosan 312,75 : 104,25 : 104,25 : 34,75-nek kell kijönnie.
- válasz 3a: Fél mag nincs! A gépi kísérletek is ingadoznak.
- benne: Mendel mind a 4 száma a gépi tartományon belül.
- kívül: Most egy Mendel-szám kilóg a gépi tartományból – ez is a véletlen.
- kísérlet csúszka: gépi kísérletek
- újra gomb: Mendel-kísérlet újra (új sorsolás)

### Adatok
- Mendel kéttényezős: 315 : 108 : 101 : 32
- Mendel összesen: 556
- várt arány: 9 : 3 : 3 : 1
- Mendel közlése: 1866
- szimulált kísérletek: 20
<!-- forrás: G. Mendel: Versuche über Pflanzen-Hybriden. Verhandlungen des naturforschenden Vereines in Brünn 4,
     3–47 (1866; az előadás 1865-ben hangzott el). A kétszeres hibrid utódai: 315 gömbölyű sárga, 101 ráncos sárga,
     108 gömbölyű zöld, 32 ráncos zöld, összesen 556 mag (angol fordítás: Druery–Bateson 1901; ellenőrizve
     2026-12-04 a Britannica „Mendelian genetics” szócikkével és az Iowa State Univ. Agronomy közzétett
     fordításával). A lecke sorrendje: sárga gömbölyű 315, zöld gömbölyű 108, sárga ráncos 101, zöld ráncos 32.
     Levezetve: 556 · 9/16 = 312,75; 556 · 3/16 = 104,25; 556 · 1/16 = 34,75 (a lecke L.checks() újraszámolja).
     A gépi kísérletek: MatRand-hash, seedelt; „Újra” új seedet ad. -->

## 4. Kapcsoltság: két gén egy kromoszómán
Mi van, ha a két gén **ugyanazon a kromoszómán** ül? Akkor együtt mozognak: a meiózisban csak AB és ab ivarsejt lesz. Ez a **kapcsoltság**. ==A tábla 2 × 2-esre zsugorodik, és 3 : 1 jön ki==, mintha egyetlen gén volna. Morgan {Morgan kapcsoltság}-ben ecetmuslicákon látta ezt.

> megjegyzés: A gombokkal válthatsz a két eset között.

### Feliratok
- kérdés 4: Mi van, ha a két gén egy kromoszómán ül?
- külön gomb: Két külön kromoszómán
- együtt gomb: Egy kromoszómán (kapcsolt)
- kapcsolt cím: egy pár, rajta mindkét gén
- csak két fajta: csak 2 fajta ivarsejt: AB és ab
- morgan: Morgan (#): muslicákban egyes jellegpárok együtt maradtak – a génjeik egy kromoszómán ülnek.

### Adatok
- Morgan kapcsoltság: 1911
<!-- forrás: T. H. Morgan: Random segregation versus coupling in Mendelian inheritance. Science 34, 384 (1911) – itt
     javasolja, hogy az együtt öröklődő jellegek génjei egy kromoszómán, egymáshoz közel ülnek. Előzmény: a fehér szemű
     hím (Morgan 1910, Science 32, 120–122). Nobel-díj: 1933. -->

## 5. Átkereszteződés és géntérkép
A meiózisban a párok kromatidái darabot cserélhetnek: ez az **átkereszteződés**. Ha a csere a két gén közé esik, **rekombináns** (Ab, aB) ivarsejt lesz. ==Minél messzebb a két gén, annál gyakoribb.== Közel: 1 % rekombináció = 1 **centimorgan** (cM). Messze a mért arány lemarad, legfeljebb 50 %.

> megjegyzés: Tippelj: mi lesz, ha a két gén nagyon közel van?

### Feliratok
- kérdés 5: Miért nem marad mindig együtt a két gén?
- távolság csúszka: a két gén távolsága (cM)
- kromatidák: 4 kromatida (2 pár testvérkromatida)
- csere jel: átkereszteződés
- rekombináns: rekombináns!
- szülői: szülői
- ivarsejtek ebből: ebből a 4 ivarsejt:
- tengely távolság: távolság (cM)
- tengely rekomb: rekombináció (%)
- egyenes jel: 1 % = 1 cM
- görbe jel: mért arány (kettős cserék)
- most jel: # cM → # %
- sturtevant cím: Sturtevant (#): az első géntérkép, ecetmuslica X-kromoszómája
- st y: sárga test
- st w: fehér szem
- st v: cinóber szem
- st m: kis szárny
- st r: satnya szárny
- sturtevant mért: sárga test – satnya szárny: összeadva # cM, mérve csak #
- egység cM: cM

### Adatok
- Sturtevant térkép: 1913
- Sturtevant térképhelyek: 0,0; 1,0; 30,7; 33,7; 57,6 cM
- sárga–satnya mért rekombináció: 37,6 %
<!-- forrás: A. H. Sturtevant: The linear arrangement of six sex-linked factors in Drosophila, as shown by their mode of
     association. Journal of Experimental Zoology 14, 43–59 (1913), 1. ábra és 3. táblázat (ellenőrizve 2026-12-04 a
     cikk táblázatainak közzétett reprodukcióján). Sturtevant jelei: B = sárga test (yellow), C/O = fehér/eozin szem
     (white, egy helyen), P = cinóber szem (vermilion), R = kis szárny (miniature), M = satnya szárny (rudimentary);
     helyük: 0,0 · 1,0 · 30,7 · 33,7 · 57,6. A B–M távolság a részekből összeadva 57,6, a közvetlenül mért keresztezési
     arány 37,6 % (a kettős cserék miatt kisebb). Egység: Sturtevant 1 % keresztezést vett egy egységnek; a
     „centimorgan” nevet később (Haldane, 1919) kapta. A térképet 1911 végén rajzolta, 1913-ban közölte. -->

## 6. Családfa: nyomozás a jelekből
A **családfa** szabványos jelei: négyzet a férfi, kör a nő, a kitöltött jel az érintett. Itt egy kitalált család egy **lappangó** (recesszív) jelleget örököl. ==Két nem érintett szülőnek lehet érintett gyereke: mindketten hordozók (Aa).== Kattints a jelekre, és add meg a genotípusokat – a vászon jelzi az ellentmondást!

### Feliratok
- kérdés 6: Kitől örökölte – és ki a hordozó?
- jelmagyarázat: Jelmagyarázat
- jel férfi: férfi
- jel nő: nő
- jel érintett: érintett (aa)
- jel hordozó: hordozó (Aa)
- jel pár: pár · leszármazottak
- jel A_: A_ = AA vagy Aa
- kattints: Kattints egy jelre: ? → AA → Aa → aa → A_
- ok jel: rendben
- hiba jel: ellentmondás
- bizonytalan jel: nem biztos / pontosítható
- pontosítható: #: a családfából eldönthető, hogy AA vagy Aa – pontosítsd!
- nem dönthető: #: AA is, Aa is lehet – a jelekből nem dönthető el.
- hiba fenotípus: # érintett, ezért csak aa lehet.
- hiba ép: # nem érintett, tehát van A allélja.
- hiba szülő: # gyereke aa, ezért # nem lehet AA.
- hiba gyerek: # szülei ezt nem adhatják.
- kész: Kész! Minden genotípus kikövetkeztetve.
- megoldás gomb: Mutasd a megoldást
- törlés gomb: Törlés
<!-- kitalált példa -->

## 7. Sok gén és a környezet
A testmagasságot nem egy gén szabja meg: {magasság génváltozatai} génváltozat hat rá, mindegyik kicsit, és a környezet (táplálkozás, betegségek) is. ==Sok kis hatás összeadódik: harang alakú eloszlás lesz.== Az **örökölhetőség** azt méri, hogy egy népességen belüli különbségek mekkora része genetikai: **populációs mérőszám**, nem egyéni arány.

### Feliratok
- kérdés 7: Ha a magasság öröklődik, miért nem 3 : 1?
- gén csúszka: gének száma
- környezet csúszka: a környezet szórása (cm)
- tengely magasság: magasság (cm)
- tengely fő: fő
- örökölhetőség kiírás: örökölhetőség ebben a modellnépességben: # %
- képlet szöveg: genetikai szórásnégyzet ÷ teljes szórásnégyzet
- egy gén: 1 gén: 3 külön csoport – nem „átlagolódik”
- tévhit 7: 80 % örökölhetőség = a magasságom 80 %-a a génjeimtől.
- válasz 7: Az örökölhetőség a különbségek megoszlása egy népességben. Egy emberre nincs értelme, és ha a környezet változik, az értéke is változik – a gének maradhatnak ugyanazok.
- valódi: Ikervizsgálatok, jól táplált népességek: #
- modellnép: kitalált modellnépesség: # fő

### Adatok
- magasság génváltozatai: kb. 12 000
- testmagasság örökölhetősége: kb. 80 %
- modell átlag: 170 cm
- modell genetikai szórás: 6 cm
- modell környezeti szórás: 3 cm
- modellnépesség: 4000
<!-- forrás: K. Silventoinen és mtsai: Heritability of adult body height: a comparative study of twin cohorts in eight
     countries. Twin Research 6, 399–408 (2003): férfiak 0,87–0,93, nők 0,68–0,84 (jól táplált, nyugati népességek);
     A. Jelenkovic és mtsai, eLife 5, e20320 (2016): 40 ikerkohorsz, kb. 0,69–0,84 (férfi), 0,53–0,78 (nő). „Kb. 80 %”
     ennek a tartománynak a közepe. Génváltozatok: L. Yengo és mtsai: A saturated map of common genetic variants
     associated with human height. Nature 610, 704–712 (2022): 12 111 független SNP, kb. 7209 genomszakaszban.
     A modellnépesség kitalált: n egyforma hatású gén (allélgyakoriság 0,5, additív, BioGene 'add'), a genetikai
     szórás n-től függetlenül 6 cm, a környezet normális eloszlású. Levezetve: 6² / (6² + 3²) = 36/45 = 80 % – a lecke
     L.checks() újraszámolja, és a sorsolt népesség szórásnégyzetét is összeveti vele. -->

## 8. Genomtól a gyógyításig
Egy emberi genom leolvasása 2001-ben kb. 95 millió dollár volt, ma néhány száz. A **személyre szabott gyógyítás** ezt használja: egyes gyógyszerek lebontása génváltozatonként eltér, ezért ==a génvizsgálat alapján igazítják az adagot==. A **bioinformatika** számítógéppel elemzi a genomokat – például kapcsoltsággal keresi a betegségek génjeit.

### Feliratok
- kérdés 8: Mire jó, ha ismerjük a genomunkat?
- év csúszka: év
- tengely év: év
- tengely költség: egy genom leolvasása (dollár)
- költség most: #: kb. # dollár
- olcsóbb: 2001-hez képest kb. #-szer olcsóbb
- hgp: Humán Genom Program (1990–#): kb. # dollár – az egész program
- gyógyítás cím: Személyre szabott gyógyítás
- gyógyítás szöveg: Ugyanaz a gyógyszer-adag az egyik génváltozattal túl erős, a másikkal gyenge lehet. Néhány gyógyszernél ezért előbb a genotípust nézik meg.
- kapcsoltság cím: Bioinformatika: kapcsoltságelemzés
- kapcsoltság szöveg: Ha egy betegség a családfában mindig egy ismert DNS-jelzővel együtt öröklődik, a gén a jelző közelében van – mint az 5. lépés két génje.

### Adatok
- genom költsége: 2001: 95 263 072 · 2002: 61 448 422 · 2003: 40 157 554 · 2004: 18 519 312 · 2005: 13 801 124 · 2006: 10 474 556 · 2007: 7 147 571 · 2008: 342 502 · 2009: 70 333 · 2010: 29 092 · 2011: 7743 · 2012: 6618 · 2013: 5096 · 2014: 5731 · 2015: 1245 · 2017: 1015 · 2018: 1232 · 2019: 993 · 2020: 645 · 2021: 851 · 2022: 525
- HGP költsége: kb. 2,7 milliárd dollár
- HGP vége: 2003
<!-- forrás: NHGRI: DNA Sequencing Costs: Data (Wetterstrand KA, genome.gov/sequencingcostsdata), adattábla
     Sequencing_Cost_Data_Table_May2022.xls, frissítve 2023-05-16, letöltve 2026-12-04. „Cost per Genome”, USD, az év
     szeptemberi/októberi értéke (2016-ban nincs; 2017-től februári). 2001. 09.: 95 263 072; 2022. 02.: 525. Ez a
     költség a leolvasás közvetlen költsége (gép, vegyszer, munka), nem tartalmazza az elemzést. A Humán Genom Program
     teljes amerikai finanszírozása kb. 2,7 milliárd dollár (1991-es dollár; NHGRI: The Cost of Sequencing a Human
     Genome), ebben minden egyéb kutatás is benne van – ezért a lecke külön sorban mutatja, nem a görbén.
     A személyre szabott adagolás példái: CPIC-irányelvek (Clinical Pharmacogenetics Implementation Consortium,
     cpicpgx.org), pl. tiopurinok – TPMT/NUDT15, fluoropirimidinek – DPYD; a lecke gyógyszernevet nem ír (terv 5.8).
     Kapcsoltságelemzés: D. Botstein és mtsai, Am. J. Hum. Genet. 32, 314–331 (1980); az első így talált betegséghez kötött
     jelző: Gusella és mtsai, Nature 306, 234–238 (1983). -->

## 9. Összefoglalás
Két gén **külön kromoszómán** függetlenül öröklődik: 9 : 3 : 3 : 1. **Egy kromoszómán** együtt marad, kivéve, ha átkereszteződés választja szét – ==a rekombináció gyakoriságából géntérkép rajzolható==. A családfa jeleiből genotípus következtethető ki. A legtöbb tulajdonság sok gén és a környezet közös műve.

### Feliratok
- összegzés cím: Két gén – együtt vagy külön?
- ö1: független
- ö1 x: külön kromoszóma: 9 : 3 : 3 : 1
- ö2: kapcsolt
- ö2 x: egy kromoszóma: 3 : 1
- ö3: átkereszteződés
- ö3 x: 1 % rekombináció = 1 cM
- ö4: családfa
- ö4 x: jelekből genotípus
- ö5: sok gén
- ö5 x: harang alakú eloszlás, örökölhetőség
- ö fő: Minél közelebb ül két gén egy kromoszómán, annál ritkábban válik el – ebből rajzolta meg Sturtevant az első géntérképet.
- idővonal mendel: Mendel: 9 : 3 : 3 : 1
- idővonal morgan: Morgan: kapcsoltság
- idővonal sturtevant: Sturtevant: géntérkép
- idővonal hgp: az emberi genom
- idővonal mai: genom néhány száz dollárért

<!-- Vitatott / bizonytalan pontok:
- Mendel adatai „túl jók”? R. A. Fisher (1936) szerint Mendel számai gyanúsan közel vannak a várthoz; a későbbi
  elemzések (pl. Hartl és Fairbanks 2007) szerint a vád nem áll meg vagy erősen túlzó. A lecke csak azt mutatja meg,
  hogy Mendel kéttényezős számai a véletlen ingadozáson belül vannak – a vitát nem dönti el (tanári kitekintés).
- Örökölhetőség: a kb. 80 % ikervizsgálatokból jön, és népességenként, nemenként eltér (kb. 0,5–0,9). A SNP-alapú
  becslések kisebbek (a „hiányzó örökölhetőség” vitája).
- Családfa-jelek: a lecke a hagyományos jeleket használja (négyzet: férfi, kör: nő, kitöltés: érintett, pont:
  hordozó). Az NSGC 2022-es ajánlása (Bennett és mtsai, J. Genet. Couns. 31, 1238–1248) a jeleket a nemi
  identitáshoz köti, és rombuszt is használ – ez a lecke szintjén nem jelenik meg.
-->

<!-- Modell-egyszerűsítések és források:
- 2. és 4. lépés: a meiózis vázlat – a két osztódásból az első látszik; a kromoszómák két testvérkromatidával, a gének
  helye sávként (BioGene.chromo, két hívással). A pároknak csak a két követett génje látszik.
- 5. lépés: az átkereszteződés rajzán egyszerre egy csere látszik, a helye seedelt véletlen (vázlat). A rekombináció
  és a térképtávolság kapcsolata modell: Haldane-féle térképfüggvény, r = ½ · (1 − e^(−2d/100)) – interferencia
  nélkül; közel r ≈ d (1 % = 1 cM), messze r → 50 %. A tábla a kapcsolt (AB/ab) kétszeres hibrid önbeporzását mutatja
  azonos rekombinációval mindkét ivarban (muslicában a hímben nincs átkereszteződés – a lecke ezt nem részletezi).
  Levezetve: q = (1 − r)/2; P(aabb) = q², P(A_bb) = P(aaB_) = ¼ − q², P(A_B_) = ½ + q² (r = 0: 12 : 0 : 0 : 4 → 3 : 1;
  r = 0,5: 9 : 3 : 3 : 1); a lecke L.checks() a tábla celláiból is összeadja.
- 6. lépés: kitalált család, betegségnév nélkül (autoszomális recesszív öröklésmenet), „kitalált adat” bélyeggel.
- 7. lépés: kitalált modellnépesség (lásd fent); nincs nem, életkor, csoport – csak a változatosság alakja.
- 8. lépés: NHGRI költségsor (lásd fent); a 2016-os érték hiányzik a táblából.
- Levezetett számok (2026-12-04, Python és L.checks()): 312,75 / 104,25 / 104,25 / 34,75; 80 %; 95 263 072 / 525 ≈
  181 600-szoros csökkenés 2001 és 2022 között.
-->
