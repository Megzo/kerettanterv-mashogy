# Mitől lesz gyakoribb a rekordhőség? – az eltolt eloszlás farka
tantárgy: Természettudomány · évfolyam: 11. · témakör: 4. Változó éghajlat · programok: Fizika 1., Földrajz 5., Földrajz 8.

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  A # jelek helyére a lecke számot ír – a számukat és a sorrendjüket hagyd meg.
  Újragenerálás: python3 tools/build_lesson.py leckek/termeszettudomany-11/08-szelsosegek.md
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: Modell
- magyarázat felirat: Magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- modell bélyeg: modell
- tengely hőmérséklet: az év legmelegebb napja: eltérés a régi átlagtól (°C)
- tengely gyakoriság: hány év (arány)
- régi éghajlat felirat: régi éghajlat (#)
- melegebb éghajlat felirat: melegebb éghajlat
- tízéves küszöb felirat: „tízévente egyszer” küszöb
- szorzó felirat: gyakoriság: × #
- eltolás felirat: +# °C
- tízéves szorzó felirat: tízévente egyszeri: × #
- melegedés felirat: # globális melegedésnél
- évtized jel: évtized

### Adatok
<!-- forrás (az alábbiakra): IPCC (2021): Summary for Policymakers. In: Climate Change 2021: The Physical Science Basis.
     Contribution of Working Group I to the Sixth Assessment Report (AR6 WGI). A.1.2 pont, lábjegyzet 9, Figure SPM.6.
     https://www.ipcc.ch/report/ar6/wg1/downloads/report/IPCC_AR6_WGI_SPM.pdf – megnézve: 2026-12-16 -->
- alapidőszak: 1850–1900
- melegedési szintek: 1; 1,5; 2; 4 °C
- tízéves gyakoriság 1 fok: 2,8
- tízéves gyakoriság 1,5 fok: 4,1
- tízéves gyakoriság 2 fok: 5,6
- tízéves gyakoriság 4 fok: 9,4
- tízéves tartomány 1 fok: 1,8–3,2
- tízéves tartomány 1,5 fok: 2,8–4,7
- tízéves tartomány 2 fok: 3,8–6,0
- tízéves tartomány 4 fok: 8,3–9,6
- tízéves intenzitás 1 fok: 1,2 °C
- tízéves intenzitás 1,5 fok: 1,9 °C
- tízéves intenzitás 2 fok: 2,6 °C
- tízéves intenzitás 4 fok: 5,1 °C
- ötvenéves gyakoriság 1 fok: 4,8
- ötvenéves gyakoriság 1,5 fok: 8,6
- ötvenéves gyakoriság 2 fok: 13,9
- ötvenéves gyakoriság 4 fok: 39,2
- ötvenéves tartomány 1 fok: 2,3–6,4
- ötvenéves tartomány 1,5 fok: 4,3–10,7
- ötvenéves tartomány 2 fok: 6,9–16,6
- ötvenéves tartomány 4 fok: 27,0–41,4
- ötvenéves intenzitás 1 fok: 1,2 °C
- ötvenéves intenzitás 1,5 fok: 2,0 °C
- ötvenéves intenzitás 2 fok: 2,7 °C
- ötvenéves intenzitás 4 fok: 5,3 °C
- szórás a modellben: 1,8 °C (modell)
<!-- forrás: a lecke választása (modellparaméter, nem mért adat): egyetlen normális eloszlás 1,8 °C szórással. Úgy
     választottuk, hogy a tízévente egyszeri hőség 1 °C-os szorzója az IPCC-tartományba essen; a többi hét
     modellszorzó ebből már magától adódik (saját számolás 2026-12-16, a lecke L.checks()-e újraszámolja). -->

## 1. Tippelj előbb!
2011 és 2020 között a Föld felszíne {melegedés 2011–2020}-kal volt melegebb, mint az {alapidőszak} közötti években. Ez kevésnek tűnik: egy nap alatt is többet változik a hőmérséklet.

==Mi történik a ritka, nagy hőséggel?== Tippelj, mielőtt továbblépsz!

> megjegyzés: Az **éghajlatváltozás** az éghajlat – sok év időjárásának – tartós megváltozása. Az okáról, az üvegházhatásról a fizika 7–8/14 lecke szól.

### Feliratok
- tipp kérdés: # globális melegedésnél hányszor gyakoribb
- tipp kérdés 2: a régen tízévente egyszer előforduló hőség?
- tipp alig: alig: 1–1,5×
- tipp néhányszor: néhányszor: 2–4×
- tipp szinte mindig: szinte minden évben: 8–10×
- régi évtized felirat: # között: tíz évből egy
- új évtized felirat: # globális melegedésnél: tíz évből?
- hőséges év felirat: hőséges év
- átlagos év felirat: többi év

### Adatok
- melegedés 2011–2020: 1,09 °C
<!-- forrás: IPCC AR6 WGI SPM (2021), A.1.2: 1,09 [0,95–1,20] °C a 2011–2020-as évtizedben az 1850–1900-hoz képest
     (szárazföldön 1,59 °C); https://www.ipcc.ch/report/ar6/wg1/downloads/report/IPCC_AR6_WGI_SPM.pdf, megnézve:
     2026-12-16. A fizika 7–8/14 lecke „kb. 1,3 °C”-ja az utóbbi évekre vonatkozik, nem a 2011–2020-as évtizedre. -->

## 2. Mit jelent a „tízévente egyszer”?
Minden évnek van egy legmelegebb napja. Sok év legmelegebb napját egymásra rakva harang alakú **eloszlás** rajzolódik ki: a legtöbb érték az átlag körül van, a szélső ritka.

A küszöböt úgy húzzuk meg, hogy a régi éghajlatban az évek ==tizedében== lépjék túl. Ez a „tízévente egyszer” előforduló hőség.

> megjegyzés: A pöttyök modellévek, nem mérések.

### Feliratok
- cím 2: Sok év legmelegebb napja
- egy pötty felirat: egy pötty = egy év legmelegebb napja
- küszöb fölött felirat: # év a #-ból a küszöb fölött

### Adatok
- modellévek száma: 400 (modell)
<!-- forrás: a lecke választása (kitalált modellévek, seedelt véletlen számokból; nem mért adat) -->

## 3. Kis eltolás, nagy farok
Melegebb éghajlatban a harang jobbra csúszik: 1 °C globális melegedésnél a szárazföld legmelegebb napja átlagosan {tízéves intenzitás 1 fok}-kal melegebb.

A küszöb fölötti **farok** mégis ==többszörösére hízik==: a harang szélén kis eltolás is sok évet tol át a küszöbön.

> megjegyzés: Modell: egy harang, {szórás a modellben} **szórással** (ez méri, mennyire terülnek szét az értékek).

### Feliratok
- cím 3: Eltolás: a harang jobbra csúszik
- eltolás csúszka: eltolás (az év legmelegebb napja)
- évtized felirat: évtizedenként # év (régen 1)
- egy fok felirat: „1 °C semmiség?”

## 4. Mit számolt az IPCC?
Az IPCC (az ENSZ éghajlat-tudományi testülete) sok klímamodell eredményét értékelte. 1 °C-nál a tízévente egyszeri hőség ==évtizedenként {tízéves gyakoriság 1 fok} alkalommal== fordul elő (a modellek 5–95 %-os sávja: {tízéves tartomány 1 fok}).

A harangmodell szinte ugyanezt adja. 4 °C-nál már majdnem minden év ilyen.

> megjegyzés: Ez a szárazföld átlaga – egy-egy helyen más lehet.

### Feliratok
- cím 4: Mit számolt az IPCC?
- tengely ipcc gyakoriság: alkalom tíz év alatt (régen 1)
- tengely melegedés: globális melegedés (# óta)
- intenzitás felirat: a legmelegebb nap:
- jelmagyarázat ipcc: IPCC: medián
- jelmagyarázat sáv: modellek 5–95 %-os sávja
- jelmagyarázat modell: harangmodell
- felső határ felirat: felső határ: minden év
- régen felirat: régen
- forrás ipcc: Forrás: IPCC AR6 WGI, SPM.6 ábra (2021)

## 5. Ötvenévente egyszer
Minél ritkább egy esemény, annál kijjebb van a harang szélén – és ==annál nagyobb a szorzó==. Az IPCC szerint az ötvenévente egyszeri hőség 1 °C-nál ötven év alatt átlagosan {ötvenéves gyakoriság 1 fok}, 4 °C-nál {ötvenéves gyakoriság 4 fok} alkalommal jön.

Mi van, ha a szórás is nő? Próbáld ki!

> megjegyzés: A szórás növelése modell-kísérlet, nem előrejelzés.

### Feliratok
- cím 5: Ötvenévente egyszeri hőség
- ötvenéves küszöb felirat: „ötvenévente egyszer”
- ötvenéves szorzó felirat: ötvenévente egyszeri: × #
- szórás csúszka: szórás a melegebb éghajlatban
- ipcc kártya cím: IPCC – ötvenévente egyszeri hőség
- ipcc kártya sor: # globális melegedésnél: # (#)
- ipcc kártya egység: alkalom ötven év alatt (5–95 %-os sáv)

## 6. Tévhit: „Idén hideg tél volt, tehát nincs melegedés”
Egy nyár, egy tél, sőt egy évtized is csak **minta**: tíz év „sorsolása”. Melegebb éghajlatban is akadhat olyan évtized, amelyben kevesebb a hőséges év, mint egy régiben.

==Az éghajlatot sok év eloszlása mutatja meg==, nem egyetlen év. Kattints a „Másik évtized” gombra!

> megjegyzés: A hideg szélsőségek ritkábbak lettek, de nem tűntek el (IPCC).

### Feliratok
- cím 6: Egy évtized csak minta
- tévhit felirat: Tévhit: „Idén hideg tél volt, tehát nincs melegedés.”
- valójában felirat: Valójában: egy év, egy évtized csak minta – az éghajlat sok év eloszlása.
- régi világ felirat: régi éghajlat
- évtized számláló: ebben az évtizedben: # hőséges év
- száz év számláló: # év alatt: # hőséges év
- másik évtized gomb: Másik évtized

## 7. Honnan tudjuk? – az attribúció
A **klímamodell** a légkör és az óceán fizikai egyenleteit számoló program. Az **attribúció** két modellvilágot vet össze: a mait és egy emberi hatás nélkülit.

A kérdés nem az, hogy „ezt a hőséget a klímaváltozás okozta-e”, hanem: ==hányszor valószínűbb lett?==

> megjegyzés: Húzd a csúszkát: minél szélsőségesebb a hőség, annál nagyobb az arány.

### Feliratok
- cím 7: Két világ, egy küszöb
- világ nélkül felirat: világ emberi hatás nélkül
- mai világ felirat: mai világ
- esemény felirat: a vizsgált hőség
- arány felirat: valószínűségek aránya: × #
- esemény csúszka: a vizsgált hőség (eltérés a régi átlagtól)
- honnan cím: Honnan tudjuk? Egy példa
- honnan ki: Ki: P. A. Stott, D. A. Stone és M. R. Allen (Nature, #)
- honnan mit: Mit: Európa # nyara – a nyári átlaghőmérséklet egy nagy kontinentális régióban
- honnan hogyan: Hogyan: mérések, és klímamodell-futtatások emberi hatással és nélküle
- honnan eredmény: Eredmény: az emberi hatás legalább #-szeresére növelte az ilyen hőség kockázatát
- honnan bizonyosság: Bizonyosság: nagyon valószínű (> # %); a „legalább” alsó határ
- honnan ipcc: IPCC (#): több, az utóbbi évtizedben mért hőség emberi hatás nélkül rendkívül valószínűtlen lett volna.
- attribúció tanulság: Nem „ez okozta”, hanem „ennyivel valószínűbb lett”.

### Adatok
<!-- forrás (az alábbiakra): Stott, P. A., Stone, D. A., Allen, M. R. (2004): Human contribution to the European
     heatwave of 2003. Nature 432, 610–614. doi:10.1038/nature03089 (a bibliográfiai adatok: Crossref, megnézve:
     2026-12-16). CSAK AZ ABSZTRAKTOT LÁTTUK (RePEc/IDEAS kivonat:
     https://ideas.repec.org/a/nat/nature/v432y2004i7017d10.1038_nature03089.html, megnézve: 2026-12-16): „very likely
     (confidence level >90%)”, hogy az emberi hatás „at least doubled” a kockázatot; a küszöb a nyári átlaghőmérséklet,
     amelyet 2003 túllépett, 1851 óta egyetlen más év sem; a régió „a large region of continental Europe”. A sajtóban
     idézett „négyszeres” legjobb becslés az absztraktban nincs, ezért a lecke nem írja ki. -->
- vizsgált nyár: 2003
- cikk éve: 2004
- kockázat legalább: 2
- bizonyossági szint: 90 %
- ipcc jelentés éve: 2021
<!-- forrás: IPCC AR6 WGI SPM (2021), A.3.1: „Some recent hot extremes observed over the past decade would have been
     extremely unlikely to occur without human influence on the climate system.” (a vásznon saját fordítás,
     parafrázis); a „rendkívül valószínűtlen” (extremely unlikely) = 0–5 % az SPM 4. lábjegyzete szerint.
     https://www.ipcc.ch/report/ar6/wg1/downloads/report/IPCC_AR6_WGI_SPM.pdf, megnézve: 2026-12-16 -->

## 8. Alkalmazkodás: a közösség felkészül
Ha 1 °C-nál évtizedenként {tízéves gyakoriság 1 fok}, 2 °C-nál {tízéves gyakoriság 2 fok} alkalommal jön a régi „tízévente egyszeri” hőség, a településnek ==rendszeresen fel kell rá készülnie==.

A WHO európai irodájának útmutatója szerint a hőség-egészség cselekvési terv négy eleme: előrejelzés, tájékoztatás, hűvösebb város, felkészült ellátás.

> megjegyzés: A városi hőszigetről és az árnyékról a földrajz 7–8/02 lecke szól.

### Feliratok
- cím 8: Ha gyakoribb a hőség: közös felkészülés
- kártya előrejelzés cím: Előrejelzés és riasztás
- kártya előrejelzés szöveg: A meteorológiai előrejelzésből időben riasztás lesz.
- kártya tájékoztatás cím: Időben adott tájékoztatás
- kártya tájékoztatás szöveg: A lakosság és az egészségügy tudja, mire figyeljen.
- kártya város cím: Hűvösebb lakás és város
- kártya város szöveg: Árnyék, fák, víz, jobban szigetelt épületek.
- kártya ellátás cím: Felkészült ellátórendszer
- kártya ellátás szöveg: Az egészségügyi és szociális ellátás számol a hőséggel.
- sáv cím: Ennyi „tízévente egyszeri” hőség jut egy évtizedre (IPCC, medián)
- alapidőszakban felirat: # között
- forrás who: Forrás: WHO Európai Regionális Iroda, Heat–health action plans (#)

### Adatok
- WHO útmutató éve: 2008
<!-- forrás: WHO Regional Office for Europe (2008): Heat–health action plans: guidance. Matthies, F. és mtsai (szerk.).
     https://www.who.int/europe/publications/i/item/9789289071918 – megnézve: 2026-12-16 (a kiadói oldal összefoglalója:
     meteorológiai korai figyelmeztető rendszer, időben adott lakossági és orvosi tájékoztatás, a lakások és a
     városrendezés javítása, az egészségügyi és szociális rendszer felkészítése). A kártyák saját összefoglalók. -->

## 9. Összefoglalás
- Az eloszlás kis eltolása a ritka szélsőségek ==gyakoriságát sokszorozza==.
- Minél ritkább az esemény, annál nagyobb a szorzó.
- Egy év vagy egy évtized minta, nem éghajlat.
- Az attribúció a valószínűség változását méri.

> megjegyzés: Gyűjts híreket hőségről: a cikk egy eseményről vagy a gyakoriságról szól? A hurrikánokról a földrajz 9–10/05 lecke szól.

### Feliratok
- cím 9: Kis eltolás, nagy farok
- összegzés 1: Az egész harang csak kicsit csúszik el.
- összegzés 2: A küszöb fölötti farok többszörösére nő.
- összegzés 3: A ritkább eseménynél nagyobb a szorzó.
- összegzés 4: Egy év minta; az éghajlat eloszlás.
- modell és ipcc felirat: modell: × # · IPCC: × # (#)

<!-- Vitatott / bizonytalan pontok:
  - A harangmodell (normális eloszlás, 1,8 °C szórás, csak eltolás) didaktikus modell. Az év legmelegebb napjának
    eloszlását a szakirodalom inkább szélsőérték-eloszlással (GEV) írja le, ennek a meleg oldala rövidebb; a valóságban
    a szórás és az alak is változhat, és helyenként más. A lecke ezt a 3. és 5. lépésben kimondja („modell” bélyeg).
  - Az 1,8 °C szórást mi választottuk: ezzel a tízévente egyszeri hőség 1 °C-os modellszorzója × 2,7 (IPCC: 2,8,
    sáv 1,8–3,2). A többi modellszorzó (1,5 / 2 / 4 °C: × 4,1 / 5,6 / 9,4; ötvenéves: × 4,1 / 8,6 / 14,5 / 40,7)
    mind az IPCC 5–95 %-os sávjába esik – ez a modell jóságát mutatja, nem bizonyítja, hogy a valódi szórás 1,8 °C.
  - Az SPM.6 értékei a CMIP6-modellek mediánjai a globális szárazföldre (rácscellánként számolt események átlaga);
    egy adott helyen a szorzó eltérhet. A 2011–2020-as 1,09 °C és az SPM.6 „1 °C” szintje nem ugyanaz a szám.
  - Attribúciós példa (Stott és mtsai 2004): csak az absztraktot (RePEc/IDEAS kivonat) láttuk, a teljes cikket nem.
  - A szórás-csúszka (5. lépés) modell-kísérlet; az IPCC-értékek nem ebből a feltevésből jönnek.
  - Másodlagos forrás: nincs; minden szám az IPCC SPM-ből (PDF, megnyitva), a Stott-cikk absztraktjából és a WHO
    kiadói oldaláról.
  - Ellenőrizendő maradt: semmi a vásznon. Kihagyva: a sajtóban idézett „négyszeres” Stott-féle legjobb becslés.
-->
<!-- licenc: a leckében nincs átvett idősor. Az IPCC-számok idézett tényadatok (IPCC AR6 WGI SPM, 2021), az ábra
     saját rajz, nem az SPM.6 másolata. A modellévek és a pötty-rácsok seedelt, kitalált modelladatok. -->
<!-- Modell-egyszerűsítések és források:
  - Modell: X ~ N(μ, σ), a régi éghajlat μ = 0, σ = 1,8 °C; a küszöb a 90. (tízéves) és a 98. (ötvenéves) percentilis.
    A szorzó P(X > küszöb | μ, σ′) / P(X > küszöb | 0, σ). Az IPCC-oszlopok melletti modellpontok eltolása az
    SPM.6 intenzitás-mediánja (1,2 / 1,9 / 2,6 / 5,1 °C; ötvenéves: 1,2 / 2,0 / 2,7 / 5,3 °C).
  - Saját számolás (2026-12-16, Python: statistics.NormalDist; a lecke L.checks()-e ugyanezt számolja JS-ben).
  - A 6. lépés pötty-rácsai seedelt Bernoulli-sorsolások (p = 0,1, ill. a modell p-je 1,2 °C eltolásnál, kb. 0,27);
    a seedet úgy választottuk, hogy legyen olyan évtized, amelyben a melegebb világban kevesebb a hőséges év.
  - A 7. lépés két harangja ugyanez a modell (eltolás 1,2 °C) – az attribúció elvét mutatja, nem a Stott-cikk
    számolását (az a nyári átlaghőmérsékletről szólt, nem az év legmelegebb napjáról).
> tervjavítás: A brief „napi maximum-hőmérsékletek eloszlása, … küszöb, amely fölött a régi éghajlatban 10 évente egy
  nap van” – az SPM.6 definíciója szerint a napi maximum, amelyet 1850–1900-ban átlagosan évtizedenként egyszer
  léptek túl; az ábra évenként számol (egy pötty = egy év). A lecke ezért az év legmelegebb napjának eloszlását rajzolja.
> tervjavítás: A brief „+0 … +4 °C eltolás” csúszkája összemossa a globális melegedést és a legmelegebb nap
  eltolódását: 4 °C globális melegedésnél a szárazföldi legmelegebb nap kb. 5,1 °C-kal (ötvenévesnél 5,3 °C-kal)
  melegszik. A lecke az eltolást a legmelegebb napra adja (3. lépés 0–3 °C, 5. lépés 0–5,5 °C).
> tervjavítás: A brief attribúciós példája (Stott, Stone & Allen 2004) *(ellenőrizendő)* volt; az absztrakt szerint
  „nagyon valószínű (> 90 %), hogy az emberi hatás legalább megduplázta” a kockázatot – ez került a vászonra.
> tervjavítás: A brief 1. lépésének csúszkás tippje (1–10×) helyett a kötelező TtTipp gombos tippje (3 sáv); a
  feloldás a 4. lépésben van, ahogy a brief kéri.
-->
<!-- Szakmai ellenőrzés: klimatológus (szélsőségek statisztikája), dátum: –, ajánlás verziója: – (még nincs lektorálva:
     az eltolt normális eloszlás mint modell és korlátai (szórás- és alakváltozás, GEV), az 1,8 °C-os modellszórás,
     az SPM.6 számainak átvétele és értelmezése (szárazföldi átlag, medián, 5–95 %), az attribúció leírása és a
     Stott és mtsai 2004-es példa megfogalmazása, a hideg szélsőségekről szóló mondat) -->
