# Miért nem üt ki elektront a legerősebb vörös fény sem? – a fényelektromos jelenség
tantárgy: Fizika · évfolyam: 9–10. · témakör: 13. Az atomok és a fény

<!--
  Tanári szerkesztés: csak a kettőspont UTÁNI részt írd át!
  A kulcs (a kettőspont előtti rész) a lecke kódjához köt, azt ne változtasd.
  Újragenerálás: python3 tools/build_lesson.py leckek/fizika-9-10/10-fotoeffektus.md

  Modell és egyszerűsítések:
  - A fotonok véletlen időpontokban (Poisson-folyamat, rögzített seed) érkeznek; az intenzitás
    a beérkezési gyakoriság. Egy rajzolt foton / elektron sok milliárdot jelöl.
  - A modellben minden küszöb fölötti foton kilök egy elektront (a valóságban csak kis hányaduk:
    a kvantumhatásfok fémeknél jóval 1 % alatt van). A panel ezt kimondja (6. lépés).
  - Az elektronok mozgási energiája a legnagyobb lehetséges érték (a felszíni elektronoké);
    a mélyebbről jövők lassabbak. Sebesség: v = √(2 · E_k / m_e), nemrelativisztikus.
  - Az elektroszkóp vázlat; a mutató kitérése a töltéssel arányos (modell).
  - A kamera-érzékelőnél belső fényelektromos jelenség: az elektron a szilíciumban marad.
    A színszűrőket (Bayer-mintázat) a lecke nem tárgyalja: fekete-fehér érzékelő.
-->

## Közös
### Feliratok
- modell: modell
- vázlat: vázlat
- cinklemez: cinklemez
- elektroszkóp: elektroszkóp
- uv nem látható: UV – szemmel nem látható
- foton energiája: egy foton energiája
- kilépési munka sáv: kilépési munka (cink)
- kilépett elektronok: kilépett elektronok
- elektron sebessége: egy elektron sebessége
- nem lép ki: nem lép ki elektron
- pötty jelentése: 1 pötty = sok milliárd részecske
- tengely f: `f` (10^14 Hz)
- tengely E_k: `E_k` (eV)
- cink: cink
- nátrium: nátrium
- cézium: cézium

### Adatok
<!-- forrás (az alábbiakra): CODATA 2018 (NIST, physics.nist.gov/constants), lekérdezve: 2026-12-02.
     A h, e, c értéke 2019 óta definíció szerint pontos; itt négy értékes jegyre kerekítve. -->
- Planck-állandó: 6,626 · 10^−34 J·s
- elektronvolt: 1,602 · 10^−19 J
- fénysebesség: 3,00 · 10^8 m/s
- hc szorzat: 1240 eV·nm
- elektron tömege: 9,109 · 10^−31 kg
<!-- Kilépési munkák: CRC Handbook of Chemistry and Physics, „Electron work function of the elements”
     (polikristályos minta): Zn 4,33 eV, Na 2,36 eV, Cs 2,14 eV; tankönyvi kerekítéssel 4,3 / 2,3 / 2,1 eV.
     A mért érték a felület tisztaságától függ, ezért „≈”. -->
- cink kilépési munkája: 4,3 eV
- nátrium kilépési munkája: 2,3 eV
- cézium kilépési munkája: 2,1 eV

## 1. Tippelj előbb!
Egy cinklemezt **negatívan** feltöltünk: a többlet-elektronoktól az elektroszkóp mutatója kitér. Két lámpád van: egy **nagyon erős vörös** reflektor és egy **gyenge UV-lámpa**. ==Melyik üt ki elektronokat a lemezből?== Ha elektronok távoznak, a mutató visszaesik.

> megjegyzés: Szavazzatok, mielőtt továbbléptek! A tipp a gombbal rögzül.

### Feliratok
- kérdés: Melyik üt ki elektront?
- lámpa A: A: nagyon erős vörös
- lámpa B: B: gyenge UV
- tipp A gomb: A: az erős vörös
- tipp B gomb: B: a gyenge UV
- tipped: a tipped:
- még nincs tipp: válassz a gombokkal!

## 2. Hallwachs kísérlete
1888-ban Wilhelm Hallwachs UV-fénnyel világított meg egy negatív cinklemezt. A mutató **lassan visszaesett**: ==a fény elektronokat lök ki a fémből.== Ez a **fényelektromos jelenség**. Pozitív lemeznél a mutató nem mozdul: a kilépő elektronokat a lemez visszahúzza.

> megjegyzés: Az UV-fény árt a szemnek és a bőrnek – ne próbáld ki otthon!

### Feliratok
- előjel gomb: pozitív / negatív lemez
- újra gomb: töltsd fel újra
- visszahúzza: a + lemez visszahúzza őket

### Adatok
<!-- Kisnyomású higanygőzlámpa fő vonala (germicid lámpa): 253,7 nm. -->
- UV-lámpa hullámhossza: 254 nm

## 3. Tévhit: csak erősebb fény kell
„Ha kevés a vörös fény, tekerjük fel!” Húzd a csúszkát: a fotonok sűrűbben jönnek, de ==egyetlen elektron sem lép ki==, akármeddig vársz. Pedig a reflektor sokkal több energiát szór a lemezre, mint az UV-lámpa. A fény hullámképe ezt nem magyarázza meg.

### Feliratok
- erősség csúszka: a lámpa erőssége
- tipp jó: a tipped bejött!
- tipp rossz: a tipped nem jött be
- nem tippeltél: nem tippeltél
- várj: vársz és vársz…

### Adatok
- vörös lámpa hullámhossza: 700 nm

## 4. Einstein: a fény adagokban jön
Einstein 1905-ben azt mondta: a fény energiája **adagokban**, fotonokban érkezik. Egy foton energiája a frekvenciától függ:

képlet: `E = h * f`

ahol `h` a Planck-állandó. ==Rövidebb hullámhossz – nagyobb frekvencia – nagyobb energia.== A foton nem kis golyó: nincs tömege.

### Feliratok
- hullámhossz csúszka: hullámhossz
- foton felirat: egy foton (hullámcsomag)
- nem golyó: nem golyó – nincs tömege
- tengely λ: λ (nm)
- tengely E: E (eV)
- vörös: vörös
- zöld: zöld
- ibolya: ibolya
- UV: UV

### Adatok
- zöld fény hullámhossza: 530 nm
- ibolya fény hullámhossza: 400 nm
- látható tartomány alja: 380 nm
- látható tartomány teteje: 750 nm
- kezdő hullámhossz: 530 nm

## 5. Kilépési munka: a küszöb
A fém fogva tartja az elektront; kiszabadításához legalább `W_ki` energia, a **kilépési munka** kell. Egy foton egyetlen elektronnak adja át az energiáját. Ha `h * f < W_ki`, az elektron bent marad. A maradékból mozgási energia lesz:

képlet: `E_k = h * f - W_ki`

==Hogy kilép-e, a frekvencia dönti el.==

### Feliratok
- fém: cink (fém)
- kilépés szintje: kilépéshez szükséges szint
- W_ki felirat: W_ki
- E_k felirat: E_k
- foton nyíl: h · f
- küszöb: küszöb

## 6. Erősebb fény = több foton
Most UV-vel világítunk, és erősítjük a lámpát. Kétszer erősebb fény **kétszer annyi** fotont hoz másodpercenként, ezért kétszer annyi elektron lép ki. ==A sebességük viszont nem változik==: azt egy foton energiája szabja meg. A modellben minden foton kilök egy elektront; a valóságban csak kis hányaduk.

### Feliratok
- fotonok másodpercenként: fotonok / s
- elektronok másodpercenként: elektronok / s
- mindig ugyanannyi: ugyanakkora, bármilyen erős a fény

## 7. Más fém, más küszöb
A cink elektronjait csak UV szabadítja ki, a céziumét már a sárga fény is. Válassz fémet, és mozgasd a hullámhosszt! A pontok **egyenesre** esnek, és ==a három egyenes párhuzamos==: a meredekségük mindig `h`. A tengelymetszet a küszöbfrekvencia.

### Feliratok
- szimulált mérés: szimulált mérés
- meredekség: meredekség
- egyenlő h: ez épp h
- fém gomb cink: cink
- fém gomb nátrium: nátrium
- fém gomb cézium: cézium

### Adatok
- sárga fény hullámhossza: 580 nm

## 8. A digitális fényképezőgép
A kamera érzékelőjében minden pixel egy kis szilíciumcella. A beérkező foton egy elektront szabadít fel benne – ez **belső** fényelektromos jelenség, az elektron a kristályban marad. A pixel ==megszámolja az elektronokat==. Kevés fénynél a kép szemcsés, mert a fotonok véletlenszerűen érkeznek.

### Feliratok
- expozíció csúszka: expozíció (beérkező fotonok)
- érzékelő: érzékelő – 32 × 20 pixel
- egy pixel: egy pixel nagyítva
- számláló: elektron a pixelben
- szilícium elég: szilíciumban ≈ 1,1 eV is elég
- beérkezett fotonok: beérkezett fotonok

### Adatok
<!-- A szilícium tiltott sávja szobahőmérsékleten 1,12 eV (≈ 1107 nm) – minden látható foton elég hozzá. -->
- szilícium küszöbenergiája: 1,1 eV

## 9. Összefoglalás
- A fény **fotonokban** érkezik; egy foton energiája `E = h * f`.
- Elektron csak akkor lép ki, ha `h * f >= W_ki`: ==a frekvencia dönt, nem az erősség.==
- Erősebb fény: **több** elektron, nem gyorsabb.
- A fény hullám is, részecske is: a két kép **együtt** írja le.

### Feliratok
- össz foton: fény = fotonok, `E = h * f`
- össz küszöb: kilép, ha `h * f >= W_ki`
- össz erősség: erősebb fény: több elektron
- össz sebesség: nem gyorsabb elektron
- össz kettős: hullám is, részecske is
- össz kamera: a kamera fotonokat számol

<!-- Fizikai ellenőrzés: hc = h · c / e = 1239,84 eV·nm (CODATA 2018), a leckében 1240 eV·nm.
  Fotonenergiák (E = hc/λ): 700 nm → 1,77 eV · 580 nm → 2,14 eV · 530 nm → 2,34 eV · 400 nm → 3,10 eV ·
  254 nm → 4,88 eV · 200 nm → 6,20 eV. Küszöbök (λ_0 = hc/W_ki): cink 288 nm (f_0 ≈ 10,4 · 10^14 Hz),
  nátrium 539 nm, cézium 590 nm. 254 nm-en cinkre E_k ≈ 0,58 eV, v = √(2 · E_k / m_e) ≈ 452 km/s.
  Meredekség: h / e ≈ 4,136 · 10^−15 eV·s. A lecke L.checks() ugyanezeket számolja újra.
  Ellenőrizve Pythonnal, 2026-12-02. -->
