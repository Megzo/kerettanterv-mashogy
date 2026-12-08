# Ha a tömörítő kisebbé teszi a fájlt, miért nem tömörítem újra és újra? – veszteségmentes és veszteséges tömörítés
tantárgy: Digitális kultúra · évfolyam: 7–8. · témakör: 9. A digitális eszközök használata

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-7-8/17-tomorites.md

  Az 1. és a 6. lépés „Tippelj!” lépés: a panel első bekezdése a kérdés, a többi csak a tipp után olvasható.
  A feliratokban a # jel helyére a lecke számot ír. Minden bájtszámot, futamot, hivatkozást, fájlméretet és eltérést a
  lecke a saját modelljével számol – kézzel kiírt eredmény nincs. A mondat és a csempék szövegét ékezet nélkül
  hagytuk: így egy betű = egy bájt, és a „vissza 15” valóban 15 betűt jelent (ékezetes betű az UTF-8-ban 2 bájt –
  dk 7–8/08).
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: kipróbálom
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp! Nézzük meg!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- modell bélyeg: modell
- kitalált bélyeg: saját rajz
- lassítva bélyeg: lassítva
- bájt szó: bájt
- mondat fájl: mondat.txt
- rajz fájl: házrajz, 20 × 10 pixel
- zaj fájl: véletlen bájtok
- hivatkozás felirat: vissza #, hossz #
- jön felirat: jön # bájt
- tömörített felirat 3: a tömörített fájl:

## 1. Mi lesz, ha újra tömörítem?
A **tömörítés** ugyanazt a fájlt kevesebb bájtba írja. Ez a mondatfájl nagyon kicsi lett. ==Mi lesz, ha a tömörítettet újra tömörítem? Tippelj!==

**Kicsit nagyobb.** A tömörítő nem talált benne ismétlést, ezért csak elé írta: „jön ennyi bájt”. Az 5. lépésben kiderül, miért.

### Feliratok
- tipp kérdés 1: A tömörítő # bájtból # bájtot csinált. Újra tömörítem – mi lesz?
- kisebb tipp: még kisebb
- ugyanakkora tipp: ugyanakkora
- nagyobb tipp: kicsit nagyobb
- fájl felirat 1: # – # bájt
- mondat: Az alma piros.
- tartalom felirat: tartalma: „#” × #
- tömörítő felirat: tömörítő
- első kör felirat: tömörítve: # bájt
- második kör felirat: újra tömörítve: # bájt
- régi bájtok felirat: a régi bájtok, változatlanul
- két bájt felirat: hossz két bájton: # · 256 + # = #
- eredmény felirat 1: kicsit nagyobb lett: # → # bájt

### Adatok
- ismétlések száma: 40
<!-- forrás: a lecke beállítása (kitalált fájl): „Az alma piros. ” (15 bájt) × 40 = 600 bájt; a lecke tömörítője ebből 21 bájtot
     csinál (15 betű + 1 vezérlőbájt, majd egy 5 bájtos hivatkozás: vissza 15, hossz 585), újra tömörítve 22 bájtot – Pythonnal
     ugyanazzal az algoritmussal ellenőrizve, 2026-12-08 -->

## 2. Futamhossz: hányszor ugyanaz?
A **futamhossz-kódolás** az egyforma pixelek sorát két számmal írja le: hány darab, milyen színű. „10 fehér, 4 fekete, 6 fehér”: ==20 helyett 6 szám.== Rajznál sokat nyer. Fényképnél veszít: ott szinte minden pixel más. Kattints a pixelekre!

> megjegyzés: A pixel és a szín számai: dk 5–6/13.

### Feliratok
- futam cím: Futamhossz: hányszor ugyanaz?
- fehér futam: # × fehér
- fekete futam: # × fekete
- futam darab felirat: # pixel → # szám
- rövidebb felirat: rövidebb!
- hosszabb felirat: hosszabb, mint az eredeti!
- kattints felirat: Kattints a pixelekre!
- rajz felirat: rajz: sok egyforma pixel egymás után
- fotó felirat: fénykép-részlet: szinte minden pixel más
- sor szám felirat: # szám
- összes szám felirat: összesen # szám a # pixelre
- csíkos gomb: Csíkos sor
- alaphelyzet gomb 2: Alaphelyzet

### Adatok
- pixelsor futamai: 10; 4; 6
<!-- forrás: a lecke beállítása (a terv 17-es briefje); a lecke soronként a futamokat számolja, egy futam = 2 szám (hány darab, milyen szín) -->

## 3. Szótár: hivatkozás a korábbi részre
Ha egy szövegrész már előfordult, a tömörítő nem írja le újra, csak hivatkozik rá: „vissza 15, hossz 9” – lépj vissza 15 bájtot, és másolj onnan 9-et. ==Minél több az ismétlés, annál kisebb a fájl.== Rakj össze mondatot a csempékből!

> megjegyzés: A ZIP is ilyen hivatkozásokkal tömörít.

### Feliratok
- szótár cím: Szótár: hivatkozás a korábbi részre
- csempe 1: Az alma piros.
- csempe 2: A meggy piros.
- csempe 3: A szilva lila.
- csempe 4: Az eper piros.
- méret felirat 3: # bájt → # bájt
- szabály felirat: Egy hivatkozás 5 bájt, ezért csak a legalább 6 bájtos ismétlést cseréli le.
- törlés gomb 3: Utolsó törlése
- alaphelyzet gomb 3: Alaphelyzet

### Adatok
- kezdő csempék: 1; 2; 1; 3
<!-- forrás: a lecke beállítása – a kezdő mondat a csempék sorszámából („Az alma piros. A meggy piros. Az alma piros. A szilva
     lila.”, 59 bájt → 46 bájt; az első hivatkozás „vissza 15, hossz 9”: „ piros. A”) – Pythonnal ellenőrizve, 2026-12-08 -->

## 4. Kicsomagolva: ugyanaz jön vissza?
Kicsomagoláskor a gép végrehajtja az utasításokat: kiírja a betűket, és bemásolja a hivatkozott részeket. ==Bitre ugyanaz jön vissza==: ez a **veszteségmentes** tömörítés. Így működik az **állományok és könyvtárak tömörítése** is: a mappa minden fájlja egy kisebb csomagba kerül.

### Feliratok
- vissza cím: Kicsomagolva: ugyanaz jön vissza?
- kicsomagolt felirat: kicsomagolva:
- eredeti felirat: az eredeti:
- egyezik felirat: # / # bájt egyezik
- mappa felirat: mappa: # fájl, # bájt
- csomag felirat: tömörített mappa: # bájt
- kicsomagolt mappa felirat: kicsomagolva: mind bitre ugyanaz
- tévhit kérdés 4: A tömörítés mindig kidob valamit.
- tévhit válasz 4: Veszteségmentesnél bitre ugyanaz jön vissza.
- lejátszás gomb 4: Kicsomagolás lassítva

## 5. Miért nem lesz még kisebb?
A tömörített fájlban ==már nincs ismétlés==: épp azt cserélte le a tömörítő. Újra nem talál mit összevonni, de a saját jeleit hozzáírja – a fájl nő. A véletlen bájtokban sincs ismétlés, ezért azok sem lesznek kisebbek. Nyomd meg többször!

### Feliratok
- újra cím: Tömörítsd újra – és újra!
- nincs ismétlés felirat: A tömörítettben nincs ismétlés, így nincs mit összevonni.
- valódi cím: Egy valódi tömörítővel (DEFLATE) mérve:
- valódi sor 1: mondat: # → # → # bájt
- valódi sor 2: véletlen: # → # → # bájt
- tévhit kérdés 5: Újratömörítve még kisebb lesz.
- tévhit válasz 5: Nem: a tömörített adat már nem ismétlődik.
- újra gomb: Tömörítsd újra!
- alaphelyzet gomb 5: Alaphelyzet

### Adatok
- valódi mérés mondat: 600; 30; 39 bájt
<!-- forrás: mérés a Python 3.14 standard könyvtárának zlib moduljával (DEFLATE, RFC 1951; 9-es szint), 2026-12-08:
     „Az alma piros. ” × 40 = 600 bájt → zlib.compress → 30 bájt → újra 39 → 50 → 61 bájt -->
- valódi mérés véletlen: 600; 611; 622 bájt
<!-- forrás: ugyanígy mérve, 2026-12-08: 600 véletlen bájt (os.urandom, öt próba, mind ugyanígy) → 611 → 622 → 633 bájt
     (tömörítetlen DEFLATE-blokk: +5 bájt blokkfej, +2 bájt fejléc, +4 bájt ellenőrzőösszeg = +11 bájt körönként) -->

## 6. Mindent nem lehet rövidebbre írni
Létezhet-e tömörítő, amely ==minden== fájlt rövidebbre ír? Tippelj!

**Nem.** 3 bites fájlból 8-féle van, rövidebből csak 7. A **skatulya-elv** szerint kettő ugyanoda kerülne, és kicsomagoláskor nem tudnánk, melyik volt. ==Ami egyes fájlokat kisebbre ír, másokat nagyobbra.==

### Feliratok
- tipp kérdés 6: Létezhet-e tömörítő, amely MINDEN fájlt rövidebbre ír?
- igen tipp: igen, csak elég okos kell
- nem tipp: nem létezhet
- nagy tipp: csak a nagy fájlokra
- bemenet felirat: # bites fájl: # féle
- kimenet felirat: rövidebb fájl: # féle
- üres felirat: (üres)
- összeg felirat 6: # = #
- skatulya felirat: # fájl, de csak # hely
- ütközés felirat: Kettőnek ugyanaz a rövidebb alak jutna – ezeket nem lehetne szétválasztani.
- következmény felirat: Ezért minden veszteségmentes tömörítő ír valamit nagyobbra.
- kimarad felirat: ennek nem jut rövidebb!
- bit csúszka: Fájlhossz (bit)

### Adatok
- kezdő bitszám: 3
<!-- forrás: a lecke beállítása; n bites fájlból 2ⁿ-féle van, a rövidebbekből 1 + 2 + … + 2ⁿ⁻¹ = 2ⁿ − 1 (a lecke számolja és ellenőrzi) -->

## 7. Veszteséges: a finom részlet elhagyható
A **veszteséges** tömörítés (pl. a fényképek JPEG-je) 8 × 8-as blokkokra bontja a képet, és minden blokkból ==elhagyja a finom részleteket==, amelyeket a szem alig vesz észre. Kisebb minőségnél kisebb a fájl, de kockás lesz a kép.

> megjegyzés: Egyszerűsített modell: a valódi JPEG a maradékot még tovább tömöríti.

### Feliratok
- veszteséges cím: Veszteséges: a finom részlet elhagyható
- blokkrács felirat: fehér vonal: a 8 × 8-as blokkok határa
- nagyítás felirat 7: nagyítva: 3 × 3 blokk
- blokk felirat: a kiemelt blokk 64 számából # maradt meg
- durva felirat: durva minta
- finom felirat: finom részlet
- minőség felirat: minőség: #
- eredeti méret felirat: tömörítetlenül: #
- modell méret felirat: tömörítve (a modell szerint): #
- arány felirat 7: kb. # : 1 arányban kisebb
- tévhit kérdés 7: A JPEG minőségromlása láthatatlan.
- tévhit válasz 7: Erős tömörítésnél 8 × 8-as kockák látszanak.
- minőség csúszka: Minőség

### Adatok
- kép szélessége: 160 pixel
<!-- forrás: a lecke beállítása – saját, kóddal rajzolt „fénykép” (20 × 14 blokk); 160 · 112 · 3 = 53 760 bájt tömörítetlenül -->
- kép magassága: 112 pixel
<!-- forrás: a lecke beállítása -->
- kezdő minőség: 50
<!-- forrás: a lecke beállítása; 50-es minőségnél a kvantálótábla pontosan a JPEG-szabvány (ITU-T T.81, 1992) K.1/K.2 mintatáblázata -->

## 8. Újra és újra elmentve
Ugyanazzal a minőséggel, változtatás nélkül újramentve a kép ==alig romlik==. Ha viszont mentés előtt levágsz a széléből, a blokkok elcsúsznak, és minden mentés újra veszít. A továbbküldött képet sokszor átméretezik és újramentik: így fogy a **digitalizálás minősége**. Az eredetit őrizd meg!

### Feliratok
- újramentés cím: Újra és újra elmentve
- csak mentés felirat: változtatás nélkül újramentve
- szerkesztve felirat: minden mentés előtt vágva
- eltérés felirat: eltérés az eredetitől:
- fokozat felirat: # fokozat
- mentés felirat: #. mentés
- grafikon cím: átlagos eltérés (0–255 fokozatból)
- tengely felirat: mentések száma
- alig felirat: Változtatás nélkül: az első mentés után alig változik.
- egyre rosszabb felirat: Vágva: a blokkok elcsúsznak, minden mentés újra veszít.
- mentés csúszka: Hányadik mentés?
- lejátszás gomb 8: Mentés újra és újra

### Adatok
- újramentések száma: 10
<!-- forrás: a lecke beállítása -->
- újramentés minősége: 60
<!-- forrás: a lecke beállítása (a modell minőség-skáláján) -->
- vágás mentésenként: 3 pixel
<!-- forrás: a lecke beállítása – 3 pixel nem osztható 8-cal, így minden vágás után eltolódik a blokkrács -->

## 9. Összefoglalás
A **veszteségmentes** tömörítés ismétlést keres, és ==bitre ugyanazt adja vissza==: szövegre, programra, táblázatra jó. A **veszteséges** finom részletet hagy el: fényképre, videóra, hangra. Újratömörítve csak a veszteséges lehet kisebb – újabb veszteség árán. A kisebb fájlt gyorsabban küldöd, és kevesebb helyet foglal.

> megjegyzés: A videó a képkockák változását tárolja (dk 5–6/14).

### Feliratok
- összefoglaló cím: Ugyanaz vagy hasonló jön vissza?
- gyökér felirat: tömörítés
- ág 1 cím: veszteségmentes
- ág 1 alcím: ugyanaz jön vissza
- ág 1 sor 1: ismétlést keres: futamhossz, szótár
- ág 1 sor 2: szöveg, program, táblázat
- ág 1 sor 3: pl. ZIP, PNG
- ág 2 cím: veszteséges
- ág 2 alcím: hasonló jön vissza
- ág 2 sor 1: finom részletet hagy el
- ág 2 sor 2: fénykép, videó, hang
- ág 2 sor 3: pl. JPEG, MP3
- közös sor 1: Újratömörítve nincs mit összevonni – kisebb csak újabb veszteség árán lehet.
- közös sor 2: Mindent rövidebbre írni nem lehet (skatulya-elv).
- közös sor 3: Kisebb fájl: gyorsabb küldés, kevesebb tárhely.

<!--
  Tanári megjegyzések és források:

  Modell és egyszerűsítések
  - A lecke tömörítője kitalált, szemléltető LZ77-típusú (szótáras) modell, nem egy valódi fájlformátum:
    vezérlőbájt 1–127 = ennyi betű jön; 0 = hivatkozás, utána 2 bájt „vissza” és 2 bájt „hossz” (5 bájt);
    mohó, mindig a leghosszabb egyezést választja, legalább 6 bájtos ismétlést cserél le. A valódi DEFLATE (ZIP, PNG)
    ezt Huffman-kódolással is kiegészíti, ezért jobban tömörít, de az újratömörítésnél ugyanúgy nő (5. lépés kártyája).
  - A futamhossz-kódolás (2. lépés) a tanórai szemléltetés: „hány darab, milyen szín” párok soronként.
  - A JPEG-szerű modell (7–8. lépés): RGB → YCbCr (JFIF-képletek), 8 × 8-as blokkok, kétdimenziós DCT, kvantálás
    a T.81 K.1/K.2 mintatáblázataival (a minőség-skálázás a szabad JPEG-könyvtárak elterjedt képlete), színalmintavételezés
    nélkül (4:4:4). A méret becslés: a Huffman-kódolás helyett minden nem nulla együttható ~1 bájt + értékbitek.
    Ezért a modell bájtszáma a valódinál nagyobb (lásd a mérést lent), az arány iránya és nagyságrendje helyes.
    A csúszka 90-ig megy: 90 fölött a modell becslése már a tömörítetlen méret közelébe ér, ami félrevezető volna.
  - A „fénykép” saját, kóddal rajzolt kép (ház, fa, felhők, fű, + zaj) – nem valódi fotó, jogtiszta.
  - A mondat és a csempék szövege saját, ékezet nélkül (egy betű = egy bájt).

  Ellenőrzés (2026-12-08, Python 3.14 + Pillow 13.0, a lecke böngészőből kiexportált bájtjain)
  - A lecke LZ-modelljének minden kimenete bájtra egyezik egy független Python-implementációval:
    mondat 600 → 21 → 22 → 23 → 24 → 25; házrajz 600 → 140 → 141 → 143 → 145 → 147; véletlen 600 → 605 → … → 625 bájt;
    a kicsomagolás mindhárom esetben bitre az eredetit adja.
  - Futamhossz: házrajz 96 szám, fénykép-részlet 398 szám a 200 pixelre (Pythonnal újraszámolva).
  - Skatulya-elv: n = 1…8 bitre 2ⁿ fájl és 1 + 2 + … + 2ⁿ⁻¹ = 2ⁿ − 1 rövidebb – ellenőrizve.
  - A JPEG-szerű modell bájtszámai és átlagos eltérései egy független Python-portban mind egyeznek
    (pl. minőség 10: 2835 B / 12,6; 50: 7240 B / 7,1; 90: 17 750 B / 3,5 fokozat).
  - Valódi JPEG ugyanerre a képre (Pillow, 4:4:4): minőség 10 → 1978 B, eltérés 12,6; 50 → 4481 B, 7,2; 90 → 11 232 B, 3,6.
    Alapbeállítással (4:2:0 színalmintavételezés): 1698 B / 3658 B / 8576 B. Tömörítetlenül 53 760 B.
  - Generációs veszteség valódi JPEG-gel (Pillow, 4:4:4, minőség 60, 10 mentés): változatlan újramentésnél
    6,6 → 6,6 (állandó), 3 pixeles vágás után mentve 6,7 → 7,9 → 8,9 → … → 13,4 fokozat – ugyanaz a lefutás,
    mint a modellben (6,6 → 13,4). Fényerő-állítás (±3 %, váltakozva) és kicsinyítés-nagyítás csak kissé ront
    (8,0–8,5, illetve 7,8–8,2): ezért mondja a lecke kifejezetten a vágást; a „szerkesztés” általában kevésbé látványos.
  - zlib (DEFLATE, 9-es és alapszint ugyanaz): mondat 600 → 30 → 39 → 50; véletlen 600 → 611 → 622 → 633 bájt
    (a lecke saját véletlen bájtjain is, és öt os.urandom-próbán is).

  Források (megtekintve 2026-12-08)
  - P. Deutsch: RFC 1951, DEFLATE Compressed Data Format Specification 1.3, IETF, 1996. május.
    https://www.rfc-editor.org/rfc/rfc1951
  - ZIP: a formátum leírása (APPNOTE.TXT 6.3.10), 4.4.5 – a 8-as tömörítési módszer a DEFLATE.
  - PNG: Portable Network Graphics (PNG) Specification (Third Edition), W3C Recommendation, 2025-06-24 – a 0-s
    tömörítési módszer a DEFLATE (zlib-adatfolyam). https://www.w3.org/TR/png-3/
  - JPEG: ITU-T T.81 (09/1992) = ISO/IEC 10918-1, K. melléklet: K.1 (fényesség) és K.2 (színkülönbség)
    mintakvantáló táblázat. https://www.w3.org/Graphics/JPEG/itu-t81.pdf
  - D. A. Huffman: A Method for the Construction of Minimum-Redundancy Codes. Proc. IRE 40(9), 1098–1101, 1952.
  - J. Ziv, A. Lempel: A Universal Algorithm for Sequential Data Compression. IEEE Trans. Inf. Theory 23(3),
    337–343, 1977.

  Kapcsolódó leckék: dk 5–6/13 (pixel, színkódok), dk 5–6/14 (hang és videó mérete), dk 7–8/08 (UTF-8: ékezetes
  betű 2 bájt), dk 7–8/10 (vektoros rajz: Bézier-görbe).

  Beszélgetésindító: miért nem érdemes egy JPEG-et vagy MP3-at ZIP-be tömöríteni? (Már tömörített – nincs benne
  ismétlés.) Miért nő a fájl, ha kétszer tömörítem? (A tömörítő saját jelei – fejléc, „jön ennyi bájt” – hozzáadódnak.)
-->
