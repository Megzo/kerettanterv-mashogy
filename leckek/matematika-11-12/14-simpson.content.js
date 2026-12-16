/* GENERÁLT FÁJL — ne szerkeszd kézzel. Forrás: 14-simpson.md
   Újragenerálás: python3 tools/build_lesson.py leckek/matematika-11-12/14-simpson.md */
window.LESSON_CONTENT = {
 "source": "14-simpson.md",
 "title": "Lehet-e mindkét csoportban jobb, és összesen mégis rosszabb?",
 "titleLine": 1,
 "meta": {
  "subject": "Matematika",
  "grade": "11–12.",
  "topic": "10. Leíró statisztika"
 },
 "steps": [
  {
   "title": "Melyik kezelés sikeresebb?",
   "html": "<p data-src=\"44\"><span class=\"key\">Tippelj előbb!</span> Egy 1986-os brit tanulmány két vesekő-kezelést vetett össze, kezelésenként 350 betegen. Nyílt műtéttel 273 (78 %), bőrön át 289 (83 %) kezelés sikerült. Mi derül ki, ha kőméret szerint is szétválogatjuk a betegeket?</p><p data-src=\"46\">Összesítve B a sikeresebb. De kicsi és nagy kővel is érkeztek – bontsuk szét!</p>",
   "line": 43,
   "words": 46
  },
  {
   "title": "Bontsuk szét kőméret szerint!",
   "html": "<p data-src=\"79\">Válogassuk szét a betegeket: <b>kis kő</b> (2 cm alatt) és <b>nagy kő</b> (2 cm vagy nagyobb, illetve több kő). Kis kőnél A 93 %, B 87 %; nagy kőnél A 73 %, B 69 %. <span class=\"key\">A mindkét csoportban sikeresebb, összesítve mégis B.</span> Ez a <b>Simpson-paradoxon</b>. Az oszlop szélessége a betegek száma.</p>",
   "line": 78,
   "words": 47
  },
  {
   "title": "Az összesített arány súlyozott átlag",
   "html": "<p data-src=\"99\">Az összesített arány a csoportarányok <b>súlyozott átlaga</b>, a súly a csoport részesedése:</p><p class=\"big-fx\" data-src=\"100\"><span class=\"mx\"><i>p</i> = (1 − <i>w</i>) · <i>p</i><sub><i>k</i></sub> + <i>w</i> · <i>p</i><sub><i>n</i></sub></span></p><p data-src=\"101\">A nagy kövűek része (<span class=\"mx\"><i>w</i></span>) A-nál 75 %, B-nél 23 %. <span class=\"key\">A kőméret a választásra és a sikerre is hatott: <b>zavaró tényező</b>.</span></p><p class=\"note\" data-src=\"103\">Nem sorsolták a betegeket (A: 1972–80, B: 1980–85), így ez sem bizonyítja, hogy A jobb.</p>",
   "line": 98,
   "words": 50
  },
  {
   "title": "Tévhit: a súly nem számít?",
   "html": "<p data-src=\"124\">Húzd a csúszkát: B betegeinek hányad része legyen nagy kövű? B csoportarányai nem változnak, csak a súlyuk. <span class=\"key\">Ha a nagy kövűek része 48 % fölé nő, összesítve már A a jobb.</span> Azonos összetételnél A biztosan nyer – a vászon be is bizonyítja.</p>",
   "line": 123,
   "words": 40
  },
  {
   "title": "Ki került a mintába?",
   "html": "<p data-src=\"147\"><span class=\"key\">Tippelj előbb!</span> Kitalált város, 50 000 lakos: legyen-e autómentes a főtér? Melyik minta becsül jobban?</p><p data-src=\"149\">A parkolóházban csak autósokat kérdezünk, ők ritkábban mondanak igent. <span class=\"key\">A torzított minta hiába nagy, mindig ugyanarra téved.</span> A <b>reprezentatív minta</b> a sokaság kicsinyített mása: véletlen sorsolással érhető el.</p>",
   "line": 146,
   "words": 42
  },
  {
   "title": "Két csoport egy tengelyen: a sodrófa",
   "html": "<p data-src=\"186\">Kitalált adat: 15–15 beteg kórházi napjai. A <b>sodrófa diagram</b> (box-plot) öt számot mutat: legkisebb, <span class=\"mx\"><i>Q</i><sub>1</sub></span>, medián, <span class=\"mx\"><i>Q</i><sub>3</sub></span>, legnagyobb. A doboz <span class=\"mx\"><i>Q</i><sub>1</sub></span>-től <span class=\"mx\"><i>Q</i><sub>3</sub></span>-ig tart. <b>Kiugró adat</b>, ami <span class=\"mx\"><i>Q</i><sub>3</sub></span>-nál több mint <span class=\"mx\">1,5 · (<i>Q</i><sub>3</sub> − <i>Q</i><sub>1</sub>)</span>-gyel nagyobb (vagy <span class=\"mx\"><i>Q</i><sub>1</sub></span>-nél ennyivel kisebb). <span class=\"key\">B mediánja (6 nap) kisebb A legkisebb értékénél (9 nap).</span> Húzd a csúszkát!</p>",
   "line": 185,
   "words": 46
  },
  {
   "title": "Ugyanaz az adat, más keretben",
   "html": "<p data-src=\"221\">Négy főcím ugyanabból az adatból – mind igaz. <span class=\"key\">„78 % sikeres” és „22 % sikertelen” ugyanaz, mégis másképp hat.</span> A „21 %-kal kevesebb kudarc” arányos változás, a különbség csak 4,6 <b>százalékpont</b>. Kattints a főcímekre: mit hallgatnak el?</p>",
   "line": 220,
   "words": 34
  },
  {
   "title": "Összefoglalás",
   "html": "<ul><li data-src=\"254\"><b>Bontsd fel:</b> az összesített arány a csoportarányok súlyozott átlaga.</li><li data-src=\"255\"><b>Nézd a súlyokat:</b> más összetételnél az összesítés megfordulhat (<b>Simpson-paradoxon</b>).</li><li data-src=\"256\"><b>Ki került a mintába?</b> A torzított minta nagyban is téved.</li><li data-src=\"257\"><b>Két csoport:</b> sodrófa – medián, kvartilisek, kiugró adat.</li><li data-src=\"258\"><span class=\"key\">Kérdezd meg: mihez képest, kik közül, milyen keretben?</span></li></ul>",
   "line": 253,
   "words": 43
  }
 ],
 "labels": {
  "tippelj felirat": "Tippelj!",
  "kísérlet felirat": "megnézzük",
  "magyarázat felirat": "magyarázat",
  "a te tipped felirat": "a te tipped",
  "jó tipp felirat": "Jó tipp! Nézzük meg!",
  "rossz tipp felirat": "Sokan gondolják így – nézzük meg!",
  "kitalált bélyeg": "kitalált adat",
  "szimuláció bélyeg": "szimuláció",
  "bizonyítás bélyeg": "bizonyítás",
  "A kezelés": "A: nyílt műtét",
  "B kezelés": "B: bőrön át végzett műtét",
  "betegek tengely": "betegek",
  "kis kő": "kis kő (2 cm alatt)",
  "nagy kő": "nagy kő (2 cm vagy több kő)",
  "forrás felirat": "valós adat: Charig és mtsai, BMJ, 1986",
  "összesen felirat": "összesített arány",
  "tipp kérdés": "Mit mutat a kőméret szerinti bontás?",
  "tipp kérdés 2": "Kis és nagy kőnél külön-külön melyik a sikeresebb?",
  "mindkettő B tipp": "mindkettőnél B",
  "mindkettő A tipp": "mindkettőnél A",
  "vegyes tipp": "az egyiknél A, a másiknál B",
  "sikeres sablon": "# / # sikeres",
  "cím 2": "Kőméret szerint bontva",
  "mindkét csoport": "mindkét csoportban A sikeresebb",
  "összesítve B": "összesítve mégis B",
  "sor kis kő": "kis kő",
  "sor nagy kő": "nagy kő",
  "sor összesen": "összesen",
  "cím 3": "Súlyozott átlag: a szint kiegyenlítődik",
  "kiegyenlítés gomb": "kiegyenlítés újra",
  "súly képlet": "p = (1 − w) · p_k + w · p_n",
  "zavaró tényező": "zavaró tényező: a kő mérete",
  "kezelés csomópont": "melyik kezelést kapja",
  "siker csomópont": "sikeres-e",
  "kérdés él": "?",
  "cím 4": "Mitől fordul meg az összesítés?",
  "tévhit": "„Ami mindkét csoportban jobb, összesen is jobb.”",
  "cáfolat": "Hamis: az összesítés a súlyoktól is függ.",
  "súly csúszka": "B-nél a nagy kövűek része",
  "mint A gomb": "olyan összetétel, mint A-nál",
  "eredeti gomb": "eredeti adat",
  "A összetétele": "A összetétele",
  "összesítve A jobb": "összesítve A a sikeresebb",
  "összesítve B jobb": "összesítve B a sikeresebb",
  "bizonyítás feltétel": "Ha mindkét kezelésnél ugyanannyi a nagy kövűek része (w):",
  "bizonyítás képlet": "p_A − p_B = (1 − w) · (a_k − b_k) + w · (a_n − b_n) > 0",
  "bizonyítás indok": "hiszen `a_k > b_k` és `a_n > b_n`: A mindkét csoportban jobb.",
  "tipp 5 kérdés": "# lakos: legyen autómentes a főtér?",
  "tipp 5 kérdés 2": "Melyik minta becsüli jobban az igenek arányát?",
  "parkolóház tipp": "# fő a parkolóházban",
  "véletlen tipp": "# sorsolt lakos",
  "egyforma tipp": "egyformán jók",
  "város cím": "a város: minden pötty # lakos",
  "autósok keret": "autóval járók (#)",
  "többiek keret": "a többiek",
  "igen felirat": "igen",
  "nem felirat": "nem",
  "parkolóház sor": "parkolóház, # fő – # minta",
  "véletlen sor": "véletlen, # fő – # minta",
  "valódi felirat": "valódi arány: #",
  "becslés tengely": "igenek aránya a mintában (%)",
  "minta csúszka": "a véletlen minta nagysága",
  "új minták gomb": "új minták",
  "cím 6": "Hány napot töltöttek kórházban?",
  "napok tengely": "kórházban töltött napok",
  "B csúszka": "B: a leghosszabb ápolás (nap)",
  "kiugró felirat": "kiugró adat",
  "határ sablon": "határ: #",
  "jelmagyarázat cím": "Így olvasd:",
  "jel legkisebb": "legkisebb",
  "jel Q1": "Q₁",
  "jel medián": "medián",
  "jel Q3": "Q₃",
  "jel legnagyobb": "legnagyobb",
  "jel átlag": "átlag",
  "stat sablon A": "A: medián # · terjedelem # · átlag # · szórás #",
  "stat sablon B": "B: medián # · terjedelem # · átlag # · szórás #",
  "cím 7": "Mit mond, és mit hallgat el?",
  "főcím 1 gomb": "1. főcím",
  "főcím 2 gomb": "2. főcím",
  "főcím 3 gomb": "3. főcím",
  "főcím 4 gomb": "4. főcím",
  "főcím 1": "„B: # sikeres, A: csak #!”",
  "főcím 2": "„A nyílt műtétek #-a sikertelen!”",
  "főcím 3": "„B-vel #-kal kevesebb a kudarc!”",
  "főcím 4": "„Kőméret szerint A mindkét csoportban jobb.”",
  "használ 1": "igaz: az összesített arányok",
  "használ 2": "igaz: ugyanez másképp: # sikeres",
  "használ 3": "igaz: # helyett # kudarc",
  "használ 4": "igaz: mindkét kőméretnél A aránya nagyobb",
  "elhallgat 1": "elhallgatja: kőméret szerint A a jobb",
  "elhallgat 2": "elhallgatja: a 78 % sikert",
  "elhallgat 3": "elhallgatja: ez csak # százalékpont",
  "elhallgat 4": "elhallgatja: a betegeket nem sorsolták",
  "tábla kudarc": "sikertelen",
  "waffle felirat": "minden négyzet egy beteg – zöld: sikeres, piros: sikertelen",
  "össz A": "A",
  "össz B": "B",
  "össz 1 cím": "Bontsd fel!",
  "össz 1 sor": "összesen = súlyozott átlag",
  "össz 2 cím": "Nézd a súlyokat!",
  "össz 2 sor": "más összetétel → megfordulhat",
  "össz 3 cím": "Ki került a mintába?",
  "össz 3 sor": "torzított minta: nagyban is téved",
  "össz 4 cím": "Két csoport: sodrófa",
  "össz 4 sor": "medián, kvartilis, kiugró adat",
  "össz 5 cím": "Milyen keretben?",
  "össz 5 sor": "78 % sikeres = 22 % sikertelen"
 },
 "data": {
  "betegek kezelésenként": {
   "v": 350.0,
   "u": "",
   "d": 0
  },
  "A kis kő betegek": {
   "v": 87.0,
   "u": "",
   "d": 0
  },
  "A kis kő sikeres": {
   "v": 81.0,
   "u": "",
   "d": 0
  },
  "A nagy kő betegek": {
   "v": 263.0,
   "u": "",
   "d": 0
  },
  "A nagy kő sikeres": {
   "v": 192.0,
   "u": "",
   "d": 0
  },
  "B kis kő betegek": {
   "v": 270.0,
   "u": "",
   "d": 0
  },
  "B kis kő sikeres": {
   "v": 234.0,
   "u": "",
   "d": 0
  },
  "B nagy kő betegek": {
   "v": 80.0,
   "u": "",
   "d": 0
  },
  "B nagy kő sikeres": {
   "v": 55.0,
   "u": "",
   "d": 0
  },
  "A sikeres összesen": {
   "v": 273.0,
   "u": "",
   "d": 0
  },
  "B sikeres összesen": {
   "v": 289.0,
   "u": "",
   "d": 0
  },
  "A aránya összesen": {
   "v": 78.0,
   "u": "%",
   "d": 0
  },
  "B aránya összesen": {
   "v": 83.0,
   "u": "%",
   "d": 0
  },
  "A kis kő aránya": {
   "v": 93.0,
   "u": "%",
   "d": 0
  },
  "B kis kő aránya": {
   "v": 87.0,
   "u": "%",
   "d": 0
  },
  "A nagy kő aránya": {
   "v": 73.0,
   "u": "%",
   "d": 0
  },
  "B nagy kő aránya": {
   "v": 69.0,
   "u": "%",
   "d": 0
  },
  "A nagy kő része": {
   "v": 75.0,
   "u": "%",
   "d": 0
  },
  "B nagy kő része": {
   "v": 23.0,
   "u": "%",
   "d": 0
  },
  "fordulópont": {
   "v": 48.0,
   "u": "%",
   "d": 0
  },
  "lakosok": {
   "v": 50000.0,
   "u": "",
   "d": 0
  },
  "autósok része": {
   "v": 50.0,
   "u": "%",
   "d": 0
  },
  "igen az autósok közt": {
   "v": 35.0,
   "u": "%",
   "d": 0
  },
  "igen a többiek közt": {
   "v": 75.0,
   "u": "%",
   "d": 0
  },
  "valódi arány": {
   "v": 55.0,
   "u": "%",
   "d": 0
  },
  "parkolóházi minta": {
   "v": 5000.0,
   "u": "",
   "d": 0
  },
  "véletlen minta": {
   "v": 500.0,
   "u": "",
   "d": 0
  },
  "ismétlések": {
   "v": 20.0,
   "u": "",
   "d": 0
  },
  "A kórházi napok": {
   "t": "list",
   "v": [
    9.0,
    11.0,
    12.0,
    13.0,
    13.0,
    14.0,
    15.0,
    15.0,
    16.0,
    17.0,
    18.0,
    19.0,
    21.0,
    23.0,
    26.0
   ],
   "u": "",
   "d": 0,
   "s": "9; 11; 12; 13; 13; 14; 15; 15; 16; 17; 18; 19; 21; 23; 26"
  },
  "B kórházi napok": {
   "t": "list",
   "v": [
    3.0,
    4.0,
    4.0,
    5.0,
    5.0,
    5.0,
    6.0,
    6.0,
    6.0,
    7.0,
    7.0,
    8.0,
    9.0,
    10.0,
    21.0
   ],
   "u": "",
   "d": 0,
   "s": "3; 4; 4; 5; 5; 5; 6; 6; 6; 7; 7; 8; 9; 10; 21"
  },
  "kiugró szorzó": {
   "v": 1.5,
   "u": "",
   "d": 1
  },
  "B medián": {
   "v": 6.0,
   "u": "nap",
   "d": 0
  },
  "A legkisebb": {
   "v": 9.0,
   "u": "nap",
   "d": 0
  },
  "A sikertelen": {
   "v": 22.0,
   "u": "%",
   "d": 0
  },
  "B sikertelen": {
   "v": 17.4,
   "u": "%",
   "d": 1
  },
  "különbség százalékpontban": {
   "v": 4.6,
   "u": "",
   "d": 1
  },
  "kudarc csökkenése": {
   "v": 21.0,
   "u": "%",
   "d": 0
  }
 },
 "src": {
  "betegek kezelésenként": 58,
  "A kis kő betegek": 59,
  "A kis kő sikeres": 60,
  "A nagy kő betegek": 61,
  "A nagy kő sikeres": 62,
  "B kis kő betegek": 63,
  "B kis kő sikeres": 64,
  "B nagy kő betegek": 65,
  "B nagy kő sikeres": 66,
  "A sikeres összesen": 67,
  "B sikeres összesen": 68,
  "A aránya összesen": 69,
  "B aránya összesen": 70,
  "A kis kő aránya": 91,
  "B kis kő aránya": 92,
  "A nagy kő aránya": 93,
  "B nagy kő aránya": 94,
  "A nagy kő része": 116,
  "B nagy kő része": 117,
  "fordulópont": 142,
  "lakosok": 171,
  "autósok része": 172,
  "igen az autósok közt": 173,
  "igen a többiek közt": 174,
  "valódi arány": 175,
  "parkolóházi minta": 176,
  "véletlen minta": 177,
  "ismétlések": 178,
  "A kórházi napok": 206,
  "B kórházi napok": 207,
  "kiugró szorzó": 208,
  "B medián": 209,
  "A legkisebb": 210,
  "A sikertelen": 246,
  "B sikertelen": 247,
  "különbség százalékpontban": 248,
  "kudarc csökkenése": 249,
  "tippelj felirat": 26,
  "kísérlet felirat": 27,
  "magyarázat felirat": 28,
  "a te tipped felirat": 29,
  "jó tipp felirat": 30,
  "rossz tipp felirat": 31,
  "kitalált bélyeg": 32,
  "szimuláció bélyeg": 33,
  "bizonyítás bélyeg": 34,
  "A kezelés": 35,
  "B kezelés": 36,
  "betegek tengely": 37,
  "kis kő": 38,
  "nagy kő": 39,
  "forrás felirat": 40,
  "összesen felirat": 41,
  "tipp kérdés": 49,
  "tipp kérdés 2": 50,
  "mindkettő B tipp": 51,
  "mindkettő A tipp": 52,
  "vegyes tipp": 53,
  "sikeres sablon": 54,
  "cím 2": 82,
  "mindkét csoport": 83,
  "összesítve B": 84,
  "sor kis kő": 85,
  "sor nagy kő": 86,
  "sor összesen": 87,
  "cím 3": 106,
  "kiegyenlítés gomb": 107,
  "súly képlet": 108,
  "zavaró tényező": 109,
  "kezelés csomópont": 110,
  "siker csomópont": 111,
  "kérdés él": 112,
  "cím 4": 127,
  "tévhit": 128,
  "cáfolat": 129,
  "súly csúszka": 130,
  "mint A gomb": 131,
  "eredeti gomb": 132,
  "A összetétele": 133,
  "összesítve A jobb": 134,
  "összesítve B jobb": 135,
  "bizonyítás feltétel": 136,
  "bizonyítás képlet": 137,
  "bizonyítás indok": 138,
  "tipp 5 kérdés": 152,
  "tipp 5 kérdés 2": 153,
  "parkolóház tipp": 154,
  "véletlen tipp": 155,
  "egyforma tipp": 156,
  "város cím": 157,
  "autósok keret": 158,
  "többiek keret": 159,
  "igen felirat": 160,
  "nem felirat": 161,
  "parkolóház sor": 162,
  "véletlen sor": 163,
  "valódi felirat": 164,
  "becslés tengely": 165,
  "minta csúszka": 166,
  "új minták gomb": 167,
  "cím 6": 189,
  "napok tengely": 190,
  "B csúszka": 191,
  "kiugró felirat": 192,
  "határ sablon": 193,
  "jelmagyarázat cím": 194,
  "jel legkisebb": 195,
  "jel Q1": 196,
  "jel medián": 197,
  "jel Q3": 198,
  "jel legnagyobb": 199,
  "jel átlag": 200,
  "stat sablon A": 201,
  "stat sablon B": 202,
  "cím 7": 224,
  "főcím 1 gomb": 225,
  "főcím 2 gomb": 226,
  "főcím 3 gomb": 227,
  "főcím 4 gomb": 228,
  "főcím 1": 229,
  "főcím 2": 230,
  "főcím 3": 231,
  "főcím 4": 232,
  "használ 1": 233,
  "használ 2": 234,
  "használ 3": 235,
  "használ 4": 236,
  "elhallgat 1": 237,
  "elhallgat 2": 238,
  "elhallgat 3": 239,
  "elhallgat 4": 240,
  "tábla kudarc": 241,
  "waffle felirat": 242,
  "össz A": 261,
  "össz B": 262,
  "össz 1 cím": 263,
  "össz 1 sor": 264,
  "össz 2 cím": 265,
  "össz 2 sor": 266,
  "össz 3 cím": 267,
  "össz 3 sor": 268,
  "össz 4 cím": 269,
  "össz 4 sor": 270,
  "össz 5 cím": 271,
  "össz 5 sor": 272
 }
};
