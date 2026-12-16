# Hány éves Ötzi? – exponenciális folyamat, exponenciális egyenlet, illesztés
tantárgy: Matematika · évfolyam: 11–12. · témakör: 5. Exponenciális folyamatok vizsgálata

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/matematika-11-12/05-radiokarbon.md
  A vászon minden számolt értékét (arány, idő, évszám, küszöbidő, illesztés, hűlési idő) a lecke maga számolja
  az alábbi adatokból. Az „eredmény” jellegű adatokat (mért arány, modell szerinti kor, modell halálév, 1 % ideje,
  iható idő) ellenőrzi, és eltérésnél piros hibasávot mutat. A panelszöveg képleteiben a számok szó szerint állnak:
  ha egy adatot átírsz, a hozzá tartozó szöveget is írd át.
  Jelölés: log_2 = 2-es alapú logaritmus (a kerettanterv nem tanítja az e számot és az ln-t – a radiokarbon-irodalom
  e-alapú képletét a lecke 2-es alapra írja át, lásd a Matematikai ellenőrzést).
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: Modell
- magyarázat felirat: Magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- modell bélyeg: modell
- kitalált bélyeg: kitalált adat
- mérés bélyeg: mérés
- szimulált bélyeg: szimulált mérés
- tengely év: t (év)
- tengely hányad: megmaradt hányad
- év egység: év
- idő csúszka: eltelt idő, t (év)
- Kr. e. felirat: Kr. e. #

### Adatok
- felezési idő: 5730 év
<!-- forrás: Godwin, H. (1962): Half-life of radiocarbon. Nature 195, 984 – „5730 ± 40 év” (a régóta használt, a tankönyvekben
     és a fizika 9–10/11 leckében is szereplő érték); a mai értékelés 5700 ± 30 év (lásd „mai felezési idő”). Lekérdezve: 2026-12-16 -->

## 1. Tippelj: mennyi maradt?
Ötzi, a jégember holttestét {megtalálás} találták meg az Alpokban. Halála óta több mint {tipp idő} telt el.

A szén kis része radioaktív **szén-14**. Amíg Ötzi élt, a táplálékkal folyamatosan pótolta; halála után már csak fogyott. ==Hányad része maradhatott meg?==

> megjegyzés: Előbb szavaztasd meg az osztályt, csak utána kattints!

### Feliratok
- tipp kérdés: Mennyi szén-14 marad # év alatt?
- tipp 90: kb. 90 %
- tipp 55: kb. 55 %
- tipp 10: kb. 10 %
- atomok cím: szén-14 atomok (szemléltetés: 100 db)
- eltelt idő: eltelt idő:
- megmaradt: megmaradt:
- halál pillanata: a halál pillanatában: 100 %
- jégember: Ötzi, a jégember

### Adatok
- megtalálás: 1991. szeptember 19.
<!-- forrás: Dél-tiroli Régészeti Múzeum, „The discovery”: „On 19 September 1991, German holidaymakers Erika und Helmut Simon
     discovered a human corpse … at 3210 m above sea level near Tisenjoch/Giogo di Tisa” – https://www.iceman.it/en/the-discovery/ ,
     lekérdezve: 2026-12-16 -->
- tipp idő: 5000 év
<!-- forrás: kerekítés lefelé – a múzeum szerint „over 5300 years ago” (https://www.iceman.it/en/the-iceman/), a kalibrált
     radiokarbon-kor Kr. e. 3359–3105 (Bonani és mtsai 1994, lásd a 4. lépést); lekérdezve: 2026-12-16 -->

## 2. A modell: minden T alatt a felére
A **felezési idő** (`T`) alatt a szén-14 mennyisége a felére csökken. Így `t` év után:

képlet: N(t) = N_0 · (1/2)^(t/T)

Ez **exponenciális függvény**: a változó a kitevőben van. ==Egyenlő idő alatt mindig ugyanannyiszorosára csökken.== A szén-14-é {felezési idő}.


### Feliratok
- felére: · 1/2
- táblázat idő: t (év)
- táblázat hányad: N/N₀
- ugyanannyiszor: minden T alatt · 1/2

## 3. Visszafelé: az ismeretlen a kitevőben
Most az időt keressük. Ötzi mintáiban a szén-14 a kezdeti `0,5676`-szorosára fogyott:

képlet: (1/2)^(t/5730) = 0,5676

Ez **exponenciális egyenlet**. A **logaritmus** segít: `log_2 b` az a kitevő, amelyre 2-t emelve *b*-t kapunk. ==Így `t = T · log_2(N_0/N)`.== Ellenőrizd behelyettesítéssel!

### Feliratok
- arány csúszka: mért arány, N/N₀ (%)
- vízszintes: mért arány
- megoldás felirat: megoldás:
- ellenőrzés: ellenőrzés (behelyettesítés):
- levezetés cím: Megoldás a logaritmus definíciójával
- honnan arány: a labor közléséből visszaszámolva

### Adatok
- mért arány: 0,5676
<!-- forrás: saját számolás a laborközlésből: a „konvencionális radiokarbon-kor” definíció szerint a Libby-féle 5568 éves
     felezési idővel számol, így az arány 2^(−4550/5568) ≈ 0,567 59 → 0,5676 (Stuiver, M. – Polach, H. A. 1977: Discussion:
     reporting of 14C data. Radiocarbon 19(3): 355–363; a Bonani-cikk is erre hivatkozik). Lekérdezve: 2026-12-16 -->
- modell szerinti kor: 4682 év
<!-- forrás: saját számolás – 5730 · log_2(1/0,5676) ≈ 5730 · 0,8171 ≈ 4682 év (a lecke kiszámolja és ellenőrzi) -->

## 4. Ötzi: modell és valóság
A radiokarbon-kort **1950-től** visszafelé számolják. A modell szerint Ötzi {modell halálév} körül halt meg, a kalibrált kor szerint {halál legkorábban} és {halál legkésőbb} között.

==A modell állandó kezdeti szén-14-szintet feltételez – de a levegőé ingadozott.== Ezért kalibrálnak, évgyűrűk alapján.

### Feliratok
- libby gomb: T = 5568 (Libby, 1950-es évek)
- godwin gomb: T = 5730 (Godwin, 1962)
- mai gomb: T = 5700 (mai értékelés)
- idővonal cím: Mikor halt meg Ötzi?
- kalibrált sáv: kalibrált kor (95 %)
- modell pont: modell, T = # év
- eltérés: eltérés: # év
- nem életkor: a halála óta eltelt idő – nem az életkora
- mától: ma (#): # – # éve
- több szén: ha csak ez okozná: akkor # – # %-kal több szén-14 volt a levegőben
- T hatása: a T választása: legfeljebb # év
- radiokarbon-kor felirat: a labor közlése: # év BP („before present” = 1950 előtt)

### Adatok
- radiokarbon-kor: 4550 év
<!-- forrás: Bonani, G. és mtsai (1994): AMS 14C age determinations of tissue, bone and grass samples from the Ötztal Ice Man.
     Radiocarbon 36(2): 247–250, https://doi.org/10.1017/S0033822200040534 – „The mean of all of our measurements is
     4550 ± 27 BP.” Kutschera és mtsai (2014, Radiocarbon 56(3): 923–947) több labor összevont értékét 4550 ± 19 BP-nek
     adja (keresési kivonatból, a teljes cikket nem sikerült megnyitni). Lekérdezve: 2026-12-16 -->
- modell halálév: Kr. e. 2733
<!-- forrás: saját számolás – 1950 − 4682 = −2732 (csillagászati év) → Kr. e. 2733 (0. év nincs); a lecke ellenőrzi -->
- halál legkorábban: Kr. e. 3359
<!-- forrás: Bonani és mtsai (1994), a 4550 ± 27 BP kalibrálása (CalibETH, 2σ): 3359–3294 BC (33 %), 3277–3268 BC (1 %),
     3239–3105 BC (66 %) – „Thus, the Ice Man lived during the Late Neolithic, between 3359 and 3105 BC.” Kutschera és mtsai
     (2014): 3370–3100 BC (95,4 %); az IntCal20-szal újraszámolt érték is ebbe a sávba esik. Lekérdezve: 2026-12-16 -->
- halál legkésőbb: Kr. e. 3105
<!-- forrás: Bonani és mtsai (1994), mint fent -->
- BP nullpont: 1950
<!-- forrás: Stuiver – Polach (1977), Radiocarbon 19(3): 355–363 – a BP („before present”) 1950-től számít -->
- mai felezési idő: 5700 év
<!-- forrás: LNE-LNHB/CEA Table de Radionucléides, C-14: „T1/2 = 5700 (30) a” – http://www.lnhb.fr/nuclides/C-14_tables.pdf ;
     az NNDC/ENSDF értékelése ugyanez (5700 ± 30 év). Lekérdezve: 2026-12-16 -->
- Libby felezési ideje: 5568 év
<!-- forrás: Stuiver – Polach (1977): a konvencionális radiokarbon-kor a Libby-féle 5568 éves felezési idővel számol -->
- mostani év: 2026
<!-- forrás: a lecke készítésének éve (frissítendő) – a „hány éve” átváltáshoz -->

## 5. Meddig használható a módszer?
Tegyük fel: 1 % alatt már nem mérhető pontosan. Mikor jön ez el?

képlet: (1/2)^(t/5730) < 0,01

Az `(1/2)^x` függvény **csökkenő**, ezért a logaritmus után megfordul a reláció: ==`t > 5730 · log_2 100 ≈ 38 069` év.== Dinoszauruszcsontra ({dinoszaurusz kora}) használhatatlan.

### Feliratok
- küszöb csúszka: mérési küszöb (%)
- küszöb vonal: küszöb
- megoldáshalmaz: itt már a küszöb alatt
- nagyító: nagyítás: 0–10 %
- dino cím: Tévhit: „a dinoszaurusz is datálható”
- dino felezések: # év = # felezési idő
- dino maradék: maradék: kb. 10^(−#) rész
- dino más módszer: ehhez hosszabb felezési idejű izotóp kell (pl. urán–ólom)

### Adatok
- egy százalék ideje: 38 069 év
<!-- forrás: saját számolás – 5730 · log_2 100 = 5730 · 6,6439 ≈ 38 069 év (a lecke kiszámolja és ellenőrzi) -->
- dinoszaurusz kora: 66 millió év
<!-- forrás: ICS International Chronostratigraphic Chart (v2023/09): a kréta–paleogén határ 66,0 millió éve –
     https://stratigraphy.org/chart (közismert; a lecke csak a nagyságrendet használja). Lekérdezve: 2026-12-16 -->

## 6. Tévhit: két felezési idő, és elfogy?
Sokan így képzelik: ha `T` alatt a fele bomlik el, `2T` alatt az egész. Ez **lineáris** fogyás lenne: egyenlő idő alatt ugyanannyi.

==Valójában minden `T` alatt a *maradék* fele bomlik el==: `2T` után 25 % marad, nem 0. Az `(1/2)^(t/T)` sosem 0.

> megjegyzés: A bomlás fizikája: fizika 9–10., „Mikor bomlik el ez az atom?”.

### Feliratok
- lineáris felirat: lineáris: −50 % minden T alatt
- exponenciális felirat: exponenciális: · 1/2 minden T alatt
- elfogyott: 2T után: 0 %?
- ellenpélda: 2T után valójában: 25 %
- lineáris oszlop: lineáris
- exponenciális oszlop: exponenciális
- sosem nulla: sosem 0

## 7. Illesztés: melyik T illik a mérésekre?
Ismert korú faminták szén-14-aránya (szimulált adatok). Húzd a `T` csúszkát, figyeld az **eltérés-négyzetösszeget**!

**Logaritmikus** tengelyen ==a görbe egyenessé válik==: `T` évenként ugyanannyit lép lefelé – egy felezést. Egyenest vonalzóval is illeszthetsz.

### Feliratok
- tipp kérdés 7: Melyik felezési idő illik a pontokra?
- tipp 3000: kb. 3000 év
- tipp 6000: kb. 6000 év
- tipp 10000: kb. 10 000 év
- T csúszka: felezési idő, T (év)
- log gomb: Logaritmikus tengely
- lin gomb: Lineáris tengely
- legjobb gomb: Legjobb illesztés
- eltérés cím: eltérés-négyzetösszeg
- legjobb T: legkisebb eltérés: T ≈ # év
- egy felezés: egy felezés
- mérési pont: mérési pont

### Adatok
- minták száma: 10
<!-- forrás: kitalált példa (szimulált mérés: a pontok a 5730 éves felezési idejű modellből, seedből számolt véletlen zajjal) -->
- minták közti idő: 2000 év
<!-- forrás: kitalált példa -->
- mérési zaj: 4 %
<!-- forrás: kitalált példa (a modellérték ±4 %-os szórású relatív hibája) -->

## 8. Ugyanez máshol: kihűl a tea
A tea és a szoba **hőmérséklet-különbsége** 10 percenként feleződik:

képlet: 20 + 70 · (1/2)^(t/10) = 50

Innen `t = 10 · log_2(70/30) ≈ 12,2` perc. ==Ha a cél a szobahőmérséklet alatt van, nincs megoldás==: `(1/2)^x > 0` – ez az **értékkészlet-vizsgálat**.

### Feliratok
- szoba csúszka: szobahőmérséklet (°C)
- cél csúszka: célhőmérséklet (°C)
- tengely perc: t (perc)
- tengely hőmérséklet: hőmérséklet (°C)
- szoba felirat: szoba
- különbség felirat: különbség
- iható: cél
- nincs megoldás: nincs megoldás: a különbség mindig pozitív
- már elérte: már az elején ennyi – t ≤ 0
- tea cím: Mikor iható a tea?

### Adatok
- tea kezdeti hőmérséklete: 90 °C
<!-- forrás: kitalált példa -->
- szobahőmérséklet: 20 °C
<!-- forrás: kitalált példa -->
- hűlés felezési ideje: 10 perc
<!-- forrás: kitalált példa (a valódi bögre hűlése függ a bögrétől, a fedőtől, a párolgástól; a Newton-féle hűlési modell
     közelítés) -->
- iható hőmérséklet: 50 °C
<!-- forrás: kitalált példa -->
- iható idő: 12,2 perc
<!-- forrás: saját számolás – 10 · log_2(70/30) ≈ 10 · 1,2224 ≈ 12,2 perc (a lecke kiszámolja és ellenőrzi) -->

## 9. Összefoglalás: a modellezés köre
Minden exponenciális folyamatnál ugyanaz az út:

- **modell**: `N_0 · (1/2)^(t/T)`;
- **egyenlet**: az ismeretlen a kitevőben;
- **megoldás** logaritmussal;
- **ellenőrzés** behelyettesítéssel;
- ==**észszerűség**: meddig érvényes a modell?==

> megjegyzés: Ötzi: a modell kb. 4700 évet ad, a kalibrált kor kb. 5200 év – ezért kell a valósággal összevetni.

### Feliratok
- kör modell: modell
- kör egyenlet: egyenlet
- kör megoldás: megoldás
- kör ellenőrzés: ellenőrzés
- kör észszerűség: észszerűség
- kör modell 2: felezés T évenként
- kör egyenlet 2: ismeretlen a kitevőben
- kör megoldás 2: logaritmus definíciója
- kör ellenőrzés 2: visszahelyettesítés
- kör észszerűség 2: kalibráció, 1 %-os határ
- kör közép: Hány éves Ötzi?
- kör közép 2: kb. # – # éve halt meg

<!-- Matematikai ellenőrzés (2026-12-16, Pythonnal és a lecke L.checks() kampójával):
     Az e-alapú irodalmi képlet (t = −8033 · ln F, 8033 = 5568 / ln 2) 2-es alapon: t = 5568 · log_2(1/F), azaz F = 2^(−t/5568).
     Ötzi: F = 2^(−4550/5568) = 2^(−0,817 17) ≈ 0,567 59 ≈ 0,5676.
     log_2(1/0,5676) ≈ 0,8171; T = 5730: t ≈ 4682,1 év → 4682; T = 5700: ≈ 4657,4 → 4658 (a lecke a pontos F-fel: 4657,9);
     T = 5568: ≈ 4549,7 ≈ 4550 (vissza a laborértékhez). Behelyettesítés: (1/2)^(4682/5730) ≈ 0,5676.
     1950 − 4682 = −2732 → Kr. e. 2733; 1950 − 4658 → Kr. e. 2709; 1950 − 4550 → Kr. e. 2601.
     Kalibrált: Kr. e. 3359 = −3358 (csillagászati) → 1950 + 3358 = 5308 év BP; Kr. e. 3105 → 5054 év BP.
     2026-ból: 2026 + 3358 = 5384 év, 2026 + 3104 = 5130 év (0. év nincs: 3359 + 2026 − 1).
     Eltérés a modelltől (T = 5730): 5054 − 4682 = 372 év … 5308 − 4682 = 626 év.
     Ha a különbség csak a kezdeti szint eltéréséből jönne: N_0(akkor)/N_0(1950) = 2^((5054 − 4682)/5730) ≈ 1,046 …
     2^((5308 − 4682)/5730) ≈ 1,079 → kb. 4,6–7,9 %-kal több (modellszámítás; a valódi kalibráció ennél összetettebb).
     1 %: (1/2)^(t/5730) < 0,01 ⇔ 2^(t/5730) > 100 ⇔ t > 5730 · log_2 100 = 5730 · 6,643 86 ≈ 38 069,3 év.
     0,1 %: 5730 · log_2 1000 ≈ 57 104 év. 66 000 000 / 5730 ≈ 11 518 felezés; lg 2 · 11 518,3 ≈ 3467,3 → kb. 10^(−3467).
     Lineáris tévhit: 1 − t/(2T) → 2T-nél 0; exponenciális: (1/2)^2 = 0,25.
     Illesztés: tᵢ = 2000 · i (i = 1…10), yᵢ = (1/2)^(tᵢ/5730) · (1 + 0,04 · zᵢ), zᵢ a MatRand seedjéből (3 egyenletes
     összege, standardizálva); a legjobb T-t a lecke rácsos kereséssel (1 éves lépés) számolja és kiírja.
     Tea: 20 + 70 · (1/2)^(t/10) = 50 ⇔ (1/2)^(t/10) = 3/7 ⇔ t = 10 · log_2(7/3) = 10 · 1,222 39 ≈ 12,2 perc;
     ellenőrzés: 20 + 70 · (1/2)^1,2224 ≈ 50,0.
-->
<!-- kitalált példa: a 7. lépés mérési pontjai (szimulált) és a 8. lépés teájának adatai. -->
<!-- Tanári megjegyzések:
     – A ¹⁴C felezési idejére a források eltérnek: 5568 év (Libby; a konvencionális radiokarbon-kor ma is ezzel
       számol), 5730 ± 40 év (Godwin 1962; a magyar tankönyvekben és a fizika 9–10/11 leckében is), 5700 ± 30 év
       (LNHB/DDEP, NNDC/ENSDF). A lecke az 5730-at használja, és a 4. lépésben mindhármat megmutatja.
     – Egyszerűsítés: a lecke nem modellezi a kalibrációt, csak kimondja, hogy kell; a kalibrált tartomány a mérési hibát
       és a kalibrációs görbe bizonytalanságát is tartalmazza (95 %). A „4,6–7,9 %-kal több szén-14” egy egyszerű
       modellszámítás, nem mért adat.
     – Az 1 %-os mérési határ feltevés (a panel is így mondja); a gyakorlati határ laboronként és mintánként eltér.
     – A brief „0,568”-as aránya kerekítés: 0,568-cal 4676 év jönne ki, ezért a lecke 0,5676-ot ír (4 tizedes).
     – Brief „(részben)”: a Kutschera-féle 4550 ± 19 BP és Kr. e. 3370–3100 csak keresési kivonatból ismert – a lecke
       az elsődlegesen megnyitott Bonani-cikk (1994) értékeit használja (4550 ± 27 BP; Kr. e. 3359–3105).
     – A megtalálás dátuma (1991. szeptember 19.) a múzeum oldaláról ellenőrizve.
-->
