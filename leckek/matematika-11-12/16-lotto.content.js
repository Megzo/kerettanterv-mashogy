/* GENERÁLT FÁJL — ne szerkeszd kézzel. Forrás: 16-lotto.md
   Újragenerálás: python3 tools/build_lesson.py leckek/matematika-11-12/16-lotto.md */
window.LESSON_CONTENT = {
 "source": "16-lotto.md",
 "title": "Megéri-e lottózni? – Laplace-modell, visszatevéses és visszatevés nélküli mintavétel, várható érték, biztosítás",
 "titleLine": 1,
 "meta": {
  "subject": "Matematika",
  "grade": "11–12.",
  "topic": "11. Valószínűség-számítás"
 },
 "steps": [
  {
   "title": "Hány szelvény van?",
   "html": "<p data-src=\"56\">Az ötöslottón 90 számból 5 számot húznak ki, és te is 5 számot jelölsz meg. <span class=\"key\">Szerinted hányféle szelvényt lehet kitölteni?</span> Tippelj!</p><p data-src=\"58\">Pontosan 43 949 268. Ha mindegyik egy 1 mm oldalú négyzet lenne, egymás mellé ragasztva egy 6,63 m oldalú falat borítanának be. A te szelvényed ebből egyetlen pötty.</p>",
   "line": 55,
   "words": 45
  },
  {
   "title": "A Laplace-modell",
   "html": "<p data-src=\"85\"><b>Klasszikus valószínűségi modell:</b> ha minden kimenetel egyformán valószínű, <span class=\"mx\"><i>P</i> =</span> kedvező esetek : összes eset (<b>Laplace-képlet</b>). Sorrendben <span class=\"mx\">90 · 89 · 88 · 87 · 86 =</span> 5 273 912 160 húzás van, de egy ötös <span class=\"mx\">5! =</span> 120-féle sorrendben jöhet. Így (90 alatt az 5) = 43 949 268. <span class=\"key\">Az 1, 2, 3, 4, 5 is csak egy ezek közül.</span></p><p class=\"note\" data-src=\"87\"><b>Binomiális együttható:</b> (n alatt a k) – ennyiféleképpen választhatsz <span class=\"mx\"><i>k</i></span> elemet <span class=\"mx\"><i>n</i></span> közül.</p>",
   "line": 84,
   "words": 55
  },
  {
   "title": "Hány találat? – visszatevés nélkül",
   "html": "<p data-src=\"107\">Az urnában 5 piros golyó a te számod, 85 szürke a többi. <span class=\"mx\"><i>k</i></span> találathoz <span class=\"mx\"><i>k</i></span> pirosat választunk az 5-ből és <span class=\"mx\">5 − <i>k</i></span> szürkét a 85-ből: ezek a kedvező esetek. A kihúzott golyó kimarad: ez a <b>visszatevés nélküli mintavétel</b>. <span class=\"key\">Három találat esélye csak 1 : 1231.</span> Húzz sokszor, és vesd össze a mért gyakoriságot a képlettel!</p>",
   "line": 106,
   "words": 53
  },
  {
   "title": "Visszatevéssel?",
   "html": "<p data-src=\"126\">Ha a golyót visszatennénk (<b>visszatevéses mintavétel</b>), minden húzásnál <span class=\"mx\"><span class=\"frac\"><span class=\"fn\">5</span><span class=\"fs\">/</span><span class=\"fd\">90</span></span></span> lenne a piros esélye: <span class=\"mx\"><i>P</i>(<i>k</i>) =</span> (5 alatt a k) · <span class=\"mx\">(<span class=\"frac\"><span class=\"fn\">5</span><span class=\"fs\">/</span><span class=\"fd\">90</span></span>)<sup><i>k</i></sup> · (<span class=\"frac\"><span class=\"fn\">85</span><span class=\"fs\">/</span><span class=\"fd\">90</span></span>)<sup>5 − <i>k</i></sup></span>. Egy szám kétszer is kijöhetne, 90 golyónál 10,7 % eséllyel. <span class=\"key\">Nagy urnánál alig más az eredmény, kis urnánál nagyon.</span> Húzd a csúszkát 10 golyóig!</p>",
   "line": 125,
   "words": 42
  },
  {
   "title": "Mennyit ér egy szelvény?",
   "html": "<p data-src=\"147\">Egy alapjáték ára 500 Ft. <span class=\"key\">Szerinted átlagosan mennyit kapsz vissza belőle nyereményként?</span> Tippelj!</p><p data-src=\"149\">A szabályzat szerint a befizetések 40 %–60 %-át fizetik ki nyereményként. A <b>várható érték</b> a lehetséges értékek valószínűségekkel súlyozott összege: <span class=\"mx\"><i>E</i> = <i>P</i>(2) · <i>n</i><sub>2</sub> + ... + <i>P</i>(5) · <i>n</i><sub>5</sub></span>. 50 % esetén ez 250 Ft. <b>Igazságos</b> a játék, ha a várható nyereség 0 – itt negatív.</p>",
   "line": 146,
   "words": 45
  },
  {
   "title": "Tévhit: „esedékes” számok",
   "html": "<p data-src=\"192\">Tévhit: <span class=\"key\">„Ami régen nem jött ki, az most esedékes.”</span> A golyóknak nincs emlékezetük: minden sorsolás <b>független</b> az előzőktől. A gép 20 000 hetet sorsolt le. A régóta ki nem húzott számok a következő héten is csak <span class=\"mx\"><span class=\"frac\"><span class=\"fn\">5</span><span class=\"fs\">/</span><span class=\"fd\">90</span></span> ≈</span> 5,6 % eséllyel jönnek. A számválasztás mégis számít: a népszerű számokon (pl. születésnapok) több nyertes osztozik.</p>",
   "line": 191,
   "words": 51
  },
  {
   "title": "Biztosítás",
   "html": "<p data-src=\"212\">Kitalált biztosítás: egy háztartást évente 1 % eséllyel ér 2 000 000 Ft kár. A várható kár 20 000 Ft, a díj 25 000 Ft, így a várható érték a biztosítottnak negatív. Tévhit: <span class=\"key\">„negatív várható érték = rossz döntés”.</span> A biztosítás a ritka, nagy veszteséget kicsi, biztos kiadásra cseréli. Megéri-e? Attól függ, mekkora csapást bírnál el.</p>",
   "line": 211,
   "words": 47
  },
  {
   "title": "1000 játékos, 10 év",
   "html": "<p data-src=\"240\">A gép 1000 kitalált játékost 10 évig hetente egy alapjátékkal játszat. A várható érték szerint egy játékos átlagosan 130 000 Ft veszít. <span class=\"key\">A tipikus játékos mégis többet: a várható érték jókora része a főnyeremény, amely szinte senkinek nem jut.</span> Itt az átlag nem a jellemző eredmény.</p><p class=\"note\" data-src=\"242\">Rulett és nagy számok törvénye: matek 9–10., 15. lecke.</p>",
   "line": 239,
   "words": 53
  },
  {
   "title": "Összefoglalás",
   "html": "<ul><li data-src=\"266\"><b>Laplace:</b> egyformán valószínű esetek – kedvező : összes; minden ötös 1 : 43 949 268.</li><li data-src=\"267\"><b>Visszatevés nélkül:</b> (5 alatt a k) · (85 alatt az <span class=\"mx\">5 − <i>k</i></span>) : (90 alatt az 5); <b>vele:</b> a piros esélye minden húzásnál <span class=\"mx\"><span class=\"frac\"><span class=\"fn\">5</span><span class=\"fs\">/</span><span class=\"fd\">90</span></span></span>.</li><li data-src=\"268\"><b>Várható érték:</b> súlyozott átlag; a lottóé a játékosnak negatív.</li><li data-src=\"269\"><b>Kockázat:</b> <span class=\"key\">a döntéshez a várható érték mellett a szóródás is számít</span> – a döntés a tiéd.</li></ul>",
   "line": 265,
   "words": 55
  }
 ],
 "labels": {
  "tippelj felirat": "Tippelj!",
  "kísérlet felirat": "számolás",
  "magyarázat felirat": "magyarázat",
  "a te tipped felirat": "a te tipped",
  "jó tipp felirat": "Jó tipp! Nézzük, miért!",
  "rossz tipp felirat": "Sokan gondolják így – nézzük meg!",
  "kitalált bélyeg": "kitalált adat",
  "modell bélyeg": "modell",
  "mérés bélyeg": "mérés",
  "feltételezett bélyeg": "feltételezett érték",
  "találat sablon": "# találat",
  "te számaid": "a te 5 számod",
  "többi golyó": "a többi 85 szám",
  "új sorozat": "új sorozat",
  "húzás gomb": "húzz 5 golyót",
  "tipp 1 kérdés": "Hányféle ötöslottó-szelvényt lehet kitölteni?",
  "tipp 4 millió": "kb. 4 millió",
  "tipp 44 millió": "kb. 44 millió",
  "tipp 440 millió": "kb. 440 millió",
  "számtábla felirat": "a te szelvényed",
  "összes sablon": "# különböző szelvény",
  "fal sablon": "# m × # m",
  "ember sablon": "# m",
  "egy szelvény felirat": "1 szelvény = 1 mm²",
  "kinagyítva felirat": "kinagyítva",
  "cím 2": "Minden ötös egyformán valószínű",
  "sorrendben sablon": "= # sorrendben",
  "egy ötös sorrendjei": "ugyanaz az öt szám, más sorrendben",
  "sorrendek sablon": "# sorrend → 1 szelvény",
  "tévhit 2": "az 1, 2, 3, 4, 5 ritkábban jön ki?",
  "valójában 2": "nem: minden ötös esélye ugyanannyi",
  "esély sablon": "P = 1 : #",
  "idézet szabályzat": "„Valamennyi sorsolási eredmény egymással megegyező valószínűséggel következhet be.”",
  "idézet forrás": "Ötöslottó Részvételi Szabályzat, 10. § (6)",
  "cím 3": "Hány találatod lesz?",
  "sok húzás gomb": "10 000 húzás",
  "húzások sablon": "# húzás",
  "mért sablon": "mért: # / # húzás",
  "log skála felirat": "logaritmikus skála: osztásonként 100-szoros",
  "várakozás sablon": "heti 1 szelvénnyel átlagosan # évente egy ötös",
  "cím 4": "Visszatevéssel vagy nélküle?",
  "urna csúszka": "golyók az urnában",
  "nélkül gomb": "visszatevés nélkül",
  "vele gomb": "visszatevéssel",
  "nélkül jel": "visszatevés nélkül",
  "vele jel": "visszatevéssel",
  "valószínűség tengely": "valószínűség",
  "golyók sablon": "# golyó, ebből 5 piros",
  "ismétlődés sablon": "ismétlődő szám visszatevéssel: #",
  "öt találat sablon": "5 találat: 1 : # nélküle, 1 : # vele",
  "idézet húzás": "a szabályzat szerint: „az 5 szám kiválasztása visszatevés nélkül történik”",
  "ismétlődő felirat": "ismétlődés!",
  "tipp 2 kérdés": "Egy alapjáték átlagosan mennyit ér vissza nyereményben?",
  "tipp kb 500": "kb. 500 Ft",
  "tipp 200-300": "200–300 Ft",
  "tipp kb 20": "kb. 20 Ft",
  "szelvény sablon": "egy # Ft-os alapjáték",
  "nyeremény rész": "nyereményre",
  "egyéb rész": "nem nyeremény",
  "arány csúszka": "visszafizetési arány",
  "oszlop P": "valószínűség",
  "oszlop nyeremény": "átlagos nyeremény",
  "oszlop szorzat": "P · nyeremény",
  "várható sablon": "várható érték: ≈ # Ft",
  "nyereség sablon": "várható nyereség: ≈ # Ft",
  "modell felirat": "ha a szelvények véletlenszerűek",
  "korhatár felirat": "Szerencsejátékban csak 18 éven felüliek vehetnek részt.",
  "cím 6": "Tévhit: „esedékes” számok",
  "gyakoriság felirat": "a 90 szám gyakorisága",
  "várt felirat": "várt: # alkalom",
  "hét csúszka": "legalább ennyi hete nem jött ki",
  "x tengely 6": "ennyi hete nem húzták ki (legalább)",
  "y tengely 6": "kihúzták a következő héten",
  "elmélet felirat": "elmélet: 5/90 ≈ #",
  "eset sablon": "# esetből # kihúzva: #",
  "tévhit 6": "„most már biztos kijön”",
  "cím 7": "Negatív várható érték – mégis megéri?",
  "nélküle felirat": "biztosítás nélkül",
  "vele felirat": "biztosítással",
  "háztartások felirat": "100 háztartás egy éve",
  "kár sablon": "# Ft kár",
  "díj sablon": "díj: # Ft",
  "várható 7 sablon": "várható: −# Ft",
  "legrosszabb sablon": "legrosszabb: −# Ft",
  "díj csúszka": "éves díj",
  "esély csúszka": "a kár esélye",
  "biztosító sablon": "a biztosítóé átlagosan: # Ft/háztartás",
  "tévhit 7": "negatív várható érték = rossz döntés?",
  "valójában 7": "a nagy veszteség eltűnik",
  "cím 8": "1000 játékos, 10 év",
  "futtat gomb": "lefuttatom",
  "egyenleg tengely": "egyenleg 10 év után (ezer Ft)",
  "játékos tengely": "játékosok",
  "várható jel": "várható érték",
  "átlag jel": "a szimuláció átlaga",
  "játékos sablon": "# játékos",
  "pluszban sablon": "pluszban: # játékos",
  "négyes sablon": "4 találat: # játékos",
  "ötös sablon": "5 találat: # játékos",
  "feltéve sablon": "feltett összeg: # Ft/fő",
  "össz laplace": "Laplace-modell",
  "össz laplace sor": "kedvező : összes",
  "össz laplace sor 2": "minden ötös: 1 : #",
  "össz nélkül": "visszatevés nélkül",
  "össz vele": "visszatevéssel",
  "össz várható": "várható érték",
  "össz várható sor": "500 Ft-ból ≈ # Ft jön vissza",
  "össz várható sor 2": "igazságos: várható nyereség = 0",
  "össz kockázat": "kockázat",
  "össz kockázat sor": "biztosítás: kicsi biztos kiadás",
  "össz kockázat sor 2": "a ritka, nagy veszteség helyett"
 },
 "data": {
  "számok száma": {
   "v": 90.0,
   "u": "",
   "d": 0
  },
  "húzott számok": {
   "v": 5.0,
   "u": "",
   "d": 0
  },
  "szelvény ára": {
   "v": 500.0,
   "u": "Ft",
   "d": 0,
   "yr": 2026,
   "upd": true,
   "s": "500 Ft"
  },
  "összes szelvény": {
   "v": 43949268.0,
   "u": "",
   "d": 0
  },
  "saját számok": {
   "t": "list",
   "v": [
    7.0,
    23.0,
    41.0,
    58.0,
    86.0
   ],
   "u": "",
   "d": 0,
   "s": "7; 23; 41; 58; 86"
  },
  "négyzet oldala": {
   "v": 1.0,
   "u": "mm",
   "d": 0
  },
  "fal oldala": {
   "v": 6.63,
   "u": "m",
   "d": 2
  },
  "ember magassága": {
   "v": 1.7,
   "u": "m",
   "d": 1
  },
  "sorrendben húzás": {
   "v": 5273912160.0,
   "u": "",
   "d": 0
  },
  "sorrendek": {
   "v": 120.0,
   "u": "",
   "d": 0
  },
  "három találat": {
   "v": 1231.0,
   "u": "",
   "d": 0
  },
  "évi sorsolások": {
   "v": 52.0,
   "u": "",
   "d": 0
  },
  "várható évek": {
   "v": 845178.0,
   "u": "év",
   "d": 0
  },
  "ismétlődés": {
   "v": 10.7,
   "u": "%",
   "d": 1
  },
  "arány alsó": {
   "v": 40.0,
   "u": "%",
   "d": 0
  },
  "arány felső": {
   "v": 60.0,
   "u": "%",
   "d": 0
  },
  "feltételezett arány": {
   "v": 50.0,
   "u": "%",
   "d": 0
  },
  "megoszlás 40 %": {
   "t": "list",
   "v": [
    30.0,
    12.0,
    13.0,
    45.0
   ],
   "u": "",
   "d": 0,
   "s": "30; 12; 13; 45"
  },
  "megoszlás 45 %": {
   "t": "list",
   "v": [
    38.0,
    10.5,
    11.5,
    40.0
   ],
   "u": "",
   "d": 1,
   "s": "38; 10,5; 11,5; 40"
  },
  "megoszlás 50 %": {
   "t": "list",
   "v": [
    44.0,
    9.5,
    10.5,
    36.0
   ],
   "u": "",
   "d": 1,
   "s": "44; 9,5; 10,5; 36"
  },
  "megoszlás 55 %": {
   "t": "list",
   "v": [
    49.5,
    8.5,
    9.5,
    32.5
   ],
   "u": "",
   "d": 1,
   "s": "49,5; 8,5; 9,5; 32,5"
  },
  "megoszlás 60 %": {
   "t": "list",
   "v": [
    53.5,
    8.0,
    8.5,
    30.0
   ],
   "u": "",
   "d": 1,
   "s": "53,5; 8; 8,5; 30"
  },
  "várható nyeremény": {
   "v": 250.0,
   "u": "Ft",
   "d": 0
  },
  "szimulált hetek": {
   "v": 20000.0,
   "u": "",
   "d": 0
  },
  "egy szám esélye": {
   "v": 5.6,
   "u": "%",
   "d": 1
  },
  "kár esélye": {
   "v": 1.0,
   "u": "%",
   "d": 0
  },
  "kár összege": {
   "v": 2000000.0,
   "u": "Ft",
   "d": 0
  },
  "éves díj": {
   "v": 25000.0,
   "u": "Ft",
   "d": 0
  },
  "várható kár": {
   "v": 20000.0,
   "u": "Ft",
   "d": 0
  },
  "játékosok": {
   "v": 1000.0,
   "u": "",
   "d": 0
  },
  "évek": {
   "v": 10.0,
   "u": "",
   "d": 0
  },
  "tíz év vesztesége": {
   "v": 130000.0,
   "u": "Ft",
   "d": 0
  }
 },
 "src": {
  "számok száma": 43,
  "húzott számok": 47,
  "szelvény ára": 49,
  "összes szelvény": 73,
  "saját számok": 75,
  "négyzet oldala": 77,
  "fal oldala": 79,
  "ember magassága": 81,
  "sorrendben húzás": 101,
  "sorrendek": 103,
  "három találat": 118,
  "évi sorsolások": 120,
  "várható évek": 122,
  "ismétlődés": 143,
  "arány alsó": 169,
  "arány felső": 173,
  "feltételezett arány": 175,
  "megoszlás 40 %": 177,
  "megoszlás 45 %": 180,
  "megoszlás 50 %": 182,
  "megoszlás 55 %": 184,
  "megoszlás 60 %": 186,
  "várható nyeremény": 188,
  "szimulált hetek": 206,
  "egy szám esélye": 208,
  "kár esélye": 230,
  "kár összege": 232,
  "éves díj": 234,
  "várható kár": 236,
  "játékosok": 258,
  "évek": 260,
  "tíz év vesztesége": 262,
  "tippelj felirat": 26,
  "kísérlet felirat": 27,
  "magyarázat felirat": 28,
  "a te tipped felirat": 29,
  "jó tipp felirat": 30,
  "rossz tipp felirat": 31,
  "kitalált bélyeg": 32,
  "modell bélyeg": 33,
  "mérés bélyeg": 34,
  "feltételezett bélyeg": 35,
  "találat sablon": 36,
  "te számaid": 37,
  "többi golyó": 38,
  "új sorozat": 39,
  "húzás gomb": 40,
  "tipp 1 kérdés": 61,
  "tipp 4 millió": 62,
  "tipp 44 millió": 63,
  "tipp 440 millió": 64,
  "számtábla felirat": 65,
  "összes sablon": 66,
  "fal sablon": 67,
  "ember sablon": 68,
  "egy szelvény felirat": 69,
  "kinagyítva felirat": 70,
  "cím 2": 90,
  "sorrendben sablon": 91,
  "egy ötös sorrendjei": 92,
  "sorrendek sablon": 93,
  "tévhit 2": 94,
  "valójában 2": 95,
  "esély sablon": 96,
  "idézet szabályzat": 97,
  "idézet forrás": 98,
  "cím 3": 110,
  "sok húzás gomb": 111,
  "húzások sablon": 112,
  "mért sablon": 113,
  "log skála felirat": 114,
  "várakozás sablon": 115,
  "cím 4": 129,
  "urna csúszka": 130,
  "nélkül gomb": 131,
  "vele gomb": 132,
  "nélkül jel": 133,
  "vele jel": 134,
  "valószínűség tengely": 135,
  "golyók sablon": 136,
  "ismétlődés sablon": 137,
  "öt találat sablon": 138,
  "idézet húzás": 139,
  "ismétlődő felirat": 140,
  "tipp 2 kérdés": 152,
  "tipp kb 500": 153,
  "tipp 200-300": 154,
  "tipp kb 20": 155,
  "szelvény sablon": 156,
  "nyeremény rész": 157,
  "egyéb rész": 158,
  "arány csúszka": 159,
  "oszlop P": 160,
  "oszlop nyeremény": 161,
  "oszlop szorzat": 162,
  "várható sablon": 163,
  "nyereség sablon": 164,
  "modell felirat": 165,
  "korhatár felirat": 166,
  "cím 6": 195,
  "gyakoriság felirat": 196,
  "várt felirat": 197,
  "hét csúszka": 198,
  "x tengely 6": 199,
  "y tengely 6": 200,
  "elmélet felirat": 201,
  "eset sablon": 202,
  "tévhit 6": 203,
  "cím 7": 215,
  "nélküle felirat": 216,
  "vele felirat": 217,
  "háztartások felirat": 218,
  "kár sablon": 219,
  "díj sablon": 220,
  "várható 7 sablon": 221,
  "legrosszabb sablon": 222,
  "díj csúszka": 223,
  "esély csúszka": 224,
  "biztosító sablon": 225,
  "tévhit 7": 226,
  "valójában 7": 227,
  "cím 8": 245,
  "futtat gomb": 246,
  "egyenleg tengely": 247,
  "játékos tengely": 248,
  "várható jel": 249,
  "átlag jel": 250,
  "játékos sablon": 251,
  "pluszban sablon": 252,
  "négyes sablon": 253,
  "ötös sablon": 254,
  "feltéve sablon": 255,
  "össz laplace": 272,
  "össz laplace sor": 273,
  "össz laplace sor 2": 274,
  "össz nélkül": 275,
  "össz vele": 276,
  "össz várható": 277,
  "össz várható sor": 278,
  "össz várható sor 2": 279,
  "össz kockázat": 280,
  "össz kockázat sor": 281,
  "össz kockázat sor 2": 282
 }
};
