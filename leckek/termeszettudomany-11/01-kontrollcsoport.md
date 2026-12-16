# Honnan tudjuk, hogy valami tényleg hat? – kontrollcsoport, placebo, regresszió az átlaghoz, hígítás
tantárgy: Természettudomány · évfolyam: 11. · témakör: 1. A természet megismerése · programok: Biológia 6., Fizika 6., Kémia 3.

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/termeszettudomany-11/01-kontrollcsoport.md

  A betegek, az „X szer” és a tünetpontszám KITALÁLT (modell). A modell számait (javulás, arányok, különbségek) a lecke
  maga számolja; ahol egy ilyen szám a .md-ben is szerepel (jobban lett aránya), a lecke L.checks()-szel összeveti.
  A feliratokban a # jel helyére a lecke számot ír.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: Kísérlet
- magyarázat felirat: Magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- kitalált bélyeg: kitalált adat
- modell bélyeg: modell
- fordítás bélyeg: saját fordítás
- pontszám tengely felirat: tünetpontszám (0 = nincs panasz, 10 = nagyon rossz)
- jobb irány felirat: ← jobban van
- rosszabb irány felirat: rosszabbul van →
- küszöb felirat: belépési küszöb
- átlag belépéskor felirat: átlag belépéskor
- átlag egy hét múlva felirat: átlag 1 hét múlva
- javulás felirat: javulás: # pont
- kezelt felirat: X szer (kezelt csoport)
- kontroll felirat: semmi (kontrollcsoport)
- különbség felirat: a szer hatása = # − # = # pont
- belépés felirat: belépés napja
- újramérés felirat: újramérés

### Adatok
- vizsgált népesség: 800 fő
<!-- forrás: kitalált példa – modellparaméter (a jelentkezők száma), 2026-12-16 -->
- résztvevők száma: 200 fő
<!-- forrás: kitalált példa – modellparaméter (a 800 jelentkezőből a belépés napján legrosszabb 200 kerül be), 2026-12-16 -->
- tartós állapot átlaga: 5 pont
<!-- forrás: kitalált példa – modellparaméter, 2026-12-16 -->
- tartós állapot szórása: 1,2 pont
<!-- forrás: kitalált példa – modellparaméter, 2026-12-16 -->
- napi ingadozás szórása: 1,3 pont
<!-- forrás: kitalált példa – modellparaméter (a 3. lépés csúszkájának kezdőértéke), 2026-12-16 -->

## 1. Tippelj előbb!
Egy kitalált vizsgálatban az „X szert” azok kapják, akik a **legrosszabb napjukon** fordulnak orvoshoz. Egy hét múlva {jobban lett aránya}-uk jobban van. ==Hat-e a szer?==

Elárulunk egy titkot: a kitalált szernek **semmilyen hatása nincs** – ezt a modellben csak mi tudjuk. A betegek mégis javulnak. Hogyan lehetséges?

> megjegyzés: Szavaztasd meg az osztályt! A választ a 4. lépés adja meg.

### Feliratok
- kérdés 1 felirat: Az X szert # beteg kapja, a legrosszabb napján.
- kérdés 2 felirat: Egy hét múlva #-uk jobban van. Hat-e a szer?
- igen tipp: Igen, hat
- nem tipp: Nem hat
- nem tudni tipp: Ebből nem lehet eldönteni
- 1. nap felirat: 1. nap: belépés + X szer
- 8. nap felirat: 8. nap: újramérés
- pötty felirat: 1 pötty = 1 beteg

### Adatok
- jobban lett aránya: 75 %
<!-- forrás: a lecke modelljének eredménye (seed 1, 200 fő, a fenti paraméterekkel); a kód újraszámolja, L.checks() -->

## 2. Bevette – és jobban lett
Minden pötty egy beteg, a vízszintes helye a **tünetpontszáma**. Belépéskor mind a jobb szélen vannak: ez volt a legrosszabb napjuk.

Egy hét múlva a pöttyök balra csúsznak, az átlag ==érezhetően javul==. Pedig a szer hatástalan! A „bevettem és jobban lettem” tehát még **nem bizonyíték**.

### Feliratok
- aréna 2 cím: Bevették az X szert. Egy hét múlva:
- jobban lett felirat: jobban lett: #

## 3. Honnan jön a javulás?
A modellben a pontszám = **tartós állapot** + **napi ingadozás**. Aki a legrosszabb napján lép be, aznap a szokásosnál rosszabbul volt; később várhatóan közelebb esik a saját átlagához.

Ez a ==regresszió az átlaghoz==. Húzd a csúszkát: ingadozás nélkül eltűnik!

> megjegyzés: A modell kihagyja, hogy a betegség magától is múlhat.

### Feliratok
- regresszió cím: Három beteg két hete – naponta mérve
- tartós állapot felirat: tartós állapot
- nap tengely felirat: nap
- képlet felirat: pontszám = tartós állapot + napi ingadozás
- belépéskor sor felirat: belépéskor
- egy hét múlva sor felirat: 1 hét múlva
- ingadozás csúszka: napi ingadozás (szórás, pont)
- javulás kezelés nélkül felirat: átlagos javulás kezelés nélkül: # pont
- forrás barnett felirat: Barnett, van der Pols & Dobson, Int J Epidemiol, 2005

## 4. A kontrollcsoport
Sorsoljuk ketté a betegeket! A **kontrollcsoport** ugyanúgy belép, és újramérik, de nem kap szert. Mindkét csoport nagyjából ugyanannyit javul.

A szer hatása a két javulás ==különbsége==: itt kb. 0. Kis csoportnál ez véletlenül is nagy lehet – próbáld ki!

### Feliratok
- kontroll cím: Sorsolás: két csoport
- tipp megoldás felirat: Megoldás: kontrollcsoport nélkül nem lehet eldönteni.
- nem hat megjegyzés felirat: (A „nem hat” a modellben igaz, de a vizsgálatból nem tudhattad.)
- létszám csúszka: résztvevők csoportonként
- sorsolás gomb: Új sorsolás
- kis minta felirat: kis minta: a különbség a véletlen műve is lehet

## 5. Tévhit: „Mindegy, ki kerül a kezelt csoportba”
Most a kutató választ: a szert a **reményteljesebbnek látszók** kapják. Az ő tartós állapotuk jobb, belépéskor tehát a napi ingadozás nagyobb része tette rosszá a pontszámukat – ezért erősebben „javulnak”.

Kamu hatás! A ==véletlen besorolás== a látható és a rejtett különbségeket is kiegyenlíti.

### Feliratok
- tévhit felirat: „Mindegy, ki kerül a kezelt csoportba.”
- tévhit cáfolat felirat: A sorsolás kiegyenlíti a csoportokat – a kiválasztás nem.
- sorsolás mód gomb: Sorsolás
- kutató mód gomb: A kutató választ
- tartós átlag felirat: tartós állapot átlaga: # pont
- kamu hatás felirat: kamu hatás!

## 6. Placebo és vakpróba
A **placebo** hatóanyag nélküli, de ugyanolyannak látszó szer. Ha a beteg tudja, hogy kezelik, a várakozás átszínezheti, amit a tüneteiről mond.

**Kettős vak** vizsgálatban sem a beteg, sem a mérő nem tudja, ki mit kapott. Mit mutatott ==234 vizsgálat összesítése==? Nézd a kártyát!

### Feliratok
- vak cím: Ki tudja, ki mit kapott?
- nyílt gomb: Nyílt vizsgálat
- vak gomb: Kettős vak, placebóval
- kapszula a felirat: A
- kapszula b felirat: B
- szer kapszula felirat: X szer
- placebo kapszula felirat: placebo
- semmi felirat: semmi
- beteg szerep felirat: beteg
- mérő szerep felirat: mérő
- tudja felirat: tudja
- nem tudja felirat: nem tudja
- beszámolt javulás felirat: javulás a betegek beszámolója szerint (pont)
- kezelt oszlop felirat: kezelt
- kontroll oszlop felirat: kontroll
- várakozás felirat: + várakozás (# pont, modell)
- cochrane cím felirat: Honnan tudjuk? · Cochrane-áttekintés
- cochrane 1 felirat: # randomizált vizsgálat, # betegség: placebo kontra semmilyen kezelés
- cochrane 2 felirat: Csak # vizsgálat torzítási kockázata volt alacsony.
- cochrane 3 felirat: „Nem találtuk, hogy a placebo általában fontos klinikai hatással járna.”
- cochrane 4 felirat: „Bizonyos helyzetekben befolyásolhatja a betegek által jelzett tüneteket, főleg a fájdalmat és a hányingert.”
- cochrane 5 felirat: A szerzők szerint ezt nehéz elválasztani a torzított beszámolótól.
- forrás cochrane felirat: Hróbjartsson & Gøtzsche, Cochrane Database Syst Rev, 2010, CD003974

### Adatok
- várakozás torzítása: 0,8 pont
<!-- forrás: kitalált példa – modellparaméter (a beszámolót torzító várakozás nagysága), 2026-12-16 -->
- placebo-vizsgálatok száma: 234
<!-- forrás: Hróbjartsson A, Gøtzsche PC: Placebo interventions for all clinical conditions. Cochrane Database Syst Rev 2010, Issue 1, CD003974, doi:10.1002/14651858.CD003974.pub3, PMID 20091554 (absztrakt: „Outcome data were available in 202 out of 234 included trials, investigating 60 clinical conditions”), https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=20091554&rettype=abstract, megnézve: 2026-12-16 -->
- placebo-vizsgálatok adattal: 202
<!-- forrás: ugyanott (Hróbjartsson & Gøtzsche 2010, absztrakt), megnézve: 2026-12-16 -->
- vizsgált betegségek száma: 60
<!-- forrás: ugyanott (Hróbjartsson & Gøtzsche 2010, absztrakt), megnézve: 2026-12-16 -->
- alacsony torzítású vizsgálatok: 16
<!-- forrás: ugyanott (Hróbjartsson & Gøtzsche 2010, absztrakt: „16 trials (8%)” alacsony torzítási kockázattal), megnézve: 2026-12-16 -->

## 7. Hígítás: mennyi marad a molekulákból?
A homeopátiás **C-skálán** minden lépés százszoros hígítás. 1 mól anyag kb. 6 · 10^23 molekula (**Avogadro-állandó**: {Avogadro-állandó}).

12 lépés után a hígítás 100^12 = 10^24-szeres: a várható molekulaszám ==1 alá esik==. Húzd a csúszkát!

### Feliratok
- hígítás cím: Minden lépés: 1 rész oldat + 99 rész víz
- hígítás csúszka: hígítási lépések (C)
- lépés felirat: #C
- várható felirat: ≈ #
- molekulák felirat: várható molekulaszám (log. skála)
- lépés tengely felirat: hígítási lépés (C)
- egy molekula felirat: 1 molekula
- nincs molekula felirat: itt már egyetlen molekula sem várható
- sok felirat: sok
- tényleges felirat: ebben az adagban: # db
- áttöltés felirat: ×1/100
- hígítás eredmény felirat: #C = #-szoros hígítás → várhatóan # molekula
- easac cím felirat: Hivatalos tudományos értékelés · EASAC, 2017
- easac 1 felirat: „Nincs olyan ismert betegség, amelyre robusztus, megismételhető bizonyíték mutatná, hogy a homeopátia a placebohatáson túl hatásos.”
- easac 2 felirat: Az Európai Akadémiák Tudományos Tanácsadó Testülete, korábbi átfogó értékelésekkel egyetértésben.

### Adatok
- Avogadro-állandó: 6,02214076 · 10^23 1/mol
<!-- forrás: NIST, CODATA 2022 ajánlott értékek, „Avogadro constant”: 6.022 140 76 × 10^23 mol^-1 (pontos érték, SI 2019), https://physics.nist.gov/cgi-bin/cuu/Value?na, megnézve: 2026-12-16 -->
- hígítás lépésenként: 100
<!-- forrás: a C-skála definíciója (centezimális, 1 : 100 lépésenként); EASAC 2017, 3.1 pont: sok szert olyan sokszor hígítanak, hogy az eredeti anyagból semmi sem marad (lásd lent), megnézve: 2026-12-16 -->

## 8. Horoszkóp vakpróbán
Hogyan tesztelnéd a horoszkópot? **Vakpróbával**: a résztvevő jegy és név nélkül kapja meg a {jegyek száma} leírást, és kiválasztja, melyik illik rá.

Ha a leírások semmit sem árulnak el, a találati arány a véletlen szintjén marad: ==1/12 ≈ 8 %==. A kitalált szimuláció a puszta véletlent mutatja.

> megjegyzés: Feladat: vessetek össze két horoszkópot ugyanarra a napra!

### Feliratok
- horoszkóp cím: Melyik leírás illik rád? (jegy és név nélkül)
- leírás felirat: leírás
- saját leírás felirat: a te jegyed – de nem tudod, melyik
- résztvevők csúszka: résztvevők száma
- találati arány felirat: találati arány
- résztvevők tengely felirat: résztvevők száma (log. skála)
- véletlen szint felirat: véletlen szint: 1/# ≈ #
- eddig felirat: # résztvevő, # találat → #

### Adatok
- jegyek száma: 12
<!-- forrás: az állatöv 12 jegye (közismert); a kísérlet kitalált példa, 2026-12-16 -->

## 9. Összefoglalás: a bizonyíték-létra
Minden fok egy **másik magyarázatot** zár ki: a kontrollcsoport a magától javulást és a regressziót, a sorsolás a kiválasztást, a vakpróba a várakozást, a nagy minta és a ==megismétlés== a véletlent.

A tudomány nem egy meggyőző esetre épít, hanem ellenőrizhető, megismételhető kísérletekre.

> megjegyzés: Kapcsolódik: biológia 9–10/14 (szűrés), matematika 9–10/15 (valószínűség), matematika 11–12/14 (kiválasztás).

### Feliratok
- létra cím: A bizonyíték-létra
- fok 1 felirat: egy meggyőző eset
- fok 2 felirat: előtte–utána mérés
- fok 3 felirat: kontrollcsoport
- fok 4 felirat: sorsolás (randomizálás)
- fok 5 felirat: kettős vak, placebo
- fok 6 felirat: nagy minta, megismétlés
- kizár 2 felirat: mér, de a javulás magától is jöhet
- kizár 3 felirat: kizárja: magától javulás, regresszió
- kizár 4 felirat: kizárja: kiválasztási torzítás
- kizár 5 felirat: kizárja: várakozás, torzított beszámoló
- kizár 6 felirat: kizárja: véletlen egyezés
- kizár 1 felirat: csak egy történet – bármi okozhatta
- erősebb felirat: erősebb bizonyíték

<!-- Vitatott / bizonytalan pontok:
- A placebohatás nagysága vitatott. A lecke a Cochrane-áttekintés (Hróbjartsson & Gøtzsche 2010) következtetését adja
  vissza, saját fordításban: „általában nincs fontos klinikai hatás”, de a beteg által jelzett tünetekre (főleg fájdalom,
  hányinger) hathat, és ezt nehéz elválasztani a torzított beszámolótól. A számokat (234 / 202 / 60 / 16) és a
  következtetést CSAK AZ ABSZTRAKTBÓL (PubMed, PMID 20091554) láttuk; a teljes áttekintést nem. A folyamatos kimeneteknél
  az áttekintés kis, de szignifikáns összhatást talált (fájdalom, hányinger, asztma, fóbia) – a lecke ezt a „bizonyos
  helyzetekben” mondattal adja vissza.
- A homeopátia hivatalos értékelése: a lecke az EASAC (European Academies' Science Advisory Council) 2017. szeptemberi
  állásfoglalását idézi, saját fordításban: „Homeopathic products and practices: assessing the evidence and ensuring
  consistency in regulating medical claims in the EU”, Summary: „…there are no known diseases for which there is
  robust, reproducible evidence that homeopathy is effective beyond the placebo effect.”
  https://www.interacademies.org/sites/default/files/2020-04/easac_homepathy_statement_web_final.pdf, megnézve:
  2026-12-16. (Hivatalos testületi dokumentum; a szövegrész a fordítás forrása.)
- Az ausztrál NHMRC 2015-ös értékelését a terv javasolta; a https://www.nhmrc.gov.au/about-us/publications/homeopathy
  oldal 2026-12-16-án is elutasította a lekérést (403). Az NHMRC-t a lecke ezért NEM idézi; az EASAC 2017 (5. oldal)
  szerint az NHMRC 57 szisztematikus áttekintést elemzett 68 betegségre, és arra jutott, hogy nincs olyan ismert
  betegség, amelyre megbízható bizonyíték volna (másodlagos forrás – ellenőrizendő).
- A horoszkóp vakpróbája kitalált szimuláció (a véletlen szintje). Valódi kettős vak próba: S. Carlson: A double-blind
  test of astrology, Nature 318 (1985) 419–425, doi:10.1038/318419a0 (a bibliográfiai adat a Crossref-ből ellenőrizve,
  2026-12-16; a cikk eredményét nem olvastuk, ezért a lecke nem idézi).
- A regresszió az átlaghoz definíciója: Barnett AG, van der Pols JC, Dobson AJ: Regression to the mean: what it is and
  how to deal with it. Int J Epidemiol 2005;34(1):215–220, doi:10.1093/ije/dyh299, PMID 15333621 (absztrakt: a hatás
  nagyobb mérési ingadozásnál, és ha a követést csak a kiinduló érték alapján kiválasztott alcsoportban nézzük;
  tervezéssel – pl. véletlen besorolású kontrollcsoporttal – kezelhető), megnézve: 2026-12-16 (csak az absztrakt).
- > tervjavítás: a brief a hivatalos értékelésre az NHMRC 2015-öt adta (ellenőrizendő); helyette EASAC 2017 (elérhető,
  ellenőrzött). A brief „csoportlétszám-csúszka (10–200)” helyett a csúszka csoportonként 10–100 főt állít (a 200
  résztvevő kettéosztva). A brief „egy tipikus hígításban” kifejezését a lecke nem használja (nincs forrás arra, mi a
  „tipikus”); helyette a 12C küszöböt és az EASAC mondatát adja. A brief „70 %” helyett a modell eredménye: 75 %.
-->

<!-- Modell-egyszerűsítések és források:
- Kísérleti aréna (TtTrial, modell, kitalált adat): 800 kitalált jelentkező; tartós állapot ~ N(5; 1,2), napi
  ingadozás ~ N(0; 1,3) (a 3. lépésben 0–2 között állítható), a pontszám 0–10 közé vágva; a belépés napján a
  legrosszabb 200 kerül be. Az X szernek nincs hatása; a természetes lefolyást (a betegség magától múlását) a modell
  kihagyja – a 3. lépés megjegyzése kimondja. Minden véletlen seedből (zárt alak), visszalépve ugyanaz.
- 5. lépés: „a kutató választ” = a 200 belépőből a (tartós állapot + becslési hiba) szerint jobbnak látszó 100 kerül a
  kezelt csoportba. A kamu hatás oka a regresszió: a jobb tartós állapotú belépőknél a belépési pontszám nagyobb részét
  adta a napi ingadozás.
- 6. lépés: a várakozás torzítása (0,8 pont) kitalált modellparaméter; nyílt vizsgálatban csak a kezelt csoport
  beszámolóját torzítja, placebokontrollos kettős vak vizsgálatban mindkét csoportét egyformán.
- 7. lépés: a várható molekulaszám N_A · 100^−n (az 1 mól anyagot tartalmazó oldattal azonos térfogatú, továbbvitt
  adagban); a pohárban rajzolt pöttyök szemléltetés (a „sok” jel 90 pöttye nem a valódi szám), kis várható értéknél
  seedelt Poisson-minta. 12C: 6,02 · 10^23 / 10^24 ≈ 0,60; 30C: ≈ 6,0 · 10^−37 (saját számolás, a kód L.checks()-szel
  újraszámolja).
- 8. lépés: 12 leírás, minden résztvevő véletlenszerűen választ (seedelt), a találati arány a véletlen szintjéhez
  (1/12 ≈ 8,3 %) tart. Kitalált adat.
- Nincs a leckében valódi betegség-, gyógyszer-, készítmény- vagy márkanév, és nincs egyéni egészségügyi tanács.
-->

<!-- licenc: a lecke nem tartalmaz átvett adatsort; a számok (Cochrane-absztrakt, EASAC, NIST) tényadatok idézéssel,
     a két idézet saját fordítás. Minden ábra saját rajz. -->

<!-- Szakmai ellenőrzés: klinikai kutatásmódszertanban jártas orvos vagy biostatisztikus, dátum: –, ajánlás verziója: –
     (még nincs lektorálva: a placebohatás és a Cochrane-következtetés megfogalmazása és fordítása; a regresszió az
     átlaghoz modellje és a „kamu hatás” magyarázata (5. lépés); a kettős vak / placebokontroll leírása és a várakozás-
     modell; az EASAC-idézet fordítása és a homeopátia-lépés hangneme; a bizonyíték-létra fokai) -->
