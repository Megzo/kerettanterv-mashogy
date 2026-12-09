# Honnan tudja a telefon, mi lesz a következő szavad? – szójóslás, nyelvi modell, helyesírás-ellenőrzés
tantárgy: Digitális kultúra · évfolyam: 7–8. · témakör: 8. Az információs társadalom, e-Világ

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-7-8/15-szojoslas.md

  A „Tippelj!” lépésben (1.) a panel első bekezdése a kérdés; a többi elmosódva látszik, és csak a tipp után
  válik olvashatóvá.
  A mintaszöveg (minta 1 … minta 17) a lecke MODELLJE: minden számot, javaslatot és valószínűséget a lecke ebből
  számol. Ha egy mondatot átírsz, a táblázat, a javaslatok és a gép mondatai is megváltoznak. A lecke
  ellenőrzi (L.checks, a QA futtatja), hogy a példák továbbra is működnek: az „a” után a „dolgozat” a
  leggyakoribb; a „dolgozat után a” kört ad; a „tévhit mondat” minden szópárja előfordul, de maga a mondat nem;
  a „hétfő” után a „fárasztó” a leggyakoribb; az „is” után „kérek”, az „a” után „kerek” áll.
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
- kitalált bélyeg: kitalált mondatok
- mintaszöveg cím: Mintaszöveg
- minta 1: Holnap lesz a dolgozat.
- minta 2: A dolgozat után focizunk az udvaron.
- minta 3: Holnap elmarad a rajzóra.
- minta 4: Délben a menzán rakott krumpli lesz.
- minta 5: Ma a menzán palacsinta lesz.
- minta 6: Én is kérek palacsintát.
- minta 7: A kerek asztalnál ebédelünk.
- minta 8: A hétfő fárasztó nap.
- minta 9: Szerintem a hétfő mindig hosszú.
- minta 10: Kedden úszunk az uszodában.
- minta 11: Pénteken lesz a dolgozat.
- minta 12: Szerdán focizunk az udvaron.
- minta 13: A dolgozat után pihenünk.
- minta 14: Holnap lesz a kirándulás.
- minta 15: Az óra után a menzán ebédelünk.
- minta 16: Nekem a hétfő fárasztó.
- minta 17: A dolgozat után a tornaterembe megyünk.
- mondatvég jel: .
- sor kérdés: Mi jön „#” után?
- sor összeg felirat: „#” után összesen # szópár
- hányszor felirat: hányszor?
- javaslat felirat: javaslat

## 1. Honnan tudja?
Elkezded gépelni: *Holnap lesz a…* – és a telefon már ajánlja: *dolgozat*. ==Honnan tudja, mi jön? Tippelj!==

A javaslat **szövegekből** jön: abból, mi szokott következni. A valódi billentyűzetek ezt sokféleképpen számolják. Mi egy egyszerű **modellt** építünk, amelyben minden szám látszik.

### Feliratok
- tipp kérdés 1: Honnan tudja a telefon, hogy „dolgozat” jön?
- naptár tipp: ismeri a naptáradat
- számolás tipp: megszámolta, mi szokott jönni
- véletlen tipp: véletlenül találta el
- gépelt szöveg: Holnap lesz a
- várt javaslat: dolgozat
- mintában felirat: A mintaszövegben az „#” után:
- nem olvas felirat: nem a gondolataidat olvassa

## 2. Számoljuk meg a szópárokat!
Íme egy kis **mintaszöveg**: kitalált iskolai mondatok. A gép végigmegy rajta, és megszámol minden **szópárt**: melyik szó után melyik jött. A mondatvégi pont is számít. ==Ez a táblázat maga a modell== – semmi más nincs benne.

### Feliratok
- szópár cím: Szópár-táblázat (részlet)
- számlálás felirat: # mondat · # szópár megszámolva
- most felirat: most: „#” → „#”
- még sor felirat: + még # sor a táblázatban
- újra gomb: Számold újra!
- végére gomb: Ugorj a végére!

## 3. A legnagyobb szám nyer
**Jóslás:** a gép megkeresi az utolsó szó sorát, és a három legnagyobb számút ajánlja. A **valószínűség**: hányszor jött az a szó, osztva a sor összes szópárjával. ==Koppints a javaslatokra, és írj mondatot!== Figyeld, hogyan változik a sor.

### Feliratok
- kezdőszó: Holnap
- koppints felirat: Koppints egy javaslatra!
- vége felirat: A mondat véget ért.
- kezdd újra gomb: Kezdd újra
- töröl gomb: Töröld az utolsó szót
- valószínűség cím: valószínűség

## 4. Írás gépi módra
Ha a gép mindig a legvalószínűbb szót választja, a mondat folyékony, de ==körbe-körbe jár==. A véletlen-csúszkával a számok arányában **sorsol**: a szöveg változatosabb, de zavarosabb.

> megjegyzés: Szópárokból összerakott angol szöveget már 1948-ban bemutatott Claude Shannon, az információelmélet egyik megalapozója.

### Feliratok
- gépi írás cím: A gép mondatot ír – szóról szóra
- véletlen csúszka: Véletlen
- véletlen 0: semmi – mindig a legnagyobb
- véletlen 1: kevés
- véletlen 2: a számok arányában
- véletlen 3: sok
- új mondat gomb: Új mondat
- körbe felirat: körbe-körbe jár!
- ugyanaz felirat: véletlen nélkül mindig ugyanaz a mondat
- esély felirat: a szó esélye a sorában

## 5. Ami jól hangzik, az igaz?
A gép egy mondata: folyékony, magabiztos – de ==ilyen mondat nincs a szövegben==. Két mondat darabjaiból áll össze: minden szópárja előfordult, az egész soha. A szöveg szerint holnap dolgozat lesz. ==A valószínű folytatás nem ellenőrzött tény.== Keresd meg a szövegben!

### Feliratok
- tévhit kérdés 5: Ami folyékonyan hangzik, az igaz?
- tévhit válasz 5: Nem: a valószínű nem biztosan igaz.
- tévhit mondat: Holnap elmarad a dolgozat.
- gép mondata felirat: A gép mondata:
- keres gomb: Keresd a szövegben!
- darab felirat: a szám = a mondat sorszáma
- nincs találat felirat: Ilyen mondat nincs a szövegben.
- szöveg szerint felirat: A szöveg szerint:

## 6. Azt ismétli, ami gyakori
A gép azt ismétli, ami a szövegeiben gyakori. A mintában a *hétfő* után többször jön *fárasztó*, ezért mindig ezt ajánlja. ==Más szöveg – más gép.== Adj a szöveghez vidám hétfős mondatokat! Ha a billentyűzet a te gépelésedből is tanul, a te gyakori szavaidat kezdi ajánlani.

### Feliratok
- hétfő szó: hétfő
- vidám mondat: A hétfő vidám nap.
- vidám csúszka: Vidám hétfős mondatok
- hozzáadva felirat: + # új mondat a szöveghez
- gép ajánlja felirat: A gép javaslata:
- döntetlen felirat: döntetlen – az elsőnek látott marad

## 7. A javítás is számol
A **helyesírás-ellenőrzés** is használhat ilyen számokat. Ékezet nélkül gépelve a *kerek* lehet *kérek* is. Mindkettő létező szó, ezért a szótáras ellenőrző nem húzza alá. A szópár-számláló a szomszéd szóból választ. ==A javaslat nem ítélet: olvasd át, te döntesz.==

> megjegyzés: A szótáras ellenőrző: dk 5–6/11.

### Feliratok
- javítás cím: Ékezet nélkül gépelted: „kerek”
- gépelt szó: kerek
- előzmény 1: Én is
- előzmény 2: A
- előzmény 1 gomb: Én is …
- előzmény 2 gomb: A … asztalnál
- jelöltek felirat: ugyanez ékezettel is lehet:
- szótár cím: Szótáras ellenőrző
- létező szó felirat: létező szó
- nem húzza alá felirat: egyiket sem húzza alá
- számláló cím: Szópár-számláló
- szomszéd felirat: a szomszéd szó dönt: „#”
- javítja felirat: javaslat: „#”
- döntés felirat: A javaslat nem ítélet: te döntesz.

## 8. A nagy nyelvi modellek
A **nagy nyelvi modellek** is a valószínű folytatást választják, de nem kis táblázatból: sokkal nagyobb szövegből, a hosszabb előzményt is figyelembe véve tanult valószínűségekkel. Ettől sokkal jobbak, de ==ugyanúgy tévedhetnek==. Ha használod: jelöld, ellenőrizd forrásból, ne adj meg személyes adatot.

### Feliratok
- előzmény cím: Mennyit néz vissza a gép?
- előzmény szöveg: Ma a
- egy szó gomb: 1 szó előzmény
- két szó gomb: 2 szó előzmény
- egy szó felirat: 1 szót néz: „#”
- két szó felirat: 2 szót néz: „#”
- másolás felirat: csak # példa – ez már szinte másolás
- nagy modell cím: Nagy nyelvi modell
- nagy 1: sokkal több szöveg
- nagy 2: sokkal hosszabb előzmény
- nagy 3: szóelemek, nem egész szavak
- nagy 4: tanult számok, nem táblázat
- tévedhet felirat: … de ugyanúgy tévedhet.
- etika cím: Ha gépi szöveget használsz:
- etika 1: Jelöld, hogy gép írta.
- etika 2: Ellenőrizd forrásból!
- etika 3: Ne adj meg személyes adatot.
- szólj felirat: Ha kellemetlen, szólj egy felnőttnek, akiben megbízol.

## 9. Összefoglalás: szöveg, számolás, te
A szójóslás: ==szöveg → számolás → valószínű folytatás.== A gép nem érti a mondatot: azt számolja, mi szokott következni. Ami folyékony, nem biztosan igaz, és a gép azt ismétli, ami a szövegeiben gyakori. ==Az utolsó lépés a tiéd: ellenőrizd!==

### Feliratok
- összefoglaló cím: Honnan jön a javaslat?
- lánc 1: szöveg
- lánc 1 alcím: sok mondat
- lánc 2: számolás
- lánc 2 alcím: szópárok
- lánc 3: javaslat
- lánc 3 alcím: a legnagyobb szám
- lánc 4: ellenőrzés
- lánc 4 alcím: te, forrásból
- tanulság 1: A valószínű nem biztosan igaz.
- tanulság 2: Azt ismétli, ami gyakori.
- tanulság 3: Jelöld és ellenőrizd!

<!--
  Tanári megjegyzések és források:
  - MODELL: a lecke egy kétszavas (szópár-, más néven bigram-) számlálót mutat egy 17 mondatos, saját írású,
    kitalált iskolai mintaszövegen (nem idézet, nem valódi személy). A „gép” a legnagyobb számú folytatást
    javasolja; a valószínűség = a pár száma / a sor összes párja (pl. az „a” után 15 pár, ebből 5 „dolgozat”:
    5/15 ≈ 33 %). A mondatvégi pont is „szó”, így a gép mondata véget érhet. Döntetlennél a mintaszövegben előbb
    látott pár nyer. A 4. lépés sorsolása seedelt: a „véletlen” szintek a számok hatványát veszik
    (súly = darab^(1/T), T = 0,5 / 1 / 2,5; 0-nál mindig a legnagyobb). Minden számot és valószínűséget a lecke a
    mintaszövegből számol; ugyanezt egy független Python-számolás is ellenőrizte (2026-12-08).
  - Mit hagy el a modell (a panel is kimondja a 8. lépésben): a valódi billentyűzetek és a nagy nyelvi modellek
    nem kis táblázatot használnak, hanem sokkal nagyobb szövegből tanult valószínűségeket, hosszabb előzménnyel, és
    szavak helyett gyakran szóelemekkel (tokenekkel) dolgoznak. Hogy egy adott telefon billentyűzete pontosan hogyan
    jósol, gyártónként eltér, és nem mindig nyilvános – ezért a lecke nem állítja, hogy „a telefon így működik”.
    A tanítószövegek méretére a lecke szándékosan nem ír számot (nincs ellenőrzött, összevethető forrás).
  - 4. lépés, történeti tény: C. E. Shannon: A Mathematical Theory of Communication. The Bell System Technical
    Journal 27 (1948), 379–423, 623–656. A 3. fejezet közelítéssorozatának 6. pontja a „Second-order word
    approximation”: olyan angol szöveg, amelyben „the word transition probabilities are correct but no further
    structure is included” (a cikk javított utánnyomása alapján, megnézve 2026-12-08). Shannon a mintát nem
    táblázatból, hanem egyszerűbb, egyenértékű módszerrel állította elő (a cikk szerint). Az „információelmélet
    egyik megalapozója” általános, közismert minősítés.
  - 5. lépés: a „Holnap elmarad a dolgozat.” mondat minden szópárja szerepel a mintában (holnap → elmarad és
    elmarad → a: 3. mondat; a → dolgozat: 1., 2., 11., 13., 17.; dolgozat → pont: 1., 11.), de maga a mondat nem –
    és ellentmond az 1. mondatnak. Ez a „hallucináció” egyszerű modellje: a gép nem ellenőriz, csak folytat.
  - 7. lépés (helyesírás): kerek (melléknév) és kérek (a kér ige egyes szám 1. személye) – mindkettő helyes,
    létező szó, ezért a szótáras (szavanként kereső) ellenőrző egyiket sem jelzi hibának (dk 5–6/11, 3–4. lépés).
    A lecke „javítója” MODELL: a jelöltek a szókincs azon szavai, amelyek ékezet nélkül ugyanígy írandók; közülük a
    szomszéd szóval gyakoribb párt javasolja. A valódi javítók ennél több jelet használnak (billentyűszomszédság,
    gyakori elírások, hosszabb előzmény). Szabályra (AkH.) a lecke nem hivatkozik. Az elválasztást a dk 5–6/11
    tanítja; itt nem ismételjük.
  - 6. lépés (torzítás): a „hétfő” után 2 „fárasztó” és 1 „mindig” áll; 2 vidám mondatnál döntetlen (az elsőnek
    látott „fárasztó” marad), 3-tól a „vidám” nyer. A példa szándékosan ártalmatlan. Beszélgetésindító: ha egy
    gép sok szövegből tanul, a szövegekben gyakori előítéleteket is ismételheti – ezért fontos, milyen szövegből
    tanul. A „ha a billentyűzet a te gépelésedből is tanul” mondat feltételes: billentyűzetenként és beállításonként
    eltér; az órán használt eszköz beállításaiban érdemes közösen megnézni, mit tárol (a lecke nem ad menüutat).
  - 8. lépés: az „1 szó / 2 szó előzmény” a mintaszövegből számolva: „a” után a „dolgozat” a leggyakoribb, a
    „ma a” után csak a „menzán” állt (1 példa) – a hosszabb előzmény pontosabb, de kis szövegnél már szinte
    másolás. Ezért kell a nagy modelleknek sokkal több szöveg. A „szóelem” = token (szódarab).
  - Etika (kerettanterv 8. és 4. témakör): gépi szöveget az iskolai munkában jelölni kell, mint bármely más
    forrást (a hivatkozás szabályai: dk 5–6/11, 7. lépés); a gépi szöveg állításait forrásból ellenőrizzük (az
    álhírek ellenőrzése: dk 5–6/16); személyes adatot (név, cím, telefonszám, fotó, jelszó) ne írjunk bele.
  - Nyelvi elv (terv 5.4): a gépre nem mondunk emberi igét („tud”, „gondol”, „hazudik”) – számol, választ, sorsol.
  - Kapcsolódás: dk 7–8/05 (betűgyakoriság a feltörésnél), dk 7–8/17 (a gyakori minták rövidebb kódot kapnak), dk
    7–8/14 (ajánló – másik téma), dk 5–6/11 (szótáras helyesírás-ellenőrző, elválasztás), dk 5–6/16 (álhír, ellenőrzés).
-->

<!-- Szakmai ellenőrzés: informatikus (nyelvtechnológia), dátum: –, ajánlás verziója: – (még nincs lektorálva: a 8.
     lépés mondata a nagy nyelvi modellekről; az 1. lépés „a valódi billentyűzetek sokféleképpen számolják”
     megfogalmazása; a 7. lépés javító-modellje; a „hallucináció” egyszerűsítése az 5. lépésben) -->
