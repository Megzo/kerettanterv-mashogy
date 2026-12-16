# Honnan jönnek a lyukak a sorkizárt bekezdésben? – tipográfia, sortörés, elválasztás
tantárgy: Digitális kultúra · évfolyam: 11. · témakör: 4. Szövegszerkesztés

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-11/08-sorkizaras.md

  A „bekezdés szöveg” a minta-bekezdés (saját szöveg). Minden hasáb ebből tördelődik. A „|” jel az összetett szó
  tagjainak határa (itt mindig elválaszthat, és a szótagolás nem lép át rajta); a vásznon nem látszik. A többi
  elválasztási helyet a lecke szótagolja. Ha átírod a szöveget, az önellenőrzés megmondja, igaz-e még a panel minden
  állítása (lyukasabb-e a mohó hasáb, van-e folyó…) – a szélesség vagy a szöveg igazításával lehet rajta segíteni.
  Minden szám a vásznon (sorok, szóközök, nyújtás, büntetőpont) a lecke számolása – kézzel beírt eredmény nincs.
  A „Tippelj!” lépésben (1.) a panel második bekezdése csak a tipp után válik olvashatóvá.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: lefuttatom
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp! Nézzük meg!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- modell bélyeg: modell – egyszerűsített tördelő
- bekezdés szöveg: A sorkizárt bekezdés minden sora pontosan kitölti a hasábot. A program a sor végén maradt helyet a szavak közötti szóközökre osztja szét, ezért a szóközök sokszor megnyúlnak. Ha egy sorba csak kevés szó fér, a nyújtás nagy lesz, és a lapon lyukak jelennek meg. A magyarban sok a hosszú, összetett szó, például a tördelő|program, a bekezdés|formázás vagy a hasáb|szélesség, ezért nálunk a jó sortörés különösen fontos. Az egymás alatti széles szóközök fehér csíkká állnak össze.
- normál szóköz felirat: normál szóköz
- laza szóköz felirat: nyújtott (> #×)
- nagyon laza szóköz felirat: nagyon nyújtott (> #×)
- mohó felirat: mohó (soronként)
- egész felirat: egész bekezdés
- mohó név: mohó
- egész név: egész bekezdés
- talpas név: talpas
- talpatlan név: talpatlan
- legnagyobb szóköz felirat: legnagyobb szóköz: # × normál
- elválasztás be állapot: elválasztás: be
- elválasztás ki állapot: elválasztás: ki
- elválasztás be gomb: Elválasztás be
- elválasztás ki gomb: Elválasztás ki
- nagyon laza db felirat: nagyon nyújtott sor: #
- folyó felirat: folyó: # soron át

### Adatok
- betűméret: 12 pont
- alap hasábszélesség: 78 mm
- legkeskenyebb hasáb: 60 mm
- legszélesebb hasáb: 96 mm
<!-- forrás (az alábbiakra): kitalált példa – szemléltető beállítás (a 12 pontos betű a vásznon 24 px); a lecke
     ezekkel számol, valódi kiadványhoz nem ajánlás. -->
- szóköz nyújthatósága: 100 %
<!-- forrás: modell – a lecke saját választása: egy szóköz legfeljebb a saját szélességével nyúlik „kényelmesen”
     (r = 1). Zsugorítás nincs (egyik tördelőben sem). -->
- rosszság szorzója: 100
- rosszság kitevője: 3
<!-- forrás: D. E. Knuth, tex.web (TeX 3.141592653), „badness” rész: a rosszság ≈ 100·(t/s)³, ahol t a nyújtás, s a
     nyújthatóság; a TeX 10 000-nél elvágja, a lecke modellje nem. https://mirrors.ctan.org/systems/knuth/dist/tex/tex.web,
     megnézve: 2026-12-16. -->
- sorbüntetés: 10
- elválasztás büntetése: 50
<!-- forrás: a plain TeX alapértékei (\linepenalty=10, \hyphenpenalty=50), plain.tex,
     https://mirrors.ctan.org/macros/plain/base/plain.tex, megnézve: 2026-12-16; a büntetőpont képlete
     ((sorbüntetés + rosszság)² + büntetés²) a tex.web „Compute the demerits” részéből, egyszerűsítve. -->
- nyújtott szóköz határa: 2
- nagyon nyújtott szóköz határa: 6
- folyó szóköz határa: 3
<!-- forrás: modell – a lecke saját határai: a szóköz a normál szóköz hányszorosa (2-szeres fölött okker, 6-szoros
     fölött cinóber); a „folyó” a 3-szorosnál szélesebb szóközökből áll. -->

## 1. Tippelj! Miért lyukasabb az egyik?
Két **sorkizárt** hasáb: ugyanaz a szöveg, a betű és a szélesség. A bal oldaliban mégis nagy fehér lyukak vannak. Mitől? Tippelj!

==A sortörés módja más.== A bal hasáb soronként dönt, a jobb az egész bekezdést mérlegeli. A kiemelt szavaknál kezdődik másképp a sor; a kis oszlop a szóközök nyúlását mutatja.

### Feliratok
- tipp kérdés: Ugyanaz a szöveg és a betű. Miért lyukasabb az egyik?
- betű tipp: más a betű
- sortörés tipp: más a sortörés
- véletlen tipp: véletlen
- A hasáb felirat: A hasáb
- B hasáb felirat: B hasáb

## 2. Sorkizárás: a szóköz rugalmas
A **bekezdésformázás** a bekezdés egészére hat: igazítás, behúzás, térköz. **Sorkizárásnál** a sor mindkét széle egyenes. A program a sor végén maradt helyet ==a szóközök között osztja szét==: a szóköz rugalmas. Minél jobban nyúlik, annál sötétebb a sávja. Válts igazítást!

> megjegyzés: A szóközzel igazított cím csúszását az 5–6. évfolyam 10. leckéje mutatja.

### Feliratok
- igazítás felirat: igazítás: #
- balra név: balra zárt
- sorkizárt név: sorkizárt
- maradék felirat: maradék hely: # mm
- szétosztva felirat: # szóközre: + # mm / szóköz
- balra gomb: Balra zárt
- sorkizárt gomb: Sorkizárt

## 3. Mohó tördelés: soronként
A legegyszerűbb tördelő **mohó**: minden sorba annyi szót tesz, amennyi elfér, és ==soha nem néz vissza==. Ha a következő szó nem fér el, új sort kezd, a maradékot pedig szétosztja a szóközök között. Építsd fel a bekezdést soronként! A lista mutatja, mennyivel nyúltak a szóközök.

### Feliratok
- nem fér el felirat: nem fér el → új sor
- nyújtás lista cím: a szóközök nyúlása soronként
- sor nyújtás felirat: #. sor · # szóköz · + # %
- egy szó felirat: #. sor · egy szó, nem nyúlhat
- utolsó sor felirat: #. sor · utolsó: balra zárt
- következő sor gomb: Következő sor
- végig gomb: Végig
- elölről gomb: Elölről

## 4. A folyó
Ha egymás alatti sorokban a széles szóközök egymás alá kerülnek, ==fehér csíkká állnak össze==. Ezt **folyónak** hívják: a szem könnyen lefelé fut rajta a sor helyett. Hunyorítsd a szemed – vagy kapcsold át a szöveget szürke foltra, és nézd meg, hol szakad meg a folt!

### Feliratok
- folyó magyarázat 1: szóköz > # × normál, egymás alatt
- folyó magyarázat 2: → lefelé futó fehér csík
- szürke gomb: Szürke folt
- szöveg gomb: Vissza a szöveghez

## 5. Egész bekezdés: a legkisebb összegű út
Minden szóvég egy **töréspont**, minden lehetséges sor egy ív két töréspont között. Az ív súlya a sor rosszsága: mennyire kell nyújtani. ==A tördelő a teljes bekezdésre a legkisebb összegű utat keresi== – néha egy korábbi sorba kevesebbet tesz, hogy a későbbiek ne essenek szét. Kattints egy ívre!

### Feliratok
- képlet r felirat: r = maradék hely ÷ a szóközök nyújthatósága
- képlet rosszság felirat: rosszság = # · r^#
- képlet büntetés felirat: büntetőpont = (# + rosszság)²
- töréspont felirat: • töréspont (szó vége)
- összeg egész felirat: összesen: # büntetőpont
- összeg mohó felirat: összesen: # büntetőpont
- kiválasztott sor felirat: #. sor
- rosszság érték felirat: r = # · rosszság: #
- utolsó sor rosszság felirat: utolsó sor: nem nyúlik, rosszság 0
- büntetés érték felirat: büntetőpont: #
- mohó legrosszabb gomb: A mohó legrosszabb sora
- egész legrosszabb gomb: Az egész bekezdés legrosszabb sora

## 6. Tévhit: „a betű okozza”
Sokan a betűt hibáztatják. Próbáld ki: ugyanaz a szöveg és a hasáb, ==csak a tördelő cserél==. A **karakterformázás** (betűtípus, méret) a szavak szélességét változtatja: betűcserénél a lyukak csak máshová kerülnek. A tördelő cseréje viszont a legnagyobb lyukakat tünteti el.

### Feliratok
- tévhit kérdés: A lyukakat a betű okozza?
- tévhit válasz: Nem: a sortörés módja
- tördelő állapot: tördelő: #
- betű állapot: betű: #
- nincs folyó felirat: nincs folyó
- mohó gomb: Mohó tördelő
- egész gomb: Egész bekezdés
- talpas gomb: Talpas betű
- talpatlan gomb: Talpatlan betű

## 7. Elválasztás: több töréspont
Az **elválasztás** a szót szótaghatáron töri, az összetett szót a tagjai határán. Minden elválasztási hely új töréspont: ==a tördelőnek több választása lesz, a szóközök kevésbé nyúlnak==. Ára is van: a sorvégi kötőjel büntetőpontot kap, hogy ne legyen túl sok. Kapcsold be és ki!

> megjegyzés: Az elválasztás szabályai (vas-út): 5–6. évfolyam, 11. lecke.

### Feliratok
- töréspont db felirat: töréspont: #

## 8. Hasábszélesség: mikor számít?
Az **oldal kialakításakor** a hasáb szélességéről is döntesz. Húzd a csúszkát! A mohó tördelő legnagyobb lyuka ugrál: egy rosszul eső hosszú szó is elég. Az egész bekezdést mérlegelő görbe simább, és szélesebb hasábban lejjebb megy. ==Kapcsold be az elválasztást is!== Keskeny hasábba elválasztás nélkül inkább **balra zárt** szöveg illik.

### Feliratok
- hasáb tengely: hasábszélesség (mm)
- lyuk tengely: legnagyobb szóköz (× normál, log. skála)
- hasáb csúszka: Hasábszélesség

## 9. Összefoglaló
A sorkizárt bekezdés lyukai ==a sortörés módjából jönnek==, nem a betűből. Az egész bekezdést mérlegelő tördelés elkerüli a legnagyobb lyukakat, az elválasztás pedig mindkét tördelőn segít. Keskeny hasábba balra zárt szöveg illik. A döntés szempontjai: a hasáb szélessége, a nyelv (hosszú szavak) és az elválasztás.

> megjegyzés: Feladat: tördeljetek egy bekezdést keskeny hasábba sorkizárva és balra zárva!

### Feliratok
- összefoglaló cím: Honnan jönnek a lyukak?
- egész elválasztással felirat: egész bekezdés + elválasztás
- szabály 1: A lyuk a sortörés módjából jön, nem a betűből.
- szabály 2: Az egész bekezdést mérlegelő tördelés elkerüli a nagy lyukakat; az elválasztás mindkettőn segít.
- szabály 3: Keskeny hasábba elválasztás nélkül inkább balra zárt szöveg.
- szempontok felirat: A tipográfiai döntés szempontjai
- szempont 1: hasábszélesség
- szempont 2: nyelv, szóhossz
- szempont 3: elválasztás

<!--
  Tanári megjegyzések és források:
  - A minta-bekezdés saját szöveg (a tördelésről szól); a hasábszélességek és a betűméret szemléltető, kitalált
    beállítások. Valódi kiadvány, program vagy szolgáltatás képe nincs a leckében.
  - MODELL. A két tördelő ugyanazzal a szabállyal számol, csak a sortörés módja más:
    · mohó (soronként döntő, „first-fit”): annyi szó a sorba, amennyi elfér; ha nem fér, a legkésőbbi elférő
      elválasztási hely; különben új sor. Ugyanígy tördel a DigDoc-modul (az önellenőrzés összeveti: ugyanazt a
      sortörést adják). Sok szövegszerkesztő így vagy hasonlóan dolgozik – a lecke ezt nem állítja egyetlen
      programról sem, és nem tanít program-beállítást.
    · egész bekezdést mérlegelő („total-fit”): a Knuth–Plass-féle sortörés egyszerűsített változata – a
      töréspontok gráfjában a legkisebb büntetőpont-összegű út, dinamikus programozással (az önellenőrzés a bekezdés
      elején kimerítő kereséssel is összeveti). Forrás: Knuth, D. E. – Plass, M. F.: Breaking Paragraphs into Lines.
      Software: Practice and Experience 11(11), 1981, 1119–1184, doi:10.1002/spe.4380111102 (a cikk adatait több
      bibliográfiai forrás egyezően adja; a cikk szövegét nem olvastuk, csak a hivatkozást ellenőriztük). A képleteket
      a TeX program forrásából vettük (tex.web, CTAN, megnézve 2026-12-16): rosszság ≈ 100 · r³ (legfeljebb 10 000),
      büntetőpont (sorbüntetés + rosszság)² + büntetés²; alapértékek a plain.tex-ből (\linepenalty=10,
      \hyphenpenalty=50). Ezt a módszert használja a TeX szedőprogram; néhány kiadványszerkesztő is kínál bekezdés
      szintű tördelést.
    · Egyszerűsítések a TeX-hez képest: nincs zsugorítás (a szóköz csak nyúlik), nincs betűköz-állítás, nincs tűrési
      határ (a gráfban minden nem túl hosszú sor él), nincs „szomszédos sorok illeszkedése” és „két egymást követő
      kötőjel” büntetés, nincs margón kilógó írásjel. A szóköz nyújthatósága a lecke saját választása (100 %).
    · A „nyújtott” (2-szeres fölött) és a „nagyon nyújtott” (6-szoros fölött) szín a lecke saját határa, a szóköz
      normál szélességéhez mérve. A „legnagyobb szóköz” az egyszavas sornál a sorvégi üres hely (mintha egy szóköz
      vinné az egészet).
    · A „folyó” keresése saját, egyszerű szabály: legalább 3 egymás alatti sor 3-szorosnál szélesebb szóközei, amelyek
      vízszintesen átfednek. Valódi folyót a szem a közepes szóközökből is lát. Az egész bekezdést mérlegelő
      tördelés NEM mindig tünteti el a folyót: a nagy lyukakat sok közepesre cseréli, és ezek is összeállhatnak –
      ezért a lecke a legnagyobb lyukról, nem a folyóról állít valamit (a 6. lépés a folyót csak kirajzolja).
    · A TeX a rosszságot 10 000-nél elvágja, és a túl rossz sorokat el sem fogadja (tűrési határ); a modell nem vág
      el, így a nagyon rossz sorokat is a valódi nagyságuk szerint bünteti. A büntetőpont a négyzetre emelés miatt
      gyorsan nő: egyetlen nagyon rossz sor többet nyom, mint sok enyhén nyújtott.
    · A 8. lépés grafikonja minden egész milliméterre lefuttatja a két tördelőt (60–96 mm); a „legnagyobb szóköz”
      egyetlen szám a bekezdésről – más szövegnél a görbe máshol ugrik, de a jelleg (a mohó ugrál, az egész
      bekezdést mérlegelő simább, az elválasztás mindkettőt lejjebb viszi) ebben a modellben így marad; az
      önellenőrzés ezt méri.
  - A SZÓTAGOLÁS MODELL: magánhangzónként egy szótag; két magánhangzó között egy mássalhangzó a következő szótagba
    kerül, több közül csak az utolsó; a kétjegyű betű (cs, dz, dzs, gy, ly, ny, sz, ty, zs) nem válik szét; az
    összetett szót a „|” jelnél választja el; a sor végén és elején legalább két betű marad. A hosszú kétjegyű
    mássalhangzót (ssz, ggy…) a modell NEM választja el, mert ott a helyesírás a betűt kiegészíti (asz-szony,
    hosz-szú). Idegen szavakra, rövidítésekre nincs szabály. A pontos szabályok: A magyar helyesírás szabályai
    (Akadémiai Kiadó), az elválasztásról szóló pontok – magyarórán.
  - Szakszavak: „sorkizárt”, „balra zárt”, „elválasztás”, „töréspont” a szövegszerkesztés szavai; a „folyó” az
    angol „river” tükörszava – a magyar nyomdai szaknyelv szava(i) *(ellenőrizendő – a lektor nézze)*; a „mohó” és az
    „egész bekezdést mérlegelő” a lecke saját elnevezése (first-fit, total-fit). A „rosszság” (badness) és a
    „büntetőpont” (demerits) a TeX szavainak saját fordítása.
  - Kapcsolódás: szóközzel igazított cím, igazítás, stílus – 5–6. évfolyam 10. lecke; elválasztás, összetett szó –
    5–6. évfolyam 11. lecke; stílus, hosszú dokumentum – 9–10. évfolyam 9. lecke. A legkisebb összegű út a gráfban
    (dinamikus programozás) az algoritmizálás témakörhöz is köthető.
-->

<!-- Szakmai ellenőrzés: tipográfus, dátum: –, ajánlás verziója: – (még nincs lektorálva: a sorkizárás, a „folyó”, a
     „lyukas sor” és az elválasztás magyar szakszavai; a tördelő modell egyszerűsítései; a 8. lépés tipográfiai
     tanácsa a keskeny hasábról) -->
