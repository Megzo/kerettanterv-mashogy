# Honnan tudja a hivatal, hogy tényleg te írtad alá? – lenyomat, elektronikus aláírás, tanúsítvány
tantárgy: Digitális kultúra · évfolyam: 9–10. · témakör: 2. Információs társadalom, e-Világ

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-9-10/06-e-alairas.md

  Az 1. és a 4. lépésben a panel első bekezdése a kérdés; a második elmosódva látszik, és csak a tipp után
  válik olvashatóvá.
  Anna, a Városi Hivatal, a Hitelesítő Szolgáltató, az Ismeretlen Kiadó, a kérelem és az ugyintezes-hivatal.example
  webcím KITALÁLT. A lecke valódi hivatalt, ügyfélkaput, alkalmazást vagy szolgáltatót nem nevez meg.
  A lenyomatot a lecke a kérelem szövegéből valóban kiszámolja (SHA-256, UTF-8 bájtokon). Ha a kérelem
  sorait átírod, minden lenyomat, játékszám és pecsét újraszámolódik; az önellenőrzés (piros sáv) szól,
  ha a kulcspár már nem működik, vagy ha egy változat véletlenül ugyanazt a játékszámot adná.
  Hangnem (szerződés 19., 28., 30.): tájékoztat, nem ijesztget; nincs „hacker”-alak; a hamisítást
  egy szürke „Más” kör jelzi, nem egy szereplő.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: kipróbálom
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp! Nézzük meg!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- kitalált bélyeg: kitalált példa
- egyszerűsítve bélyeg: egyszerűsítve
- játékszámok bélyeg: játékszámok
- anna monogram: A
- anna név: Anna
- más monogram: ?
- más név: valaki más
- hivatal név: Városi Hivatal
- kérelem cím: Kérelem – utazási támogatás
- kérelem címzett: Címzett: Városi Hivatal
- kérelem kérelmező: Kérelmező: Anna
- kérelem összeg: Kérem, utaljanak 12 000 Ft-ot.
- kérelem indok: Indok: diákverseny, utazás
- kérelem kelt: Kelt: 2026. december 16.
- változat vessző: Kérem utaljanak 12 000 Ft-ot.
- változat összeg: Kérem, utaljanak 120 000 Ft-ot.
- aláírás helye felirat: aláírás:
- kép aláírás felirat: beszkennelt kézi aláírás
- elektronikus aláírás felirat: elektronikus aláírás
- pecsét felirat: pecsét
- titkos kulcs felirat: titkos kulcs
- nyilvános kulcs felirat: nyilvános kulcs
- egyezik felirat: egyezik
- nem egyezik felirat: nem egyezik

## 1. Kép vagy pecsét?
**E-ügyintézés:** hivatalos ügyet a neten intézel. Anna támogatást kér a Városi Hivataltól, és alá kell írnia a kérelmét. ==Melyiket könnyebb meghamisítani: a beszkennelt kézi aláírást vagy az elektronikusat? Tippelj!==

A kép lemásolható. Az **elektronikus aláírás** egy szám, amelyet a dokumentum ==tartalmából== számolnak.

### Feliratok
- tipp kérdés: Melyiket könnyebb meghamisítani?
- kép tipp: a beszkennelt képet
- elektronikus tipp: az elektronikusat
- egyforma tipp: egyformán könnyű
- másolható felirat: lemásolható kép
- tartalomból felirat: a szövegből számolt szám

## 2. A kép-aláírás bárhová átvihető
A beszkennelt aláírás csak egy kép. Kivágható, és egy másik dokumentum alá is bemásolható – a hivatal ott is pontosan ugyanazt látja. ==A kép semmit sem árul el arról, mi áll fölötte.== Ezért kell olyan aláírás, amely a szövegből készül, és a szöveggel együtt változik.

### Feliratok
- kép cím: Egy kép bármi alá odakerülhet
- kivágom felirat: 1. kivágom
- bemásolom felirat: 2. bemásolom
- másik dokumentum felirat: egy másik kérelem
- ugyanaz felirat: ugyanaz a kép – más szöveg fölött
- nem függ felirat: A kép nem függ attól, mi áll fölötte.
- újra gomb: Még egyszer

## 3. Lenyomat: a szöveg ujjlenyomata
A **lenyomat** (angolul: hash) a teljes szövegből számolt, rögzített hosszúságú szám. A **SHA-256** nevű eljárás eredménye mindig {lenyomat hossza}, azaz 64 hexadecimális jegy – egy betűből és egy könyvből is. ==Ugyanaz a szöveg mindig ugyanazt a lenyomatot adja==, de a lenyomatból a szöveg nem számolható vissza. Válts bemenetet!

### Feliratok
- lenyomat cím: A lenyomatgép
- bemenet felirat: bemenet
- bájt felirat: # bájt (UTF-8)
- száz felirat: … és még #-szer egymás után
- gép felirat: SHA-256
- kimenet felirat: lenyomat: # bit = # hexadecimális jegy
- bemenet betű: A
- betű gomb: Egy betű
- kérelem gomb: A kérelem
- száz gomb: A kérelem százszor
- újraszámol gomb: Újraszámolom
- ugyanaz lenyomat felirat: ugyanaz a lenyomat!
- tény 1: mindig 64 jegy, bármilyen hosszú a szöveg
- tény 2: ugyanaz a szöveg → ugyanaz a lenyomat
- tény 3: a lenyomatból a szöveg nem számolható vissza

### Adatok
- lenyomat hossza: 256 bit
<!-- forrás: NIST FIPS 180-4, Secure Hash Standard, 2015. augusztus, 6.2 (SHA-256: „256-bit message digest”), https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.180-4.pdf, lekérdezve: 2026-12-16 -->
- ismétlések száma: 100
<!-- forrás: kitalált példa (a bemutatott szöveg hossza) -->

## 4. Egy vessző – és minden más
Anna kérelméből egyetlen vesszőt törlünk. ==A lenyomat 256 bitjéből hány változik meg? Tippelj!==

Nagyjából a fele – és hogy melyik, az kiszámíthatatlan. Ezért nem lehet a szöveget „kicsit” átírni úgy, hogy a lenyomat ugyanaz maradjon. ==Kattints a kiemelt sorra==, és próbáld ki a többi változatot is!

### Feliratok
- tipp kérdés 4: Egy vessző törlése után hány bit változik?
- kevés tipp: 1–2 bit
- fele tipp: nagyjából a fele
- mind tipp: mind a 256
- eredeti lenyomat felirat: az eredeti kérelem lenyomata
- most lenyomat felirat: a most látható kérelem lenyomata
- eltérő bit felirat: # / 256 bit eltér
- eltérő jegy felirat: # / 64 jegy eltér
- bitrács felirat: a 256 bit: piros = megváltozott
- kattints felirat: Kattints a kiemelt sorra!
- változat gomb: Következő változat

## 5. Kulcspár: pecsét és ellenőrzés
Anna **kulcspárt** kap: a **titkos kulcs** csak nála van, a **nyilvános kulcsot** bárki megkaphatja. Aláíráskor a titkos kulccsal lepecsételi a lenyomatot, ellenőrzéskor a hivatal a nyilvános kulccsal nyitja ki. ==Anna nyilvános kulcsa csak az Anna titkos kulcsával tett pecsétet nyitja.== Itt kis játékszámokkal számolunk; a valódi kulcs legalább {valódi kulcsméret} hosszú.

### Feliratok
- kulcspár cím: Aláírás = a lenyomat lepecsételése
- csak nála felirat: csak Annánál
- bárki felirat: bárki megkaphatja
- más kulcsa felirat: valaki más titkos kulcsa
- lenyomat szám felirat: a lenyomatból: #
- titkos lépés felirat: titkos kulccsal: #-szor szoroz
- nyilvános lépés felirat: nyilvános kulccsal: #-szor szoroz
- számlap felirat: körbe a #-as számlapon
- kinyitva felirat: kinyitva: #
- saját lenyomat felirat: a hivatal maga számolja: #
- anna pecsétje felirat: Anna pecsétje
- nem anna pecsétje felirat: nem Anna pecsétje
- anna kulcsa gomb: Anna kulcsával pecsétel
- más kulcsa gomb: Más kulcsával pecsétel
- valódi kulcs felirat: valódi kulcs: legalább # bit

### Adatok
<!-- forrás (az alábbiakra): kitalált játékszámok – a 61 · 53 = 3233 számlapú tankönyvi példa; Pythonnal ellenőrizve: 17 · 2753 = 46 801 = 15 · 3120 + 1, és a számlap minden h számára (h^2753)^17 a 3233-as számlapon = h -->
- számlap mérete: 3233
- nyilvános kulcs: 17
- titkos kulcs: 2753
- más titkos kulcsa: 1999
<!-- forrás: kitalált játékszám (nem a pár része; a lecke önellenőrzése szerint a kérelem játékszámán más eredményt ad) -->
- valódi kulcsméret: 2048 bit
<!-- forrás: NIST SP 800-57 Part 1 Rev. 5 (2020. május), 2. táblázat: RSA k = 2048 bit ↔ 112 bites biztonsági erősség, https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-57pt1r5.pdf, lekérdezve: 2026-12-16 -->

## 6. Tévhit: „Az aláírás titkosít”
*Tévhit:* „Az aláírt dokumentumot senki sem olvashatja el.” Nem így van: a szöveg végig olvasható, az aláírás nem titkosít. Most valaki átírja az összeget. ==Ellenőrizd!== A hivatal kinyitja a pecsétet, és maga is kiszámolja a lenyomatot. Ha a kettő nem egyezik, a dokumentum megváltozott.

### Feliratok
- tévhit 6: Tévhit: „Az aláírás titkosít.”
- olvasható felirat: a szöveg végig olvasható
- elküldve felirat: elküldve
- pecsétből felirat: a pecsétből (nyilvános kulccsal): #
- szövegből felirat: a kapott szövegből (SHA-256): #
- eredeti bélyeg: eredeti
- módosítva bélyeg: módosítva!
- vár felirat: Nyomd meg: Ellenőrzés
- átír gomb: Átírom az összeget
- visszaír gomb: Visszaírom
- ellenőrzés gomb: Ellenőrzés

## 7. Tényleg Annáé a nyilvános kulcs?
Bárki gyárthat kulcspárt, és ráírhatja: „Anna”. Ezért kell a **tanúsítvány**: egy **hitelesítésszolgáltató** ellenőrzi, ki ő, és az aláírásával igazolja, hogy a nyilvános kulcs Annáé. A szolgáltató kulcsát a hivatal egy megbízható listáról ismeri. ==Tanúsítvány nélkül a kulcs gazdája ismeretlen.==

### Feliratok
- tanúsítvány cím: Kié ez a nyilvános kulcs?
- érkező kulcsok felirat: a hivatalhoz érkező kulcsok
- kulcs a: Annáé, tanúsítvánnyal
- kulcs b: „Annáé” – tanúsítvány nélkül
- kulcs c: „Annáé” – ismeretlen kiállítótól
- tanúsítvány fejléc: Tanúsítvány
- tan név: név: Anna
- tan kulcs: nyilvános kulcs: # · #
- tan kiállító: kiállító: Hitelesítő Szolgáltató
- tan kiállító ismeretlen: kiállító: Ismeretlen Kiadó
- tan érvényes: érvényes: 2028. december 31-ig
- nincs tanúsítvány felirat: nincs tanúsítvány
- lista cím: megbízható lista
- lista elem: Hitelesítő Szolgáltató
- elfogadva felirat: elfogadva: a kulcs Annáé
- nincs gazda felirat: elutasítva: a kulcs gazdája ismeretlen
- nincs listán felirat: elutasítva: a kiállító nincs a listán
- kulcs a gomb: Annáé, tanúsítvánnyal
- kulcs b gomb: Tanúsítvány nélkül
- kulcs c gomb: Ismeretlen kiállító

## 8. A digitális személyazonosságod
A **digitális személyazonosságod** – amivel online igazolod, hogy te vagy te – egy titkos kulcson áll: kártyán (például az **e-személyi igazolvány** chipjén) vagy telefonon, **PIN-kóddal** védve. ==Aki mindkettőt megszerzi, a nevedben írhat alá.== Elveszett? Kérd a visszavonást. PIN-t ne adj meg üzenetben; ha gyanús, **szólj egy felnőttnek, akiben megbízol.**

### Feliratok
- identitás cím: Két dolog kell az aláíráshoz
- birtok felirat: amid van: kártya vagy telefon
- tudás felirat: amit tudsz: PIN-kód
- kérdés 8: Aláírhat-e más a nevedben?
- válasz nem: nem
- válasz igen: IGEN
- ok semmi: a kártya és a PIN is nálad van
- ok pin hiányzik: a PIN-t nem ismeri
- ok kártya hiányzik: a kártya nincs nála
- ok mindkettő: kártya és PIN is nála van
- ok visszavonva: a tanúsítvány visszavonva
- tanács kártya: kérd a tanúsítvány visszavonását
- tanács pin: változtasd meg a PIN-kódot
- tanács mindkettő: azonnal kérd a visszavonást!
- tanács visszavonva: új aláírását a hivatal elutasítja
- elveszett gomb: Elveszett a kártya
- megkerült gomb: Megkerült a kártya
- pin gomb: Kitudódott a PIN
- pin vissza gomb: Új PIN-t állítok be
- visszavonás gomb: Visszavonatom
- üzenet cím: Ügyintézés – sürgős!
- üzenet szöveg: Adja meg PIN-kódját az alábbi oldalon:
- üzenet webcím: ugyintezes-hivatal.example
- gyanús felirat: PIN-t ne adj meg üzenetben, linken
- szólj felirat: Szólj egy felnőttnek, akiben megbízol.

## 9. Összefoglalva
Az elektronikus aláírás három dolgot bizonyít: ==ki írta alá, hogy azóta nem változott, és hogy a kulcs tényleg az övé.== Lenyomat, pecsét, tanúsítvány – mindhárom kell. Az **információhitelesség** ezen múlik: nem egy kép, hanem a számítás dönt.

> megjegyzés: Titkosítás, kulcscsere, lakat: dk 7–8/05; jelszó és kétlépcsős azonosítás: dk 5–6/06.

### Feliratok
- összefoglaló cím: Az elektronikus aláírás három bizonyítéka
- lánc dokumentum: dokumentum
- lánc lenyomat: lenyomat
- lánc pecsét: pecsét – titkos kulccsal
- lánc ellenőrzés: ellenőrzés – nyilvános kulccsal
- kártya 1 cím: Ki írta alá?
- kártya 1 szöveg: csak a titkos kulcs gazdája tud ilyen pecsétet tenni
- kártya 2 cím: Nem változott?
- kártya 2 szöveg: a pecsétből és a szövegből ugyanaz a lenyomat jön ki
- kártya 3 cím: Tényleg az övé?
- kártya 3 szöveg: a tanúsítvány igazolja, kié a nyilvános kulcs

<!--
  Tanári megjegyzések és források:
  - KITALÁLT: Anna, a kérelem és minden sora, a Városi Hivatal, a Hitelesítő Szolgáltató, az Ismeretlen Kiadó, a
    tanúsítvány adatai, a gyanús üzenet és az ugyintezes-hivatal.example webcím (RFC 2606 szerinti példacím). A
    kézi aláírás rajzolt vonal, nem valódi aláírás. Valódi hivatal, ügyfélkapu, alkalmazás, szolgáltató neve,
    logója, felülete nem szerepel; a pecsét és a tanúsítvány semleges rajz („egyszerűsítve” bélyeg).
  - Lenyomat (3–4. lépés): a lecke a kérelem sorait sortöréssel összefűzi, UTF-8 bájtokká alakítja, és a FIPS
    180-4 szerinti SHA-256-tal számol (saját JavaScript-kód). A gyártáskor a lecke kódját Python hashlib-bel
    vetettük össze (az „abc”, az üres szöveg, egy több blokkos szöveg, egy ékezetes szöveg, a kérelem három
    változata és a kérelem százszor): mind egyezett. A 4. lépés eltérő bitjeinek számát a lecke maga számolja;
    a „nagyjából a fele” jó hash-eljárás tulajdonsága (lavinahatás); a két változatnál 129, illetve 122 bit tér el a 256-ból.
  - Kulcspár (5. lépés): a pecsételés és a kinyitás a dk 7–8/05 „körbe a számlapon” képét folytatja. A lecke
    játékszámai: 3233-as számlap (61 · 53), nyilvános kulcs 17, titkos kulcs 2753 – a tankönyvi kis RSA-példa.
    „Titkos kulccsal 2753-szor szoroz” = a szám 2753. hatványának a 3233-mal vett maradéka (moduláris
    hatványozás). A játékszám („a lenyomatból: #”) a lenyomat első 8 hexadecimális jegye mint szám, a 3233-as
    számlapra léptetve – a valóságban a teljes lenyomatot (szabványos kiegészítéssel) pecsételik, és ma
    gyakori egy másik, elliptikus görbés aláírási eljárás is, amely kisebb kulccsal ugyanilyen erős. Az
    egyszerűsítés: a lecke a „pecsét kinyitását” szemléltetésként mutatja; nem minden aláírási eljárás
    működik így („egyszerűsítve” bélyeg). A titkosítás a dk 7–8/05-ben: ott a cél, hogy más ne olvassa; itt,
    hogy bárki ellenőrizhesse, és csak egy ember készíthesse.
  - Kulcsméret: a NIST SP 800-57 Part 1 Rev. 5 szerint a 2048 bites RSA-kulcs 112 bites biztonsági erősségű
    (lásd az Adatok forrását). A magyar állami hitelesítésszolgáltató szabályzata szerint a saját gyökér- és
    kiadó-hitelesítő központja 4096 bites RSA-kulcsot és SHA-256-ot használt (NISZ Zrt., Bizalmi Szolgáltatási
    Szabályzat a személyazonosító igazolványokhoz kibocsátott minősített tanúsítványokhoz, BSZ-ESZIG v3.0,
    hatályos 2026. 06. 14-től, (21.) és (27.) pont, https://hiteles.gov.hu/letoltes/703/BSZ-ESZIG_v3.0_app_.pdf,
    lekérdezve: 2026-12-16).
  - Az e-személyi igazolvány és az aláírás (csak tanári háttér, a panel nem állítja): a terv szerint „az
    e-személyi chipje ilyen kulcsot hordozhat” – ez MA NEM ÁLL. A 2023. évi CIII. törvény (a digitális államról
    …) 119. § (8) bekezdése: „2024. szeptember 1-jétől az Nytv. szerinti állandó személyazonosító igazolvány
    tároló elemén az elektronikus aláírás létrehozásához szükséges adat nem helyezhető el.” (njt.jog.gov.hu,
    hatályos állapot: 2026. 10. 01., lekérdezve: 2026-12-16). Az állami szolgáltató ennek megfelelően új
    aláírási tanúsítványt nem bocsát ki, a 2024. szeptember 1. előtt kiadott, még érvényes tanúsítványokhoz csak
    visszavonási és állapotinformációt ad (BSZ-ESZIG v3.0, (2.), (22.) és (42.) pont, lásd fent). Az e-személyi
    chipje továbbra is szolgál elektronikus azonosításra (a Dáptv. 43. § (3) „elektronikus személyazonosító
    funkció”-t említ), ezt PIN-kód védi (az aktiváláskor beállított 6 jegyű kód – a Digitális Állampolgárság
    regisztrációs útmutatója, https://app.dap.gov.hu/assets/regisztracio-eszemelyi-igazolvannyal.pdf,
    keresési összefoglaló alapján, 2026-12-16, *részben*). Ezért a 8. lépés a kártyát a digitális
    személyazonosság hordozójaként említi, az aláírást általánosan (kártya vagy telefon). Hogy ma milyen
    eszközzel, milyen szolgáltatónál írhat alá elektronikusan egy magyar állampolgár, az változik – a tanár a
    hivatalos e-ügyintézési oldalakon nézze meg frissen.
  - Joghatás (csak tanári háttér; jogi tanácsot a lecke nem ad): az eIDAS-rendelet (910/2014/EU, módosítva:
    2024/1183/EU) háromféle elektronikus aláírást különböztet meg: (egyszerű) elektronikus, fokozott biztonságú
    és minősített; a 25. cikk (2) szerint a minősített elektronikus aláírás joghatása a saját kezű aláírással
    egyenértékű, az (1) szerint pedig egy elektronikus aláírás joghatását nem lehet csak azért megtagadni, mert
    elektronikus, vagy mert nem minősített. *(részben: az eur-lex.europa.eu szövegét gyártáskor gépileg nem
    tudtuk megnyitni; több másodlagos forrás egybehangzó idézete alapján, 2026-12-16 – a lektor ellenőrizze a
    hatályos szöveget.)* A lecke „elektronikus aláírás” szava a kulcspáros (fokozott vagy minősített) aláírást
    jelenti; a jog „egyszerű elektronikus aláírásnak” egy beírt nevet is tekinthet – ezt a lecke nem tárgyalja.
  - Tanúsítvány (7. lépés): a valódi tanúsítvány szabványos szerkezetű adat (név, nyilvános kulcs, kiállító,
    érvényesség, sorozatszám, a kiállító aláírása). A „megbízható lista” MODELL: a valóságban a hitelesítés-
    szolgáltatók gyökértanúsítványai a programokban és az EU-tagállamok bizalmi listáin szerepelnek. Minősített
    tanúsítvány kiadása előtt a szolgáltatónak ellenőriznie kell a kérelmező személyazonosságát.
  - Visszavonás (8. lépés): a hitelesítésszolgáltató a visszavont tanúsítványokat nyilvános listán (CRL) és
    valós idejű lekérdezéssel (OCSP) teszi ellenőrizhetővé (BSZ-ESZIG v3.0, (18.) pont). A lecke modellje: a
    visszavonás után tett aláírást a hivatal elutasítja; a visszavonás előtt tett aláírások megítélése az
    időbélyegtől függ – ezt a lecke nem bontja ki.
  - Biztonsági tanács: a PIN-kód a titkos kulcs használatát védi; aki a kártyát (telefont) és a PIN-t is
    megszerzi, a tulajdonos nevében írhat alá. A lecke tanácsai általános elvek (PIN-t ne adj ki üzenetben,
    linken; elvesztéskor visszavonás). Segélyvonal: a lecke nem bántalmazásról vagy zsarolásról szól, ezért
    (szerződés 30.) csak a „Szólj egy felnőttnek, akiben megbízol.” mondat szerepel.
  - Kapcsolódás: titkosítás, kulcscsere és a böngésző lakatja – dk 7–8/05 (a lakat mögött is tanúsítvány áll: a
    webszerveré); jelszó, kétlépcsős azonosítás – dk 5–6/06; alkalmazásengedély és kártevő – 07; a HTTPS-lakat
    jelentése – 14. A kriptográfia matematikája (miért nehéz visszafelé számolni) nem a 9–10. évfolyam anyaga.
-->

<!-- Szakmai ellenőrzés: adatbiztonsági szakember; jogász, dátum: –, ajánlás verziója: –
     (még nincs lektorálva: a lenyomat és a „pecsét kinyitása nyilvános kulccsal” egyszerűsítése; a játékszámos
     kulcspár és a „körbe a számlapon” szóhasználat; a „nagyjából a fele” állítás; a tanúsítvány és a megbízható
     lista modellje; a 8. lépés mondata az e-személyi igazolványról és a PIN-ről, a visszavonás modellje; a
     tanári megjegyzés eIDAS- és Dáptv.-hivatkozásai és a 2024. szeptember 1-jei változás) -->
