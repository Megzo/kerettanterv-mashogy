# Miért nehéz eltalálni a kis gombot? – célméret, Fitts-törvény, ergonómia, alkalmazásspecifikáció
tantárgy: Digitális kultúra · évfolyam: 11. · témakör: 3. Mobiltechnológiai ismeretek

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-11/07-erintesi-cel.md

  A # jel a feliratokban: a lecke ide írja a számot (a mérésből, a modellből vagy az adatokból).
  Az Adatok az animációt is vezérlik: ha a WCAG-határt, a kitalált mintamérés a és b értékét, a gombméreteket vagy a
  specifikáció határait átírod, a rajz, a minősítés és az 1. lépés helyes válasza ehhez igazodik.
  Az 1. lépés „Tippelj!” lépés: a panel első bekezdése a kérdés, a többi csak a tipp után olvasható.
  A mérés (2. lépés) a diák kattintásainak idejét az eseményekből veszi; nem tárolódik, a 2. lépésbe visszalépve törlődik.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: lefuttatom
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp! Nézzük meg!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- modell bélyeg: modell
- kitalált bélyeg: kitalált
- lassítva bélyeg: lassítva
- egyszerűsítve bélyeg: egyszerűsítve
- fordítás bélyeg: saját fordítás, rövidítve
- tengely idő: idő (ms)
- tengely bit: nehézség (bit)
- tengely nehézség: nehézség: log₂(D/W + 1) (bit)
- képlet felirat: idő ≈ a + b · log₂(D/W + 1)
- spec 1: Cél: szavak gyakorlása kártyákkal
- spec 2: Funkció: kártya, „tudom”, „még nem”, menü
- spec 3: Felület: gomb ≥ # × #, gyakori mozdulat ≤ # bit, ≤ # gomb

### Adatok
- WCAG célméret: 24 CSS-képpont <!-- forrás: W3C, Web Content Accessibility Guidelines (WCAG) 2.2, 2.5.8 Target Size (Minimum), AA szint – „The size of the target for pointer inputs is at least 24 by 24 CSS pixels, except when: …”; Understanding SC 2.5.8, https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html (az oldal frissítve: 2026. november 16.), lekérdezve: 2026-12-16 -->
- WCAG fokozott célméret: 44 CSS-képpont <!-- forrás: W3C, WCAG 2.2, 2.5.5 Target Size (Enhanced), AAA szint – az Understanding SC 2.5.8 oldal szerint „the larger 44 by 44 CSS pixel measure”, https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html, lekérdezve: 2026-12-16 -->
- minta a: 150 ms <!-- forrás: kitalált példa (a lecke mintamérésének tengelymetszete; nem mért adat) -->
- minta b: 170 ms/bit <!-- forrás: kitalált példa (a mintamérés meredeksége; valódi vizsgálatokban egérre ennek többszörösei is előfordulnak – MacKenzie 1992 két vizsgálatot idéz 96 és 392 ms/bit meredekséggel) -->
- minta szórás: 60 ms <!-- forrás: kitalált példa (a mintamérés véletlen ingadozása) -->
- minta mag: 7 <!-- forrás: a lecke választása (a célpálya és a kitalált minták véletlenmagja) -->

## 1. Kicsi és közeli vagy nagy és távoli?
Két gomb: egy kicsi, közeli és egy nagy, háromszor messzebbi, de háromszor akkora. Melyiket éred el gyorsabban az egérrel?

A modell szerint ==a távolság és a méret aránya== számít, nem külön-külön: a két gombhoz ugyanannyi idő kell. A modell még nem mérés – a következő lépésben mérj magadon!

### Feliratok
- tipp kérdés 1: Melyik gombot éred el gyorsabban?
- tipp 1 kicsi: a kicsit, közelit
- tipp 1 nagy: a nagyot, távolit
- tipp 1 egyforma: nagyjából egyformán
- kicsi sáv: kicsi, közeli gomb
- nagy sáv: nagy, távoli gomb
- távolság felirat: távolság: # px
- méret felirat: méret: # px
- arány felirat: távolság / méret = # / # = #
- nehézség felirat: nehézség: # bit
- modellidő felirat: idő (modell): # ms

### Adatok
<!-- forrás (az alábbiakra): kitalált példa – a lecke választása; a két gomb távolság/méret aránya szándékosan azonos -->
- kis gomb mérete: 40 px
- kis gomb távolsága: 180 px
- nagy gomb mérete: 120 px
- nagy gomb távolsága: 540 px

## 2. Mérj magadon!
Kattints a kékeszöld kezdőkörre, aztán sorban a megjelenő célokra: tíz cél, más-más távolságban és méretben. A gép minden kattintás pillanatát ezredmásodpercre rögzíti, ==az idő a te kezed adata==. A mérés nem tárolódik, nincs rangsor. **Mobileszközön** – telefonon, táblagépen – ujjal mérnél, itt egérrel mérünk.

> megjegyzés: Kivetítőn mérjen egy önkéntes; utána bárki megismételheti a saját gépén.

### Feliratok
- cím 2: Mérj! Tíz cél egymás után
- kezdés felirat: Kattints ide a kezdéshez!
- kész felirat: Kész! Az eredményed a 4. lépésben.
- számláló felirat: cél: # / #
- mellé felirat: melléérintés: #
- napló cím: Mérési napló
- napló sorszám: #
- napló nehézség: nehézség
- napló idő: idő
- napló bit: # bit
- napló ms: # ms
- nem tárolódik felirat: A mérés nem tárolódik.
- új mérés gomb: Új mérés

## 3. A nehézség egy szám
A **Fitts-törvény** (Paul Fitts, {Fitts cikke}) szerint a célba érés ideje a nehézségtől függ: `log_2(D/W + 1)`, ahol D a távolság, W a cél mérete. ==Kétszer akkora távolság és kétszer akkora cél: ugyanaz a nehézség.==

### Feliratok
- cím 3: A nehézség: a távolság és a méret aránya
- D felirat: D = # px
- W felirat: W = # px
- arány 3 felirat: D/W = #
- bit 3 felirat: nehézség: # bit
- képlet cím: Fitts-törvény (Shannon-féle alak)
- jel D: D: a távolság a cél közepéig
- jel W: W: a cél mérete a mozgás irányában
- jel ab: a, b: személytől és eszköztől függő állandók
- Shannon felirat: Ezt az alakot javasolta MacKenzie (1992): a „+ 1” miatt a nehézség soha nem negatív.
- görbe megjegyzés: Nagy aránynál a kétszeres arány csak kb. +1 bit: a nehézség lassan nő.
- távolság csúszka: távolság (D, px)
- méret csúszka: a cél mérete (W, px)
- kétszeres gomb: Mindkettő kétszeres
- fele gomb: Mindkettő fele

### Adatok
- Fitts cikke: 1954 <!-- forrás: Fitts, P. M.: The information capacity of the human motor system in controlling the amplitude of movement. Journal of Experimental Psychology 47(6), 1954, 381–391, PMID 13174710 (https://pubmed.ncbi.nlm.nih.gov/13174710), lekérdezve: 2026-12-16 -->

## 4. A te egyenesed
Minden kattintásod egy pont: vízszintesen a nehézség, függőlegesen az idő. A gép a pontokra a **legkisebb négyzetek módszerével** egyenest illeszt; ==a pontok az egyenes köré szóródnak==. Az a és a b a te kezed és egered adata – másnak, más eszközön más. Ha még nem mértél, kitalált mintát látsz.

### Feliratok
- cím 4: Minden kattintás egy pont
- saját mérés felirat: A te mérésed
- minta felirat: Kitalált mintamérés
- képlet 4 felirat: idő ≈ a + b · ID
- a felirat: a ≈ # ms
- b felirat: b ≈ # ms/bit
- pontok felirat: pontok száma: #
- ab jelentés: a: indulás, reakció; b: ennyivel nő az idő bitenként.
- saját megjegyzés: Mérd meg újra: a pontok kicsit máshová kerülnek, az egyenes is mozdul.
- nincs mérés felirat: Még nincs saját méréshez elég pontod: mérj a 2. lépésben!

## 5. Tévhit: „a kis gomb csak csúnyább”
Ugyanaz a mozdulat egy kicsi és egy nagy gombra. Ugyanolyan gyorsan bökve a kis gomb mellé ==sokkal több érintés megy==; ugyanolyan pontosan bökve lassabb leszel. A kis gomb tehát hibát vagy időt kér. Ez **ergonómia**: az eszközt igazítjuk az emberhez. A modell csak a koppintások szórását számolja.

### Feliratok
- cím 5: A kis gomb: hiba vagy idő
- kis gomb felirat: kicsi gomb: # CSS-képpont
- nagy gomb felirat: nagy gomb: # CSS-képpont
- mellé 5 felirat: mellé: # / #
- idő 5 felirat: idő (modell): # ms
- mód gyors cím: Ugyanolyan gyorsan
- mód gyors szöveg: A koppintások ugyanúgy szóródnak. A nagy gombnál ez alig okoz gondot, a kicsinél sok érintés megy mellé.
- mód pontos cím: Ugyanolyan pontosan
- mód pontos szöveg: A kis gombhoz szűkebb szórás kell. Ehhez lassabban kell mozdulni: a modell a Fitts-törvénnyel számolja az időt.
- szórás felirat: A modellben a koppintás helye normális eloszlású, a gomb közepe körül.
- jel találat: talált
- jel mellé: mellé ment
- nagyító felirat: A körök: ugyanaz a gomb 2,4-szeres nagyításban.
- pontos gomb: Ugyanolyan pontosan
- gyors gomb: Ugyanolyan gyorsan

### Adatok
- kis koppintási cél: 28 CSS-képpont <!-- forrás: kitalált példa (a lecke választása) -->
- nagy koppintási cél: 56 CSS-képpont <!-- forrás: kitalált példa (a lecke választása) -->
- koppintási távolság: 200 CSS-képpont <!-- forrás: kitalált példa (a lecke választása) -->
- koppintások száma: 40 <!-- forrás: a lecke választása (ennyi modell-koppintás látszik) -->
- tévesztés a pontos tempónál: 4 % <!-- forrás: MacKenzie, I. S.: Fitts' law as a research and design tool in human-computer interaction. Human–Computer Interaction 7, 1992, 91–139, doi:10.1207/s15327051hci0701_3, https://www.yorku.ca/mack/hci1992.html – a Fitts-modell feltevése: „96% of the hits falling within the target and 4% of the hits missing the target”; lekérdezve: 2026-12-16. A lecke ezt a nagy gombra (kétdimenziós modellben) alkalmazza – modell. -->

## 6. Ujjal más
Az ujj nem pont. Az ujjbegy eltakarja a kis célt, és az érintés helyének saját szórása van, ==ami lassú mozgásnál sem tűnik el==. Húzd a tempót lassúra: egérrel a kis cél is biztos, ujjal nem. Ezért kell érintőképernyőn nagyobb cél. A modell számai kitaláltak, a jelenséget kutatások írják le.

### Feliratok
- cím 6: Egér és ujj: a lassúság nem segít mindenen
- egér felirat: egérrel
- ujj felirat: ujjal
- cél 6 felirat: # CSS-képpont
- mellé 6 felirat: mellé: # / #
- ujjbegy felirat: ujjbegy (vázlatos)
- szórás 6 felirat: a koppintás szórása: egérrel # CSS-képpont, ujjal #
- nagyítás felirat: Háromszoros nagyítás. Ugyanaz a 30 koppintás mindegyik célnál.
- tempó csúszka: tempó (0: lassú, 100: gyors)

### Adatok
- ujj saját szórása: 4 CSS-képpont <!-- forrás: kitalált példa (modellérték). A jelenség – az ujjal érintés saját, a sebességtől független pontatlansága – forrása: Bi, X. – Li, Y. – Zhai, S.: FFitts law: modeling finger touch with Fitts' law. CHI 2013, 1363–1372, https://research.google/pubs/ffitts-law-modeling-finger-touch-with-fitts-law/ (csak a kivonat és másodlagos összefoglaló látva), lekérdezve: 2026-12-16 -->

## 7. A követelmény: legalább 24 × 24
A WCAG 2.2 **akadálymentességi irányelv** szerint egy cél legalább {WCAG célméret} széles és magas, vagy kisebb, de elég térközzel. A **CSS-képpont** a weblapok szabványos hosszegysége, nem a kijelző pontja. ==Nagyobb gombból kevesebb fér el.==

> megjegyzés: Szigorúbb (AAA) szint: {WCAG fokozott célméret}. Lásd még: dk 9–10/12.

### Feliratok
- cím 7: Akadálymentes célméret
- eszköztár felirat: eszköztár – kitalált alkalmazás
- wcag cím: WCAG 2.2 · 2.5.8 · AA szint
- wcag szöveg: Az egérrel, ujjal vagy tollal elérhető cél mérete legalább # × # CSS-képpont, kivéve, ha:
- kivétel 1: kisebb, de a körülötte rajzolt 24-es kör nem ér másik célba;
- kivétel 2: ugyanez a funkció egy megfelelő méretű céllal is elérhető;
- kivétel 3: a cél egy mondatban álló hivatkozás;
- kivétel 4: a méretét a böngésző adja, és a szerző nem módosította;
- kivétel 5: ez a megjelenés lényeges, vagy jogszabály írja elő.
- gombméret 7 felirat: gombméret: # CSS-képpont
- térköz 7 felirat: térköz: # CSS-képpont
- sorban 7 felirat: egy sorban: # gomb, a képernyőn: #
- megfelel felirat: minden gomb megfelel
- nem felel meg felirat: # gomb nem felel meg
- kör jelmagyarázat: Szaggatott kör: # CSS-képpont átmérő a kisebb gombok körül (térköz-kivétel).
- gombméret csúszka: gombméret (CSS-képpont)
- térköz csúszka: térköz (CSS-képpont)

### Adatok
- telefon szélessége: 360 CSS-képpont <!-- forrás: kitalált példa (a rajzolt telefon képernyőjének szélessége; a valódi készülékeké eltér) -->

## 8. Minősíts és specifikálj!
Egy kitalált szókártyás **oktatást segítő program**: kapcsold be a javításokat! Az **alkalmazásspecifikáció** leírja, mire való az **alkalmazás**, mik a funkciói, és milyen a kezelőfelülete – ==mérhető feltételekkel==.

> megjegyzés: Párban minősítsetek egy tanulást segítő alkalmazást ezekkel a szempontokkal!

### Feliratok
- cím 8: Egy kitalált szókártya-alkalmazás
- kártya szó: fotoszintézis
- kártya kérdés: Mit jelent?
- tudom felirat: tudom
- még nem felirat: még nem
- javítások cím: Javítások
- javítás 1: ritka funkciók egy menübe
- javítás 2: nagy válaszgombok a kártya alatt
- javítás 3: visszajelzés érintéskor
- javítás 1 gomb: 1. menü
- javítás 2 gomb: 2. nagy gombok
- javítás 3 gomb: 3. visszajelzés
- minősítés cím: Minősítés
- szempont 1: legkisebb gomb: # CSS-képpont (WCAG 2.5.8)
- szempont 2: kártya → „tudom”: # bit (legfeljebb #)
- szempont 3: gombok egy képernyőn: # (legfeljebb #)
- szempont 4 van: van visszajelzés érintéskor
- szempont 4 nincs: nincs visszajelzés érintéskor
- idő 8 felirat: # kártya, csak a mozdulat: # mp
- spec cím: Alkalmazásspecifikáció (részlet)

### Adatok
<!-- forrás (az alábbiakra): kitalált példa – a lecke saját specifikációja, nem szabvány; a 24-es célméret a WCAG-ból jön (lásd fent) -->
- gyakori mozdulat határa: 2 bit
- gombok határa: 6
- kártyák száma: 100

## 9. Összefoglalva
A célba érés ideje a távolság és a méret arányától függ: ez a Fitts-törvény. A kis gomb hibát vagy időt kér, ujjal még többet. Az akadálymentességi irányelv legalább {WCAG célméret} széles és magas célt kér. A jó alkalmazásspecifikáció ==mérhető feltételt== ad a kezelőfelületre.

### Feliratok
- cím 9: A kis gomb ára
- összegzés 1 cím: A nehézség: arány
- összegzés 1 szöveg: Kétszer messzebb, kétszer nagyobb: ugyanaz az idő. Az a és a b személyenként más.
- összegzés 2 cím: Hiba vagy idő
- összegzés 2 mellé: mellé: # / #
- összegzés 2 szöveg: Ugyanolyan gyors mozdulattal a fele akkora gomb mellé sokkal több érintés megy. Ujjal még több.
- összegzés 3 cím: Mérhető specifikáció
- összegzés 3 wcag: WCAG: legalább # × #
- összegzés 3 szöveg: A specifikáció számokkal mondja meg, milyen legyen a kezelőfelület – így ellenőrizhető.
- összegzés 3 előtte: előtte
- összegzés 3 utána: utána

<!-- Tanári megjegyzések és források:
  Források (megnézve 2026-12-16):
  – Fitts, P. M.: The information capacity of the human motor system in controlling the amplitude of movement.
    Journal of Experimental Psychology 47(6), 1954, 381–391 (PMID 13174710, PubMed-rekord; a cikk eredeti alakja
    ID = log₂(2A/W)).
  – MacKenzie, I. S.: Fitts' law as a research and design tool in human-computer interaction. Human–Computer
    Interaction 7, 1992, 91–139, doi:10.1207/s15327051hci0701_3; a szerző oldalán (yorku.ca/mack/hci1992.html) olvasva:
    a Shannon-féle alak MT = a + b log₂(A/W + 1) (10. egyenlet), előnye, hogy a nehézség nem lehet negatív, és kicsit
    jobban illeszkedik; az effektív szélesség W_e = 4,133 · SD, a 4 %-os tévesztés feltevése. A cikk két egeres vizsgálatot
    idéz nagyon eltérő meredekséggel (96 és 392 ms/bit) – ezért nem írunk „tipikus” b-t: a és b személytől, eszköztől,
    mérési módtól függ.
  – W3C: WCAG 2.2, Understanding SC 2.5.8 Target Size (Minimum), https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html
    (frissítve 2026. november 16.). A sikerkritérium szövege és a kivételek a vásznon saját fordításban, rövidítve; a
    térköz-kivétel pontosan: a 24 CSS-képpont átmérőjű, a cél befoglaló dobozára középre tett kör nem metszhet másik
    célt és másik kis cél körét. A lecke 7. lépése ezt a szabályt számolja (téglalap alakú gombokra). A W3C indoklása
    szerint a 24-es érték kompromisszum: a (főleg érintőképernyős) kutatások nagyobb célt javasoltak.
  – Bi, X. – Li, Y. – Zhai, S.: FFitts law: modeling finger touch with Fitts' law. CHI 2013, 1363–1372 (csak a kivonat és
    másodlagos összefoglaló látva): az ujjal érintés helyének saját („abszolút”) szórása van, amely független a
    sebesség–pontosság cserétől; a kis célnál ezért a sima Fitts-törvény rosszul jósol. A 6. lépés modellje ezt a
    két-szórásos szerkezetet követi (σ² = σ_sebesség² + σ_ujj²), kitalált értékekkel.
  – Parhi, P. – Karlson, A. K. – Bederson, B. B.: Target size study for one-handed thumb use on small touchscreen devices.
    MobileHCI 2006, 203–210 (csak a kivonat látva): egykezes hüvelykujjas használatra 9,2 mm (egyes érintés) és 9,6 mm
    (sorozat) célméretet találtak elegendőnek. Ez a szám csak itt, tanári háttérként szerepel.
  – A platformok (telefon-operációs rendszerek) tervezési irányelveinek célmérete (dp, pt) szándékosan nincs a leckében
    (ellenőrizendő; terméknév a vásznon nem szerepelhet).
  – A „képernyő széle végtelen mély cél” állítás (egérrel a mutató a képernyő szélén megáll) csak másodlagos forrásban
    volt elérhető (Walker – Smelcer, CHI 1990 – teljes szöveg nem látva), ezért kimaradt.

  Kitalált és modell:
  – A mintamérés (a = 150 ms, b = 170 ms/bit, szórás 60 ms) kitalált; a 4. lépés ezt mutatja, ha nincs legalább 5 saját
    pont. A saját mérés célonkénti ideje a célok közti mozgás + a következő cél megjelenésére adott reakció
    (diszkrét célok) – ezért az a nagyobb lehet, mint a folyamatos oda-vissza kattintásnál.
  – A célpálya a vásznon (színpad-px) mér: a nehézség csak az aránytól függ, így a kivetítő vagy a laptop mérete nem
    számít. A melléérintés a naplóban számolódik, de a pontfelhő csak az időt mutatja (W_e-korrekció nincs).
  – Az 5. lépés modellje: a koppintás helye kétdimenziós normális eloszlású a gomb közepe körül; „ugyanolyan gyorsan” =
    ugyanaz a szórás (a nagy gombnál 4 % mellé), „ugyanolyan pontosan” = mindkét gombnál 4 % mellé, az idő a
    Fitts-törvényből (a kitalált a, b-vel). Fáradtság, tanulás, a mozdulat iránya nincs a modellben.
  – A 6. lépés egér/ujj modellje: a sebességfüggő szórás a tempó-csúszkával lineárisan nő (kitalált), az ujjhoz egy
    állandó saját szórás adódik. Az ujjbegy rajza vázlatos, nem méretarányos.
  – A 8. lépés kitalált alkalmazása és specifikációja (2 bites határ, legfeljebb 6 gomb, 100 kártya) a lecke saját
    választása, nem szabvány; a „W a mozgás irányában” a lecke egyszerűsítése: a téglalap kiterjedése a mozgás
    egyenesén (modell).
  – Kapcsolódó leckék: dk 9–10/12 (akadálymentesség: képernyőolvasó, kontraszt), dk 9–10/07 (alkalmazásengedélyek),
    dk 5–6/12 (olvashatóság a hátsó sorból). A lecke ezeket nem ismétli.
  – Valódi program, operációs rendszer, alkalmazásbolt neve nincs; az órán használt alkalmazások minősítése a 8. lépés
    szempontjaival, programnév nélkül.

  Beszélgetésindító: Miért gyorsabb egy gomb a képernyő sarkában egérrel, mint ujjal? Ha a 8. lépés alkalmazásában a
  menübe kerülnek a ritka funkciók, mibe kerül ez annak, aki gyakran használja őket?
-->

<!-- Szakmai ellenőrzés: ergonómus vagy ember–gép kapcsolat (HCI) kutató (ajánlott), dátum: –, ajánlás verziója: – (még nincs lektorálva: a Fitts-törvény alakja és szóhasználata, a saját mérés korlátai (diszkrét célok, reakcióidő), az 5–6. lépés szórásmodellje és az érintőképernyős állítások, a WCAG 2.5.8 saját fordítása és a térköz-kivétel számolása) -->
