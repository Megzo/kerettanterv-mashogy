# Pilot: Magyar nyelv és irodalom 7–8. – gyártási metrikák

A sorozat 2026-12-08-án indult, Team-előfizetéssel, a felhasználó egyéb munkája mellett.

- **Körülmények:** egyszerre legfeljebb **2** al-ügynök (az 5 órás használati limit miatt). A tervet
  (`terv.md`) egy tervező al-ügynök írta (211 196 token, ~33 perc); a leckék a briefek alapján, egyenként
  commitolva készülnek, a terv 4.4 fejezetének párjai szerint.
- **Token:** az al-ügynök összesített tokenszáma a futás végi jelentésből; a koordináló fő munkamenet
  nincs benne.

| # | lecke | kör | token | idő | QA | megjegyzés |
|---|---|---|---|---|---|---|
| 01 | mondatresz-agrajz | 1 | 207 069 | ~35 perc | ✓ nincs hiba (36 `L.checks`) | MagAgrajz gazda (md5 68740fb7), API-bővítések a blokk elején; terv-javítás: az angol szórend nem teljesen kötött (az időhatározó mozoghat); lektor: aláhúzás-jelölés tankönyvfüggő, alanyos szószerkezet alárendelő-e |
| 04 | nyelvjarasok | 1 | ≥45 285 (hiányos: kontextus-összefoglalás) | ~35 perc | ✓ nincs hiba | MagAtlas gazda (md5 e0f471bc); terv-javítás: palóc ȧ (nem å), Juhász D. 10 régiója, MNA-példák régiói; a ȧ nincs a fontokban → `MagAtlas.tx` rajzolt ponttal; lektor: dialektológus (foltok, jelenség-régiók, „kukorica” nevei) |
| 03 | osszetett-mondat | 2 | 196 327 | ~32 perc | ✓ nincs hiba (25 `L.checks`) | Mikszáth-körmondat (Szent Péter esernyője, 1910-es Révai-kiadás, MEK 00954-gyel egyeztetve; 1910-es / mai vesszőhasználat kapcsolóval); terv-javítás: tagmondatok közt „és” előtt is van vessző (AkH. 244 b), függő idézetben az igeidő nem változik; MagAgrajz `clauses`: nincs sortörés a láncban, a vessző rossz helyre kerül kötőszó-pirula és alárendelés esetén (saját `layKM` kerülőút); build: `quoteSets` dokumentálatlan |
| 06 | nyelvrokonsag | 2 | 293 153 | ~33 perc | ✓ nincs hiba, 1 figyelmeztetés (csúszka-állapot = alapkép) | h ↔ k, f ↔ p (Uralonet, Zaicz 2006, Gerstner 2018), BioTree uráli fa „egyszerűsített” bélyeggel, jövevényszó-rétegek; terv-javítás: „in my houses” 3 szó, hat–kuusi / fél–puoli nem szabályos pár (kihagyva); TortMap v1.2 `frame()` / tengerszín, TortSource `card()` null 0 alfánál; lektor: finnugrista (ház–kota esetleg vándorszó, k > h szabály egyszerűsítve, vegyes beszélőszám-források) |
| 02 | nagymama | 3 | 149 530 (a kontextus-összefoglalás miatt valószínűleg hiányos) | ~21 perc | ✓ nincs hiba | szóösszetétel: alá-/mellérendelő, ikerszó, 6 szótagos szabály (AkH. 12, 95., 101–110., 139. §); terv-javítás: a 6 szótagos szabály 139. § (nem 138.), „kettőnél több szóból” (nem „háromnál több tag”), a két tagú összetétel hossztól függetlenül egybe (matematikatanítás); a kötőjel megengedő („tagolhatjuk”); MagMorph: `= írott alak` csak betű, `open: 0`-nál nincs szóköz, a csempén a szótári tő; lektor: hangsúlypróba, földrengés alanyos besorolása |
| 10 | huszt | 3 | 160 561 (összefoglalás miatt valószínűleg hiányos) | ~27 perc | ✓ nincs hiba (40 `L.checks`) | Huszt + Emléklapra (MEK 00738, hu.wikisource, Heckenast 1840), saját `footFit`, kopogás; Janus Pannonius latinul (la.wikisource 362, V. Kovács S. kiadása – a koordinátor is egyeztette), saját nyersfordítás; terv-javítás: a `MagVers.qty` a helyzeti hosszúságot is számolja, a Huszt keltezése Cseke, 1831. dec. 29.; öt metrikai eltérés (a’/e’ = az/ez olvasat, „egy lehetséges olvasat”); build: `syll` nem fogad tartományt (B3), nincs szinizézis-jelölés |
| 05 | szoalkotas | 4 | 245 321 | ~28 perc | ✓ nincs hiba (44 `L.checks`), 2 szándékos build-figyelmeztetés (`pron` azonos írás/ejtés) | „szógyár” öt géppel (elvonás, szóösszevonás, mozaikszó, szórövidülés, ikerítés), ÚESz-adatok, AkH. 12; terv-javítások: a *lég* szóösszevonás (levegő ég), nem elvonás; a *gyufa* tükörfordítás, a *suli* jövevényszó (kihagyva); csigabiga, icipici egybe; a mozaikszó nem mindig kötőjeles (AkH. 288. §); a nyelvújítás kb. 1770–1872; a Mondolat névtelen; TortTimeline `cards` vezetővonal-keresztezés, MagText `morph` kiemelés nem színezhető (saját kód); lektor: nyelvtörténész (foci képzője, ejtések) |
| 07 | halotti-beszed | 4 | 318 388 | ~41 perc | ✓ nincs hiba (18 `L.checks`) | betűhű szöveg E. Abaffy (1990) átírása nyomán, A. Molnár F. 2001 és hu.wikipedia közlésével összevetve (a hu.wikisource-szöveg hibás – nem alap); saját olvasat és mai átírás „saját átírás” bélyeggel; kódex saját vázlatrajz; terv-javítások: 227 + 48 szó (nem 229), „szümtükhel”, c = k/cs, z = sz/z, Mária-siralom „13. sz. vége”; a ſ, ʒ, ẏ nincs a fontokban → saját `sTx` (f-ből vágott ſ) – közös modulba érdemes; `L.quote` hiányzó kulcsra konzolhibát ír; lektor: nyelvtörténész (olvasat, isa/feleym, Pray és Sajnovics szerepe, első közlés éve) |
| 13 | szent-peter-esernyoje | 5 | 316 785 | ~36 perc | ✓ nincs hiba | az esernyő útja 8 állomással vázlatos térképen (Glogova „kitalált falu”), két szál (MagStory `lanes`), elbeszélés ≠ időrend, Gyuri nyomozása; 5 idézet a Révai-kiadásból (1910, PG 68911) a MEK 00954-gyel összevetve; terv-javítások: „bankutalvány”, nem „letéti jegy”; a régi nyél sorsa ismert (V/2: „három üszög”); a II. rész nagyrészt az I. előtt történik; MagStory `lanes`: név az alap-y-on, részleges szál nincs (saját kód); TtTipp `ok: null` → nincs `tipFeedback`; a `stamp` forgatása felérhet a fölső sorba; lektor: Müncz Jónás ábrázolása (a kor szóhasználata megjegyzésben) |
| 14 | gog-es-magog | 5 | ≥96 004 (hiányos: kontextus-összefoglalás) | ~22 perc | ✓ nincs hiba | térképes tipp (Verecke), két kapu (kb. 460 km), szimbólum, Góg és Magóg (Biblia, Anonymus – latin, saját fordítás), lírai én és Vazul, Pusztaszer-metonímia, régi–új mérleg; szöveg MEK 00588 = hu.wikisource, összevetve az 1906-os első kiadással (PG 43029: „megkérdtem”, „Mégis csak”); terv-javítás: Vereckei-hágó 48,81/23,17, Ópusztaszer ellenőrizve, negyedik tippgomb („Keleten, Erdélyben”); TtTipp `stamp()` elforgatott koordinátában ad dobozt, nincs helytipp kattintással; TortMap hegyréteg túl sötét világos témán (.16 alfa); lektor: irodalomtörténész + történelemtanár |
| 16 | legy-jo-mindhalalig | 6 | ≥45 540 (hiányos: kontextus-összefoglalás) | ~28 perc | ✓ nincs hiba (25 `L.checks`) | reskontó-rejtély tippel, szereplőháló, Pósalaky álma és a lutri, bizalmi háló fejezet-csúszkával (MagStory `net`), vizsgálat (XI.), feszültséggörbe (`arc`), a cím és a Jel 2,10 (Károli); idézetek PG 67140 (Athenaeum 1921) + MEK 00991; terv-javítások: Valkai (nem Valkay), Doroghy Viola (nem Orczy – a koordinátor briefjében is hibás volt), a reskontót Török János vitte el (V., kiderül XII.), Misi hazudik is, a regény döntéssel zárul („Nem.” / „Soha.”), évszám „1890-es évek eleje”; MagStory `net`: csúcs nem rejthető, egy oldalszín; lektor: magyartanár (bizalmi értékek és görbe = értelmezés, vizsgálat-jelenet hangneme) |
| 11 | szeptember-vegen | 6 | 160 447 (összefoglalás miatt valószínűleg hiányos) | ~24 perc | ✓ nincs hiba (16 `L.checks`) | életkor-tipp, 1847. szeptember naptára (a hét napja ellenőrizve), lent nyár ↔ fent tél, táj = ember metafora csúszkával, megszólító vers és kéziratbeli javítások, három idősík, „ha” feltétel és özvegyi fátyol, elégia és 1849–1851 idővonal; szöveg MEK 01006 + Akadémiai 1951 + hu.wikisource; terv-javítás: „bérci” (a „bérczi” a kézirat írásmódja, külön kártyán), keltezés „Koltó, 1847. szeptember”, a vers 1851-ben jelent meg először; TortTimeline `draw` szorozza a `globalAlpha`-t; `rhyme` `.p` tömb dokumentálatlan; lektor: idősík-határok, jóslat-olvasat |
| 12 | nehai-barany | 7 | 166 153 | ~29 perc | ✓ nincs hiba | tipp, a láda útja (Majornok → Csoltó → Bodok, vázlatos), hatalom – furfang – „puszta kézzel” fokozás, csattanó (ködmön bélése), előkészítő jelek, anekdota → novella szószám-szalaggal; 18 idézet Révai 1910 (PG 62788) + MEK 00907 (a hu.wikisource modernizált, nem alap); terv-javítás: „tulipános láda”, a szereplők Baló Mihály, Baló Ágnes, Borcsa, Sós Pál (a koordinátor briefjében kitalált nevek álltak – az ügynök a szövegből javította); MagStory `strip` egysoros cellanevek, `track` íve; lektor: előkészítő jelek, „barna folt” magyarázata |
| 09 | mikes | 7 | 209 180 | ~26 perc | ✓ nincs hiba (14 `L.checks`) | 207 boríték, életút-szalag, Zágon → Rodostó vázlatos térkép (mai határok), a levél mint műfaj (34. levél), a „néném” kiléte (Toldy: kitalált; Paksy Erzsébet; több nő vonásai), 207 levél évenként, kuruc műfajok + Thaly-hamisítvány, a 207. levél; idézetek Toldy 1861 (PG 43478/43479) + MEK 00879/00880; terv-javítás: a „néném” nem Bercsényi Miklósné (a briefben is hibás volt), Zágon 26,12° K, a 207 a kézirat számozása; TortMap hegyréteg kikapcsolva (elmosott barna folt); koordinátori javítás: „két hónappal” → „egy hónappal Rodostó előtt” (34. levél márc. 25., érkezés ápr. 24.) |
| 15 | szuletesnapomra | 8 | 146 109 (összefoglalás miatt valószínűleg hiányos) | ~26 perc | ✓ nincs hiba (18 `L.checks`-csoport) | „taní- / tani!” tipp, 8-8-2-2 lépcső, 10 rövid rímpár fajtánként (tiszta, azonos szó, mozaik, szétvágott szó), hosszú sorok (tiszta rím, asszonánc, ragrím), 32 év és a két „magam”, Szeged – Horger – *Tiszta szívvel* idővonal, lírai önéletrajz; szöveg Stoll-féle kritikai kiadás (2005) = MEK 05570 (a hu.wikisource eltér); terv-javítás: eltanácsolás 1925. márc. 30. (nem 1924), a vers a **Szép Szó**ban jelent meg (nem a Szabad Szóban), a „ritmusrím” helyett „szótörő rím”; az „1937. április 11.” a címből következtetett nap (a kritikai kiadás nem ad napot) – lektor nézze; lektor: rímfajta-besorolások (ellenem – szellemem ragrím?) |
| 08 | romeo-es-julia | 8 | 236 785 | ~32 perc | ✓ nincs hiba | tipp (egyetlen nap … egy év), a 24 szín napokra hull (7/8/4/2 + V. felvonás szellemképpel), szereplőháló kattintható lapokkal (közvetítők, tévhit Júlia koráról), báltól az esküvőig 17 óra, feszültséggörbe csúszkával (fordulópont III/1, „egy lehetséges olvasat”), monológ (II/2) és dialógus (III/5), a véletlenek lánca (6 kártya rendezése), szerda vagy csütörtök: A/B olvasat (92 óra ≈ 3,8 nap / 116 óra ≈ 4,8 nap), egy sor három szövegben (angol, Kosztolányi, Szász), adaptációk csak címmel; idézetek Kosztolányi (MEK 00492), Szász Károllyal és az angol eredetivel összevetve; terv-javítás: a „4–5 nap” két olvasat (A: csütörtök hajnal, B: péntek hajnal), Benvolio Montague unokaöccse (a MEK-lista „a herceg rokona”), Kosztolányinál „ablak”, nem „erkély”, az időadatok az angol szerint (II/4 „prick of noon” → „éjfél”, IV/1 „negyvenkét óra” → Szásznál „két egész nap”); az öngyilkosságról nincs ábrázolás; lektor (dramaturg/magyartanár): A/B időszámítás és a feszültséggörbe értelmezés, IV/2–3 és V. felvonás órái becslések, Benvolio rokonsága, Júlia kora (13); modul: MagStory háló gyűrűslotjai nem forgathatók (`startAngle` kellene), a `szolgál` él nem tehető külön oldalra, `L.pill`/`L.tx` `max` csendben 22 px alá zsugorít, a build nem ellenőrzi a `#` helyőrzők számát |
| 17 | allatfarm | 9 | 96 759 (összefoglalás miatt valószínűleg hiányos) | ~23 perc | ✓ nincs hiba (30 extra állapot) | tipp (mi lesz a hét parancsolattal?), a pajta fala fejezetcsúszkával és „Magyar fordítás” gombbal (II. → VI. „with sheets” → VIII. „to excess”, „without cause” → X. egyetlen mondat), éjszaka a fal tövében (törött létra, VIII.), a szónok eszközei (kártyák: félelem, a múlt átírása, elhallgattatás), állatmese vagy allegória (két olvasat kapcsolóval, időszalag 1917–1943, hivatkozás a Történelem 7–8. 05 és 10. leckéjére), ki szólhatott volna (Boxer, Clover, Benjamin, Muriel), a fal az elején és a végén; csak angol eredeti (Orwell † 1950, közkincs; az USA-ban 2041-ig védett – forrásmegjegyzésben), minden fordítás saját, „saját fordítás” bélyeggel; 22 idézet PG Australia + marxists.org összevetéssel; terv-javítás: a VIII. fejezetben előbb a „without cause”, aztán a „to excess” jelenik meg; előtte/utána kapcsoló helyett fejezetcsúszka; „Mr. Jones”, „Old Major”; lektor: történelemtanár (a 7. lépés megfeleltetései és időszalag-párjai, „10 fejezet ≈ 26 év”), magyartanár (saját fordítások, az 5. lépés csoportosítása, a záró „A diktatúra itt apró szavakkal kezdődik.”); modul: TortTimeline szövegelem kulcs nélküli objektumként, MagStory szalag-nevek review-módban nem jelölhetők, a build hibát dob, ha egy feliratkulcs két lépésben szerepel |

## Összesítés

- 18 al-ügynök (1 terv, 17 lecke), egyszerre legfeljebb 2, kilenc körben (8 pár + a 17-es egyedül). Javítókör
  egyik leckénél sem kellett; egy apró review-javítást a koordináló munkamenet maga végzett (09: „két hónappal”
  → „egy hónappal Rodostó előtt” – a 34. levél kelte 1720. márc. 25., az érkezés ápr. 24.). A koordinátor
  maga is ellenőrizte az 1847. szeptember 1. napját (szerda, 11) és Janus Pannonius latin szövegét (10).
- Al-ügynök-tokenek összesen: **legalább 3 300 592** (ebből a terv 211 196) – nyolc lecke (02, 04, 10, 11,
  14, 15, 16, 17) tokenszáma a kontextus-összefoglalás miatt hiányos, a valódi összeg
  nagyobb. Al-ügynök-munkaidő: **~8,9 óra** (terv ~33 perc + leckék ~498 perc). Falióra a terv commitjától
  az utolsó leckéig kb. **4 óra 30 perc** (2026-12-08 13:28 – 17:56), 2-es párhuzamossággal.
- Egy lecke átlagosan: **~29 perc**, **~182 ezer** token (a hiányos sorokkal együtt, tehát alulbecslés; a
  teljes sorok átlaga ~238 ezer).
- Új modulok: **MagAgrajz** (01, ágrajz és tagmondat-lánc, md5 68740fb7), **MagAtlas** (04, vázlatos
  nyelvjárási atlasz, md5 e0f471bc). A többit (MagText, MagHang, MagVers, MagMorph, MagStory, TortMap,
  TortCards, TortTimeline, TortSource, BioTree, BioNet, TtTipp) bájtra azonosan vették át.
- **Szerzői jog:** csak közkincs szöveg (szerző és fordító † ≤ 1955) kerül idézetbe. Emiatt a IV. témakör
  (20. század második fele) lecke nélkül maradt, az *Abigél* is kimaradt; az *Állatfarm* (17) csak angol
  eredetiből idéz, minden magyar sor saját fordítás „saját fordítás” bélyeggel (az USA-ban 2041-ig védett –
  forrásmegjegyzésben). A Romeo és Júlia Kosztolányi (MEK 00492) és Szász Károly fordításában szerepel.
- **Lektori review ajánlott** (az egyes sorokban részletezve):
  - nyelvész: 01 (ágrajz-jelölés tankönyvfüggő), 02 (hangsúlypróba), 04 (dialektológus: foltok, régiók),
    05 (nyelvtörténész: képzők, ejtés), 06 (finnugrista: hangmegfelelések egyszerűsítve), 07 (nyelvtörténész:
    olvasat, első közlés);
  - irodalomtörténész / magyartanár: 08 (dramaturg: A/B időszámítás, feszültséggörbe), 09 (a „néném” kiléte),
    10 (metrikai eltérések), 11 (idősíkok), 12 (előkészítő jelek), 13 (Müncz Jónás ábrázolása), 14 (és
    történelemtanár), 15 (rímbesorolások, „1937. április 11.” következtetés), 16 (bizalmi görbe = értelmezés),
    17 (saját fordítások; történelemtanár: allegória-megfeleltetések és időszalag).
- **A tervben (és a koordinátor briefjeiben) talált hibák**, amelyeket az ügynökök a forrásból javítottak – a
  tanári review-nak érdemes elsőként látnia:
  - kitalált vagy rossz nevek a briefekben: 16 „Orczy Viola” → Doroghy Viola; 12 „Gelyiček/Bede” → Baló
    Mihály, Baló Ágnes, Borcsa, Sós Pál; 09 „néném = Bercsényiné” forrás nélküli → három olvasat. **Tanulság:**
    a briefbe ellenőrizetlen név ne kerüljön, csak „a szövegből kikeresendő”.
  - nyelvi tények: palóc ȧ (nem å); AkH. 139. § (nem 138.); a *lég* szóösszevonás; a *gyufa* és a *suli*
    kimaradt; a mozaikszó-kötőjel szabálya (AkH. 288. §); Halotti beszéd 227 + 48 szó; Ómagyar Mária-siralom
    „13. sz. vége”;
  - irodalmi tények: „bankutalvány” (13); Vereckei-hágó 48,81/23,17 (14); „bérci” (11); a Születésnapomra a
    *Szép Szó*ban jelent meg, az eltanácsolás 1925. márc. 30. (15); Benvolio Montague unokaöccse, a „4–5 nap”
    két olvasat (08); az *Állatfarm* VIII. fejezetében előbb a „without cause” jelenik meg (17).
- **Ismert modul-, motor- és build-hiányok** (a leckékben megkerülve, egy karbantartási körben javítandók):
  - **MagAgrajz:** a `clauses` láncban nincs sortörés; a vessző rossz helyre kerül kötőszó-pirula és
    alárendelés esetén.
  - **MagStory:** `lanes` – a név az alap-y-on, részleges szál nincs; `net` – csúcs nem rejthető, egy
    oldalszín, a gyűrűslotok −90°-ról indulnak és nem forgathatók (`startAngle` kellene), a `szolgál` él nem
    tehető külön oldalra; `arc` jelölője kilóghat; `strip` cellanevei egysorosak; a szalag nevei review-módban
    nem jelölhetők.
  - **Fontok:** hiányzik a ȧ, ſ, ʒ, ẏ és az U+0307 → közös rajzolt segéd (04 `MagAtlas.tx`, 07 `sTx`) vagy
    bővebb fontrészhalmaz.
  - **TortMap:** `frame()` a teljes színpadból számol (`frameIn`-kerülőút); a hegyréteg világos témán túl sötét.
  - **TortTimeline:** a `draw` szorozza a `globalAlpha`-t; a szövegelem csak kulcs nélküli objektumként
    adható; a `cards` vezetővonalai keresztezhetik egymást.
  - **TortSource:** a `card()` 0 alfánál null-t ad.
  - **TtTipp:** lépésenként egy tipp; `ok: null` mellett nem hívható a `tipFeedback`; a `veilIf` csak a 2.
    bekezdéstől homályosít; a `tipHide()` az egész gombsort elrejti; a `stamp()` elforgatott koordinátában ad
    dobozt.
  - **Motor:** az `L.pill`/`L.tx` `max` paramétere csendben 22 px alá zsugorít; az `L.quote` hiányzó kulcsra
    konzolhibát ír.
  - **Build:** a `syll` nem fogad tartományt, nincs szinizézis-jelölés; a `quoteSets` és a `rhyme` `.p` tömbje
    dokumentálatlan; nem ellenőrzi a `#` helyőrzők számát; ugyanaz a feliratkulcs két lépésben hibát dob;
    a `> megjegyzés` beleszámít az 55 szavas korlátba.
  - **QA:** az átfedés-ellenőrző nem látja a grafikus ikonokat; az alapképpel azonos állapot figyelmeztetést ad.
