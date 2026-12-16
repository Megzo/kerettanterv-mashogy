# Mitől lesz egy kőzetből érc? – ércminőség, ár, technológia és a városi bányászat
tantárgy: Természettudomány · évfolyam: 11. · témakör: 3. Nyersanyagok, energiaforrások · programok: Földrajz 1., Földrajz 7., Kémia 5.

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/termeszettudomany-11/05-erc-telefon.md

  Kerettanterv (Természettudomány 11., 3. Nyersanyagok, energiaforrások, gimnázium 4 évfolyamos, NAT 2020):
  tanulási eredmény: „ismeri napjaink legjelentősebb ipari nyersanyagait (ércek és nemércek) és fosszilis
  energiahordozóit, érti a felhasználásukhoz kapcsolódó gazdasági és technológiai összefüggéseket;”; „érti a
  másodlagos nyersanyagok felhasználásának fenntarthatósági, környezeti előnyeit, példákkal igazolja ennek
  technológiai lehetőségeit és korlátait.” · fejlesztési feladat: „A 21. századi technológiák kulcsfontosságú
  alapanyagai, a járműgyártás, a félvezetőipar nyersanyagszükséglete, környezeti hatása (pl. Li, ritkaföldfémek
  stb.)” · fogalmak: „nyersanyag, másodlagos nyersanyag, érc, … újrahasznosítás, körfolyamat”.
  Földrajz 1.: „a 21. században újabb és újabb kőzetek válnak érccé”; javasolt tevékenység: „Mobiltelefonban lévő
  elemeket hordozó ásványok és kőzetek felkutatása, előfordulási helyük és gyakoriságuk”. Földrajz 7.: a hulladék
  okozta környezeti problémák. Kémia 5.: „életciklus-elemzés, tervezett elavulás”.

  Kapcsolódás (nem ismétli): kémia 9–10/14 alumínium – a fém előállítása (redukció, elektrolízis) és az
  újrahasznosítás energiaigénye; földrajz 9–10/12 globalizáció – az ellátási lánc. Kémia 7–8/14 (kőolaj) nem
  kapcsolódik. Itt az érc FOGALMA (gazdasági határ), az ércminőség ára (meddő) és a városi bányászat a téma.

  Szerkesztői elvek (terv 1.3): nincs cég-, márka-, bánya- vagy országnév, nincs országrangsor; a nyersanyag-
  konfliktusokról a lecke nem szól. A kitalált hegy (3. lépés) „modell” + „kitalált adat” bélyeget kap.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: Kísérlet
- magyarázat felirat: Magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- modell bélyeg: MODELL
- kitalált bélyeg: KITALÁLT ADAT
- becslés bélyeg: BECSLÉS
- saját számolás bélyeg: SAJÁT SZÁMOLÁS
- grafikon x: ércminőség (g/t, log. skála)
- grafikon y: kőzet 1 t fémhez (t, log. skála)
- egy százalék jel: 1 %
- tíz százalék jel: 10 %
- száz százalék jel: 100 %

## 1. Hol van több arany?
Egy tonna **aranyérc** egy külszíni bányából vagy egy tonna kidobott mobiltelefon: ==melyikben van több arany?==

Régi telefonokban tonnánként kb. {telefon aranytartalma}, külszíni bányák ércében csak {aranyérc külszíni bányában} arany van. A kidobott telefon gazdagabb „érc”, mint a hegy!

> megjegyzés: 2005-ös, akkumulátor nélküli telefonok; a mai okostelefonokban kevesebb az arany.

### Feliratok
- tipp kérdés: Melyik tonnában van több arany?
- tipp telefon: a telefonokban
- tipp érc: az ércben
- tipp egyforma: kb. ugyanannyi
- telefon halom felirat: 1 t kidobott mobiltelefon
- telefonok száma felirat: ≈ # db, egyenként # g (2005)
- érc kocka felirat: 1 t aranyérc (külszíni bánya)
- arany telefon felirat: ≈ # g arany
- arany érc felirat: # g arany
- föld alatti felirat: föld alatti bányában: # g/t
- egy pötty felirat: 1 pötty = 1 g arany
- forrás 1: Forrás: USGS 2006 (2005-ös telefonok); Calvo és mtsai 2016

### Adatok
- telefon aranytartalma: 300 g/t (2005)
<!-- forrás: Sullivan, D. E.: Recycled Cell Phones – A Treasure Trove of Valuable Metals. USGS Fact Sheet 2006-3097, 2006, https://pubs.usgs.gov/fs/2006/3097/ , megnézve: 2026-12-16. „1 metric ton of obsolete cell phones (exclusive of batteries)” – egy újrahasznosító cég 2005-ös becslése a USGS közlésében; közkincs (USA szövetségi kormány) -->
- telefon tömege: 113 g (2005)
<!-- forrás: ugyanott (USGS FS 2006-3097): „In 2005, a typical cell phone weighed about 4 ounces (113 grams)”, akkumulátor és töltő nélkül, megnézve: 2026-12-16 -->
- telefonok száma egy tonnában: 8800 db
<!-- forrás: saját számolás: 1 000 000 g / 113 g ≈ 8850, a vásznon százasra lefelé kerekítve (8800); a lecke L.checks()-ben újraszámolja -->
- aranyérc külszíni bányában: 1–4 g/t
<!-- forrás: Calvo, G., Mudd, G., Valero, A., Valero, A.: Decreasing Ore Grades in Global Metallic Mining: A Theoretical Issue or a Global Reality? Resources 5(4):36, 2016, https://www.mdpi.com/2079-9276/5/4/36 , megnézve: 2026-12-16 – „Usually open cut mines have lower grades, around 1 to 4 g/t, while underground mines can reach up to 8 to 10 g/t”; CC BY -->
- aranyérc föld alatti bányában: 8–10 g/t
<!-- forrás: ugyanott (Calvo és mtsai 2016), megnézve: 2026-12-16 -->

## 2. Mi van egy telefonban?
A **nyersanyag** a természetből kitermelt anyag, amelyből terméket gyártunk. Egy kutatócsoport egy okostelefonban {vizsgált fémes elemek száma} fémes elemet mért meg – a periódusos rendszer nagy része ott van.

==Kattints egy kiemelt elemre!== Megmutatja, hol van a telefonban, és honnan bányásszák.

> megjegyzés: Sok fém nem önálló bányából jön: más fém ércének melléktermékeként nyerik.

### Feliratok
- pse cím: Fémek egy mobiltelefonban (válogatás)
- kategória elektronika: elektronika: nyáklap, chipek
- kategória kijelző: kijelző
- kategória akkumulátor: akkumulátor
- kategória mágnes: mágnes
- hol felirat: hol van?
- honnan felirat: honnan bányásszák?
- kattints felirat: Kattints egy színes cellára!
- Cu hol: vezetékek, nyáklap
- Cu honnan: rézérc, főleg kalkopirit
- Ag hol: elektronika (USGS 2006: 3,14 kg/t)
- Au hol: nyáklap – a telefon aranyának 90 %-a
- Au honnan: aranyérc, külszíni bányában 1–4 g/t
- Pd hol: nyáklap (kondenzátorok)
- Pd honnan: platinafém-tartalmú nikkel- és rézérc
- Pt hol: nyáklap
- Pt honnan: platinafém-tartalmú nikkel- és rézérc
- Sn hol: elektronika (USGS 2006)
- Sn honnan: kassziterit, SnO2
- Ta hol: kondenzátorok
- Ta honnan: kolumbit–tantalit („koltan”)
- Ga hol: chipek, LED-ek
- Ga honnan: a bauxit feldolgozásának mellékterméke
- In hol: érintőképernyő (indium-ón-oxid)
- In honnan: a cinkgyártás mellékterméke
- Li hol: lítiumion-akkumulátor
- Li honnan: pegmatit (spodumen) és sós rétegvíz
- Co hol: az akkumulátor katódja
- Co honnan: főleg a rézbányászat mellékterméke
- Nd hol: apró, erős mágnesek (Nd–Fe–B)
- Nd honnan: bastnäsit és monacit (ritkaföldfém-ásványok)
- forrás 2: Forrás: USGS 2006, 2017 (PP 1802); Bookhagen és mtsai 2020

### Adatok
- vizsgált fémes elemek száma: 53
<!-- forrás: Bookhagen, B. és mtsai: Metallic resources in smartphones. Resources Policy 68:101750, 2020, doi:10.1016/j.resourpol.2020.101750 (összefoglaló: https://ideas.repec.org/a/eee/jrpoli/v68y2020ics0301420720301392.html), megnézve: 2026-12-16 – CSAK AZ ÖSSZEFOGLALÓT LÁTTUK; a nyáklap tartalmazza a mért Au 90 %-át, a Cu 98 %-át, a Pd 99 %-át, az In 86 %-át, a Ta 93 %-át; a mágnesek a ritkaföldfémek 96 %-át -->

## 3. Mitől érc a kőzet?
Az **érc** olyan kőzet, amelyből a fémet ==az adott áron és technológiával megéri kinyerni==. A határ a **határérték-ércminőség**: az ennél szegényebb kőzet meddő.

Emeld a fémárat vagy a kinyerést: a határ lejjebb csúszik, és a meddő egy része érccé válik.

> megjegyzés: Kitalált hegy, egyszerű modell: kihagyja a szállítást, a melléktermékeket és a környezeti költséget.

### Feliratok
- hegy cím: Egy kitalált hegy metszete
- érc felirat: érc
- meddő felirat: meddő
- ércminőség skála: a kőzet ércminősége
- határ felirat: határ: #
- érc arány felirat: érc a hegyben: # %
- szabály felirat: érc, ha a kőzetben lévő fém ára
- szabály felirat 2: × kinyerés ≥ a kitermelés költsége
- fémár csúszka: Fémár (az alapár hányszorosa)
- kinyerés csúszka: Technológia: a kinyert fém aránya (%)

### Adatok
- alap határérték-ércminőség: 1,0 % (modell)
<!-- forrás: kitalált példa – modellparaméter (fémár ×1, kinyerés 60 % mellett); a képlet: határ = költség / (fémár · kinyerés), azaz határ = alap · (alap kinyerés / kinyerés) / árszorzó -->
- alap kinyerés: 60 % (modell)
<!-- forrás: kitalált példa – modellparaméter; nagyságrendje az 1900 körüli rézkinyeréshez igazodik (4. lépés) -->
- hegy medián ércminősége: 0,45 % (modell)
<!-- forrás: kitalált példa – a hegy celláinak ércminősége seedelt lognormális eloszlás egy dúsabb érctesttel -->

## 4. Honnan tudjuk? A rézérc szegényedik
Kutatók {vizsgált rézbányák száma} rézbánya éves jelentéseit gyűjtötték össze: a súlyozott átlagos ércminőség 2003 és 2013 között {rézérc ércminőségének csökkenése}-kal csökkent. Ma a világátlag kb. {rézérc világátlaga}.

Közben a technológia is javult: ==1935-ben az 1 %-os érc annyi rezet adott, mint 1900 körül az 1,5 %-os==.

> megjegyzés: Két különböző minta: az összevetés irányt mutat, nem pontos sort.

### Feliratok
- honnan cím: Honnan tudjuk? Bányajelentések és statisztikák
- honnan módszer: a bányák éves jelentései és állami bányászati évkönyvek adataiból
- kártya bányák: # rézbánya jelentései
- kártya ma: Réz egy tonna ércben
- kártya technológia: Ugyanannyi réz – más technológia
- index 2003: 2003
- index 2013: 2013
- súlyozott átlag felirat: súlyozott átlag, 2003 = 100
- USA 1934 felirat: USA, 1934
- világátlag felirat: világátlag (2016)
- érc 1900 felirat: 1900 körül
- érc 1935 felirat: 1935
- réz kg felirat: # kg réz
- ércminőség kinyerés felirat: # érc × # kinyerés
- forrás 4: Forrás: Calvo és mtsai 2016; Rötzer és Schmidt 2018

### Adatok
- vizsgált rézbányák száma: 25
<!-- forrás: Calvo és mtsai 2016 (lásd 1. lépés): „A total of 25 copper mines have been included in the analysis”, megnézve: 2026-12-16 -->
- rézérc ércminőségének csökkenése: 25 %
<!-- forrás: Calvo és mtsai 2016: „the combined weighted decrease of the copper ore grade in all the mines analyzed was approximately 25% from 2003 to 2013”, megnézve: 2026-12-16 -->
- rézérc világátlaga: 0,62 % (2016)
<!-- forrás: Calvo és mtsai 2016: „At present, the global average copper ore grades for copper mines is approximately 0.62% of Cu content”, megnézve: 2026-12-16 -->
- USA rézérce 1934-ben: 1,9 %
<!-- forrás: Rötzer, N., Schmidt, M.: Decreasing Metal Ore Grades – Is the Fear of Resource Depletion Justified? Resources 7(4):88, 2018, https://www.mdpi.com/2079-9276/7/4/88 , megnézve: 2026-12-16 (CC BY 4.0) – „the average metal content fell from 1.9% in 1934 to 1.5% in 1936” (USA), a Minerals Yearbook 1938 nyomán – MÁSODLAGOS forrás -->
- ércminőség 1900 körül: 1,5 %
<!-- forrás: Rötzer és Schmidt 2018 (Corry és Kiessling 1938 nyomán – MÁSODLAGOS): 1935-ben az 1 %-os érc 90 %-os kinyeréssel annyit adott, mint 1900 körül az 1,5 %-os 60 %-kal, megnézve: 2026-12-16 -->
- kinyerés 1900 körül: 60 %
<!-- forrás: ugyanott (Rötzer és Schmidt 2018) -->
- ércminőség 1935-ben: 1 %
<!-- forrás: ugyanott (Rötzer és Schmidt 2018) -->
- kinyerés 1935-ben: 90 %
<!-- forrás: ugyanott (Rötzer és Schmidt 2018) -->
- kinyert réz tonnánként: 9 kg
<!-- forrás: saját számolás: 1000 kg · 1,5 % · 60 % = 1000 kg · 1 % · 90 % = 9 kg; a lecke L.checks()-ben újraszámolja -->

## 5. Tévhit: „Elfogynak a fémek”
Ha a réz hordóban lenne, az 1999-es {réztartalék 1999-ben} tartalék évi {réztermelés 1999-ben} kitermeléssel 2024-re majdnem kiürült volna.

De a **tartalék** ==gazdasági fogalom==: a lelőhelyek most gazdaságosan kitermelhető része. Új lelőhely, jobb technológia, magasabb ár – és nő: 2024-ben {réztartalék 2024-ben}.

> megjegyzés: A korlát inkább az energia, a víz és a meddő.

### Feliratok
- tévhit felirat: TÉVHIT
- tévhit idézet: „Elfogynak a fémek, mint a víz a hordóból.”
- hordó felirat: ha hordó lenne (saját számolás)
- mért felirat: a felmért tartalék (USGS)
- év felirat: #
- tartalék felirat: # millió t
- elég felirat: évi termeléssel ≈ # évre elég
- definíció cím: Tartalék (USGS, saját fordítás)
- definíció szöveg: „Az a rész, amely a meghatározás idején gazdaságosan kitermelhető.”
- újra gomb: Lejátszás újra
- forrás 5: Forrás: USGS Mineral Commodity Summaries 2000, 2025

### Adatok
- réztartalék 1999-ben: 340 millió t
<!-- forrás: USGS: Mineral Commodity Summaries 2000, Copper, „World total … Reserves 340,000” (ezer t réztartalom), https://d9-wret.s3.us-west-2.amazonaws.com/assets/palladium/production/mineral-pubs/copper/240300.pdf , megnézve: 2026-12-16; közkincs -->
- réztermelés 1999-ben: 12,6 millió t (becslés)
<!-- forrás: ugyanott (MCS 2000): világ bányatermelése 1999e = 12 600 ezer t (a USGS becslése), megnézve: 2026-12-16 -->
- réztartalék 2024-ben: 980 millió t
<!-- forrás: USGS: Mineral Commodity Summaries 2025, Copper, „World total (rounded) … Reserves 980,000” (ezer t), https://pubs.usgs.gov/periodicals/mcs2025/mcs2025.pdf , megnézve: 2026-12-16; közkincs -->
- réztermelés 2024-ben: 23 millió t (becslés)
<!-- forrás: ugyanott (MCS 2025): világ bányatermelése 2024e = 23 000 ezer t (a USGS becslése), megnézve: 2026-12-16 -->
- hordó maradéka 2024-ben: 25 millió t
<!-- forrás: saját számolás: 340 − 25 · 12,6 = 25 millió t (állandó, 1999-es kitermeléssel – a valódi kitermelés nőtt, így a hordó a valóságban még hamarabb kiürült volna); a lecke L.checks()-ben újraszámolja -->

## 6. Az ára: a meddőhegy
Egy tonna fémhez ennyi kőzetet kell kitermelni: 1 t osztva az ércminőséggel. ==Fele akkora ércminőség – kétszer annyi kőzet.==

A {rézérc világátlaga}-os ércből egy tonna rézhez kb. {kőzet egy tonna rézhez} kőzet kell. A vizsgált bányákban a szegényebb érc több energiát is igényelt.

> megjegyzés: Modell: teljes kinyeréssel számol – a valóságban még több.

### Feliratok
- meddő cím: Mennyi kőzet kell egy tonna rézhez?
- meddő csúszka: A rézérc ércminősége (%)
- csúszka pont: #
- meddő érték felirat: 1 t rézhez ≈ # t kőzet
- fele felirat: fele ekkora érc: ≈ # t
- hegy alatt felirat: meddő és érc együtt
- fém kocka felirat: 1 t réz
- terület arányos: a terület arányos a tömeggel
- forrás 6: Forrás: Calvo és mtsai 2016; Rötzer és Schmidt 2018

### Adatok
- kőzet egy tonna rézhez: 161 t
<!-- forrás: saját számolás: 1 t / 0,0062 ≈ 161,3 t (teljes kinyeréssel); a lecke L.checks()-ben újraszámolja. Az energia–ércminőség kapcsolat: Calvo és mtsai 2016, „the general trend is that the energy consumption increases when the ore grade decreases” -->

## 7. Városi bányászat
A **másodlagos nyersanyag** hulladékból visszanyert anyag. A kidobott elektronika ilyen „városi bánya”: ==a nyáklap aranyban, rézben, palládiumban gazdagabb, mint a ma bányászott ércek==.

2022-ben a világon {e-hulladék 2022-ben} e-hulladék keletkezett; csak {dokumentáltan újrahasznosított arány} került dokumentáltan begyűjtésre és újrahasznosításra.

> megjegyzés: Kapcsolj át: arany vagy réz?

### Feliratok
- városi cím: 1 t fémhez: bánya vagy telefon?
- arany gomb: Arany
- réz gomb: Réz
- aranyérc pont: aranyérc (1–4 g/t)
- telefon arany pont: telefon (arany)
- rézérc pont: rézérc
- telefon réz pont: telefon (réz)
- szorzó felirat: # × gazdagabb
- telefon darab felirat: ≈ # millió telefon
- e-hulladék cím: E-hulladék a világon, 2022
- e-hulladék összes: # millió t
- egy négyzet felirat: 1 négyzet = 1 %
- begyűjtve felirat: dokumentáltan újrahasznosítva: #
- forrás 7: Forrás: USGS 2006; Calvo és mtsai 2016; Global E-waste Monitor 2024

### Adatok
- telefon réztartalma: 140 kg/t (2005)
<!-- forrás: USGS FS 2006-3097 (lásd 1. lépés): „copper content was 140 kilograms” 1 t telefonban, megnézve: 2026-12-16 -->
- e-hulladék 2022-ben: 62 millió t
<!-- forrás: Baldé, C. P. és mtsai: The Global E-waste Monitor 2024. ITU és UNITAR (ENSZ), 2024, https://ewastemonitor.info/the-global-e-waste-monitor-2024/ , megnézve: 2026-12-16 – „A record 62 million tonnes (Mt) of e-waste was produced in 2022”; számok idézéssel -->
- dokumentáltan újrahasznosított arány: 22,3 %
<!-- forrás: ugyanott (GEM 2024): „documented as having been properly collected and recycled in 2022”, megnézve: 2026-12-16 -->

## 8. Körfolyamat – és a korlátai
Lineáris úton a telefon a lerakóba jut. A **körfolyamatban** begyűjtik, szétszedik, és **újrahasznosítással** a fém visszatér a gyártásba.

De a szokásos eljárás a fémérték kb. {visszanyerhető fémérték}-át adja vissza – főleg aranyat, rezet, palládiumot. Az **életciklus-elemzés** ==a termék teljes útját méri fel a bányától a hulladékig==.

### Feliratok
- kör cím: Lineáris út vagy körfolyamat?
- lineáris gomb: Lineáris út
- kör gomb: Körfolyamat
- bánya csomópont: bánya
- gyártás csomópont: gyártás
- használat csomópont: használat
- lerakó csomópont: lerakó
- begyűjtés csomópont: begyűjtés
- szétszedés csomópont: szétszedés
- visszanyerés csomópont: visszanyerés
- új nyersanyag felirat: új érc is kell
- korlát cím: A korlátok
- korlát keverék: Keverék: sok fém, kis adagokban
- korlát keverék 2: forrasztva, ragasztva, összeépítve
- korlát érték: Érték ≠ tömeg
- korlát érték 2: visszanyerhető: a fémérték #-a – ez a tömegnek csak #-a
- korlát rfe: Ritkaföldfémek
- korlát rfe 2: az igény #-át fedezi az e-hulladék
- forrás 8: Forrás: Bookhagen és mtsai 2020; Global E-waste Monitor 2024

### Adatok
- visszanyerhető fémérték: 82 %
<!-- forrás: Bookhagen és mtsai 2020 (CSAK ÖSSZEFOGLALÓ): a fémérték kb. 82 %-a a mai szokásos eljárásokkal visszanyerhető (Au, Cu, Pd, Pt), megnézve: 2026-12-16 -->
- visszanyert fémek tömegaránya: 6 %
<!-- forrás: ugyanott (Bookhagen és mtsai 2020, összefoglaló): ez a négy fém a készülék tömegének csak kb. 6 %-a, megnézve: 2026-12-16 -->
- ritkaföldfém-igény fedezete: 1 %
<!-- forrás: Global E-waste Monitor 2024 (lásd 7. lépés): „Just 1% of rare earth element demand is met by e-waste recycling”, megnézve: 2026-12-16 -->

## 9. Összefoglalás
- Az **érc** gazdasági fogalom: az ár és a technológia dönti el, melyik kőzet érc.
- Szegényebb érc: több kőzet, energia és meddő egy tonna fémhez.
- A kidobott telefon gazdag „érc” – ==a körfolyamat a begyűjtéssel kezdődik==.

> megjegyzés: Folytatás: kémia 9–10/14 (fémek előállítása, az újrahasznosítás energiája), földrajz 9–10/12 (ellátási lánc).

### Feliratok
- össz 1: ár × technológia → mi érc
- össz 2: fele ércminőség → 2 × kőzet
- össz 3: a telefon is „érc” – ha begyűjtjük
- össz cím: Az érc: a kőzet, a pénz és a technológia találkozása

<!-- licenc: Az adatsorok rövid, idézett számok, nem átvett idősorok. USGS (FS 2006-3097, PP 1802, MCS 2000, MCS 2025): az USA szövetségi kormányának munkái, közkincs, hivatkozással. Calvo és mtsai 2016 (Resources): CC BY. Rötzer és Schmidt 2018 (Resources): CC BY 4.0. Global E-waste Monitor 2024 (ITU/UNITAR) és Bookhagen és mtsai 2020 (Resources Policy, Elsevier): csak idézett számok, forrásmegjelöléssel; ábrát nem vettünk át. Minden rajz saját, a számokból. -->

<!-- Vitatott / bizonytalan pontok:
  – Aranyérc ércminősége: nincs egyetlen „tipikus” szám. Calvo és mtsai 2016: külszíni bányák 1–4 g/t, föld alatti 8–10 g/t,
    a vizsgált bányák átlaga 5,26 g/t; országos átlagok 2,65–9,83 g/t (Mudd 2007 nyomán, a Calvo-cikkben idézve). A lecke
    tartományt mutat (1–4 g/t és 8–10 g/t). A brief „ma ≈ 1 g/t” (ellenőrizendő) adatát nem írtuk ki.
  – A telefon aranytartalma (300 g/t) egy újrahasznosító cég 2005-ös becslése, a USGS közlésében, akkumulátor nélküli
    régi mobiltelefonokra. Bookhagen és mtsai 2020 (csak összefoglaló): kb. 16,8 mg Au/okostelefon – a készülék tömegét az
    összefoglaló nem adja, ezért g/t-re nem számoltunk át. A lecke a régi adatot az évével mutatja.
  – A „XX. század eleje ≈ 2 % → ma ≈ 0,6–0,7 %” rézérc-sor (brief, ellenőrizendő; Mudd és Jowitt 2018) nem került be.
    Helyette: USA 1934: 1,9 % (Minerals Yearbook 1938, Rötzer és Schmidt 2018 nyomán – MÁSODLAGOS) és a mai világátlag
    0,62 % (Calvo 2016). A két szám más mintából van; a panel kimondja.
  – Az 1900 ↔ 1935 kinyerési példa (1,5 % × 60 % = 1 % × 90 %) Corry és Kiessling 1938-ra megy vissza, mi csak Rötzer
    és Schmidt 2018 idézetéből ismerjük (MÁSODLAGOS).
  – Bookhagen és mtsai 2020: csak az összefoglalót láttuk (53 elem, 82 % érték ↔ 6 % tömeg, a nyáklap és a mágnes
    elemmegoszlása, a Co és a Ge a telefonban szegényebb az ércnél).
  – A telefon elemlistája: a USGS FS 2006-3097 fémlistája (Cu, Fe, Ni, Ag, Zn, Al, Au, Pb, Mn, Pd, Pt, Sn), Bookhagen 2020
    (Au, Pd, Cu, Pt, Ta, In, Ga a nyáklapon; ritkaföldfémek a mágnesekben), USGS PP 1802 (Ta – kondenzátor mobiltelefonban;
    In – indium-ón-oxid érintőképernyő; Ga – LED és okostelefon; Li, Co – lítiumion-akkumulátor; Nd – Nd–Fe–B mágnes).
    Az Ag és a Sn helyét a telefonon belül nem forrásoltuk („elektronika”).
  – Ásványok (USGS PP 1802, 2017, https://pubs.usgs.gov/pp/1802/ , megnézve: 2026-12-16; FS 2009-3031 a rézre): kalkopirit
    a legfontosabb rézásvány; kassziterit (SnO₂) az ón fő ércásványa; kolumbit–tantalit („coltan”); a gallium főleg a
    bauxit-feldolgozás mellékterméke; az indium a cinkgyártás mellékterméke; a lítium pegmatitból (spodumen) és sós
    rétegvízből; a kobalt nagy része a rézbányászat mellékterméke; a platinafémek a nikkelbányászat melléktermékei is;
    ritkaföldfém-ásványok: bastnäsit, monacit. Ásványképlet csak az SnO₂ (PP 1802-S).
  – „Tartalék”-definíció: USGS MCS 2025, C függelék: „Reserves.—That part of the reserve base that could be economically
    extracted or produced at the time of determination.” – a vásznon saját fordítás, rövidítve.
  – Réztartalék 1999 → 2024 (340 → 980 millió t): a két USGS-kiadás országonként frissített, nem teljesen azonos módszerű
    becslése; a növekedés iránya biztos, a pontos arány nem. A termelési adatok (1999e, 2024e) USGS-becslések.
  – A 3. lépés hegye, ércminőség-eloszlása és határérték-paraméterei kitaláltak (modell); a képlet (határ = költség /
    (ár · kinyerés)) a fedezeti ércminőség egyszerű alakja.
  – Ellenőrizetlenül kihagyva: a „ma ≈ 1 g/t” aranyérc-adat; konkrét bánya, ország vagy cég nevét a lecke nem említi.
-->

<!-- Modell-egyszerűsítések és források:
  – 3. lépés: a határ = alap · (alap kinyerés / kinyerés) / árszorzó; a kőzet celláinak ércminősége seedelt (U.rngh)
    lognormális eloszlás + egy dúsabb érctest. Nem számol szállítással, mélységgel, melléktermékkel, környezeti költséggel.
  – 6–7. lépés: kőzet / 1 t fém = 1 t / ércminőség (100 %-os kinyeréssel; valós kinyerésnél több). Log–log grafikonon
    −1 meredekségű egyenes. Számpéldák (saját számolás, 2026-12-16, a lecke L.checks()-ben újraszámolja): 0,62 % → 161 t;
    1,9 % → 53 t; 300 g/t → 3333 t telefon / t arany (≈ 29,5 millió 113 g-os telefon); 1–4 g/t → 1 000 000–250 000 t;
    140 kg/t = 14 % → 7,1 t; réz-arány 14 / 0,62 ≈ 23; arany-arány 300 / (4…1) = 75…300.
  – 5. lépés: hordó = 340 − 25 · 12,6 = 25 millió t; elég: 340 / 12,6 ≈ 27 év, 980 / 23 ≈ 43 év (statikus élettartam –
    nem előrejelzés).
  – Kémiai egyenlet nincs a leckében (a build-ellenőrzés nélküli képlet: SnO₂ felirat).
-->

<!-- Szakmai ellenőrzés: geológus (ércteleptan), dátum: –, ajánlás verziója: – (még nincs lektorálva: az ércminőség-adatok – aranyérc 1–4 és 8–10 g/t, rézérc 0,62 %, USA 1934 1,9 % –, a határérték-ércminőség fogalma és képlete, a „tartalék” fordítása, az ásványok és a melléktermék-állítások, a 300 g/t telefonadat értelmezése) -->
