# Egyetlen betű a hárommilliárdból – hogyan lesz belőle betegség, és miért véd a malária ellen?
tantárgy: Biológia · évfolyam: 9–10. · témakör: 7. A változékonyság molekuláris alapjai

## Közös

### Feliratok
- modell bélyeg: modell
- vázlat bélyeg: vázlat · nem méretarányos
- kitalált bélyeg: kitalált adat
- hasonlat bélyeg: hasonlat
- honnan cím: Honnan tudjuk?
- aminosav-rövidítések: Met, Val, Glu … – az aminosavak nemzetközi hárombetűs rövidítései
- HBB kódoló szál: ATG GTG CAT CTG ACT CCT GAG GAG AAG TCT GCC GTT ACT GCC CTG TGG
- HBB aminosavsor: Met-Val-His-Leu-Thr-Pro-Glu-Glu-Lys-Ser-Ala-Val-Thr-Ala-Leu-Trp
- sarlós kodon: GTG
- stop jel: stop
- allél jelek: A = ép allél (HbA), S = sarlós allél (HbS)
- ép allél: ép allél (A)
- sarlós allél: sarlós allél (S)
- allél gomb: Betű: A ↔ T
<!-- forrás (szekvenciák): NCBI RefSeq NM_000518.5 (HBB, hemoglobin subunit beta), kódoló szakasz (CDS 51..494), és a
     fehérje NP_000509.1; lekérdezve: 2026-12-04 (eutils efetch, fasta_cds_na / fasta_cds_aa). Az első 16 kodon és a
     fehérje első 16 betűje (MVHLTPEEKSAVTALW) egyezik a 03-dns-feherje lecke soraival. A sarlós allél: c.20A>T
     (ClinVar 15333: NM_000518.5(HBB):c.20A>T (p.Glu7Val)), a 7. kodon GAG → GTG.
     BUILD-ELLENŐRZÉS NINCS: a „HBB kódoló szál”, a „HBB aminosavsor” és a „sarlós kodon” sima felirat (a `seq`
     adattípus még nincs kész, terv 6.2, B1). Az összevetést a lecke L.checks()-e végzi a BioDNS.translate-tel. -->

### Adatok
- haploid genom: 3,1 milliárd bp
- diploid genom: 6,3 milliárd bp
<!-- forrás: a 03-dns-feherje lecke értékei (Piovesan és mtsai 2019; GRCh38), változatlanul. -->

## 1. Tippelj: hány betű kell a bajhoz?
A DNS-ed egy példánya kb. {haploid genom} betűből áll: kinyomtatva egy egész könyvtár. ==Hány betűnek kell megváltoznia egy súlyos betegséghez?== Tippelj a gombokkal! A **mutáció** az örökítőanyag bázissorrendjének megváltozása.

> megjegyzés: A „betű” itt egy bázispár (A–T vagy G–C).

### Feliratok
- kérdés 1: Hány betű eltérés kell egy súlyos betegséghez?
- könyvtár cím: A genomod egy példánya kinyomtatva
- könyv számolás: # betű ÷ (# betű/oldal × # oldal) ≈ # könyv
- könyv jel: egy oldal # könyv egyikéből
- tipp 1: 1 betű
- tipp 2: 100 betű
- tipp 3: 10 000 betű
- tipp kérés: Tippelj a panel gombjaival!
- válasz: Elég egyetlen betű: A helyett T.
- tipp jó: Jó tipp!
- tipp rossz: Kevesebb is elég!
- válasz 2: Ez a betű a sarlósejtes betegség oka. A következő lépésekben megnézzük, hogyan lesz a betűből betegség.
- tipp gomb 1: 1 betű
- tipp gomb 2: 100 betű
- tipp gomb 3: 10 000 betű

### Adatok
- betű egy oldalon: 3000
- oldal egy könyvben: 500
<!-- kitalált példa: egy sűrűn szedett könyvoldal kb. 3000 karakter, egy vastag könyv 500 oldal – hasonlat (bélyeg:
     „hasonlat”). Számolva (2026-12-04): 3,1 · 10⁹ / (3000 × 500) = 2067 könyv. -->

## 2. A betű: GAG helyett GTG
A hemoglobin β-láncának génjében (*HBB*) a 20. betű A helyett T, így a 7. kodon GAG helyett GTG. A kódnap szerint (03. lecke) ==a glutaminsav (Glu) helyére valin (Val) kerül==: töltött, vízkedvelő helyett víztaszító. A régi név Glu6Val, a mai p.Glu7Val: ma a kezdő metionint is számoljuk.

### Feliratok
- kérdés 2: Melyik betű változott?
- gén jel: a β-globin génje (HBB), kódoló szál, 5′→3′
- mai számozás: mai számozás
- régi számozás: hagyományos
- csere jel: c.20A>T: GAG → GTG
- aa Glu: glutaminsav
- aa Val: valin
- töltött: töltött, vízkedvelő
- víztaszító: víztaszító
- jelölés: hagyományos név: Glu6Val · mai: p.Glu7Val
- pauling: Pauling és munkatársai (#): a sarlós hemoglobin elektromos töltése más – „molekuláris betegség”.
- ingram: Ingram (#): a két hemoglobin egyetlen aminosavban tér el – Glu helyett Val.

### Adatok
- Pauling-cikk éve: 1949
- Ingram-felfedezés éve: 1957
<!-- forrás: L. Pauling, H. A. Itano, S. J. Singer, I. C. Wells: Sickle cell anemia, a molecular disease, Science 110,
     543–548 (1949). V. M. Ingram: Gene mutations in human haemoglobin: the chemical difference between normal and
     sickle cell haemoglobin, Nature 180, 326–328 (1957) (az előzmény: Nature 178, 792–794, 1956 – egy peptid eltér).
     Számozás: a ClinVar és a HGVS a kezdő metionint is számolja (p.Glu7Val); a hagyományos „β6” a kész láncon
     számol, amelyből a Met lehasad (Glu6Val). Ellenőrizve: 2026-12-04. -->

## 3. Fel a szinteken: egy betű öt emeleten
Kövesd a hibát felfelé! Oxigénszegény helyen a valin ==ragacsos, víztaszító foltja összetapasztja a hemoglobinokat== hosszú szálakká. Ezek sarlóvá torzítják a vörösvérsejtet; a merev sarlók elzárják a hajszálereket. Válts vissza a betűn: minden szint visszaáll!

> megjegyzés: Kattints a lift egy szintjére!

### Feliratok
- kérdés 3: Egy betű – öt szint
- szint 1: 1. DNS
- szint 2: 2. aminosav
- szint 3: 3. fehérje
- szint 4: 4. sejt
- szint 5: 5. szerv
- n1 ép: GAG: glutaminsav
- n1 S: GTG: valin
- n2 ép: töltött, vízkedvelő
- n2 S: víztaszító folt
- n3 ép: a hemoglobinok külön úsznak
- n3 S: láncba állnak (oxigénszegény helyen)
- n4 ép: rugalmas korong · kb. #
- n4 S: merev sarló · kb. #
- n5 ép: átjutnak a hajszálérben
- n5 S: elakadnak: elzáródás, fájdalom
- ragacsos folt: ragacsos, víztaszító folt
- emelet csúszka: emelet
- élettartam: élettartam

### Adatok
- vörösvérsejt élettartama: 120 nap
- sarlós sejt élettartama: 10–20 nap
<!-- forrás: a vörösvérsejt átlagos élettartama kb. 120 nap; a sarlósejtes betegségben kb. 10–20 nap (D. C. Rees, T. N.
     Williams, M. T. Gladwin: Sickle-cell disease, Lancet 376, 2018–2031, 2010; G. J. Kato és mtsai: Sickle cell disease,
     Nat. Rev. Dis. Primers 4, 18010, 2018). A polimerizáció: dezoxi-HbS-ben a β6 valin egy szomszéd molekula β-láncának
     víztaszító zsebébe (Phe85, Leu88) illeszkedik, 14 szálas rostok épülnek (Kato 2018). Lekérdezve: 2026-12-04. -->

## 4. Tévhit: minden mutáció káros?
Tippelj: melyik a legsúlyosabb – néma csere, aminosavcsere vagy egy betű kiesése? Válassz példát, és told el a csúszkával! ==Kiesés vagy beékelődés után eltolódik a leolvasási keret==: onnan minden aminosav más. A DNS-ednek csak {fehérjét kódoló hányad} kódol fehérjét, így a legtöbb mutáció semleges.

### Feliratok
- kérdés 4: Mi történik, ha máshol változik egy betű?
- tévhit 4: Tévhit: minden mutáció káros.
- sor ép: ép
- sor mutáns: mutáns
- fajta néma: néma: ugyanaz az aminosav
- fajta aminosavcsere: aminosavcsere: egy aminosav más
- fajta stop: stop: a lánc itt véget ér
- fajta kereteltolódás: kereteltolódás: onnan minden más
- fajta keretben: keretben: egy aminosav kiesik vagy betoldódik
- fajta azonos: nincs változás
- valódi sarló: valódi eset: HbS – sarlósejtes betegség
- valódi talasszémia: valódi eset: β-talasszémia – nem készül működő β-lánc
- rangsor cím: Tippelj előbb: melyik a legsúlyosabb?
- rangsor 1: Kereteltolódás vagy korai stop a gén elején: nem készül működő fehérje.
- rangsor 2: Aminosavcsere: ártalmatlantól a súlyosig – azon múlik, hol és mire cserél.
- rangsor 3: Néma csere: többnyire semmi sem változik.
- kódoló sáv: a DNS-ed: csak kb. # kódol fehérjét
- hely csúszka: hely (betű a kódoló szálon)
- művelet 0: csere
- művelet 1: beékelődés
- művelet 2: kiesés
- minta néma: néma példa
- minta sarló: sarlósejtes
- minta stop: stop példa
- minta kiesés: talasszémia
- mutáció helye: #. betű

### Adatok
- fehérjét kódoló hányad: 1–1,5 %
<!-- forrás: a 03-dns-feherje lecke értéke (IHGSC 2001; Venter és mtsai 2001; GENCODE). A példák: a néma (c.9T>C, CAT →
     CAC, His → His) és a stop (c.25A>T, AAG → TAG) a modell próbaesetei, nem ismert betegség-allélként szerepelnek
     (kitalált példa); a sarlós c.20A>T (ClinVar 15333), a talasszémia c.20delA („codon 6 (−A)”, β⁰-talasszémia,
     ITHANET IthaID 57, HbVar; ellenőrizve 2026-12-04). A kiesés 1 bázisos; a csúszkákkal bármely hely kipróbálható. -->

## 5. Honnan jön a hiba – és ki javítja?
Mutációt okozhat **másolási hiba**, UV-sugárzás (két szomszédos T összekapcsolódik), vegyi anyag (például a dohányfüst egyes összetevői) és ionizáló sugárzás (Fizika 9–10/11). Ezek a **mutagén**ek. ==A javítóenzimek a hibák szinte mindegyikét kijavítják.== Kapcsold be a javítási lépcsőket: hány hiba marad egy teljes másolás után?

### Feliratok
- kérdés 5: Honnan jön a hiba – és ki javítja?
- ok 1: másolási hiba: rossz pár
- ok 2: UV-sugárzás: timin-dimer
- ok 3: vegyi anyag: pl. dohányfüst
- ok 4: ionizáló sugárzás: száltörés
- rossz pár: G–T: rossz pár
- dimer jel: T=T: összekapcsolódott
- vegyi jel: rátapadt molekula
- törés jel: mindkét szál eltört
- javítás cím: Hibák egy teljes másolásban
- javítás alap: # bázispár másolása
- lépcső 1: 1. csak a polimeráz: 1 hiba / # betű
- lépcső 2: 2. + önellenőrzés: # × kevesebb hiba
- lépcső 3: 3. + hibajavítás: # × kevesebb hiba
- javítás eredmény: ≈ # hiba
- javítás eredmény 2: kevesebb, mint 1 hiba
- tengely hibák: hiba / másolás
- új mutáció: Mégis: minden gyerek kb. # új mutációval születik (# × #) – a legtöbbjük semleges.
- javítás csúszka: javítási lépcsők
- lépcső név 0: csak polimeráz
- lépcső név 1: + önellenőrzés
- lépcső név 2: + hibajavítás

### Adatok
- polimeráz pontossága: 100 ezer
- önellenőrzés szorzója: 100
- hibajavítás szorzója: 1000
- új mutációk aránya: 1,2 · 10^−8
<!-- forrás: B. Alberts és mtsai: Molecular Biology of the Cell, 6. kiadás, 5-1. táblázat (E. coli): a polimeráz
     bázisválasztása kb. 1 hiba / 10⁵ nukleotid, a 3′→5′ exonukleázos önellenőrzés kb. 100-szoros, a szálirányított
     hibajavítás (mismatch repair) kb. 1000-szeres javulás → összesen kb. 1 / 10¹⁰. Az emberi sejtre ugyanez a
     nagyságrend; a lecke ezt a három lépcsőt használja (modell). Számolva (2026-12-04): 6,3 · 10⁹ / 10⁵ = 63 000;
     / 100 = 630; / 1000 = 0,63 hiba másolásonként.
     Új (de novo) mutációk: A. Kong és mtsai, Nature 488, 471–475 (2012): kb. 1,2 · 10⁻⁸ nukleotidonként és
     nemzedékenként → 1,2 · 10⁻⁸ × 6,3 · 10⁹ ≈ 76 → „kb. 75” (számolva; a mért átlag apai életkortól függően
     kb. 50–80). Lekérdezve: 2026-12-04. -->

## 6. Miért maradt fenn? A malária
A **hordozó** (egy ép és egy sarlós allél) általában egészséges, és ritkábban betegszik meg súlyosan maláriában. Ahol malária van, ==a hordozók előnye fenntartja a sarlós allélt==, bár a két sarlós allélt öröklők betegek. Állítsd a malária erősségét, vagy szüntesd meg a maláriát!

### Feliratok
- kérdés 6: Miért nem tűnt el a sarlós allél?
- tábla cím: genotípus és szaporodási siker
- AA leírás: két ép allél: maláriára érzékenyebb
- AS leírás: hordozó: védettebb, általában egészséges
- SS leírás: két sarlós allél: sarlósejtes betegség
- fitnesz AA: 1 − s = #
- fitnesz AS: 1
- fitnesz SS: 1 − t = #
- egyensúly cím: Egyensúly (a modellből számolva)
- egyensúly képlet: s / (s + t) = # / (# + #)
- egyensúly eredmény: ≈ # % S allél
- egyensúly nincs: s = 0: nincs egyensúly, az S lassan ritkul
- nemzedék tengely: nemzedék
- S tengely: az S allél gyakorisága
- egyensúly jel: egyensúly: # %
- malária vége jel: a malária megszűnik
- marad görbe: a malária marad
- megszűnik görbe: a malária megszűnik
- most jel: # %
- allison: Allison (#, Uganda): a hordozó gyerekek vérében ritkábban volt sok maláriaparazita.
- williams: Williams és munkatársai (#, Kenya): hordozóknál kb. # %-kal ritkább a súlyos malária.
- érintettek: Ma kb. # ember él sarlósejtes betegséggel (#), főleg ott, ahol a malária régóta gyakori.
- nemzedék csúszka: nemzedék
- s csúszka: a malária erőssége (s)
- marad gomb: malária marad
- megszűnik gomb: malária megszűnik

### Adatok
- fitnesz s: 0,1
- fitnesz t: 0,8
- kezdő gyakoriság: 0,01
- malária vége: 60
<!-- kitalált példa: s, t és a kezdő gyakoriság a terv kitalált paraméterei (bélyeg: „modell”, „kitalált adat”). A modell:
     fitnesz AA = 1 − s, AS = 1, SS = 1 − t; nemzedékenként q' = (pq + q²(1 − t)) / (p²(1 − s) + 2pq + q²(1 − t)).
     Az egyensúly q* = s / (s + t) = 0,1 / 0,9 ≈ 0,111 (számolva, 2026-12-04; a szimuláció a 60. nemzedékre 0,109-ig, a
     120.-ra 0,111-ig jut). A malária megszűnése után (s = 0) a 120. nemzedékre kb. 0,018. -->
- Allison-cikk éve: 1954
- Williams-tanulmány éve: 2005
- súlyos malária elleni védelem: 90 %
- érintettek száma: 7,7 millió
- érintettek éve: 2021
<!-- forrás: A. C. Allison: Protection afforded by sickle-cell trait against subtertian malarial infection, Br. Med. J. 1,
     290–294 (1954) – Uganda (a részletes számokat a cikk teljes szövegéből a lektor ellenőrizze). T. N. Williams és mtsai:
     Sickle cell trait and the risk of Plasmodium falciparum malaria and other childhood diseases, J. Infect. Dis. 192,
     178–186 (2005), Kenya, Kilifi: „almost 90%” védelem a súlyos malária ellen (50 % az enyhe, 75 % a kórházi felvétellel
     járó malária ellen). GBD 2021 Sickle Cell Disease Collaborators, Lancet Haematol. 10, e585–e599 (2023): 2021-ben
     7,74 millió érintett (6,51–9,2 millió), 515 ezer érintett újszülött. Lekérdezve: 2026-12-04. -->

## 7. Kijavítható? Génszerkesztés
A **génszerkesztés** célzottan módosítja a DNS-t. A Cas9 enzimet egy 20 betűs vezető RNS viszi a helyére: ==csak ott vág, ahol minden betű egyezik==. Charpentier és Doudna ezért kapott Nobel-díjat ({CRISPR Nobel-díj éve}). Az első engedélyezett ilyen terápia ({első engedély éve}) egy kapcsolót állít át: újra termelődik a magzati hemoglobin, amely nem sarlósodik.

### Feliratok
- kérdés 7: Kijavítható? CRISPR–Cas9
- tévhit 7: Tévhit: a génszerkesztés = klónozás.
- célszakasz: ATCGGACCGACCTGAGTCAAGCTTCGATAGGTC
- vezető szekvencia: GACCUGAGUCAAGCUUCGAU
- vezető jel: vezető RNS (20 betű)
- cas9 jel: Cas9 enzim
- pam jel: NGG: itt kapaszkodik meg
- egyezés: egyezés: # / 20
- vág jel: teljes egyezés: vág!
- nem vág: nem vág
- t1: 1. Vérképző őssejtek a beteg véréből
- t2: 2. CRISPR a laborban: a magzati hemoglobin „fékje” kikapcsol
- t3: 3. Kemoterápia után vissza a csontvelőbe
- t4: 4. Magzati hemoglobin: nem sarlósodik
- terápia cím: Az első engedélyezett CRISPR-terápia
- engedély: Engedély: Egyesült Királyság #, USA #, EU #
- nobel: Kémiai Nobel-díj #: Emmanuelle Charpentier és Jennifer Doudna
- klón: Klónozás: egy egész élőlény genetikai másolata. Génszerkesztés: néhány betű célzott módosítása.
- terhelő: megterhelő kezelés, ma kevés helyen elérhető
- helyzet csúszka: a vezető RNS helyzete
- újra gomb: Újra

### Adatok
- CRISPR Nobel-díj éve: 2020
- első engedély éve: 2023
- MHRA engedély: 2023. november 16.
- FDA engedély: 2023. december 8.
- EU engedély: 2024. február 9.
<!-- forrás: Nobel Prize in Chemistry 2020, E. Charpentier és J. A. Doudna, „for the development of a method for genome
     editing” (nobelprize.org); M. Jinek és mtsai, Science 337, 816–821 (2012). Az első engedélyezett CRISPR-terápia
     (exagamglogene autotemcel, exa-cel; a márkanevet a lecke a szerkesztői elv szerint nem írja ki): MHRA (Egyesült
     Királyság) 2023. november 16. (gov.uk sajtóközlemény, 12 év felett); FDA 2023. december 8. („the first
     FDA-approved therapy utilizing CRISPR/Cas9”, fda.gov); EU: feltételes forgalombahozatali engedély 2024. február 9.
     (EMA EPAR). Mechanizmus: a beteg saját CD34⁺ vérképző őssejtjeiben a BCL11A gén vörösvérsejt-specifikus erősítő
     (enhancer) szakaszát szerkesztik (+58, GATA1-kötőhely; Frangoul és mtsai, NEJM 384, 252–260, 2021); a BCL11A a
     magzati (γ-) globin elnyomója, ezért kiesése után a magzati hemoglobin (HbF) újra termelődik. A visszaadás előtt
     mieloablatív kemoterápia (buszulfán) kell. Ellenőrizve: 2026-12-04.
     A célszakasz és a vezető RNS kitalált (bélyeg: „kitalált adat”); a PAM (NGG) és a vágáshely (a PAM előtt 3 bázissal)
     a SpCas9 valódi szabálya. Egyszerűsítés: a vezető RNS a valóságban a másik szálhoz kötődik; betűi a felső
     (célszakasz-) szál betűivel egyeznek (U = T), ezért a rajz azt a szálat veti össze vele. -->

## 8. Szabad-e? Érvek mindkét oldalon
A **bioetika** az élettudományok erkölcsi kérdéseivel foglalkozik. Itt nincs „helyes válasz”: ==válaszd szét a tényt és az értékkérdést==. A tény ellenőrizhető, az értékkérdésben érvek ütköznek. Nézd meg a két kártyát, és vitassátok meg: ki dönthet, mekkora kockázat fogadható el, és kire hat a döntés?

### Feliratok
- kérdés 8: Szabad-e? Tény és értékkérdés
- kártya ember: Ember: testi sejt vagy ivarvonal
- kártya gmo: Növények: génmódosítás
- tény címke: Tény
- mellette címke: Érv mellette
- ellene címke: Érv ellene
- kérdés címke: Értékkérdés
- testi cím: Testi sejt szerkesztése
- testi tény: Csak a kezelt beteget érinti, utódaira nem öröklődik. 2023 óta engedélyezett terápia is van.
- testi mellette: Súlyos betegséget gyógyíthat, és az érintett maga dönthet róla.
- testi ellene: Megterhelő és drága; a hosszú távú hatásait még kevés ideje figyelik.
- ivar cím: Ivarvonal szerkesztése (embrió, ivarsejt)
- ivar tény: 2018-ban egy kutató ikrek embrióin szerkesztett egy gént. A tudományos közösség elítélte, a kutatót 2019-ben börtönre ítélték.
- ivar mellette: Egy súlyos örökletes betegség eltűnhetne a családból.
- ivar ellene: A születendő gyerek nem egyezhet bele; a nem szándékolt változások is öröklődnek.
- ember kérdés: Hol a határ gyógyítás és „javítás” között – és ki húzza meg?
- bt cím: Bt-kukorica
- bt tény: Egy baktériumgén fehérjéje bizonyos kártevő hernyókat elpusztít.
- arany cím: Aranyrizs
- arany tény: Béta-karotint termel – ebből lesz az A-vitamin.
- gmo mellette: Kevesebb rovarirtó szer kellhet; az A-vitamin-hiány ellen segíthet.
- gmo ellene: Ellenálló kártevők jelenhetnek meg; hathat más élőlényekre is; a vetőmag szabadalmaztatható.
- alaptörvény: Magyarország Alaptörvénye, XX. cikk (2): „…genetikailag módosított élőlényektől mentes mezőgazdasággal…”
- tévhit 8: Tévhit: a GMO-étel génjei beépülnek a sejtjeinkbe.
- tévhit 8 válasz: Minden étel tartalmaz DNS-t; az emésztés a GMO-étel DNS-ét is ugyanúgy lebontja.
- gmo kérdés: Ki döntsön: a kutatók, a gazdák, a vásárlók vagy a törvényhozók?
- ember gomb: Ember: testi ↔ ivarvonal
- gmo gomb: GMO-növények

<!-- forrás: He Jiankui 2018 novemberében jelentette be a CCR5 génben szerkesztett ikrek születését; a sencseni bíróság
     2019. december 30-án 3 év börtönre ítélte (NPR, MIT Technology Review, 2019-12-30); a tudományos közösség (pl. a
     Second International Summit on Human Genome Editing szervezőbizottsága, 2018) elítélte. A Bt-kukorica a Bacillus
     thuringiensis Cry-fehérjéjét termeli (pl. a kukoricamoly hernyója ellen); az aranyrizs béta-karotint termel
     (provitamin A). Magyarország Alaptörvénye XX. cikk (2) (njt.jog.gov.hu, lekérdezve 2026-12-04), teljes szövege:
     „Az (1) bekezdés szerinti jog érvényesülését Magyarország genetikailag módosított élőlényektől mentes
     mezőgazdasággal, az egészséges élelmiszerekhez és az ivóvízhez való hozzáférés biztosításával, a munkavédelem és
     az egészségügyi ellátás megszervezésével, a sportolás és a rendszeres testedzés támogatásával, valamint a környezet
     védelmének biztosításával segíti elő.” A lecke szó szerinti részletet idéz. GMO-DNS az emésztésben: WHO, Frequently
     asked questions on genetically modified foods (2014) – a géntranszfer a GM-élelmiszerből az emberi sejtekbe nem
     valószínű. A „Tény” sorok ellenőrizhető állítások, a „mellette/ellene” sorok a vitában gyakori érvek, nem a lecke
     állásfoglalása. -->

## 9. Összefoglalás
- Betű: GAG → GTG (c.20A>T), Glu → Val.
- Fehérje: víztaszító folt, láncba álló hemoglobin.
- Sejt és szerv: sarló, elzáródás.
- Populáció: a hordozó védettebb a malária ellen.
- Technológia: génszerkesztés – és a vita róla.

==Egy betű öt szinten át hat – és a környezet dönti el, előny vagy hátrány.==

### Feliratok
- összegzés cím: Amit megtanultunk
- ö1: betű
- ö1 x: GAG → GTG
- ö2: aminosav
- ö2 x: Glu → Val
- ö3: fehérje
- ö3 x: ragacsos folt, láncok
- ö4: sejt
- ö4 x: korong → sarló
- ö5: szerv
- ö5 x: elzáródó hajszálér
- ö6: populáció
- ö6 x: malária: hordozó-előny
- ö7: technológia
- ö7 x: CRISPR – és a vita
- ö fő: Egy betű öt szinten át hat – és a környezet dönti el, előny vagy hátrány.
- idővonal pauling: molekuláris betegség
- idővonal allison: malária-védelem
- idővonal ingram: Glu → Val
- idővonal crispr: CRISPR–Cas9
- idővonal nobel: Nobel-díj
- idővonal terápia: első terápia

### Adatok
- CRISPR-módszer éve: 2012
<!-- forrás: M. Jinek, K. Chylinski, I. Fonfara, M. Hauer, J. A. Doudna, E. Charpentier: A programmable dual-RNA-guided
     DNA endonuclease in adaptive bacterial immunity, Science 337, 816–821 (2012). -->

<!-- Vitatott / bizonytalan pontok:
- Allison 1954: a lecke csak a minőségi eredményt mondja ki (Uganda, a hordozó gyerekekben ritkábban sok parazita); a
  cikk teljes szövegét nem tudtuk megnyitni – a lektor ellenőrizze a megfogalmazást.
- A hordozók „általában egészségesek”: szélsőséges helyzetben (súlyos kiszáradás, nagy magasság) ritkán panaszt
  okozhat – a lecke ezt nem részletezi.
- A malária–sarlósejt térbeli egybeesése földrajzi (Afrika egyes részei, a Földközi-tenger vidéke, India), nem
  népcsoporthoz kötött; a lecke csak „ahol a malária régóta gyakori” alakban mondja.
- Bioetika: a „mellette / ellene” érvek a nyilvános vitában gyakori érvek, nem a lecke álláspontja; a GMO-kártya
  vetőmag-szabadalmi érve gazdasági, nem biológiai érv.
- Az első CRISPR-terápia ára és elérhetősége: egy semleges mondat („megterhelő, ma kevés helyen elérhető”).
-->

<!-- Modell-egyszerűsítések és források:
- 1. lépés: könyvtár-hasonlat (3000 betű/oldal, 500 oldal/könyv – kitalált kerekítés), számolva: 2067 könyv.
- 2–3. lépés: a létra 2D-vetület; a hemoglobin és a lánc BioProt-vázlat (alegységek, ragacsos folt), nem a valódi
  térszerkezet; a rostot egyetlen láncként rajzoljuk (valójában 14 szálas rost). A sejtek BioCell-sziluettek, a hajszálér
  vázlat (nem méretarányos). A „szerv” szint az elzáródó hajszálér; a betegség tünetei közül a lecke csak a fájdalmas
  elzáródást és a rövidebb élettartamot (vérszegénység) mutatja.
- 4. lépés: a szerkesztő a BioDNS.mutate / kind / translate függvényeit használja a HBB első 16 kodonján; a stop utáni
  aminosavak halványak. A néma (c.9T>C) és a stop (c.25A>T) példa kitalált (nem ismert betegség-allél).
- 5. lépés: a hibaarány-lépcsők E. coliban mért nagyságrendek (Alberts, 5-1. táblázat); az okok rajza vázlat.
- 6. lépés: determinisztikus, egylókuszos szelekciós modell kitalált paraméterekkel (s = 0,1; t = 0,8; q₀ = 0,01;
  a malária a 60. nemzedéknél szűnik meg, ha a diák így választja); nincs sodródás, vándorlás, és a Hardy–Weinberg-arány
  nincs kirajzolva (az a 09. lecke témája).
- 7. lépés: a célszakasz és a vezető RNS kitalált; a vágás helye (a PAM előtt 3 bázissal) valódi szabály.
- Build-ellenőrzés nélküli szekvenciák: „HBB kódoló szál”, „HBB aminosavsor”, „sarlós kodon”, „célszakasz”, „vezető
  szekvencia” – az L.checks() ellenőrzi.
- Levezetett számok (Python és L.checks(), 2026-12-04): 2067 könyv; 63 000 / 630 / 0,63 hiba; kb. 75 új mutáció;
  q* = 0,111.
-->

<!-- Szakmai ellenőrzés: orvosgenetikus vagy biológiatanár, dátum: –, ajánlás verziója: – (még nincs lektorálva: a
     sarlósejtes betegség leírása és nyelve (2–3. lépés, „érintett”, „hordozó”), a hordozók egészségére vonatkozó mondat,
     Allison 1954 és Williams 2005 megfogalmazása, az első CRISPR-terápia leírása (6–7. lépés), a bioetikai kártyák
     kiegyensúlyozottsága, a He Jiankui-mondat és az Alaptörvény-idézet (8. lépés)) -->
