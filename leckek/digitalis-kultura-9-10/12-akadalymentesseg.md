# Hogyan olvas weblapot, aki nem látja a képernyőt? – képernyőolvasó, helyettesítő szöveg, címsor, kontraszt
tantárgy: Digitális kultúra · évfolyam: 9–10. · témakör: 7. Online kommunikáció

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/digitalis-kultura-9-10/12-akadalymentesseg.md

  Az 1., a 4. és a 6. lépésben a panel első bekezdése a kérdés; a többi elmosódva látszik, és csak a
  tipp után válik olvashatóvá.
  Az Iskolaújság, a cikkek, Bence, a fájlnevek és az iskola.example webcím KITALÁLT. A böngésző semleges
  rajz; valódi böngésző, képernyőolvasó, operációs rendszer neve, logója, képernyője nem szerepel.
  A képernyőolvasó felolvasott szövegét a lecke a kitalált lap szerkezetéből (címsor, kép és leírása,
  hivatkozás szövege, gomb címkéje) állítja elő; hang nincs, a beszédet szöveg szemlélteti.
  Szóhasználat: látássérült (gyűjtőfogalom: vak, aliglátó, gyengénlátó), vak, gyengénlátó,
  fogyatékossággal élő; a gépre nem mondunk emberi igét: a képernyőolvasó felolvas, átugrik, kihagy.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: kipróbálom
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp! Nézzük meg!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- kitalált bélyeg: kitalált lap
- hang bélyeg: hang helyett szöveg
- webcím: iskola.example
- felolvassa felirat: a képernyőolvasó felolvassa:
- szem felirat: amit a szem lát
- fül felirat: amit a képernyőolvasó felolvas
- átugorja felirat: (átugorja)
- lap címe: Iskolaújság
- cikk 1 cím: Kirándulás a hegyekbe
- cikk 1 szöveg: Szombaton a 9.b a Mátrában túrázott.
- cikk 2 cím: Új étlap a menzán
- cikk 2 szöveg: Jövő héttől két főétel közül választhatsz.
- cikk 3 cím: Szakkörök
- rossz link: Kattints ide
- jó link 1: A kirándulás képei
- jó link 2: A heti étlap
- jó link 3: Jelentkezés a szakkörre
- keresés címke: Keresés
- fájlnév: IMG_4031.jpg
- díszítő fájlnév: hullam_disz.png
- rossz alt: fotó1
- jó alt: A 9.b a csúcson, mögöttük a völgy
- szerep címsor: címsor, #. szint
- szerep kép: kép
- szerep hivatkozás: hivatkozás
- szerep gomb: gomb
- előző gomb: Előző elem
- következő gomb: Következő elem
- javított gomb: Javított lap ↔ eredeti lap

## 1. Mit olvas fel egy kép helyén?
A **képernyőolvasó** program felolvassa a weblapot annak, aki nem látja a képernyőt. Ez a kép leírás nélkül került a lapra. ==Mit olvas fel? Tippelj!==

Nem a képet elemzi: ==a lap kódját olvassa fel==. Leírás híján a fájlnevet vagy csak annyit mond: „kép” – ez programfüggő.

### Feliratok
- tipp kérdés: Leírás nélküli kép: mit olvas fel a program?
- leírja tipp: leírja, mi van a képen
- fájlnév tipp: a fájlnevet vagy csak: „kép”
- semmit tipp: semmit, átugorja
- kód felirat: a lap kódja ennél a képnél:
- nincs leírás felirat: nincs benne leírás
- szem látja: egy fénykép a csúcsról
- fül hallja: egy fájlnév

## 2. Egy lap – két olvasat
A képernyőolvasó a lap **HTML-kódját** – a lap szerkezetét leíró jelölőnyelvet – ==elemről elemre, sorban== olvassa fel, vagy egy **Braille-kijelzőre** írja ki tapintható pontírással. Léptesd végig a lapot! A szem egy pillantással átfutja, de aki hallgatja, annak három „Kattints ide” egyforma, a kép pedig csak egy fájlnév.

### Feliratok
- jelenet 2 cím: Egy lap – két olvasat
- szerkezet fejléc: a lap szerkezete, sorban
- újra gomb: Újra az elejéről

## 3. Helyettesítő szöveg
A **helyettesítő szöveg** (alt-szöveg) a kép rövid leírása a kódban. A „fotó1” semmit nem mond; a jó leírás azt mondja el, amiért a kép ott van. ==A díszítő kép üres leírást kap==, így a képernyőolvasó átugorja. Váltogasd a leírásokat!

### Feliratok
- jelenet 3 cím: A kép szavakban: a helyettesítő szöveg
- alt fejléc: a kód → amit felolvas
- nincs alt gomb: Nincs leírás
- rossz alt gomb: Rossz leírás
- jó alt gomb: Jó leírás
- díszítő gomb: Díszítő kép
- díszítő felirat: díszítő kép, üres leírás

## 4. Tévhit: a nagy betű még nem cím
A képernyőolvasót használók gyakran ==címsorról címsorra ugrálnak==. Négy nagy, félkövér cím látszik. Hányat talál a program? Tippelj!

*Tévhit:* „Ami nagy és félkövér, az cím.” A **címsor** jelölés a kódban (`"<h2>"`), nem betűméret. Az álcímeket a program kihagyja. Javítsd, és ugorj újra!

### Feliratok
- tipp 4 kérdés: Hány címsort talál a program ezen a lapon?
- négy tipp: négyet
- három tipp: hármat
- egy tipp: egyet
- címsorlista fejléc: a program címsorlistája
- álcím fejléc: kimarad – csak félkövér bekezdés
- nincs több felirat: nincs több címsor
- címsor gomb: Következő címsor
- felmérés felirat: hosszú lapon először a címsorok közt ugrál
- felmérés forrás: (nemzetközi felmérés, 2024)

### Adatok
- címsorral keresők aránya: 71,6 %
<!-- forrás: WebAIM, Screen Reader User Survey #10 (2023. december – 2024. január, 1539 válasz): „Navigate through the headings on the page” 71,6 %, https://webaim.org/projects/screenreadersurvey10/, lekérdezve: 2026-12-16 -->

## 5. Hivatkozás és gomb: mondja meg, hová visz
A képernyőolvasó a **hivatkozásokat** listába is gyűjti, és a felhasználó abból választ. Három „Kattints ide” egymás alatt? ==A hivatkozás szövege magában is mondja meg, hová visz.== A csak ikonos gombnak is kell **címke**, különben csak annyi szól: „gomb”. Kapcsolj a javított lapra!

### Feliratok
- jelenet 5 cím: Hivatkozás és gomb: hová visz?
- linklista fejléc: hivatkozások és gombok listája
- hová kérdés: Melyik hová visz?
- érthető felirat: magában is érthető
- link gomb: Következő hivatkozás

## 6. Tévhit: a halványszürke elegáns
*Tévhit:* „A halványszürke szöveg elegáns, mindenki elolvassa.” Melyik szürke elég sötét? Tippelj!

A **kontrasztarány** a két szín relatív fénysűrűségéből (*L*) jön. A **WCAG** webes irányelv szerint ==normál szövegnél legalább {normál szöveg határa} : 1==, nagynál {nagy szöveg határa} : 1. Húzd a csúszkát!

### Feliratok
- tipp 6 kérdés: Melyik szürke szöveg éri el a határt?
- világos tipp: a világos
- közepes tipp: a közepes
- sötét tipp: a sötét
- minta szöveg: Szombaton kirándulunk!
- világos név: világos
- közepes név: közepes
- sötét név: sötét
- skála fejléc: kontrasztarány
- normál határ felirat: normál szöveg
- nagy határ felirat: nagy szöveg
- megfelel felirat: megfelel
- kevés felirat: kevés
- háttér L felirat: a háttér fénysűrűsége
- szöveg L felirat: a szöveg fénysűrűsége
- normál minta: normál szöveg: így olvasod a cikket
- nagy minta: nagy szöveg
- nagy méret felirat: nagy: legalább # px, félkövéren # px
- csúszka felirat: a szöveg szürkesége
- halvány megjegyzés: gyengénlátónak, vetítőn, tűző napon még halványabb

### Adatok
- normál szöveg határa: 4,5
<!-- forrás: WCAG 2.2, 1.4.3 Contrast (Minimum), AA szint, W3C Recommendation 2024-12-12, https://www.w3.org/TR/WCAG22/, lekérdezve: 2026-12-16 -->
- nagy szöveg határa: 3
<!-- forrás: WCAG 2.2, 1.4.3, „Large-scale text … at least 3:1”, https://www.w3.org/TR/WCAG22/, lekérdezve: 2026-12-16 -->
- nagy szöveg mérete: 24 px
<!-- forrás: Understanding SC 1.4.3 (W3C WAI): 18 pt ≈ 24 px, https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html, lekérdezve: 2026-12-16 -->
- nagy félkövér mérete: 18,5 px
<!-- forrás: Understanding SC 1.4.3 (W3C WAI): 14 pt félkövér ≈ 18,5 px, ugyanott, lekérdezve: 2026-12-16 -->
- világosszürke: 153
<!-- forrás: a lecke saját példája (kitalált), RGB-csatornaérték 0–255 -->
- középszürke: 128
<!-- forrás: a lecke saját példája (kitalált) -->
- sötétszürke: 107
<!-- forrás: a lecke saját példája (kitalált) -->

## 7. Ne csak a szín mondja meg
Az űrlapon a hibás mezőt csak a piros keret jelzi. Aki **színtévesztő**, gyakran nem különbözteti meg jól a pirosat és a zöldet – és a két keret fénysűrűsége szinte azonos. ==A szín mellé jel és szöveg is kell.== Kapcsold be a szimulált nézetet, aztán javítsd az űrlapot!

### Feliratok
- jelenet 7 cím: Ne csak a szín mondja meg
- űrlap cím: Jelentkezés a szakkörre
- jelmagyarázat: zöld keret: rendben · piros keret: hibás
- név mező: Név
- név érték: Bence
- osztály mező: Osztály
- szakkör mező: Szakkör
- szakkör érték: robotika
- hiba üzenet: Válaszd ki az osztályodat!
- rendben felirat: rendben
- hibás felirat: hibás
- szimuláció gomb: Színtévesztő nézet (szimuláció)
- javított űrlap gomb: Javított űrlap ↔ eredeti
- egyszerűsítve bélyeg: egyszerűsítve
- keretek fejléc: a két keret színe
- eredeti nézet felirat: eredeti
- szimulált nézet felirat: zöld–piros színtévesztés
- arány felirat: fénysűrűség-arány: #
- árnyalat felirat: csak a színárnyalat más – az elveszhet

## 8. Kisegítő lehetőségek – mindenkinek
Az operációs rendszer **kisegítő lehetőségei** közül hat a képen. Aki nem használ egeret, a Tab billentyűvel lép elemről elemre – próbáld ki! ==Ami a fogyatékossággal élőknek elengedhetetlen, sokszor mindenkinek jól jön.== Ha így tervezünk, a **tolerancia** – a másik ember helyzetének elfogadása – a lap része lesz.

### Feliratok
- jelenet 8 cím: Kisegítő lehetőségek – mindenkinek
- nagyítás név: nagyítás
- nagyítás kinek: gyengénlátóknak
- nagyítás helyzet: apró betűnél bárkinek
- felolvasás név: felolvasás
- felolvasás kinek: vakoknak, gyengénlátóknak
- felolvasás helyzet: főzés közben
- felirat név: feliratozás
- felirat kinek: siketeknek, nagyothallóknak
- felirat helyzet: zajos buszon
- kontraszt név: nagy kontraszt
- kontraszt kinek: gyengénlátóknak
- kontraszt helyzet: tűző napon
- billentyű név: billentyűzetes vezérlés
- billentyű kinek: mozgáskorlátozottaknak, vakoknak
- billentyű helyzet: ha nincs kéznél egér
- diktálás név: diktálás
- diktálás kinek: mozgáskorlátozottaknak
- diktálás helyzet: ha tele a kezed
- tab fejléc: billentyűzettel: Tab
- fókusz felirat: jól látható fókuszkeret
- jelentkezem gomb felirat: Jelentkezem
- tab gomb: Tab (következő)
- shift tab gomb: Shift+Tab (előző)

## 9. Összefoglalva
A képernyőolvasó a kódot olvassa fel – ==amit a kód nem mond el, az a hallgatónak nincs ott.== Öt szokás: leírás a képnek, valódi címsor, beszédes hivatkozás, elég kontraszt, billentyűvel is kezelhető lap. Így a lap mindenkinek jobb.

> megjegyzés: A weblap szerkezete és tördelése: dk 7–8/08. A stíluslap a 13., a lap útja a 14. leckében.

### Feliratok
- összefoglaló cím: Öt szokás az akadálymentes lapért
- javított felolvasás fejléc: a javított lap felolvasva
- leírás kártya cím: leírás a képnek
- leírás kártya szöveg: rövid, a lényeget mondja; díszítőnél üres
- címsor kártya cím: valódi címsor
- címsor kártya szöveg: jelölés a kódban, nem nagy betű
- hivatkozás kártya cím: beszédes hivatkozás
- hivatkozás kártya szöveg: magában is mondja, hová visz
- kontraszt kártya cím: elég kontraszt
- kontraszt kártya szöveg: normál szövegnél legalább # : 1
- billentyű kártya cím: billentyűvel is
- billentyű kártya szöveg: Tabbal minden elérhető, a fókusz látszik

<!--
  Tanári megjegyzések és források:
  - KITALÁLT: az Iskolaújság (iskola.example – RFC 2606 szerinti példacím), a három cikk, a fájlnevek
    (IMG_4031.jpg, hullam_disz.png), a „fotó1” rossz leírás, Bence és az űrlap. A böngésző és a lap
    semleges rajz; a lecke a képernyőolvasók KÖZÖS működési elvét mutatja, termék nélkül. Az órán
    használt gépen a képernyőolvasót és a többi kisegítő lehetőséget az operációs rendszer beállításai
    között, a „Kisegítő lehetőségek” részben találod (a pontos név rendszerenként eltér).
  - MODELL: a felolvasott szöveget a lecke a kitalált lap szerkezetéből állítja elő: címsor → „<szöveg>,
    címsor, N. szint”; kép → a helyettesítő szöveg, ennek hiányában a fájlnév + „kép”, üres leírásnál
    semmi; hivatkozás → „<szöveg>, hivatkozás”; gomb → „<címke>, gomb”. A valódi programok sorrendje és
    szavai eltérnek (pl. a szerepet a szöveg ELŐTT mondják, a beszédesség állítható). A Tab-bejárás
    (8. lépés) csak a kezelhető elemeken (hivatkozás, gomb) lép; a képernyőolvasó olvasási módja ennél
    több elemet érint.
  - Hiányzó leírás: „If the alt attribute is left out, some screen readers will announce the file name of
    the image instead”; az üres leírású (alt="") képet a segítő technológiák kihagyják (W3C WAI Images
    Tutorial, Decorative Images, frissítve 2019-07-27, https://www.w3.org/WAI/tutorials/images/
    decorative/, megnézve 2026-12-16). „…screen readers might read the image filename … but this is not
    always the case” (WebAIM, Alternative Text, 2021-10-19, https://webaim.org/techniques/alttext/,
    megnézve 2026-12-16) – ezért mondja a panel: „a programtól és a beállítástól függ”. Ugyanitt: a
    leírás ne kezdődjön „kép arról…” szavakkal, a program a „kép” szerepet magától is mondja.
  - Címsor-navigáció és Braille: a WebAIM 10. képernyőolvasó-felmérésében (2023. dec. – 2024. jan., 1539
    érvényes válasz, nemzetközi, önkéntes kitöltők) hosszú lapon a válaszadók 71,6 %-a először a
    címsorok között lép; 38 % használ Braille-kimenetet a képernyőolvasóval
    (https://webaim.org/projects/screenreadersurvey10/, megnézve 2026-12-16). Nem reprezentatív, és
    nem hazai adat.
  - WCAG 2.2 (W3C Recommendation, 2024-12-12, https://www.w3.org/TR/WCAG22/, megnézve 2026-12-16):
    1.1.1 Nem szöveges tartalom (A) – helyettesítő szöveg; 1.3.1 Információ és kapcsolatok (A) – a
    szerkezet (címsor) a kódban is; 1.4.1 Színhasználat (A) – a szín nem lehet az egyetlen jelzés; 1.4.3
    Kontraszt (minimum, AA) – 4,5 : 1, nagy szöveg 3 : 1; 1.4.11 Nem szöveges kontraszt (AA) – 3 : 1;
    2.1.1 Billentyűzet (A); 2.4.4 A hivatkozás célja (A); 2.4.6 Címsorok és címkék (AA); 2.4.7 Látható
    fókusz (AA). A relatív fénysűrűség: L = 0,2126·R + 0,7152·G + 0,0722·B, ahol a csatornát a
    0,04045-ös küszöbbel linearizálják (2021 előtt 0,03928 volt). A kontrasztarány (L1 + 0,05) / (L2 +
    0,05), L1 a világosabb szín. A határt NEM szabad kerekíteni: 4,499 : 1 nem felel meg
    (https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html, megnézve 2026-12-16) – a lecke
    ezért két tizedesre LEFELÉ csonkolva írja ki az arányt. Nagy szöveg: legalább 18 pont (≈ 24 px)
    vagy 14 pont félkövér (≈ 18,5 px). Ellenőrző érték (Pythonnal, a lecke képletével azonos): #767676
    fehéren 4,54 : 1, #777777 fehéren 4,48 : 1.
  - A tipp szürkéi (153, 128, 107 – RGB-csatornaérték) a lap #fffaf1 hátterén (Pythonnal): 2,74 : 1,
    3,80 : 1 és 5,13 : 1 – csak a sötét éri el a 4,5 : 1-et; a közepes nagy szövegnek megfelel. A
    lecke saját színei a kártyán: tinta 14,7, halvány tinta 6,3, kékeszöld 5,6, zöld 5,2, piros 6,3,
    cinóber 4,8 : 1; fehér betű a cinóber, kékeszöld, zöld és piros dobozon 5,0–6,5 : 1. A cinóber a
    papír sötétebb szélén 4,0 : 1 – ezért a lecke cinóber szöveget csak kártyán vagy dobozban használ.
  - Színtévesztés-szimuláció: EGYSZERŰSÍTETT modell, a Machado–Oliveira–Fernandes (2009) mátrix
    (deuteranópia, teljes súlyosság) lineáris sRGB-ben. A zöld (#1d7a45) és a piros (#b3261e) keret így
    #6f6849 és #756916 lesz; a két keret fénysűrűség-aránya eredetiben 1,22 : 1, szimulálva 1,01 : 1
    (Pythonnal ellenőrizve). A valódi színlátás egyénenként eltér; a szimuláció csak szemléltetés.
  - Szóhasználat: „A látássérült egy csoport megnevezése, melybe beletartozik a vak, az aliglátó, a
    gyengénlátó” (Vakok és Gyengénlátók Szabolcs-Szatmár-Bereg Megyei Egyesülete: Látássérültek az
    egészségügyben, 2015, a MVGYOSZ Jövő kilátásai oldalán, https://jovokilatasai.mvgyosz.hu/, megnézve
    2026-12-16). A kiadvány „fogyatékossággal élő” alakot használ; a kerettanterv „fogyatékkal élők”-et
    ír. A siket, nagyothalló, mozgáskorlátozott szó az érintett országos szövetségek nevében is így áll.
    A lecke kerüli a sajnálkozó és a „hős” hangot: a hiba a lap tervezésében van, nem az emberben.
  - Jog (csak tájékoztatás, jogi tanács nincs): a 2018. évi LXXV. törvény a közszférabeli szervezetek
    honlapjainak és mobilalkalmazásainak akadálymentesítéséről (hatályos 2018. november 30-tól; 3. § (1):
    a honlap legyen „akadálymentesen érzékelhető, kezelhető, érthető és informatikai szempontból stabil”;
    az (EU) 2016/2102 irányelvet ülteti át – https://njt.jog.gov.hu/jogszabaly/2018-75-00-00, megnézve
    2026-12-16).
  - Kapcsolódás: a weblap szerkezete, jelölőnyelv és tördelés – dk 7–8/08; RGB-színek – dk 5–6/13;
    additív színkeverés – fiz 7–8/13; stíluslap és kaszkád – 13; a lap útja a szerverig – 14.
  - A lecke maga vászonra rajzol: képernyőolvasóval nem olvasható. Ha az osztályban látássérült diák
    van, a panel szövege (HTML) felolvasható, a vászon tartalmát a tanár szóban írja le.
-->

<!-- Szakmai ellenőrzés: akadálymentességi szakember, lehetőleg látássérült (képernyőolvasót használó)
     felhasználó, dátum: –, ajánlás verziója: – (még nincs lektorálva: a felolvasott szöveg modellje és
     sorrendje; az 1. lépés tippjének helyes válasza (fájlnév / „kép” / semmi – programfüggő); a
     szóhasználat (látássérült, vak, gyengénlátó, fogyatékossággal élő, siket, nagyothalló,
     mozgáskorlátozott; nincs sajnálkozó vagy „hős” hang); a 7. lépés szimulációjának egyszerűsítése; a 8.
     lépés „kinek” és „mikor” párjai; a tanácsok helyessége és teljessége) -->
