# Hogyan lesz néhány tucat hangból végtelen sok mondat?
tantárgy: Magyar nyelv és irodalom · évfolyam: 9–10. · témakör: 2. A nyelvi rendszer, a nyelv szerkezeti jellemzői, a nyelvi elemzés, a magyar és az idegen nyelvek

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/magyar-9-10/02-nyelvi-szintek.md

  MINDEN PÉLDAMONDAT SAJÁT (a lecke készítette), idézett szöveg nincs.

  A PÉLDAMONDAT („mondat”) a lecke vázát adja: a lecke maga bontja hangokra (fonémákra) és szavakra, és
  ellenőrzi, hogy a szóelemzések („fiúk”, „parton”, „rajzoltak” adat) összeolvasva kiadják-e a mondat szavait.
  Ha a mondatot átírod, a három szóelemzést is írd át (piros sáv jelzi, ha nem egyeznek).

  A SZÓELEMZÉS jelölése: „rajz (tő) + ol (képző) + t (jel) + ak (rag)”. A fajták: tő, képző, jel, rag.

  AZ ÁGRAJZOK („… ágrajz” feliratok, 5. és 8. lépés): szavanként „szöveg (kód)” vagy „szöveg (kód > szülő)”,
  „·”-tal elválasztva (a magyar 7–8/01 lecke jelölése). Kódok: Á állítmány, A alany, Hh helyhatározó,
  Jb birtokos jelző, X a szerkezet alaptagja (ha nincs állítmány). A szülő a bővített szó.
  A lecke ellenőrzi, hogy az ágrajz szavai a hozzá tartozó szerkezet („mélység N”) szavai-e.

  A SZÓREND-KÁRTYÁK (6. lépés): a „la/en/hu AB” sorokban A = melyik név áll elöl (0: Márk, 1: Júlia),
  B = ki hív meg kit (0: Márk hívja meg Júliát, 1: Júlia hívja meg Márkot). A szavakat „·” választja el,
  a „|” a végződés (a rag) elejét jelöli – ez a rész a vásznon színes. A kártyák sorrendjét és a jelentést
  a lecke kódja tudja; az angolban a B nem számít (nincs végződés).

  Feliratban a # jel helyére a lecke számot vagy szöveget ír.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: Válasz
- magyarázat felirat: Magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- saját példa bélyeg: saját példa
- egyszerűsített bélyeg: egyszerűsítve
- adathiba felirat: Ellenőrizd a .md-t: #
- mondat: A fiúk a parton rajzoltak.
- második mondat: A rajzot elmosta a hullám.
- mondat ágrajz: a fiúk (A) · a parton (Hh > Á) · rajzoltak (Á)
- szint szöveg: szöveg
- szint mondat: mondat
- szint szintagma: szintagma
- szint szó: szó
- szint morféma: morféma
- szint fonéma: fonéma
- a nyelvben felirat: a nyelvben
- a példában felirat: a példában
- nyelvben fonéma: # fonéma
- nyelvben morféma: hosszú lista
- nyelvben szó: lista + szóalkotás
- nyelvben szintagma: ∞ – szabály
- nyelvben mondat: ∞ – szabály
- nyelvben szöveg: ∞ – szabály
- nyelvben ismeretlen: ?
- tő név: tő
- képző név: képző
- jel név: jel
- rag név: rag

## 1. Hány hangból épül a nyelv?
Egy mondat: *A fiúk a parton rajzoltak.* Szövegből mondat, mondatból szavak, szavakból egyre kisebb darabok lesznek. ==Hány különböző alaphangja van a magyarnak?== Tippelj!

A jó válasz a kb. 40: a magyarban {magyar fonémák} fonéma van. Betű ennél több van – hogy miért, az a következő lépésből kiderül.

### Feliratok
- tipp kérdés: Hány alaphangból (fonémából) épül a magyar?
- tipp 10: kb. 10
- tipp 40: kb. 40
- tipp 400: kb. 400
- tipp 4000: kb. 4000
- egység felirat: # egység
- fonéma darab felirat: # hang, # különböző
- szintagma alanyos: alanyos
- szintagma határozós: határozós

## 2. Néhány tucat fonéma
A **fonéma** a legkisebb jelentés-megkülönböztető egység: *part – tart*. Magában semmit sem jelent. A magyarban {magánhangzó-fonémák} magánhangzó- és {mássalhangzó-fonémák} mássalhangzó-fonéma van: ==összesen néhány tucat.== Az ábécében viszont {ábécé betűi} van – a betű és a fonéma nem ugyanaz. Válts a két nézet között!

> megjegyzés: A *dz* miatt a források eltérnek. Alapok: magyar 5–6/03.

### Feliratok
- fonéma cím: 44 betű – hány fonéma?
- betű gomb: Betűk
- fonéma gomb: Fonémák
- betű összeg: # betű
- fonéma összeg: # + # = # fonéma
- nem fonéma cím: nem külön fonéma
- ly magyarázat: ly = j
- x magyarázat: x = k + sz
- idegen magyarázat: q, w, y: idegen szóban, névben
- dz magyarázat: dz: önálló, vagy d + z?
- magánhangzó felirat: magánhangzó
- mássalhangzó felirat: mássalhangzó
- pár bal: part
- pár jobb: tart
- pár felirat: egy fonéma más → más szó

### Adatok
- ábécé betűi: 44 betű
<!-- forrás: A magyar helyesírás szabályai, 12. kiadás (2015), 10. pont (40 magyar betű) és 11. pont (q, w, x, y); helyesiras.mta.hu, lekérdezve: 2026-12-11. A lecke a 44 betűt a saját ábécéjéből (MagText.ABC) is megszámolja. -->
- magánhangzó-fonémák: 14
<!-- forrás: Forró Orsolya: A magyar hangtan alapjai. Egyetemi jegyzet. PPKE BTK, Piliscsaba, 2018, 35. o. („14 magánhangzó-fonéma van”); Csernicskó István – Hires Kornélia: Hangtan. Beregszász, 2008 (MEK 07831), „a 14 magyar magánhangzó” – lekérdezve: 2026-12-11 -->
- mássalhangzó-fonémák: 24–25
<!-- forrás: Csernicskó – Hires 2008 (MEK 07831), IV. fejezet: „A magyar köznyelvben 25 mássalhangzót különböztetünk meg” (a dz-vel; az ly a /j/ változata); Forró 2018, 4.1.1–4.3: a dz fonémakapcsolat (d + z), a dzs fonéma, a hosszú mássalhangzó két azonos fonéma – a 4.3 táblázata 24 mássalhangzót sorol fel. Lekérdezve: 2026-12-11 -->
- magyar fonémák: 38–39
<!-- forrás: a két előző sor összege (14 + 24 = 38, 14 + 25 = 39); a lecke ellenőrzi. A PHOIBLE 2.0 magyar leltárai 39-et (EA) és 40-et (UPSID, a w-vel) adnak; ha a hosszú mássalhangzókat külön fonémának számítjuk, 64–65-öt (PH, SPA) – lásd a 7. lépést. Lekérdezve: 2026-12-11 -->

## 3. A legkisebb jelentéses egység
Sokan gondolják: a szó a nyelv legkisebb egysége. De a *rajzoltak* négy darabra bontható: *rajz*, *-ol* (cselekvéssé teszi), *-t* (múlt idő), *-ak* (ők). Mindegyiknek jelentése vagy nyelvtani szerepe van. Ez a **morféma**: ==a legkisebb jelentéses egység.== Húzd a csúszkát!

> megjegyzés: A tőről és a toldalékokról: magyar 5–6/04. A névelő (*a*) is morféma.

### Feliratok
- morféma cím: Mi a legkisebb egység?
- tévhit felirat: Tévhit: a szó a legkisebb egység.
- bontás csúszka: Bontsd szét!
- névelő név: névelő
- jelentés névelő: névelő
- jelentés fiú: fiú
- jelentés k: több
- jelentés part: part
- jelentés on: hol? (rajta)
- jelentés rajz: rajz
- jelentés ol: csinál
- jelentés t: múlt idő
- jelentés ak: ők
- szó morféma felirat: # szó → # morféma

### Adatok
- fiúk: fiú (tő) + k (jel)
<!-- forrás: saját iskolai elemzés (magyar 5–6/04 rendszere): -k a többes szám jele. Lekérdezve: 2026-12-11 -->
- parton: part (tő) + on (rag)
<!-- forrás: saját iskolai elemzés (magyar 5–6/04 rendszere): -on helyhatározó rag. Lekérdezve: 2026-12-11 -->
- rajzoltak: rajz (tő) + ol (képző) + t (jel) + ak (rag)
<!-- forrás: saját iskolai elemzés (magyar 5–6/04 rendszere); a -t a múlt idő jele, az -ak személyrag (iskolai terminológiában rag). Lekérdezve: 2026-12-11 -->

## 4. Kettős tagolás
A nyelv két emeleten épül. Alul a jelentés nélküli fonémák, fölöttük a jelentéses morfémák. Ez a **kettős tagolás** (André Martinet francia nyelvész fogalma). Az *a* hang ott van a *part*-ban és a *rajz*-ban is – jelentés nélkül. ==Kevés építőkőből így rengeteg morféma lesz.== Kattints egy hangra!

### Feliratok
- tagolás cím: Kettős tagolás
- első emelet: jelentéses: morfémák
- második emelet: jelentés nélküli: fonémák
- kattints hang felirat: Kattints egy hangra!
- hang előfordul felirat: az „#” hang # morfémában
- névelő felirat: a névelő egyetlen fonéma
- hossz csúszka: A hangsor hossza
- hossz érték: # hang
- hangsor felirat: # hangból álló sorok (# fonémából):
- hangsor nem szó: a legtöbbjük nem szó, sok ki sem mondható

## 5. Egymásba ágyazva
Két összekapcsolt szó: **szintagma** (szószerkezet). **Alárendelő**, ha az egyik bővíti a másikat (*Dóri labdája*), **mellérendelő**, ha egyenrangúak (*Dóri és Bence*). A szintagma beágyazódhat egy másikba, az egy harmadikba: ez a **rekurzió**. ==Nincs utolsó lépcső==, ezért végtelen a mondatok száma. Húzd a csúszkát!

> megjegyzés: Az ágrajz jelölése: magyar 7–8/01.

### Feliratok
- rekurzió cím: Mindig mehet még egy szint
- mélység csúszka: Beágyazás
- mélység érték: # szint
- mélység 1: a labda
- mélység 2: Dóri labdája
- mélység 3: Dóri bátyjának a labdája
- mélység 4: Dóri bátyja barátjának a labdája
- mélység 5: Dóri bátyja barátja kutyájának a labdája
- mélység 1 ágrajz: a labda (X)
- mélység 2 ágrajz: Dóri (Jb > labdája) · labdája (X)
- mélység 3 ágrajz: Dóri (Jb > bátyjának) · bátyjának (Jb > labdája) · a labdája (X)
- mélység 4 ágrajz: Dóri (Jb > bátyja) · bátyja (Jb > barátjának) · barátjának (Jb > labdája) · a labdája (X)
- mélység 5 ágrajz: Dóri (Jb > bátyja) · bátyja (Jb > barátja) · barátja (Jb > kutyájának) · kutyájának (Jb > labdája) · a labdája (X)
- jelzős név: jelzős
- szószám felirat: # szó
- és így tovább: … és így tovább: nincs felső határ

## 6. Ki hív meg kit?
Ki hív meg kit? Az angolban a **szórend** dönti el: cseréld meg a neveket, és megfordul a jelentés. A latinban és a magyarban a végződés dönt (nálunk a rag). A magyar szórend mégsem szabad: ==az ige előtti hely a hangsúlyé== (fókusz). Próbáld ki mindkét gombot!

> megjegyzés: Az angol példa és a kiemelés: magyar 7–8/01.

### Feliratok
- szórend cím: Ugyanaz a hír három nyelven
- nyelv latin: latin
- nyelv angol: angol
- nyelv magyar: magyar
- név gomb: Cseréld meg a neveket!
- végződés gomb: Cseréld meg a végződéseket!
- la 00: Marc|us · Iuli|am · invitat
- la 10: Iuli|am · Marc|us · invitat
- la 01: Marc|um · Iuli|a · invitat
- la 11: Iuli|a · Marc|um · invitat
- en 0: Mark · invites · Julia
- en 1: Julia · invites · Mark
- hu 00: Márk · meghívja · Júliá|t
- hu 10: Júliá|t · Márk · hívja meg
- hu 01: Márk|ot · Júlia · hívja meg
- hu 11: Júlia · meghívja · Márk|ot
- név Márk: Márk
- név Júlia: Júlia
- jelentés felirat: Ki hív meg kit?
- dönt szórend: a szórend dönt
- dönt végződés: a végződés dönt
- dönt rag: a rag dönt
- hangsúly felirat: hangsúlyos
- semleges felirat: semleges szórend
- nincs végződés: nincs végződés

## 7. Más nyelv, más fonémák
A nyelvek fonémakészlete nagyon eltér: a rotokasban {rotokas}, a !Xóõ nyelvben {xoo} van. A magyar a középmezőnyben áll. Ami az anyanyelvünkben nem fonéma, azt nehezebb meghallani: a csecsemő ==az első év végére az anyanyelvéhez hangolódik.== Kattints egy nyelvre!

> megjegyzés: A számok forrásonként eltérnek. Kísérlet angol nyelvű családok csecsemőivel: Werker és Tees ({csecsemőkísérlet éve}).

### Feliratok
- nyelvek cím: Hány fonémája van egy nyelvnek?
- tengely felirat: fonémák száma (logaritmikus skála)
- medián felirat: medián: #
- nyelv rotokas: rotokas
- nyelv hawaii: hawaii
- nyelv japán: japán
- nyelv magyar 7: magyar
- nyelv angol 7: angol
- nyelv xoo: !Xóõ
- hol rotokas: Pápua Új-Guinea
- hol hawaii: Hawaii
- hol japán: Japán
- hol magyar: Kárpát-medence
- hol angol: Brit-szigetek és világszerte
- hol xoo: Botswana, Namíbia
- info rotokas: 6 mássalhangzó és 5 magánhangzó.
- info hawaii: 13; a hosszú magánhangzókkal együtt 19.
- info japán: Egy r-féle hang van: az l és az r nem különül el.
- info magyar: A hossz jelentést különböztet meg: megy – meggy.
- info angol: thin – sin: a th (θ) fonéma, a magyarban nincs ilyen.
- info xoo: Csettintő hangból is sok van: #.
- info magyar 2: 39: a hosszú mássalhangzó két azonos fonéma; 65: külön.
- kattints nyelv felirat: Kattints egy nyelv sorára!
- forrás 7 felirat: Forrás: PHOIBLE 2.0 (# nyelvi leltár)

### Adatok
- rotokas: 11 fonéma
<!-- forrás: PHOIBLE 2.0 (Moran – McCloy szerk., 2019), phoible.csv: a rotokas egyetlen leltára (UPSID, pb8981): 6 mássalhangzó + 5 magánhangzó; egyben a 3020 leltár legkisebbje. A számokban nincs benne a hangsúly és a hangmagasság (tónus). Lekérdezve: 2026-12-11 -->
- hawaii: 13–19 fonéma
<!-- forrás: PHOIBLE 2.0: UPSID (pf27b1) 13 = 8 + 5; SPA (paa6c7) 19 = 9 + 10 (a hosszú magánhangzókat külön számolja). Lekérdezve: 2026-12-11 -->
- japán: 20–38 fonéma
<!-- forrás: PHOIBLE 2.0: UPSID (pb9691) 20, PH (pe634a) 21, SPA (pd7c5d) 38 (a hosszú hangokat külön számolja; a 2 tónus nélkül). Lekérdezve: 2026-12-11 -->
- magyar PHOIBLE: 39–65 fonéma
<!-- forrás: PHOIBLE 2.0: EA (pfed2f) 39, UPSID (pa7c7b) 40, PH (pcf1f7) 64, SPA (p30bdb) 65 – a 64–65 a hosszú mássalhangzókat külön fonémának számolja. Lekérdezve: 2026-12-11 -->
- angol: 39–45 fonéma
<!-- forrás: PHOIBLE 2.0, a 10 angol leltár (brit, amerikai, ausztrál, új-zélandi változat): 39–45. Lekérdezve: 2026-12-11 -->
- xoo: 158 fonéma
<!-- forrás: PHOIBLE 2.0, !Xóõ (Taa, pc366d, PH): 130 mássalhangzó + 28 magánhangzó (a 3 tónus nélkül); a 3020 leltár legnagyobbja. Lekérdezve: 2026-12-11 -->
- xoo csettintők: 83
<!-- forrás: PHOIBLE 2.0, pc366d: a csettintőhang-jelet (ʘ ǀ ǁ ǃ ǂ) tartalmazó fonémák száma, saját számolás. Lekérdezve: 2026-12-11 -->
- fonémák mediánja: 32 fonéma
<!-- forrás: PHOIBLE 2.0, a 3020 leltár fonémaszámának mediánja (tónusok nélkül), saját számolás a phoible.csv-ből. Lekérdezve: 2026-12-11 -->
- leltárak száma: 3020
<!-- forrás: PHOIBLE 2.0, phoible.csv (github.com/phoible/dev, data/phoible.csv.zip): a különböző InventoryID-k száma. Lekérdezve: 2026-12-11 -->
- csecsemőkísérlet éve: 1984
<!-- forrás: Werker, J. F., Tees, R. C. (1984): Cross-language speech perception: Evidence for perceptual reorganization during the first year of life. Infant Behavior and Development 7(1), 49–63, doi:10.1016/S0163-6383(84)80022-3 (Crossref; az absztrakt a 2002-es újraközlésből: Infant Behavior and Development 25, 121–133). Lekérdezve: 2026-12-11 -->

## 8. Minden szintnek saját szabálya van
A **nyelvi szintek** egymásra épülnek: hang, morféma, szó, szintagma, mondat, szöveg. A felső szint az alsó egységeiből áll, ==de saját szabályai vannak==. Ezeket külön tudományág vizsgálja: hangtan, alaktan, mondattan, szövegtan. Kattints a létra egy fokára!

### Feliratok
- szabályok cím: Minden szintnek saját szabálya van
- kattints fok felirat: Kattints a létra egy fokára!
- fel gomb: Egy szinttel feljebb
- le gomb: Egy szinttel lejjebb
- tud fonéma: hangtan
- tud morféma: alaktan
- tud szó: alaktan, szótan
- tud szintagma: mondattan
- tud mondat: mondattan
- tud szöveg: szövegtan
- szabály fonéma: A toldalék a szó hangrendjéhez igazodik.
- szabály morféma: Sorrend: tő → képző → jel → rag.
- szabály szó: A szó egészként mozog a mondatban.
- szabály szintagma: A névelő a főnév előtt áll.
- szabály mondat: Az alany és az állítmány számban egyezik.
- szabály szöveg: A mondat a korábbira utal vissza.
- jó fonéma: parton
- rossz fonéma: parten
- jó morféma: rajz·ol·t·ak
- rossz morféma: rajz·t·ol·ak
- jó szó: A parton rajzoltak a fiúk.
- rossz szó: A fiú a parton rajzoltak k.
- jó szintagma: a fiúk
- rossz szintagma: fiúk a
- jó mondat: A fiúk rajzoltak.
- rossz mondat: A fiúk rajzolt.
- jó szöveg: … rajzoltak. A rajzot elmosta a hullám.
- rossz szöveg: A rajzot elmosta a hullám. A fiúk …
- szabály felirat: szabály
- tudomány felirat: tudományág:

## 9. Összefoglaló
Alul néhány tucat fonéma: ezeket megtanuljuk. Belőlük morfémák és szavak lesznek – hosszú, de véges lista. Fölöttük már nem lista van, hanem **szabály**: a szintagmák egymásba ágyazhatók. Így lesz ==néhány tucat hangból végtelen sok mondat.== Te melyik szinten tévednél a legkönnyebben egy idegen nyelvben?

### Feliratok
- össz cím: Néhány tucat hangból végtelen sok mondat
- lista felirat: lista
- végtelen felirat: szabály: ∞
- tipped felirat: a te tipped:
- nincs tipp felirat: nem tippeltél
- helyes felirat: a válasz: #

<!-- Vitatott / bizonytalan pontok (tanári review):
  - A magyar fonémák száma forrásonként és elmélettől függően eltér. Magánhangzó: 14 (Forró 2018; Csernicskó –
    Hires 2008). Mássalhangzó: 25 a dz-vel (Csernicskó – Hires 2008, a hagyományos iskolai felfogás), 24, ha a dz
    két fonéma kapcsolata (Forró 2018). A hosszú mássalhangzó mindkét forrás szerint nem külön fonéma (két azonos
    rövid fonéma); ha mégis annak számítjuk, a szám 60 fölé megy (PHOIBLE: 64–65). Az ly a köznyelvben a /j/
    jele. A lecke ezért „38–39”-et ír, és a 2. lépés megjegyzése kimondja a vitát. A brief „38–40 körüli” száma
    és „kb. 25 mássalhangzója” ehhez közel áll; a Kiefer-féle Strukturális magyar nyelvtan 2. kötetét (1994) nem
    láttuk – a Csernicskó – Hires-jegyzet hivatkozik rá.
  - A brief létraszámlálói (morféma: „sok ezer”, szó: „százezres nagyságrend”) forrás nélküliek; a lecke számot
    nem ír, csak a jellegüket: „hosszú lista”, „lista + szóalkotás”, „∞ – szabály”. A szótár címszóállományának
    számát (ÉKsz²) nem találtuk meg megbízható forrásban.
  - A 4. lépés hangsor-számlálója (39^n) minden lehetséges fonémasort megszámol; a legtöbb kiejthetetlen vagy
    nem szó – a felirat ezt kimondja. A 39 a tartomány felső értéke.
  - Morféma: a lecke az iskolai szóelemzést követi (tő, képző, jel, rag; az -ak személyrag a „rag” csoportban).
    A *rajzol* -ol képzője, a -t múlt idő jele. A kötőhangzót a példák kerülik.
  - Kettős tagolás: André Martinet fogalma (1949-es tanulmány, Éléments de linguistique générale, 1960);
    Charles Hockett hasonló fogalma a „duality of patterning”. A kerettanterv fogalmai között nem szerepel; a
    lecke egy mondatban vezeti be.
  - Rekurzió: a birtokos láncot (Dóri bátyja barátja kutyájának a labdája) a nyelvtan megengedi, a hosszú lánc
    stilárisan nehézkes. A „végtelen” elvi állítás: a nyelvtan nem szab felső határt, a gyakorlatban az
    emlékezet igen. A mellérendelés (és … és …) szintén korlátlan, de az ismétlés, nem beágyazás.
  - Szórend: a latin mondatok saját példák (Marcus Iuliam invitat stb.: invitare ’meghív’, tárgyeset -am, -um);
    a latin szórend sem jelentés nélküli (a hangsúlyt és a témát is jelölheti), a lecke csak azt állítja, hogy a
    „ki kit” kérdést a végződés dönti el. A magyar fókusz-példák (Júliát Márk hívja meg) a magyar 7–8/01
    egyszerűsítését követik: az ige előtti hangsúlyos rész a fókusz, az igekötő ilyenkor az ige mögé kerül.
    A „Márk meghívja Júliát” semleges szórendként jelölve. Lektor nézze át (latin, fókusz).
  - Fonémaszámok más nyelvekben: PHOIBLE 2.0, nyers adatból saját számolás (tónus nélkül). A leltárak
    különböző elvek szerint készültek (pl. a hosszú hang külön fonéma-e), ezért a lecke tartományt ír.
    A japán „egy r-féle hang” a PHOIBLE leltárai szerint (nincs külön /l/); az angol θ a PHOIBLE angol
    leltáraiban megvan, a magyarokban nincs. A „nehezebb meghallani” állítás a csecsemőkísérletre
    (Werker – Tees 1984) épül; felnőttekre a lecke nem állít számot.
  - A 8. lépés szabályai egyszerűsítések (bélyeg: „egyszerűsítve”): a hangrendi illeszkedésnek vannak
    kivételei, a névelő–főnév sorrend a magyarra érvényes, az egyeztetésnek is vannak kivételei (pl. számnév
    után: két fiú rajzolt). A szöveg-példa „rossz” változata nem nyelvtani hiba, hanem zavaros utalás.
  - A „megy – meggy” pár: Csernicskó – Hires 2008 listájából (a hosszú mássalhangzó megkülönböztető szerepe).
-->
