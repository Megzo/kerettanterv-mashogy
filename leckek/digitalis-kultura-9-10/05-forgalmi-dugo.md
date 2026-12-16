# Honnan jön a dugó, ha senki sem okozza? – szimuláció, objektum, paraméter, kezdőérték
tantárgy: Digitális kultúra · évfolyam: 9–10. · témakör: 1. Algoritmizálás, formális programozási nyelv használata

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-9-10/05-forgalmi-dugo.md

  A programok soronként feliratok („osz 01” = az osztály 1. sora, „fo” = a főprogram, „m” = a mérés). Egy sor
  legfeljebb 40 karakter; a sor eleji » jel egy behúzási szint (4 szóköz).
  – Az „osz” és a „fo” programot a lecke csak MUTATJA (a lecke értelmezője osztályt nem futtat): a szimulációt a lecke
    saját JavaScript-kódja számolja, pontosan ezekkel a szabályokkal. Ha ezeket a sorokat átírod, a vásznon a modell
    NEM változik – a lecke önellenőrzése jelzi, hogy a felirat és a modell eltér.
  – Az „m” programot a lecke valóban lefuttatja (DigCode-értelmező) a modell pillanatnyi sebességein: a kimenet a futásból
    jön.
  A modell paraméterei (Adatok) az animációt vezérlik: ha a kör hosszát, az autók számát, a P-t, a VMAX-ot vagy a
  véletlenmagot átírod, minden ábra (a gyűrű, az idő–hely ábra, a tippek helyes válasza, az alapdiagram) ehhez igazodik.
  A # jel a feliratokban: a lecke ide írja a számot (a modell futásából vagy az adatokból).
  Az 1. és az 5. lépés „Tippelj!” lépés: a panel első bekezdése a kérdés, a többi csak a tipp után olvasható.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: lefuttatom
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp! Nézzük meg!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- modell bélyeg: modell
- sematikus bélyeg: sematikus rajz
- egyszerűsítve bélyeg: egyszerűsítve
- kód kimenet: kimenet
- idő felirat: idő: #. lépés
- álló felirat: álló autó: #
- lassú jel: áll
- gyors jel: leggyorsabb
- haladási irány: haladási irány
- tengely hely: hely (cella)
- tengely idő: idő (lépés)
- seb felirat: seb = #
- osz 01: class Auto:
- osz 02: »def __init__(self, hely, seb):
- osz 03: »»self.hely = hely
- osz 04: »»self.seb = seb
- osz 05: »def sebesseg(self, res):
- osz 06: »»self.seb = min(self.seb + 1, VMAX)
- osz 07: »»self.seb = min(self.seb, res)
- osz 08: »»if self.seb > 0 and random() < P:
- osz 09: »»»self.seb -= 1
- osz 10: »def lep(self):
- osz 11: »»self.hely += self.seb
- osz 12: »»self.hely %= KOR
- fo 01: from random import random, seed
- fo 02: seed(MAG)
- fo 03: autok = []
- fo 04: for i in range(N):
- fo 05: »autok.append(Auto(i * KOR // N, VMAX))
- fo 06: for t in range(IDO):
- fo 07: »for i in range(N):
- fo 08: »»a = autok[i]
- fo 09: »»b = autok[(i + 1) % N]
- fo 10: »»res = (b.hely - a.hely - 1) % KOR
- fo 11: »»a.sebesseg(res)
- fo 12: »for a in autok:
- fo 13: »»a.lep()

### Adatok
<!-- forrás (az alábbiakra): a lecke modellje (modell) – a Nagel–Schreckenberg-modell szabályai saját paraméterekkel; a kör hossza, az autók száma és a mag a lecke választása, nem mért adat -->
- kör hossza: 120 cella
- autók száma: 22 autó
- legnagyobb sebesség: 5 cella/lépés
- lassítás valószínűsége: 0,2
- véletlenmag: 2
- lépések száma: 100

## 1. Mi lesz 22 autóval egy üres körön?
Egy körpályán {autók száma} halad, mindenki azonos sebességre törekszik. Nincs lámpa, baleset, szűkület. Mi lesz később?

Magától ==dugó alakul ki==, pedig senki sem hibázott. Ez **szimuláció**: a program egyszerű szabályokkal utánozza a jelenséget.

### Feliratok
- tipp kérdés 1: Mi lesz 22 autóval egy üres körön?
- tipp 1 egyenletes: egyenletes forgalom marad
- tipp 1 dugó: magától dugó alakul ki
- tipp 1 ütközés: összeütköznek
- nincs akadály felirat: nincs lámpa, baleset, szűkület

## 2. Valódi kísérlet: dugó akadály nélkül
Japán kutatók 2008-ban közölték a kísérletüket: {kísérlet autói} autó egy {kísérlet köre} kerületű körön. A vezetőket arra kérték, hogy egyenletesen, {kísérlet sebessége} sebességgel haladjanak, és biztonságosan kövessék az előttük haladót. Néhány perc múlva mégis megálltak autók: dugó lett, akadály nélkül. A dugó **hátrafelé** vándorolt.

> megjegyzés: A kísérletről videó is készült – a forrás a tanári megjegyzésben.

### Feliratok
- kezdetben felirat: kezdetben
- később felirat: kb. # perccel később
- kísérlet adat 1: # autó, # m-es kör
- kísérlet adat 2: kérés: kb. # km/h, egyenletesen
- kísérlet adat 3: # autó megáll – ez a dugó
- kísérlet adat 4: a dugó kb. # km/h-val hátrafelé halad
- dugó jel: dugó

### Adatok
- kísérlet autói: 22 <!-- forrás: Sugiyama és mtsai. (2008), New Journal of Physics 10, 033001, 2. ábra és 3. fejezet („the number of vehicles is 22”), lekérdezve: 2026-12-16 -->
- kísérlet köre: 230 m <!-- forrás: Sugiyama és mtsai. (2008), NJP 10, 033001 („The circumference is 230 m”), lekérdezve: 2026-12-16 -->
- kísérlet sebessége: kb. 30 km/h <!-- forrás: Sugiyama és mtsai. (2008), NJP 10, 033001 („requested to cruise at about 30 km h−1”), lekérdezve: 2026-12-16 -->
- kísérlet ideje: 3 perc <!-- forrás: Sugiyama és mtsai. (2008), NJP 10, 033001, 3(b) ábra („The snapshot 3 min later shows that a jam has been formed”), lekérdezve: 2026-12-16 -->
- dugó autói: 5 <!-- forrás: Sugiyama és mtsai. (2008), NJP 10, 033001, 3(b) ábra („A jam consists of five vehicles”), lekérdezve: 2026-12-16 -->
- dugó sebessége: kb. 20 km/h <!-- forrás: Sugiyama és mtsai. (2008), NJP 10, 033001 („the cluster itself travels backward with a velocity of roughly 20 km h−1”), lekérdezve: 2026-12-16 -->

## 3. A modell: cellák és autó-objektumok
A kört **cellákra** osztjuk: egy cellában legfeljebb egy autó áll. Ez az **adatok absztrakciója**: az autóból csak a hely és a sebesség marad. Minden autó egy **objektum** saját adatokkal. Az `"Auto"` **osztály** a minta, az `"autok"` lista elemei a példányok. Az osztályokról a 11. évfolyamon tanulsz részletesen.

### Feliratok
- cím 3: Egy autó = egy objektum
- osztály fej: az osztály: a minta
- példány fej: a példányok: az autók
- cella felirat: egy cella
- kinagyítás felirat: ez a rész lent
- példány felirat: autok[#]
- hely felirat: hely = #

## 4. A négy szabály
Minden lépésben minden autó ugyanazt a négy szabályt követi: 1. **gyorsít** eggyel, legfeljebb `"VMAX"`-ig; 2. **fékez**, hogy ne érje utol az előtte haladót; 3. `"P"` valószínűséggel **véletlenül lassít** eggyel; 4. **lép**. Kapcsold ki a 2. szabályt: ==az autók egymásba futnak==!

> megjegyzés: Ez a Nagel–Schreckenberg-modell (1992), a forgalomszimuláció egyik alapmodellje.

### Feliratok
- cím 4: A négy szabály – egy autón
- szabály 1 felirat: 1. gyorsít: # → #
- szabály 2 felirat: 2. fékez: # → #
- szabály 3 felirat: 3. véletlenül lassít: # → #
- szabály 4 felirat: 4. lép: # cellát előre
- lassít igen felirat: véletlenszám: # < # – lassít
- lassít nem felirat: véletlenszám: # ≥ # – nem lassít
- lassít áll felirat: áll – nincs mit lassítani
- szabály ki felirat: kikapcsolva – nem fékez
- üres cellák felirat: előtte # üres cella
- ez az autó felirat: ez az autó
- előtte felirat: az előtte haladó
- ütközés felirat: ütközés!
- másik autó gomb: Másik autó
- fékezés ki gomb: 2. szabály kikapcsolása
- fékezés be gomb: 2. szabály visszakapcsolása

## 5. Merre halad a dugó?
Indítsuk a programot! Az idő–hely ábrán minden sor egy pillanat, minden pötty egy autó, az autók jobbra haladnak. Merre mozog a dugó?

A dugó ==hátrafelé vándorol==: elöl kigyorsulnak belőle, hátul újak állnak be. A **ciklus** előbb minden sebességet kiszámol, aztán mindenki lép.

### Feliratok
- tipp kérdés 5: Merre mozog a dugó?
- tipp 5 előre: előre, az autókkal
- tipp 5 áll: egy helyben áll
- tipp 5 hátra: hátrafelé
- dugó útja felirat: a dugó útja
- sebesség fázis felirat: 1. minden sebesség
- lépés fázis felirat: 2. mindenki lép
- szünet gomb: Szünet
- folytatás gomb: Folytatás

## 6. Tévhit: a dugót mindig valami okozza
Sokan gondolják: dugó csak baleset, lámpa vagy szűkület miatt van. A szabályokban egyik sincs. Bal oldalt `"P = 0"`: senki sem lassít véletlenül, a forgalom egyenletes. Jobb oldalt kis véletlen ingadozás – és ==dugó a semmiből==. Húzd a csúszkát: mekkora `"P"` elég már?

### Feliratok
- bal cím: P = 0: senki sem lassít
- jobb cím: P = #: van véletlen lassítás
- legtöbb álló felirat: legtöbb álló autó: #
- P jobb csúszka: véletlen lassítás (P), jobb oldal

## 7. Paraméterek és kezdőérték
**Paraméter**: az autók száma és a `"P"`. **Kezdőérték**: az induló helyek és a **véletlenmag**. Ugyanaz a mag ==ugyanazt a futást adja==. A mérés: két **típusfeladat**.

### Feliratok
- cím 7: Mitől függ a dugó?
- m 01: def meres(seb):
- m 02: »osszeg = 0
- m 03: »allo = 0
- m 04: »for v in seb:
- m 05: »»osszeg = osszeg + v
- m 06: »»if v == 0:
- m 07: »»»allo = allo + 1
- m 08: »atlag = osszeg / len(seb)
- m 09: »print(round(atlag, 2), allo)
- mérés felirat: meres(seb): a(z) # autó sebessége
- összegzés felirat: összegzés
- megszámlálás felirat: megszámlálás
- átlag felirat: átlagsebesség: # cella/lépés
- mag felirat: mag: #
- kezdés egyenletes felirat: kezdés: egyenletesen, mozogva
- kezdés sorban felirat: kezdés: egy sorban, állva
- autók csúszka: autók száma (N)
- P csúszka: véletlen lassítás (P)
- mag csúszka: véletlenmag (MAG)
- sorban gomb: Kezdés egy sorban, állva
- egyenletes gomb: Kezdés egyenletesen

## 8. Sűrűség és forgalom: az alapdiagram
Sok futás egy ábrán: vízszintesen a **sűrűség** (autó/cella), függőlegesen a **forgalom** – hány autó halad át egy ponton lépésenként. Eleinte a több autó több forgalmat ad, a csúcs után viszont ==a több autó kevesebb áthaladást==. A modell egyszerű: egy sáv, nincs előzés, egyforma autók.

### Feliratok
- cím 8: Több autó – kevesebb forgalom?
- tengely sűrűség: sűrűség (autó/cella)
- tengely forgalom: forgalom (autó/lépés)
- jel véletlen: P = #, három mag
- jel nulla: P = 0
- csúcs felirat: csúcs
- mi körünk felirat: a mi körünk: # autó
- határ cím: A modell határai
- határ 1: egy sáv, nincs előzés
- határ 2: minden autó és vezető egyforma
- határ 3: 1 cella ≈ #, 1 lépés: egy ütem
- határ 4: nincs kanyar, emelkedő, lámpa

### Adatok
- cella hossza: 7,5 m <!-- forrás: Schadschneider, A. – Schreckenberg, M.: Cellular automata for traffic flow: analytical results (1995), arXiv:cond-mat/9511037, 1. fejezet („for realistic applications 7.5 meters”), lekérdezve: 2026-12-16 -->

## 9. Összefoglalás
Egyszerű szabályok, sok objektum – és megjelenik, amit senki sem programozott be: a dugó. Sűrű forgalomban egy kis ingadozás is elég hozzá. A paraméter és a kezdőérték megváltoztatja az eredményt; ugyanaz a mag ugyanazt a futást adja. A modell egyszerűsít: csak azt mutatja, ami a szabályaiból következik.

### Feliratok
- cím 9: Dugó a semmiből – szabályokból
- tanulság 1 cím: ingadozás + sűrűség
- tanulság 1 szöveg: Ha sűrű a forgalom, egy kis véletlen lassítás is dugót indít, és az hátrafelé vándorol.
- tanulság 2 cím: paraméter, kezdőérték
- tanulság 2 szöveg: Az autók száma, a P és az induló állapot megváltoztatja, mikor és hol lesz dugó.
- tanulság 3 cím: ugyanaz a mag
- tanulság 3 szöveg: A véletlen álvéletlen: ugyanazzal a maggal a futás pontosan megismétlődik.

<!-- Tanári megjegyzések és források:
  A modell: Nagel, K. – Schreckenberg, M.: A cellular automaton model for freeway traffic. J. Phys. I France 2 (1992)
  2221–2229, DOI 10.1051/jp1:1992277. A négy szabály (gyorsítás, fékezés, véletlen lassítás, lépés), az egysávos kör
  („periodikus határ”) és a cella valósághű hossza (7,5 m) a Schadschneider–Schreckenberg-összefoglalóból ellenőrizve
  (arXiv:cond-mat/9511037, 1995; lekérdezve 2026-12-16). A lecke paraméterei (120 cellás kör, 22 autó, VMAX = 5,
  P = 0,2, mag 2, 100 lépés) saját választás (modell): nem a kísérlet mása. A 22-es autószám csak a tipp kedvéért egyezik
  a kísérletével; a 120 cella (7,5 m-rel kb. 900 m) jóval hosszabb a kísérlet 230 m-es körénél. Az időlépés valódi
  hosszát a lecke nem állítja; „1 lépés: egy ütem”.

  A kísérlet: Sugiyama, Y. és mtsai.: Traffic jams without bottlenecks – experimental evidence for the physical mechanism
  of the formation of a jam. New Journal of Physics 10 (2008) 033001, DOI 10.1088/1367-2630/10/3/033001 (lekérdezve
  2026-12-16). 22 autó, 230 m kerületű kör, a vezetők kérése: kb. 30 km/h, biztonságos követés; a 3(b) ábra 3 perccel
  később már dugót mutat (5 autó); a dugó kb. 20 km/h-val halad hátrafelé – a cikk szerint ugyanennyi az autópályán mért
  dugóké is. A cikk kiegészítő videói a folyóirat oldalán (stacks.iop.org/NJP/10/033001/mmedia). A 2. lépés rajza saját,
  sematikus: nem a cikk ábrája és nem mérési adat.

  Python-ellenőrzés (2026-12-16, Python 3.14): a kódnézet osz + fo programja valódi Pythonban, a lecke álvéletlen-
  generátorával (a random() helyére a lecke xorshift-generátorának átirata kerül) minden lépésben ugyanazt a helyet és
  sebességet adja, mint a vászon modellje (az alapbeállítással: az első álló autó a 26. lépésben, a 100. lépésben az
  átlagsebesség 2,68 cella/lépés, 7 autó áll). Nyolc paraméterkészleten (köztük 30 autó egy sorból, P = 0; 60 autó,
  P = 0,5) a pályák lépésről lépésre egyeznek, és a meres() függvény valódi Python-kimenete is azonos a vászonéval.
  A Python saját random modulja ugyanazzal a maggal MÁS számsort ad, így más futást – a viselkedés ugyanaz: 20 magból
  mindkét generátorral mind a 20 futásban kialakul dugó, és a dugó 16–17 futásban mérhetően hátrafelé halad (1-ben előre,
  a többiben nem mérhető); az átlagos forgalom 0,54–0,55 autó/lépés. A vásznon a mag hatása tehát csak a lecke saját
  generátorával ismételhető meg pontosan.

  Modell-egyszerűsítések: egy sáv, nincs előzés, minden autó egyforma, a kör nem kanyarodik, nincs emelkedő; minden autó
  egyszerre (párhuzamosan) frissül – ezért számolja a főprogram előbb az összes sebességet, és csak utána lép mindenki.
  A véletlen lassítás nem „hibás vezető”: a modellben minden autó ugyanazzal a P valószínűséggel lassít (ingadozás).
  Közlekedési tanácsot a lecke nem ad. A 7. lépés tapasztalata: P = 0 mellett az eredmény a kezdőértéktől függ (pl. 30
  autónál egyenletes kezdés: soha nem áll meg senki; egy sorban, állva indulva tartós dugó marad) – ezt a Nagel–
  Schreckenberg-összefoglaló is kiemeli („strong dependence on the initial condition”).

  Miben tér el a DigCode a valódi Pythontól: az osztályt (class) nem futtatja – ezért az osz és a fo programot a lecke csak
  mutatja, a szimulációt a lecke saját kódja számolja ugyanezekkel a szabályokkal (az önellenőrzés összeveti a feliratokat
  a modellel). Az m (mérés) program valóban fut az értelmezőben; a kimenet tizedespontos, mint a Pythoné.

  Kapcsolódó leckék: dk 7–8/13 (járványszimuláció táblázatban – ott a táblázat sorai az időlépések), matek 9–10/15
  (Monte-Carlo-módszer); a sorozatban 04 (lista, hivatkozás), 03 (elágazás). Osztály, objektum: a 11. évfolyamon
  részletesen.

  Beszélgetésindító: miért nincs dugó P = 0 mellett 22 autóval, és miért marad meg 30 autónál, ha egy sorból indulnak?
  Mi változik, ha a VMAX-ot 3-ra csökkentenénk? (A VMAX a vásznon nem állítható – a kód VMAX paraméterét a tanár
  a Markdown Adatai között átírhatja.)
-->
