# Pilot: Matematika 11–12. (gimnázium, 4 évfolyamos) – a leckesor terve

tantárgy: Matematika · évfolyam: 11–12.

Forrás: [`kerettanterv/matematika/11-12.md`](../../kerettanterv/matematika/11-12.md) és
[`_bevezeto-9-12.md`](../../kerettanterv/matematika/_bevezeto-9-12.md) (NAT 2020, gimnázium 4 évfolyamos, Oktatási
Hivatal, `Matematika_K.docx`, letöltve 2026-11-12; 11 témakör, 148 óra + 38 óra rendszerező összefoglalás). Az
idézőjeles kerettanterv-sorok szó szerint onnan valók (a dőlt betűket itt sima szövegként írjuk: *y* = *mx* + *b* →
y = mx + b). A zárójeles szám (pl. „(+3)”) jelzi, ha a lecke egy második témakört is érint. A lecke-formátum:
[`leckek/SZERZODES.md`](../../leckek/SZERZODES.md) – az 1–10., a 12. és a 22. (Matematika), a 16. (közös modulok) és a
**31.** (Matematika 11–12.) fejezet.

> A terv írásakor a felhasználó nem volt elérhető. A döntéseket indoklással rögzítjük (**Döntés:** jelölés), hogy
> átnézéskor egyenként felülbírálhatók legyenek. A tényadatok státusza: *(ellenőrizve)* – elsődleges vagy hivatalos
> forrásban megnézve **2026-12-16**-án; *(részben)* – másodlagos forrás vagy keresési összefoglaló, vagy a források
> eltérnek: gyártáskor nyisd meg az elsődlegeset; *(ellenőrizendő)* – nincs megerősítve: a lecke csak forrással írhatja
> ki, különben kihagyja; *(saját számolás)* – a terv Pythonnal számolta (`python3 -I`, 2026-12-16), a lecke a kódjában
> újraszámolja és `MatText.check`-kel / `L.checks()`-szel ellenőrzi. **A brief nem megbízható forrás**
> (`pilot/EJSZAKAI-GYARTAS.md` 7. tanulság: a 9–10. briefjeiben a Thalész-kör belseje fordítva szerepelt, és más
> sorozatokban is volt tárgyi hiba). Ezért ez a terv szándékosan kevés kész állítást ad: ahol csak lehet, a lecke a
> számot **maga számolja** a `.md` bemenő adataiból, a valós adatot pedig **maga nézi meg** a megadott forrásban.

> **Kapcsolat a meglévő sorozatokkal.** A kész leckéket a 11–12. **nem ismétli**. Ahol érintkezik, ott a 11–12.
> szintjén folytatja, és egy `> megjegyzés:`-ben hivatkozik rájuk („matek 9–10/03”):
>
> | Kész lecke | ott | itt (11–12.) |
> |---|---|---|
> | matek 9–10/02 halmazok–logika | „és”, „vagy”, „ha…, akkor”, megfordítás, szita, végtelen szálloda | „akkor és csak akkor” egy **bizonyított** tételen (NIM), igazságtábla csak egy lépésben (01) |
> | matek 7–8/11 pohárjáték | nyerő stratégia középpontos tükrözéssel | nyerő stratégia invariánssal és kettes számrendszerrel (01); a pohárjátékot nem hozza újra |
> | matek 9–10/03 fa-diagram, 7–8/02 kerek asztal | szorzási elv, permutáció, „bizottság”, kézfogás-gráf (élszám), rácsutak | binomiális együttható **kétféle összeszámlálással**, Pascal-azonosság bizonyítása, fokszámösszeg = 2 · élszám (02) |
> | matek 9–10/15 valószínűség | Galton-deszka, Monty Hall, rulett várható értéke, területarány | nem ismétli: feltételes gondolkodás fagráfon (15), visszatevés nélküli mintavétel, lottó, biztosítás (16) |
> | matek 7–8/03 fogaskerekek, 5–6/03 oszthatóság | prímtényezők, lnko, lkkt, Eratoszthenész | **maradékokkal** számolás, hatvány maradéka, oszthatósági szabály bizonyítása (03) |
> | matek 9–10/01 √2, 7–8/01 1/7 | irracionalitás, szakaszos tizedes tört | a számhalmazok épülése csak összefoglaló kép a 03 végén |
> | matek 9–10/04 papírhajtogatás | egész kitevő, normálalak, „a kitevők összeadódnak” | **racionális** és irracionális kitevő, exponenciális függvény, logaritmus, logarléc (04) |
> | fizika 9–10/11 felezési idő | bomlás kockákkal, „két felezési idő után nem nulla” | az **időt** keressük: exponenciális egyenlet logaritmussal, illesztés, észszerűség (05) |
> | matek 5–6/12 sorozatok | szabály keresése (gyufaházak) | képlet, rekurzió, összegképletek **bizonyítása** (06) |
> | matek 7–8/05 százalék, földrajz 9–10/14 pénz | egyszerű kamat, százalékpont; kamatos kamat és törlesztés **szemléletesen** | a **képlet** levezetése mértani sorból, gyűjtőjáradék, törlesztőrészlet, kamatérzékenység (07) |
> | matek 9–10/13 hasonlóság | torony magassága hasonló háromszögekkel, területarány, hangya | a hasonlóságból **szögfüggvény** lesz; tompaszög; terület ab · sin γ / 2 (08); elérhetetlen talppont (09) |
> | matek 9–10/09 Pitagorasz | átdarabolásos bizonyítások | a koszinusztétel mint „javított Pitagorasz” – nem bizonyít újra átdarabolással (09) |
> | matek 7–8/12 hasáb, gúla, gömb | térfogat rétegekből, „hány gúlányi”, a gömb szélességi körei | gúla **hajlásszögei**, testátló (10); gömbtérfogat **Cavalieri-elvvel**, csonkakúp (11) |
> | matek 9–10/13 (5. lépés) | 10 méteres hangya: felszín- és térfogatarány | csak hivatkozás (11) |
> | fizika 9–10/03 ejtőernyő | erővektorok | sebességvektorok összege, helyvektor, felezőpont (12) |
> | matek 9–10/06, 07 | egyenes mint grafikon, metszéspont | egyenes és kör **egyenlete**, két kör egyenletének különbsége (13) |
> | matek 9–10/14 statisztika | átlag, medián, szórás, kvartilis, dobozábra, levágott tengely, korreláció | **nem ismétli**: Simpson-paradoxon, reprezentatív minta, két csoport sodrófa-összevetése (14) |
> | biológia 9–10/14 szűrés | 1000-es rács, fa-diagram, egy teszt: „pozitív, mégis valószínűleg egészséges” | **nem ismétli** az ezres rácsot: független események szorzata, „legalább egy”, és a fagráf **második teszttel** (15, egy lépés) |

## 0. Döntések (átnézendő)

1. **Döntés: 16 lecke** (a 14–16 felső határa). A 148 javasolt óra szerint egy lecke kb. 9 óra. A rendszerező
   összefoglalás (38 óra) nem kap leckét.

   | Témakör (óra) | Leckék | Óra/lecke |
   |---|---|---|
   | 1. Halmazok, matematikai logika (6) | 01 (+3) | 6 |
   | 2. Kombinatorika, gráfok (10) | 02 | 10 |
   | 3. Számelméleti ismeretek, számhalmazok épülése (14) | 03 (+01: kettes számrendszer) | 14 |
   | 4. Hatvány, gyök, exponenciális függvény, logaritmus (12) | 04 | 12 |
   | 5. Exponenciális folyamatok vizsgálata (12) | 05 | 12 |
   | 6. Sorozatok (18) | 06, 07 | 9 |
   | 7. Trigonometria (14) | 08, 09 | 7 |
   | 8. Térgeometria (20) | 10, 11 | 10 |
   | 9. Koordinátageometria (14) | 12, 13 | 7 |
   | 10. Leíró statisztika (12) | 14 | 12 |
   | 11. Valószínűség-számítás (16) | 15, 16 | 8 |

   A 16. helyért a logika (6 óra) és a második valószínűség-lecke versengett; a valószínűség nyert, mert a
   kerettanterv két, jól animálható javasolt tevékenységet ad hozzá („Orvosi tesztek eredményének esélyelemzése fagráf
   segítségével”, „várható nyeremény és az igazságosság”), a logikát pedig a 01 a számrendszerrel együtt viszi. Az
   orvosi teszt egy tesztes változatát (1000-es rács, „pozitív, mégis valószínűleg egészséges”) a **biológia 9–10/14**
   már feldolgozta; a 15 ezért a **függetlenségre** épül, és a teszt-fagráfot csak egy lépésben, a második teszttel
   folytatja.

2. **Döntés: a forrás a 4 évfolyamos gimnázium kerettanterve.** A hatosztályos 11–12. (`11-12-hatosztalyos.md`) ennél
   többet tanít: **valós számokon értelmezett szögfüggvényeket** (grafikon, transzformáció, rezgőmozgás), **skaláris
   szorzatot**, irány- és normálvektort. Ezek a 4 évfolyamos tantervben **nincsenek benne** (ellenőrizve:
   `grep -n 'skaláris\|Valós számok halmazán értelmezett szögfüggvények'`). Ezért:
   - a 08 a szögfüggvényeket **0° és 180° között** tanítja (hegyes- és tompaszög); az egységkör itt a tompaszög
     származtatásának eszköze, nem a szinuszfüggvény grafikonjáé. Egy `> megjegyzés:` kimondhatja, hogy „a 180°-on túli
     szögekkel emelt szinten vagy a hatosztályos gimnáziumban foglalkoztok”;
   - a 12–13 nem használ skaláris szorzatot; a merőlegességet a **meredekségek szorzatából** (m₁ · m₂ = −1) mondja ki,
     ahogy a kerettanterv kéri.
   A hatosztályos többlet a tartaléklista elején áll (7.3).

3. **Döntés: teljesen párhuzamos gyártás, egyetlen hullámban.** Mind a 16 lecke egyszerre, külön al-ügynökkel készül.
   Ezért **nincs gazdalecke és nincs új modul**: a leckék csak a repóban **már meglévő** modulokat veszik át, bájtra
   azonosan, md5-tel ellenőrizve (4.1–4.2). Ami új, több leckében hasznos rajzoló kód kellene (egységkör, logaritmikus
   skála, ikon-mátrix, vektornyíl rácson, Cavalieri-szelet), azt **minden lecke a saját kódjában** írja meg, egy
   jól elhatárolt **`JELÖLT`** blokkban (nem `MODUL`), hogy egy későbbi egységesítő kör összevethesse és modullá
   emelhesse (4.3). Indok: a párhuzamosság miatt két lecke nem várhat egymásra, és nem írhatja egymás fájljait; a
   `MODUL`-jelölés pedig a karbantartó szkriptek szerint „egyetlen változat a repóban” ígéret, amit párhuzamos
   változatok megsértenének.

4. **Döntés: minden leckében „Tippelj előbb!”** a `TtTipp` v1.1 modullal (a magyar és a digitális kultúra
   sorozatok mintájára; a 9–10. matekban még nem volt kötelező). Lépésenként legfeljebb egy tipp, a lecke elején vagy a
   tévhit-lépésben. Indok: a 11–12. anyaga absztraktabb, a tipp ad személyes tétet („szerinted hány pókerkéz van?”).

5. **Döntés: sejtés és bizonyítás külön** (a 9–10. terv 4/1. elve). Ahol a kerettanterv bizonyítást kér – **a
   szinusztétel**, **a számtani és a mértani sorozat összegképlete** –, ott a lecke bizonyít (`∎`, „bizonyítás”
   cinóber keret). Ezen felül bizonyít: a NIM-tétel két iránya (01: „akkor és csak akkor”), a Pascal-azonosság és a
   fokszámösszeg kétféle összeszámlálással (02), a 9-es oszthatósági szabály (03), a logaritmus azonosságai a
   hatványozáséiból (04), két kör egyenletének különbsége egyenes (13). Ami csak mérés vagy szimuláció, „mérés”
   bélyeget kap. A Cavalieri-elvet a 11 **elfogadott elvként** mondja ki (nem bizonyítja), és ezt a panel jelzi.

6. **Döntés: nincs `e` és `ln`.** A kerettanterv nem tanítja az `e` számot; minden exponenciális modell `a · q^t`
   (q = 2, 1/2 vagy 1 + p/100) alakú, a logaritmus `lg` vagy `log_a`. Ha egy forrás `e`-alapú képletet ad (pl. a
   radiokarbon „8033 év”-e), a lecke `log_2`-re írja át, és a `.md` megjegyzésében számolja végig.

7. **Döntés: valós adat csak ott, ahol az a tanulság része** (Mersenne-prím jegyeinek száma, ¹⁴C felezési ideje,
   Ötzi kora, a búzatermés, a Louvre-piramis, a Mount Everest, a vesekő-vizsgálat, a lottó). Pénzügyi termékben
   **nincs valódi bank, termék, kamat**: kitalált adat bélyeggel; a jegybanki alapkamat legfeljebb egy megjegyzésben,
   dátummal (az MNB 2026. decemberi döntését a terv nem találta: *(ellenőrizendő)*). Befektetési vagy hitelezési
   tanácsot a lecke nem ad.

8. **Döntés: szerencsejáték és egészség semlegesen.** A 16 nem ösztönöz játékra (a lottó 18 év fölött vehető –
   *(ellenőrizendő)* a Szerencsejáték Zrt. szabályzatában); a 15 **kitalált** betegséggel és kitalált tesztadatokkal
   dolgozik, valódi szűrővizsgálatot nem minősít, orvosi tanácsot nem ad. Lektor: **ajánlott** a 07-hez (pénzügyi
   oktatás), a 15-höz (orvos vagy epidemiológus, a tesztes lépés miatt), a 14-hez (statisztikus); kötelező lektor nincs (2. fejezet).

9. **Döntés: panel legfeljebb 55 szó** (`"maxWords": 55`, mint a 9–10.), 8–9 lépés, az utolsó összefoglaló **képben**.
   Képlet, tört, hatvány 1 szó, a `képlet:` sor 3 (12. fejezet).

10. **Döntés: kerekítés.** Szögfüggvény- és logaritmusérték **4 tizedesjegyig** (a függvénytáblázat szokása), mért
    hossz, terület, térfogat legfeljebb 2 tizedesjegyig, pénz egész forintra; mindig „≈”. Nagy egész (2⁶⁴ − 1,
    C(52; 5)) pontosan, `BigInt`-tel számolva (6. fejezet, B1).

## 1. Bevezető

A 11–12. a gimnáziumi matematika „új világa”: a kerettanterv szerint itt jelenik meg először „a racionális kitevőjű
hatvány, az exponenciális függvény, a logaritmus, a számtani és mértani sorozatok, a trigonometria, a
koordinátageometria és a térgeometria”. Közben a 12. végén ott az érettségi – a leckék nem feladatgyűjtemények, hanem
az egyes témák **kulcsképei**, amelyekre a feladatmegoldás épülhet.

### Hol ad egy animáció *valódi* belátást ebben a sávban?

- **Ugyanaz kétféleképpen.** A kombinatorika legszebb érvei kettős összeszámlálások (02), a sorozatok összegképletei
  „két lépcső egymásra fordítva” (06), a gömbtérfogat „henger mínusz kúp” szeletenként (11). Ezek mozgásban
  követhetők, állóképen alig.
- **Ami a táblán nem fér el.** 2⁶⁴ búzaszem (06), egy 41 millió jegyű prím (04), 44 millió lottószelvény (16): a
  logaritmikus skála és a „hány számjegy” kérdés teszi őket megfoghatóvá.
- **Csúszkával látható paraméter.** A szög a szinusszal együtt mozog, és 90°-nál fordul (08); a koszinusztételben a
  „javító téglalap” 90°-nál eltűnik, tompaszögnél előjelet vált (09); a kamatláb egy százalékpontja húsz év alatt
  milliókat jelent (07).
- **Térbeli kép forgatva.** A gúla hajlásszögei (10) és a térelemek távolsága csak akkor érthető, ha a diák a testet
  körbe tudja forgatni (Mat3D).
- **A geometria és az algebra találkozása.** Két kör egyenletét kivonva egyenes lesz – és ez az egyenes épp a két
  metszésponton megy át (13). Ugyanez a GPS helymeghatározásának síkbeli modellje.
- **A meglepő eredmény mint motor.** Mindkét csoportban jobb, összesen mégis rosszabb (14); ötven 99 %-os izzóból
  álló sor csak az esetek kb. 60 %-ában világít (15); 44 millió szelvényből egy nyer (16).

### Mit hagyunk ki?

- **Rutinszámolást** (exponenciális egyenletek sora, térfogatfeladatok, koordinátás feladatlapok) – feladatlap kell
  hozzá, nem animáció. A leckék a megoldás *gondolatmenetét* mutatják egy-két példán.
- **A tanórai tevékenységeket** (adatgyűjtés, projektmunka, kiselőadás, szavazás-szimuláció) – a lecke legfeljebb
  kiindulópont, egy `> megjegyzés:` javasolja.
- **A hatosztályos többletet** (0/2) és az emelt szint anyagát (teljes indukció, differenciálszámítás, `e`).

### Célcsoport

17–18 évesek, gimnázium, érettségi előtt. A panel lehet tömörebb, a jelölés formálisabb, mint a 9–10.-ben; a
kerettanterv „Fogalmak” szava (binomiális együttható, logaritmus, gyűjtőjáradék, helyvektor, sodrófa diagram,
geometriai valószínűség) első előfordulásakor **félkövér**, egy mondatos definícióval.

## 2. A leckék

| # | slug | fő kérdés – téma („wow”) | témakör | modulok | nehézség |
|---|---|---|---|---|---|
| 01 | `01-nim` | Hogyan nyerhetsz mindig a gyufajátékban? – „akkor és csak akkor”, invariáns, bizonyítás, kettes számrendszer | 1 (+3) | MatLogic, TtTipp (DigBit) | 2 |
| 02 | `02-ketszer-szamolj` | Hány pókerkéz van? – binomiális együttható, Pascal-háromszög, kétféle összeszámlálás, fokszámösszeg | 2 | MatGraf, TtTipp | 2 |
| 03 | `03-maradekok` | Mi a 7²⁰²⁶ utolsó jegye? – maradékos számolás, oszthatósági szabályok, számrendszerek | 3 | MatVenn, TtTipp (DigBit) | 2 |
| 04 | `04-logaritmus` | Hány jegyű a legnagyobb ismert prím? – racionális kitevő, exponenciális függvény, logaritmus, logarléc | 4 | MatPlot, MatFv, TtTipp (MatLine) | 3 |
| 05 | `05-radiokarbon` | Hány éves Ötzi? – exponenciális folyamat, exponenciális egyenlet, illesztés, észszerűség | 5 (+4) | MatPlot, MatFv, MatRand, TtTipp | 3 |
| 06 | `06-gauss-buzaszem` | Elfér-e a világ búzatermése egy sakktáblán? – számtani és mértani sorozat, összegképletek bizonyítása | 6 | MatPlot, MatGeo, MatDarab, TtTipp | 2 |
| 07 | `07-kamat-hitel` | Mennyit fizetsz vissza egy tízmilliós hitelért? – kamatos kamat, gyűjtőjáradék, törlesztőrészlet | 6 (+5) | MatPlot, MatChart, DigSheet, TtTipp | 3 |
| 08 | `08-szogfuggvenyek` | Miért ugyanannyi a sin 30° minden háromszögben? – szögfüggvények hegyes- és tompaszögre, egységkör, háromszög területe | 7 | MatGeo, MatPlot, TtTipp | 2 |
| 09 | `09-szinusz-koszinusztetel` | Hogyan mérték meg a Mount Everestet, ha senki sem járt a csúcsán? – szinusztétel (bizonyítással), koszinusztétel | 7 | MatGeo, MatSzerk, TtTipp | 3 |
| 10 | `10-louvre-piramis` | Milyen meredek a Louvre üvegpiramisa? – térelemek hajlásszöge, gúla, testátló, felszín, térfogat | 8 | Mat3D, TtTipp | 3 |
| 11 | `11-archimedesz-gomb` | Mit vésett Arkhimédész a sírkövére? – Cavalieri-elv, gömb, kúp, henger, csonkakúp, forgástest | 8 | Mat3D, MatPlot, TtTipp | 3 |
| 12 | `12-vektorok` | Merre kormányozz, hogy egyenesen átérj a folyón? – vektorok, műveletek, koordináták, helyvektor, felezőpont | 9 | MatPlot, FizVec, TtTipp | 2 |
| 13 | `13-kor-egyenes-gps` | Hol vagy, ha három adótorony távolságát ismered? – egyenes és kör egyenlete, meredekség, merőlegesség, metszéspont | 9 | MatPlot, MatFv, TtTipp | 3 |
| 14 | `14-simpson` | Lehet-e mindkét csoportban jobb, és összesen mégis rosszabb? – Simpson-paradoxon, reprezentatív minta, sodrófa diagram | 10 | MatChart, MatPlot, MatRand, TtTipp | 2 |
| 15 | `15-izzosor` | Miért sötét az egész izzósor, ha csak egy izzó rossz? – független események, események szorzata és összege, komplementer, „legalább egy”, fagráf | 11 | MatGraf, MatRand, TtTipp | 2 |
| 16 | `16-lotto` | Megéri-e lottózni? – visszatevéses és visszatevés nélküli mintavétel, várható érték, biztosítás | 11 (+2) | MatRand, MatChart, TtTipp | 2 |

Nehézség = gyártási nehézség: 1 = egy fő vizuál; 2 = kész modulokra épülő animáció és egy új interakció; 3 = több
modul, saját `JELÖLT` blokk (4.3) vagy összetett szimuláció/3D. Új modul **nincs**; minden lecke ugyanabban a
hullámban készül (4.4).

Témakörönként (elsődleges → lecke): 1 (6) → 01 · 2 (10) → 02 (+16) · 3 (14) → 03 (+01) · 4 (12) → 04 (+05) · 5 (12) →
05 (+07) · 6 (18) → 06, 07 · 7 (14) → 08, 09 · 8 (20) → 10, 11 · 9 (14) → 12, 13 · 10 (12) → 14 · 11 (16) → 15, 16.

**Lektort ajánl** (nem kötelező; a `.md` végi `Szakmai ellenőrzés` blokkban jelezve, `"review"` spec nélkül):

| Lecke | Lektor | Mi miatt |
|---|---|---|
| 07 | pénzügyi oktatásban jártas tanár vagy közgazdász | annuitásképlet, THM-utalás, a „kockázat” szóhasználata; kitalált termékek valószerűsége |
| 14 | statisztikus | a vesekő-vizsgálat leegyszerűsítése (nem randomizált, időszakok), a „zavaró tényező” fogalma |
| 15 | orvos vagy epidemiológus (csak a 8. lépéshez) | a második teszt függetlenségi feltevése; a kitalált példa ne keltsen félelmet egy valódi szűréstől |
| 16 | – (tanári döntés) | a szerencsejáték-üzenet hangneme 17–18 éveseknek |

---

## 3. Briefek

Minden brief tartalma:

- **Fejléc** (témakör, spec);
- **Kerettanterv** (a lecke által lefedett sorok szó szerint);
- **Tanulási cél**;
- **Tévhitek**;
- **Kulcsvizuál** és **„wow”**;
- **Lépésvázlat** (8–9 lépés, az utolsó összefoglaló képben; panel legfeljebb 55 szó);
- **Tippelj előbb!**;
- **Interaktív**;
- **Sejtés → bizonyítás** (mit mutat, mit bizonyít);
- **Adatok** (a `### Adatok` rétegbe, státusszal; a *(saját számolás)* értéket a lecke újraszámolja);
- **Modulok** (részletesen: 4.2);
- **Ne ismételd**;
- **Buktatók**.

Fejléc minden leckében (a témakör címe szó szerint a `kerettanterv/temakorok.json` „gimnázium (4 évfolyamos)”,
„11–12” sorából): `tantárgy: Matematika · évfolyam: 11–12. · témakör: N. <cím>`. A címek: 1 „Halmazok, matematikai
logika”; 2 „Kombinatorika, gráfok”; 3 „Számelméleti ismeretek, számhalmazok épülése”; 4 „Hatvány, gyök, exponenciális
függvény, logaritmus”; 5 „Exponenciális folyamatok vizsgálata”; 6 „Sorozatok”; 7 „Trigonometria”; 8 „Térgeometria”;
9 „Koordinátageometria”; 10 „Leíró statisztika”; 11 „Valószínűség-számítás”. Spec mindenhol: `"math": true`,
`"maxWords": 55`; valós adatnál `"sources": true`.

Hivatkozások: „matek 9–10/NN”, „fizika 9–10/NN” – a többi sorozat leckéi (`leckek/<tárgy>-<sáv>/NN-…`).

### 01 · `01-nim` – Hogyan nyerhetsz mindig a gyufajátékban?

- **Fejléc:** `témakör: 1. Halmazok, matematikai logika`. Spec: `"math": true`, `"maxWords": 55`.
- **Kerettanterv:** „megállapítja egyszerű „ha ... , akkor ...” és „akkor és csak akkor” típusú állítások logikai
  értékét;” · „tud egyszerű állításokat indokolni és tételeket bizonyítani.” · „Egyszerű állítások indoklása, tételek
  bizonyítása” · „Stratégiai és logikai játékok” · javasolt: „Stratégiai játékok, például NIM játékok, táblás
  játékok” · „… összetett állítások logikai értékének meghatározása igazságtáblázat segítségével” · fogalom: „logikai
  műveletek” · (3.) „érti a helyi értékes írásmódot 10-es és más alapú számrendszerekben;”.
- **Tanulási cél:** Egy játékállás **vesztes**, ha a soron következő játékos bármit lép, az ellenfél nyerhet; **nyerő**,
  ha van lépés vesztes állásba. A NIM-ben (több gyufakupac; egy lépésben egy kupacból akárhányat elvehetsz; aki az
  utolsót viszi, nyer) egy állás **akkor és csak akkor** vesztes, ha a kupacok kettes számrendszerbeli alakjában
  minden helyiértéken **páros** sok 1-es áll. A tétel két „ha…, akkor…” állításból áll, mindkettőt be kell bizonyítani.
- **Tévhitek:**
  - „Aki kezd, az nyer” (vagy: „aki kezd, az veszít”) – az állástól függ.
  - „Mindig a legnagyobb kupacból kell sokat venni.”
  - „Ha egy állítás igaz, a megfordítása is” – itt mindkét irány igaz, de **külön** bizonyítást kér; az „akkor és csak
    akkor” éppen ezt jelenti.
  - „A játék szerencse kérdése” – teljes információs, véletlen nélküli játék: valamelyik félnek mindig van nyerő
    stratégiája.
- **Kulcsvizuál:** három gyufakupac (pl. 3, 4, 5 szál) egymás mellett; mellettük minden kupac **kettes
  számrendszerben**, oszlopokba rendezve (4-es, 2-es, 1-es helyiérték), a gyufák is ilyen csoportokba állnak össze. Az
  oszlopok alján egy-egy „páros/páratlan” lámpa. Lépéskor a gyufák elfogynak, a bitek átbillennek, a lámpák váltanak.
- **„Wow”:** a gép ellen játszva a diák mindig veszít – amíg meg nem látja a lámpákat. Utána ő nyer.
- **Lépésvázlat:**
  1. *Tippelj!* 3–4–5 gyufa, te kezdesz: nyersz vagy veszítesz, ha a gép jól játszik? Próbajáték a gép ellen.
  2. Két kupac: ha egyenlők, a második játékos „tükröz” – a kezdő veszít. (Egy mondat; a pohárjáték
     tükrözését a matek 7–8/11 mutatta, itt nem rajzoljuk újra.)
  3. Vesztes és nyerő állás – definíció rekurzióval; kis táblázat két kupacra (a × b rács, a vesztes cellák az átlón).
  4. Három kupac kettes számrendszerben: 3 = 011, 4 = 100, 5 = 101. A helyiérték-oszlopok paritása.
  5. A tétel: „Az állás vesztes ⇔ minden oszlopban páros sok 1-es van.” Két irány, igazságtáblával az „⇔”
     jelentése (`MatLogic`, `iff` oszlop) – csak ennyi igazságtábla, a matek 9–10/02 többi logikai anyagát nem ismétli.
  6. Bizonyítás, 1. irány: ha minden oszlop páros, **bármely** lépés elront legalább egy oszlopot (egy kupac
     csökken, tehát legalább egy bitje változik, és ez az oszlop páratlan lesz).
  7. Bizonyítás, 2. irány: ha van páratlan oszlop, **van** lépés, amely mindet páros-sá teszi (a legnagyobb
     helyiértékű páratlan oszlopban 1-est tartalmazó kupac bitjeit a páratlan oszlopokban átbillentjük: a szám
     csökken). ∎ A vásznon a 3–4–5-ből: a 3-as kupacból 2 szálat elvéve 1–4–5 lesz.
  8. Most te játszol: tetszőleges kezdőállás, a lámpák segítenek (kikapcsolhatók).
  9. Összefoglaló képben: vesztes ⇔ minden oszlop páros; a stratégia: mindig páros állást hagyj.
- **Tippelj előbb!** (1. lépés): nyer-e a kezdő a 3–4–5-ből? (Igen: a 3–4–5 nyerő állás a kezdőnek.)
- **Interaktív:** játék a gép ellen (kattintás a kupacra, csúszka: hány szálat veszel el); kezdőállás-választó
  (kupacméretek csúszkával, 1–7); „lámpák” kapcsoló. A gép optimálisan lép, vesztes állásból 1 szálat vesz el a
  legnagyobb kupacból (determinisztikusan, hogy a QA-kép ismételhető legyen).
- **Sejtés → bizonyítás:** a próbajáték és a kétkupacos táblázat sejtést ad; a tétel mindkét irányát a 6–7. lépés
  bizonyítja, és a panel kimondja: „Ez minden kupacméretre érvényes, nem csak a kipróbáltakra.”
- **Adatok:**
  - kezdőállás 3; 4; 5 (`list`): a bitek paritása 0; 1; 0, a nyerő lépés a 3-as kupacból 2 szál → 1; 4; 5
    *(saját számolás: 3 ⊕ 4 ⊕ 5 = 2, 3 ⊕ 2 = 1)*. A lecke a kódban számolja, `L.checks()`.
  - 1; 3; 5; 7 – vesztes állás a kezdőnek (minden oszlop páros) *(saját számolás)*; a „Marienbad”-változat neve és a
    film (1961) csak akkor kerülhet a megjegyzésbe, ha a lecke forrásban megnézi *(ellenőrizendő)*.
  - A tétel első közlése: C. L. Bouton, „Nim, a game with a complete mathematical theory”, *Annals of Mathematics*,
    1901–1902 *(ellenőrizendő: évfolyam, oldal)*. A „nim” szó eredete vitatott – a lecke nem állít róla semmit.
- **Modulok:** `TtTipp`, `MatLogic` (az „⇔” igazságtábla, 5. lépés). A gyufakupac és a bitoszlopok a lecke saját
  kódja; a `DigBit.toBits` használható a kettes alakhoz (opcionális átvétel, 4.2).
- **Ne ismételd:** matek 9–10/02 („ha…, akkor”, megfordítás, tagadás), matek 7–8/11 (pohárjáték, tükrözés). A
  „misère” változatot (aki az utolsót viszi, veszít) a lecke legfeljebb egy megjegyzésben említi.
- **Buktatók:** a „nyerő/vesztes” mindig a **soron következő** játékosra vonatkozik – a panel minden lépésben így
  fogalmazzon. A kettes számrendszer jelölése: 101₂ (alsó index; a `.md`-ben `101_2`).

### 02 · `02-ketszer-szamolj` – Hány pókerkéz van?

- **Fejléc:** `témakör: 2. Kombinatorika, gráfok`. Spec: `"math": true`, `"maxWords": 55`.
- **Kerettanterv:** „megold sorba rendezési és kiválasztási feladatokat;” · „konkrét szituációkat szemléltet és
  egyszerű feladatokat megold gráfok segítségével.” · „A binomiális együttható fogalmának ismerete, értékének
  kiszámítása” · „A gráf csúcsainak fokszámösszege és éleinek száma közötti összefüggés ismerete és alkalmazása
  gyakorlati feladatok megoldásában” · fogalmak: „faktoriális, binomiális együttható; csúcs fokszáma gráfban” ·
  javasolt: „Anagramma készítése a tanulók neveiből”, „A pókerben előforduló lehetséges nyerő lapkombinációk számának
  meghatározása”, „A Pascal-háromszög és tulajdonságai felfedeztetése például kéttagú összeg hatványaiban szereplő
  együtthatók segítségével”, „Különböző szituációk kétféle módon történő összeszámlálása és ebből következő egyszerű
  kombinatorikus összefüggések felfedezése”.
- **Tanulási cél:** Ha sorrendben számolunk, minden kiválasztást k!-szor számolunk – ezért osztunk: ez a
  **binomiális együttható**: (n alatt a k) = `n! / (k! · (n − k)!)`. Ugyanazt kétféleképpen megszámolva
  összefüggéseket kapunk: (n alatt a k) = (n alatt az n − k), a Pascal-azonosság, és a gráfban **a fokszámok
  összege az élek számának kétszerese**.
- **Tévhitek:**
  - „Az öt lap sorrendje számít” – a kézben nem; a sorrendes szám 120-szoros.
  - „A MATEMATIKA betűiből 10! szó rakható” – az egyforma betűk cseréje nem ad új szót.
  - „A ritkább kéz mindig az erősebb” – itt valóban, és ezért ilyen a póker rangsora; a lecke ezt **kiszámolja**,
    nem állítja.
  - „Hét ember mindegyike pontosan háromszor foghat kezet” – nem: 7 · 3 = 21 páratlan, a fokszámösszeg viszont páros.
- **Kulcsvizuál:** 52 lap legyezőben; öt lap egyenként kihúzva sorrend szerint, majd a 120 sorrend „egy kupacba
  omlik”. A Pascal-háromszög sorai úgy épülnek, hogy minden szám a fölötte álló kettőből **két színnel** (Anna benne
  van / nincs benne) folyik össze.
- **„Wow”:** 2 598 960 kéz – és a póker (négy egyforma) csak 624. Hét ember kézfogása lehetetlen, egyetlen
  szorzásból kiderül.
- **Lépésvázlat:**
  1. *Tippelj!* Hány különböző ötlapos kéz van egy 52 lapos pakliban? (kb. 300 ezer / kb. 2,6 millió / kb. 300 millió)
  2. Sorrendben: 52 · 51 · 50 · 49 · 48; minden kezet 5! = 120-szor számoltunk → osztunk. **Faktoriális**,
     **binomiális együttható**.
  3. Anagramma: MATEMATIKA – 10 betű, ebből 3 A, 2 M, 2 T: `10! / (3! · 2! · 2!)`. Ugyanaz az elv: az egyforma
     sorrendeket egynek számoljuk.
  4. Ritka kezek: póker, full, flöss – szorzási elvvel (melyik érték, melyik szín). Oszlopdiagram
     logaritmikus vagy törött tengellyel (a lecke dönt, és jelöli).
  5. Kétféle összeszámlálás I.: kiválasztani, ki **van** a kézben = kiválasztani, ki **nincs**:
     (n alatt a k) = (n alatt az n − k).
  6. Kétféle összeszámlálás II. – Pascal-azonosság: a k elemű részhalmazok vagy tartalmazzák Annát, vagy nem.
     Bizonyítás ∎; a háromszög épül.
  7. `(a + b)^3` kifejtése: mindhárom zárójelből `a`-t vagy `b`-t választunk → az együtthatók 1, 3, 3, 1 – a
     Pascal-háromszög 3. sora; a sor összege `2^n`.
  8. Gráf: minden kézfogás (él) két embernél (csúcsnál) számít → fokszámösszeg = 2 · élszám. Következmény: a páratlan
     fokú csúcsok száma páros; hét ember, mindenki 3 kézfogás: lehetetlen.
  9. Összefoglaló képben: „számold meg kétszer” – három azonosság egy képen.
- **Tippelj előbb!** (1. lépés): a pókerkezek száma; a 8. lépésben második, rövid tipp: „lehetséges-e?”.
- **Interaktív:** (1) a 2. lépésben csúszka k-ra (1–5): a sorrendes és a sorrend nélküli szám egymás mellett, a
  hányados mindig k!; (2) a Pascal-háromszögben egy elemre kattintva kiemelődik a két „szülő” és a két szín;
  (3) a 8. lépésben a diák élt húz két csúcs közé (vagy kapcsolóval), a fokszámok és az összeg élőben frissülnek.
- **Sejtés → bizonyítás:** a 2. lépés hányadosa mérés-szerű megfigyelés; a 5., 6. és 8. lépés bizonyít (kétféle
  összeszámlálás), `∎`-mel.
- **Adatok** *(saját számolás, a lecke `BigInt`-tel vagy pontos egészekkel újraszámolja)*: (52 alatt az 5) =
  2 598 960; sorrendben 311 875 200; póker (négy egyforma) 624; full 3744; flöss (színsor nélkül) 5108; sor (színsor
  nélkül) 10 200; két pár 123 552; MATEMATIKA 151 200; a Pascal-háromszög 10. sora 1, 10, 45, 120, 210, 252, 210, 120,
  45, 10, 1, összege 1024. A rangsor nevei (póker, full, flöss, sor, drill) a magyar szóhasználatban eltérhetnek:
  `### Feliratok` alá, a `.md` megjegyzésében jelölve.
- **Modulok:** `TtTipp`, `MatGraf` (`graph`: kézfogás-gráf; a Pascal-háromszög rajza). A kártyalap a lecke saját
  kódja (a ♠ ♥ ♦ ♣ jel a QA glifpróbáján menjen át; ha nem, rajzolt szín-ikon).
- **Ne ismételd:** matek 9–10/03 (fa-diagram, ruhák, könyvespolc, dobogó, „bizottság”, kézfogás **élszáma**),
  matek 7–8/02 (rácsutak, kerek asztal), matek 9–10/15 (Galton-deszka). A Pascal-háromszöget itt a kétféle
  összeszámlálás teszi újjá, nem a rácsút.
- **Buktatók:** a binomiális együttható jelölése. A build és a `MatText` **nem** ismeri (próba, 2026-12-16: a
  `` `(52 alatt az 5)` `` képletben az „alatt” és az „az” dőlt változó lesz – 6. fejezet, B2). Ezért a panelen
  backtick **nélkül**: „(52 alatt az 5)”, vagy a faktoriálisos alak képletként: `` `52! / (5! · 47!)` ``; a vásznon a
  kétszintes zárójeles alakot a lecke saját kódja rajzolja `L.tx`-szel (két szám egymás alatt, nagy zárójel). A
  szerencsejátékot a lecke semlegesen kezeli (kombinatorikai példa, nincs pénz, nincs tét).

### 03 · `03-maradekok` – Mi a 7²⁰²⁶ utolsó jegye?

- **Fejléc:** `témakör: 3. Számelméleti ismeretek, számhalmazok épülése`. Spec: `"math": true`, `"maxWords": 55`.
- **Kerettanterv:** „ismeri és alkalmazza az oszthatóság alapvető fogalmait;” · „ismeri és alkalmazza az oszthatósági
  szabályokat;” · „érti a helyi értékes írásmódot 10-es és más alapú számrendszerekben;” · „ismeri a számhalmazok
  épülésének matematikai vonatkozásait a természetes számoktól a valós számokig;” · „Összetett oszthatósági szabályok
  alkalmazása” · „Számolás osztási maradékokkal (például összeg, szorzat, hatvány maradéka)” · „Számok felírása
  10-estől különböző alapú számrendszerben” · „Számhalmazok műveleti zártsága” · fogalom: „relatív prímek” ·
  javasolt: „Oszthatósággal kapcsolatos „bűvésztrükkök” bemutatása”, „Halmazábra elkészítése a számhalmazokról”.
- **Tanulási cél:** Az összeg, a szorzat és a hatvány maradéka kiszámolható a **maradékokból** – a nagy számot nem
  kell kiszámolni. Ebből jönnek az oszthatósági szabályok (a 9-esé, mert 10 maradéka 9-cel osztva 1) és a
  hatványok utolsó jegyének ismétlődése. Összetett szabályhoz **relatív prím** tényezők kellenek.
- **Tévhitek:**
  - „A 7²⁰²⁶ utolsó jegyéhez ki kell számolni a 7²⁰²⁶-t.”
  - „Ha egy szám osztható 4-gyel és 6-tal, akkor 24-gyel is” – a 12 ellenpélda; 4 és 6 nem relatív prímek.
  - „A maradékokkal csak összeadni lehet.”
  - „A 9-es szabály varázslat / csak a 10-es számrendszerben van ilyen.” (Más alapban más szám kapja ezt a szerepet.)
- **Kulcsvizuál:** **maradékóra**: a 0…m − 1 maradékok körön (m = 7-nél a hét napjai is mellettük). Összeadás =
  körbelépés, szorzás = ismételt lépés, hatvány = egy pont ugrál a körön, amíg ciklusba nem ér. A 7 hatványainak
  utolsó jegye: 7 → 9 → 3 → 1 → 7 … négyes ciklus.
- **„Wow”:** a bűvésztrükk – „írj le egy háromjegyű számot kétszer egymás után, oszd el 7-tel, 11-gyel, 13-mal” –
  mindig maradék nélkül megy, és a végén visszajön a gondolt szám (`abcabc = abc · 1001 = abc · 7 · 11 · 13`).
- **Lépésvázlat:**
  1. *Tippelj!* A bűvésztrükk: marad-e maradék a három osztásnál? (A diák csúszkán választ háromjegyű számot.)
  2. A titok: `abcabc = abc · 1001`, és `1001 = 7 · 11 · 13`.
  3. Maradékóra: 2026. december 16. szerda; milyen nap lesz 100 nap múlva? `100 = 14 · 7 + 2` → péntek. Az összeg
     maradéka a maradékok összegének maradéka.
  4. Szorzat maradéka a körön; `13 · 15` maradéka 7-tel osztva a `6 · 1` maradéka.
  5. Hatvány maradéka: a 7 hatványai mod 10 – ciklus, `2026 = 4 · 506 + 2` → az utolsó jegy 9.
  6. A 9-es szabály bizonyítása: `10 = 9 + 1`, ezért minden helyiérték maradéka 1 → a szám maradéka a
     számjegyösszegé. ∎ (A 3-as ugyanígy; a 11-es váltakozó összeggel – egy mondat.)
  7. Összetett szabály: 6-tal osztható ⇔ 2-vel és 3-mal is; 24-gyel: **3-mal és 8-cal**, nem 4-gyel és 6-tal
     (ellenpélda 12). **Relatív prímek.**
  8. Más alapú számrendszer: 2026 kettes és hármas alapban (11111101010₂, 2202001₃); kettes alapban a párosság
     az utolsó jegy – mint 10-es alapban a 10-zel való oszthatóság.
  9. Összefoglaló képben: maradékóra + a számhalmazok halmazábrája (ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ; melyik művelet vezet ki
     belőlük: kivonás, osztás, gyökvonás – egy kép, hivatkozás a matek 9–10/01-re).
- **Tippelj előbb!** (1. lépés) a trükk; (5. lépés) a 7²⁰²⁶ utolsó jegye (1, 3, 7 vagy 9?).
- **Interaktív:** maradékóra-modulus csúszka (2–12), alap- és kitevőcsúszka: a ciklus pontjai rajzolódnak; a
  bűvésztrükkben háromjegyű szám csúszkán; számrendszer-váltó (alap 2–10) a 8. lépésben.
- **Sejtés → bizonyítás:** a ciklus a körön látható (mérés); a 2. és a 6. lépés bizonyít, a 7. ellenpéldával cáfol.
- **Adatok** *(saját számolás)*: 7ⁿ mod 10: 7, 9, 3, 1; 2026 mod 4 = 2 → 9; 2026 = 11111101010₂ = 2202001₃ =
  7EA₁₆ (a 16-os alak csak megjegyzés); 2026-12-16 szerda, +100 nap: 2027-03-26 péntek (Python `datetime`,
  ellenőrizve); 427 427 : 7 = 61 061, : 11 = 38 857, : 13 = 32 879.
- **Modulok:** `TtTipp`; a halmazábrához `MatVenn` (ha a beágyazott halmazokat nem tudja szépen, saját kód –
  a jelentés megnevezi); a 8. lépéshez a `DigBit.bin` opcionális. A maradékóra a lecke saját kódja (`JELÖLT`
  maradékóra, 4.3).
- **Ne ismételd:** matek 7–8/03 (fogaskerekek, lnko, lkkt, Eratoszthenész), matek 5–6/03 (sütik, prímek), matek
  9–10/01 és 7–8/01 (irracionális szám, szakaszos tizedes tört – csak a záró képben, hivatkozással).
- **Buktatók:** a kongruenciajelet (≡, mod) a kerettanterv nem kéri: a panel „… maradéka 7-tel osztva” alakot
  használjon; a `≡` legfeljebb egy megjegyzésben. A napok neve a `.md`-ben (felirat).

### 04 · `04-logaritmus` – Hány jegyű a legnagyobb ismert prím?

- **Fejléc:** `témakör: 4. Hatvány, gyök, exponenciális függvény, logaritmus`. Spec: `"math": true`,
  `"maxWords": 55`, `"sources": true`.
- **Kerettanterv:** „ismeri és alkalmazza a logaritmus fogalmát.” · „ismeri és alkalmazza az n-edik gyök fogalmát;” ·
  „ismeri és alkalmazza a racionális kitevőjű hatvány fogalmát és a hatványozás azonosságait;” · „képlettel adott
  függvényt hagyományosan és digitális eszközzel ábrázol;” · „adott értékkészletbeli elemhez megtalálja az értelmezési
  tartomány azon elemeit, amelyekhez a függvény az adott értéket rendeli.” · „Hatványozás pozitív alap és racionális
  kitevő esetén” · „A hatványozás szemléletes értelmezése irracionális kitevő esetén” · „Az exponenciális függvények
  ábrázolása hagyományosan és számítógéppel, a függvények tulajdonságai” · „A logaritmus értelmezése” · „Áttérés más
  alapú logaritmusra” · javasolt: „A permanencia-elv gyakorlati „kipróbálása” a definíció megadása előtt”,
  „Matematikatörténeti érdekességek (például déloszi probléma)”, „Nagy számok számjegyei számának meghatározása
  logaritmus segítségével”, „10-estől eltérő alapú logaritmus kiszámolása csak 10-es alapú logaritmus kiszámolására
  alkalmas számológéppel”.
- **Tanulási cél:** A hatványozást úgy terjesztjük ki törtkitevőre, hogy az azonosságok érvényben maradjanak
  (**permanencia-elv**): `2^(1/2) = √2`, `2^(1/3) = ∛2`. Irracionális kitevőnél a racionális közelítések határozzák
  meg az értéket. Az `x ↦ a^x` **exponenciális függvény**; megfordítása a **logaritmus**: `log_a b` az a kitevő,
  amelyre `a`-t emelve `b`-t kapunk. A szorzásból összeadás lesz (`lg(xy) = lg x + lg y`), és egy szám jegyeinek
  száma `⌊lg N⌋ + 1`.
- **Tévhitek:**
  - „A `2^(1/2)` a 2 fele, azaz 1.”
  - „`log(a + b) = log a + log b`.”
  - „Az exponenciális függvény valahol eléri a 0-t / negatív lesz.”
  - „A logaritmus csak 10-es alapú lehet” – minden pozitív, 1-től különböző alap jó, és áttérhetünk.
- **Kulcsvizuál:** a `2^n` pontjai a koordináta-rendszerben (n = 0, 1, 2, 3); a „lyukak” közéjük töltődnek: a 0 és az
  1 közötti kitevő-felezőponthoz a **mértani közép** tartozik (1 és 2 között √2), a harmadolópontokhoz ∛2 és ∛4.
  A pontokból folytonos görbe lesz. Utána a görbe az `y = x` egyenesre tükröződik: ebből lesz a `log_2 x`.
- **„Wow”:** egy 41 millió jegyű szám jegyeinek száma egyetlen szorzásból (`136 279 841 · lg 2`); és a logarléc:
  két skálát egymás mellé csúsztatva **összeadással szorzunk**.
- **Lépésvázlat:**
  1. *Tippelj!* A `2^136279841 − 1` (a legnagyobb ismert prím, 2026. december) hány jegyű? (kb. 4 millió / kb. 41
     millió / kb. 136 millió)
  2. Permanencia: ha `(2^(1/2))^2 = 2^1` érvényben marad, akkor `2^(1/2) = √2`. A felezőpontok a görbén.
  3. n-edik gyök: `2^(1/3) = ∛2` – a déloszi probléma (a kocka térfogatának megkétszerezése) egy mondatban, a
     hagyomány szerint *(ellenőrizendő: a forrás és a keltezés, a lecke „a hagyomány szerint” kerettel írja)*.
  4. Irracionális kitevő: `2^1,4`, `2^1,41`, `2^1,414` … nagyítással: az értékek egy számhoz tartanak (`2^√2 ≈ 2,6651`).
  5. Exponenciális függvények: csúszka az alapra (0,2…5): mind átmegy a (0; 1) ponton; `a > 1` nő, `0 < a < 1` csökken,
     `a = 1` állandó; mindig pozitív. (A matek 9–10/07 transzformációit nem ismétli.)
  6. A kérdés megfordul: „hányadik hatvány?” → **logaritmus**; a görbe tükröződik az `y = x`-re; `log_2 8 = 3`;
     értelmezési tartomány: `x > 0`. Megoldás grafikonról: `2^x = 5` → `x = log_2 5 ≈ 2,3219`.
  7. Logarléc: `lg(xy) = lg x + lg y` bizonyítása a `10^p · 10^q = 10^(p + q)` azonosságból ∎; két csúsztatható
     logaritmikus skálán `2 · 3 = 6`. Tévhit: `lg(2 + 3)` ≠ `lg 2 + lg 3`.
  8. Áttérés: `log_2 x = lg x / lg 2` – a `log_2`-skála az `lg`-skála `1 / lg 2 ≈ 3,3219`-szerese. A jegyek száma:
     `⌊136 279 841 · lg 2⌋ + 1 = 41 024 320` (a −1 nem változtat, mert `2^p` nem 10 hatványa).
  9. Összefoglaló képben: hatvány ↔ gyök ↔ logaritmus egy háromszögben (`a^x = b`: melyik ismeretlen).
- **Tippelj előbb!** (1. lépés): a jegyek száma; az eredmény a 8. lépésben.
- **Interaktív:** alapcsúszka (5. lépés); kitevő-nagyító (4. lépés, a tizedesjegyek száma csúszkán 1–4); logarléc:
  a felső skála húzható, az eredmény leolvasható és a kód szorzással ellenőrzi; a 8. lépésben kitevő-csúszka (`2^p`
  jegyeinek száma élőben, `BigInt`-tel ellenőrizve p ≤ 2000-ig).
- **Sejtés → bizonyítás:** a 2. lépés a permanencia-elvből **következtet** (nem bizonyít tételt, definíciót
  indokol – a panel így mondja); a 7. lépés azonossága bizonyított; a 4. lépés szemléltetés („mérés”).
- **Adatok:**
  - a legnagyobb ismert prím: `2^136279841 − 1`, 41 024 320 jegy, felfedezve 2024. október 12-én (GIMPS)
    *(ellenőrizve: https://www.mersenne.org/primes/, 2026-12-16; „2026. december, frissítendő” – új rekord bármikor
    jöhet)*. A jegyek számát a lecke **maga számolja** a kitevőből, és összeveti az adattal.
  - `lg 2 ≈ 0,3010`, `lg 3 ≈ 0,4771`, `lg 6 ≈ 0,7782`, `2^√2 ≈ 2,6651`, `∛2 ≈ 1,2599`, `log_2 5 ≈ 2,3219`,
    `1 / lg 2 ≈ 3,3219`, `136 279 841 · lg 2 ≈ 41 024 319,95` *(saját számolás)*.
  - Napier logaritmustáblája (1614) és a logarléc (Oughtred, 1620-as évek) *(ellenőrizendő; csak megjegyzésben)*.
- **Modulok:** `TtTipp`, `MatPlot` + `MatFv` (`curve`, `flip`, `diag`, `solve`), `MatLine` (a logarléc skálái
  ráépíthetők, vagy saját `JELÖLT` logaritmikus skála – 4.3).
- **Ne ismételd:** matek 9–10/04 (papírhajtogatás, egész és negatív kitevő, normálalak, „a Holdig”), matek 9–10/07
  (függvénytranszformációk), matek 9–10/01 (√2 irracionalitása).
- **Buktatók:** `lg` = 10-es alapú logaritmus (magyar jelölés), `log_a b`; az `ln` nem szerepel (0/6). A
  logarléc-skála jelei a vásznon ≥ 22 px – a sűrű beosztáshoz nagyítás kell, ne apró szám.

### 05 · `05-radiokarbon` – Hány éves Ötzi?

- **Fejléc:** `témakör: 5. Exponenciális folyamatok vizsgálata`. Spec: `"math": true`, `"maxWords": 55`,
  `"sources": true`.
- **Kerettanterv:** „a problémának megfelelő matematikai modellt választ, alkot;” · „a kiválasztott modellben megoldja
  a problémát;” · „a modellben kapott megoldását az eredeti problémába visszahelyettesítve értelmezi, ellenőrzi, és az
  észszerűségi szempontokat figyelembe véve adja meg válaszát;” · „egyenletek megoldását behelyettesítéssel,
  értékkészlet-vizsgálattal ellenőrzi;” · „megold egyszerű, a megfelelő definíció alkalmazását igénylő exponenciális
  egyenleteket, egyenlőtlenségeket.” · „Exponenciális folyamatok vizsgálata a természetben és a társadalomban” ·
  „A gyakorlati (például pénzügyi, biológiai, fizikai, demográfiai, ökológiai) problémának megfelelő matematikai modell
  választása, alkotása” · javasolt: „Gyakorlati, időben exponenciálisnak tekinthető változást mutató grafikonokra
  exponenciális függvény illesztése digitális eszköz segítségével, és az illesztett függvény paramétereinek
  értelmezése”.
- **Tanulási cél:** Az exponenciális folyamat modellje `N(t) = N_0 · (1/2)^(t / T)`. Ha az **időt** keressük,
  exponenciális egyenletet oldunk meg a logaritmus definíciójával: `t = T · log_2(N_0 / N)`. A modell eredményét
  ellenőrizni kell: behelyettesítéssel, észszerűséggel, és tudni kell, hol ér véget a modell érvényessége.
- **Tévhitek:**
  - „A szén-14 egyenletesen fogy: két felezési idő alatt elfogy.” (A fizika 9–10/11 cáfolta; itt csak egy grafikonon:
    egyenes ↔ görbe.)
  - „A radiokarbon módszerrel bármilyen régi lelet korát meg lehet mérni (dinoszaurusz is).”
  - „A modellből kijövő szám a pontos életkor.” – kalibráció kell, és a mérésnek hibája van.
- **Kulcsvizuál:** a csökkenő exponenciális görbe; a mért arány vízszintes vonala elmetszi; a metszéspont
  „lecsúszik” a t tengelyre – ez a megoldás. Mellette **félig logaritmikus** ábra: ugyanaz a görbe egyenessé
  egyenesedik, a meredeksége a felezési időt adja.
- **„Wow”:** a csökkenő görbéből egyenes lesz, ha a függőleges tengelyt logaritmikussá tesszük – és egy egyenest
  már vonalzóval is lehet illeszteni.
- **Lépésvázlat:**
  1. *Tippelj!* Ötzi teste kb. 5000 éves. A szervezetében egykor meglévő szén-14 hányad része maradt meg? (kb. 90 % /
     kb. 55 % / kb. 10 %)
  2. A modell: minden T év alatt felére. `N(t) = N_0 · (1/2)^(t/T)`; táblázat t = 0, T, 2T, 3T (hivatkozás: fizika
     9–10/11).
  3. Megfordítva: a mért arányból az idő. `(1/2)^(t/T) = 0,568` → `t = T · log_2(1 / 0,568)`. Megoldás grafikonon és
     logaritmussal; ellenőrzés behelyettesítéssel.
  4. Ötzi: a modell kb. 4700 évet ad; a régészeti kormeghatározás (kalibrálva) Kr. e. 3350–3100 közé teszi
     → 2026-ból nézve kb. 5100–5400 év. Miért tér el? A légkör szén-14-tartalma nem volt állandó; a laborok
     kalibrációs görbével javítanak. **A modell közelítés.**
  5. Észszerűség, egyenlőtlenség: mikor marad 1 %-nál kevesebb? `(1/2)^(t/5730) < 0,01` → `t > 38 000` év körül –
     ennél sokkal régebbi leletre (pl. 66 millió éves dinoszaurusz) a módszer nem használható.
  6. Tévhit: lineáris fogyás – a két grafikon egymáson; a „két felezési idő alatt elfogy” egyenes metszi a tengelyt,
     a valódi görbe sosem.
  7. Illesztés: zajos (kitalált, „szimulált mérés” bélyeg) mérési pontok; a diák a T csúszkával illeszt; a
     félig logaritmikus nézetben a pontok egyenesre esnek; az eltérés-négyzetösszeg kijelzése.
  8. Ugyanez máshol: Newton-féle hűlés – a tea és a szoba **hőmérséklet-különbsége** csökken exponenciálisan
     (kitalált adatokkal); a modell paraméterei: kezdeti különbség, felezési idő. A szobahőmérsékletnél lassul, nem áll meg
     hirtelen.
  9. Összefoglaló képben: modell → egyenlet → megoldás → ellenőrzés → észszerűség (körfolyamat).
- **Tippelj előbb!** (1. lépés). A 7. lépésben második tipp: „szerinted melyik T illik a pontokra?”.
- **Interaktív:** mért arány csúszka (3. lépés: a megoldás élőben vándorol); T-csúszka a 7. lépésben (illesztés), a
  tengely kapcsolója lineáris ↔ logaritmikus; a 8. lépésben a szobahőmérséklet csúszka.
- **Sejtés → bizonyítás:** az egyenlet megoldása levezetés (definícióból); az illesztés „mérés” bélyeges; a
  kalibráció csak említés, nem modellezzük.
- **Adatok:**
  - a ¹⁴C felezési ideje: **5730 ± 40 év** (régóta használt érték) és **5700 ± 30 év** (ENSDF/NNDC értékelés)
    *(részben: a források eltérnek – NNDC/ENSDF 5700 ± 30, NOAA és több nuklidtábla 5730; a lecke egyet választ, és a
    megjegyzés megnevezi; https://www.nndc.bnl.gov/ , keresés 2026-12-16)*. A „konvencionális radiokarbon-kor” Libby
    5568 éves felezési idejével számol (*(részben)*), ezt a lecke csak megjegyzésben említi.
  - Ötzi: konvencionális radiokarbon-kor **4550 ± 19 év BP** (a BP 1950-től számít), kalibrálva Kr. e. 3370–3100
    (95,4 %) *(részben: Kutschera és munkatársai laborjelentése egy keresési összefoglalóból; az elsődleges közlést a
    gyártó keresse meg, különben a lecke csak a kerekített „Kr. e. 3350–3100” tartományt írja, a Dél-tiroli Régészeti
    Múzeum vagy a National Geographic forrásával)*. A 0,568-as arány ebből számolt *(saját számolás: `2^(−4550/5568)`
    ≈ 0,5676; ebből T = 5730-cal ≈ 4682 év)*. Megtalálás: 1991 *(ellenőrizendő: pontos dátum)*.
  - `5730 · log_2 100 ≈ 38 069` év (1 %), `5730 · log_2 1000 ≈ 57 104` év (0,1 %) *(saját számolás)*.
  - A hűlés adatai **kitaláltak** („kitalált adat” bélyeg).
- **Modulok:** `TtTipp`, `MatPlot` + `MatFv` (`curve`, `solve`, `interval`), `MatRand` (a szimulált mérés zaja
  seedből). A félig logaritmikus tengely a lecke saját kódja (`JELÖLT` logaritmikus skála, 4.3).
- **Ne ismételd:** fizika 9–10/11 (kockás bomlás, egy mag véletlene, aktivitás, α-β-γ, orvosi nyomjelzés), biológia
  7–8/02 és földrajz 9–10/07 (mély idő – a földtörténeti skála nem kerül elő).
- **Buktatók:** „BP” = 1950 előtt; a „Kr. e. 3350” → „hány éve” átváltásnál nincs 0. év (`3350 + 2026 − 1`). A lecke
  nem állítja, hogy a modellbeli szám „Ötzi életkora” – az a halála óta eltelt idő.

### 06 · `06-gauss-buzaszem` – Elfér-e a világ búzatermése egy sakktáblán?

- **Fejléc:** `témakör: 6. Sorozatok`. Spec: `"math": true`, `"maxWords": 55`, `"sources": true`.
- **Kerettanterv:** „számtani és mértani sorozatokat adott szabály alapján felír, folytat;” · „a számtani/mértani
  sorozat n-edik tagját felírja az első tag és a különbség (differencia)/hányados (kvóciens) ismeretében;” · „a
  számtani/mértani sorozatok első n tagjának összegét kiszámolja;” · „A számsorozat fogalmának ismerete” ·
  „Számsorozat megadása képlettel, rekurzióval” · „A számtani és a mértani sorozat első n tagjának összegére vonatkozó
  képlet bizonyítása” · javasolt: „Tanulói kiselőadás … nevezetes sorozatokról, például Fibonacci-sorozat”, „Az első
  100 pozitív természetes szám összegének meghatározása a „kis” Gauss módszerével”, „A sakktáblára elhelyezett,
  mezőről mezőre kétszeres számú búzaszemek kérdésének bemutatása”.
- **Tanulási cél:** A **számsorozat** a pozitív egészeken értelmezett függvény; megadható képlettel vagy
  rekurzióval. A számtani sorozat összege `S_n = n · (a_1 + a_n) / 2` (két lépcső egymásra fordítva), a mértanié
  `S_n = a_1 · (q^n − 1) / (q − 1)` (az összeg és a q-szorosa „elcsúsztatva” kivonva). Mindkettőt bizonyítjuk.
- **Tévhitek:**
  - „A mértani sorozat csak egy gyorsabban növő számtani.” – a számtani pontjai egyenesen, a mértaniéi görbén;
    elég nagy n-re a mértani bármely számtanit lehagy.
  - „A 64. mezőn van a búza nagy része, a többi elhanyagolható” – majdnem igaz: a 64. mezőn eggyel **több** van, mint
    az összes előzőn együtt. (Ez meglepő, nem tévhit – a lecke így mutatja.)
  - „Az 1 + 2 + … + 100 = 100 · 100 / 2.”
- **Kulcsvizuál:** (1) két egyforma 1…100-as lépcső, az egyik elfordulva a másikra illeszkedik: 100 × 101-es
  téglalap; (2) sakktábla, a mezőkön búzaszem-kupacok, a 20. mező után a kupac „kilép” a tábláról, és
  összehasonlító képek követik (zsák, vagon, hajó, a világ éves termése – csak számolt, forrásolt arányokkal).
- **„Wow”:** a teljes tábla kb. ezer évnyi világtermés – és ez egyetlen kivonásból jön.
- **Lépésvázlat:**
  1. *Tippelj!* Mennyi búza kerül a táblára? (egy zsák / egy vasúti szerelvény / a világ termésének sokszorosa)
  2. Sorozat mint függvény: n ↦ `a_n` pontjai; képlet és rekurzió (`a_(n+1) = a_n + d`, `a_(n+1) = a_n · q`); a
     Fibonacci-sorozat mint rekurzió, amelyhez nincs „+d” vagy „·q” (egy mondat).
  3. Számtani sorozat: `a_n = a_1 + (n − 1) · d` – a pontok egy egyenesen (lejtő = d).
  4. Kis Gauss: két lépcső → téglalap → `S_100 = 100 · 101 / 2 = 5050`; általánosan `S_n = n · (a_1 + a_n) / 2`.
     Bizonyítás ∎. Az anekdota „a hagyomány szerint”.
  5. Mértani sorozat: `a_n = a_1 · q^(n − 1)`; a pontok görbén; a 4. lépés lépcsőjével összevetve.
  6. A mértani összeg bizonyítása: `S` és `q · S` egymás alatt eggyel elcsúsztatva – a közös tagok kiesnek:
     `q · S − S = a_1 · q^n − a_1`. ∎ q = 2-re `S_64 = 2^64 − 1`.
  7. Hányadik mezőn lesz egy tonna? `2^(n − 1) · 0,04 g ≥ 10^6 g` → a 26. mezőn (logaritmussal, hivatkozás a 04-re
     nincs – a lecke itt levezeti).
  8. A teljes tábla: `2^64 − 1 ≈ 1,8 · 10^19` szem; tömeg és a világ éves búzatermése – hány év? Csúszka: egy szem
     tömege (30–60 mg).
  9. Összefoglaló képben: két sorozat, két képlet, két bizonyítás egymás mellett.
- **Tippelj előbb!** (1. lépés).
- **Interaktív:** a 3. és 5. lépésben `a_1`, `d`, `q` csúszka (a pontok és a képlet élőben); a 4. lépésben n csúszka
  (a lépcső mérete); a 8. lépésben szemtömeg-csúszka.
- **Sejtés → bizonyítás:** a 4. és a 6. lépés bizonyít (a kerettanterv kéri); a 8. lépés becslés („becslés” bélyeg).
- **Adatok:**
  - `2^64 − 1 = 18 446 744 073 709 551 615` *(saját számolás; a lecke `BigInt`-tel – a `number` adattípus nem
    pontos ekkora egészre, 6. fejezet B1)*; 1 + … + 100 = 5050.
  - egy búzaszem tömege: az ezerszemtömeg kb. 35–50 g *(ellenőrizendő: agrár forrás, pl. NAIK vagy egyetemi
    jegyzet)*; 40 mg-mal a tábla ≈ 7,4 · 10^11 t *(saját számolás)*.
  - a világ éves búzatermése: kb. 780–800 millió t (2023 körül) *(részben: FAO-előrejelzések 781–786 millió t 2023-ra,
    a 2023/24-es gazdasági évre 791,5 millió t; a gyártó a FAOSTAT-ból vegye az utolsó lezárt naptári évet:
    https://www.fao.org/faostat/ )*. 40 mg-mal és 790 millió t-val ≈ 934 év *(saját számolás)*.
  - a 26. mezőn `2^25 · 0,04 g ≈ 1,34 t` *(saját számolás)*.
  - A legenda (a sakk feltalálója és a király) *(ellenőrizendő: legkorábbi forrás; a lecke „a legenda szerint” mondja)*;
    Gauss-anekdota („a hagyomány szerint”, Sartorius von Waltershausen életrajza, 1856 *(ellenőrizendő)*).
- **Modulok:** `TtTipp`, `MatPlot` (sorozatpontok), `MatGeo` + `MatDarab` (a két lépcső merev mozgása). A
  búzakupac és a sakktábla saját kód.
- **Ne ismételd:** matek 5–6/12 (gyufaházak szabálya), matek 9–10/04 (papírhajtogatás, „a Holdig” – a duplázás mint
  hatvány már ott volt: a 06 az **összeget** viszi).
- **Buktatók:** a vásznon a 20 jegyű szám tagolva (`U.fmt` nem pontos 2⁵³ fölött – saját `BigInt`-tagolás); a
  világtermés-összevetés „becslés” bélyeget kap.

### 07 · `07-kamat-hitel` – Mennyit fizetsz vissza egy tízmilliós hitelért?

- **Fejléc:** `témakör: 6. Sorozatok`. Spec: `"math": true`, `"maxWords": 55`. A `.md` végén `Szakmai ellenőrzés`
  blokk (ajánlott lektor: pénzügyi oktatás).
- **Kerettanterv:** „ismeri és alkalmazza a százalékalap, -érték, -láb, -pont fogalmát;” · „mértani sorozatokra
  vonatkozó ismereteit használja gazdasági, pénzügyi, természettudományi és társadalomtudományi problémák
  megoldásában.” · „Megtakarítási és kamatozási formák, ezek összehasonlítása” · „Egyszerű kamat, kamatos kamat,
  gyűjtőjáradék és törlesztőrészlet számítása” · „Megtakarítási, befektetési és hitelfelvételi lehetőségekkel és azok
  kockázati tényezőivel kapcsolatos feladatok megoldása” · fogalmak: „tőke, kamatláb, kamat, futamidő,
  gyűjtőjáradék, törlesztőrészlet” · (5.) „ismeri és alkalmazza a logaritmus fogalmát.”
- **Tanulási cél:** Az egyszerű kamat számtani, a **kamatos kamat** mértani sorozat. A rendszeres befizetés
  (**gyűjtőjáradék**) és a hitel **törlesztőrészlete** egy mértani sor összegéből jön:
  `A = P · r · q^n / (q^n − 1)`, ahol `q = 1 + r` a havi kamattényező. A futamidő és a kamatláb kis változása nagy
  különbséget okoz a visszafizetett összegben.
- **Tévhitek:**
  - „10 millió, 20 év, 6 % → 10 · 1,06 = 10,6 milliót fizetek vissza.”
  - „A hosszabb futamidő olcsóbb, mert kisebb a havi részlet.”
  - „Minden részletből ugyanannyi megy a tartozás csökkentésére.” – eleinte főleg kamatot fizetünk.
  - „1 % kamatemelés = 1 %-kal nagyobb részlet.” (százalékpont ↔ százalék; a matek 7–8/05 már mutatta, itt csak a
    következménye.)
- **Kulcsvizuál:** a tartozás „hegye”: hónapról hónapra a kamat ráteszi a magáét, a részlet lefarag egy darabot; a
  hegy 240 hónap alatt nullára fogy. Alatta halmozott oszlopok: minden részlet kamat- és tőkerészre bontva.
- **„Wow”:** a 10 milliós, 20 éves, évi 6 %-os (kitalált) hitelért kb. 17,2 milliót fizetünk vissza; 8 %-on már
  20 milliónál többet.
- **Lépésvázlat:**
  1. *Tippelj!* Mennyit fizetsz vissza összesen? (kb. 12 / 17 / 22 millió Ft)
  2. Egyszerű és kamatos kamat: 1 millió Ft, 5 %, 10 év → 1,5 millió ↔ ≈ 1,63 millió; két pontsor (számtani,
     mértani).
  3. Duplázódási idő: `1,05^n = 2` → `n = lg 2 / lg 1,05 ≈ 14,2` év (a „72-es szabály” közelítés csak megjegyzés).
  4. Gyűjtőjáradék: évente 120 000 Ft, 10 évig, 5 %; minden befizetés más ideig kamatozik → mértani sor,
     `S = a · q · (q^n − 1) / (q − 1)` ≈ 1 584 814 Ft.
  5. A hitel mint fordított gyűjtőjáradék: a bank pénze kamatozik, a részleteink is; a végén a kettő egyenlő →
     a törlesztőrészlet képlete. 10 millió, 240 hónap, havi 0,5 % → ≈ 71 643 Ft.
  6. Törlesztési táblázat: az első hónapban a részletből 50 000 Ft kamat; a tőkerész nő (táblázat + halmozott
     oszlopok).
  7. Kockázat: változó kamat – 4 %, 6 %, 8 % mellett a részlet és a teljes visszafizetés (csúszka); futamidő 10 ↔ 20 év.
  8. Tévhit: „hosszabb = olcsóbb” – kisebb részlet, nagyobb összeg. A THM fogalma egy mondatban (a díjak is
     benne vannak).
  9. Összefoglaló képben: egyszerű kamat – kamatos kamat – gyűjtőjáradék – törlesztés: négy sorozat egy ábrán.
- **Tippelj előbb!** (1. lépés).
- **Interaktív:** kamatláb (2–10 %), futamidő (5–30 év), hitelösszeg csúszka; a 6. lépésben a táblázat görgethető
  hónapra (csúszka), a sor kiemelődik.
- **Sejtés → bizonyítás:** a 4. és 5. lépés képlete a mértani összegképletből **levezetés** (a 06 bizonyítását nem
  ismétli, hivatkozik a képletre).
- **Adatok:**
  - minden termék, kamat, díj **kitalált** („kitalált adat” bélyeg, `<!-- kitalált példa -->`). A számok *(saját
    számolás)*: 1 000 000 · 1,05¹⁰ ≈ 1 628 895; gyűjtőjáradék (év eleji befizetés) ≈ 1 584 814, (év végi) ≈ 1 509 347;
    részlet 6 %-on ≈ 71 643, összesen ≈ 17 194 345; 4 %-on ≈ 60 598 / 14 543 528; 8 %-on ≈ 83 644 / 20 074 562; 10 év,
    6 %-on ≈ 111 021 / 13 322 460; `lg 2 / lg 1,05 ≈ 14,21`.
  - A havi kamat itt „évi kamatláb / 12” (a gyakorlatban a bankok számítása eltérhet – a panel kimondja).
  - A jegybanki alapkamat legfeljebb `> megjegyzés:`-ben, a pontos dátummal: a terv csak a 2026. februári 6,25 %-ot
    találta *(részben: keresési összefoglaló, MNB-sajtóközlemény alapján)*; a 2026. decemberi döntés
    *(ellenőrizendő: https://www.mnb.hu/monetaris-politika/a-monetaris-tanacs)*. Ha nem ellenőrizhető, kimarad.
- **Modulok:** `TtTipp`, `MatPlot` (pontsorok, görbe), `MatChart` (halmozott oszlopok), `DigSheet` v1.2 (a
  törlesztési táblázat: `^` hatvány és képletek a modellben vannak; `DigSheet.bind` egyszer). Ha a `DigSheet` túl
  nehéz a 240 soros táblához, a lecke csak 12 sort mutat görgetve.
- **Ne ismételd:** matek 7–8/05 (két bankszámla díja, keverés, százalékpont), földrajz 9–10/14 (infláció, jegybank,
  reálkamat, devizahitel, adósságcsapda – a 07 a **képletet** adja, a közgazdasági hátteret nem).
- **Buktatók:** valódi bank, termék, logó nincs; befektetési tanács nincs; a „kockázat” itt csak kamatkockázat (a
  panel ezt kimondja). Pénz egész forintra, `U.fmt` ezres tagolással.

### 08 · `08-szogfuggvenyek` – Miért ugyanannyi a sin 30° minden háromszögben?

- **Fejléc:** `témakör: 7. Trigonometria`. Spec: `"math": true`, `"maxWords": 55`.
- **Kerettanterv:** „ismeri hegyesszögek szögfüggvényeinek definícióját a derékszögű háromszögben;” · „ismeri
  tompaszögek szögfüggvényeinek származtatását a hegyesszögek szögfüggvényei alapján;” · „ismeri a hegyes- és
  tompaszögek szögfüggvényeinek összefüggéseit;” · „alkalmazza a szögfüggvényeket egyszerű geometriai számítási
  feladatokban;” · „a szögfüggvény értékének ismeretében meghatározza a szöget;” · „kiszámítja háromszögek
  területét;” · „Összefüggések ismerete egy adott szög különböző szögfüggvényei között: pitagoraszi összefüggés,
  pótszögek és mellékszögek szögfüggvényei” · „Szögfüggvény értékének ismeretében a szög meghatározása számológép
  segítségével” · „Háromszög területének kiszámítása két oldal és a közbezárt szög ismeretében” · fogalmak: „szinusz,
  koszinusz, tangens”.
- **Tanulási cél:** Hasonló derékszögű háromszögekben az oldalak aránya csak a szögtől függ – ezért van neve:
  **szinusz, koszinusz, tangens**. Egységnyi átfogónál a szinusz és a koszinusz maga a két befogó (egységkör). Tompaszögre
  a mellékszög tükrözésével terjesztjük ki: `sin(180° − α) = sin α`, `cos(180° − α) = −cos α`. A háromszög területe
  `T = a · b · sin γ / 2`.
- **Tévhitek:**
  - „A 100 %-os emelkedő függőleges.” – 45° (tan α = 1).
  - „A szinusz arányos a szöggel: sin 60° = 2 · sin 30°.”
  - „Tompaszögnek nincs szinusza, mert nincs derékszögű háromszöge.”
  - „A nagyobb háromszögben a sin 30° nagyobb.”
- **Kulcsvizuál:** egy rámpa három méretben egymásra nagyítva (a matek 9–10/13 nagyítására hivatkozva); a három
  arány-kijelző nem mozdul. Utána az egységkör: a sugár forog 0°-tól 180°-ig, a pont függőleges vetülete (sin) és
  vízszintes vetülete (cos) színes szakaszként követi; 90° után a koszinusz-szakasz átfordul negatívba.
- **„Wow”:** a 30°-os és a 150°-os háromszög területe ugyanannyi – mert a magasság ugyanakkora (a tükrözött kép
  mutatja).
- **Lépésvázlat:**
  1. *Tippelj!* Két rámpa: 1 m magas, 4 m vízszintes és 2 m magas, 8 m vízszintes – melyik meredekebb? (egyforma)
  2. Hasonlóság → arány: a szög ugyanaz, az arányok ugyanazok (nagyítás-csúszka). Definíció: `sin α`, `cos α`, `tg α`
     (a magyar jelölés: `tg`).
  3. Egységnyi átfogó: a derékszögű háromszög az egységkörben; `sin^2 α + cos^2 α = 1` (Pitagorasz).
  4. Pótszög: a háromszöget „megfordítva” `sin(90° − α) = cos α`.
  5. Visszafelé: egy „8 %-os emelkedő” tábla → `tg α = 0,08` → `α ≈ 4,57°`; és a 100 % → 45° (tévhit).
  6. Tompaszög: a sugár továbbfordul; a pont a mellékszög tükörképe → `sin(180° − α) = sin α`,
     `cos(180° − α) = −cos α`, `tg(180° − α) = −tg α`. (Definíció származtatással, ahogy a kerettanterv kéri.)
  7. Terület: két oldal rögzítve (5 és 4), a közbezárt szög csúszkán → `T = a · b · sin γ / 2`; legnagyobb 90°-nál
     (10), 30°-nál és 150°-nál egyaránt 5.
  8. Tévhit: „a szinusz arányos a szöggel” – sin 30° = 0,5, sin 60° ≈ 0,8660 ≠ 1; a 90°-os tangens nincs értelmezve.
  9. Összefoglaló képben: egységkör, félkör 0°–180°, a három szögfüggvény és a területképlet.
- **Tippelj előbb!** (1. lépés); (7. lépés) „melyik szögnél a legnagyobb a terület?”.
- **Interaktív:** nagyítás-csúszka (2.), szögcsúszka 0°–180° (3., 6. lépés; a 90° körül a tangens „nincs” felirattal),
  emelkedő-csúszka %-ban (5.), közbezárt szög csúszka (7.).
- **Sejtés → bizonyítás:** a 2. lépés a hasonlóságból következtet (indoklás); a 3. lépés a Pitagorasz-tételből
  bizonyít; a 6. lépés definíció (a panel kimondja, hogy ez megállapodás, amely összhangban van a hegyesszögekkel).
- **Adatok** *(saját számolás)*: sin 30° = 0,5; sin 60° ≈ 0,8660; cos 120° = −0,5; tg 150° ≈ −0,5774;
  `arctg 0,08 ≈ 4,5739°` (a vásznon 4,57°); a 7. lépés területei 5, ≈ 8,66, 10, ≈ 8,66, 5. A „8 %-os emelkedő” tábla
  magyar KRESZ-jelentése (100 m vízszintesre 8 m emelkedés) *(ellenőrizendő: a KRESZ táblájának hivatalos leírása; ha
  nem ellenőrizhető, a lecke kitalált útjelzőt használ, „vázlat”)*.
- **Modulok:** `TtTipp`, `MatGeo` (háromszög, szögív, derékszögjel, húzható csúcs), `MatPlot` (egységkör
  koordinátarendszerben). Az egységkör-szögfüggvény ábra a lecke saját kódja (`JELÖLT` egységkör, 4.3).
- **Ne ismételd:** matek 9–10/13 (torony magassága hasonlósággal, Thalész és a piramis), matek 9–10/11 (Thalész-kör).
  A tangens jele: **tg** (magyar tankönyvi), a `tan` legfeljebb a számológép gombjaként (felirat).
- **Buktatók:** 0°–180° között marad (0/2); a fok jele szóköz nélkül (`45°`); a 4 tizedesjegy szabálya (0/10).

### 09 · `09-szinusz-koszinusztetel` – Hogyan mérték meg a Mount Everestet, ha senki sem járt a csúcsán?

- **Fejléc:** `témakör: 7. Trigonometria`. Spec: `"math": true`, `"maxWords": 55`, `"sources": true`.
- **Kerettanterv:** „ismeri és alkalmazza a szinusz- és a koszinusztételt.” · „Szinusz- és koszinusztétel ismerete és
  alkalmazása” · „A szinusztétel bizonyítása” · „Számítások négyszögekben, sokszögekben szögfüggvények segítségével” ·
  „A környezetben található tárgyak magasságának, pontok távolságának meghatározása mért adatokból számítva” ·
  fogalmak: „szinusztétel, koszinusztétel” · javasolt: „Épület magasságának meghatározása a látószög és a távolságok
  mérésének segítségével csoportmunkában”, „… a trigonometrikus ismeretek hétköznapi életben … például: … GPS
  működése”.
- **Tanulási cél:** Bármely háromszögben `a / sin α = b / sin β = c / sin γ` (**szinusztétel**, bizonyítással), és
  `c^2 = a^2 + b^2 − 2ab · cos γ` (**koszinusztétel**: a Pitagorasz-tétel „javított” alakja). Ezekkel olyan pont
  távolsága és magassága is kiszámolható, amelyhez nem lehet odamenni – két mérőpontból, egy ismert alapvonallal
  (**háromszögelés**). Két oldal és a kisebbikkel szemközti szög nem mindig határozza meg a háromszöget.
- **Tévhitek:**
  - „Magasságméréshez a torony talppontjáig kell mérni.” (Elég két mérőpont és az alapvonal.)
  - „A koszinusztétel egy új, a Pitagorasztól független képlet.” – derékszögnél pontosan az.
  - „Két oldal és egy szög mindig egy háromszöget ad.” – a kétértelmű esetben kettőt, vagy egyet sem.
- **Kulcsvizuál:** a folyó túlpartján álló torony; két mérőpont (A, B) a parton, a két emelkedési szög ívként; a
  háromszög A–B–csúcs kiemelve, a szinusztétel aránya élőben. A koszinusztételnél a három oldalra rajzolt négyzet:
  a `c^2` négyzet és az `a^2 + b^2` közti különbség egy **téglalap** (`2ab · |cos γ|`), amely a γ csúszkával 90°-nál
  eltűnik, tompaszögnél „átkerül a másik oldalra”.
- **„Wow”:** az Everest magasságát 1856-ban, több mint száz kilométerről, háromszögeléssel határozták meg – az akkori
  szám alig néhány méterrel tér el a maitól.
- **Lépésvázlat:**
  1. *Tippelj!* A torony talpát nem érjük el. A-ból 30°, a 50 m-rel közelebbi B-ből 45° alatt látszik a csúcs.
     Milyen magas? (kb. 50 / 68 / 100 m)
  2. Miért nem elég a matek 9–10/13 módszere (hasonlóság, árnyék)? Ott ismertük a talppont távolságát.
  3. Szinusztétel – sejtés: húzható háromszög, a három hányados kijelzése („mérés” bélyeg).
  4. Bizonyítás: a C-ből húzott magasság kétféleképpen: `m = b · sin α = a · sin β` → `a / sin α = b / sin β`. ∎
     Tompaszögnél a 08 eredménye (`sin(180° − β) = sin β`) kell – a lecke egy mondatban megismétli, nem hivatkozik rá.
  5. A torony: az A–B–csúcs háromszög szögei 30°, 135°, 15°; `BT = 50 · sin 30° / sin 15°`, a magasság
     `BT · sin 45° ≈ 68,3 m`.
  6. Koszinusztétel: a négyzetek és a javító téglalap a γ csúszkával; 90°-nál Pitagorasz.
  7. Tévhit – a kétértelmű eset: `a = 5`, `b = 7`, `α = 40°` → a B csúcs körül 5 egység sugarú kör kétszer metszi a
     szárat: β ≈ 64,15° vagy ≈ 115,85°. Csúszkával 0, 1 vagy 2 háromszög.
  8. Az Everest: a „XV. csúcs” háromszögelése (vázlat); a számolt magasság és a mai érték; miért kell korrekció
     (Föld görbülete, fénytörés – egy mondat, a modell síkbeli).
  9. Összefoglaló képben: melyik adatokból melyik tétel (oldal–szög párok).
- **Tippelj előbb!** (1. lépés).
- **Interaktív:** húzható háromszögcsúcsok (3. és 6. lépés), γ csúszka (6.), az alapvonal és a két szög csúszkája (5.),
  az `a` oldal csúszkája a kétértelmű esetben (7.).
- **Sejtés → bizonyítás:** 3. lépés „mérés”; 4. lépés bizonyítás (a kerettanterv kéri); a koszinusztételt a lecke
  **nem bizonyítja** teljesen – a panel kimondja, és a 6. lépés képe a magasság-talppontos levezetés vázlatát adja
  (`c^2 = (a − b · cos γ)^2 + (b · sin γ)^2`).
- **Adatok:**
  - a torony-példa **kitalált** (`<!-- kitalált példa -->`): 30°, 45°, 50 m → ≈ 68,30 m; `BT ≈ 96,59 m`
    *(saját számolás)*.
  - kétértelmű eset: `b · sin α ≈ 4,4995 < 5 < 7` → β ≈ 64,15° vagy 115,85° *(saját számolás)*.
  - a koszinusztétel példája: `a = 5`, `b = 7`, `γ = 60°` → `c = √39 ≈ 6,24` *(saját számolás)*.
  - Everest: a Great Trigonometrical Survey 1856-ban közölt értéke **29 002 láb** (≈ 8840 m) *(részben: több
    másodlagos forrás egyezik; a számolás Radhanath Sikdar nevéhez kötődik – a hozzájárulás mértéke a források
    szerint eltér, a lecke óvatosan fogalmaz)*; a mai hivatalos érték **8848,86 m** (Nepál és Kína közös bejelentése,
    2020) *(ellenőrizendő)*. A mérési távolság (kb. 170 km) és a mérőállomások *(ellenőrizendő)*: ha nincs forrás,
    a 8. lépés csak a két magasságot és a „több mint száz km” tényt írja.
- **Modulok:** `TtTipp`, `MatGeo` (háromszög, szögív, húzás), `MatSzerk` (a kétértelmű eset körzős metszése). A
  háromszögelési lánc vázlata saját kód („vázlat” bélyeg).
- **Ne ismételd:** matek 9–10/13 (torony árnyékkal, Thalész és a piramis), matek 9–10/09 (Pitagorasz átdarabolással).
- **Buktatók:** emelkedési szög a vízszinteshez mérve; a magyar jelölés `a, b, c` ↔ `α, β, γ` (szemben fekvő párok).
  A vásznon a szögív felirata ne lógjon a szárra (`G.angle` `bg`).

### 10 · `10-louvre-piramis` – Milyen meredek a Louvre üvegpiramisa?

- **Fejléc:** `témakör: 8. Térgeometria`. Spec: `"math": true`, `"maxWords": 55`, `"sources": true`.
- **Kerettanterv:** „ismeri és feladatmegoldásban alkalmazza a térelemek kölcsönös helyzetét, távolságát és
  hajlásszögét;” · „ismeri és alkalmazza a hasáb, a henger, a gúla, a kúp, a gömb, a csonkagúla, a csonkakúp
  (speciális testek) tulajdonságait;” · „lerajzolja a kocka, téglatest, egyenes hasáb, egyenes körhenger, egyenes gúla,
  forgáskúp hálóját;” · „kiszámítja a speciális testek felszínét és térfogatát egyszerű esetekben;” · „Térelemek
  kölcsönös helyzetének, távolságának és hajlásszögének ismerete, alkalmazása feladatmegoldásban” · fogalmak:
  „n-oldalú szabályos gúla, …, alaplap, oldallap, alapél, oldalél, …, testmagasság, test hálója” · javasolt: „A Louvre
  bejárataként épített üvegpiramis földfelszín feletti térfogatának és az üvegfelület felszínének meghatározása
  (szükséges adatok gyűjtése az internetről)”.
- **Tanulási cél:** A térben két egyenes lehet metsző, párhuzamos vagy **kitérő**. Egyenes és sík hajlásszöge az
  egyenes és a síkra eső **merőleges vetülete** közti szög; két síké a metszésvonalukra merőleges síkban mért szög.
  A szabályos négyoldalú gúlában ezért az **oldalél** és az **oldallap** hajlásszöge különbözik. Felszín, térfogat
  `V = T_a · m / 3`.
- **Tévhitek:**
  - „A gúla meredeksége egyetlen szám.” – az oldalél és az oldallap hajlásszöge más (kb. 40° és 50°).
  - „Két egyenes, amely nem metszi egymást, párhuzamos.” – a térben lehet kitérő.
  - „Az oldallap hajlásszögét az oldalél mentén kell mérni.”
- **Kulcsvizuál:** forgatható 3D piramis (Mat3D) a papírszerű rácson; a csúcsból a talppontba húzott magasság; egy
  oldalél és a vetülete (az alap átlójának fele) mint derékszögű háromszög; egy oldallap és az alap hajlásszöge az
  alapél felezőpontjánál (oldalmagasság – apotéma – és az alap fele). A két háromszög egymás mellé „kiterül” a síkba.
- **„Wow”:** a piramis körbeforgatható, és a „meredekség” kétféle értéke szemmel látható; a források 1–2°-kal eltérő
  szöget adnak – „a forrás is adat”.
- **Lépésvázlat:**
  1. *Tippelj!* Melyik a meredekebb: a piramis oldaléle vagy az oldallapja (az alaphoz képest)?
  2. Térelemek: a piramis élei között metsző, párhuzamos (alapélek) és kitérő párok (egy alapél és a vele nem
     közös csúcsú oldalél) – kiemeléssel, forgatható nézetben.
  3. Egyenes és sík hajlásszöge: az oldalél merőleges vetülete az alapsíkon; derékszögű háromszög `m`, `a√2 / 2`.
  4. Két sík hajlásszöge: az oldallap és az alaplap; mérés a közös élre merőleges síkban – `m`, `a / 2`, oldalmagasság.
  5. Tévhit: a két szög egymás mellett, számmal (≈ 40,3° ↔ ≈ 50,2° a Louvre hivatalos adataival).
  6. A Louvre-piramis: adatok forrásonként (csúszka/kapcsoló a forrás között) → a szögek, az oldalél és az
     oldalmagasság élőben; „a forrás is adat”.
  7. Felszín és térfogat: az üvegfelület a **palást** (4 háromszög, az alap nem üveg) ≈ 1914 m²; a térfogat ≈ 8575 m³
     (hivatalos adatokkal). Háló: a gúla kiterítve (Mat3D `pyramidNet`).
  8. Távolság a térben: a csúcs távolsága az alapsíktól (= testmagasság); egy kockában két kitérő él távolsága (=
     élhossz) – a közös merőleges kiemelve.
  9. Összefoglaló képben: háromféle helyzet, kétféle hajlásszög, egy térfogatképlet.
- **Tippelj előbb!** (1. lépés).
- **Interaktív:** a 3D nézet egérrel/billentyűvel forgatható (`S.drag`, `S.key`), alaphelyzet gomb; a forrás-kapcsoló
  (6.); az alapél és a magasság csúszkája (saját gúla, 3–5. lépés): a két szög élőben.
- **Sejtés → bizonyítás:** a szögek mért és számolt értéke egyezik (`L.checks()`: a vetített rajzból mért és a
  képletből számolt érték); a „miért más a két szög” érv (`a / 2 < a√2 / 2`, tehát a vetület rövidebb) a panelen.
- **Adatok:**
  - a Louvre hivatalos „key figures” oldala: magasság **21 m**, alapél **35 m**, alapterület „1000 m²”, **675**
    rombusz és **118** háromszög alakú üvegtábla *(részben: louvre.fr, keresési összefoglaló 2026-12-16; a gyártó
    nyissa meg: https://www.louvre.fr/en/explore/the-palace/a-pyramid-for-a-symbol)*. Megjegyzés: 35 m alapélhez
    1225 m² tartozik, nem 1000 – a lecke ezt **nem** javítja, hanem megmutatja (a 6. lépés egy mondata vagy a `.md`
    megjegyzése), ha az elsődleges forrás valóban így írja.
  - más források: 21,6 m és 34 m, 603 rombusz + 70 háromszög (angol Wikipédia); 35,42 m (Structurae); 21,65 m (Louvre
    webáruház) *(részben)*. A 6. lépés legfeljebb három forrást hasonlít össze.
  - számolt értékek 35 m / 21 m-rel *(saját számolás)*: oldalmagasság ≈ 27,34 m, oldallap hajlásszöge ≈ 50,19°,
    oldalél hajlásszöge ≈ 40,32°, oldalél ≈ 32,46 m, palást ≈ 1913,5 m², térfogat 8575 m³. 35,42 m / 21,64 m-rel:
    ≈ 50,70°, ≈ 40,83°, ≈ 9049,7 m³.
  - az építész (I. M. Pei) és az átadás éve (1989) *(ellenőrizendő)* – csak a megjegyzésben.
- **Modulok:** `TtTipp`, `Mat3D` (`pyramid`, `pyramidNet`, `cube`, `seg`, `dot`, `drag`). A hajlásszög-ív 3D-ben és a
  derékszögű háromszög „kiterítése” saját kód (`JELÖLT` 3D-szögjelölő, 4.3).
- **Ne ismételd:** matek 7–8/12 („hány gúlányi fér a hasábba”, háló és felszín téglatestre), matek 5–6/16 (kockahálók),
  digitális kultúra 9–10/11 (3D-vetítés mint technika).
- **Buktatók:** a 3D-feliratokat a lecke teszi ki a vetített pontokhoz (`S.P`), ≥ 22 px, és forgatás közben se
  takarják egymást (a QA szélső nézetekben fotózzon: `__qaStates`). A Louvre képe nem fotó: kóddal rajzolt sematikus
  piramis, logó nélkül.

### 11 · `11-archimedesz-gomb` – Mit vésett Arkhimédész a sírkövére?

- **Fejléc:** `témakör: 8. Térgeometria`. Spec: `"math": true`, `"maxWords": 55`, `"sources": true`.
- **Kerettanterv:** „ismeri és alkalmazza a hasáb, a henger, a gúla, a kúp, a gömb, a csonkagúla, a csonkakúp
  (speciális testek) tulajdonságait;” · „kiszámítja a speciális testek felszínét és térfogatát egyszerű esetekben;” ·
  „ismeri és alkalmazza a hasonló testek felszínének és térfogatának arányára vonatkozó tételeket.” · „Síkidomok
  forgatásával keletkező egyszerű, a mindennapi életben is előforduló testek felszínének és térfogatának kiszámítása” ·
  „A mindennapi életben előforduló hasáb, henger, gúla, kúp, gömb, csonkagúla, csonkakúp alakú tárgyak felszínének és
  térfogatának meghatározása méréssel és számítással” · fogalmak: „henger, kúp, gömb, csonkakúp, forgástest, alkotó,
  palást” · javasolt: „Annak becslése …, hogy a teret milyen arányban tudjuk kitölteni egybevágó érintkező
  gömbökkel”, „A Föld felszínének és térfogatának közelítése …, majd a kapott értékek összevetése a hivatalos
  adatokkal”.
- **Tanulási cél:** A **forgástestek** (henger, kúp, gömb, csonkakúp) síkidom forgatásával keletkeznek. A
  **Cavalieri-elv** szerint két test térfogata egyenlő, ha minden magasságban egyenlő területű a metszetük. A gömb
  metszete minden magasságban ugyanakkora, mint a „henger mínusz kettős kúp” gyűrűje – ezért
  `V_gömb = π r^2 · 2r − 2 · π r^2 · r / 3 = 4/3 · π r^3`, a henger térfogatának **kétharmada**. A csonkakúp térfogata
  két hasonló kúp különbsége.
- **Tévhitek:**
  - „A gömb a köré írt henger felét tölti ki.”
  - „A vödör (csonkakúp) térfogata az átlagos sugarú henger térfogata.” – kicsit kevesebbet ad (12,27 ↔ 12,44 l a
    kitalált vödörnél).
  - „A narancsok a ládában a teret majdnem teljesen kitöltik.” – legsűrűbben is csak kb. 74 %-át.
- **Kulcsvizuál:** egymás mellett a gömb és a henger, belőle kivágott két kúppal (csúcsuk a henger közepén). Egy
  vízszintes sík (csúszka) mindkettőt elmetszi: a gömbben kör, a másikban körgyűrű – a két terület számmal és
  színezett felülettel mindig egyenlő. Mellette grafikon: a metszetterület a magasság függvényében (a két görbe
  egybeesik).
- **„Wow”:** a gyűrű és a kör területe minden magasságban ugyanannyi – pedig az egyik lyukas.
- **Lépésvázlat:**
  1. *Tippelj!* A hengerbe írt gömb a henger térfogatának hányad része? (1/2 / 2/3 / 3/4)
  2. Forgástestek: téglalap → henger, derékszögű háromszög → kúp, félkör → gömb, derékszögű trapéz → csonkakúp
     (forgatás animációval); alkotó, palást.
  3. A Cavalieri-elv – **elv**, nem bizonyítjuk (a panel kimondja); egy mondatban hivatkozás a matek 7–8/12
     elcsúsztatott paklijára.
  4. Metszet z magasságban: gömb `π(r^2 − z^2)`, gyűrű `π r^2 − π z^2` – egyenlő (levezetés a Pitagorasz-tételből).
  5. Következmény: `V_gömb = V_henger − 2 · V_kúp = 4/3 · π r^3`; a hengerhez képest 2 : 3. Arkhimédész sírköve
     (a hagyomány szerint; Cicero beszámolója).
  6. A gömb felszíne `4 π r^2` – ugyanannyi, mint a henger palástja (kimondva, bizonyítás nélkül; „mérés” jellegű
     szemléltetés: vékony szalagok).
  7. Csonkakúp: nagy kúp mínusz kis kúp (hasonlóság, arány `R / r`); a vödör térfogata; tévhit: „átlagos sugár”.
  8. A Föld: `R ≈ 6371 km` → térfogat és felszín; kitekintés: gömbök a ládában – egyszerű köbös rakás ≈ 52,4 %, a
     legsűrűbb ≈ 74,0 % (Kepler sejtése, Hales bizonyítása).
  9. Összefoglaló képben: henger : gömb : kúp = 3 : 2 : 1 (azonos sugár, a henger és a kúp magassága `2r`).
- **Tippelj előbb!** (1. lépés); (7. lépés) „melyik a nagyobb: a vödör vagy az átlagos sugarú henger?”.
- **Interaktív:** metszési magasság csúszka (4. lépés; a két terület és a grafikon pontja élőben), sugárcsúszka; a
  vödör R, r, h csúszkája (7.); a 3D nézet forgatható.
- **Sejtés → bizonyítás:** a 4–5. lépés levezetés a Cavalieri-elvből (az elvet elfogadjuk); a 6. lépés állítás
  bizonyítás nélkül; a 8. lépés kitekintés („kitekintés” bélyeg).
- **Adatok:**
  - a Föld közepes sugara 6371 km *(részben: IUGG-érték, több forrás; a matek 7–8/12 is ezt használja)*; térfogat ≈
    1,0832 · 10^12 km³, felszín ≈ 5,1006 · 10^8 km² *(saját számolás)*; a hivatalos összevetéshez a gyártó keressen
    elsődleges forrást (pl. NASA Earth Fact Sheet) *(ellenőrizendő)*.
  - a vödör **kitalált**: R = 15 cm, r = 10 cm, h = 25 cm → ≈ 12,44 l; átlagos sugárral ≈ 12,27 l *(saját számolás)*.
  - gömbkitöltés: `π / √18 ≈ 0,7405`, köbös `π / 6 ≈ 0,5236` *(saját számolás)*; Kepler-sejtés (1611) és Hales
    bizonyítása (1998, a formális ellenőrzés 2014–2017) *(ellenőrizendő)*.
  - Cicero beszámolója Arkhimédész sírjáról (*Tusculanae disputationes* V. könyv) *(ellenőrizendő: hely, és hogy a
    gömb–henger ábráról szól)*.
- **Modulok:** `TtTipp`, `Mat3D` (`cylinder`, a kúp `pyramid(48, …)`-mal közelítve, `seg`, `poly`, `drag`), `MatPlot`
  (metszetterület-grafikon). A gömb árnyalt rajza, a metszősík és a forgástest-animáció saját kód (`JELÖLT`
  forgástest, 4.3).
- **Ne ismételd:** matek 7–8/12 (rétegek, elcsúsztatott pakli, „hány gúlányi”, a gömb szélességi körei), matek 9–10/13
  (10 méteres hangya – felszín- és térfogatarány; csak hivatkozás).
- **Buktatók:** a Mat3D-ben nincs gömb és valódi kúp – a lecke ne bővítse a modult; a saját gömbrajz körvonala sötét,
  kitöltése világos (6. fejezet). A „kétharmad” a henger **beírt** gömbjére vonatkozik.

### 12 · `12-vektorok` – Merre kormányozz, hogy egyenesen átérj a folyón?

- **Fejléc:** `témakör: 9. Koordinátageometria`. Spec: `"math": true`, `"maxWords": 55`.
- **Kerettanterv:** „ismeri a vektorokkal kapcsolatos alapvető fogalmakat;” · „ismer és alkalmaz egyszerű
  vektorműveleteket;” · „alkalmazza a vektorokat feladatok megoldásában;” · „megad pontot és vektort koordinátáival a
  derékszögű koordináta-rendszerben;” · „koordináták alapján számításokat végez szakaszokkal, vektorokkal;” · „A
  vektor, vektor abszolút értéke, nullvektor, ellentett vektor, helyvektor fogalmak ismerete, alkalmazása” · „A
  vektorok összeadása, kivonása, szorzása valós számmal …” · „Két pont távolságának, vektor abszolút értékének
  meghatározása koordináták alapján” · „Vektorok összegének, különbségének, számszorosának koordinátái” ·
  „Szakaszfelezőpont koordinátáinak meghatározása a végpontok koordinátái alapján” · javasolt: „Játék helyvektorokkal
  dinamikus geometriai szoftver használatával”.
- **Tanulási cél:** A **vektor** irányított szakasz; az egyenlő vektorok egymásba tolhatók. Összeadás háromszög- és
  paralelogramma-szabállyal, koordinátánként; kivonás = az ellentett hozzáadása; számszoros. A **helyvektor** a pontot
  adja meg; `AB = b − a`, a távolság az abszolút érték, a felezőpont `(a + b) / 2`.
- **Tévhitek:**
  - „A két sebesség összege 3 + 1,5 = 4,5 m/s.” – az összeg hossza ≈ 3,35 m/s.
  - „Ha a túlpart felé kormányzok, szemben érek partot.” – a folyó 150 m-rel lejjebb sodor.
  - „A vektor egy pont.” – a helyvektor egy pontot ad meg, de a vektor bárhová eltolható.
- **Kulcsvizuál:** felülnézetben folyó (víz kitöltés) és csónak; a csónak sebességvektora (kékeszöld), a sodrásé
  (okker), az eredő (cinóber) paralelogrammában. Koordináta-rács rávetítve: a vektorok koordinátái a nyilak mellett.
  A csónak útja az eredő irányában rajzolódik, a parton a kikötési pont.
- **„Wow”:** a csónakot ferdén, 30°-kal a sodrással szemben kell fordítani – és így lassabban ér át, de pontosan
  szemben köt ki.
- **Lépésvázlat:**
  1. *Tippelj!* 300 m széles folyó, 1,5 m/s sodrás, a csónak 3 m/s a vízhez képest. A túlpart felé kormányzol: hol
     érsz partot?
  2. Vektor: irány és nagyság; egyenlő vektorok, eltolás; nullvektor, ellentett vektor.
  3. Összeadás: háromszög- és paralelogramma-szabály: csónak + sodrás = mozgás a parthoz képest; abszolút érték
     Pitagorasszal.
  4. Koordinátákkal: `v(0; 3)`, `s(1,5; 0)` → `v + s = (1,5; 3)`; az átkelés 100 s, a sodródás 150 m.
  5. Kivonás: a kívánt mozgás − sodrás = kormányirány; 30°-os elfordítás, az átkelés ≈ 115,5 s.
  6. Számszoros: `2v`, `−v`, `0,5v`; elmozdulás = idő · sebesség.
  7. Helyvektor: a parti pontok helyvektora; `AB = b − a`, a két pont távolsága.
  8. Felezőpont `(a + b) / 2`; súlypont `(a + b + c) / 3` – a matek 9–10/10 szerkesztéssel kapott pontja koordinátával.
  9. Összefoglaló képben: műveletek nyilakkal és koordinátákkal egymás mellett.
- **Tippelj előbb!** (1. lépés).
- **Interaktív:** sodrás- és csónaksebesség csúszka, kormányszög csúszka (a kikötési pont élőben; ha a sodrás ≥ a csónak
  sebessége, nincs szemközti kikötés: felirat); húzható vektorvégpontok a rácson (rácsra ugrik) a 3., 6–8. lépésben.
- **Sejtés → bizonyítás:** a koordinátás összeadás és a felezőpont képlete levezetés (rajzzal); a súlypont-képlet
  kimondva, „bizonyítás nélkül” (vagy egy lépéses indoklás a 2 : 1 arányból – a gyártó dönt).
- **Adatok** *(kitalált példa; saját számolás)*: 3 m/s, 1,5 m/s, 300 m → `|v + s| ≈ 3,35 m/s`, 100 s, 150 m
  sodródás; kormányszög `arcsin(1,5 / 3) = 30°`, átkelési sebesség ≈ 2,598 m/s, idő ≈ 115,47 s. Valódi folyót
  (Duna, Tisza) csak forrással nevez meg *(ellenőrizendő: sodrási sebesség)*; alapból kitalált „folyó”.
- **Modulok:** `TtTipp`, `MatPlot` (rács, `point` húzással, `seg`), `FizVec` (nyíl, felirat). A paralelogramma-szabály
  animációja saját kód (`JELÖLT` vektorműveletek, 4.3).
- **Ne ismételd:** fizika 9–10/03 (erővektorok, ejtőernyő), matek 9–10/10 (súlypont szerkesztése).
- **Buktatók:** vektorjelölés: félkövér kisbetű vagy nyíl a betű fölött – a tankönyvek eltérnek; a lecke a
  `### Feliratok` alatt rögzíti (pl. „v”, „AB”), a vásznon nyíllal. Koordináta pontosvesszővel: `(1,5; 3)`. A FizVec
  színszerepei (erő–eredő) itt: csónak kékeszöld, sodrás okker, eredő cinóber.

### 13 · `13-kor-egyenes-gps` – Hol vagy, ha három adótorony távolságát ismered?

- **Fejléc:** `témakör: 9. Koordinátageometria`. Spec: `"math": true`, `"maxWords": 55`.
- **Kerettanterv:** „koordináta-rendszerben ábrázol adott feltételeknek megfelelő ponthalmazokat;” · „ismeri és
  alkalmazza az egyenes egyenletét;” · „egyenesek egyenletéből következtet az egyenesek kölcsönös helyzetére;” ·
  „kiszámítja egyenesek metszéspontjainak koordinátáit az egyenesek egyenletének ismeretében;” · „megadja és
  alkalmazza a kör egyenletét a kör sugarának és a középpont koordinátáinak ismeretében;” · „felismeri a matematika
  különböző területei közötti kapcsolatot.” · „Egyenes egyenlete y = mx + b vagy x = c alakban” · „Egyenes
  meredekségének fogalma; egyenesek merőlegességének és párhuzamosságának megállapítása a meredekségek alapján” ·
  fogalmak: „alakzat egyenlete, egyenes egyenlete, kör egyenlete” · javasolt: „„Célba lövés”: játék körökkel a
  koordináta-rendszerben”, „„Oroszlánfogás”: lineáris egyenlőtlenségrendszer megoldása grafikusan”.
- **Tanulási cél:** Egy **alakzat egyenlete** olyan egyenlet, amelyet az alakzat pontjai és csak azok elégítenek ki.
  A kör egyenlete a Pitagorasz-tételből jön: `(x − u)^2 + (y − v)^2 = r^2`. Két kör egyenletét kivonva a négyzetes
  tagok kiesnek, és **egyenes** egyenlete marad – ez az egyenes a két kör közös pontjain megy át. Két ilyen egyenes
  metszéspontja a keresett hely. Egyenesek merőlegesek, ha meredekségük szorzata −1; párhuzamosak, ha meredekségük
  egyenlő.
- **Tévhitek:**
  - „Egy torony távolságából tudom, hol vagyok.” – egy kört kapunk.
  - „Két kör egyenletéből csak bonyolult másodfokú rendszer jön ki.” – a különbségük elsőfokú.
  - „A függőleges egyenes meredeksége végtelen / nulla.” – nincs meredeksége, egyenlete `x = c`.
  - „Merőleges egyenesek meredeksége ellentett.”
- **Kulcsvizuál:** térkép-szerű rács, három adótorony; körök nőnek ki belőlük a mért távolsággal. Két kör kivonásakor
  a képletsor animálva egyszerűsödik (a `x^2` és `y^2` tagok áthúzva), és a rácson megjelenik az egyenes – épp a két
  metszésponton át. A harmadik körrel egy második egyenes; a két egyenes metszéspontjában a „te itt vagy” jel.
- **„Wow”:** két görbe egyenletéből egy egyenes lesz – és ez az egyenes tudja, hol metszik egymást a körök.
- **Lépésvázlat:**
  1. *Tippelj!* Egy toronytól 5 km-re vagy. Hány torony kell, hogy pontosan tudd, hol vagy? (1 / 2 / 3)
  2. Alakzat egyenlete; a kör egyenlete a Pitagorasz-tételből; „célba lövés”: belül `< r^2`, kívül `> r^2`.
  3. Két torony: két kör → 0, 1 vagy 2 közös pont (a középpontok távolsága és a sugarak szerint).
  4. A trükk: kivonás → `20x − 100 = 20` → `x = 6`; miért megy át a metszéspontokon (amit mindkét egyenlet
     kielégít, azt a különbségük is). ∎
  5. Egyenes egyenlete: `y = mx + b`, `x = c`; meredekség = emelkedés / haladás (csúszkák m-re és b-re).
  6. Merőleges és párhuzamos: a kapott egyenes merőleges a két középpontot összekötő egyenesre; `m_1 · m_2 = −1`
     (90°-os elforgatás: `(1; m) → (−m; 1)`); a függőleges–vízszintes pár külön eset.
  7. Harmadik torony: második egyenes (`x + 2y = 12`), metszéspont egyenletrendszerből: `P(6; 3)`. Mérési hiba: a körök
     nem egy pontban metszik egymást – kis háromszög.
  8. Ponthalmaz egyenlőtlenséggel: „hol vagy mindhárom toronytól legfeljebb 7 km-re?” – körlapok közös része; az
     „oroszlánfogás” (félsíkok) egy mondatban.
  9. Összefoglaló képben: kör – egyenes – metszéspont – merőlegesség egy ábrán. A valódi GPS három dimenzióban, műholdakkal
     és pontos órával dolgozik – egy megjegyzés.
- **Tippelj előbb!** (1. lépés).
- **Interaktív:** húzható tornyok és húzható „valódi hely” (a körök sugara élőben követi; rácsra ugrik), mérési hiba
  csúszka (7.), m és b csúszka (5.), sugárcsúszka (8.).
- **Sejtés → bizonyítás:** a 4. lépés bizonyít; a 6. lépés merőlegességi szabálya forgatással indokolt (a panel
  kimondja, hogy ez a vázlat); a 7. lépés számolás és ellenőrzés behelyettesítéssel.
- **Adatok** *(kitalált példa; saját számolás)*: tornyok `T_1(0; 0)`, `T_2(10; 0)`, `T_3(4; 8)`, a hely `P(6; 3)`;
  `r_1^2 = 45` (≈ 6,71), `r_2^2 = 25` (5), `r_3^2 = 29` (≈ 5,39); 1–2 különbsége `x = 6`, 3–1 különbsége `x + 2y = 12`;
  `T_1T_3` meredeksége 2, az egyenesé `−1/2`, szorzatuk −1. A valódi GPS-hez legalább négy műhold kell (3D +
  órahiba) *(ellenőrizendő: https://www.gps.gov/ )*.
- **Modulok:** `TtTipp`, `MatPlot` (rács, pontok húzással, `line`, `through`, `poly`), `MatFv` (`formula` a színezett
  képlethez, `cross` a metszéspont ellenőrzéséhez). A kör a `P.poly`-val vagy saját kóddal; az egyenlet-kivonás
  animációja saját kód.
- **Ne ismételd:** matek 9–10/06 (egyenletrendszer grafikusan, tyúk–nyúl), matek 9–10/07 (függvénytranszformáció),
  matek 9–10/11 (érintő, Thalész).
- **Buktatók:** a kör és az egyenes **egyenlete** (alakzat), nem függvény – a panel ne írjon `f(x)`-et. A rács
  egysége km, a vásznon egyenlő x- és y-lépték (különben a kör ellipszis lesz – `L.checks()`).

### 14 · `14-simpson` – Lehet-e mindkét csoportban jobb, és összesen mégis rosszabb?

- **Fejléc:** `témakör: 10. Leíró statisztika`. Spec: `"math": true`, `"maxWords": 55`, `"sources": true`. A `.md`
  végén `Szakmai ellenőrzés` blokk (ajánlott lektor: statisztikus).
- **Kerettanterv:** „hagyományos és digitális forrásból származó adatsokaság alapvető statisztikai jellemzőit
  meghatározza, értelmezi és értékeli;” · „ismeri és alkalmazza a sodrófa (box-plot) diagramot adathalmazok
  jellemzésére, összehasonlítására;” · „felismer grafikus manipulációkat diagramok esetén.” · „A reprezentatív minta
  fogalmának szemléletes ismerete” · „A kapott adatok értelmezése, értékelése, statisztikai következtetések” ·
  „Grafikus és szöveges statisztikai manipulációk felismerése” · fogalmak: „reprezentatív minta, sodrófa (box-plot)
  diagram, minimum, maximum, kiugró adat, kvartilisek, terjedelem, szórás” · javasolt: „Példák reprezentatív és nem
  reprezentatív mintavételre”, „A Simpson-paradoxon bemutatása példákon”.
- **Tanulási cél:** Az összesített arány a részcsoportok arányainak **súlyozott** átlaga; ha a két módszer
  csoportjainak összetétele eltér, az összesített összevetés félrevezethet (**Simpson-paradoxon**, zavaró tényező). A
  mintából csak akkor lehet a sokaságra következtetni, ha a minta **reprezentatív** – a nagy, de torzított minta
  rosszabb lehet a kicsi, de véletlen mintánál. Két csoport összevetésére a **sodrófa diagram** jó eszköz.
- **Tévhitek:**
  - „Ha egy módszer mindkét csoportban jobb, összesen is jobb.”
  - „Minél nagyobb a minta, annál pontosabb – mindegy, hogyan választjuk.”
  - „Az összesített szám az objektív, a bontás csak bonyolítás.”
- **Kulcsvizuál:** két „mérleg”: kis kő és nagy kő csoport, mindkettőben az A oszlop magasabb a B-nél; alattuk az
  összesítés, ahol a B a magasabb. Az oszlopok szélessége a csoport létszáma – a súlyozás látható. Egy csúszka a B
  módszer nagykő-arányát változtatja: az összesített sorrend átfordul.
- **„Wow”:** valódi orvosi adatokon mindkét kőméretnél a nyílt műtét volt sikeresebb, összesítve mégis a másik.
- **Lépésvázlat:**
  1. *Tippelj!* Két vesekő-kezelés: A 78 %, B 83 % sikeresség. Melyiket választanád?
  2. A teljes adat: 350–350 beteg, 273 és 289 siker.
  3. Bontás kőméret szerint: kis kő A 93 %, B 87 %; nagy kő A 73 %, B 69 % – A jobb mindkettőben.
  4. Miért? Az A-t főleg nagy (nehezebb) kövekre, a B-t főleg kicsikre használták: súlyozott átlag. **Zavaró
     tényező.**
  5. Tévhit cáfolva: csúszka – ha a két módszer ugyanolyan arányban kapott kis és nagy kövű beteget, az összesítés
     is A-t mutatná.
  6. Reprezentatív minta: egy kitalált város választói; torzított mintavételi keret (pl. csak telefonkönyv) ↔ véletlen
     minta; ismételt mintavétel (szimuláció): a torzított, nagy minta következetesen téved. A Literary Digest esete
     egy mondatban (ha a forrás ellenőrzött).
  7. Két csoport sodrófával: a vesekő-példához kitalált kezelési idők két módszerre; medián, kvartilisek, terjedelem,
     **kiugró adat**; a sodrófa összevetése és a szórás egy számként.
  8. Szöveges manipuláció: „22 % sikertelen” ↔ „78 % sikeres”; „mindkét csoportban rosszabb” – ugyanaz az adat,
     kétféle keretezés, és a csak összesítést közlő mondat.
  9. Összefoglaló képben: „bontsd fel, nézd a súlyokat, kérdezd meg, ki került a mintába”.
- **Tippelj előbb!** (1. lépés); (6. lépés) „melyik minta becsül jobban: 2 millió önkéntes válasz vagy 1000 véletlen?”.
- **Interaktív:** a súlyozási csúszka (5.); mintavétel gomb + mintanagyság csúszka (6.; seedből, `MatRand`); kiugró
  adat húzása a sodrófán (7.: a medián alig mozdul, az átlag és a szórás igen).
- **Sejtés → bizonyítás:** a súlyozott átlag levezetése: `p = w · p_kicsi + (1 − w) · p_nagy` (algebra, nem tétel);
  a mintavétel „szimuláció” bélyeget kap.
- **Adatok:**
  - Charig és munkatársai, *BMJ* 1986; 292: 879–882 (PubMed 3083922): nyílt műtét 273/350 (78 %), perkután
    nephrolithotomia 289/350 (83 %) *(részben: absztrakt a keresési összefoglaló szerint; a gyártó nyissa meg:
    https://pubmed.ncbi.nlm.nih.gov/3083922/)*. A kőméret szerinti bontás (≥ 2 cm: 192/263 = 73 % és 55/80 = 69 %;
    < 2 cm: 81/87 = 93 % és 234/270 = 87 %) Julious és Mullee *BMJ*-levelében (1994) *(részben: a nagykő-számok a
    keresési összefoglalóból; a kiskő-számok a teljes és a nagykő-számok különbségéből – saját számolás; elsődleges
    forrásban ellenőrizendő)*. A vizsgálat nem randomizált, a nyílt műtétek egy korábbi időszakból valók: a panel
    kimondja, hogy ez sem „A jobb” bizonyítéka, csak a paradoxoné.
  - Literary Digest, 1936: kb. 2,4 millió válasz, téves előrejelzés; Gallup kisebb mintával helyes *(ellenőrizendő:
    számok, forrás)*. Ha nem ellenőrizhető, a 6. lépés csak a kitalált várost mutatja.
  - A kiugró adat tankönyvi szabálya (pl. `Q_1 − 1,5 · IQR`, `Q_3 + 1,5 · IQR`) *(ellenőrizendő: a magyar tankönyvi
    definíció; ha eltér, a `.md`-ben a használt szabály)*.
- **Modulok:** `TtTipp`, `MatChart` (oszlopok változó szélességgel – ha a `bars` nem tud szélességet, saját
  téglalaprajz; `hline`), `MatPlot` (a sodrófa tengelye), `MatRand` (mintavétel). A sodrófa rajza saját kód (a matek
  9–10/14 dobozábrája nem modul).
- **Ne ismételd:** matek 9–10/14 (átlag mint egyensúly, átlagkereset ↔ mediánkereset, szórás bevezetése, kvartilis és
  dobozábra **egy** csoportra, levágott tengely, korreláció), matek 7–8/13 (diagramtípusok).
- **Buktatók:** az orvosi adat nem kezelési tanács – a panel nem mondja, melyik kezelés „jobb”; a „vesekő”
  szóhasználatot a lektor nézi. KSH-adatot a lecke nem kötelezően használ; ha igen, `"sources": true` és dátum.

### 15 · `15-izzosor` – Miért sötét az egész izzósor, ha csak egy izzó rossz?

- **Fejléc:** `témakör: 11. Valószínűség-számítás`. Spec: `"math": true`, `"maxWords": 55`. A `.md` végén
  `Szakmai ellenőrzés` blokk a 8. lépéshez (ajánlott lektor: orvos vagy epidemiológus).
- **Kerettanterv:** „konkrét valószínűségi kísérletek esetében az esemény, eseménytér, elemi esemény, relatív
  gyakoriság, valószínűség, egymást kizáró események, független események fogalmát megkülönbözteti és alkalmazza;” ·
  „ismeri és egyszerű esetekben alkalmazza a valószínűség geometriai modelljét;” · „Példák ismerete események
  összegére, szorzatára, komplementer eseményre, egymást kizáró eseményekre” · „Elemi események fogalmának ismerete,
  alkalmazása események előállítására” · „Példák ismerete független és nem független eseményekre” · „A geometriai
  valószínűség fogalmának ismerete és alkalmazása” · fogalmak: „események összege, események szorzata, esemény
  komplementere, egymást kizáró események, független események, geometriai valószínűség” · javasolt: „Orvosi tesztek
  eredményének esélyelemzése fagráf segítségével”, „Példák keresése független és nem független … eseményekre”.
- **Tanulási cél:** Az „A **és** B” esemény a két esemény **szorzata**, az „A **vagy** B” az **összege**, a „nem A” a
  **komplementere**. Ha A és B **független**, `P(A · B) = P(A) · P(B)`; a „legalább egy” esemény valószínűségét a
  komplementeren át számoljuk: `1 − P(egyik sem)`. Az összeadás (`P(A + B) = P(A) + P(B)`) csak **egymást kizáró**
  eseményekre jó. A **geometriai valószínűség**: egy véletlen pont az egységnégyzetben – a valószínűség terület.
- **Tévhitek:**
  - „50 izzó, mindegyik 1 % eséllyel rossz → 50 % eséllyel rossz a sor.” (Összeadás nem kizáró eseményekre.)
  - „Független = egymást kizáró.” – a kettő szinte ellentéte.
  - „Ha négy dobásból jó eséllyel van hatos, akkor 24 dobásból ugyanannyi eséllyel van dupla hatos.”
  - „Két pozitív teszt után biztosan beteg vagyok.” – csak ha a tesztek függetlenek, és akkor is csak valószínűbb.
- **Kulcsvizuál:** az **egységnégyzet**: vízszintesen az 1. esemény valószínűsége, függőlegesen a 2.-é; a négyzet négy
  téglalapra bomlik – a független események szorzata **terület**. Mellette egy karácsonyi izzósor (soros kapcsolás),
  amelynek izzói a szimulációban egyenként kigyulladnak vagy sötétek maradnak.
- **„Wow”:** ötven, egyenként 99 %-ban jó izzóból álló sor csak az esetek kb. 60 %-ában világít.
- **Lépésvázlat:**
  1. *Tippelj!* 50 izzó sorba kötve, mindegyik egymástól függetlenül 99 % eséllyel jó. Mekkora eséllyel világít a
     sor? (99 % / kb. 60 % / kb. 50 %)
  2. Események két izzóval: elemi események (jó–jó, jó–rossz, rossz–jó, rossz–rossz); szorzat, összeg, komplementer;
     egymást kizáró események.
  3. Geometriai modell: véletlen pont az egységnégyzetben; független események → a téglalap területe a szorzat.
  4. A sor: `0,99^50 ≈ 0,605`; szimuláció sok sorral (relatív gyakoriság → valószínűség).
  5. „Legalább egy rossz” = komplementer: `1 − 0,605 ≈ 0,395`. Tévhit: `50 · 1 %` – az összeadás csak kizáró
     eseményekre jó (a négyzeten: átfedő sávok kétszer számolva).
  6. Párhuzamos tartalék: két izzóból legalább egy jó: `1 − 0,01^2 = 0,9999`. Nem független: ha egy közös biztosíték
     vagy áramingadozás egyszerre több izzót visz el, a szorzási szabály hamis eredményt ad.
  7. De Méré lovag kérdése: legalább egy hatos 4 dobásból (≈ 51,8 %) ↔ legalább egy dupla hatos 24 dobásból (≈ 49,1 %)
     – a „legalább egy” módszerrel; szimulációval is.
  8. Fagráf, két teszt: egy (kitalált) betegség, pozitív első teszt után ≈ 9 %; független második pozitív teszt után
     ≈ 50 %. A függetlenség **feltevés** – ha a két teszt ugyanabból az okból téved, nem igaz. (Hivatkozás: biológia
     9–10/14 – az ezres rácsot nem ismétli.)
  9. Összefoglaló képben: szorzat – összeg – komplementer – függetlenség az egységnégyzeten.
- **Tippelj előbb!** (1. lépés); (7. lépés) „melyik fogadás kedvezőbb?”.
- **Interaktív:** izzószám (1–100) és izzó-jóság (90–99,9 %) csúszka (4–5.); szimuláció gomb (+100 sor, seedből,
  `MatRand.runner`); a négyzeten a két valószínűség húzható (3.); a 8. lépésben az előfordulás csúszkája.
- **Sejtés → bizonyítás:** a szimuláció „mérés”; a szorzási szabály a független események **definíciója** (a panel így
  mondja); a „legalább egy” képlete a komplementerből levezetve.
- **Adatok** *(kitalált példa; saját számolás)*: `0,99^50 ≈ 0,6050`, `0,99^100 ≈ 0,3660`; `1 − 0,01^2 = 0,9999`;
  `1 − (5/6)^4 ≈ 0,5177`, `1 − (35/36)^24 ≈ 0,4914`; teszt: előfordulás 1 %, a betegeknél 90 % pozitív, az
  egészségeseknél 9 % álpozitív → első pozitív után ≈ 9,17 %, második független pozitív után ≈ 50,25 %. A de Méré-féle
  kérdés és a Pascal–Fermat levelezés (1654) *(ellenőrizendő: a történet részletei; „a hagyomány szerint”)*. A
  karácsonyi izzósor soros kapcsolása **modell**: a mai sorok gyakran söntölt vagy párhuzamos kapcsolásúak – a panel
  egy mondatban kimondja *(ellenőrizendő a megfogalmazás)*.
- **Modulok:** `TtTipp`, `MatGraf` (fagráf, `layout` + `tree`), `MatRand` (izzósor- és kockaszimuláció, `track`,
  `runner`, `die`). Az egységnégyzet és az izzósor saját kód.
- **Ne ismételd:** biológia 9–10/14 (1000 emberes rács, egy teszt, szűrés), matek 9–10/15 (Monty Hall, születésnap,
  Galton, rulett, területarány-kitekintés), matek 7–8/14 (cinkelt kocka, relatív gyakoriság).
- **Buktatók:** valódi betegség, teszt vagy szűrőprogram neve nincs; a panel nem ad egészségügyi tanácsot. A „szorzat”
  és „összeg” itt eseményművelet (a kerettanterv szava) – az első előfordulásnál egy mondatos magyarázat („A és B is
  bekövetkezik”).

### 16 · `16-lotto` – Megéri-e lottózni?

- **Fejléc:** `témakör: 11. Valószínűség-számítás`. Spec: `"math": true`, `"maxWords": 55`, `"sources": true`.
- **Kerettanterv:** „ismeri és alkalmazza a klasszikus valószínűségi modellt és a Laplace-képletet;” · „meghatározza a
  valószínűséget visszatevéses, illetve visszatevés nélküli mintavétel esetén.” · „A klasszikus valószínűségi modell és
  a Laplace-képlet ismerete, alkalmazása” · „Valószínűségek meghatározása visszatevéses és visszatevés nélküli
  mintavétel esetén” · „A várható érték ismerete és meghatározása konkrét feladatokban, játékokban” · „Pénzügyi
  fogalmakkal kapcsolatos valószínűségi ismeretek (például biztosítás, befektetések kockázata, árfolyamkockázat)” ·
  fogalmak: „visszatevéses mintavétel, visszatevés nélküli mintavétel, várható érték” · (2.) „Mintavétel
  visszatevéssel és visszatevés nélkül” · javasolt: „Egyszerű valószínűségi játékokhoz kapcsolódóan a várható nyeremény
  és az igazságosság fogalmának kialakítása”, „Néhány konkrét biztosítási ajánlat értelmezése, elemzése”.
- **Tanulási cél:** Klasszikus modellben `P = kedvező esetek / összes eset` (**Laplace**). A lottóhúzás
  **visszatevés nélküli** mintavétel: P(k találat) = (5 alatt a k) · (85 alatt az 5 − k) / (90 alatt az 5); ha
  visszatennénk a golyókat, binomiális képletet kapnánk – nagy urnánál alig más, kicsinél nagyon. A **várható érték**
  az értékek valószínűséggel súlyozott átlaga; a lottó és a biztosítás várható értéke a vásárlónak negatív – a
  biztosításé mégis lehet észszerű döntés.
- **Tévhitek:**
  - „Az 1, 2, 3, 4, 5 kisebb eséllyel jön ki, mint egy »vegyes« sor.”
  - „Ami régen nem jött ki, az most esedékes.”
  - „Visszatevéssel vagy anélkül – mindegy.” (Kis urnánál nagyon nem.)
  - „A negatív várható értékű döntés mindig rossz döntés.” – a biztosításnál a ritka, nagy veszteség elkerülése a cél.
- **Kulcsvizuál:** urna 90 golyóval, ebből 5 a „te számod” (cinóber); húzás animálva, a kihúzott golyó kikerül
  (visszatevés nélkül) vagy visszagurul (visszatevéssel). Mellette oszlopdiagram a találatszámok valószínűségéről,
  logaritmikus vagy törött tengellyel; és egy „szelvényfal”: 43 949 268 szelvény egy kép méretarányában.
- **„Wow”:** heti egy szelvénnyel átlagosan kb. 845 ezer évig kellene játszani egy ötösért; a fele eséllyel
  nyeréshez kb. 586 ezer év kell.
- **Lépésvázlat:**
  1. *Tippelj!* Hány különböző ötöslottó-szelvény van? (kb. 4 millió / kb. 44 millió / kb. 440 millió)
  2. Laplace-modell: minden ötös egyformán valószínű – az 1, 2, 3, 4, 5 is (tévhit). Az összes eset a binomiális
     együtthatóval (a lecke röviden levezeti – nem hivatkozik a 02-re mint előfeltételre).
  3. Visszatevés nélkül: 0–5 találat valószínűsége (urna: 5 piros, 85 szürke).
  4. Visszatevéssel: mi változna? Ismétlődő szám is lehet (≈ 10,7 %); a találatok eloszlása binomiális. Csúszka az
     urna méretére: 10 golyónál nagy az eltérés, 90-nél kicsi.
  5. Várható érték: egy szelvény ára és a visszaosztott hányad – a játékos átlagos vesztesége szelvényenként.
     **Igazságos** játék: a várható nyereség 0.
  6. Tévhit: „esedékes számok” – a húzások függetlenek; a népszerű számok viszont **megosztott** nyereményt adnak
     (egy mondat, forrás nélkül szám nélkül).
  7. Biztosítás (kitalált): évi 1 % eséllyel 2 millió Ft kár; várható kár 20 000 Ft, díj 25 000 Ft – a várható érték
     negatív, a kockázat (a nagy veszteség) viszont eltűnik. Két eloszlás egymás mellett.
  8. Szimuláció: 1000 játékos 10 évig hetente (seedből) – az egyenlegek eloszlása; a nagy számok törvénye
     (hivatkozás: matek 9–10/15 rulettje, nem ismétli).
  9. Összefoglaló képben: Laplace – visszatevés nélkül / vele – várható érték – kockázat.
- **Tippelj előbb!** (1. lépés); (5. lépés) „egy 500 Ft-os szelvény átlagosan mennyit ér?”.
- **Interaktív:** urnaméret és húzásszám csúszka (3–4.), kapcsoló visszatevés nélkül ↔ visszatevéssel; a
  biztosítás díja és a kár valószínűsége csúszkán (7.); szimuláció gomb (8.).
- **Sejtés → bizonyítás:** a képletek levezetés (Laplace + kombinatorika); a szimuláció „mérés”.
- **Adatok:**
  - ötöslottó: 90 számból 5 *(ellenőrizendő: a Szerencsejáték Zrt. játékszabályzata, https://www.szerencsejatek.hu/ )*;
    (90 alatt az 5) = 43 949 268; találat-valószínűségek 0: ≈ 0,7463, 1: ≈ 0,2304, 2: ≈ 0,0225 (1 : 44,5),
    3: ≈ 0,00081 (1 : 1231), 4: ≈ 9,67 · 10⁻⁶ (1 : 103 410), 5: 1 : 43 949 268; visszatevéssel ismétlődés ≈ 0,1069;
    heti egy szelvénnyel 50 % esélyhez ≈ 585 833 év, várható idő ≈ 845 178 év *(saját számolás)*. Hatoslottó
    (45 alatt a 6) = 8 145 060, Skandináv lottó (35 alatt a 7) = 6 724 520 *(saját számolás; a játékszabály
    ellenőrizendő)*.
  - a szelvény ára: a hazai számsorsjátékok alapára **500 Ft** a 2026. augusztus 3-i sorsolásoktól (a Kenó és a Luxor
    kivételével) *(részben: Infostart, 2026-06-24, https://infostart.hu/belfold/2026/06/24/dragulnak-a-lottojatekok –
    hivatalos forrásban ellenőrizendő)*.
  - a nyereményekre fordított hányad: *(ellenőrizendő)* – egy régebbi másodlagos forrás 46 %-ot ír az ötöslottóra, a
    2026-os változás után ez nőhetett. Ha nem ellenőrizhető, a lecke **csúszkán** hagyja (40–60 %), és „feltételezett”
    feliratot ad.
  - a lottózás korhatára *(ellenőrizendő; ha nem ellenőrizhető, nem szerepel)*.
  - a biztosítás **kitalált** („kitalált adat”).
- **Modulok:** `TtTipp`, `MatRand` (`binom`, `pick`, `runner`, `track`), `MatChart` (oszlopdiagram). Az urna saját kód.
- **Ne ismételd:** matek 9–10/15 (rulett várható értéke, nagy számok törvénye, Monty Hall), matek 7–8/14 (cinkelt
  kocka), matek 5–6/18 (két kocka összege).
- **Buktatók:** nem ösztönöz játékra és nem ítélkezik; a „megéri-e” kérdésre a matematikai válasz a várható érték, a
  döntést a panel a diákra hagyja. Valódi biztosító neve nincs.

---

## 4. Építőkockák és gyártási sorrend

Minden modul **bájtra azonosan** kerül át (szerződés 16. fejezet): a `/* ── MODUL: … ── */` fejlécsortól a
`/* ── MODUL VÉGE` kezdetű sor végéig (a MatPlot leírásában a szövegben is szerepel a „MODUL VÉGE ──” szó – a blokk a
**sor elején álló** `/* ── MODUL VÉGE` jelig tart), a sorvégeket `\n`-nel összefűzve, az utolsó újsor nélkül
számolt md5-tel. A lecke a blokkot nem módosítja; ha hiba van benne vagy valami hiányzik, a gyártó **modul-igényt**
ír a jelentésébe, és a lecke saját kódjában kerüli meg.

### 4.1 Átvehető modulok (változtatás nélkül)

Az md5 2026-12-16-án számolva (`build/scratch/terv-mat-11-12/modules.py`, a repó összes leckéjén). A felsorolt
modulok mindegyikének **egyetlen változata** él a repóban; a `DigSheet`-nek kettő (v1.1 `8f70c98f…` és v1.2
`23988607…`) – **csak a v1.2-t** vedd át.

| Modul | Verzió | md5 | Másold innen (sorok) | Függ | Leckék itt |
|---|---|---|---|---|---|
| TtTipp | v1.1 | `304da4049b85dbfb8ea68f194fbeaf2c` | `digitalis-kultura-9-10/17-adatbazis.html` 175–401 | Lesson; `TtTipp.bind` egyszer | mind |
| MatPlot | v1.1 | `939ee0394891fe6a32effb96809a88dd` | `matematika-9-10/08-masodfoku.html` 65–521 | Lesson, `shared/matek/mtext.js` | 04, 05, 06, 07, 08, 11, 12, 13, 14 |
| MatFv | v1.0 | `ab5165257b2acb1afa50deeec8686124` | `matematika-9-10/08-masodfoku.html` 524–834 | MatPlot **előtte**, MatText | 04, 05, 13 |
| MatGeo | v1.0 | `c014c926d3b017cd955a82e2a2e84b99` | `matematika-9-10/08-masodfoku.html` 837–1276 | Lesson (MatText, ha van) | 06, 08, 09 |
| MatDarab | v1.0 | `eeda03abeea1abcff8b73565373a2a61` | `matematika-9-10/08-masodfoku.html` 1278–1447 | MatGeo **előtte** | 06 |
| MatSzerk | v1.0 | `05f5bdf47e786e550dd5a75898f0b320` | `matematika-9-10/12-egybevagosag-parketta.html` 502–845 | MatGeo **előtte** | 09 |
| Mat3D | v1.1 | `0661ab0a1a2fc8f169a73785aba1bef0` | `matematika-9-10/13-hasonlosag.html` 765–1277 | Lesson | 10, 11 |
| MatRand | v1.0 | `ebec029c38c397f16f82d068fe8e857e` | `matematika-9-10/15-valoszinuseg.html` 69–414 | Lesson | 05, 14, 15, 16 |
| MatGraf | v1.1 | `8efb7df31135b964e0f94519ec7bb037` | `matematika-9-10/15-valoszinuseg.html` 416–732 | Lesson | 02, 15 |
| MatChart | v1.1 | `02e3710065229ffbf2fd7f1ac155933a` | `matematika-9-10/15-valoszinuseg.html` 734–1252 | Lesson (MatQ, ha van) | 07, 14, 16 |
| MatLine | v1.1 | `998bff7a2fcd18c4b626026865f9cca3` | `matematika-9-10/02-halmazok-logika.html` 238–671 | Lesson, MatText | 04 (opcionális) |
| MatVenn | v1.1 | `65f14ca2f2e35208c400e88be7b62a56` | `matematika-9-10/02-halmazok-logika.html` 673–984 | Lesson | 03 |
| MatLogic | v1.0 | `23a6b6b9968811f4afaf4f7854cf4274` | `matematika-9-10/02-halmazok-logika.html` 986–1165 | Lesson, MatText | 01 |
| FizVec | v1.0 | `965fe64fb062ec1beb569b00606911c0` | `fizika-9-10/03-ejtoernyo.html` 527–643 | Lesson, MatText | 12 |
| DigSheet | **v1.2** | `2398860712a452f40ab704c1231f3c3e` | `digitalis-kultura-9-10/17-adatbazis.html` 403–1393 | Lesson; `DigSheet.bind` egyszer | 07 |
| DigBit | v1.1 | `d0c04117765277012eddb23ad3dcec6b` | `digitalis-kultura-9-10/10-raszter-vektor.html` 534–784 | Lesson; `DigBit.bind` (opcionális) | 01, 03 (opcionális) |

Közös fájl (betöltés `<script src>`-rel, **nem** másolandó): `shared/matek/mtext.js` (`MatText`, `MatQ`; md5
`98b735fb4730781eb256d84e97b0051c`, 2026-12-16), a `lesson.js` után. A sorszámok a 2026-12-16-i állapotra
vonatkoznak; ha a forrásfájl azóta változott, a blokkot a fejlécsor szerint keresd meg, és az md5 dönt.

**Nem veszel át:** `MatBalance`, `MatTiles`, `MatEdeny`, `MatExpr`, `MatFrac`, `MatCon`, `MatTrans` (a 11–12.
anyagához nem kell), `DigCode` (programozási lecke nincs), `Tort…`, `Fold…`, `Mag…`, `Kem…`, `Bio…`. Ha egy brief
mégis kérné (pl. a `BioPlot` a 05 illesztéséhez a MatPlot helyett), a gyártó a jelentésben indokolja.

### 4.2 Leckénként: mit, honnan, milyen sorrendben

A sorrend a `<script>`-en belüli sorrend (függőség előbb). Minden leckében elöl a `TtTipp`.

| Lecke | Modulok sorrendben (md5 első 8 jegye) | Megjegyzés |
|---|---|---|
| 01 | TtTipp `304da404` → MatLogic `23a6b6b9` (→ DigBit `d0c04117`, opcionális) | a gyufakupac és a bitoszlop saját kód |
| 02 | TtTipp `304da404` → MatGraf `8efb7df3` | kártyalap, binomiális jelölés saját kód |
| 03 | TtTipp `304da404` → MatVenn `65f14ca2` (→ DigBit `d0c04117`, opcionális) | maradékóra: `JELÖLT` (4.3) |
| 04 | TtTipp `304da404` → MatPlot `939ee039` → MatFv `ab516525` (→ MatLine `998bff7a`, opcionális) | logarléc: `JELÖLT` logaritmikus skála |
| 05 | TtTipp `304da404` → MatPlot `939ee039` → MatFv `ab516525` → MatRand `ebec029c` | félig logaritmikus tengely: `JELÖLT` |
| 06 | TtTipp `304da404` → MatPlot `939ee039` → MatGeo `c014c926` → MatDarab `eeda03ab` | sorozatpontok: `JELÖLT` |
| 07 | TtTipp `304da404` → MatPlot `939ee039` → MatChart `02e37100` → DigSheet v1.2 `23988607` | törlesztési táblázat a DigSheet-tel |
| 08 | TtTipp `304da404` → MatGeo `c014c926` → MatPlot `939ee039` | egységkör: `JELÖLT` |
| 09 | TtTipp `304da404` → MatGeo `c014c926` → MatSzerk `05f5bdf4` | a koszinusztétel négyzetei MatGeo-val |
| 10 | TtTipp `304da404` → Mat3D `0661ab0a` | 3D-szögjelölő: `JELÖLT` |
| 11 | TtTipp `304da404` → Mat3D `0661ab0a` → MatPlot `939ee039` | forgástest, gömb: `JELÖLT` |
| 12 | TtTipp `304da404` → MatPlot `939ee039` → FizVec `965fe64f` | vektorműveletek: `JELÖLT` |
| 13 | TtTipp `304da404` → MatPlot `939ee039` → MatFv `ab516525` | kör a rácson: `JELÖLT` |
| 14 | TtTipp `304da404` → MatChart `02e37100` → MatPlot `939ee039` → MatRand `ebec029c` | sodrófa két csoportra: `JELÖLT` |
| 15 | TtTipp `304da404` → MatGraf `8efb7df3` → MatRand `ebec029c` | egységnégyzet-modell: `JELÖLT` |
| 16 | TtTipp `304da404` → MatRand `ebec029c` → MatChart `02e37100` | urna: `JELÖLT` |

Ellenőrzés a gyártónak (a saját leckéjére): a `build/scratch/terv-mat-11-12/modules.py` mintájára egy saját,
a scratch-mappájában írt szkripttel kiszámolja a leckéje minden `MODUL`-blokkjának md5-jét, és összeveti a fenti
táblával. Eltérés esetén a blokkot újramásolja (nem javítja).

### 4.3 `JELÖLT` blokkok – új építőkocka, egyelőre leckén belül

A párhuzamos gyártás miatt új modul **nem** készül (0/3). Ahol egy rajzoló egység több leckében is kellene, ott
minden lecke a **saját** változatát írja meg, egy jól elhatárolt blokkban – hogy egy későbbi egységesítő kör
(karbantartás) összevethesse, és a legjobbat modullá emelje:

```text
/* ── JELÖLT: <név> (<Névtér>) · lecke: matematika-11-12/NN-slug, <dátum> ── */
   <3–10 soros API-leírás: függvények, paraméterek, mit rajzol; a lecke kódjára nem hivatkozik>
const <Névtér> = (() => { … })();
/* ── JELÖLT VÉGE ── */
```

A `JELÖLT` szó szándékos: a `MODUL` jelölést a karbantartó szkriptek „egyetlen változat a repóban” blokkként kezelik,
a párhuzamos változatok azt megsértenék. A blokk saját névtérben él, a `Lesson` motoron (és a felsorolt
modulokon) kívül semmire nem támaszkodik, minden felirata `L.tx`/`L.pill`/`MatText.draw`. Egy leckében legfeljebb
két `JELÖLT` blokk.

| Jelölt | Névtér (javaslat) | Leckék | Mit tud (minimum) | Később |
|---|---|---|---|---|
| Logaritmikus skála | `MatLog` | 04, 05 (02, 16: opcionális log-tengely) | log-skála adott tartományon, beosztás 1–2–5 · 10ᵏ, húzható második skála (logarléc), félig logaritmikus tengely a `MatPlot` rajzterületére | `MatPlot` bővítése (`yLog: true`) vagy külön modul |
| Egységkör | `MatTrig` | 08 (09: opcionális) | egységkör 0°–180°, forgó sugár, sin/cos szakasz színezve, a szögív, a tükrözött mellékszög | a hatosztályos/emelt trigonometriai leckék alapja |
| Sorozat | `MatSeq` | 06 (07: opcionális) | n ↦ aₙ pontsor a `MatPlot`-on, lépcső- és oszlopnézet, összeg-oszlop „egymásra fordítva” | `MatPlot`-bővítés |
| Vektorok | `MatVec` | 12 (13: opcionális) | vektor a rácson (`MatPlot` + `FizVec`), összeg háromszög- és paralelogramma-szabállyal animálva, különbség, számszoros | `FizVec` + `MatPlot` közös rétege |
| Kör a rácson | `MatCirc` | 13 | kör egyenletből, körlap-egyenlőtlenség satírozva, két kör metszéspontjai, hatványvonal | koordinátageometriai modul |
| 3D-szögjelölő | `Mat3DAng` | 10 | szögív két 3D-irány között, merőleges vetület, „kiterítés” síkba | `Mat3D`-bővítés |
| Forgástest | `MatRev` | 11 | félkör/háromszög/trapéz forgatása tengely körül, gömb árnyalva, metszősík | `Mat3D`-bővítés |
| Sodrófa | `MatBox` | 14 | sodrófa diagram (öt szám, kiugró adat) több csoportra egy tengelyen | a matek 9–10/14 dobozábrájával összevetve `MatChart`-bővítés |
| Egységnégyzet | `MatArea` | 15 (16: opcionális) | területmodell két eseményre, szorzat/összeg/komplementer kiemelése, véletlen pontok | valószínűségi modul |
| Urna | `MatUrn` | 16 (14: opcionális mintavétel) | urna golyókkal, húzás visszatevéssel/nélkül, zárt képletű animáció a seedből | `MatRand`-bővítés |
| Maradékóra | `MatMod` | 03 | m pont körön, összeadás/szorzás lépései, hatvány-ciklus | – |

A jelentésben a gyártó felsorolja a `JELÖLT` blokkjait (név, sorok, md5), és hogy mi hiányzott a meglévő
modulokból.

### 4.4 Gyártási sorrend – egyetlen hullám

Mind a 16 lecke **egyszerre**, 16 független al-ügynökkel készül; nincs gazdalecke, nincs „előbb ez, aztán az”. A
leckék között nincs függés: egyik sem vesz át semmit egy másik 11–12-es leckéből (sem kódot, sem adatot, sem
képet), csak a 4.1 tábla meglévő moduljait.

Szabályok a párhuzamos munkához (a szerződés 31. fejezete is):

- **Saját scratch-mappa leckénként:** `build/scratch/mat1112-NN/` (pl. `build/scratch/mat1112-07/`) – a gyártó
  minden ideiglenes fájlja (próbaszkript, md5-ellenőrző, letöltött forrás) itt van. A közös `build/scratch/` gyökerébe
  nem ír (az éjszakai gyártásban két al-ügynök felülírta egymás munkáját: `pilot/EJSZAKAI-GYARTAS.md`, 8. tanulság).
- **Csak a saját fájljait írja:** `leckek/matematika-11-12/NN-slug.{md,html,content.js}`. A `leckek/README.md`-t,
  a `SZERZODES.md`-t, a `shared/`-et, a `tools/`-t, más leckét nem.
- **Build csak a saját leckére** (`python3 tools/build_lesson.py leckek/matematika-11-12/NN-slug.md`), a `--all`
  tilos; QA az alapértelmezett `build/qa/NN-slug/` mappába (leckénként egyedi). A `build_index.py`-t nem futtatja.
- **Nem commitol**, hacsak a koordinátor kifejezetten nem kéri; a kész leckét a koordinátor commitolja (egyenként,
  egymás után – így a git nem ütközik).
- A `leckek/matematika-11-12/` mappát az első gyártó hozza létre (`mkdir -p`); ez nem ütközés.

**Becsült költség** (a matek 9–10 metrikái szerint: átlag 33,6 perc és kb. 198 ezer token leckénként; a 11–12.
leckéi a sok `JELÖLT` blokk és a forrásellenőrzés miatt inkább a felső sávban): 16 lecke ≈ 3,2–3,8 millió token. A
`pilot/EJSZAKAI-GYARTAS.md` kerethasználati mérése szerint egy lecke a heti keret kb. 0,45 %-a → 16 lecke kb.
**7–8 %** (a koordinátor és a javítókörök nélkül). Párhuzamosan a falióra kb. egy lecke ideje (30–45 perc), ha a
gép bírja 16 headless Chromium QA-futást; ha nem, a koordinátor a QA-t sorba állíthatja – a gyártás attól még
párhuzamos.

## 5. Szerkesztői elvek – eltérések a Matematika 9–10. tervhez képest

A 9–10. terv 4. fejezetének elvei (sejtés és bizonyítás külön; egy gondolat, egy ábra; tévhit kimondva; becsületes
számok; történeti anekdota óvatosan; magyar tankönyvi jelölés; jogvédett kép nincs) érvényesek. Eltérések és
kiegészítések:

1. **Bizonyítás, ahol a kerettanterv kéri** (szinusztétel, összegképletek) – kötelezően, `∎`-mel és „bizonyítás”
   kerettel. Ahol a lecke csak kimond egy tételt (gömbfelszín, koszinusztétel teljes bizonyítása, súlypont), a panel
   ezt kimondja: „bizonyítás nélkül”.
2. **Elv és tétel külön:** a Cavalieri-elvet és a permanencia-elvet a lecke elvként vagy definíciót indokló elvként
   mondja ki, nem tételként.
3. **Modell és valóság:** a radiokarbon-modell, a háromszögelés síkbeli modellje, a GPS kétdimenziós modellje, az
   izzósor soros kapcsolása **modell** – a panel egy mondatban kimondja, mit hagy el (kalibráció, Föld görbülete,
   órahiba, valódi kapcsolás). „Modell” bélyeg (`TtTipp.stamp`).
4. **Pénz, egészség, szerencsejáték:** kitalált termék, kitalált betegség; valódi bank, biztosító, termék, teszt,
   gyógyszer neve nincs; a lecke nem ad tanácsot, nem ítélkezik, nem ösztönöz. A valós adat (MNB, Szerencsejáték Zrt.)
   csak dátummal és forrással, megjegyzésben vagy adatként, „frissítendő” jelöléssel.
5. **Jelölés (11–12.):** `lg` a 10-es alapú, `log_a` az a alapú logaritmus; `tg` (nem `tan`), `ctg` nem kell;
   binomiális együttható „(n alatt a k)” (backtick nélkül, 6. fejezet B2); vektor a `### Feliratok` szerint (pl. „v”,
   nyíllal a vásznon); pont `P(6; 3)`, vektor `v(1,5; 3)` – pontosvesszővel; számrendszer alsó indexszel (`101_2`);
   egészrész `⌊…⌋`; a kongruenciajel (≡) csak megjegyzésben. A szögfüggvény- és logaritmusérték 4 tizedesig (0/10).
6. **Forrás is adat:** ha a források eltérnek (Louvre, ¹⁴C felezési idő), a lecke nem választ csendben: megmutatja
   vagy megnevezi az eltérést (`.md` megjegyzés).
7. **Nagy számok pontosan:** 2⁵³ fölötti egész csak `BigInt`-tel; a vásznon tagolva; a `### Adatok` alatt szövegként
   (6. fejezet B1).
8. **Meglévő anyagok:** NKP digitális tankönyvek (Matematika 11., 12.), GeoGebra-anyagok, PhET – a gyártó nem veszi
   át őket, ötletet meríthet; jogvédett kép (Louvre-fotó, festmény, tankönyvi ábra) nincs.

## 6. Build-igények

A `tools/build_lesson.py`-t ez a terv **nem módosítja**. Próba, 2026-12-16, egy scratch-leckén (`--check` és build,
`build/scratch/terv-mat-11-12/probe/`):

- **átment:** `` `2^136279841 − 1` ``, `` `⌊lg N⌋ + 1` ``, `` `101_2` ``, `` `2202001_3` ``, `` `log_2 5 ≈ 2,3219` ``,
  `` `tg 150° ≈ −0,5774` `` (a `tg` álló), a `képlet:` sor `S_n = a_1 · (q^n − 1) / (q − 1)` emeletes törtként;
  a `#` címben a `` `2^(1/2)` `` Unicode-dá alakítva;
- **hibás (csendben):** `- nagy szám: 18 446 744 073 709 551 615` `"int": true` mellett **figyelmeztetés nélkül**
  `1.84467440737e+19` lesz (lebegőpontos, pontatlan); `` `(52 alatt az 5)` `` képletben az „alatt” és az „az” dőlt
  változó.

| # | Kérés | Miért | Kerülőút, amíg nincs |
|---|---|---|---|
| **B1** | 2⁵³ fölötti egész (`"int": true`) **hibát** vagy figyelmeztetést adjon; jobb: `"big": true` → a `.md` szövege pontosan megmarad (`{"t": "big", "s": "18446744073709551615"}`), a kód `BigInt(L.dat(k).s)`-t olvas | 02, 06, 16 (2⁶⁴ − 1, nagy esetszámok) | a nagy szám **felirat** (szöveg), a kód `BigInt`-tel számolja, és `L.checks()`-szel összeveti a felirat számjegyeivel |
| **B2** | binomiális együttható jelölése a `.md`-ben és a `MatText`-ben (pl. `` `binom(n; k)` `` → kétszintes zárójeles alak) | 02, 16 (15) | a panelen backtick nélkül „(52 alatt az 5)” vagy `` `52! / (5! · 47!)` ``; a vásznon saját rajz `L.tx`-szel |
| **B3** | (modul, nem build) logaritmikus tengely a `MatPlot`-ban (`yLog`, `xLog`) | 04, 05, 02, 16 | `JELÖLT MatLog` (4.3) |
| **B4** | (modul) gömb és kúp a `Mat3D`-ben (`sphere`, `cone`, `frustum`) | 11 (10) | `JELÖLT MatRev`; kúp `pyramid(48, …)`-mal |

Nem blokkoló: minden kérés kerülőúttal gyártható. A **B1** a legfontosabb (csendes adatvesztés).

## 7. Lefedettség

### 7.1 Témakörönként

| # | Témakör (óra) | Lecke | Ami kimarad, és miért |
|---|---|---|---|
| 1 | Halmazok, matematikai logika (6) | 01 | „Einstein-fejtörő”, rejtvények, „tudatos pénzügyi tervezést segítő játékok”: tanórai tevékenység; a halmaz–logika kapcsolat a matek 9–10/02-ben |
| 2 | Kombinatorika, gráfok (10) | 02 (+16) | a visszatevéses/nélküli mintavétel kombinatorikája a 16-ban; a gráfok közül csak a fokszámtétel (a kerettanterv ennyit kér) |
| 3 | Számelmélet, számhalmazok (14) | 03 (+01) | lnko, lkkt, prímfelbontás: matek 7–8/03; tökéletes számok, barátságos számpárok, titkosítás: kiselőadás-téma (tartalék 7.3) |
| 4 | Hatvány, gyök, exp., log. (12) | 04 | exponenciális és logaritmusos **egyenletek** rutinja: feladatlap; a logaritmusfüggvény tulajdonságai csak a tükrözésen át |
| 5 | Exponenciális folyamatok (12) | 05 (+07) | demográfiai és járványadat: szándékosan nem (bizonytalan, gyorsan avuló, érzékeny); a kamatos kamat a 07-ben |
| 6 | Sorozatok (18) | 06, 07 | a Fibonacci-sorozat csak egy mondat; a „valódi pénzügyi termékek összehasonlítása” tanórai feladat |
| 7 | Trigonometria (14) | 08, 09 | „speciális négyszögek”, „átdarabolással … sokszögek területe” (a forrás itt a 9–10. sorait ismétli, 7.2); szabályos sokszögek területe csak a 09 egy feladataként, ha belefér |
| 8 | Térgeometria (20) | 10, 11 | mértékegység-átváltás, sűrűség: rutin, a fizika és a matek 7–8/12 lefedte; hasonló testek aránya: matek 9–10/13 (hivatkozás) |
| 9 | Koordinátageometria (14) | 12, 13 | „Torpedójáték”, alaprajz, gondolattérkép: tanórai tevékenység; az „oroszlánfogás” csak egy mondat (13/8) |
| 10 | Leíró statisztika (12) | 14 | szavazási rendszerek összevetése (tartalék 7.3); „nagy adathalmazok kezelése táblázatkezelő programmal” (digitális kultúra 9–10/15–17) |
| 11 | Valószínűség-számítás (16) | 15, 16 | befektetés, árfolyamkockázat (csak a biztosítás); konkrét banki portfólió: tanórai, és valódi termék nem kerülhet a leckébe |

### 7.2 Kinyerési és forrásbeli megjegyzések (`kerettanterv/matematika/11-12.md`, javítás nélkül)

- **Trigonometria (7.):** a tanulási eredmények között „ismeri és alkalmazza speciális négyszögek tulajdonságait,
  területüket kiszámítja;” és „átdarabolással kiszámítja sokszögek területét.” – ezek 9–10.-es tartalmak, a forrás itt
  a teljes 9–12-es eredménylistából idéz. Nem kapnak leckét.
- **Térgeometria (8.):** „ismeri a mérés alapelvét…”, „ismeri a hosszúság, terület, térfogat, űrtartalom, idő
  mértékegységeit…” – ugyanígy, általános eredmények; csak a 11 használja (literben megadott térfogat).
- **Több témakör „hozzájárul…” blokkja** szó szerint ismétlődik („ismeri és alkalmazza a logaritmus fogalmát.” a 4., 5.
  és 6. témakörnél; „ismeri és alkalmazza a szinusz- és a koszinusztételt.” a 7. és 8. témakörnél) – a forrás
  szerkezete, nem kinyerési hiba.
- **Óraszám:** a témakörök összege 148 óra, a rendszerező összefoglalással 186 (a forrás táblája egyezik).
- A gépi konverzió a dőlt betűket (*y* = *mx* + *b*) megtartotta; a terv sima szövegként idézi.

### 7.3 Tartalék-jelöltek (fontossági sorrendben)

1. **Szögfüggvények a valós számok halmazán** (hatosztályos 11–12., emelt szint): egységkör 360° fölött, radián,
   szinuszgörbe, rezgés – a 08 `JELÖLT MatTrig`-jére építve.
2. **Skaláris szorzat, irány- és normálvektor** (hatosztályos): az egyenes normálvektoros egyenlete, munka mint
   skaláris szorzat (fizika-kapcsolat).
3. **Szavazási rendszerek** (10., javasolt tevékenység): többségi, pontozásos, kétfordulós szavazás ugyanazokkal a
   preferenciákkal – három különböző győztes (kitalált adat, semleges téma).
4. **Gráfok bővebben:** Euler-vonal (königsbergi hidak) – a fokszámtétel folytatása.
5. **Fibonacci-sorozat és az aranymetszés** (6., kiselőadás-téma).
6. **Titkosítás maradékokkal** (3., kiselőadás-téma): Caesar → moduláris aritmetika → az RSA ötlete (a digitális
   kultúra 9–10/06 aláírás-leckéjével egyeztetve).
7. **Exponenciális egyenletek és egyenlőtlenségek** grafikus megoldása – gyakorló lecke.
8. **Gömbi geometria** (8., projekt): legrövidebb út a földgömbön (repülőútvonal), gömbháromszög szögösszege.

### 7.4 Meglévő anyagok (saját ismeret, nincs ellenőrizve)

- **Nemzeti Köznevelési Portál (NKP)** – Matematika 11., 12. digitális tankönyv: a fogalmak, jelölések, feladatok
  (a jelölésegyeztetéshez hasznos: tg, (n alatt a k), vektorjelölés).
- **GeoGebra** – rengeteg kész anyag egységkörre, koszinusztételre, Cavalieri-elvre; ötletnek jó, átvenni nem lehet.
- **PhET** (részben magyarul) – vektorösszeadás szimuláció (a 12-hez rokon).
- **Érettségi feladatsorok** (Oktatási Hivatal) – a számpéldák szintjének ellenőrzéséhez.

## 8. Javasolt szerződés-kiegészítés

A terv mellé a `leckek/SZERZODES.md` **31. fejezete** készült („Matematika-kiegészítés (11–12. évfolyam,
gimnázium)”): mappa, fejléc, hangnem, jelölések, bizonyítás, valós és kitalált adat, a modulátvétel md5-jei, a
`JELÖLT` blokkok és a párhuzamos munka szabályai (saját scratch-mappa, csak saját fájl). A gyártó azt olvassa; ez a
terv a briefeket és az indoklást adja.
