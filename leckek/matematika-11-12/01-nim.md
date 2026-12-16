# Hogyan nyerhetsz mindig a gyufajátékban? – NIM, kettes számrendszer, „akkor és csak akkor”
tantárgy: Matematika · évfolyam: 11–12. · témakör: 1. Halmazok, matematikai logika

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/matematika-11-12/01-nim.md

  Az 1. és a 6. lépésben a panel első bekezdése a kérdés; a többi elmosódva látszik, és csak a tipp után
  válik olvashatóvá.
  A feliratokban a # helyére a lecke számot vagy szöveget ír (pl. „# szál” → „5 szál”).
  A kupacok, a kettes számrendszerbeli alakok, a lámpák, a gép lépései és minden kiírt darabszám a lecke
  saját számolásából jönnek. Az Adatok alatti számított értékeket (pl. „nyerő lépés után”) a lecke maga is
  kiszámolja, és piros sávval jelez, ha a .md-ben írt érték nem egyezik vele.
  A szövegben a „3–4–5” és az „1–4–5” kézzel írt: ha a kezdőállást átírod, ezeket is írd át.
  Szóhasználat: a „vesztes” és a „nyerő” mindig a SORON KÖVETKEZŐ játékosra vonatkozik.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: kipróbálom
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp! Nézzük meg!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- bizonyítás bélyeg: bizonyítás
- mérés bélyeg: mérés
- A kupac: A
- B kupac: B
- C kupac: C
- D kupac: D
- 4-es oszlop: 4-es
- 2-es oszlop: 2-es
- 1-es oszlop: 1-es
- páros lámpa: páros
- páratlan lámpa: páratlan
- páros állás: páros állás
- páratlan állás: páratlan állás
- te jössz: Te jössz – kattints egy gyufára!
- kattintás magyarázat: A gyufát és a tőle jobbra állókat veszed el.
- gép lép: A gép gondolkodik…
- gép kezd felirat: A gép kezd…
- nyertél: Nyertél! Te vitted el az utolsót.
- gép nyert: A gép vitte el az utolsót – nyert.
- napló fej: lépések
- több gomb: +
- kevesebb gomb: −
- napló te: te: # kupacból # szál
- napló gép: gép: # kupacból # szál
- új játék gomb: Új játék
- vesztes jel: V
- nyerő jel: N

### Adatok
- kezdőállás: 3; 4; 5
- nyerő lépés után: 1; 4; 5
<!-- 3 = 011₂, 4 = 100₂, 5 = 101₂; oszloponként 2, 1, 2 darab 1-es → csak a 2-es oszlop páratlan.
     3 ⊕ 4 ⊕ 5 = 2; az A kupac (3) 2-es bitje 1: 3 ⊕ 2 = 1 → az A kupacból 2 szálat kell elvenni → 1–4–5,
     ahol 1 ⊕ 4 ⊕ 5 = 0 (páros állás). A lecke a kódban számolja. -->

## 1. Ki nyer a gyufajátékban?
Három kupac: 3, 4 és 5 szál gyufa. Felváltva léptek; egy kupacból akárhány szálat elvehetsz, de legalább egyet. ==Aki az utolsó szálat viszi, nyer. Te kezdesz: nyerhetsz, ha a gép hibátlanul játszik?==

Tippelj, aztán játssz a gép ellen!

> megjegyzés: Ez a **NIM**. Nincs benne kocka, sem rejtett lap: csak a döntéseitek számítanak.

### Feliratok
- tipp kérdés: 3–4–5 szál, te kezdesz. Nyerhetsz a gép ellen?
- tipp kezdő: igen, ha jól lépek
- tipp gép: nem, a gép nyer
- tipp szerencse: szerencse kérdése

## 2. Vesztes és nyerő állás
Egy állás **vesztes**, ha a soron következő bármit lép, az ellenfele nyerhet; **nyerő**, ha van lépése vesztes állásba. A 0–0 vesztes: az utolsót épp elvitték. Innen a táblázat kitölthető. Tévhit: „aki kezd, az nyer”. ==4–4-nél a második tükröz: a kezdő veszít.==

> megjegyzés: Kattints egy cellára!

### Feliratok
- cím 2: Két kupac: melyik állás vesztes?
- A tengely: A kupac (szál)
- B tengely: B kupac (szál)
- állás sablon: Állás: #–#
- vesztes leírás: vesztes: minden lépése nyerő állásba visz
- nyerő leírás: nyerő: van lépése vesztes állásba
- jó lépés sablon: jó lépés: # → #–#
- végállás leírás: az utolsó szálat épp elvitték
- tükör leírás: Bármit vesz a kezdő, a másik ugyanannyit vesz a másik kupacból – az utolsó szál az övé.
- kiegyenlítés leírás: Különböző kupacoknál a kezdő kiegyenlít – és ő lesz a tükröző.
- tévhit 2: Tévhit: „Aki kezd, az nyer.”
- V jelmagyarázat: vesztes (a soron következőnek)
- N jelmagyarázat: nyerő

### Adatok
- két kupac példa: 4; 4

## 3. Kupacok kettes számrendszerben
Bontsd a kupacokat 4-es, 2-es és 1-es csoportokra: ez a **kettes számrendszer**, helyi értékei 4, 2, 1. `3 = 11_2`, `4 = 100_2`, `5 = 101_2`. Minden oszlop alján lámpa: hány 1-es áll benne? Ha mind páros, **páros állásról** beszélünk. ==A 3–4–5-ben a 2-es oszlop páratlan.==

> megjegyzés: Állítsd át a kupacokat a + és − gombbal!

### Feliratok
- cím 3: Minden kupac: 4-es, 2-es és 1-es csoportok
- oszlopösszeg: hány 1-es van az oszlopban?
- egyforma kupacok: Két egyforma kupac kioltja egymást.

### Adatok
- páratlan oszlop: 2

## 4. A sejtés: „akkor és csak akkor”
Sejtés: ==az állás vesztes ⇔ páros állás.== Az „⇔” (**ekvivalencia**: „akkor és csak akkor”) akkor igaz, ha a két oldal logikai értéke azonos. Ez két állítás: „ha vesztes, akkor páros” és a megfordítása. Mindkettőt bizonyítani kell. A gép {állások száma} állást ellenőrzött – ez még nem bizonyítás.

> megjegyzés: Kattints egy sorra!

### Feliratok
- cím 4: Igazságtábla: mikor fordulhat elő?
- V fej: V
- P fej: P
- iff fej: `V <=> P`
- darab fej: állás
- V jelentés: V: az állás vesztes
- P jelentés: P: páros állás (minden lámpa páros)
- irány 1: ⇒ ha vesztes, akkor páros
- irány 2: ⇐ ha páros, akkor vesztes
- mérés leírás: 3 kupac, 0–7 szál: minden állás
- nincs ilyen: Nincs ilyen állás.
- példa sablon: például: #
- iff igaz: a két oldal egyezik: ⇔ igaz
- igaz jel: i
- hamis jel: h

### Adatok
- állások száma: 512
- vesztes állások: 64
- vesztes példa: 1; 2; 3
<!-- A lecke minden (a; b; c) állást (0 ≤ a, b, c ≤ 7, 8³ = 512 állás) a vesztes/nyerő definícióval,
     rekurzióval minősít (nem a paritással), és megszámolja: vesztes és páros 64, nyerő és páratlan 448,
     a másik két sor 0. Pythonnal ellenőrizve, 2026-12-16. -->

## 5. Bizonyítás, A) Páros állásból nincs kiút
**A)** Páros állásból **bármely** lépés páratlant ad. Miért? Egy lépés pontosan egy kupacot csökkent. A kisebb szám kettes alakja legalább egy jegyben eltér: ott a bit átbillen, a többi kupac nem változik. ==Annak az oszlopnak a paritása megfordul.==

> megjegyzés: Mutass vagy kattints bármelyik gyufára!

### Feliratok
- cím 5: A) Páros állásból minden lépés páratlant ad
- A1: Egy lépés pontosan egy kupacot csökkent.
- A2: A kisebb szám kettes alakja legalább egy jegyben más: ott a bit átbillen.
- A3: Abban az oszlopban egyetlen 1-es jött vagy ment: az oszlop páratlan lett.
- lépés sablon: lépés: # kupacból # szál
- A számláló: Ebből az állásból # lépés van, mind a # páratlan állást ad.

### Adatok
- lépések a páros állásból: 10

## 6. Bizonyítás, B) Páratlan állásból van kiút
A 3–4–5 páratlan állás. ==Melyik kupacból vegyél, hogy páros állást hagyj?==

**B)** Válaszd a legnagyobb helyi értékű páratlan oszlopot, és egy kupacot, amelynek ott 1-ese van. Billentsd át a bitjeit minden páratlan oszlopban. A legmagasabb átbillent bit 1-ről 0-ra vált, ezért a szám csökken: ez szabályos lépés.

### Feliratok
- tipp 6 kérdés: Melyik kupacból vegyél, hogy páros állás maradjon?
- tipp A: az A-ból (3)
- tipp B: a B-ből (4)
- tipp C: a C-ből (5)
- B1: Legnagyobb páratlan oszlop: a #.
- B2: Ott 1-es áll: # kupac.
- B3: Bitjei a páratlan oszlopokban átbillennek: #.
- B4: Lépés: # kupacból # szál → #
- már páros: Ez már páros állás – A) szerint innen nincs ilyen lépés.
- tévhit 6: Tévhit: „A legnagyobb kupacból kell sokat venni.”
- tévhit 6 cáfolat: A # lépésből csak # jó – és az nem a legnagyobb kupacból.

### Adatok
- elvett szálak: 2
- lépések száma: 12
- jó lépések száma: 1

## 7. A két irány együtt
Páros állásban te lépsz: A) miatt párost nem hagyhatsz, B) miatt az ellenfeled mindig visszaad egyet. A szálak fogynak; a végén a 0–0–0 (páros) is nálad lesz soron: vesztettél. Páratlanból viszont B)-vel te adsz párost: nyersz. ==Ez minden kupacméretre érvényes, nem csak a kipróbáltakra.==

### Feliratok
- cím 7: A gép mindig páros állást kap – a végén a 0–0–0-t is
- lánc te: te
- lánc gép: gép
- végső leírás: A gép jönne – de nincs mit elvennie: vesztett.
- irány 2 indok: ⇐ (páros ⇒ vesztes): A) és B) felváltva – a 0–0–0 is a párost kapóé.
- irány 1 indok: ⇒ (vesztes ⇒ páros), vagyis: ha páratlan, akkor nyerő – B)-vel te adsz párost.
- más ellenfél gomb: Más ellenféllépések
- ellenfél leírás: A gép a páros állásból véletlenszerűen lép – bármit tesz, B) segít.

## 8. Most te játszol
Négy kupac: 1, 3, 5, 7. Minden lámpa páros: ez **vesztes** a soron következőnek. ==Ilyenkor add át a lépést a gépnek!== Aztán mindig hagyj páros állást. Megy fejben is? Kapcsold ki a súgót!

> megjegyzés: A **misère** változatban az veszít, aki az utolsót viszi; ott a stratégia csak a legvégén más.

### Feliratok
- cím 8: Te a gép ellen – négy kupac
- gép kezd gomb: Kezdjen a gép
- súgó gomb: Súgó be/ki
- súgó ki: súgó kikapcsolva

### Adatok
- négy kupac: 1; 3; 5; 7

## 9. Összefoglalás
- **Vesztes állás**: a soron következő bármit lép, az ellenfél nyerhet.
- ==Vesztes ⇔ minden oszlopban páros sok 1-es.==
- Az „⇔” két állítás: mindkét irányt bizonyítani kell.
- Stratégia: mindig páros állást hagyj.
- Nincs szerencse: minden állásból valamelyik fél biztosan nyer.

> megjegyzés: A tételt Charles L. Bouton bizonyította (1901–1902); a NIM nevet is ő javasolta.
<!-- forrás: C. L. Bouton: Nim, A Game with a Complete Mathematical Theory. Annals of Mathematics, Second Series,
     Vol. 3, No. 1/4 (1901–1902), pp. 35–39. https://www.jstor.org/stable/1967631 – a cikk szövege (JSTOR-szkenje)
     megnyitva 2026-12-16-án: három kupac, „the player who takes up the last counter or counters from the table wins”,
     a „safe combination” (mai szóval vesztes állás a soron következőnek) a kettes számrendszerben felírt kupacok
     oszloponként páros összegével; „the name in the title is proposed for it”. A „nim” szó eredetéről a lecke nem
     állít semmit. -->

### Feliratok
- cím 9: A NIM egy képben
- ö tétel cím: A tétel
- ö tétel: vesztes ⇔ minden oszlop páros
- ö kör cím: A stratégia
- ö kör páros: páros
- ö kör páratlan: páratlan
- ö kör A: A) bármely lépés
- ö kör B: B) van jó lépés
- ö iff cím: „akkor és csak akkor”
- ö iff: két irány, két bizonyítás: ⇒ és ⇐
- ö szerencse cím: Nincs szerencse
- ö szerencse: Minden állás vesztes vagy nyerő: valaki biztosan nyer.

<!-- Matematikai ellenőrzés (2026-12-16, Pythonnal: build/scratch-szkript, rekurzív vesztes/nyerő minősítés):
  - 3 = 11₂, 4 = 100₂, 5 = 101₂; oszlopösszegek (4-es, 2-es, 1-es): 2, 1, 2 → 3 ⊕ 4 ⊕ 5 = 2.
  - 3–4–5-ből 3 + 4 + 5 = 12 lépés van; ebből egyetlen ad páros állást: az A kupacból 2 szál → 1–4–5.
    Az 5-ös (legnagyobb) kupacból egyik lépés sem jó (5 ⊕ 2 = 7 > 5), a 4-esből sem (4 ⊕ 2 = 6 > 4).
  - 1–4–5: 1 ⊕ 4 ⊕ 5 = 0; innen 1 + 4 + 5 = 10 lépés van, mind páratlan állást ad.
  - 1–3–5–7: 1 ⊕ 3 ⊕ 5 ⊕ 7 = 0 (oszlopösszegek 2, 2, 4) – vesztes a soron következőnek.
  - Két kupac (0–7): pontosan az a = b állások vesztesek (8 állás) – a rekurzió és a tükrözés is ezt adja.
  - Három kupac, 0–7 szál (512 állás): vesztes és páros 64, nyerő és páratlan 448, a másik két eset 0.
  - Az 1–2–3: 1 ⊕ 2 ⊕ 3 = 0, vesztes.
  - A tétel bizonyítása (Bouton gondolatmenete): A) páros állásból minden lépés páratlant ad; B) páratlanból van
    lépés párosba; a szálak száma minden lépésben csökken, a 0–0–0 páros. Ezekből a soron következő játékosra:
    páros ⇒ vesztes (az ellenfél B-vel mindig párost ad vissza, a végén a 0–0–0 a mienk), páratlan ⇒ nyerő (B-vel
    párost adunk). Mivel minden állás páros vagy páratlan, ebből „vesztes ⇔ páros” mindkét iránya következik.
  - A gép lépése: páratlan állásban a B) szerinti lépés (a legnagyobb páratlan oszlopban 1-est tartalmazó első
    kupacból); páros állásban 1 szál a legnagyobb (több egyforma közül az első) kupacból – determinisztikus.
    A 7. lépés „más ellenféllépések” gombja után a gép páros állásban véletlenszerűen lép (seedelt U.rngh). -->

<!-- Tanári megjegyzések:
  - A brief a tétel két irányát egy-egy lépésre bontotta („6. lépés: 1. irány, 7. lépés: 2. irány”). Valójában
    mindkét irány bizonyításához mindkét megfigyelés (A és B) kell, ezért a lecke A)-t és B)-t külön lépésben,
    a két irányt pedig a 7. lépésben rakja össze (∎).
  - A kettes számrendszerbeli alakot a panel vezető nulla nélkül írja (11₂); a vásznon a kupacok három jeggyel
    (011₂) állnak, hogy az oszlopok egymás alá kerüljenek.
  - A kizáró vagy (matek 9–10/02) és az oszlopparitás kapcsolata: egy oszlop akkor páratlan, ha a bitjeinek kizáró
    vagya 1. Programozók a kupacméretek bitenkénti kizáró vagyát (XOR, ⊕) számolják: páros állás ⇔ a ⊕ b ⊕ c = 0.
  - Kapcsolódó leckék: matek 9–10/02 (ha…, akkor; megfordítás), matek 7–8/11 (pohárjáték, tükrözés). A lecke ezek
    képeit nem ismétli; a tükrözést csak egy mondat és a kétkupacos táblázat átlója mutatja.
  - Kihagyva (nem ellenőrzött): a „Tavaly Marienbadban” (1961) film 1–3–5–7-es játéka. -->
