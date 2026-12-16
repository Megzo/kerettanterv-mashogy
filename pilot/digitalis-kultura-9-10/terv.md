# Pilot: Digitális kultúra 9–10. (4 évfolyamos gimnázium) – a leckesor terve

tantárgy: Digitális kultúra · évfolyam: 9–10.

Forrás: [`kerettanterv/digitalis-kultura/9-10.md`](../../kerettanterv/digitalis-kultura/9-10.md) és
[`_bevezeto-9-11.md`](../../kerettanterv/digitalis-kultura/_bevezeto-9-11.md) (NAT 2020, Digitális kultúra 9–11.
évfolyam, Oktatási Hivatal, `Digitalis_kultura_K.docx`, letöltve 2026-11-12; a 9–10. sáv 11 témakör, 102 óra). Az
idézőjeles kerettanterv-sorok szó szerint onnan valók, a forrás elírásaival együtt (7.2). A zárójeles szám (pl. „(9.)”)
jelzi, ha az idézet nem a lecke fő témaköréből jön. A lecke-formátum: [`leckek/SZERZODES.md`](../../leckek/SZERZODES.md)
– az 1–10., a 16., a **19.** (Digitális kultúra 5–6.), a **28.** (Digitális kultúra 7–8.) és a **30.** (Digitális
kultúra 9–10.) fejezet.

> A felhasználó a terv írásakor nem volt elérhető. A döntéseket indoklással rögzítjük (**Döntés:** jelölés), hogy
> átnézéskor egyenként felülbírálhatók legyenek. A tényadatok státusza: *(ellenőrizve)* – elsődleges vagy hivatalos
> forrásban megnézve **2026-12-16**-án; *(részben)* – másodlagos forrás vagy keresési összefoglaló, gyártáskor nyisd
> meg az elsődlegeset; *(ellenőrizendő)* – nincs megerősítve: a lecke csak forrással írhatja ki, különben kihagyja;
> *(modell)* – a lecke didaktikus modellje; *(kitalált példa)* – szemléltető adat, a `.md`-ben is így jelölve;
> *(számolt)* – a terv Pythonnal (3.14.8) kiszámolta. **A brief nem megbízható forrás** (`pilot/EJSZAKAI-GYARTAS.md`,
> 7. tanulság): a leckeügynök minden tényt, nevet és számot maga ellenőriz, és az eltérést a jelentésében jelzi.
> **Ha a lecke saját modellel számol, a brief nem ad kész számot** („a modellből számolandó” – dk 7–8 METRIKAK
> tanulsága); ahol mégis áll szám, az a modul önpróbájához való **ellenőrző érték**, nem a `.md`-be másolandó adat.

> **Kapcsolat a meglévő sorozatokkal.** A **Digitális kultúra 5–6.** és **7–8.** (17 + 17 lecke) az előzmény; a
> 9–10. ugyanazokat a `Dig…` modulokat használja, a kész témákat **nem ismétli**, hanem egy `> megjegyzés:`-ben
> hivatkozik rájuk („dk 7–8/NN”):
>
> | előzmény | ott | itt (9–10.) |
> |---|---|---|
> | dk 5–6/04 változó, dk 7–8/02 típusalgoritmusok, 03 eljárás | blokknyelv, változó, lista, összegzés–maximum, függvény, magyar kulcsszavas kódnézet | **szöveges, valódi nyelv** (Python-részhalmaz): értékadás és típusok (01), valós szám tárolása (02), többirányú elágazás és tesztelés (03), lista mint hivatkozott objektum, paraméterátadás (04), objektum és szimuláció (05) |
> | dk 7–8/01 bináris keresés, 13 szimuláció táblázatban | felezés, lépésszám; járványmodell táblázatban | felezés a közelítő keresésben (16); szimuláció programból, paraméter és kezdőérték hatása (05) |
> | dk 7–8/05 titkosítás | kulcscsere, lakat, nyilvános kulcs | lenyomat (hash), elektronikus aláírás, tanúsítvány (06); a HTTPS-lakat jelentése (14) |
> | dk 5–6/06 jelszó, 15 lábnyom, dk 7–8/16 mém | jelszó, kétlépcsős azonosítás, profil, kép jogai | alkalmazásengedély, homokozó, kártevő (07); személyes adat a körlevélben (08) és a publikálásban (14) |
> | dk 5–6/10–11, dk 7–8/08 weblap | formázás, stílus, elválasztás, szerkezet és jelölőnyelv, újratördelés, UTF-8 | körlevél (08), hosszú dokumentum, mező, szakasz (09); stíluslap, kaszkád, dobozmodell (13); a lap útja a szerverig (14); akadálymentesség (12) |
> | dk 5–6/13 pixel, dk 7–8/10 Bézier, 17 tömörítés | raszter–vektor, RGB, görbe, csomópont, JPEG | színmélység és fájlméret, átlátszóság, konverzió mindkét irányban, formátumválasztás (10); 3D-modell (11) |
> | dk 7–8/11–13 táblázat | cellahivatkozás, rendezés, szűrés, HA, szimuláció | érték és formátum, dátum mint szám (15); keresőfüggvény, beágyazás, feltételes statisztika (16) |
> | dk 5–6/17 számítógép | bit, bájt, memória, háttértár | (nem önálló lecke: a 11. témakör a 07, 14 és 02 leckében; tartalék 7.3) |
>
> Más sorozatok: **matek 9–10/14** (levágott tengely, középértékek), **matek 9–10/04** (normálalak, hatvány),
> **matek 9–10/15** (Monte-Carlo), **matek 9–10/13** (`Mat3D`, hasonlóság), **fiz 7–8/13** (additív–szubtraktív
> színkeverés), **fiz 9–10/09** (rádióhullám, wifi). Ezeket a leckék egy mondatban hivatkozzák, nem tanítják újra.

---

## 0. Döntések (átnézendő)

1. **Döntés: 17 lecke** (a 15–17 felső határa), óraszám-arányosan: 102 óra / 17 = 6 óra leckénként.

   | Témakör (óra) | Leckék | Óra/lecke |
   |---|---|---|
   | 1. Algoritmizálás, formális programozási nyelv használata (25) | 01, 02, 03, 04, 05 | 5 |
   | 2. Információs társadalom, e-Világ (3) | 06 | 3 |
   | 3. Mobiltechnológiai ismeretek (4) | 07 | 4 |
   | 4. Szövegszerkesztés (11) | 08, 09 | 5,5 |
   | 5. Számítógépes grafika (14) | 10, 11 | 7 |
   | 6. Multimédiás dokumentumok készítése (4) | (+10: formátum és eszköz kiválasztása) | – |
   | 7. Online kommunikáció (4) | 12 | 4 |
   | 8. Publikálás a világhálón (14) | 13, 14 | 7 |
   | 9. Táblázatkezelés (12) | 15, 16 | 6 |
   | 10. Adatbázis-kezelés (5) | 17 | 5 |
   | 11. A digitális eszközök használata (6) | (+07: mobil operációs rendszer, kártevők; +14: hálózat, felhő) | – |

   A kis témakörök (2, 3, 6, 7, 10, 11: összesen 26 óra) négy-öt leckét érnek; öt kapnak (06, 07, 12, 17 és a 10-ben
   a 6.), a **11. témakör nem kap saját leckét**: a fő egységeket és a bitet a dk 5–6/17 már tanítja, a többi
   (segédprogramok, tömörítés kezelése, ergonómia, mappaműveletek) szoftverkezelés. Ami belőle mechanizmus, az a 07-be
   (kártevő, homokozó, frissítés) és a 14-be (hálózat alapszolgáltatásai, a felhő mint más szervere) kerül; a
   „szinkronizálás nem mentés” és a processzor működése tartalék (7.3/1–2). A 6. témakör (4 óra) is gyakorlat
   (rögzítés, vágás); a „kiválasztás szempontjai” a 10-ben.
2. **Döntés: 15–16 évesek, `"maxWords": 55`** (7–8.-ban 50). Egy lépés egy gondolat; a kerettanterv „Fogalmak”
   szava első előfordulásakor **félkövér**. Angol szakszó, formátum- és szabványnév (HTML, CSS, URL, DNS, HTTP, PNG,
   SHA-256) a panelen állhat, első előforduláskor egy magyarázó mellékmondattal.
3. **Döntés: a programozás nyelve a Python 3 egy részhalmaza.** A sávbevezető szerint a tanulók „a programkód közvetlen
   beírását elváró fejlesztői környezetben” dolgoznak, amely „könnyen kezelhető és hiteles, azaz akár ipari
   környezetben is elterjedt”. A
   kulcsszavak angolok (a nyelv része: `if`, `elif`, `while`, `def`, `return`), az **azonosítók ékezet nélküli magyar
   szavak** (`pont`, `jegy`, `osszeg`, `lista`) – minden környezetben futnak, és a diák nem keveri a kulcsszóval. A
   nyelv neve („Python”) leckénként **egyszer** állhat a panelen, logó, színvilág és fejlesztői környezet utánzása
   nélkül; a kódnézet semleges (sorszám, monós betű, világos háttér). A program **valóban fut**: az új `DigCode` modul
   egy kis értelmezője hajtja végre és rögzíti a nyomvonalat – a kimenet nem kézzel beírt (4.2). *Átnézendő*:
   ékezetes azonosító (`összeg`) is érvényes Python; a terv az egyszerűbbet választja.
4. **Döntés: két modulmunka** (4. fejezet), mindegyiknek pontosan egy gazdája:
   - **`DigCode` v1.0** (új) – Python-részhalmaz tokenizáló, értelmező, nyomvonal; kódnézet sorkiemeléssel,
     változótábla, kimenet, memóriadiagram (név → objektum nyíl), kiértékelési átírás (`x + 1` → `5 + 1` → `6`);
     gazda: **01**; felhasználó: 02, 03, 04, 05.
   - **`DigSheet` v1.2** (bővítés) – `FKERES` (pontos és közelítő, a közelítő felezéssel), `HAHIBA`, `SZUMHA`,
     `ÁTLAGHA`, `DÁTUM`; dátum- és pénznemformátum; a megjelenített kerekítés jelzése; fejléc nélküli rács
     (adattábla-nézet); gazda: **16**; felhasználó: 08, 15, 17.

   Új adatfájl nincs. A régi leckék nem frissülnek. A 3D-hez a **`Mat3D` v1.1** változatlanul átvehető (matek 9–10/13).
5. **Döntés: fogalom, nem kezelés** (a 19. és a 28. fejezet elve). Nincs menüút, gyorsbillentyű, valódi program
   képernyőképe vagy utánzata: a táblázatkezelő semleges rács, a szövegszerkesztő semleges oldal (DigDoc), a böngésző
   és a telefon semleges keret (DigUI), a kódnézet semleges szerkesztő. Függvénynév a magyar nyelvű táblázatkezelők
   közös nevével, pontosvesszővel; a panel egyszer kimondja: „A te programodban a nevek és a jelek kicsit eltérhetnek.”
6. **Döntés: minden lecke egy meglepő, ellenőrizhető kérdésre épül**, és a vászon a diák tippjét **lefuttatva** cáfolja
   vagy igazolja (értelmező, táblázatmodell, egyesítés, kaszkád, szűrés, raszterizálás – mind valóban számol).
7. **Döntés: a gépre nem mondunk emberi igét** (28. fejezet): a program **végrehajt, kiértékel, összehasonlít**; az
   operációs rendszer **engedélyt kér, megtagad**; a képernyőolvasó **felolvassa a kódot**. Az MI-ről ebben a
   sorozatban nincs lecke (a kerettanterv 9–10. nem nevezi meg); ha egy lecke említi, a 28. fejezet MI-szabályai
   érvényesek.
8. **Döntés: lektor.** Kötelező (`"review"`): **07** (alkalmazásengedély, kártevő – online biztonsági szakember) és
   **12** (akadálymentesség – akadálymentességi szakember, lehetőleg érintett felhasználó). Ajánlott: **02**
   (lebegőpontos szám – informatikus), **04** (paraméterátadás szóhasználata – informatikatanár), **06** (elektronikus
   aláírás, e-személyi – adatbiztonsági szakember; a jogi állítás miatt jogász).
9. **Döntés: nem vesszük el a 11. évfolyam anyagát** (`kerettanterv/digitalis-kultura/11.md`): hatékonyságvizsgálat,
   rendezőalgoritmusok összevetése, vektor/objektumorientált programozás mint önálló téma, eseményvezérelt grafikus
   felület, táblakapcsolat, összesítő lekérdezés és jelentés, nagy adathalmaz importálása, jogosultság kiosztása a
   felhőben. Ahol érintjük (05: osztály egy mondatban; 17: összesítés egy lépésben), a lecke „a 11. évfolyamon
   részletesen” megjegyzést tesz.
10. **Döntés: slugok** a repóban egyediek (a meglévő leckékkel összevetve 2026-12-16-án; QA-mappa
    `build/qa/<slug>/`).

---

## 1. Bevezető

A sorozat **17 leckéje** a 15–16 éveseknek szól. A sávbevezető szerint a tanulók „magasabb szintű absztrakciót
igénylő feladatokat oldanak meg hagyományosnak nevezhető, azaz a programkód közvetlen beírását elváró fejlesztői
környezetben”. A ritmus a korábbi sorozatoké: **Tippelj! → lefuttatom → magyarázat**. A 9–10. többlete: a diák
**a gép belső állapotát** látja (változótábla, memóriadiagram, tárolt bitek, kiértékelt képlet, kérés–válasz), és a
hiba **oka** a vásznon jelenik meg, nem csak a tünete.

Formátum: 1920×1080-as színpad, 8–9 lépés, világos papírháttér, panel lépésenként **legfeljebb 55 szó**, az utolsó
lépés összefoglaló **képben** (a kulcsvizuál kicsiben vagy `TortCards`).

### Hol ad egy animáció *valódi* belátást ebben a tárgyban (9–10.)?

1. **A program állapota látszik.** Minden sor után a változótábla és a nyilak frissülnek: az `x = x + 1` jobb oldala
   előbb kiértékelődik (01); két név ugyanarra a listára mutat (04).
2. **A tárolás korlátja számolható.** A 0,1 kettes számrendszerben végtelen tört; 53 értékes bit után levágódik (02);
   a kép mérete szélesség × magasság × színmélység (10).
3. **A hiba mechanizmusa.** Az `elif` sorrendje mindenkinek kettest ad (03); a közelítő keresés rendezetlen táblán a
   felezés miatt téved (16); az „és” a szűrőben üres listát ad (17); a kézzel tördelt dokumentum szétesik (09).
4. **Egy szabály, sok eredmény.** Egy sablon és egy tábla → háromszáz levél (08); egy stíluslap → az egész webhely új
   ruhát kap (13); egy képlet → háromszáz jegy (16).
5. **Becsületes modell, kimondott határ.** A dugó a semmiből a modellben is kialakul, de a modell egysávos és
   egyszerű (05); a festő algoritmusa egy esetben hibázik (11).
6. **Ami a képernyő mögött történik.** Egy webcím begépelésétől a lap megjelenéséig gépek sora válaszol (14); a
   képernyőolvasó a kódot olvassa, nem a képet (12); az engedélyt az operációs rendszer adja ki (07).

### Mit hagyunk ki?

- **Szoftverkezelést** (menük, valódi programok felülete, telepítés lépései) – a tanár a saját programjában tanítja.
- **Valódi terméket, szolgáltatást, céget**: alkalmazásbolt, közösségi oldal, keresőmotor, böngésző, irodai csomag,
  telefongyártó neve vagy képe nincs; minden kitalált, semleges felület.
- **Projekt- és csoportmunkát** mint tevékenységet (közös webhely, multimédiás bemutató, tanulmány).
- **A 11. évfolyam anyagát** (0. döntés, 9.).

### Célcsoport

15–16 évesek, gimnázium. Panel ≤ 55 szó, tegező, kérdező hang, fölény nélkül („programozó vagy, nem felhasználó”
jellegű pátosz nincs). A kód rövid (legfeljebb 12 sor egy képen, soronként legfeljebb 40 karakter), a változónév
beszédes. A matematikai háttér (kettes számrendszer, hatvány, százalék) a matek 9–10 szintjén marad.

---

## 2. A leckék

| # | slug | fő kérdés – téma („wow”) | témakör | modulok | nehézség |
|---|---|---|---|---|---|
| 01 | `01-ertekadas` | Hogyan lehet igaz, hogy x = x + 1? – értékadás, változó, elemi adattípusok, beolvasás | 1 | **DigCode gazda**, TtTipp | 3 |
| 02 | `02-lebegopontos` | Miért nem 0,3 a 0,1 + 0,2? – valós szám tárolása, kerekítési hiba, egész és valós típus | 1 (+11) | DigCode, DigBit, TtTipp | 3 |
| 03 | `03-elagazas-teszt` | Miért kapott mindenki kettest? – többirányú elágazás, logikai kifejezés, határeset, tesztelés | 1 | DigCode, TtTipp, TortCards | 2 |
| 04 | `04-lista-referencia` | Miért változott meg az én listám is? – összetett adat, hivatkozás, másolat, függvény paramétere | 1 | DigCode, TtTipp | 3 |
| 05 | `05-forgalmi-dugo` | Honnan jön a dugó, ha senki sem okozza? – szimuláció, objektum, paraméter, kezdőérték | 1 (+9) | DigCode, BioPlot, TtTipp | 3 |
| 06 | `06-e-alairas` | Honnan tudja a hivatal, hogy tényleg te írtad alá? – lenyomat, elektronikus aláírás, tanúsítvány, digitális személyazonosság | 2 | DigUI, DigBit, TtTipp | 3 |
| 07 | `07-app-engedelyek` | Miért kéri a zseblámpa a névjegyeidet? – alkalmazás, engedély, homokozó, telepítés, kártevő | 3 (+11) | DigUI, TtTipp, TortCards | 2 |
| 08 | `08-korlevel` | Hogyan lesz egy levélből háromszáz? – körlevél, adatforrás, mező, szűrés, feltétel | 4 | DigDoc, DigSheet v1.2, DigUI, TtTipp | 2 |
| 09 | `09-hosszu-dokumentum` | Ki számozza újra a tartalomjegyzéket? – stílus, mező, tartalomjegyzék, lábjegyzet, szakasz, élőfej, hivatkozás | 4 | DigDoc, TtTipp | 2 |
| 10 | `10-raszter-vektor` | Ha a vektorkép bármekkora lehet, miért nem vektoros minden kép? – felbontás, színmélység, átlátszóság, konverzió, formátum | 5 (+6) | DigPixel, DigBit, TtTipp, TortCards | 2 |
| 11 | `11-3d-modell` | Hogyan rajzol a gép térbeli testet egy lapos képernyőre? – csúcs, él, lap, transzformáció, vetítés, takarás | 5 | Mat3D, TtTipp | 3 |
| 12 | `12-akadalymentesseg` | Hogyan olvas weblapot, aki nem látja a képernyőt? – képernyőolvasó, helyettesítő szöveg, címsor, kontraszt, kisegítő lehetőségek | 7 (+8) | DigUI, TtTipp | 2 |
| 13 | `13-css-kaszkad` | Hogyan lesz egy weblapból három teljesen más? – tartalom és stílus szétválasztása, szelektor, kaszkád, dobozmodell | 8 | DigUI, MatGraf, TtTipp | 3 |
| 14 | `14-weblap-utja` | Mi történik, amíg a weblap betöltődik? – webcím, DNS, IP-cím, HTTP, szerver, tartalomkezelő rendszer | 8 (+11) | DigUI, MatGraf, TtTipp | 2 |
| 15 | `15-formatum-ertek` | Miért nem 100 % a százalékok összege? – érték és formátum, dátum mint szám, pénznem, százalék, diagram | 9 | DigSheet v1.2, MatChart, TtTipp | 2 |
| 16 | `16-keresofuggveny` | Hogyan ad jegyet háromszáz dolgozatra egyetlen képlet? – keresőfüggvény, beágyazott HA, feltételes statisztika, diagram | 9 | **DigSheet v1.2 gazda**, MatChart, TtTipp | 3 |
| 17 | `17-adatbazis` | Miért üres a lista, ha a 9.a és a 9.b diákjait kéred? – adattábla, rekord, mező, szűrési feltétel, logikai műveletek, jogosultság | 10 | DigSheet v1.2, TtTipp | 2 |

Nehézség = gyártási nehézség: 1 = egy fő vizuál; 2 = kész modulokra épülő szimuláció vagy új interakció; 3 = új modul
vagy bővítés, összetett szimuláció, kényes tartalom. Vastagon: ott épül a modul (4.4: a gazda megy előre).

Témakörönként (elsődleges → lecke): 1 (25) → 01, 02, 03, 04, 05 · 2 (3) → 06 · 3 (4) → 07 · 4 (11) → 08, 09 · 5 (14)
→ 10, 11 · 6 (4) → (+10) · 7 (4) → 12 · 8 (14) → 13, 14 · 9 (12) → 15, 16 · 10 (5) → 17 · 11 (6) → (+07, +14, +02).

**Lektort kér** (`"review"` a specben):

| Lecke | Lektor | Mi miatt |
|---|---|---|
| **07** (kötelező) | online biztonsági / gyermekvédelmi szakember | engedélyek, kártevő, telepítési forrás: a hangnem (nem ijesztget), a tanácsok helyessége, termék nélkül |
| **12** (kötelező) | akadálymentességi szakember, lehetőleg látássérült felhasználó | a képernyőolvasó működésének ábrázolása, szóhasználat (fogyatékkal élő, látássérült), a tanácsok |
| 02 (ajánlott) | informatikus | a lebegőpontos tárolás leegyszerűsítése (53 bit, kerekítés), a „minden nyelvben így van” állítás |
| 04 (ajánlott) | informatikatanár | „érték szerinti” és „hivatkozás szerinti” paraméterátadás szavai Python-környezetben |
| 06 (ajánlott) | adatbiztonsági szakember; jogász | a lenyomat és a kulcspár leegyszerűsítése; az e-személyi és az aláírás joghatásának állításai |

---

## 3. Briefek

Minden brief tartalma: **Fejléc** (metaadat, spec) · **Tanulási cél** (kerettanterv, szó szerint) · **Tévhitek** ·
**Kulcsvizuál** · **Lépésvázlat** (8–9 lépés, az utolsó összefoglaló) · **Tippelj előbb!** · **Interaktív** ·
**Adatok** (a `### Adatok` rétegbe, forrással, státusszal) · **Modulok** · **Ne ismételd** · **Buktatók** · **Lektor**.

Közös minden briefben:

- **Fejléc:** `tantárgy: Digitális kultúra · évfolyam: 9–10. · témakör: N. <a kerettanterv témakörének címe>` – a
  címek szó szerint (`kerettanterv/temakorok.json`): 1. Algoritmizálás, formális programozási nyelv használata · 2.
  Információs társadalom, e-Világ · 3. Mobiltechnológiai ismeretek · 4. Szövegszerkesztés · 5. Számítógépes grafika ·
  6. Multimédiás dokumentumok készítése · 7. Online kommunikáció · 8. Publikálás a világhálón · 9. Táblázatkezelés ·
  10. Adatbázis-kezelés · 11. A digitális eszközök használata. Spec: `"maxWords": 55`; valódi adatnál
  `"sources": true`; `Lesson.create({resetCtx: true, pillB: true, enterFirst: true, …})`.
- **Tippelj!** – a `TtTipp`-pel; a tipp rögzül, utána jön a válasz; QA-állapot `tipp-jó`, `tipp-rossz`. **Lépésenként
  egy tipp**; három gombnál hosszabb válasz `tipControls` compact módban.
- **Tévhit-lépés** – a vászon *cáfolja* (lefuttatva, ellenpéldával), nem csak kimondja.
- **Interaktív** – a modellt mozgatja; az állapot a lépésindexből, `L.st`-ből és a vezérlőből számolható (visszafelé
  is); az `enter()` visszaállítja. Programleckében QA: `fut-közben`, `fut-vége`, `hibás-program` (+ `korlát`, ahol
  van). A QA-állapotok sorrendfüggetlenek legyenek: minden `__qaStates` elem maga állítja be a teljes állapotot.
- **Kód a vásznon** (30. fejezet): `DigCode.view`, soronként egy `.md`-felirat (`<prefix> 01`…), behúzás a sor eleji
  `»` jelekkel; `#`-megjegyzés a vásznon nincs; a kimenet és a változóérték az értelmezőből jön, nem a `.md`-ből.
- **Bélyegek:** „modell”, „kitalált”, „lassítva”, „egyszerűsítve”, „sematikus”; a valódi programokra utaló ábrán „a te
  programodban másképp néz ki”.
- **Biztonsági mondat** (06, 07, 08, 14): „Szólj egy felnőttnek, akiben megbízol.”, ha a lecke csalásról, kártevőről
  vagy adatlopásról beszél (5. fejezet 5.).

Hivatkozások: „dk 5–6/NN”, „dk 7–8/NN”, „matek 9–10/NN”, „fiz 7–8/NN” – a `leckek/<tárgy>-<sáv>/NN-…` leckék.

### 01 · `01-ertekadas` – Hogyan lehet igaz, hogy x = x + 1?

- **Fejléc:** `témakör: 1. Algoritmizálás, formális programozási nyelv használata`. **DigCode gazda** (4.2).
- **Tanulási cél:**
  - „ismeri a következő elemi adattípusok közötti különbségeket: egész, valós szám, karakter, szöveg, logikai”;
  - „Változók, értékadás. Eljárások, függvények alkalmazása”;
  - „példákban, feladatok megoldásában használja egy formális programozási nyelv fejlesztői környezetének
    alapszolgáltatásait”;
  - „A vezérlési szerkezetek megfelelői egy formális programozási környezetben”; Fogalmak: „egész szám, valós szám,
    karakter, szöveg, sorozat, logikai adat”, „kódolás”.
- **Tévhitek:**
  - „Az `=` egyenlőséget jelent.” (Értékadás: előbb a jobb oldal kiértékelődik, aztán a név az új értéket kapja.)
  - „`a = b` után `a` és `b` össze van kötve: ha `b` változik, `a` is.” (Számnál nem – az érték másolódik; listánál
    más a helyzet: 04.)
  - „A `"5"` és az `5` ugyanaz.” (Szöveg és egész: `"5" + "3"` → `"53"`, `5 + 3` → `8`.)
  - „Amit a felhasználó begépel, az szám.” (A beolvasott érték mindig szöveg – átalakítás kell.)
  - „A `7 / 2` egész.” (A `/` mindig valósat ad: `3.5`; az egészosztás `//`.)
- **Kulcsvizuál:** bal oldalon a kódnézet (sorszám, kiemelt aktuális sor), középen a **változótábla** dobozokkal
  (név – típus – érték; a típus kis színes címke: egész, valós, szöveg, logikai), jobbra lent a kimenet. Az aktuális
  sor fölött a **kiértékelési szalag**: `x + 1` → `5 + 1` → `6`, majd a `6` „berepül” az `x` dobozába, a régi érték
  áthúzva kiesik.
- **Lépésvázlat:**
  1. *Tippelj!* Háromsoros program: `x = 5`, `x = x + 1`, `print(x)`. „Mit ír ki?” (hibát – ez matematikailag lehetetlen /
     6 / 5).
  2. Lefuttatva: **értékadás** jobbról balra – a kiértékelési szalag, a doboz frissül. A `=` neve: értékadás; az
     egyenlőség vizsgálata `==`.
  3. *Tévhit-lépés:* két változó cseréje: `a = 3`, `b = 7`, `a = b`, `b = a` → mindkettő 7. Lépésenként látszik, hol
     veszett el a 3; javítás segédváltozóval (`seged`).
  4. **Elemi adattípusok:** `7` (egész), `7.0` (valós), `"7"` (szöveg), `True` (logikai), `"A"` (karakter: a
     Pythonban egy hosszú szöveg); `type()` kiírja. A panel kimondja: a típus az értékhez tartozik.
  5. *Tippelj!* `print("5" + "3")` és `print("2" * 3)` – (8 és 6 / 53 és 222 / hibaüzenet). A `+` szövegre
     összefűzés.
  6. **Beolvasás:** `kor = input()`, `print(kor + 1)` – a bemenet „15”; az értelmező típushibát ad (a hibaüzenet
     magyar magyarázattal, az eredeti hibanévvel); javítás: `int(input())`.
  7. **Osztás és típus:** `7 / 2` → `3.5`, `7 // 2` → `3`, `7 % 2` → `1`; a változótábla címkéje vált (egész →
     valós). Csúszka: osztandó 1–20, a három eredmény élőben.
  8. **A program csak azt csinálja, amit leírtunk:** egy négysoros „zsebpénz” program (heti összeg × hetek száma,
     beolvasással), amelyet a diák lépésenként végigkövet – szekvencia, a változók élete.
  9. Összefoglaló képben: a változótábla négy típuscímkével, alatta három szabály (jobbról balra; a típus az
     értéké; a bemenet szöveg).
- **Tippelj előbb!** 1. lépés (helyes: 6) és 5. lépés (helyes: 53 és 222) – két külön lépésben.
- **Interaktív:** „Következő sor” gomb (a nyomvonal léptetése), „Futtasd végig”; a 6. lépésben a bemenet három
  gombból választható (`15`, `15.5`, `tizenöt`) – a `tizenöt` az `int()` után értékhibát ad; a 7. lépés csúszkája.
- **Adatok:** nincs mért adat. A programok a feliratokban (`p1 01`…), a bemenetek `list`-ként. *(számolt, Python
  3.14.8 – ellenőrző érték a gazda önpróbájához)*: `"5" + "3"` → `53`; `"2" * 3` → `222`; `7 // 2` → `3`; `-7 // 2`
  → `-4`; `-7 % 3` → `2`; `int("5") + int("3")` → `8`.
- **Modulok:** **DigCode v1.0 (gazda)**, TtTipp.
- **Ne ismételd:** dk 5–6/04 (változó mint doboz), dk 7–8/03 (függvény, magyar kulcsszavas kódnézet) – itt a valódi
  nyelv, a típus és a kiértékelési sorrend az új; a függvény a 03–04-ben.
- **Buktatók:**
  - A „karakter” típus: a Pythonban nincs külön karaktertípus – a panel ezt kimondja, nem hallgatja el.
  - A hibaüzenet: az eredeti hibanév (`TypeError`) kódban rögzített jel, a magyar magyarázat `.md`-kulcs (30. fejezet).
  - A gazda **önpróbát** futtat: a 02–05 briefjeinek mintaprogramjait a modullal és valódi Pythonnal is lefuttatja a
    saját munkamappájában, és a két kimenetet összeveti (a jelentésben táblázat; a leckébe nem kerül tesztkód).
- **Lektor:** nem kell.

### 02 · `02-lebegopontos` – Miért nem 0,3 a 0,1 + 0,2?

- **Fejléc:** `témakör: 1. Algoritmizálás, formális programozási nyelv használata`. Spec: `"review":
  ["informatikus (ajánlott)"]`.
- **Tanulási cél:**
  - „ismeri a következő elemi adattípusok közötti különbségeket: egész, valós szám, karakter, szöveg, logikai”;
  - „Az elemi adatok és sorozatok megkülönböztetése, kezelése és használata”;
  - „a feladat megoldásának helyességét teszteli”;
  - (11.) „Az informatikai eszközök működési elveinek megismerése”.
- **Tévhitek:**
  - „A számítógép pontosan számol, a 0,30000000000000004 programhiba.” (A tárolás véges: a 0,1 kettes
    számrendszerben végtelen tört, ezért kerekítve tárolódik – szabványos viselkedés.)
  - „Ez csak egy nyelv hibája.” (A legtöbb nyelv és táblázatkezelő ugyanazt a 64 bites lebegőpontos formát használja
    – *ellenőrizendő megfogalmazás*, a lektor nézze; a táblázatkezelő 15 jegyre kerekítve mutatja, ezért ott ritkán
    látszik.)
  - „Az egész számoknál is így van.” (A Python egész típusa pontos és tetszőlegesen nagy: `2 ** 100` pontos.)
  - „Két valós számot `==`-vel kell összehasonlítani.” (Eltérés-küszöbbel: `abs(a - b) < 1e-9`.)
- **Kulcsvizuál:** felül a kódnézet és a kimenet; alatta egy **bitszalag** (`DigBit.bits`): az előjel, a kitevő és
  az 53 értékes bit sávja, a 0,1 bináris kifejtése `0,000110011001100…` ismétlődő `0011` csoportokkal, amelyek a
  szalag végén **levágódnak** (olló-ikon). Mellette tízes analógia: `1/3 = 0,3333…` hat jegyre vágva, háromszor
  összeadva `0,999999`.
- **Lépésvázlat:**
  1. *Tippelj!* `print(0.1 + 0.2)` – (0.3 / 0.30000000000000004 / hibaüzenet).
  2. Lefuttatva: a kimenet; `print(0.1 + 0.2 == 0.3)` → `False`. A diák meglepődik – a lecke kérdése.
  3. Tízes analógia: az `1/3` tizedes törtje végtelen; véges helyen tárolva kerekít. Háromszor `0,333333` = `0,999999`.
  4. Kettes számrendszerben a `0,1` végtelen: a felezős kifejtés animációja (0,1 · 2 = 0,2 → 0; 0,4 → 0; 0,8 → 0;
     1,6 → 1; …) – a maradékok ismétlődnek.
  5. A tárolás: 64 bit, ebből **53 értékes bit** *(részben – IEEE 754 kettős pontosság; ellenőrizendő a
     szabvány leírásában)*; a levágott rész miatt a tárolt érték kicsit több, mint 0,1 – a lecke a pontos tárolt
     értéket hosszú tizedes alakban mutatja (a modellből számolandó; *ellenőrző érték*:
     `0.1000000000000000055511151231257827021181583404541015625`, Python `Decimal(0.1)`).
  6. *Tévhit-lépés:* ciklus, amely tízszer hozzáad 0,1-et (`x = x + 0.1`): a változótábla soronként mutatja az
     értéket; a vége nem `1.0`. A „gép rosszul számol” helyett: kerekít, mint mi az 1/3-nál.
  7. **Egész és valós:** `2 ** 100` pontos (hosszú szám a kimeneten); `2.0 ** 53 + 1` valósként elveszíti az utolsó
     egyet. Az egész típus pontos, a valós közelítő – a feladat dönti el, melyik kell.
  8. Mit tegyünk? (a) összehasonlítás küszöbbel; (b) kiíráskor `round(x, 2)`; (c) pénz fillérben, egészként. Mindhárom
     lefut a vásznon.
  9. Összefoglaló képben: a bitszalag a levágással, és a három szabály.
- **Tippelj előbb!** 1. lépés; helyes: `0.30000000000000004`.
- **Interaktív:** a 4. lépésben a diák egy tizedes törtet választ (`0.1`, `0.25`, `0.5`, `0.2`, `0.75`) – a felezős
  kifejtés megmutatja, melyik véges kettes számrendszerben (0,25, 0,5, 0,75 igen; 0,1, 0,2 nem); a 6. lépésben az
  ismétlésszám csúszkával (1–20), a hiba élőben.
- **Adatok:** *(számolt, Python 3.14.8 – ellenőrző érték a DigCode-hoz, a kimenetet az értelmező adja)*: `0.1 + 0.2`
  → `0.30000000000000004`; tízszer `x = x + 0.1` → `0.9999999999999999`; `2 ** 100` →
  `1267650600228229401496703205376`; `round(2.675, 2)` → `2.67` (a tárolt érték `2.67499999…`); `round(2.5)` → `2`
  (a Python a felet páros felé kerekíti – *ha a lecke `round`-ot használ, ezt ki kell mondania vagy el kell kerülnie*).
- **Modulok:** DigCode (a gazda commitolt v1.0-ja), DigBit v1.1 (`bits`, `ladder`), TtTipp.
- **Ne ismételd:** dk 5–6/17 (bit, bájt), matek 9–10/04 (normálalak) – egy-egy mondat; a 15-ös lecke (táblázat
  megjelenített kerekítése) más jelenség, ott hivatkozik ide.
- **Buktatók:**
  - A Python 3.12-től a beépített `sum()` valós számokra kompenzált összeadást használ *(ellenőrizve a Python 3.12
    „What's New” leírásának összefoglalóján – részben)*, ezért `sum([0.1] * 10)` → `1.0`. A lecke **ciklust** használ,
    nem `sum()`-ot (a DigCode `sum`-ja valós számokra „nem támogatott” hibát ad, 4.2).
  - A „64 bit / 53 bit” egyetlen ábrán, a kitevő részletei nélkül; „mantissza” szó nem kell.
  - Tizedesvessző a panelen („0,1 + 0,2”), tizedespont a kódban (`` `"0.1 + 0.2"` ``); a kódfelirat tizedespont-
    figyelmeztetése elfogadott, a jelentés felsorolja (B3).
- **Lektor:** ajánlott (informatikus).

### 03 · `03-elagazas-teszt` – Miért kapott mindenki kettest?

- **Fejléc:** `témakör: 1. Algoritmizálás, formális programozási nyelv használata`.
- **Tanulási cél:**
  - „szekvencia, elágazás és ciklus segítségével algoritmust hoz létre, és azt egy magas szintű formális programozási
    nyelven kódolja”;
  - „Elágazások, feltételek kezelése, többirányú elágazás, ciklusok”;
  - „a feladat megoldásának helyességét teszteli”; „A program megtervezése, kódolása, tesztelése”;
  - tevékenység: „Egy saját vagy más által készített program tesztelése”; Fogalmak: „tesztelés, hibajavítás”.
- **Tévhitek:**
  - „Az `elif` ágak sorrendje mindegy.” (Az első igaz feltétel ága fut, a többit az értelmező meg sem nézi.)
  - „Ha öt próbára jó, akkor jó.” (A hiba gyakran a határon van: 49 vagy 50 pont.)
  - „A `>` és a `>=` közti különbség apróság.” (Pontosan egy pontszámnál dönt.)
  - „Három `if` egymás után ugyanaz, mint `if`–`elif`–`elif`.” (Nem: több ág is lefuthat.)
- **Kulcsvizuál:** a kódnézetben a `jegy(pont)` függvény; mellette egy **folyosó-ábra**: a pontszám-golyó felülről
  indul, és az első „nyitott kapun” (igaz feltétel) kiesik – a lejjebb levő kapukat el sem éri. Jobbra a
  **teszttábla** (bemenet | várt | kapott | ✓/✗), soronként kitöltve, a számegyenesen a tesztpontok jelölve.
- **Lépésvázlat:**
  1. *Tippelj!* A program (kitalált ponthatárok) ágai **növekvő** sorrendben: `if pont >= 40: return 2`, `elif pont >=
     55: …`. „Hányast kap a 92 pontos dolgozat?” (5-öst / 2-est / hibát).
  2. Lefuttatva 92-re: az első feltétel igaz → 2. A golyó az első kapun kiesik. **Többirányú elágazás**: az első igaz
     ág fut.
  3. Javítás: a feltételek **csökkenő** sorrendben (≥ 85, ≥ 70, …); a 92 most 5-öst kap.
  4. A teszttábla: tipikus értékek (20, 47, 62, 77, 92) – mind ✓. „Kész?”
  5. *Tévhit-lépés:* **határeset**: 39, 40, 54, 55, … – egy szándékosan elrontott sor (`pont > 55` a `>=` helyett)
     csak az 55-nél bukik; a teszttábla piros sora mutatja.
  6. Hogyan válasszunk tesztet? Minden sávból egy, és minden határ két oldala; a számegyenesen pöttyök. A rossz
     bemenet is teszt: `-5`, `120` → „érvénytelen” ág (`if pont < 0 or pont > 100`).
  7. **Logikai kifejezés:** `and`, `or`, `not`; a Python láncolt összehasonlítása (`0 <= pont <= 100`) – a kiértékelési
     szalagon igaz/hamis részeredményekkel.
  8. `if`–`if`–`if` vs `if`–`elif`: ugyanaz a három feltétel külön `if`-ekkel kétszer is kiír – a kimenet két sora.
  9. Összefoglaló képben: a folyosó-ábra helyes sorrendben, a teszttábla, és a négy tesztszabály (sávok, határok,
     érvénytelen bemenet, várt eredmény előre).
- **Tippelj előbb!** 1. lépés; helyes: 2-est.
- **Interaktív:** a pontszám csúszkán (−10 … 110) – a golyó és a kódnézet élőben; az 5. lépésben a diák saját
  tesztértéket ad a teszttáblához (gombok), és megkeresi a hibát; a 3. lépésben az ágak sorrendje két gombbal
  cserélhető.
- **Adatok:** *(kitalált példa)* ponthatárok `list` (`40; 55; 70; 85`, `"int": true`), a tesztpontok `list`. A
  ponthatár a programfeliratban is szerepel: a lecke `L.checks()`-szel ellenőrzi, hogy a feliratok és az adatok
  egyeznek (a tanár egy helyen javít).
- **Modulok:** DigCode, TtTipp, TortCards (összefoglaló).
- **Ne ismételd:** dk 5–6/03 (ha–különben), dk 7–8/01 (tesztelés szélső esetekkel – ott a végtelen ciklus) – itt a
  többirányú elágazás sorrendje és a tesztválasztás módszere az új.
- **Buktatók:** a 16-os lecke (táblázat, beágyazott HA) ugyanezt a sorrendhibát mutatja – ott hivatkozik ide, itt egy
  mondat („a táblázatkezelő HA-ja ugyanígy működik”). A ponthatárok kitaláltak – bélyeg, és ne hasonlítson egy
  konkrét iskola vagy érettségi skálájára.
- **Lektor:** nem kell.

### 04 · `04-lista-referencia` – Miért változott meg az én listám is?

- **Fejléc:** `témakör: 1. Algoritmizálás, formális programozási nyelv használata`. Spec: `"review":
  ["informatikatanár (ajánlott)"]`.
- **Tanulási cél:**
  - „ismeri az elemi és összetett adattípusok közötti különbségeket”;
  - „Változók, értékadás. Eljárások, függvények alkalmazása”;
  - tevékenység: „Olyan problémák közös megoldása, amelyek során a függvények, eljárások paraméterezése a
    paraméterátadás különböző típusainak alkalmazását igényli”;
  - tevékenység: „Az algoritmusok és az adatszerkezetek kapcsolatának használatát igénylő programozási feladatok
    megoldása, a választás indoklása”.
- **Tévhitek:**
  - „`b = a` lemásolja a listát.” (Csak egy újabb név ugyanarra a listára.)
  - „A függvény mindig másolatot kap.” / „A függvény mindig az eredetit kapja.” (Mindig a hivatkozást kapja; a
    megváltoztatható lista módosítása kint is látszik, az új érték hozzárendelése nem.)
  - „A számnál is így van.” (Az egész nem változtatható meg: `y = y + 1` új objektumot ad, az `x` marad.)
  - „`[[0] * 3] * 3` három külön sort ad.” (Háromszor ugyanazt a sort.)
- **Kulcsvizuál:** a `DigCode.mem` memóriadiagram: bal oldalt a **nevek** (veremkeretenként csoportosítva: „fő
  program”, „hozzaad()”), jobbra az **objektumok** (lista: rekeszsor indexszel; szám, szöveg: kis kártya); nyíl
  minden névtől az objektumáig. Új objektum születésekor a kártya „kipattan”, a nyíl átfordul; a megszűnt nyíl
  elhalványul.
- **Lépésvázlat:**
  1. *Tippelj!* `a = [1, 2, 3]`, `b = a`, `b.append(4)`, `print(a)` – (`[1, 2, 3]` / `[1, 2, 3, 4]` / hibaüzenet).
  2. Lefuttatva: két nyíl egy listára. A név **címke** az objektumon, nem doboz. **Összetett adat** (lista) vs
     **elemi** (szám, szöveg, logikai).
  3. Másolat: `b = a.copy()` – két külön lista, két nyíl; az `append` csak az egyiket nyújtja.
  4. Számmal: `x = 5`, `y = x`, `y = y + 1` – az `y` nyila új objektumra fordul, az `x` marad 5. Az egész **nem
     változtatható meg**, a lista igen.
  5. **Függvény paramétere:** `def hozzaad(lista, elem): lista.append(elem)` – hívás után a kinti lista is hosszabb;
     a memóriadiagramon a függvény kerete megjelenik, a paraméter nyila ugyanarra a listára mutat, a hívás végén a
     keret eltűnik.
  6. *Tévhit-lépés:* `def novel(n): n = n + 1` – a kinti szám nem változik; és `def urit(lista): lista = []` – a
     kinti lista sem. A szabály: a paraméter a hivatkozást kapja; a **módosítás** kint látszik, az **új
     hozzárendelés** nem.
  7. A tiszta út: a függvény **visszaadja** az eredményt (`return`), a hívó dönt. A régi pascalos szavak: a nem
     megváltoztatható értékkel „mintha érték szerinti”, a listával „mintha cím szerinti” lenne az átadás – egy mondat,
     *a lektor nézze*.
  8. Csapda: `tabla = [[0] * 3] * 3`, `tabla[0][0] = 1` – mindhárom sor megváltozik; a diagram három nyíllal egy
     sorra. Javítás: soronként új lista (`for` ciklussal). **Adatszerkezet választása**: lista a listában egy
     ülésrendhez.
  9. Összefoglaló képben: a memóriadiagram két esete (közös lista / másolat) és a három szabály.
- **Tippelj előbb!** 1. lépés; helyes: `[1, 2, 3, 4]`.
- **Interaktív:** „Következő sor” léptetés; a 3. lépésben a `b = a` és a `b = a.copy()` sor kapcsolóval váltható,
  és az `append` újrafut; a 8. lépésben a diák a 3×3-as ülésrend egy celláját kattintja, és látja, hány cella vált.
- **Adatok:** nincs mért adat; a programok feliratban. *(számolt – ellenőrző érték)*: az 1. lépés kimenete
  `[1, 2, 3, 4]`; a 8. lépés `[[1, 0, 0], [1, 0, 0], [1, 0, 0]]`.
- **Modulok:** DigCode (`mem`, `stack`-keretek), TtTipp.
- **Ne ismételd:** dk 7–8/02 (lista, gyűjtő-minta), dk 7–8/03 (függvény, paraméter) – itt a hivatkozás és a
  megváltoztathatóság az új.
- **Buktatók:** a „referencia”, „objektum” szó első előfordulásakor egy mondattal; a memóriadiagram a Python
  valódi modelljét egyszerűsíti (kis egészek gyorsítótárát, `id()`-t nem mutatja – ne is említse). Az `is`
  operátor nem kell.
- **Lektor:** ajánlott (informatikatanár).

### 05 · `05-forgalmi-dugo` – Honnan jön a dugó, ha senki sem okozza?

- **Fejléc:** `témakör: 1. Algoritmizálás, formális programozási nyelv használata`. Spec: `"sources": true`.
- **Tanulási cél:**
  - „tapasztalatokkal rendelkezik hétköznapi jelenségek számítógépes szimulációjáról”;
  - „tapasztalatokat szerez a kezdőértékek változtatásának hatásairól a szimulációs programokban”;
  - „Az objektumorientált szemlélet megalapozása”;
  - „Mások által készített alkalmazások paramétereinek a program működésére gyakorolt hatásának vizsgálata”;
  - „érti a típusalgoritmusok felhasználásának lehetőségeit”.
- **Tévhitek:**
  - „A dugót mindig baleset, útszűkület vagy piros lámpa okozza.” (Elég sok autó és egy kis ingadozás.)
  - „Ha mindenki egyenletesen menne, sosem lenne dugó.” (A modellben `p = 0` mellett valóban nincs – de egy apró
    lassítás elég a hullámhoz.)
  - „A dugó előre halad, az autókkal.” (A dugóhullám **visszafelé** terjed.)
  - „A szimuláció véletlen, ezért nem megismételhető.” (Rögzített kezdőértékű véletlen: ugyanaz a mag ugyanazt adja.)
- **Kulcsvizuál:** felül egy **körpálya** (gyűrű cellákkal), rajta autó-ikonok, a sebesség színnel (álló:
  cinóber, gyors: kékeszöld). Alatta az **idő–hely ábra**: minden sor egy időpillanat, minden pötty egy autó – a
  dugó ferde sötét csíkként visszafelé „vándorol”. Jobbra a kódnézetben az `Auto` osztály és a négy szabály
  (statikus kód, sorkiemelés a modell lépéséhez kötve). Jobbra lent az **alapdiagram** (sűrűség → forgalom, BioPlot).
- **Lépésvázlat:**
  1. *Tippelj!* „22 autó egy körpályán, mindenki ugyanakkora sebességre törekszik, nincs akadály. Mi lesz néhány perc
     múlva?” (egyenletes forgalom marad / magától dugó alakul ki / összeütköznek).
  2. Egy valódi kísérlet *(részben: Sugiyama és mtsai., New Journal of Physics 10, 033001, 2008 – 22 autó, kb. 230 m-es
     kör; gyártáskor nyisd meg a cikket)* – sematikus rajz, nem fotó; a részletek a tanári megjegyzésben.
  3. **Modell:** a kör cellákra osztva; minden autó egy **objektum** saját adattal (hely, sebesség) – `class Auto`
     a kódnézetben, egy mondat: „az osztály a minta, az autó a példány” (a 11. évfolyamon részletesen).
  4. **A négy szabály** *(Nagel–Schreckenberg-modell, J. Phys. I France 2, 2221, 1992 – részben)*: gyorsít (eggyel, a
     maximumig), fékez (ne érje utol az elöl levőt), véletlenül lassít (`p` valószínűséggel), lép. Egy autón
     lépésenként.
  5. Futtatás: az idő–hely ábra kirajzolódik – a dugócsík visszafelé halad.
  6. *Tévhit-lépés:* `p = 0` → egyenletes áramlás (ha a sűrűség kicsi); `p = 0,2` → dugó a semmiből. A szabályokban
     nincs baleset, csak ingadozás.
  7. **Paraméterek és kezdőérték:** csúszkák: autók száma, `p`, maximális sebesség, véletlenmag. Két mért szám a
     típusalgoritmusokkal: átlagsebesség (összegzés) és álló autók száma (megszámlálás) – a kódnézetben a két
     ciklus.
  8. **Alapdiagram:** sok futásból sűrűség → forgalom pontfelhő; a csúcs után a több autó kevesebb áthaladást ad. A
     modell határa: egy sáv, nincs előzés, cella = kb. egy autóhossz – „egyszerűsítve” bélyeg.
  9. Összefoglaló képben: a gyűrű, az idő–hely csík, és a három tanulság (ingadozás + sűrűség = dugó; paraméter
     számít; ugyanaz a mag ugyanazt adja).
- **Tippelj előbb!** 1. lépés; helyes: „magától dugó alakul ki” (a modellben a választott paraméterekkel – a lecke
  futtatja, nem állítja).
- **Interaktív:** a 7. lépés csúszkái élőben; „új mag” gomb; az 5. lépésben szünet/folytatás. A modell állapota a
  lépésidőből és a magból zárt módon újraszámolható (a `t`-edik lépésig újrafuttatva, gyorsítótárral) – visszafelé
  léptetve is ugyanaz a kép.
- **Adatok:** a modell paraméterei `number`-ként (cellák száma, autók száma, `vmax`, `p`, mag) *(modell)*. A
  kísérlet adatai (22 autó, kör hossza) a tanári megjegyzésben, forrással *(részben)*. A cella hossza (az eredeti
  cikkben 7,5 m – *ellenőrizendő*) csak forrással.
- **Modulok:** DigCode (`view` statikus módban – az `Auto` osztály nem fut az értelmezőben, 4.2), BioPlot v1.2
  (alapdiagram, pontfelhő), TtTipp.
- **Ne ismételd:** dk 7–8/13 (járványszimuláció táblázatban), matek 9–10/15 (Monte-Carlo) – itt a programozott
  modell, az objektum és a paraméter hatása az új.
- **Buktatók:**
  - A szimuláció a lecke saját kódja (JS), **ugyanazzal** a négy szabállyal, amely a kódnézetben áll – a buktató a
    kettő eltérése; a lecke `L.checks()`-szel jelzi, ha a `.md` szabályfeliratai és a JS paraméterei nem egyeznek.
  - Véletlen csak `U.rngh`-val, maggal (determinisztikus QA).
  - Közlekedési tanács, vezetési erkölcs nincs („ne fékezz feleslegesen” – a modell nem erről szól).
- **Lektor:** nem kell.

### 06 · `06-e-alairas` – Honnan tudja a hivatal, hogy tényleg te írtad alá?

- **Fejléc:** `témakör: 2. Információs társadalom, e-Világ`. Spec: `"sources": true`, `"review": ["adatbiztonság
  (ajánlott)", "jogász (ajánlott)"]`.
- **Tanulási cél:**
  - „tisztában van a digitális személyazonosság és az információhitelesség fogalmával”;
  - „tisztában van az e-Világ – e-szolgáltatások, e-ügyintézés, e-kereskedelem, e-állampolgárság, IT-gazdaság,
    környezet, kultúra, információvédelem – biztonsági és jogi kérdéseivel”;
  - „a gyakorlatban alkalmazza az adatok védelmét biztosító lehetőségeket”;
  - Fogalmak: „e-ügyintézés, e-személyi igazolvány, … elektronikus aláírás”.
- **Tévhitek:**
  - „Az elektronikus aláírás a beszkennelt kézi aláírásom képe.” (Az a kép bárhová bemásolható; az elektronikus
    aláírás a dokumentum **tartalmához** kötött szám.)
  - „Az aláírás a dokumentumot titkosítja.” (Nem rejti el, csak bizonyítja, ki írta alá, és hogy azóta nem változott.)
  - „Egy vessző átírása nem számít.” (A lenyomat teljesen megváltozik.)
  - „Az ellenőrzéshez a titkos kulcsom kell.” (A nyilvánosat bárki használhatja; a titkos sosem hagyja el a kártyát
    vagy az eszközt.)
- **Kulcsvizuál:** bal oldalon egy kitalált dokumentum (DigUI `card`: „Szülői hozzájárulás – osztálykirándulás”),
  középen a **lenyomatgép**: a szöveg betűi beáramlanak, a kimeneten 64 hexadecimális jegy (`DigBit.hex`) tört
  vonallal; jobbra két kulcs-ikon (titkos: aláíró kezében; nyilvános: „mindenkinél”) és a pecsét. Egy vessző
  átírásakor a régi és az új lenyomat egymás alatt, az eltérő jegyek kiemelve.
- **Lépésvázlat:**
  1. *Tippelj!* „Melyiket könnyebb meghamisítani: egy beszkennelt kézi aláírást vagy egy elektronikus aláírást?”
     (a beszkenneltet / az elektronikusat / egyformán könnyű).
  2. A kép-aláírás gyengesége: kivágható, másik dokumentum alá bemásolható – a vásznon megtörténik.
  3. **Lenyomat (hash):** a teljes szövegből egy rögzített hosszúságú szám (SHA-256: 256 bit = 64 hexadecimális jegy);
     ugyanaz a szöveg mindig ugyanazt adja.
  4. Egy karakter átírása (12 000 Ft → 120 000 Ft): a lenyomat kb. fele bitje megváltozik – a lecke számolja és
     kiírja, hány bit tér el (a modellből számolandó).
  5. **Kulcspár:** titkos és nyilvános kulcs (dk 7–8/05 lakat-analógiájának folytatása). Aláírás = a lenyomat
     „lepecsételése” a titkos kulccsal; ellenőrzés = a pecsét nyilvános kulccsal kinyitva + saját lenyomat, összevetve.
  6. *Tévhit-lépés:* valaki átírja az összeget az aláírt dokumentumban → az ellenőrzés két lenyomata nem egyezik: piros
     „módosítva” bélyeg. Az aláírás nem titkosít: a szöveg végig olvasható.
  7. **Ki garantálja, hogy a nyilvános kulcs tényleg Annáé?** Tanúsítvány: egy hitelesítésszolgáltató aláírta, hogy a
     kulcs az övé. Az e-személyi igazolvány chipje ilyen kulcsot hordozhat *(ellenőrizendő: a magyar e-személyi
     aláírási funkciójának feltételei – nyilvántartó/hivatalos forrásból, dátummal)*.
  8. **Digitális személyazonosság:** a titkos kulcsot PIN védi; aki a PIN-t és a kártyát megszerzi, a nevedben ír
     alá. Ne add ki; csaló üzenet, amely PIN-t kér: jelezd, és „Szólj egy felnőttnek, akiben megbízol.”
  9. Összefoglaló képben: dokumentum → lenyomat → pecsét → ellenőrzés, és a három állítás (ki írta alá; nem változott;
     a kulcs az övé).
- **Tippelj előbb!** 1. lépés; helyes: „a beszkenneltet”.
- **Interaktív:** a 4. lépésben a diák a dokumentum egy szavát vagy számát kattintással cseréli (három előre adott
  változat), a lenyomat élőben újraszámolódik; a 6. lépésben „ellenőrzés” gomb.
- **Adatok:** a dokumentum szövege feliratokban *(kitalált példa)*. A lenyomatot a lecke **valódi SHA-256**-tal
  számolja (saját kód, 4.3), a `.md`-ben nincs lenyomat. A gyártó a JS-implementációt Python `hashlib`-bel veti össze
  legalább három szövegen (a jelentésben). Jogszabály (eIDAS-rendelet, 910/2014/EU; a hazai szabályozás) csak a
  tanári megjegyzésben, a hatályos szöveggel ellenőrizve *(ellenőrizendő)*.
- **Modulok:** DigUI (`card`, `icon`: key, lock, shield), DigBit v1.1 (`hex`, `bits`), TtTipp.
- **Ne ismételd:** dk 7–8/05 (titkosítás, kulcscsere) – a lakat-analógia egy mondatban; a nyilvános kulcsú
  matematika (RSA) nem kell.
- **Buktatók:** a „pecsét kinyitása nyilvános kulccsal” szemléltetés, nem pontos matematikai leírás – „egyszerűsítve”
  bélyeg. Hivatal, ügyfélkapu, szolgáltató neve nincs (kitalált „Hivatal”). A minősített és az egyszerű elektronikus
  aláírás különbsége csak a tanári megjegyzésben, forrással.
- **Lektor:** ajánlott (adatbiztonsági szakember; jogász).

### 07 · `07-app-engedelyek` – Miért kéri a zseblámpa a névjegyeidet?

- **Fejléc:** `témakör: 3. Mobiltechnológiai ismeretek`. Spec: `"review": ["online biztonság"]` (kötelező).
- **Tanulási cél:**
  - „ismeri és használja a mobiltechnológiát, kezeli a mobileszközök operációs rendszereit és használ
    mobilalkalmazásokat”;
  - „az applikációkat önállóan telepíti”; „Mobileszközök kezelése, alkalmazások futtatása, telepítése, eltávolítása”;
  - (11.) „tisztában van a digitális kártevők elleni védekezés lehetőségeivel”; (11.) „Az informatikai eszközök,
    mobileszközök operációs rendszerei”;
  - (2.) „a gyakorlatban alkalmazza az adatok védelmét biztosító lehetőségeket”.
- **Tévhitek:**
  - „Az alkalmazás bármit elérhet a telefonon.” (Minden alkalmazás saját **homokozóban** fut; más adathoz csak az
    operációs rendszer engedélyével fér hozzá.)
  - „Amit egyszer engedélyeztem, az örökre így marad.” (Visszavonható, és lehet „csak használat közben”.)
  - „A hivatalos áruházban nincs kártevő.” (Ritkább, de előfordul – *ellenőrizendő megfogalmazás, lektor*; a
    véleményeket és az engedélyeket akkor is érdemes nézni.)
  - „Az alkalmazás törlésével az adataim is eltűnnek.” (A szolgáltató szerverén maradhatnak – a fiókot külön kell
    törölni.)
  - „Telefonra nem jön kártevő.” (Jön: jellemzően álcázott alkalmazásként, amelyet a felhasználó maga telepít.)
- **Kulcsvizuál:** középen egy semleges telefon (`DigUI.phone`), benne **dobozok** (homokozók): minden alkalmazás egy
  zárt doboz. Körülöttük az **adatkincstár** rekeszei (névjegyek, helyadat, kamera, mikrofon, fotók, üzenetek), előttük
  az operációs rendszer mint **kapuőr** (rajzolt sorompó-ikon, nem alak). Engedélykéréskor egy nyíl indul a dobozból
  a sorompóig, a felugró kérdés (`DigUI.notif`/`toggle`) kitalált alkalmazásnévvel.
- **Lépésvázlat:**
  1. *Tippelj!* A kitalált „Zseblámpa” alkalmazás telepítéskor négy hozzáférést kér: kamera (a vakuhoz), névjegyek,
     pontos helyadat, mikrofon. „Melyik kell valóban a működéséhez?” (mind a négy / csak a kamera-vaku / a kamera és a
     helyadat).
  2. **Homokozó:** az alkalmazás csak a saját dobozában fér hozzá az adatokhoz; minden más a kapuőrön át.
  3. **Engedélykérés:** futás közben, egyenként; válaszok: engedélyez / csak használat közben / elutasít. A sorompó
     nyílik-zárul, a nyíl átjut vagy visszapattan.
  4. Miért kér többet? Az adat érték (profil, hirdetés) – általánosan, cég nélkül; a lecke kimondja, hogy a kérés
     nem bizonyítja a rossz szándékot, de **indokolatlan**.
  5. **Telepítés forrása:** hivatalos áruház vs ismeretlen letöltött telepítőfájl; a telefon figyelmeztet; az
     álcázott **kártevő** (játéknak látszik, közben üzeneteket olvas) – rajzolt ikonnal.
  6. *Tévhit-lépés:* „Töröltem, tehát vége.” – az eltávolítás után a doboz eltűnik, de a felhőbe már elküldött adat a
     szolgáltató szerverén marad (nyíl a felhő-ikonhoz); fióktörlés külön.
  7. **Beállítások utólag:** engedélylista alkalmazásonként és engedélyenként (két nézet) – kapcsolók; a diák
     visszavon egyet, és az alkalmazás egyik funkciója kiszürkül.
  8. **Védekezés:** frissítés (a javított hiba zárja a rést), csak megbízható forrás, engedélyek rendszeres
     átnézése, mentés; ha furcsa (lemerül, ismeretlen üzenetek): „Szólj egy felnőttnek, akiben megbízol.”
  9. Összefoglaló képben: a telefon dobozokkal, a kapuőr, és négy kártya (forrás, engedély, frissítés, fiók).
- **Tippelj előbb!** 1. lépés; helyes: „csak a kamera-vaku”.
- **Interaktív:** a 3. és a 7. lépésben a diák engedélyez/elutasít; a kitalált alkalmazás funkciói (vaku, „ossz meg
  barátaiddal”, „közeli helyek”) ennek megfelelően működnek vagy szürkülnek. Három kitalált alkalmazás
  (Zseblámpa, Szótanuló, Térkép) – a diák mindháromnál eldönti, mely kérés indokolt (TtTipp nélkül, visszajelzéssel).
- **Adatok:** nincs statisztika. Az alkalmazásnevek kitaláltak, márka- és áruháznév nincs *(kitalált példa)*. Ha a
  lecke számot mond a mobil kártevőkről, csak friss, megnevezett forrással *(ellenőrizendő)* – a terv szerint nem kell.
- **Modulok:** DigUI (`phone`, `notif`, `toggle`, `icon`: lock, shield, cloud, trash), TtTipp, TortCards.
- **Ne ismételd:** dk 5–6/06 (jelszó, kétlépcsős azonosítás), dk 5–6/15 (lábnyom) – egy-egy mondat.
- **Buktatók:** az engedélyrendszer a két nagy mobil operációs rendszerben eltér – a lecke a **közös** elvet mutatja
  (homokozó, futás közbeni kérés, visszavonás), „a te telefonodon másképp néz ki” bélyeggel; menüút nincs. Hangnem:
  nem ijesztget, nincs „hacker”-alak.
- **Lektor:** kötelező (online biztonság).

### 08 · `08-korlevel` – Hogyan lesz egy levélből háromszáz?

- **Fejléc:** `témakör: 4. Szövegszerkesztés`.
- **Tanulási cél:**
  - „Adatok kezelése, szűrése, rendezése körlevél készítése céljából. Körlevél készítése”;
  - „speciális dokumentumokat hoz létre, alakít át és formáz meg”;
  - „tapasztalatokkal rendelkezik a formanyomtatványok, a sablonok, az előre definiált stílusok használatáról”;
  - „adatokat táblázatba rendez”; Fogalmak: „sablon, körlevél”.
- **Tévhitek:**
  - „A körlevél = háromszáz levelet kézzel átírni.” (Egy **törzsdokumentum** és egy **adatforrás**; az egyesítés
    rekordonként egy példányt készít.)
  - „Mindenki ugyanazt kapja, csak más névvel.” (Feltételes szöveg: befizetett / nem fizetett be.)
  - „Ha a táblázat hibás, majd kijavítom a leveleket.” (A hiba háromszázszor ismétlődik – az adatot kell javítani.)
  - „E-mailben egy levél, háromszáz címzettel.” (Akkor mindenki látja mindenki címét – a körlevél külön leveleket
    küld.)
- **Kulcsvizuál:** bal oldalon a **törzsdokumentum** (DigDoc oldal) színes mezőkkel (`«Név»`, `«Osztály»`,
  `«Összeg»`), jobb oldalon az **adatforrás** (DigSheet v1.2 rács, fejlécsor = mezőnevek). Az egyesítéskor egy
  rekord sora kigyullad, az értékek a mezőkbe „repülnek”, és a kész példány a jobb alsó sarokban egy pakliba
  csúszik; a pakli számlálója nő.
- **Lépésvázlat:**
  1. *Tippelj!* „Egy kirándulási értesítőt 300 diáknak kell kiküldeni, mindegyiket a saját nevével és befizetendő
     összegével. Hány dokumentumot kell megírnod?” (300-at / 1-et és egy táblázatot / 30-at, osztályonként).
  2. A két rész: **törzsdokumentum** (sablon) + **adatforrás** (tábla: fejléc = mezőnév, sor = rekord).
  3. **Mezők** beszúrása: a mező helyőrző, nem szöveg – kiemelt háttér.
  4. **Egyesítés:** rekordonként egy példány – a pakli 300-ra nő (gyorsítva; az első három lassan).
  5. **Szűrés és rendezés:** csak a 9.b, névsorban – a tábla sorai elhalványulnak; a pakli 28 lapos.
  6. **Feltételes szöveg:** „ha `Befizetve` = igen → »Köszönjük a befizetést.«; különben → »Kérjük, … határidőig
     fizesd be.«” – két példány egymás mellett.
  7. *Tévhit-lépés:* hibás adat: üres név („Kedves ,”), a név után szóköz, az összeg szövegként („12000 Ft”
     → formázás elvész) – a hibás példányok piros kerettel. Javítás a táblában → újraegyesítés, mind jó.
  8. **Személyes adat:** e-mailes körlevél = 300 külön levél, mindegyikben egy címzett; egy levél 300 látható címmel
     adatvédelmi hiba (DigUI `mail` két változata).
  9. Összefoglaló képben: sablon + tábla → pakli, és négy szabály (mező, szűrés, feltétel, tiszta adat).
- **Tippelj előbb!** 1. lépés; helyes: „1-et és egy táblázatot”.
- **Interaktív:** a 4. lépésben a diák rekordról rekordra lapoz (előnézet), a 5. lépésben az osztályszűrő gombjai, a
  7. lépésben a hibás cellát kattintva javítja.
- **Adatok:** *(kitalált példa)* az adatforrás sorai `DigSheet.row`-val (`- sor 01: Kovács Anna; 9.b; 12000;
  igen`) vagy feliratként; a diáklétszám és az összegek a táblából számolódnak (a 28-as szám a szűrés eredménye – a
  modellből számolandó). Nevek: kitalált, gyakori magyar nevek, valós személyre utalás nélkül.
- **Modulok:** DigDoc v1.1 (oldal, mezőkiemelés `marks`), DigSheet v1.2 (a gazda commitolt változata; nézet
  `hdr: false` + fejlécsor), DigUI (`mail`), TtTipp.
- **Ne ismételd:** dk 7–8/12 (rendezés, szűrés táblázatban) – egy mondat; dk 5–6/10 (stílus).
- **Buktatók:** a körlevél-varázsló lépései nincsenek (szoftverkezelés). A mezőjelölés `«…»` kódban rögzített jel; a
  mezőnév `.md`-kulcs. A „feltételes mező” a valódi programokban többféleképpen működik – a lecke a **fogalmat**
  mutatja.
- **Lektor:** nem kell.

### 09 · `09-hosszu-dokumentum` – Ki számozza újra a tartalomjegyzéket?

- **Fejléc:** `témakör: 4. Szövegszerkesztés`.
- **Tanulási cél:**
  - „Hosszú dokumentumok készítése, formázása. Élőfej és élőláb kialakítása, lábjegyzet, tartalomjegyzék
    létrehozása”;
  - „Tipográfiai ismeretek”;
  - „etikus módon használja fel az információforrásokat, tisztában van a hivatkozás szabályaival”;
  - Fogalmak: „élőfej és élőláb, oldal elrendezése, stílus, sablon, … lábjegyzet, tartalomjegyzék, szakasztörés,
    hasáb”.
- **Tévhitek:**
  - „A tartalomjegyzéket kézzel írom be, a végén.” (A címsor-**stílusokból** készül; frissítéskor újraszámoz.)
  - „A cím attól cím, hogy nagy és félkövér.” (Attól, hogy címsor-stílust kapott – a gép csak így ismeri fel.)
  - „Enterekkel tolom át a következő oldalra.” (Egy beszúrás után minden elcsúszik – oldaltörés vagy „új oldalon
    kezdődjön” beállítás kell.)
  - „Az oldalszámot minden oldalra beírom.” (Egy **mező** az élőlábban – oldalanként más értéket mutat.)
  - „Egy fekvő táblázatért az egész dokumentumot elforgatom.” (**Szakasztörés**: szakaszonként más tájolás.)
- **Kulcsvizuál:** két 24 oldalas dolgozat egymás mellett kis oldalképekként (DigDoc `layout` több oldalra):
  bal „kézzel tördelt” (félkövér címek, enterek ¶ jellel láthatóvá téve, kézzel írt tartalomjegyzék), jobb
  „stílussal” (címsor-stílus, mező, szakasz). Egy új fejezet beszúrásakor mindkettő újratördelődik: a bal szétesik
  (cím az oldal alján, rossz oldalszámok piros kerettel), a jobb rendben marad.
- **Lépésvázlat:**
  1. *Tippelj!* „A 24 oldalas dolgozatod elejére beszúrsz egy kétoldalas fejezetet. Mit kell kézzel javítanod?”
     (minden oldalszámot és a tartalomjegyzéket / csak a tartalomjegyzéket / semmit, ha jól építetted fel).
  2. A két dolgozat; a beszúrás animációja – a bal szétesik, a jobb nem.
  3. **Stílus:** Címsor 1, Címsor 2, Normál – a stílusfa (DigDoc öröklés); egy stílus átírása minden címet egyszerre
     átír.
  4. **Tartalomjegyzék:** a címsor-stílusú bekezdések gyűjtése + az oldalszámuk; frissítés gomb → újraszámoz.
  5. **Mező:** az élőláb oldalszáma ugyanaz a mező, oldalanként más érték; élőfejben a fejezetcím mezőként.
  6. *Tévhit-lépés:* az enteres tördelés: egy sor beszúrása után a „következő oldalra tolt” cím az előző oldal aljára
     kerül (¶ jelek látszanak). Javítás: „új oldalon kezdődjön” a Címsor 1 tulajdonsága.
  7. **Szakasztörés:** egy széles táblázat fekvő oldalon, szakaszonként más élőfej és hasábszám (kéthasábos
     melléklet).
  8. **Lábjegyzet és forrás:** a lábjegyzet számozása automatikus (beszúráskor újraszámoz); a forrás szabályos
     megnevezése (szerző, cím, kiadás/URL, dátum) – egy kitalált könyv és egy `.example` weblap. **Tipográfia:** a
     fejezetcím ne maradjon egyedül az oldal alján (együtt a következővel).
  9. Összefoglaló képben: a jobb oldali dolgozat oldalképei, és öt kártya (stílus, tartalomjegyzék, mező, szakasz,
     lábjegyzet).
- **Tippelj előbb!** 1. lépés; helyes: „semmit, ha jól építetted fel”.
- **Interaktív:** a 2. lépésben „fejezet beszúrása” gomb, a 3. lépésben a Címsor 1 betűmérete csúszkán (minden cím
  és a tördelés követi), a 7. lépésben szakasztörés be/ki.
- **Adatok:** *(kitalált példa)* fejezetcímek és bekezdésszámok feliratokban; az oldalszámok a tördelésből
  számolódnak (a modellből). A hivatkozási formátum: egy elterjedt séma egyszerűsítve, „egy lehetséges forma” jelöléssel
  (nem egy konkrét szabvány neve – *ha a lecke megnevez egyet, ellenőrizendő*).
- **Modulok:** DigDoc v1.1 (`layout` több oldalra, stílusok öröklése, `marks`: ¶, `draw` oldalképek), TtTipp.
- **Ne ismételd:** dk 5–6/10 (formázás, stílus alapjai), dk 5–6/11 (forrás megjelölése), dk 7–8/08 (élőfej,
  újratördelés a telefonon) – itt a hosszú dokumentum automatikus részei az újak.
- **Buktatók:** a DigDoc tördelője egyszerű mohó tördelés – a több oldal kicsinyített képe olvashatatlan lehet:
  az oldalképeken a szöveg csíkokkal szemléltetve (sematikus), a címek olvashatók (≥ 22 px a kinagyított oldalon).
  A magyar tipográfiai szakszavak (fattyúsor, árvasor) csak forrással *(ellenőrizendő a jelentésük)*; a terv nem
  kéri őket.
- **Lektor:** nem kell.

### 10 · `10-raszter-vektor` – Ha a vektorkép bármekkora lehet, miért nem vektoros minden kép?

- **Fejléc:** `témakör: 5. Számítógépes grafika`.
- **Tanulási cél:**
  - „tisztában van a raszter-, a vektorgrafikus ábrák tárolási és szerkesztési módszereivel”;
  - „A rasztergrafikus kép jellemzői: felbontás, színmélység”; „Színrendszerek, alakzatok színezése, átlátszóság,
    takarás, vágás”;
  - „Raszter- és vektorgrafikus ábrák konverziója”;
  - (6.) „ismeri egy adott feladat megoldásához szükséges digitális eszközök és szoftverek kiválasztásának
    szempontjait”.
- **Tévhitek:**
  - „A vektorkép mindig jobb.” (Egy fénykép millió pixelnyi árnyalata alakzatokkal leírva óriási és csúnya.)
  - „A vektorizálás visszaadja az eredeti rajzot.” (Becslés: küszöb, kontúr, egyszerűsítés – részletek vesznek el.)
  - „A nagyobb színmélység csak egy kicsit nagyobb fájl.” (A méret egyenesen arányos: 24 bit háromszor annyi, mint
    8.)
  - „Az átlátszó háttér fehér háttér.” (Az **alfa** egy negyedik érték pixelenként; nem minden formátum tárolja.)
- **Kulcsvizuál:** bal félen egy rajzolt kép két változatban egymás alatt: egy egyszerű logó (kör, csillag, felirat
  nélküli alakzatok) és egy „fénykép” (saját rajzolt jelenet sok árnyalattal, `DigPixel.noise`-zal). Mindkettő
  mellett két szám: **raszter mérete** (szélesség × magasság × színmélység) és **vektor mérete** (alakzatok és
  csomópontok száma × leírás). Jobb félen a nagyító: a logó vektorosan éles, raszteresen kockás; a fénykép vektorizálva
  plakátszerű foltokra esik.
- **Lépésvázlat:**
  1. *Tippelj!* „Ha a vektorkép bármekkorára nagyítható, miért nem tároljuk a fényképet is vektorosan?” (szokás
     kérdése / a fénykép vektorosan óriási és torz lenne / a vektor nem tud színt).
  2. **Raszter:** pixelrács, **felbontás**; méret = szélesség × magasság × színmélység – a lecke kiszámolja egy
     Full HD képre (a modellből; *ellenőrző érték*: 1920 × 1080 × 24 bit = 6 220 800 bájt ≈ 6,2 MB, számolt).
  3. **Színmélység** csúszka: 1, 2, 4, 8, 24 bit – a színátmenet sávosodik, a fájlméret lineárisan változik.
  4. **Átlátszóság:** alfa-csatorna (32 bit/pixel); takarás és keverés két réteg között; „átlátszó” = sakktábla-
     minta. Melyik formátum tárol alfát? – *részben: PNG igen, JPEG nem; gyártáskor a specifikációban nézd meg*.
  5. **Vektor:** alakzat + tulajdonság (kör: középpont, sugár, kitöltés, szegély) – a leírás rövid; a csomópontok
     (dk 7–8/10) egy mondatban.
  6. **Konverzió vektorból rasztert:** raszterizálás, élsimítás (a szélső pixelek köztes színe) – nagyítóval.
  7. *Tévhit-lépés:* **raszterből vektort:** a fénykép vektorizálása küszöbbel és kontúrral; a csúszkán a foltok
     száma – kevés folt: plakát, sok folt: a vektorleírás nagyobb, mint a raszter. A logó viszont szépen visszajön.
  8. **Választás** (6. témakör): fénykép → raszter, veszteséges tömörítéssel (dk 7–8/17); logó, ikon, ábra →
     vektor; képernyőkép, átlátszó háttér → raszter, veszteségmentes. Négy kártya, mindegyiken a döntés oka.
  9. Összefoglaló képben: a két kép két mérettel, és a választási táblázat.
- **Tippelj előbb!** 1. lépés; helyes: „a fénykép vektorosan óriási és torz lenne”.
- **Interaktív:** nagyító (egérrel húzható) mindkét képen; színmélység-csúszka (3. lépés); vektorizálási küszöb és
  foltszám (7. lépés); a méretek élőben.
- **Adatok:** *(számolt – ellenőrző érték)* 1920 × 1080 × 24 bit = 6 220 800 bájt; × 32 bit = 8 294 400 bájt; a lecke
  a saját képméretéből számol. 1 kB = 1000 bájt (19. fejezet). Formátumállítások (PNG alfa, JPEG veszteséges)
  *(részben – gyártáskor a formátum specifikációjával ellenőrizd, és a tanári megjegyzésbe forrással)*.
- **Modulok:** DigPixel v1.1 (`rasterize`, `vector`, `resample`, `noise`, `zoom`, `nodesOf`), DigBit v1.1 (`size`),
  TtTipp, TortCards.
- **Ne ismételd:** dk 5–6/13 (pixel, RGB, raszter–vektor alapjai), dk 7–8/10 (Bézier, csomópont), dk 7–8/17 (JPEG) –
  itt a méret számolása, az alfa és a **két irányú** konverzió ára az új.
- **Buktatók:** a vektorizálás a lecke saját egyszerű algoritmusa (küszöb + kontúr + egyszerűsítés) – „modell”
  bélyeg, nem egy program eredménye. A fénykép saját rajz, nem valódi fotó (szerzői jog).
- **Lektor:** nem kell.

### 11 · `11-3d-modell` – Hogyan rajzol a gép térbeli testet egy lapos képernyőre?

- **Fejléc:** `témakör: 5. Számítógépes grafika`.
- **Tanulási cél:**
  - „Elemi műveletek 3D-s modellel”;
  - tevékenység: „Egyszerű 3D-s alakzat létrehozása, meglévő 3D-s alakzat elemi módosítása”;
  - „Alakzatok egymáshoz képest történő elrendezése: igazítás, elosztás, rétegek, transzformációk”;
  - „tisztában van a raszter-, a vektorgrafikus ábrák tárolási és szerkesztési módszereivel”; Fogalmak: „3D-s
    alakzat”, „takarás”, „transzformációk”.
- **Tévhitek:**
  - „A gép tömör testet tárol.” (Csak a **felületet**: csúcsok, élek, lapok listáját; egy lapot elvéve üreges.)
  - „A gömb a képernyőn igazi gömb.” (Sok kis síklap – a finomság beállítás kérdése, mint a raszternél a felbontás.)
  - „A forgatáskor a gép újrarajzolja a testet.” (A csúcsok koordinátái változnak, a lapok listája ugyanaz.)
  - „Ami közelebb van, azt a gép magától elöl mutatja.” (Takarást számolni kell: festő algoritmusa, hátlap-eldobás.)
- **Kulcsvizuál:** a vászon bal kétharmadán a 3D-nézet (`Mat3D`, egérrel forgatható), jobb harmadán a **modell
  táblázata**: csúcslista (x, y, z), lapok listája (csúcsindexek), a kiválasztott elem kiemelve a nézetben is. Egy
  „röntgen” kapcsoló a takart éleket szaggatottan mutatja.
- **Lépésvázlat:**
  1. *Tippelj!* „Egy képernyőn simának látszó gömb hány síklapból áll?” (egyből – görbe felület / néhány tucatból /
     több százból) – a lecke a saját gömbjének lapszámát mutatja a válasz után (a modellből számolandó).
  2. **Modell:** a kocka 8 csúcsa, 12 éle, 6 lapja – a táblázat és a nézet összekötve (rámutatásra kiemel).
  3. **Transzformáció:** eltolás, forgatás, nagyítás – a csúcslista számai élőben változnak, a lapok listája nem.
  4. **Vetítés:** a 3D pont 2D képpontra kerül; párhuzamos és perspektivikus vetítés váltása (a távolabbi kisebb).
  5. **Takarás – festő algoritmusa:** a lapok hátulról előre festve; animációban lapról lapra. Hátlap-eldobás: a
     tőlünk elfelé néző lapot ki sem rajzolja.
  6. *Tévhit-lépés:* egy lap törlése a listából → a test üreges, belelátunk; nincs „belseje”.
  7. **Görbe felület:** gömb és henger finomság-csúszkával (lapszám); a lapok száma és a simaság – kapcsolat a raszter
     felbontásával; az árnyalás (megvilágítás a lap irányától) teszi „gömbbé”.
  8. **Elemi művelet:** egy négyzetből **kihúzással** hasáb, egy csúcs elmozdításával gúla – „meglévő 3D-s alakzat
     elemi módosítása”. A festő algoritmusa egy esetben hibázik (két, egymásba hatoló test) – „modell határa” megjegyzés.
  9. Összefoglaló képben: csúcs → él → lap → transzformáció → vetítés → takarás láncként, kis képekkel.
- **Tippelj előbb!** 1. lépés; helyes: „több százból” (a lecke saját gömbjének lapszáma alapján – ha más
  finomságot választ, a válaszlehetőségeket ahhoz igazítja).
- **Interaktív:** forgatás egérrel és billentyűvel (`S.drag`, `S.key`), a 3. lépésben transzformáció-csúszkák, a 7.
  lépésben a finomság-csúszka, a 8. lépésben a kihúzás magassága.
- **Adatok:** nincs mért adat *(modell)*; a csúcsok a kódban (geometria), a feliratok a `.md`-ben.
- **Modulok:** Mat3D v1.1 (változatlanul; `cube`, `prism`, `pyramid`, `cylinder`, `solid`, `move`, `draw` `hidden`,
  `pass`), TtTipp. A gömb a lecke saját kódja (konvex poliéder `Mat3D.solid`-dal).
- **Ne ismételd:** matek 5–6/16 (testek, háló), matek 7–8/12 (térfogat) – itt a gép belső ábrázolása az új.
- **Buktatók:**
  - A `Mat3D` feliratot nem ír – a lecke teszi ki a vetített pontokhoz (`S.P`), `.md`-kulccsal.
  - A Mat3D API-ja a „festő algoritmusát” már alkalmazza; a 5. lépés animációjához a lecke a lapokat maga
    rendezi mélység szerint, és egyenként rajzolja (`skip`, `hi`).
  - 3D-szoftver neve, felülete nincs.
- **Lektor:** nem kell.

### 12 · `12-akadalymentesseg` – Hogyan olvas weblapot, aki nem látja a képernyőt?

- **Fejléc:** `témakör: 7. Online kommunikáció`. Spec: `"sources": true`, `"review": ["akadálymentesség"]`
  (kötelező).
- **Tanulási cél:**
  - „ismeri és alkalmazza a fogyatékkal élők közötti kommunikáció eszközeit és formáit”;
  - tevékenység: „Fogyatékkal élők közötti kommunikációhoz kisegítő lehetőségek beállítása”; Fogalmak: „kisegítő
    lehetőségek (az operációs rendszerben)”, „tolerancia”;
  - (8.) „ismeri a HTML formátumú dokumentumok szerkezeti elemeit”;
  - (8.) „Közlésre szánt szöveges és képi információval kapcsolatos elvárások, kiválasztási szempontok,
    fájlformátumok”.
- **Tévhitek:**
  - „A képernyőolvasó »látja« a képet.” (A kódot olvassa: a kép helyett a **helyettesítő szöveget**; ha nincs, a
    fájlnevet vagy semmit.)
  - „A nagy, félkövér szöveg cím.” (A képernyőolvasónak csak a **címsor** cím – azon lehet ugrálni.)
  - „Az akadálymentesség csak a vakoknak szól.” (Gyengénlátó, színtévesztő, mozgáskorlátozott, hallássérült, idős – és
    bárki tűző napon.)
  - „A szürke szöveg fehéren elegáns és olvasható.” (A **kontrasztarány** számolható; a halvány szürke sokaknak
    olvashatatlan.)
- **Kulcsvizuál:** felül egy semleges böngészőkeret (`DigUI.browser`, `iskola.example`) egy kitalált iskolai
  hírlappal; alatta a **képernyőolvasó szalagja**: a felolvasott szöveg sorban, szóbuborék-szerűen (hang nincs), a
  fókuszban levő elem a lapon kerettel. Bal oldalt a lap **szerkezetfája** (címsor 1, címsor 2, kép, hivatkozás,
  lista) – ezt „látja” a képernyőolvasó.
- **Lépésvázlat:**
  1. *Tippelj!* „A képernyőolvasó a weblap egy képéhez ér, amelyhez nincs leírás. Mit mond?” (leírja, mi van a képen /
     a fájlnevet vagy csak annyit: „kép” / semmit, átugorja).
  2. A szalagon: „kép, IMG_4031.jpg” *(kitalált)* – a lap a látó és a nem látó felhasználónak két teljesen más.
  3. **Helyettesítő szöveg:** jó („A 9.b a túra csúcsán, háttérben a völgy”) vs rossz („kép”, „fotó1”); díszítő kép
     üres leírással – a képernyőolvasó átugorja.
  4. **Címsorok:** a képernyőolvasó-felhasználó címsorról címsorra ugrik; a „nagy félkövér” álcím kimarad – a
     szerkezetfán hiányzik.
  5. **Hivatkozásszöveg:** öt „kattints ide” a hivatkozáslistában – értelmetlen; javítva: „a kirándulás programja”.
  6. *Tévhit-lépés:* **kontraszt:** a lecke kiszámolja a szöveg- és háttérszín kontrasztarányát (relatív fénysűrűség
     képlete); csúszkán a szürke árnyalata – a határ 4,5 : 1 normál szövegre *(részben: WCAG 2.2, 1.4.3, AA szint –
     w3.org, 2026-12-16; gyártáskor nyisd meg)*. És a színtévesztés: a csak pirossal jelzett hibás mező egy
     szimulált színtévesztő nézetben eltűnik – jel + szöveg kell.
  7. **Kisegítő lehetőségek az operációs rendszerben:** nagyítás, felolvasás, feliratozás, nagy kontraszt,
     billentyűzetes vezérlés, diktálás – rajzolt ikonsor, programnév nélkül; a diák a lapot **billentyűvel** (Tab)
     végigjárja a vásznon.
  8. **Mindenkinek:** a felirat a zajos buszon, a nagy kontraszt napon, a szerkezet a keresőnek is jó – a
     „tolerancia” mint tervezési szokás.
  9. Összefoglaló képben: a hírlap javítva, a szalagon az értelmes felolvasás, és öt kártya (leírás, címsor,
     hivatkozás, kontraszt, billentyűzet).
- **Tippelj előbb!** 1. lépés; helyes: „a fájlnevet vagy csak annyit: »kép«” (a lecke kimondja: a programtól
  függ – *a lektor nézze*).
- **Interaktív:** a diák „képernyőolvasót” léptet (Tab / Shift+Tab a vásznon, vagy gombbal), a fókusz a lapon és a
  szerkezetfán együtt mozog; a 6. lépésben a színcsúszka és a kontrasztarány élőben; a „rossz lap / javított lap”
  kapcsoló.
- **Adatok:** a 4,5 : 1 és a 3 : 1 (nagy szöveg) határ *(részben, WCAG 2.2 SC 1.4.3)*; a kontrasztarány a modellből
  számolandó (*ellenőrző érték*: `#767676` fehéren 4,54 : 1, `#777777` fehéren 4,48 : 1 – számolt a WCAG
  képletével). Hazai jogszabály a közszféra honlapjainak akadálymentességéről csak a tanári megjegyzésben, a hatályos
  szöveggel *(ellenőrizendő)*.
- **Modulok:** DigUI (`browser`, `icon`, `card`), TtTipp.
- **Ne ismételd:** dk 7–8/08 (szerkezet, jelölőnyelv) – a szerkezetfa itt a hozzáférés eszköze; fiz 7–8/13 (színek)
  egy mondat.
- **Buktatók:**
  - Szóhasználat: „látássérült”, „vak”, „gyengénlátó”, „fogyatékossággal élő” – a lektor véglegesíti; nincs
    szánalom-hangnem, nincs „szegény”.
  - A képernyőolvasó beszédét **szöveg** szemlélteti; hangot a lecke nem ad (opcionális lenne, de a MagHang nem erre
    való).
  - A színtévesztő-szimuláció egyszerűsített mátrix – „egyszerűsítve” bélyeg.
- **Lektor:** kötelező (akadálymentességi szakember, lehetőleg érintett felhasználó).

### 13 · `13-css-kaszkad` – Hogyan lesz egy weblapból három teljesen más?

- **Fejléc:** `témakör: 8. Publikálás a világhálón`.
- **Tanulási cél:**
  - „érti a CSS használatának alapelveit”;
  - „Webdokumentum tartalmának és stílusának szerkesztési lehetőségei, szétválasztásuk jelentősége”;
  - „Stíluslap csatolása weblaphoz, és a benne lévő stílusok használata a dokumentum formázásához”;
  - tevékenység: „Stíluslapot használó weboldal kinézetének módosítása a stíluslap cseréjével”;
  - „több lapból álló webhelyet készít”.
- **Tévhitek:**
  - „A kinézet a HTML-ben van.” (A HTML a szerkezet; a kinézet a stíluslapban.)
  - „Minden elemre külön beírom a stílust, az a legegyszerűbb.” (Harminc lapon harmincszor kell átírni.)
  - „Ha két szabály ütközik, az első nyer.” (A **pontosabb** szelektor nyer; egyenlőnél a később írt.)
  - „A `width: 300px` doboz 300 képpont széles.” (A belső margó és a szegély hozzáadódik – a **dobozmodell**.)
- **Kulcsvizuál:** bal oldalon a HTML **szerkezetfa** (`MatGraf` fa: `body` → `header`, `nav`, `main` → `h1`, `p`,
  `ul`, `img`), középen a stíluslap szabályai kártyákon, jobb oldalon a böngészőkeretben (`DigUI.browser`,
  `klub.example`) a lap. Egy szabályra mutatva a fán kigyulladnak az általa kiválasztott elemek, és a lapon is; a
  tulajdonság színes „festékként” lefolyik a fán (öröklés).
- **Lépésvázlat:**
  1. *Tippelj!* „Ugyanazt a weblapot háromféle kinézetben látod. Hány helyen különbözik a HTML-kódjuk?” (mindenhol /
     néhány helyen / sehol).
  2. Stíluslapcsere: három stíluslap gombbal – a lap teljesen átalakul, a szerkezetfa változatlan; **tartalom és
     stílus szétválasztása**.
  3. **CSS-szabály:** szelektor + tulajdonság: érték – a `h1 { color: … }` kiválasztja a fa `h1` elemeit.
  4. Szelektorok: elem (`p`), osztály (`.kiemelt`), azonosító – a fán egyre kevesebb elem gyullad ki; **öröklés**:
     a `body` betűtípusa lefolyik.
  5. **Kaszkád:** két ütköző szabály – a pontosabb nyer; egyenlőnél a később írt. A vásznon pontozó mérleg (egyszerű
     szabály, a teljes specificitás-számítás nélkül).
  6. *Tévhit-lépés:* elemenkénti stílus 30 lapon: „a klub színe kékről zöldre változik” – 30 × átírás (számláló pörög)
     vs egy sor a közös stíluslapban.
  7. **Dobozmodell:** tartalom, belső margó, szegély, külső margó – csúszkákkal; a doboz valódi szélessége kiírva.
  8. **Több lapból álló webhely:** három lap egy közös stíluslappal és közös menüvel; hivatkozás a lapok között
     (relatív útvonal) – és a tartalomkezelő rendszer sablonja mint ugyanennek az elvnek a gépesítése (14).
  9. Összefoglaló képben: fa + stíluslap → három kinézet, és négy szabály (szelektor, öröklés, kaszkád, doboz).
- **Tippelj előbb!** 1. lépés; helyes: „sehol”.
- **Interaktív:** a három stíluslap gombja; a 4. lépésben szelektor-választó (elem / osztály / azonosító); a 7.
  lépésben a dobozmodell csúszkái; a 8. lépésben a lapok közti hivatkozás kattintható.
- **Adatok:** nincs mért adat *(kitalált példa: egy iskolai klub webhelye)*. A CSS-kód a feliratokban
  (`css1 01: h1 \{ color: navy; \}` – a kapcsos zárójel `\{ \}` szó szerint, `leckek/README.md`).
- **Modulok:** DigUI (`browser`), MatGraf v1.1 (fa), TtTipp. A mini-CSS-kiértékelő (szelektor-illesztés, öröklés,
  ütközés) és a lap tördelése a lecke saját kódja (4.3) – szándékosan kis részhalmaz.
- **Ne ismételd:** dk 7–8/08 (szerkezet, jelölőnyelv, újratördelés, „stílus” egy mondatban, UTF-8) – itt a CSS
  működése az új; a 12-es lecke (szerkezet a hozzáférésért) egy mondat.
- **Buktatók:** a CSS-kód a vásznon monós betűvel, ligatúra nélkül; a böngészőkeret semleges (`DigUI.browser`); a
  kitalált klubnév ne egyezzen létező szervezettel. Színnevek angolul (a CSS része), a panel magyarul magyarázza.
- **Lektor:** nem kell.

### 14 · `14-weblap-utja` – Mi történik, amíg a weblap betöltődik?

- **Fejléc:** `témakör: 8. Publikálás a világhálón`. Spec: `"sources": true`.
- **Tanulási cél:**
  - „dokumentumokat szerkeszt és helyez el tartalomkezelő rendszerben”; „Egy webes tartalomkezelő rendszer önálló
    használata” (a fogalom);
  - „Az internetes publikálás módszereinek megismerése, szabályai”;
  - (11.) „igénybe veszi az operációs rendszer és a számítógépes hálózat alapszolgáltatásait”;
  - (11.) „Felhőszolgáltatások igénybevétele, használata a csoportmunkában”; Fogalmak (8.): „böngészőprogram,
    tartalomkezelő rendszer”.
- **Tévhitek:**
  - „A weblap a gépemen van, ha megnyitom.” (Egy távoli **szerverről** kéri le a böngésző, minden megnyitáskor.)
  - „A weblap egyetlen fájl.” (A HTML után külön kérés jön a stíluslapért, a képekért, a betűkért.)
  - „A webcím közvetlenül a szerverre vezet.” (Előbb a **DNS** a nevet IP-címre fordítja.)
  - „A lakat azt jelenti, hogy az oldal megbízható.” (Csak azt, hogy a kapcsolat titkosított, és a tanúsítvány a
    névhez tartozik – csaló oldalnak is lehet lakatja.)
  - „A tartalomkezelő rendszerben a lapok kész fájlok.” (Sablonból és adatbázisból **készülnek** kéréskor.)
- **Kulcsvizuál:** vízszintes „utca”: balra a diák gépe (DigUI `browser`), jobbra a szerver; közben a DNS-feloldók
  hierarchiája (gyökér → `.example` → `iskola.example` névszerver), mint kis házak. A kérések levélborítékokként
  mennek (fejléc: `GET /hirek/kirandulas`), a válaszok vissza (`200`, HTML-papír). Alul számláló: kérések száma,
  eltelt idő (modell).
- **Lépésvázlat:**
  1. *Tippelj!* „Beírod: `https://iskola.example/hirek/kirandulas`, Enter. Hány külön kérés indul, mire a lap teljesen
     megjelenik?” (egy / kettő-három / egy tucatnál több) – a lecke kitalált lapja a saját elemszámából számol.
  2. **A webcím részei:** protokoll, gépnév (domain), útvonal – színezve.
  3. **DNS:** a név → IP-cím (`192.0.2.10`, dokumentációs cím); a hierarchia lépésenként; gyorsítótár: második
     alkalommal kimarad.
  4. **HTTP kérés–válasz:** `GET` → `200` és a HTML; nem létező útvonalra `404`.
  5. A HTML-ben hivatkozott stíluslap, képek, betűk → újabb kérések; a számláló pörög (a tipp feloldása).
  6. **Tartalomkezelő rendszer:** a szerveren a kérésre sablon + adatbázis-rekord → HTML; a szerkesztő a felületen ír,
     nem fájlt tölt fel – a 13 közös stíluslapjának gépesítése.
  7. *Tévhit-lépés:* **lakat:** a kapcsolat titkosított (dk 7–8/05) és a tanúsítvány a névhez tartozik (06) – de egy
     `iskola-belepes.example` csaló oldal is kaphat lakatot; a nevet kell olvasni.
  8. **Publikálás szabályai és a felhő:** amit feltöltesz, más szerverén van (felhő); szerzői jog, képmás, személyes
     adat (dk 7–8/16) – három kártya; a „törlés” a másolatokat nem törli.
  9. Összefoglaló képben: az utca kicsiben, számozott lépésekkel (név → cím → kérés → válasz → további kérések →
     megjelenítés).
- **Tippelj előbb!** 1. lépés; helyes: „egy tucatnál több” (ha a lecke lapja ennyi elemet hivatkozik – a lecke
  igazítja).
- **Interaktív:** a diák a webcímet három változatból választja (létező lap, elírt útvonal → `404`, elírt név →
  DNS-hiba); a 3. lépésben „második látogatás” (gyorsítótár); a 6. lépésben a szerkesztő egy hírt átír, és a kérés
  új HTML-t ad.
- **Adatok:** *(kitalált példa)* `.example` nevek, `192.0.2.x` / `198.51.100.x` címek (RFC 5737 és RFC 2606 –
  *részben*, a 19. fejezet szabálya). A DNS-gyökér: 13 gyökérszerver-azonosító (A–M), 12 üzemeltető *(részben:
  root-servers.org GYIK, keresési összefoglaló 2026-12-16 – ha a lecke kiírja, nyisd meg)*; a példányszám változik,
  ne írd ki. Az időzítések *(modell)*, „lassítva” bélyeg.
- **Modulok:** DigUI (`browser`, lakat, `icon`: cloud, folder), MatGraf v1.1 (a DNS-hierarchia fája), TtTipp.
- **Ne ismételd:** dk 5–6/05 (csomagok, cím, felhő), dk 7–8/05 (titkosítás, kulcscsere) – itt a névfeloldás, a
  kérés–válasz és a dinamikus lap az új.
- **Buktatók:** a TCP, a portok, az IP-csomagok részletei nem kellenek (dk 5–6/05). A HTTP-állapotkódok
  (`200`, `404`) kódban rögzített jelek, a jelentésük `.md`-kulcs. Valódi böngésző- és tárhelyszolgáltató-név nincs.
- **Lektor:** nem kell.

### 15 · `15-formatum-ertek` – Miért nem 100 % a százalékok összege?

- **Fejléc:** `témakör: 9. Táblázatkezelés`.
- **Tanulási cél:**
  - „Szám, szöveg, logikai típusok. Dátum- és idő-, pénznem-, százalékformátumok alkalmazása”;
  - „táblázatkezelővel adatelemzést és számításokat végez”;
  - „az adatokat diagramon szemlélteti”;
  - tevékenység: „Egy-egy adatsorból többféle diagram készítése, az adatok megtévesztő ábrázolásának felismerése”;
  - Fogalmak: „számformátumok, dátum- és időformátum, százalékformátum, pénznemformátum”, „diagramtípusok,
    diagram-összetevők”.
- **Tévhitek:**
  - „A cellában az van, amit látok.” (A cella **értéke** és **megjelenítése** külön: a formátum csak a kijelzést
    változtatja.)
  - „Ha két tizedesre állítom, kerekítettem.” (A számolás a teljes értékkel megy tovább; kerekíteni a KEREKÍTÉS
    függvény kerekít.)
  - „A dátum szöveg.” (Szám: napok sorszáma; ezért vonható ki két dátum.)
  - „A 25 % és a 0,25 két különböző szám.” (Ugyanaz az érték, más formátum.)
  - „Minden adatsorhoz jó a kördiagram.” (Csak az egész részeihez.)
- **Kulcsvizuál:** semleges táblázatrács (DigSheet v1.2) két „szemmel”: a cellában a megjelenített alak, a
  szerkesztőlécen (`DigSheet.bar`) a tárolt érték; egy „röntgen” kapcsoló a cellákban is a tárolt értéket mutatja
  (szürkén, a megjelenített fölött). Jobbra egy diagram (MatChart), amely a **tárolt** értékekből rajzol.
- **Lépésvázlat:**
  1. *Tippelj!* Három csoport szavazati aránya egyenként `33 %`-nak látszik, az összeg cellája `100 %`. „Hogyan lehet
     33 + 33 + 33 = 100?” (a táblázatkezelő hibázik / a cellák tárolt értéke nem pontosan 33 % / az összegképlet rossz).
  2. Röntgen: a tárolt értékek 0,3333…; a megjelenítés kerekít, a számolás nem. **Formátum ≠ érték.**
  3. Formátumok egyenként ugyanazon a számon: tizedesjegyek, ezres tagolás, pénznem (`Ft`), százalék
     (0,25 → 25 %) – a szerkesztőléc végig ugyanaz.
  4. **Dátum mint szám:** egy dátum cellája röntgennel egy sorszám; két dátum különbsége napok száma („hány nap a
     tanév végéig?”) – a lecke számolja (a modellből; a sorszám a modell dátumrendszeréből, 4.2).
  5. *Tévhit-lépés:* „két tizedesre állítva” árak × darabszám: a sorok megjelenített összege és a SZUM cellája 1 Ft-tal
     eltér; a KEREKÍTÉS beszúrásával egyezik. Melyik a helyes? – a feladat dönti el (számla: soronként kerekíteni).
  6. **Típusok:** szám, szöveg, logikai (`=B2>=50` → IGAZ); igazítás alapján felismerhető (a dk 7–8/12 „12 ”
     tévhitére egy mondat).
  7. **Diagram:** ugyanabból az adatsorból oszlop-, vonal- és kördiagram; a kördiagram csak „egész részei”-re; a
     diagram-összetevők (cím, tengely, jelmagyarázat, adatfelirat) megnevezve.
  8. **Megtévesztő ábrázolás:** a kördiagram, amelynek szeletei 100 %-nál többet adnak ki (átfedő kategóriák), és az
     „ügyesen” kerekített adatfelirat – a matek 9–10/14 levágott tengelyére egy mondat.
  9. Összefoglaló képben: a cella két rétege (érték / megjelenítés), és négy szabály (formátum ≠ érték, dátum = szám,
     kerekíteni függvénnyel, diagram az adathoz).
- **Tippelj előbb!** 1. lépés; helyes: „a cellák tárolt értéke nem pontosan 33 %”.
- **Interaktív:** a 3. lépésben formátumgombok (szám, pénznem, százalék, dátum) ugyanazon a cellán; a röntgen-kapcsoló
  minden lépésben; a 4. lépésben dátumválasztó; a 7. lépésben diagramtípus-váltó.
- **Adatok:** *(kitalált példa)* szavazatszámok `list`, árak és darabszámok `DigSheet.row`-val. A dátumok
  sorszáma a modellből számolandó; *részben*: a terjedt táblázatkezelők 1900-as dátumrendszerében 1900. január 1.
  az 1-es sorszám, és 1900-at tévesen szökőévnek veszik (Microsoft-támogatás, KB 214326, keresési összefoglaló,
  2026-12-16) – a lecke **ne** mondjon konkrét sorszámot és programot; „a programok egy kezdőnaptól számolnak” elég.
- **Modulok:** DigSheet v1.2 (a 16 commitolt változata: `fmt` dátum, pénznem; `bar`; a röntgen a `view` `show:
  'érték'` + a lecke saját rétege, vagy a v1.2 `raw` opciója, 4.2), MatChart v1.1, TtTipp.
- **Ne ismételd:** dk 7–8/11–13 (cellahivatkozás, rendezés, HA, szimuláció), matek 9–10/14 (levágott tengely) – itt
  az érték és a formátum kettőssége az új; a 02 (lebegőpontos) egy mondat: „ez más jelenség”.
- **Buktatók:** a táblázatkezelő a lebegőpontos hibát 15 jegyre kerekítve rejti – a lecke **ne** állítson semmit a
  `0,1 + 0,2` táblázatbeli viselkedéséről. Időformátum (óra:perc) csak, ha a modell biztosan helyes; a terv nem kéri.
- **Lektor:** nem kell.

### 16 · `16-keresofuggveny` – Hogyan ad jegyet háromszáz dolgozatra egyetlen képlet?

- **Fejléc:** `témakör: 9. Táblázatkezelés`. **DigSheet v1.2 gazda** (4.2).
- **Tanulási cél:**
  - „a problémamegoldás során függvényeket célszerűen használ”;
  - „Hétköznapi problémák megoldása táblázatkezelővel. Statisztikai függvények, feltételtől függő számítások, adatok
    keresése”;
  - „Függvények használata, paraméterezése”; Fogalmak: „relatív, vegyes és abszolút cellahivatkozás”, „függvények
    egymásba ágyazása”;
  - „az adatokat diagramon szemlélteti”.
- **Tévhitek:**
  - „Öt jegyhez öt egymásba ágyazott HA kell.” (Egy **keresőtábla** és egy keresőfüggvény rövidebb, és a határ egy
    helyen javítható.)
  - „A közelítő keresés a legközelebbi értéket adja.” (A legnagyobbat, amely **nem nagyobb** a keresettnél.)
  - „A közelítő keresés rendezetlen táblán is működik.” (Felezve keres – rendezetlenül csendben rossz eredményt ad;
    *modell*.)
  - „Ha nincs találat, üres cellát kapok.” (Hibaértéket; a HAHIBA kezeli.)
- **Kulcsvizuál:** semleges rács: bal oldalon a dolgozatok (név, pont, jegy), jobb oldalon a **ponthatár-tábla**
  (alsó határ | jegy). A keresés animációja: a pontszám-golyó a ponthatár-táblán lefelé gurul, és a „legnagyobb, ami
  nem nagyobb” soron megáll; közelítő módban a felezés ugrásai nyilakkal (a dk 7–8/01 zászlói kicsiben). Lent a
  jegyeloszlás oszlopdiagramja.
- **Lépésvázlat:**
  1. *Tippelj!* Két megoldás ugyanarra: négy egymásba ágyazott HA vs egy keresőfüggvény egy ponthatár-táblával.
     „Ha a 4-es határ 70-ről 68-ra változik, hány képletet kell átírnod a 300 közül?” (300-at / egyet sem, csak egy
     cellát / ötöt).
  2. **Beágyazott HA:** `=HA(B2>=85;5;HA(B2>=70;4;…))` – a zárójelek színpárban; a sorrend számít (03-as lecke:
     ugyanaz a hiba).
  3. **Keresőtábla + FKERES** közelítő egyezéssel: `=FKERES(B2;$E$2:$F$6;2;IGAZ)` – a golyó gurul, megáll; a `$` a
     táblán (dk 7–8/11), a képlet lemásolva 300 sorra.
  4. A határ módosítása a táblában (70 → 68): a 300 jegy és a diagram egyszerre frissül; a megváltozott cellák
     villannak (`S.changed`).
  5. **Pontos egyezés:** diákkód → név egy másik táblából, `HAMIS` paraméterrel; nem létező kód → hibaérték
     (*ellenőrizendő a magyar hibaérték-név: `#HIÁNYZIK`*); `HAHIBA` → „nincs ilyen kód”.
  6. *Tévhit-lépés:* a ponthatár-tábla sorai összekeverve, közelítő keresés → a felezés ugrásai rossz sorban állnak
     meg, néhány jegy csendben hibás (piros keret, a helyes jegy mellette). Szabály: közelítő kereséshez **növekvő**
     sorrend *(részben: Microsoft-támogatás, „Értékek keresése adatlistában”, keresési összefoglaló 2026-12-16)*.
  7. **Feltételes statisztika:** jegyenként `DARABTELI`, osztályonként `ÁTLAGHA`, `SZUMHA` – egy kis összesítő tábla.
  8. **Diagram:** a jegyeloszlás oszlopdiagramja; a ponthatár csúszkán – a diagram élőben (mi lenne, ha…).
  9. Összefoglaló képben: a keresőtábla, a golyó, és négy szabály (tábla a határoknak; `$` a táblán; közelítőhöz
     rendezett; HAHIBA).
- **Tippelj előbb!** 1. lépés; helyes: „egyet sem, csak egy cellát”.
- **Interaktív:** a 4. és a 8. lépésben a ponthatár csúszkán; a 5. lépésben diákkód választása (létező / nem
  létező); a 6. lépésben „keverd össze / rendezd” gomb.
- **Adatok:** *(kitalált példa)* 300 pontszám **generálva** a lecke kódjában maggal (`U.rngh`), a `.md`-ben csak az
  eloszlás paraméterei (`number`: átlag, szórás, mag) és a ponthatárok (`list`, ugyanazok, mint a 03-ban: `40; 55;
  70; 85`). A jegyeloszlás a modellből számolandó.
- **Modulok:** **DigSheet v1.2 (gazda)**, MatChart v1.1, TtTipp.
- **Ne ismételd:** dk 7–8/11 (cellahivatkozás), dk 7–8/12 (HA, rendezés), dk 7–8/01 (felezés) – itt a keresés, a
  beágyazás és a feltételes statisztika az új.
- **Buktatók:**
  - A közelítő keresés felezéses modellje *(modell)*: a lecke ne állítsa, hogy egy valódi program pontosan ugyanazt a
    hibás jegyet adná; „a valódi programok is rendezett táblát várnak, rendezetlenül megbízhatatlan” elég.
  - Az újabb keresőfüggvény (`XKERES`) egy mondatban, a tanári megjegyzésben (*részben: a magyar súgó
    függvénylistája*); a lecke az `FKERES`-t tanítja (a terv döntése, átnézendő).
  - A gazda önpróbát ad a 08, 15, 17 használt hívásaira (a jelentésben; tesztkód a leckébe nem kerül).
- **Lektor:** nem kell.

### 17 · `17-adatbazis` – Miért üres a lista, ha a 9.a és a 9.b diákjait kéred?

- **Fejléc:** `témakör: 10. Adatbázis-kezelés`.
- **Tanulási cél:**
  - „ismeri az adatbázis-kezelés alapfogalmait”;
  - „az adatbázisban interaktív módon keres, rendez és szűr”; „Szűrési feltételek megadása”;
  - „strukturáltan tárolt nagy adathalmazokat kezel, azokból egyedi és összesített adatokat nyer ki”;
  - „Hozzáférési jogosultság szerint adatlekérés, módosítás, törlés”; Fogalmak: „adatbázis, adattábla, sor, rekord,
    oszlop, mező, adattípus, lekérdezés, jelentés”, „szűrés, szűrési feltétel, logikai műveletek; hozzáférési
    jogosultság”.
- **Tévhitek:**
  - „A 9.a ÉS a 9.b diákjai: `osztály = 9.a ÉS osztály = 9.b`.” (Egy rekordban egy osztály van – ez senkire sem igaz;
    a hétköznapi „és” itt **VAGY**.)
  - „Az adatbázis egy nagy táblázat, bármit beírhatok bárhová.” (A mezőnek **típusa** van: dátummezőbe nem kerül
    „jövő kedd”.)
  - „A lekérdezés kitörli a többi sort.” (Csak nézet: az adattábla megmarad.)
  - „Aki látja az adatot, módosíthatja is.” (Olvasási és írási **jogosultság** külön.)
- **Kulcsvizuál:** egy kitalált iskolai adattábla (DigSheet v1.2 fejléc nélküli rács, fejlécsor = mezőnevek, a
  mezőnév alatt típuscímke: szöveg, szám, dátum, logikai). Fölötte a **lekérdezés-építő**: feltételkártyák
  (`osztály` `=` `9.a`) ÉS/VAGY kapcsolóval. Szűréskor minden rekord mellett egy kis igaz/hamis lámpa – feltételenként
  egy oszlop, és a kombinált eredmény; a hamis rekordok elhalványulnak.
- **Lépésvázlat:**
  1. *Tippelj!* „A tanár ezt kéri: a 9.a és a 9.b diákjai. A lekérdezés: `osztály = 9.a ÉS osztály = 9.b`. Hány
     rekordot kap?” (a két osztály összes diákját / egyet sem / csak a 9.a-sokat).
  2. Lefuttatva: üres eredmény. A lámpák rekordonként: az első feltétel igaz, a második hamis, vagy fordítva – az ÉS
     sosem igaz.
  3. **Adattábla, rekord, mező, adattípus:** a fogalmak a rajzon; típusellenőrzés – egy rossz érték bevitele
     elutasítva.
  4. **Logikai műveletek:** ÉS, VAGY, NEM igazságtáblája rekordonként, a lámpaoszlopokkal.
  5. *Tévhit-lépés:* javítás VAGY-gyal → a két osztály; és a kombinált feltétel: `(9.a VAGY 9.b) ÉS
     születési dátum < 2011. 01. 01.` – a zárójel számít (zárójel nélkül más eredmény – a lecke megmutatja).
  6. **Rendezés és lekérdezés:** rendezés két kulcs szerint (osztály, név); a lekérdezés = kiválasztott mezők +
     feltétel + rendezés; az eredmény **nézet**, az adattábla érintetlen; a **jelentés** a nyomtatható forma.
  7. **Összesített adat:** rekordszám és átlag csoportonként (osztályonként) – egy kis összesítő; „a 11. évfolyamon
     részletesen”.
  8. **Hozzáférési jogosultság:** ugyanaz a tábla négy szerepkörből (diák: a saját sora, olvasás; szülő: a gyermeke
     sora; szaktanár: a saját tárgya, írás; adminisztrátor: minden) – egy kitalált e-napló nézetei.
  9. Összefoglaló képben: tábla → feltétel (ÉS/VAGY) → nézet, és a négy szerepkör kártyái.
- **Tippelj előbb!** 1. lépés; helyes: „egyet sem”.
- **Interaktív:** a lekérdezés-építő kártyái kattinthatók (mező, reláció, érték, ÉS/VAGY/NEM); a 6. lépésben a
  rendezési kulcsok; a 8. lépésben a szerepkör-váltó.
- **Adatok:** *(kitalált példa)* kb. 24 rekord `DigSheet.row`-val; a találatszámok a modellből számolandók. Valós
  e-napló vagy iskola neve nincs.
- **Modulok:** DigSheet v1.2 (a 16 commitolt változata; `filter` predikátummal, `sort` két kulccsal, nézet `hdr:
  false`), TtTipp. A lekérdezés-építő és a lámpaoszlopok a lecke saját kódja.
- **Ne ismételd:** dk 7–8/12 (rendezés, szűrés táblázatban) – itt a mező típusa, a logikai művelet és a jogosultság
  az új; a 08 (körlevél szűrése) egy mondat.
- **Buktatók:** **táblakapcsolat nincs** (11. évfolyam, 7. témakör). SQL-szöveg nincs (fogalom, nem kezelés); ha a
  lecke mégis mutat egy sort, csak a tanári megjegyzésben. Személyes adat: a nevek kitaláltak, a születési dátum
  kitalált – a lecke egy mondatban kimondja, hogy ezek személyes adatok.
- **Lektor:** nem kell.

---

## 4. Építőkockák és gyártási sorrend

A modulszabály a 16. fejezeté: blokk `/* ── MODUL: Név (Ns) · forrás: … ── */`-tól `/* ── MODUL VÉGE: Név ── */`-ig;
**bájtra azonos** másolás, md5-tel ellenőrizve (a fejlécsor elejétől az első `MODUL VÉGE`-t tartalmazó sor végéig,
**az utolsó újsor nélkül**, UTF-8, `'\n'.join`); függőségi sorrend a fájlban. Új blokkhatár: `/* ── MODUL: <név>
(<Névtér>) · forrás: digitalis-kultura-9-10/NN-slug, <dátum> · v<…> ── */`.

### 4.1 Átvett modulok (változtatás nélkül)

Az md5-öket 2026-12-16-án számoltuk az összes commitolt leckén (`leckek/*/*.html`): mindegyik modulnak csak ez az egy
változata fordul elő (TortCards: a `tortenelem-5-6/18-gozgep` régi `c2a85a56…` változata eltér – **ne onnan**).

| Modul | md5 | Másold innen (sorok) | Leckék itt | Függés |
|---|---|---|---|---|
| `TtTipp` v1.1 | `304da4049b85dbfb8ea68f194fbeaf2c` | `digitalis-kultura-7-8/17-tomorites` (227–453) | mind | – |
| `DigUI` v1.1 | `af7da50d437b10be39eb18c1b93581df` | `digitalis-kultura-7-8/16-mem` (981–1606) | 06, 07, 08, 12, 13, 14 | – |
| `DigDoc` v1.1 | `2d8e4b654f53b79f0206112dc4732fda` | `digitalis-kultura-7-8/09-animacio` (405–1148) | 08, 09 | – |
| `DigPixel` v1.1 | `20aa0244894994b2efdfbe548f2e0dea` | `digitalis-kultura-7-8/17-tomorites` (707–1183) | 10 | – |
| `DigBit` v1.1 | `d0c04117765277012eddb23ad3dcec6b` | `digitalis-kultura-7-8/17-tomorites` (455–705) | 02, 06, 10 | – |
| `MatGraf` v1.1 | `8efb7df31135b964e0f94519ec7bb037` | `digitalis-kultura-7-8/16-mem` (663–979) | 13, 14 | – |
| `MatChart` v1.1 | `02e3710065229ffbf2fd7f1ac155933a` | `digitalis-kultura-7-8/15-szojoslas` (1003–1521) | 15, 16 | – |
| `BioPlot` v1.2 | `0f70af8dc04e4b69d4a165c249ab40f1` | `digitalis-kultura-7-8/09-animacio` (1468–1734) | 05 | – |
| `TortCards` v1.1 | `029721b306862f98c769a95468c03fcc` | `digitalis-kultura-7-8/16-mem` (412–661) | 03, 07, 10 (+ bármelyik összefoglaló) | – |
| `Mat3D` v1.1 | `0661ab0a1a2fc8f169a73785aba1bef0` | `matematika-9-10/13-hasonlosag` (765–1277) | 11 | – (a blokk zárósora `/* ── MODUL VÉGE ── */`, név nélkül – így is az első `MODUL VÉGE` sorig számít) |

A **bővülő** modul kiinduló változata: `DigSheet` v1.1 `8f70c98f8da07193878f5cb7901053f1`
(`digitalis-kultura-7-8/13-szimulacio`, 904–1727). A gazdán (16) kívül **senki** nem a v1.1-et másolja, hanem a
gazda commitolt v1.2-jét (az md5-öt a gazda jelentése és commitja adja; a felhasználó lecke azzal veti össze). Ugyanígy
a `DigCode` v1.0: a 01 commitolt blokkja a forrás.

**Nem veszel át:** `DigBlock`, `DigRobot` (a 9–10. szöveges nyelven programoz), `TortMap`, `TortTimeline`,
`TortSource`, `FoldChart`, `MagHang`, `MagText`, `Kem…`, `Bio…` (a BioPlot kivételével), `Mat…` (a MatChart, MatGraf,
Mat3D kivételével).

### 4.2 Új és bővített modulok

Közös szabály (dk 7–8 terv 4.2): `Dig…` névtér; API-leírás a blokk elején; csak a Lesson motorra épül; minden felirat
`{s, k}` és **csak** `L.tx` / `L.pill` írja ki; alfa: a modul a globalAlpha-t `ga() · a`-ra **állítja** (nem szoroz),
a vonalstílust visszaállítja; minimális betűméret 22 px (kódsor 26 px); ikonok rajzolt útvonalak; **zárt képletű,
determinisztikus** állapot (nincs `Math.random`, csak `U.rngh`); a változásnapló a blokk fejében.

#### `DigCode` v1.0 – kódléptető (új · gazda: `01-ertekadas`; felhasználó: 02, 03, 04, 05)

```text
/* ── MODUL: Kódléptető (DigCode) · forrás: digitalis-kultura-9-10/01-ertekadas, <dátum> · v1.0 ── */
Függ: Lesson. Bekötés (egyszer, legfelső szinten): DigCode.bind({ L: () => L, ga: () => GA }).
Python 3 RÉSZHALMAZ (modell): ami nincs benne, arra {err: {type: 'nem támogatott', line}} – soha nem hallgat el.

── Forrás ──
DigCode.src(prefix, n) → prog  – a '<prefix> 01' … '<prefix> NN' feliratokból (L.lab), sorrendben. A sor eleji '»'
     jelek száma a behúzás mélysége (1 » = 4 szóköz a nézetben és az értelmezőben); a '»' utáni szóköz lekopik (build).
     Hiányzó sor, páratlan behúzás, tabulátor → console.error (a QA JS-hibaként látja).
DigCode.fromText(text) → prog  – csak a modul önpróbájához és a lecke kódban rögzített segédprogramjaihoz.
prog = {lines: [{s (a sor szövege behúzás nélkül), d (mélység), k (.md-kulcs)}], ast | err}

── Nyelv ──
Értékek: int (BigInt – tetszőlegesen nagy, pontos), float (IEEE 754 kettős pontosság = JS number), str, bool, None,
     list (megváltoztatható, hivatkozással). Nincs: tuple, dict, set, class (→ 'nem támogatott'; a 05 statikusan mutatja).
Kifejezés: + - * / // % ** (Python-szabály: / mindig float; // és % a lefelé kerekítő egészosztás: -7 // 2 = -4,
     -7 % 3 = 2; int ** negatív → float), összehasonlítás (== != < <= > >=, láncolva is: 0 <= x <= 100), and or not
     (rövidzár), in (list, str), indexelés a[i] (negatív is), szelet a[i:j], hívás, metódushívás.
     str + str összefűz; str * int ismétel; str + int → TypeError; int + float → float.
Utasítás: értékadás (=, +=, -=, *=), a[i] = …, if/elif/else, while, for x in range(…)/list/str, break, continue,
     def/return (pozícionális paraméterek), pass, kifejezés-utasítás.
Beépített: print(…, sep, end), input() (a futás bemenetsorából; elfogyott → hiba), int, float, str, bool, len, range,
     abs, round (a Python szabálya: a fél a páros felé, float a TÁROLT érték szerint: round(2.675, 2) = 2.67), min, max,
     sum (csak int listára; float → 'nem támogatott', mert a Python 3.12+ kompenzált összeadást használ), type
     (kiírva: <class 'int'>), ord, chr; list.append, pop, insert, copy, index; str.upper, lower, strip.
Kiírás: a Python alakja – float repr a legrövidebb visszaalakítható jegysor (JS toString jegyei), Python-formában:
     egész értékű floatnál '.0' (5.0), kitevős alak, ha a kitevő < −4 vagy ≥ 16 ('1e-05', '1e+16'); bool: True/False;
     list repr: [1, 'a', 2.5] (szöveg aposztróffal); print a str()-t írja (szöveg idézőjel nélkül).
Hibák: TypeError, ValueError, ZeroDivisionError, NameError, IndexError, 'végtelen?' (lépéskorlát), 'nem támogatott',
     szintaxishiba (sor, oszlop). Mindegyik: {type, line, key: '<type> hiba'} – a magyar magyarázat .md-kulcs
     ('TypeError hiba: Szöveghez nem adható szám.'), a hibanév kódban rögzített jel.

── Futás (nyomvonal) ──
const R = DigCode.run(prog, {input: ['15'], maxSteps: 5000, call: {fn: 'jegy', args: [92]}})
R.steps[i] = {line (1-től, a prog.lines indexe + 1), ev: 'sor' | 'hívás' | 'vissza' | 'hiba' | 'vége',
     frames: [{fn: '<fő>' | név, vars: {név: objId}}], heap: {objId: {t: 'int'|'float'|'str'|'bool'|'None'|'list', v}},
     out: [sor…] (az addigi kimenet), changed: [név…], sub: ['x + 1', '5 + 1', '6'] (a sor kifejezésének átírásos
     kiértékelése; hívást tartalmazó kifejezésnél csak a végeredmény), ret}
R.n · R.at(i) → R.steps[clamp(i)] · R.err · R.out · R.limit (true: a lépéskorlát elfogyott) · R.result (call esetén)
R.find(pred) → az első i · R.lineAt(i) · DigCode.call(prog, név, args, o) → {result, R} (teszttáblához)
Determinisztikus: ugyanaz a prog és bemenet ugyanazt a nyomvonalat adja; a lecke a lépésidőből számolja i-t.

── Nézet ──
DigCode.view(L, prog, {x, y, w, lh = 40, fs = 26, cur (aktuális sor), prev (előző, halvány), hi: {sor: szín},
     dim: [sor…], mark: {sor: 'jó' | 'hiba'}, from, to (látható sortartomány), num = true (sorszám), guides = true
     (behúzásvonal), a}) → {rect, line(i) → {x, y, w, h}, tok(i, j) → doboz (a j. tokené – kiemeléshez)}
     Monós betű (JetBrains Mono, ligatúra nélkül), világos papír, semleges szintaxisszínek (kulcsszó, beépített,
     szöveg, szám – a 19. fejezet palettájából); se logó, se fejlesztői környezet utánzása.
DigCode.vars(L, st, {x, y, w, frame: -1 (felső keret), show: 'mindkettő' | 'érték' | 'típus', flash: t, order, a})
     → változótábla: név | típus-címke ('egész', 'valós', 'szöveg', 'logikai', 'lista', 'semmi' – .md-kulcsok
     'típus <t>') | érték (repr). A changed nevek t ideig villannak.
DigCode.sub(L, st, {x, y, u (0..1 – a szalag haladása), a}) → kiértékelési szalag az aktuális sor fölött
DigCode.out(L, st, {x, y, w, h, a, last: n}) → kimenet-doboz (felirat: 'kód kimenet' .md-kulcs)
DigCode.mem(L, st, {x, y, w, h, a, u (0..1 – az átmenet az előző lépésből), frames: true}) → memóriadiagram:
     bal oszlop: nevek keretenként; jobb: objektumok (lista: rekeszsor indexszel, a rekesz eleme ha int/float/str/
     bool kártya a rekeszben, ha lista: nyíl); nyíl minden névtől az objektumáig; új objektum kipattan, a régi nyíl
     elhalványul. Elrendezés: determinisztikus (objId sorrend), átfedés nélkül legfeljebb 8 objektumig.
DigCode.err(L, e, {x, y, w, a}) → hibadoboz: a hibanév és a .md-magyarázat, a hibás sor kiemelve (view mark)
DigCode.tokens(s) → [{t: 'kulcsszó'|'név'|'beépített'|'szám'|'szöveg'|'op'|'tér', s}] · DigCode.repr(v) · DigCode.str(v)
DigCode.static(prog) → prog, amelyet a view kirajzol, de a run nem futtat (a 05 osztálykódja) – a sorkiemelést a
     lecke adja.
```

Gazda-feladatok: önpróba a 02–05 mintaprogramjain **valódi Pythonnal összevetve** (a jelentésben táblázat: program,
modul kimenete, Python kimenete); a `float` repr legalább 20 értéken (köztük `0.1 + 0.2`, `1e16`, `1e-05`, `2.0 ** 53
+ 1`, `1/3`) egyezzen a Pythonéval; a lépéskorlát `while True: pass`-ra 0,5 mp alatt jelez. Bővítést (v1.1) a 02–05
nem végezhet: ami hiányzik, azt a lecke saját kódja pótolja, és a jelentés „DigCode-igény” sorban jelzi.

#### `DigSheet` v1.2 – keresés, feltételes statisztika, dátum (bővítés · gazda: `16-keresofuggveny`; felhasználó: 08, 15, 17)

```text
Változásnapló: v1.2 (<dátum>, digitalis-kultura-9-10/16-keresofuggveny). A v1.1 hívásai ugyanazt a képet adják.
Új függvények (a katalógusban, magyar névvel, pontosvesszővel):
  FKERES(keresett; tábla; oszlop; [tartományban]) – tartományban IGAZ (alap) / HAMIS. HAMIS: pontos egyezés az
     első oszlopban (szövegnél kis- és nagybetű mindegy); nincs → {err: 'hiányzik'}. IGAZ: MODELL – felezéses
     keresés az első oszlopon: a legnagyobb, amely ≤ keresett, HA az oszlop növekvő; rendezetlen oszlopon a felezés
     determinisztikus, de hibás eredményt adhat (szándékosan, a 16 tévhitéhez). S.trace(ref) → az utolsó kiértékelés
     felezési lépései [{row, cmp}] (az animációhoz).
  HAHIBA(érték; ha hiba) · SZUMHA(tartomány; feltétel; [összegtartomány]) · ÁTLAGHA(tartomány; feltétel;
     [átlagtartomány]) – a feltétel a DARABTELI-é; ÁTLAGHA találat nélkül → 'zéróosztó'.
  DÁTUM(év; hó; nap) → sorszám (MODELL dátumrendszer: 1900. 03. 01. után a terjedt táblázatkezelők 1900-as
     rendszerével egyező sorszám – a gazda Pythonnal ellenőrzi: date − date(1899, 12, 30); 1900. 03. 01. előtti
     dátum → 'szám' hiba, hogy a 1900-as szökőév-kérdés elő se jöjjön).
Új hibakód: 'hiányzik' (a megjelenítése a '<kód> hiba' .md-kulcsból, pl. 'hiányzik hiba: #HIÁNYZIK').
Formátum: fmt {date: true} → '2026. 12. 16.' (magyar sorrend, a lecke .md-jéből felülírható minta nélkül),
     {cur: 'Ft'} → '12 000 Ft' (ezres szóköz 1000-től, ha cur), {d} változatlan; S.text(ref, {show: 'nyers'}) → a tárolt
     érték teljes jegyekkel (a 15 röntgenjéhez); DigSheet.fmt ugyanígy.
Nézet: view {hdr: false} → betűs oszlopfej és sorszám nélkül (adattábla-nézet: a lecke az 1. sort fejlécként
     formázza: {head: 1} → félkövér, alsó vonal); {types: {A: 'szöveg', …}} → típuscímke a fejléc alatt (.md-kulcs
     'típus <t>').
Változatlan: a SZUM és társai a szűréssel rejtett sort is számolják (v1.1 doksi) – a 17 összesítője a látható
     sorokat a lecke kódjával számolja, vagy kimondja.
```

Gazda-feladatok: önpróba a 08 (adatforrás + szűrés), a 15 (dátum, pénznem, `show: 'nyers'`) és a 17 (`hdr: false`,
`types`, két kulcsos rendezés) hívásaira; egy dk 7–8-leckét (11 vagy 13) ideiglenes másolaton a v1.2-vel lefuttat, és
a QA-képeket összeveti (azonos kép – a jelentésben).

### 4.3 A lecke saját kódja (nem modul)

- **01–04:** a mintaprogramok `.md`-feliratai; a teszttábla (03), a folyosó-ábra (03), az ülésrend-rács (04).
- **05:** a Nagel–Schreckenberg-lépés, a körpálya és az idő–hely ábra; a gyorsítótárazott újrafuttatás.
- **06:** SHA-256 (kb. 60 sor, a FIPS 180-4 szerinti algoritmus; a gyártó legalább három szövegen Python `hashlib`-bel
  veti össze), a pecsét-animáció.
- **07:** a homokozó-dobozok, a kapuőr, az engedélyállapot.
- **08:** az egyesítés (sablon + rekord → példány) és a feltételes szöveg.
- **09:** az oldalképek és a beszúrás-animáció (a tördelés a DigDoc-é).
- **10:** a vektorizálás (küszöb, kontúrkövetés, egyszerűsítés), a méretszámolás.
- **11:** a gömb (UV-háló konvex poliéderként), a festő-animáció lapsorrendje, a kihúzás.
- **12:** a szerkezetfa, a képernyőolvasó-sorrend, a kontrasztarány (WCAG relatív fénysűrűség), a színtévesztés-
  szimuláció.
- **13:** a mini-CSS (elem, osztály, azonosító szelektor; öröklés; ütközés), a dobozmodell.
- **14:** a kérés–válasz „utca”, a DNS-lépések, a sablon + rekord → HTML.
- **15:** a röntgen-réteg (ha a v1.2 `show: 'nyers'` nem elég).
- **16:** a 300 pontszám generálása maggal, a golyó-animáció (a felezés lépéseit a `S.trace` adja).
- **17:** a lekérdezés-építő, a lámpaoszlopok, a szerepkör-nézetek.

Ha egy saját kódot egy későbbi sorozat is kér (pl. a mini-CSS vagy a SHA-256), modullá emelése a felhasználó döntése.

### 4.4 Gyártási sorrend – párokban (legfeljebb 2 párhuzamos lecke)

| Kör | Lecke A | Lecke B | Feltétel |
|---|---|---|---|
| 1 | **01** (DigCode gazda) | **16** (DigSheet v1.2 gazda) | – |
| 2 | 02 (DigCode) | 15 (DigSheet v1.2) | 01 és 16 **commitolva** |
| 3 | 03 (DigCode) | 08 (DigSheet v1.2, DigDoc) | 01, 16 commitolva |
| 4 | 04 (DigCode) | 17 (DigSheet v1.2) | 01, 16 commitolva |
| 5 | 05 (DigCode, BioPlot) | **07** (lektor; hangnem-minta) | 01 commitolva |
| 6 | 06 | 12 (lektor) | 07 commitolva (hangnem) |
| 7 | 13 | 14 | – (a 14 a 13 elvére egy mondatban hivatkozik, nem a kódjára) |
| 8 | 09 | 10 | – |
| 9 | 11 egyedül | – | – |

Indok:

- a két gazda (01, 16) együtt indul: egymás moduljától nem függnek;
- a 2–5. kör minden párja egy DigCode- és egy DigSheet-/más leckéből áll: egyik sem vár a párja moduljára;
- a 07 (kötelező lektor, online biztonság) az 5. körben a hangnem-mintát adja a 06-nak és a 12-nek;
- a 13 és a 14 nem használ közös még nem kész modult; a 14 a 13-at csak tartalmilag idézi;
- a 11 utolsó: a `Mat3D` kész, a lecke önálló – ha egy kör kiesik, ez csúszhat.

Becsült költség (dk 7–8 METRIKAK: ~34 perc, ~155–244 ezer token; magyar 9–10 METRIKAK: ~39 perc, ~198–268 ezer token
leckénként): 17 lecke ≈ 10–11 óra al-ügynök-munka, 2-es párhuzamossággal kb. 5,5–6 óra falióra; a két gazda (01, 16)
és a 05, 11 a felső érték (a 01 a DigCode miatt a legnagyobb: 1–1,5 óra).

---

## 5. Szerkesztői elvek – eltérések a Digitális kultúra 7–8. tervhez képest

A dk 5–6 és a dk 7–8 terv elvei és a SZERZODES 19. és 28. fejezete **érvényesek**. Itt csak a különbségek:

1. **Korosztály.** 15–16 évesek: `"maxWords": 55`; szak- és szabványnév (HTML, CSS, DNS, HTTP, SHA-256, WCAG)
   egyszer magyarázva; a kód nyelvének neve („Python”) leckénként egyszer (0. döntés, 3.).
2. **Programozás (01–05).** Szöveges kód, valóban lefuttatva (`DigCode`). Kulcsszó angolul, azonosító ékezet nélküli
   magyar szó; tizedespont a kódban, tizedesvessző a panelen; kódsor legfeljebb 40 karakter, egy képen legfeljebb 12
   sor; `#`-megjegyzés a vásznon nincs (a magyarázat a panelé vagy egy nyíl-felirat). A hibát a diák szándékosan
   előidézi, és a nyomvonalon visszakövet; a hibaüzenet eredeti neve kódban rögzített jel, a magyarázata `.md`-kulcs.
3. **Táblázatkezelő (08, 15, 16, 17).** Mint a 28. fejezetben (semleges rács, magyar függvénynév, pontosvessző); a
   v1.2 új függvényei is így. Egy valódi program furcsaságát (pl. a 1900-as szökőév) a lecke nem tanítja.
4. **Online biztonság (06, 07, 08, 14).**
   - Hangnem: tájékoztat, nem ijesztget; nincs „hacker”-alak, figyelő szem, sötét kapucnis figura; nincs
     áldozathibáztatás.
   - Bizonytalanság: amit a lecke a kártevőkről, a csalásról, a hivatalos áruházakról mond, az **általános elv**;
     számot csak friss, megnevezett forrással ír, és „(<év>, frissítendő)” jelöléssel.
   - Segítségkérés: „Szólj egy felnőttnek, akiben megbízol.” a 06-ban és a 07-ben. A **Kék Vonal 116-111** csak akkor,
     ha a lecke bántalmazásról vagy zsarolásról szól (a terv szerint egyik sem) – ha mégis: 0–24, ingyenes, névtelen;
     chat naponta 13–21 *(részben: a Better Internet for Kids magyar profilja és másodlagos források, 2026-12-16;
     gyártáskor a kek-vonal.hu-n ellenőrizd, és dátummal írd)*.
   - Kitalált világ: `.example` webcím, `192.0.2.x` / `198.51.100.x` / `203.0.113.x` IP-cím, `…@pelda.example`
     e-mail (19. fejezet); kitalált alkalmazás-, hivatal- és iskolanév.
5. **Jog (06, 14).** Jogi tanács nincs. Az elektronikus aláírás joghatása, az eIDAS-rendelet, a hazai e-ügyintézési
   szabályok, a közszféra akadálymentességi kötelezettsége (12) **csak** a tanári megjegyzésben, a hatályos szöveggel
   gyártáskor ellenőrizve (njt.hu, eur-lex.europa.eu).
6. **Akadálymentesség (12).** Szóhasználat a lektorral egyeztetve; a fogyatékosság nem „probléma”, hanem az eszköz
   tervezése rossz vagy jó. A képernyőolvasó-szalag **szöveg** (nincs hang).
7. **Szerzői jog a leckékben.** Minden kép saját canvas-rajz; „fénykép” = saját rajzolt jelenet; minta-weblap,
   minta-dokumentum, minta-CSS saját szöveg; betűtípus csak a `shared/fonts/` készletéből (a weblap-mintán is: a
   „háromféle kinézet” a meglévő három betűcsaládból). Valódi weblap, dokumentum, program képernyőképe nincs.
8. **Számok.** 1 kB = 1000 bájt (19. fejezet). Program- és modellkimenet a kódból; becslés „kb.”, modell „(modell)”,
   elavuló adat „(2026, frissítendő)”.
9. **A brief nem forrás.** Minden tényt, nevet, évszámot, szabványszámot a leckeügynök maga ellenőriz; amit nem tud
   igazolni, kihagyja vagy „ellenőrizendő” megjegyzéssel a tanári blokkba írja. A tervben talált hibát a jelentésében
   külön sorban jelzi.

---

## 6. Build-igények

A `tools/build_lesson.py`-t ez a terv **nem módosítja**. Próba egy ideiglenes leckén (`--check` és build,
2026-12-16):

- **átment:** felirat `print(x == 3)`, `a != b`, `x ** 2`, `nev_1`, `<h1>`, CSS `h1 \{ color: navy; \}` (a `\{ \}`
  escape-pel), `'9.b'`, `=FKERES(A2;$E$2:$F$9;2;HAMIS)`; panelen a `` `"lista_2 = [1, 2]"` `` álló, szó szerinti
  `mx`-ként (`_`, `#`, `0.1`, `<=` nem alakul át, tizedespont-figyelmeztetés sincs);
- **gond:** (a) a felirat elejéről a **szóközök lekopnak** – a Python-behúzás nem tárolható; (b) a `{nev}` escape nélkül
  HIBA (adatkulcsnak veszi); (c) a feliratban a `0.1` tizedespontra **figyelmeztet**; (d) a panelen a `` `for` `` és az
  `` `a_b` `` képletként dőlt, alsó indexes; a `` `"…"` `` talpas (Fraunces) betűs, nem monós; (e) a vásznon a `#` a QA
  HELYŐRZŐ-figyelmeztetését válthatja ki.

| # | Kérés | Miért | Kerülőút, amíg nincs |
|---|---|---|---|
| **B1** | `### Kód` blokk vagy `"code": true` feliratmód: a felirat értéke **szó szerint** (vezető szóközök, `{}`, `#`, tizedespont), soronként; a spec `"code": {"p1": 12}` adja a prefixet és a sorok számát; validálás: tabulátor nincs, behúzás 4 többszöröse, hossz ≤ 40 | 01–05: minden programfelirat; a tanár szóközzel javíthat | a sor eleji `»` jel (1 » = 1 szint), a `DigCode.src` értelmezi; `{}` → `\{ \}` |
| **B2** | Monós kód-span a panelen: `` `'…'` `` (aposztróf) vagy `<code>`-szerű jelölés → JetBrains Mono, szó szerinti, ligatúra nélkül | 01–05, 13, 16: kódrészlet a panelszövegben | `` `"…"` `` + a lecke `<style>`-jában `.lp-text .mx { font-family: 'JetBrains Mono', monospace }` |
| **B3** | A kódfeliratban (B1) a tizedespont-figyelmeztetés kikapcsolva | 02 (`0.1`), 01, 05 | a figyelmeztetés elfogadott; a lecke jelentése felsorolja, a „Kész, ha” nem számolja hibának |
| **B4** | QA: a kódnézet (`DigCode.view` dobozai, a `L.qaBox`-szal jelölve) `#`-jele ne legyen HELYŐRZŐ | 01–05 (ha mégis van `#`) | a vásznon nincs `#`-megjegyzés (5. fejezet 2.) |
| **B5** | `cellakeplet` adattípus (a dk 7–8 B2-je, nyitott) – most az `FKERES`, `HAHIBA`, `SZUMHA`, `ÁTLAGHA`, `DÁTUM` névvel bővítve | 15, 16: a tanár a képletet a `.md`-ben javítja, a build szól | felirat + `DigSheet.validate` + `L.checks()` |

Nem blokkoló, minden kérés kerülőúttal gyártható. A **B1** a legértékesebb (öt lecke, és minden későbbi
programozási lecke). Ismert, a leckékben megkerülendő hiányok (dk 7–8 és magyar 9–10 METRIKAK – add tovább):

- **TtTipp:** lépésenként egy tipp; három gombnál hosszabb válasz → `tipControls` compact.
- **QA:** az állapotok sorrendfüggők, ha nincs `enter`-reset – minden `__qaStates` elem állítsa be a teljes állapotot;
  egy `draw()`-kivétel után minden további állapot hatástalan (a JS-hibát előbb javítsd); az egymásba ágyazott
  `qaBox` hamis átfedést ad – a kódnézet sorai **ne** legyenek egyenként `qaBox`-ok a nézet doboza mellett.
- **Build:** ugyanaz a feliratkulcs két lépésben hibát dob; a `> megjegyzés` beleszámít az 55 szóba; „kb. kb.” hiba.
- **DigSheet:** a SZUM a szűréssel rejtett sort is számolja (v1.1 doksi) – a 17 ezt kimondja vagy kerüli.

---

## 7. Lefedettség

### 7.1 Témakörönként

| # | Témakör | Óra | Lecke | Fontos, **nem lefedett** tanulási eredmény / fejlesztési feladat – miért |
|---|---|---|---|---|
| 1 | Algoritmizálás, formális programozási nyelv használata | 25 | 01, 02, 03, 04, 05 | „példákban, feladatok megoldásában használja egy formális programozási nyelv fejlesztői környezetének alapszolgáltatásait” – tanórai gyakorlat a valódi környezetben; „A problémamegoldó tevékenység tervezési és szervezési kérdései”, „Adott feladathoz készült különböző megoldások közös megbeszélése” – csoportmunka; típusalgoritmusok önállóan a dk 7–8/02-ben, itt alkalmazva (05). |
| 2 | Információs társadalom, e-Világ | 3 | 06 (+14) | e-kereskedelem, IT-gazdaság, környezet, kultúra – csak említés (06: e-ügyintézés; 14: publikálás); „Az információhitelesség ellenőrzésének egyszerű módjai” – a dk 5–6/16-ban (álhír) és a 14-ben (lakat ≠ hiteles); lánclevél, álhír – dk 5–6/16. |
| 3 | Mobiltechnológiai ismeretek | 4 | 07 | „Mobileszközökre tervezett oktató- és oktatást segítő programok használata”, együttműködés mobileszközzel – gyakorlat. |
| 4 | Szövegszerkesztés | 11 | 08, 09 | „Önéletrajz, kérvény, hivatalos levél, formanyomtatvány készítése” – gyakorlat (a sablon fogalma a 08-ban); hasáb csak egy lépésben (09). |
| 5 | Számítógépes grafika | 14 | 10, 11 | rajzolóeszközök kezelése, igazítás, elosztás, csoportosítás, klónozás (dk 7–8/10 részben), „Vektorgrafikus ábrakészítés algoritmikus tervezése” – tartalék 7.3/4; képkorrekció – tartalék (dk 7–8 terv 7.3/3). |
| 6 | Multimédiás dokumentumok készítése | 4 | (+10) | kép, hang, videó rögzítése és vágása, multimédiás bemutató – gyakorlat; a hangfájl mintavétele a dk 5–6/14-ben, a veszteséges tömörítés a dk 7–8/17-ben. |
| 7 | Online kommunikáció | 4 | 12 | kommunikációs alkalmazások használata, „viselkedési kultúra”, digitális identitás összetettebb kérdései – beszélgetős óra; **„ismeri és alkalmazza az információkeresési stratégiákat és technikákat…”** – a dk 5–6/16-ban (kereső, álhír), itt nem – tartalék 7.3/3. |
| 8 | Publikálás a világhálón | 14 | 13, 14 (+12) | tartalomkezelő rendszer tényleges használata, weblapkészítés weblapszerkesztővel, publikálás – gyakorlat; HTML-táblázat, felsorolás, kép elhelyezése – a dk 7–8/08 és a 13 egy-egy mondata. |
| 9 | Táblázatkezelés | 12 | 15, 16 | adatbevitel, másolás, munkalapok, munkafüzet – gyakorlat; szimuláció táblázatban – dk 7–8/13; „Egy feladat megoldásának kipróbálása többféle táblázatkezelő programban” – gyakorlat. |
| 10 | Adatbázis-kezelés | 5 | 17 | „Közérdekű adatbázisok elérése, adatok lekérdezése” valódi adatbázisban – gyakorlat (a menetrend, könyvtári katalógus példái); táblakapcsolat, összesítő lekérdezés részletesen – **11. évfolyam**. |
| 11 | A digitális eszközök használata | 6 | (+07, +14, +02) | **„ismeri a digitális eszközök és a számítógépek fő egységeit, ezek fejlődésének főbb állomásait”** – a dk 5–6/17-ben; működési elv (processzor) – tartalék 7.3/2; „Felhőszolgáltatások …, szinkronizálás” – tartalék 7.3/1; ergonómia, segédprogramok, tömörítés kezelése, mappaműveletek – gyakorlat. |

Az óraszámok összege 102, egyezik a forrással (25 + 3 + 4 + 11 + 14 + 4 + 4 + 14 + 12 + 5 + 6).

### 7.2 Kinyerési és forrásbeli hibák (`kerettanterv/digitalis-kultura/9-10.md`, javítás nélkül)

1. A témakörök áttekintő táblázata kétszer szerepel (a konverzióé és a forrásé) – tartalmilag egyezik.
2. A 4. témakör (Szövegszerkesztés) tanulási eredményei között áll: „az adatbázisban interaktív módon keres, rendez és
   szűr” – ez a 10. témakör tanulási eredménye is; a szövegszerkesztéshez legfeljebb a körlevél adatforrása köti
   (08). Forrásbeli átvétel, idézetben így marad.
3. Ugyanott „adatokat táblázatba rendez” – a 9. témakörben is (forrásbeli átfedés).
4. A „tapasztalatokkal rendelkezik hétköznapi jelenségek számítógépes szimulációjáról” az 1. és a 9. témakörben is
   tanulási eredmény (a 05 a programozott, a dk 7–8/13 a táblázatos változat).
5. A „céljainak megfelelően használja a mobileszközök és a számítógépek operációs rendszereit” a 3. és a 11.
   témakörben is (forrásbeli átfedés).
6. A „a gyakorlatban alkalmazza az adatok védelmét biztosító lehetőségeket” a 2. és a 7. témakörben is.
7. A 6. témakör Fogalmak sorában a nem törő kötőjel (`video‑`) a forrásé.
8. A forrást nem töltöttük le újra: a 0. fázis (2026-11-12) óta nem ellenőriztük, változott-e a kerettanterv.

### 7.3 Tartalék-jelöltek (fontossági sorrendben)

1. `szinkron-mentes` – „Ha minden a felhőben van, miért vesztette el mindenki a dolgozatát?” – szinkronizálás ≠
   mentés, verziók, zsarolóvírus, 3 helyen tárolt másolat (11.; DigUI). A 11. témakör hiányzó fele; lektor: online
   biztonság.
2. `processzor` – „Hány lépésből áll egy `x = x + 1`?” – lehívás–dekódolás–végrehajtás egy mini gépen, regiszter,
   memória (11.; DigBit, DigCode `static`).
3. `keresesi-strategia` – „Miért talál a barátod jobb forrást ugyanarra a kérdésre?” – kulcsszó, kifejezés, kizárás,
   szűrés, a találat hitelessége (7.; DigUI `search`, csak `.example`).
4. `vektor-algoritmus` – „Hány sor kód egy hópehely?” – ábra programból (ciklus, forgatás, tükrözés, klónozás),
   „Vektorgrafikus ábrakészítés algoritmikus tervezése” (5.; DigCode + DigPixel `vector`).
5. `tomorito-zip` – „Miért nem lesz kisebb a tömörített fénykép?” – állománytömörítés használata, a dk 7–8/17-re
   építve (11.).

### 7.4 Meglévő anyagok (saját ismeret, nincs ellenőrizve)

- **NKP** *Digitális kultúra 9.* és *10.* digitális tankönyve – programozás és táblázatkezelés feladattípusai.
- **Python Tutor**-jellegű vizualizálók (kódléptetés, memóriadiagram) – az ötlet ismert; nálunk offline, magyarul,
  a lecke kérdéséhez szabva, külső szolgáltatás nélkül.
- **Bebras**, **CS Unplugged** – logikai műveletek, keresés, hálózat.
- **W3C WAI** oktatóanyagai (akadálymentesség), **MDN** (HTML, CSS, HTTP) – a 12–14 tanári megjegyzéseihez forrásként.
- **PhET** – nincs informatikai szimuláció; forgalmi modellek (NetLogo-minták) – a 05-höz ötletként.

Nálunk a többlet: a program, a táblázat, a kérés és a felolvasás belső állapota láthatóvá válik, a számok a modellből
jönnek, és minden márkajel nélkül, egy közös kódléptetővel és táblázatmodellel.

---

## 8. Javasolt szerződés-kiegészítés

A kész szöveg a `leckek/SZERZODES.md` **30. fejezete** („Digitális kultúra-kiegészítés (9–10. évfolyam)”), a 29. után
hozzáfűzve (2026-12-16).
