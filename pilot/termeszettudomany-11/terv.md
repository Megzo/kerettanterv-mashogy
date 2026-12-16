# Pilot: Természettudomány 11. (gimnázium, 4 évfolyamos) – a leckesor terve

tantárgy: Természettudomány · évfolyam: 11.

Forrás: [`kerettanterv/termeszettudomany/11-termeszettudomany.md`](../../kerettanterv/termeszettudomany/11-termeszettudomany.md),
[`11-biologia.md`](../../kerettanterv/termeszettudomany/11-biologia.md),
[`11-fizika.md`](../../kerettanterv/termeszettudomany/11-fizika.md),
[`11-kemia.md`](../../kerettanterv/termeszettudomany/11-kemia.md),
[`11-foldrajz.md`](../../kerettanterv/termeszettudomany/11-foldrajz.md) és
[`_bevezeto-11.md`](../../kerettanterv/termeszettudomany/_bevezeto-11.md). A források: NAT 2020, gimnázium (4 évfolyamos),
Oktatási Hivatal, `Termeszettudomany_11.docx`, letöltve 2026-11-12.

A dokumentum **öt választható programot** tartalmaz a 11. évfolyamra:
- integrált „Természettudomány”: 8 témakör, 68 óra;
- Biológia: 11 témakör;
- Fizika: 7 témakör;
- Kémia: 5 témakör;
- Földrajz: 9 témakör.

Ez összesen **40 témakör**. Az idézőjeles kerettanterv-sorok szó szerint a forrásból valók, a forrás elírásaival együtt
(7.2).

A lecke-formátumot a [`leckek/SZERZODES.md`](../../leckek/SZERZODES.md) határozza meg, ezekkel a fejezetekkel:
- 1–10.;
- 13. (Kémia 7–8.), 14. (Biológia 7–8.), 15. (Földrajz 9–10.), 16.;
- 17. (Természettudomány 5–6.);
- 23. (Fizika 9–10.), 24. (Kémia 9–10.), 25. (Biológia 9–10.);
- **34.** (Természettudomány 11.).

Előzmény a [`pilot/termeszettudomany-5-6/terv.md`](../termeszettudomany-5-6/terv.md) (ugyanaz a tantárgynév, más
szint). A párhuzamos gyártás mintáját a [`pilot/tortenelem-11-12/terv.md`](../tortenelem-11-12/terv.md) adja.

> A terv írásakor a felhasználó nem volt elérhető. A döntéseket indoklással rögzítjük (**Döntés:** jelölés), hogy
> átnézéskor egyenként felülbírálhatók legyenek.
>
> **A tényadatok státusza:**
> - *(ellenőrizve)*: elsődleges, hivatalos vagy tudományos forrásban megnézve **2026-12-16**-án (a forrás a sor
>   végén);
> - *(részben)*: csak másodlagos forrás, absztrakt vagy kivonat alapján; gyártáskor nyisd meg az elsődlegeset;
> - *(ellenőrizendő)*: nincs megerősítve; a lecke csak forrással írhatja ki, különben kihagyja;
> - *(saját számolás)*: a terv számolta; a lecke a kódjában újraszámolja, és `L.checks()`-szel összeveti;
> - *(vitatott)*: a szakirodalomban több érték vagy értelmezés él; a lecke tartományt és legalább két forrást mutat.
>
> **A brief nem megbízható forrás.** A korábbi sorozatokban (fizika, kémia, biológia, történelem 9–10., 11–12.)
> rendszeresen jött tervjavítás. Ez a terv ezért **kevesebb kész számot ad**.
> - A tényellenőrzést 2026-12-16-án három kutató al-ügynök végezte (helyi, nem commitolt munkajegyzetek).
> - Amit elsődleges vagy tudományos forrásban megerősítettek, az *(ellenőrizve)*; amit csak absztraktban vagy
>   másodlagosan, az *(részben)*.
> - Több kiadói oldal (Science, AMS, ScienceDirect, OECD, fueleconomy.gov) aznap nem volt elérhető; az onnan
>   származó számok *(ellenőrizendő)* jelölést kaptak.
> - **A gyártó minden számot újra megnyit**, mielőtt kiírja.

> **Kapcsolat a meglévő sorozatokkal.** A 11. évfolyamos természettudomány **ráépül** a 7–8. és 9–10. évfolyamos
> fizika-, kémia-, biológia- és földrajzleckékre. A kész leckék kulcsvizuálját **nem ismételjük**. Minden brief „Ne
> ismételd” sora megnevezi, mi van már kész, és a lecke egy `> megjegyzés:`-ben hivatkozik rá (pl. „fizika 7–8/14”):
>
> | Kész lecke | ott | itt (11.) |
> |---|---|---|
> | fizika 7–8/14 üvegház | az üvegházhatás mechanizmusa, mérések, 1,3 °C, CO₂-sor, tengerszint | **modell és bizonyosság**: káosz ↔ éghajlat, energiamérleg-modell, attribúció, érzékenység (06); szélsőségek statisztikája (08) |
> | biológia 9–10/17 klíma és élővilág | fenológia, elterjedés; 7. lépés: „Honnan tudjuk a jövőt? Modellek” forgatókönyv-csúszkával | a modell **belseje** (06); a múlt éghajlata (07); a forgatókönyvet csak egy mondat idézi (06) |
> | földrajz 7–8/08 gleccser | gleccserek, 6. lépés: jégkorszak | a jégkorszakok **oka**: pályaelemek, jégfurat, visszacsatolás (07) |
> | földrajz 9–10/05 légkörzés | Coriolis, passzát, hurrikán | – (nem ismételjük; a Fizika 1. témakör légköri része itt hivatkozás) |
> | földrajz 9–10/03 földrengés, vulkán | lemezek, cunami | – (nem ismételjük) |
> | földrajz 9–10/10 népesség | korfa, a népesség lendülete, öregedés | – (a Földrajz 3. témakör itt hivatkozás, 7.1) |
> | földrajz 9–10/15 ökológiai lábnyom | lábnyom, túllépés napja, pazarlás-emeltyű | a pazarlás **helye a láncban** és a romlás biológiája (11) |
> | földrajz 7–8/09 polder (FoldBudget) | vízmérleg egy polderen | egy **zárt tó** egyensúlyi területe (03) |
> | földrajz 7–8/06 áram | áramkeverék óránként, villanyautó-akkumulátor | a jármű **hatásfoka** tartálytól a kerékig, illetve az erőműtől (04) |
> | kémia 7–8/14 kőolaj; kémia 9–10/09 polimer | lepárlás, polimerizáció | a polimer **sorsa**: aprózódás, lebomlás, enzim (16) |
> | kémia 7–8/10 sav-bázis | GHS-jelek, háztartási vegyszerek | a **dózis–hatás** görbe, akut ↔ krónikus, veszélyességi kategóriák (12) |
> | kémia 9–10/16 ózonlyuk | a Montreal-folyamat | – (az ózonpajzs itt nem kap leckét; 7.1) |
> | biológia 7–8/16 járvány; biológia 9–10/11 immun | oltás, nyájimmunitás, az immunválasz | a **vakcina-technológia** és a felfedezés útja (02) |
> | biológia 9–10/08 két gén (7. lépés) | sok gén → harang, a „80 % örökölhetőség” tévhit | **hajlam és küszöb**, ikermódszer, a magasság évszázados növekedése magas örökölhetőség mellett (13) |
> | biológia 9–10/14 szűrés | Bayes, álpozitív | – (a kontrollcsoport és a placebo új: 01) |
> | biológia 9–10/13 szinapszis | drogok mechanizmusa | – (a Biológia 7. témakör itt nem kap leckét; 7.1) |
> | fizika 9–10/12 Newton ágyúja | pálya, keringési sebesség | a pálya **órája**: relativisztikus időeltolódás (15); pályamódosítás Δv-vel (14) |
> | matematika 11–12/13 kör, egyenes, GPS | trilateráció | a GPS **időmérése** (15) – a helymeghatározást nem ismételjük |
> | matematika 11–12/05 radiokarbon | bomlás, kormeghatározás | – (a jégfurat kormeghatározása csak hivatkozás, 07) |
> | digitális kultúra 7–8/14 ajánló | ajánlórendszer | a **tanulás** belseje: neuron, gradiens, túltanulás (17) |
> | `../iskola/informatika-mnist.html` (élő változat) | MNIST, kész háló, rajzolópad | nem kézírás: egy neuron **tanul** a diák szeme előtt (17) |

---

## 0. Döntések (átnézendő)

1. **Döntés: egy terv, egy mappa (`leckek/termeszettudomany-11/`), az elsődleges fejléc minden leckében az
   integrált „Természettudomány” program témaköre.** A szaktárgyi programok témaköreit a lecke **mellékesen** fedi
   le: a fejlécben egy plusz `programok:` kulccsal (0/4), a briefben szó szerinti idézettel.
   Indoklás:
   - a `tools/build_index.py` `HEAD_RE`-je egyetlen témakörszámot olvas;
   - az integrált program `modul` mezője a `temakorok.json`-ban **„Természettudomány”**, ugyanaz, mint a tantárgynév,
     így a legkisebb indexjavítással (5. fejezet, B1–B2) ez illeszthető;
   - az integrált program a négy szaktárgyat egyben lefedi; a 8 témakörének mindegyike jól animálható;
   - egy tanár, aki a Fizika vagy a Kémia programot választotta, a 2. fejezet „Programok” oszlopából és a 7.1
     táblából látja, melyik lecke az övé.

   Elvetett változatok:
   - (a) öt külön mappa és terv (`termeszettudomany-11-fizika/` …): ugyanazt a tantárgy/évfolyam cellát kapná mind,
     az index nem tudná szétválasztani, és 40 témakörre 15–17 leckével programonként 3–4 jutna;
   - (b) a fejléc a szaktárgyi program témaköre: a `modul` mező ott „Biológia”, „Fizika”…, ezt a mostani
     `build()` biztosan elveti, és a B2-nél bonyolultabb javítás kellene.

2. **Döntés: 17 lecke** (a 15–17 felső határa), az integrált program **mind a 8 témakörére** legalább egy:
   - TT1 2 · TT2 1 · TT3 2 · TT4 3 · TT5 2 · TT6 3 · TT7 2 · TT8 2;
   - a 4. témakör (Változó éghajlat) kap hármat: a legtöbb tanulási eredmény itt félkövér (kötelező minimum), és itt
     ad az animáció a legtöbb valódi belátást (modell, múlt, szélsőség);
   - a 6. témakör hármat: három különböző programot fed (Biológia 8., Kémia 2., Biológia 10.).

3. **Döntés: a szaktárgyi lefedés 37/40.** Mind a 40 témakörből legalább egy lecke érint, kivéve:
   - **Biológia 7.** (Szenvedélyeink nyomában);
   - **Biológia 9.** (Az egészséges környezet);
   - **Földrajz 3.** (Demográfiai válsághelyzetek).

   Indoklás (7.1): a drogok mechanizmusa a biológia 9–10/13-ban, a népesség lendülete a földrajz 9–10/10-ben kész; a
   Biológia 9. a beltéri levegőről szól, ez a 2. tartalék. A **Biológia 5.** (Testünk az időben) csak részben
   érintett (13).

4. **Döntés: a fejlécben egy plusz, géppel olvasható kulcs**, a témakör után:
   `tantárgy: Természettudomány · évfolyam: 11. · témakör: 4. Változó éghajlat · programok: Biológia 11., Fizika 1., Földrajz 5., Kémia 5.`
   - A `build_lesson.py` a metaadat-sort `·` mentén `kulcs: érték` párokra bontja, és csak a három kötelező kulcsot
     ellenőrzi; a negyedik kulcs nem hiba (precedens: `leckek/magyar-5-6/06-kullog-lolab.md` 2. sora, a témakör
     után még egy `·` taggal).
   - A `HEAD_RE` a `témakör:` utáni számjegyig olvas; a további tagot figyelmen kívül hagyja.
   - Az érték a programok **neve + témakörszáma ponttal**, a program neve szerint betűrendben (azonos programon
     belül a témakörszám szerint), vesszővel elválasztva; ha nincs ilyen, a kulcs elmarad.
   - Az index ma nem használja; a B3 build-igény (5.) erre épít.

5. **Döntés: az index nem jeleníti meg a leckéket, amíg a B1–B2 javítás nincs kész** (5. fejezet, a scratch-próba
   eredményével).
   - A `build()` a `Természettudomány/11` cellát keresi, de a `topics()` a 11. évfolyamos sorokat a
     `termtud/11–12` cellába gyűjti → **nincs találat**.
   - Nem commitolt leckénél ez csak „figyelem … kihagyva”; **commitolt leckénél `SystemExit`** – a
     `build_index.py` leáll.
   - Ezért a koordinátor a TT-11 leckéket **csak a B1–B2 javítás után commitolja**, vagy egy commitban a javítással
     együtt. A gyártó nem nyúl a `tools/`-hoz.

6. **Döntés: teljesen párhuzamos gyártás, egyetlen hullám** (4.4). Nincs gazdalecke, nincs új közös modul, a
   leckék nem függnek egymástól. Meglévő modul csak **bájtra azonosan**, md5-tel (4.1). Új rajzoló a lecke saját
   kódjában, `JELÖLT` blokkban, leckénként legfeljebb kettő, egyedi `Tt…` névtérrel (4.3).

7. **Döntés: érzékeny témák – konszenzus és bizonyosság a vásznon is** (1.3).
   - **Kötelező szakmai lektor** a következő leckékben: 01, 02, 06, 07, 08, 11, 12, 13.
   - **Ajánlott** a többiben (2. fejezet, lektortábla).
   - Nincs napi politika: nincs párt, kormány-, cég- vagy márkanév, és nincs „mit tegyél” egyéni tanács.

8. **Döntés: adatlicenc.** A repó nyilvános, ezért csak szabadon újraközölhető adatsor kerül a kódba (1.4).
   - A hőmérsékleti sor: **HadCRUT5** (Open Government Licence v3) vagy **IGCC** (CC BY 4.0) vagy **ERA5** (CC BY 4.0).
   - **Berkeley Earth nem**: CC BY-NC 4.0, csak nem kereskedelmi felhasználásra.
   - Ahol a forrás nem ad licencet (NASA, NOAA – amerikai kormányzati adat, hivatkozással), ott a forrás kért
     hivatkozása megy a `.md`-be.

9. **Döntés: a „Tippelj előbb!” (TtTipp) minden leckében van.** Egészségügyi kockázatra és halálos adagra nincs
   tipp (12).

10. **Döntés: a horoszkóp és a homeopátia (01) nem gúnyolódás tárgya.** A lecke a **módszert** mutatja meg
    (vakpróba, kontrollcsoport, hígítási számolás), nem személyeket vagy közösségeket minősít; a hivatalos
    szakmai állásfoglalás forrással szerepel (1.3).

---

## 1. Bevezető

A 11. évfolyamos természettudomány **nem lexikális bővítés**. A kerettanterv bevezetője szerint a cél a
„természettudományos gondolkodás” és a globális problémák, hétköznapi alkalmazások, legújabb felfedezések megértése.
A tanulási eredmények tele vannak módszertani igénnyel:
- „elfogadja, hogy ezek eredményei valószínűségi jellegűek”;
- „felismeri az áltudományosságra utaló jeleket”;
- „valószínűségi gondolkodással kezeli a betegségekre, függőségekre való hajlam … kérdését”.

Ezek animálhatók: egy modellt futtatni, egy eloszlást eltolni, egy kísérletet százszor megismételni lehet a vásznon.

### 1.1 Hol ad egy animáció *valódi* belátást ebben a sávban?

| Belátás | Miért kell hozzá animáció | Lecke |
|---|---|---|
| A javulás nem bizonyíték: regresszió az átlaghoz, placebo | ugyanaz a kitalált csoport kezelés **nélkül** is „javul” – csak a kontrollcsoport mutatja meg | 01 |
| Egy módosított betű elhallgattatja a riasztót | az mRNS-szál a sejtbe ér; módosítatlan nukleozidnál riasztás, pszeudouridinnel csend és fehérje | 02 |
| Egy tó mérete a beáramlás és a párolgás egyensúlya | a beáramlás-csúszka elvágásával a tó új egyensúlyi területre zsugorodik | 03 |
| A „zöld” jármű sem ingyen, a kihasználtság dönt | energiafolyam tartálytól a kerékig; utasszám-csúszka | 04 |
| Az érc nem kőzet, hanem ár és technológia kérdése | a határérték-ércminőség lejjebb csúszik → a „meddő” érccé válik | 05 |
| Az időjárás kaotikus, az éghajlat mégis előrejelezhető | két közeli kezdőpont szétválik, de az együttes „felhője” stabil; az energiamérleg-modell csak az emberi kényszerrel adja vissza a mérést | 06 |
| A jégkorszakokat a pálya indítja, a CO₂ felerősíti | a pályaelemek csúszkái → besugárzás 65° É-on; jégfurat-görbe | 07 |
| Kis eltolás, nagy farok | a haranggörbe 1 °C-kal arrébb csúszik, a „tízévente egyszeri” rész többszörösére nő | 08 |
| „−73 %” ≠ „az állatok 73 %-a eltűnt” | sok populáció relatív változásának mértani átlaga; egy szélsőséges csoport elhúzza | 09 |
| Önszabályozás cél nélkül | a Százszorszép-világ (Daisyworld): a Nap fényesedik, a bolygó hőmérséklete mégis lapos marad | 10 |
| A romlás exponenciális, a hűtés lassít | a baktériumszám log-tengelyen a hőmérséklet-csúszkával | 11 |
| A méreg a dózis | a log-dózis–hatás görbe, a populációs válasz pöttyökkel | 12 |
| A hajlam kockázat, nem sors | küszöbmodell: a környezet eltolja az eloszlást, a gének ugyanazok | 13 |
| Kis lökés korán ≈ nagy lökés későn | Δv × figyelmeztetési idő = elkerülési távolság | 14 |
| Az órák másképp járnak fönt | két óra: a sebesség lassít, a magasság gyorsít; mikroszekundumból kilométer | 15 |
| Az aprózódás nem eltűnés | egy darab → milliónyi részecske, a felület nő | 16 |
| A gép a hibájából tanul | egy neuron döntési határa lépésenként fordul be; túltanulás | 17 |

### 1.2 Kiválasztási elv

1. **Mechanizmus, modell, adat** – a lecke egy működő modellt vagy valódi adatsort mutat, nem tényeket sorol.
2. **Hétköznapi kapocs** – minden lecke egy diák által ismert helyzetből indul (gyógyszerreklám, oltás, hűtő,
   telefon, autó, hőség, navigáció, chatbot).
3. **Legújabb eredmények** – Nobel-díj 2023 (02) és 2024 (17), DART 2022 (14), IGCC 2025 (06), Élő Bolygó Jelentés
   2026 (09), Global E-waste Monitor 2024 (05), UNEP Food Waste Index 2024 (11).
4. **Nem ismétel** – a 9–10. és a 7–8. sorozat kész kulcsvizuálját a lecke csak hivatkozza (fenti tábla).
5. **Önállóan gyártható** – minden lecke egymaga kész; a kapcsolatok csak szövegesek.

### 1.3 Szerkesztői elvek – érzékeny és vitatott tartalom

A szerződés 15. (földrajz: IPCC AR6 konszenzus), 24. (kémia: biztonság) és 25. (biológia: egészség, oltás, GMO,
drog, nem stigmatizáló nyelv) fejezetének szabályai **itt is kötelezők**. Kiegészítések:

- **Klíma (06, 07, 08, részben 03, 04, 09, 16):** a tudományos konszenzus az IPCC AR6 szerint, a bizonytalanság a
  forrás tartományával (sáv a grafikonon, „valószínű” / „nagyon valószínű” az IPCC szóhasználatával). A vásznon
  nincs „katasztrófa”, „pokol”, „összeomlás”. Nincs politikai szereplő, nincs „kinek a hibája”, és nincs egyéni
  erkölcsi ítélet. A forgatókönyvek az IPCC SSP-nevével, értékelés nélkül. A „tagadók” szó nem kerül a vászonra:
  a tévhit-lépés **állítást** cáfol, nem embert.
- **Energia (04, 05):** hatásfok és fizika, nem gyártó- vagy márkaválasztás. A villanyautó és a belső égésű motor
  összevetése **két kimenettel**: a kerék szintjén (hatásfok) és az erőműi keverékkel (kibocsátás). A különbség
  az áramkeveréktől függ – ezt a lecke kimondja.
- **Oltás (02):** a közegészségügyi konszenzus szerint. A lecke a **felfedezés tudománytörténetét** és a
  mechanizmust mutatja be; nincs márkanév, nincs gyártó, nincs oltási tanács, és nincs vita a járványügyi
  intézkedésekről. Tévhit-lépés: „az mRNS bejut a sejtmagba és megváltoztatja a DNS-t” – cáfolat forrással.
- **Táplálkozás, élelmiszer-biztonság (11):** a WHO és a hatályos uniós jelölési szabály szerint; nincs
  „egészséges/egészségtelen étel” minősítés, nincs diéta, nincs márka.
- **Mérgek (12):** a szerződés 24. fejezetének biztonsági szabálya. Nincs emberre vonatkozó halálos adag, nincs
  előállítás, nincs beszerzés. A példaanyag kitalált („A”, „B”, „C” – „kitalált” bélyeg) vagy hétköznapi (konyhasó,
  koffein) – csak állatkísérleti LD50-nel, forrással, az emberi adag kiírása nélkül. Vegyi fegyver nincs.
  Vészhelyzetben a hivatalos magyar segélyvonal (112; az Egészségügyi Toxikológiai Tájékoztató Szolgálat
  számát csak ellenőrzött forrásból, lektorral).
- **Örökölhetőség (13):** a szerződés 25. fejezetének „emberi sokféleség” pontja. **Nincs rassz, nincs etnikai
  csoportok összevetése, nincs intelligencia, nincs viselkedési jelleg.** A példa a testmagasság és egy kitalált
  betegséghajlam („kitalált” bélyeg). A poligénes pontszám átvihetőségéről csak egy mondat, adat nélkül.
- **Áltudomány (01):** a lecke a módszert kéri számon, nem hitet minősít. A homeopátiánál a fizikai tény (hígítás
  és Avogadro-szám) és a hivatalos szakmai értékelés (NHMRC 2015 – *ellenőrizendő*) szerepel. A horoszkópnál a
  vakpróba gondolata kitalált példán.
- **GMO, génszerkesztés (16):** a szerződés 25. fejezete szerint – a „génszerkesztett mikrobiális technológiák”
  lehetősége és kockázata két oszlopban, a lecke nem foglal állást.
- **Mesterséges intelligencia (17):** nincs cég- vagy terméknév, nincs „a gép gondolkodik” és nincs riogatás; a
  kockázat (torzítás, túltanulás) **adatból** jön.

**Bizonytalanság jelölése a vásznon** (a 25. fejezet bélyegei, `TtTipp.stamp`):
- konszenzus: nincs bélyeg;
- „modell” (egyszerűsített modell – a lépés kimondja, mit hagy ki);
- „becslés”;
- „vitatott” (két forrás, tartomány);
- „előrejelzés” (forgatókönyvvel);
- „kitalált adat”.

### 1.4 Adatforrások és licencek

| Adat | Ajánlott forrás | Licenc / feltétel | Lecke |
|---|---|---|---|
| Globális hőmérséklet-anomália | HadCRUT5 (Met Office, aktuális változat) / IGCC 2025a (CC BY 4.0) / ERA5 (C3S) | OGL v3 / CC BY 4.0 / CC BY 4.0 – megjelöléssel *(ellenőrizve)* | 06 |
| Effektív sugárzási kényszer | IPCC AR6 WG1 7. fejezet (`IPCC-WG1/Chapter-7`, Smith et al. 2021, doi:10.5281/zenodo.5211357); IGCC 2025a | MIT (repó) / CC BY 4.0 *(ellenőrizve)* | 06 |
| CO₂ (Mauna Loa és globális) | NOAA GML (Lan, Tans & Thoning) | „freely available”, hivatkozás kérve *(ellenőrizve)* | 06, 07 |
| Jégfurat-CO₂ 800 ezer év | Bereiter et al. 2015, NOAA NCEI paleo | hivatkozás kérve, amerikai kormányzati adat *(ellenőrizve)* | 07 |
| Élő Bolygó Index | WWF/ZSL Living Planet Report 2026 | csak a közölt számok, idézéssel; a grafikon saját rajz | 09 |
| Biomassza | Bar-On et al. 2018 (PNAS, PMC6016768) | tudományos közlés; számok idézéssel | 09 |
| Élelmiszer-hulladék | UNEP Food Waste Index Report 2024; FAO SDG 12.3.1a | számok idézéssel | 11 |
| Közlekedési kibocsátás | UK DESNZ GHG conversion factors 2026 | Open Government Licence *(részben – a licenc a gov.uk általános feltétele, nézd meg)* | 04 |
| Kisbolygó-statisztika | NASA CNEOS (`numbers.dat`), JPL SBDB | amerikai kormányzati adat, hivatkozással | 14 |
| Testmagasság | NCD-RisC 2016 (eLife, CSV) | CC BY 4.0 (eLife) *(ellenőrizendő a CSV-re)* | 13 |

Fotó, műholdkép, logó, grafikon-átvétel **nincs**; minden vizuál saját rajz a forrás számaiból. Az Aral-tó
partvonala vázlatos, dátumozott sokszög „vázlatos” bélyeggel (03).

---

## 2. A leckék

| # | Slug | Cím | Témakör | Programok (további) | Fő modulok | Nehézség | Lektor |
|---|---|---|---|---|---|---|---|
| 01 | `01-kontrollcsoport` | Honnan tudjuk, hogy valami tényleg hat? – kontrollcsoport, placebo, regresszió az átlaghoz, hígítás | 1 | Biológia 6., Fizika 6., Kémia 3. | TtTipp, MatRand, BioPlot | 2 | **kötelező** |
| 02 | `02-mrns-vakcina` | Hogyan lett egy elutasított ötletből Nobel-díj? – Karikó Katalin, Drew Weissman és az mRNS-vakcina | 1 | Biológia 6., Biológia 11., Kémia 4. | TtTipp, TortTimeline, BioProt, BioCell | 3 | **kötelező** |
| 03 | `03-aral-to` | Hová tűnt az Aral-tó? – vízmérleg, öntözés, vízlábnyom | 2 | Biológia 3., Földrajz 6., Kémia 5. | TtTipp, FoldBudget, FoldChart | 2 | ajánlott |
| 04 | `04-utaskilometer` | Mennyi energia kell egy kilométerhez? – közlekedési módok, kihasználtság, a benzines és a villanyautó hatásfoka | 3 | Fizika 7., Földrajz 4., Kémia 1. | TtTipp, MatChart | 2 | ajánlott |
| 05 | `05-erc-telefon` | Mitől lesz egy kőzetből érc? – ércminőség, ár, technológia és a városi bányászat | 3 | Földrajz 1., Földrajz 7., Kémia 5. | TtTipp, KEM_ELEMEK, KemPSE, BioPlot | 2 | ajánlott |
| 06 | `06-klimamodell` | Ha az időjárást két hétre sem lehet előre jelezni, az éghajlatot hogyan? – káosz, energiamérleg, attribúció | 4 | Biológia 11., Fizika 1., Földrajz 5., Kémia 5. | TtTipp, FoldChart, MatPlot | 3 | **kötelező** |
| 07 | `07-jegkorszakok` | Miért jöttek és mentek a jégkorszakok? – Milanković-ciklusok, jégfurat-CO₂, középkori meleg időszak, kis jégkorszak | 4 | Fizika 1., Földrajz 5. | TtTipp, FoldChart, TortGlobe | 3 | **kötelező** |
| 08 | `08-szelsosegek` | Mitől lesz gyakoribb a rekordhőség? – az eltolt eloszlás farka, szélsőséges időjárás | 4 | Fizika 1., Földrajz 5., Földrajz 8. | TtTipp, BioPlot, MatRand | 2 | **kötelező** |
| 09 | `09-elo-bolygo-index` | Mit jelent a „−73 %”? – az Élő Bolygó Index, a biomassza és a biodiverzitás mérése | 5 | Biológia 3., Földrajz 9. | TtTipp, BioPop, BioPlot, TtIkon | 2 | ajánlott |
| 10 | `10-szazszorszep-vilag` | Szabályozhatja-e magát egy bolygó? – a Százszorszép-világ modell és a Gaia-elmélet | 5 | Biológia 2. | TtTipp, BioPop, BioPlot | 2 | ajánlott |
| 11 | `11-romlas-pazarlas` | Mikor romlik meg az étel, és hol vész el az élelmiszer? – baktériumnövekedés, hűtés, dátumjelölés, pazarlás | 6 | Biológia 4., Biológia 8., Földrajz 2., Kémia 1. | TtTipp, BioPop, BioPlot, BioZoom | 2 | **kötelező** |
| 12 | `12-dozis` | Mitől méreg a méreg? – dózis–hatás görbe, LD50, akut és krónikus mérgezés, veszélyességi kategóriák | 6 | Kémia 2., Kémia 3. | TtTipp, BioPlot, KemGHS, MatRand | 2 | **kötelező** |
| 13 | `13-hajlam` | Ha a testmagasság nagyrészt öröklődik, miért lettünk egy évszázad alatt magasabbak? – örökölhetőség, hajlam, küszöb | 6 | Biológia 5., Biológia 10. | TtTipp, MatRand, BioPlot | 3 | **kötelező** |
| 14 | `14-aszteroida` | Hogyan térítsünk el egy kisbolygót? – figyelmeztetési idő, DART, becsapódási gyakoriság, kréta–tercier kihalás | 7 | Biológia 1., Fizika 3. | TtTipp, MatPlot, FizVec, BioPlot | 3 | ajánlott |
| 15 | `15-gps-relativitas` | Miért kell a GPS-nek Einstein? – idődilatáció, gravitációs időeltolódás, atomórák | 7 | Fizika 3., Fizika 5., Fizika 7. | TtTipp, TortGlobe, MatPlot | 3 | ajánlott |
| 16 | `16-mikromuanyag` | Hová lesz a műanyag, ha „lebomlik”? – aprózódás, mikroműanyag, komposztálható műanyag, enzimek | 8 | Földrajz 7., Földrajz 9., Kémia 2., Kémia 5. | TtTipp, BioZoom, KemMol, BioPlot | 3 | ajánlott |
| 17 | `17-gepi-tanulas` | Hogyan tanul egy gép? – mesterséges neuron, gradiensmódszer, túltanulás | 8 | Fizika 2., Fizika 4. | TtTipp, MatPlot, MatRand | 3 | ajánlott |

A „Témakör” oszlop az **integrált program** témakörének száma (0/1); ezt olvassa a `build_index.py`. A
„Programok” oszlop a fejléc `programok:` kulcsának tartalma (0/4).

A nehézség a gyártás nehézsége:
- 1: egy fő vizuál;
- 2: kész modulokra épülő animáció vagy szimuláció;
- 3: összetett `JELÖLT` rajzoló, valódi numerikus modell, sok forrásellenőrzés, érzékeny tartalom.

Az integrált témakörönként (elsődleges → lecke):
- 1 (6 óra) → 01, 02;
- 2 (8) → 03;
- 3 (10) → 04, 05;
- 4 (10) → 06, 07, 08;
- 5 (8) → 09, 10;
- 6 (10) → 11, 12, 13;
- 7 (6) → 14, 15;
- 8 (10) → 16, 17 (és a 04 egy javasolt tevékenysége, a 15 egy javasolt tevékenysége).

**Lektort kér** (`"review"` a specben; a `.md` végén a 25. fejezet `Szakmai ellenőrzés` blokkja). Ahol több lektor
áll, mindegyik kötelező; a gyártó a `.md`-ben szakterület szerint sorolja fel őket, név nélkül:

| Lecke | Lektor | Mi miatt |
|---|---|---|
| **01** (kötelező) | klinikai kutatásmódszertanban jártas orvos vagy biostatisztikus | a placebohatás értelmezése (Cochrane), a regresszió az átlaghoz, a homeopátia hivatalos értékelésének pontos szövege |
| **02** (kötelező) | immunológus vagy molekuláris biológus | a TLR-felismerés és a nukleozidmódosítás leírása, a lipid nanorészecske, a „nem jut a sejtmagba” mondat, a történeti dátumok |
| **06** (kötelező) | klimatológus / légkörfizikus | az energiamérleg-modell egyszerűsítései, az attribúció leírása, az érzékenységi tartományok, a káosz–éghajlat megkülönböztetés |
| **07** (kötelező) | paleoklimatológus | a pályaelemek értékei és periódusai, a jégfurat-görbe, a CO₂ mint visszacsatolás, a középkori meleg időszak és a kis jégkorszak regionális jellege |
| **08** (kötelező) | klimatológus (szélsőségek statisztikája) | az eltolt eloszlás mint modell (a valóságban a szórás és az alak is változhat), az SPM.6 számai, az attribúciós példa |
| **11** (kötelező) | élelmiszer-biztonsági szakember (élelmiszer-mikrobiológus) | a növekedési modell, a hőmérsékleti zóna, a dátumjelölés szabálya, a „nem tanács” megfogalmazás |
| **12** (kötelező) | toxikológus | dózis–hatás, LD50 értelmezése, a CLP-kategóriák, a példaanyagok adatai, a segélyvonal |
| **13** (kötelező) | humángenetikus | örökölhetőség, küszöbmodell, ikermódszer, a GWAS-eredmény; az etikai határok (nincs rassz, nincs IQ) |
| 03 (ajánlott) | hidrológus | a vízmérleg-modell, a terület–térfogat görbe, az 1960-as adatok |
| 04 (ajánlott) | energetikus vagy közlekedésmérnök | hatásfokok, az erőműi keverék kezelése, a kihasználtság |
| 05 (ajánlott) | geológus (ércteleptan) | ércminőség-adatok, a határérték-ércminőség fogalma |
| 09 (ajánlott) | ökológus / biostatisztikus | az LPI módszertana, a kritikák arányos bemutatása |
| 10 (ajánlott) | ökológus vagy földrendszer-kutató | a modell paraméterei, a Gaia-elmélet vitájának arányos bemutatása |
| 14 (ajánlott) | csillagász | DART-adatok, becsapódási gyakoriság, a K–Pg vita |
| 15 (ajánlott) | fizikus (relativitáselmélet) | az időeltolódás előjelei, a „napi 11 km” leegyszerűsítés helyes megfogalmazása |
| 16 (ajánlott) | környezetkémikus | az aprózódás modellje, a lebomlási szabvány, a PETáz |
| 17 (ajánlott) | MI-kutató | a gradiensmódszer és a túltanulás leírása, az idegsejt–neuron hasonlat határai |

---

## 3. Briefek

Minden brief tartalma:
- **Fejléc** (integrált témakör, programok, spec);
- **Kerettanterv** (szó szerint);
- **Tanulási cél**, **Tévhitek**, **Kulcsvizuál**, **„Wow”**;
- **Lépésvázlat** (7–9 lépés, az utolsó összefoglaló kép);
- **Tippelj előbb!**, **Interaktív**;
- **Adatok** (státusszal);
- **Modulok**, **Ne ismételd**, **Buktatók**, **Lektor**.

Fejléc minden leckében (a témakör címe szó szerint a `kerettanterv/temakorok.json` „gimnázium (4 évfolyamos)”, „11”
sávjának „Természettudomány” modulú sorából):
`tantárgy: Természettudomány · évfolyam: 11. · témakör: N. <témakör címe> · programok: <a 2. fejezet Programok oszlopa>`.

A spec minden leckében:
- `"sources": true`, `"maxWords": 55`;
- `"chem": true`, ahol kémiai képlet van (05, 06, 07, 16) – a `"math"` ilyenkor nem kell, a kettő együtt build-hiba;
- `"math": true`, ahol képlet vagy egyenlet van, és nincs kémiai képlet (14, 15, 17);
- `"review": [...]` a lektortábla szerinti leckékben (a kötelezőkben feltétlenül, az ajánlottakban is ajánlott).

**Adat-szabály minden leckére** (szerződés 15., 23., 25.):
- minden kiírt szám mellé a `.md` `### Adatok` sorában a forrás kerül: szerző/intézmény, cím, év, URL, a megnézés
  dátuma;
- a brief *(ellenőrizve)* számát is **magad nyitod meg újra**; ha nem találod ugyanazt, a forrásbeli értéket írod, és
  a `.md` végén `> tervjavítás:` sorban jelzed;
- *(ellenőrizendő)* szám forrás nélkül **nem kerül a vászonra**; modellparaméter „modell” bélyeggel mehet ki, ha a
  lépés kimondja, hogy modell.

### 01 · `01-kontrollcsoport` – Honnan tudjuk, hogy valami tényleg hat?

- **Fejléc:** `témakör: 1. A természet megismerése · programok: Biológia 6., Fizika 6., Kémia 3.`. Spec: `"sources": true`,
  `"maxWords": 55`, `"review": ["klinikai kutatásmódszertanban jártas orvos vagy biostatisztikus"]`.
- **Kerettanterv (szó szerint):**
  - TT1 tanulási eredmény: „ismeri a tudományos megismerés lényegét (objektivitás, reprodukálhatóság,
    ellenőrizhetőség, bizonyítottság), ezt szembeállítja a tudománytalan és áltudományos megközelítések ismérveivel
    (feltételezés, szubjektivitás, bizonyítatlanság), felismeri az áltudományosságra utaló jeleket;”; „tudatos
    stratégiaként alkalmazza a természettudományos vizsgálatok műveleteit, törekszik ezek minél szélesebb körű
    használatára;”;
  - TT1 fejlesztési feladat: „A hipotézisalkotás és annak megfigyelések, mérési adatok, kísérletezés útján történő
    bizonyítása vagy cáfolata, a következtetés és elméletalkotás módszereinek példák alapján történő elemzése,
    egységben való értelmezése”; fogalmak: „tudományos megfigyelés, kísérlet, modell”; javasolt tevékenység:
    „Horoszkópok összehasonlítása, ellentmondásaik kimutatása”;
  - Kémia 3. (Kémiai mítoszok nyomában): „érti a különbséget a tudományos és az áltudományos információk között, …”;
    javasolt tevékenység: „Érvelő beszélgetés a homeopátia kérdéskörében”;
  - Fizika 6. (A józan ész és a fizika…): „Az ellenőrizhetőség és megismételhetőség szerepének megértése a tudomány
    működésében”; fogalom: „megismételhetőség”;
  - Biológia 6. (Utak az egészséghez): „ismeri a népbetegség fogalmát, tudja ezek főbb formáit, statisztikai adatok
    elemzésével következtetéseket fogalmaz meg velük kapcsolatban;”.
- **Tanulási cél:** a diák lássa, hogy „bevettem, és jobban lettem” **nem bizonyíték**. A javulásnak három másik oka
  is lehet: a betegség magától múlik, regresszió az átlaghoz, placebohatás és torzított beszámoló. Ezeket csak
  egy **véletlenszerűen kiválasztott kontrollcsoport** és a **vakpróba** választja le. A homeopátiás hígításnál a
  diák kiszámolja, hogy egy tipikus hígításban az eredeti anyag molekulája várhatóan már nincs ott.
- **Tévhitek:**
  - „Ha sokan jobban lettek tőle, akkor hat.” A kezeletlen csoport is javulhat (természetes lefolyás, regresszió az
    átlaghoz).
  - „A placebo mindent meggyógyít.” A Cochrane-áttekintés szerint általában nincs fontos klinikai hatása; főleg a
    beteg által jelzett tünetekre (fájdalom, hányinger) hathat, és ott is nehéz elválasztani a torzított
    beszámolótól.
  - „Ha a kutató tudja, ki kapta a szert, az nem számít.” A várakozás befolyásolja a mérést és a beszámolót → vakpróba,
    kettős vak.
  - „Hígítással erősebb lesz.” A hígítás fizikai következménye számolható (Avogadro-szám).
- **Kulcsvizuál:** **kísérleti aréna**. 200 kitalált beteg-pötty („kitalált” bélyeg) egy tünetpontszám szerint.
  - Csak a „legrosszabb napon” orvoshoz fordulók kerülnek a vizsgálatba; a következő mérésnél a csoport átlaga
    magától javul (**regresszió az átlaghoz**: a pontszám = tartós állapot + napi ingadozás, seedelt zaj).
  - Kettéosztás sorsolással: kezelt ↔ kontroll; a két hisztogram egymás alatt; a különbség az igazi hatás.
  - Kapcsoló: „a kutató választ” ↔ „sorsolás” – a kutató a „reményteljesebbeket” teszi a kezelt csoportba, és
    kamu hatás jelenik meg.
- **„Wow”:** a hatás nélküli „szer” a kezelt csoportban látványos javulást mutat – aztán bekapcsol a kontrollcsoport,
  és ugyanakkora javulás látszik ott is.
- **Lépésvázlat:**
  1. *Tippelj!* Egy szert a „legrosszabb napjukon” lévő betegek kapnak, és egy hét múlva 70 %-uk jobban van. Hat-e?
     (igen / nem / nem tudni).
  2. A kitalált vizsgálat: a pöttyök a tünetpontszám szerint; „bevette → jobban lett” (a hatás nélküli szerrel).
  3. Honnan jön a javulás? A pontszám = tartós állapot + napi ingadozás; aki ma a legrosszabb, holnap várhatóan
     kevésbé rossz – **regresszió az átlaghoz** (Barnett et al. 2005).
  4. Kontrollcsoport: sorsolással két csoport; mindkettő javul. A különbség (0) az igazi hatás.
  5. Tévhit-lépés: „a kutató választ” kapcsoló – a kiválasztás torzít; a **véletlen besorolás** kiegyenlíti.
  6. Placebo és vakpróba: a beteg és a mérő nem tudja, ki mit kapott (kettős vak); a Cochrane-eredmény egy
     kártyán, pontos megfogalmazással.
  7. Hígítás: 1 mol anyag, százszoros hígítás lépésenként (C-skála); a molekulaszám várható értéke log-skálán; a
     12. lépésnél (12C = 10⁻²⁴) már < 1. Mellette a hivatalos szakmai értékelés (NHMRC 2015), forrással.
  8. A horoszkóp vakpróbája, kitalált példán: ha a leírásokat név nélkül kell a saját jegyhez párosítani, a
     találat a véletlen szintjén marad („kitalált adat”; valódi vizsgálatra csak forrással – 7.3).
  9. Összefoglaló: a „bizonyíték-létra” képe – egyedi eset → előtte-utána → kontrollcsoport → sorsolás → vak →
     megismétlés.
- **Tippelj előbb!** (1. lépés): három gomb; a feloldás a 4. lépésben („nem tudni – kontroll nélkül nem dönthető el”).
- **Interaktív:**
  - „sorsolás ↔ a kutató választ” kapcsoló (5);
  - a csoportlétszám-csúszka (10–200): kis mintánál a különbség véletlenül is nagy lehet (seedelt, zárt képlet);
  - hígítási csúszka (1C–30C) a molekulaszámmal (7).
- **Adatok:**
  - regresszió az átlaghoz: definíció és ajánlás *(ellenőrizve)* – Barnett, van der Pols & Dobson: „Regression to the
    mean: what it is and how to deal with it”, Int J Epidemiol 2005;34(1):215–220, PMID 15333621;
  - placebo: Hróbjartsson & Gøtzsche, Cochrane CD003974.pub3 (2010), 234 vizsgálat; a következtetés szó szerint
    („We did not find that placebo interventions have important clinical effects in general. However, in certain
    settings placebo interventions can influence patient-reported outcomes, especially pain and nausea…”)
    *(ellenőrizve)* – PMID 20091554; a vásznon **saját fordításban**, a fordítás jelölésével;
  - Avogadro-állandó: 6,022 140 76 · 10²³ mol⁻¹, pontos érték (SI 2019) *(ellenőrizve)* – NIST CODATA,
    https://physics.nist.gov/cgi-bin/cuu/Value?na;
  - 12C = 100¹² = 10²⁴-szeres hígítás → 1 mol-ból várhatóan ≈ 0,6 molekula *(saját számolás)*; 30C-nél ≈ 6 · 10⁻³⁷
    *(saját számolás)*;
  - NHMRC (Ausztrália) 2015-ös állásfoglalása a homeopátiáról, szó szerint *(ellenőrizendő – a szerver 2026-12-16-án
    nem válaszolt)*: https://www.nhmrc.gov.au/about-us/publications/homeopathy; ha a gyártó sem éri el, a lépés a
    hígítási számolással megáll, és a `.md` megjegyzésben jelzi;
  - a horoszkóp vakpróbájára valódi vizsgálat (pl. Carlson 1985, Nature) *(ellenőrizendő)* – forrás nélkül csak a
    kitalált példa marad.
- **Modulok:** TtTipp, MatRand (seedelt sorsolás, `R.track`), BioPlot (két hisztogram, log-tengely a hígításhoz).
  `JELÖLT`: `TtTrial` (kísérleti aréna), `TtDilute` (hígítási sor) – 4.3.
- **Ne ismételd:** biológia 9–10/14 (szűrés, Bayes) – csak `> megjegyzés:`; matematika 9–10/15 (valószínűség) –
  hivatkozás.
- **Buktatók:**
  - Nincs betegség-, gyógyszer- vagy márkanév; a „szer” kitalált („X szer”).
  - A homeopátiánál **a fizikai tény és a hivatalos értékelés** szerepel; nincs gúny, nincs „aki hisz benne…”.
  - A Cochrane-következtetés árnyalt: nem „a placebo semmi”, hanem „általában nincs fontos klinikai hatása”; a
    lecke ezt így adja vissza.
  - A regresszió az átlaghoz a **kiválasztásból** jön (a legrosszabb napon belépők); a lecke ezt képben mutatja.
- **Lektor:** kötelező (klinikai kutatásmódszertan / biostatisztika).

### 02 · `02-mrns-vakcina` – Hogyan lett egy elutasított ötletből Nobel-díj?

- **Fejléc:** `témakör: 1. A természet megismerése · programok: Biológia 6., Biológia 11., Kémia 4.`. Spec:
  `"sources": true`, `"maxWords": 55`, `"review": ["immunológus vagy molekuláris biológus"]`.
- **Kerettanterv (szó szerint):**
  - TT1 tanulási eredmény: „nagyobb bizalommal fordul a tudomány, a tudósok és a tudományos bizonyítékokra
    alapozott tudás felé;”; „elfogadja és példákkal igazolja, hogy a tudományos elméletek igazsága csak az adott kor és
    társadalom összefüggésében értelmezhető, az újabb adatok, ismeretek alapján új elméletek születhetnek;”;
  - Kémia 4. (Utazás a Nobel-díj körül): „érti, hogy egy sikeres kutatási eredmény sokszor hosszú évek egyéni és
    csapatmunkájának a gyümölcse;”; „példákat mond magyar Nobel-díjasokra, nagy vonalakban ismeri az elismert
    eredményüket;”;
  - Biológia 6.: „érti és elfogadja az egyén lehetőségeit és felelősségét a leggyakoribb fertőző megbetegedések
    megelőzésében, tájékozott a védőoltások fontosságáról és az antibiotikumok helyes használatáról;”;
  - Biológia 11.: „ismerje fel, hogy a biológia tudományának robbanásszerű fejlődése a közeli és távolabbi jövőben
    az életünk számos területét fogja befolyásolni;”.
- **Tanulási cél:** a diák értse, **mi volt a probléma** (a sejtbe juttatott idegen mRNS gyulladásos riasztást vált
  ki, és gyorsan lebomlik), **mi volt a felfedezés** (a módosított nukleozid – pl. pszeudouridin – beépítésével a
  riasztás elmarad, a fehérjetermelés nő), és **miért tartott évtizedekig** (alapkutatás, elutasítások, csapatmunka).
  Lássa: az mRNS a sejtplazmában működik, a sejtmagba nem jut be, és lebomlik.
- **Tévhitek:**
  - „Az mRNS-vakcina megváltoztatja a DNS-t.” Az mRNS a citoplazmában fordítódik le, a sejtmagba nem jut, és lebomlik
    (forrással, lektorral).
  - „Gyorsan, egy év alatt találták ki.” A kulcseredmény 2005-ös; az alapkutatás az 1990-es évekre megy vissza.
  - „A Nobel-díjat a vakcináért adták.” A Nobel-bizottság indoklása a **nukleozidbázis-módosítással kapcsolatos
    felfedezésekről** szól, amely lehetővé tette a vakcinák kifejlesztését.
- **Kulcsvizuál:** **a riasztó és a kód.**
  - Egy sejt (BioCell) membránnal, citoplazmával, sejtmaggal; egy mRNS-szál (gyöngysor, nukleozidonként szín) lipid
    burokban érkezik.
  - Módosítatlan szálnál a sejt „riasztója” (TLR-receptor, sematikus) jelez → gyulladásjel, a szál lebomlik.
  - Kapcsoló: uridin → pszeudouridin; a riasztó nem jelez, a riboszómán fehérje (tüskefehérje sematikusan, BioProt)
    készül, a sejt felszínén megjelenik → az immunrendszer **megtanulja**.
  - Alul egy idősáv 1990-től 2023-ig: a kutatás állomásai.
- **„Wow”:** egyetlen kapcsoló – egy „betű” lecserélése – és a riasztás elhallgat, a fehérjegyár beindul.
- **Lépésvázlat:**
  1. *Tippelj!* Mennyi idő telt el a kulcsfelfedezés közlése és a Nobel-díj között? (csúszka 1–30 év).
  2. Mit csinál az mRNS? DNS → mRNS → fehérje, a sejt saját folyamata (hivatkozás: biológia 9–10/03).
  3. Az ötlet: vigyük be a „receptet” kívülről – a sejt fehérjét készít, az immunrendszer megtanulja felismerni.
  4. A probléma: az idegen mRNS-t a sejt riasztója (Toll-szerű receptor) felismeri → gyulladás, gyors lebomlás.
  5. A felfedezés (2005): módosított nukleozidok (pl. pszeudouridin) → a riasztás elmarad (Karikó et al. 2005).
  6. A következmény (2008): a pszeudouridines mRNS-ről több fehérje készül (Karikó et al. 2008). Csomagolás lipid
     nanorészecskében (*ellenőrizendő* részletek, lektor).
  7. Tévhit-lépés: „megváltoztatja a DNS-t?” – a szál útja a vásznon: citoplazma, riboszóma, lebomlás; a sejtmag
     zárva marad.
  8. A hosszú út: idővonal (alapkutatás, közlések, 2020–21 vakcinák, 2023 Nobel); a Nobel-indoklás saját
     fordításban.
  9. Összefoglaló: a sejt, a két szál (módosítatlan ↔ módosított), a riasztó és a fehérje egy képen.
- **Tippelj előbb!** (1): csúszka; a feloldás a 8. lépésben (2005 → 2023: 18 év, *saját számolás*).
- **Interaktív:**
  - uridin ↔ pszeudouridin kapcsoló (5–7): a riasztás és a fehérjetermelés zárt képletű animációja;
  - az idővonal kártyái kattintásra kinyílnak (8).
- **Adatok:**
  - Karikó K, Buckstein M, Ni H, Weissman D: „Suppression of RNA recognition by Toll-like receptors: the impact of
    nucleoside modification and the evolutionary origin of RNA”, Immunity 2005;23(2):165–175,
    doi:10.1016/j.immuni.2005.06.008 – a módosított nukleozidok (m5C, m6A, m5U, s2U, pszeudouridin) „ablates
    activity” *(ellenőrizve)*;
  - Karikó et al. 2008, Mol Ther 16:1833–1840: a pszeudouridines mRNS-ről több fehérje készül, és nem immunogén
    *(ellenőrizve)* – PMC2775451;
  - Nobel-díj, élettani vagy orvosi, 2023. október 2.: Karikó Katalin és Drew Weissman, „for their discoveries
    concerning nucleoside base modifications that enabled the development of effective mRNA vaccines against
    COVID-19” *(ellenőrizve)* – https://www.nobelprize.org/prizes/medicine/2023/press-release/; a vásznon saját
    fordítás;
  - Karikó Katalin születési helye, éve, pályája (Szeged, Pennsylvaniai Egyetem) *(ellenőrizendő)* – csak a Nobel-
    életrajzból;
  - „az mRNS nem jut a sejtmagba, és néhány nap alatt lebomlik” *(ellenőrizendő)* – közegészségügyi forrásból
    (pl. ECDC, CDC, NNGYK), lektorral;
  - a vakcinák engedélyezési dátumai *(ellenőrizendő)* – ha nem kell, hagyd el (az idővonalon elég „2020–21”).
- **Modulok:** TtTipp, TortTimeline (idővonal), BioCell (sejt), BioProt (fehérje). `JELÖLT`: `TtMrna` (mRNS-szál,
  nukleozid-gyöngyök, riasztó, riboszóma) – 4.3.
- **Ne ismételd:** biológia 9–10/03 (DNS → fehérje), 9–10/11 (immunválasz), biológia 7–8/16 (járvány, nyájimmunitás)
  – csak hivatkozás.
- **Buktatók:**
  - Nincs márkanév, gyártó, oltási ajánlás, járványügyi vita; a betegségnevet a Nobel-indoklás idézete tartalmazza,
    a lecke máshol „koronavírus-járvány” szóval él, ha kell.
  - Élő tudósoktól (Karikó, Weissman) **nincs szó szerinti idézet** a vásznon; a pályájuk parafrázis, forrással.
  - A TLR-ábra sematikus („vázlat” bélyeg); a pontos receptorok (TLR3, TLR7, TLR8) csak a `.md` megjegyzésében.
- **Lektor:** kötelező (immunológus vagy molekuláris biológus).

### 03 · `03-aral-to` – Hová tűnt az Aral-tó?

- **Fejléc:** `témakör: 2. Az ember környezetformáló tevékenysége · programok: Biológia 3., Földrajz 6., Kémia 5.`.
  Spec: `"sources": true`, `"maxWords": 55`, `"review": ["hidrológus"]` (ajánlott).
- **Kerettanterv (szó szerint):**
  - TT2 tanulási eredmény: „néhány konkrét példán keresztül elemzi az emberi civilizáció fejlődése és
    környezetátalakító tevékenysége közötti összetett kapcsolatok történeti vonatkozásait (közlekedés, szállítás,
    hadviselés, vízhasználat);”; „források segítségével feldolgoz és bemutat egy-egy aktuális nemzetközi vagy hazai,
    bányászat, ipar, közlekedés vagy mezőgazdasági eredetű környezeti káreseményt, értékeli következményeit és
    kármentesítési, rekultivációs lehetőségeit.”; fogalmak: „öntözéses gazdálkodás, élelmiszer-termelés”;
  - Földrajz 6. (A víz mint erőforrás…): javasolt tevékenység: „Műholdfelvételek segítségével a felszíni vizek és
    vízkészletek időbeli változásának összehasonlító vizsgálata az éghajlatváltozás tükrében (például: Aral-tó,
    gleccserek)”; fogalmak: „öntözővíz, … vízgazdálkodás, … vízlábnyom, vízhiány”;
  - Biológia 3.: „megérti, miért globális probléma az édesvízhiány, a vizek szennyezettsége, …”;
  - Kémia 5.: „A tiszta víz problémája”.
- **Tanulási cél:** a diák lássa, hogy egy lefolyástalan tó területe **egyensúly**: a beáramló víz = a felszínről
  elpárolgó víz (mínusz a csapadék). Ha a beáramlást elvezetik (öntözés), a tó addig zsugorodik, amíg a kisebb felszín
  párolgása az új beáramlással egyenlő – **nem ürül ki magától teljesen, de nem is áll meg azonnal**. A só marad →
  a sótartalom nő; a kiszáradt mederből sós por. A gát (2005) az északi részt visszaemelte.
- **Tévhitek:**
  - „A tó azért tűnt el, mert kevesebb eső esett.” A fő ok a folyók vizének öntözésre elvezetése (Micklin 2007,
    *részben*).
  - „Ha elzárják a folyót, a tó azonnal eltűnik.” Évtizedekig zsugorodik, egy új egyensúly felé.
  - „Ami elpárolog, az a sóval együtt megy el.” A só a tóban marad; a sótartalom többszörösére nő.
- **Kulcsvizuál:** **a tó mint mérleg.**
  - Bal oldalon vázlatos felülnézet (dátumozott sokszögek, „vázlatos” bélyeg); jobbra metszet a mederről
    (terület–mélység görbe).
  - FoldBudget: beáramlás (két folyó) → tó → párolgás; a beáramlás-csúszka; a tó szintje és területe egy év-tengelyen
    (FoldChart).
  - A sótartalom színezi a vizet (édes → sós skála).
- **„Wow”:** a beáramlás-csúszkát lehúzva a tó évtizedek alatt zsugorodik, és pontosan ott áll meg, ahol a párolgás
  egyenlő a maradék beáramlással.
- **Lépésvázlat:**
  1. *Tippelj!* Az 1960-as területének hány százaléka maradt meg a tónak a 2000-es évekre?
  2. Hol van, mi táplálja: két folyó, lefolyás nincs (vázlatos térkép).
  3. A mérleg: beáramlás = párolgás · terület (− csapadék). Egyensúlyi terület = beáramlás ÷ (párolgás −
     csapadék) – *modell*.
  4. Öntözés: a beáramlás egy részét gyapot- és rizsföldekre vezetik; a csúszkával a diák „öntöz”.
  5. A zsugorodás: a szint és a terület a modellben (FoldBudget, rögzített lépés) és a mért adatok (forrással).
  6. Tévhit-lépés: a só marad – a sótartalom a térfogattal fordítottan nő; ökológiai következmény (halászat).
  7. Vízlábnyom: mennyi öntözővíz kell egy pólóhoz? *(ellenőrizendő; forrás nélkül kihagyandó)* – a kapocs a
     fogyasztáshoz.
  8. Rekultiváció: a Kokarali-gát (2005), az északi rész szintje emelkedik; a déli keleti medence 2014-ben kiszáradt.
  9. Összefoglaló: a mérleg képe – három állapot (1960, 2014, a gát után az északi rész) egymás mellett.
- **Tippelj előbb!** (1): csúszka 0–100 %; feloldás az 5. lépésben (a forrásbeli érték, pl. „−74 %” → 26 % maradt –
  *részben*).
- **Interaktív:** beáramlás-csúszka (0–100 % a természetes értékből) → új egyensúlyi terület és a zsugorodás
  időgörbéje (zárt képlet vagy előre futtatott FoldBudget); gát-kapcsoló (8).
- **Adatok:**
  - Micklin 2007, Annu Rev Earth Planet Sci 35:47–72 (absztrakt): a szint 23 m-t esett, a terület 74 %-kal, a
    térfogat 90 %-kal csökkent, a sótartalom 10-ről több mint 100 g/l-re nőtt; a kiszáradás az 1960-as évek elején
    kezdődött *(részben – csak az absztrakt; a cikk zárt)*;
  - NASA Earth Observatory, „World of Change: Aral Sea”: egykor a világ negyedik legnagyobb tava; a kazah gát
    2005-ben készült el; az északi rész szintje jelentősen emelkedett; 2014-ben a déli rész keleti medencéje teljesen
    kiszáradt *(ellenőrizve)* – https://science.nasa.gov/earth/earth-observatory/world-of-change/aral-sea;
  - 1960-as terület (≈ 67–69 ezer km²), térfogat (≈ 1080–1100 km³), szint (≈ 53 m), beáramlás (≈ 50–60 km³/év),
    párolgás (≈ 1 m/év) *(ellenőrizendő)* – a modellparamétereket a gyártó a Micklin-cikkből vagy más
    tudományos forrásból veszi; ha nincs, „modell” bélyeggel, kerekített, kitalált értékekkel számol, és nem írja ki
    valódi adatként;
  - egyensúlyi terület a modellben *(saját számolás)*, `L.checks()`.
- **Modulok:** TtTipp, FoldBudget v1.1 (vízmérleg), FoldChart (idősor). `JELÖLT`: `TtBasin` (felülnézet ↔ metszet,
  terület–mélység görbe, sótartalom-szín) – 4.3.
- **Ne ismételd:** földrajz 7–8/09 polder (FoldBudget-mérleg) – más rendszer, hivatkozás; földrajz 9–10/06 felszín
  alatti víz – hivatkozás.
- **Buktatók:**
  - Nincs ország- vagy kormányhibáztatás; a döntés történeti tény („a szovjet tervgazdaság öntözési programja”),
    értékelés nélkül.
  - Műholdkép nincs (licenc): saját vázlat, dátumozott sokszögekkel.
  - A modell egyszerű (nincs talajvíz, változó párolgás); a lépés kimondja.
- **Lektor:** ajánlott (hidrológus).

### 04 · `04-utaskilometer` – Mennyi energia kell egy kilométerhez?

- **Fejléc:** `témakör: 3. Nyersanyagok, energiaforrások · programok: Fizika 7., Földrajz 4., Kémia 1.`. Spec:
  `"sources": true`, `"maxWords": 55`, `"review": ["energetikus vagy közlekedésmérnök"]` (ajánlott).
- **Kerettanterv (szó szerint):**
  - TT3 tanulási eredmény: „**az energiagazdálkodással összefüggő problémák elemzésében figyelembe veszi a
    hatékonyság, takarékosság lehetőségeit is;**” (a forrásban félkövér); fogalom: „energiagazdálkodás”;
  - TT8 javasolt tevékenység: „A hagyományos és az elektromos autó hatásfokának összehasonlítása megadott műszaki
    paraméterek alapján, egy autó hatásfokának becslése”;
  - Fizika 7. (Ahogy a fizika a múltat alakította): „A szárazföldi közlekedés fejlődése a lovaskocsitól az elektromos
    autóig”; javasolt tevékenység: „A megadott műszaki paraméterek alapján egy autó hatásfokának becslése, a
    hagyományos és az elektromos autó hatásfokának összehasonlítása”;
  - Földrajz 4.: „összehasonlítja a közlekedési-szállítási módok, illetve a turizmus különböző típusainak
    gazdasági-környezeti sajátosságait, összefüggéseit;”;
  - Kémia 1.: „érveket sorakoztat fel a hagyományos és az alternatív üzemanyagok alkalmazása mellett és ellen;”.
- **Tanulási cél:** a diák lássa a **hatásfok** és a **kihasználtság** szerepét. Ugyanaz a jármű utaskilométerre
  vetítve sokszor jobb vagy rosszabb attól függően, hányan ülnek benne. A villanyautó a keréknél sokkal jobb
  hatásfokú, de a teljes kép az áram előállításától függ.
- **Tévhitek:**
  - „A busz mindig jobb, mint az autó.” Félig üres busz és teli autó összevethető; az átlagértékek kihasználtsággal
    számolnak.
  - „A villanyautó nulla kibocsátású.” A keréknél nincs kipufogó, de az áramnak forrása van; a különbség az
    áramkeveréktől függ.
  - „A benzin energiájának nagy része hajtja az autót.” A belső égésű motorban az energia nagyobb része hő.
- **Kulcsvizuál:** **energiafolyam-sáv (Sankey)** és **utaskilométer-oszlopok.**
  - Sankey: 100 egység a tartályban / a hálózatból → veszteségágak (hő, súrlódás, állásidő) → a keréknél; két
    jármű egymás alatt.
  - Oszlopdiagram (MatChart): g CO₂e / utaskm módok szerint; az autónál utasszám-csúszka (1–5), az oszlop élőben
    változik.
- **„Wow”:** egy autó négy utassal az oszlopdiagramon a busz mellé csúszik; egy utassal a belföldi repülő felé.
- **Lépésvázlat:**
  1. *Tippelj!* Egy átlagos benzines autó a tankolt energia hány százalékát juttatja a kerékre? (csúszka).
  2. Energiafolyam: benzines autó (Sankey); a veszteség hő.
  3. Villanyautó: a hálózattól a kerékig (Sankey); a fékezési energia egy része visszanyerhető.
  4. Az erőmű is számít: a villanyautó „mögé” kapcsolható erőművi keverék (*modell*, két szélső állás: fosszilis
     ↔ alacsony kibocsátású) – a lecke nem nevez meg országot.
  5. Utaskilométer: módok oszlopdiagramja (busz, távolsági busz, vonat, villamos, belföldi repülő, autó) –
     forrás, év.
  6. Tévhit-lépés: az autó utasszám-csúszkája – az oszlop a kihasználtsággal osztódik.
  7. Hatásfok-becslés a kerettanterv szerint: egy kitalált autó műszaki adataiból (fogyasztás, teljesítmény,
     sebesség) a diák kiszámolja a hatásfokot (*saját számolás*, „kitalált adat”).
  8. Összefoglaló: a Sankey és az oszlopok egy képen; „kevesebb energia / km = hatásfok × kihasználtság”.
- **Tippelj előbb!** (1): csúszka 0–100 %; feloldás a 2. lépésben (a forrás tartománya).
- **Interaktív:** utasszám-csúszka (6); áramkeverék-kapcsoló (4); a kitalált autó adatai csúszkán (7).
- **Adatok:**
  - utaskm-tényezők, UK DESNZ „Greenhouse gas reporting: conversion factors 2026” (2026. jún. 11., javított
    táblázat 2026. júl.), közvetlen kibocsátás, WTT nélkül, g CO₂e/utaskm *(ellenőrizve)*: belföldi repülő 135,5
    (sugárzási kényszerrel 229,3); helyi busz átlag 101,5; távolsági busz 39,5; vasút (országos) 30,9;
    villamos/könnyűvasút 21,2 –
    https://www.gov.uk/government/publications/greenhouse-gas-reporting-conversion-factors-2026; **brit adat**, a
    vásznon a forrás országával;
  - átlagos autó, g CO₂e/járműkm *(ellenőrizve, ugyanott)*: benzines 161,5; dízel 172,7; hibrid 129,6; akkumulátoros
    villany (brit hálózat) 29,5;
  - átlagos utasszám ≈ 1,5 fő/autó *(ellenőrizve)* – EEA „Transport and environment report 2020 – Train or plane?”
    („With average car occupancy levels at around 1.5 people…”);
  - utaskm-érték 1,5 fővel (benzines ≈ 108, villany ≈ 20 g/utaskm) *(saját számolás)*;
  - hatásfok: benzines ≈ 12–30 %, villanyautó > 77 % a hálózattól a kerékig *(ellenőrizendő – a fueleconomy.gov
    2026-12-16-án nem volt elérhető)*: https://www.fueleconomy.gov/feg/evtech.shtml; forrás nélkül a lecke
    tartományt sem ír, csak a kitalált autó számolását;
  - a Sankey ágainak arányai *(ellenőrizendő)* – csak forrással; különben „modell” bélyeggel, kerek számokkal.
- **Modulok:** TtTipp, MatChart (oszlopok). `JELÖLT`: `TtSankey` (energiafolyam-sáv, ágak, arány-felirat) – 4.3.
- **Ne ismételd:** földrajz 7–8/06 áram (áramkeverék óránként, akkumulátor) – csak hivatkozás; termeszettudomany
  5–6/14 energia – hivatkozás; fizika 7–8/04 lendület, rakéta – nem kapcsolódik.
- **Buktatók:**
  - Nincs autómárka, nincs típus, nincs „ezt vedd”.
  - A brit tényezők nem magyar értékek; a lecke kimondja, hogy az áramkeverék országonként eltér.
  - A repülőnél a sugárzási kényszerrel és nélküle is szerepel az érték, a különbség magyarázatával.
- **Lektor:** ajánlott (energetikus vagy közlekedésmérnök).

### 05 · `05-erc-telefon` – Mitől lesz egy kőzetből érc?

- **Fejléc:** `témakör: 3. Nyersanyagok, energiaforrások · programok: Földrajz 1., Földrajz 7., Kémia 5.`. Spec:
  `"sources": true`, `"maxWords": 55`, `"chem": true`, `"review": ["geológus (ércteleptan)"]` (ajánlott).
- **Kerettanterv (szó szerint):**
  - TT3 tanulási eredmény: „ismeri napjaink legjelentősebb ipari nyersanyagait (ércek és nemércek) és fosszilis
    energiahordozóit, **érti a felhasználásukhoz kapcsolódó gazdasági és technológiai összefüggéseket;**”; „**érti a
    másodlagos nyersanyagok felhasználásának fenntarthatósági, környezeti előnyeit, példákkal igazolja ennek
    technológiai lehetőségeit és korlátait.**”; fejlesztési feladat: „A 21. századi technológiák kulcsfontosságú
    alapanyagai, a járműgyártás, a félvezetőipar nyersanyagszükséglete, környezeti hatása (pl. Li, ritkaföldfémek
    stb.)”; fogalmak: „nyersanyag, másodlagos nyersanyag, érc, … újrahasznosítás, körfolyamat”;
  - Földrajz 1.: „Szemléletformálás erősítése az ipar fejlődése során változó nyersanyagigények felismerése kapcsán:
    a 21. században újabb és újabb kőzetek válnak érccé”; „Ipari nyersanyagok: ércek és nemércek. Összefüggésekben
    történő gondolkodás fejlesztése a kőzetek kémiai összetétele, a technológia fejlettsége és a gazdasági környezet
    között”; javasolt tevékenység: „Mobiltelefonban lévő elemeket hordozó ásványok és kőzetek felkutatása,
    előfordulási helyük és gyakoriságuk”;
  - Földrajz 7.: „A hulladék által okozott környezeti problémák és egészségkárosító folyamatok megismerése, …”;
  - Kémia 5.: „életciklus-elemzéseket végez néhány, a mindennapokban használt termék esetében;”; fogalom:
    „életciklus-elemzés, tervezett elavulás”.
- **Tanulási cél:** a diák értse, hogy az **érc gazdasági fogalom**: az a kőzet, amelyből az adott áron és
  technológiával megéri kinyerni a fémet. Ha az ár nő vagy a technológia javul, a **határérték-ércminőség** lejjebb
  csúszik, és korábbi meddő érccé válik – közben egy tonna fémhez egyre több kőzetet kell kitermelni (több energia,
  több meddő). A kidobott telefon **gazdagabb „érc”**, mint sok bánya kőzete (városi bányászat).
- **Tévhitek:**
  - „Az érc egy különleges kőzetfajta.” Az érc fogalma a kinyerés gazdaságosságától függ.
  - „Elfogynak a fémek, mint a hordóból a víz.” A kitermelhető készlet az ártól és a technológiától függ; a
    korlát inkább energia, víz és meddő.
  - „A telefonban alig van fém, nem éri meg.” Tonnára vetítve az elektronikai hulladék aranytartalma nagyobb, mint
    sok bányáé (forrással).
- **Kulcsvizuál:**
  - **kőzetblokk** pöttyökkel (fémes szemcsék ritkán szórva, seedelt); a határvonal-csúszka (ár × technológia)
    kijelöli, mely blokkok „érc” – a színezés élőben vált;
  - **„meddőhegy”**: 1 tonna fémhez szükséges kőzet tömege az ércminőség függvényében (log-tengely, BioPlot);
  - **periódusos rendszer** (KemPSE): egy telefon elemei kiemelve; kattintásra az elem fő ásványa (csak forrással).
- **„Wow”:** a csúszka egy kis mozdulatára a fél hegy „érccé” válik – és mellette a meddőhegy is megtöbbszöröződik.
- **Lépésvázlat:**
  1. *Tippelj!* Egy tonna kidobott telefonban vagy egy tonna tipikus aranyérces kőzetben van több arany?
  2. Mi van egy telefonban? KemPSE: kiemelt elemek (réz, arany, ezüst, palládium, lítium, kobalt, ritkaföldfémek –
     a lista forrással).
  3. Mitől érc a kőzet? Kőzetblokk és határvonal; ár- és technológia-csúszka (*modell*, „kitalált adat”).
  4. Csökkenő ércminőség: a rézércek átlagos fémtartalma csökken (Calvo et al. 2016, forrással).
  5. Tévhit-lépés: „elfogy?” – a meddőhegy-görbe: fele akkora ércminőség = kétszer annyi kőzet egy tonna fémhez
     (*saját számolás*).
  6. Városi bányászat: 1 tonna telefon ↔ 1 tonna érc aranytartalma (USGS 2006); e-hulladék világszinten és a
     dokumentáltan begyűjtött rész (Global E-waste Monitor 2024).
  7. Körfolyamat: lineáris (bánya → termék → lerakó) ↔ kör (begyűjtés, szétválasztás, visszanyerés) – a korlátok
     (keverék, kis mennyiség, energia) egy-egy kártyán.
  8. Összefoglaló: kőzetblokk + telefon + kör egy képen.
- **Tippelj előbb!** (1): két gomb; a feloldás a 6. lépésben.
- **Interaktív:** ár- és technológia-csúszka (3); ércminőség-csúszka a meddőhegyre (5); KemPSE-cellák kattintásra (2).
- **Adatok:**
  - Calvo, Mudd, Valero & Valero 2016, „Decreasing Ore Grades in Global Metallic Mining…”, Resources 5(4):36: a vizsgált
    bányák súlyozott réz-ércminősége 2003 és 2013 között kb. 25 %-kal csökkent *(ellenőrizve)* –
    https://www.mdpi.com/2079-9276/5/4/36/htm;
  - a „XX. század eleje ≈ 2 % → ma ≈ 0,6–0,7 %” rézérc-sor *(ellenőrizendő – Mudd & Jowitt 2018, Economic Geology, nem
    volt elérhető)*;
  - USGS Fact Sheet 2006-3097 (Sullivan): 1 tonna elhasznált mobiltelefonban (akku nélkül) ≈ 300 g arany, 3,14 kg
    ezüst, 140 kg réz, 130 g palládium; kb. 2005-ös adatok *(ellenőrizve)* –
    https://pubs.usgs.gov/fs/2006/3097/fs2006-3097.pdf; a vásznon a forrás évével;
  - aranyérc tipikus fémtartalma (g/t) *(részben – Calvo et al. 2016: a vizsgált bányák átlaga ≈ 5,26 g/t; országos
    átlagok 2,65–9,83 g/t Mudd nyomán)*; a „ma ≈ 1 g/t” *(ellenőrizendő)*;
  - Global E-waste Monitor 2024 (UNITAR/ITU): 2022-ben 62 millió tonna e-hulladék; ennek 22,3 %-át dokumentáltan
    gyűjtötték be és hasznosították újra *(ellenőrizve)* – https://ewastemonitor.info/the-global-e-waste-monitor-2024/;
  - a telefon elemlistája *(ellenőrizendő)* – tudományos vagy hivatalos forrásból (pl. USGS, EU kritikus nyersanyag
    jelentés).
- **Modulok:** TtTipp, KEM_ELEMEK, KemPSE (periódusos rács), BioPlot (log-tengely). `JELÖLT`: `TtOre` (kőzetblokk
  pöttyökkel, határvonal, meddőhegy) – 4.3.
- **Ne ismételd:** kémia 7–8/14 kőolaj – nem kapcsolódik; földrajz 9–10/12 globalizáció – hivatkozás (ellátási lánc).
- **Buktatók:**
  - Nincs cég-, márka-, bánya- vagy országrangsor; a nyersanyag-konfliktusokról csak egy mondat, minősítés nélkül.
  - A „kitalált” kőzetblokk és a valódi adat a vásznon is elválik.
  - Fémek vegyjele `"chem"` jelöléssel; ásványképlet csak forrással.
- **Lektor:** ajánlott (geológus, ércteleptan).

### 06 · `06-klimamodell` – Ha az időjárást két hétre sem lehet előre jelezni, az éghajlatot hogyan?

- **Fejléc:** `témakör: 4. Változó éghajlat · programok: Biológia 11., Fizika 1., Földrajz 5., Kémia 5.`. Spec:
  `"sources": true`, `"maxWords": 55`, `"chem": true`, `"review": ["klimatológus / légkörfizikus"]`.
- **Kerettanterv (szó szerint):**
  - TT4 tanulási eredmény: „**érti az éghajlat várható alakulását vizsgáló számítógépes klímamodellek működését, főbb
    elemeit, elfogadja, hogy ezek eredményei valószínűségi jellegűek;**”; „**vizsgálja a Föld éghajlatának hosszabb és
    rövidebb időtávú, természetes jellegű változását, felismeri, hogy az emberi tevékenységből is következhet
    éghajlatváltoztató hatás;**”; „**tényekre alapozottan, több szempontú gondolkodással vizsgálja a globális
    környezeti problémákat, tartózkodik az egyoldalú véleményalkotástól, törekszik az álhírek, manipulatív közlések
    veszélyeinek felismerésére;**”;
  - TT4 fejlesztési feladat: „Az időjárás és az éghajlatváltozás előrejelzési módszereinek összehasonlítása, a
    valószínűségi gondolkodás fejlesztése, a nemzetközi tudományos összefogás szerepének értékelése”; fogalom:
    „**klímamodell**”; javasolt tevékenység: „A számítógépes klímamodellek természeti összetevőinek (alrendszereinek)
    azonosítása, a növekvő összetettség felismerése”;
  - TT8 fejlesztési feladat: „A számítógépes klímamodellek összetevőinek folyamatos bővülése, a szimulációk
    valószínűségi előrejelzései különféle társadalmi és gazdasági forgatókönyvek esetén”;
  - Biológia 11.: „példák elemzése alapján megérti és elfogadja, hogy a modelleken alapuló előrejelzés természeténél
    fogva valószínűségi jellegű, és a modellek bonyolultsága is korlátozott;”;
  - Földrajz 5.: „Az összefüggésekben való gondolkodás fejlesztése az éghajlatváltozás (természetes és antropogén)
    okainak értelmezése kapcsán”;
  - Fizika 1.: „a klímaváltozással kapcsolatos ismereteket gyűjt.”;
  - Kémia 5.: „ismeri a globális klímaváltozás következményeit, …”.
- **Tanulási cél:** a diák értse a különbséget:
  - **időjárás** – egy kaotikus rendszer **pillanatnyi állapota**; kis kezdeti eltérés napok alatt felnő, a gyakorlati
    előrejelzési határ kb. 10 nap;
  - **éghajlat** – ugyanennek a rendszernek a **statisztikája**; az energiamérleg megváltozására kiszámíthatóan
    reagál.

  Lássa, hogyan dönt a modell az okokról (attribúció): csak természetes kényszerrel a mért melegedés nem jön ki, az
  emberivel együtt igen. Az **éghajlati érzékenység tartomány**, nem egy szám – a bizonytalanság nem tudatlanság.
- **Tévhitek:**
  - „Ha a jövő heti időjárást sem tudják, a 2100-ast sem.” Más kérdés: állapot ↔ statisztika (Lorenz-együttes).
  - „A melegedés természetes ciklus.” A modell a természetes kényszerekkel (Nap, vulkánok) a múltat nem adja vissza;
    az emberivel együtt igen (IPCC AR6).
  - „A modellek bizonytalanok, tehát semmit sem tudunk.” A tartomány számszerű (pl. az érzékenység valószínű
    tartománya), és a mért melegedés a modellek sávjában van.
- **Kulcsvizuál:**
  - **(a) Lorenz-együttes:** 50 kezdőpont egymáshoz nagyon közel (seedelt), a Lorenz-egyenletek rögzített lépéssel
    előre számolva. Egy-egy pálya követhetetlen, a felhő **alakja** (az attraktor) stabil. Csúszkával a „kényszer”
    (a ρ paraméter kis eltolása) – a felhő súlypontja elmozdul: az éghajlat megváltozik. Mind „modell” bélyeggel.
  - **(b) Energiamérleg-modell:** egy dobozos modell (hőkapacitás × ΔT változása = kényszer − λ · ΔT). A
    kényszer-sor kapcsolókkal: természetes (napaktivitás, vulkánok) ↔ emberi (üvegházgázok, aeroszolok). A modell
    görbéje a mért hőmérsékleti sorral (FoldChart).
- **„Wow”:** az időjárás-pályák szétszaladnak, a felhő mégis megmarad. A „csak természetes” kapcsolóval a modellgörbe
  2000 után ellapul, a mért sor elhúz mellőle.
- **Lépésvázlat:**
  1. *Tippelj!* Hány napra előre lehet használható időjárás-előrejelzést adni a közepes szélességeken?
  2. Két kezdőpont, egy hajszálnyi eltérés: a Lorenz-pályák szétválnak (káosz). A gyakorlati határ ≈ 10 nap (Zhang
     et al. 2019).
  3. Ötven kezdőpont: a felhő alakja stabil – **az éghajlat a statisztika**. A ρ-csúszka eltolja a felhőt.
  4. Energiamérleg: be- és kimenő sugárzás; a kényszer W/m²-ben (IPCC AR6); egydobozos modell, „modell” bélyeg.
  5. Mért hőmérséklet 1850-től (HadCRUT5 vagy IGCC), a modell két változata: csak természetes ↔ természetes + emberi.
  6. Tévhit-lépés: „természetes ciklus?” – a csak természetes kényszer nem adja vissza a melegedést; az IPCC
     értékelése (emberi eredetű melegedés legjobb becslése és tartománya).
  7. Az érzékenység mint tartomány: λ-csúszka a valószínű tartományban; a görbe sávvá szélesedik.
  8. A jövő egy mondatban: a forgatókönyvek (SSP) más kényszert jelentenek – részletesen a biológia 9–10/17
     (`> megjegyzés:` hivatkozás), itt nem ismételjük.
  9. Összefoglaló: időjárás (szétfutó pályák) ↔ éghajlat (stabil felhő, eltolható) és a modell–mérés illeszkedés egy
     képen.
- **Tippelj előbb!** (1): csúszka 1–60 nap; feloldás a 2. lépésben.
- **Interaktív:** ρ-csúszka (3); kényszer-kapcsolók (5–6); λ-csúszka (7). A Lorenz-futás `enter()`-ben előre
  számolva (≤ 200 ms), rögzített lépéssel.
- **Adatok:**
  - Lorenz 1963, „Deterministic Nonperiodic Flow”, J Atmos Sci 20:130–141: σ = 10, b = 8/3, r = 28 (a kritikus érték
    470/19 ≈ 24,74 fölött) *(ellenőrizve)*;
  - Zhang et al. 2019, J Atmos Sci 76(4):1077–1091: a közepes szélességi időjárás gyakorlati előrejelezhetőségi
    határa kb. 10 nap; a kezdeti bizonytalanság nagyságrendi csökkentése legfeljebb kb. 5 nappal hosszabbít
    *(ellenőrizve – Crossref-absztrakt)*;
  - IPCC AR6 WG1 SPM (2021): 2011–2020 1,09 [0,95–1,20] °C-kal melegebb, mint 1850–1900; az emberi eredetű melegedés
    legjobb becslése 1850–1900 → 2010–2019 között 1,07 °C (valószínű tartomány 0,8–1,3 °C); egyensúlyi
    éghajlat-érzékenység legjobb becslése 3 °C, valószínű 2,5–4 °C, nagyon valószínű 2–5 °C *(ellenőrizve)* –
    https://www.ipcc.ch/report/ar6/wg1/downloads/report/IPCC_AR6_WGI_SPM.pdf;
  - tranziens éghajlati válasz 1,8 °C (valószínű 1,4–2,2 °C) – a Technical Summary-ben, nem az SPM-ben
    *(ellenőrizve)*;
  - teljes antropogén ERF 1750 → 2019: 2,72 [1,96–3,48] W/m² *(ellenőrizve)*; idősor: `IPCC-WG1/Chapter-7`,
    `data_output/AR6_ERF_1750-2019.csv` (MIT; Smith et al. 2021, doi:10.5281/zenodo.5211357);
  - IGCC 2025a (Forster et al. adatsor, CC BY 4.0, doi:10.5281/zenodo.21494229, 2026. júl. 22.): emberi eredetű
    melegedés 2025-ben 1,38 [1,1–1,7] °C; antropogén ERF 2025-ben 3,10 [2,35–3,83] W/m² *(ellenőrizve – az
    adatsor; a cikk a beküldés idején még nem jelent meg)*; az előző, publikált kiadás: Forster et al. 2025, ESSD
    17:2641–2680;
  - WMO: 2024 ≈ 1,55 ± 0,13 °C 1850–1900 fölött (hat adatsor) *(ellenőrizve)*; 2025: ERA5 1,47 °C (C3S Global
    Climate Highlights 2025), más adatsorok 1,39–1,45 °C *(ellenőrizve)*; WMO-összesítés 2025-re *(ellenőrizendő)*;
  - NOAA GML globális éves CO₂-átlag: 2024: 422,79 ppm; 2025: 425,63 ppm; iparosodás előtt (1750) 278,3 ppm
    *(ellenőrizve)* – https://gml.noaa.gov/webdata/ccgg/trends/co2/co2_annmean_gl.txt;
  - a modell λ- és hőkapacitás-paramétere *(saját számolás)* – a lecke az ERF-sorral és a mért sorral illeszti, és
    kiírja, hogy egyszerű modell.
- **Modulok:** TtTipp, FoldChart (mért sor, modellsáv), MatPlot (+ `shared/matek/mtext.js`; a Lorenz-vetület és a
  dobozmodell egyenlete). `JELÖLT`: `TtLorenz` (együttes-integrátor és vetített felhő), `TtEbm` (egydobozos
  energiamérleg-modell kényszerekkel) – 4.3.
- **Ne ismételd:** fizika 7–8/14 üvegház (mechanizmus, mérések) és biológia 9–10/17 (forgatókönyv-csúszka) – csak
  hivatkozás.
- **Buktatók:**
  - A Lorenz-rendszer **hasonlat** („hasonlat” bélyeg) – nem légkörmodell; a lecke kimondja.
  - Nincs politikai szereplő; az SSP-k neve értékelés nélkül.
  - Berkeley Earth-adat nem kerülhet be (CC BY-NC); a HadCRUT5 (OGL v3) vagy az IGCC (CC BY 4.0) sor a forrás
    megjelölésével.
  - Az 1,07 °C a 2010–2019-es évtizedre vonatkozik, nem 2011–2020-ra.
- **Lektor:** kötelező (klimatológus / légkörfizikus).

### 07 · `07-jegkorszakok` – Miért jöttek és mentek a jégkorszakok?

- **Fejléc:** `témakör: 4. Változó éghajlat · programok: Fizika 1., Földrajz 5.`. Spec: `"sources": true`,
  `"maxWords": 55`, `"chem": true`, `"review": ["paleoklimatológus"]`.
- **Kerettanterv (szó szerint):**
  - TT4 tanulási eredmény: „**vizsgálja a Föld éghajlatának hosszabb és rövidebb időtávú, természetes jellegű
    változását, …**”; „történeti szemlélete tágabb, a jelenről és a jövőről való gondolkodásában alkalmazza a múltbeli
    események, fejlődési mérföldkövek tanulságait;”;
  - TT4 fejlesztési feladat: „Információk keresése a múltban lezajlott klímaváltozásokról, ezek lehetséges okainak, a
    történelem alakulására gyakorolt hatásának elemzése”; fogalmak: „középkori meleg időszak, kis jégkorszak”;
    javasolt tevékenység: „Az utolsó jégkorszakot követő éghajlatváltozások bizonyítékainak értelmezése ábrák,
    szemelvények alapján”; „Információgyűjtés a légköri összetétel és az éghajlat kapcsolatáról a földtörténeti és
    történelmi korokból”;
  - Földrajz 5.: „Változik-e éghajlatunk? Miért jegesedett el az északi félgömb? A jégkorszakot követő
    éghajlatváltozások bizonyítékai”;
  - Fizika 1.: „Jól dokumentált klímaváltozások a múltban, ezek hatásai a történelemre, lehetséges okai”; fogalmak:
    „középkori meleg időszak, kis jégkorszak”.
- **Tanulási cél:** a diák lássa, hogy a jégkorszak–meleg időszak váltakozást a **Föld pályájának lassú változásai**
  indítják. A változó: excentricitás, a tengely ferdesége, precesszió – ezek a nyári besugárzást módosítják a magas
  északi szélességeken. A **CO₂ és a jég visszacsatolása** felerősíti a jelet (a jégfurat-CO₂ együtt mozog a
  hőmérséklettel). A középkori meleg időszak és a kis jégkorszak **regionális**, nem egyszerre zajlott
  világjelenség – szemben a mai, a Föld szinte egészén egyidejű melegedéssel.
- **Tévhitek:**
  - „A jégkorszakot a Nap gyengülése okozta.” A fő ütemező a pálya (Milanković), nem a Nap kibocsátása.
  - „Ha régen is volt melegebb, a mai melegedés is természetes.” A középkori meleg időszak nem volt globálisan
    egyidejű; a XX. század a Föld több mint 98 %-án a két évezred legmelegebb időszaka volt (Neukom et al. 2019).
  - „A CO₂ csak követte a hőmérsékletet, tehát nem okoz semmit.” A jégkorszaki ciklusban a CO₂ **visszacsatolás**:
    a pálya indít, a CO₂ felerősít (lektor).
- **Kulcsvizuál:**
  - **(a) pályagép:** a Föld a Nap körül (TortGlobe a tengelyferdeséggel, ellipszis-pálya – sematikus, nem
    méretarányos, „vázlat” bélyeg). Három csúszka: excentricitás, ferdeség, precesszió; mellette a nyári besugárzás
    65° É-on (*saját számolás* a csillagászati képletből, vagy forrásból vett sor).
  - **(b) 800 ezer év:** jégfurat-CO₂ (Bereiter et al. 2015) FoldChart-on; a ciklusok kb. 100 ezer évesek.
  - **(c) 2000 év:** regionális hőmérséklet-sávok, melyik régióban mikor volt a leghidegebb (Neukom et al. 2019,
    csak a közölt állítások).
- **„Wow”:** a ferdeség-csúszkát mozgatva a 65° É-i nyári besugárzás látványosan változik. A 800 ezer éves CO₂-görbe
  „fűrészfogai” mellett ott a mai érték – messze a tartományon kívül.
- **Lépésvázlat:**
  1. *Tippelj!* Mennyivel volt hidegebb a Föld átlaga a legutóbbi eljegesedés csúcsán? (csúszka 1–15 °C).
  2. A legutóbbi eljegesedés: jégtakaró-vázlat, tengerszint, időpont (IPCC AR6 TS) – „vázlat” bélyeg.
  3. A pálya: excentricitás (~100 ezer év), ferdeség (22,1–24,5°, ~41 ezer év), precesszió (~23 ezer év) – csúszkák,
     a NASA értékeivel.
  4. Miért a nyári besugárzás számít 65° É-on: a téli hó vagy elolvad nyáron, vagy megmarad (Földrajz 5.: „Miért
     jegesedett el az északi félgömb?”).
  5. Jégfurat: a buborékokban csapdázott levegő → CO₂ 800 ezer évre; a ciklusok és a mai érték.
  6. Visszacsatolás: pálya indít → jég (albedó) és CO₂ felerősít – nyíldiagram.
  7. A jégkorszak után: a középkori meleg időszak és a kis jégkorszak – regionális sávok; tévhit-lépés.
  8. „Honnan tudjuk?” – jégfurat, faévgyűrű, üledék (proxy); a kormeghatározás egy kártyán (hivatkozás:
     matematika 11–12/05 radiokarbon).
  9. Összefoglaló: a pályagép, a 800 ezer éves görbe és a mai pont egy képen.
- **Tippelj előbb!** (1): csúszka; feloldás a 2. lépésben (≈ 6 °C, tartománnyal).
- **Interaktív:** a három pályacsúszka (3–4); a 800 ezer éves görbén húzható kurzor (5); régióválasztó (7).
- **Adatok:**
  - NASA (2020, frissítve 2024-10-22), „Milankovitch (Orbital) Cycles and Their Role in Earth's Climate”: a ferdeség
    az elmúlt millió évben 22,1° és 24,5° között, ~41 000 éves periódussal; most 23,4°, és csökken; excentricitás
    ~100 000 év; klimatikus precesszió átlagosan ~23 000 év *(ellenőrizve)* –
    https://science.nasa.gov/science-research/earth-science/milankovitch-orbital-cycles-and-their-role-in-earths-climate/;
  - NASA NSSDC Earth Fact Sheet: e = 0,0167, ferdeség 23,44° *(ellenőrizve)*;
  - a 405 ezer éves excentricitás-ciklus, a 19–23 ezer éves precessziós pár *(ellenőrizendő – Laskar 2004 nem volt
    elérhető)*;
  - Bereiter et al. 2015, GRL, doi:10.1002/2014GL061957, „Revision of the EPICA Dome C CO₂ record from 800 to 600 kyr
    before present”: 805 668 évtől; minimum 173,71 ppm (~667 ezer éve), az iparosodás előtti maximum 298,60 ppm
    (~335 ezer éve) *(ellenőrizve – az adatfájl)* – https://www.ncei.noaa.gov/pub/data/paleo/icecore/antarctica/antarctica2015co2composite.txt;
    a cikk pontos címét a gyártó a DOI-ból veszi;
  - legutóbbi eljegesedési maximum (IPCC AR6 WG1 TS, TS.2 keretes rész): 23–19 ezer éve, a globális átlag 5–7 °C-kal
    hidegebb (≈ 6 °C), CO₂ 188–194 ppm, tengerszint 125–134 m-rel alacsonyabb *(ellenőrizve)*; Tierney et al. 2020,
    Nature: −6,1 °C (95 %: −6,5 … −5,7 °C) *(ellenőrizve)*;
  - Neukom, Steiger, Gómez-Navarro, Wang & Werner 2019, Nature 571:550–554 (PAGES 2k adatokkal): nincs bizonyíték
    globálisan egyidejű hideg és meleg korszakokra az iparosodás előtt; a kis jégkorszak leghidegebb szakasza a
    Csendes-óceán középső-keleti részén a XV., ÉNy-Európában és Észak-Amerika DK-i részén a XVII., a legtöbb más
    régióban a XIX. század közepén volt; a két évezred legmelegebb időszaka a **XX. században** volt a Föld több mint
    98 %-án *(ellenőrizve – absztrakt)*; a középkori meleg időszak százalékos adatai *(ellenőrizendő – a teljes szöveg
    zárt)*;
  - NOAA GML 2025-ös CO₂ 425,63 ppm *(ellenőrizve)* (a „mai pont” a görbén);
  - a besugárzás 65° É-on *(saját számolás)* a pályaelemekből, vagy Berger & Loutre 1991 sor *(ellenőrizendő; licenc!)*.
- **Modulok:** TtTipp, FoldChart (800 ezer éves sor), TortGlobe v1.1 (+ `shared/tort/proj.js`, TortMap,
  `shared/tort/map-vilag.js`; a ferde tengelyű Föld és a jégtakaró-vázlat). `JELÖLT`: `TtOrbit` (pályagép: ellipszis,
  tengely, három csúszka, besugárzás-mutató) – 4.3.
- **Ne ismételd:** földrajz 7–8/08 gleccser (a jégkorszak mint esemény), földrajz 9–10/07 földtörténeti idő,
  fizika 7–8/15 a Föld forgása – hivatkozás.
- **Buktatók:**
  - A Neukom-cikk állítása a **XX. századra** vonatkozik, nem „a mai időszakra”; így kell idézni.
  - A CO₂ a jégkorszaki ciklusban visszacsatolás, a mai emelkedés kényszer – a lecke a kettőt külön mondja ki
    (lektor).
  - A pályarajz nem méretarányos (az excentricitás nagyítva) – „vázlat” bélyeg.
- **Lektor:** kötelező (paleoklimatológus).

### 08 · `08-szelsosegek` – Mitől lesz gyakoribb a rekordhőség?

- **Fejléc:** `témakör: 4. Változó éghajlat · programok: Fizika 1., Földrajz 5., Földrajz 8.`. Spec: `"sources": true`,
  `"maxWords": 55`, `"review": ["klimatológus (szélsőségek statisztikája)"]`.
- **Kerettanterv (szó szerint):**
  - TT4 tanulási eredmény: „**reálisan látja az éghajlatváltozás következményeit, ennek különböző megjelenési formáit
    és mértékét a Föld különböző pontjain, ismeri az alkalmazkodás lehetséges módjait;**”; javasolt tevékenység:
    „Időjárási szélsőségek a múltban, anyaggyűjtés az interneten”; „A klímaváltozással kapcsolatos aktuális
    híradások (újságcikkek, digitális hírportálok cikkei, médiatartalmak) keresése”;
  - Földrajz 8.: „szűkebb és tágabb környezetében extrém időjárási helyzetekből adódó problémákat azonosít,
    magyarázza kialakulásuk okait;”; „véleményt alkot természeti katasztrófákat, valamint a klímaváltozás
    következményeit feldolgozó szövegekben bemutatott jelenségekről, folyamatokról, információkról.”;
  - Földrajz 5.: „értelmezi az éghajlatváltozással kapcsolatban megjelenő híreket, és önálló véleményt fogalmaz meg
    ezekről;”;
  - Fizika 1. javasolt tevékenység: „Időjárási szélsőségek a múltban, anyaggyűjtés az interneten”.
- **Tanulási cél:** a diák lássa, hogy az átlag kis eltolódása az eloszlás **szélén** (farkában) sokszoros
  gyakoriságváltozást jelent. Az IPCC-számok („a tízévente egyszer előforduló hőség 1 °C-nál 2,8-szer gyakoribb”)
  ebből a geometriából jönnek. Értse: egyetlen esemény sem „bizonyítja” vagy „cáfolja” az éghajlatváltozást, a
  **gyakoriság** változik.
- **Tévhitek:**
  - „1 °C semmi – egy nap alatt többet változik a hőmérséklet.” Az átlag eltolódása a ritka szélsőségeket sokszorozza.
  - „Idén hideg tél volt, tehát nincs melegedés.” Egy minta nem eloszlás.
  - „Minden hőhullám a klímaváltozás miatt van.” Az attribúció a valószínűség változását méri, nem okot ad egy
    eseménynek.
- **Kulcsvizuál:** **eltolt harang.** Napi maximum-hőmérsékletek eloszlása (kitalált, de reális alakú, „modell” bélyeg);
  egy küszöb, amely fölött a régi éghajlatban 10 évente egy nap van. Csúszka: +0 … +4 °C eltolás – a küszöb fölötti
  terület kiemelve, mellette a szorzó (*saját számolás*), és az IPCC SPM.6 szorzói (forrással). Mellette egy „nyári
  napok” rács (MatRand, seedelt): a forró napok pöttyei sűrűsödnek.
- **„Wow”:** a harang alig mozdul, a vörös farok-terület mégis többszörösére nő – és a modell szorzója közel kerül az
  IPCC számához.
- **Lépésvázlat:**
  1. *Tippelj!* Ha a globális átlag 1 °C-kal nő, hányszor gyakoribb lesz egy „tízévente egyszer” előforduló hőség a
     szárazföldön? (csúszka 1–10×).
  2. Eloszlás: sok nyár napi maximumai; a „tízévente egyszer” küszöb (definíció: 1850–1900 alapján).
  3. Eltolás: +1 °C – a farok területe és a szorzó (*modell*).
  4. Az IPCC-számok (SPM.6): 1; 1,5; 2; 4 °C-nál a gyakoriság és az intenzitás – oszlopok, tartománnyal.
  5. Ötvenévente egyszeri esemény: a farok még érzékenyebb (4,8× → 39×).
  6. Tévhit-lépés: „hideg tél volt” – a pötty-rács egy szezonja ↔ sok szezon (MatRand).
  7. „Honnan tudjuk?” – attribúció: a mért világ ↔ modellezett világ emberi hatás nélkül; a valószínűségek aránya
     (egy kártya, a módszer elve, egy forrásolt példa – *ellenőrizendő*).
  8. Alkalmazkodás: mit jelent a gyakoriság a településnek (hőségriasztás, árnyék) – kártyák, általánosan, márka és
     politika nélkül.
  9. Összefoglaló: harang, farok, szorzó egy képen.
- **Tippelj előbb!** (1): csúszka; feloldás a 4. lépésben (2,8×, tartománnyal).
- **Interaktív:** eltolás-csúszka (3, 5); szórás-csúszka „mi van, ha a szórás is nő?” (*modell*, lektor); szezonváltó
  a rácson (6).
- **Adatok:**
  - IPCC AR6 WG1 SPM, Figure SPM.6, szárazföldi hőségszélsőség (napi maximum), az 1850–1900-as alapidőszakhoz képest
    *(ellenőrizve)*:
    - tízévente egyszeri esemény gyakorisága 1 / 1,5 / 2 / 4 °C-nál: 2,8× (1,8–3,2) / 4,1× (2,8–4,7) / 5,6× (3,8–6,0)
      / 9,4× (8,3–9,6); intenzitás: +1,2 / +1,9 / +2,6 / +5,1 °C;
    - ötvenévente egyszeri esemény: 4,8× (2,3–6,4) / 8,6× (4,3–10,7) / 13,9× (6,9–16,6) / 39,2× (27,0–41,4);
      intenzitás: +1,2 / +2,0 / +2,7 / +5,3 °C (tartomány nélkül);
    - https://www.ipcc.ch/report/ar6/wg1/downloads/report/IPCC_AR6_WGI_SPM.pdf;
  - a modell-szorzók *(saját számolás)* – normális eloszlás, adott szórással; a lecke kimondja, hogy a valódi
    eloszlás alakja is változhat;
  - attribúciós példa (pl. Stott, Stone & Allen 2004, Nature – Európa 2003 nyara) *(ellenőrizendő)* – forrás nélkül
    a 7. lépés csak a módszer elvét mutatja.
- **Modulok:** TtTipp, BioPlot (eloszlás, oszlopok tartománnyal), MatRand (seedelt nyári napok). `JELÖLT`: `TtBell`
  (eltolható eloszlás, küszöb, farok-kitöltés, szorzó-felirat) – 4.3.
- **Ne ismételd:** földrajz 9–10/05 légkörzés (hurrikán), fizika 7–8/14 üvegház – hivatkozás.
- **Buktatók:**
  - Nincs konkrét áldozatszám, katasztrófakép, országrangsor.
  - Az SPM.6 globális szárazföldi átlag; helyi értékek eltérnek – a lecke kimondja.
  - A „modell” és az IPCC-szám a vásznon is elválik.
- **Lektor:** kötelező (klimatológus).

### 09 · `09-elo-bolygo-index` – Mit jelent a „−73 %”?

- **Fejléc:** `témakör: 5. Az élővilág sokszínűsége · programok: Biológia 3., Földrajz 9.`. Spec: `"sources": true`,
  `"maxWords": 55`, `"review": ["ökológus / biostatisztikus"]` (ajánlott).
- **Kerettanterv (szó szerint):**
  - TT5 tanulási eredmény: „komplexebb képet alkot az ember és az élő természet kapcsolatáról, tényekre alapozottan,
    mérlegelő gondolkodással értékeli az erről szóló híreket, környezetében megfigyelt jelenségeket.”; „**kommunikációjában
    megfelelően használ természetvédelemmel kapcsolatos szakkifejezéseket (pl. biodiverzitás, ökológiai egyensúly,
    invazív faj…), környezeti kérdésekben vállalja a vitát, tényekre alapozottan érvel.**”;
  - TT5 fejlesztési feladat: „A közelmúltban és a jelenben végbemenő, az emberi tevékenységgel közvetlen vagy
    közvetett módon kapcsolatba hozható biodiverzitás-csökkenés lehetséges okainak és várható következményeinek
    feltárása, …”; fogalom: „biodiverzitás”;
  - Biológia 3.: „tényekre alapozott, többszempontú véleményt alkot az ember és az élő természet viszonyáról, az
    egyoldalú, túlzó vagy éppen lekicsinylő álláspontot nem fogadja el.”;
  - Földrajz 9.: „reálisan értékeli a környezeti veszélyforrásokat, veszélyhelyzeteket, illetve kockázatokat;”.
- **Tanulási cél:** a diák értse, **mit mér** az Élő Bolygó Index:
  - sok ezer megfigyelt állatpopuláció **relatív** változásának átlagát (mértani átlag);
  - nem azt, hogy „az állatok 73 %-a eltűnt”, és nem azt, hogy a populációk 73 %-a csökken – a jelentés szerint kb.
    a fele stabil vagy nő;
  - egy szélsőségesen csökkenő kis csoport az átlagot erősen elhúzhatja (a tudományos vita).

  Mellette az **abszolút** kép (biomassza): a vadon élő emlősök tömege töredéke az állattartásénak. Mindkét
  szám igaz, mást mér.
- **Tévhitek:**
  - „1970 óta az állatok 73 %-a eltűnt.” A jelentés maga cáfolja (Box 1.2).
  - „Ha az index csökken, minden faj fogy.” Kb. a populációk fele stabil vagy nő.
  - „Akkor nincs is baj.” A vita a mérőszámról szól, nem arról, hogy van-e csökkenés; a kritikusok is jelentős
    csökkenést erősítenek meg (Buschke et al. 2021).
- **Kulcsvizuál:**
  - **populáció-szálak:** 40 kitalált populáció (seedelt pályák, BioPop.rngh – „kitalált adat”), mindegyik 1970 = 100 %;
    a mértani átlag vastag vonalként; kapcsoló a számtani átlagra és „a legszélsőségesebb 3 % nélkül” változatra;
  - **tömegnégyzetek:** a Bar-On 2018 szerinti szén-tömegek területarányos négyzetekben (növények, baktériumok,
    állatok; azon belül ember, haszonállat, vadon élő emlős) – TtIkon ikonokkal.
- **„Wow”:** három populáció kivétele után a vastag átlagvonal látványosan megfordul – a diák látja, miért vita
  tárgya a mérőszám.
- **Lépésvázlat:**
  1. *Tippelj!* „Az Élő Bolygó Index 73 %-ot csökkent.” Mit jelent ez? (három állítás közül választ).
  2. Mit mérnek: populációk számlálása (pl. egy tó békái, egy part fókái), mindegyik 1970-hez viszonyítva.
  3. Az átlagolás: mértani átlag (egy feleződés és egy duplázódás kioltja egymást) – a szálak és az átlagvonal.
  4. A 2026-os jelentés számai: −73 % (tartomány), régiók és élőhelyek szerint; Box 1.2 állítása.
  5. Tévhit-lépés: a „73 %-a eltűnt” cáfolata; „a populációk fele stabil vagy nő”.
  6. A vita: egy kis, szélsőségesen csökkenő csoport elhúzza az átlagot (Leung et al. 2020); a véletlen ingadozás is
     torzíthat (Buschke et al. 2021) – mindkét oldal, a „vitatott” bélyeggel.
  7. Az abszolút kép: biomassza-négyzetek (Bar-On et al. 2018) – vadon élő emlősök ↔ haszonállatok ↔ ember.
  8. Mit tehet a természetvédelem: a megfigyelés hiányai (melyik régióból kevés az adat) – kártya.
  9. Összefoglaló: a két mérőszám egymás mellett: „relatív trend” és „abszolút tömeg”.
- **Tippelj előbb!** (1): három gomb; feloldás az 5. lépésben.
- **Interaktív:** átlag-kapcsoló (mértani ↔ számtani) és „szélsőségesek nélkül” kapcsoló (3, 6); a biomassza-négyzetek
  kattintásra kinyílnak (7).
- **Adatok:**
  - WWF/ZSL Living Planet Report 2026 („The Science of Hope”, 2026. okt.): −73,2 % 1970–2022 (tartomány −78 … −67 %),
    évi átlag −2,5 %; 35 803 populáció, 5 790 faj; édesvízi −85 % (−90 … −77), szárazföldi −69 % (−78 … −57),
    tengeri −59 % (−69 … −45); Latin-Amerika és a Karib-térség −95 % (−97 … −91) *(ellenőrizve)* –
    https://wwflpr.awsassets.panda.org/downloads/living-planet-report-2026-english.pdf;
  - ugyanott, Box 1.2: „This doesn't mean that there are 73% fewer wild animals in total today than in 1970. …
    around half of the studied populations are stable or increasing.” *(ellenőrizve)* – a vásznon saját fordításban;
  - a 2024-es jelentés (1970–2020: −73 %, −67 … −78 %; 34 836 populáció, 5 495 faj) *(ellenőrizve)* – csak, ha az
    összevetés kell;
  - Leung et al. 2020, Nature 588:267–271: a >50 %-os csökkenési becslést a populációk kevesebb mint 3 %-a viszi;
    ezek nélkül a globális trend növekedésbe fordul *(ellenőrizve)*; Author Correction 2021, Matters Arising 2022 –
    a lecke jelzi, hogy vita van;
  - Buschke, Hagan, Santini & Coetzee 2021, Nat Ecol Evol 5:1145–1152: a véletlen ingadozás 9,6 %-kal túlozza a
    globális LPI csökkenését, de a szerzők jelentős csökkenést erősítenek meg *(ellenőrizve)*;
  - Bar-On, Phillips & Milo 2018, PNAS 115:6506: összes ≈ 550 Gt C; növények ≈ 450; baktériumok ≈ 70; állatok ≈ 2;
    ember ≈ 0,06; haszonállatok ≈ 0,1; vadon élő emlősök ≈ 0,007; baromfi ≈ 0,005; vadon élő madarak ≈ 0,002 Gt C
    *(ellenőrizve)* – PMC6016768;
  - Greenspoon et al. 2023, PNAS: vadon élő szárazföldi emlősök ≈ 20 Mt nedves tömeg (95 %: 13–38), tengeri ≈ 40 Mt;
    haszonállatok ≈ 630 Mt, ember ≈ 390 Mt (nedves) *(ellenőrizve)* – **nedves tömeg, nem szén**; ne keverd a
    Bar-On szénértékeivel.
- **Modulok:** TtTipp, BioPop (seedelt populációpályák: `rngh`), BioPlot (log-tengely, átlagvonal), TtIkon (élőlény-
  ikonok a négyzetekhez). `JELÖLT`: `TtLpi` (populáció-szálak, mértani/számtani átlag, kizárás), `TtMass` (területarányos
  tömegnégyzetek) – 4.3.
- **Ne ismételd:** biológia 7–8/08 élőhelyszigetek, 7–8/09 monokultúra, biológia 9–10/15 bioindikáció, 9–10/17 klíma
  és élővilág – hivatkozás.
- **Buktatók:**
  - A WWF civil szervezet; a jelentés a ZSL-lel közös tudományos módszertanra épül – a lecke a módszert mutatja, nem
    a szervezetet minősíti.
  - A kitalált populációk és a valódi számok a vásznon elválnak.
  - Nincs „bűnös” (mezőgazdaság, ország) – a fő veszélyeztető tényezők csak a jelentés kategóriáival, forrással.
- **Lektor:** ajánlott (ökológus / biostatisztikus).

### 10 · `10-szazszorszep-vilag` – Szabályozhatja-e magát egy bolygó?

- **Fejléc:** `témakör: 5. Az élővilág sokszínűsége · programok: Biológia 2.`. Spec: `"sources": true`,
  `"maxWords": 55`, `"review": ["ökológus vagy földrendszer-kutató"]` (ajánlott).
- **Kerettanterv (szó szerint):**
  - TT5 fejlesztési feladat: „A Gaia-elmélet főbb gondolatainak megbeszélése, jelentőségének értékelése”; „A
    bioszféra szintű kapcsolódások néhány példájának megbeszélése (pl. fajok vándorlása, szaharai por termékenyítő
    hatása, tengeri madarak szerepe), az egyensúly jelentésének és jelentőségének megbeszélése”; fogalmak:
    „bioszféra, … biotikus és abiotikus környezeti tényezők”;
  - Biológia 2.: „**képes a bioszférát önszabályozó ökológiai rendszerként is értelmezni, ismeri a Gaia-elmélet
    alapvető állításait, amelyekkel kapcsolatban véleményt, következtetéseket fogalmaz meg.**”; „tudja, hogy a Föld mai
    környezeti állapota, a levegő, a talaj és a vizek összetétele az élővilág közreműködésével alakult ki és marad
    fenn folyamatosan, ezért az élővilág változása visszahat a nem élő környezet állapotára is.”.
- **Tanulási cél:** a diák egy **működő modellen** lássa, hogyan jöhet létre önszabályozás **cél és tervezés nélkül**.
  A Százszorszép-világban (Daisyworld, Watson & Lovelock 1983) a fehér és fekete százszorszépek versengése a
  bolygó albedóján keresztül a felszíni hőmérsékletet a Nap fényesedése ellenére is közel állandón tartja – egy
  tartományon belül, azon túl összeomlik. Értse, mi a Gaia-elmélet állítása, mi bizonyított, és mi **vitatott**.
- **Tévhitek:**
  - „Az önszabályozáshoz valakinek akarnia kell.” A modellben nincs cél, csak növekedés és versengés.
  - „A Gaia-elmélet szerint a Föld élőlény.” Az erős (teleologikus) és a gyenge (visszacsatolási) változat különbsége.
  - „A szabályozás bármit kibír.” A modell egy tartomány fölött hirtelen összeomlik (billenőpont).
- **Kulcsvizuál:** **a bolygó két görbével.** Bal oldalon egy körlap-bolygó fehér és fekete foltokkal (a lefedettségek
  arányában). Jobbra két grafikon (BioPlot): a felszíni hőmérséklet a napfény-erősség függvényében – élet **nélkül**
  (egyenes emelkedés) ↔ élettel (lapos platóval). Alatta a fehér/fekete lefedettség. A napfény-csúszka végigviszi.
- **„Wow”:** a napfény nő, a csupasz bolygó hőmérséklete egyenesen emelkedik – az élővel ugyanabban a tartományban
  szinte vízszintes; a csúszka végén hirtelen összeomlik.
- **Lépésvázlat:**
  1. *Tippelj!* Ha a Nap fényessége nő, mi történik egy százszorszépekkel borított bolygó hőmérsékletével? (nő / áll /
     csökken).
  2. A modell szereplői: fekete (elnyel, melegít) és fehér (visszaver, hűt) százszorszép; csupasz talaj.
  3. A növekedés: optimális hőmérséklet 22,5 °C, 5 és 40 °C között nő; halálozás.
  4. Visszacsatolás: hideg bolygón a fekete terjed → melegít; meleg bolygón a fehér → hűt (nyíldiagram).
  5. A napfény-csúszka: hőmérséklet élettel ↔ élet nélkül (BioPop.ode, rögzített lépéssel előre futtatva).
  6. Billenőpont: a tartomány szélén a szabályozás összeomlik; visszafelé haladva nem ugyanott áll vissza
     (hiszterézis, ha a modell mutatja – *saját számolás*).
  7. Tévhit-lépés: a Gaia-elmélet két olvasata (erős ↔ gyenge), „vitatott” bélyeggel; mit mond a modell, mit nem.
  8. Valódi példák a visszahatásra: a légkör oxigénje az élővilágtól (Biológia 1. kapcsolat), forrással.
  9. Összefoglaló: a két görbe és a bolygó egy képen.
- **Tippelj előbb!** (1): három gomb; feloldás az 5. lépésben („szinte áll – egy tartományon belül”).
- **Interaktív:** napfény-csúszka (5–6); kapcsoló: csak fekete / csak fehér / mindkettő (a szabályozás csak
  kettővel teljes).
- **Adatok:**
  - Watson & Lovelock 1983, „Biological homeostasis of the global environment: the parable of Daisyworld”, Tellus B
    35:284–289 *(ellenőrizve – eredeti PDF)*: albedók fehér 0,75, csupasz talaj 0,5, fekete 0,25; növekedés
    β = 1 − 0,003265 · (22,5 − T)², maximum 22,5 °C-on, nulla 5 és 40 °C-on; halálozás γ = 0,3; S = 917 W/m²
    (9,17 · 10⁵ erg cm⁻² s⁻¹); a lineáris helyi hőmérséklet-egyenletben **q′ = 20 °C** (a 2,06 · 10⁹ K⁴ a teljes
    modell q-ja, nem q′) – https://b.tellusjournals.se/articles/1857/files/submission/proof/1857-1-15588-1-10-20221123.pdf;
  - a modellfutás eredménye (plató, összeomlás) *(saját számolás)*, `L.checks()`-szel a cikk ábrájával összevetve;
  - a Gaia-vita forrásai (pl. Wood et al. 2008, Rev Geophys, „Daisyworld: A review”, doi:10.1029/2006RG000217)
    *(ellenőrizendő)*.
- **Modulok:** TtTipp, BioPop (`ode` saját függvénnyel), BioPlot. `JELÖLT`: `TtDaisy` (a bolygó-korong foltokkal,
  lefedettség → kép) – 4.3.
- **Ne ismételd:** biológia 7–8/06 táplálékhálózat, termeszettudomany 5–6/10 erdő – hivatkozás.
- **Buktatók:**
  - A modell **példázat** („modell” bélyeg) – nem a Föld leírása; a lecke kimondja.
  - Lovelock élő szerző volt (†2022): a műveiből **nincs** szó szerinti idézet; az elmélet parafrázis.
  - A Gaia-elmélet nem kerül „bizonyított” vagy „cáfolt” címkével a vászonra – két olvasat.
- **Lektor:** ajánlott (ökológus vagy földrendszer-kutató).

### 11 · `11-romlas-pazarlas` – Mikor romlik meg az étel, és hol vész el az élelmiszer?

- **Fejléc:** `témakör: 6. Környezet és egészség · programok: Biológia 4., Biológia 8., Földrajz 2., Kémia 1.`. Spec:
  `"sources": true`, `"maxWords": 55`, `"review": ["élelmiszer-biztonsági szakember (élelmiszer-mikrobiológus)"]`.
- **Kerettanterv (szó szerint):**
  - TT6 tanulási eredmény: „étkezésében tudatosabban követi az egészségmegőrzés elveit, ügyel az élelmiszer-biztonsági
    szabályok betartására;”; fejlesztési feladat: „Az élelmiszer-biztonság fogalmának értelmezése, tényezőinek és
    felelősségeinek azonosítása, jelentőségének értékelése”; „Az élelmiszerek minőségmegőrzését befolyásoló tényezők
    azonosítása, a tárolás és tartósítás eljárásainak megismerése”;
  - Biológia 8.: „**mindennapi életvitelében figyel az élelmiszerek és ételek eltarthatósági jellemzőire, érti az
    ezzel kapcsolatos jelöléseket, ismeri a megfelelő tárolás és tartósítás módjait;**”; „A Föld növekvő népességének
    élelmezésével összefüggő ellentmondások és problémák elemzése (túltermelés, élelmiszer-pazarlás, …)”;
  - Biológia 4.: „**mikrobiológiai ismeretekre alapozott higiéniai szemlélettel rendelkezik, …**”;
  - Földrajz 2.: „megfogalmazza az élelmiszerhiány és a pazarlás együttes jelenlétének okait, …”; „Az
    élelmiszer-pazarlás okai, megoldási lehetőségei, az élelmiszerbankok jelentősége, …”; fogalmak:
    „élelmiszer-pazarlás, élelmiszerbank”;
  - Kémia 1.: „ismeri és egyszerű példákkal szemlélteti az élelmiszeripar leggyakrabban alkalmazott állagjavító,
    illetve tartósító eljárásait;”.
- **Tanulási cél:** a diák lássa, hogy a baktériumszám **exponenciálisan** nő (kettéosztódás), és a hőmérséklet a
  **sebességet** állítja: 5 °C alatt és 60 °C fölött lassul vagy megáll (WHO). Értse, miért kell a főtt ételt 2 órán
  belül hűtőbe tenni. A két dátumjelölés különböző: „Minőségét megőrzi” ↔ „Fogyasztható”. Lássa, **hol** vész el az
  élelmiszer a láncban (betakarítás után, kereskedelem, vendéglátás, háztartás), és hogy a háztartás a legnagyobb
  tétel.
- **Tévhitek:**
  - „A hűtő megöli a baktériumokat.” Csak lassít; egyes kórokozók 5 °C alatt is szaporodnak (WHO).
  - „Ha nem büdös, nem romlott.” A kórokozók nem mindig változtatják meg az illatot (*ellenőrizendő*, lektor).
  - „A lejárt »minőségét megőrzi« dátumú étel veszélyes.” Ez minőségi, nem biztonsági dátum; a „fogyasztható”
    dátum a biztonsági.
  - „A pazarlás főleg a boltok hibája.” A UNEP szerint a háztartás a legnagyobb tétel.
- **Kulcsvizuál:**
  - **növekedési görbe log-tengelyen:** 1 baktérium → lappangási szakasz → exponenciális szakasz → telítés (BioPop
    logisztikus vagy saját ODE); a hőmérséklet-csúszka a növekedési sebességet állítja (*modell*, pl.
    Ratkowsky-típusú négyzetgyökös modell – *ellenőrizendő*). A „veszélyzóna” sáv 5–60 °C.
  - **nagyító** (BioZoom): tányér → csepp → baktériumok osztódása.
  - **élelmiszerlánc-sáv:** betakarítás → szállítás, feldolgozás → kereskedelem → vendéglátás → háztartás; a
    veszteség és a hulladék ágai a forrás arányaival.
- **„Wow”:** a hőmérséklet-csúszkát 4 °C-ról 30 °C-ra húzva a görbe 2 óra helyett percek alatt eléri ugyanazt a
  szintet; a log-tengely mutatja, hogy a „kevés” baktériumból 6 óra alatt milliók lesznek.
- **Lépésvázlat:**
  1. *Tippelj!* Kedvező körülmények között egy baktériumból hány lesz 6 óra alatt? (csúszka, log).
  2. Osztódás: 1 → 2 → 4…; a nagyító (BioZoom).
  3. A görbe log-tengelyen: lappangás, exponenciális szakasz, telítés.
  4. Hőmérséklet: csúszka; a WHO veszélyzónája (5–60 °C); a 2 órás szabály.
  5. Tévhit-lépés: „a hűtő megöl?” – a görbe 4 °C-on lassan, de nő; főzés 70 °C fölött (*ellenőrizendő*) – csak WHO
     szöveggel.
  6. Dátumjelölés: „Minőségét megőrzi:” ↔ „Fogyasztható:” – a rendelet szövege; melyik mit jelent.
  7. Hol vész el? Élelmiszerlánc-sáv: a FAO-veszteség (betakarítás után a kereskedelemig) és a UNEP-hulladék
     (kereskedelem, vendéglátás, háztartás).
  8. A háztartás: 79 kg/fő/év (világ), és mennyit köthet a dátumjelölés (EU-becslés: legfeljebb 10 %).
  9. Összefoglaló: görbe + lánc egy képen.
- **Tippelj előbb!** (1): log-csúszka; feloldás a 3. lépésben (WHO: 6 óra alatt több mint 16 millió).
- **Interaktív:** hőmérséklet-csúszka (4–5); a láncszemek kattintásra kinyílnak (7–8); a címke-kártya két dátummal (6).
- **Adatok:**
  - WHO, „Five keys to safer food manual” (2006), 4. kulcs, szó szerint *(ellenőrizve – a kézikönyv képoldalairól
    olvasva)*: „Do not leave cooked food at room temperature for more than 2 hours”; „Refrigerate promptly all cooked
    and perishable food (preferably below 5 °C)”; „Microorganisms can multiply very quickly if food is stored at room
    temperature. By holding at temperatures below 5 °C or above 60 °C, the growth of microorganisms is slowed down
    or stopped. Some dangerous microorganisms still grow below 5 °C.”; szójegyzék: „Danger zone: The temperature range
    5 °C to 60 °C…”; „One bacterium can become 2 in just 15 minutes… within 6 hours, 1 bacterium can multiply to over
    16 million.” – https://www.who.int/publications/i/item/9789241594639; a vásznon saját fordítás;
  - E. coli osztódási ideje laborban, optimális körülmények között akár 20 perc *(ellenőrizve)* – OpenStax
    Microbiology 9.1, https://openstax.org/books/microbiology/pages/9-1-how-microbes-grow;
  - 6 óra / 15 perc = 24 osztódás → 2²⁴ ≈ 16,8 millió *(saját számolás)* – egyezik a WHO-mondattal;
  - UNEP Food Waste Index Report 2024 (2022-es adatok): 1,05 milliárd t (1052 Mt), 132 kg/fő/év; háztartás 631 Mt
    (79 kg/fő), vendéglátás 290 Mt (36 kg), kereskedelem 131 Mt (17 kg) – kb. 60 / 28 / 12 %; a fogyasztók számára
    elérhető élelmiszer 19 %-a hulladék *(ellenőrizve)* – https://www.unep.org/resources/publication/food-waste-index-report-2024;
  - FAO SDG 12.3.1a: a betakarítás utáni, kereskedelem előtti veszteség 2023-ban 13,3 % (2015: 13,0 %) *(ellenőrizve)*
    – https://www.fao.org/sustainable-development-goals-data-portal/data/indicators/1231-global-food-losses/en;
  - Európai Bizottság: az EU évi élelmiszer-hulladékának legfeljebb 10 %-a kapcsolódik a dátumjelöléshez (2018-as
    tanulmány) *(ellenőrizve)* –
    https://food.ec.europa.eu/food-safety/food-waste/eu-actions-against-food-waste/date-marking-and-food-waste-prevention_en;
  - Eurostat (2024-es adatok): ≈ 58 Mt élelmiszer-hulladék, 129 kg/fő, ebből a háztartás 53–54 % (69 kg/fő)
    *(ellenőrizve)*;
  - 1169/2011/EU rendelet, X. melléklet (magyar szöveg): „Minőségét megőrzi: …” (ha a dátum a napot is tartalmazza),
    „Minőségét megőrzi … végéig” (egyéb esetben); „Fogyasztható: …”; a 24. cikk fogalmai: „minőségmegőrzési idő”,
    „fogyaszthatósági idő” *(ellenőrizve)* – https://eur-lex.europa.eu/legal-content/HU/TXT/?uri=CELEX:32011R1169;
  - a növekedési modell paraméterei (pl. Ratkowsky et al. 1982, J Bacteriol) *(ellenőrizendő)* – forrás nélkül
    „modell” bélyeg, kerek számok;
  - „a kórokozók nem mindig változtatják meg a szagot”, „főzés 70 °C fölött” *(ellenőrizendő)* – csak WHO vagy
    NÉBIH-forrással, különben kihagyandó.
- **Modulok:** TtTipp, BioPop (logisztikus/saját ODE), BioPlot (log-tengely), BioZoom (nagyító). `JELÖLT`: `TtGrowth`
  (hőmérsékletfüggő növekedési görbe, veszélyzóna-sáv), `TtFoodChain` (élelmiszerlánc-sáv veszteség- és
  hulladékágakkal) – 4.3.
- **Ne ismételd:** földrajz 9–10/15 ökológiai lábnyom (pazarlás-emeltyű) – hivatkozás; kémia 7–8/12 víztisztítás –
  nem kapcsolódik.
- **Buktatók:**
  - Nincs egyéni étrendi vagy egészségügyi tanács, nincs márka; a WHO-szabály idézet, nem a lecke ajánlása.
  - A FAO-veszteség és a UNEP-hulladék **két különböző mérőszám** (más lánc-szakasz, más alap) – nem adható össze
    egy százalékká; a lecke kimondja.
  - A régi „az élelmiszer harmada elvész” szám nem kerül a vászonra.
- **Lektor:** kötelező (élelmiszer-biztonsági szakember).

### 12 · `12-dozis` – Mitől méreg a méreg?

- **Fejléc:** `témakör: 6. Környezet és egészség · programok: Kémia 2., Kémia 3.`. Spec: `"sources": true`,
  `"maxWords": 55`, `"review": ["toxikológus"]`.
- **Kerettanterv (szó szerint):**
  - TT6 tanulási eredmény: „felismeri az egészséges környezet személyes, családi és társadalmi jelentőségét, figyeli,
    keresi és értékeli a környezeti állapotról elérhető információkat, ezek alapján az egészséggel kapcsolatos
    következtetéseket fogalmaz meg;”; „érti, hogy a szív- és érrendszeri, valamint a daganatos megbetegedésekben szerepük
    lehet a környezet bizonyos hatásainak, igyekszik ezeket csökkenteni, elkerülni;”;
  - Kémia 2. (Különleges és veszélyes anyagok): „a természetes és mesterséges mérgeket a megfelelő csoportba sorolja,
    ismeri a gyakoribb vagy közismertebb mérgek mérgezési tüneteit;”; „érti, hogy egy vegyület mérgező tulajdonsága
    nem a vegyület eredetétől függ;”; fejlesztési feladat: „Mérgek, mérgezések”; fogalmak: „akut mérgezés, krónikus
    mérgezés, letális dózis, LD50, letális koncentráció, LC50, …”;
  - Kémia 3.: javasolt tevékenység: „Érvelő beszélgetés lefolytatása „A természetes egészséges, a mesterséges káros”
    címmel, ellenpéldák gyűjtése”; „Érvelő esszé készítése a méregtelenítés kérdésében”.
- **Tanulási cél:** a diák értse, hogy a mérgező hatás a **dózistól** függ (Paracelsus): minden anyagnak van
  dózis–hatás görbéje, és a „mérgező” ↔ „nem mérgező” valójában egy skála. Az **LD50** egy populációs, állatkísérleti
  statisztika (a dózis, amelynél az állatok fele elpusztul), testtömegre vetítve – nem az ember „halálos adagja”. Az
  akut és a krónikus hatás más görbe. A **GHS/CLP veszélyességi kategóriák** ebből a számból készülnek. Az eredet
  (természetes ↔ mesterséges) nem dönti el a mérgezőséget.
- **Tévhitek:**
  - „A természetes anyag nem mérgező, a mesterséges igen.” Ellenpéldák forrással (növényi és gombamérgek – csak név,
    adag nélkül).
  - „Ami mérgező, abból a nyomnyi mennyiség is árt.” A dózis–hatás görbe küszöbe és meredeksége számít.
  - „Az LD50 az a mennyiség, amitől bárki meghal.” Populációs érték, állatfajra és beadási módra.
  - „A méregtelenítő kúrák kiürítik a méreganyagokat.” A szervezet saját méregtelenítő szervei (máj, vese) – a
    lecke a tudományos bizonyíték hiányát forrással jelzi (*ellenőrizendő*, lektor).
- **Kulcsvizuál:** **log-dózis tengely.** Három kitalált anyag („A”, „B”, „C” – „kitalált adat”) szigmoid
  dózis–hatás görbéje egymás mellett; a görbe alatt 100 pötty-egyed (MatRand, seedelt érzékenység): a dózis-csúszka
  húzásával a pöttyök egyenként „reagálnak”. Az LD50 a középpont. Jobb oldalt a CLP-kategóriasáv (1–4) a log-tengelyen,
  a KemGHS-piktogrammal (GHS06 halálfej, GHS07 felkiáltójel) – a sáv a valódi határokkal.
- **„Wow”:** ugyanaz a pöttysor a dózis-csúszkára előbb semmit, aztán szinte egyszerre reagál – a „méreg” nem anyag,
  hanem tartomány.
- **Lépésvázlat:**
  1. *Tippelj!* Melyik a mérgezőbb: ha egy anyag LD50-je 5 mg/ttkg vagy ha 5000 mg/ttkg? (két gomb) – tipp **nem**
     emberi adagra.
  2. Paracelsus (1538): „a dózis teszi a mérget” – közkincs, német eredeti + saját fordítás.
  3. Dózis–hatás: egy kitalált anyag görbéje; log-tengely – miért log?
  4. Populáció: 100 pötty, eltérő érzékenység; az LD50 a középpont – definíció, mit nem jelent.
  5. Akut ↔ krónikus: egyszeri nagy dózis ↔ ismételt kis dózis; két görbe (*modell*, „kitalált adat”).
  6. A veszélyességi kategóriák: a CLP 1–4. kategória határai a log-tengelyen; a GHS-piktogram és a figyelmeztető mondat
     (KemGHS).
  7. Tévhit-lépés: „természetes = ártalmatlan?” – kártyák: természetes és mesterséges anyagok kategóriái (csak
     forrással, adag nélkül).
  8. Mit tegyél? Címke olvasása, eredeti csomagolás, gyerekek elől elzárva; vészhelyzetben 112 (lektorált sor).
  9. Összefoglaló: a görbe, a pöttyök és a kategóriasáv egy képen.
- **Tippelj előbb!** (1): két gomb; feloldás a 6. lépésben (kisebb LD50 = mérgezőbb; 5 mg/ttkg az 1. kategória).
- **Interaktív:** dózis-csúszka a pöttyökkel (3–4); akut ↔ krónikus kapcsoló (5); kategóriasáv kattintásra (6).
- **Adatok:**
  - 1272/2008/EK (CLP) rendelet, I. melléklet, 3.1.1. táblázat, akut orális toxicitás (ATE, mg/ttkg): 1. kat. ≤ 5;
    2. kat. 5 < ATE ≤ 50; 3. kat. 50 < ATE ≤ 300; 4. kat. 300 < ATE ≤ 2000 *(ellenőrizve)* –
    https://eur-lex.europa.eu/eli/reg/2008/1272/oj; a CLP-ben **négy** kategória van;
  - a GHS 5. kategóriája (2000–5000 mg/ttkg; az EU nem vette át) *(ellenőrizendő – az ENSZ GHS Rev.10 nem volt
    elérhető)*; forrás nélkül csak a CLP négy kategóriája;
  - Paracelsus, „Septem Defensiones”, harmadik védekezés (1538, halála után nyomtatva): „Alle Dinge sind Gift, und
    nichts ist ohne Gift; allein die dosis machts, daß ein Ding kein Gift sei.” *(részben – modernizált kiadás,
    zeno.org; a korabeli helyesírás nincs ellenőrizve)* – http://www.zeno.org/nid/20009261362; közkincs; a vásznon a
    modernizált szöveg, a kiadás megjelölésével + saját fordítás;
  - valódi anyagok LD50-je (pl. konyhasó, koffein, patkány, szájon át) *(ellenőrizendő)* – csak ECHA vagy hasonló
    hivatalos adatlapról; emberi adagot a lecke nem ír ki; ha nincs forrás, csak a kitalált anyagok maradnak;
  - a „méregtelenítés” bizonyítékainak hiánya *(ellenőrizendő)* – tudományos áttekintésből, lektorral; különben a
    7. lépés kimarad belőle.
- **Modulok:** TtTipp, BioPlot (log-dózis tengely, szigmoid), KemGHS (piktogram, bélyeg), MatRand (seedelt érzékenység).
  `JELÖLT`: `TtDose` (dózis–hatás görbe + reagáló pöttysor + kategóriasáv) – 4.3.
- **Ne ismételd:** kémia 7–8/10 sav-bázis (GHS-jelek a háztartásban), termeszettudomany 5–6/15 hegyek (KemGHS) –
  hivatkozás.
- **Buktatók:**
  - Szerződés 24. fejezet: nincs előállítás, beszerzés, emberi halálos adag, vegyi fegyver, öngyilkossági utalás.
  - A tipp nem emberi adagról szól, és a pötty-egyedek nem emberek (semleges kör).
  - A gombák és növények neve csak a kerettanterv szintjén, kép nélkül; nincs „ehető/mérgező” azonosítási segítség.
- **Lektor:** kötelező (toxikológus).

### 13 · `13-hajlam` – Ha a testmagasság nagyrészt öröklődik, miért lettünk egy évszázad alatt magasabbak?

- **Fejléc:** `témakör: 6. Környezet és egészség · programok: Biológia 5., Biológia 10.`. Spec: `"sources": true`,
  `"maxWords": 55`, `"review": ["humángenetikus"]`.
- **Kerettanterv (szó szerint):**
  - TT6 tanulási eredmény: „valószínűségi gondolkodással kezeli a betegségekre, függőségekre való hajlam és ezek
    bekövetkezésének kérdését, rendelkezik a megelőzést támogató szemlélettel, tudással.”; „az egészséget
    generációkon átívelő fogalomként értelmezi, érti a biológiai mechanizmusok, a természeti és társadalmi környezet
    ebben játszott szerepét;”; fejlesztési feladat: „A betegségekre való hajlam és a környezet és életvitel közötti
    összefüggés vizsgálata”; fogalmak: „hajlam, örökölhetőség”;
  - Biológia 10. (Genetikai örökségünk): „tényekre alapozott szemléletmóddal rendelkezik az ember genetikai
    meghatározottságáról, ennek a környezettel és életmóddal való kölcsönhatásáról;”; „**példákat mutat be a gének
    (génhálózatok) megnyilvánulása és a környezeti hatások közötti kapcsolatra;**”; „A hajlam, a környezeti és
    életviteli hatások közötti összefüggés vizsgálata a poligénes genetikai betegségek esetében”; fogalmak: „genom és
    fenom, … hajlam, … örökölhetőség”;
  - Biológia 5. (Testünk az időben) – csak egy sora: „**felismeri, hogy a fiatalkori, majd az időskori fejlődés
    egyaránt az élet része, amelyet az öröklődés mellett a környezet és az életvitel is alakíthat;**”; és a
    „sokféleséget elfogadó, kiegyensúlyozott testképpel rendelkezik” (a testkép-szabály miatt, 25. fejezet).
- **Tanulási cél:** a diák értse:
  - az **örökölhetőség** egy népességen belüli különbségek megoszlása, és nem mondja meg, mennyire változtatható egy
    jelleg – a magas örökölhetőségű testmagasság egy évszázad alatt mégis sokat nőtt, mert a környezet (táplálkozás,
    egészség) az egész eloszlást eltolta;
  - a **hajlam** egy kockázat: a **küszöbmodellben** sok gén és a környezet együtt ad egy „fogékonyságot”, és a
    betegség a küszöb fölött jelenik meg; a környezet eltolja az eloszlást, a gének ugyanazok maradnak.
- **Tévhitek:**
  - „Ha valami öröklődik, nem lehet rajta változtatni.” A magasság: magas örökölhetőség, mégis +11 cm Magyarországon a
    férfiaknál egy évszázad alatt (NCD-RisC).
  - „Ha a szüleimnek megvolt, nekem is meglesz.” A hajlam valószínűség, nem sors.
  - „Megtalálták a magasság génjét.” Több mint tizenkétezer génváltozat, mindegyik kis hatással, együtt a különbségek
    kb. 40 %-a az európai származású mintákban (Yengo 2022).
- **Kulcsvizuál:**
  - **két harang egymás alatt:** egy népesség magassága 1896-ban és 1996-ban született évjáratokban (NCD-RisC); az
    eloszláson belül a pöttyök (családok) rangsora megmarad – az örökölhetőség „belül” működik –, a harang egésze
    mégis jobbra csúszik;
  - **küszöbmodell:** a fogékonyság harangja (MatRand, Galton-deszka szerűen sok kis hatás összegéből); a küszöb fölötti
    rész kiemelve; a „környezet” csúszka az egész harangot tolja, a „gének” csúszka nem változik.
- **„Wow”:** a küszöbmodellben a gének csúszkája végig áll, a környezet kis tolásával mégis megduplázódik a küszöb
  fölötti rész (*modell*).
- **Lépésvázlat:**
  1. *Tippelj!* Hány centimétert nőtt a magyar férfiak átlagmagassága az 1896-ban és az 1996-ban született évjárat
     között? (csúszka 0–30 cm).
  2. Emlékeztető: sok gén → harang (biológia 9–10/08 7. lépése – csak hivatkozás, egy mondat).
  3. Ikermódszer: egypetéjű ↔ kétpetéjű ikrek hasonlósága → az örökölhetőség becslése (*modell*, a Falconer-képlet
     elve); a mért tartomány (Silventoinen 2003, Jelenkovic 2016).
  4. Egy évszázad: a két harang (NCD-RisC) – a harang eltolódott, a rangsor belül megmaradt.
  5. Tévhit-lépés: „öröklődik = nem változtatható?” – a két harang és az örökölhetőség egyszerre igaz.
  6. A génváltozatok: 12 ezer kis hatás; mennyit magyaráznak, és miért kevesebbet más származású mintákban (egy
     mondat, adat nélkül, csoportösszevetés nélkül).
  7. Hajlam és küszöb: a fogékonyság harangja, a küszöb; környezet-csúszka (*modell*, „kitalált adat” – egy kitalált
     betegség).
  8. Valószínűség: abszolút ↔ relatív kockázat egy kitalált példán (100 pötty: „kétszeres kockázat” 2-ről 4 főre).
  9. Összefoglaló: a két harang és a küszöbmodell egy képen: „a gén a lap, a környezet a játék” helyett a lecke saját,
     pontosabb mondata (a gének és a környezet **együtt**).
- **Tippelj előbb!** (1): csúszka; feloldás a 4. lépésben (166,3 → 177,3 cm: +11,0 cm – *saját számolás* a forrás
  CSV-jéből).
- **Interaktív:** évjárat-kapcsoló a két haranghoz (4); környezet-csúszka a küszöbmodellben (7); abszolút/relatív
  kapcsoló (8).
- **Adatok:**
  - Silventoinen et al. 2003, Twin Res 6(5):399–408 (30 111 ikerpár, 8 ország): a felnőttkori magasság örökölhetősége
    férfiaknál 0,87–0,93, nőknél 0,68–0,84 (ACE) *(ellenőrizve)*;
  - Jelenkovic et al. 2016, eLife 5:e20320 (143 390 pár, 1886–1994 évjáratok): férfiak 0,69–0,84, nők 0,53–0,78
    *(ellenőrizve)* – https://elifesciences.org/articles/20320; a „kb. 0,8” csak férfiakra, jómódú évjáratokra igaz;
  - Yengo et al. 2022, Nature 610:704: 12 111 független SNP, 5,4 millió ember; az európai származású mintákban a
    fenotípusos variancia kb. 40 %-a (az összes HapMap3 SNP-vel 45 %), más származású mintákban kb. 10–20 %
    *(ellenőrizve)* – a lecke a származás szerinti számokat **nem** írja ki (1.3), csak azt, hogy „más mintákban
    kevesebb”;
  - NCD-RisC 2016, eLife 5:e13410: holland férfiak (1996-os évjárat) 182,5 cm (180,6–184,5); dél-koreai nők
    +20,2 cm, iráni férfiak +16,5 cm *(ellenőrizve)*; Magyarország a hivatalos CSV-ből: férfiak 166,3 cm (1896) →
    177,3 cm (173,7–180,9; 1996), nők 153,3 cm (1896) → 163,7 cm (160,5–166,8; 1996) *(ellenőrizve)* –
    https://www.ncdrisc.org/downloads/height/NCD_RisC_eLife_2016_height_age18_countries.csv; a CSV licence
    *(ellenőrizendő)*;
  - a küszöbmodell számai *(saját számolás)*, kitalált betegséggel.
- **Modulok:** TtTipp, MatRand (seedelt pöttyök, sok kis hatás összege), BioPlot (harangok, sávok). `JELÖLT`: `TtLiability`
  (küszöbmodell: fogékonysági harang, küszöb, környezeti eltolás), `TtTwins` (ikerpárok pötty-szórásképe, MZ ↔ DZ) – 4.3.
- **Ne ismételd:** biológia 9–10/08 két gén 7. lépése (sok gén → harang, a „80 %” tévhit) – csak hivatkozás;
  biológia 7–8/14 öröklődés – hivatkozás.
- **Buktatók:**
  - **Nincs** rassz, etnikai csoport, intelligencia, viselkedés, „jó/rossz gének”; a „rassz” szó a vásznon nem jelenik
    meg (a Biológia 10. rassz-sorait ez a lecke szándékosan nem dolgozza fel – 7.1).
  - Országok magasságát nem rangsorolja; a holland adat csak a „legmagasabb” példája, egyetlen kártyán.
  - Testkép-szabály (25. fejezet): semleges sziluettek, nincs „ideális magasság”.
  - Betegségnév nincs; a hajlam-példa kitalált.
- **Lektor:** kötelező (humángenetikus).

### 14 · `14-aszteroida` – Hogyan térítsünk el egy kisbolygót?

- **Fejléc:** `témakör: 7. Kozmikus környezetünk · programok: Biológia 1., Fizika 3.`. Spec: `"sources": true`,
  `"maxWords": 55`, `"math": true`, `"review": ["csillagász"]` (ajánlott).
- **Kerettanterv (szó szerint):**
  - TT7 fejlesztési feladat: „Az aszteroidabecsapódások földtörténeti jelentősége (pl. víz, szervesanyag-beszállítás),
    egy mai becsapódási esemény valószínűsége, lehetséges következményei, az elhárítás módszerei”; fogalmak:
    „meteor/meteorit, aszteroida, üstökös”; javasolt tevékenység: „Egy meteorbecsapódás megakadályozásának
    lehetőségei”; „Adatgyűjtés a Földre potenciálisan veszélyes égitestekről, az ezeket vizsgáló csillagászati
    módszerekről, műszerekről”; „Vita a kréta–tercier kihalási eseményről, érvek és ellenérvek gyűjtése”;
  - Fizika 3.: „áttekinti a jelentősebb fantasztikus filmek jövőképét (…), illetve az emberiséget fenyegető lehetséges
    katasztrófákat (aszteroidabecsapódás);”; „azonosítja az ezen filmekben megjelenő esetleges szakmai hibákat.”;
    „Az aszteroida-veszély, egy becsapódási esemény valószínűsége, lehetséges következményei és az elhárítás
    módszerei”;
  - Biológia 1.: „A jelentősebb fajkeletkezési és kihalási események időbeli elhelyezése, az okokra vonatkozó
    elméletek mérlegelő áttekintése”.
- **Tanulási cél:** a diák értse:
  - hogy egy kisbolygót nem szétrobbantani, hanem **korán, kicsit meglökni** érdemes: a pálya menti sebesség kis
    változása (Δv) a figyelmeztetési idővel **arányosan** nő elmozdulássá;
  - hogy a DART 2022-ben megmérte a módszert (a Dimorphos keringési ideje 33 perccel rövidült, a kilökődő törmelék
    felerősítette a lökést – β);
  - hogy a becsapódás **gyakorisága a mérettel meredeken csökken** (kicsi gyakori, nagy ritka);
  - hogy a kréta–tercier kihalásnál a becsapódás a fő ok, a Dekkán-vulkanizmus szerepe vitatott.
- **Tévhitek:**
  - „Szét kell robbantani, mint a filmekben.” A darabok nagyrészt ugyanarra a pályára esnek; a korai, kis lökés
    hatékonyabb (*modell*).
  - „Egy kis lökés semmit sem ér.” Δv × idő: 1 cm/s tíz év alatt több ezer kilométer (*saját számolás*, egyszerűsített
    – a valódi pályaszámítás bonyolultabb, lektor).
  - „Holnap becsapódhat egy dinoszauruszölő.” Az 1 km-nél nagyobb földközeli kisbolygók kb. 95 %-át ismerjük; egyik
    sem veszélyes a következő évszázadban (*ellenőrizendő* megfogalmazás, CNEOS).
- **Kulcsvizuál:**
  - **pálya és lökés:** a Föld és egy kisbolygó pályája (MatPlot); a lökés nyila (FizVec) a pálya mentén; a
    figyelmeztetési idő csúszkája – az érkezési pont elcsúszik a Föld mellett (*modell*: lineáris Δv · t közelítés,
    „modell” bélyeg);
  - **DART:** a Didymos–Dimorphos kettős rendszer (sematikus, méretarányos átmérőkkel), keringési idő előtte ↔ utána;
  - **méret–gyakoriság:** log–log diagram (BioPlot), ismert események pontjaival (Cseljabinszk, Tunguszka, Chicxulub).
- **„Wow”:** a figyelmeztetési idő csúszkáját tíz évre húzva egy „gyalogtempójú” lökés is elviszi a kisbolygót a
  Föld mellett.
- **Lépésvázlat:**
  1. *Tippelj!* Mennyivel változott a Dimorphos keringési ideje a DART becsapódása után? (csúszka 0–120 perc).
  2. Méret és gyakoriság: log–log; Cseljabinszk (2013), Tunguszka (1908), Chicxulub – „honnan tudjuk?”.
  3. Az ismert és ismeretlen: a ≥ 140 m-es földközeli kisbolygók fele körül már ismert (CNEOS) – kártya.
  4. Az elhárítás elve: Δv × figyelmeztetési idő ≈ elmozdulás (*modell*); csúszka.
  5. Tévhit-lépés: robbantás ↔ lökés – miért jobb a korai lökés (szóró darabok, „modell”).
  6. A DART-kísérlet: 2022. szept. 26., keringési idő 11 ó 55 p → −33 perc; β ≈ 3,6 – a törmelék visszalökése.
  7. Kréta–tercier: a becsapódás a fő ok; a Dekkán-vulkanizmus szerepe vita tárgya („vitatott” bélyeg, két forrás);
     a víz és a szerves anyag beszállítása a korai Földre (egy mondat, forrással).
  8. Filmek hibái: kártyák (hang az űrben, robbantás, utolsó pillanat) – a fizikai elv egy-egy mondatban.
  9. Összefoglaló: a pálya, a lökés és a log–log diagram egy képen.
- **Tippelj előbb!** (1): csúszka; feloldás a 6. lépésben (−33,0 ± 1,0 perc).
- **Interaktív:** figyelmeztetésiidő- és Δv-csúszka (4); log–log diagram pontjai kattintásra (2); film-kártyák (8).
- **Adatok:**
  - DART becsapódás: 2022. szeptember 26. *(ellenőrizve)* – NASA, https://science.nasa.gov/mission/dart/; NASA
    2022. okt. 11.: a keringési idő 11 ó 55 percről 11 ó 23 percre rövidült (32 perc, ±2 perc) *(ellenőrizve)*;
  - Thomas et al. 2023, Nature: −33,0 ± 1,0 perc (3σ); előtte 11,92148 ± 0,00013 óra *(ellenőrizve)* –
    https://www.nature.com/articles/s41586-023-05805-2;
  - Cheng et al. 2023, Nature: β = 3,61 (+0,19/−0,25, 1σ) 2400 kg/m³ sűrűséggel; a Dimorphos sűrűségétől függően
    2,2–4,9 *(ellenőrizve)*;
  - Daly et al. 2023, Nature 616:443–447: Dimorphos térfogat-egyenértékű átmérője 151 ± 5 m *(ellenőrizve)*;
    Didymos ≈ 780 m (NASA-oldal) *(részben)*; a szonda tömege ≈ 560–580 kg, sebessége ≈ 6,1–6,6 km/s *(részben)*;
  - Cseljabinszk 2013. febr. 15.: ≈ 500 (±100) kt TNT, ≈ 19 m (17–20 m) *(ellenőrizve)* – Brown et al. 2013, Nature
    503:238;
  - Tunguszka 1908. jún. 30.: ≈ 3–30 Mt, leggyakrabban 10–15 Mt *(részben – másodlagos forrás)*;
  - Brown et al. 2002, Nature 420:294: évente átlagosan egy ≈ 5 kt energiájú test; Tunguszka-szerű esemény kb.
    ezerévente *(ellenőrizve)*; az 1 km-es és a 10 km-es testek gyakorisága *(ellenőrizendő – Harris & Chodas 2021
    nem volt elérhető)*;
  - NASA CNEOS (`numbers.dat`, 2026-12-15): ≥ 140 m földközeli kisbolygó 11 743 ismert, a becsült ≈ 25 000-ből
    (≈ 47 %); ≥ 1 km 883 ismert (≈ 95 % – NASA „Planetary Defense by the Numbers”) *(ellenőrizve)* –
    https://cneos.jpl.nasa.gov/stats/totals.html; **frissítendő** jelöléssel;
  - Apophis 2029. ápr. 13.: a Föld középpontjától ≈ 38 011 km (JPL), a felszíntől 32 000 km-nél közelebb; a NASA 2021-es
    elemzése szerint legalább 100 évig nincs becsapódási kockázat *(ellenőrizve)*;
  - Chicxulub és a K–Pg határ ≈ 66,04 millió éve (UC Berkeley közlemény: 66 038 000 év, ±11 000) *(részben)*; Renne et
    al. 2013, Science: a becsapódás és a határ 32 000 éven belül egyidejű *(ellenőrizve – absztrakt)*; a becsapódó
    test ≈ 10 km *(részben)*;
  - Schulte et al. 2010, Science: a becsapódás váltotta ki a kihalást; Hull et al. 2020, Science: a fő gázkibocsátás a
    becsapódás előtt kezdődött és ért véget, a kihalással csak a becsapódás esik egybe; Chiarenza et al. 2020, PNAS: a
    becsapódás a fő ok, a vulkáni melegedés mérsékelhette a kihalás súlyosságát *(ellenőrizve – absztraktok)*;
  - Δv · t elmozdulás *(saját számolás)*, „modell”.
- **Modulok:** TtTipp, MatPlot (+ `mtext.js`; pálya, képlet), FizVec (lökés nyila), BioPlot (log–log). `JELÖLT`:
  `TtDeflect` (pályák, figyelmeztetési idő, elmozdulás, kettős kisbolygó-rendszer) – 4.3.
- **Ne ismételd:** fizika 9–10/12 Newton ágyúja (pálya), fizika 7–8/04 lendület, rakéta (impulzus) – hivatkozás;
  földrajz 9–10/07 földtörténeti idő – hivatkozás.
- **Buktatók:**
  - Nincs katasztrófa-látvány (tűzgömb, pusztítás); a becsapódás a diagramon pont.
  - Filmcímek nincsenek (szerzői jog, márka) – a hibák általánosan („a filmekben gyakran…”).
  - A Δv · t közelítés a lépés szövegében „egyszerűsítés”; a lektor dönti el a megfogalmazást.
- **Lektor:** ajánlott (csillagász).

### 15 · `15-gps-relativitas` – Miért kell a GPS-nek Einstein?

- **Fejléc:** `témakör: 7. Kozmikus környezetünk · programok: Fizika 3., Fizika 5., Fizika 7.`. Spec: `"sources": true`,
  `"maxWords": 55`, `"math": true`, `"review": ["fizikus (relativitáselmélet)"]` (ajánlott).
- **Kerettanterv (szó szerint):**
  - TT7 tanulási eredmény: „érti a mesterséges égitestek (műholdak) jelentőségét és szerepét a mindennapi életben;”;
    „érti a Világegyetem tér- és időbeli léptékeit;”;
  - TT8 javasolt tevékenység: „Különböző GPS alapú helymeghatározó applikációk összehasonlítása, mérési pontosságuk
    becslése, a kapcsolatban részt vevő műholdak adatainak összehasonlítása”;
  - Fizika 3.: „Nagy távolságú utazások módja a szórakoztató médiában és elvi lehetőségei a fizika alapján
    (relativisztikus időtorzulás, hibernálás, fekete lyukak, féreglyukak)”; fogalmak: „az idő relativitása, …
    időtorzulás”;
  - Fizika 5.: „A gravitáció kvantitatív (ismeretterjesztés szintű) modellje az általános relativitáselmélet alapján”;
  - Fizika 7.: „Az időmérés fejlődése (… atomórák, különleges időmérési eljárások)”; „Az időmérés szerepe a régi tengeri
    navigációban és a GPS helymeghatározásban”.
- **Tanulási cél:** a diák értse, hogy a GPS **időt mér**: a vevő a műholdak jeleinek érkezési idejéből számol
  távolságot (fénysebesség × idő), ezért egy mikroszekundum ≈ 300 m. A műhold órájára két relativisztikus hatás
  hat ellentétes előjellel:
  - a **sebesség** lassítja (speciális relativitáselmélet, ≈ −7 µs/nap);
  - a **gyengébb gravitáció** gyorsítja (általános relativitáselmélet, ≈ +46 µs/nap);
  - eredő ≈ +38,6 µs/nap.

  Ezt a gyártáskor a műhold óráinak frekvenciájával kompenzálják. A két hatás egy bizonyos pályasugárnál kioltja
  egymást.
- **Tévhitek:**
  - „A relativitáselmélet csak a fénysebesség közelében számít.” A GPS-ben mikroszekundumok, de a fény ezalatt
    kilométereket tesz meg.
  - „A műhold órája a gyors mozgás miatt késik.” A gravitációs hatás nagyobb és ellentétes: összességében **siet**.
  - „Relativitás nélkül a GPS napi 11 km-t tévedne.” A vevő a saját órahibáját is kiszámolja, ezért a hiba nem pontosan
    így nőne – a lecke a mikroszekundum ↔ távolság átváltást mutatja, és a „napi ≈ 11 km” helyett „a jel futási
    idejének ≈ 11 km-es megfelelője” formát használja (lektor).
- **Kulcsvizuál:**
  - **a Föld és a pálya:** TortGlobe a Földdel, egy GPS-pálya (≈ 26 560 km sugár) és egy földi vevő; két óra (földi ↔
    műholdas) mutatóval, a műholdas óra **nagyítva siet** (×10⁹ „nagyító” bélyeggel);
  - **két görbe a pályasugár függvényében** (MatPlot): sebességi hatás (negatív), gravitációs hatás (pozitív), eredő;
    nullátmenet ≈ 9545 km-nél; jelölve az ISS, a GPS és a geostacionárius pálya.
- **„Wow”:** a pályasugár-csúszkát lefelé húzva az eredő előjelet vált – egy alacsony pályán keringő űrhajós órája
  **késik**, a GPS-é **siet**.
- **Lépésvázlat:**
  1. *Tippelj!* A GPS-műhold órája naponta siet vagy késik a földihez képest? (két gomb + nagyságrend-csúszka).
  2. A GPS időt mér: a jel futási ideje × c = távolság; 1 µs ≈ 300 m (*saját számolás*); a helymeghatározás
     geometriája – hivatkozás a matematika 11–12/13-ra, nem ismételjük.
  3. Atomóra: miért kell (az időmérés fejlődése egy idővonal-kártyán – Fizika 7.).
  4. Speciális relativitáselmélet: a mozgó óra lassabban jár; a GPS-sebesség (≈ 3,9 km/s, *saját számolás*) →
     ≈ −7,2 µs/nap.
  5. Általános relativitáselmélet: gyengébb gravitációban az óra gyorsabban jár → ≈ +45,8 µs/nap.
  6. Tévhit-lépés: az eredő ≈ +38,6 µs/nap – a műhold órája **siet**.
  7. Kompenzáció: az órák névleges frekvenciája 10,23 MHz helyett 10,229 999 995 43 MHz (Ashby 2003).
  8. A pályasugár-csúszka: a két görbe, a nullátmenet (≈ 9545 km a Föld középpontjától), ISS ↔ GPS ↔ geostacionárius.
  9. Összefoglaló: a két óra és a görbék egy képen.
- **Tippelj előbb!** (1): gombok és csúszka; feloldás a 6. lépésben.
- **Interaktív:** pályasugár-csúszka (8); óra-nagyító kapcsoló (4–6); napok-csúszka a felhalmozódó eltérésre (6).
- **Adatok:**
  - Ashby 2003, „Relativity in the Global Positioning System”, Living Rev Relativ 6:1 *(ellenőrizve)* –
    https://pmc.ncbi.nlm.nih.gov/articles/PMC5253894/:
    - a (35) egyenlet: 3GM/(2ac²) + Φ₀/c² = +2,5046 · 10⁻¹⁰ − 6,9693 · 10⁻¹⁰ = −4,4647 · 10⁻¹⁰;
    - (36): a névleges frekvencia [1 − 4,4647 · 10⁻¹⁰] · 10,23 MHz = 10,229 999 995 43 MHz, a felbocsátás előtt
      beállítva;
    - a pálya fél nagytengelye a₀ = 2,656175 · 10⁷ m;
    - „The effects cancel at a ≈ 9545 km” (a Föld középpontjától);
  - µs/nap értékek: −7,21; +45,79; eredő +38,58 (= 4,4647 · 10⁻¹⁰ · 86 400 s) *(saját számolás Ashby állandóiból – a
    cikk µs/nap értéket nem közöl)*; a vásznon ≈ −7,2 / +45,8 / +38,6;
  - keringési idő ≈ 11 ó 58 perc (fél sziderikus nap) *(saját számolás, Kepler III.)*;
  - 9545 km − 6371 km ≈ 3170 km magasság *(saját számolás)*;
  - 38,6 µs · c ≈ 11,6 km *(saját számolás)*;
  - ISS és geostacionárius pályasugár *(ellenőrizendő – NASA-forrásból)*.
- **Modulok:** TtTipp, TortGlobe v1.1 (+ `shared/tort/proj.js`, TortMap, `shared/tort/map-vilag.js`), MatPlot (+
  `mtext.js`; görbék, képletek). `JELÖLT`: `TtClock` (két óra, sietés-nagyító, felhalmozódó eltérés) – 4.3.
- **Ne ismételd:** matematika 11–12/13 (GPS-trilateráció), fizika 9–10/12 Newton ágyúja (keringési sebesség) –
  hivatkozás; fizika 9–10/09 rádióhullám – hivatkozás.
- **Buktatók:**
  - Az előjelek: a műhold órája **siet** (eredő pozitív); a lecke a kettőt külön színnel, külön nyíllal mutatja.
  - A „napi 11 km” mítosz-közeli egyszerűsítés: a lecke pontosan fogalmaz (lásd tévhitek), a lektor dönt.
  - Nincs applikáció- vagy márkanév.
- **Lektor:** ajánlott (fizikus, relativitáselmélet).

### 16 · `16-mikromuanyag` – Hová lesz a műanyag, ha „lebomlik”?

- **Fejléc:** `témakör: 8. Jövőképek · programok: Földrajz 7., Földrajz 9., Kémia 2., Kémia 5.`. Spec: `"sources": true`,
  `"maxWords": 55`, `"chem": true`, `"review": ["környezetkémikus"]` (ajánlott).
- **Kerettanterv (szó szerint):**
  - TT8 fejlesztési feladat: „A biológiailag nem lebomló anyagok (kőolajalapú polimer műanyagok) problémáját érintő
    megoldási lehetőségek áttekintése (lebomló műanyagok, génszerkesztett mikrobiális technológiák)”; tanulási
    eredmény: „példák segítségével bemutatja a közeljövő lehetséges legfontosabb szintetikus anyagait;”; „reálisan
    értékeli a hulladékelhelyezés környezeti problémáit, az ebből származó hosszú távú kockázatokat, …”;
  - Földrajz 9.: fogalmak: „mikroműanyag, zöld technológia”;
  - Földrajz 7.: „ismeri a hulladék keletkezésének és hasznosításának folyamatát, kapcsolatát a fogyasztás és az
    életminőség változásával;”;
  - Kémia 2.: „beszámol néhány különleges anyag tulajdonságáról.”; fogalom: „intelligens anyagok”;
  - Kémia 5.: „életciklus-elemzéseket végez néhány, a mindennapokban használt termék esetében;”; „A hulladékok
    termelése és kezelése”.
- **Tanulási cél:** a diák lássa, hogy a műanyag a környezetben főleg **aprózódik**, és ez nem eltűnés: a darabszám
  és a felület nő, a tömeg nem. Értse, mi a különbség **aprózódás**, **biológiai lebomlás** (szén-dioxid, víz, biomassza)
  és **ipari komposztálhatóság** (szabványos, magas hőmérsékletű körülmények) között. Lássa, hogy egy baktérium
  enzime (PETáz) a PET észterkötését hasítja – reménykeltő, de lassú, és a „génszerkesztett mikrobiális technológiák”
  érvei és kockázatai két oldalon állnak.
- **Tévhitek:**
  - „A lebomló műanyag a tengerben is eltűnik.” A PLA tengervízben egy év alatt alig bomlott (Bagheri et al. 2017); a
    szabvány ipari komposztra vonatkozik.
  - „Ha nem látom, nincs ott.” Az 5 mm alatti darabok (mikroműanyag) szabad szemmel alig láthatók.
  - „A mikroműanyag biztosan mérgez.” Az egészségügyi hatás kutatás tárgya – a lecke „nem tisztázott” bélyeggel,
    forrással (*ellenőrizendő*, lektor).
- **Kulcsvizuál:**
  - **aprózódás:** egy kocka (palack-darab) felezésekkel: darabszám 2ⁿ·³-nal, felület 2ⁿ-nel nő, tömeg állandó
    (*saját számolás*); BioZoom-nagyító: palack → darab → mikroműanyag (5 mm) → nanoméret;
  - **lánc és olló:** a PET ismétlődő egysége (KemMol, golyó–pálcika), az észterkötésen egy „olló” (enzim) – a
    hasítás termékei (tereftálsav, etilénglikol, Yoshida 2016);
  - **három út** kártyán: aprózódás ↔ biológiai lebomlás ↔ ipari komposzt, a szabvány feltételeivel.
- **„Wow”:** tíz felezés után ugyanabból a darabból milliárdnyi részecske lesz, ezerszeres felülettel – a tömegmérleg
  mutatója közben meg sem mozdul.
- **Lépésvázlat:**
  1. *Tippelj!* Ha egy 1 cm-es műanyag kockát addig felezünk, míg 10 µm-es darabok lesznek, hány darab lesz? (log-csúszka).
  2. Mennyi műanyag készül: a világtermelés (Plastics Europe), az újrahasznosított rész.
  3. Aprózódás: a kocka felezése; darabszám, felület, tömeg (BioPlot, log-tengely).
  4. Mikroműanyag: definíció (< 5 mm), a nagyító lefelé.
  5. Lebomlás: mi a valódi biológiai lebomlás (CO₂, víz, biomassza); a polimer lánc és az észterkötés (KemMol).
  6. Tévhit-lépés: „lebomló” ≠ „tengerben eltűnik” – ipari komposzt feltételei (EN 13432) ↔ tengervíz (Bagheri 2017).
  7. Enzim: az Ideonella sakaiensis PET-bontó enzimei (Yoshida 2016); a génszerkesztett változatok lehetősége és
     kockázata két oszlopban (25. fejezet, GMO-szabály).
  8. Életciklus: a termék útja (kitermelés → gyártás → használat → hulladék) – hol lehet beavatkozni (kártyák, márka
     nélkül).
  9. Összefoglaló: a kocka, a lánc és a három út egy képen.
- **Tippelj előbb!** (1): log-csúszka; feloldás a 3. lépésben (10⁹ darab: 1 cm / 10 µm = 1000 → 1000³ – *saját
  számolás*).
- **Interaktív:** felezés-csúszka (3–4); enzim-olló gomb (7); a három út kártyái (6).
- **Adatok:**
  - Plastics Europe, „Plastics – the fast Facts 2024”: a világ műanyag-termelése 2023-ban 413,8 Mt (előzetes); 2022:
    400,4 Mt; fosszilis alapú 90,4 %, mechanikailag újrahasznosított fogyasztói hulladékból 8,7 %, bioalapú 0,7 %,
    kémiailag újrahasznosított 0,1 % *(ellenőrizve)* –
    https://plasticseurope.org/wp-content/uploads/2024/11/PE_TheFacts_24_digital-1pager.pdf; ipari szövetség – a lecke
    jelzi a forrás típusát;
  - OECD Global Plastics Outlook 2022: a hulladék kb. 9 %-a újrahasznosítva, 22 % helytelenül kezelve
    *(ellenőrizendő – az oldal nem volt elérhető)*;
  - NOAA: az 5 mm-nél rövidebb darabok a mikroműanyagok *(ellenőrizve)* –
    https://oceanservice.noaa.gov/facts/microplastics.html;
  - Yoshida et al. 2016, „A bacterium that degrades and assimilates poly(ethylene terephthalate)”, Science
    351:1196–1199: az Ideonella sakaiensis 201-F6 a PET-et fő energia- és szénforrásként használja; két enzime a PET-et
    tereftálsavvá és etilénglikollá bontja *(ellenőrizve – absztrakt)*; a PETáz/MHETáz név a cikk szövegében
    *(részben)*;
  - EN 13432: legalább 90 % biológiai lebomlás 6 hónapon belül, 90 % szétesés 12 héten belül, ipari komposzt
    50–60 °C *(részben – a European Bioplastics ismertetője, ipari szövetség)*; a szabvány szövege fizetős;
  - Bagheri et al. 2017, Global Challenges 1(4):1700048: PLA, PCL, PHB, Ecoflex és PET egy évig mesterséges
    tengervízben és édesvízben; csak az amorf PLGA bomlott le teljesen *(ellenőrizve)* – PMC6607129;
  - a mikroműanyag egészségügyi hatásának állása *(ellenőrizendő)* – WHO-jelentés (pl. 2019/2022) vagy EFSA, lektorral;
  - felezési számolás *(saját számolás)*.
- **Modulok:** TtTipp, BioZoom (nagyító), KEM_ELEMEK → KemTx → KemAtom → KemMol **v1.2** (PET-egység, észterkötés;
  + `shared/matek/mtext.js`), BioPlot (log-tengely). `JELÖLT`: `TtFrag` (felezett kocka, darabszám–felület–tömeg
  mérleg, enzim-olló) – 4.3.
- **Ne ismételd:** kémia 9–10/09 etén, polimer (polimerizáció), kémia 7–8/14 kőolaj – hivatkozás; földrajz 9–10/15
  lábnyom – hivatkozás.
- **Buktatók:**
  - Nincs márka, palackfajta-reklám, „bűnös ország”; a mikroműanyag egészségügyi hatásáról csak a forrásbeli állás.
  - A KemMol **v1.2**-t másold (`1b46d47c…`), ne a v1.1-et (`685c3f6b…`) – mindkettő fejléce „v1.1”-gyel kezdődik
    (4.1).
  - A GMO-szabály: tény és értékkérdés külön sorban; a lecke nem foglal állást.
- **Lektor:** ajánlott (környezetkémikus).

### 17 · `17-gepi-tanulas` – Hogyan tanul egy gép?

- **Fejléc:** `témakör: 8. Jövőképek · programok: Fizika 2., Fizika 4.`. Spec: `"sources": true`, `"maxWords": 55`,
  `"math": true`, `"review": ["MI-kutató"]` (ajánlott).
- **Kerettanterv (szó szerint):**
  - TT8 fejlesztési feladat: „A technológiai fejlődés jövőformáló hatása, a lehetőségek, korlátok és veszélyek
    áttekintése (közlekedési eszközök és módok, munkakörnyezet és robotizáció, infokommunikáció)”; „A növekvő
    adatmennyiség feldolgozásának módszerei (big data technológiák), az ebben rejlő előnyök és veszélyek”; fogalmak:
    „számítógépes modell, szimuláció, előrejelzés”; javasolt tevékenység: „Vita a növekvő adatmennyiség
    felhasználásában rejlő lehetőségekről és a megfontolandó kockázatokról”;
  - Fizika 2.: „fizikai szempontból látja a robot működésének lényegét, a mesterséges intelligencia megvalósulásának
    példáit;”; „megérti a mesterséges intelligencia, a robotika etikai vonatkozásait, előnyeit, kockázatait,
    társadalmi hatását.”; „A gépi tanulás lényege”; fogalmak: „mesterséges intelligencia, gépi tanulás”;
  - Fizika 4.: „Az idegsejt-hálózatok működésének elvi lényege”; „Mesterséges neurális hálózatok és alkalmazásuk”;
    „látja a hálózatokkal kapcsolatos alapvető ismeretek megjelenését a kommunikációs technológiában és a
    mesterséges intelligencia megvalósításában.”.
- **Tanulási cél:** a diák lássa, hogy a gépi tanulás **hibából javító számolás**:
  - egy mesterséges neuron súlyozott összeget képez, és küszöböz;
  - a tanítás a súlyokat lépésenként arra tolja, amerre a hiba csökken (gradiensmódszer) – a döntési határ a
    szeme előtt fordul be;
  - több neuron (rejtett réteg) görbe határt tud;
  - **túltanulás**: a tanítóadatot hibátlanul „megjegyző” modell új adaton rosszabb – ezért kell teszthalmaz;
  - az idegsejt-hasonlat honnan jön és hol sántít.
- **Tévhitek:**
  - „A gép érti, amit csinál.” Súlyok és számolás; a lecke a „hasonlat” bélyeget használja az idegsejtre.
  - „Minél jobban illeszkedik a tanítóadatra, annál jobb.” Túltanulás – a teszthiba görbéje.
  - „A gép objektív.” A tanítóadat torzítása átmegy a modellbe (kitalált példán, „kitalált adat”).
- **Kulcsvizuál:**
  - **pontfelhő két osztállyal** (kitalált adat, seedelt, MatRand) egy síkon (MatPlot); egy neuron döntési egyenese,
    amely tanítási lépésenként fordul (zárt képlet: a súlyok a lépésszámból előre számolva);
  - **hibagörbe:** tanítóhiba és teszthiba a lépések függvényében; a rejtett neuronok számának csúszkájával a
    teszthiba U-alakot ír le;
  - **neuron ↔ idegsejt:** bemenetek, súlyok (vonalvastagság), összegzés, kimenet – mellette sematikus idegsejt
    („hasonlat”).
- **„Wow”:** a „tanítás” gombra az egyenes a véletlen kezdőállásból néhány tucat lépés alatt befordul a két csoport közé;
  a rejtett neuronok számát túlhúzva a határ kígyózni kezd, minden tanítópontot elkerül – és a teszthiba felugrik.
- **Lépésvázlat:**
  1. *Tippelj!* Kb. hány idegsejt van az emberi agyban? (log-csúszka 10⁶–10¹²).
  2. Neuron: bemenetek × súly → összeg → küszöb (Rosenblatt 1958, perceptron); a hasonlat és a határai.
  3. A feladat: két csoport pontjai (kitalált adat); a döntési egyenes a súlyokból.
  4. Tanulás: hiba → a súlyok kis lépése a hiba csökkenésének irányába (gradiens) – lépésenként, „lépés” csúszkával.
  5. Ha nem egyenes a határ: rejtett réteg (2–3 neuron), görbe határ.
  6. Tévhit-lépés: túltanulás – a rejtett neuronok csúszkája, tanító ↔ teszthiba.
  7. Torzítás: ha a tanítóadatból hiányzik egy csoport, a határ rossz helyre kerül (kitalált példa).
  8. Honnan jön? A 2024-es fizikai Nobel-díj (Hopfield, Hinton) – indoklás saját fordításban; idővonal-kártya
     1958 → 2024.
  9. Összefoglaló: pontfelhő, határ és hibagörbék egy képen.
- **Tippelj előbb!** (1): log-csúszka; feloldás a 2. lépésben (≈ 86 milliárd).
- **Interaktív:** „tanítás” lépés-csúszka (4); rejtett neuronok csúszkája (5–6); adat-kapcsoló (7). A tanítás
  `enter()`-ben előre lefut (seedelt kezdősúly, rögzített tanulási ráta), a rajz a lépésszám zárt függvénye.
- **Adatok:**
  - Nobel-díj, fizika, 2024. október 8.: John J. Hopfield és Geoffrey E. Hinton, „for foundational discoveries and
    inventions that enable machine learning with artificial neural networks” *(ellenőrizve)* –
    https://www.nobelprize.org/prizes/physics/2024/press-release/; a vásznon saját fordítás;
  - Rosenblatt F. 1958, „The perceptron: A probabilistic model for information storage and organization in the
    brain”, Psychological Review 65(6):386–408, doi:10.1037/h0042519 *(ellenőrizve)*;
  - Azevedo et al. 2009, J Comp Neurol 513(5):532–541: 86,1 ± 8,1 milliárd neuron (felnőtt férfiagy, 4 fő mintája)
    *(ellenőrizve)* – a vásznon „≈ 86 milliárd”;
  - a pontfelhő, a súlyok, a hibák *(saját számolás)*, kitalált adaton.
- **Modulok:** TtTipp, MatPlot (+ `mtext.js`; sík, egyenes, hibagörbe), MatRand (seedelt adat). `JELÖLT`: `TtNeuron`
  (neuron-ábra súlyvastagsággal; kis MLP előre számolt tanítással, döntési tartomány-raszter) – 4.3.
- **Ne ismételd:** `../iskola/informatika-mnist.html` (MNIST, rajzolópad – a referencia-repó leckéje) és digitális
  kultúra 7–8/14 ajánló, 7–8/15 szójóslás – hivatkozás; itt nincs kézírás-felismerés és nincs szöveggenerálás.
- **Buktatók:**
  - Nincs cég-, termék- vagy chatbotnév; nincs riogatás („a gép átveszi…”) és nincs ígéret.
  - Hinton és Hopfield élő szerzők: nincs szó szerinti idézet tőlük; a Nobel-indoklás hivatalos szöveg.
  - A neuron–idegsejt hasonlat „hasonlat” bélyeggel; a lecke kimondja, mi hiányzik belőle.
- **Lektor:** ajánlott (MI-kutató).

---

## 4. Építőkockák és gyártási sorrend

Minden modul **bájtra azonosan** kerül át (szerződés 16. fejezet).
- A blokk a `/* ── MODUL: … ` fejlécsortól a sor elején álló `/* ── MODUL VÉGE` jel sorának végéig tart.
- Az md5-öt a sorokat `\n`-nel összefűzve, az utolsó újsor nélkül számoljuk.
- A lecke a blokkot nem módosítja. Ha hiba van benne vagy valami hiányzik, a gyártó **modul-igényt** ír a
  jelentésébe, és a lecke saját kódjában kerüli meg.

### 4.1 Átvehető modulok (változtatás nélkül)

Az md5 2026-12-16-án számolva, a repó összes commitolt leckéjén. Ahol egy modulnak több változata él, a táblában
szereplő az átvehető:
- **KemMol:** a **v1.2** (`1b46d47c…`, 13 lecke) – a fejléce „v1.1 (2026-11-24) · v1.2 (…)”, ezért egy csak az első
  verziószámot olvasó szkript v1.1-nek látja; a valódi v1.1 (`685c3f6b…`, 14 lecke, pl. `kemia-9-10/08-izomeria`)
  **nem** használható ehhez a sorozathoz;
- **FoldChoro:** nem kell (ha mégis: csak a v1.2 `cdb1ad79…`);
- **TortCards:** nem kell.

| Modul | Verzió | md5 | Másold innen (sorok) | Függ | Leckék itt |
|---|---|---|---|---|---|
| TtTipp | v1.1 | `304da4049b85dbfb8ea68f194fbeaf2c` | `tortenelem-9-10/17-forradalom-1848.html` 842–1068 | Lesson; `TtTipp.bind` egyszer | mind |
| TortTimeline | v1.1 | `b69f9ccd4ba63001b00d28b0dadd9678` | `tortenelem-9-10/17-forradalom-1848.html` 1070–1552 | Lesson | 02 |
| MatRand | – | `ebec029c38c397f16f82d068fe8e857e` | `matematika-9-10/15-valoszinuseg.html` 69–414 | Lesson | 01, 08, 12, 13, 17 |
| MatPlot | v1.1 | `939ee0394891fe6a32effb96809a88dd` | `matematika-9-10/15-valoszinuseg.html` 1254–1710 | Lesson; `shared/matek/mtext.js` (matematikai felirathoz) | 06, 14, 15, 17 |
| MatChart | v1.1 | `02e3710065229ffbf2fd7f1ac155933a` | `tortenelem-9-10/16-rendi-orszaggyules.html` 1792–2310 | Lesson (a `mtext.js` opcionális) | 04 |
| FizVec | – | `965fe64fb062ec1beb569b00606911c0` | `matematika-11-12/12-vektorok.html` 769–885 | Lesson; `mtext.js` | 14 |
| BioPlot | v1.2 | `0f70af8dc04e4b69d4a165c249ab40f1` | `termeszettudomany-5-6/13-emberi-test.html` 1058–1324 | Lesson | 01, 05, 08, 09, 10, 11, 12, 13, 14, 16 |
| BioPop | v1.1 | `72bb25ffc8e0fa1ad054c3ab543c5756` | `biologia-9-10/17-klima-elovilag.html` 801–1150 | Lesson (`U.rng`) | 09, 10, 11 |
| BioZoom | – | `61e7a2dc45312eda6abfabbed6a71b98` | `termeszettudomany-5-6/12-to.html` 2160–2415 | Lesson | 11, 16 |
| BioProt | v1.1 | `e2a8124f3a6ff7e647c1d6d2f928fbb8` | `biologia-9-10/13-szinapszis.html` 580–1109 | Lesson | 02 |
| BioCell | v1.1 | `97c8eb7da6cf53f457707fea595a5b53` | `biologia-9-10/13-szinapszis.html` 1110–1939 | Lesson | 02 |
| TtIkon | – | `29a4354a25e286973fac16f443671490` | `termeszettudomany-5-6/14-energia.html` 1618–2549 | 2D vászon | 09 |
| FoldBudget | v1.1 | `78d67527863af2e46ae14a07943c0e2f` | `foldrajz-7-8/16-valuta.html` 2023–2502 | Lesson | 03 |
| FoldChart | v1.1 | `fcd4514675c9d67fc82cc3ee244e3487` | `tortenelem-9-10/15-iparosodas.html` 1747–2230 | Lesson | 03, 06, 07 |
| TortMap | v1.3 | `eae9eab8903363c5f791d899d7957b30` | `tortenelem-9-10/17-forradalom-1848.html` 1790–2373 | `shared/tort/proj.js` + térképfájl | 07, 15 (a TortGlobe miatt) |
| TortGlobe | v1.1 | `35472d60b468679e013140e7db43d6c6` | `tortenelem-7-8/09-hideghaboru.html` 2837–3138 | TortProj (`shared/tort/proj.js`), TortMap **előtte**, `shared/tort/map-vilag.js` | 07, 15 |
| KemGHS | – | `ced88f410069c14641d5537be84a1fe3` | `termeszettudomany-5-6/15-hegyek.html` 1006–1231 | Lesson | 12 |
| KEM_ELEMEK | – | `a32dc2bc97eef6c4176b2a21225ac60d` | `kemia-9-10/16-ozonlyuk.html` 326–394 | – | 05, 16 |
| KemPSE | – | `aced8b1131b1082fd8903c2c7e4b54a4` | `kemia-7-8/07-ionok-kristalyok.html` 945–1028 | KEM_ELEMEK **előtte** | 05 |
| KemTx | v1.3 | `3c5231db7747cbe014d53330ce0f5993` | `kemia-9-10/16-ozonlyuk.html` 396–648 | Lesson, `mtext.js` | 16 |
| KemAtom | v1.1 | `b23bc910f81229720d482f994a8fe987` | `kemia-9-10/16-ozonlyuk.html` 650–879 | KEM_ELEMEK, KemTx | 16 |
| KemMol | **v1.2** | `1b46d47caf73f5c310708c8bbbbd6f7f` | `kemia-9-10/16-ozonlyuk.html` 881–1532 | KEM_ELEMEK, KemTx, KemAtom | 16 |

A sorszámok a 2026-12-16-i állapotra vonatkoznak. Ha a forrásfájl azóta változott, a blokkot a fejlécsor szerint keresd
meg – **az md5 dönt**.

**Nem veszel át** (ebben a sorozatban nincs rá szükség, vagy a vizuálja egy kész leckéé):
- `TortCards`, `TortSource`, `FoldChoro`, `FoldClimate`, `FoldFlow`, `FoldSection`, `TtMuszer`, `BioBody`, `BioFlow`,
  `BioNet`, `BioDNS`, `BioGene`, `BioTree`, `DeepTime`, `KemOrg`, `KemLab`, `Reszecske`, `Dig…`, `Mag…`, `Tort…` a
  TortTimeline, TortMap és TortGlobe kivételével.
- Ha egy gyártónak mégis kellene egy, a jelentésben indokolja, és csak bájtra azonosan, md5-tel veszi át.

**Grafikon leckénként egy:** BioPlot (biológia, kémia, log-tengely), FoldChart (idősor évszám-tengelyen), MatPlot
(fizikai görbe, képlettel) vagy MatChart (oszlopdiagram). A 4.2 tábla adja, melyik; kettőt csak ott, ahol a tábla
írja (06, 14).

### 4.2 Leckénként: mit, honnan, milyen sorrendben

A `<script src>` sorrend:
1. `<lecke>.content.js`;
2. `../../shared/lesson.js`;
3. (MatPlot, FizVec, KemTx esetén) `../../shared/matek/mtext.js`;
4. (TortGlobe esetén) `../../shared/tort/proj.js` → `../../shared/tort/map-vilag.js`;
5. a lecke szkriptje.

A szkripten belül a modulok sorrendje:
TtTipp → TortTimeline → MatRand → MatPlot → MatChart → FizVec → BioPlot → BioPop → BioZoom → BioProt → BioCell →
TtIkon → FoldBudget → FoldChart → TortMap → TortGlobe → KemGHS → KEM_ELEMEK → KemPSE → KemTx → KemAtom → KemMol.

| Lecke | Modulok sorrendben (md5 első 8 jegye) | Adatfájlok | `JELÖLT` (4.3) |
|---|---|---|---|
| 01 | TtTipp `304da404` → MatRand `ebec029c` → BioPlot `0f70af8d` | – | `TtTrial`, `TtDilute` |
| 02 | TtTipp → TortTimeline `b69f9ccd` → BioProt `e2a8124f` → BioCell `97c8eb7d` | – | `TtMrna` |
| 03 | TtTipp → FoldBudget `78d67527` → FoldChart `fcd45146` | – | `TtBasin` |
| 04 | TtTipp → MatChart `02e37100` | – | `TtSankey` |
| 05 | TtTipp → BioPlot → KEM_ELEMEK `a32dc2bc` → KemPSE `aced8b11` | – | `TtOre` |
| 06 | TtTipp → MatPlot `939ee039` → FoldChart | `mtext.js` | `TtLorenz`, `TtEbm` |
| 07 | TtTipp → FoldChart → TortMap `eae9eab8` → TortGlobe `35472d60` | `proj.js`, `map-vilag.js` | `TtOrbit` |
| 08 | TtTipp → MatRand → BioPlot | – | `TtBell` |
| 09 | TtTipp → BioPlot → BioPop `72bb25ff` → TtIkon `29a4354a` | – | `TtLpi`, `TtMass` |
| 10 | TtTipp → BioPlot → BioPop | – | `TtDaisy` |
| 11 | TtTipp → BioPlot → BioPop → BioZoom `61e7a2dc` | – | `TtGrowth`, `TtFoodChain` |
| 12 | TtTipp → MatRand → BioPlot → KemGHS `ced88f41` | – | `TtDose` |
| 13 | TtTipp → MatRand → BioPlot | – | `TtLiability`, `TtTwins` |
| 14 | TtTipp → MatPlot → FizVec `965fe64f` → BioPlot | `mtext.js` | `TtDeflect` |
| 15 | TtTipp → MatPlot → TortMap → TortGlobe | `mtext.js`, `proj.js`, `map-vilag.js` | `TtClock` |
| 16 | TtTipp → BioPlot → BioZoom → KEM_ELEMEK → KemTx `3c5231db` → KemAtom `b23bc910` → KemMol `1b46d47c` | `mtext.js` | `TtFrag` |
| 17 | TtTipp → MatRand → MatPlot | `mtext.js` | `TtNeuron` |

Saját adat (idősor, táblázat) **a lecke kódjában** van, adatblokkban, a forrással és a megnézés dátumával – új közös
`shared/` adatfájl nem készül (0/6). A hosszabb sorok (HadCRUT5/IGCC évenként, jégfurat-CO₂ ritkítva, NCD-RisC két
évjárat) a lecke HTML-jében, a forrás licencével egy megjegyzésben.

Ellenőrzés a gyártónak, a saját leckéjére: a scratch-mappájában írt saját szkripttel kiszámolja a leckéje minden
`MODUL`-blokkjának md5-jét, és összeveti a 4.1 táblával. Eltérés esetén a blokkot újramásolja, nem javítja.

**Ismert buktatók** (a korábbi tervek és METRIKAK alapján; a lecke kódjában kerüld meg):
- **`"chem"` és MatText:** a `"chem": true` leckében (05, 06, 07, 16) a panel képletei a builddel alakulnak
  (`CO2` → CO₂). Vásznon a `MatText` `{chem: true}` hívással. Matematikai egyenlet (Lorenz, energiamérleg) a vásznon
  `MatText`-tel, a panelen Unicode-dal (a `"math"` nem kapcsolható be mellé).
- **TortGlobe:** TortMap és `map-vilag.js` nélkül nem indul; a feliratokat a TortMap ütközéskezelője rendezi –
  jelenetenként eltérő id-előtag.
- **FoldChart:** az `upTo` log-skálán lineárisan interpolál; `U.mix` `rgb()`-t ad, a FoldChart `#rrggbb`-t vár.
- **BioPop.ode:** rögzített `dt`-vel az `enter()`-ben fut, ≤ 200 ms; a rajz a lépésindex és a csúszka zárt
  függvénye (Daisyworld: a csúszka minden állására előre számolt egyensúly, nem élő integrálás).
- **TtTipp.stamp():** `a ≤ 0,005`-nél `null`-t ad.
- **`__qaStates`:** a kulcs 1-alapú lépésszám; `Lesson.create({resetCtx: true})`; kattintás: `L.pointer.pressed`;
  `slider.set(v, {fire: true})`.
- **KemMol:** a v1.2 kell (`1b46d47c`); a KemMol a KEM_ELEMEK, KemTx, KemAtom **után** jön.

### 4.3 `JELÖLT` blokkok – új építőkocka, egyelőre leckén belül

A párhuzamos gyártás miatt új modul **nem** készül (0/6). Ahol új rajzoló egység kell, a lecke a **saját** változatát
írja meg, egy jól elhatárolt blokkban:

```text
/* ── JELÖLT: <név> (<Névtér>) · lecke: termeszettudomany-11/NN-slug, <dátum> ── */
   <3–10 soros API-leírás: függvények, paraméterek, mit rajzol; a lecke kódjára nem hivatkozik>
const <Névtér> = (() => { … })();
/* ── JELÖLT VÉGE ── */
```

A blokk szabályai:
- saját névtérben él, és a `Lesson` motoron meg a 4.1 modulokon kívül semmire nem támaszkodik;
- minden felirata `L.tx`/`L.pill` (QA, review mód);
- az állapota zárt képletű (lépésindex, `L.st`, vezérlő) – visszafelé léptetve is helyes;
- egy leckében **legfeljebb két** `JELÖLT` blokk;
- a névtér **csak az alábbi táblából** – egyik sem ütközik a repó meglévő modul- vagy jelöltnevével (`TtIkon`,
  `TtMuszer`, `TtTipp` foglalt).

| Jelölt | Névtér | Lecke | Mit tud (minimum) | Később |
|---|---|---|---|---|
| Kísérleti aréna | `TtTrial` | 01 | N pötty tartós állapot + seedelt zaj pontszámmal, belépési szűrő, két csoport (sorsolás / kiválasztás), két hisztogram, különbség-felirat | kutatásmódszertani leckék |
| Hígítási sor | `TtDilute` | 01 | lépcsős hígítás (×10 vagy ×100), molekulaszám log-skálán, „< 1” határ kiemelése | kémia (oldatok) |
| mRNS és sejtgépezet | `TtMrna` | 02 | nukleozid-gyöngysor (módosított jelöléssel), lipid burok, riasztó-jel, riboszóma, fehérje kiépülése, lebomlás | `BioCell`-kiegészítés |
| Tómedence | `TtBasin` | 03 | felülnézeti sokszögek dátum szerint, metszet terület–mélység görbével, vízszint és sótartalom-szín | `FoldSection`-kiegészítés |
| Energiafolyam | `TtSankey` | 04 | 1 bemenet → N ág arányos vastagsággal, felirat az ágon, két sáv egymás alatt, áttűnés | `MatChart`-bővítés |
| Kőzetblokk | `TtOre` | 05 | seedelt szemcsés blokk, határvonal-küszöb szerinti színezés, „meddőhegy” arányos téglával | – |
| Lorenz-együttes | `TtLorenz` | 06 | N pálya rögzített lépésű RK4-gyel előre számolva, 2D vetület, felhő-rajz, ρ-paraméter | fizika (káosz) |
| Energiamérleg-modell | `TtEbm` | 06 | egydobozos modell: C · dT/dt = F(t) − λT, kényszer-komponensek kapcsolóval, sáv λ-tartományra | földrajz (éghajlat) |
| Pályagép | `TtOrbit` | 07 | ellipszis-pálya (nagyított excentricitás), ferde tengely, precesszió-szög, nyári besugárzás-mutató | csillagászati leckék |
| Eltolt eloszlás | `TtBell` | 08 | normális sűrűség, eltolás és szórás, küszöb, farok-kitöltés, arány-felirat | `BioPlot`-bővítés |
| Populáció-szálak | `TtLpi` | 09 | N seedelt idősor indexálva, mértani/számtani átlag, kizárási szűrő, átlagvonal | – |
| Tömegnégyzetek | `TtMass` | 09 | területarányos négyzetek egymásba ágyazva, ikonhely, kinyíló címke | `BioZoom`-kiegészítés |
| Százszorszép-bolygó | `TtDaisy` | 10 | korong-bolygó fekete/fehér foltokkal a lefedettség arányában (seedelt elhelyezés), napfény-jel | – |
| Növekedési görbe | `TtGrowth` | 11 | log-tengelyű növekedés (lappangás, exponenciális, telítés), hőmérsékletfüggő ráta, veszélyzóna-sáv | biológia (mikrobák) |
| Élelmiszerlánc | `TtFoodChain` | 11 | láncszem-sáv, ágak a veszteség/hulladék arányával, két mérőszám külön színnel | `TtSankey`-vel összevetendő (a kettő függetlenül készül) |
| Dózis–hatás | `TtDose` | 12 | szigmoid log-dózison, reagáló pöttysor seedelt érzékenységgel, kategóriasáv határokkal | kémia, biológia |
| Küszöbmodell | `TtLiability` | 13 | fogékonysági harang sok kis hatásból, küszöb, környezeti eltolás, kiemelt farok, pöttyszámláló | `TtBell`-lel összevetendő (függetlenül készül) |
| Ikerpárok | `TtTwins` | 13 | pár-pöttyök szórásképe (egypetéjű ↔ kétpetéjű), korreláció-felirat | – |
| Pályamódosítás | `TtDeflect` | 14 | két pálya, lökés-nyíl, figyelmeztetési idő → elmozdulás, kettős kisbolygó keringési idővel | fizika (pályák) |
| Két óra | `TtClock` | 15 | két számlap, a második eltérés-nagyítóval, felhalmozódó eltérés napokra, előjelszín | – |
| Aprózódás | `TtFrag` | 16 | felezett kocka (izometrikus), darabszám–felület–tömeg mérleg, enzim-olló animáció | – |
| Neuron | `TtNeuron` | 17 | neuron-ábra súlyvastagsággal, kis MLP előre számolt tanítási pályával, döntési raszter, hibagörbe | informatika (gépi tanulás) |

A jelentésben a gyártó felsorolja a `JELÖLT` blokkjait (név, sorok, md5), és megírja, mi hiányzott a meglévő
modulokból. A hasonló jelöltek (`TtSankey` ↔ `TtFoodChain`, `TtBell` ↔ `TtLiability`) **egymástól függetlenül**
készülnek; az összevonás a következő karbantartási kör dolga.

### 4.4 Gyártási sorrend – egyetlen hullám

Mind a 17 lecke **egyszerre**, 17 független al-ügynökkel készül; nincs gazdalecke. A leckék között nincs függés:
egyik sem vesz át semmit egy másik TT-11 leckéből (sem kódot, sem adatot), csak a 4.1 tábla meglévő moduljait és a
`shared/` fájlokat. A 7–8. és 9–10. leckékre csak **szövegben** (`> megjegyzés:`) hivatkoznak.

Szabályok a párhuzamos munkához (a szerződés 34. fejezete is):
- **Saját scratch-mappa leckénként:** `build/scratch/tt11-NN/` (pl. `build/scratch/tt11-07/`).
  - Itt van minden ideiglenes fájl: letöltött forrás, számoló szkript, md5-ellenőrző.
  - A letöltött forrás egy **almappába** kerül, megbízhatatlan adatként (`python3 -I`, a szkript nem abban a
    mappában).
  - A közös `build/scratch/` gyökerébe és más mappába nem ír.
- **Csak a saját fájljait írja:** `leckek/termeszettudomany-11/NN-slug.{md,html,content.js}`. A `leckek/README.md`-t, a
  `SZERZODES.md`-t, a `shared/`-et, a `tools/`-t, más leckét nem.
- **Build csak a saját leckére**, a `--all` tilos: `python3 tools/build_lesson.py leckek/termeszettudomany-11/NN-slug.md`.
  - A QA **csak** így fut (a rendszer-Pythonban nincs Playwright):
    `uv run --no-project --with playwright==1.65.3 python3 tools/qa_lesson.py leckek/termeszettudomany-11/NN-slug.html …`
  - A QA az alapértelmezett `build/qa/NN-slug/` mappába megy; a slugok egyediek (2026-12-16-án ellenőrizve: nem
    ütköznek a `build/qa/` meglévő mappáival, sem a magyar, matematika, történelem 11–12. slugjaival).
  - A `build_index.py`-t nem futtatja.
- **Nem commitol**; a kész leckét a koordinátor commitolja – **csak a B1–B2 indexjavítás után** (0/5, 5.).
- A `leckek/termeszettudomany-11/` mappát az első gyártó hozza létre (`mkdir -p`); ez nem ütközés.

**Becsült költség:**
- **Token:** a korábbi sorozatok szerint ~200–270 ezer token/lecke. A TT-11 leckéi forrás- és modelligényesek (sok
  *(ellenőrizendő)* sor, numerikus modell, lektori blokk), ezért **~250–320 ezer token/lecke**, 17 leckére
  **≈ 4,3–5,4 millió token**.
- **Falióra:** párhuzamosan kb. egy lecke ideje (45–75 perc), ha a gép bírja a 17 headless Chromium QA-futást; ha
  nem, a koordinátor a QA-t sorba állíthatja.

---

## 5. Build-, QA- és motorigények

A `build_lesson.py` és a `qa_lesson.py` a leckék gyártásához **elég** (spec: `sources`, `review`, `maxWords`, `chem`,
`math`; a negyedik metaadat-kulcs nem hiba – 0/4). Az **index** viszont nem tudja megjeleníteni a sorozatot.

**Próba (2026-12-16, `build/scratch/terv-tt-11/indexproba.py`):** a `tools/build_index.py` `PLAN_RE`-jét,
`topics()`-át és `lessons()`-át importálva, a `build()` hívása és bármilyen írás nélkül. Az eredmény:
- `PLAN_RE` → `('Természettudomány', '11')`, a 3. sorból; a „## 2. A leckék” tábla regexe **mind a 17 sort**
  beolvassa (slug, cím, témakörszám 1–8);
- a `lessons()` 17 tervezett TT-11 tételt ad (`evfolyam` = „11”);
- a `build()` a `termtud/11` cellát keresné – **nincs ilyen** (a `topics()` a 11. évfolyamos sorokat a
  `termtud/11–12` cellába gyűjti, mert a „11–12” oszlop sávkészlete `{"11–12", "11", "12"}`);
  - ma a 17 tervezett lecke „figyelem (nem commitolt, kihagyva)” sorral **kimarad**: az indexben a TT 11–12. cella
    40 témaköre „hamarosan” nélkül, leckék nélkül látszik;
  - egy **commitolt** TT-11 leckénél a `build()` `SystemExit`-tel **leáll** („nincs ilyen tantárgy/évfolyam:
    Természettudomány 11”);
- csak a B1 javítással (helyes cella) is minden lecke illesztetlen marad, mert a 40 sornak van `modul` mezője
  (Természettudomány 8, Biológia 11, Fizika 7, Kémia 5, Földrajz 9), és a `not t["modul"]` feltétel mindet kizárja;
- **B1 + B2 együtt: mind a 17 lecke a „Természettudomány” modul helyes témaköréhez illeszkedik** (0 illesztetlen).

**Blokkoló igények (a koordinátor vagy egy külön karbantartó; a gyártó nem nyúl a `tools/`-hoz):**
- **B1 – évfolyam → oszlop:** a `build()` a lecke évfolyamát (`11`) a `GRADES` sávkészlete szerint képezze le az
  oszlopra (`11–12`), és a témakört a `t["sav"] == evfolyam` sorok közül válassza.
- **B2 – modulos témakör:** a témakör-egyezés fogadja el a `t["modul"] == tantárgy` sort is (az integrált program
  modulja „Természettudomány”), ne csak a modul nélkülit.
- Amíg a B1–B2 nincs kész, a TT-11 leckék **nem commitolhatók** (különben az index-build leáll). Ha a koordinátor a
  javítással egy commitban adja be őket, ez nem gond.

**Nem blokkoló, a karbantartási körre:**
- **B3 – programok:** az index olvassa a fejléc `programok:` kulcsát (0/4), és tegye a kártyát a szaktárgyi program
  témaköre alá is, „kapcsolódó” jelöléssel. Így a Biológia, Fizika, Kémia, Földrajz program tanára a saját 37
  témakörénél is látja a leckét (7.1). A tervtábla „Programok” oszlopa ugyanezt adja; a regexnek csak a 3. oszlop
  kell.
- **„Frissítendő” jelölés** (14: CNEOS-számok; 06: IGCC-sor; 09: LPR-kiadás): a build listázhatná a `frissítendő`
  sorokat egy jelentésbe.
- **Licenc-mező az adatsorokhoz:** a build figyelmeztethetne, ha egy hosszú idősor (`series`) mellett nincs
  `<!-- licenc: … -->` megjegyzés (1.4).
- **Közös `shared/` adat:** ha a HadCRUT5/IGCC és a jégfurat-sor később más leckéknek is kell, közös adatfájl lehet.

---

## 6. Tanulságok a korábbi párhuzamos gyártásból (amire a gyártó figyeljen)

1. **A terv számai hibásak lehetnek.** Itt három kutató ellenőrizte a számokat, és már a tervezés közben is jött
   javítás. Példák:
   - a Daisyworld q′ értéke 20, nem 2,06 · 10⁹;
   - a Greenspoon-féle emlőstömeg nedves tömeg, nem szén;
   - a Neukom-cikk a XX. századról szól;
   - a GPS µs/nap értékei 45,8 és 38,6, nem 45,7 és 38,5.

   A *(részben)* sorokat nyisd meg; az *(ellenőrizendő)* sort forrás nélkül hagyd ki; a javítást
   `> tervjavítás:` sorban jelezd.
2. **Valódi modell, determinisztikusan** (25. fejezet): seed, rögzített lépés, `enter()`-ben előre futtatva; a rajz
   a lépésindex és a csúszka zárt függvénye – `--det` és `--back` QA.
3. **Kevés szám a vásznon:** egy lépésben legfeljebb 2–3 kiírt szám; a többi a kártyán vagy a `.md`-ben.
4. **A modulok kerülőútjai a leckében maradnak** – ne javítsd a modult, írd le a jelentésben.
5. **Headless időzítés:** késői állapot képernyőképéhez állítsd a `__lesson.st`-t.
6. **Windows-fontok:** szöveghez igazodó doboz (`measureText`), bőven ráhagyással.

---

## 7. Lefedettség és tartalék

### 7.1 Programonként és témakörönként

**Integrált program (Természettudomány, 68 óra): 8/8.**

| # | Témakör (óra) | Lecke | Ami kimarad – hol tanítható |
|---|---|---|---|
| 1 | A természet megismerése (6) | 01, 02 | ókori és középkori világmagyarázatok, tudomány és hit – szándékosan nincs animáció |
| 2 | Az ember környezetformáló tevékenysége (8) | 03 | demográfia – földrajz 9–10/10; Húsvét-sziget – 7.3 tartalék |
| 3 | Nyersanyagok, energiaforrások (10) | 04, 05 | fosszilis típusok, kőolajár – kémia 7–8/14, földrajz 7–8/06 |
| 4 | Változó éghajlat (10) | 06, 07, 08 | légkörzés, El Niño – földrajz 9–10/05; 7.3 tartalék |
| 5 | Az élővilág sokszínűsége (8) | 09, 10 | biomok – biológia 7–8/05; invazív fajok – biológia 9–10/17 |
| 6 | Környezet és egészség (10) | 11, 12, 13 | levegőminőség, ivóvíz, dohányzás – 7.3 tartalék |
| 7 | Kozmikus környezetünk (6) | 14, 15 | Naprendszer, Hold, ózonpajzs – fizika 7–8/15–16, kémia 9–10/16 |
| 8 | Jövőképek (10) | 16, 17 (+04, 15 javasolt tevékenysége) | népesség-előrejelzés – földrajz 9–10/10; ökológiai lábnyom – földrajz 9–10/15 |

**Szaktárgyi programok: 29/32 témakör érintett** (összesen 37/40):

| Program | Témakör | Lecke |
|---|---|---|
| Biológia | 1. Az élet története | 14 (K–Pg kihalás) |
| | 2. Földi édenkertek | 10 |
| | 3. Alkalmazkodás a változó környezethez | 03, 09 |
| | 4. Velünk élő élővilág | 11 (mikrobák) |
| | 5. Testünk az időben | 13 (**részben**: csak a növekedés) |
| | 6. Utak az egészséghez | 01, 02 |
| | **7. Szenvedélyeink nyomában** | **nincs** – a drogok mechanizmusa: biológia 9–10/13 szinapszis; tartalék 1 (dohányzás túlélési görbéje) |
| | 8. Ételek, élelmiszerek, táplálkozás | 11 |
| | **9. Az egészséges környezet** | **nincs** – tartalék 2 (beltéri levegő) |
| | 10. Genetikai örökségünk | 13 (a rassz-sorokat szándékosan nem – 1.3) |
| | 11. Biológia és jövő | 02, 06 |
| Fizika | 1. Mindennapi természeti jelenségek… | 06, 07, 08 (a földrengés, Coriolis, cunami: földrajz 9–10/03, 05) |
| | 2. Eszközök… | 17 (robot, drón: tartalék) |
| | 3. Fantázia és valóság… | 14, 15 |
| | 4. A kommunikáció fizikája | 17 |
| | 5. A modern kor emberének nagy vállalkozásai… | 15 (részecskegyorsító, gravitációs hullám: tartalék) |
| | 6. A józan ész és a fizika… | 01 |
| | 7. Ahogy a fizika a múltat alakította | 04, 15 |
| Kémia | 1. Kémia mindenhol | 04, 11 |
| | 2. Különleges és veszélyes anyagok | 12, 16 |
| | 3. Kémiai mítoszok nyomában | 01, 12 |
| | 4. Utazás a Nobel-díj körül | 02 |
| | 5. Az egyetlen járható út: a fenntarthatóság | 03, 05, 06, 16 |
| Földrajz | 1. Energia és nyersanyag… | 05 |
| | 2. Az élelmiszer-termelés és- fogyasztás… | 11 |
| | **3. Demográfiai válsághelyzetek…** | **nincs** – földrajz 9–10/10 népesség (lendület, korfa), 9–10/11 fejlettség |
| | 4. Szolgáltatások a 21. században… | 04 |
| | 5. Az éghajlatváltozás kérdései | 06, 07, 08 |
| | 6. A víz mint erőforrás… | 03 |
| | 7. Hulladéktermelés és -felhasználás | 05, 16 |
| | 8. A természeti katasztrófák… | 08 |
| | 9. A környezeti hatások következményei… | 09, 16 |

### 7.2 Kinyerési és forrásbeli hibák (`kerettanterv/termeszettudomany/11-*.md`, javítás nélkül)

A leckék a forrás szövegét **betűhűen** idézik; ezek a hibák a forrásból vagy a kinyerésből jönnek, a Markdownban
nem javítjuk:
- **Írásjel:**
  - Biológia 1.: „rendelkezik;,” (pontosvessző + vessző);
  - Biológia 9. fogalmai: „lebegő por, , nitrogén-oxidok” (dupla vessző);
  - Földrajz 9. tanulási eredményei: a második sor pontosvesszője után pont.
- **Szerkezet:**
  - Biológia 11.: a tanulási eredmények listájában egy sor `### hiteles források …` címsorként (a kinyerés
    címsornak olvasta);
  - Fizika 6. tanulási eredményei közt üres „-” sor;
  - a fájlok végén maradék `**` / `**` sorok (fizika, integrált);
  - Biológia 3.: a félkövér egy mondat közepén szakad meg („**megérti és példákkal igazolja, hogy az élőlények
    környezetének** lassú, …”);
  - Biológia 2., 5., 6., 8., 10., 11. és Kémia 4.: a „Fogalmak” szakasz üres.
- **Összeolvadás:** integrált 5. témakör, javasolt tevékenység: „…esettanulmányok, filmek alapján A fajok
  sokféleségének megőrzése mellett érvelő…” (két tétel egy sorban).
- **Elírás:**
  - „ívóvíz” (integrált 6. témakör, kétszer – a következő sorban helyesen „ivóvíz”);
  - Földrajz 2. címe: „és- fogyasztás” (szóköz a kötőjel után);
  - Földrajz 2.: „az különféle”;
  - Földrajz 3.: „demográfiai válság változások”;
  - Földrajz 7.: „médiasegítségével”;
  - Fizika 6.: „Tycho de Brahe”;
  - integrált 6. témakör fogalmai: „életvitel” kétszer.
- **Óraszám:** a Biológia és a Fizika 1–7. témakörét a sáv-táblázat óraszám nélkül sorolja; a `temakorok.json` és a
  témakör-fejlécek adják (Biológia 6/6/9/6/6/6/6/6/6/6/5, Fizika 9/11/9/9/11/8/11).
- **Ismétlés:** az integrált program 1., 4., 5. és 7. témakörének több sora szó szerint egyezik a szaktárgyi
  programokéval (pl. „A Gaia-elmélet főbb gondolatainak megbeszélése, jelentőségének értékelése” – TT5 és Biológia 2.);
  a briefek mindkét helyet megnevezik.

### 7.3 Tartalék-jelöltek (fontossági sorrendben)

1. **`dohanyzas-tulelesi-gorbe`** (TT6, Biológia 7.) – a brit orvosok kohorszvizsgálata (Doll et al. 2004, BMJ –
   *ellenőrizendő*): túlélési görbék, a leszokás életkora; mechanizmus és statisztika, nem stigmatizáló nyelv.
2. **`belteri-levego`** (TT6, Biológia 9.) – CO₂ és szálló por egy osztályteremben: szellőztetés mint
   anyagmérleg (FoldBudget), határértékek (*ellenőrizendő*).
3. **`el-nino`** (TT4, Fizika 1., Földrajz 5.) – a csendes-óceáni hőmérséklet-anomália és a passzát visszacsatolása.
4. **`tengerszint-koltsegvetes`** (TT4, Földrajz 8.) – hőtágulás, gleccserek, jégtakarók összege.
5. **`antropogen-tomeg`** (TT8) – Elhacham et al. 2020: az ember alkotta tárgyak tömege kb. 2020-ban (± 6 év)
   meghaladta az élő biomasszát (≈ 1,1 teratonna) *(ellenőrizve)*.
6. **`teljesitmenysuruseg`** (TT3) – W/m² energiaforrásonként (MacKay 2009: energianövények Európában legfeljebb
   ≈ 0,5 W/m² *(ellenőrizve)*; van Zalk & Behrens 2018 mediánjai *(ellenőrizendő)*).
7. **`mars-hurok`** (TT1, Fizika 6.) – a bolygók hurkolódó mozgása és a modellváltás (geocentrikus → heliocentrikus).
8. További ötletek: részecskegyorsító (p = qBr), gravitációs hullám, attoszekundumos fizika (Nobel 2023), drón
   PID-szabályozással, exobolygó-tranzit, tigrisszúnyog terjedése, Húsvét-sziget (esettanulmány).

### 7.4 Meglévő anyagok (saját ismeret, nincs ellenőrizve)

- **NKP** (Nemzeti Köznevelési Portál): a 11. évfolyamos természettudomány digitális tananyagai.
- **PhET** (University of Colorado): „Greenhouse Effect”, „Natural Selection” szimulációk (részben magyarul).
- **NASA Climate Kids / Eyes on the Solar System**: pályák és kisbolygók (14).
- **IPCC Interactive Atlas**: regionális előrejelzések (06, 08) – a lecke csak hivatkozik.
- **WWF/ZSL Living Planet Index adatbázis** (09).

---

## 8. Szerződés

A gyártó a `leckek/SZERZODES.md` **34. fejezetét** („Természettudomány-kiegészítés (11. évfolyam)”) követi, a 13.,
14., 15., 17., 23., 24. és 25. fejezettel együtt. Ez a terv a briefeket és a modulsorrendet adja; ütközés esetén a
szerződés dönt, és a gyártó az eltérést a jelentésében jelzi.
