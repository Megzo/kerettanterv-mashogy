# Pilot: Biológia 9–10. (gimnázium) – a leckesor terve

Forrás: [`kerettanterv/biologia/9-10.md`](../../kerettanterv/biologia/9-10.md) (NAT 2020, 4 évfolyamos
gimnázium, 18 témakör, 170 óra). Az idézetek szó szerint onnan valók; a forrás `<sub>`/`<sup>` jelölését
Unicode-dal írjuk. A forrás egy második óratervet is ad (a tárgyat 9. évfolyamtól kezdő iskoláknak), más
óraszám-táblázattal; a tanulási eredmények azonosak, ezért a leckék ott is használhatók, csak a fejléc
témakörszáma lehet más. A lecke-formátum: [`leckek/SZERZODES.md`](../../leckek/SZERZODES.md) – az 1–10., a 14.,
a 16. és a **25.** (Biológia 9–10.) fejezet.

> A felhasználó a terv írásakor nem volt elérhető. A döntéseket indoklással rögzítjük
> (**Döntés:** jelölés), hogy átnézéskor egyenként felülbírálhatók legyenek. A levezetett számpéldák
> Pythonnal ellenőrizve: **2026-12-04**. A forrásmegjelölt tényszámok közül a „(ellenőrizve 2026-12-04)”
> jelzésűeket a forrásban megnéztük; a többit az *(ellenőrizendő)* jelzés mutatja.

> **Kapcsolat a meglévő sorozatokkal.** Elkészült a Biológia 7–8. (17 lecke, `leckek/biologia-7-8/`), a
> Természettudomány 5–6., a Kémia 7–8. és 9–10., a Fizika 7–8. és 9–10., a Földrajz 9–10. és a
> Matematika 9–10. sorozat. A kulcsvizuál **nem ismétlődhet**: minden brief „Ne ismételd” sora megmondja, mit
> kell elkerülni. A 9–10. ott kezd, ahol a 7–8. abbahagyta. Ott a jelenséget **megmutattuk** (vérkör,
> 3 : 1, szelekció a sáskán). Itt a **mechanizmust** mutatjuk meg molekuláris szinten: a DNS-től a fehérjén át
> a tünetig. A mennyiségi kérdést **számolva** is feltesszük (allélgyakoriság, r⁴, Bayes-tétel,
> oxigénvölgy).

## 1. Bevezető

A pilot **17 leckéje** a 18 témakörből 16-ot elsődlegesen lefed. Kettő beépül máshová: az 1. témakör
(A biológia tudománya) minden leckében megjelenik, a 10. (testkép, mozgás) a 06-ban és a 7–8/10-ben. A formátum a megszokott: 6–9 lépés,
1920×1080-as színpad, bal oldalt animáció vagy szimuláció, jobb oldalt magyarázó panel, világos,
papírszerű háttér, kivetítésre.

**Célcsoport: 15–16 éves gimnazisták.** A kerettanterv molekuláris szemléletet kér. A visszatérő
megfogalmazása: „képek, animációk alapján értelmezi”, „ábrák, animációk alapján értelmezi”,
„vázlatrajzok, folyamatábrák és animációk alapján értelmezi”. Ezért:

1. **Szintek közti utazás.** A 9–10. biológia legnehezebb gondolata, hogy egy jelenség több szerveződési
   szinten egyszerre értelmezhető. Például egy bázis cseréje → más aminosav → ragacsos fehérje → sarló
   alakú sejt → elzáródó ér → tünet. A leckék kulcsvizuálja ezért gyakran egy **folytonos szintváltás**:
   ugyanaz a kép zoomol vagy morfol, nem külön ábrák egymás után.
2. **„Honnan tudjuk?” – kísérletből következtetés.** A tanterv első témaköre az előfeltevés, a változók és
   a kontroll. Minden leckében van egy valódi kísérlet, amelynek az eredményéből a lecke **levezeti** az
   állítást:
   - Ruben ¹⁸O-jelölése;
   - Meselson–Stahl;
   - Woese 16S rRNS-összevetése;
   - Grant-pintyek;
   - Sturtevant térképe.

   A kísérletet nem csak elmeséli.
3. **Kvantitatív lépés minden leckében.** Legalább egy élő számolás csúszkával. Példák:
   - aktiválási energia → sebesség;
   - allélgyakoriság → genotípusok;
   - érsugár → átáramlás;
   - gyakoriság → pozitív prediktív érték;
   - szennyezés → oxigénvölgy.

   A kiírt szám a lefuttatott modellből jön, a `### Adatok` konstansaival.
4. **„Tippelj előbb!”** pillanat és **tévhit-lépés** minden leckében. A tévhitet a szimuláció vagy a
   számolás cáfolja, nem csak a panel mondja ki.

**Hol ad egy animáció többet a tankönyvnél?**

- (a) **Molekuláris gépezetek mozgásban:** replikációs villa, riboszóma, enzim–szubsztrát illeszkedés,
  szinapszis. A tankönyv ezeket egyetlen állóképbe sűríti, ezért a sorrend és az irány elvész.
- (b) **Véletlen folyamatok sokszor lefuttatva:** sodródás, mutáció-felhalmozódás, klonális szelekció,
  véletlen sokféleség. Egy kép egyetlen kimenetet mutat. Húsz futás együtt mutatja a törvényszerűséget.
- (c) **Nemlineáris összefüggések csúszkával:**
  - r⁴;
  - a gyakoriság hatása a teszt értékére;
  - hőmérséklet-optimum;
  - fenológiai elcsúszás.
- (d) **Szintváltás zoommal:** 2 m DNS → 6 µm-es sejtmag.
- (e) **Elágazó történet** (törzsfa, endoszimbiózis), amelyet lépésenként kell felépíteni.

**Kiválasztási elv.**

1. **Arányosság:** 170 óra / 17 lecke = 10 óra leckénként. Elsődleges hozzárendelés:

   | Témakör (óra) | Lecke |
   |---|---|
   | 2. (10) | 01 |
   | 3. (12) | 03, 04 |
   | 4. (10) | 05 |
   | 5. (8) | 06 |
   | 6. (4) | 02 |
   | 7. (12) | 07 |
   | 8. (12) | 08 |
   | 9. (10) | 09 |
   | 11. (10) | 10 |
   | 12. (12) | 11 |
   | 13. (7) | 12 |
   | 14. (11) | 13 |
   | 15. (10) | 14 |
   | 16. (12) | 15 |
   | 17. (10) | 16 |
   | 18. (11) | 17 |

   A 2–9. témakör (78 óra) 9 leckét, a 11–18. (83 óra) 8 leckét kap.
   - **Döntés:** az 1. témakör (3 óra) nem kap saját leckét. A kísérlettervezés (változók, kontroll) a
     01-ben, a statisztikus gondolkodás a 08-ban és a 14-ben, a tudomány és az áltudomány a 13-ban és a
     14-ben jelenik meg.
   - **Döntés:** a 10. témakör (6 óra) nem kap saját leckét. A csont–izom emelőt a 7–8/10-mozgas már
     megmutatta; az izom energiaellátását a 06 egy lépése mutatja. A testkép és a testalkat tanórai
     beszélgetésre való, nem animációra (lásd 5. fejezet, 7. pont).
   - **Döntés:** a 6. témakör (4 óra) az óraszámánál többet kap: egy egész leckét (02). Ez a lecke viszi a
     3. témakörből a prokarióta–eukarióta összevetést, a 9. témakörből a molekuláris törzsfát, és ez a
     `BioCell` modul gazdája.
2. **Ahol a tanterv maga kér animációt vagy szimulációt:**

   | Lecke | A tanterv kérése (szó szerint) |
   |---|---|
   | 03, 04 | „A sejtciklust és a biológiai információ másolását, átírását és kifejeződését bemutató animációk elemzése” |
   | 09 | „Véletlenszerű genetikai változást (sodródást) bemutató szimulációk játékok tanulmányozása (tervezése), következtetések levonása” · „A természetes szelekció modellezése, szimulációkon történő tanulmányozása” |
   | 11 | „Az emberi immunrendszer felépítésének és működésének elemzése animációk alapján” |
   | 12 | „A menstruációs ciklus hormonális periódusait bemutató ábrák, animációk keresése és értelmezése” |
   | 13 | „Drogok hatásmechanizmusát bemutató animációk elemzése” |
   | 17 | „az éghajlatváltozást modellező szimulációk (játékprogramok) kipróbálása” |
   | 05 | „epigenetikával foglalkozó online oldalak animációinak … áttekintése” |
3. **Ne ismételjük a 7–8.-at és a társtárgyakat.** Ezek már kész leckék; itt csak hivatkozunk rájuk, és
   továbbmegyünk:

   | Téma | Kész lecke |
   |---|---|
   | sejt és mikroszkóp | 7–8/01 |
   | mély idő | 7–8/02 |
   | szelekció a sáskán | 7–8/03 |
   | Linné-féle rendszer | 7–8/04 |
   | biomok és tűrőképesség | 7–8/05 |
   | táplálékhálózat, van Helmont | 7–8/06 |
   | Lotka–Volterra, kölcsönhatás-típusok | 7–8/07 |
   | nemzeti parkok, élőhelyfoltok | 7–8/08 |
   | vérkör | 7–8/11 |
   | gázcsere, bél, vese | 7–8/12 |
   | reflex, vércukor | 7–8/13 |
   | 3 : 1 és Punnett | 7–8/14 |
   | magzat | 7–8/15 |
   | SIR, R₀, oltás | 7–8/16 |
   | újraélesztés | 7–8/17 |
   | szénhidrátok | kémia 9–10/12 |
   | amidkötés | kémia 9–10/11 |
   | termokémia | kémia 9–10/04 |
   | ózonlyuk | kémia 9–10/16 |
   | szem | fizika 7–8/11 |
   | hang | fizika 7–8/12 |
   | üvegházhatás | fizika 7–8/14 |
   | felezési idő, sugárzás | fizika 9–10/11 |
   | lábnyom | földrajz 9–10/15 |
   | statisztika, valószínűség | matek 9–10/14–15 |
4. **Kevés új modul.** A 7–8. biológia 10 közös modult épített:
   - `BioPlot`, `BioBody`, `BioFlow`, `BioZoom`, `BioPop`;
   - `BioGene`, `BioNet`, `BioTree`, `DeepTime`, `BioArm`.

   Ez a sorozat **3 új modult** tervez, mindegyiket pontosan egy gazdaleckében (4. fejezet):
   - `BioProt` (fehérje);
   - `BioCell` (sejt és sejtalkotók);
   - `BioDNS` (nukleinsav és genetikai kód).

   Bővítés nincs.

**Mit hagyunk ki?** A kiselőadás-, poszter-, vita- és projekttémákat, a terepi és laboratóriumi
vizsgálatok kivitelezését (a leckék csak megmutatják és értelmezik), a teljes elsősegély-tananyagot (a
7–8/17 az újraélesztést lefedi, a többi gyakorlati képzés), a testkép–testalkat témát és az
emberi szervek anatómiai felsorolását. A teljes lefedettség a 7. fejezetben van.

A leckék sorszáma a kerettanterv sorrendjét követi; a **gyártási sorrend** ettől eltér (4.4).
A *(frissítendő)* jelzésű adat évről évre változik. Az *(ellenőrizendő)* jelzésűhöz a gyártó ügynöknek
forrást kell keresnie, és a `.md` `<!-- -->` megjegyzésébe írnia. A *(kitalált példa)* jelzésű szám
„kitalált adat” bélyeget kap a vásznon.

**Tanulság a kémia 9–10-ből (`pilot/kemia-9-10/METRIKAK.md`).** A tervben 10 ténybeli hiba maradt, amelyet
csak a gyártó ügynökök találtak meg. Három típusba sorolhatók:

- (1) **egyetlen forrás erős megfogalmazása** („1 Cl > 100 000 O₃” – csak az EPA így);
- (2) **fejből írt, pontosnak látszó szám** (forráspont, dobozsúly, élettartam);
- (3) **túlzó minősítés** („több mint fele” a „kb. fele” helyett).

Ezért itt:

- a „wow”-szám mindig forrással és **státusszal** áll az Adatok sorban;
- ahol a források eltérnek, ott tartományt írunk (kataláz: „10⁶–10⁷ /s”);
- a levezetett számot külön jelöljük („számolva”);
- a gyártó ügynök a briefben **ellenőrizendő** jelölésű számot csak forrás után írhatja a vászonra.

## 2. A leckék

| # | slug | fő kérdés – téma („wow”) | témakör | modulok | nehézség |
|---|---|---|---|---|---|
| 01 | `01-enzim` | Miért pezseg a hidrogén-peroxid a nyers krumplin – és miért nem a főttön? – fehérjeszerkezet, enzim, aktiválási energia, hőmérséklet- és pH-optimum, kísérleti változók | 2 (+1) | **BioProt gazda**, BioPlot | 3 |
| 02 | `02-elet-eredete` | Miért van saját DNS-e a mitokondriumnak? – őslégkör, Miller-kísérlet, RNS-világ, prokarióta és eukarióta, három domén, ősbaktériumok, endoszimbiózis, földön kívüli élet | 6 (+3, 9, 17) | **BioCell gazda**, BioNet, BioTree, BioPlot | 3 |
| 03 | `03-dns-feherje` | Hogyan fér el 2 méter DNS egy 6 µm-es sejtmagban – és hogyan lesz belőle fehérje? – DNS-szerkezet, szerveződési szintek, replikáció, átírás, genetikai kód, fehérjeszintézis, vírus | 3 (+7) | **BioDNS gazda**, BioProt, BioCell, BioZoom | 3 |
| 04 | `04-sejtciklus-rak` | Másodpercenként 4 millió sejted cserélődik – miért nem lesz belőle daganat? – sejtciklus, mitózis és meiózis, ellenőrzőpontok, p53, apoptózis, többlépéses daganatképződés | 3 (+4) | BioCell, BioGene, BioPlot | 2 |
| 05 | `05-ossejt-szovetek` | Minden sejtedben ugyanaz a DNS – honnan „tudja” egy sejt, hogy idegsejt lesz? – differenciálódás, őssejttípusok, epigenetika, szövettípusok | 4 (+3, 7) | BioCell, BioDNS, BioZoom | 2 |
| 06 | `06-fotoszintezis-legzes` | Honnan jön a belélegzett oxigén: a szén-dioxidból vagy a vízből? – ATP, fotoszintézis és sejtlégzés szakaszai, erjedés, anyagcseretípusok | 5 (+2, 10) | BioCell, BioFlow, BioPlot | 2 |
| 07 | `07-egy-betu` | Egyetlen betű a hárommilliárdból – hogyan lesz belőle betegség, és miért véd a malária ellen? – mutáció, mutagén, DNS-javítás, génszerkesztés, GMO, bioetika | 7 (+9, 1) | BioDNS, BioProt, BioCell, BioGene, BioPlot | 3 |
| 08 | `08-ket-gen` | Miért öröklődik együtt két tulajdonság – és miért nem mindig? – független és kapcsolt öröklődés, átkereszteződés, családfa, poligénes jelleg, személyre szabott gyógyítás | 8 (+3, 1) | BioGene, MatRand, BioPlot | 2 |
| 09 | `09-populaciogenetika` | Hogyan lett két év alatt vastagabb a pintyek csőre? – allélgyakoriság, Hardy–Weinberg, sodródás, génáramlás, molekuláris törzsfa, egy emberi faj | 9 (+8) | BioPop, BioGene, BioTree, BioNet, BioDNS, BioPlot (TortGlobe) | 3 |
| 10 | `10-erek` | Ha az ér 20 %-kal szűkebb, miért jut át rajta csak 41 % vér? – áramlás és érsugár, vérnyomás, érelmeszesedés, infarktus és stroke korai jelei | 11 (+15) | BioBody, BioFlow, BioPlot | 2 |
| 11 | `11-immun` | Honnan „tudja” az immunrendszer egy soha nem látott kórokozó alakját? – veleszületett és szerzett immunitás, antigén–antitest, klonális szelekció, immunmemória, allergia | 12 (+15) | BioProt, BioCell, BioPlot | 2 |
| 12 | `12-ciklus` | Mit jelent, hogy egy fogamzásgátló „99 %-os”? – a ciklus hormonális szabályozása, fogamzás, HCG, a fogamzásgátlás mechanizmusa és hatékonysága | 13 | BioBody, BioPlot, MatRand | 2 |
| 13 | `13-szinapszis` | 86 milliárd idegsejt – hogyan lesz a kapcsolataikból emlék, és mit tesz velük egy drog? – akciós potenciál, szinapszis, tanulás, függőség, stressz | 14 | BioCell, BioProt, BioPlot | 3 |
| 14 | `14-szures` | Pozitív lett a szűrés – mekkora az esély, hogy tényleg beteg vagy? – érzékenység, fajlagosság, gyakoriság, referencia-tartomány, képalkotás és dózis, ellátási szintek | 15 (+1) | MatRand, BioPlot | 2 |
| 15 | `15-bioindikacio` | Mit árulnak el a patak lárvái a vízről? – tűrőképesség, oxigén a vízben, szerves szennyezés és oxigénvölgy, bioindikáció, zuzmók | 16 | BioPop, BioPlot | 2 |
| 16 | `16-karpat-medence` | Miért él jégkori és sztyeppi növény is néhány kilométerre egymástól? – flóraelemek, jégkori menedékek, reliktum és endemikus fajok, hazai élőhelytípusok, szukcesszió és kezelés | 17 (+16) | TortMap, TortTimeline, DeepTime, BioPlot | 2 |
| 17 | `17-klima-elovilag` | Ha korábban jön a tavasz, miért éhezhetnek a cinegefiókák? – fenológiai elcsúszás, elterjedés-eltolódás, invazív fajok, modell-előrejelzés, védekezés | 18 (+17, 16) | BioPop, BioPlot (TortGlobe) | 2 |

Nehézség = gyártási nehézség (1 = kevés elem; 2 = egy közepes szimuláció; 3 = új modul vagy kényes
pontosság). Vastagon: ott épül a modul (4. fejezet). Zárójelben: opcionális modul.

Témakörönként (elsődleges):

| Témakör | Lecke |
|---|---|
| 2 | 01 |
| 3 | 03, 04 |
| 4 | 05 |
| 5 | 06 |
| 6 | 02 |
| 7 | 07 |
| 8 | 08 |
| 9 | 09 |
| 11 | 10 |
| 12 | 11 |
| 13 | 12 |
| 14 | 13 |
| 15 | 14 |
| 16 | 15 |
| 17 | 16 |
| 18 | 17 |
| 1 | beépítve (01, 08, 13, 14) |
| 10 | 06 egy lépése + 7–8/10 |

**Lektort kér** (`"review"` a spec-ben, 25. fejezet):

| Lecke | Lektor szerepe | Mi miatt |
|---|---|---|
| **04** | onkológus vagy biológiatanár | daganat, megelőzés |
| **07** | bioetika; orvosgenetikus | sarlósejtes betegség, génterápia |
| **09** | evolúcióbiológus vagy antropológus | emberi sokféleség |
| **10** | kardiológus vagy háziorvos | vérnyomás-kategóriák, infarktus- és stroke-jelek |
| **11** | immunológus vagy háziorvos | allergia |
| **12** | nőgyógyász vagy védőnő | ciklus, fogamzásgátlás |
| **13** | addiktológus vagy mentálhigiénés szakember | drog, függőség, stressz, segélyvonal |
| **14** | orvos vagy népegészségügyi szakember | szűrés, dózis |

Ajánlott, de nem kötelező:

- **01** (a fenilketonúria-mondat);
- **05** (őssejt-terápia, bioetika).

---

## 3. Briefek

Minden brief: **Fejléc** · **Tanulási cél** (a kerettanterv sorai szó szerint) · **Tévhitek** ·
**Kulcsvizuál** · **Lépésvázlat** (6–9 lépés, az utolsó összefoglaló) · **Tippelj előbb!** ·
**Interaktív** · **Adatok** (a `### Adatok` rétegbe; ezek vezérlik az animációt) · **Modulok** ·
**Ne ismételd** · **Buktatók** · **Lektor**.

Hivatkozások:

- „7–8/NN”: a `leckek/biologia-7-8/` leckéi;
- „kém 9–10/NN”, „fiz 9–10/NN”, „föld 9–10/NN”, „tt 5–6/NN”: a többi sorozat leckéi.

Fejléc minden leckében (a témakör címe szó szerint a kerettantervből):
`tantárgy: Biológia · évfolyam: 9–10. · témakör: N. <témakör címe>`.

### 01 · `01-enzim` – Miért pezseg a hidrogén-peroxid a nyers krumplin – és miért nem a főttön?

- **Fejléc:** `témakör: 2. Az élővilág egysége, a felépítés és működés alapelvei`
- **Tanulási cél:**
  - „megérti, miért és hogyan mehetnek végbe viszonylag alacsony hőmérsékleten, nagy sebességgel kémiai
    reakciók a sejtekben, vizsgálja az enzimműködést befolyásoló tényezőket”;
  - „tényekkel bizonyítja az élőlények elemi összetételének hasonlóságát, a biogén elemek, a víz, az ATP és
    a makromolekulák élő szervezetekben betöltött alapvető szerepét, és ezt összefüggésbe hozza kémiai
    felépítésükkel”;
  - fejlesztési feladat: „Az optimális enzimműködés kísérletes bemutatása, az enzimműködés és az
    anyagcserezavarok kapcsolatának példákkal való bemutatása”;
  - tevékenység: „Enzimműködés vizsgálata (pl. hidrogén-peroxid-kataláz, keményítő-nyálamiláz) különböző
    környezeti feltételek (változó beállítások) között”;
  - (1. témakör) „a vizsgált biológiai jelenségek magyarázatára előfeltevést fogalmaz meg, ennek
    bizonyítására vagy cáfolatára kísérletet tervez és kivitelez, azonosítja és beállítja a kísérleti
    változókat”.
- **Tévhitek:**
  - az enzim „elfogy” a reakcióban;
  - az enzim a reakció energiáját adja;
  - a magasabb hőmérséklet mindig gyorsít;
  - az enzim „élő”, ezért „meghal” a főzésben (valójában a térszerkezete bomlik, denaturálódik);
  - minden enzim 37 °C-on és semleges pH-n működik a legjobban;
  - egy kísérletben egyszerre több dolgot is változtathatunk, ha „gyorsabban akarunk eredményt”.
- **Kulcsvizuál:** **„dombon át – alagúton át”**. A bal felső sarokban a kísérlet:
  - két kémcső, nyers és főtt krumplikockával;
  - a nyersben pezsgés, a mérőhengerben nő a gáz.

  A középső tér egy **energiadomb**:
  - a H₂O₂-molekulák (golyók) a hőmozgással ugrálnak;
  - csak az átjutó töredék alakul át (a számláló mutatja a sebességet);
  - ha belép a kataláz, a domb helyén egy alacsony nyereg nyílik, és a számláló felpörög.

  Alul a **BioProt** fehérje:
  - a lánc feltekeredik (elsődleges → negyedleges szerkezet);
  - a zsebbe beül a szubsztrát;
  - melegítéskor a gombolyag kitekeredik, a zseb eltűnik, a nyereg bezárul.
- **Lépésvázlat:**
  1. *Tippelj:* a nyers vagy a főtt krumplin pezseg jobban a hidrogén-peroxid, és miért? A kísérlet:
     „tanári bemutató” bélyeggel.
  2. *Lassú reakció:* a H₂O₂ magától is bomlik (2 H₂O₂ → 2 H₂O + O₂), de lassan. Ahhoz, hogy két molekula
     átalakuljon, át kell jutniuk egy energiadombon. Ez az **aktiválási energia**. Melegítés gyorsítana,
     de a sejt nem melegedhet.
  3. *Enzim = katalizátor:* alacsonyabb dombot kínál, és ő maga nem fogy el. A szorzó élőben számolódik
     az aktiválási energiák különbségéből (Arrhenius-tényező, „modell”). Kártya a legnagyobb ismert
     gyorsításról: az OMP-dekarboxiláz kb. 78 millió évet rövidít ezredmásodpercekre.
  4. *Fehérje = aminosavlánc:* a 20-féle aminosav sorrendje (elsődleges szerkezet) → hélix és redő
     (másodlagos) → gombolyag (harmadlagos) → több alegység (negyedleges; a kataláz négy alegységű).
     A szerkezet és a funkció összefügg.
  5. *Az aktív centrum:* kulcs és zár → **indukált illeszkedés** (a zseb rázár a szubsztrátra).
     Specifitás: a H₂O₂ beül, a hasonló, de más alakú molekula nem.
  6. *Hőmérséklet:* csúszka 0–80 °C. A sebesség előbb nő (több molekula jut át), aztán zuhan
     (denaturáció). Tévhit-lépés: „a melegebb mindig gyorsabb”. A főtt krumpli enzimje már
     denaturálódott, ezért nem pezseg.
  7. *pH-optimum:* három enzim, három görbe:
     - pepszin (gyomor, savas);
     - nyál-amiláz (szájüreg, közel semleges);
     - tripszin (vékonybél, enyhén lúgos).

     A szerv és a pH összeillik.
  8. *Honnan tudjuk? Tervezz kísérletet:* független változó (hőmérséklet), függő változó (gáztérfogat
     percenként), állandóan tartott változók (krumpli tömege, H₂O₂-koncentráció, idő), kontroll (főtt
     krumpli). Ha két változót változtatsz egyszerre, nem tudod, melyik hatott. Egy mondatban: ha egy
     enzim hibás, anyagcserezavar lesz. Példa a fenilketonúria, amelyet újszülöttkori szűrés mutat ki.
  9. Összefoglaló.
- **Tippelj előbb!:**
  - az 1. lépés két kártyája (nyers / főtt / egyforma), a tipp rögzül;
  - a 6. lépésben „Hol a csúcs?” (a diák a görbe helyére kattint, utána rajzolódik ki).
- **Interaktív:**
  - aktiválási energia csúszka (enzim nélkül / enzimmel), amely élőben adja a sebességarányt;
  - hőmérséklet-csúszka (sebesség + a BioProt kitekeredése);
  - pH-csúszka (három görbe);
  - a 8. lépésben „kísérlettervező”: a diák kiválasztja, mit változtat. Két változó egyszerre esetén
    piros „nem értelmezhető” bélyeg.
- **Adatok:**
  - 2 H2O2 -> 2 H2O + O2 (`equation`);
  - H₂O₂ bomlásának aktiválási energiája katalizátor nélkül kb. 75 kJ/mol, katalázzal tankönyvenként
    eltérő érték (8–23 kJ/mol) *(ellenőrizendő; a lecke egyetlen, forrásmegjelölt értéket használ, és
    kimondja, hogy modell)*.

    Számolva (Arrhenius, 37 °C, azonos előtényezővel): 75 → 23 kJ/mol esetén kb. 5,8 · 10⁸-szoros
    gyorsulás.
  - kataláz átalakítási száma: forrásonként 10⁶–10⁷ molekula/s → „milliós nagyságrend másodpercenként”
    (ellenőrizve 2026-12-04: két forrás 2,8 · 10⁶ és 4 · 10⁷; tartományként írjuk).
  - OMP-dekarboxiláz: katalízis nélkül a felezési idő kb. 78 millió év (Radzicka & Wolfenden 1995,
    *Science* 267:90; ellenőrizve). Enzimmel ezredmásodpercek: kb. 18 ms a k_cat ≈ 39 /s értékből
    számolva *(a k_cat ellenőrizendő)*.
  - 20-féle aminosav;
  - pH-optimum:
    - pepszin 1,5–2;
    - nyál-amiláz 6,7–7;
    - tripszin 7,5–8,5

    *(ellenőrizendő, tankönyvi tartományok)*.
  - emberi enzimek hőmérséklet-optimuma kb. 37 °C, a denaturáció 40–45 °C fölött gyorsul *(enzimfüggő,
    ellenőrizendő; a görbe „modell” bélyeget kap)*.
  - fenilketonúria: a fenilalanin-hidroxiláz enzim hiánya, újszülöttkori szűrés Magyarországon is
    *(gyakoriság és a szűrés kezdete ellenőrizendő)*.
- **Modulok:**
  - **BioProt (gazda)**: lánc, feltekeredés, zseb, dokkolás, denaturáció;
  - BioPlot: sebesség–hőmérséklet, sebesség–pH, a gáztérfogat idősora.

  A kémcső és a domb a lecke saját kódja.
- **Ne ismételd:**
  - kém 9–10/04 (energiadiagram, Hess-tétel): itt a domb **részecskékkel** él, és az átjutó hányad a lényeg;
  - kém 9–10/12 (amiláz mint „olló”) – erre egy `> megjegyzés:` utal;
  - 7–8/12 (emésztés útja).
- **Buktatók:**
  - A H₂O₂ csak 3 %-os, gyógyszertári oldat, „tanári bemutató” bélyeggel, recept (mennyiség) nélkül.
  - A „kulcs–zár” csak első közelítés; az indukált illeszkedést kimondjuk.
  - Az Arrhenius-szorzó modell (azonos előtényező); a bélyeg és a panel is ezt mondja.
  - A denaturáció a kataláznál nem azonnali. A „főtt = halott enzim” mondat helyett: „a térszerkezet
    felbomlott”.
  - A fenilketonúria egy mondat, egészségügyi tanács nélkül.
- **Lektor:** ajánlott (fenilketonúria-mondat) – `"review": ["egészség"]`, ha a mondat bekerül.

### 02 · `02-elet-eredete` – Miért van saját DNS-e a mitokondriumnak?

- **Fejléc:** `témakör: 6. Az élet eredete és feltételei`
- **Tanulási cél:**
  - „a földi élet keletkezését biológiai kísérletek és elméletek alapján magyarázza, erről megfogalmazza
    személyes véleményét is”;
  - „megkülönbözteti a valódi és az ősbaktérium fogalmát, tudja, hogy ezek az élővilág két külön
    rendszertani csoportjába tartoznak, érti és tényekkel igazolja az ősbaktériumok különleges élőhelyeken
    való életképességét”;
  - „biológiai és csillagászati tények alapján mérlegeli a földön kívüli élet valószínűsíthető feltételeit
    és lehetőségeit”;
  - (3.) „a felépítés és működés összehasonlítása alapján bemutatja a sejtes szerveződés kétféle típusának
    közös jellemzőit és alapvető különbségeit, értékeli ezek jelentőségét”;
  - (9.) „morfológiai, molekuláris biológiai adatok alapján egyszerű származástani kapcsolatokat elemez,
    törzsfát készít”;
  - tevékenység: „A Miller-kísérletet bemutató ábrák, videók keresése, a modellrendszerként való
    értelmezés és az eredmények kritikai elemzése”.
- **Tévhitek:**
  - az ősbaktérium „régi baktérium” (valójában külön domén, és bizonyos génjei közelebb állnak a
    miénkhez);
  - a Miller-kísérlet „életet hozott létre” (valójában aminosavakat);
  - a mitokondrium „a sejt része, a sejt maga gyártja” (saját DNS-e van, és osztódással szaporodik);
  - az élet keletkezése „lezárt kérdés” – vagy fordítva: „semmit sem tudunk”;
  - a baktérium mind kórokozó.
- **Kulcsvizuál:** **a fa, amely összenő**. Középen egy BioTree-törzsfa, amely előbb a 7–8/04 „három
  országa” (növény, állat, gomba) – aztán a molekuláris adatok **átrendezik** három doménné: baktériumok,
  ősbaktériumok, eukarióták. A növény, az állat és a gomba egy kis ággá zsugorodik az eukarióták végén.
  Ezután két ág **összenő**:
  - egy baktériumág belép az eukarióta-ősbe (a BioCell bekebelezés-animációja);
  - a sejt belsejében mitokondrium lesz, kettős membránnal és saját DNS-gyűrűvel;
  - később egy kékbaktérium a növények ősébe → zöld színtest.
- **Lépésvázlat:**
  1. *Tippelj:* melyik áll közelebb hozzád: egy bélbaktérium vagy egy forró forrásban élő ősbaktérium?
  2. *Az első lépés: kémia.* Őslégkör, ősóceán, villámlás. A Miller-kísérlet (1953) **modellrendszer**:
     egyszerű gázokból aminosavak keletkeztek. „Honnan tudjuk?” kártya. A mai becslés szerint az őslégkör
     kevésbé volt redukáló; a panel kimondja, hogy ez vitatott.
  3. *Tyúk vagy tojás?* A DNS-hez fehérje (enzim) kell, a fehérjéhez DNS (információ). Az **RNS-világ**
     hipotézise: az RNS információt is tárol, és katalizálni is tud (ribozim). „Hipotézis” bélyeg.
  4. *Az első sejtek: prokarióták.* BioCell-rajz, kb. 1–2 µm, nincs sejtmag, gyűrű alakú DNS, riboszóma,
     sejtfal. Mellette az eukarióta sejt (10–100 µm, sejtmag, sejtalkotók) – méretarányosan.
  5. *Woese 1977, Honnan tudjuk?:* minden sejtben van riboszóma. A riboszóma RNS-ének (16S rRNS)
     **bázissorrendjét** összevetve az ősbaktériumok külön csoportot alkotnak. Az eltérés-számlálás egy
     rövid, sematikus összevetésen látszik (BioDNS még nincs → a lecke saját kódja; *kitalált, rövidített
     sorok* bélyeggel). A fa átrendeződik.
  6. *Ahol más nem él:* ősbaktériumok forró, sós, savas helyeken. Az élőhely-csúszkán (hőmérséklet, pH,
     sótartalom) mindig az ott még élő csoport világít; a csúcs 122 °C (*Methanopyrus kandleri*, nagy
     nyomáson).
  7. *Endoszimbiózis:* egy baktérium bekerült egy ősi sejtbe, és nem emésztődött meg. A bizonyítékok
     egyenként jelennek meg:
     - saját, gyűrű alakú DNS;
     - kettős membrán;
     - baktériumszerű riboszóma;
     - osztódással szaporodik.

     Ugyanez megtörtént a zöld színtesttel is (kékbaktérium).
  8. *Van élet máshol?* A földi élet feltételei:
     - folyékony víz;
     - energiaforrás;
     - szénvegyületek;
     - védelem a sugárzás ellen (ózonpajzs, mágneses tér).

     Hol lehet még ilyen: Mars (régen víz), Európa és Enceladus (jég alatti óceán). „Nyitott kérdés”
     bélyeg: eddig nem találtunk.
  9. Összefoglaló: kémia → RNS-világ → prokarióták → három domén → endoszimbiózis → eukarióták.
- **Tippelj előbb!:**
  - az 1. lépés két kártyája;
  - a 6. lépésben „Meddig bírja az élet?” (hőmérséklet-csúszka, a tipp rögzül).
- **Interaktív:**
  - élőhely-csúszkák (hőmérséklet, pH, sótartalom) → melyik csoport él még;
  - a 7. lépésben bizonyíték-kártyák (kattintásra nagyít a mitokondrium megfelelő részére);
  - a 8. lépésben „lakható-e?” ellenőrzőlista négy égitestre.
- **Adatok:**
  - az első élet nyomai kb. 3,5 milliárd éve (`ago`; a 7–8/02-vel **azonos** érték, onnan átvéve);
  - eukarióták kb. 2 milliárd éve (7–8/02-vel azonos);
  - Miller 1953 (`year`);
  - Woese és Fox 1977 (`year`); a három domén neve Woese, Kandler és Wheelis 1990-es cikkéből;
  - prokarióta sejt 1–2 µm, eukarióta sejt 10–100 µm (`range`, `"dim": "hossz"`; a 7–8/01 értékeivel
    összevetve);
  - *Methanopyrus kandleri* 116-os törzs: 122 °C-on 20 MPa nyomáson szaporodik (Takai et al. 2008, PNAS
    105:10949; ellenőrizve 2026-12-04);
  - emberi mitokondriális DNS: 16 569 bázispár, 37 gén *(ellenőrizendő)*;
  - ismert exobolygók száma *(frissítendő, NASA Exoplanet Archive; csak ha a lecke kiírja)*.
- **Modulok:**
  - **BioCell (gazda)**: prokarióta, állati és növényi sejt; mitokondrium- és színtest-keresztmetszet;
    bekebelezés;
  - BioNet + BioTree (fa és átrendeződés; a BioTree előtt a BioNet kell);
  - BioPlot (tűrési tartományok).
- **Ne ismételd:**
  - 7–8/02 (a Föld egy nap alatt, stromatolit, oxigénkatasztrófa) – egy `> megjegyzés:` utal rá; nincs
    óra-metafora;
  - 7–8/04 (Linné-dobozok) – itt csak a kiinduló kép, és a lecke kimondja, mi változott;
  - 7–8/01 (mikroszkóp, léptékzoom).
- **Buktatók:**
  - A „domén”, „ország” és „törzs” szavak a hazai tankönyvi használat szerint (a `### Feliratok` alatt
    átírható).
  - Az élet keletkezése nyitott tudományos kérdés: a lecke a hipotéziseket „hipotézis” bélyeggel
    mutatja, és nem foglal állást vallási kérdésben (5. fejezet).
  - A tanterv „személyes véleményt” kér: a lecke egy nyitott kérdéssel zárul, nem válasszal.
  - A gyűrű alakú DNS és a 16S rRNS rajza sematikus, a bázissor kitalált → bélyeg.
- **Lektor:** nem kell.

### 03 · `03-dns-feherje` – Hogyan fér el 2 méter DNS egy 6 µm-es sejtmagban – és hogyan lesz belőle fehérje?

- **Fejléc:** `témakör: 3. A sejt és a genom szerveződése és működése`
- **Tanulási cél:**
  - „ismeri az örökítőanyag többszintű szerveződését, képek, animációk alapján értelmezi a sejtekben zajló
    biológiai információ tárolásának, átírásának és kifejeződésének folyamatait”;
  - „ábrák, animációk alapján értelmezi és biológiai tényekkel alátámasztja, hogy a vírusok az élő és
    élettelen határán állnak”;
  - „ismeri a bioinformatika fogalmát, érti a felhasználási lehetőségeit és értékeli a biológiai
    kutatásokból származó nagy mennyiségű adat feldolgozásának jelentőségét”;
  - tevékenység: „Kromoszóma felépítésének modellezése” · „A sejtciklust és a biológiai információ
    másolását, átírását és kifejeződését bemutató animációk elemzése”.
- **Tévhitek:**
  - a DNS „gombolyag”, rendezetlenül van a sejtmagban;
  - a kromoszóma mindig X alakú (valójában csak osztódás előtt, megkettőződve);
  - a gén = egy tulajdonság;
  - a teljes DNS fehérjét kódol (valójában csak kis része);
  - az mRNS a DNS „másolata”, és ugyanazokból a betűkből áll;
  - a vírus apró baktérium.
- **Kulcsvizuál:** **a csomagoló és az olvasó**. Két nagy mozdulat:
  1. **Zoom kifelé** (BioZoom + BioDNS):
     - a kettős hélixtől a hisztonorsókra tekert gyöngysorig;
     - onnan a kromatinszálig;
     - majd az osztódó sejt X alakú kromoszómájáig.

     Mellette egy élő hasonlat: „ha a sejtmag egy teniszlabda lenne, a DNS egy kb. 24 km hosszú, 22 µm
     vastag cérna lenne benne”.
  2. **Olvasás:** a DNS-szakasz kinyílik, végigfut rajta az átíró enzim buboréka, kilép az mRNS, a
     riboszóma rácsúszik.

     A tRNS-ek hozzák az aminosavakat, a lánc nő, és a végén **BioProt-fehérjévé tekeredik**.
- **Lépésvázlat:**
  1. *Tippelj:* milyen hosszú a DNS egyetlen sejtedben kiegyenesítve? A csúszka 1 µm-től 1 km-ig
     logaritmikus; az eredmény kb. 2 m.
  2. *A létra:* nukleotidok, cukor–foszfát gerinc, bázispárok (A–T, G–C). Honnan tudjuk?
     Röntgendiffrakció (Franklin, 1952) és modell (Watson, Crick, 1953).
  3. *Csomagolás:* hiszton-orsók → kromatin → kromoszóma (zoom). Az **aktív** régiók lazábbak, az
     inaktívak tömörebbek. Ez az 05 alapja.
  4. *Másolás:* a létra szétnyílik, mindkét szál mintát ad → két azonos kettős szál, mindegyikben egy
     régi és egy új szál (**félkonzervatív**). Honnan tudjuk? Meselson és Stahl (1958): nehéz és könnyű
     nitrogén, sávok a centrifugacsőben (sematikus, három nemzedék).
  5. *Átírás:* a génről mRNS készül; T helyett U; csak az egyik szál a minta.
  6. *A kód:* három bázis = egy kodon = egy aminosav. A kódnap (64 kodon, 20 aminosav + stop) interaktív.

     Valódi példa: a hemoglobin β-lánc génjének eleje
     `ATG GTG CAT CTG ACT CCT GAG GAG AAG` → Met-Val-His-Leu-Thr-Pro-Glu-Glu-Lys. Ez a 07 előkészítése.
  7. *Fordítás:* riboszóma, tRNS, a lánc nő, aztán feltekeredik (BioProt). A **központi dogma**: DNS → RNS
     → fehérje.
  8. *A vírus és a genom számokban:*
     - **Vírus:** nincs anyagcseréje és riboszómája, ezért a sejt riboszómáját téríti el. Ezért áll „az
       élő és élettelen határán”.
     - **Bioinformatika:** 3,1 milliárd bázispár. Kódolva ez kb. 775 MB, egy CD-nyi adat. Kb. 20 ezer
       fehérjekódoló gén van benne, és a DNS kevesebb mint 2 %-a kódol fehérjét.
  9. Összefoglaló: tárolás (csomagolás) → másolás → átírás → fordítás.
- **Tippelj előbb!:**
  - az 1. lépés csúszkája;
  - a 8. lépésben „Hány gén?”: 2 ezer / 20 ezer / 200 ezer / 2 millió.
- **Interaktív:**
  - kódnap: a diák egy kodont állít össze, a vászon kiírja az aminosavat;
  - az mRNS-en a riboszóma léptethető (előre/hátra kodononként);
  - a zoom csúszkával is mozgatható.
- **Adatok:**
  - haploid genom kb. 3,1 milliárd bázispár *(ellenőrizendő: GRCh38 kb. 3,1 Gbp, a T2T-CHM13 3,055 Gbp;
    „kb. 3,1 milliárd”)*;
  - diploid → kb. 6,2 milliárd bp;
  - bázispár-távolság 0,34 nm → kiegyenesített hossz kb. 2,1 m (számolva) → „kb. 2 m”;
  - sejtmag átmérője 6 µm (a 7–8/01 tartománya 6–10 µm; a lecke a 6-ot használja, és kimondja, hogy
    sejtenként más);
  - teniszlabda 6,7 cm → 2,1 m · (6,7 cm / 6 µm) ≈ 24 km cérna, a 2 nm-es DNS → 22 µm vastag (számolva);
  - 64 kodon, 20 aminosav, 3 stopkodon;
  - fehérjekódoló gének kb. 19–20 ezer (GENCODE; ellenőrizve 2026-12-04: a 41-es kiadásban 19 370 →
    „kb. 20 ezer”);
  - fehérjét kódoló hányad kevesebb mint 2 % *(ellenőrizendő)*;
  - 3,1 · 10⁹ bp × 2 bit = 775 MB (számolva);
  - Franklin 1952, Watson–Crick 1953, Meselson–Stahl 1958 (`year`);
  - HBB kódoló szakasz eleje (NCBI NM_000518.5; ellenőrizve 2026-12-04):
    `ATG GTG CAT CTG ACT CCT GAG GAG AAG TCT GCC GTT ACT GCC CTG TGG`
    → Met Val His Leu Thr Pro Glu Glu Lys Ser Ala Val Thr Ala Leu Trp.

    Sok tankönyv a „GTG CAC CTG” alakot írja – az **hibás** (a 3. kodon CAT).
- **Modulok:**
  - **BioDNS (gazda)**: létra/hélix, csomagolás, replikáció, átírás, kód, riboszóma;
  - BioProt (a lánc feltekeredése);
  - BioCell (sejtmag, riboszóma, vírus a sejten);
  - BioZoom (a léptékkeret).
- **Ne ismételd:**
  - 7–8/14 (23 pár kromoszóma, kariogram) – itt a kromoszóma **belseje**;
  - 7–8/01 (sejt-zoom a tenyértől) – itt a zoom a sejtmagon belül kezdődik;
  - kém 9–10/11 (amidkötés) – a peptidkötés egy `> megjegyzés:`.
- **Buktatók:**
  - A szekvencia a `### Adatok` alatt áll. A build még nem ellenőrzi (6. fejezet, B1), ezért a lecke
    `L.checks()`-ben fordítja le, és veti össze az aminosavsorral.
  - Az **5′→3′ irány** jelölése a vásznon helyes legyen (az átíró enzim a minta szálon 3′→5′ halad).
  - A „kód” szó: genetikai kód (a szabály), nem a „DNS-kód” (a sorrend). A panel egyszer kimondja.
  - A teniszlabda-hasonlat számolt; a bélyeg „hasonlat”.
- **Lektor:** nem kell.

### 04 · `04-sejtciklus-rak` – Másodpercenként 4 millió sejted cserélődik – miért nem lesz belőle daganat?

- **Fejléc:** `témakör: 3. A sejt és a genom szerveződése és működése`
- **Tanulási cél:**
  - „összehasonlítja a sejtosztódás típusait, megfogalmazza ezek biológiai szerepét, megérti, hogy a
    soksejtű szervezetek a megtermékenyített petesejt és utódsejtjei meghatározott számú osztódásával és
    differenciálódásával alakulnak ki”;
  - „felismeri az összefüggést a rák kialakulása és a sejtciklus zavarai között, megérti, hogy mit tesz a
    sejt és a szervezet a daganatok kialakulásának megelőzéséért”;
  - „tudja, hogy a sejtekben és a sejtek között bonyolult jelforgalmi hálózatok működnek, amelyek
    befolyásolják a génműködést, és felelősek lehetnek a normál és a kóros működésért is”;
  - fejlesztési feladat: „A sejtciklus biológiai szerepének, szakaszainak és szabályozásának megértése, a
    daganatelnyomó és DNS-javító fehérjék létezése, a programozott sejthalál szerepe.”
- **Tévhitek:**
  - a sejtek „egész életünkben megmaradnak” – vagy fordítva: „hétévente minden sejtünk kicserélődik”
    (valójában szövetenként nagyon más);
  - a rákot egyetlen mutáció okozza;
  - a rák „fertőző” vagy mindig öröklött;
  - a sejthalál mindig baj;
  - a mitózis és a meiózis „ugyanaz, csak kétszer”.
- **Kulcsvizuál:** **a ciklus-óra fékkel és gázpedállal**:
  - egy nagy körív a négy szakasszal (G₁, S, G₂, M), rajta egy sejt halad;
  - három ellenőrzőpont-kapu: zöld, ha minden rendben; ha a DNS sérült, a kapu megáll, és a p53 „őr”
    dönt (javítás vagy apoptózis);
  - a jobb oldalon egy **sejtvonal-fa**: minden osztódásnál kis valószínűséggel „találat” (mutáció) éri
    a sejtet;
  - a fán ott válik pirossá egy ág, ahol több találat gyűlik össze egy sejtvonalban.
- **Lépésvázlat:**
  1. *Tippelj:* hány sejted cserélődik naponta? A válasz 330 milliárd, másodpercenként kb. 4 millió. A
     nagy többségük vérsejt (és bélhám).
  2. *A sejtciklus:* G₁ (növekedés) → S (DNS-másolás) → G₂ → M (osztódás). A ciklus nagy része
     interfázis.
  3. *Mitózis:* 46 kromoszóma megkettőződik, és két utódsejtbe válik szét (BioGene.chromo).
     Összevetés a **meiózissal**: két osztódás, felezett szám, és a párok tagjai keverednek. A meiózis
     részletei: 08.
  4. *Fék és gázpedál:*
     - jelek a szomszéd sejtektől („osztódj” / „állj”);
     - a gázpedál gének (proto-onkogének);
     - a fék gének (tumorszuppresszorok, pl. p53).

     Jelforgalmi hálózat, sematikusan.
  5. *Ha hiba van:* DNS-javító fehérjék. Ha a hiba javíthatatlan, **apoptózis**: rendezett sejthalál.
     Hasznos példa: az embrió ujjai közötti hártya eltűnése.
  6. *Daganat = sok lépés:* a sejtvonal-szimuláció. Egy találat kevés; csak sok osztódás után gyűlik össze
     elég egy sejtben. Ezért gyakoribb a rák idősebb korban. „Modell” bélyeg; a csúszka a szükséges
     találatok számát és a mutációs rátát állítja.
  7. *Mi a különbség?* A daganatsejt nem áll meg a kapunál, és nem hal meg a jelre. A rosszindulatú
     daganat a környezetébe is benő, és áttétet adhat. A jóindulatú nem. Sematikus, nem anatómiai rajz.
  8. *Mit tesz a szervezet, és mit tehetsz te?*
     - a szervezet: ellenőrzőpontok, javítás, apoptózis, immunrendszer (link: 11);
     - kevesebb „találat”: UV-védelem, dohányfüst kerülése;
     - HPV-oltás;
     - szűrés (link: 14).

     Egy mondat: panasz esetén orvos.
  9. Összefoglaló.
- **Tippelj előbb!:**
  - az 1. lépés (milliós nagyságrend-csúszka);
  - a 6. lépésben „Hány találat kell?” (1 / 2 / sok).
- **Interaktív:**
  - a 6. lépés két csúszkája:
    - szükséges találatok száma (1–6);
    - mutációs ráta, „védelem” – „UV/dohányfüst”;

    az eredmény egy élő görbe (a daganatos sejtvonal valószínűsége az osztódások számának, azaz a
    kornak a függvényében);
  - a 2. lépés ciklusóráján a kapuk kattintásra megállnak.
- **Adatok:**
  - 330 milliárd sejt/nap (Sender & Milo 2021, *Nat Med* 27:45; ellenőrizve 2026-12-04: 330 ± 20
    milliárd/nap, kb. 80 g/nap, a szám szerinti cserének kb. 90 %-a vérsejt);
  - másodpercenként kb. 3,8 millió → „kb. 4 millió” (számolva);
  - emberi testi sejt kromoszómaszáma 46;
  - tenyésztett emberi sejt ciklusideje kb. 24 óra, ebből az M-fázis kb. 1 óra *(ellenőrizendő,
    sejttípusonként más)*;
  - a többlépéses modell paraméterei *(kitalált példa)*: találatszám 2–6, ráta csúszkával.

  „Kitalált adat” bélyeg; a görbe alakja a lényeg, nem az értéke. Ha a gyártó forrást talál az
  életkor szerinti gyakoriságra (KSH/NNK), szaggatottan mellé teheti.
- **Modulok:**
  - BioCell (sejt, osztódás, apoptózis);
  - BioGene (kromoszómarajz, mitózis/meiózis);
  - BioPlot (görbék).

  A sejtvonal-fa a lecke saját kódja, seedelt (`U.rng`).
- **Ne ismételd:**
  - 7–8/14 („Ivarsejt: minden párból egy”) – a meiózis itt csak összevetés;
  - 7–8/15 (az első hét osztódásai).
- **Buktatók:**
  - Tárgyszerű, nem ijesztő hangnem. A diák hozzátartozója lehet érintett, ezért nincs „halálos”,
    „gyógyíthatatlan” jelző, nincs statisztika halálozásról, és nincs daganatfotó.
  - A „gázpedál–fék” hasonlat; a panel kimondja, hogy egyszerűsít.
  - A „hétévente minden sejt cserélődik” tévhit-kártya forrással (Sender & Milo).
  - A HPV-oltás egy tárgyszerű mondat, a hivatalos forrásra utalva.
- **Lektor:** `"review": ["egészség"]` – onkológus vagy biológiatanár (a megelőzés-mondatok).

### 05 · `05-ossejt-szovetek` – Minden sejtedben ugyanaz a DNS – honnan „tudja” egy sejt, hogy idegsejt lesz?

- **Fejléc:** `témakör: 4. Sejtek és szövetek`
- **Tanulási cél:**
  - „fénymikroszkópban, ábrán vagy fotón felismeri és jellemzi a főbb állati és növényi szövettípusokat,
    elemzi, hogy milyen funkciók hatékony elvégzésére specializálódtak”;
  - „tájékozódik a biotechnológia és a bioetika kérdéseiben, ezekről folyó vitákban tudományosan
    megalapozott érveket alkot”;
  - (3.) „ismeri az őssejt fogalmát, különféle típusait, jellemzőit, különbséget tesz őssejt és
    daganatsejt között”;
  - (7.) „felismeri a kapcsolatot az életmód és a gének kifejeződése között, érti, hogy a sejt és az egész
    szervezet jellemzőinek kialakításában és fenntartásában kiemelt szerepe van a környezet általi
    génaktivitás-változásoknak”;
  - fejlesztési feladat: „Az őssejt és a differenciált sejt összehasonlítása génaktivitás alapján”.
- **Tévhitek:**
  - különböző sejtekben különböző DNS van;
  - a differenciált sejt „elveszítette” a génjeit;
  - az őssejt mindig embrióból származik;
  - az epigenetika azt jelenti, hogy „a gének nem számítanak”, vagy hogy „bármit megváltoztathatsz
    akarattal”;
  - az egypetéjű ikrek mindenben azonosak.
- **Kulcsvizuál:** **Waddington-táj**. Egy dombos felszín, a tetején egy golyó (a zigóta). Lefelé gurulva
  völgyek ágaznak el: vérsejt, idegsejt, izomsejt, hámsejt, zsírsejt. Ahogy a golyó lejjebb ér, a völgy
  falai magasodnak – egyre kevesebb út marad.

  Mellette a **génkapcsoló-tábla** (BioDNS.marks): ugyanaz a hat gén minden sejtben; más-más gén ég
  (aktív) és más-más alszik (metilációs „zászlók”).

  Az iPS-lépésben a golyót **visszagurítjuk** a dombra.
- **Lépésvázlat:**
  1. *Tippelj:* az idegsejted és a bélhámsejted DNS-e ugyanaz vagy más? (Ugyanaz – kevés kivétellel, pl.
     a vörösvérsejtnek nincs sejtmagja.)
  2. *Egy sejtből sok:* zigóta → osztódások → differenciálódás. A Waddington-táj, „modell” bélyeggel.
  3. *Génkapcsolók:* ugyanaz a hat gén, más-más mintázatban bekapcsolva. A kapcsolók egy része tartós
     jel a DNS-en vagy a hisztonon (**epigenetikai** jel). Az osztódáskor öröklődik a sejtvonalban.
  4. *Őssejttípusok:*
     - mindenre képes (zigóta);
     - sokféle sejtté alakulhat (embrionális);
     - néhány sejttípussá alakulhat (felnőtt: csontvelő, bőr, bél).

     Mindegyik egy-egy völgyben, más magasságban.
  5. *Vérképzés:* a csontvelő őssejtjei folyamatosan pótolják a vérsejteket. A szám a 04 sejtcsere-
     számával egyezik.
  6. *Szövetek:* hám, kötő- és támasztó, izom, ideg (állati); osztódó és állandósult (növényi).
     Válogató játék: „melyik sejtforma melyik feladatra” (lapos – védelem, hosszú nyúlvány – vezetés,
     összehúzódó – mozgás). Sajátrajzú sematikus metszetek, nem mikrofotók.
  7. *Vissza a dombra:* Yamanaka (2006) néhány génkapcsolóval felnőtt sejtből őssejtszerű sejtet (iPS)
     készített. Nobel-díj: 2012.

     Őssejt ≠ daganatsejt: mindkettő osztódik, de az őssejt szabályozottan, és differenciálódni tud.
  8. *Életmód és gének:* egypetéjű ikrek – ugyanaz a DNS, az epigenetikai mintázat az életkorral
     eltávolodik. A panel kimondja, mit tudunk és mit nem; nincs „gyógyíts meg a génjeidet” üzenet.

     Bioetikai kártya: embrionális őssejt-kutatás – érvek és ellenérvek, a tanórai vitára.
  9. Összefoglaló.
- **Tippelj előbb!:** az 1. lépés kártyái; a 4. lépésben „Melyik sejt lehet még bármi?” (három sejt
  közül választ).
- **Interaktív:**
  - a Waddington-tájon a diák egy elágazásnál „kapcsolót” állít, és a golyó a megfelelő völgybe gurul;
  - a génkapcsoló-táblán sejttípust választ, és látja a mintázatot;
  - szövetválogató.
- **Adatok:**
  - emberi sejttípusok száma kb. 200 *(ellenőrizendő; a modern sejtatlaszok többet írnak – tartománnyal
    vagy „több száz” formában)*;
  - Yamanaka 2006, Nobel-díj 2012 (`year`);
  - vörösvérsejt-képzés másodpercenként kb. 2–3 millió *(ellenőrizendő; a 04 adataival összhangban)*;
  - egypetéjű ikrek epigenetikai eltérése az életkorral (Fraga et al. 2005, *PNAS* – *ellenőrizendő*).
- **Modulok:**
  - BioCell (differenciált sejttípusok, morf);
  - BioDNS (metilációs jelek, génkapcsolók);
  - BioZoom (a szövetmetszetek kerete).

  A Waddington-táj a lecke saját kódja.
- **Ne ismételd:**
  - 7–8/01 (állati és növényi sejt, mikroszkóp; „Sok sejt, munkamegosztás” lépés) – itt a **miért**: a
    génkifejeződés;
  - 7–8/15 (egy sejtből egy ember).
- **Buktatók:**
  - Az őssejt-terápiáról csak bizonyított alkalmazás (csontvelő-átültetés); nincs „csodaterápia”-ígéret,
    és nincs klinikai reklám.
  - Az epigenetika óvatosan: a „nagyszülő élményei öröklődnek” típusú állítás emberben vitatott → nem
    kerül be, vagy „vitatott” bélyeggel.
  - A szövetrajzok sajátok, sematikusak.
- **Lektor:** ajánlott (`"review": ["bioetika"]`, ha a bioetikai kártya bekerül).

### 06 · `06-fotoszintezis-legzes` – Honnan jön a belélegzett oxigén: a szén-dioxidból vagy a vízből?

- **Fejléc:** `témakör: 5. Élet és energia`
- **Tanulási cél:**
  - „vázlatrajzok, folyamatábrák és animációk alapján értelmezi a biológiai energiaátalakítás sejtszintű
    folyamatait, azonosítja a fotoszintézis és a sejtlégzés fő szakaszainak sejten belüli helyét és
    struktúráit, a fontosabb anyagokat és az energiaátalakítás jellemzőit”;
  - „ismeri és példákkal bizonyítja az élőlények szén- és energiaforrásainak különféle lehetőségeit, az
    anyagcseretípusok közötti különbséget”;
  - „a sejtszintű anyagcsere-folyamatok alapján magyarázza a növények és állatok közötti ökológiai szintű
    kapcsolatot, a termelő és fogyasztó szervezetek közötti anyagforgalmat”;
  - fejlesztési feladat: „Az erjesztés és a sejtlégzés megkülönböztetése”;
  - (10.) „elemzi az ember mozgásképességének biokémiai, szövettani és biomechanikai alapjait”.
- **Tévhitek:**
  - az O₂ a CO₂-ből szabadul fel;
  - a növények nem lélegeznek (vagy csak éjjel);
  - a sejtlégzés = a tüdő légzése;
  - az ATP „energiaraktár” (valójában gyorsan forgó „váltópénz”);
  - az izomláz a tejsavtól van *(a tévhit-kártya forrással, ellenőrizendő)*;
  - az erjedés „rosszabb légzés”, haszontalan.
- **Kulcsvizuál:** **két gyár, egy körforgás, jelölt atomokkal**:
  - bal oldalon a BioCell színtest-keresztmetszete (tilakoid–sztróma), jobb oldalon a mitokondrium
    (kriszták–alapállomány);
  - köztük BioFlow-áramlás: O₂ és szőlőcukor balról jobbra, CO₂ és H₂O vissza;
  - a víz oxigénatomjai **cinóber karikát** kapnak (¹⁸O), és a diák végigköveti, hova jutnak: a
    kilépő O₂-ba, nem a cukorba.

  Az ATP egy körbeforgó érme: ADP + P → ATP (töltés) → munka → ADP.
- **Lépésvázlat:**
  1. *Tippelj:* a fotoszintézis O₂-je a CO₂-ből vagy a H₂O-ból származik?
  2. *Honnan tudjuk?* Ruben, Randall, Kamen és Hyde (1941) nehéz oxigénnel (¹⁸O) jelölt vizet adott az
     algáknak. A felszabaduló O₂ jelölt lett. Fordítva (jelölt CO₂) nem.

     Ezért a pontos egyenlet:
     `6 CO₂ + 12 H₂O → C₆H₁₂O₆ + 6 O₂ + 6 H₂O` (a karikák követhetők).
  3. *ATP:* a sejt „váltópénze”. Naponta nagyjából a testtömegnyi ATP-t forgatod meg, miközben egyszerre
     csak néhány tíz gramm van belőle a testben.
  4. *Fotoszintézis két szakasza:*
     - fényszakasz a tilakoidban: víz bontása, O₂, ATP és NADPH;
     - sötétszakasz (Calvin-ciklus) a sztrómában: CO₂ megkötése cukorrá.
  5. *Sejtlégzés:* glikolízis (sejtplazma) → citromsavciklus (mitokondrium-alapállomány) → terminális
     oxidáció (krisztamembrán). Kb. 30–32 ATP egy szőlőcukorból.

     A régebbi tankönyvekben 36–38 szerepel. A lecke kimondja, hogy az újabb mérések kisebb értéket
     adnak.
  6. *Oxigén nélkül: erjedés.* Csak a glikolízis: 2 ATP.
     - Tejsavas erjedés: izom sprintben, joghurt.
     - Alkoholos erjedés: élesztő, kenyér, bor.

     Az izom egy sprintben először a gyors tartalékot használja, aztán erjeszt. Ennyi a 10. témakör
     kapcsolódása.
  7. *Ki honnan veszi?* Négy mező:
     - fototróf vagy kemotróf (energiaforrás);
     - autotróf vagy heterotróf (szénforrás).

     Példák:
     - növény;
     - ember;
     - kékbaktérium;
     - mélytengeri hőforrás kemoszintetizáló baktériuma (link: 02).
  8. *Szénkörforgás a sejttől a bolygóig:* a két egyenlet egymás tükre. Ugyanaz a nyílpár a sejtben és
     az ökoszisztémában.
  9. Összefoglaló.
- **Tippelj előbb!:** az 1. lépés két kártyája; az 5. és a 6. lépés között: „Mennyivel több ATP oxigénnel?”
  (2× / 5× / 15×).
- **Interaktív:**
  - „jelöld meg”: a diák kiválasztja, melyik molekula oxigénje kapjon karikát (H₂O vagy CO₂), és lefut
    a folyamat;
  - O₂-kapcsoló a mitokondriumon: be → légzés, ki → erjedés; az ATP-számláló élőben mutatja a
    különbséget.
- **Adatok:**
  - `equation` adatok (`"chem": true`):
    - `6 CO2 + 12 H2O -> C6H12O6 + 6 O2 + 6 H2O`;
    - `6 CO2 + 6 H2O -> C6H12O6 + 6 O2` (összevont);
    - `C6H12O6 + 6 O2 -> 6 CO2 + 6 H2O`;
    - `C6H12O6 -> 2 C2H5OH + 2 CO2`;
    - `C6H12O6 -> 2 C3H6O3`.
  - Ruben et al. 1941, *JACS* 63:877 (ellenőrizve 2026-12-04);
  - ATP-hozam erjedésnél 2;
  - ATP-hozam sejtlégzésnél kb. 30–32 (`range`) *(ellenőrizendő tankönyvi és egyetemi forrással; a régi
    36–38 egy megjegyzésben)*;
  - napi ATP-forgalom kb. a testtömegnyi, a testben egyszerre kb. 0,1 mol (néhány tíz gramm)
    *(ellenőrizendő)*.
- **Modulok:**
  - BioCell (színtest, mitokondrium);
  - BioFlow (anyagáramlás a két gyár között);
  - BioPlot (ATP-számláló oszlopai).

  A képletek: MatText `{chem: true}`, a panelen a build.
- **Ne ismételd:**
  - 7–8/06 („Honnan jön a fa tömege?” – van Helmont; energiapiramis; lebontók);
  - kém 9–10/12 (a szőlőcukor gyűrűje, keményítő, cellulóz) – itt a szőlőcukor egy jel, nem szerkezet;
  - tt 5–6/08 (a növény fénye és vize).
- **Buktatók:**
  - A „sötétszakasz” nem éjjel zajlik (fényfüggetlen); a panel kimondja. A „fényszakasz” és
    „sötétszakasz” a hazai tankönyvi szó (`### Feliratok` alatt átírható).
  - Az izomláz-tévhit csak forrással kerül be. Ha a gyártó nem talál megbízhatót, a kártya elmarad.
  - Nincs testsúly- vagy diétaüzenet.
- **Lektor:** nem kell.

### 07 · `07-egy-betu` – Egyetlen betű a hárommilliárdból – hogyan lesz belőle betegség, és miért véd a malária ellen?

- **Fejléc:** `témakör: 7. A változékonyság molekuláris alapjai`
- **Tanulási cél:**
  - „ismeri az örökítőanyag bázissorrendjének vagy bázisainak megváltozásához vezető folyamatokat, konkrét
    esetekben azonosítja ezek következményeit”;
  - „az örökítőanyag felépítéséről és működéséről alkotott tudását összefüggésbe hozza a géntechnológia, a
    génszerkesztés céljával és módszertani alapjaival, tényekre alapozottan, kritikai szemlélettel elemzi a
    genetikai módosítások vélt vagy valós előnyeit és kockázatait”;
  - „tájékozódik a biotechnológia és a bioetika kérdéseiben, ezekről folyó vitákban tudományosan
    megalapozott érveket alkot”;
  - fejlesztési feladat: „A DNS bázissorrendje, a fehérje aminosavsorrendje, térszerkezete és biológiai
    funkciója, valamint a tapasztalható jelleg közötti összefüggés példaszerű bemutatása”.
- **Tévhitek:**
  - minden mutáció káros;
  - a mutáció mindig „szörnyet” csinál (valójában a legtöbb semleges);
  - egy betű nem számíthat 3 milliárdból;
  - a GMO-étel „génjei átmennek belénk”;
  - a génszerkesztés = klónozás;
  - a betegséget okozó allél „nem maradhat fenn” a szelekció miatt.
- **Kulcsvizuál:** **a szintek lifje**. Egy függőleges oszlop, öt emelettel:
  - **DNS** (BioDNS): GAG → GTG, a megváltozott betű cinóber;
  - **aminosav:** Glu → Val;
  - **fehérje** (BioProt): a hemoglobin felszínén egy ragacsos, víztaszító folt jelenik meg; oxigénszegény
    állapotban a molekulák **láncokba állnak**;
  - **sejt:** a korong alakú vörösvérsejt sarlóvá torzul;
  - **szerv:** a sarlók elakadnak a hajszálérben.

  A diák a lifttel le- és felmegy; ha a betűt visszaállítja, minden emelet visszaáll.
- **Lépésvázlat:**
  1. *Tippelj:* hány betű különbség kell egy súlyos betegséghez? (1 / 100 / 10 000)
  2. *A betű:* a hemoglobin β-lánc génjében GAG → GTG (a 03 kódnapjával: Glu → Val).

     A számozás: a hagyományos név „6. aminosav” (Glu6Val), a mai orvosi jelölés a kezdő metionint is
     számolja (p.Glu7Val). A panel egy mondatban kimondja.
  3. *Fel a szinteken:* fehérje → polimer → sarló → elzáródás (a lift). Szerveződési szintek a
     gyakorlatban.
  4. *Hányféle mutáció?* Szerkesztő a HBB elejére:
     - csere: néma, aminosavcsere vagy stop;
     - beékelődés vagy kiesés: a leolvasási keret eltolódik.

     A fehérjesor élőben változik.
  5. *Honnan jön a hiba?*
     - másolási hiba;
     - UV (timin-dimer);
     - vegyi anyagok (dohányfüst);
     - ionizáló sugárzás (link: fiz 9–10/11).

     A javítóenzimek a hibák nagy részét kijavítják.
  6. *Miért maradt fenn?* Ahol malária van, a **hordozó** (egy ép, egy hibás allél) ritkábban betegszik
     meg súlyosan maláriában.

     Modell:
     - fitnesz AA = 1 − s;
     - fitnesz AS = 1;
     - fitnesz SS = 1 − t;

     az allélgyakoriság egy egyensúlyi értékhez tart. Csúszka: malária be/ki → az S allél ritkul. „Modell,
     kitalált paraméterek” bélyeg.
  7. *Génszerkesztés:* CRISPR–Cas9 – egy vezető RNS megkeresi a helyet, az enzim elvágja (Charpentier és
     Doudna, Nobel-díj 2020).

     Az első engedélyezett génszerkesztéses terápia (2023) a beteg saját vérképző őssejtjeiben egy
     **kapcsolót** állít át. Így újra termelődik a magzati hemoglobin, amely nem sarlósodik.
  8. *Szabad-e?* Bioetikai kártyák:
     - testi sejt szerkesztése (csak a beteget érinti) ↔ ivarsejtvonal (az utódokat is);
     - GMO-növények (Bt-kukorica, aranyrizs): előnyök, kockázatok, magyar szabályozás.

     Állásfoglalás nélkül, érvek mindkét oldalon, tanórai vitára.
  9. Összefoglaló: betű → aminosav → fehérje → sejt → szerv → populáció (malária) → technológia.
- **Tippelj előbb!:**
  - az 1. lépés;
  - a 4. lépésben „Melyik a legsúlyosabb: csere, beékelődés a gén elején, vagy néma csere?” – a diák
    rangsorol.
- **Interaktív:**
  - a lift (szintváltás kattintással);
  - mutációszerkesztő (bázisválasztó a HBB első 16 kodonján) → aminosavsor + a mutációtípus neve;
  - malária-kapcsoló és generációcsúszka (BioPlot görbe).
- **Adatok:**
  - HBB-szakasz (lásd 03, NCBI NM_000518.5) és a mutáns kodon GTG;
  - c.20A>T, p.Glu7Val (ClinVar), hagyományosan Glu6Val (ellenőrizve 2026-12-04);
  - fitnesz-paraméterek *(kitalált példa)* s = 0,1, t = 0,8 → egyensúlyi S-gyakoriság s / (s + t) ≈ 0,11
    (számolva);
  - CRISPR Nobel-díj 2020 (`year`);
  - exa-cel (Casgevy): az első engedély az Egyesült Királyságban (MHRA, 2023. november; ellenőrizve
    2026-12-04, 12 év felett).

    Egyéb engedélyek (FDA 2023. december, EU 2024) *(ellenőrizendő)*. A célpont: a BCL11A gén
    vörösvérsejt-specifikus kapcsolója *(ellenőrizendő)*.
  - a magyar szabályozás GMO-mentes mezőgazdaságról (Alaptörvény XX. cikk) *(ellenőrizendő, szó szerint
    idézve vagy kihagyva)*.
- **Modulok:**
  - BioDNS (szekvencia, mutáció, fordítás);
  - BioProt (hemoglobin, ragacsos folt, polimer);
  - BioGene (allélok, genotípus);
  - BioPlot (allélgyakoriság).

  A sarlósodó sejt: `BioCell.typed('vörösvérsejt', {sickle})`; a hajszálér és az elakadó sejtek a lecke
  saját kódja.
- **Ne ismételd:**
  - 7–8/03 (szelekció, antibiotikum-rezisztencia);
  - 7–8/14 (domináns–lappangó, Punnett);
  - 09 (Hardy–Weinberg) – itt csak az egyensúlyi gyakoriság végeredménye.
- **Buktatók:**
  - A sarlósejtes betegség valódi, súlyos betegség. Érintett diák lehet az osztályban, ezért nincs
    „hibás gén = hibás ember” nyelv: „eltérő allél”, „hordozó”, „érintett”.
  - Földrajzi elterjedést (Afrika, Földközi-tenger, India) csak a malária-összefüggésben mondunk, nem
    népcsoporthoz kötve.
  - A terápia ára és hozzáférhetősége legfeljebb egy semleges mondat.
  - A He Jiankui-ügy (2018) csak egy tárgyszerű kártya, ha a bioetikai lépés megkívánja.
- **Lektor:** `"review": ["bioetika", "egészség"]` – orvosgenetikus vagy biológiatanár.

### 08 · `08-ket-gen` – Miért öröklődik együtt két tulajdonság – és miért nem mindig?

- **Fejléc:** `témakör: 8. Egyedszintű öröklődés`
- **Tanulási cél:**
  - „megérti a genetikai információ nemzedékek közötti átadásának törvényszerűségeit, ezeket konkrét
    esetek elemzésében alkalmazza”;
  - „érti az örökítőanyagban tárolt információ és a kifejeződő tulajdonságok közötti összefüggést,
    megkülönbözteti a genotípust és a fenotípust, a fenom-genom összefüggéseket konkrét esetek
    magyarázatában alkalmazza”;
  - fejlesztési feladat: „Mendel kutatási módszerének (kísérletek, hipotézisek felállítása, statisztikai
    megközelítés) elemzése” · „A mendeli öröklődés kiterjesztése: példák és magyarázatok a
    Mendel-szabályoktól való eltérésekre” · „Az egyénre szabott gyógyítási lehetőségek céljának, jelenlegi
    alkalmazásainak és jövőbeli lehetőségeinek megismerése, értékelése”.
- **Tévhitek:**
  - minden tulajdonságot egy gén határoz meg (nyelvgörgetés, fülcimpa – ezek sem egyszerű mendeli
    jellegek);
  - ha 9 : 3 : 3 : 1 a várt arány, pontosan annyinak kell kijönnie;
  - a két szülőtől öröklött tulajdonságok „átlagolódnak”;
  - az örökölhetőség 80 %-a azt jelenti, hogy „a magasságod 80 %-át a génjeid adják”.
- **Kulcsvizuál:** **két kromoszómapár, két lehetőség**. Bal oldalon az **A** és a **B** gén **két
  külön** kromoszómapáron (BioGene.chromo, allélsávokkal); a meiózis során a párok egymástól
  függetlenül rendeződnek, ezért 4 egyforma gyakoriságú ivarsejtfajta jön ki (4 × 4-es tábla, 9 : 3 : 3
  : 1). Jobb oldalon a két gén **egy** kromoszómán: együtt mennek, kivéve ha a két kromatida
  **átkereszteződik** – a rekombináns ivarsejtek aránya a génhelyek távolságával nő. Egy csúszka
  „távolítja” a két génhelyet, és a tábla aránya élőben változik a 9 : 3 : 3 : 1 és a 3 : 1 között.
- **Lépésvázlat:**
  1. *Tippelj:* két tulajdonság (borsó: alak és szín) kétszeres hibridjének utódai – milyen arányban?
  2. *Független öröklődés:* két pár, véletlen rendeződés a meiózisban → 4 ivarsejtfajta → 16 cella →
     9 : 3 : 3 : 1.
  3. *Honnan tudjuk? – Mendel adatai:* 315 : 108 : 101 : 32 (556 mag) vs. a várt 312,75 : 104,25 : 104,25 :
     34,75. A véletlen szórása: 20 szimulált 556-os „kísérlet” (MatRand) – Mendel számai belül vannak.
  4. *Kapcsoltság:* két gén egy kromoszómán – a szülői kombinációk túlsúlya.
  5. *Átkereszteződés:* a meiózisban a homológ kromatidák darabot cserélnek; minél messzebb a két gén,
     annál gyakoribb a csere → **géntérkép** (Sturtevant, 1913, ecetmuslica). Csúszka: távolság →
     rekombinációs gyakoriság.
  6. *Családfa:* jelek (négyzet, kör, kitöltés), egy **kitalált** család egy valódi öröklésmenettel
     (autoszomális recesszív): a diák kikövetkezteti a genotípusokat, a vászon ellenőriz.
  7. *Sok gén + környezet:* testmagasság – n gén, mindegyik kis hatással (BioGene 'add'), plusz
     környezet → a hisztogram harang alakú lesz (csúszka: génszám 1–20, környezeti szórás). Az
     örökölhetőség populációs mérőszám, nem egyéni arány – tévhit-kártya.
  8. *Genomtól a gyógyításig:* egy genom leolvasása 2003-ban milliárd dolláros nagyságrend, ma ennek
     milliomodrésze körül; a genotípus alapján egyes gyógyszerek adagja személyre szabható
     (**személyre szabott gyógyítás**); bioinformatika: kapcsoltságelemzés a betegséggének keresésére.
  9. Összefoglaló.
- **Tippelj előbb!:** az 1. lépés arány-kártyái (9 : 3 : 3 : 1 / 3 : 1 / 1 : 1 : 1 : 1); az 5. lépésben
  „Mi történik, ha a két gén nagyon közel van?”.
- **Interaktív:** génhely-távolság csúszka → élő arány; „Mendel-kísérlet újra” gomb (új seed, 556 mag);
  családfa-rejtvény (kattintással genotípust ad, a vászon jelzi az ellentmondást); poligénes csúszkák.
- **Adatok:**
  - Mendel 1866: 315 : 108 : 101 : 32 (`ratio`; *az eredeti közleményben ellenőrizendő*); várt arány
    9 : 3 : 3 : 1 (`ratio`); 556 mag → 312,75 : 104,25 : 104,25 : 34,75 (számolva);
  - Sturtevant 1913 (`year`);
  - testmagasság örökölhetősége jól táplált népességben kb. 0,8 *(ellenőrizendő; a panel mondja: „ebben
    a népességben”)*;
  - genomleolvasás költsége: Humán Genom Projekt kb. 2,7 milliárd USD (2003), ma kb. 1000 USD alatt
    *(ellenőrizendő, NHGRI; frissítendő)*.
- **Modulok:** BioGene (kromoszóma, allél, `child`, `pheno` 'dom' és 'add', `meiosis`); MatRand
  (seedelt ismétlés); BioPlot (hisztogram, rekombináció–távolság). A 4 × 4-es kéttényezős tábla és a
  családfa a lecke saját kódja (a BioGene egy génhelyet kezel – bővítés **nincs**, lásd 4.3).
- **Ne ismételd:** 7–8/14 (23 pár, 3 : 1, Punnett 2 × 2, ABO, nemhez kötött színtévesztés, „Gén és
  környezet” lépés) – itt **két** gén és a **meiózis mechanikája**; mat 9–10/15 (valószínűség-
  elmélet).
- **Buktatók:** a családfa kitalált, „kitalált példa” bélyeggel, betegségnév nélkül vagy egy valódi,
  tárgyszerűen leírt recesszív betegséggel (cisztás fibrózis) – a gyártó dönt, a `.md` megjegyzése
  rögzíti; a testmagasság-lépésben nincs „ideális magasság”, nincs rangsor; a gyógyszer-példa csak
  forrással (különben általános mondat).
- **Lektor:** nem kell (ha valódi betegségnév kerül a családfába: `"review": ["egészség"]`).

### 09 · `09-populaciogenetika` – Hogyan lett két év alatt vastagabb a pintyek csőre?

- **Fejléc:** `témakör: 9. A biológiai evolúció`
- **Tanulási cél:**
  - „megérti a természetes változatosság szerveződését, az evolúciós változások eredetét és elterjedését
    magyarázó elemi folyamatokat, felismer és magyaráz mikro- és makroszintű evolúciós jelenségeket”;
  - „morfológiai, molekuláris biológiai adatok alapján egyszerű származástani kapcsolatokat elemez,
    törzsfát készít”;
  - „érti és elfogadja, hogy a mai emberek egy fajhoz tartoznak, és a kialakult nagyrasszok értékükben
    nem különböznek, biológiai és kulturális örökségük az emberiség közös kincse”;
  - „ismeri az evolúció befolyásolásának lehetséges módjait (például mesterséges szelekció,
    fajtanemesítés, géntechnológia), értékeli ezek előnyeit és esetleges hátrányait”;
  - fejlesztési feladat: „Az evolúciós változások egyszerű modelljében a változatosság eredetének
    (mutáció, rekombináció) és terjedésének (szelekció, sodródás, génáramlás) felismerése példák alapján”;
    (8.) tevékenység: „Véletlenszerű genetikai változást (sodródást) bemutató szimulációk játékok
    tanulmányozása (tervezése), következtetések levonása”.
- **Tévhitek:** az evolúció mindig lassú (évmilliók); az egyed evolválódik (valójában a populáció
  allélgyakorisága változik); az evolúció „fejlődés” egy cél felé; a domináns allél magától elterjed;
  a sodródás csak „zaj”, nem számít; az emberi „rasszok” elkülönült csoportok.
- **Kulcsvizuál:** **a génkészlet golyótartója**. Egy átlátszó tartályban színes golyók (allélok) – a
  populáció génkészlete; minden nemzedékben a tartályból sorsolódik a következő. Felül öt
  „emeltyű”: mutáció, szelekció, sodródás, génáramlás, nem véletlen párválasztás – amelyik be van
  kapcsolva, az torzítja a sorsolást. Mellette egy BioPlot: a gyakoriság nemzedékenként; sok futás
  egyszerre (20 halvány vonal) – kis populációnál szétfröccsennek, nagynál együtt maradnak.
- **Lépésvázlat:**
  1. *Tippelj:* egy szárazság után a túlélő pintyek csőre átlagosan vastagabb vagy vékonyabb lett?
     Mennyi idő alatt?
  2. *Honnan tudjuk? – Daphne Major, 1977:* a szárazságban csak a kemény magvak maradtak; a túlélők
     csőre vastagabb volt; a csőrvastagság öröklődik → a következő nemzedék átlaga eltolódott
     (hisztogram előtte–utána). Mérés, nem elmélet.
  3. *Génkészlet és allélgyakoriság:* a populáció a „tartály”. Hardy–Weinberg: ha nincs evolúciós
     tényező, `p² + 2pq + q²` – a p-csúszka élőben adja a genotípus-oszlopokat.
  4. *Öt emeltyű:* mutáció (új golyó), szelekció (torzított sorsolás), sodródás (véletlen sorsolás),
     génáramlás (golyók egy másik tartályból), nem véletlen párválasztás. Mesterséges szelekció
     (fajtanemesítés) = a szelekciót az ember végzi – egy kártya.
  5. *Sodródás:* N-csúszka (10–1000), 20 futás. Kis populációban egy allél véletlenül eltűnik vagy
     egyeduralkodóvá válik; palacknyak és alapító hatás.
  6. *Génáramlás:* két tartály, csúszka a vándorlók arányára → a gyakoriságok összetartanak; elszigetelés
     → szétválnak → hosszú idő alatt új faj (makroevolúció).
  7. *Molekuláris törzsfa:* négy faj (ember, csimpánz, gorilla, orangután) páronkénti DNS-eltérése →
     a diák párosít, a fa felépül (BioTree; BioDNS.align a különbségszámhoz). Közös ős, nem „egymásból”.
  8. *Egy emberi faj:* az emberi genetikai változatosság nagy része (kb. 85 %) **populáción belül** van;
     Afrikától távolodva a sokféleség csökken (sorozatos alapító hatás – a 5. lépés mechanizmusa,
     földgömbön vagy sematikus térképen). A „nagyrassz” szót a tanterv használja: a panel kimondja, hogy
     történeti csoportosítás, a mai genetika folytonos változatosságot lát.
  9. Összefoglaló.
- **Tippelj előbb!:** az 1. lépés; a 5. lépésben „N = 20-nál vagy 1000-nél tűnik el hamarabb egy allél?”.
- **Interaktív:** p-csúszka (Hardy–Weinberg); emeltyűk kapcsolói; N- és vándorlás-csúszka; „új 20
  futás” gomb (seed); a 7. lépésben fát építő párosítás.
- **Adatok:**
  - *Geospiza fortis*, Daphne Major, 1977: az átlagos csőrmélység kb. 9,2 mm (előtte) → a túlélőké kb.
    9,9 mm; a következő nemzedék átlaga kb. 9,7 mm (Open University-összefoglaló Grant et al. alapján;
    ellenőrizve 2026-12-04 – az elsődleges forrás Boag & Grant 1981, *Science* 214:82, *ellenőrizendő*);
    a populáció csökkenése (kb. 1200 → kb. 180) *(ellenőrizendő)*;
  - Hardy–Weinberg: `p² + 2pq + q² = 1` (`képlet:` sor);
  - DNS-eltérés az embertől: csimpánz kb. 1,2 %, gorilla kb. 1,6–1,8 %, orangután kb. 3 %
    *(ellenőrizendő, egy forrásból, egyféle mérőszámmal – egybázisos eltérések)*;
  - Lewontin 1972: 85,4 % populáción belül *(ellenőrizendő; újabb becslések hasonlóak – egy
    megjegyzésben)*; Ramachandran et al. 2005 (*PNAS*), heterozigótaság csökkenése Afrikától
    távolodva *(ellenőrizendő)*;
  - sodródás-szimuláció paraméterei: N = 10…1000, 20 futás, 100 nemzedék (seed rögzítve).
- **Modulok:** BioPop (`rng`, `agents` vagy saját Wright–Fisher-sorsolás seedből; `ensemble`); BioGene
  (allél-golyók); BioNet + BioTree (fa); BioDNS (`align`, rövid szakaszok); BioPlot. Opcionális:
  TortGlobe + `map-vilag.js` (a 8. lépés földgömbje) – ha a gyártó sematikus térképet választ, nem kell.
- **Ne ismételd:** 7–8/03 (sáska a fűben, „A véletlen is dönt” 20 vs. 500 sáska, lamarcki tévedés) –
  itt a sodródás **allélgyakoriságban** és sok futással, a lecke `> megjegyzés:`-ben hivatkozik;
  7–8/02 („Egy faj vagyunk”, az emberfélék bokra); 7–8/04 (törzsfa országokkal).
- **Buktatók:** az 5. fejezet 4. pontja (evolúció) és 5. pontja (emberi sokféleség) kötelező; nincs
  tipológiai ábra, nincs bőrszín szerinti csoportosítás, nincs képességhez kötött tulajdonság; a
  pintyadatok mért adatok (nem modell) – a hisztogram sematikus, a két átlag valódi; a seedelt
  szimuláció a panelben: „kis populációban más futás más eredményt ad”.
- **Lektor:** `"review": ["evolúció", "emberi sokféleség"]` – evolúcióbiológus vagy antropológus.

### 10 · `10-erek` – Ha az ér 20 %-kal szűkebb, miért jut át rajta csak 41 % vér?

- **Fejléc:** `témakör: 11. Emberi szervezet felépítése és működése – II. Anyagforgalom`
- **Tanulási cél:**
  - „a táplálkozás, a légzés, a keringés és a kiválasztás szervrendszerének elemzése alapján magyarázza
    az emberi szervezet anyag- és energiaforgalmi működésének biológiai alapjait”;
  - „megérti a környezeti állapot és az ember egészsége közötti összefüggéseket, azonosítja az ember
    egészségét veszélyeztető tényezőket, felismeri a megelőzés lehetőségeit, érvényesíti az
    elővigyázatosság elvét”;
  - tevékenység: „Az infarktus és az agyi keringési zavarok korai jeleinek összegyűjtése, összefoglaló
    esetleírások elemzése”; (15.) „ismeri a leggyakoribb népbetegségek (pl. szívinfarktus, stroke,
    cukorbetegség, allergia, asztma) kockázati tényezőit, felismeri ezek kezdeti tüneteit”.
- **Tévhitek:** a szűkület arányosan csökkenti az áramlást (20 % szűkülés → 20 % kevesebb vér); a magas
  vérnyomást érzi az ember; a szívinfarktus mindig erős mellkasi fájdalommal jár; a stroke csak
  időseknél fordul elő; ha elmúlt a tünet, nem kell orvos.
- **Kulcsvizuál:** **az r⁴-cső**. Egy vízszintes érszakasz BioFlow-részecskékkel; egy csúszka szűkíti
  (plakk nő a falon). Fölötte élő számláló: „átáramlás azonos nyomáson: 41 %”, mellette egy második
  számláló: „ennyivel nagyobb nyomás kellene az eredeti áramláshoz: 2,4×”. A görbe (BioPlot): átáramlás
  a sugár függvényében – meredek, nem egyenes. Később ugyanaz a cső a szív koszorúerén és egy agyi éren.
- **Lépésvázlat:**
  1. *Tippelj:* 20 %-kal szűkebb ér → mennyi vér jut át? (80 % / 60 % / 41 % / 20 %)
  2. *Áramlás és sugár:* egy cső falánál a folyadék lassabb, középen gyorsabb; a sugár negyedik
     hatványa számít (`Q ~ r⁴ · Δp`; Hagen–Poiseuille, „modell” bélyeg – a vér nem ideális folyadék, az
     ér rugalmas). A felére szűkült ér átáramlása 1/16.
  3. *Vérnyomás:* a szív pumpál, az erek ellenállnak – szisztolés és diasztolés érték, a mérés elve
     (mandzsetta, sematikusan). Kategóriák (ESC 2024): nem emelkedett, emelkedett, magas vérnyomás.
  4. *Érelmeszesedés:* évtizedek alatt a falban lerakódás (plakk) – kockázati tényezők: dohányzás, magas
     vérnyomás, cukorbetegség, magas koleszterinszint, mozgásszegény életmód, öröklött hajlam.
  5. *Ördögi kör:* a szűkebb erekben az áramlás fenntartásához nagyobb nyomás kell → a szív többet
     dolgozik, az erek tovább sérülnek. A magas vérnyomás sokáig **tünetmentes** – ezért kell mérni.
  6. *Szívinfarktus:* egy koszorúér elzáródik → a mögötte lévő szívizom oxigén nélkül marad. Jelek:
     mellkasi nyomás vagy fájdalom, kisugárzás, légszomj, verejtékezés – nőknél, időseknél gyakran
     atipikus. Teendő: **112**.
  7. *Stroke:* agyi érelzáródás vagy vérzés. Jelek: arc féloldali lecsúszása, kar gyengesége,
     beszédzavar → **azonnal 112**: „az idő agy” – minden perc számít.
  8. *Mit lehet tenni?* A kockázati tényezők egy része módosítható; rendszeres vérnyomásmérés (otthon,
     háziorvosnál, link: 14). Nincs egyéni tanács, nincs gyógyszernév.
  9. Összefoglaló.
- **Tippelj előbb!:** az 1. lépés kártyái; a 3. lépésben a diák a saját becsült értékét elhelyezi a
  kategória-sávon (csak a vásznon, nem tárolódik).
- **Interaktív:** szűkület-csúszka → élő átáramlás és szükséges nyomás; vérnyomás-csúszkák
  (szisztolés, diasztolés) → kategória (a két érték közül a magasabb kategória dönt – a szabályt a
  `### Adatok` határai vezérlik); a 6–7. lépésben „Felismered?” kártyák (tünet / nem tünet).
- **Adatok:**
  - `Q ~ r⁴` → 0,8⁴ = 0,41 (41 %), 1/0,41 = 2,44× nyomás; 0,5⁴ = 1/16 (számolva);
  - ESC 2024 (ellenőrizve 2026-12-04), rendelői mérés: nem emelkedett < 120/70 Hgmm; emelkedett
    120–139 / 70–89 Hgmm; magas vérnyomás ≥ 140/90 Hgmm. A builddel a pár **két kulcs** (szisztolés és
    diasztolés határ külön `number`, `Hgmm`) – a `120/80 Hgmm` alak nem értelmezhető (próba
    2026-12-04);
  - nyugalmi pulzus 60–100/perc (a 7–8/11-gyel azonos);
  - stroke: percenként kb. 1,9 millió idegsejt pusztul kezeletlen elzáródásnál (Saver 2006, *Stroke*
    *ellenőrizendő*);
  - a magyar stroke-felismerő betűszó vagy mondat *(ellenőrizendő: a hazai szakmai társaság vagy az OMSZ
    hivatalos változata; ha nincs, a három jel felsorolva)*; segélyhívó 112 (mentők: 104 is).
- **Modulok:** BioBody (koszorúér, agy – sematikus, semleges alak); BioFlow (cső, részecskék, szűkület);
  BioPlot (r⁴-görbe, kategóriasáv).
- **Ne ismételd:** 7–8/11 (vérkör, szív, „Artéria, hajszálér, véna”, Harvey, véralvadás) – itt az
  **ér betegsége** és a fizikai törvény; 7–8/12 (gázcsere, bél, vese – a 11. témakör többi része, 7.
  fejezet); 7–8/17 (újraélesztés).
- **Buktatók:** egészségügyi szám csak forrással; nincs gyógyszer- vagy étrend-ajánlás; nincs ijesztő
  kép (elzáródott ér fotója, beteg szív); a stroke- és infarktusjelek pontos szövege a lektor jóváhagyása
  után kerül a `.md`-be; a „néma gyilkos” típusú riogató kifejezés helyett „sokáig tünetmentes”.
- **Lektor:** `"review": ["egészség"]` – kardiológus vagy háziorvos (kategóriák, jelek, teendők).

### 11 · `11-immun` – Honnan „tudja” az immunrendszer egy soha nem látott kórokozó alakját?

- **Fejléc:** `témakör: 12. Emberi szervezet felépítése és működése – III. Érzékelés, szabályozás`
- **Tanulási cél:**
  - „az ideg-, hormon- és immunrendszer elemzése alapján magyarázza az emberi szervezet információs
    rendszerének biológiai alapjait”;
  - „értékeli és példákkal igazolja a különféle szintű biológiai szabályozás szerepét az élő rendszerek
    normál működési állapotának fenntartásában”;
  - fejlesztési feladat: „Az emberi immunrendszer felépítésének és működésének elemzése animációk
    alapján, a fertőzés, a gyulladás, az allergia kialakulására vonatkozó tudományos cikkek elemzése”;
  - fogalmak: „immunrendszer, immunválasz, kórokozó, antigén, antitest, védőoltás, gyulladás, allergia,
    bőrflóra”.
- **Tévhitek:** az immunrendszer a kórokozó láttán „kitalálja” a megfelelő antitestet (valójában előre,
  véletlenszerűen készült sokféleségből választ); minden baktérium ellenség (bőrflóra); a láz baj, mindig
  csillapítani kell (*a panel csak annyit mond: a gyulladás védekezés – nincs kezelési tanács*); az
  allergia „gyenge” immunrendszer jele (valójában túlzott válasz ártalmatlanra).
- **Kulcsvizuál:** **a zárak könyvtára**. Egy polcrendszer ezernyi különböző kulcslyukkal (B-sejtek,
  mindegyik más BioProt-kötőhellyel – egy kis „alak-kód”). Belép egy kórokozó a felszínén egy alakkal
  (antigén). Egy fénycsík végigfut a polcon; ahol a kötőhely illeszkedik (BioProt.fit), az a sejt kigyullad
  és **osztódni kezd** – egy klónfa nő belőle: plazmasejtek (Y alakú antitesteket ontanak) és
  memóriasejtek (a polcon maradnak, vastagabb kerettel).
- **Lépésvázlat:**
  1. *Tippelj:* hányféle antitestet tud a szervezeted? (ezer / millió / milliárdnál több) – és honnan,
     ha csak kb. 20 ezer génünk van?
  2. *Első vonal:* bőr, nyálkahártya, bőrflóra; ha átjut: gyulladás, falósejtek (veleszületett
     immunitás) – gyors, de nem „emlékszik”.
  3. *Alak és illeszkedés:* antigén–antitest – a kórokozó felszínének egy részlete illeszkedik az
     antitest kötőhelyébe (BioProt, link: 01 enzimzsebe).
  4. *Véletlen sokféleség:* a kötőhely génje génszakaszok véletlen összekeveréséből születik – kockák
     dobása: néhány száz szakaszból milliárdnyi kombináció.
  5. *Klonális szelekció:* a passzoló sejt osztódik → klón; plazmasejtek antitestet termelnek,
     memóriasejtek maradnak.
  6. *Első és második találkozás:* BioPlot-görbék – az első válasz napok alatt indul, kisebb; a második
     gyorsabb és nagyobb. Az oltás „főpróba” (link: 7–8/16).
  7. *Ne támadd magad:* az érés során a saját molekulákra illeszkedő sejtek nagy része kiesik
     (csecsemőmirigy); ha ez hibázik: autoimmun betegség (egy mondat).
  8. *Allergia:* túlzott válasz ártalmatlan antigénre – pl. parlagfű-pollen (Magyarországon gyakori,
     nyár végén); hízósejt, hisztamin, tünetek. Teendő: orvos (egy mondat); súlyos reakciónál 112.
  9. Összefoglaló.
- **Tippelj előbb!:** az 1. lépés; a 6. lépésben „Mikor gyorsabb a válasz?” (első / második találkozás).
- **Interaktív:** „antigéntervező”: a diák alakot választ a kórokozónak, a polc megkeresi a passzoló
  sejtet (BioProt.fit küszöbbel; ha nincs elég jó, gyengébb illeszkedés is aktiválódik – „nem tökéletes,
  de elég”); második fertőzés gombja → gyorsabb görbe.
- **Adatok:**
  - fehérjekódoló gének kb. 20 ezer (a 03-mal azonos);
  - elérhető antitest-sokféleség: forrásonként 10⁹–10¹¹ (a ténylegesen jelen lévő) és elméletben ennél
    sokkal több *(ellenőrizendő – tartomány, egy forrással)*;
  - első válasz csúcsa kb. 1–2 hét, második válasz napokon belül, nagyobb *(ellenőrizendő; a görbe
    „vázlat”)*;
  - a csecsemőmirigyben az érő T-sejtek nagy része kiesik *(arány ellenőrizendő; ha nincs forrás: „a
    nagy része”)*;
  - parlagfű-pollen fő időszaka augusztus–szeptember *(ellenőrizendő, NNGYK pollenjelentés)*.
- **Modulok:** BioProt (kötőhely-kódok, antitest Y, illeszkedés); BioCell (B-sejt, falósejt, hízósejt
  sematikus alakjai); BioPlot (válaszgörbék). A klónfa a lecke saját kódja, seedelt.
- **Ne ismételd:** 7–8/16 (Semmelweis, kórokozók, SIR, R₀, „Az immunrendszer emlékszik”, közösségi
  védettség, antibiotikum) – itt a **mechanizmus**, nem a járvány; a lecke `> megjegyzés:`-ben utal rá.
- **Buktatók:** nincs gyógyszernév; az oltásról a 7–8. szerződés egészség-pontja szerint (tárgyszerűen,
  moralizálás nélkül); a „kulcs–zár” itt is egyszerűsítés; a V(D)J szó csak ha a lektor kéri – a lecke
  „génszakaszok keverése”-ként mondja.
- **Lektor:** `"review": ["egészség"]` – immunológus vagy háziorvos (allergia, autoimmun mondat).

### 12 · `12-ciklus` – Mit jelent, hogy egy fogamzásgátló „99 %-os”?

- **Fejléc:** `témakör: 13. Az emberi nemek és a szaporodás biológiai alapjai`
- **Döntés:** a 7–8. terv a fogamzásgátlást **nem** animálta. A 9–10. tanterv viszont kifejezetten kéri:
  „megérti a fogamzásgátlók hatékonyságáról szóló információkat, a személyre szabott, orvosilag
  ellenőrzött fogamzásgátlás fontosságát”, és animációt is említ („A menstruációs ciklus hormonális
  periódusait bemutató ábrák, animációk”). A lecke ezért **szabályozáselméleti és statisztikai**
  szemszögből készül, sematikusan, a 7–8. terv szaporodás-elve szerint. **A felhasználó törölheti** – akkor
  a 13. témakör lefedetlen marad (7. fejezet), és a sorozat 16 leckés.
- **Tanulási cél:**
  - „megérti a fogamzásgátlók hatékonyságáról szóló információkat, a személyre szabott, orvosilag
    ellenőrzött fogamzásgátlás fontosságát”;
  - „ismeri a fogamzás feltételeit, a terhesség jeleit, bemutatja a magzat fejlődésének szakaszait,
    értékeli a terhesség alatti egészséges életmód jelentőségét”;
  - „értékeli és példákkal igazolja a különféle szintű biológiai szabályozás szerepét az élő rendszerek
    normál működési állapotának fenntartásában”;
  - fejlesztési feladat: „A menstruációs ciklus hormonális szabályozásának értelmezése” · „Mechanikai és
    hormonális fogamzásgátlás mechanizmusainak értelmezése és elemzése”.
- **Tévhitek:** a ciklus mindenkinél pontosan 28 nap; a „99 %-os” módszernél 100 évből egyszer lesz
  terhesség (valójában 100 pár közül egy évente – és tipikus használatnál jóval több); a menstruáció alatt
  nem lehet teherbe esni (*a panel csak a biológiai tényt mondja: a termékeny időszak ciklusonként
  változhat*); a hormonális módszer véd a szexuális úton terjedő fertőzések ellen (csak az óvszer véd).
- **Kulcsvizuál:** **a szabályozókör és a 100 pár rácsa**. Bal oldalon egy sematikus szabályozókör (a
  7–8/13 vércukor-visszacsatolásának stílusában): agyalapi mirigy → FSH, LH → petefészek → ösztrogén,
  progeszteron → vissza. Négy BioPlot-görbe egy 28 napos tengelyen, **relatív** szintekkel („vázlat”
  bélyeg). Jobb oldalon (7. lépés) egy 10 × 10-es rács: 100 pár egy évig; módszer- és használatválasztó
  → hónapról hónapra kigyulladó cellák.
- **Lépésvázlat:**
  1. *Tippelj:* mit jelent, ha egy módszer „99 %-os”?
  2. *Szabályozókör:* agyalapi mirigy, petefészek, visszacsatolás – hormonok mint jelek (link: 7–8/13).
  3. *A ciklus görbéi:* tüszőérés (FSH, ösztrogén nő) → LH-csúcs → **peteérés** → sárgatest
     (progeszteron) → ha nincs beágyazódás: a szintek esnek → menstruáció. A ciklushossz egyénenként és
     ciklusonként változik.
  4. *A fogamzás feltételei:* a petesejt kb. egy napig, a hímivarsejt néhány napig életképes → a
     termékeny időszak kb. 6 nap.
  5. *Terhesség:* a beágyazódó embrió HCG-t termel → a sárgatest megmarad; a terhességi teszt a HCG-t
     mutatja ki (link: 7–8/15).
  6. *Hogyan hat a hormonális módszer?* A visszacsatolást használja: a bevitt hormon miatt az agyalapi
     mirigy kevesebb FSH-t és LH-t ad → nincs peteérés (sematikus). Mechanikai módszer: a találkozást
     akadályozza.
  7. *Mit jelent a „99 %”?* Tökéletes és tipikus használat – a rács egy év alatt; a különbség a
     használat módjából jön. Csak az óvszer véd a fertőzések ellen.
  8. *Miért orvosilag ellenőrzött?* A hormonális módszer nem mindenkinek való (egyéni kockázatok) – ezért
     nőgyógyász, védőnő. Egészségtan: HPV-oltás, szűrővizsgálat (egy-egy mondat).
  9. Összefoglaló.
- **Tippelj előbb!:** az 1. lépés kártyái; a 7. lépésben „Hány terhesség 100 párnál egy év alatt
  tipikus használatnál?” (csúszka).
- **Interaktív:** a ciklus napjait léptető csúszka (a görbék és a sematikus petefészek együtt); a rácsban
  módszer- és „tökéletes/tipikus” kapcsoló, „Újra” gomb (seed).
- **Adatok:**
  - ciklushossz: átlagosan kb. 28 nap, felnőttnél a normál tartomány kb. 24–38 nap *(ellenőrizendő:
    FIGO 2018)*; a sárgatestfázis kb. 14 nap *(ellenőrizendő)*;
  - termékeny időszak kb. 6 nap (Wilcox et al. 1995, *NEJM* – *ellenőrizendő*);
  - első éves nem kívánt terhesség 100 nőből (Trussell 2011, *Contraceptive Technology*; CDC-táblázat –
    *ellenőrizendő, egy forrásból, mind a négy szám*): férfióvszer tipikus 18 / tökéletes 2; kombinált
    tabletta tipikus 9 / tökéletes 0,3; védekezés nélkül 85;
  - a rács-szimuláció havi valószínűsége a fenti éves arányból számolva (`1 − (1 − p)^(1/12)`;
    „modell”).
- **Modulok:** BioBody (semleges sziluett, a petefészek és az agyalapi mirigy sematikus helye); BioPlot
  (görbék); MatRand (rács, seed). A szabályozókör a lecke saját kódja.
- **Ne ismételd:** 7–8/15 (megtermékenyítés, beágyazódás, magzat, méhlepény, születés) – itt a
  **szabályozás**; 7–8/13 (vércukor-visszacsatolás – a stílus azonos, a téma más); tt 5–6/13 (kamaszkor).
- **Buktatók:** a 7–8. terv szaporodás-elve kötelező (sematikus metszet, nemi aktus nincs, semleges
  nyelv, családmodell nincs); nincs márka- vagy készítménynév; nincs egyéni tanács („ha …, akkor
  használd …”); a sürgősségi fogamzásgátlás, abortusz nem téma (a tanóra és a védőnő dolga); a
  hormonszintek relatívak, egység nélkül; a „biztonságos napok” módszert nem ajánljuk, csak a
  hatékonyságát mutatjuk, ha a lektor kéri.
- **Lektor:** `"review": ["szaporodás", "egészség"]` – nőgyógyász vagy védőnő; a forrásszámok és minden
  mondat jóváhagyása kell.

### 13 · `13-szinapszis` – 86 milliárd idegsejt – hogyan lesz a kapcsolataikból emlék, és mit tesz velük egy drog?

- **Fejléc:** `témakör: 14. A viselkedés biológiai alapjai, a lelki egyensúly és a testi állapot összefüggése`
- **Tanulási cél:**
  - „megérti az idegsejtek közötti jelátviteli folyamatokat, és kapcsolatba hozza azokat a tanulás és
    emlékezés folyamataival, a drogok hatásmechanizmusával”;
  - „biológiai folyamatok alapján magyarázza a függőség kialakulását, felismeri a függőségekre vezető
    tényezőket, ezek kockázatait és következményeit”;
  - „a biológiai működések alapján magyarázza a stressz fogalmát, felismeri a tartós stressz egészségre
    gyakorolt káros hatásait, igyekszik azt elkerülni, csökkenteni”;
  - „ismeri a tudományos és áltudományos közlések lényegi jellemzőit” (az „agyunk 10 %-át használjuk”
    kártya);
  - tevékenység: „Drogok hatásmechanizmusát bemutató animációk elemzése”.
- **Tévhitek:** csak az agyunk 10 %-át használjuk; az idegsejtek között „drót” van, folytonos vezeték;
  felnőttkorban már nem változik az agy; a függőség akarat kérdése; a „természetes” vagy legális szer
  nem okoz függőséget; a stressz mindig rossz.
- **Kulcsvizuál:** **a szinapszis közelről, egy hangerő-szabályzóval**. Két idegsejt végződése
  (BioCell membránnal), köztük a rés. Akciós potenciál érkezik (BioPlot feszültséggörbe fut a sejt
  fölött) → hólyagocskák nyílnak, ingerületátvivő molekulák (pöttyök) a résbe → receptorokhoz kötnek
  (BioProt zsebek) → a túloldalon új jel; a molekulák visszakerülnek (visszavétel). Egy „hangerő”-
  kijelző mutatja a túloldali jel erősségét. A tanulás-lépésben a receptorok száma nő (vastagabb
  kapcsolat); a drog-lépésben a visszavétel blokkolódik (a pöttyök a résben maradnak, a hangerő
  felcsap); a tolerancia-lépésben a receptorok fogynak.
- **Lépésvázlat:**
  1. *Tippelj:* hány idegsejted van? (86 milliárd – és a „100 milliárd” vagy a „10 %” tévhit-kártya).
  2. *Akciós potenciál:* nyugalmi feszültség kb. −70 mV; ioncsatornák nyílnak (Na⁺ be, K⁺ ki), csúcs kb.
     +30 mV, „mindent vagy semmit”; velőshüvely → ugrálva, gyorsabban.
  3. *A szinapszis:* elektromos → kémiai → elektromos; ingerületátvivő anyag, receptor, visszavétel.
  4. *Tanulás:* a gyakran együtt működő kapcsolat erősödik (több receptor) – egy kis hálózat „tanul”:
     két inger párosítva → a gyenge út megerősödik (Hebb-szabály, „modell”).
  5. *Emlékezés:* rövid és hosszú távú emlék; az ismétlés és az alvás szerepe (egy-egy mondat, forrással).
  6. *Mit tesz egy drog?* Mechanizmus, név nélkül: utánozza az ingerületátvivőt, vagy gátolja a
     visszavételt → a jel túl erős; a jutalmazó rendszer túlstimulálása (dopamin, sematikusan).
  7. *Tolerancia és függőség:* a túlingerelt oldal receptorai fogynak → ugyanaz az adag gyengébb hatású
     → több kell; a szer nélkül a jel az alapszint **alá** esik (megvonás). A függőség agyi változás, nem
     csak akarat kérdése – és kezelhető. Segítség: hol kérhetsz (egy sor, ellenőrzött elérhetőséggel).
  8. *Stressz:* vészreakció (gyors, hasznos) ↔ tartós stressz (alvás, immunrendszer, tanulás romlik);
     stresszoldás: mozgás, alvás, kapcsolatok (a tanterv „legális stresszoldás” szava).
  9. Összefoglaló.
- **Tippelj előbb!:** az 1. lépés; a 7. lépésben „Mi történik, ha a szer elfogy?” (alapszint / fölötte /
  alatta).
- **Interaktív:** inger-csúszka (küszöb alatt nincs akciós potenciál – „mindent vagy semmit”); a 4.
  lépésben „tanítsd”: párosított ingerek gombja → a kapcsolat vastagodik; a 6–7. lépésben az adag és
  az idő csúszkája → hangerő és receptorszám (zárt képletű modell, „modell” bélyeg).
- **Adatok:**
  - 86 milliárd idegsejt (Azevedo et al. 2009, *J Comp Neurol* 513:532; ellenőrizve 2026-12-04: 86,1 ±
    8,1 milliárd);
  - nyugalmi potenciál kb. −70 mV, csúcs kb. +30 mV (tankönyvi érték; `number`, `mV`);
  - vezetési sebesség velőshüvelyes rostban legfeljebb kb. 100 m/s *(ellenőrizendő; tartomány)*;
  - szinaptikus késés kb. 0,5 ms *(ellenőrizendő)*;
  - segélyvonal(ak): pl. Lelki Elsősegély Telefonszolgálat 116-123, gyermek- és ifjúsági lelkisegély
    116-111 *(ellenőrizendő – a hivatalos oldalról, dátummal; ha nem ellenőrizhető, általános mondat:
    „iskolapszichológus, háziorvos”)*.
- **Modulok:** BioCell (membrán ioncsatornákkal, idegsejt-alak); BioProt (receptor, ingerületátvivő);
  BioPlot (akciós potenciál, hangerő–idő). A kis hálózat a lecke saját kódja (BioNet nem kell).
- **Ne ismételd:** 7–8/13 („Ideg: gyors vezeték”, reflex, reakcióidő, vakfolt) – itt a **szinapszis
  belseje**; kém 9–10 (a drogokat szándékosan kihagyta); fiz 7–8/11 (szem).
- **Buktatók:** **semmilyen szernév** (utcai név, márka) nem kerül a vászonra; a legális szerek (alkohol,
  nikotin) legfeljebb egy-egy példaként, adag nélkül; nincs adagolás, beszerzés, „biztonságos
  használat” útmutató; nincs ijesztgetés („egyszer kipróbálod és meghalsz”) és nincs dicsőítés;
  stigmatizáló nyelv nincs („drogos”) – „szerhasználat”, „függőség”; a mentális egészségről
  bátorító, nem diagnosztizáló hangnem.
- **Lektor:** `"review": ["addiktológia", "mentálhigiéné"]` – addiktológus vagy iskolapszichológus; a
  segélyvonal-sor csak jóváhagyással.

### 14 · `14-szures` – Pozitív lett a szűrés – mekkora az esély, hogy tényleg beteg vagy?

- **Fejléc:** `témakör: 15. Az egészségügyi rendszer, elsősegélynyújtás`
- **Tanulási cél:**
  - „ismeri az orvosi diagnosztika, a szűrővizsgálatok és védőoltások célját, lényegét, értékeli ezek
    szerepét a betegségek megelőzésében és a gyógyulásban”;
  - „megkülönbözteti a házi- és a szakorvosi ellátás funkcióit, ismeri az orvoshoz fordulás módját,
    tisztában van a kórházi ellátás indokaival, jellemzőivel”;
  - fejlesztési feladat: „Egyes orvosi képalkotó eljárások céljának, alkalmazásuk indokoltságának
    megértése (példákon keresztül), szükségességüknek az előnyök és kockázatok mérlegelésén alapuló
    elfogadása” · „A legfontosabb laboratóriumi vizsgálatok céljának, indokoltságának … értékelése”;
  - (1.) „az élő rendszerek vizsgálata során felismeri az analógiákat, korrelációkat, alkalmazza a
    statisztikus és a rendszerszintű gondolkodás műveleteit”.
- **Tévhitek:** a „90 %-os pontosságú” teszt pozitív eredménye 90 % eséllyel betegséget jelent; egy
  „kilógó” laborérték betegséget jelent; a szűrés felesleges, mert „úgyis tévedhet”; minden képalkotó
  vizsgálat sugárzással jár (az UH és az MR nem ionizáló).
- **Kulcsvizuál:** **1000 ember ikonrácsa** (természetes gyakoriságok). Egy 40 × 25-ös rács, egyforma
  semleges ikonokkal. Lépésről lépésre: 10 ikon „beteg” (cinóber keret) → ebből 9 pozitív (kitöltés) → a
  990 egészséges közül 89 is pozitív (kitöltés, kékeszöld keret) → a pozitívak összegyűlnek egy dobozba:
  98, ebből 9 beteg → „9 %”. Mellette egy fa-diagram ugyanazokkal a számokkal (link: mat 9–10/15).
- **Lépésvázlat:**
  1. *Tippelj:* egy betegség 100 emberből 1-nél van meg; a teszt a betegek 90 %-ánál pozitív, az
     egészségesek 91 %-ánál negatív. Pozitív lettél – mekkora az esélye, hogy beteg vagy?
  2. *1000 ember:* a rács – 10 beteg, 9 valódi pozitív; 990 egészséges, 89 álpozitív → 9 / 98 ≈ 9 %.
  3. *Érzékenység és fajlagosság:* két csúszka; mit jelent a teszt két „hibája” (álnegatív, álpozitív).
  4. *A gyakoriság a kulcs:* ugyanaz a teszt tünetes betegeknél (gyakoriság 30 %) → 81 %. Ezért szűrnek
     korcsoportot, kockázati csoportot – és ezért nem szűrnek mindenkit mindenre.
  5. *Második vizsgálat:* a pozitív szűrést megerősítő vizsgálat követi → 9 % → kb. 50 % → … A szűrés
     **nem** diagnózis, hanem szűkítés – és a korán felismert betegség jobban gyógyítható.
  6. *Laborlelet:* a referencia-tartomány az egészségesek 95 %-át fogja át → 20 független vizsgálatnál
     64 % eséllyel legalább egy érték kilóg, egészségesen is. Az orvos az egészet értelmezi.
  7. *Képalkotás:* röntgen, CT (ionizáló), UH, MR (nem ionizáló) – mit lát, mibe kerül sugárban; dózis
     összevetése a természetes háttérrel (link: fiz 9–10/11). Előny és kockázat mérlegelése.
  8. *Hová fordulj?* Háziorvos → szakorvos → kórház; sürgős esetben 112 (mentő 104). Mobilalkalmazások
     és otthoni mérések: segítség, nem diagnózis.
  9. Összefoglaló.
- **Tippelj előbb!:** az 1. lépés csúszkája (0–100 %, a tipp rögzül – a legtöbben 90 % körül tippelnek);
  a 6. lépésben „20 vizsgálatból hány lóg ki egy egészségesnél?”.
- **Interaktív:** gyakoriság-, érzékenység- és fajlagosság-csúszka → élő rács és pozitív prediktív érték;
  „második teszt” gomb; laborlelet-szimuláció (20 érték, „Újra” gomb, seed).
- **Adatok:**
  - a példa számai *(kitalált példa, a Gigerenzer-féle tankönyvi feladat mintájára)*: gyakoriság 1 %,
    érzékenység 90 %, fajlagosság 91 % → 9 valódi és 89 álpozitív 1000-ből, pozitív prediktív érték
    9,2 %; második teszt után 50,3 %; 30 % gyakoriságnál 81,1 % (számolva);
  - referencia-tartomány 95 % → 1 − 0,95²⁰ = 0,64 (számolva);
  - dózisok *(ellenőrizendő, egy forrásból: pl. az Országos Sugárbiztonsági vagy nemzetközi hivatalos
    táblázat)*: mellkasröntgen kb. 0,02–0,1 mSv, hasi CT kb. 8–10 mSv, természetes háttér
    Magyarországon kb. 3 mSv/év; a fiz 9–10/11 értékeivel egyezzen;
  - segélyhívó: 112; mentők: 104.
- **Modulok:** MatRand (seedelt rács, laborszimuláció); BioPlot (PPV–gyakoriság görbe). A rács és a
  fa-diagram a lecke saját kódja (a fa stílusa a mat 9–10/03-éhoz igazodik, de a modult nem kell átvenni).
- **Ne ismételd:** mat 9–10/15 (Monty Hall, fa-diagram, születésnap-paradoxon) – itt **egészségügyi**
  döntés; 7–8/16 (oltás, járvány); fiz 9–10/11 (sugárzás fizikája).
- **Buktatók:** a lecke **nem** beszél le a szűrésről: a 5. lépés kimondja a korai felismerés hasznát; a
  kitalált betegség név nélkül („X betegség”), hogy ne keltsen szorongást egy valódi szűrés iránt; ha a
  gyártó valódi szűrési példát választ, csak forrással és a lektor jóváhagyásával; betegjogok: egy
  kártya, a hivatalos forrásra utalva.
- **Lektor:** `"review": ["egészség"]` – orvos vagy népegészségügyi szakember.

### 15 · `15-bioindikacio` – Mit árulnak el a patak lárvái a vízről?

- **Fejléc:** `témakör: 16. Az élőhelyek jellemzői, alkalmazkodás, az életközösségek biológiai sokfélesége`
- **Tanulási cél:**
  - „érti az ökológiai mutatókkal, bioindikációs vizsgálatokkal megvalósuló környezeti állapotelemzések
    céljait, adott esetben alkalmazza azok módszereit”;
  - „ismeri a levegő-, a víz- és a talajszennyezés forrásait, a szennyező anyagok típusait és példáit,
    konkrét esetek alapján elemzi az életközösségekre gyakorolt hatásukat”;
  - „másokkal együttműködve megtervezi és kivitelezi lakóhelye környezeti állapotának eseti vagy hosszabb
    idejű vizsgálatát, értékeli a kapott eredményeket”;
  - fejlesztési feladat: „A környezeti tűrőképesség általános értelmezése, típusok azonosítása példák
    alapján” · „Az édesvízi és tengeri élőhelyek vízminőségét befolyásoló tényezők elemzése”;
  - tevékenység: „Különféle vízminták fizikai, kémiai és biológiai vizsgálata (nitrát/nitrit-,
    foszfáttartalom, vízkeménység, pH, BISEL)”; fogalmak: „tűrőképesség, … aerob és anaerob környezet,
    vízminőség”.
- **Tévhitek:** az átlátszó víz tiszta; a szerves szennyezés (szennyvíz, trágya) „természetes, tehát
  ártalmatlan”; a szennyezés a kifolyónál a legrosszabb, és ott vége (valójában lefelé mélyül az
  oxigénhiány); egyetlen kémiai mérés mindent megmond (a lárvák heteket „átlagolnak”).
- **Kulcsvizuál:** **a folyó hosszmetszete oxigénvölggyel**. Egy balról jobbra folyó patak, felül egy
  BioPlot-görbe az oldott oxigénről a távolság függvényében. A szennyvízbevezetésnél a görbe lefelé
  völgyet ír (a lebontó baktériumok fogyasztják az oxigént), majd lassan visszatér (öntisztulás). A
  mederben szakaszonként más lárvaközösség – a tűrőképességük szerint: álkérész- és kérészlárva a tiszta
  szakaszon, ászka és pióca a közepesen, árvaszúnyog-lárva és csővájó féreg a völgy alján. A lárvák
  helye a lefuttatott modellből jön (a tűrési görbéjük × helyi oxigén), nem kézzel rajzolt.
- **Lépésvázlat:**
  1. *Tippelj:* két patak, egyformán átlátszó vízzel – melyik szennyezett? Csak a mederben talált
     lárvákat látod.
  2. *Tűrőképesség és jelzőfaj:* tűrési görbe (link: 7–8/05) – szűk tűrésű faj = jó **jelzőfaj**
     (bioindikátor).
  3. *Oxigén a vízben:* oldhatóság a hőmérséklettel csökken (görbe); aerob és anaerob környezet.
  4. *Szerves szennyezés:* a bevezetés után a lebontók elszaporodnak és oxigént fogyasztanak → oxigénvölgy
     lefelé; a levegőből visszaoldódás pótol (Streeter–Phelps-modell, „modell” bélyeg).
  5. *Ki él a völgyben?* A lárvaközösség a görbe mentén – csúszkák: szennyezés mértéke, víz
     hőmérséklete, áramlás.
  6. *Biotikus index:* a talált csoportokból egy egyszerű pontszám (a BISEL elvén, egyszerűsítve) → a
     vízminőség-osztály; a diák „mintát vesz” egy szakaszból, és kiszámolja.
  7. *A levegő jelzői: zuzmók.* Kéndioxidra érzékeny fajok – a városközpont felé fogynak; a
     kén-dioxid-kibocsátás csökkenése után visszatérnek *(forrással)*.
  8. *Csináld meg!* Iskolai vizsgálat: hol, hogyan, biztonságosan (felnőtt kíséret, kesztyű, vissza a
     lárvákat) – kártya; a kémiai mérések (nitrát, foszfát, pH) mellett a biológiai.
  9. Összefoglaló.
- **Tippelj előbb!:** az 1. lépés (két mederkép); a 4. lépésben „Hol a legkevesebb az oxigén: a
  kifolyónál vagy lejjebb?”.
- **Interaktív:** szennyezés-, hőmérséklet- és áramlás-csúszka → élő oxigénvölgy és lárvaeloszlás;
  mintavétel-kattintás → index-számolás.
- **Adatok:**
  - oldott oxigén telítéskor (édesvíz, 1 atm): 0 °C 14,6; 10 °C 11,3; 20 °C 9,1; 25 °C 8,3 mg/l
    (`series`; *ellenőrizendő: USGS-táblázat*);
  - Streeter–Phelps-paraméterek *(kitalált példa)*: lebomlási és visszalevegőzési együttható a
    csúszkákhoz;
  - jelzőcsoportok és tűrésük *(ellenőrizendő: a hazai BISEL-segédlet csoportjai; ha más a besorolás,
    a segédletét követjük)*;
  - zuzmós példa *(ellenőrizendő; ha nincs hazai forrás, általános megfogalmazás)*.
- **Modulok:** BioPop (`ode` saját egyenlettel a Streeter–Phelps-hez – a BioPop `f` paramétere ezt
  engedi; a hossz mentén a távolság = áramlási sebesség × idő); BioPlot (oxigénvölgy, oldhatóság). A
  lárvák és a meder a lecke saját rajza.
- **Ne ismételd:** tt 5–6/12 (tó, algavirágzás); kém 7–8/12 (víztisztítás, eleveniszap); 7–8/05
  (tűrőképesség-görbe a biomokhoz) – itt a tűrőképesség **mérőeszköz**; 7–8/07 (kölcsönhatás-típusok).
- **Buktatók:** az oxigénvölgy modell, nem egy valódi patak mérése – a panel kimondja; a lárvarajzok
  sematikusak, saját rajzok; konkrét hazai szennyezési esetet (pl. tiszai cianidszennyezés, 2000) csak
  forrással, és megkülönböztetve: mérgező szennyezés ≠ szerves terhelés; terepen biztonság (víz, part).
- **Lektor:** nem kell.

### 16 · `16-karpat-medence` – Miért él jégkori és sztyeppi növény is néhány kilométerre egymástól?

- **Fejléc:** `témakör: 17. A Föld és a Kárpát-medence értékei`
- **Tanulási cél:**
  - „ismeri a Kárpát-medence élővilágának sajátosságait, megőrzendő értékeit, ezeket összekapcsolja a
    hazai nemzeti parkok tevékenységével”;
  - „érvel a Föld mint élő bolygó egyedisége mellett, tényekre alapozottan és kritikusan értékeli a
    természeti okokból és az emberi hatásokra bekövetkező változásokat”;
  - fejlesztési feladat: „A Kárpát-medence és az eurázsiai, afrikai élővilág közötti kapcsolat
    megértése (növények elterjedése, madárvándorlások)” · „A Kárpát-medence jellegzetes életközösségeinek
    megismerése, egy-egy endemikus, illetve reliktum faj bemutatása, jelentőségük értékelése”;
  - (16.) „Az életközösségek hosszabb távú, nem ciklikus időbeli változásának vizsgálata, a szukcesszió
    folyamatának értelmezése”;
  - fogalmak: „ártéri erdő, löszgyep, homoki gyep, endemikus fajok, reliktum fajok, szikesek,
    sziklagyepek, nádasok, láprét, hegyi kaszálórét, nemzeti parkok”.
- **Tévhitek:** a hazai élővilág „mindig ilyen volt”; a jégkorszakban itt semmi sem élt; a védett terület
  akkor jó, ha „magára hagyjuk” (a kaszálórét, a szikes legelő kezelés nélkül beerdősül vagy
  becserjésedik); az endemikus = ritka (nem minden ritka faj endemikus, és fordítva).
- **Kulcsvizuál:** **hullámzó elterjedési térkép**. A Kárpát-medence TortMap-térképe (`map-karpat.js`);
  alul egy DeepTime/TortTimeline-szalag az utolsó 30 ezer évről. Az időcsúszkával a hideg- és
  melegkedvelő flóra elterjedése (sematikus foltok, „vázlat” bélyeg) előrenyomul és visszahúzódik; a
  hidegkedvelő foltok a melegedéskor a hegyekbe és a hideg lápokba **szorulnak** (reliktumok), a
  sztyeppi elemek keletről beáramlanak. A végén a mai élőhely-mozaik.
- **Lépésvázlat:**
  1. *Tippelj:* egy hideg lápon egy húsevő növény, néhány tíz kilométerre egy homoki gyepen sztyeppi
     fűfélék – hogyan lehet ez?
  2. *Találkozási pont:* a medence négy irányból kap hatást (kontinentális sztyepp, szubmediterrán,
     atlanti-közép-európai, kárpáti-hegyvidéki) – nyilak a térképen.
  3. *Jégkorszak:* az utolsó eljegesedés csúcsa kb. 20 ezer éve; a hidegkedvelő flóra lejjebb és
     délebbre húzódott; a melegedéskor a kedvező foltokban maradt – **jégkori reliktum**.
  4. *Bennszülött (endemikus) fajok:* elszigetelt élőhelyen, hosszú idő alatt – pl. tornai vértő
     (Tornai-karszt), rákosi vipera (alfaj) – egy-egy kártya, saját rajzzal.
  5. *Élőhely-mozaik:* sematikus tájmetszet Alföldtől a hegyekig – ártéri erdő, löszgyep, homoki gyep,
     szikes, nádas, láprét, sziklagyep, hegyi kaszálórét; kattintásra egy-egy jellemző faj és veszély.
  6. *Ha magára hagyjuk: szukcesszió.* Egy elhagyott kaszálórét évtizedek alatt cserjés, majd erdő
     (időcsúszka) – ezért a természetvédelem gyakran **kezel** (kaszál, legeltet).
  7. *Veszélyek:* beszántás, lecsapolás, beerdősítés, inváziós fajok (link: 17), cserjésedés.
  8. *Fajmegőrzés:* egy program végigkövetve (pl. a rákosi vipera tenyésztése és visszatelepítése) – és a
     nemzeti parkok szerepe (egy mondat, hivatkozás a 7–8/08-ra).
  9. Összefoglaló.
- **Tippelj előbb!:** az 1. lépés; a 6. lépésben „Mi lesz a rétből 50 év alatt kaszálás nélkül?”.
- **Interaktív:** időcsúszka (30 ezer év → ma) a térképen; tájmetszet-kattintás; szukcesszió-időcsúszka
  (`L.st`-ből és a csúszkából zárt képlettel).
- **Adatok:**
  - utolsó eljegesedési maximum kb. 26–19 ezer éve (`range`; *ellenőrizendő, egy forrásból*);
  - példafajok és élőhelyük *(mind ellenőrizendő: a fajok hazai státusza és lelőhelye, pl. tornai vértő
    – Magyarországon endemikus a Tornai-karszton; rákosi vipera – Kárpát-medencei endemikus alfaj;
    kereklevelű harmatfű és lápi póc – reliktumként említett fajok; a gyártó a forrás – pl. a nemzeti
    park vagy a Természetvédelmi Információs Rendszer – szövegét követi)*;
  - nemzeti parkok száma 10 (a 7–8/08-cal azonos);
  - szukcessziós időskála (évtizedek) *(ellenőrizendő; „vázlat”)*.
- **Modulok:** TortMap v1.1 + `shared/tort/proj.js` + `shared/tort/map-karpat.js`; TortTimeline + DeepTime
  (az időszalag); BioPlot (szukcesszió-diagram). A flóra-foltok és a tájmetszet a lecke saját kódja.
- **Ne ismételd:** 7–8/08 („Tíz nemzeti park” térkép, élőhelyfoltok, folyosók, zöldhidak); 7–8/05
  (biomok); föld 9–10/13 (Magyarország földrajza), föld 9–10/07 (földtörténeti idő – Pannon-tó);
  tt 5–6/11 („Kaszálás nélkül: bokor, aztán erdő”) – itt a szukcesszió **időskálával és
  kezeléssel**, egy `> megjegyzés:` utal rá.
- **Buktatók:** a fajok nevei a hazai hivatalos magyar névvel, a tudományos név egy megjegyzésben; az
  elterjedési foltok sematikusak, nem valódi rekonstrukciók – „vázlat”; Natural Earth közkincs térkép
  nevezéssel; határon túli tájak: a földrajz 9–10. „Határok, nevek” elve szerint (mai országhatár
  halványan, a táj neve elsődleges).
- **Lektor:** nem kell.

### 17 · `17-klima-elovilag` – Ha korábban jön a tavasz, miért éhezhetnek a cinegefiókák?

- **Fejléc:** `témakör: 18. Ember és bioszféra – fenntarthatóság`
- **Tanulási cél:**
  - „a kutatások adatai és előrejelzései alapján értelmezi a globális éghajlatváltozás élővilágra
    gyakorolt helyi és bioszféra szintű következményeit”;
  - „érti és elfogadja, hogy a jövőbeli folyamatokat a jelen cselekvései alakítják, tudja, hogy a
    folyamatok tervezése, előrejelzése számítógépes modellek alapján lehetséges”;
  - „példák alapján elemzi … az emberi tevékenységnek az élőhelyek változásához vezető hatását, ennek
    alapján magyarázza egyes fajok veszélyeztetettségét”;
  - fejlesztési feladat: „A Föld globális szintű környezeti folyamatai, pl. az éghajlatváltozás
    vizsgálatára szolgáló módszerek („big data”, számítógépes modellezés) megismerése, az előrejelzések
    megbízhatóságának értékelése”; tevékenység: „az éghajlatváltozást modellező szimulációk
    (játékprogramok) kipróbálása”; fogalmak: „klímamodellek, … invazív faj, … „big data””.
- **Tévhitek:** a melegedés a fajoknak csak „kellemesebb”; minden faj egyszerűen „elköltözik”; egy fok nem
  számít; a modell „csak jóslás”, ezért nem hihető; minden idegen faj invazív.
- **Kulcsvizuál:** **két csúcs, amely elcsúszik**. Egy tavaszi időtengely (március–június) két
  harang-görbével: a hernyók tömegének csúcsa (a fák rügyfakadásához kötve, a hőmérséklet
  hajtja) és a fiókák táplálékigényének csúcsa (a tojásrakás időzítése nagyrészt a nappalhosszhoz
  kötött). A felmelegedés-csúszka a hernyócsúcsot jobban előrébb tolja, mint a fiókacsúcsot → a két
  görbe alatti átfedés (élő szám) csökken. Később ugyanez a gondolat térben: fajsávok egy hegyoldalon és
  egy szélességi tengelyen, amelyek évtizedenként feljebb és északabbra kúsznak.
- **Lépésvázlat:**
  1. *Tippelj:* melyik mozdul gyorsabban a melegedéssel: a hernyók csúcsa vagy a cinegék tojásrakása?
  2. *Időzítés (fenológia):* a biológiai óra jelei – nappalhossz (állandó) és hőmérséklet (változik).
  3. *Elcsúszás:* a két csúcs modellje (Visser et al. 1998 – holland széncinegék, „Honnan tudjuk?”);
     az átfedés csökken → kevesebb fióka. „Modell” bélyeg.
  4. *Elmozdulás térben:* a fajok elterjedése évtizedenként átlagosan kb. 17 km-rel a sark felé és 11
     m-rel feljebb húzódik – a hegycsúcson „elfogy a hegy”.
  5. *Ki marad le?* Lassan terjedő fajok, feldarabolt élőhelyek (link: 7–8/08 folyosók).
  6. *Invazív fajok:* behurcolt, gyorsan terjedő fajok kiszorítják a hazaiakat; a melegedés egyeseknek
     kedvez – hazai példák (selyemkóró, aranyvessző, parlagfű) és egy vitatott eset (akác: gazdasági
     érték és inváziós terjedés – „vitatott” bélyeg).
  7. *Honnan tudjuk a jövőt? Modellek.* Sok modell, sok forgatókönyv → előrejelzési sáv (ensemble,
     BioPop `ensemble` vagy saját seedelt futások); minél nagyobb a melegedés, annál több faj kerül nagy
     veszélybe (IPCC-tartományok); „big data”: önkéntes megfigyelések (madárgyűrűzés, rügyfakadás-
     adatok).
  8. *Mit tehetünk?* Kibocsátás-csökkentés, élőhely-hálózatok, védett területek (nemzetközi vállalások),
     inváziós fajok elleni védekezés; egyéni és közösségi szint – állásfoglalás helyett lehetőségek.
  9. Összefoglaló.
- **Tippelj előbb!:** az 1. lépés; a 4. lépésben „Mennyit húzódnak a fajok évtizedenként?” (1 / 17 / 170
  km).
- **Interaktív:** felmelegedés-csúszka (0–4 °C) → az átfedés élő értéke és a fiókaszám-oszlop; a 4.
  lépésben évtized-csúszka a hegyoldalon; a 7. lépésben forgatókönyv-kapcsoló → előrejelzési sáv.
- **Adatok:**
  - Chen et al. 2011, *Science* 333:1024 (ellenőrizve 2026-12-04): medián 16,9 km/évtized a sark felé,
    11,0 m/évtized felfelé;
  - Visser et al. 1998, *Proc R Soc B* *(ellenőrizendő: a pontos csúszás napokban; ha nincs, a modell
    paraméterei „kitalált példa”)*;
  - IPCC AR6 WGII SPM (2022): a vizsgált fajok kb. 3–14 %-a nagyon nagy kihalási kockázatú 1,5 °C-os,
    3–29 %-a 3 °C-os melegedésnél *(ellenőrizendő – szó szerint a SPM B.4.1-ből)*;
  - hazai inváziós példák és státuszuk *(ellenőrizendő: az uniós inváziós lista és a hazai
    jogszabály)*;
  - Kunming–Montreali Globális Biodiverzitás Keretrendszer (2022): 2030-ig a szárazföld és a tenger 30
    %-a védett *(ellenőrizendő)*.
- **Modulok:** BioPop (`ensemble` a sávhoz; seed); BioPlot (két harang, átfedés, sávos előrejelzés).
  Opcionális: TortGlobe + `map-vilag.js` (a 4. lépés földgömbje) – sematikus tengellyel is jó.
- **Ne ismételd:** fiz 7–8/14 (üvegházhatás mechanizmusa, mérések, tengerszint); föld 9–10/15
  (ökológiai lábnyom); 7–8/05 („Hegyre fel = sark felé” – a **térbeli** övezetesség; itt az **időbeli**
  eltolódás); kém 9–10/16 (ózonlyuk – a nemzetközi összefogás másik példája, egy mondat).
- **Buktatók:** az 5. fejezet 6. pontja (előrejelzés-bélyeg, IPCC-konszenzus, nincs riogatás és nincs
  bagatellizálás); a modell-sáv nem egy valódi faj előrejelzése – „modell”; az „akác” vitás pont kiegyensúlyozottan; nincs politikai
  állásfoglalás, pártnév, ország „rossz” színnel.
- **Lektor:** nem kell.

---

## 4. Építőkockák és gyártási sorrend

A modulszabályok a szerződés 16. fejezete szerint: egy modul **pontosan egy gazdaleckében** születik,
MODUL-blokkban, API-leírással; minden más lecke **bájtra azonosan** másolja a gazdától (`diff` a két blokk
között). A leckeügynök a `shared/` és a `tools/` alá nem ír.

### 4.1 Átvett modulok (változtatás nélkül)

A blokkok azonosságát 2026-12-04-én ellenőriztük: a `/* ── MODUL: … ── */` sortól a `/* ── MODUL VÉGE … ── */`
sorig vett blokk md5-ének első 8 jegye, minden meglévő példányban.

| Modul | Forrás (másolás innen) | md5 (blokk) | példány | Leckék |
|---|---|---|---|---|
| `BioPlot` (grafikon) | `leckek/biologia-7-8/07-populacio.html` | `c38b534d` | 35, mind azonos | 01, 02, 04, 06–17 |
| `BioPop` (populáció-szimuláció: ODE, ágensek, rács, ensemble, `rng`) | `leckek/biologia-7-8/07-populacio.html` | `c0863f9f` | 5 | 09, 15, 17 |
| `BioZoom` (lépték-zoom) | `leckek/biologia-7-8/01-sejt.html` | `61e7a2dc` | 9 | 03, 05 |
| `BioBody` (testrajz) | `leckek/biologia-7-8/11-verkor.html` | `39759548` | 7 | 10, 12 |
| `BioFlow` v1.1 (áramlás csőhálózatban) | `leckek/biologia-7-8/11-verkor.html` | `b496587d` | 7 | 06, 10 |
| `BioGene` (öröklődés-sorsoló) | `leckek/biologia-7-8/14-oroklodes.html` | `7c6d79cd` | 1 | 04, 07, 08, 09 |
| `MatRand` (véletlen kísérlet) | `leckek/biologia-7-8/14-oroklodes.html` (azonos a `matematika-5-6/18-valoszinuseg` blokkjával) | `ebec029c` | 5 | 08, 12, 14 |
| `BioNet` v1.1 (hálózat) | `leckek/biologia-7-8/06-taplalekhalozat.html` | `1a38dac4` | 7 | 02, 09 (a BioTree előfeltétele) |
| `BioTree` (törzsfa) | `leckek/biologia-7-8/04-torzsfa.html` | `161826ff` | 1 | 02, 09 |
| `TortTimeline` + `DeepTime` | `leckek/biologia-7-8/02-mely-ido.html` | `9c5cebae` + `28c16ad5` | 58 + 4 | 16 |
| `TortMap` v1.1 (+ `shared/tort/proj.js`, `shared/tort/map-karpat.js`) | `leckek/foldrajz-9-10/13-magyarorszag.html` | `05bd08a1` | 51 | 16 |
| `TortGlobe` v1.1 (+ `proj.js`, `map-vilag.js`) – opcionális | `leckek/foldrajz-9-10/15-okologiai-labnyom.html` | `35472d60` | 16 | (09), (17) |
| `MatText` (`{chem: true}` a vásznon írt képlethez) | `shared/matek/mtext.js` (`<script src>` a `lesson.js` után) | – | – | 06 (és ahol a vászon képletet ír) |

**Nem veszünk át:**

- **`BioArm`:** nincs mozgás-lecke.
- **`Kem…` modulok:**
  - a képletek a buildből és a MatTextből jönnek;
  - a `KemMol`-nak három előfeltétele van (`KEM_ELEMEK`, `KemTx`, `KemAtom`), ami egy biológialeckében
    aránytalan teher.
  - **Döntés:** ha egy leckének mégis 3D-molekula kell (pl. a 06 vízmolekulája), sematikus golyós rajzot
    használ.
- **`TtTipp`:** több eltérő változat létezik.
- **`TortCards`:** a `2c411077`-es blokk több változatban él.
- **`FoldChart`:** grafikon a BioPlot.

**Ismert modulhiány:** a **BioPlot** log-tengelyének monó feliratában nincs ⁻ glif (kémia 9–10, METRIKAK). A
10⁻ⁿ osztásokat a lecke maga rajzolja (01: sebesség-arány; a 03 hossz-csúszkája saját kód, nem BioPlot). A blokk nem javítható
leckében; a koordinátor karbantartási körben javítja.

**Függőségi sorrend** a `<script>`-ekben (a meglévő leckék rendje szerint):

1. `NN-slug.content.js`;
2. `lesson.js`;
3. (`shared/matek/mtext.js`);
4. (`shared/tort/proj.js` → `map-karpat.js` / `map-vilag.js`);
5. a lecke saját `<script>`-je, benne a blokkok ebben a sorrendben:
   - `TortTimeline` → `DeepTime` → `TortMap` → `TortGlobe`;
   - `BioNet` → `BioTree`;
   - `BioPlot` → `BioPop` → `MatRand` → `BioGene`;
   - `BioZoom` → `BioBody` → `BioFlow`;
   - **`BioProt` → `BioCell` → `BioDNS`**;
   - a lecke kódja.

### 4.2 Új modulok (3, mindegyik egy gazdaleckével)

Közös szabály mindhárom modulra:

- Csak a Lesson motorra épül (`L.ctx`, `L.tx`, `L.measure`, `L.fonts`, `L.pointer`, `Lesson.U`).
- Minden szöveg `L.tx`-szel megy, `{s, k}` párként (QA, review mód).
- Minden rajz zárt képletű:
  - paraméter `p ∈ [0; 1]` vagy `t` (s);
  - véletlen csak seedből (`Lesson.U.rng(seed)`).
- Minden rajzoló `save`/`restore`-ral dolgozik; `o.a` a hívó `globalAlpha`-jával szorzódik.
- Minden mérethez `o.um`: px/µm vagy px/nm, hogy a lépték a `### Adatok` számaiból jöjjön.
- Színek:
  - a papírpaletta és a 14. fejezet szervrendszer-színkódja;
  - DNS-bázisoknál színtévesztő-barát négyes, és **mindig betűvel is**.

#### `BioProt` – fehérje · gazda: **01-enzim**

Aminosavlánc, feltekeredés a négy szerkezeti szinten, kötőhelyek alak-kóddal (komplementer illeszkedés),
dokkolás, denaturáció. Felhasználók: 03 (a lánc a riboszómán), 07 (hemoglobin, ragacsos folt, polimer),
11 (antitest, B-sejt-receptor), 13 (receptor, ingerületátvivő).

```
BioProt.AA[kód3] = {c1: 'V', cls: 'hidrofob' | 'polaris' | 'pozitiv' | 'negativ' | 'kulonleges', hu: 'valin'}
                                     // a 20 aminosav; BioProt.aa1('Val') → 'V', BioProt.aa3('V') → 'Val'
BioProt.COL[cls]                     // osztályszínek (a jelmagyarázat felirata a lecke .md-jéből jön)
BioProt.chain(seq, o) → ch           // seq: ['Met', 'Val', …] vagy 'MVHLTPEEK' (1 betűs) vagy szám (n semleges gyöngy);
                                     //   o.seed (a gombolyag alakja), o.helix: [[i0, i1]…], o.sheet: [[i0, i1]…]
                                     //   (másodlagos szakaszok; alap: seedből), o.sub (alegységek száma, 1–4)
BioProt.fold(ch, p) → pts            // p 0..1 folytonos: 0 egyenes lánc · 1/3 hélix/redő szakaszok · 2/3 gombolyag ·
                                     //   1 negyedleges (alegységek összeállnak); determinisztikus (seed)
BioProt.draw(L, ch, pts, x, y, o)    // o.mode 'gyongy' (golyós lánc) | 'szalag' (hélix-szalag, redő-nyíl) | 'felszin'
                                     //   (kontúros „blob”, a zsebbel); o.morph {to, p} két mód közt; o.r (gyöngysugár);
                                     //   o.hl: [indexek] vagy osztálynév → cinóber gyűrű; o.labels: {i: {s, k}}; o.a
BioProt.shape(kind, o) → sh          // kész alakok: 'enzim' (zsebbel) | 'receptor' (membránba ágyazva, o.side) |
                                     //   'antitest' (Y, két kötőhely) | 'bcr' (membránhoz kötött antitest) |
                                     //   'csatorna' (o.open 0..1) | 'pumpa' | 'hemoglobin' (4 alegység, o.sticky: folt) ;
                                     //   o.site: alak-kód (egész 0..63 – hat „bit”: dudor/mélyedés a zseb hat pontján),
                                     //   o.w, o.seed
BioProt.ligand(code, o) → lg         // a kód komplementer párja: szubsztrát, hírvivő, antigén-részlet (o.kind)
BioProt.fit(siteCode, ligCode) → 0..1   // illeszkedés (a hat pont egyezése, súlyozva); 1 = tökéletes
BioProt.drawShape(L, sh, x, y, o)    // o.rot, o.s (méret), o.a, o.hl, o.k (felirat-kulcs), o.induced (0..1: a zseb rázár)
BioProt.dock(L, sh, lg, p, o)        // p 0..1: közeledés (0–0,5) → illeszkedés (0,5–0,7, indukált illeszkedés) →
                                     //   enzimnél átalakulás és termék-szétválás (0,7–1; o.products: [lg, lg]);
                                     //   receptor/antitestnél kötve marad; ha fit < o.min: lepattan
BioProt.denature(sh, d) → sh         // d 0..1: a gombolyag kitekeredik, a zseb eltűnik (fit → 0); a rajz a fold(1 − d) képe
BioProt.polymer(L, shs, p, o)        // azonos alakok láncba állása (07: HbS; o.axis szög); p a lánc hossza
```

QA a gazdában (`L.checks()`):

- a `fit` szimmetrikus, és a komplementer kódra 1;
- a `fold(0)` lánc hossza = n · gyöngyköz;
- a `denature(sh, 1)` mellett a `fit` 0;
- a 20 aminosav 1 és 3 betűs kódja oda-vissza azonos.

#### `BioCell` – sejt és sejtalkotók · gazda: **02-elet-eredete**

Sematikus sejtek (prokarióta, állati, növényi), sejtalkotók önállóan és keresztmetszetben, membránszakasz
csatornával/pumpával/receptorral, differenciált sejttípusok, osztódás és bekebelezés. Felhasználók: 03
(sejtmag, riboszóma, vírus a sejten), 04 (ciklus, osztódás, apoptózis), 05 (sejttípusok, morf), 06
(színtest, mitokondrium), 07 (vörösvérsejt → sarló), 11 (B-sejt, falósejt, hízósejt), 13 (idegsejt, membrán ioncsatornákkal).

```
BioCell.cell(kind, o) → c            // kind: 'prokarióta' | 'állati' | 'növényi'; o: {x, y, w, h | r, um (px/µm), seed,
                                     //   parts: ['mag', 'mitokondrium', 'riboszóma', 'ER', 'golgi', 'színtest', 'vakuólum',
                                     //   'sejtfal', 'ostor', 'DNS-gyűrű', …] (alap: a típus tipikus készlete)}
                                     //   → c.parts: [{kind, x, y, w, h, rot}] (seedből, átfedés nélkül)
BioCell.draw(L, c, o)                // o.a, o.hl: [part-nevek] (cinóber keret, a többi halvány), o.dim (0..1),
                                     //   o.labels: {part: {s, k}} – felirat vezetővonallal, a sejten kívül, ütközésmentesen
                                     //   (L.measure-rel mért doboz); o.cut (keresztmetszet-nézet)
BioCell.anchor(c, part, i) → [x, y]  // felirat-, nyíl- és BioFlow-horgony (i. példány)
BioCell.organelle(L, kind, x, y, s, o)   // önálló, nagyított sejtalkotó: 'mitokondrium' (kettős membrán, kriszták,
                                     //   DNS-gyűrű, riboszómák) · 'színtest' (gránumok, tilakoid, sztróma, DNS-gyűrű) ·
                                     //   'mag' (maghártya pórusokkal, kromatin, sejtmagvacska) · 'riboszóma' · 'ER' · 'golgi';
                                     //   o.parts: {kriszta: {s, k}, …} feliratok; o.hl; o.a
BioCell.membrane(L, x0, y0, x1, y1, o)   // kettős lipidréteg szakasza (fejek + farkak); o.items: [{at: 0..1, kind:
                                     //   'csatorna' | 'pumpa' | 'receptor' | 'hólyag', open: 0..1, k}]; o.curve (ív);
                                     //   o.ions: [{kind: 'Na⁺', side: 'kint' | 'bent', n}] (seedelt pöttyök, ≥ 22 px felirat)
BioCell.typed(kind, x, y, s, o)      // differenciált sejt sziluettje: 'idegsejt' (nyúlványok, o.axon hossz) | 'izomsejt' |
                                     //   'vörösvérsejt' (korong; o.sickle 0..1 – 07) | 'hámsejt' | 'zsírsejt' | 'őssejt' |
                                     //   'B-sejt' | 'falósejt' | 'hízósejt' | 'petesejt' | 'hímivarsejt'; o.a, o.hl, o.k
BioCell.morph(L, kindA, kindB, p, x, y, s, o)   // folytonos átmenet két typed alak között (05: őssejt → differenciált)
BioCell.divide(L, c, p, o)           // osztódás: prokarióta kettéosztódás · állati befűződés · növényi sejtlemez;
                                     //   o.chromo: fn(L, x, y, p) a kromoszómák rajzához (pl. BioGene.chromo) – nem hívja
                                     //   közvetlenül a BioGene-t, így a BioGene nem függősége
BioCell.engulf(L, host, guest, p, o) // bekebelezés: a gazdamembrán körbenő, a vendég körül kettős membrán marad (02)
BioCell.apoptosis(L, c, p, o)        // rendezett feldarabolódás (04): zsugorodás → hólyagok → eltűnés, vér és sérülés nélkül
BioCell.virus(L, x, y, s, o)         // sematikus vírus (burok, tüskék, nukleinsav); o.attach: sejt-horgony (03)
```

QA a gazdában:

- a sejtalkotók nem lógnak ki a sejtből, és nem fedik egymást (`L.checks()`);
- a méretarány (`o.um`) a `### Adatok` µm-értékeiből jön;
- a feliratok a vizuális területen (x ≤ 1360) maradnak.

#### `BioDNS` – nukleinsav és genetikai kód · gazda: **03-dns-feherje**

Szekvencia-műveletek (komplementer, átírás, kodonokra bontás, fordítás a standard kóddal, mutáció,
összevetés) és rajzolók (létra/hélix, csomagolási szintek, replikációs villa, átírási buborék, riboszóma,
metilációs jelek). Felhasználók: 05 (génkapcsolók, metiláció), 07 (mutációszerkesztő), 09 (összevetés a
törzsfához). A 02 **nem** használja (a gyártási sorrendben előbb van), a saját rövid összevetését kódolja.

```
BioDNS.CODE['AUG'] = 'Met'           // a standard genetikai kód, 64 kodon, 'Stop' a három stopkodonra (RNS-betűkkel)
BioDNS.valid(s, abc) → null | 'hibaüzenet'   // abc: 'dns' | 'rns' | 'aa3' | 'aa1'; szóköz és kötőjel megengedett
BioDNS.clean(s) → 'ATGGTG…'          // szóköz, kötőjel, 5′/3′ jelek nélkül
BioDNS.comp(s) → komplementer szál (ugyanazzal az abc-vel); BioDNS.rna(s) → T → U; BioDNS.dna(s) → U → T
BioDNS.codons(s, frame = 0) → ['AUG', …]     // RNS- és DNS-betűkkel is (a DNS-t U-ra írja)
BioDNS.translate(s, o) → ['Met', 'Val', …]   // o.stop (true: megáll az első stopnál), o.frame
BioDNS.mutate(s, m) → s'             // m: {type: 'csere' | 'beékelődés' | 'kiesés', at (0-tól), b}
BioDNS.kind(s0, s1) → 'néma' | 'aminosavcsere' | 'stop' | 'kereteltolódás' | 'azonos'
BioDNS.diff(a, b) → [i…]             // eltérő pozíciók (azonos hosszú sorokra); BioDNS.dist(a, b) → db
BioDNS.COL = {A, T, G, C, U}         // színtévesztő-barát négyes; a betű mindig ki van írva

BioDNS.ladder(L, s, x, y, o)         // létra (síkban) ↔ hélix: o.helix 0..1 (morff), o.bp (bázispár-köz px), o.open:
                                     //   [i0, i1] (szétnyílt szakasz), o.letters (true), o.strands: 1 | 2, o.dir ('5→3' jelölés
                                     //   a szálvégeken), o.hl: [i…], o.newStrand (0..1: az új szál halványabb színe), o.a
BioDNS.pack(L, level, x, y, o)       // csomagolás folytonos szintekkel: 0 kettős hélix · 1 nukleoszóma-gyöngysor ·
                                     //   2 kromatinszál · 3 hurkok · 4 kromoszóma (két kromatida); level tört is lehet;
                                     //   o.um (px/nm a 0. szinten), o.active: [[f0, f1]] (lazább, aktív szakaszok)
BioDNS.replicate(L, s, p, x, y, o)   // villa: p 0..1; két új szál a régiek mentén (félkonzervatív színezéssel);
                                     //   o.leading (a vezető és a követő szál jelölése, ha kell)
BioDNS.transcribe(L, s, p, x, y, o)  // buborék halad a mintaszálon (3′→5′), mRNS lefut (5′→3′); o.gene: [i0, i1]
BioDNS.ribosome(L, mrna, p, x, y, o) // riboszóma kodononként halad; tRNS érkezik és távozik; a lánc nő
                                     //   (o.chain: fn(L, aa[], x, y) – pl. BioProt.chain + draw; ha nincs: golyók)
BioDNS.marks(L, genes, x, y, o)      // génkapcsoló-tábla: genes [{name: {s, k}, on: 0..1, met: 0..1}] – ég/alszik
                                     //   jel és metilációs „zászlók” (05)
BioDNS.align(L, rows, x, y, o)       // összevetés: rows [{name: {s, k}, seq}], oszloponként az eltérés kiemelve,
                                     //   a sor végén a különbségszám (09)
BioDNS.wheel(L, x, y, r, o)          // kódnap (a 03 interaktív eleme): belül az első, kívül a harmadik betű;
                                     //   o.hl: kodon → kiemelt út; o.k (felirat-kulcsok az aminosav-nevekhez)
```

QA a gazdában (`L.checks()`):

- a `translate` a teljes kódtáblán oda-vissza ellenőrizve (64 kodon, 3 stop, 20 aminosav – mindegyik
  legalább egyszer);
- a HBB-szakasz fordítása egyezik a `### Adatok` aminosavsorával;
- a `comp(comp(s))` = s;
- a `mutate` + `kind` négy próbaesete (néma, csere, stop, keret).

### 4.3 Bővítések

**Nincs.** **Döntés:**

- a BioGene egy génhelyet kezel; a 08 kéttényezős táblája és családfája a lecke saját kódja (a
  `BioGene.allele`, `chromo`, `punnett` `body`-visszahívását használja);
- a BioPop `ode` saját `f`-et is fogad (15: Streeter–Phelps);
- a BioPlot log-feliratának hibája karbantartási ügy (4.1), nem bővítés.

Ha egy gyártó mégis bővítést javasol, a jelentésében írja le; a koordinátor dönt (16. fejezet).

### 4.4 Gyártási sorrend – párokban (legfeljebb 2 párhuzamos lecke)

Minden kör két lecke, két ügynök, leckénként egy commit. Egy körben a két lecke **nem függhet** egymás
moduljától; egy lecke csak olyan új modult vesz át, amelynek a gazdája egy korábbi körben már
commitolva van.

| Kör | Lecke A | Lecke B | Új modul | Átvesz (korábbi körből) |
|---|---|---|---|---|
| 1 | **01-enzim** (3) | **02-elet-eredete** (3) | BioProt (01) · BioCell (02) | – (csak 7–8-as modulok) |
| 2 | **03-dns-feherje** (3) | 06-fotoszintezis-legzes (2) | BioDNS (03) | BioProt, BioCell · BioCell |
| 3 | 07-egy-betu (3) | 04-sejtciklus-rak (2) | – | BioDNS, BioProt, BioCell · BioCell |
| 4 | 05-ossejt-szovetek (2) | 11-immun (2) | – | BioCell, BioDNS · BioProt, BioCell |
| 5 | 08-ket-gen (2) | 13-szinapszis (3) | – | – · BioCell, BioProt |
| 6 | 09-populaciogenetika (3) | 10-erek (2) | – | BioDNS (`align`) · – |
| 7 | 12-ciklus (2) | 14-szures (2) | – | – · – |
| 8 | 15-bioindikacio (2) | 16-karpat-medence (2) | – | – · – |
| 9 | 17-klima-elovilag (2) | – | – | – |

Indoklás:

- **1. kör:** a két leggyakrabban átvett új modul gazdája, egymástól függetlenül.
  - BioCell: 7 felhasználó.
  - BioProt: 4 felhasználó, és a BioDNS riboszómája ráépül.
- **2. kör:** a BioDNS-nek kell a BioProt lánca és a BioCell sejtmagja. A 06 a BioCell első „másik kéz
  alatti” próbája.
- **3. kör:** a 07 a BioDNS legnehezebb felhasználója; azonnal a 03 után jön, amíg a modul API-ja friss.
- **4–5. kör:** a modulok további felhasználói.
- **6–9. kör:** modulfüggetlen (csak 7–8-as modulokat használó) leckék. Ezek bármikor előrehozhatók, ha
  egy gazda elakad.
- **Döntés:** a 12 (törölhető) és a 14 (két lektoros lecke) későre kerül, hogy a lektori igény addigra
  tisztázódjon.

**A koordinátor teendője körönként:**

1. A gazdalecke commitja után a modulblokk API-jának átnézése és rögzítése. A következő kör ügynökei a
   gazdából másolnak, a koordinátor md5-öt ad nekik.
2. `diff` a felhasználó leckék modulblokkjai és a gazda között.
3. A jelentésekben szereplő tervhibák (számok, források) gyűjtése a `METRIKAK.md`-be.
4. A lektort kérő leckék listájának frissítése.

Ha egy gazdalecke elakad, a ráépülő pár a következő körre csúszik. A helyére egy modulfüggetlen lecke
lép előre (08, 10, 12, 14, 15, 16, 17).

---

## 5. Szerkesztői elvek – eltérések és kiegészítések

Alap: a `pilot/biologia-7-8/terv.md` 7. fejezete (a szerződés 14. fejezete):

- emberi test;
- szervrendszer-színkód;
- szaporodás;
- egészség;
- elsősegély;
- evolúció;
- emberi sokféleség;
- állatok;
- szimulációk;
- mértékek;
- képek.

Ezek **változatlanul kötelezők**. Ami a 9–10.-ben **más vagy új**:

1. **Hangnem és szint.** Tegező, gimnazistáknak; egy lépés egy gondolat (≤ 55 szó, cél 40–50).
   - A szakszó első előfordulásakor félkövér, egy mondattal megmagyarázva.
   - A tanterv fogalomlistájának szavai a tanterv alakjában szerepelnek, pl.:
     - „ősbaktérium”;
     - „génáramlás”;
     - „sodródás”;
     - „szukcesszió”.
   - Minden leckében:
     - van **„Honnan tudjuk?”** lépés vagy kártya (kísérlet, adat, év);
     - van **tévhit-lépés**;
     - van legalább egy **élő számolás**.
2. **Jelölés és képlet** (**Döntés**):
   - A kémiai képlet a panelen és a feliratban a build `"chem": true` kapcsolójával alakul (CO2 → CO₂,
     C6H12O6 → C₆H₁₂O₆). A vásznon írt képlet: `MatText {chem: true}`.
   - Az egyenlet `equation` adat (atommérleg-ellenőrzéssel).
   - A `"chem"` kapcsoló csak ott kell, ahol képlet van (01, 02, 06, 07, 13, 15). A többi leckében
     elhagyható. Ilyenkor a CO2 betű szerint marad, ezért ott Unicode-dal kell írni (CO₂).
   - Biológiai rövidítések, amelyek a `"chem"` mellett is változatlanok maradnak (próba 2026-12-04):
     - p53, BRCA1, TP53;
     - ATP, ADP, NADH, NADPH;
     - DNS, mRNS;
     - HbS, Cas9, CFTR;
     - G1, G2, CD4, IgE, B12, T4;
     - FSH, LH, HCG.
   - **Kivétel:** a `H1N1` H₁N₁-gyé alakul, ezért `\H1N1` alakban írandó (6. fejezet, B2).
   - Az `FADH2` nem alakul; ha kell, Unicode-dal: FADH₂.
   - A sejtciklus szakaszai G₁, S, G₂, M; a vásznon Unicode-indexszel.
   - Gének dőlt betűvel, fehérjék állóval, ha a különbség számít (*HBB* gén ↔ β-globin). A panel
     legfeljebb egyszer mondja ki.
3. **Szekvenciák.**
   - Bázisok nagybetűvel, hármasokra tagolva (`ATG GTG CAT`).
   - Az irány jelölése 5′→3′ (valódi prím: ′).
   - Aminosav háromjegyű kóddal (Met-Val-His), az első előfordulásnál a magyar névvel.
   - A vásznon a bázisok színesek **és** betűvel jelöltek (színtévesztés).
   - Valódi szekvencia csak forrással (NCBI-azonosító a `.md` megjegyzésében). A rövidített vagy kitalált
     sor „kitalált adat” bélyeget kap.
   - Számozásnál, ha a hagyomány és a mai nómenklatúra eltér (Glu6Val ↔ p.Glu7Val), a panel kimondja.
4. **Evolúció** (a 7–8. elv kiegészítése):
   - Az evolúció a biológia egyesítő elmélete. A 9–10. leckék **mért** változást mutatnak (pintyek,
     allélgyakoriság) és molekuláris bizonyítékot (16S rRNS, DNS-eltérés), nem csak elméletet.
   - Az élet keletkezése (02) **nyitott tudományos kérdés**: a hipotézisek „hipotézis” bélyeget kapnak.
     A lecke a tanterv szerint „személyes véleményt” kér, de vallási nézetet nem minősít, és nem vitatkozik
     vele.
   - A molekuláris törzsfán a mai fajok **közös őstől** ágaznak; senki nem „fejlettebb”. A 09 törzsfáján
     az ember egy ág, nem a csúcs.
   - **Bizonytalanság jelzése:** „vitatott” bélyeg ott, ahol a szakirodalom megosztott:
     - az őslégkör összetétele;
     - az RNS-világ;
     - az emberi epigenetikai öröklődés;
     - a sejttípusok száma.

     Ilyenkor a panel egy mondatban kimondja, mi a vita tárgya.
5. **Emberi sokféleség** (09 – a 7–8. elv kiegészítése):
   - A tanterv „nagyrassz” szavát a lecke **egyszer**, magyarázattal használja: „a régi, külső jegyek
     szerinti csoportosítás neve; a mai genetika folytonos változatosságot lát, és a változatosság nagy
     része csoporton belül van”.
   - Térképen a sokféleség **folytonos** színskálán, nem csoporthatárokkal.
   - Nincs:
     - rasszjelölés;
     - képesség, IQ vagy „jellem” összevetés;
     - bőrszín szerinti ikon.
   - A 07 malária–sarlósejt példája földrajzi, nem népcsoport-alapú.
6. **Bioetika** (05, 07):
   - Kártyák **érvekkel mindkét oldalon**, a lecke nem foglal állást.
   - A tanterv szavai szerint „több szempontú, tudományos tényekre alapozott véleményt formál”. Ezért a
     kártya a **tényt** (mit tud ma a technológia, mit engedélyeztek, mi tilos) és az **értékkérdést**
     (kinek a döntése, kockázat–haszon) külön sorban mutatja.
   - Személyek: csak tényszerűen, minősítés nélkül (He Jiankui-ügy: „a tudományos közösség elítélte, a
     kutatót elítélték”).
   - Jogszabály csak szó szerint idézve, forrással.
7. **Testkép, test** (10. témakör, 12):
   - A 7–8. elv szerint:
     - semleges sziluett;
     - több alkat;
     - nincs BMI-minősítés és „ideális” test.
   - A testkép témát (10. témakör) **szándékosan nem animáljuk**: egy animált test-összevetés könnyen
     normát sugall. Ez tanórai beszélgetés.
   - A 12-ben:
     - a nemi szervek csak sematikus helyjelzésként szerepelnek (a petefészek egy ovális a semleges
       sziluetten);
     - a nyelv semleges („aki a tablettát szedi”, „a pár”);
     - nincs párkapcsolati vagy szexuális jelenet.
8. **Egészség – kiegészítés a 7–8.-hoz** (04, 07, 10–14):
   - Minden egészségügyi szám és állítás **forrással** szerepel (nemzetközi szakmai irányelv: ESC, WHO,
     FIGO; hazai: NNGYK, szakmai kollégium; lektorált tanulmány).
   - A tankönyvi, de elavult számot a lecke kimondja (ATP 36–38 → 30–32; „100 milliárd idegsejt” → 86
     milliárd; „hétévente megújuló test”).
   - Nincs:
     - egyéni tanács, diagnózis;
     - gyógyszer-, készítmény- vagy márkanév;
     - kezelési út;
     - riogatás (beteg szerv fotója, „halálos”, „néma gyilkos”);
     - bagatellizálás.
   - Ahol releváns: egy mondat „panasz esetén orvos”, vészhelyzetben **112**.
   - A szűrésről és az oltásról a közegészségügyi konszenzus szerint, tárgyszerűen. A 14 **nem** beszél le
     a szűrésről: a korai felismerés hasznát kimondja.
   - Érintett diák lehet az osztályban (daganat, sarlósejtes betegség, allergia, függőség): a nyelv nem
     stigmatizál („érintett”, „hordozó”, „szerhasználó”).
9. **Drog, függőség, mentális egészség** (13):
   - Mechanizmus szinten, **szernév nélkül**. A legális szerek (alkohol, nikotin) egy-egy példaként
     megnevezhetők, adag nélkül.
   - Nincs:
     - adagolás;
     - beszerzés;
     - „biztonságos használat”;
     - ijesztgetés vagy dicsőítés.
   - A függőség biológiai folyamat **és** kezelhető. A segítségkérés útja egy sor, ellenőrzött
     elérhetőséggel (a lektor jóváhagyásával), vagy általános mondat („iskolapszichológus, háziorvos”).
   - A stressz: a vészreakció hasznos, a tartós stressz árt. Nincs öndiagnózis-teszt.
10. **Fogamzásgátlás** (12):
    - Csak a tanterv szövegének szintjén: mechanizmus (szabályozókör) és **hatékonyság** (tökéletes ↔
      tipikus használat).
    - Az óvszer a fertőzés ellen is véd – ezt kimondjuk.
    - Nincs:
      - készítménynév;
      - egyéni ajánlás;
      - sürgősségi fogamzásgátlás, abortusz.

      Ezek tanórai és védőnői témák.
    - Kötelező lektor (szaporodás). A lecke törölhető (2. fejezet, **Döntés**).
11. **Modell-bélyegek** (a 7–8. „modell” elvén):

    | Bélyeg | Mire |
    |---|---|
    | „modell” | szimulációs egyszerűsítés: Arrhenius, Hagen–Poiseuille, Streeter–Phelps, többlépéses daganatképződés, Hebb, Waddington-táj, fenológiai görbék |
    | „vázlat” | nem méretarányos, relatív szint: hormongörbék, elterjedési foltok |
    | „hipotézis” | RNS-világ |
    | „vitatott” | lásd 4. pont |
    | „kitalált adat” | + `<!-- kitalált példa -->` |
    | „hasonlat” | teniszlabda-DNS, gázpedál–fék |
    | „előrejelzés” | 17: modellsáv, szaggatott vonal |
    | „tanári bemutató” | 01: H₂O₂ |

    A bélyeg szövege a `.md`-ből jön, a stílusa a meglévő biológialeckékével azonos (halvány tinta,
    kerettel).
12. **Képek és fajok:**
    - Csak saját rajz (canvas): sejt, szövet, lárva, növény, állat. Nincs mikrofotó, fénykép,
      tankönyvi ábra.
    - Fajnév a hazai hivatalos magyar névvel, a tudományos név egy `> megjegyzés:`-ben vagy a `.md`
      megjegyzésében.
    - Térkép a `shared/tort/` közkincs adataiból („Made with Natural Earth”).
13. **Tudománytörténet:**
    - Személyek:
      - Mendel;
      - Franklin, Watson és Crick;
      - Meselson és Stahl;
      - Ruben és társai;
      - Woese;
      - Miller;
      - Sturtevant;
      - Yamanaka;
      - Charpentier és Doudna;
      - a Grant házaspár.
    - Egy mondat vagy kártya évvel, portré nélkül.
    - A tudomány közösségi munka: a Franklin-felvétel szerepét tárgyszerűen kimondjuk, legenda nélkül.

---

## 6. Build- és szerződés-kiegészítési igények

### 6.1 A helyzet (próbaleckék a scratchpadon, 2026-12-04)

A `tools/build_lesson.py` egy biológiai próbaleckén, `"chem": true` kapcsolóval:

- **Működik:**
  - **Képletek:** `equation` adat a fotoszintézis és a légzés egyenletével (atommérleg ✓).
  - **Szöveg a panelen:**
    - CO2 → CO₂, C6H12O6 → C₆H₁₂O₆, H2O2 → H₂O₂, SO2 → SO₂, NO3^- → NO₃⁻, Ca^2+ → Ca²⁺;
    - a biológiai rövidítések nem alakulnak át (5. fejezet, 2. pont).
  - **`ratio` adat négy taggal:** `315 : 108 : 101 : 32` → `"p": [315, 108, 101, 32]`.
  - **`number` adat:**
    - `86 milliárd`;
    - `330 milliárd/nap` (`"unit": "/nap"`);
    - `−70 mV`, `9,1 mg/l`, `5 l/perc`, `0,1 mSv`, `140 Hgmm`, `1 %`;
    - `3,1 milliárd bp`.
  - **Egyéb adattípusok:**
    - `range` (`1,5–2`);
    - `ago` (`3,5 milliárd éve`);
    - `7 µm` `dim`-mel.
  - **Escape:** a `\` előtag kikapcsolja a képlet-átírást.
- **Nem működik:**
  1. **Szekvencia-adat nincs.** A `- szekvencia: ATG GTG CAT` `list`-ként hiba („nem értelmezhető szám”),
     szövegként pedig nincs validálva (betűkészlet, hármasok, fordítás).
  2. **`H1N1` → H₁N₁** a `"chem"` leckében (a `CHEM_EXCEPT` nem tartalmazza az influenza-altípusokat).
  3. **Vérnyomáspár:** a `120/80 Hgmm` sem `number`, sem `frac` (hibaüzenet). Ez **rendben van**: két
     kulcs kell (szisztolés, diasztolés) – a 10 briefje így írja.

### 6.2 Igények a `tools/build_lesson.py`-hoz (pontos leírás – a szkriptet ez a terv nem módosítja)

| # | Igény | Viselkedés | Prioritás / ki használja |
|---|---|---|---|
| B1 | **`seq` adattípus** | Spec: `{"type": "seq", "abc": "dna" \| "rna" \| "aa3" \| "aa1", "frame": true, "translate": "<másik kulcs>"}`. **Bemenet:** a sor szövege szóközzel, kötőjellel vagy 5′/3′ jellel tagolva (`ATG GTG CAT`, `5′-ATG-GTG-3′`, `Met-Val-His`). **Kimenet:** `{"t": "seq", "abc", "s": "ATGGTGCAT", "groups": ["ATG", "GTG", "CAT"], "show": "<eredeti szöveg>"}`. **Validálás:** csak az abc betűi (dna: ACGT, rna: ACGU, aa3: a 20 háromjegyű kód + Stop, aa1: 20 betű + `*`); `frame` esetén a hossz 3-mal osztható; `translate` esetén a megnevezett `aa3` kulcs sorával összeveti a standard genetikai kóddal fordított sort, eltérésnél hiba a pozícióval („a 3. kodon CAT → His, a … kulcsban Leu”). | **magas** · 03, 07; közepes · 02, 05, 09 |
| B2 | `H\dN\d` kivétel a képlet-átírásból | A `CHEM_EXCEPT` kiegészül egy mintával (`H[0-9]+N[0-9]+` szóhatárral) – influenza-altípus. Addig a `\H1N1` escape működik. | alacsony · 11 (ha a gyártó influenzát említ) |
| B3 | (javaslat) `range` és `number` egységlista | `Hgmm`, `mg/l`, `mSv`, `mV` már működik; **nincs teendő**, csak a dokumentációban (`leckek/README.md`) érdemes felsorolni. | – |

Amíg B1 nincs kész, a lecke **átmeneti megoldása** (25. fejezet):

- a szekvencia `### Feliratok` alatti szöveg (`- HBB eleje: ATG GTG CAT CTG ACT CCT GAG GAG AAG`);
- az aminosavsor egy másik felirat;
- a lecke `L.checks()`-ben a `BioDNS.translate`-tel összeveti a kettőt, és eltérésnél hibasávot rajzol;
- a `.md` `<!-- -->` megjegyzése jelzi, hogy build-ellenőrzés nincs rajta.

A B1 elkészülte után a koordinátor a leckéket `seq` adatra állítja át.

A felirat hosszkorlátja (`"labels": {"HBB eleje": 60}`) a szekvenciára is vonatkozik. A 9 kodon
(35 karakter) belefér.

### 6.3 QA-kiegészítés (`tools/qa_lesson.py`) – javaslat

- **Q1:** a meglévő `--det`, `--states`, `--back` és `L.checks()` elég; új kapcsoló nem kell.
- **Q2** (alacsony): a BioPlot log-tengely ⁻-hibájának javítása után a 01 saját 10⁻ⁿ-feliratai
  egyszerűsíthetők.

---

## 7. Lefedettség

| Témakör (óra) | Leckék | Fontos, **nem lefedett** tanulási eredmény / fejlesztési feladat |
|---|---|---|
| 1. A biológia tudománya (3) | beépítve: 01 (kísérlet, változók, kontroll), 08 (Mendel statisztikája), 13 („10 %” áltudomány-kártya), 14 (valószínűség), minden lecke „Honnan tudjuk?” lépése | a fénymikroszkóp használata (7–8/01 és gyakorlat); a kutatási területek áttekintése (rendszerbiológia, bionika – csak említés) |
| 2. Az élővilág egysége… (10) | 01 | a biogén elemek és a víz szerepe (kém 9–10/03 a H-kötést lefedi); a szerveződési szintek elve (a 07 liftje mutatja); a makromolekulák áttekintése (kém 9–10/12 szénhidrát, 11 zsír, amid) |
| 3. A sejt és a genom… (12) | 03, 04, (02: prokarióta–eukarióta, 05: őssejt) | **a baktériumok anyagcseréje és gyors szaporodása** (a 02 egy lépése, 7–8/16); a jelforgalmi hálózat (csak a 04 sematikus képe); **a GMO** (07) |
| 4. Sejtek és szövetek (10) | 05 | a szövetek mikroszkópos felismerése (gyakorlat); a növényi szövetek részletesen (a 05 egy lépése) |
| 5. Élet és energia (8) | 06 | a fotoszintézis és a légzés kísérleti vizsgálata (gyakorlat) |
| 6. Az élet eredete és feltételei (4) | 02 | – (teljes) |
| 7. A változékonyság molekuláris alapjai (12) | 07, (05: epigenetika, 03: bioinformatika) | **a DNS-chip, a genetikai ujjlenyomat és a PCR** (tartalék 1); a klónozás (egy kártya legfeljebb); a bionika |
| 8. Egyedszintű öröklődés (12) | 08 | a génkölcsönhatások (a tanterv „génkölcsönhatások”-at is kér – a 08 csak a poligénes esetet mutatja) |
| 9. A biológiai evolúció (10) | 09, (02: törzsfa, 07: heterozigóta előny) | **az élővilág főbb csoportjainak evolúciós újításai és a makroevolúció** (kihalások, adaptív radiáció – 7–8/02 és 7–8/04 részben); a szelekció szintjei; Darwin érvei (homológia, csökevényes szervek) |
| 10. Testkép, testalkat, mozgásképesség (6) | – (06: izom energiaellátása; 7–8/10: emelő) | **szándékosan kihagyva**: testkép, testalkat (5. fejezet, 7. pont); a bőr rétegei; az emberfélék anatómiai összevetése (7–8/02 bokra); a sportsérülések |
| 11. Anyagforgalom (10) | 10 | a tápcsatorna és az egészséges táplálkozás (7–8/12, tt 5–6/13); a légzés és a légszennyezés; a kiválasztás és a művesekezelés (7–8/12 a vesét lefedi) |
| 12. Érzékelés, szabályozás (12) | 11, (13: idegsejt) | **a látás és a hallás** (fiz 7–8/11, 12; a tanterv „A csiga frekvenciafelfogó működésének modellezése” tevékenysége – tartalék 3); a hormonrendszer mirigyenként (7–8/13 a vércukrot lefedi); a reflexek (7–8/13) |
| 13. Nemek és szaporodás (7) | 12 (**törölhető**) | a nemi szervek felépítése, a másodlagos nemi jellegek (sematikus ábra a tanórán); a magzati fejlődés (7–8/15); az egyedfejlődés szakaszai és az öregedés; a magzati szűrővizsgálatok |
| 14. Viselkedés, lelki egyensúly (11) | 13 | **az öröklött és tanult viselkedés, agresszió, altruizmus** (állati viselkedés – tartalék 4); a motiváció és az érzelmek; mobilalkalmazások |
| 15. Egészségügyi rendszer, elsősegély (10) | 14, (10: infarktus, stroke) | **az elsősegély a CPR-en túl** (stabil oldalfekvés, vérzéscsillapítás, égés, törés, mérgezés – gyakorlati képzés, 7–8/17); a betegjogok (a 14 egy kártyája); a népbetegségek közül a cukorbetegség és az asztma |
| 16. Élőhelyek, alkalmazkodás, sokféleség (12) | 15, (16: szukcesszió) | a populációk közötti kölcsönhatások típusai (7–8/07 lefedi); a talajminőség; a biológiai óra és az aszpektus; az állati viselkedés és alkalmazkodás |
| 17. A Föld és a Kárpát-medence értékei (10) | 16, (02: a Föld mint élő bolygó) | a Föld kiemelt életközösségei (korallszirtek, esőerdők – 7–8/05 részben); a madárvándorlás |
| 18. Ember és bioszféra – fenntarthatóság (11) | 17 | **a mezőgazdaság, az erdő- és vadgazdálkodás, a halászat hatása** (túlhalászás – tartalék 5; 7–8/09 a monokultúrát lefedi); a környezetvédelmi jog; a civil szervezetek |

A sáv általános céljai közül jól lefedett:

- a molekuláris szemlélet és a szerveződési szintek közti utazás (03, 05, 07);
- a kísérletből következtetés („Honnan tudjuk?” minden leckében);
- a statisztikus gondolkodás (08, 09, 14);
- az egészségműveltség (10, 11, 14).

Gyengén lefedett:

- a terepi és laboratóriumi munka (a 15 kártyája alapot ad);
- a projekt- és vitafeladatok (a 05, a 07 és a 17 kártyái alapot adnak).

**Tartalék-jelöltek** (fontossági sorrendben, ha a pilot után folytatódik a sor):

1. `genetikai-ujjlenyomat`
   - Kérdés: „Hogyan azonosítanak egy hajszálból?”
   - Tartalom: PCR (megkettőzés, ciklusonként 2×), gélelektroforézis, ismétlődő szakaszok, apasági és
     igazságügyi alkalmazás, adatvédelem.
   - Témakör és modulok: 7.; BioDNS.
2. `izom-mozgas`
   - Kérdés: „Mitől húzódik össze az izom – és mi az izomláz?”
   - Tartalom: csúszófilamentum, ATP, edzés.
   - Témakör és modulok: 10.; BioProt, BioBody.
3. `hallas-csiga`
   - Kérdés: „Hogyan bontja hangokra a csiga a zenét?”
   - Tartalom: a tanterv kérte modellezés, hallásvédelem.
   - Témakör és modulok: 12.; fiz 7–8/12-re épül.
4. `allati-viselkedes`
   - Kérdés: „Miért segít a rokonának a méh?”
   - Tartalom: öröklött és tanult viselkedés, altruizmus.
   - Témakör és modulok: 14., 16.; BioPop agents.
5. `tulhalaszas`
   - Kérdés: „Mennyi halat foghatunk ki úgy, hogy maradjon is?”
   - Tartalom: logisztikus növekedés, maximális fenntartható hozam, összeomlás.
   - Témakör és modulok: 18.; BioPop `logisztikus`.
6. `elsosegely-2`
   - Kérdés: „Eszméletlen, de lélegzik – mit tegyél?”
   - Tartalom: stabil oldalfekvés, vérzéscsillapítás, mentőhívás.
   - Témakör és modulok: 15.; BioBody, kötelező elsősegély-lektor.
7. `cukorbetegseg`
   - Kérdés: „Mi történik, ha a vércukor-szabályozás elromlik?”
   - Tartalom: inzulin, 1-es és 2-es típus.
   - Témakör és modulok: 12., 15.; a 7–8/13 visszacsatolására épül, lektor.

**A forrásszöveg kinyerési hibái** (`kerettanterv/biologia/9-10.md`; a Markdownt ez a terv nem javítja,
a lecke a hibás alakot nem idézi):

- 10. témakör, fejlesztési feladatok: két tétel összeolvadt („…a fejlődési folyamat értelmezéseA bőr
  három fő rétegének…”);
- 16. témakör: „Élőhelyek fény-, hőmérsékleti, vízellátási és talajminőségi viszonyainak vizsgálat”
  (csonka vég);
- 8. témakör: „génkölcsönhatások kal” (fölösleges szóköz);
- 3. témakör: „aktív és nem aktív régiók ,” (fölösleges szóköz a vessző előtt);
- elírások a forrásban vagy a kinyerésben (a DOCX-szel összevetendő):
  - 6. témakör, tevékenységek: „élőhelyeét”;
  - 14. témakör, tevékenységek: „ismerettejesztő”;
  - 18. témakör, tevékenységek: „ívóvíz”;
- a témakör-áttekintő táblázatban a 10–12. témakör cellái elcsúsznak;
- a 16. témakörben „érveket keres”, máshol ugyanez a tétel „érveket alkot” – valószínűleg a forrás saját
  eltérése, nem kinyerési hiba.

**Meglévő anyagok** (saját ismeret, nincs ellenőrizve):

- PhET (*Natural Selection*, *Gene Expression Essentials*, *Neuron*, *Membrane Channels*), részben
  magyarul;
- HHMI BioInteractive (*Grant-pintyek*, sarlósejtes betegség és malária – angolul);
- az NKP 9–10. biológia digitális tankönyvei;
- a BISEL hazai segédanyagai (15).

A mi változatunk magyar, kivetítésre optimalizált, és egy-egy tévhitre, élő számolásra és szintváltásra
épül.
