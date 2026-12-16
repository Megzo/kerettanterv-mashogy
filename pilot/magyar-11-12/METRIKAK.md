# Pilot: Magyar nyelv és irodalom 11–12. – gyártási metrikák

A sorozat 2026-12-16-án készült, a Matematika 11–12. után közvetlenül, a felhasználó távollétében.

- **Körülmények:** **egyetlen párhuzamos hullám**, mint a matematikánál: a tervező al-ügynök után mind a 17 lecke
  al-ügynöke egyszerre indult (17:38). Gazdalecke és új közös modul nincs; a leckék meglévő modulokat vesznek át
  (bájtra azonosan, md5-tel), az új rajzolók `JELÖLT` blokkok a lecke saját kódjában (terv 4.3, szerződés 32.).
- **Token / idő:** az al-ügynök összesített tokenszáma és futásideje a Claude Code jelentéséből; a koordináló fő
  munkamenet nincs benne. (Az ügynökök saját becslése – „2–4 óra” – rendre túlzó.)
- **Koordinátori ellenőrzés:** minden leckén újrafuttatott build és QA (`--at settle --back`, 0 hiba), minden lépés
  kontaktlapja átnézve; az idézett sorok szúrópróbája a `.md`-ben (16 A Dunánál, 13 Márai-sor hiánya, 04 marha
  etimológiája az ÚESz-kommentben).

| # | lecke | lépés | token | idő | QA | megjegyzés |
|---|---|---|---|---|---|---|
| 01 | erveles | 9 | 89 896 | 22,4 perc | ✓ (`L.checks` 18) | TtTipp, MagText, TortCards; JELÖLT **MagArg** (érvtérkép). Kitalált vita (osztálykirándulás – a brief mobiltilalom-témáját aktuálpolitikai okból cserélte), Toulmin-modell, érvtípusok, cáfolat, 6 érvelési hiba, ethosz–pathosz–logosz, Kossuth 1848. júl. 11-i beszéde (MEK 02223, 1902-es kiadás) szószámarányos sávon. „Megadjuk!” / „Megadja!” forráseltérés jelölve. Igény: TortCards pontozás kikapcsolása, build „próza” idézetmód |
| 02 | hideg-van-itt | 9 | 354 817 | 24,6 perc | ✓ (`L.checks` 14) | TtTipp, MagText, TortCards; JELÖLT **MagTurn** (fordulósáv). Megnyilatkozás, lokúció/illokúció/perlokúció, közvetett beszédaktus, Grice-maximák és implikatúra, fordulóváltás (Stivers 2009: 208 ms; Kendrick–Torreira 2015: 700 ms), udvariasság és megszólítás. Csak kitalált párbeszéd. Brief rendben |
| 03 | szinnevek | 9 | 116 237 | 32,9 perc | ✓ (`L.checks` 25) | TtTipp, MagText, TortCards; JELÖLT **MagColor** (WCS-színtábla CIELAB-ból). Önkényesség, zöld–kék határ, Berlin–Kay-sorrend (modell), piros/vörös (1969-es valódi adat), két orosz kék (Winawer 2007), „100 szó a hóra” (Boas 1911), jelrendszerek. **Briefhiba:** a BK-féle 12 egyetlen adatközlőn alapul; MacLaury 1997 helyett Uusküla–Sutrop 2007 (ellenőrizve) |
| 04 | szotortenet | 9 | 148 428 | 28,9 perc | ✓ (`L.checks` 21) | TtTipp, MagText, TortTimeline, TortCards; JELÖLT **MagEtym** (szótörténeti sáv). Marha 1526-ban, szinkrón/diakrón, korszakok és nyelvemlékek, szókészlet-rétegek, jelentésváltozás-típusok, „a nyelv romlik” tévhit, szócikk felépítése, nyelvújítás (egyetem, vonat). Minden szóadat az ÚESz-ből. **Kötelező lektor:** nyelvtörténész |
| 05 | nyelvvaltozatok | 9 | 187 778 | 34,4 perc | ✓ (`L.checks` 13) | TtTipp, MagText, TortMap v1.3, TortCards; JELÖLT **MagPlane** (nyelvváltozat-sík). Egy diák napja a síkon, regionális köznyelv, kétnyelvűség és kódváltás határon túl, többközpontúság, norma és nyelvtörvény, csoportnyelvek. **Briefhiba:** a nyelvtörvény a 2001. évi XCVI. tv., nem az L. **Kötelező lektor:** szociolingvista. A gyökérbe véletlenül letöltött `goncz1999.*` fájlokat maga törölte |
| 06 | nora | 9 | 245 157 | 33,4 perc | ✓ (`L.checks` 38) | TtTipp, TortCards, MagDrama; JELÖLT **MagIdo** (két idővonal). Analitikus dráma: a múlt kibomlása, tudás-mátrix, „csoda”-motívum, két olvasat, két befejezés (német színpadi változat, Flensburg 1880). Reviczky-fordítás ([1899], MEK 20441, lapképről; németből készült – Günther, Róbert, tallér), norvég eredeti + saját fordítás. **Briefhibák:** a MEK-kiadás [1899], nem 1889; a magyar ősbemutató 1889-es dátuma nem igazolható → kihagyva |
| 07 | ivan-iljics | 9 | 207 873 | 32,5 perc | ✓ (`L.checks` 20) | TtTipp, MagText, MagStory v1.1; JELÖLT **MagIdo** (elbeszélt idő ↔ szöveghossz – **névütközés a 06-tal**, két külön változat). Szabó Endre 1893-as fordítása (MEK 16524) + Garnett 1915 (Gutenberg). **Briefhibák:** az „utolsó napok fél könyv” pontatlan (VIII–XII. kb. 27 %, a betegség kb. 60 %); a zuhanó kő képe hiányzik Szabó fordításából → angolul mutatva |
| 08 | oszi-chanson | 9 | 126 730 | 27,7 perc | ✓ (`L.checks` 16) | TtTipp, MagText, MagVers, MagHang v1.1; JELÖLT **MagSzin** (magánhangzó-színező). Verlaine francia szótagolása kézzel, Tóth Árpád két változata (Nyugat 1917 „Ősz hegedűl” ↔ későbbi „Ősz húrja zsong”), Correspondances (Szabó Lőrinc fordítása védett → saját), Voyelles, Az albatrosz. **Briefhibák:** a hu.wikisource főszövege a későbbi változat; a Voyelles címe a Nyugatban „Magánhangzók”. Az ügynök irodalomtanár-lektort kötelezőnek jelölt |
| 09 | agnes-asszony | 9 | 110 893 | 29,9 perc | ✓ (`L.checks` 45; 3 szándékos, forráshű szótag-figyelmeztetés) | TtTipp, MagText, MagVers, TortTimeline; JELÖLT **MagStanza** (versszak-kör). Betűhű szöveg az 1867-es Ráth-kiadás lapképeiről (MEK 17125; a wikisource ~20 helyen modernizált). Körkörös szerkezet, kihagyás, hangrács 26×4, refrén, lélektani ballada, Arany pályája. **Briefhibák:** a „pillérversszak” erre a balladára nem forrásolt; az eltelt évek számát a szöveg nem adja meg; a refrén az 1867-es kiadásban csak kétszer áll teljes alakban |
| 10 | ember-tragediaja | 9 | 198 157 | 33,5 perc | ✓ (`L.checks` 34) | TtTipp, TortTimeline, TortCards; JELÖLT **MagSpiral** (eszme-spirál, ciklikus ↔ fejlődés). Alexander Bernát 1921-es kiadása (MEK 14133, lapképről). **Briefhibák:** az első kiadás 1862 eleje (a címlapon 1861); az ősbemutató napja forrásonként eltér → csak az év. **Koordinátori javítás:** a 9. lépés „olvasat” bélyege rálógott a spirál feliratára → áthelyezve |
| 11 | kocsi-ut | 9 | 196 762 | 33,0 perc | ✓ (`L.checks` 70) | TtTipp, MagText, MagVers, MagHang, MagMetrum; JELÖLT **MagBimetr** (kettős ritmussáv). Ütemhangsúly és időmérték egy sorban (17/20 eltérés, 4/12 egybeesés – saját számolás), csonka Hold, kötetkompozíció, Arany: A világ. **Briefhiba:** a vers a *Szeretném, ha szeretnének* kötetben jelent meg (1909/1910), nem *A Minden-Titkok versei*-ben. Igény: bimetrikus adattípus, `MagMetrum.bricks` valós hosszakkal |
| 12 | jonas-konyve | 9 | 240 554 | 38,7 perc | ✓ (`L.checks` 42) | TtTipp, MagText, TortMap v1.3, TortCards; JELÖLT **MagParallel** (párhuzamos oszlopok – **névütközés a 13-mal**). Jáfó–Tarsis térképen, bibliai és Babits-féle tagolás, vizsolyi Biblia betűhűen a hasonmásról, betoldások (142/370 sor), irónia, verbális/nominális stílus, „cinkos, aki néma”, Jónás imája. **Briefhiba:** a *Jónás imája* nincs a Nyugatban, a könyvkiadás zárása. Igény: szöveges adattípus; a TortMap `labels` a hívó alfájával szoroz (csapda) |
| 13 | halotti-beszedek | 9 | 165 747 | 26,3 perc | ✓ (`L.checks` 30) | TtTipp, MagText, TortTimeline, TortCards; JELÖLT **MagParallel** + **MagIntertext**. HB kezdőformula, Kosztolányi, Juhász, Reményik (közkincs), Márai († 1989) **csak tényként, idézet nélkül**; intertextualitás, szövegcsalád-fa. **Briefhibák:** Márai versének éve 1950–1951 (a források eltérnek); Reményik kötetcíme kétféle; Kosztolányi „másik” verse nem azonos című |
| 14 | tragedia | 9 | 135 060 | 27,9 perc | ✓ (`L.checks` 19) | TtTipp, MagText, TortCards; JELÖLT **MagVoice** (mondatonkénti hangsáv, 178 mondat). Egyenes / függő / szabad függő beszéd, naturalizmus, tragédia vagy irónia. Alapszöveg a Nyugat 1909. 18. számából; a kötetváltozat (MEK 01502) ~104 szóban eltér (tájszólás, hiányzó zárómondatok) – a lecke megmutatja. Igény: TortCards pontozás ki, `L.button` „on”-állapot |
| 15 | atvaltozas | 9 | 227 204 | 29,0 perc | ✓ (`L.checks` 34) | TtTipp, MagText, TortCards; JELÖLT **MagFloor** (alaprajz ajtókkal, reteszekkel). Német eredeti (Die Weißen Blätter 1915 + 1917), **minden magyar szöveg saját fordítás** (a magyar fordítások védettek). Ungeziefer, Kafka 1915. okt. 25-i levele a címlapról (ellenőrizve), három kitörés, szűkülő szoba, két olvasat. **Kötelező lektor:** germanista. Ismert hiba: a 7. lépés „kép” felirata a szoba falán |
| 16 | a-dunanal | 9 | 81 858 | 20,8 perc | ✓ (`L.checks` 21) | TtTipp, MagText, MagVers; JELÖLT **MagAncestor** (ősfa, 2ⁿ BigInt-tel). Teljes vers a kritikai kiadásból (= MEK 05570), tárgyias és komplex kép, „száz ezer ős” vs. 2³⁰, kiazmus, közös ősök (Ralph–Coop 2013), forma. **Briefhiba:** első közlés Szép Szó 1936. június, kötet Nagyon fáj 1936. dec. Igény: JetBrains Mono felső index glifjei rosszak |
| 17 | bori-notesz | 9 | 362 911 | 46,9 perc | ✓ (`L.checks` 33) | TtTipp, MagText, MagVers, MagMetrum, TortMap v1.3, TortTimeline; JELÖLT **MagNotebook** (noteszlapok a térképen). Razglednica, notesz és keltezések (MTAK 2009), eklogák, hexameter, Erőltetett menet, a menet útja dátum-csúszkával, két út a megmaradáshoz. A 4. Razglednica szövegét nem teszi a vászonra. **Briefhiba:** a menet északnyugat felé indult. **Kötelező lektor:** irodalomtörténész + holokauszt-történész |

## Összesítés

- **Al-ügynökök:** 18 (1 terv + 17 lecke), a leckék **egyszerre**. Javítókör nem kellett; a koordinátor egy
  leckén javított (10: bélyeg-átfedés).
- **Falióra:** a terv commitjától (17:38) az utolsó lecke commitjáig (18:26) **48 perc** a 17 leckére – a terv
  ~32 perce előtte. Az első kész lecke 21, az utolsó 47 perc után jött. A sorozat második felében a Történelem
  11–12. tervezője is futott párhuzamosan.
- **Token:** al-ügynökök összesen **3 401 770** (terv 205 708, leckék 3 196 062; leckénként 82–363 ezer, átlag
  ~188 ezer). A matematikánál a számok nagy része hiányos volt (kontextus-összefoglalás); itt mind teljesnek látszik.
- **Al-ügynök-idő:** a terv 32 perc, a leckék 523 perc (**8,7 óra**); egy lecke átlagosan **30,8 perc**.
- **Szerzői jog:** minden idézett szöveg közkincs (szerző és fordító † ≤ 1955), az ügynökök a † évet és a kiadást
  ellenőrizték. Védett fordítás helyett eredeti + saját nyersfordítás (08 Szabó Lőrinc, 15 Kafka mind); védett
  szerzőtől idézet nélkül, csak tény (13 Márai). A forrás többnyire szkennelt lapkép (09, 10, 12, 06) – a
  wikisource-szövegek gyakran modernizáltak.
- **Modulok:** új közös modul nincs. Átvett (bájtra azonos, md5 ellenőrizve): TtTipp v1.1 (17), MagText v1.1
  (15), TortCards v1.1 (11), MagVers (5), TortTimeline v1.1 (5), TortMap v1.3 (3), MagHang v1.1 (2),
  MagMetrum (2), MagDrama, MagStory v1.1.
- **`JELÖLT` blokkok (egységesítésre):** MagArg (01), MagTurn (02), MagColor (03), MagEtym (04), MagPlane (05),
  MagIdo (06) + MagIdo (07 – **névütközés**, két külön változat), MagSzin (08), MagStanza (09), MagSpiral (10),
  MagBimetr (11), MagParallel (12) + MagParallel (13 – **névütközés**), MagIntertext (13), MagVoice (14),
  MagFloor (15), MagAncestor (16), MagNotebook (17). A két névütközés tanulsága: a terv 4.3 javasolt névterei
  ellenére két-két ügynök ugyanazt a nevet választotta → a következő tervekben a nevet kötelezően adja meg a terv.
- **A briefben talált hibák:** 12 leckében. Jellemzően kiadástörténeti adat (első közlés, kötet, év: 06, 10, 11,
  12, 13, 16), forrásbeli változat (08, 09), jogszabály-azonosító (05), szövegértelmezésből levont állítás
  (07, 09, 17). Az irodalmi briefek szándékosan hiányosak voltak („a szövegből ellenőrizendő”) – ez működött:
  a hibák többsége épp az ellenőrizendőnek jelölt pontokon derült ki.
- **Lektor:** a terv szerint kötelező a 04, 05, 17; az ügynökök kötelezőnek jelölték még a 08-at
  (irodalomtanár), a 09-et (magyartanár) és a 15-öt (germanista). A többinél ajánlott.
- **Ismétlődő motor-, build- és modulhiányok:**
  - **TortCards:** a pontozás nem kapcsolható ki (01, 14) – értelmező válogatásnál zavaró.
  - **MagVers / MagMetrum:** az x két mássalhangzó (17), a tényleges szótaghossz kiírása (11), sorszám-segéd (16).
  - **Build:** próza-idézetmód (01), bimetrikus adattípus (11), szöveges adat az Adatok alatt (12), „kb.” adat
    min/max-a a `.md`-ből (03).
  - **MagText:** a `morph` közepén (u = 0,5) a cserélt betűk és írásjelek egyszerre eltűnnek (05).
  - **TortMap / TortTimeline:** a `labels` a hívó alfájával szoroz (12); az `auto` elrendezés közeli eseményeknél
    átfed, napos skála nincs (17).
  - **Font:** a JetBrains Mono felső index glifjei használhatatlanok (16); a Fraunces ∪ jele U-szerű (11).
