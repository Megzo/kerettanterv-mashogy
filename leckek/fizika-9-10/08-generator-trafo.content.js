/* GENERÁLT FÁJL — ne szerkeszd kézzel. Forrás: 08-generator-trafo.md
   Újragenerálás: python3 tools/build_lesson.py leckek/fizika-9-10/08-generator-trafo.md */
window.LESSON_CONTENT = {
 "source": "08-generator-trafo.md",
 "title": "Hogyan jut el az erőmű árama a konnektorig? – indukció, generátor, transzformátor",
 "titleLine": 1,
 "meta": {
  "subject": "Fizika",
  "grade": "9–10.",
  "topic": "10. Generátorok és motorok"
 },
 "steps": [
  {
   "title": "Tippelj: hogyan lesz a forgásból áram?",
   "html": "<p data-src=\"39\">Az erőműben gőz vagy víz <b>forgat</b> egy tengelyt. A konnektorból mégis <b>áram</b> jön. Mi történik a kettő között?</p><p data-src=\"41\">Válassz egy tippet a gombokkal! <span class=\"key\">A gép belsejét csak utána nyitjuk ki.</span></p><p class=\"note\" data-src=\"43\">Szavaztasd meg az osztályt, mielőtt bárki kattint.</p>",
   "line": 38,
   "words": 37
  },
  {
   "title": "Az áram mágneses mezőt kelt",
   "html": "<p data-src=\"59\">Tekerj drótot egy vasszögre, és kapcsold be az áramot! Az <b>iránytűk</b> kifordulnak: <span class=\"key\">az áram mágneses mezőt kelt</span>, a tekercs elektromágnes lesz.</p><p data-src=\"61\">Fordítsd meg az áramot: az iránytűk is megfordulnak. Kikapcsolva visszaállnak északra.</p><p class=\"note\" data-src=\"63\">Ezen alapul a csengő és a relé.</p>",
   "line": 58,
   "words": 39
  },
  {
   "title": "A motor: áram + mező = erő",
   "html": "<p data-src=\"75\">A mágnes mezejében az árammal átjárt vezetőre <b>erő</b> hat. A keret két oldalán ellentétes irányú erő ébred, ezért <span class=\"key\">a keret forogni kezd</span>.</p><p data-src=\"77\">Félfordulatonként a <b>kommutátor</b> megfordítja az áramot, így a forgás folytatódik.</p><p class=\"big-fx\" data-src=\"79\"><span class=\"mx\"><span class=\"mx\"><i>F</i> = <i>B</i> · <i>I</i> · <i>l</i></span></span></p><p data-src=\"81\">Itt <em>B</em> a mágneses indukció, <em>I</em> az áramerősség, <em>l</em> a vezető hossza.</p>",
   "line": 74,
   "words": 47
  },
  {
   "title": "Fordítva: a változás kelt feszültséget",
   "html": "<p data-src=\"92\">Tolj egy mágnest a tekercsbe! A műszer kitér – de csak, <span class=\"key\">amíg a mágnes mozog</span>. Ha bent áll, a mutató nullán van.</p><p data-src=\"94\">Nem a mágnes <b>jelenléte</b>, hanem a tekercsen átmenő mező <b>változása</b> kelt feszültséget: ez az <b>elektromágneses indukció</b>. Gyorsabb mozgás – nagyobb kitérés.</p><p class=\"note\" data-src=\"96\">Faraday fedezte fel 1831-ben.</p>",
   "line": 91,
   "words": 45
  },
  {
   "title": "A generátor: forgó tekercs",
   "html": "<p data-src=\"108\">A tekercs forog a mágnesek között. Figyeld, hány <b>indukcióvonal</b> megy át rajta!</p><p class=\"big-fx\" data-src=\"110\"><span class=\"mx\"><span class=\"mx\">Φ = <i>B</i> · <i>A</i> · cos <i>α</i></span></span></p><p data-src=\"112\"><span class=\"key\">A feszültség akkor a legnagyobb, amikor épp nem megy át vonal</span>: ekkor változik leggyorsabban a fluxus. Gyorsabb forgás: nagyobb és sűrűbb hullám.</p>",
   "line": 107,
   "words": 37
  },
  {
   "title": "A transzformátor",
   "html": "<p data-src=\"131\">Két tekercs közös vasmagon. Az egyik váltakozó árama <b>változó</b> mezőt kelt, ez a másikban feszültséget indukál.</p><p class=\"big-fx\" data-src=\"133\"><span class=\"mx\"><span class=\"mx\"><i>U</i><sub>1</sub> / <i>U</i><sub>2</sub> = <i>N</i><sub>1</sub> / <i>N</i><sub>2</sub></span></span></p><p data-src=\"135\">Az <em>N</em> a menetszám. <span class=\"key\">A trafó nem termel energiát</span>: ahányszor nő a feszültség, annyiszor csökken az áram. A nagy feszültség életveszélyes!</p>",
   "line": 130,
   "words": 40
  },
  {
   "title": "Miért kell 400 kV?",
   "html": "<p data-src=\"156\">Az erőmű teljesítménye 100 MW. Mivel <span class=\"mx\"><i>P</i> = <i>U</i> · <i>I</i></span>, nagyobb feszültségen <b>kisebb áram</b> is elég.</p><p data-src=\"158\">A vezeték melegedése az áramtól függ:</p><p class=\"big-fx\" data-src=\"160\"><span class=\"mx\"><span class=\"mx\"><i>P</i><sub>veszt</sub> = <i>I</i><sup>2</sup> · <i>R</i></span></span></p><p data-src=\"162\"><span class=\"key\">Huszadannyi áram – négyszázad veszteség!</span> Tévhit tehát, hogy a nagyobb feszültség nagyobb veszteséget okoz. Kapcsolgasd a feszültséget!</p>",
   "line": 155,
   "words": 37
  },
  {
   "title": "Az elektronok nem utaznak",
   "html": "<p data-src=\"185\">Tévhit: az erőmű elektronjai eljutnak a konnektorig. Valójában <span class=\"key\">az elektronok helyben rezegnek</span>, ezredmilliméternyit oda-vissza.</p><p data-src=\"187\">Az energiát a vezeték körüli elektromos és mágneses <b>mező</b> viszi, közel fénysebességgel.</p><p class=\"note\" data-src=\"189\">Az elektronok legnagyobb sebessége itt csak kb. 1 mm/s – egy csiga gyorsabb. Mozgasd a csúszkát!</p>",
   "line": 184,
   "words": 42
  },
  {
   "title": "Összefoglalás",
   "html": "<p data-src=\"207\">Áram → mágneses mező → erő: ez a <b>motor</b>. Változó mező → feszültség: ez az <b>indukció</b>, erre épül a <b>generátor</b>. A <b>trafó</b> a feszültséget alakítja, energiát nem termel.</p><p data-src=\"209\"><span class=\"key\">Nagy feszültségen kis áram folyik, ezért kicsi a vezeték vesztesége.</span> Az elektronok helyben rezegnek, az energiát a mező viszi.</p>",
   "line": 206,
   "words": 44
  }
 ],
 "labels": {
  "modell": "modell",
  "vázlat": "vázlat – nem méretarányos",
  "lassítva": "lassítva",
  "kitalált adat": "kitalált adat",
  "pólus N": "É",
  "pólus S": "D",
  "tekercs": "tekercs",
  "konnektor": "konnektor",
  "erőmű": "erőmű",
  "kérdés": "Hogyan lesz a forgásból áram?",
  "turbina": "turbina",
  "forgó tengely": "forgó tengely",
  "titok": "?",
  "tipp A": "A forgás súrlódással töltést dörzsöl le",
  "tipp B": "Egy erős mágnes magától áramot ad",
  "tipp C": "Mágnes és tekercs mozog egymáshoz képest",
  "a te tipped": "a te tipped",
  "helyes": "helyes",
  "megoldás": "Mozgás + mágnes + tekercs → feszültség",
  "tippelj": "Válassz tippet a panel gombjaival!",
  "áram gomb": "áram be / ki",
  "irány gomb": "áramirány megfordítása",
  "áram be": "áram: BE",
  "áram ki": "áram: KI",
  "iránytű": "iránytű",
  "elem": "elem",
  "észak": "észak",
  "motor gomb": "áram be / ki",
  "erő": "F",
  "mező": "mágneses mező",
  "áram befelé": "áram befelé",
  "áram kifelé": "áram kifelé",
  "keret": "forgó keret (oldalnézet)",
  "lassan be gomb": "lassan be",
  "gyorsan be gomb": "gyorsan be",
  "kihúz gomb": "kihúzás",
  "műszer": "feszültségmérő",
  "mozog": "mozog → van feszültség",
  "áll": "áll → nincs feszültség",
  "mágnes": "mágnes",
  "forgás csúszka": "forgás (fordulat/s)",
  "tengely t": "t (s)",
  "tengely Φ": "Φ (mWb)",
  "tengely U": "U (V)",
  "átmenő vonalak": "átmenő vonal",
  "szög": "α",
  "erőműben": "erőműben:",
  "primer csúszka": "N₁ – első tekercs",
  "szekunder csúszka": "N₂ – második tekercs",
  "vasmag": "vasmag",
  "első tekercs": "első tekercs",
  "második tekercs": "második tekercs",
  "fogyasztó": "fogyasztó",
  "teljesítmény be": "be",
  "teljesítmény ki": "ki",
  "feltranszformál": "feltranszformál",
  "letranszformál": "letranszformál",
  "ideális": "veszteség nélküli modell",
  "20 kV gomb": "20 kV",
  "120 kV gomb": "120 kV",
  "400 kV gomb": "400 kV",
  "feltranszformálás": "feltranszformálás",
  "letranszformálás": "letranszformálás",
  "város": "város",
  "vezeték": "távvezeték",
  "áram a vezetékben": "áram a vezetékben",
  "veszteség": "veszteség (hő)",
  "a teljesítmény": "a szállított teljesítmény",
  "veszteség oszlopok": "veszteség a vezetéken",
  "áram csúszka": "áramerősség a vezetékben",
  "rézvezeték": "rézvezeték (nagyítva)",
  "kitérés": "egy elektron kitérése:",
  "sebesség": "legnagyobb sebessége:",
  "távolság": "erőmű → konnektor:",
  "energia": "energia: a mező viszi →",
  "rezeg": "ide-oda rezeg",
  "össz motor cím": "Motor",
  "össz motor": "áram + mező → erő → forgás",
  "össz gen cím": "Generátor",
  "össz gen": "forgás → változó mező → feszültség",
  "össz trafó cím": "Transzformátor",
  "össz trafó": "feszültség fel, áram le – energia marad",
  "össz vezeték cím": "Távvezeték",
  "össz vezeték": "nagy feszültség → kis áram → kis hő",
  "tanulság": "Az erőmű nem elektront küld, hanem energiát."
 },
 "data": {
  "hálózati frekvencia": {
   "v": 50.0,
   "u": "Hz",
   "d": 0
  },
  "hálózati feszültség": {
   "v": 230.0,
   "u": "V",
   "d": 0
  },
  "csúcsfeszültség": {
   "v": 325.0,
   "u": "V",
   "d": 0
  },
  "generátor fordulatszáma": {
   "v": 3000.0,
   "u": "/perc",
   "d": 0,
   "s": "3000/perc"
  },
  "modell forgási frekvenciája": {
   "v": 0.5,
   "u": "Hz",
   "d": 1
  },
  "modell menetszáma": {
   "v": 100.0,
   "u": "menet",
   "d": 0
  },
  "mágneses indukció": {
   "v": 0.5,
   "u": "T",
   "d": 1
  },
  "tekercs területe": {
   "v": 100.0,
   "u": "cm²",
   "d": 0
  },
  "első tekercs menetszáma": {
   "v": 1000.0,
   "u": "menet",
   "d": 0
  },
  "második tekercs menetszáma": {
   "v": 50.0,
   "u": "menet",
   "d": 0
  },
  "fogyasztó teljesítménye": {
   "v": 60.0,
   "u": "W",
   "d": 0
  },
  "szállított teljesítmény": {
   "v": 100.0,
   "u": "MW",
   "d": 0
  },
  "vezeték ellenállása": {
   "v": 1.0,
   "u": "Ω",
   "d": 0
  },
  "kisebb feszültség": {
   "v": 20.0,
   "u": "kV",
   "d": 0
  },
  "közepes feszültség": {
   "v": 120.0,
   "u": "kV",
   "d": 0
  },
  "nagyfeszültség": {
   "v": 400.0,
   "u": "kV",
   "d": 0
  },
  "áramerősség": {
   "v": 10.0,
   "u": "A",
   "d": 0
  },
  "vezeték keresztmetszete": {
   "v": 1.5,
   "u": "mm²",
   "d": 1
  },
  "elektronsűrűség a rézben": {
   "v": 85.0,
   "u": "/nm³",
   "d": 0,
   "s": "85/nm³"
  },
  "erőmű távolsága": {
   "v": 100.0,
   "u": "km",
   "d": 0
  }
 },
 "src": {
  "hálózati frekvencia": 34,
  "hálózati feszültség": 35,
  "csúcsfeszültség": 36,
  "generátor fordulatszáma": 124,
  "modell forgási frekvenciája": 125,
  "modell menetszáma": 126,
  "mágneses indukció": 127,
  "tekercs területe": 128,
  "első tekercs menetszáma": 151,
  "második tekercs menetszáma": 152,
  "fogyasztó teljesítménye": 153,
  "szállított teljesítmény": 178,
  "vezeték ellenállása": 179,
  "kisebb feszültség": 180,
  "közepes feszültség": 181,
  "nagyfeszültség": 182,
  "áramerősség": 201,
  "vezeték keresztmetszete": 202,
  "elektronsűrűség a rézben": 203,
  "erőmű távolsága": 204,
  "modell": 23,
  "vázlat": 24,
  "lassítva": 25,
  "kitalált adat": 26,
  "pólus N": 27,
  "pólus S": 28,
  "tekercs": 29,
  "konnektor": 30,
  "erőmű": 31,
  "kérdés": 46,
  "turbina": 47,
  "forgó tengely": 48,
  "titok": 49,
  "tipp A": 50,
  "tipp B": 51,
  "tipp C": 52,
  "a te tipped": 53,
  "helyes": 54,
  "megoldás": 55,
  "tippelj": 56,
  "áram gomb": 66,
  "irány gomb": 67,
  "áram be": 68,
  "áram ki": 69,
  "iránytű": 70,
  "elem": 71,
  "észak": 72,
  "motor gomb": 84,
  "erő": 85,
  "mező": 86,
  "áram befelé": 87,
  "áram kifelé": 88,
  "keret": 89,
  "lassan be gomb": 99,
  "gyorsan be gomb": 100,
  "kihúz gomb": 101,
  "műszer": 102,
  "mozog": 103,
  "áll": 104,
  "mágnes": 105,
  "forgás csúszka": 115,
  "tengely t": 116,
  "tengely Φ": 117,
  "tengely U": 118,
  "átmenő vonalak": 119,
  "szög": 120,
  "erőműben": 121,
  "primer csúszka": 138,
  "szekunder csúszka": 139,
  "vasmag": 140,
  "első tekercs": 141,
  "második tekercs": 142,
  "fogyasztó": 143,
  "teljesítmény be": 144,
  "teljesítmény ki": 145,
  "feltranszformál": 146,
  "letranszformál": 147,
  "ideális": 148,
  "20 kV gomb": 165,
  "120 kV gomb": 166,
  "400 kV gomb": 167,
  "feltranszformálás": 168,
  "letranszformálás": 169,
  "város": 170,
  "vezeték": 171,
  "áram a vezetékben": 172,
  "veszteség": 173,
  "a teljesítmény": 174,
  "veszteség oszlopok": 175,
  "áram csúszka": 192,
  "rézvezeték": 193,
  "kitérés": 194,
  "sebesség": 195,
  "távolság": 196,
  "energia": 197,
  "rezeg": 198,
  "össz motor cím": 212,
  "össz motor": 213,
  "össz gen cím": 214,
  "össz gen": 215,
  "össz trafó cím": 216,
  "össz trafó": 217,
  "össz vezeték cím": 218,
  "össz vezeték": 219,
  "tanulság": 220
 }
};
