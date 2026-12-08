# Hol jár a piros esernyő?
tantárgy: Magyar nyelv és irodalom · évfolyam: 7–8. · témakör: 9. I. Korok és portrék

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/magyar-7-8/13-szent-peter-esernyoje.md

  A REGÉNY SZERKEZETE (1910-es Révai-kiadás, Project Gutenberg 68911; a MEK 00954 tagolása ugyanez):
    I. rész – A legenda: 1. Viszik a kis Veronkát · 2. Glogova régen · 3. Az uj pap Glogován · 4. Az esernyő és Szent Péter
    II. rész – A Gregoricsok: 1. A tapintatlan Gregorics · 2. Gyanus jelenségek · 3. Gregorics Pál halála és hagyatéka ·
      4. A kapzsi Gregoricsok
    III. rész – A nyomok: 1. Az esernyő kibukkan · 2. A mi Rozálink · 3. A szálak Glogovára vezetnek · 4. A fülbevaló
    IV. rész – A bábaszéki intelligencia: 1. Vacsora Mravucsánéknál · 2. Az éj tanácsot ád
    V. rész – A harmadik ördög: 1. A Czobor Mária rózsája, a földhasadék és a vén körtefa · 2. Három üszög ·
      3. Viszik a kis Veronkát
  A fejezetek a kiadásban nincsenek megszámozva; a lecke a részen belüli sorszámukkal hivatkozik rájuk
  („III. rész, 3. fejezet” = A szálak Glogovára vezetnek).

  A „rész N” feliratok a csúszkák és a szálábra egységei; a „kapcsolat N” sorok (rel) a szálábra kapcsolatai:
  a szereplők neve és a részek római száma a lecke kódjában rögzített (lesson-spec "rel").
  Az „állomás N …” feliratok az esernyő útjának állomásai (4. lépés), sorrendben; a # helyére a lecke számot ír.
  A koordináták a térkép VALÓDI városait helyezik el; Glogova kitalált falu, a helye csak vázlat (lásd lent).
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: Nyomozás
- magyarázat felirat: Válasz
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- vázlatos bélyeg: vázlatos térkép
- kitalált bélyeg: kitalált falu
- forrás felirat: Mikszáth Kálmán: Szent Péter esernyője (1895) · szöveg: 1910-es kiadás
- rész I: I. rész
- rész II: II. rész
- rész III: III. rész
- rész IV: IV. rész
- rész V: V. rész
- név Veronka: Veronka
- név Bélyi János: Bélyi János, a pap
- név Wibra Gyuri: Wibra Gyuri
- név Gregorics Pál: Gregorics Pál
- Besztercebánya felirat: Besztercebánya
- Zólyom felirat: Zólyom
- Bábaszék felirat: Bábaszék
- Selmecbánya felirat: Selmecbánya
- Ipolyság felirat: Ipolyság
- Glogova felirat: Glogova
- Garam felirat: Garam
- Szlovákia felirat: SZLOVÁKIA (ma)
- Magyarország felirat: MAGYARORSZÁG (ma)
- határ felirat: mai országhatár
- Szeged felirat: Szeged felé (Tisza)

### Adatok
- megjelenés éve: 1895
<!-- forrás: hu.wikipedia, Szent Péter esernyője (regény): első kiadás 1895, Légrády Testvérek; lekérdezve: 2026-12-08 -->
- Veronka kora: 2 év
<!-- forrás: I. rész, 1. fejezet („egy két éves leánygyereke”) -->
- eltelt idő: kb. 14 év
<!-- forrás: III. rész, 1. fejezet (Müncz Jónás „most vagy tizennégy esztendeje” tűnt el) és IV. rész, 1. fejezet
     („vagy tizennégy év óta” járnak az esernyő alá a jegyespárok) – a regény maga is csak „vagy”-gyal mondja -->
- Tisza-jutalom: 100 forint
<!-- forrás: II. rész, 2. fejezet („Egész jó szívvel fizette ki a száz forintot Börcsök Jánosnak”) -->
- árverési ár: 2 forint
<!-- forrás: III. rész, 1. fejezet, az árverési jegyzőkönyv sora („Hasznavehetetlen tárgyak 2 forint.”) -->
<!-- forrás (az alábbiakra): hu.wikipedia, a települések cikkeinek koordinátái (API: prop=coordinates), lekérdezve:
     2026-12-08; két tizedesre kerekítve. A városok ma Szlovákiában vannak (Banská Bystrica, Zvolen, Babiná,
     Banská Štiavnica, Šahy). -->
- Besztercebánya helye: 48,74° É, 19,15° K
- Zólyom helye: 48,58° É, 19,12° K
- Bábaszék helye: 48,44° É, 19,09° K
- Selmecbánya helye: 48,46° É, 18,89° K
- Ipolyság helye: 48,07° É, 18,97° K
- Glogova vázlatos helye: 48,63° É, 18,95° K
<!-- forrás: NEM valódi hely. A regény szerint Glogova „valahol a selmeczbányai és beszterczei hegyek között” fekszik
     (I. rész, 1. fejezet); a lecke a két város közé teszi, „kitalált falu” bélyeggel. -->

## 1. Mi lapul egy ócska esernyő nyelében?
Mikszáth Kálmán *Szent Péter esernyője* ({megjelenés éve}) **regény**: hosszú, több szálon futó, sok szereplős elbeszélés. A főszereplője egy foltos, piros esernyő. Tippelj: mi lehet a nyelében?

==A tipped rögzül.== A választ a 7. lépésben kapod meg – addig nyomozunk.

> megjegyzés: A kerettanterv választást ad: ez vagy *A két koldusdiák*.

### Feliratok
- tipp kérdés: Mi lapul az ócska esernyő nyelében?
- tipp semmi: semmi
- tipp arany: aranypénz
- tipp papír: értékpapír
- tipp levél: titkos levél
- tipp várj: A választ a 7. lépésben kapod meg.
- esernyő leírás: piros, foltos vászon, zöld virágos csík
- nyél leírás: fekete fanyél, szürke csontfogantyú
- leírás forrás: így írja le Wibra Gyuri (III. rész, 3. fejezet)
- üreg felirat: üreges?

## 2. A glogovai „csoda”
**I. rész.** Glogova szegény papja, Bélyi János, magához veszi árva kishúgát, Veronkát. Amíg a templomban imádkozik, zápor zúdul le. A kosár fölött egy piros esernyő ==védi a gyereket==. Ki tette oda? Kattints a falubeliekre! A falu döntése: Szent Péter.

<!-- idézet: Mikszáth Kálmán: Szent Péter esernyője (1895), I. rész, „Az esernyő és Szent Péter” fejezet · szöveg: Mikszáth Kálmán munkái III., Révai Testvérek, 1910 (Project Gutenberg 68911); összevetve: MEK 00954 (Mikszáth Kálmán összes művei, Arcanum, 1998) – a két kiadásban betűre azonos · szerző † 1910 · közkincs -->
### Idézet
- sp glogova: Megfoghatatlan! Glogován nincsen esernyője senkinek.

### Feliratok
- jelenet cím: Glogova, a paplak eresze alatt
- kosár felirat: Veronka, # éves
- Adameczné gomb: Adameczné szerint
- Kvapka gomb: Kvapka harangozó szerint
- egyházfi gomb: az egyházfi szerint
- Adameczné mondja: Szűz Mária eresztette le az égből!
- Kvapka mondja: Egy vén alakot láttam vele az úton!
- egyházfi mondja: Olyan volt, mint Szent Péter!
- falu döntés: A falu döntése: Szent Péter hozta!
- csoda tévhit: A csoda a regényben valódi.
- csoda később: Ki volt valójában? – a 4. lépésben
- idézet hely glogova: I. rész, 4. fejezet

## 3. A másik szál: Gregorics Pál titka
**II. rész.** Ugrás vissza az időben, Besztercebányára. A különc Gregorics Pál soha nem válik meg piros esernyőjétől, még halálakor is szorítja. Vagyona nyomtalanul eltűnik. Törvénytelen fia, **Wibra Gyuri**, évekkel később rájön: az apja ==bankutalványt== rejthetett az üreges nyélbe.

> megjegyzés: A bankutalvány nem névre szól: aki felmutatja, megkapja a pénzt.

### Feliratok
- gregorics cím: Besztercebánya – Gregorics Pál
- nyom 1: 1848–49: kém, titkos üzenetek a nyélben
- nyom 2: A Tiszába esik: # jutalmat fizet érte
- nyom 3: Eladja birtokait – a pénz „utalványra”
- nyom 4: Halálakor is az esernyőt szorítja
- nyom 5: A végrendelet a vagyonról hallgat
- nyom 1 hely: II. rész, 1. f.; III. rész, 1. f.
- nyom 2 hely: II. rész, 2. fejezet
- nyom 3 hely: II. rész, 2. f.; III. rész, 1. f.
- nyom 4 hely: II. rész, 3. fejezet
- nyom 5 hely: II. rész, 3. fejezet
- fia felirat: törvénytelen fia: Wibra Gyuri
- nyél kérdés: bankutalvány a nyélben?

## 4. Az esernyő útja
Húzd a csúszkát! Gregorics halála után árverésen **Müncz Jónás**, egy öreg besztercebányai ócskás veszi meg ({árverési ár}). Később ő borítja Glogován a kosár fölé – ==nem Szent Péter==. Kattints egy pöttyre: kié lett, és miért?

> megjegyzés: A regény a kor szóhasználatával gyakran csak „a zsidó”-nak nevezi; mi a nevén szólítjuk.

<!-- idézet: Mikszáth Kálmán: Szent Péter esernyője (1895), III. rész, „A szálak Glogovára vezetnek” fejezet (Müncz Móricz idézi a fazekast) · szöveg: Mikszáth Kálmán munkái III., Révai Testvérek, 1910 (Project Gutenberg 68911); összevetve: MEK 00954 – eltérés: a MEK-ben „kisgyerekre”, „továbbment” (egybeírva), a Révai-kiadásban „kis gyerekre”, „tovább ment”; a lecke a Révai-szöveget követi · szerző † 1910 · közkincs -->
### Idézet
- sp fazekas: […] hetekkel ezelőtt Glogován, éppen egy felhőszakadáskor, feltűnt nekem, amint egy ázó kis gyerekre, egy ház eresze alatt ráborította esernyőjét és tovább ment.

### Feliratok
- térkép cím: Az esernyő útja
- csúszka felirat: állomás
- kattints felirat: Kattints egy pöttyre!
- csoda cáfolat: Nem Szent Péter: Müncz Jónás!
- fazekas hely: III. rész, 3. fejezet – egy fazekas látta
- állomás 1 cím: Gregorics Pál esernyője
- állomás 1 hely: Besztercebánya
- állomás 1 fejezet: II. rész, 1–3. fejezet
- állomás 1 miért: Mindig a hóna alatt hordja.
- állomás 2 cím: A Tiszába esik
- állomás 2 hely: Szeged mellett
- állomás 2 fejezet: II. rész, 2. fejezet
- állomás 2 miért: # jutalmat ad a kihalászásáért.
- állomás 3 cím: Halál, árverés
- állomás 3 hely: Besztercebánya
- állomás 3 fejezet: II. rész, 3–4. f.; III. rész, 1. f.
- állomás 3 miért: „Hasznavehetetlen tárgyak” – #
- állomás 4 cím: Müncz Jónás vándorútja
- állomás 4 hely: falvak Besztercebánya és Glogova közt
- állomás 4 fejezet: III. rész, 3. fejezet
- állomás 4 miért: Az öreg ócskás betegen bolyong.
- állomás 5 cím: A kosár fölé borítja
- állomás 5 hely: Glogova
- állomás 5 fejezet: I. rész, 4. f.; III. rész, 3. f.
- állomás 5 miért: Egy ázó kisgyereket véd meg vele.
- állomás 6 cím: Ereklye lesz
- állomás 6 hely: Glogova, templom
- állomás 6 fejezet: I. rész, 4. fejezet
- állomás 6 miért: Temetés, esküvő: Szent Péter ernyője!
- állomás 7 cím: Új ezüstnyél
- állomás 7 hely: Glogova
- állomás 7 fejezet: V. rész, 2. fejezet
- állomás 7 miért: A hívek ezüstnyelet csináltatnak rá.
- állomás 8 cím: A régi nyél: három üszög
- állomás 8 hely: Glogova, Adameczné konyhája
- állomás 8 fejezet: V. rész, 2. fejezet
- állomás 8 miért: Elégeti: üszögvíz a beteg unokának.
- gazda Gregorics: Gregorics Pálé
- gazda Müncz: Müncz Jónásé
- gazda Veronka: Veronkáé (a templom őrzi)
- gazda tűz: a tűzé

## 5. Két szál, egy tárgy
Tévhit, hogy a regény csak hosszú novella. A **novella** egy szálon fut, rövid idő alatt, csattanóval (lásd *A néhai bárány*). Itt két **cselekményszál** fut: a glogovai és a besztercei. Közben {eltelt idő} telik el. A szálakat ==az esernyő köti össze==. Húzd a csúszkát!

### Feliratok
- szálak cím: Két cselekményszál, egy tárgy
- glogovai szál: glogovai szál
- besztercei szál: besztercei szál
- harmadik szál: Müncz Jónás – a „harmadik szál”
- találkozás 1: Bábaszék: Gyuri és Veronka
- találkozás 2: Glogova: a szálak összefonódnak
- csúszka rész: rész
- regény tévhit: A regény = hosszú novella.
- regény cáfolat: Több szál, amelyek találkoznak.
- novella felirat: novella: egy szál, rövid idő, csattanó
- regény felirat: regény: több szál, sok szereplő, évek
- eltelt felirat: az I. és a III. rész között: #

### Adatok
- kapcsolat 1: Bélyi János – Veronka: család (I–V)
- kapcsolat 2: Gregorics Pál – Wibra Gyuri: család (II)
- kapcsolat 3: Wibra Gyuri – Veronka: szerelem (III–V)
<!-- forrás: I. rész, 3–4. fejezet (a pap és a húga); II. rész (Gregorics és a fia); III. rész, 4. fejezet – V. rész
     (Gyuri és Veronka). A „család” Gregorics–Gyuri kapcsolat a II. részben látható; Gregorics a II. rész 3. fejezetében
     meghal. -->

## 6. Ki mesél, és milyen sorrendben?
Az **elbeszélő** nem időrendben mesél: a II. rész nagy része ==korábban történik==, mint az I. Középről indul, aztán visszaugrik. Közben kiszól, pletykál, mint egy falusi adomázó. Nyomd meg a gombot: rakd időrendbe a részeket!

<!-- idézet: Mikszáth Kálmán: Szent Péter esernyője (1895), I. rész, „Viszik a kis Veronkát” fejezet · szöveg: Mikszáth Kálmán munkái III., Révai Testvérek, 1910 (Project Gutenberg 68911); összevetve: MEK 00954 – a két kiadásban betűre azonos · szerző † 1910 · közkincs -->
### Idézet
- sp elbeszélő: Megérdemelném, hogy a nyelvemet kivágják, ha rosszat mondanék. Se nem mondok, se nem gondolok.

### Feliratok
- sorrend cím: Elbeszélés ≠ időrend
- sor elbeszélés: így meséli
- sor időrend: így történt
- rész I tartalom: Veronka és az esernyő
- rész II tartalom: Gregorics és Gyuri
- rész III tartalom: Gyuri nyomoz
- rész IV tartalom: Bábaszék
- rész V tartalom: Glogova
- korábban felirat: nagyrészt korábban
- sorrend gomb: Elbeszélés / időrend
- visszaugrás felirat: visszaugrás az időben
- sorrend tévhit: A regény időrendben mesél.
- elbeszélő felirat: Az elbeszélő kiszól:
- elbeszélő hely: I. rész, 1. fejezet

## 7. A nyomozás vége – és a tipped
Gyuri nyomoz: árverési jegyzőkönyv, Bábaszék, végül Glogova. Megtalálja az esernyőt, de ==új ezüstnyéllel==. A régi nyelet Adameczné elégette. Gyuri mégis Veronkát választja: így bizonyíthatja, hogy az esernyő nélkül is szereti. Mi volt a nyélben? A regény ==nem árulja el==.

<!-- idézet: Mikszáth Kálmán: Szent Péter esernyője (1895), V. rész, „Viszik a kis Veronkát” fejezet · szöveg: Mikszáth Kálmán munkái III., Révai Testvérek, 1910 (Project Gutenberg 68911); összevetve: MEK 00954 – a két kiadásban betűre azonos · szerző † 1910 · közkincs -->
### Idézet
- sp nyél: Benne volt-e az elgondolt bankutalvány az öreg esernyőnyélben, vagy nem, azt senki sem tudja […]

### Feliratok
- nyomozás cím: Gyuri nyomoz
- nyomozás 1: Besztercebánya: árverési jegyzőkönyv
- nyomozás 2: Bábaszék: Münczné padlása – semmi
- nyomozás 3: Müncz Móricz: „Glogován látták”
- nyomozás 4: Mravucsánék vacsorája: a legenda
- nyomozás 5: Glogova: megvan – ezüstnyéllel!
- nyomozás 1 hely: III. rész, 1. f.
- nyomozás 2 hely: III. rész, 3. f.
- nyomozás 3 hely: III. rész, 3. f.
- nyomozás 4 hely: IV. rész, 1. f.
- nyomozás 5 hely: V. rész, 2. f.
- régi nyél felirat: a régi nyél: három üszög
- döntés felirat: Gyuri Veronkát választja.
- tipp válasz cím: A te tipped – és a regény:
- tipp semmi válasz: lehet – a regény nem dönti el
- tipp arany válasz: erre nincs utalás
- tipp papír válasz: Gyuri ezt hiszi: bankutalvány
- tipp levél válasz: 1848–49-ben igen!
- nincs tipp felirat: Még nem tippeltél (1. lépés).
- idézet hely nyél: V. rész, 3. fejezet

## 8. Csoda vagy véletlen?
Rendezd a kártyákat! A regény **anekdotákból** épül: rövid, csattanós, szájról szájra járó történetekből. A falu csodát lát, az olvasó tudja a magyarázatot.

> értelmezés: Egy olvasat szerint a regény mosolyog a hiszékenységen. Egy másik szerint tiszteli a hitet: a „csoda” valódi jót hoz a pap és Veronka életébe.

<!-- idézet: Mikszáth Kálmán: Szent Péter esernyője (1895), V. rész, „Viszik a kis Veronkát” fejezet (a regény utolsó bekezdése) · szöveg: Mikszáth Kálmán munkái III., Révai Testvérek, 1910 (Project Gutenberg 68911); összevetve: MEK 00954 – az idézett részben betűre azonos (a következő mondatban a MEK „kijjebb”, a Révai-kiadás „kijebb”) · szerző † 1910 · közkincs -->
### Idézet
- sp hit: […] kiszivárgott a meztelen igazság is, de a hit az igazságnál is erősebb s apránkint leteperte azt egész alulra.

### Feliratok
- zóna falu: A falu hiszi
- zóna olvasó: Az olvasó tudja
- zóna falu alcím: Glogova és a környék
- zóna olvasó alcím: amit az elbeszélő elárul
- kártya 1: Szent Péter hozta az esernyőt.
- kártya 2: Müncz Jónás borította a kosárra.
- kártya 3: A halott feltámadt az esernyő alatt.
- kártya 4: Srankó csak tetszhalott volt.
- kártya 5: Az esernyő gazdagságot terem.
- kártya 6: A látogatók pénze gazdagít.
- kártya pont: # / # a helyén
- megoldás gomb: Megoldás
- újra gomb: Újrakezdem
- legenda felirat: Mi lesz a legendával? (V. rész, 3. f.)

## 9. Hol jár a piros esernyő?
Az esernyő Besztercebányáról Glogovára vándorol, és ==két szálat köt össze==. Ez a regény: több szál, sok szereplő, évek, és egy anekdotázó elbeszélő.

> értelmezés: Talán nem a pénz a regény kincse, hanem amit az esernyő elindít: Veronka felnevelése, Gyuri szerelme.

Te mit tartasz a regény igazi kincsének?

### Feliratok
- összegzés cím: Regény = szálak + tárgy + idő + elbeszélő
- összegzés 1 cím: két szál
- összegzés 1 szöveg: Glogova és Besztercebánya
- összegzés 2 cím: egy tárgy
- összegzés 2 szöveg: a piros esernyő köti össze
- összegzés 3 cím: évek
- összegzés 3 szöveg: #, nem időrendben
- összegzés 4 cím: elbeszélő
- összegzés 4 szöveg: anekdotázik, kiszól, pletykál
- összegzés kérdés: Mi a regény igazi kincse?

<!-- Vitatott / bizonytalan pontok:
  - Szövegforrás: minden idézet a Révai-féle 1910-es kiadásból (Mikszáth Kálmán munkái III., Project Gutenberg 68911)
    betűhű, összevetve a MEK 00954 szövegével (Mikszáth Kálmán összes művei, Arcanum, 1998; a mai helyesíráshoz
    közelített). Eltérés az idézett helyeken csak a fazekas mondatában van („kis gyerekre / tovább ment” ↔
    „kisgyerekre / továbbment”). Ugyanezt a kiadást használja a 03-osszetett-mondat körmondata.
  - A cselekmény és a fejezethivatkozások a szövegből ellenőrizve (2026-12-08). Az esernyő útja: Gregorics Pál (II/1–3;
    a Tisza-epizód II/2, Szeged mellett, a Maros-torkolatnál, a „Sárga” szigetnél) → halálakor a kezében (II/3) →
    az árverés „hasznavehetetlen tárgyai” 2 forintért, „Megvette a fehér zsidó” (III/1, Gyuri olvassa a
    jegyzőkönyvben; Sztolarik látta Müncznél, Rozáli is megerősíti: III/3) → Müncz Jónás vándorútja (Podhrágy,
    Kobolnyik, Glogova, Lehota; holttestét a Garamból fogták ki – III/3; a lecke a falvakat nem rajzolja, mert a
    helyük nem azonosítható) → Glogova, a kosár fölé (I/4; a fazekas tanúsága III/3) → ereklye (I/4) → ezüstnyél,
    Huszák besztercebányai ötvös műhelyéből, „tavaly” (V/2) → a régi nyelet Veronka Adamecznénak adja, aki a beteg
    unokájának (Matykó) „három üszög”-öt éget belőle (V/2).
  - A TERV PONTATLANSÁGAI (javítva a leckében): a brief „letéti jegy”-et ír – a regényben „bankutalvány” / „utalvány”
    (III/1, IV/2, V/2–3), a lecke ezt használja; a brief szerint az esernyő Veronka fölé „árverés, Müncz Jónás”
    után kerül – ez helyes, de a regény az I. részben meséli el, a magyarázatot csak a III. rész adja (a lecke ezt
    az elbeszélés/időrend lépésben mutatja meg); a brief „A régi fanyél útja más irányba ágazik (részben)” – a régi
    nyél a tűzbe kerül (V/2), ez a szövegből biztos; Haláp (Veronka szülőfaluja, I/1) a regényből nem azonosítható
    valós hellyel (a regény szerint messze délre, magyar faluban van), ezért a térkép nem jelöli; a brief „Bábaszék,
    Haláp, Besztercebánya” helyei közül a térképen Besztercebánya, Bábaszék és (kitalált) Glogova szerepel, mellettük
    tájékozódásnak Zólyom, Selmecbánya, Ipolyság.
  - A regény éve: 1895, első kiadás a Légrády Testvéreknél (hu.wikipedia); a folytatásos közlés (Pesti Hírlap, 1895)
    nincs külön ellenőrizve – a lecke csak az évszámot írja ki.
  - Az időrend (6. lépés): a II. rész Gregorics fiatalkorától (1848–49) a haláláig, majd a hagyatéki perig tart;
    a halál és az árverés biztosan az I. rész (az esernyő Glogovára kerülése) előtt van, mert az esernyő Gregorics
    hagyatékából jut Müncz Jónáshoz. A Gregorics-per („több mint tíz esztendeig”) átnyúlhat az I. rész idejébe –
    ezért írja a lecke: „a II. rész NAGY RÉSZE korábban történik”. Az elbeszélő Glogovát 1873-ban járta (I/2); a
    lecke ebből nem számol évszámot.
  - Az „eltelt idő: kb. 14 év” a III/1 és a IV/1 „vagy tizennégy” kifejezéséből; Veronka a III–IV. részben „bakfis”.
  - A szereplők kapcsolatai (rel) és a szálak színe a lecke olvasata; a szálak „találkozása” Bábaszéken (III/3–4,
    a megbokrosodott lovak, a fülbevaló) és Glogován (V) a szövegből ellenőrizhető.
  - Értelmezésként jelölve: a regény „mosolyog / tiszteli a hitet” (8. lépés, két olvasat), „a regény kincse” (9.
    lépés), a nyitott kérdés. Tényként csak a szövegből ellenőrizhető állítás szerepel; az elbeszélő maga sem
    dönti el, volt-e utalvány a nyélben (V/3: „azt senki sem tudja”).
  - Müncz Jónás és Münczné ábrázolása: a lecke a nevükön, foglalkozásuk szerint (ócskás, boltos) nevezi meg őket,
    jelző nélkül; a regény „fehér zsidó” ragadványnevét és „zsidóforma alak” kifejezését a lecke nem idézi, egy
    megjegyzés mondja ki a kor szóhasználatát (4. lépés). A regény Müncz Jónást becsületes embernek mutatja (III/1,
    Sztolarik), és ő az, aki a gyereket valójában megvédi – ezt a lecke kimondja.
  - A szlovák falu (Glogova) népét a regény a kor szavával „tót”-nak nevezi; a lecke a „szlovák” szót sem
    használja minősítésként, csak helynevet ad. A térkép mai országhatárt mutat („mai országhatár”, „SZLOVÁKIA
    (ma)”), történeti határt nem; a térkép vázlatos (folyók: Natural Earth, a városok: hu.wikipedia-koordináták).
  - A „8. Csoda vagy véletlen?” kártyái a szövegből: Szent Péter (I/4, a falu hite) ↔ Müncz Jónás (III/3);
    Srankó „feltámadása” (I/4) ↔ „felocsudván a tetszhalálból” (I/4, az elbeszélő szava); gazdagság (I/4: „Pénz,
    jólét, gazdagság árad az egyszerű rongyos esernyőbül”) ↔ a jegyespárok, betegek, fürdővendégek pénze (I/4).
  - Az 1. lépés tippjei: a „titkos levél” a II/1 (Pazár István) és a III/1 (Krikovszky polgármester) szerint
    1848–49-ben igaz volt; a „bankutalvány” Gyuri következtetése; az „aranypénz”-re nincs utalás. A lecke a tippet
    nem pontozza „jó / rossz”-ra: a regény maga hagyja nyitva.
  - Tanári döntés: a „két koldusdiák” választás esetén ez a lecke nem fedi a kötelező olvasmányt.
-->
