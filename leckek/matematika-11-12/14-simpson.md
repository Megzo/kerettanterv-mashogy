# Lehet-e mindkét csoportban jobb, és összesen mégis rosszabb?
tantárgy: Matematika · évfolyam: 11–12. · témakör: 10. Leíró statisztika

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/matematika-11-12/14-simpson.md
  Feliratban a # jel helyére a lecke számot ír (pl. „# fő” → „500 fő”). A # jelek számát hagyd meg.

  Az 1–4. és a 7. lépés valós adat (vesekő-kezelés, 1986-os brit tanulmány, forrás lent). A betegszámokat
  (sikeres / összes, kőméret és kezelés szerint) a lecke beolvassa, és MINDEN arányt, összeget, súlyt, a
  fordulópontot és a 7. lépés számait maga számolja; ha egy itt kiírt érték nem egyezik a számolásával,
  piros hibasáv jelenik meg.
  Az 5. lépés (város, parkolóház) és a 6. lépés (kórházi napok) kitalált adat – a vásznon bélyeg jelzi.
  Az 5. lépés mintái a gépen „húzódnak”: rögzített kezdőértékből (seed) számolt álvéletlen sorozat, ezért minden
  megnyitáskor ugyanaz jön ki; az „új minták” gomb új sorozatot kér.
  A vásznon kódban rögzített: a tengelyszámok, a %-jel, a képletjelek (p, w, Q).
  Kapcsolódó kész leckék: matek 9–10/14 (átlag, medián, szórás, kvartilis és dobozábra EGY csoportra, levágott
  tengely, korreláció) – ezt a lecke nem ismétli, hanem két csoport összevetésével és a kiugró adat szabályával
  folytatja; matek 7–8/13 (diagramtípusok).
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: megnézzük
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp! Nézzük meg!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- kitalált bélyeg: kitalált adat
- szimuláció bélyeg: szimuláció
- bizonyítás bélyeg: bizonyítás
- A kezelés: A: nyílt műtét
- B kezelés: B: bőrön át végzett műtét
- betegek tengely: betegek
- kis kő: kis kő (2 cm alatt)
- nagy kő: nagy kő (2 cm vagy több kő)
- forrás felirat: valós adat: Charig és mtsai, BMJ, 1986
- összesen felirat: összesített arány

## 1. Melyik kezelés sikeresebb?
==Tippelj előbb!== Egy 1986-os brit tanulmány két vesekő-kezelést vetett össze, kezelésenként {betegek kezelésenként} betegen. Nyílt műtéttel {A sikeres összesen} ({A aránya összesen}), bőrön át {B sikeres összesen} ({B aránya összesen}) kezelés sikerült. Mi derül ki, ha kőméret szerint is szétválogatjuk a betegeket?

Összesítve B a sikeresebb. De kicsi és nagy kővel is érkeztek – bontsuk szét!

### Feliratok
- tipp kérdés: Mit mutat a kőméret szerinti bontás?
- tipp kérdés 2: Kis és nagy kőnél külön-külön melyik a sikeresebb?
- mindkettő B tipp: mindkettőnél B
- mindkettő A tipp: mindkettőnél A
- vegyes tipp: az egyiknél A, a másiknál B
- sikeres sablon: # / # sikeres

### Adatok
<!-- forrás (az alábbiakra): Charig CR, Webb DR, Payne SR, Wickham JE: Comparison of treatment of renal calculi by open surgery, percutaneous nephrolithotomy, and extracorporeal shockwave lithotripsy. Br Med J (Clin Res Ed) 1986; 292(6524): 879–882, doi:10.1136/bmj.292.6524.879, PMID 3083922, PMC1339981 – az absztrakt (PubMed, eutils-lekérdezés) és a beszkennelt cikk I. és II. táblázata (PMC, 880. oldal), megnyitva: 2026-12-16. A kőméret szerinti bontást Julious SA, Mullee MA: Confounding and Simpson's paradox. BMJ 1994; 309: 1480–1481 (PMC2541623) is idézi, megnyitva: 2026-12-16. -->
- betegek kezelésenként: 350
- A kis kő betegek: 87
- A kis kő sikeres: 81
- A nagy kő betegek: 263
- A nagy kő sikeres: 192
- B kis kő betegek: 270
- B kis kő sikeres: 234
- B nagy kő betegek: 80
- B nagy kő sikeres: 55
- A sikeres összesen: 273
- B sikeres összesen: 289
- A aránya összesen: 78 %
- B aránya összesen: 83 %
<!-- Charig 1986, I. táblázat (betegszám kőméret szerint): „nephrolithotomy/pyelolithotomy” 13 + 218, „pyelolithotomy”
     31 + 45, „ureterolithotomy” 43 + 0 → nyílt műtét összesen kis kő 13 + 31 + 43 = 87, nagy kő 218 + 45 = 263 (350);
     „percutaneous nephrolithotomy” 270 + 80 = 350. II. táblázat (sikeres): „all open procedures” 81 (93) · 192 (73) ·
     273 (78); „percutaneous nephrolithotomy” 234 (87) · 55 (69) · 289 (83). A „kis kő” (group 1): átlagos átmérő
     2 cm alatt; a „nagy kő” (group 2): 2 cm vagy nagyobb, VAGY több kő. Siker: 3 hónap múlva kőmentes.
     A lecke a százalékokat a betegszámokból számolja: 273/350 = 78 %, 289/350 ≈ 82,57 % ≈ 83 %. -->

## 2. Bontsuk szét kőméret szerint!
Válogassuk szét a betegeket: **kis kő** (2 cm alatt) és **nagy kő** (2 cm vagy nagyobb, illetve több kő). Kis kőnél A {A kis kő aránya}, B {B kis kő aránya}; nagy kőnél A {A nagy kő aránya}, B {B nagy kő aránya}. ==A mindkét csoportban sikeresebb, összesítve mégis B.== Ez a **Simpson-paradoxon**. Az oszlop szélessége a betegek száma.

### Feliratok
- cím 2: Kőméret szerint bontva
- mindkét csoport: mindkét csoportban A sikeresebb
- összesítve B: összesítve mégis B
- sor kis kő: kis kő
- sor nagy kő: nagy kő
- sor összesen: összesen

### Adatok
<!-- forrás (az alábbiakra): saját számolás a fenti betegszámokból (Charig 1986, II. táblázat: 93, 87, 73, 69 %) -->
- A kis kő aránya: 93 %
- B kis kő aránya: 87 %
- A nagy kő aránya: 73 %
- B nagy kő aránya: 69 %
<!-- 81/87 ≈ 93,10 %; 234/270 ≈ 86,67 %; 192/263 ≈ 73,00 %; 55/80 = 68,75 % → egészre kerekítve 93, 87, 73, 69 %.
     Julious és Mullee levele (1994) a 234/270-et elírva „83%”-nak közli – a helyes 87 % (Charig II. táblázat is 87). -->

## 3. Az összesített arány súlyozott átlag
Az összesített arány a csoportarányok **súlyozott átlaga**, a súly a csoport részesedése:
képlet: p = (1 - w) * p_k + w * p_n
A nagy kövűek része (`w`) A-nál {A nagy kő része}, B-nél {B nagy kő része}. ==A kőméret a választásra és a sikerre is hatott: **zavaró tényező**.==

> megjegyzés: Nem sorsolták a betegeket (A: 1972–80, B: 1980–85), így ez sem bizonyítja, hogy A jobb.

### Feliratok
- cím 3: Súlyozott átlag: a szint kiegyenlítődik
- kiegyenlítés gomb: kiegyenlítés újra
- súly képlet: p = (1 − w) · p_k + w · p_n
- zavaró tényező: zavaró tényező: a kő mérete
- kezelés csomópont: melyik kezelést kapja
- siker csomópont: sikeres-e
- kérdés él: ?

### Adatok
<!-- forrás (az alábbiakra): saját számolás a fenti betegszámokból -->
- A nagy kő része: 75 %
- B nagy kő része: 23 %
<!-- A: 263/350 ≈ 75,14 %; B: 80/350 ≈ 22,86 %. Ellenőrzés: 0,25 · 93,10 % + 0,75 · 73,00 % ≈ 78 % (pontosan:
     (81 + 192)/350); 0,77 · 86,67 % + 0,23 · 68,75 % ≈ 82,6 %. A „kiegyenlítés” animáció területtartó: a két
     téglalap területe (siker) összesen = szélesség · összesített arány. Az időszakok (nyílt műtét 1972–80,
     bőrön át 1980–85) Julious és Mullee leveléből (BMJ 1994; 309: 1480) valók, a beszkennelt oldalon ellenőrizve. -->

## 4. Tévhit: a súly nem számít?
Húzd a csúszkát: B betegeinek hányad része legyen nagy kövű? B csoportarányai nem változnak, csak a súlyuk. ==Ha a nagy kövűek része {fordulópont} fölé nő, összesítve már A a jobb.== Azonos összetételnél A biztosan nyer – a vászon be is bizonyítja.

### Feliratok
- cím 4: Mitől fordul meg az összesítés?
- tévhit: „Ami mindkét csoportban jobb, összesen is jobb.”
- cáfolat: Hamis: az összesítés a súlyoktól is függ.
- súly csúszka: B-nél a nagy kövűek része
- mint A gomb: olyan összetétel, mint A-nál
- eredeti gomb: eredeti adat
- A összetétele: A összetétele
- összesítve A jobb: összesítve A a sikeresebb
- összesítve B jobb: összesítve B a sikeresebb
- bizonyítás feltétel: Ha mindkét kezelésnél ugyanannyi a nagy kövűek része (w):
- bizonyítás képlet: p_A − p_B = (1 − w) · (a_k − b_k) + w · (a_n − b_n) > 0
- bizonyítás indok: hiszen `a_k > b_k` és `a_n > b_n`: A mindkét csoportban jobb.

### Adatok
<!-- forrás (az alábbiakra): saját számolás a fenti betegszámokból -->
- fordulópont: 48 %
<!-- B összesített aránya, ha a nagy kövűek része w: (1 − w) · 234/270 + w · 55/80. Ez akkor egyenlő A-éval (273/350), ha
     w = (234/270 − 273/350) / (234/270 − 55/80) ≈ 0,4837 ≈ 48 %. A összetételénél (w = 263/350) B ≈ 73,2 %. -->

## 5. Ki került a mintába?
==Tippelj előbb!== Kitalált város, {lakosok} lakos: legyen-e autómentes a főtér? Melyik minta becsül jobban?

A parkolóházban csak autósokat kérdezünk, ők ritkábban mondanak igent. ==A torzított minta hiába nagy, mindig ugyanarra téved.== A **reprezentatív minta** a sokaság kicsinyített mása: véletlen sorsolással érhető el.

### Feliratok
- tipp 5 kérdés: # lakos: legyen autómentes a főtér?
- tipp 5 kérdés 2: Melyik minta becsüli jobban az igenek arányát?
- parkolóház tipp: # fő a parkolóházban
- véletlen tipp: # sorsolt lakos
- egyforma tipp: egyformán jók
- város cím: a város: minden pötty # lakos
- autósok keret: autóval járók (#)
- többiek keret: a többiek
- igen felirat: igen
- nem felirat: nem
- parkolóház sor: parkolóház, # fő – # minta
- véletlen sor: véletlen, # fő – # minta
- valódi felirat: valódi arány: #
- becslés tengely: igenek aránya a mintában (%)
- minta csúszka: a véletlen minta nagysága
- új minták gomb: új minták

### Adatok
<!-- forrás (az alábbiakra): kitalált példa -->
- lakosok: 50 000
- autósok része: 50 %
- igen az autósok közt: 35 %
- igen a többiek közt: 75 %
- valódi arány: 55 %
- parkolóházi minta: 5000
- véletlen minta: 500
- ismétlések: 20
<!-- kitalált példa. 25 000 autós, közülük 8750 igen; 25 000 többi lakos, közülük 18 750 igen → 27 500 / 50 000 = 55 %
     (a lecke kiszámolja és összeveti). A mintavétel visszatevés nélküli (egy embert egy mintába csak egyszer
     sorsolunk): a gép egyenként húz, mindig a megmaradt igenek és nemek arányában. A parkolóházi minta csak az
     autósokból húz, ezért kb. 35 % körül szór; a véletlen minta 55 % körül. Szórás (közelítő, binomiális):
     n = 500-nál kb. 2,2 százalékpont, n = 50-nél kb. 7 százalékpont, n = 5000-nél kb. 0,7 százalékpont. -->

## 6. Két csoport egy tengelyen: a sodrófa
Kitalált adat: 15–15 beteg kórházi napjai. A **sodrófa diagram** (box-plot) öt számot mutat: legkisebb, `Q_1`, medián, `Q_3`, legnagyobb. A doboz `Q_1`-től `Q_3`-ig tart. **Kiugró adat**, ami `Q_3`-nál több mint `1,5 * (Q_3 - Q_1)`-gyel nagyobb (vagy `Q_1`-nél ennyivel kisebb). ==B mediánja ({B medián}) kisebb A legkisebb értékénél ({A legkisebb}).== Húzd a csúszkát!

### Feliratok
- cím 6: Hány napot töltöttek kórházban?
- napok tengely: kórházban töltött napok
- B csúszka: B: a leghosszabb ápolás (nap)
- kiugró felirat: kiugró adat
- határ sablon: határ: #
- jelmagyarázat cím: Így olvasd:
- jel legkisebb: legkisebb
- jel Q1: Q₁
- jel medián: medián
- jel Q3: Q₃
- jel legnagyobb: legnagyobb
- jel átlag: átlag
- stat sablon A: A: medián # · terjedelem # · átlag # · szórás #
- stat sablon B: B: medián # · terjedelem # · átlag # · szórás #

### Adatok
<!-- forrás (az alábbiakra): kitalált példa -->
- A kórházi napok: 9; 11; 12; 13; 13; 14; 15; 15; 16; 17; 18; 19; 21; 23; 26
- B kórházi napok: 3; 4; 4; 5; 5; 5; 6; 6; 6; 7; 7; 8; 9; 10; 21
- kiugró szorzó: 1,5
- B medián: 6 nap
- A legkisebb: 9 nap
<!-- kitalált példa (a nagyságrend a Charig-cikk IV. táblázatához hasonló: nyílt műtétnél átlagosan kb. 15–17, bőrön át kb.
     6 kórházi nap – ezt a lecke nem állítja, csak a kitalált számok valószerűségét indokolja).
     Kvartilis-módszer (mint a matek 9–10/14-ben): 15 adat, medián a 8.; Q₁ az első 7 adat mediánja (4. adat), Q₃ az
     utolsó 7-é (12. adat). A: 9, Q₁ = 13, medián 15, Q₃ = 19, 26; IQR = 6, határ 19 + 9 = 28 → nincs kiugró.
     B: 3, Q₁ = 5, medián 6, Q₃ = 8, 21; IQR = 3, határ 8 + 4,5 = 12,5 → a 21 kiugró, a bajusz a 10-ig tart.
     B: átlag ≈ 7,07, szórás ≈ 4,15 (21-gyel); 10-zel 6,33 és 2,09; 40-nel 8,33 és 8,66. A: átlag ≈ 16,13, szórás ≈ 4,49.
     Szórás: az eltérésnégyzetek átlagának négyzetgyöke (n-nel osztva, mint a 9–10/14-ben). Terjedelem: legnagyobb −
     legkisebb (a kiugró adattal együtt). Pythonnal ellenőrizve, 2026-12-16. -->

## 7. Ugyanaz az adat, más keretben
Négy főcím ugyanabból az adatból – mind igaz. ==„78 % sikeres” és „22 % sikertelen” ugyanaz, mégis másképp hat.== A „21 %-kal kevesebb kudarc” arányos változás, a különbség csak {különbség százalékpontban} **százalékpont**. Kattints a főcímekre: mit hallgatnak el?

### Feliratok
- cím 7: Mit mond, és mit hallgat el?
- főcím 1 gomb: 1. főcím
- főcím 2 gomb: 2. főcím
- főcím 3 gomb: 3. főcím
- főcím 4 gomb: 4. főcím
- főcím 1: „B: # sikeres, A: csak #!”
- főcím 2: „A nyílt műtétek #-a sikertelen!”
- főcím 3: „B-vel #-kal kevesebb a kudarc!”
- főcím 4: „Kőméret szerint A mindkét csoportban jobb.”
- használ 1: igaz: az összesített arányok
- használ 2: igaz: ugyanez másképp: # sikeres
- használ 3: igaz: # helyett # kudarc
- használ 4: igaz: mindkét kőméretnél A aránya nagyobb
- elhallgat 1: elhallgatja: kőméret szerint A a jobb
- elhallgat 2: elhallgatja: a 78 % sikert
- elhallgat 3: elhallgatja: ez csak # százalékpont
- elhallgat 4: elhallgatja: a betegeket nem sorsolták
- tábla kudarc: sikertelen
- waffle felirat: minden négyzet egy beteg – zöld: sikeres, piros: sikertelen

### Adatok
<!-- forrás (az alábbiakra): saját számolás a fenti betegszámokból -->
- A sikertelen: 22 %
- B sikertelen: 17,4 %
- különbség százalékpontban: 4,6
- kudarc csökkenése: 21 %
<!-- A: 350 − 273 = 77 sikertelen, 77/350 = 22,0 %; B: 350 − 289 = 61, 61/350 ≈ 17,43 %. Különbség: 16/350 ≈ 4,57
     százalékpont; arányos csökkenés: 16/77 ≈ 20,8 % ≈ 21 %. A lecke kiszámolja és összeveti. -->

## 8. Összefoglalás
- **Bontsd fel:** az összesített arány a csoportarányok súlyozott átlaga.
- **Nézd a súlyokat:** más összetételnél az összesítés megfordulhat (**Simpson-paradoxon**).
- **Ki került a mintába?** A torzított minta nagyban is téved.
- **Két csoport:** sodrófa – medián, kvartilisek, kiugró adat.
- ==Kérdezd meg: mihez képest, kik közül, milyen keretben?==

### Feliratok
- össz A: A
- össz B: B
- össz 1 cím: Bontsd fel!
- össz 1 sor: összesen = súlyozott átlag
- össz 2 cím: Nézd a súlyokat!
- össz 2 sor: más összetétel → megfordulhat
- össz 3 cím: Ki került a mintába?
- össz 3 sor: torzított minta: nagyban is téved
- össz 4 cím: Két csoport: sodrófa
- össz 4 sor: medián, kvartilis, kiugró adat
- össz 5 cím: Milyen keretben?
- össz 5 sor: 78 % sikeres = 22 % sikertelen

<!-- Matematikai ellenőrzés (Pythonnal, pontos törtekkel, 2026-12-16):
  - Arányok: 81/87 ≈ 93,10 %, 234/270 ≈ 86,67 %, 192/263 ≈ 73,00 %, 55/80 = 68,75 %; összesen 273/350 = 78 %,
    289/350 ≈ 82,57 %. Súlyok: 263/350 ≈ 75,14 %, 80/350 ≈ 22,86 %.
  - Fordulópont: w = (234/270 − 273/350) / (234/270 − 55/80) ≈ 0,4837.
  - Bizonyítás (4. lépés): azonos w mellett p_A − p_B = (1 − w)(a_k − b_k) + w(a_n − b_n); mindkét zárójel pozitív,
    0 ≤ w ≤ 1 → az összeg pozitív. Ez algebra, nem külön tétel; a Simpson-paradoxon csak eltérő súlyoknál léphet fel.
  - Mintavétel: 50 000 lakos, 27 500 igen; a sokaság aránya 55 %; parkolóházi keret: 8750 / 25 000 = 35 %.
  - Sodrófa: lásd a 6. lépés megjegyzését (15–15 adat, IQR-szabály 1,5-ös szorzóval).
  - Keretezés: 77/350 = 22 %, 61/350 ≈ 17,4 %, különbség ≈ 4,6 százalékpont, arányos csökkenés 16/77 ≈ 21 %.
-->

<!-- Tanári megjegyzések:
  - A vesekő-vizsgálat nem randomizált (a nyílt műtétek 1972–80, a bőrön átiak 1980–85 között készültek – Julious és
    Mullee, 1994); a lecke ezért nem mondja ki, melyik kezelés jobb, csak azt, hogy az összesítés félrevezethet. Orvosi
    tanácsot nem ad. A „B: bőrön át végzett műtét” a perkután nefrolitotómia (percutaneous nephrolithotomy) magyar körülírása;
    a cikk harmadik módszerét (ESWL, lökéshullámos kőzúzás) a lecke nem tárgyalja.
  - A „nagy kő” csoportba a cikk a több kővel érkezőket is besorolja (2 cm vagy nagyobb, vagy több kő) – a felirat ezt jelzi.
  - Kiugró adat: a lecke az 1,5 · (Q₃ − Q₁)-szabályt (Tukey-féle szabály) használja. A magyar tankönyvek nem egységesek
    (van, ahol csak szemléletesen definiálják); ha a tankönyvetek más szabályt ad, a „kiugró szorzó” átírható.
    A kvartilis számolásának több módszere van (táblázatkezelők QUARTILE függvénye eltérhet) – a lecke a matek 9–10/14
    módszerét használja.
  - A brief a Literary Digest 1936-os közvélemény-kutatását is javasolta (kb. 2,4 millió válasz, téves előrejelzés).
    Elsődleges forrásban nem ellenőriztük, ezért a lecke nem közli; tanári kiegészítésként jó beszélgetésindító.
  - Javasolt feladat: keressetek a KSH honlapján két csoportot összevető statisztikát, és nézzétek meg, mi az összetételük.
  - A 9–10/14 a levágott tengelyt már tárgyalta; itt a szöveges manipuláció (keretezés, százalék és százalékpont,
    elhallgatott bontás) a téma.
-->

<!-- Szakmai ellenőrzés: statisztikus, dátum: –, ajánlás verziója: – (még nincs lektorálva: a vesekő-vizsgálat leegyszerűsítése
     (nem randomizált, eltérő időszakok, a „nagy kő” csoport definíciója), a „zavaró tényező” megfogalmazása (3. lépés), a
     reprezentatív minta definíciója (5. lépés), a kiugró adat szabálya (6. lépés), a „vesekő” szóhasználat) -->
