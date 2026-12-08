# Hogyan beszél titokban két ember, aki még sosem találkozott? – titkosítás, kulcs, kulcscsere, lakat a böngészőben
tantárgy: Digitális kultúra · évfolyam: 7–8. · témakör: 2. Online kommunikáció

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-7-8/05-titkositas.md

  Az 1. lépés („Tippelj!”) panelének első bekezdése a kérdés; a többi elmosódva látszik, és csak a tipp után
  válik olvashatóvá.
  Anna, Bence és Kíváncsi KITALÁLT szereplők (monogramos kör, arc nélkül). Kíváncsi nem „hacker”, nem bűnöző:
  csak mindent lát, ami a hálózaton átmegy. Minden webcím .example (RFC 2606).
  A titkos üzenetet és a mintaszöveget a lecke maga alakítja át: nagybetű, ékezet nélkül (á → A, ő → O …), a
  szóköz és az írásjel marad. Ha átírod őket, a lecke újraszámolja a betűgyakoriságot; az önellenőrzés (piros sáv)
  szól, ha a feltörés már nem találná meg a kulcsot, vagy ha a mintaszöveg leggyakoribb betűje már nem az E.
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
- modell bélyeg: modell
- hasonlat bélyeg: csak hasonlat
- anna monogram: A
- anna név: Anna
- bence monogram: B
- bence név: Bence
- kíváncsi név: Kíváncsi
- hálózat felirat: hálózat
- kíváncsi lát felirat: Kíváncsi ezt látja:
- titkos üzenet: Kedd este hétkor a könyvtár előtt várlak. Hozd el a füzetemet, és ne felejtsd el a térképet sem!
- minta 1: Az erdei iskola első reggelén mindenki korán felébredt. A tanár elmesélte, hogy délelőtt a patak mentén sétálunk,
- minta 2: és megszámoljuk, hány fajta fát látunk az ösvény mellett. Ebéd után kenyeret sütöttünk a tűz körül, este pedig
- minta 3: csillagokat néztünk a réten. A legkisebbek is sokáig fent maradtak, mert senki nem akart elaludni.

## 1. Titokban, idegenként?
Anna és Bence még sosem találkozott. Minden üzenetük a hálózaton megy át, és Kíváncsi mindent lát, ami arra jár. ==Meg tudnak-e állapodni egy titkos kulcsban úgy, hogy Kíváncsi ne tudja meg? Tippelj!==

==Igen!== Ehhez két ötlet kell: a **titkosítás** és a **kulcscsere**. Ebben a leckében mindkettőt kipróbálod.

### Feliratok
- tipp kérdés 1: Meg tudnak-e állapodni egy titkos kulcsban?
- tipp kérdés 1b: Sosem találkoztak, és Kíváncsi mindent lát.
- személyesen tipp: nem, csak személyesen
- igen tipp: igen
- jelszó tipp: csak, ha jelszót küldenek
- üzenet 1a: Szia! Te is jössz a szakkörre?
- üzenet 1b: Igen! Kedden ott leszek.
- két ötlet felirat: titkosítás + kulcscsere

## 2. Titkosítás: a betűkorong
A **titkosítás** olvashatatlanná alakítja az üzenetet. A betűkorong minden betűt ugyanannyival tol el: ez a **kulcs**. Visszaalakítani csak az tudja, aki ismeri a kulcsot. ==Húzd a csúszkát!== Az egyszerűség kedvéért ékezet nélkül írunk.

> megjegyzés: A hagyomány szerint Julius Caesar hármas eltolást használt.

### Feliratok
- korong cím: Titkosítás eltolással
- eredeti felirat: eredeti
- titkosítva felirat: titkosítva
- eltolás csúszka: Eltolás (a kulcs)
- kulcs felirat: kulcs: # betű eltolás
- példa betű felirat: # → #
- ékezet felirat: az egyszerűség kedvéért ékezet nélkül

### Adatok
- kezdő eltolás: 3
<!-- forrás: kitalált példa; a hármas eltolás Suetonius leírásából (lásd a tanári megjegyzést) -->

## 3. Feltörhető kulcs nélkül?
Kíváncsi nem tudja a kulcsot. De csak 25 eltolás van, és a betűk nem egyformán gyakoriak: a magyar mintaszövegben az E a leggyakoribb. ==A titkos szöveg leggyakoribb betűje elárulja a kulcsot.== Nyomd meg: Feltöröm!

### Feliratok
- gyakoriság cím: Feltörés betűgyakorisággal
- minta oszlop felirat: magyar mintaszöveg (ékezet nélkül)
- titkos oszlop felirat: a titkos szöveg
- feltöröm gomb: Feltöröm!
- talált kulcs felirat: megvan: eltolás = #
- csúszik felirat: a minta csúszik: eltolás = #
- leggyakoribb felirat: leggyakoribb: #
- visszafejtve felirat: visszafejtve:
- tévhit kérdés 3: Ha senki nem tudja a kulcsot, biztonságos?
- tévhit válasz 3: Nem: a betűgyakoriság elárulja.

## 4. A kulcs problémája
Jó titkosításhoz közös kulcs kell. De hogyan jut el Bencéhez? ==Ha Anna elküldi, Kíváncsi is lemásolja==, és onnantól mindent elolvas. Régen ezért személyesen adták át, vagy futárral. A neten viszont olyan géppel beszélsz, amellyel sosem „találkoztál”. Próbáld ki!

### Feliratok
- kulcs probléma cím: Hogyan jut át a kulcs?
- kulcs küldése gomb: Anna elküldi a kulcsot
- kulcs csomag felirat: kulcs: #
- lemásolta felirat: Kíváncsi lemásolta!
- mindent olvas felirat: …és minden üzenetet elolvas
- régen felirat: régen: személyesen vagy futárral
- neten felirat: a neten: sosem látott gépekkel
- kérdés 4 felirat: Lehet közös kulcs találkozás nélkül?

## 5. Kulcscsere festékkel
A közös szín nyilvános. Anna és Bence hozzákeveri a saját **titkos színét**, és elküldi a keveréket. Aztán mindketten a kapott keverékbe öntik a saját titkukat: ==mindkét oldalon ugyanaz a szín lesz.== Kíváncsi csak a keverékeket látja. Válassz színeket!

### Feliratok
- festék cím: Kulcscsere festékkel
- közös szín felirat: közös szín – nyilvános
- titkos szín felirat: titkos szín
- keverék felirat: keverék
- közös titok felirat: közös titok
- egyezik felirat: ugyanaz!
- kíváncsi keverék felirat: Kíváncsi összeönti a kettőt:
- más szín felirat: más szín: kétszer annyi benne a közös
- kattints felirat: Kattints egy-egy tégelyre!
- újra gomb: Keverjük újra!
- szín sárga: sárga
- szín piros: piros
- szín kék: kék
- szín rózsaszín: rózsaszín
- szín zöld: zöld
- szín lila: lila
- szín türkiz: türkiz
- tévhit kérdés 5: A közös kulcshoz találkozni kell?
- tévhit válasz 5: Nem: a keverékek mehetnek nyíltan.

## 6. Ugyanez számokkal
A festék csak hasonlat – a valóságban számokkal megy. Nyilvános a közös szám ({nyilvános alap}) és a {számlap mérete} órás számlap. Mindenki a titkos számszor szoroz a közös számmal, körbe az órán, és elküldi, hol állt meg. Aztán a kapottal szoroz ugyanannyiszor. ==Mindketten ugyanoda jutnak.== Húzd a csúszkákat!

### Feliratok
- szám cím: Ugyanez számokkal: körbe az órán
- számlap felirat: számlap: 0-tól #-ig
- lépés felirat: lépés: × #, és körbe
- lépés felirat 2: lépés: × a kapott szám, és körbe
- anna titka csúszka: Anna titka
- bence titka csúszka: Bence titka
- titok felirat: titka: #
- elküldi felirat: elküldi: #
- kapott felirat: kapott: #
- eredmény felirat: közös titok: #
- kíváncsi szorzat felirat: összeszorozza: # · # → #
- próbálgat gomb: Kíváncsi végigpróbálja
- próba felirat: # próbából megvan: Anna titka #
- valódi felirat: a valóságban akár # jegyű számokkal:
- reménytelen felirat: ennyit végigpróbálni reménytelen
- dh felirat: az ötletet közölte: Diffie és Hellman, #

### Adatok
<!-- forrás (az alábbiakra): kitalált példa – kis számok, lásd lent -->
- nyilvános alap: 5
- számlap mérete: 23
- anna titka: 6
- bence titka: 15
<!-- forrás: kitalált példa – kis számok, a lecke számolja (Pythonnal is ellenőrizve: 5⁶ → 8, 5¹⁵ → 19, 19⁶ → 2, 8¹⁵ → 2, a 23-as számlapon) -->
- valódi számlap mérete: 2048 bit
<!-- forrás: RFC 7919 (IETF, 2016. augusztus), a legkisebb szabványos csoport: ffdhe2048; https://www.rfc-editor.org/rfc/rfc7919, lekérdezve: 2026-12-08 -->
- kulcscsere közlése: 1976. november
<!-- forrás: W. Diffie, M. E. Hellman: New Directions in Cryptography, IEEE Transactions on Information Theory 22 (6), 644–654, 1976. november, doi:10.1109/TIT.1976.1055638 (Crossref, lekérdezve: 2026-12-08) -->

## 7. Ki olvashatja az üzenetet?
A böngésző **lakatja** azt jelzi: a kapcsolat titkosított a géped és a webcím szervere között. Az úton senki nem olvassa – de ==a szerveren a tartalom olvasható.== **Végpontok közötti titkosításnál** csak a két beszélgető eszköze tudja visszaalakítani. Kapcsolgasd!

### Feliratok
- lakat cím: Ki olvashatja az üzenetet?
- nyílt gomb: titkosítás nélkül
- lakat gomb: lakat: titkosított kapcsolat
- végpont gomb: végpontok között
- szolgáltató felirat: a szolgáltató szervere
- olvassa felirat: olvassa
- zagyva felirat: csak zagyvaságot lát
- sáv nyílt felirat: olvashatja: bárki az úton
- sáv lakat felirat: olvashatja: a szolgáltató is
- sáv végpont felirat: olvashatja: csak a két végpont
- üzenet 7: Kedden négykor a kútnál!
- webcím 7: csevego.example

## 8. Mit nem véd a titkosítás?
Egy csaló oldal is kaphat lakatot: ==a lakat a kapcsolatról szól, nem az oldal becsületéről.== Nézd meg a webcímet is! Titkosított üzenetnél is látszik, ki kinek, mikor és mekkora üzenetet küldött: ez a **metaadat**. Ha valami gyanús, **szólj egy felnőttnek, akiben megbízol.**

### Feliratok
- nem véd cím: Mit nem véd a titkosítás?
- valódi webcím: konyvtar.suli.example/belepes
- csaló webcím: konyvtar-suli.belepes.example
- oldal cím felirat: Iskolai könyvtár – belépés
- titkosított felirat: titkosított kapcsolat
- megbízható kérdés felirat: megbízható?
- webcím gomb: Nézd meg a webcímet!
- könyvtár oldala felirat: a könyvtár oldala
- csaló felirat: másik oldal – mégis van lakat
- tévhit kérdés 8: A lakat azt jelenti, hogy az oldal megbízható?
- tévhit válasz 8: Nem: csak a kapcsolat titkosított.
- boríték cím: Egy titkosított üzenet
- feladó felirat: feladó: Anna
- címzett felirat: címzett: Bence
- idő felirat: idő: kedd 17:42
- méret felirat: méret: 1,2 kB
- tartalom felirat: tartalom: titkosítva
- metaadat felirat: metaadat – ez látszik
- szólj felirat: Szólj egy felnőttnek, akiben megbízol.

## 9. Összefoglalás
Titkosítás: üzenet + kulcs → olvashatatlan. A kulcscsere nyilvános hálózaton is megy: a keverékekből a közös titok nem rakható össze. A lakat titkosított kapcsolat, nem megbízható oldal. Az **online identitásod** védelme: kétlépcsős azonosítás (dk 5–6/06), frissítés, és ==ismeretlen linkre ne kattints.==

### Feliratok
- összefoglaló cím: Titokban, idegenként – így megy
- kártya 1 cím: Titkosítás
- kártya 1 szöveg: üzenet + kulcs → olvashatatlan; a kulcs nélkül vissza nem alakítható
- kártya 2 cím: Kulcscsere
- kártya 2 szöveg: nyíltan küldött keverékekből mindkét oldalon ugyanaz a titok
- kártya 3 cím: Lakat
- kártya 3 szöveg: titkosított kapcsolat – nem megbízható oldal; a metaadat látszik

<!--
  Tanári megjegyzések és források:
  - Kitalált példák: Anna, Bence, Kíváncsi; az üzenetek; a mintaszöveg (saját mondatok, nem idézet); a webcímek
    (.example, RFC 2606); a 8. lépés borítékjának adatai (idő, méret). Valódi üzenetküldő, böngésző, szolgáltató
    vagy cég a leckében nem szerepel; a felületek semleges, saját rajzok.
  - Eltolásos titkosítás (2–3. lépés): 26 betűs, ékezet nélküli ábécé – a lecke a titkos üzenetből és a
    mintaszövegből maga számolja a betűgyakoriságot (nem külső statisztika). A „feltörés” a mintaszöveg
    gyakorisági oszlopait csúsztatja a titkos szövegéhez, és azt az eltolást választja, ahol a kettő a legjobban
    fedi egymást (a két oszlopsor szorzatösszege a legnagyobb). Rövid üzenetnél ez nem mindig sikerül; a lecke
    üzenetére mind a 25 eltolásnál sikerül (önellenőrzés). Mai titkosítások nem betűket tolnak el, hanem bájtokon
    dolgoznak, és a betűgyakoriság rajtuk nem látszik.
  - Caesar: Suetonius, De vita Caesarum, Divus Julius 56,6 – a levelekben „a betűk sorrendjét úgy változtatta
    meg, hogy … az ábécé negyedik betűjét, a D-t írta az A helyett” (angol fordítás: Loeb Classical Library,
    1913, LacusCurtius, https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Suetonius/12Caesars/Julius*.html,
    lekérdezve: 2026-12-08). Ez hármas eltolás. A panel „a hagyomány szerint” keretben mondja.
  - Kulcscsere (5–6. lépés): az ötletet Whitfield Diffie és Martin Hellman közölte (New Directions in
    Cryptography, IEEE Transactions on Information Theory, 22. évf. 6. sz., 644–654. o., 1976. november;
    doi:10.1109/TIT.1976.1055638, Crossref-adat lekérdezve 2026-12-08). A festékkeverés KÉSŐBBI TANÍTÁSI HASONLAT,
    nem a cikkből való. A hasonlat határai (a leckében: „csak hasonlat” bélyeg és a 6. lépés első mondata):
    · a festéket a valóságban sem lehet könnyen szétválogatni, de nincs pontos „nehézség” – próbálgatással (sok
      tégelyből keverve) Kíváncsi közelíthetne. A számos változatban a biztonság azon múlik, hogy a ma ismert
      módszerekkel óriási számlapon a „hányszor léptek?” kérdés gyakorlatilag kiszámíthatatlan;
    · Kíváncsi a leckében CSAK NÉZ. Ha bele is nyúlhatna (kicserélné a keverékeket, és mindkét félnek „Bencét”,
      illetve „Annát” játszaná), a puszta kulcscsere nem védene: azt is ellenőrizni kell, kivel beszélünk. A
      böngészőben ezt a szerver tanúsítványa intézi – ez is a lakat része. A lecke ezt nem bontja ki.
    · A lecke színkeverése a festékek fényvisszaverésének mértani közepe – egyszerű modell, nem valódi festékfizika.
      Ugyanaz a függvény számolja mindkét oldalt, ezért a végső szín pontosan egyezik.
  - A 6. lépés számpéldája: a „számlap” 23 órás (0–22), az alap 5. „Lépni a titkos számszor” = az alapot a titkos
    kitevőre emelni, és a 23-mal való osztás maradékát venni (moduláris hatványozás). Anna: 5⁶ → 8, Bence:
    5¹⁵ → 19; Anna a 19-ből indulva hatot lép: 19⁶ → 2, Bence a 8-ból tizenötöt: 8¹⁵ → 2. Kíváncsi a 8-at és a
    19-et látja; ha összeszorozza őket, 8 · 19 → 14 jön ki, nem 2. Az 5 a 23-as számlapon minden 1–22 számra
    rálép (primitív gyök), ezért minden titok más eredményt ad – kis számlapnál épp ezért 22 próbával
    végigpróbálható (a lecke megmutatja). A lecke a csúszkák minden állásánál újraszámol (Python `pow` és a lecke
    önellenőrzése egyezik).
  - „Akár 617 jegyű”: a 2048 bites számlap (RFC 7919 legkisebb szabványos csoportja, ffdhe2048) 617 jegyű. Ma
    gyakoribb a kulcscsere egy másik, „elliptikus görbés” változata, amely kisebb (kb. 77 jegyű) számokkal
    ugyanilyen erős – ezért „akár”. A vásznon látható 617 jegyű szám a lecke által generált, kitalált szám.
  - Lakat (7–8. lépés): a lakat azt jelzi, hogy a böngésző és a webcímhez tartozó szerver közti kapcsolat
    titkosított (és a szerver tanúsítványa érvényes erre a webcímre). Nem jelenti, hogy az oldal megbízható: egy
    csaló oldal is lehet titkosított. Forrás: FBI IC3 nyilvános figyelmeztetés, I-061019-PSA, 2019. június 10.:
    „Do not trust a website just because it has a lock icon or »https« in the browser address bar.” – és: „Check
    for misspellings or wrong domains within a link.” (https://www.ic3.gov/PSA/2019/PSA190610, lekérdezve:
    2026-12-08). Néhány böngésző ma már nem lakatot, hanem más jelet mutat a címsorban – a te programodban
    másképp nézhet ki. A webcím olvasása (a 8. lépés két címe) a dk 5–6/16 „furcsa webcím” jeléhez kapcsolódik;
    a csaló címet jobbról balra kell olvasni: a „konyvtar-suli.belepes.example” a „belepes.example” oldalé.
  - Végpontok közötti titkosítás: a tartalmat csak a két beszélgető eszköze tudja visszaalakítani, a szolgáltató
    szervere csak továbbítja. A lecke nem állítja egyetlen valódi alkalmazásról sem, hogy így működik.
  - Metaadat: titkosított üzenetnél is látszhat a feladó, a címzett, az időpont és a méret – a leckében ezt
    Kíváncsi „borítékon” látja. (Böngészésnél jellemzően az is látszik, melyik oldalhoz kapcsolódsz.)
  - Kapcsolódás: a csomagok útja és a felhő a dk 5–6/05-ben, a jelszó, a próbálgatás és a kétlépcsős azonosítás a
    dk 5–6/06-ban, a gyanús webcím a dk 5–6/16-ban. A titkosítás kulcsa NEM jelszó: a kulcsot a gépek számolják ki
    és cserélik, a jelszót te jegyzed meg.
  - Biztonsági tanácsok: a lecke csak a kétlépcsős azonosítást, a frissítést, az ismeretlen link kerülését és a
    segítségkérést említi.
-->

<!-- Szakmai ellenőrzés: informatikus / adatbiztonsági szakember, dátum: –, ajánlás verziója: –
     (még nincs lektorálva: a festékkeverés-hasonlat határai és a „csak hasonlat” megfogalmazás; a 6. lépés „lépés
     az órán” leírása a moduláris hatványozásra; az „akár 617 jegyű” mondat; a 7. lépés lakat- és végpontok közötti
     állításai; a 8. lépés metaadat-listája és a csaló webcím példája; Kíváncsi csak passzív lehallgató – az aktív
     közbeékelődés kimaradt) -->
