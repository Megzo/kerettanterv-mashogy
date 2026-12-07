# Honnan jön az áram egy napos júniusi délben – és éjfélkor?
tantárgy: Földrajz · évfolyam: 7–8. · témakör: 3. Magyarország földrajza

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/foldrajz-7-8/06-aram.md
  A számok az animációt is vezérlik: az éves mérleg oszlopai (2. lépés) a 2025-ös Ember-adatsorból jönnek; ugyanebből
  számolja a lecke Paks átlagos teljesítményét, a „többi hazai erőmű” sávját és a júniusi nap fogyasztásának szintjét
  (éves fogyasztás / 8760 óra). A júniusi nap görbéi (fogyasztás alakja, napelemek harangja, gáz és import) MODELL:
  a fogyasztás napi alakja, a napkelte–napnyugta, a napelem-kapacitás, a naprekord és a gázerőművek felső határa innen
  jön, a rajz és minden kiírt szám ebből számolódik. Az erőművek és a határvezetékek helye a térképen a kódban van
  (vázlatos). Valódi órás adatsor (MAVIR, ENTSO-E) licenc híján nincs a leckében.
-->

## Közös

### Feliratok
- tippelj felirat: Tippelj!
- kísérlet felirat: nézzük meg
- magyarázat felirat: magyarázat
- a te tipped felirat: a te tipped
- jó tipp felirat: Jó tipp!
- rossz tipp felirat: Sokan gondolják így – nézzük meg!
- modell bélyeg: modell
- vázlatos bélyeg: vázlatos
- példa bélyeg: példa
- forrás jel: forrás
- rekonstrukció jel: rekonstrukció
- monda jel: monda
- becslés bélyeg: becslés
- illusztráció: illusztráció
- s atom: atom (Paks)
- s nap: napelem
- s gáz: földgáz
- s szén: szén (lignit)
- s bio: biomassza
- s import: import
- s egyéb hazai: többi hazai erőmű
- s hiány: gáz vagy import
- fogyasztás vonal: fogyasztás
- többlet felirat: többlet: export
- óra tengely: óra (nyári időszámítás)
- GW tengely: GW

### Adatok
<!-- forrás (az alábbiakra): Ember, Yearly electricity data (release_generation_yearly_global.csv, files.ember-energy.org/public-downloads/generation/outputs/, a fájl dátuma 2026-12-01), Hungary, 2025, „Generation (TWh)”; lekérdezve: 2026-12-07, licenc: CC BY 4.0. A legfrissebb TELJES év a 2025-ös (a terv még a 2024-est írta: atom 16,02, nap 9,20, gáz 7,13, szén 2,44, bio 1,83, szél 0,66, víz 0,23, egyéb fosszilis 0,45 TWh, fogyasztás 48,70, nettó import 10,73 TWh). Az „egyéb” = egyéb fosszilis 0,396 + egyéb megújuló 0,023 TWh. Kerekítés két tizedesre; az összeg 40,13 TWh (Ember: 40,125). A fogyasztás = hazai termelés + nettó import (Ember „Demand”: 49,125 TWh). Más statisztika kissé más számot ad: a MEKH–KSH 2025-ös előzetes adata bruttó 39,723 TWh termelés, 48,721 TWh belföldi fogyasztás, atom 40,5 %, import 18,5 % (ezt használja a tt 5–6/14); a MAVIR szerint 2025-ben az import aránya 20,2 % (Infostart, 2026-01-21, a MAVIR adataira hivatkozva). Az eltérés oka a bruttó / nettó termelés (az erőművek önfogyasztása) és a hálózati veszteség eltérő kezelése; a lecke egyetlen forrást, az Embert használja. -->
- atom termelése: 16,09 TWh (2025, frissítendő)
- nap termelése: 10,88 TWh (2025, frissítendő)
- gáz termelése: 8,16 TWh (2025, frissítendő)
- szén termelése: 1,33 TWh (2025, frissítendő)
- bio termelése: 2,40 TWh (2025, frissítendő)
- szél termelése: 0,60 TWh (2025, frissítendő)
- víz termelése: 0,25 TWh (2025, frissítendő)
- egyéb termelése: 0,42 TWh (2025, frissítendő)
- nettó import: 9,00 TWh (2025, frissítendő)

## 1. Tippelj: honnan jön az áram?
Felkapcsolod a villanyt – valahol épp megtermelődik az áram. De hol? Tippelj kétszer!

==A legtöbb hazai áram Paksról jött, a fogyasztásból pedig {import aránya} külföldről.== Ez az éves mérleg. Egy napon belül délben és éjfélkor egészen máshonnan jön az áram.

### Feliratok
- tipp1 kérdés: Honnan jött 2025-ben a legtöbb hazai áram?
- tipp1 szén: szénerőműből
- tipp1 gáz: gázerőműből
- tipp1 atom: atomerőműből
- tipp1 nap: napelemből
- tipp2 kérdés: A fogyasztás hányad részét hoztuk külföldről?
- tipp2 2: kb. 2 %
- tipp2 10: kb. 10 %
- tipp2 18: kb. 18 %
- tipp2 50: kb. 50 %
- délben: délben
- éjfélkor: éjfélkor
- kérdőjel: honnan?

## 2. Egy év mérlege: 2025
Ez a 2025-ös hazai termelés. ==A legtöbbet a paksi **atomerőmű** adta ({atom aránya}), a szén már csak {szén aránya}.== A napelemeké {nap aránya}. A fogyasztás több volt a termelésnél: a hiányzó {import aránya} **import**, a szomszédos országokból vettük.

> megjegyzés: Más statisztika (MAVIR, KSH) kicsit más számot ad: máshogy számolja az erőművek saját fogyasztását.

### Feliratok
- tévhit 2a: Az áram nagy része szénből jön.
- tévhit 2b: Minden áramot itthon termelünk.
- oszlop hazai: hazai termelés
- oszlop fogyasztás: fogyasztás
- TWh tengely: TWh (terawattóra) egy év alatt
- kicsik: szél, víz, egyéb
- import oszlopban: import
- érték TWh: # TWh
- érték arány: # TWh · #
- forrás 2: Forrás: Ember, Yearly electricity data, Magyarország, 2025 (CC BY 4.0)

### Adatok
<!-- forrás (az alábbiakra): levezetett szám (2026-12-07) a fenti Ember-adatokból: atom 16,09 / 40,13 = 40,1 %; nap 10,88 / 40,13 = 27,1 %; szén 1,33 / 40,13 = 3,3 %; import 9,00 / 49,13 = 18,3 %. A lecke ugyanezt számolja (L.checks). -->
- atom aránya: kb. 40 %
- nap aránya: kb. 27 %
- szén aránya: kb. 3 %
- import aránya: kb. 18 %

## 3. Tippelj: mikor kell a legtöbb áram?
Egy napos júniusi hétköznap. Húzd a három pontot oda, ahol szerinted a fogyasztás hajnalban, délben és este van! Aztán nyomd meg a gombot.

==Hajnalban kell a legkevesebb, este a legtöbb áram:== ilyenkor főznek, mosnak, világítanak és hűtenek. Paks közben éjjel-nappal egyenletesen termel: átlagosan {Paks átlaga}.

### Feliratok
- tipp3 kérdés: Mennyi áram kell hajnalban, délben és este?
- pont hajnal: hajnal
- pont dél: dél
- pont este: este
- húzd: húzd a pontokat fel-le!
- gomb kész: Kész, mutasd!
- a te görbéd: a te görbéd
- tévhit 3: Éjjel ugyanannyi áram kell, mint nappal.
- éjjel kevesebb: hajnalban kb. negyedével kevesebb
- forrás 3: Modell: Ember (2025), éves fogyasztás / 8760 óra · a napi forma vázlatos

### Adatok
<!-- kitalált példa -->
<!-- forrás (az alábbiakra): a napi forma modell, a lecke választása: egy nyári hétköznap jellegzetes alakja (hajnali mélypont, délelőtti emelkedés, esti csúcs), az átlag 100 %. Az esti csúcsot a MAVIR közlése is mutatja: 2026. június 29-én a rendszerterhelés 19:30 és 19:45 között tetőzött, 7488 MW-tal (Telex, 2026-07-01, a MAVIR adataira hivatkozva) – a modell egy átlagos, nem hőhullámos nap, ezért alacsonyabb. Órás valódi adatsor (MAVIR, ENTSO-E) licenc híján nem kerül be. A szintet az éves fogyasztás adja: 49,13 TWh / 8760 h = 5,61 GW. -->
- fogyasztás napi alakja: 92; 87; 84; 82; 82; 84; 91; 98; 103; 106; 107; 108; 107; 107; 107; 107; 107; 108; 109; 111; 114; 112; 104; 97 % (modell)
<!-- forrás (az alábbiakra): MVM Paksi Atomerőmű Zrt. (négy blokk, egyenként 500 MW) – a 2025-ös termelés 16 098 GWh (a cég 2026. januári közlése, sajtóból); az Ember 2,03 GW beépített teljesítményt ad. Az átlag levezetett szám: 16,09 TWh / 8760 h = 1837 MW (a tervszerű leállásokkal együtt); a lecke ugyanezt számolja (L.checks). -->
- Paks beépített teljesítménye: 2000 MW
- Paks átlaga: kb. 1840 MW (2025)

## 4. Délben a Nap
Rakjuk rá a napelemeket! 2025 végén {napelem-kapacitás} napelem volt az országban. ==Derült délben több mint háromszor annyit termelnek, mint Paks.== Az eddigi csúcs: {naprekord} ({naprekord napja}). Ilyenkor több áram van, mint amennyi kell. Húzd az óra-csúszkát!

> megjegyzés: Az MW (megawatt) a pillanatnyi teljesítmény; 1000 MW = 1 GW.

### Feliratok
- tévhit 4: A napelem elhanyagolható.
- csúszka óra: Óra
- óra kiírás: # óra
- kiírás fogyasztás: fogyasztás: #
- kiírás nap: napelemek: #
- kiírás atom: Paks: #
- rekord felirat: csúcs: # (#)
- honnan típus: Honnan tudjuk?
- honnan cím: Negyedórás mérés
- honnan ki: Ki méri?
- honnan ki v: a MAVIR, a rendszerirányító
- honnan mikor: Mikor?
- honnan mikor v: negyedóránként, minden erőműben és határvezetéken
- honnan tető: Háztetőn?
- honnan tető v: csak becslés a napsütésből
- forrás 4: Modell: Ember (2025) · napelem-kapacitás: MEKH (MAVIR-adatok), 2025 vége · csúcs: Energiaügyi Minisztérium (MAVIR)

### Adatok
<!-- forrás (az alábbiakra): Fülöp Péter (MEKH): előadás, REKK-rendezvény, 2026-05-12 (rekk.hu/downloads/events/, „Fülöp Péter_MEKH_20260512.pdf”), a MAVIR adatai alapján: beépített naperőmű-teljesítmény 2025 végén ipari 4740 MW, háztartási (HMKE) 2913 MW, saját célú (SCTE) 696 MW, összesen 8349 MW (2024 végén 7257 MW); lekérdezve: 2026-12-07. Tényszám forrásmegjelöléssel (MAVIR/MEKH: újrafelhasználási feltétel nincs ellenőrizve). Más források: pv magazine, 2026-01-21 (a MANAP-ra hivatkozva): 8373 MW; Ember: 8,18 GW. A terv 2024 végi 7551 MW-ja a MAVIR 2025. januári közlése – más módszertan, mint a MEKH 7257 MW-ja. -->
- napelem-kapacitás: kb. 8350 MW (2025, frissítendő)
<!-- forrás (az alábbiakra): Economx, 2025-07-02 (az Energiaügyi Minisztérium közlése a MAVIR adatai alapján): a hazai naperőművek együttes negyedórás termelése 2025. július 1-jén (kedd) 6361 MW-tal új csúcsot ért el; lekérdezve: 2026-12-07. Tényszám, sajtóból (részben ellenőrzött). A terv „július eleje” megfogalmazását pontosítottuk. 2026-os új csúcsot nem találtunk. A terv másik adata (2025-06-13, a nagyobb naperőművek a rendszerterhelés 99,8 %-át fedezték) csak egy miniszteri nyilatkozatból ismert, ezért a lecke nem használja. -->
- naprekord: 6361 MW (2025, frissítendő)
- naprekord napja: 2025. július 1.
<!-- forrás (az alábbiakra): a napkelte és a napnyugta Budapesten (é. sz. 47,50°, k. h. 19,04°) 2025. június 21-én, közép-európai nyári idő szerint, a NOAA napállás-képletével számolva (2026-12-07); a timeanddate.com is ennyit ad. Formátum: óra : perc (a perc nem lehet 00). -->
- napkelte: 4:46
- napnyugta: 20:44

## 5. Éjfélkor: gáz és import
Napnyugta után eltűnik a napáram, és éjjel nálunk kevés a szél. ==A hiányt gázerőművek és az import pótolják.== Délben fordítva: a többletet a szomszédok veszik meg, vagy a napelemek egy részét lekapcsolják. Ez a kereskedés Európában megszokott: aki épp olcsóbban termel, attól vesznek.

> megjegyzés: Vízerőmű alig van: síkságon lassan folyó folyóinknak kicsi az esése (07. lecke).

### Feliratok
- határ cím: Határvezetékek (nettó)
- import nyíl: import: #
- export nyíl: export: #
- kiírás gáz: gázerőművek: #
- Ausztria: Ausztria
- Szlovákia: Szlovákia
- Ukrajna: Ukrajna
- Románia: Románia
- Szerbia: Szerbia
- Horvátország: Horvátország
- Szlovénia: Szlovénia
- Magyarország: Magyarország
- forrás 5: Modell: Ember (2025) · határvezetékek: vázlatos · határok: Natural Earth

### Adatok
<!-- kitalált példa -->
<!-- forrás (az alábbiakra): kerek modellparaméter, a lecke választása: ennyit termelnek legfeljebb a gázerőművek a modellben, a többi hiányt az import adja. Valódi érték: a gázerőművek beépített teljesítménye kb. 4,2 GW (Ember, 2025), átlagos termelésük 8,16 TWh / 8760 h = 0,93 GW. A modellben a gáz derült délben nem termel (a valóságban a hőt is adó, kapcsolt erőművek egy része akkor is jár). -->
- gáz legfeljebb: 2,0 GW (modell)

## 6. Honnan jön az energiaforrás?
Az **erőforrás** az, amiből energiát nyerünk. A napfény, a szél, a víz, a biomassza és a Mátra lignitje hazai. ==Paks fűtőelemei és a földgáz nagy része viszont külföldről érkezik.== Ami csak átutazik az országon, például a gázvezetéken, az a **tranzitforgalom**. Kattints a gombokra!

### Feliratok
- gomb hazai: Hazai erőforrás
- gomb import: Importált erőforrás
- gomb mind: Mind
- hely Paks: Paks – atom
- Paks import: fűtőelem: import
- hely Mátra: Visonta – lignit (Mátra)
- hely Százhalombatta: Százhalombatta – gáz
- hely Gönyű: Gönyű – gáz
- hely Algyő: Algyő – hazai gázmező
- hely Kisköre: Kisköre – víz (Tisza-tó)
- hely Tiszalök: Tiszalök – víz
- hely Kisalföld: Kisalföld – szél
- hely nap: napelemparkok az egész országban
- gázvezeték: gázvezeték: import
- tranzit: tranzit
- jel hazai: hazai erőforrás
- jel import: importált erőforrás
- forrás 6: Forrás: Ember (2025) · erőművek és vezetékek helye: vázlatos · határok: Natural Earth

## 7. Miért nehéz tárolni?
A víz a tartályban megvár, az áram nem: ==a termelésnek és a fogyasztásnak minden pillanatban egyeznie kell.== Egy júniusi éjszaka hiánya a modellben {éjszakai hiány}. Ehhez {autók száma} villanyautó akkumulátora kellene! Szivattyús tározós erőmű nálunk nincs. Marad a fogyasztás áthelyezése és a szomszédos hálózat.

### Feliratok
- mérleg termelés: termelés
- mérleg fogyasztás: fogyasztás
- mérleg cím: minden pillanatban: termelés = fogyasztás
- tévhit 7: Az áram eltehető, mint a víz a tartályban.
- csúszka órák: Hány órát fedezzen?
- órák kiírás: # óra
- tárolni kell: tárolni kell: #
- autó kiírás: = # villanyautó akkumulátora
- egy ikon: 1 ikon = 10 ezer autó
- éj cím: Napnyugta után: a hiány óráról órára
- eszköz akku: akkumulátor
- eszköz akku v: drága, néhány órára
- eszköz bojler: fogyasztás délre
- eszköz bojler v: pl. bojler, autótöltés
- eszköz háló: szomszédos hálózat
- eszköz háló v: Európa összekötve
- forrás 7: Modell: Ember (2025) · az akkumulátor mérete példa

### Adatok
<!-- kitalált példa -->
<!-- forrás (az alábbiakra): példa, kerek szám: egy közepes villanyautó akkumulátora 50–80 kWh; a lecke 60 kWh-val számol. -->
- villanyautó akkumulátora: 60 kWh
<!-- forrás (az alábbiakra): levezetett szám (2026-12-07): a 3–5. lépés modellje szerint napnyugtától (20:44) napkeltéig (4:46) a fogyasztás és Paks + a többi hazai erőmű különbsége összesen 21,7 GWh; 21,7 GWh / 60 kWh = 362 ezer autó. A lecke ugyanezt számolja (L.checks). Szivattyús tározós erőmű: Magyarországon nem működik (a prédikálószéki tervezett tározó nem épült meg – Tenczer Gábor, 2016, erdorezervatum.hu; az Ember szerint a hazai vízerőművek összesen 0,06 GW-osak) – részben ellenőrzött, lektor nézze meg. -->
- éjszakai hiány: kb. 22 GWh (modell)
- autók száma: kb. 360 ezer (modell)

## 8. Te vagy a rendszerirányító
Most te döntesz: napelem, akkumulátor, és mennyi esti fogyasztás kerül délre? ==Figyeld: hány órán át kell gáz vagy import, és mennyi déli többlet marad?==

> megjegyzés: Modell: veszteség nélküli akkumulátor.

### Feliratok
- csúszka napelem: Napelemek
- napelem kiírás: # GW
- csúszka akku: Akkumulátor
- akku kiírás: # GWh
- csúszka áthelyezés: Esti fogyasztás délre
- áthelyezés kiírás: # GW
- gomb borús: Borús nap
- kimenet hiány órái: gáz vagy import kell: # órán át
- kimenet hiány: hiány összesen: #
- kimenet többlet: déli többlet: #
- kimenet akku: akkumulátorból: #
- s akku: akkumulátorból
- s akku töltés: akkumulátor tölt
- borús jel: borús nap
- forrás 8: Modell: Ember (2025) · napelem-kapacitás: MEKH (MAVIR-adatok) · napkelte–napnyugta: Budapest, június 21.

### Adatok
<!-- kitalált példa -->
<!-- forrás (az alábbiakra): kerek modellparaméter, a lecke választása: borús napon a derült napi napáram ennyied része. -->
- borús napon: 25 % (modell)

## 9. Összefoglalás: a lánc
Rakd sorba a kártyákat! A sík ország sok napsütése délben bőven ad áramot, éjjel viszont nincs nap, kevés a szél és a víz. ==Ezért éjjel Paks, a gázerőművek és a szomszédok hálózata adja az áramot.== Az urán és a gáz nagy része külföldről jön.

> megjegyzés: Projekt: milyen energiaforrások vannak a településeteken?

### Feliratok
- hely 1: 1.
- hely 2: 2.
- hely 3: 3.
- hely 4: 4.
- hely 5: 5.
- k sík: sík ország, sok napsütés
- k dél: délben sok napáram: többlet
- k éj: éjjel nincs nap, kevés a szél
- k pótol: Paks, gáz és import pótolja
- k háló: a szomszédok hálózata segít
- gomb megoldás: Megoldás
- gomb újra: Újra
- hol cím: Hol van még ilyen?
- hol sor: A ti településeteken: hol van napelem, gázkazán, tűzifa, szélkerék? Mi hazai, és mi jön messziről?

<!--
  Vitatott / bizonytalan pontok:
  - A forrás éve: a terv a 2024-es Ember-adatokkal számolt; a lecke a legfrissebb teljes évet, 2025-öt használja
    (Ember, a fájl dátuma 2026-12-01). A 2025-ös adat még változhat (az Ember a végleges nemzeti statisztikával frissít).
  - A források eltérnek: az import aránya az Ember szerint 18,3 % (9,00 / 49,13 TWh), a MEKH–KSH előzetes adata szerint
    18,5 %, a MAVIR közlése szerint 20,2 % (bruttó forgalomra vetítve). A tt 5–6/14 a MEKH–KSH-számot közli (39,723 TWh
    termelés, atom 40,5 %); kerekítve („kb. 40 %”, „kb. 18 %”) a két lecke ugyanazt mondja, a 2. lépés megjegyzése kimondja,
    miért más a pontos szám.
  - A napelem-kapacitás forrásonként más: MEKH (MAVIR-adat) 8349 MW, pv magazine (MANAP) 8373 MW, Ember 8,18 GW (2025 vége);
    a 2024-es szám is eltér (MAVIR-közlés 7551 MW, MEKH 7257 MW). A lecke a MEKH-számot írja ki „kb.”-kal.
  - A naprekord (6361 MW, 2025. július 1.) sajtóközlés a MAVIR adataira hivatkozva; a MAVIR saját oldalán nem néztük meg.
  - Szivattyús tározós erőmű Magyarországon nincs (részben ellenőrzött).
  - Energiapolitikai állásfoglalás nincs: a lecke nem értékeli Paks II-t, az importfüggőséget és a megújuló-szabályozást; az
    importot a kereskedés természetes részének mutatja.

  Modell-egyszerűsítések és források:
  - Éves mérleg (2. lépés): Ember, CC BY 4.0 – a hazai termelés nettó, a fogyasztás = termelés + nettó import.
  - Egy júniusi nap (3–5., 7–8. lépés): a fogyasztás = (49,13 TWh / 8760 h) × a napi alak (a lista átlagára normálva,
    órák között lineárisan); Paks = 16,09 TWh / 8760 h = 1,84 GW állandó; a többi hazai erőmű (szén, biomassza, szél, víz,
    egyéb) = 5,00 TWh / 8760 h = 0,57 GW állandó (a szél és a szén valójában ingadozik); napelemek = kapacitás × (rekord /
    kapacitás) × sin^1,3 harang napkeltétől napnyugtáig (derült ég, egész ország egy napállással); a maradék hiányt a gáz
    adja 0 és 2,0 GW között, a többit az import; ha többlet van, az export (a valóságban a napelemek egy részét le is
    kapcsolják). Számolás negyedórás lépéssel. Levezetett számok (2026-12-07): déli csúcs 6,36 GW (a rekorddal egyező),
    napi napáram 59 GWh, éjszakai hiány 21,7 GWh, a derült nap exportja kb. 16 GWh, importja kb. 7,9 GWh, a gázerőműveké
    kb. 26 GWh. A modellnap tehát nettó exportőr, az éves mérleg viszont nettó import (18 %): télen, borús napokon és
    éjjel több az import – a lecke ezt a 2. és az 5. lépésben külön mutatja (lektor nézze meg, nem félrevezető-e).
  - 8. lépés: az akkumulátor veszteség nélkül, teljesítménykorlát nélkül tölt a többletből és merít a hiányra; a modell két
    egymás utáni napot számol, és a másodikat mutatja (így az éjféli töltöttség az előző napból jön). Az „esti fogyasztás
    délre” 18 és 23 óra közül ugyanannyi energiát tesz 10 és 15 óra közé. Borús napon a napáram a derült 25 %-a.
  - 7. lépés: a villanyautó-akkumulátor 60 kWh-s példa.
  - Térkép: az ország- és vármegyehatár Natural Earth (közkincs); az erőművek helye kerekített koordináta (GeoNames /
    OpenStreetMap szerint, kézzel); a határvezetékek és a gázvezetékek iránya vázlatos (egy nyíl szomszédonként, egyenlő
    vastagsággal – a valódi megoszlást nem mutatja). A Paks fűtőelemeinek származási országát nem nevezzük meg.
  - Cég- és márkanév nincs; a MAVIR mint rendszerirányító intézmény a „Honnan tudjuk?” kártyán és a forrássorban szerepel.
-->

<!-- Szakmai ellenőrzés: energetikus, dátum: –, ajánlás verziója: – (még nincs lektorálva: a forrásválasztás (Ember ↔ MAVIR ↔ MEKH), a napi modell alakja és a gáz–import felosztás, az export délben, a szivattyús tározó hiánya, a naprekord, az energiapolitikai semlegesség) -->
