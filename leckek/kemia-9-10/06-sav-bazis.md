# Miért enyhíti a szódabikarbóna a gyomorégést? – savak, bázisok, pH
tantárgy: Kémia · évfolyam: 9–10. · témakör: 2. Kémiai átalakulások

## Közös

### Feliratok
- sav: sav
- bázis: bázis
- proton: proton (H⁺)
- oxóniumion: oxóniumion, H3O^+
- kloridion: kloridion, Cl^-
- hidroxidion: hidroxidion, OH^-
- ammóniumion: ammóniumion, NH4^+
- vízmolekula: víz
- modell bélyeg: modell · pálcika + elektronpár-felhők
- újra gomb: Újra

### Adatok
- víz ionszorzata: 1,0 · 10^−14
- víz koncentrációja: 55,35 mol/dm³
- tiszta víz oxóniumion-koncentrációja: 1,0 · 10^−7 mol/dm³
- egy oxóniumionra jutó vízmolekula: 5,5 · 10^8
<!-- forrás: K_v = 1,0 · 10⁻¹⁴ (25 °C) és az ecetsav K_s = 1,75 · 10⁻⁵ (pK_s = 4,756, 25 °C): CRC Handbook of Chemistry and
     Physics, „Ionization constant of water” és „Dissociation constants of organic acids and bases”. A víz koncentrációja:
     0,99705 g/cm³ (25 °C) / 18,015 g/mol = 55,35 mol/dm³. 55,35 / 1,0 · 10⁻⁷ = 5,5 · 10⁸ (Pythonnal ellenőrizve, 2026-12-03). -->

## 1. Tippelj: mennyi gáz lesz belőle?
Gyomorégésre régi háziszer a vízben elkevert **szódabikarbóna** (NaHCO3). A gyomorban pezsegni kezd: szén-dioxid-gáz keletkezik.

==Tippelj: legfeljebb mennyi gáz lehet {egy kiskanál szódabikarbóna} szódabikarbónából?== Húzd a csúszkát, aztán nézd meg!

> megjegyzés: Ez a lecke a kémiáról szól, nem gyógyszeres tanács.

### Feliratok
- kérdés 1: Mennyi gáz lehet 5 g szódabikarbónából?
- kiskanál: szódabikarbóna, NaHCO3
- kiskanál bélyeg: példa: egy kiskanál ≈ 5 g
- kristály: a kristályok térfogata: kb. #
- tipp csúszka: a tipped (gáz)
- tipped: a tipped: #
- liter: 1 dm³ = 1 liter
- mutasd gomb: Mutasd!
- válasz 1: legfeljebb #
- válasz 1b: 37 °C-on, ha van elég sav – a kristályok #-szorosa
- előre 1: Hogy a gyomorban mennyi lesz? A 8. lépésben kiderül.

### Adatok
- egy kiskanál szódabikarbóna: 5 g
- szódabikarbóna sűrűsége: 2,20 g/cm³
- szódabikarbóna moláris tömege: 84,01 g/mol
- gázállandó: 8,314 J/(mol·K)
- testhőmérséklet: 37 °C
- légköri nyomás: 101,325 kPa
- 5 g-ból legfeljebb keletkező szén-dioxid (37 °C): 1,51 dm³
<!-- „egy kiskanál ≈ 5 g”: kitalált példa (kerekítés; a USDA FoodData Central szerint 1 teáskanál szódabikarbóna kb. 4,6 g).
     A NaHCO₃ sűrűsége (kristály) 2,20 g/cm³: CRC Handbook, „Physical constants of inorganic compounds”.
     5 g / 84,01 g/mol = 0,0595 mol → ugyanennyi CO₂, ha minden hidrogén-karbonát-ion protont kap; V = nRT/p:
     25 °C-on 1,46 dm³, 37 °C-on 1,51 dm³ (Pythonnal ellenőrizve, 2026-12-03; a terv 1,52-t írt – kerekítési eltérés). -->
<!-- kitalált példa -->

## 2. A sav protont ad át, a bázis felveszi
A hidrogén-klorid vízben **protont** ad át egy vízmolekulának. A proton elektron nélküli hidrogénatom: a víz nem kötő elektronpárjához kötődik, ==és oxóniumion (H3O^+) lesz.==

Brønsted szerint a **sav** protont ad le, a **bázis** protont vesz fel. A sokszor írt H^+ az oxóniumion rövidítése.

### Feliratok
- sav 2: sav: protont ad le
- bázis 2: bázis: protont vesz fel
- elektronpár marad: a kötő elektronpár a klórnál marad
- nem kötő pár: nem kötő elektronpár
- hidrogén-klorid: hidrogén-klorid, HCl

### Adatok
- sósav egyenlete: HCl + H2O -> H3O^+ + Cl^-

## 3. A víz kétarcú
A hidrogén-kloridtól a víz protont vesz fel: itt **bázis**. Az ammóniának protont ad át: itt **sav**. ==A víz amfoter: sav is, bázis is lehet.==

Két vízmolekula egymás közt is átadhat protont: ez az **autoprotolízis**. Oda-vissza zajlik, egyensúly.

> megjegyzés: Az NH3-ban is van hidrogén, mégis bázis.

### Feliratok
- víz bázis: itt a víz bázis
- víz sav: itt a víz sav
- auto cím: autoprotolízis: két vízmolekula
- amfoter: amfoter: sav is, bázis is lehet
- ammónia: ammónia, NH3
- tévhit 3: „Sav az, amiben hidrogén van.”
- helyes 3: Sav az, ami protont ad át.

### Adatok
- ammónia egyenlete: NH3 + H2O <=> NH4^+ + OH^-
- autoprotolízis egyenlete: 2 H2O <=> H3O^+ + OH^-

## 4. A tiszta vízben is vannak ionok
Az autoprotolízis nagyon ritka. A tiszta vízben ({tiszta víz oxóniumion-koncentrációja}) ugyanannyi oxóniumion van, mint hidroxidion; szorzatuk a víz ionszorzata, `K_v = 10^-14` (25 °C).

Húzd a csúszkát, és nézz egyre több vízmolekulát! ==Kb. 550 millió vízmolekulára jut egyetlen oxóniumion.==

### Feliratok
- távolodj csúszka: ennyi vízmolekulát nézel
- a képen: a képen: # vízmolekula
- h3o db: oxóniumion: #
- oh db: hidroxidion: #
- egy h3o: 1 H3O^+
- egy oh: 1 OH^-
- arány cím: hány vízmolekulára jut egy oxóniumion?
- arány: 1 oxóniumion ≈ # vízmolekulára
- nagyítás 4: szemléltetés · egy pötty = egy vízmolekula
- tömb jel: egy négyzet = # vízmolekula
- tévhit 4: „A tiszta vízben nincsenek ionok.”
- helyes 4: Vannak – csak nagyon kevesen.

## 5. A pH: tízszeres hígítás, eggyel nagyobb pH
Az oxóniumion-koncentráció helyett a **pH**-t szokás megadni:

képlet: `pH = -lg[H3O^+]`

A [ ] a koncentrációt jelöli, mol/dm³-ben. Hígítsd a sósavat tízszeresére: ==a pH eggyel nő.== A pH 1-es oldatban tízszer annyi oxóniumion van, mint a pH 2-esben. És ha tovább hígítod?

### Feliratok
- hígít gomb: Hígítsd tízszeresére!
- sósav 5: sósav
- sor c: c (mol/dm³)
- sor ph: pH
- sor víz: vízmolekula / H₃O⁺
- hígítás jel: × 10 víz
- ph képlet: pH = −lg [H₃O⁺] = #
- víz is: a víz saját ionjai miatt nem lesz 7 fölött
- tévhit 5: „A pH 1-es kétszer olyan savas, mint a pH 2-es.”
- helyes 5: Tízszer annyi oxóniumion van benne.

### Adatok
- sósav a sor elején: 0,1 mol/dm³

## 6. Erős és gyenge sav
Azonos töménységű sósav és ecetsav (CH3COOH) pH-ja más. A sósav szinte minden molekulája protont ad le: **erős sav**. Az ecetsavnak csak kis része: **gyenge sav**, egyensúly áll be.

==Az erősség a protonleadás mértéke, nem a töménység.==

> megjegyzés: Állítsd a sósavat 10^-4, az ecetsavat 1 mol/dm³-re! Melyik savasabb?

### Feliratok
- sósav cím: sósav – erős sav
- ecetsav cím: ecetsav – gyenge sav
- sósav csúszka: sósav, c
- ecetsav csúszka: ecetsav, c
- száz molekula: 100 feloldott savmolekulából
- protont adott: protont adott le: #
- ph kiírás: pH = #
- ecetsavmolekula: ecetsavmolekula
- acetátion: acetátion, CH3COO^-
- vizet nem: a vízmolekulák nincsenek rajzolva
- nagyítás 6: nagyítás · szemléltetés
- tévhit 6: „Az erős sav tömény, a gyenge híg.”
- helyes 6: Az erősség: a molekulák hányad része ad protont.

### Adatok
- ecetsav savállandója: 1,75 · 10^−5 mol/dm³
- ecetsav egyenlete: CH3COOH + H2O <=> CH3COO^- + H3O^+
- 0,1 mol/dm³-es ecetsav pH-ja: 2,88
- 0,1 mol/dm³-es ecetsav protonleadása: 1,3 %
- 0,01 mol/dm³-es ecetsav pH-ja: 3,39
<!-- Ellenőrzés (Pythonnal, 2026-12-03): a gyenge sav pH-ja a másodfokú egyenletből, x² / (c − x) = K_s: 0,1 mol/dm³ → pH 2,881,
     1,31 %; 0,01 mol/dm³ → pH 3,388, 4,10 %; 1 mol/dm³ → pH 2,38; 10⁻⁴ mol/dm³ → pH 4,47, 34 %. A sósav pH-ja a víz
     autoprotolízisével: [H₃O⁺] = c/2 + √(c²/4 + K_v); 10⁻⁴ mol/dm³ → pH 4,00. -->

## 7. Hány protont adhat le egy molekula?
A HCl egy protont adhat le: **egyértékű** sav. A kénsav (H2SO4) **kétértékű**, a foszforsav (H3PO4) **háromértékű**. ==Az értékűség: legfeljebb hány protont ad le egy molekula.==

Az ecetsav négy hidrogénjéből csak az oxigénhez kötött ad le protont.

> megjegyzés: Bázisnál ugyanígy: a NaOH egyértékű, a Ca(OH)2 kétértékű.

### Feliratok
- kártya hcl: hidrogén-klorid
- kártya kénsav: kénsav
- kártya foszforsav: foszforsav
- kártya ecetsav: ecetsav
- egyértékű: egyértékű sav
- kétértékű: kétértékű sav
- háromértékű: háromértékű sav
- ecetsav értékű: egyértékű – 4 H-ból 1
- leadott: leadott proton: #
- maradék kénsav: SO4^2-
- maradék foszforsav: PO4^3-
- maradék ecetsav: CH3COO^-
- lépcsős: a 2. és 3. egyre nehezebben
- savas h: savas hidrogén

## 8. A gyomorban: víz és szén-dioxid lesz
A hidrogén-karbonát-ion (HCO3^-) bázis: protont vesz fel az oxóniumiontól. Víz és szén-dioxid lesz, ==a sav elfogy, a pH nő.==

Húzd a csúszkát! A példában {közömbösítéshez elég szódabikarbóna} is elég: a többi nem talál savat, nem pezseg, és enyhén lúgosít.

> megjegyzés: Gyakori gyomorégéssel orvoshoz kell fordulni.

### Feliratok
- tömeg csúszka: szódabikarbóna
- gyomor: gyomor
- nyelőcső: nyelőcső
- gyomornedv: gyomornedv (példa): #, pH #
- vázlat bélyeg: vázlat · nem méretarányos
- kitalált bélyeg: kitalált példa: a gyomornedv mennyisége
- oszlop h3o: H₃O⁺ maradt
- oszlop hco3: HCO₃⁻ fölösleg
- mmol: mmol
- co2 cím: keletkező CO₂ (37 °C, gázként)
- co2 kiírás: #
- ha elég sav: ha elég sav volna: #
- elreagált: ebből elreagált: # szódabikarbóna
- ph mutató: pH ≈ # (modell)
- mért medián: mért, éhgyomorra
- tévhit 8: „A szóda elnyeli a savat, és kész.”
- helyes 8: Víz és szén-dioxid lesz belőle.

### Adatok
- gyomor egyenlete: HCO3^- + H3O^+ -> 2 H2O + CO2
- szódabikarbóna oldódása: NaHCO3 -> Na^+ + HCO3^-
- gyomornedv térfogata: 200 cm³
- gyomornedv pH-ja: 1,5
- mért gyomor-pH éhgyomorra (medián): 1,7
- közömbösítéshez elég szódabikarbóna: 0,53 g
- szénsav első savállandója: 4,45 · 10^−7 mol/dm³
- szénsav második savállandója: 4,69 · 10^−11 mol/dm³
<!-- kitalált példa: 200 cm³ gyomornedv, pH 1,5 (a gyomortartalom mennyisége étkezéstől függően nagyon változó).
     forrás (gyomor-pH): J. B. Dressman et al., Upper gastrointestinal (GI) pH in young, healthy men and women,
     Pharmaceutical Research 7, 756–761 (1990): éhgyomorra a gyomor pH-jának mediánja 1,7; étkezés után átmenetileg jóval
     magasabb. A pH 1,5 ennek a nagyságrendnek (1–2) megfelelő példaérték, nem mért adat.
     Számolás (Pythonnal, 2026-12-03): 0,2 dm³ · 10^−1,5 mol/dm³ = 6,32 mmol H₃O⁺ → 6,32 mmol · 84,01 g/mol = 0,531 g NaHCO₃;
     a keletkező CO₂ 6,32 mmol → 37 °C-on 0,161 dm³.
     A szénsav savállandói (25 °C): pK₁ = 6,35, pK₂ = 10,33 – CRC Handbook, „Dissociation constants of inorganic acids”
     (a K₁ látszólagos, az összes oldott CO₂-re vonatkozik, mint a 05-egyensuly leckében).
     forrás (gyomorégés, orvos): NHS, „Heartburn and acid reflux” (nhs.uk, lekérdezve 2026-12-03): a gyomorégés a nyelőcső
     felé visszaáramló gyomorsav okozta égő érzés; ha naponta jelentkezik, vagy a patikai szerek nem segítenek, orvoshoz
     kell fordulni; a savlekötők csak rövid távra valók. -->

## 9. Összefoglalás
- sav: protont ad le; bázis: protont vesz fel
- a víz amfoter; autoprotolízis: 2 H2O ⇌ H3O^+ + OH^-
- `pH = -lg[H3O^+]`: tízszeres hígítás → a pH eggyel nő
- erős sav: szinte minden molekulája protont ad le

==A szódabikarbóna bázis: elfogyasztja a gyomorsav oxóniumionjait.== Víz és szén-dioxid lesz belőle.

### Feliratok
- ö cím 1: Brønsted
- ö szöveg 1: A sav protont ad le, a bázis protont vesz fel.
- ö cím 2: a víz
- ö szöveg 2: Amfoter. Tisztán is van benne kevés H₃O⁺ és OH⁻.
- ö cím 3: pH
- ö szöveg 3: Tízszeres hígítás: eggyel nagyobb pH.
- ö cím 4: erős, gyenge, értékűség
- ö szöveg 4: Erős: szinte mind protont ad. Értékűség: hányat.
- ö válasz: A HCO₃⁻ protont vesz fel: a gyomorsav egy része elfogy, CO₂ és víz lesz.

<!-- Modell-egyszerűsítések és források:
  - A 2–3. lépés 3D-modelljei (KemMol v1.2 pálcikamodell, nem kötő elektronpárok „lufiként”) gázfázisú geometriájúak; a valódi
    oldatban a víz rengeteg vízmolekulával hidrogénkötésben van, a proton nem „repül”, hanem hidrogénkötések mentén ugrik.
    A proton útja (ív) és az időskála szemléltetés. A H₃O⁺ geometriája (O–H 97,6 pm, 111,3°) számított közelítés (KemMol).
  - 3. lépés: az ammónia gyenge bázis – az ammóniaoldatban az NH₃-molekuláknak csak kis része vesz fel protont (⇌). Az
    autoprotolízis a valóságban 5,5 · 10⁸ vízmolekulából egyetlen párt érint; a rajz egy ilyen ritka eseményt mutat oda-vissza.
  - 4. lépés: a pöttyök négyzetrácsban állnak (a valódi víz rendezetlen); a darabszámot a négyzet oldalának pöttyszáma adja.
    Az ionpár helye kitalált: valójában bárhol lehet, és állandóan keletkezik, megszűnik.
  - 5. lépés: [H₃O⁺] = c/2 + √(c²/4 + K_v) (erős, egyértékű sav + a víz autoprotolízise, 25 °C); 10⁻⁶ mol/dm³ → pH 6,00,
    10⁻⁷ mol/dm³ → pH 6,79. A „vízmolekula / H₃O⁺” arány 55,35 mol/dm³-rel számolva (a híg oldat víztartalma ennyi).
    Indikátorszín nincs (a 7–8. évfolyam 10. leckéje mutatja); a pH-skála színe csak tájékoztató.
  - 6. lépés: a gyenge sav pH-ja a másodfokú egyenletből (nem a √(K·c) közelítésből); a K_v-t a gyenge savnál elhanyagoljuk
    (10⁻⁴ mol/dm³-nél is < 0,1 % hiba). A részecskeablak 100 feloldott molekulát mutat; a protont leadók száma a
    protonleadás arányának kerekítése (0,1 mol/dm³-nél 1,3 → 1). A hidrogén-klorid gyakorlatilag teljesen protolizál.
  - 7. lépés: a többértékű savak lépcsőzetesen adják le a protonokat; a kénsav második, a foszforsav második és harmadik
    protonja egyre kisebb arányban válik le (a foszforsav harmadik protonja vízben alig). Az animáció a legfeljebb
    leadható protonok számát mutatja, nem azt, ami egy adott oldatban történik.
  - 8. lépés: a pH-t zárt rendszerre számoljuk (a keletkező CO₂ oldatban marad): töltésmérleg Na⁺, Cl⁻ (a gyomornedv
    sósavjából), HCO₃⁻, CO₃²⁻, OH⁻ és H₃O⁺ között, a szénsav két savállandójával. 0,53 g-nál pH ≈ 3,8, 1 g-nál 6,3, 5 g-nál 7,3;
    ha a CO₂ eltávozik (böfögés), a pH ennél nagyobb, legfeljebb kb. 8,3 (a hidrogén-karbonát-oldaté). A gyomor élő szerv:
    savat termel, ürül – ezt a modell nem tartalmazza. A CO₂ „gázként” kiírt térfogata V = nRT/p (37 °C, 101,325 kPa).
  - Egészségügyi állítás csak a 8. lépés megjegyzésében és az 1. lépésben („régi háziszer”) – forrás: NHS (lásd fent);
    gyógyszert a lecke nem ajánl. Lektor: orvos vagy gyógyszerész.
  - Build-ellenőrzésű egyenletek: sósav egyenlete, ammónia egyenlete, autoprotolízis egyenlete, ecetsav egyenlete, gyomor
    egyenlete, szódabikarbóna oldódása; a vásznon a KemTx.check is ellenőrzi őket (L.checks). Build-ellenőrzés nélkül: a
    9. lépés felsorolásában álló autoprotolízis (ugyanaz, mint az adat).
-->
<!-- Szakmai ellenőrzés: egészség (orvos vagy gyógyszerész lektor), dátum: –, ajánlás verziója: – (még nincs lektorálva) -->
