# Másodpercenként 4 millió sejted cserélődik – miért nem lesz belőle daganat?
tantárgy: Biológia · évfolyam: 9–10. · témakör: 3. A sejt és a genom szerveződése és működése

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/biologia-9-10/04-sejtciklus-rak.md

  A napi sejtcserét, a ciklusfázisok hosszát, a kromoszómaszámokat, a modell paramétereit és az
  évszámokat a lecke az animációban is használja (számláló, ciklusóra, sejtvonal-szimuláció, görbe).
  A feliratokban a # jel helyére a lecke számot ír.
-->

## Közös

### Feliratok
- honnan tudjuk: HONNAN TUDJUK?
- bélyeg modell: modell
- bélyeg kitalált: kitalált adat
- bélyeg vázlat: vázlat · nem méretarányos
- bélyeg hasonlat: hasonlat
- tipped: a tipped: #

### Adatok
- napi sejtcsere: kb. 330 milliárd/nap
- testi sejt kromoszómaszáma: 46
- ivarsejt kromoszómaszáma: 23
<!-- forrás (napi sejtcsere): R. Sender, R. Milo: The distribution of cellular turnover in the human body.
     Nature Medicine 27, 45–48 (2021), doi:10.1038/s41591-020-01182-9, absztrakt (lekérdezve: 2026-12-04):
     (0,33 ± 0,02) · 10^12 sejt/nap, kb. 80 ± 20 g/nap, „close to 90%” vérsejt (szám szerint; főleg
     vörösvérsejt és neutrofil granulocita), a többi nagyrészt bélhámsejt. Levezetve (2026-12-04):
     330 · 10^9 / 86 400 s = 3,82 millió/s → „kb. 4 millió” (a cím), a számláló 3,8 millióval számol;
     az L.checks() újraszámolja. A testi sejt 46 és az ivarsejt 23 kromoszómája tankönyvi adat. -->

## 1. Tippelj: hány sejted cserélődik?
Sejtjeid elhasználódnak, és **osztódással** keletkező új sejtek pótolják őket. ==Szerinted naponta hány sejted cserélődik?== Állítsd be a tippedet, aztán nyomd meg a gombot!

> megjegyzés: Szavaztasd meg az osztályt: ezer, millió vagy milliárd? Utána: igaz-e, hogy hétévente minden sejtünk kicserélődik?

### Feliratok
- kérdés 1: Hány sejted cserélődik naponta?
- tipp csúszka: a tippem (sejt naponta)
- n3: 1 ezer
- n4: 10 ezer
- n5: 100 ezer
- n6: 1 millió
- n7: 10 millió
- n8: 100 millió
- n9: 1 milliárd
- n10: 10 milliárd
- n11: 100 milliárd
- n12: 1 billió
- n13: 10 billió
- mutasd gomb: Mutasd a választ!
- skála cím: sejt naponta – minden osztás tízszeres
- valóság: valóság: #
- másodpercenként: másodpercenként kb. # millió sejt
- számláló: amióta ezt a lépést nézed: # sejted cserélődött
- kisebb: A tipped # nagyságrenddel kisebb.
- nagyobb: A tipped # nagyságrenddel nagyobb.
- talált: Nagyságrendre telitalálat!
- várakozás 1: Állítsd be a tippedet, aztán: Mutasd!
- összetétel cím: Mi cserélődik? (darabszám szerint)
- vérsejt: vérsejtek: #
- többi: főleg bélhámsejtek
- tévhit 1: „Hétévente minden sejtem kicserélődik.”
- tévhit 1 válasz: Nem – szövetenként nagyon más:
- él bélhám: bélhámsejt: néhány nap
- él vvs: vörösvérsejt: #
- él ideg: idegsejtek többsége: egy életen át
- forrás 1: Sender és Milo, 2021

### Adatok
- vérsejtek aránya a cserében: kb. 90 %
- vörösvérsejt élettartama: kb. 120 nap
<!-- forrás (élettartamok): Sender és Milo 2021 (fent) az élettartam-táblázatukban a vörösvérsejtre 120 napot,
     a bélhámra néhány napot használnak; az idegsejtekről: K. L. Spalding és mtsai: Retrospective birth dating of
     cells in humans. Cell 122, 133–143 (2005) – a felnőtt agykéreg idegsejtjei a születés körüli időből
     származnak (¹⁴C-kormeghatározás). A „hétévente megújuló test” tankönyvi-népszerű tévhit; a lecke a 25. fejezet
     szerint kimondja. A „néhány nap” szándékosan tartomány nélküli (a vékony- és vastagbél hámja eltér). -->

## 2. A sejtciklus: egy kör egy nap alatt
Az osztódó sejt egy kört jár be: ez a **sejtciklus**. G₁: növekszik; S: lemásolja a DNS-ét; G₂: felkészül; M: osztódik. A kör nagy része a két osztódás közti **interfázis**.

==Három ellenőrzőpont, „kapu” vigyáz==: csak akkor enged tovább, ha minden rendben. Kattints egy kapura, és zárd le!

### Feliratok
- kérdés 2: Mit csinál egy osztódó sejt egy nap alatt?
- g1 név: G₁
- s név: S
- g2 név: G₂
- m név: M
- g1 sor: G₁ – növekedés: #
- s sor: S – DNS-másolás: #
- g2 sor: G₂ – felkészülés: #
- m sor: M – osztódás: #
- interfázis: interfázis (G₁ + S + G₂): #
- teljes kör: egy kör: #
- kapu 1: G₁-kapu: ép a DNS? Jött „osztódj!” jel?
- kapu 2: G₂-kapu: kész és hibátlan a másolat?
- kapu 3: M-kapu: minden kromoszóma az orsón?
- kapuk cím: Ellenőrzőpontok
- zárva: zárva – a sejt vár
- dns: DNS-mennyiség: #×
- kapu gomb 1: G₁-kapu
- kapu gomb 2: G₂-kapu
- kapu gomb 3: M-kapu
- nyit gomb: Minden kapu nyitva
- kattints kapu: Kattints egy kapura!
- gyorsítva: gyorsítva: 1 s = 1 óra
- tenyésztett: tenyésztett emberi sejt; sejttípusonként más

### Adatok
- G1 hossza: 11 óra
- S hossza: 8 óra
- G2 hossza: 4 óra
- M hossza: 1 óra
<!-- forrás: G. M. Cooper, R. E. Hausman: The Cell – A Molecular Approach, 4. kiad. (2007), 16. fejezet, 650. o.
     (BioNumbers 112260, lekérdezve: 2026-12-04): egy gyorsan osztódó, tenyésztett emberi sejt ciklusa kb. 24 óra:
     G1 kb. 11, S kb. 8, G2 kb. 4, M kb. 1 óra; „the duration of these cell cycle phases varies considerably in
     different kinds of cells”. A terv „ellenőrizendő” jelölése ezzel a forrással feloldva.
     Ellenőrzőpontok (tankönyvi): G1/S (restrikciós pont: növekedési jel, ép DNS), G2/M (befejezett és ép
     DNS-másolat), az M-fázis közepén az orsó-ellenőrzőpont (minden kromoszóma kapcsolódott-e a húzófonalakhoz). -->

## 3. Mitózis és meiózis
A **mitózis** során a lemásolt kromoszómák két egyforma utódsejtbe válnak szét: mindkettőben {testi sejt kromoszómaszáma} lesz. Így nősz, és így pótlódnak a sejtjeid.

A **meiózis** két osztódás, de ==tévhit, hogy csak kétszeres mitózis==: az elsőben a párok tagjai válnak el, ezért feleződik a szám ({ivarsejt kromoszómaszáma}). Részletek: 8. lecke.

### Feliratok
- kérdés 3: Mitózis vagy meiózis?
- mitózis cím: Mitózis – testi sejtek
- meiózis cím: Meiózis – ivarsejtek
- előrehaladás csúszka: az osztódás előrehaladása
- anyai: anyától
- apai: apától
- másolat: lemásolva: két kromatida
- mitózis eredmény: 2 egyforma sejt
- meiózis eredmény: 4 ivarsejt, fele annyi kromoszómával
- szám: # kromoszóma
- első osztódás: 1. osztódás: a párok válnak el
- második osztódás: 2. osztódás: a kromatidák válnak el
- egy osztódás: a kromatidák válnak el
- vázlat 3: vázlat: a 23 párból 2 látszik

## 4. Gázpedál és fék
A sejt nem magától osztódik: a szomszédaitól **jeleket** kap („osztódj!” vagy „állj!”). A jelet fehérjék lánca viszi a sejtmagig: ez a **jelforgalom**.

A **proto-onkogének** fehérjéi a gázpedál, a **tumorszuppresszorok** (pl. a p53) a fék. ==Egyetlen hiba még kevés==: próbáld ki! A hasonlat egyszerűsít.

### Feliratok
- kérdés 4: Ki dönti el, hogy a sejt osztódjon?
- szomszéd: szomszéd sejt
- jel go: „osztódj!”
- jel stop: „állj!”
- receptor: receptor
- jellánc: jelfehérjék lánca
- sejtmag 4: sejtmag
- gáz: gázpedál-gén: proto-onkogén
- fék: fék-gén: tumorszuppresszor (pl. p53)
- beragadt: beragadt: onkogén
- kiesett: kiesett
- ciklus 4: sejtciklus
- sejtszám: sejtek száma: #
- gomb go: Jel: osztódj!
- gomb stop: Jel: állj!
- gomb gáz: Gázpedál beragad
- gomb fék: Fék kiesik
- gomb ép: Minden ép
- st go: Jel van → gáz → osztódik.
- st stop: Állj-jel: a fék fog → nem osztódik.
- st gáz: Beragadt a gáz, de a fék még megfog.
- st fék: Kiesett a fék, de nincs gáz.
- st mind: Gáz beragadt + fék kiesett → osztódik, jel nélkül!

## 5. Ha hibás a DNS: javítás vagy apoptózis
A DNS-edet naponta sok sérülés éri; a legtöbbet **DNS-javító fehérjék** kijavítják. A **p53** fehérje őrként megállítja a ciklust, amíg a javítás tart.

Ha a hiba javíthatatlan, a p53 elindítja az **apoptózist**: a sejt rendezetten lebontja magát. ==A sejthalál nem mindig baj==: így tűnik el az embrió ujjai közti hártya is.

### Feliratok
- kérdés 5: Mit tesz a sejt, ha sérült a DNS-e?
- sáv javítható: javítható hiba
- sáv javíthatatlan: javíthatatlan hiba
- sérülés: DNS-sérülés
- p53 őr: p53: állj!
- javító: javító fehérjék
- kijavítva: kijavítva → a kapu nyit
- tovább: osztódik tovább
- apoptózis felirat: apoptózis: rendezett lebontás
- eltakarítás: a darabokat falósejtek takarítják el
- kéz cím: fejlődő embrió keze
- hártya: hártya az ujjak között
- hártya el: apoptózis: a hártya eltűnik
- újra 5: Újra

## 6. Daganat: sok találat egy sejtvonalban
Osztódáskor kis eséllyel **mutáció** („találat”) ér egy gázpedál- vagy fék-gént. Hány kell egy daganathoz? Tippelj!

==Ha egy is elég lenne, a sejtvonalak többsége már fiatalon daganatos lenne.== Több kell: ezért ritka, és idősebb korban gyakoribb.

### Feliratok
- kérdés 6: Hány találat kell egy daganathoz?
- tipp k1 gomb: Egy elég
- tipp k2 gomb: Kettő
- tipp sok gomb: Sok
- tipp k1: egy
- tipp k2: kettő
- tipp sok: sok
- k csúszka: szükséges találatok száma
- ráta csúszka: mutációs ráta (több: pl. UV, dohányfüst)
- zigóta: megtermékenyített petesejt
- sejtvonalak: # sejtvonal
- találat: találat (mutáció)
- piros: legalább # találat: daganatos sejtvonal
- piros szám: daganatos sejtvonal: #
- életkor tengely: életkor (év)
- esély tengely: daganatos sejtvonalak aránya (%)
- görbe címke: # találat
- esély 90: a görbe 90 évnél: #
- válasz 6: Sok: egy daganatban jellemzően # vezető mutáció van.
- modell 6: modell · kitalált számok – az alak a lényeg

### Adatok
- sejtvonalak száma: 40
- mutációs ráta a modellben: 0,03/év
- szükséges találatok a modellben: 5
- vezető mutációk egy daganatban: 2–8
<!-- kitalált példa: a modell paraméterei (40 sejtvonal, 0,03 találat/év, 5 találat) didaktikus értékek, nem
     mérések; úgy választottuk, hogy az 1–6 találatos görbék 0–90 év között jól elváljanak.
     A modell: minden sejtvonalat egymástól független Poisson-folyamatként érnek találatok (ráta μ · szorzó);
     egy sejtvonal daganatos, ha legalább k találat érte. A görbe a daganatos sejtvonalak várható ARÁNYA
     az a életkorban: P(X ≥ k), X ~ Poisson(λ), λ = μ · szorzó · a (pl. 5 találat, 1,0×, 90 év: λ = 2,7,
     P ≈ 14 %, azaz kb. 6 vonal a 40-ből). Ez NEM egy ember teljes daganatkockázata (abban milliárdnyi
     sejtvonal van). A rajzolt 40 sejtvonal ugyanennek a modellnek egy seedelt, rétegzett mintája: a 1,5×-es
     rátánál 90 évig összegyűlő találatszámok a Poisson-eloszlás egyenletesen kiosztott kvantiliseiből jönnek,
     az idők ezen belül egyenletesek, így a „daganatos sejtvonal: k / 40” közel marad a görbéhez (L.checks
     ellenőrzi 1, 2, 3, 5 találatra, 0,5×, 1,0×, 1,5× rátára). Kis λ-nál P ≈ λ^k / k!, azaz a görbe az
     életkor k-adik hatványával nő – ez az Armitage–Doll-féle többlépéses modell alakja (7. lépés).
     forrás (2–8 vezető mutáció): B. Vogelstein és mtsai: Cancer genome landscapes. Science 339, 1546–1558 (2013),
     PMC3749880, absztrakt (lekérdezve: 2026-12-04): „A typical tumor contains two to eight of these »driver gene«
     mutations.” A valóságban a találatok egy része a sejtvonal osztódását is gyorsítja (klonális terjeszkedés);
     a modell ezt elhanyagolja. -->

## 7. Honnan tudjuk? A vastagbél lépései
**Fearon** és **Vogelstein** {Fearon–Vogelstein-modell éve}-ben különböző stádiumú vastagbél-elváltozások DNS-ét vetette össze. Az *APC* gén hibája kis **polipot**, jóindulatú daganatot indít; további találatok után rosszindulatúvá válhat.

==A jóindulatú daganat nem nő be a környezetébe, a rosszindulatú igen==, és **áttétet** adhat. Ez jellemzően {daganat kifejlődése} alatt zajlik.

### Feliratok
- kérdés 7: Hogyan lesz ép bélhámból daganat?
- idő csúszka: idő (évtizedek)
- st0: ép bélhám
- st1: kis polip
- st2: nagyobb polip
- st3: rosszindulatú daganat
- st4: áttét lehetséges
- gén apc: APC
- gén kras: KRAS
- gén tp53: TP53, SMAD4…
- bélüreg: bélüreg
- hám 7: bélhám
- alaphártya: alaphártya
- bélfal: bélfal
- ér 7: ér
- jóindulatú: jóindulatú: nem nő be, nem ad áttétet
- rosszindulatú: rosszindulatú: benő, áttétet adhat
- áttét felirat: sejtek az érben → áttét
- honnan 7 a: Fearon és Vogelstein (#):
- honnan 7 b: a későbbi stádiumban több találat van.
- honnan 7 c: Armitage és Doll (#):
- honnan 7 d: a kor szerinti eloszlás kb. 6–7 lépésre utal.
- vázlat 7: vázlat · az ütem emberenként más
- évtizedek: jellemzően #

### Adatok
- Fearon–Vogelstein-modell éve: 1990
- Armitage–Doll-modell éve: 1954
- daganat kifejlődése: 20–30 év
<!-- forrás: E. R. Fearon, B. Vogelstein: A genetic model for colorectal tumorigenesis. Cell 61, 759–767 (1990)
     – különböző stádiumú (kis és nagy adenoma, carcinoma) daganatok genetikai elváltozásainak összevetése.
     Vogelstein és mtsai 2013 (fent), PMC3749880, lekérdezve: 2026-12-04: „Gatekeeping mutations in the colon most
     often occur in the APC gene”; „a second mutation in another gene, such as KRAS, unleashes a second round of
     clonal growth”; „with mutations in genes such as PIK3CA, SMAD4, and TP53, eventually generating a malignant
     tumor”; „Most human cancers are caused by two to eight sequential alterations that develop over the course of
     20 to 30 years.” A lecke a sorrendet egyszerűsíti (APC → KRAS → TP53, SMAD4…); a valóságban a sorrend nem
     kötött, a mutációk száma számít leginkább.
     P. Armitage, R. Doll: The age distribution of cancer and a multi-stage theory of carcinogenesis. British Journal
     of Cancer 8, 1–12 (1954): több daganattípus életkor szerinti (halálozási) gyakorisága az életkor kb. 6.
     hatványával nőtt, ami kb. 7 lépésre utalt. A lecke csak az eloszlás alakjáról beszél, halálozási számot nem
     mutat (a terv buktatója szerint). Lektor: a „6–7 lépés” megfogalmazás elfogadható-e. -->

## 8. Mit tesz a szervezet – és mit tehetsz te?
A szervezet több védővonalat tart: ellenőrzőpontok, javítás, apoptózis, és az **immunrendszer** is felismer sok daganatsejtet (11. lecke).

Te csökkentheted a találatok számát. ==A HPV-oltás és a szűrés sok daganatot megelőz vagy korán felismer.== Kattints a gombokra! Panasz esetén fordulj orvoshoz.

### Feliratok
- kérdés 8: Hol szakítható meg az út?
- út 0: ép sejt
- út 1: 1. találat
- út 2: előállapot (pl. polip)
- út 3: további találatok
- út 4: daganat
- sz cím: A szervezet védelme
- sz1: ellenőrzőpont: megállít
- sz2: DNS-javítás: kijavít
- sz3: apoptózis: eltávolít
- sz4: immunrendszer: felismer
- te cím: Amit te tehetsz
- gomb füst: Füstmentesen
- gomb uv: UV-védelem
- gomb hpv: HPV-oltás
- gomb szűrés: Szűrés
- k füst: A dohányfüstben legalább # rákkeltő anyag van: aki nem dohányzik, és kerüli a füstöt, kevesebb találatot kap.
- k uv: A napfény UV-sugárzása a bőrsejtek DNS-ét sérti: árnyék, ruha, fényvédő, leégés nélkül.
- k hpv: A HPV fehérjéi kiiktatják a féket, a p53-at is. Az iskolai oltás a # évfolyamon térítésmentes.
- k szűrés: A szűrés az előállapotot (pl. polipot) találja meg, még a további találatok előtt (14. lecke).
- kattints 8: Kattints egy gombra!
- tévhit fertőző: „A rák fertőző.”
- tévhit fertőző válasz: Emberről emberre nem terjed; néhány kórokozó (pl. HPV) növeli a kockázatot.
- tévhit öröklött: „A rák mindig öröklött.”
- tévhit öröklött válasz: Legfeljebb kb. #-ában fő ok egy öröklött génváltozás.
- orvos: Panasz esetén: orvos.

### Adatok
- rákkeltő anyagok a dohányfüstben: 69
- öröklött daganatok aránya: 10 %
- HPV-oltás évfolyama: 7
<!-- források (lekérdezve: 2026-12-04):
     dohányfüst: NCI, „Harms of Cigarette Smoking and Health Benefits of Quitting” (felülvizsgálva 2017. 12. 19.):
     „Of the more than 7,000 chemicals in tobacco smoke, at least 250 are known to be harmful … at least 69 can cause
     cancer.” A felirat „legalább”-ot mond.
     UV: a napsugárzás UV-tartománya az IARC szerint 1. csoportú (bizonyítottan) rákkeltő (IARC Monographs 100D, 2012).
     HPV: WHO, Cervical cancer fact sheet (2025. 12. 02.): a méhnyakrák szinte minden esetét onkogén HPV-típusok
     fertőzése okozza; a 9–14 éves lányok oltását javasolja. A HPV E6 fehérjéje a p53 lebontását, az E7 az Rb
     fehérje kiiktatását okozza (Scheffner és mtsai, Cell 63, 1129–1136, 1990). Hazai iskolai program: NNGYK,
     „Legfontosabb tudnivalók a HPV vírusról és oltóanyagról” (nnk.gov.hu): 7. évfolyamon, önkéntes, térítésmentes;
     lányoknak a 2014/2015-ös, fiúknak a 2020/2021-es tanévtől. Oltóanyag-név szándékosan nincs (5. fejezet).
     Szűrés: a vastagbélszűrés a polipot (adenomát) az eltávolításával a daganat kialakulása előtt szakítja meg
     (Zauber és mtsai, N Engl J Med 366, 687–696, 2012); a méhnyakszűrés a sejtelváltozást ismeri fel. A lecke nem
     ad meg életkort és gyakoriságot: az a felnőtt szűrőprogram dolga (14. lecke), lektor ellenőrizze.
     Öröklött hányad: NCI, „The Genetics of Cancer” (frissítve 2024. 08. 08.): „Up to 10% of all cancers may be caused
     by inherited genetic changes.” „Cancer itself can't be passed down from parents to children.”
     Immunrendszer: a daganatsejtek egy részét a T-sejtek és az NK-sejtek felismerik (immunfelügyelet, tankönyvi). -->

## 9. Összefoglalás
- A sejtciklus kapui csak ép DNS-sel engednek tovább.
- Gázpedál- és fék-gének szabályozzák az osztódást; a p53 javíttat, vagy apoptózist indít.
- Daganathoz sok találat kell egy sejtvonalban: ezért ritka, és idősebb korban gyakoribb.

==Kevesebb találat, oltás, szűrés: sokat tehetsz.== Panasz esetén orvos.

### Feliratok
- összegzés cím: Amit megtanultunk
- ö1: sejtciklus: G₁ → S → G₂ → M, három kapuval
- ö2: gázpedál + fék = szabályozott osztódás
- ö3: p53: javítás vagy apoptózis
- p53 jel: p53
- ö4: daganat = sok találat egy sejtvonalban
- ö5: füst és UV kerülése, HPV-oltás, szűrés

<!-- Vitatott / bizonytalan pontok:
- A „gázpedál–fék” hasonlat egyszerűsít: a proto-onkogének és a tumorszuppresszorok sokféle fehérjét kódolnak
  (receptor, jelfehérje, átírásszabályozó, ciklusszabályozó); a p53 elsősorban sérülésre aktiválódik.
  A 4. lépés hasonlat-bélyeget kap. A „két találat” (Knudson 1971: a fék-gén mindkét példánya kell, hogy kiessen)
  szándékosan nincs benne.
- Az Armitage–Doll-féle „6–7 lépés” egy 1954-es modellkövetkeztetés; a mai kép (Vogelstein 2013: 2–8 vezető mutáció)
  ettől nem tér el lényegesen, de daganattípusonként más.
- A vastagbél lépéseinek sorrendje (APC → KRAS → TP53, SMAD4) a klasszikus modell; nem minden daganat követi.
- Az öröklött hányad („legfeljebb kb. 10 %”) az NCI megfogalmazása; más források 5–10 %-ot írnak.
- A HPV-oltásról és a szűrésről szóló mondat a közegészségügyi konszenzust követi; a lektor ellenőrizze a hazai
  program aktuális adatait (évfolyam, térítésmentesség).
-->

<!-- Modell-egyszerűsítések és források:
- 1. lépés: a számláló a 330 milliárd/nap átlagból számol (3,8 millió/s); a valódi csere nem egyenletes.
  A tipp-skála logaritmikus (a csúszka a tízes kitevő 3–13).
- 2. lépés: a ciklusóra ívei a fázisok hosszával arányosak (11 + 8 + 4 + 1 = 24 óra); gyorsítva: 1 s = 1 óra.
  A kapuk lezárása didaktikus (a valóságban a sejt maga zárja őket). A középső sejt rajza vázlat (BioCell).
- 3. lépés: két kromoszómapár a 23-ból; az átkereszteződés (crossing over) nincs ábrázolva (8. lecke).
- 4. lépés: a döntés logikai modell: osztódik, ha a „gáz” be van nyomva és a „fék” nem fog.
  A sejtszám 2-hatványokban nő (szinkron osztódás, vázlat).
- 5. lépés: a DNS-sérülések napi száma sejtenként tízezres nagyságrendű (T. Lindahl: Instability and decay of the
  primary structure of DNA. Nature 362, 709–715, 1993) – a panel csak „sok”-at mond.
  Az ujjak közti hártya apoptózisa tankönyvi példa; a kéz rajza sematikus.
- 6. lépés: lásd a lépés kitalált-példa megjegyzését. Levezetett számok: L.checks() (2026-12-04).
- 7. lépés: a bélfal metszete vázlat; az idő csúszka nem évskála (a 20–30 év egy tipikus tartomány).
- Nincs a leckében szekvencia, egyenlet, gyógyszer-, oltóanyag- vagy márkanév, halálozási adat, daganatfotó.
-->

<!-- Szakmai ellenőrzés: onkológus vagy biológiatanár, dátum: –, ajánlás verziója: – (még nincs lektorálva: a megelőzés
     mondatai (dohányfüst, UV, HPV-oltás, szűrés), a „legfeljebb kb. 10 % öröklött” és a „nem fertőző” kártya, a p53 és
     az apoptózis leírása, a vastagbél-lépések sorrendje, az Armitage–Doll-mondat, a hasonlat határai) -->
