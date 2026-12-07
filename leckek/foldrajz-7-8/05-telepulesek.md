# Miért van Baranyában majdnem négyszer annyi település, mint Hajdú-Biharban?
tantárgy: Földrajz · évfolyam: 7–8. · témakör: 3. Magyarország földrajza

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/foldrajz-7-8/05-telepulesek.md
  A számok az animációt is vezérlik: a vármegyetábla (20 sor) színezi a térképet és tölti ki a kártyákat, ebből
  számolja a lecke az átlagos lélekszámot és a „majdnem négyszer” arányt; a külterületi népesség, a népszámlálási
  változás, a természetes fogyás oszlopai és a város–község sáv is innen jön. A települések HELYE (a pöttyök) és a
  jogállásuk (város vagy község) a kódban van (GeoNames-koordináták, KSH Helységnévtár) – a pöttyök száma egyezik a
  lenti „települések száma” értékekkel (a lecke ellenőrzi). A domborzat valódi (NOAA ETOPO 2022), a 4. lépés tanyás
  négyzete és a 8. lépés iskolamodellje modell / vázlat (lásd a végén).
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: nézzük meg
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- vázlatos bélyeg: vázlatos
- modell bélyeg: modell
- becslés bélyeg: becslés
- forrás jel: forrás
- rekonstrukció jel: rekonstrukció
- monda jel: monda
- illusztráció: illusztráció
- km: # km
- jel város: város
- jel község: község
- település db: # település
- vm Budapest: Budapest
- vm Baranya: Baranya
- vm Borsod-Abaúj-Zemplén: Borsod-Abaúj-Zemplén
- vm Bács-Kiskun: Bács-Kiskun
- vm Békés: Békés
- vm Csongrád-Csanád: Csongrád-Csanád
- vm Fejér: Fejér
- vm Győr-Moson-Sopron: Győr-Moson-Sopron
- vm Hajdú-Bihar: Hajdú-Bihar
- vm Heves: Heves
- vm Jász-Nagykun-Szolnok: Jász-Nagykun-Szolnok
- vm Komárom-Esztergom: Komárom-Esztergom
- vm Nógrád: Nógrád
- vm Pest: Pest
- vm Somogy: Somogy
- vm Szabolcs-Szatmár-Bereg: Szabolcs-Szatmár-Bereg
- vm Tolna: Tolna
- vm Vas: Vas
- vm Veszprém: Veszprém
- vm Zala: Zala
- ablak 1: Sásd környéke · Baranyai-dombság
- ablak 2: Hajdúböszörmény környéke · Hajdúság
- négyzet: 30 × 30 km
- név Sásd: Sásd
- név Dombóvár: Dombóvár
- név Mágocs: Mágocs
- név Hajdúböszörmény: Hajdúböszörmény
- név Hajdúnánás: Hajdúnánás
- név Hajdúdorog: Hajdúdorog
- név Hajdúhadház: Hajdúhadház
- név Balmazújváros: Balmazújváros

### Adatok
<!-- forrás (az alábbiakra): KSH, Területi statisztikai évkönyv 2024, 1.1. tábla „Terület, településhálózat, 2025. január 1.” és 1.2. tábla „Népesség, népsűrűség, 2025. január 1.” (ksh.hu/evkonyvek/2024/teruleti-statisztikai-evkonyv-2024/pdf/terstat_2024_1.pdf), lekérdezve: 2026-12-07. A 2025. január 1-jei közigazgatási beosztás szerint; a megyei jogú városok a vármegyéjükben vannak. KSH-adat: csak tényszám, forrásmegjelöléssel (terv 5. fejezet 6. pont – a 20 soros vármegyetábla). -->
<!-- A listák sorrendje (a shared/foldrajz/megyek.js sorrendje): Budapest, Baranya, Borsod-Abaúj-Zemplén, Bács-Kiskun, Békés, Csongrád-Csanád, Fejér, Győr-Moson-Sopron, Hajdú-Bihar, Heves, Jász-Nagykun-Szolnok, Komárom-Esztergom, Nógrád, Pest, Somogy, Szabolcs-Szatmár-Bereg, Tolna, Vas, Veszprém, Zala. -->
- települések száma: 1; 301; 358; 119; 75; 60; 108; 183; 82; 121; 78; 76; 131; 187; 246; 229; 109; 216; 217; 258 település (2025, frissítendő)
- városok száma: 1; 14; 29; 22; 22; 10; 17; 12; 21; 11; 22; 12; 6; 55; 16; 29; 11; 13; 15; 10 város (2025, frissítendő)
- népesség: 1 685 209; 351 158; 610 927; 488 547; 307 112; 388 106; 418 562; 471 648; 520 129; 282 490; 349 726; 299 262; 178 815; 1 336 134; 290 245; 520 551; 204 567; 245 598; 333 345; 257 371 fő (2025, frissítendő)
- terület: 525; 4430; 7247; 8445; 5630; 4265; 4359; 4208; 6210; 3637; 5582; 2264; 2544; 6392; 6065; 5936; 3703; 3336; 4463; 3784 km²
<!-- A járások száma: Budapestnél a 23 kerület (a KSH táblája a járások oszlopában ezt közli). -->
- járások száma: 23; 10; 16; 11; 9; 7; 8; 7; 10; 7; 9; 6; 6; 18; 8; 13; 6; 7; 10; 6 járás
- városi népesség aránya: 100,0; 65,5; 57,7; 67,9; 77,3; 74,9; 59,6; 57,3; 80,4; 46,4; 72,6; 66,3; 39,9; 69,5; 51,5; 55,4; 56,2; 61,0; 60,0; 54,6 % (2025, frissítendő)
- ország települései: 3155 település (2025, frissítendő)
- ország városai: 348 város (2025, frissítendő)
- ország községei: 2807 község (2025, frissítendő)
- ország népessége: 9 539 502 fő (2025, frissítendő)
- vármegyék: 19 vármegye
- járások: 174 járás
- budapesti kerületek: 23 kerület
- Baranya települései: 301 település (2025, frissítendő)
- Hajdú-Bihar települései: 82 település (2025, frissítendő)
- Baranya népessége: 351 158 fő (2025, frissítendő)
- Hajdú-Bihar népessége: 520 129 fő (2025, frissítendő)
- Baranya területe: 4430 km²
- Hajdú-Bihar területe: 6210 km²
- domborzat: NOAA ETOPO 2022

## 1. Tippelj: hol van több település?
Baranya a Dunántúl déli csücskében, Hajdú-Bihar a Tiszántúlon fekszik. A két térkép méretaránya azonos.

**Település** minden falu és város. ==Baranyában {Baranya települései} van, Hajdú-Biharban csak {Hajdú-Bihar települései}.== Minden pötty egy valódi település.

> megjegyzés: Kérdezd meg: és hol élnek többen?

### Feliratok
- tipp1 kérdés: Melyik vármegyében van több település?
- tipp1 Baranya: Baranyában
- tipp1 egyforma: ugyanannyi
- tipp1 Hajdú-Bihar: Hajdú-Biharban
- terület felirat: # km²
- egy pötty: 1 pötty = 1 település, a valódi helyén
- forrás 1: Forrás: KSH, Területi statisztikai évkönyv 2024 (2025. jan. 1.) · helyek: GeoNames · határok: Natural Earth

## 2. Több település – több ember?
Most az egész ország! Minél sötétebb egy vármegye, annál több település van benne. Kattints egy vármegyére, és váltsd a mutatót!

Hajdú-Biharban mégis többen élnek, mint Baranyában. ==Egy baranyai településen átlagosan {átlag Baranya} él, egy hajdú-biharin {átlag Hajdú-Bihar}.== A sok település itt sok **kicsi** települést jelent.

### Feliratok
- mutató települések: települések száma
- mutató átlag: átlagos lélekszám
- mutató városi: városi népesség aránya
- jel települések: települések száma (2025)
- jel átlag: lakos / település (2025)
- jel városi: városban él (%, 2025)
- tévhit 2: Ahol több a település, ott többen élnek.
- cáfolat 2: Nem: Hajdú-Biharban többen élnek!
- sor települések: település
- sor népesség: lakos
- sor átlag: lakos / település
- sor terület: terület
- sor városok: ebből város
- sor városi: városban él
- arány település: #-szer annyi település
- arány népesség: de #-ször annyi lakos
- kattints: kattints egy vármegyére
- forrás 2: Forrás: KSH, Területi statisztikai évkönyv 2024 (2025. január 1.) · határok: Natural Earth

### Adatok
<!-- forrás (az alábbiakra): levezetett szám (2026-12-07): 351 158 / 301 = 1166,6 ≈ 1167; 520 129 / 82 = 6343,0 ≈ 6343; 301 / 82 = 3,67 ≈ 3,7; 520 129 / 351 158 = 1,48 ≈ 1,5. A lecke ugyanezt számolja a táblából (L.checks). -->
- átlag Baranya: kb. 1170 fő
- átlag Hajdú-Bihar: kb. 6340 fő
- település arány: 3,7
- népesség arány: 1,5

## 3. Első ok: dombok és völgyek
Nagyítsunk rá! Mindkét négyzet {négyzet oldala} × {négyzet oldala}. A **Baranyai-dombság** felszínét sok kis völgy szabdalja. A falvak a völgyekben épültek, ahol víz és szélvédett hely volt. ==Sík föld kevés jutott egy-egy falunak, ezért a falvak kicsik maradtak.== A **Hajdúság** sík: itt a település bármerre terjeszkedhetett.

> megjegyzés: A domborzat és a pöttyök valódiak.

### Feliratok
- gomb szintvonal: Szintvonalak
- gomb pöttyök: Települések
- szintvonal jel: szintvonal 20 m-enként
- magasság cím: tengerszint feletti magasság
- magasság egység: # m
- völgy: a falvak a völgyekben
- sík: sík: a hely szabadon választható
- forrás 3: Domborzat: NOAA ETOPO 2022 (1′-es rács) · települések helye: GeoNames · jogállás: KSH Helységnévtár 2025

### Adatok
<!-- forrás (az alábbiakra): a lecke választása (a nagyított négyzet mérete és a szintvonalköz), nem tényadat; lekérdezve: – -->
- négyzet oldala: 30 km
- szintköz: 20 m

## 4. Második ok: a történelem
A török hódoltság alatt ({Buda eleste}–{Buda visszafoglalása}) az alföldi falvak nagy része elpusztult. Az emberek a nagyobb, védettebb **mezővárosokba** húzódtak, így a városok határa hatalmas lett. ==A messzi földeken **tanyák** épültek: a gazda ott lakott, ahol dolgozott.== A Hajdúság nevét a hajdúkról kapta: {Bocskai éve}-ben Bocskai István telepítette le őket.

> megjegyzés: A mezővárosok életéről: Történelem 5–6., 17. lecke.

### Feliratok
- idő cím: Hogyan lett kevés, de nagy település az Alföldön?
- hódoltság sáv: török hódoltság
- tanyák sáv: tanyák épülnek
- hajdúk: hajdúk letelepítése
- kül cím: Tanyán és más külterületen élők
- kül y: ezer fő
- határ cím: Mekkora egy település határa?
- határ Böszörmény: Hajdúböszörmény: #
- határ Baranya: egy baranyai település átlagosan: #
- tanya jel: tanya (vázlatos)
- kecskemét: Kecskemét külterületén ma is # él.
- forrás 4: Forrás: Bajmócy–Pintér (2024), Tér–Forma–Társadalom, KSH-népszámlálások alapján · KSH Helységnévtár 2025

### Adatok
<!-- forrás (az alábbiakra): a tanyarendszer kialakulása a 18–19. században (a hódoltság utáni újranépesülés, majd a 19. századi tagosítás és határfeloszlás) – általános földrajz- és történelemtankönyvi tény; a sáv a lecke idővonalán vázlatos. A hajdúk letelepítése: Bocskai István 1605. december 12-i kiváltságlevele (közismert). A hódoltság kezdete és vége a tört 5–6/17-ben is így szerepel (Buda eleste 1541, visszafoglalása 1686). -->
- Buda eleste: 1541
- Buda visszafoglalása: 1686
- Bocskai éve: 1605
- tanyák kora: 1700–1900
<!-- forrás (az alábbiakra): Bajmócy Péter – Pintér János (2024): Új trendek a külterületinépesség-szám változásában Magyarországon. Tér–Forma–Társadalom 2024/2, 1. táblázat és 3. fejezet (doi:10.63603/tft.2024.2.6), KSH-népszámlálások adataiból; lekérdezve: 2026-12-07. A külterület nem azonos a tanyával (kiskert, szőlőhegy, üdülőtelep, major is külterület) – a panel ezért „tanyán és más külterületen” ír. A tanulmány 1. táblázata nyolc népszámlálást közöl; a lecke négyet mutat (az 1990-es mélypontot is). -->
- külterületen élők: 1949: 1 249 945 · 1990: 285 231 · 2011: 306 700 · 2022: 318 812 fő
- Kecskemét külterülete: 18 861 fő (2022)
<!-- forrás (az alábbiakra): KSH Helységnévtár 2025 (ksh.hu/docs/helysegnevtar/hnt_letoltes_2025.xlsx), Hajdúböszörmény területe 37 074 ha; lekérdezve: 2026-12-07. A baranyai átlag a vármegyetáblából: 4430 km² / 301 = 14,7 km² (a lecke számolja). -->
- Hajdúböszörmény területe: 371 km²

## 5. Tippelj: város vagy falu?
A **város** nem egyszerűen a nagy település: a városi címet a köztársasági elnök adományozza. A többi település **falu**, hivatalos nevén község.

==A legkisebb városban, Pálházán {Pálháza lakói} él, a legnagyobb községben, Solymáron {Solymár lakói}.== Az országban {ország városai} és {ország községei} van.

### Feliratok
- tipp5 kérdés: Melyik város a kettő közül?
- tipp5 Solymár: Solymár
- tipp5 Pálháza: Pálháza
- tipp5 mindkettő: mindkettő
- Solymár: Solymár
- Pálháza: Pálháza
- Solymár hol: Pest vármegye, Budapest mellett
- Pálháza hol: Borsod-Abaúj-Zemplén, a Zemplénben
- lakos: # lakos
- egy ház: 1 ház = 500 lakos
- jogállás község: község
- jogállás város: város
- sáv cím: Magyarország # települése (Budapesttel)
- forrás 5: Forrás: KSH Helységnévtár 2025 (lakónépesség, 2025. január 1.)

### Adatok
<!-- forrás (az alábbiakra): KSH Helységnévtár 2025 (ksh.hu/docs/helysegnevtar/hnt_letoltes_2025.xlsx, „A helységek részletes adatai 2025. január 1.”), lekérdezve: 2026-12-07. A legkisebb lakónépességű város Pálháza (940 fő), a legnagyobb lakónépességű község (nagyközség) Solymár (10 927 fő); utána Tárnok (10 548) és Csömör (10 194). A brief kártyákat kért „a legkisebb város és a legnagyobb község” lakosszámával – ez a kettő. -->
- Pálháza lakói: 940 fő (2025, frissítendő)
- Solymár lakói: 10 927 fő (2025, frissítendő)

## 6. Közigazgatás: kik intézik a közös ügyeket?
A **közigazgatás** az állam és az önkormányzatok hivatalainak rendszere: iskolát, utat, okmányt intéz. Lépcsői: Budapest és {vármegyék}, alattuk {járások} (és Budapesten {budapesti kerületek}), legalul {ország települései}. ==A vármegye központja a vármegyeszékhely.== {vármegye név óta} óta a megye neve újra vármegye. Kattints egy vármegyére!

### Feliratok
- létra ország: Magyarország
- létra vármegye: Budapest + # vármegye
- létra járás: # járás + # budapesti kerület
- létra település: # település
- létra település 2: # város, # község
- létra cím: A közigazgatás lépcsői
- székhely jel: vármegyeszékhely
- kártya székhely: székhely
- kártya járás: járás
- kártya település: település
- kártya kerület: kerület
- vármegye 2023: 2023 óta: vármegye
- forrás 6: Forrás: KSH, Területi statisztikai évkönyv 2024 (2025. január 1.) · határok: Natural Earth
- sz Pécs: Pécs
- sz Miskolc: Miskolc
- sz Kecskemét: Kecskemét
- sz Békéscsaba: Békéscsaba
- sz Szeged: Szeged
- sz Székesfehérvár: Székesfehérvár
- sz Győr: Győr
- sz Debrecen: Debrecen
- sz Eger: Eger
- sz Szolnok: Szolnok
- sz Tatabánya: Tatabánya
- sz Salgótarján: Salgótarján
- sz Kaposvár: Kaposvár
- sz Nyíregyháza: Nyíregyháza
- sz Szekszárd: Szekszárd
- sz Szombathely: Szombathely
- sz Veszprém: Veszprém
- sz Zalaegerszeg: Zalaegerszeg
- sz Budapest: Budapest

### Adatok
<!-- forrás (az alábbiakra): Magyarország Alaptörvényének tizenegyedik módosítása (2022. július 19.; a megye → vármegye elnevezés 2023. január 1-jétől), njt.jog.gov.hu; lekérdezve: 2026-12-07. Pest vármegye székhelye Budapest. -->
- vármegye név óta: 2023. január 1.

## 7. Csak a kis falvak fogynak?
Sokan gondolják, hogy csak a kis falvak fogynak. A {népszámlálás 1}-es és a {népszámlálás 2}-es népszámlálás között azonban Baranyában minden településcsoport fogyott, Pécs is. A fő ok a **természetes fogyás**: több ember hal meg, mint ahány születik. ==Ez az **öregedő társadalom** jele:== Baranyában 100 gyermekre {öregedési index Baranya} idős jut.

> megjegyzés: Baranya legkisebb faluja Szárász: {Szárász lakói} él benne.

### Feliratok
- tévhit 7: Csak a kis falvak fogynak.
- cáfolat 7: Baranyában minden csoport fogyott!
- változás cím: Népességváltozás 2011 és 2022 között
- változás y: változás, %
- kat 1: 500 alatt
- kat 2: 500–1999
- kat 3: 2000–9999
- kat 4: 10 ezer felett
- kat cím: a település lakói 2011-ben (fő)
- sorozat Baranya: Baranya
- sorozat ország: ország
- term cím: Természetes fogyás 2024-ben
- term alcím: ezer lakosra, születés − halálozás
- term Baranya: Baranya
- term Hajdú-Bihar: Hajdú-Bihar
- term ország: ország
- honnan típus: Honnan tudjuk?
- honnan cím: Népszámlálás
- honnan mikor: Mikor?
- honnan mikor v: 2011. október 1. és 2022. október 1.
- honnan ki: Ki?
- honnan ki v: KSH: minden lakást felkeres
- honnan köztes: És közben?
- honnan köztes v: születés, halál, költözés nyilvántartása
- forrás 7: Forrás: KSH-népszámlálás 2011, 2022 (Helységnévtár; a lecke számolása) · KSH, Magyar statisztikai évkönyv 2024

### Adatok
<!-- forrás (az alábbiakra): levezetett szám (2026-12-07): a KSH Helységnévtár 2013 (hnt_letoltes_2013.xls) és 2025 (hnt_letoltes_2025.xlsx) településrész-táblájának „népszámlálási lakónépesség” oszlopa (2011-es, ill. 2022-es népszámlálás) településenként összegezve; a településeket a 2011-es lakónépességük szerint csoportosítva, a két népszámlálás összegének változása. Baranya: 210 település 500 fő alatt (49 970 → 46 198), 70 település 500–1999 fő (65 065 → 60 512), 17 település 2000–9999 fő (62 541 → 59 188), 4 település 10 ezer fő felett (Pécs, Komló, Mohács, Szigetvár: 208 865 → 188 124); a vármegye együtt 386 441 → 354 022 (−8,4 %). Ország: 1125 településen 291 327 → 282 083; 1279: 1 393 925 → 1 330 212; 608: 2 346 211 → 2 313 573; 164: 5 906 165 → 5 676 807; együtt 9 937 628 → 9 602 675 (a 2019-ben alakult Balatonakarattya 959 lakója nélkül; a hivatalos 2022-es szám 9 603 634). Tényszámok, forrásmegjelöléssel. -->
- változás Baranya: −7,5; −7,0; −5,4; −9,9 %
- változás ország: −3,2; −4,6; −1,4; −3,9 %
- népszámlálás 1: 2011
- népszámlálás 2: 2022
<!-- forrás (az alábbiakra): KSH, Magyar statisztikai évkönyv 2024, 8.2. tábla „Népmozgalmi arányszámok” (természetes szaporodás, fogyás ezer lakosra, 2024), ksh.hu/evkonyvek/2024/magyar-statisztikai-evkonyv-2024/pdf/statevk2024_8.pdf; KSH, Területi statisztikai évkönyv 2024, 2.2. tábla (öregedési index, 2025. január 1.: a 65 éves és idősebbek száma 100 fő 0–14 évesre), terstat_2024_2.pdf; lekérdezve: 2026-12-07. A föld 9–10/13 a 2026-os öregedési indexet közli (Baranya 180,5) – itt a lecke többi adatával egyező 2025-ös érték áll. -->
- természetes fogyás: −7,1; −3,7; −5,2 ‰ (2024, frissítendő)
- öregedési index Baranya: 176 (2025, frissítendő)
<!-- forrás (az alábbiakra): KSH Helységnévtár 2025, Szárász (Baranya) lakónépessége 2025. január 1-jén: 34 fő; ez Baranya legkisebb lakónépességű települése. Lekérdezve: 2026-12-07. -->
- Szárász lakói: 34 fő (2025, frissítendő)

## 8. Modell: milyen messze van az iskola?
Tegyünk iskolákat a két négyzet településeibe! A modell oda teszi őket, ahol a lakók útja a legrövidebb. ==A Hajdúságban néhány iskolával minden település saját iskolát kap, a dombságon messzi falvak maradnak.== Minden faluba iskola? Az sok kicsi, drága iskola.

> megjegyzés: A modell légvonalban mér, lakosszámmal súlyoz; a gyerekek számát és a tanyákat nem nézi.

### Feliratok
- csúszka iskolák: Iskolák száma
- iskola kiírás: # iskola
- ablak lakos: # település · # lakos
- átlagos út: egy lakos átlagos útja: #
- legmesszebb: a legmesszebbi faluból: #
- iskolánként: egy iskolára # lakos jut
- minden faluban: minden településen van iskola
- mind iskola: ha minden településen van: # iskola, egyenként átlagosan # lakos
- iskola jel: iskola
- forrás 8: Modell: légvonalbeli távolság, lakónépességgel súlyozva · helyek: GeoNames · lakónépesség: KSH Helységnévtár 2025

## 9. Összefoglalás: a lánc
Rakd sorba a kártyákat! A domborzat és a történelem együtt alakította ki, hogy a Dunántúlon sok kis falu, az Alföldön kevés nagy város és sok tanya van. ==A sok kis településen drága és messzi a szolgáltatás, és az öregedő falvak fogynak.==

> megjegyzés: Beszélgessetek: mi kellene ahhoz, hogy a fiatalok a kis faluban maradjanak?

### Feliratok
- hely 1: 1.
- hely 2: 2.
- hely 3: 3.
- hely 4: 4.
- hely 5: 5.
- k domb: dombok, szűk völgyek
- k sok: sok kis település
- k messze: messze az iskola, az orvos
- k drága: drága szolgáltatás
- k fogy: öregedő, fogyó falvak
- gomb megoldás: Megoldás
- gomb újra: Újra
- hol cím: Hol van még ilyen?
- hol sor: Zala, Vas és Borsod-Abaúj-Zemplén aprófalvai (Zalai-dombság, Cserehát) – és a Kiskunság tanyái.

<!--
  Vitatott / bizonytalan pontok:
  - A „majdnem négyszer” a 2025. január 1-jei közigazgatási beosztásból: 301 / 82 = 3,67. A települések száma lassan
    változik (pl. a Balatonakarattya 2014-ben vált ki Balatonkenese határából); évente frissítendő.
  - A 3. lépés ok-okozata egyszerűsítés: a dombsági aprófalvas szerkezetben a domborzat mellett a középkori
    településhálózat, a birtokviszonyok és a 18. századi betelepítések is szerepet játszottak. Baranya legsűrűbb
    aprófalvas tája az Ormánság (Dráva menti síkság) – sík, de egykor vizenyős, mocsárszigetekre települt falvakkal;
    a lecke ezt nem mutatja, a 30 × 30 km-es négyzet a dombsági részen (Sásd, Baranyai-Hegyhát) van.
  - A „dombsági négyzetben” a Baranyai-dombság mellett a Zselic (Somogy) és a Tolnai-dombság széle is benne van;
    a pöttyök minden ott lévő települést mutatnak, vármegyétől függetlenül (Baranya, Somogy, Tolna).
  - A tanya és a külterület nem ugyanaz: a külterületi népességbe kiskertek, szőlőhegyek, üdülőtelepek lakói is
    beletartoznak; 1990 óta a klasszikus tanyák népessége fogy, a városszéli külterületeké nő (Bajmócy–Pintér 2024).
  - A brief „Iborfia – 6 lakos (2022)” példáját nem vettük át: a KSH Helységnévtár Iborfiára 2022. október 1-jén
    11 fős lakónépességet ír, a településrész-tábla népszámlálási lakónépessége 7 fő – a forrásokban nincs 6.
    Helyette Baranya saját legkisebb faluja, Szárász (34 fő, 2025) szerepel.
  - A brief szerint a kis falvak fogyása a leggyorsabb. A népszámlálási adat ezt NEM támasztja alá egyértelműen:
    2011–2022 között országosan az 500 fő alatti települések 3,2 %-ot, az 500–1999 fősek 4,6 %-ot, a 10 ezer
    fölöttiek 3,9 %-ot fogytak; Baranyában minden csoport 5–10 %-ot (Pécs és a három város együtt 9,9 %-ot). A
    lecke ezért tévhitként mondja ki, hogy „csak a kis falvak fogynak”, és a vármegye egészének természetes
    fogyását és öregedését mutatja. Az elvándorlást nem mutatja: 2024-ben Baranya belföldi vándorlási
    különbözete −0,2 ‰ volt (Hajdú-Biharé −3,4 ‰), ez egy év alapján nem magyarázza a különbséget.
  - A városi cím adományozása: a köztársasági elnök a miniszter javaslatára (Mötv. és a 321/2012. Korm. rendelet).
  - A 2025-ös lakónépesség becslés (a 2022-es népszámlálásból továbbvezetve); a 2011–2022-es változás két teljes
    népszámlálás összevetése.

  Modell-egyszerűsítések és források:
  - Települések helye: GeoNames (geonames.org, CC BY 4.0), a KSH Helységnévtár 2025 neveivel párosítva (mind a
    301 baranyai és mind a 82 hajdú-bihari település megvan; két névnél – Kisdér, Derecske – két GeoNames-pont
    volt, a lakott hely kódú került be). Jogállás (város / község): KSH Helységnévtár 2025.
  - Vármegyehatárok: Natural Earth 1:10m (shared/foldrajz/megyek.js), közkincs; országos tematikus térképhez
    elég, a pöttyök a határ közelében ±2–3 km-re eshetnek a rajzolt vonaltól.
  - Domborzat: NOAA ETOPO 2022 (közkincs), shared/foldrajz/domborzat-karpat.js, 1′-es hu-rács (kb. 1,3 × 1,85 km),
    FoldRelief; a kisebb völgyek a rácson elmosódnak. Szintvonal 20 m-enként.
  - A 4. lépés „határ” négyzetei: a terület négyzetgyökével arányos oldalú négyzetek (méretarányosak), a tanyák
    pöttyei vázlatosak (nem valódi tanyák).
  - 8. lépés, iskolamodell: a négyzet települései a 2025-ös lakónépességükkel (KSH Helységnévtár 2025) súlyozva; az
    iskola egy településbe kerül; a hely mohó (greedy) k-medián választással: minden új iskola oda kerül, ahol a
    legjobban csökkenti a lakók átlagos légvonalbeli távolságát a legközelebbi iskoláig (a településen belül 0 km).
    Valódi úthálózat, iskolák, körzethatárok és a gyerekek száma nincsenek benne. Fontos: egyetlen iskolánál a
    Hajdúság négyzetében hosszabb az átlagos út (a városok a négyzet szélein vannak); 3 iskolától a dombsági
    négyzetben hosszabb, és a „minden településen iskola” 57 iskola, egyenként kb. 800 lakossal, szemben a 7
    iskolával, egyenként kb. 12 800 lakossal. A panel ezért nem állítja, hogy bármely iskolaszámnál messzebb kell
    járni, hanem hogy „néhány” iskolánál (a csúszka alapállása 4).
  - Levezetett számok (2026-12-07, a lecke is számolja, L.checks): átlagos lélekszám 1167 és 6343 fő, arány 3,67;
    Baranya átlagos településterülete 4430 / 301 = 14,7 km².
-->

<!-- Szakmai ellenőrzés: földrajztanár vagy településföldrajzos, dátum: –, ajánlás verziója: – (még nincs lektorálva: a közigazgatási fogalmak (vármegye, járás, budapesti kerület, város – község), a tanya- és külterületi adatok, a domborzat mint ok egyszerűsítése, a népszámlálási változás csoportosítása) -->
