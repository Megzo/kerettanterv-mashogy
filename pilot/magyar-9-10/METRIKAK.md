# Pilot: Magyar nyelv és irodalom 9–10. – gyártási metrikák

A sorozat 2026-12-11-én indult, Team-előfizetéssel, a felhasználó egyéb munkája mellett.

- **Körülmények:** egyszerre legfeljebb **2** al-ügynök (az 5 órás használati limit miatt). A tervet
  (`terv.md`) egy tervező al-ügynök írta (254 710 token, ~38 perc; benne egy szerzői jogi kutató al-ügynök); a
  leckék a briefek alapján, egyenként commitolva készülnek, a terv 4.4 fejezetének párjai szerint.
- **Token:** az al-ügynök összesített tokenszáma a futás végi jelentésből; a koordináló fő munkamenet
  nincs benne. Ahol az ügynök kontextusa összefoglalásra került, a szám hiányos (jelölve).

| # | lecke | lépés | token | idő | QA | megjegyzés |
|---|---|---|---|---|---|---|
| 07 | antigone | 9 | ≥107 906 (hiányos: kontextus-összefoglalás) | ~36 perc | ✓ nincs hiba | **MagDrama v1.0 gazda (md5 844c94ac)**: jelenlét-mátrix a darab 13 részével (a terv „≤ 12 egység” helyett), néma szereplő (`silent`: Kreón a 2. és 4. sztaszimon alatt Csiky színi utasítása szerint), színpad-rajz, belépési sorrend; tipp (hány színész?), mérleg-húzás (6 idézet), „kattints két névre” (Antigoné–Haimón sosem együtt – és még 21 pár: a brief „egyetlen pár” állítása hibás volt), a kar ítéletének íve, két olvasat (hegeli / lelkiismereti, `> értelmezés:`), szerkezet; 16 idézet Csiky fordításából (Franklin 1899, PG 64403), az MDZ bsb12034444 szkennel összevetve |
| 13 | antik-strofak | 9 | ≥110 633 (hiányos: kontextus-összefoglalás) | ~38 perc | ✓ nincs hiba | **MagMetrum v1.0 gazda (md5 129135d7)**: tégla-ritmus (magas = hosszú), interaktív szótagjelölés a mintával összevetve, szapphói / alkaioszi / aszklepiadészi strófa Berzsenyi három ódáján (Osztályrészem, A magyarokhoz I., A közelítő tél), az eltérő szótag lila karikával (az 1842-es Döbrentei-kiadás „a'” = az névelője – a terv „hibátlan első versszak” állítása pontatlan volt), Leszbosz → Róma → Nikla térkép (saját gömbi számolás: kb. 1900 km Rómán át – a brief 2000 km-t írt), Horatius I. 22 latinul saját fordítással, érték- és időszembesítés, Catullus 85 (14 szó, 8 ige, 0 főnév) és disztichon, Anakreón Radnóti fordításában (négysoros, nem kétsoros); szöveg MEK 00614 + hu.wikisource + Döbrentei 1842 |
| 01 | oke-pont | 9 | ≥195 314 (hiányos: kontextus-összefoglalás) | ~20 perc (a valódi több) | ✓ nincs hiba (28 állapot, `L.checks` 14) | tipp (oké / oké.), Gunraj és mtsai 2016 (Computers in Human Behavior 55; 126 egyetemista, 16 párbeszéd – csak az irány, átlagszám nélkül, mert az absztrakt fizetős), nyolc tényező kattintható, mi vész el a képernyőn, „93 %” tévhit (Mehrabian 1967 – a szerző saját korlátozó mondatával, saját fordítás), hat funkció kártyákkal (a kerettanterv öt + összevont „kapcsolati”, jelölve), regiszter-csúszka (csevegés → kérvény, AkH. 12. 241. a), továbbküldés; DigUI v1.1 átvéve; saját mosoly-ikon (DigUI-ban nincs) |
| 11 | hamlet | 9 | 289 913 | ~37 perc | ✓ nincs hiba | **MagDrama + MagMetrum első átvevője**: tipp, a darab szalagja (5 felvonás, 20 szín: 5/2/4/7/2; I/5 → V/2), tudás-mátrix csúszkával (ki tudja / ki sejti – „egy lehetséges olvasat”; a `know()` és a `'shakespeare'` színpad itt először élesben), egérfogó, az imádkozó Claudius (drámai irónia), a bosszúdráma szabályai, görög ↔ shakespeare-i színpad (süllyesztő a lecke saját rajzával), blank verse a MagMetrummal (angol sor + Arany sora, egy spondeus), három olvasat + véleménytipp; Arany fordítása (MEK 00485 + hu.wikisource); terv-javítások: keletkezés 1599–1601, az 1867 a bemutató éve, a IV/4-monológ Aranynál hiányzik; modulhiányok: `know()` pont-alfa `k` nélkül, nincs süllyesztő-zóna, `jamb5` `end` hiányzik |
| 06 | odusszeia | 9 | ≥101 807 (hiányos: két kontextus-összefoglalás) | ~36 perc | ✓ nincs hiba (16 GLIF-figyelmeztetés: politonikus görög tartalék fonton) | tipp (hol kezdődik az I. ének a 20 évben?), propozíció és invokáció görögül + Szabó István fordításában (1846, MEK 07118, archive.org-szkennel összevetve; Murray 1919 görög szöveg), 41 nap ↔ 24 ének csúszkával (saját számolás; a szakirodalom 40–42), a IX–XII. ének a hős elbeszélése, hagyomány szerinti állomások térképe, eposzi kellékek (a „rózsásujjú hajnal” 20× görögül, Szabónál 9×), hexameter két nyelven MagMetrummal, Vergilius-párhuzam (Aeneis I. 1, 8 latinul, saját fordítás), hősi / kételkedő olvasat, időrend-grafikon (MagStory); terv-javítások: a bolyongás nem 10 év (7 év Kalüpszónál, 1 év Kirkénél – a lecke „kb. 3 év bolyongás + 7 év Kalüpszónál”), a hexameter 12–17 szótagos; **koordinátor:** a cím „Húsz év bolyongásból” → „Húsz év távollétből” (a terv táblájában is) |
| 14 | bank-ban | 9 | ≥74 851 (hiányos: kontextus-összefoglalás) | ~33 perc | ✓ nincs hiba (`L.checks` ~57) | tipp (mikor tudja meg Bánk?), előversengés + 5 szakasz, 38 jelenet; két szál (Melinda / haza) összefutása a IV/7-ben, tudás-mátrix csúszkával és névre kattintással („a néző” sorral), Biberach-háló, Tiborc kétszer szól (I/6 ↔ III/3), Gertrudis bűnössége (nézőpontok + szavazás, `> értelmezés:`), ötös jambus (MagMetrum, `{end:'—'}` kerülőúttal), összefoglaló; 23 idézet a Kner-kiadásból (Gyoma 1921) szkennel, betűhíven, hu.wikisource-szal összevetve; terv-javítások: első kiadás 1820 (a címlapon 1821), az ősbemutató éve ellentmondásos (1833/1834) – kihagyva, a jelenetszámozás szerkesztői |
| 08 | talentum | 9 | ≥296 926 (hiányos: kontextus-összefoglalás) | ~33 perc (a valódi több) | ✓ nincs hiba | tipp (mit jelentett a talentum?), mérleg-csúszka 1–5 talentum (26–37 kg ezüst, 6000 drachma – tartomány, saját számolás), a példázat (Mt 25,15) **betűhűen a vizsolyi Biblia hasonmás kiadásának oldalképeiről** + saját átírás (Károli-döntés (c)), három szakasz a talentumok mozgásával, két olvasat (hagyomány / erkölcsi), jelentésút (mérleg → súly → pénz → Sylvester 1541 / Károli 1590 → Zrínyi → mai), kód-háló (BioNet: 12 szólás, 7 könyv), elbeszélés vagy példázat (TortCards), gondolatritmus a Zsolt 23,2-ben; terv-javítások: a revideált szövegben nem „tehetsége szerint” áll, a vizsolyiban „az kereskedésben való értelme szerint”; a „hét szűk esztendő” az ÉrtSz szerinti formában; kihagyva, ami nem volt ellenőrizhető (Jónás-szólás, Babits-idézet) |
| 02 | nyelvi-szintek | 9 | 229 751 | ~29 perc | ✓ nincs hiba (`L.checks` 37) | tipp (hány fonéma?), szintlétra végig (fonéma → szöveg, saját példa: „A fiúk a parton rajzoltak.” – 21 hang, 13 különböző, 10 morféma; koordinátor ellenőrizte), 44 betű → 38–39 fonéma (dz vitatott; Forró 2018, Csernicskó–Hires 2008), minimális pár part–tart, morféma (MagMorph), kettős tagolás (39³ = 59 319 hangsor), rekurzió (MagAgrajz, 1–5 szint), latin / angol / magyar szórend vs. végződés, fonémaszámok (PHOIBLE 2.0: rotokas 11 … !Xóõ 158, medián 32), szintenkénti szabály; terv-javítások: 38–40 → 38–39, a létra „sok ezer / százezres” számai forrás nélkül → minőségi feliratok, az 5–6/03 minimális párjai helyett újak, a „kettős tagolás” nincs a kerettantervben (Martinet nevével bevezetve) |
| 12 | szigeti-veszedelem | 9 | ≥118 949 (hiányos: kontextus-összefoglalás) | ~40 perc | ✓ nincs hiba | tipp (hogyan függ össze a két Zrínyi?), két élet egy idővonalon (TortTimeline; előszó: „100 esztendővel…”), propozíció + invokáció Vergiliusszal párhuzamban (antik babér ↔ Szűz Mária csillagkoronája), barokk körmondat három versszakon át (csúszka), ég–föld–pokol sematikus ábra, versszak: 4 × 12 szótag, felező metszet, bokorrím (saját számolás Endrei 1901 teljes szövegén: 12 szótag ~98 %, 6|6 szóhatár ~80 %, bokorrím ~95 %; 15 ének, 1566 számozott versszak), krónika vagy eposz (forrás ↔ eposz táblázat, „fabulákkal kevertem”), XV. 102 hős / vértanú olvasat, összefoglaló; betűhű idézetek az 1651-es bécsi kiadás szkennjéről (MTA KIK, REAL-R), Endrei 1901 és Széchy–Badics 1906 ellenőrzéssel; terv-javítások: a két számozatlan versszak 4 és 5 soros, az 1566-os egybeesés szándékossága nem bizonyított (nyitott kérdés), Alectót az ég mozgósítja (nem „égi ↔ pokoli” ellentét) |
| 16 | csongor-es-tunde | 9 | ≥134 086 (hiányos: kontextus-összefoglalás) | ~39 perc | ✓ nincs hiba (első futás 60 hiba → javítva) | tipp (melyik vándor útján?), a hármas út (gombok, idézetek), szereplő × színhely mátrix (5 felvonás, 12 színhely; tündéri / emberi / komikus sík + az Éj; saját `castRow()` a MagDrama `entrances` helyett), „Ki mondta?” (TortCards, II. ↔ V. felvonás), versváltás a hármas úton (trochaikus 7–8 szótag → ötös jambus), Csongor útja csúszkával (kétszer elalszik), az Éj monológja (két olvasat), a vég és a műfaj (drámai költemény; 1830 / 1831 / 1879), összefoglaló; idézetek a Kner-kiadásból (Gyoma 1921, archive.org szkenn) oldalszámmal, VMEK 08791 és MEK 01122 összevetéssel; terv-javítások: Ledér nem Csongort csábítja (csak Balgával évődik), a hármas út irányai nincsenek a szövegben (sematikus rajz), az 1879-es az első teljes színházi előadás |
| 09 | pokol | 9 | 281 102 | ~76 perc (két ülés, kerethatár miatt megszakítva) | ✓ nincs hiba | tipp (mi van a Pokol alján? tűz / víz / jég), I. 1–3 olaszul + Babits, szó szerinti / allegorikus nézet, a tölcsér (előtér + 9 kör, XI. ének szerinti csoportok, csúszka/kattintás), contrapasso (III. lobogó / V. szélvész, emberalak nélkül), legalul jég (XXXII., XXXIV. 52, két olvasat), 34 + 33 + 33 = 100 ének, 4720 / 4755 / 4758 sor (saját számolás), „stelle” a részek végén, tercina-rímlánc (olasz szinalefa kézzel), sematikus kozmosz-metszet, összefoglaló; Babits: Athenaeum [1939], MEK 11876, összevetve MEK 00363 / 00362 (a hu.wikisource az utóbbi másolata); olasz: it.wikisource Petrocchi + Gutenberg #1012; terv-javítások: Babits sorai 10–11 szótagosak (nem mind 11), a Cangrande-levél szerzősége vitatott, MagVers-nek nincs rímívrajzolója (saját kód) |
| 03 | ki-az-o | 9 | 264 369 | ~79 perc (kerethatár miatti szünettel) | ✓ nincs hiba (`L.checks` 13) | tipp (Anna vagy Zsófi?), tévhit „a nyelvtan dönt” (kupa–bőrönd, Winograd-séma, Ø-alany, melléknévcsere), tévhit „a szöveg = mondatsor” (TortCards-sorbarendezés, utána kirajzolódó utalások), vissza- és előreutalás fajták szerint szűrve, ellipszis és egyeztetés (40 ↔ 56 szó), téma–réma (lineáris / végigfutó témájú, Daneš), kötőszó két mondat között, deixis (ugyanaz a cetli három helyzetben), összefoglaló három szinttel; minden példa saját; szakszavak: Csernicskó–Dudics–Karmacsi 2024 (Szikszainé alapján), Laczkó 2010 (Tolcsvai Nagy alapján); terv-javítások: „átívelő témahálózat”, „tételismétlés”, „rematizáció” forrásban nem igazolható → kihagyva / „végigfutó témájú”, „ismétlés”; a kupa-mondatban nincs „ő” (Ø) → az Anna–Zsófi mondat nyit |
| 17 | helyseg-kalapacsa | 9 | 296 086 | ~33 perc (alulbecslés) | ✓ nincs hiba (`L.checks` 23) | tipp (mi a „hősköltemény” tárgya?), az első mondat 16 sor / 57 szó szótagsávval, Homérosz- és Zrínyi-párral, invokáció (a költő a lantjához, a hős a „Lelki jelenlét”-hez), in medias res csúszkával az 1242 soron (ki a fogoly?), seregszemle + állandó jelzők (vonalkód, 17,7 / 1000 sor vs. Odüsszeia 1,7 – saját számolás), hasonlat-létra + a bíró mint „deus ex machina”, tévhit és stílusváltó (saját példa), imitáció → paródia lánc, két olvasat, négy eposz × hét kellék táblázat; szöveg: Magyar Könyvtár 163, Lampel [1900] (MEK 18316) szkennről, összevetve Athenaeum é. n. (Gutenberg 41504); terv-javítások: Petőfinél nincs Múzsa-invokáció (a saját lantját hívja), az isteni beavatkozás a falu bírája; ma bántó részek szándékosan kihagyva; **koordinátor:** a táblázat „–” jelmagyarázata pontosítva („nem mutattuk be (de lehet benne)”) |
| 15 | anyegin | 9 | 234 445 | ~29 perc (alulbecslés) | ✓ nincs hiba (`L.checks` 24) | tipp (ki ír elsőként?), verses regény fejezetcsúszkával (MagStory-háló), „felesleges ember” (IV.18, VIII.43), a tükör két oldala (levél – nincs válasz – találkozás – kioktatás; III. ↔ VIII.), két olvasat (erkölcsi / tragikus), Anyegin-strófa rímpár-kirakóval (I.1, MagMetrum; 347 strófából 316 pontos 9-8 minta – saját számolás), a levelek kilépnek a strófából (79 és 60 sor, „Ön” → „te”), összefoglaló; **Bérczy (1866) gépileg nem volt elérhető** (botvédelem; Google Books 1898 `RKsRKfbZLaEC` kézzel megnézhető) → a terv tartaléka szerint orosz eredeti latin betűs átírásban + saját nyersfordítás; szöveg: 1837-es kiadás (ru.wikisource), összevetve ПСС 1977; terv-javítások: a levelek pontos helye (III.31 után, VIII.32 után), Anyegin legalább három levelet ír, „Gremin” csak az operában |
| 05 | mitosz | 9 | 271 868 | ~36 perc (alulbecslés) | ✓ nincs hiba | tipp (miért nyeli le?), Káosztól Zeuszig családfa (BioNet csomópontok + saját vonalak, Theog. 116–459), a kő a pólyában (csúszka, TortMap: Lüktosz → Pütho, Theog. 498–500), Métisz (487 ↔ 899 szó szerinti egyezés), Enuma elis fája (Budge 1921), két szerepsor + térkép + időszalag (Hésziodosz ↔ Enuma elis ↔ Kumarbi), öt nemzedék csúszkával (Erga 109–178), szavak és bolygók (káosz, titáni, kronológia ≠ Kronosz), összefoglaló; görög: Evelyn-White 1914 (Perseus), összevetve Rzach 1908 (el.wikisource); magyarul mind saját fordítás (Trencsényi-Waldapfel jogvédett); hagyományeltérések jelölve (Aphrodité, Zeusz születési helye, Apollodórosz); terv-javítások: Tiámatból csak az ég (IV.138), γένος = nemzedék, nem „világkor”; a „kronológia” a χρόνος-ból; **kötelező lektor: ókortörténész/klasszika-filológus** (Szakmai ellenőrzés blokk a .md végén) |
| 10 | balassi-strofa | 9 | ≥88 197 (hiányos: kontextus-összefoglalás) | ~30 perc (alulbecslés) | ✓ nincs hiba (`L.checks` 24) | tipp (hány sor egy versszak?), 3 hosszú ↔ 9 rövid sor váltógombbal (Szilády 1879, 239. lap jegyzete), szótagszám és hangsúly (6+6+7 = 19, kopogás; ütemhangsúlyos vs. időmértékes – saját számolás), rímképlet aab ccb ddb (az 5. versszak hiányzó belső rímével; ellenpélda: „Adj már csendességet” 6-6-4), kilenc versszak három pillér (egy lehetséges olvasat), a Balassa-kódex sorrendje (számszimbolikus / filológiai olvasat; 31–32 elveszett), Petrarca 61. szonett (abba abba cdc dcd), Shakespeare 75. szonett (abab cdcd efef gg), összefoglaló; szöveg: Szilády 1879 (MEK 15092, szkennel), összevetve Dézsi [1924] (MEK 15110); olasz: Sárközi-kötet [1943] szkenn + it.wikisource; angol: Gutenberg 1041 + Rolfe 1883; magyar műfordítás helyett saját nyersfordítás; terv-javítások: az „Adj már csendességet” nem Balassi-strófa, a kódexben a Katonaénekből csak cím és első sor (61.), a 3/9 tördelés kiadói hagyomány, az elveszett darabok a 31–32. |
| 04 | szokepek | 9 | 277 686 | ~31 perc (becslés) | ✓ nincs hiba | tipp („megiszik egy pohárral”), tévhit „a szókép a költők dísze” (5 hétköznapi mondat, szó szerinti kapcsoló), két kérdés: érintkezés vagy hasonlóság (denotatív / konnotatív), metonímia és szinekdoché (határeset jelölve), hasonlat–metafora–megszemélyesítés–szinesztézia, kártyarendezés (TortCards, 10 kártya), Petőfi: A bánat? egy nagy óceán (kibontott metafora, csúszka), allegória vs. szimbólum (Föltámadott a tenger… ↔ A magyar Ugaron), szóképtérkép két felosztással; szöveg: MEK 01006 + Athenaeum (Gutenberg 41504), Ady: Új versek 1906 (Gutenberg 43029) + hu.wikisource; fogalmak: Adamikné Jászó 2019, H. Tóth – Patloka 2012; terv-javítások: „oceán / óceán / oczeán” írásmód lektorra vár, „fölhozom”; a brief alakzat- és stílusréteg-része kimaradt (külön leckét javasol) |

## Összesítés

- **Al-ügynökök:** 18, ebből 1 a terv és 17 a lecke. Egyszerre legfeljebb 2 futott, a terv 4.4 fejezetének
  párjai szerint, a 17-es a 06 és a 12 után.
  - Javítókör egyik leckénél sem kellett.
  - Egyszer az 5 órás limit (429) állította meg a 03 és a 09 ügynökét. A limit lejárta után onnan
    folytatták, ahol abbahagyták.
- **Koordinátori ellenőrzés:**
  - Minden leckén újrafuttatta a buildet és a QA-t, és átnézett minden kontaktlapot.
  - Szúrópróbával maga is ellenőrizte: a 07 családfáját, a 13 sémáit és a Catullus-számokat, a 11
    jelenetszámait és skandálását, a 06 görög és latin metrumát, a 14 jambusát, a 02 példamondatát (21 hang,
    13 különböző, 10 morféma, 39³), a 09 sorszámait, valamint a 10 és a 15 rímképleteit.
  - Két helyen javított: a 06 címét („bolyongásból” → „távollétből”) és a 17 jelmagyarázatát.
- **Tokenek:**
  - Al-ügynök-tokenek összesen legalább **3 628 599**, ebből a terv 254 710. A 01, 06–08, 10, 12–14 és 16
    sora a kontextus-összefoglalás miatt hiányos, ezért a valódi összeg nagyobb.
  - A teljesnek tűnő sorok (02–05, 09, 11, 15, 17) átlaga ~268 ezer token leckénként.
- **Idő:**
  - Al-ügynök-munkaidő ~11 óra: a terv ~38 perc, a leckék ~655 perc. Az idők a 09 és a 03 kivételével
    alulbecslések (lásd a sorokat).
  - Falióra a terv commitjától az utolsó leckéig kb. **6 óra** (2026-12-11 13:06 – 19:08), 2-es
    párhuzamossággal, a limit-szünettel együtt.
- **Egy lecke átlagosan:** ~39 perc és legalább ~198 ezer token.
- **Új modulok:**
  - **MagDrama v1.0** (07; jelenlét-mátrix, színpad, belépési sorrend, tudás-mátrix; md5 844c94ac).
    Átvette: 11, 14, 16.
  - **MagMetrum v1.0** (13; tégla-ritmus, időmértékes és ütemhangsúlyos sémák; md5 129135d7). Átvette: 06,
    11, 14, 15.
  - A többi modult (TtTipp, MagText, MagVers, MagHang, MagMorph, MagAgrajz, MagStory, TortCards, TortMap,
    TortTimeline, BioNet, DigUI) bájtra azonosan vették át.
- **Szövegek és szerzői jog:** csak közkincs szöveg szerepel, a szerző és a fordító † ≤ 1955. A régi szöveg
  betűhű, és saját átírás áll mellette (08 vizsolyi Biblia 1590, 12 Syrenaia 1651, 10 Szilády 1879).
  - **Jogvédett fordítás helyett saját nyersfordítás:** Devecseri (06), Trencsényi-Waldapfel (05), Áprily
    (15), Szabó Lőrinc / Radó / Sárközi (10), Nádasdy (09).
  - **Bérczy Anyegin-fordítása (1866):** gépileg nem volt elérhető, ezért a 15 orosz eredetivel és saját
    fordítással dolgozik. Kézzel pótolható, Google Books `RKsRKfbZLaEC`.
  - **Károli:** a terv (c) döntése szerint a 08 a betűhű vizsolyi szöveget idézi a hasonmás oldalképeiről.
    Második, független betűhű forrás nem volt elérhető.
- **Lektori review:**
  - **Kötelező:**
    - 05 (ókortörténész / klasszika-filológus: átírások, keltezések, a görög–babiloni párhuzam);
    - 08 (bibliatudomány: betűhű olvasat, szótörténet, a két olvasat semlegessége);
    - 13 (klasszika-filológus).
  - **Ajánlott:**
    - 06 (41 nap, metrum, térkép);
    - 09 (körhatárok, olasz szinalefa);
    - 12 (betűhű olvasat, 1566-egybeesés);
    - 02 (fonémaszám 38–39);
    - 03 (kohézió/koherencia-terminológia);
    - 04 (szinekdoché helye, „oceán / óceán” írásmód);
    - 10 (időmértékes szemléltetés, kódex-sorszámok);
    - 14 (tudásszintek, Gertrudis);
    - 16 (síkok besorolása);
    - 17 (ma bántó részek kihagyása, olvasatok).
- **A tervben talált hibák** (az ügynökök javították; a tanári review-nak érdemes elsőként látnia):
  - **Tényhibák:**
    - 06: a bolyongás nem 10 év;
    - 08: a revideált Károli-szövegben nem „tehetsége szerint” áll;
    - 10: az „Adj már csendességet” nem Balassi-strófa, és az elveszett kódexdarabok a 31–32.;
    - 12: a számozatlan versszakok 4 és 5 sorosak, és Alectót az ég mozgósítja;
    - 14: az első kiadás 1820;
    - 15: „Gremin” csak az operában szerepel;
    - 16: Ledér nem Csongort csábítja;
    - 17: nincs Múzsa-invokáció;
    - 05: Tiámatból csak az ég lesz, γένος ≠ világkor, a „kronológia” ≠ Kronosz.
  - **Forrás nélküli számok és fogalmak:**
    - 02: „sok ezer / százezres”, 38–40;
    - 03: „átívelő témahálózat”, „rematizáció”;
    - 09: Babits sorai nem mind 11 szótagosak;
    - 06: a hexameter 12–17 szótagos.
  - **Ismétlés:** a 02 minimális párjai és a 08 kártyaválogatása korábbi leckéket ismételt volna.
  - **Kimaradt:** a 04 briefjéből az alakzatok és a stílusrétegek. Ezekre külön leckét javasolt az ügynök.
  - **Tanulság:** irodalmi briefbe ne kerüljön kész szám vagy idézet. Helyette: „a szövegből ellenőrizendő”.
- **Ismert modul-, motor- és build-hiányok** (a leckékben megkerülve, egy karbantartási körben javítandók):
  - **MagDrama:**
    - a `know()` egyszerre csak egy tényt mutat; nincs tény-cím, jelmagyarázat, felvonásjelölő és
      oszlopkeret;
    - a „nem tud” pont alfája nem követi `k`-t;
    - nincs süllyesztő-zóna;
    - a `colName` nem tör sort;
    - az `entrances` nevei 9+ szereplőnél olvashatatlanul zsugorodnak, mert a kilépők is számítanak.
  - **MagMetrum:**
    - a `jamb4` / `jamb5` mintából hiányzik az `end: '—'`;
    - a fejléc hamisan állít MagText/MagVers-függést;
    - a `lineLay` 26 px alá nem kicsinyít.
  - **MagVers:**
    - nincs rímív-rajzoló (09, 15, 10 saját kóddal);
    - a rímszínezés az utolsó magánhangzót nézi, ez angolra és olaszra rossz;
    - a ph/ch/th két mássalhangzónak számít.
  - **TtTipp:**
    - a `stamp()` `a ≤ 0,005`-nél `null`-t ad, ami láncolásnál JS-hibát okoz;
    - a `veilIf` elmosott bekezdése beleszámít a panel magasságába.
  - **TortCards:**
    - a pontozás nem kapcsolható ki (`score: false` kellene);
    - a `tray h:'auto'` nem zsugorodik.
  - **BioNet:** a feliratok nem kattinthatók.
  - **MagStory:**
    - a `timing` tengelyfelirata a fölötte lévő címbe lóghat;
    - a `szerelem` él irány nélküli.
  - **TortTimeline:** a `T` bc/ad/cent mezői nem írhatók át a `.md`-ből.
  - **Build:**
    - a régi írásmód `I` (= j) betűjét magánhangzónak, a `œ`-t nem magánhangzónak veszi;
    - a `RHYME_NORM` nem azonosítja az á/a és az é/e párt;
    - a `rhyme` csak kisbetűs képletet fogad (nőrím/hímrím nem jelölhető);
    - a DEATH_RE a „Kr. e.” évszámot nem érti;
    - idegen nyelvű sorokat magyarul szótagol;
    - a 32 karakteres alap-felirathossz kevés;
    - nem figyelmeztet „{x} betű betű” típusú ismétlésre;
    - a `tpl` `#` nélkül szó nélkül nem csinál semmit;
    - fix kulcskészletet vár (új kártya vagy sor a tanárnak nem adható hozzá);
    - nincs dráma- és tudás-adattípus.
  - **QA:**
    - a `__qaStates` állapotai között nincs `enter`-reset, ezért sorrendfüggők;
    - egy `draw()`-kivétel után minden állapot „hatástalan set()” lesz;
    - egymásba ágyazott `qaBox` hamis átfedést ad.
  - **Fontok:**
    - hiányzik a politonikus görög (06: GLIF-figyelmeztetés) és a cirill (15: latin átírás);
    - a dőlt Fraunces a hosszú ſ-t f-nek mutatja (12, 17).
  - **Közös átíró segéd hiányzik:** a 06 görög átírója a U+02BC aposztrófot betűnek veszi (a 05 javította
    a saját másolatában).
