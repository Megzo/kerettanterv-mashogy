# Hogyan fér el 2 méter DNS egy 6 µm-es sejtmagban – és hogyan lesz belőle fehérje?
tantárgy: Biológia · évfolyam: 9–10. · témakör: 3. A sejt és a genom szerveződése és működése

## Közös

### Feliratok
- vázlat bélyeg: vázlat · nem méretarányos
- hasonlat bélyeg: hasonlat
- lépték bélyeg: valódi lépték
- mRNS jel: mRNS
- dogma dns: DNS
- dogma rns: RNS
- dogma fehérje: fehérje
- dogma átírás: átírás
- dogma fordítás: fordítás
- stop: stop
- aminosav-rövidítések: Ala, Arg, Asn … – az aminosavak nemzetközi hárombetűs rövidítései
- aa Ala: alanin
- aa Arg: arginin
- aa Asn: aszparagin
- aa Asp: aszparaginsav
- aa Cys: cisztein
- aa Gln: glutamin
- aa Glu: glutaminsav
- aa Gly: glicin
- aa His: hisztidin
- aa Ile: izoleucin
- aa Leu: leucin
- aa Lys: lizin
- aa Met: metionin
- aa Phe: fenilalanin
- aa Pro: prolin
- aa Ser: szerin
- aa Thr: treonin
- aa Trp: triptofán
- aa Tyr: tirozin
- aa Val: valin
- HBB kódoló szál: ATG GTG CAT CTG ACT CCT GAG GAG AAG
- HBB aminosavsor: Met-Val-His-Leu-Thr-Pro-Glu-Glu-Lys
- béta-globin sor: MVHLTPEEKSAVTALWGKVNVDEVGGEALGRLLVVYPWTQRFFESFGDLSTPDAVMGNPKVKAHGKKVLGAFSDGLAHLDNLKGTFATLSELHCDKLHVDPENFRLLGNVLVCVLAHHFGKEFTPPVQAAYQKVVAGVANALAHKYH
<!-- forrás (szekvenciák): NCBI RefSeq NM_000518.5 (HBB, hemoglobin subunit beta), kódoló szakasz (CDS 51..494) és a
     fehérje NP_000509.1, lekérdezve: 2026-12-04 (eutils efetch, fasta_cds_na / fasta_cds_aa). A kódoló szakasz eleje:
     ATG GTG CAT CTG ACT CCT GAG GAG AAG TCT GCC GTT ACT GCC CTG TGG… – a 3. kodon CAT (His); sok tankönyv hibásan
     „GTG CAC CTG”-t ír (az is His-t adna, de nem ez a valódi sor). A fehérje 147 betűs sora a kezdő metioninnal együtt;
     a kész β-globinból a Met lehasad, ezért 146 aminosavas.
     BUILD-ELLENŐRZÉS NINCS: a „HBB kódoló szál”, a „HBB aminosavsor” és a „béta-globin sor” sima felirat (a `seq`
     adattípus még nincs kész, terv 6.2, B1). Az összevetést a lecke L.checks()-e végzi a BioDNS.translate-tel:
     a kódoló szál fordítása = az aminosavsor, és a β-globin sor első 9 betűje is ezzel egyezik. -->

### Adatok
- diploid genom: 6,3 milliárd bp
- haploid genom: 3,1 milliárd bp
- bázispár-távolság: 0,34 nm
- DNS átmérője: 2 nm
- sejtmag átmérője: 6 µm
- aminosavak száma: 20
<!-- forrás: genomhossz – M. Piovesan és mtsai: On the length, weight and GC content of the human genome, BMC Research
     Notes 12, 106 (2019): diploid sejtmag férfiban 6,27 Gbp, nőben 6,37 Gbp (kiegyenesítve 2,05, ill. 2,08 m) → „kb. 6,3
     milliárd bp”; haploid referencia: GRCh38 kb. 3,1 Gbp (a T2T-CHM13 3,055 Gbp) → „kb. 3,1 milliárd”. Lekérdezve: 2026-12-04.
     A terv 6,2 milliárdja (2 × 3,1) kissé alacsony: a valódi diploid érték 6,27–6,37 Gbp.
     Bázispár-távolság 0,34 nm, átmérő kb. 2 nm (B-DNS; Alberts: Molecular Biology of the Cell, 4. fejezet).
     Kiegyenesített hossz: 6,3 · 10⁹ × 0,34 nm = 2,14 m (számolva, 2026-12-04; a Piovesan-cikk kissé eltérő bp-távolsággal
     2,05–2,08 m-t ad) → „kb. 2 m”.
     Sejtmag: 6 µm – az emlőssejtek tipikus sejtmag-átmérője (Alberts; BioNumbers); a 7–8/01 lecke tartománya 6–10 µm, a
     lecke a 6-ot használja, és a panel kimondja, hogy sejtenként más. -->

## 1. Tippelj: milyen hosszú a DNS-ed?
Egyetlen sejted magja kb. {sejtmag átmérője} átmérőjű, és benne van az összes DNS-ed. ==Ha kiegyenesítenéd, milyen hosszú lenne?== Húzd a csúszkát a tippedre, aztán nyomd meg a gombot!

A hosszat a **bázispár**ok számából számoljuk.

> megjegyzés: A sejtmag mérete sejtenként más; itt egy tipikus értékkel számolunk.

### Feliratok
- kérdés 1: Milyen hosszú a DNS egyetlen sejtedben?
- sejtmag jel: sejtmag · #
- tipped címke: a tipped:
- tipp arány: = # sejtmag-átmérő
- tengely sejtmag: sejtmag
- tengely tipp: a tipped
- várakozás 1: Húzd a csúszkát, aztán: „Mutasd!”
- valóság jel: valójában: kb. #
- tipp kevés: Túl rövid: a valóság kb. # × hosszabb.
- tipp sok: Túl hosszú: a valóság kb. # × rövidebb.
- tipp jó: Jó tipp! Alig tér el a valóságtól (kb. # ×).
- számolás cím: Honnan tudjuk?
- számolás 1: # × #
- számolás 2: ≈ # – kb. 2 méter
- számolás 3: = # sejtmag-átmérő
- számolás 4: diploid: minden kromoszómád két példányban van
- hasonlat 1: Ha a sejtmag egy # átmérőjű teniszlabda lenne,
- hasonlat 2: a DNS # hosszú,
- hasonlat 3: # vastag cérna lenne benne.
- hasonlat 4: És a sejt mégis bármelyik részét megtalálja.
- tipp csúszka: a tipped
- mutasd gomb: Mutasd!

### Adatok
- teniszlabda átmérője: 6,7 cm
<!-- forrás: ITF Rules of Tennis, 3. függelék: a labda átmérője 6,54–6,86 cm → 6,7 cm. A hasonlat számolva (2026-12-04):
     2,14 m × (6,7 cm / 6 µm) = 23,9 km → „24 km”; 2 nm × 11 167 = 22,3 µm → „22 µm” (a terv 2,1 m-rel 24 km-t és
     22 µm-t számolt – egyezik). -->

## 2. A létra, amely csavarodik
A DNS **nukleotid**okból áll: egy cukor, egy foszfát és egy bázis (A, T, G vagy C). A cukrok és a foszfátok adják a két szál gerincét. A szemközti bázisok párt alkotnak: ==A mindig T-vel, G mindig C-vel.== A két szál ellentétes irányú (5′→3′). Csavard hélixszé!

> megjegyzés: Honnan tudjuk? A kártya mutatja.

### Feliratok
- kérdés 2: Milyen alakú a DNS?
- gerinc: cukor–foszfát gerinc
- bázispár: bázispár
- nukleotid: egy nukleotid
- csavarulat: egy csavarulat: # bázispár
- adenin: adenin
- timin: timin
- guanin: guanin
- citozin: citozin
- párosítás: A–T: 2, G–C: 3 hidrogénkötés
- honnan 2: Honnan tudjuk?
- franklin: Röntgendiffrakció: Rosalind Franklin és Raymond Gosling felvétele (#). Az X alakú mintázat csavarra utal.
- watson: Modell: James Watson és Francis Crick (#) – Franklin adataira is építve: két ellentétes irányú szál, belül a bázispárok.
- csavar csúszka: csavarás

### Adatok
- egy csavarulat: 10,5 bp
- Franklin-felvétel éve: 1952
- Watson–Crick-modell éve: 1953
<!-- forrás: a B-DNS-ben kb. 10,5 bázispár jut egy csavarulatra (oldatban mérve; a régi tankönyvi érték 10) – Alberts:
     Molecular Biology of the Cell, 4. fejezet. „Photo 51”: R. Gosling készítette R. Franklin irányításával, 1952. május
     (Nature 171, 740–741, 1953); J. D. Watson, F. H. C. Crick: Nature 171, 737–738 (1953). Lekérdezve: 2026-12-04. -->

## 3. Csomagolás: orsó, szál, hurok
Tévhit, hogy a DNS rendezetlen gombolyag. Szintenként tekeredik: {nukleoszóma DNS-e} egy **hiszton**fehérjékből álló orsón (ez a **nukleoszóma**), ezek szállá, a szál hurkokká. ==A használt (aktív) szakaszok lazábbak, a pihenők tömörebbek.== Az X alakú **kromoszóma** csak osztódás előtt látszik: két egyforma kromatida. Húzd a nagyítást!

### Feliratok
- kérdés 3: Hogyan fér el 2 méter egy sejtmagban?
- nukleoszóma jel: nukleoszóma: # bázispár egy hisztonorsón
- aktív jel: aktív: laza
- inaktív jel: inaktív: tömör
- vitatott bélyeg: vitatott: van-e szabályos 30 nm-es szál az élő sejtben?
- sejtmag lépték: egy sejtmag (#), ugyanebben a léptékben
- kromatida jel: két testvérkromatida
- centromer jel: befűződés (centromer)
- tévhit 3: Tévhit: a kromoszóma mindig X alakú.
- szint név: #. szint: #
- szint 0: kettős hélix
- szint 1: nukleoszómák gyöngysora
- szint 2: kromatinszál
- szint 3: hurkok a fehérjeváz körül
- szint 4: kromoszóma osztódás előtt
- vastagság: vastagsága kb. # nm
- zoom csúszka: csomagolási szint

### Adatok
- nukleoszóma DNS-e: 147 bp
- nukleoszóma átmérője: 11 nm
- kromatinszál vastagsága: 30 nm
- hurkok szélessége: 300 nm
- kromoszóma szélessége: 1400 nm
<!-- forrás: nukleoszóma-magrészecske 147 bp, kb. 1,65 fordulat a hiszton-oktameren (K. Luger és mtsai, Nature 389,
     251–260, 1997; C. A. Davey és mtsai, J. Mol. Biol. 319, 1097–1113, 2002). A szintek jellemző vastagsága (2 nm, 11 nm,
     30 nm, kb. 300 nm-es hurkok, kb. 1400 nm-es, kétkromatidás kromoszóma) a klasszikus tankönyvi ábra szerint
     (Alberts: Molecular Biology of the Cell, 4.4. fejezet, „chromatin packing” ábra). A 30 nm-es szál létezése az élő
     sejtben vitatott (pl. H. D. Ou és mtsai, Science 357, eaag0025, 2017: in situ főleg 5–24 nm-es, szabálytalan szál) –
     ezért „vitatott” bélyeg. A rajzolt hurkok és a kromoszóma alakja vázlat; a vonalzó az aktuális szint léptékét
     mutatja, a sejtmag a 4. szinten ugyanabban a léptékben (6 µm). -->

## 4. Másolás: két szál, két minta
Osztódás előtt a DNS megkettőződik. A létra kinyílik, és mindkét szál mintát ad egy új szálhoz. ==Mindkét új kettős szálban egy régi és egy új szál van== – ez a **félkonzervatív** másolás. Honnan tudjuk? Meselson és Stahl nehéz nitrogénnel jelölte a régi szálakat. Léptesd a nemzedékeket!

### Feliratok
- kérdés 4: Hogyan másolódik a DNS?
- régi szál: régi szál
- új szál: új szál
- vezető: vezető szál: folyamatosan nő
- követő: követő szál: darabokban készül
- honnan 4: Honnan tudjuk? Meselson és Stahl kísérlete
- ms leírás: # · baktériumok nehéz (¹⁵N), majd könnyű (¹⁴N) nitrogénen; sűrűség szerint centrifugálva
- nehéz: nehéz
- hibrid: hibrid
- könnyű: könnyű
- nemzedék: #. nemzedék
- hibrid arány: hibrid: # %
- sebesség cím: Milyen gyors?
- sebesség ember: egy villa emberben: kb. #
- sebesség coli: baktériumban (E. coli): kb. #
- egy villa: Ha egyetlen villa másolná a # DNS-edet, ennyi ideig tartana:
- egy villa eredmény: kb. # év
- sok kezdőpont: Ezért a másolás egyszerre sok ezer helyen indul.
- villa csúszka: a villa helyzete
- nemzedék csúszka: nemzedék

### Adatok
- Meselson–Stahl-kísérlet éve: 1958
- replikáció sebessége emberben: 50 nukleotid/s
- replikáció sebessége E. coliban: 1000 nukleotid/s
<!-- forrás: M. Meselson, F. W. Stahl: The replication of DNA in Escherichia coli, PNAS 44, 671–682 (1958). A sávok és az
     arányok sematikusak (vázlat): 1. nemzedék 100 % hibrid; 2. 50 % hibrid + 50 % könnyű; 3. 25 % hibrid (számolva: 2/2ⁿ).
     Villasebesség: BioNumbers 104130 és 111770 (emberben kb. 2–3 kb/perc, azaz kb. 33–50 nt/s; Alberts: kb. 50 nt/s);
     E. coliban kb. 1000 nt/s (BioNumbers; Alberts). Lekérdezve: 2026-12-04.
     Egy villával: 6,3 · 10⁹ / 50 nt/s = 1,26 · 10⁸ s ≈ 4,0 év (számolva). Az emberi sejtben ciklusonként kb. 30–50 ezer
     replikációs kezdőpont aktiválódik (M. Méchali, Nat. Rev. Mol. Cell Biol. 11, 728–738, 2010) – a lecke csak annyit
     mond: „sok ezer”. -->

## 5. Tévhit: az mRNS a DNS másolata?
Egy génről **mRNS** (hírvivő RNS) készül: ez az **átírás**. Az RNS-polimeráz csak az egyik szálat, a **mintaszál**at olvassa. Az mRNS egyszálú, és ==T helyett U (uracil) van benne==. Betűi a másik száléval, a **kódoló szál**éval egyeznek. Nem a DNS másolata, hanem egyetlen génről készült, ideiglenes üzenet.

### Feliratok
- kérdés 5: Mi az mRNS, és hogyan készül?
- tévhit 5: Tévhit: „Az mRNS a DNS másolata.”
- kódoló szál: kódoló szál
- mintaszál: mintaszál
- polimeráz jel: RNS-polimeráz →
- dns oszlop: DNS
- rns oszlop: mRNS
- szál dns: két szál
- szál rns: egy szál
- bázis dns: A, T, G, C
- bázis rns: A, U, G, C – T helyett U
- cukor dns: dezoxiribóz
- cukor rns: ribóz
- hossz dns: a teljes genom, tartósan
- hossz rns: egyetlen gén, ideiglenesen
- átírás sebesség: az RNS-polimeráz sebessége: kb. #
- polimeráz csúszka: az RNS-polimeráz helyzete

### Adatok
- átírás sebessége: 20–100 nukleotid/s
<!-- forrás: BioNumbers 105569 (az RNS-polimeráz II elongációs sebessége emlőssejtekben, több mérés összevetése:
     1,1–6 kb/perc, azaz kb. 18–100 nt/s), lekérdezve: 2026-12-04 → „kb. 20–100 nukleotid/s”. -->

## 6. A genetikai kód
A **genetikai kód** szerint három egymást követő bázis, egy **kodon** egy aminosavat vagy a „stop” jelet jelenti. Négy betűből {kodonok száma}-féle hármas rakható ki – ez elég a {aminosavak száma} aminosavhoz. ==Rakj ki egy kodont a csúszkákkal!==

> megjegyzés: A 7. kodon (GAG) a sarlósejtes vérszegénység helye (07. lecke).

### Feliratok
- kérdés 6: Hogyan lesz a betűkből aminosav?
- kirakó cím: a kodonod (mRNS):
- stop jelentés: itt a lánc véget ér
- start jel: metionin – itt indul a fordítás (start)
- miért három: Miért éppen három betű?
- kombináció: # betű: # féle jel
- hbb cím: Valódi gén: a β-globin (HBB) eleje
- aminosav oszlop: aminosav
- első betű: 1. betű
- második betű: 2. betű
- harmadik betű: 3. betű

### Adatok
- kodonok száma: 64
- stopkodonok száma: 3
<!-- forrás: a standard genetikai kód (NCBI Genetic Codes, 1. táblázat): 64 kodon, 61 aminosavat kódoló + 3 stop (UAA,
     UAG, UGA); az AUG a metionin és a kezdés jele. A lecke L.checks()-e a teljes táblát ellenőrzi. -->

## 7. Fordítás: a riboszóma összefűzi a láncot
A **riboszóma** kodononként halad az mRNS-en. Minden kodonhoz egy **tRNS** illeszkedik a párjával (antikodon), és hozza a hozzá tartozó aminosavat. A lánc nő, aztán feltekeredik: fehérje lesz. ==DNS → RNS → fehérje: ez a központi dogma.== Léptesd a riboszómát!

> megjegyzés: Az aminosavakat peptidkötés kapcsolja össze (Kémia 9–10/11: amidkötés).

### Feliratok
- kérdés 7: Hogyan lesz a kodonokból fehérje?
- riboszóma jel: riboszóma
- lánc hossz: a lánc: # aminosav
- trns jel: tRNS: az antikodonja a kodonhoz illeszkedik, a tetején az aminosav
- fordítás sebesség: a riboszóma kb. # sebességgel fűz
- teljes lánc: A teljes β-globin: # aminosav
- vissza gomb: ← egy kodon
- előre gomb: egy kodon →
- újra gomb: Újra

### Adatok
- fordítás sebessége: 1–8 aminosav/s
- béta-globin hossza: 146
<!-- forrás: BioNumbers 107783 (eukarióta riboszóma: 1–8 aminosav/s, a körülményektől és az mRNS-től függően),
     lekérdezve: 2026-12-04. A β-globin 146 aminosavas (a 147 kodonból a kezdő Met lehasad; NP_000509.1).
     A feltekeredés BioProt-vázlat (seedből), nem a valódi térszerkezet (a β-globin 8 hélixből álló „globinredő”). -->

## 8. Vírus és genom – számokban
A **vírus** nem apró baktérium: nincs anyagcseréje és riboszómája. A sejt riboszómáival gyártatja a fehérjéit, ezért ==az élő és az élettelen határán áll==. Tippelj: hány fehérjét kódoló gén van a DNS-edben? A **bioinformatika** számítógéppel elemzi az ilyen óriási adathalmazokat.

### Feliratok
- kérdés 8: Ki olvassa még a kódot – és mennyi adat ez?
- tévhit 8: Tévhit: a vírus apró baktérium.
- vírus jel: vírus: burok + nukleinsav
- riboszóma 8: a sejt riboszómái gyártják a vírus fehérjéit
- új vírusok: új vírusok
- méret 8: vírus: # · baktérium: #
- gén kérdés: Hány fehérjét kódoló gén van benned?
- tipp 1: 2 ezer
- tipp 2: 20 ezer
- tipp 3: 200 ezer
- tipp 4: 2 millió
- gén tipp kérés: Tippelj a panel gombjaival!
- gén válasz: Kb. # fehérjét kódoló gén.
- rács cím: A DNS-ed 100 egyenlő részre osztva:
- rács magyarázat: csak kb. # kódol fehérjét; a többi szabályoz, szerkezeti szerepű, vagy még nem ismerjük
- bioinf cím: Bioinformatika: mennyi adat ez?
- bioinf számolás: # × # (4 féle betű)
- bioinf eredmény: ≈ # MB – elfér egy pendrive-on

### Adatok
- vírus mérete: 20–300 nm
- baktérium mérete: 1–5 µm
- fehérjekódoló gének: 20 ezer
- fehérjét kódoló hányad: 1–1,5 %
- egy bázispár információja: 2 bit
<!-- forrás: vírusméret – a legtöbb vírus 20–300 nm (Encyclopaedia Britannica, „virus”; néhány óriásvírus ennél nagyobb);
     baktérium 1–5 µm (a 02-elet-eredete lecke értéke). Fehérjekódoló gének: GENCODE 41-es kiadás 19 370 (ellenőrizve
     2026-12-04) → „kb. 20 ezer”. Fehérjét kódoló hányad: az exonok kb. 1,1 %-a a genomnak (J. C. Venter és mtsai, Science
     291, 1304–1351, 2001), a fehérjekódoló szakaszok kb. 1–1,5 % (International Human Genome Sequencing Consortium,
     Nature 409, 860–921, 2001; GENCODE-régiók: 1,2 %) → a terv „kevesebb mint 2 %”-a igaz, a lecke a pontosabb
     „kb. 1–1,5 %”-ot írja. Adatmennyiség: 3,1 · 10⁹ bp × 2 bit / 8 = 775 MB (számolva, tömörítés nélkül, egy példány). -->

## 9. Összefoglalás
- Tárolás: a kb. 2 méter DNS orsókra, szálba, hurkokba csomagolódik.
- Másolás: félkonzervatív – egy régi és egy új szál.
- Átírás: gén → mRNS, T helyett U.
- Fordítás: kodon → aminosav, a riboszómán.

==Ugyanazt a kódot olvassa szinte minden élőlény.==

### Feliratok
- összegzés cím: Amit megtanultunk
- ö1 cím: Tárolás
- ö1: 2 m DNS orsókon, szálban, hurkokban
- ö2 cím: Másolás
- ö2: félkonzervatív: egy régi + egy új szál
- ö3 cím: Átírás
- ö3: gén → mRNS, T helyett U
- ö4 cím: Fordítás
- ö4: kodon → aminosav a riboszómán
- ö5: Ugyanazt a kódot olvassa szinte minden élőlény – ezért gyártathatja a vírus a fehérjéit a sejt riboszómáján.
- ö6: Honnan tudjuk? Röntgenkép (1952), modell (1953), Meselson–Stahl (1958), genomszekvenálás (2001–2022).

<!-- Vitatott / bizonytalan pontok:
- A 30 nm-es kromatinszál: a klasszikus tankönyvi szint, de az élő sejtben (in situ) mért kromatin főleg szabálytalan,
  5–24 nm-es szál (Ou és mtsai 2017) – a lecke „vitatott” bélyeggel mutatja.
- A diploid genom hossza nemenként kissé eltér (férfi 6,27, nő 6,37 Gbp); a lecke a kerekített 6,3 milliárdot használja.
- A fehérjekódoló gének száma kiadásonként változik (GENCODE: kb. 19–20 ezer); a fehérjét kódoló hányad a definíciótól
  függően kb. 1–1,5 %.
- A „szinte minden élőlény” azért „szinte”: a mitokondriumokban és néhány egysejtűben a kód kissé eltér (pl. UGA = Trp).
- Az ö6 „2001–2022”: az első vázlat (2001) és a hézagmentes T2T-szekvencia (2022).
-->

<!-- Modell-egyszerűsítések és források:
- 1. lépés: logaritmikus tengely 1 µm – 1 km; a tipp és a valódi hossz aránya számolva. A teniszlabda-hasonlat számolt
  (bélyeg: „hasonlat”); a cérna rajza vázlat.
- 2. lépés: a hélix 2D-vetület (a két szál fáziseltolása jelzi a kis és a nagy árkot); a csavarulat 10,5 bp.
  A röntgenkép rajza vázlat (a valódi felvétel nem itt látható).
- 3. lépés: BioDNS.pack – a szintek áttűnése ugyanabban a léptékben (px/nm = a szint jellemző vastagságának log-
  interpolációja), a vonalzó valódi. A nukleoszómák közti szakasz (linker) 50 bp; a hurkok és a kromoszóma alakja vázlat;
  a sejtmagban rajzolt foltok a kromoszómaterületek vázlata.
- 4. lépés: replikációs villa: a vezető szál folyamatos, a követő szál 6 bp-os darabokban (a valódi Okazaki-darabok
  eukariótában kb. 100–200 nt hosszúak); a primer és az enzimek (helikáz kivételével) nincsenek rajzolva.
  Meselson–Stahl: sematikus sávok (vázlat).
- 5. lépés: a buborék kb. 12 bp, a DNS–RNS hibrid kb. 8 bp; az mRNS a DNS fölött, vele egy vonalban sorakozik, hogy a
  kódoló szállal összevethető legyen (a valóságban a polimerázból kilépve szabadon lóg). Az érett mRNS kivágódás
  (splicing) és a sapka/farok nincs a leckében.
- 6–7. lépés: a HBB első 9 kodonja (NM_000518.5). A riboszóma két kodonnyi (P- és A-hely), az E-helyről a tRNS a következő
  ciklusban távozik; a tRNS alakja vázlat. A 146 aminosavas lánc feltekeredése BioProt-vázlat (seedből).
- 8. lépés: a fertőzés lépései sematikusak (burkos vírus; a lebontás, a génkifejeződés részletei nélkül).
- Build-ellenőrzés nélküli szekvenciák: „HBB kódoló szál”, „HBB aminosavsor”, „béta-globin sor” – az L.checks() ellenőrzi.
- Levezetett számok (Python és a lecke L.checks()-e, 2026-12-04): 2,14 m; 23,9 km; 22,3 µm; 775 MB; 4,0 év; 4³ = 64.
-->
