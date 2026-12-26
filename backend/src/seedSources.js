// Manuellt verifierade källor, insamlade 2026-09-03.
//
// Kategori A (REFERENSDOMAR): varje post är kontrollerad genom att den faktiska domstexten
// (via lagen.nu) eller ett officiellt pressmeddelande (domstol.se) har lästs innan den lades
// till här. Sammanfattningarna är egenformulerade - inga citat ur domarna.
// scraper.js kontrollerar varje vecka att URL:en fortfarande svarar (lagen.nu och domstol.se
// tillåter detta enligt deras robots.txt).
// Ett enda undantag: verifieringsstatus "manuell_nyhetsartikel" markerar en post där varken
// domstexten eller ett domstolspressmeddelande gick att hitta/läsa - bara en lokaltidnings
// referat, utan målnummer. Används bara för brottstyper där ingen bättre källa hittats
// trots upprepade riktade sökningar (se README för sökhistoriken).
//
// Kategori B (FÖRKLARANDE KÄLLOR): Lawline-artiklar. VIKTIGT: lawline.se/robots.txt nekar
// uttryckligen "ClaudeBot" (även om User-agent: * tillåter allt). Dessa poster är därför
// manuellt granskade en gång - scraper.js rör aldrig lawline.se.
// Om innehållet behöver verifieras på nytt måste det göras manuellt av en människa.

export const REFERENSDOMAR = [
  {
    id: "NJA 2008 s. 359",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2008s359",
    domstol: "Högsta domstolen (mål B 1735-07, 2008-03-20)",
    brott_sammanfattning:
      "Två unga män dömda för en grov stöld (bostadsinbrott där två gevär och ammunition " +
      "togs) och 34 respektive 31 fall av stöld, främst bilstereoapparater och bilhjul, de " +
      "flesta från slutet av 2004 till oktober 2005.",
    straffvarde_text:
      "Grundläggande dom om hur straffvärdet räknas vid flera brott. HD räknade stegvis: " +
      "grova stölden 6 månader, med ett inbrott värt ca 3 månader blev det 7-8 månader, med " +
      "ytterligare tre eller fyra brott på ett par månader vardera ca 10 månader, och med " +
      "resten något över 1 år. Påföljd: skyddstillsyn med samhällstjänst 180 timmar " +
      "(alternativstraff fängelse 8 månader), bl.a. på grund av att de själva berättat om " +
      "brotten och ersatt skadorna.",
    brottstyper: ["grov_stold", "stold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2016 s. 1143",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2016s1143",
    domstol: "Högsta domstolen (mål B 3380-16)",
    brott_sammanfattning:
      "24 fall av stöld (23 avsåg handbagage från tågresenärer under tre månader), 26 fall " +
      "av bedrägeri med stulet bankkort (drygt 265 000 kr) samt narkotikabrott och ringa " +
      "narkotikabrott.",
    straffvarde_text:
      "Påföljd: fängelse 2 år 3 månader. Hovrätten hade bedömt 23 av stölderna som grova " +
      "och dömt till 3 år 6 månader. HD ansåg att de var stöld av normalgraden trots det " +
      "likartade tillvägagångssättet. Systematiken får i stället beaktas när straffvärdet " +
      "bestäms.",
    brottstyper: ["stold", "bedrageri"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2015:26",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2015:26",
    domstol: "Göta hovrätt (mål B 636-15, 2015-05-25)",
    brott_sammanfattning:
      "En hemtjänstanställd dömd för 10 fall av grov stöld – systematisk stöld av smycken " +
      "och klockor från äldre brukare vid hembesök (4 600–29 500 kr per tillfälle).",
    straffvarde_text:
      "Varje stöld ansågs ha ett straffvärde på ca 6 månader. Med asperationsprincipen blev " +
      "det samlade straffvärdet 1 år 8 månader för tio brott. Straffet bestämdes till " +
      "fängelse 1 år 4 månader eftersom hon förlorat sin anställning (tingsrätten: 3 år). " +
      "En av de mest direkt användbara domarna för den här kalkylatorn.",
    brottstyper: ["grov_stold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2006:49",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2006:49",
    domstol: "Hovrätten över Skåne och Blekinge (mål B 2080-05)",
    brott_sammanfattning:
      "Stöld av båt m.m. (drygt 50 000 kr), tre grova stölder genom inbrott (ca 50 000, 20 " +
      "000 och 40 000 kr), olovlig körning, grovt brott, i två fall och narkotikabrott, " +
      "allt under ungefär en månad.",
    straffvarde_text:
      "Hovrätten angav straffvärdet för varje brott: stölden 2-3 månader, en grov stöld 6 " +
      "månader och de två andra något mer, körningarna högst 1 månad. Det samlade " +
      "straffvärdet blev något över 1 år. Eftersom brotten var likartade och de grova " +
      "stölderna ganska allvarliga fick mängdrabatten mindre genomslag än vanligt. Straffet " +
      "blev fängelse 1 år 3 månader med hänsyn till återfall (tingsrätten: 10 månader).",
    brottstyper: ["stold", "grov_stold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2019 s. 951",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2019s951",
    domstol: "Högsta domstolen (mål B 6140-18, 2019-12-10)",
    brott_sammanfattning:
      "Gränsdragningsmål, INTE ett exempel på flerfaldighetsbedömning: ett butikstillgrepp " +
      "av varor värda 1 142 kr. HD satte då gränsen mellan ringa stöld och stöld vid 1 250 " +
      "kr och bedömde brottet som ringa stöld.",
    straffvarde_text:
      "Påföljd: 120 dagsböter. Gränsvärdet 1 250 kr gällde fram till att det höjdes genom " +
      "NJA 2025:67 (se nedan). Relevant för att klassificera varje enskilt brott innan " +
      "mängdrabatt beräknas.",
    brottstyper: ["ringa_stold", "stold"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2025:67",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2025s1024",
    domstol: "Högsta domstolen (mål B 712-25, 2025-10-30) - även refererad som NJA 2025 s. 1024",
    brott_sammanfattning:
      "Gränsdragningsmål, INTE ett exempel på flerfaldighetsbedömning: två separata " +
      "butikstillgrepp (1 311 kr och 1 250 kr). HD höjde gränsen mellan ringa stöld och " +
      "stöld till 1 500 kr, och båda tillgreppen bedömdes därför som ringa stöld.",
    straffvarde_text:
      "Gränsvärdet 1 500 kr är gällande rätt (2026). Justitieråden tillade att nästa " +
      "höjning, till 2 000 kr, normalt blir aktuell först när konsumentprisindex motiverar " +
      "det.",
    brottstyper: ["ringa_stold", "stold"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2021:17",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2021:17",
    domstol: "Hovrätten för Västra Sverige (mål B 4725-21, 2021-09-07)",
    brott_sammanfattning:
      "Inbrottsstöld, INTE ett flerfaldighetsexempel: en kvinna uppgav sig falskt vara " +
      "vikarie från vårdcentralen, trängde sig in i en äldre rullstolsburen mans lägenhet " +
      "på ett serviceboende och tog sex oskrapade trisslotter (180 kr).",
    straffvarde_text:
      "Tingsrätten satte straffvärdet till 1 år 6 månader. Hovrätten ansåg att det låg " +
      "något lägre, men över minimistraffet på 1 år, och bestämde straffet för hennes " +
      "samlade brottslighet till fängelse 1 år 3 månader. Att mannen var äldre och " +
      "rörelsehindrad räknades som försvårande.",
    brottstyper: ["inbrottsstold"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2024:2",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2024s12",
    domstol: "Högsta domstolen (mål B 7974-22, 2024-01-04) - även refererad som NJA 2024 s. 12",
    brott_sammanfattning:
      "Gränsdragningsmål (\"Pianobäraren\"), INTE ett flerfaldighetsexempel: en man som " +
      "skulle hjälpa till att bära ett piano tog säljarens plånbok (870 kr, bankkort, " +
      "körkort) ur en jacka i hallen medan säljaren och köparen var i ett angränsande rum.",
    straffvarde_text:
      "Plånboken var inte i ägarens omedelbara närhet, och att han utnyttjat att han " +
      "släppts in räckte inte för grov stöld. HD dömde för stöld med straffvärde 4 månader. " +
      "Straffet blev fängelse 5 månader eftersom en tidigare skyddstillsyn undanröjdes och " +
      "ett gemensamt straff bestämdes (tingsrätten och hovrätten: 7 månader för grov " +
      "stöld).",
    brottstyper: ["stold", "grov_stold"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2006 s. 524",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2006s524",
    domstol: "Högsta domstolen (mål B 391-06, 2006-09-13)",
    brott_sammanfattning:
      "Två flickor (17 och 15 år) tog varor i flera butiker i ett köpcentrum i Lund under " +
      "en eftermiddag: den ena i 8 butiker (3 840 kr), den andra i 5 butiker (2 759 kr) och " +
      "dömdes även för häleri. Tillgreppet i en av butikerna låg över värdegränsen och " +
      "bedömdes som stöld. Övriga (19-598 kr) bedömdes som snatteri, dagens ringa stöld.",
    straffvarde_text:
      "HD slog fast att varje butikstillgrepp normalt är ett eget brott och att det " +
      "sammanlagda värdet inte avgör rubriceringen av de enskilda brotten. För att ett " +
      "tillgrepp under gränsen ska bli stöld krävs särskilda försvårande omständigheter, " +
      "t.ex. noga planlagd systematik. Stölderna motsvarade 1 månads fängelse för en vuxen. " +
      "Påföljd: 100 dagsböter vardera.",
    brottstyper: ["ringa_stold", "stold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 1998:101",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/1998:101",
    domstol: "Hovrätten över Skåne och Blekinge (mål B 712/97, 1998-02-16)",
    brott_sammanfattning:
      "Fem stölder och ett försök under samma dag i och vid ett köpcentrum i Malmö: varor " +
      "från fem butiker (279-5 520 kr) och ett försök i en sjätte, där han avlägsnat " +
      "larmbrickan. Sammanlagt mer än 8 000 kr. Hovrätten bedömde alla som stöld trots att " +
      "flera låg under gränsen, eftersom de begåtts i en följd, varorna lagrats i en " +
      "förvaringsbox mellan tillgreppen och en larmbricka tagits bort.",
    straffvarde_text:
      "Tingsrätten: fängelse 2 månader. Hovrätten: villkorlig dom och 80 dagsböter. OBS: " +
      "äldre avgörande (1998). HD är mer restriktiv i NJA 2006 s. 524: en serie tillgrepp " +
      "räcker inte i sig för att varje tillgrepp ska bli stöld.",
    brottstyper: ["stold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2021 s. 970",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2021s970",
    domstol: "Högsta domstolen",
    brott_sammanfattning:
      "Åtal för grovt bedrägeri genom urkundsförfalskning vid flera tillfällen 2009-2014. " +
      "Tingsrätten friade helt. Hovrätten dömde för elva tillfällen; de tre första " +
      "åtalspunkterna var preskriberade.",
    straffvarde_text:
      "Hovrätten satte det samlade straffvärdet för de elva brotten till fängelse 2 år, men " +
      "påföljden blev villkorlig dom och 200 dagsböter på grund av den långa tid som gått " +
      "och den tilltalades allvarliga sjukdom. HD prövade bara om målet fick avgöras i hans " +
      "frånvaro (telefonförhör på sjukhus), inte straffmätningen. OBS: straffvärdet avser " +
      "en äldre straffskala för grovt bedrägeri med lägre minimistraff än dagens 1 år.",
    brottstyper: ["grovt_bedrageri"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 1993:201",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/1993:201",
    domstol: "Svea hovrätt (mål B 2736-93, 1993-11-19)",
    brott_sammanfattning:
      "En villkorligt frigiven kvinna begick en serie förmögenhetsbrott 29 april-21 juni " +
      "1993: tre bedrägerier (TV-spel, varor för 16 300 kr med checkar, en bil vid " +
      "provkörning), tre åtalspunkter med grovt bedrägeri (mobiltelefon för 15 000 kr, två " +
      "hyrbilar, en släpvagn), försök till bedrägeri, häleri, förskingring och olaga " +
      "knivinnehav.",
    straffvarde_text:
      "Påföljd: fängelse 1 år för tio åtalspunkter, och villkorligt medgiven frihet " +
      "förverkades med 4 månader (av tio). OBS: äldre avgörande (1993). Exempel på hur " +
      "bedrägeri och grovt bedrägeri blandas med annan förmögenhetsbrottslighet i samma " +
      "dom.",
    brottstyper: ["bedrageri", "grovt_bedrageri", "haleri"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "Svea hovrätt B 8808-25",
    kalla: "domstol.se (pressmeddelande)",
    kalla_url: "https://www.domstol.se/nyheter/2025/10/langa-fangelsestraff-for-aldringsbedragerier/",
    domstol: "Svea hovrätt (mål B 8808-25, 2025-10)",
    brott_sammanfattning:
      "Telefon-/sms-bedrägerier mot äldre (\"vishing\"): falska sms om påstådda beställningar " +
      "fick offren att ringa upp och luras att föra över pengar eller ge fjärråtkomst till " +
      "sin dator. Omkring 70 bedrägerier på totalt 12 miljoner kr, tre tilltalade. En av " +
      "dem hade en mindre roll och dömdes för ett bedrägeri, ett försök och medhjälp till " +
      "grovt bedrägeri i nio fall.",
    straffvarde_text:
      "Påföljder: fängelse 5 år 3 månader, 4 år 10 månader respektive 1 år 10 månader för de " +
      "tre tilltalade. OBS: endast domstol.se:s pressmeddelande har lästs här, inte hela " +
      "hovrättsdomens fulltext.",
    brottstyper: ["grovt_bedrageri"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_pressmeddelande",
  },
  {
    id: "RH 2021:25",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2021:25",
    domstol: "Göta hovrätt (mål B 864-21, 2021-04-29)",
    brott_sammanfattning:
      "Stöldgods anträffades av polis vid fyra separata tillfällen/platser " +
      "(lägenheter) under oktober-november 2020, en del av godset spårat till samma " +
      "förbrott. Tingsrätten dömde för tre fall av grovt häleri, ett fall av " +
      "häleri och en stöld. Hovrätten prövade brottsenhetsfrågan - hur många separata " +
      "häleribrott det blir när gods dyker upp vid flera tillfällen/platser - och fann " +
      "att varje nytt mottagande normalt utgör ett eget häleribrott (med hänvisning till " +
      "NJA 2018 s. 378 och NJA 2019 s. 747 om brottsenhet, och NJA 2013 s. 654 om " +
      "värdegränsen för grovt häleri).",
    straffvarde_text:
      "Hovrätten satte ned samtliga fyra häleriräkningar till ordinarie häleri (ej " +
      "styrkt värde/andra försvårande omständigheter för grovt), men beaktade det " +
      "systematiska mönstret inom den ordinarie gradens bedömning. Slutresultat: 4 fall " +
      "av häleri + 1 stöld, gemensamt straffvärde fängelse 10 månader. Påföljden blev " +
      "dock skyddstillsyn med föreskrift om missbruksvård, inte fängelse.",
    brottstyper: ["haleri", "stold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 1995:249",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/1995:249",
    domstol: "Svea hovrätt (mål B 625-95, 1995-04-26)",
    brott_sammanfattning:
      "En kvinna, estnisk medborgare, dömd för fyra fall av grovt häleri: fyra stulna " +
      "Volvo-bilar (värda ca 200 000-325 000 kr) som hon hämtade på Arlanda, oftast kort " +
      "efter stölden, för att föra dem ut ur landet mellan juli 1994 och januari 1995.",
    straffvarde_text:
      "Påföljd: fängelse 1 år 6 månader samt utvisning med tio års återreseförbud. Straffet " +
      "innefattar även brott i en tidigare villkorlig dom (bl.a. häleriförseelse). OBS: " +
      "äldre avgörande (1995), och referatets huvudfråga är utvisningen.",
    brottstyper: ["grovt_haleri"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 1993:130",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/1993:130",
    domstol: "Hovrätten för Västra Sverige (mål B 197-93, 1993-11-12)",
    brott_sammanfattning:
      "Grovt häleri under 13 åtalspunkter: stulna datorer, laserskrivare m.m. som köptes " +
      "eller togs emot under två år (maj 1989-maj 1991), sammanlagt värda 600 000-750 000 " +
      "kr. Mannen fick ut minst 150 000 kr men medverkade till att mycket av godset kom " +
      "till rätta.",
    straffvarde_text:
      "Tingsrätten: skyddstillsyn med samhällstjänst 200 timmar, alternativstraff fängelse " +
      "10 månader. Hovrätten ansåg att skyddstillsyn i förening med fängelse egentligen var " +
      "lämpligast, men lät påföljden stå kvar eftersom samhällstjänsten redan var " +
      "fullgjord. OBS: äldre avgörande (1993).",
    brottstyper: ["grovt_haleri"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1994 s. 732",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1994s732",
    domstol: "Högsta domstolen (mål B 4446-94, 1994-12-22)",
    brott_sammanfattning:
      "Två bankrån 1993 där rånarna använde vad som ansågs vara attrapper och inte utövade " +
      "fysiskt våld. En man dömdes för båda rånen, den andre för det ena. Båda dömdes även " +
      "för tillgrepp av bil och ett mindre brott.",
    straffvarde_text:
      "Tingsrätten bedömde rånen som grova (10 respektive 6 år). Hovrätten ändrade till rån " +
      "av normalgraden: fängelse 6 år för mannen med två rån och 4 år för mannen med ett. " +
      "HD fastställde hovrättens dom. Två justitieråd ville döma för grovt rån. OBS: äldre " +
      "avgörande, före senare ändringar av straffskalorna för rån och grovt rån.",
    brottstyper: ["ran"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2006:31",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2006:31",
    domstol: "Svea hovrätt (från Stockholms tingsrätt)",
    brott_sammanfattning:
      "Rån vid 13 tillfällen, försök till rån vid 2 tillfällen och häleri, begångna mot " +
      "Pressbyrå- och Seven Eleven-butiker under drygt två månader 2005. Rånen skedde genom " +
      "hot, vid fem tillfällen med kniv eller knivliknande föremål.",
    straffvarde_text:
      "Tingsrätten: fängelse 3 år. Hovrätten (mål B 7151-05, 2005-11-04) dubblade straffet " +
      "till fängelse 6 år. Rätten var oenig: två ledamöter ville stanna vid 5 år och en " +
      "ville döma till 7 år. Han var villkorligt frigiven, och den villkorligt medgivna " +
      "friheten förverkades.",
    brottstyper: ["ran", "haleri"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2025:12",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2025s187",
    domstol: "Högsta domstolen (mål B 5428-24, 2025-03-13) - \"Jackan\", även refererad som NJA 2025 s. 187",
    brott_sammanfattning:
      "Gränsdragningsmål, INTE ett flerfaldighetsexempel: en 18-åring hotade en " +
      "14-åring för att få hans jacka. HD tillämpade 8 kap. 5 § fjärde stycket BrB - " +
      "gärningen var, trots att den formellt uppfyllde rånrekvisiten, \"av mindre " +
      "allvarlig art\" (inget våld, verbalt hot utan tillhygge) och omklassificerades " +
      "därför till grov stöld i stället för rån.",
    straffvarde_text:
      "Det samlade straffvärdet, inklusive ett knivbrott, bedömdes till fängelse 10 månader " +
      "och sänktes till 6 månader på grund av hans ålder (18 år och 8 månader). Påföljd: " +
      "skyddstillsyn med samhällstjänst 140 timmar (tingsrätten: fängelse 1 år 6 månader " +
      "för rån).",
    brottstyper: ["ran", "grov_stold"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2009 s. 300",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2009s300",
    domstol: "Högsta domstolen (mål B 5416-08, 2009-06-04)",
    brott_sammanfattning:
      "Grov utpressning och försök till grov utpressning vid FLERA tillfällen 2003-2007, " +
      "mot ett stort antal målsägande, samt grovt olaga tvång, olaga hot, misshandel och " +
      "vapenbrott. Hovrätten tillämpade principen att gärningar som var för sig inte " +
      "nödvändigtvis är grova kan bli det när de \"ingår i en serie av brott som " +
      "genomgående präglas av samma planmässighet och systematik\" - ett genuint " +
      "flerfaldighetsexempel.",
    straffvarde_text:
      "Hovrätten bedömde det samlade straffvärdet till ca 6 år 6 månader efter reduktion " +
      "för flera brott. De grövsta delarna var värda 3 respektive 2 år var för sig. " +
      "Straffet sattes först till 4 år 6 månader på grund av utvisning och lång häktning. " +
      "HD upphävde utvisningen och bestämde därför straffet till fängelse 6 år 6 månader.",
    brottstyper: ["grov_utpressning"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2018:44",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2018:44",
    domstol: "Svea hovrätt (mål B 3135-17, 2018-05-31)",
    brott_sammanfattning:
      "Gränsdragningsmål, INTE flerfaldighet: försök till utpressning på 90 000 kr genom " +
      "hot, bl.a. med en yxa som lades utanför bostaden. En av männen hade en fordran på " +
      "svart lön mot ett bolag. Hovrätten ansåg att en sådan fordran inte utan vidare " +
      "saknar rättsligt värde, men eftersom kravet riktades mot företrädaren personligen, " +
      "som inte var skyldig att betala, var det ändå försök till utpressning.",
    straffvarde_text:
      "De två huvudmännen: fängelse 6 månader vardera. Medhjälparen: samlat straffvärde 3 " +
      "månader (även olaga hot och ofredande), villkorlig dom med 100 timmars " +
      "samhällstjänst.",
    brottstyper: ["utpressning"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    // Ett av de tydligaste flerfaldighetsexemplen i hela databasen: hovrätten dömde
    // uttryckligen varje enskild överföring som ETT EGET fullbordat brott, inte som ett
    // sammanhållet brott - 19 räknade brott, inte ett.
    id: "RH 2019:16",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2019:16",
    domstol: "Svea hovrätt (mål B 9149-17, 2018-11-29)",
    brott_sammanfattning:
      "Grov trolöshet mot huvudman genom 19 separata överföringar om sammanlagt ca " +
      "26 450 000 kr. Hovrätten konstaterade uttryckligen att \"var och en av de ... " +
      "gjorda 19 överföringarna utgör ett fullbordat brott vilket får till följd att det " +
      "rör sig om flerfaldig brottslighet\" - varje överföring räknades som ett eget " +
      "brott, inte som ett sammanhållet brott. OBS: dömt enligt lydelsen av 10 kap. 5 § " +
      "BrB före 1 juli 2016 - paragrafens nuvarande lydelse är omformulerad men " +
      "grundstrukturen (böter/2 år normalgraden, 1-6 år grov) är oförändrad.",
    straffvarde_text:
      "Det samlade straffvärdet för de 19 brotten: fängelse 2 år 6 månader, sänkt till 2 år " +
      "eftersom han lämnat viktiga uppgifter till utredningen. Straffet bestämdes till " +
      "fängelse 9 månader med hänsyn till vad han redan genomgått av den skyddstillsyn med " +
      "behandlingsplan som tingsrätten dömt till.",
    brottstyper: ["grov_troloshet_mot_huvudman"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2020 s. 564",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2020s564",
    domstol: "Högsta domstolen (mål B 5306-19, 2020-07-02) - \"Den utdragna misshandeln\"",
    brott_sammanfattning:
      "Synnerligen grov misshandel av en kvinna i hennes hem (ett utdraget förlopp med " +
      "bl.a. strypgrepp, kokhett vatten och tillhyggen), tre fall av misshandel, " +
      "skadegörelse och ringa narkotikabrott. Avgörande för rubriceringen var synnerligt " +
      "lidande och synnerlig hänsynslöshet, inte bestående skador.",
    straffvarde_text:
      "Bra exempel på asperationsprincipen när ett brott är mycket allvarligare än de " +
      "andra: den synnerligen grova misshandeln hade ett straffvärde på strax under 5 år 6 " +
      "månader, och de övriga brotten ökade det bara med någon eller några månader. " +
      "Straffet blev fängelse 6 år på grund av återfall i allvarliga våldsbrott " +
      "(tingsrätten och hovrätten: 4 år 6 månader).",
    brottstyper: ["synnerligen_grov_misshandel", "misshandel", "ringa_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2003:11",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2003:11",
    domstol: "Hovrätten för Västra Sverige (mål B 3138-02, 2002-08-30)",
    brott_sammanfattning:
      "Tre fall av misshandel mot en sambo under drygt en månad. Åtalet gällde grov " +
      "kvinnofridskränkning. Hovrätten ansåg att gärningarna inte var så allvarliga att de " +
      "kunde bedömas som det, men inget av fallen var heller ringa. Han dömdes för tre fall " +
      "av misshandel av normalgraden.",
    straffvarde_text:
      "Hovrätten: fängelse 4 månader för de tre misshandelsfallen (tingsrätten: 6 månader " +
      "för grov kvinnofridskränkning).",
    brottstyper: ["misshandel", "ringa_misshandel"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2011:9",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2011:9",
    domstol: "Hovrätten över Skåne och Blekinge (mål B 2551-09, 2010-11-30)",
    brott_sammanfattning:
      "Flerfaldighetsexempel: två fall av olaga hot (det allvarligaste - att höja en " +
      "gaspistol mot tre personer - straffvärde 2 månader), samt häleri (1 månad), " +
      "egenmäktigt förfarande och vapenbrott.",
    straffvarde_text:
      "Samlat straffvärde: fängelse 3 månader. Påföljd: villkorlig dom med samhällstjänst " +
      "75 timmar och 50 dagsböter (tingsrätten: fängelse 3 månader).",
    brottstyper: ["olaga_hot", "haleri"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "Hovrätten över Skåne och Blekinge B 206-22",
    kalla: "domstol.se (pressmeddelande)",
    kalla_url:
      "https://www.domstol.se/nyheter/2022/03/hovratten-domer-for-ytterligare-fall-av-grovt-olaga-hot/",
    domstol: "Hovrätten över Skåne och Blekinge (mål B 206-22, 2022-03-16)",
    brott_sammanfattning:
      "Starkt flerfaldighetsexempel: tingsrätten dömde för nio fall av grovt olaga hot, " +
      "hovrätten lade till ytterligare fyra (totalt 13 räknade fall), i samband med en " +
      "knivattack mot en lärare på en skola. OBS: den ledande gärningen i målet var " +
      "försök till mord - detta är alltså inte ett renodlat olaga hot-mål, men de 13 " +
      "räknade fallen av grovt olaga hot är en genuin och väl dokumenterad flerfaldighet " +
      "av just den brottstypen.",
    straffvarde_text:
      "Påföljd: sluten ungdomsvård 2 år 6 månader (ung gärningsman). Straffvärdet och " +
      "påföljden blev oförändrade trots att hovrätten lade till fyra fall, ett tydligt " +
      "exempel på att ytterligare likartade brott kan få liten effekt när huvudbrottet är " +
      "mycket allvarligt.",
    brottstyper: ["grovt_olaga_hot"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_pressmeddelande",
  },
  {
    id: "RH 2005:57",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2005:57",
    domstol: "Hovrätten över Skåne och Blekinge (mål B 2168-05, 2005-10-26)",
    brott_sammanfattning:
      "Gränsdragningsmål/straffvärdesreferens, inte flerfaldighet: grovt narkotikabrott " +
      "genom innehav av 1 982 g amfetamin, 93,25 g kokain och 2,16 g cannabis, delvis " +
      "förvarat åt någon annan, samt grov olovlig körning. Han dömdes enligt sitt " +
      "erkännande, inte för en påstådd överlåtelse av drygt 29 g.",
    straffvarde_text:
      "Straffvärde och påföljd: fängelse 5 år 6 månader. Domen visar hur olika preparat som " +
      "hanteras vid samma tillfälle bedöms efter en gemensam princip, där mängden får allt " +
      "mindre betydelse ju större den är. Ett tidigare återfall ledde inte till längre " +
      "straff.",
    brottstyper: ["grovt_narkotikabrott"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "Hovrätten för Övre Norrland B 379-26",
    kalla: "domstol.se (pressmeddelande)",
    kalla_url: "https://www.domstol.se/nyheter/2026/07/dom-i-mal-om-synnerligen-grovt-narkotikabrott-m-m/",
    domstol: "Hovrätten för Övre Norrland (mål B 379-26, publicerad 2026-07-17) - " +
      "\"Dalen-nätverket\"",
    brott_sammanfattning:
      "Gränsdragningsmål/straffvärdesreferens för den högsta graden: organiserad " +
      "narkotikaförsäljning kopplad till ett kriminellt nätverk. Två av tre män dömdes för " +
      "synnerligen grovt narkotikabrott på grund av organisationen, farligheten och " +
      "hänsynslösheten, trots att mängden ensam inte hade räckt. Den ene dömdes även för " +
      "försök till utpressning och övergrepp i rättssak, som hovrätten ändrade från grova " +
      "brott till normalgraden.",
    straffvarde_text:
      "Hovrätten: fängelse 7 år 6 månader (26-åringen), 7 år (25-åringen) och 6 år 6 " +
      "månader (22-åringen). Tingsrätten hade dömt till 8, 7 och 7 år.",
    brottstyper: ["synnerligen_grovt_narkotikabrott", "utpressning"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_pressmeddelande",
  },
  {
    id: "NJA 2026 s. 319",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2026s319",
    domstol: "Högsta domstolen (mål B 8157-25, 2026-05-08) - \"Upprepade försäljningar av " +
      "narkotika II\"",
    brott_sammanfattning:
      "En man dömd för narkotikabrott (försäljning av kokain enligt 1 § andra stycket " +
      "narkotikastrafflagen) vid elva tillfällen under ca tre veckor till olika köpare på " +
      "skilda platser i och kring Göteborg. HD ändrade hovrättens brottsrubricering - varje " +
      "försäljning är en egen brottsenhet, inte \"ett och samma brott\" som hovrätten ansett " +
      "- men kom ändå fram till exakt samma samlade straffvärde.",
    straffvarde_text:
      "Pedagogiskt tydligt exempel på asperationsprincipens mekanik: en sedvanlig " +
      "tillämpning av asperationsprincipen på de elva brotten (vart och ett med ett " +
      "straffvärde på strax över 6 månader, pga. det förhöjda minimistraffet för " +
      "försäljningsbrott) gav exakt samma samlade straffvärde, 1 år 10 månader, som " +
      "hovrättens ursprungliga bedömning av gärningarna som ett enda brott. Påföljd: " +
      "fängelse 1 år 9 månader (nedsatt något pga. lång häktningstid med restriktioner).",
    brottstyper: ["narkotikabrott_forsaljning", "narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2005:6",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2005:6",
    domstol: "Hovrätten för Övre Norrland (mål B 1018-03, 2004-09-22)",
    brott_sammanfattning:
      "Straffvärdesreferens, INTE ett flerfaldighetsexempel (åtalat som ett sammanhängande " +
      "brott): två makar utnyttjade 1997-2000 en änka född 1923, hennes oförstånd och " +
      "beroendeställning, och fick genom bl.a. fullmakter, gåvor och fastighetsöverlåtelser " +
      "över hennes tillgångar på ca 3,3 miljoner kr.",
    straffvarde_text:
      "Hovrätten: fängelse 2 år för mannen och 1 år för kvinnan (tingsrätten: 1 år " +
      "respektive villkorlig dom och böter). Straffvärdena ansågs vara klart över 2 år " +
      "respektive över 1 år, men straffen sänktes med hänsyn till makarnas hälsa.",
    brottstyper: ["grovt_ocker"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1986 s. 374",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1986s374",
    domstol: "Högsta domstolen (mål B 1083-83, 1986-07-01) - \"De stulna silverföremålen\"",
    brott_sammanfattning:
      "Gränsdragningsmål om häleri och häleriförseelse där HD FRIADE: en anställd inköpare " +
      "hos en metallhandlare köpte stulna antika silverföremål från ett museum för 1 300 " +
      "kr, ett pris efter metallvärdet.",
    straffvarde_text:
      "Åtalet ogillades helt. HD ansåg att varken föremålens utseende eller skrapmärkena " +
      "gav honom skälig anledning att anta att de var stulna. Han saknade kunskap om " +
      "antikviteter, säljaren legitimerade sig och reglerna för skrothandel hade följts. " +
      "Hovrätten hade dömt för häleri till villkorlig dom och 60 dagsböter. Ett justitieråd " +
      "ville döma för häleriförseelse.",
    brottstyper: ["haleriforseelse"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2011:64",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2011:64",
    domstol: "Hovrätten för Nedre Norrland (mål B 798-11, 2011-12-06)",
    brott_sammanfattning:
      "Straffvärdesreferens, INTE ett flerfaldighetsexempel (ett enda, mycket allvarligt " +
      "tillfälle): en man gav ett barn, omkring två år gammalt, flera slag i ansiktet, " +
      "lyfte henne i håret och slängde henne i golvet flera gånger, vilket orsakade " +
      "skallbensbrott och blödningar i hjärnan.",
    straffvarde_text:
      "Fängelse 2 år (tingsrätten: 3 år). Hovrätten ansåg att gärningen i sig var värd " +
      "uppemot 3 år 6 månader, men något under 3 år eftersom han haft starkt nedsatt " +
      "förmåga att kontrollera sitt handlande. Straffet sänktes sedan till 2 år för att han " +
      "frivilligt angett sig. Representerar därför INTE ett typiskt straff för grov " +
      "misshandel.",
    brottstyper: ["grov_misshandel"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2018 s. 767",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2018s767",
    domstol: "Högsta domstolen (mål B 2678-18 och B 2899-18, 2018-10-10) - \"Rånet i guldsmedsbutiken\"",
    brott_sammanfattning:
      "Två domar samma dag om gränsen mellan rån och grovt rån, INTE renodlade " +
      "flerfaldighetsexempel. (I) Två män rånade en ensam butiksinnehavare med slag, " +
      "sparkar och grepp om halsen, hot om att döda hans dotter och en startpistol. (II) " +
      "Tre maskerade män rånade en guldsmedsbutik på smycken för minst ca 380 000 kr.",
    straffvarde_text:
      "(I) Rån av normalgraden: våldet var inte livsfarligt och synnerlig råhet hade inte " +
      "visats. Fängelse 4 år (hovrätten: 5 år för grovt rån). (II) Grovt rån, straffvärde " +
      "omkring 5 år. Med grovt olaga hot och grov vårdslöshet i trafik blev det samlade " +
      "straffvärdet och straffet fängelse 5 år 6 månader.",
    brottstyper: ["ran", "grovt_ran"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1995 s. 430",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1995s430",
    domstol: "Högsta domstolen (mål B 2585-92, 1995-07-10)",
    brott_sammanfattning:
      "En kreditgivares företrädare dömd för ocker efter att i näringsverksamhet ha " +
      "beviljat tre separata, räntemässigt ockerartade smålån till tre olika låntagare " +
      "(fallande årsränta 45-49 %, klart över vad som var brukligt hos kreditinstitut " +
      "1987). Det enda verifierade avgörandet i denna kalkylator för ocker av normalgraden, " +
      "som annars helt saknar referensdomar.",
    straffvarde_text:
      "HD fastställde hovrättens dom: 50 dagsböter å 145 kr. Domen slår fast att den " +
      "effektiva räntan ensam inte avgör om ett \"uppenbart missförhållande\" föreligger - " +
      "en samlad bedömning av ränta och övriga lånevillkor krävs.",
    brottstyper: ["ocker"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1994 s. 480",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1994s480",
    domstol: "Högsta domstolen (mål B 1156-92, 1994-07-12)",
    brott_sammanfattning:
      "Straffvärdesreferens, INTE ett flerfaldighetsexempel (ett enda tillfälle): 46 000 kr " +
      "sattes av misstag in på en mans bolags postgirokonto i augusti 1989. Han tog ut " +
      "pengarna i oktober trots att han visste att de inte var bolagets, och betalade " +
      "tillbaka först två månader efter att postgirot krävt det.",
    straffvarde_text:
      "HD fastställde domen: villkorlig dom, utan böter med hänsyn till hans ekonomi. Domen " +
      "är främst känd för att pengar på ett konto kan vara i någons \"besittning\" i " +
      "brottsbalkens mening, vilket var avgörande för att olovligt förfogande kunde " +
      "tillämpas.",
    brottstyper: ["olovligt_forfogande"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2011 s. 675",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2011s675",
    domstol: "Högsta domstolen (mål B 2613-11, 2011-10-21)",
    brott_sammanfattning:
      "En kvinna beställde MDPV från Kina vid fyra tillfällen, levererat i åtta omgångar " +
      "(347,7 gram), till sig själv, sin pojkvän och vänner som gick ihop om köpen. " +
      "Hovrätten såg det som grovt narkotikabrott och grov smuggling i åtta fall. HD " +
      "bedömde brotten som normalgraden: hon saknade vinstsyfte, köpen berodde på eget " +
      "missbruk och mängderna var inte tillräckliga för grovt brott.",
    straffvarde_text:
      "Tydligt räkneexempel på asperationsprincipen: HD räknade varje beställning som ett " +
      "brott värt 6 månader, och de fyra tillsammans som fängelse 1 år, alltså hälften av " +
      "en ren sammanläggning. Den stora rabatten berodde på det starka tidsmässiga " +
      "sambandet och missbruket. Straffet blev fängelse 1 år (hovrätten: 7 år). MDPV " +
      "jämställdes med amfetamin i farlighet.",
    brottstyper: ["narkotikabrott", "grovt_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2011 s. 466",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2011s466",
    domstol: "Högsta domstolen (mål B 2175-11, 2011-06-30) - \"Det grova överfallsrånet\"",
    brott_sammanfattning:
      "Tre gärningsmän rånade en man på gatan och förde honom till hans bostad, där han " +
      "hölls frihetsberövad i närmare en timme, bands, fick ögon och mun täckta och låstes " +
      "in i en garderob. HD bedömde det som grovt rån, eftersom rånet utfördes metodiskt av " +
      "flera personer i offrets hem. En av dem (16 år) dömdes även för rån i två fall, " +
      "övergrepp i rättssak, misshandel, ringa narkotikabrott och knivbrott. En annan (17 " +
      "år) dömdes även för rån, misshandel i tre fall och ringa narkotikabrott i två fall.",
    straffvarde_text:
      "För en vuxen motsvarade den samlade brottsligheten fängelse 6 år för var och en. Med " +
      "hänsyn till åldern blev det 1 år 6 månader för 16-åringen (en fjärdedel) och 2 år " +
      "för 17-åringen (en tredjedel). Tiden för sluten ungdomsvård sattes till två " +
      "tredjedelar av det, 1 år respektive 1 år 4 månader, eftersom villkorlig frigivning " +
      "inte förekommer där. HD fastställde tingsrättens bedömning.",
    brottstyper: ["grovt_ran", "ran", "misshandel", "ringa_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2000 s. 652",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2000s652",
    domstol: "Högsta domstolen (mål B 5030-99, 2000-12-08)",
    brott_sammanfattning:
      "Gränsdragningsmål, INTE ett flerfaldighetsexempel (ett enda tillfälle): en man köpte " +
      "en stulen motorbåt med två motorer (värde ca 350 000 kr) för 100 000 kr av en okänd " +
      "person. Han kontrollerade säljarens legitimation och frågade polisen om båten var " +
      "stöldanmäld, men fick inga ägarhandlingar och frågade inte om tidigare ägare.",
    straffvarde_text:
      "HD ansåg att kontrollerna inte räckte vid ett så dyrt köp utanför den vanliga " +
      "handeln: han hade skälig anledning att anta att båten var stulen, men det var inte " +
      "styrkt att han insett det. Därför häleriförseelse, 80 dagsböter. Ett justitieråd " +
      "ville döma för häleri.",
    brottstyper: ["haleriforseelse"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    // Hittad via bredare websökning (bortom lagen.nu) efter att lagen.nu:s begreppsindex
    // och riktade frastextsökningar inte gav någon träff alls för trolöshet mot huvudman
    // av NORMALGRADEN - den brottstyp av alla i databasen som var svårast att hitta en
    // referensdom för, eftersom stora belopp nästan alltid klassas som grovt i praxis
    // (se övriga trolöshet-poster ovan). Detta är det första fyndet.
    id: "Göta hovrätt B 3698-22",
    kalla: "domstol.se (pressmeddelande)",
    kalla_url:
      "https://www.domstol.se/nyheter/2023/06/hovratten-meddelar-dom-gallande-atalet-om-troloshet-mot-huvudman-mot-fore-detta-vdn-for-science-park-i-skovde/",
    domstol: "Göta hovrätt (mål B 3698-22, 2023-06)",
    brott_sammanfattning:
      "Det enda verifierade avgörandet i denna kalkylator för trolöshet mot huvudman av " +
      "NORMALGRADEN (ej grov) - de flesta publicerade avgöranden för brottstypen rör den " +
      "grova graden. En före detta VD för ett Science Park-bolag åtalades för att under " +
      "flera år ha låtit bolaget betala privata inköp för drygt 900 000 kr. Tingsrätten " +
      "dömde honom för trolöshet mot huvudman i TIO fall (ca 100 000 kr); hovrätten " +
      "friade honom från åtta av dessa och dömde honom slutligt för endast två fall " +
      "(en hotellövernattning och en elinstallation i bostadshuset, tillsammans " +
      "ca 23 000 kr) - flerfaldighet, om än i mindre skala än vad åklagaren gjorde " +
      "gällande.",
    straffvarde_text:
      "Påföljd: villkorlig dom utan böter. Hovrätten avstod från böter, som annars är det " +
      "normala, eftersom han på grund av brottet förlorat sin tjänst utan ekonomisk " +
      "kompensation och även blivit av med ytterligare en anställning. OBS: endast " +
      "domstol.se:s pressmeddelande har lästs här, inte hela hovrättsdomens fulltext.",
    brottstyper: ["troloshet_mot_huvudman"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_pressmeddelande",
  },
  {
    // Hittad via bredare websökning (lokaltidning, inte lagen.nu/domstol.se) efter att
    // inbrottsstöld-flerfaldighet konstaterats sakna prejudikat i flera tidigare
    // sökrundor. VIKTIGA BEGRÄNSNINGAR jämfört med databasens övriga poster: artikeln
    // anger inget målnummer (kunde därför inte slås upp och läsas i sin helhet), det är
    // bara tingsrättens dom (inte överklagad/fastställd i högre instans veterligen), och
    // straffvärdet ("drygt ett år") är journalistens sammanfattning, inte ett exakt tal.
    id: "Västmanlands tingsrätt (Magazin24, 2026-03-31)",
    kalla: "Magazin24 (lokaltidning)",
    kalla_url:
      "https://magazin24.se/vastmanland/vastra-malardalen/arboga/tjuv-doms-efter-inbrott-i-lagenhet-och-byggstold/",
    domstol: "Västmanlands tingsrätt (målnummer okänt - ej angivet i artikeln)",
    brott_sammanfattning:
      "Det enda hittade exemplet i denna kalkylator på flerfaldighet inom inbrottsstöld: " +
      "en 31-årig man dömdes för inbrottsstöld (inbrott i en lägenhet i Hallstahammar " +
      "mars 2023, klädstöld) och stöld (byggarbetsplats i Arboga april 2024, kapmaskin " +
      "och lasermätare) - två separata tillfällen, olika brottstyper.",
    straffvarde_text:
      "Straffvärdet för den samlade brottsligheten bedömdes enligt artikeln till \"fängelse " +
      "i drygt ett år\". Den slutliga påföljden justerades dock ned till 6 månader enligt " +
      "34 kap. BrB, eftersom brotten upptäckts i efterhand i förhållande till en tidigare, " +
      "orelaterad dom (samma \"nyupptäckt brottslighet\"-mekanik som i NJA 2009 s. 485) " +
      "- de 6 månaderna representerar alltså INTE det renodlade 26 kap. 2 §-resultatet.",
    brottstyper: ["inbrottsstold", "stold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_nyhetsartikel",
  },
  {
    // Hittad via bredare websökning efter att en AI-sammanfattning av sökträffar (felaktigt)
    // blandade ihop denna dom med en helt annan, orelaterad friande dom om en "vaccinbuss" -
    // tvingade fram en direktläsning av själva domstol.se-pressmeddelandet för att reda ut
    // vad som faktiskt hänt. God påminnelse om att aldrig lita på en sammanfattning utan att
    // läsa primärkällan.
    id: "Malmö tingsrätt B 1595-24",
    kalla: "domstol.se (pressmeddelande)",
    kalla_url:
      "https://www.domstol.se/nyheter/2024/07/elva-man-doms-for-valdsamt-upplopp-vid-fridhemsplan-i-stockholm-i-september-2023/",
    domstol: "Malmö tingsrätt (mål B 1595-24, publicerad 2024-07-05)",
    brott_sammanfattning:
      "En av elva män som dömdes för våldsamt upplopp vid Fridhemsplan i Stockholm " +
      "(september 2023) dömdes även för rån och grov misshandel vid en fotbollsmatch i " +
      "Malmö i november 2023: maskerad och tillsammans med andra rånade han kioskpersonal " +
      "på ett flak folköl och misshandlade sedan två anställda som hämnd. Han dömdes också " +
      "för olovligt förfogande över två värmepumpar. Exempel på flera helt olika " +
      "brottstyper i samma dom.",
    straffvarde_text: "Påföljd för mannens samlade brottslighet: fängelse 2 år.",
    brottstyper: ["ran", "grov_misshandel", "olovligt_forfogande"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_pressmeddelande",
  },
  {
    id: "Stockholms tingsrätt B 2798-23",
    kalla: "domstol.se (pressmeddelande)",
    kalla_url: "https://www.domstol.se/nyheter/2023/04/kvinna-doms-for-utpressning-mot-riksdagsledamot/",
    domstol: "Stockholms tingsrätt (mål B 2798-23, 2023-04-04)",
    brott_sammanfattning:
      "Flerfaldighet inom utpressning av normalgraden: en kvinna dömd för både utpressning " +
      "och försök till utpressning mot en riksdagsledamot, genom hot om att polisanmäla " +
      "denne för påstått köp av sexuell tjänst och om att publicera ett foto av sexuell " +
      "natur. Åklagaren yrkade grov utpressning, men tingsrätten ansåg att brotten inte var " +
      "grova.",
    straffvarde_text:
      "Påföljd: skyddstillsyn med samhällstjänst, samt skyldighet att betala tillbaka " +
      "utbytet av brottsligheten.",
    brottstyper: ["utpressning"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_pressmeddelande",
  },
  {
    id: "NJA 2013 s. 1130",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2013s1130",
    domstol: "Högsta domstolen (mål B 4262-12, 2013-12-20) - \"Ocker?\"",
    brott_sammanfattning:
      "FRIANDE DOM (3-2) - visar var gränsen för ocker går, INTE ett flerfaldighetsexempel. " +
      "En kvinna fick under tre veckor 2009 värdepapper, 800 000 kr och en fastighet, " +
      "sammanlagt ca 2 082 000 kr, av sin psykiskt sjuka syster. Tingsrätten dömde för " +
      "grovt ocker, hovrätten friade och HD fastställde den friande domen. Systern var i " +
      "beroende ställning, men det var inte visat att den låg bakom överföringen av pengarna, " +
      "att hon handlat i oförstånd eller att förmånen stod i uppenbart missförhållande till " +
      "vederlaget. För de övriga gåvorna saknades utredning om att hon förmåtts eller påverkats.",
    straffvarde_text:
      "Ingen påföljd - åtalet ogillades. Två skiljaktiga justitieråd ville döma för grovt " +
      "ocker avseende de 800 000 kronorna: straffvärde fängelse 1 år (med hänvisning till " +
      "NJA 2013 s. 654), men villkorlig dom och 200 dagsböter eftersom det gått mer än fyra " +
      "år sedan brottet.",
    brottstyper: ["ocker", "grovt_ocker"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2013 s. 654",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2013s654",
    domstol: "Högsta domstolen (mål B 2360-12, 2013-06-25) - \"Pälshäleriet\"",
    brott_sammanfattning:
      "Gradindelning och påföljd vid häleri. En kvinna förvarade 13 stulna pälsar och 18 " +
      "par jeans (värde ca 533 000 kr) i sin lägenhet i två-tre månader och medverkade till " +
      "viss del vid försäljningen. HD: samma värdegräns som för stöld gäller för häleri - " +
      "omkring fem förhöjda prisbasbelopp talar för grovt brott - och omkring 18 basbelopp " +
      "talar för ett straffvärde på 1 år. Andra omständigheter ska alltid vägas in.",
    straffvarde_text:
      "Grovt häleri, straffvärde 10 månader. Påföljd: villkorlig dom och 180 dagsböter. HD " +
      "mildrade underinstansernas fängelse 1 år.",
    brottstyper: ["grovt_haleri", "haleri"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1990 s. 351",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1990s351",
    domstol: "Högsta domstolen (mål B 780-89, 1990-06-25)",
    brott_sammanfattning:
      "Hur stöldgodsets värde ska beräknas vid häleri. En man köpte ett stort parti stulna " +
      "jeanskläder för 25 000 kr för att sälja vidare. HD: värdet utgår normalt från den " +
      "bestulnes eget försäljningspris, här grossistpris ca 100 000 kr. Värdet räckte inte " +
      "ensamt för grovt brott, men det affärsmässiga upplägget gjorde häleriet grovt.",
    straffvarde_text:
      "Grovt häleri: fängelse 8 månader (HD fastställde underinstansernas straff).",
    brottstyper: ["grovt_haleri", "haleri"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1985 s. 444",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1985s444",
    domstol: "Högsta domstolen (mål B 559-84, 1985-06-07)",
    brott_sammanfattning:
      "En serie av sex stölder och ett stort antal hälerier under knappt fyra år. HD bedömde " +
      "stölderna och de senare hälerierna som grova eftersom de var led i en systematisk " +
      "brottslig verksamhet, trots att hovrätten inte ansett något av brotten grovt sett " +
      "för sig. Två tidiga hälerier låg så långt före de andra att de inte räknades som " +
      "grova; ett av dem var därför preskriberat.",
    straffvarde_text:
      "Fängelse 1 år för den samlade brottsligheten (HD behöll hovrättens straff trots " +
      "strängare rubricering). Ett skiljaktigt justitieråd ville döma till villkorlig dom " +
      "och böter på grund av sjukdom.",
    brottstyper: ["grov_stold", "stold", "grovt_haleri", "haleri"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2003 s. 295",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2003s295",
    domstol: "Högsta domstolen (mål B 1176-03, 2003-06-19)",
    brott_sammanfattning:
      "Försök till grov utpressning och grovt vapenbrott. En man höll en skarpladdad pistol " +
      "mot en annans panna, avfyrade den intill hans huvud och krävde 15 000 kr. HD: " +
      "ledning ska inte hämtas från straffskalan för grovt rån, eftersom lagstiftaren sett " +
      "strängare på rån. När vapnet redan beaktats vid utpressningen får vapenbrottet " +
      "begränsad inverkan på det samlade straffet.",
    straffvarde_text:
      "Fängelse 1 år 4 månader för båda brotten (HD fastställde). Skalan för grov " +
      "utpressning var då 6 månader-6 år, alltså lägre än i dag.",
    brottstyper: ["grov_utpressning"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1997 s. 507",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1997s507",
    domstol: "Högsta domstolen (mål B 1047-96, 1997-07-09) - \"Utpressningen i Östersund\"",
    brott_sammanfattning:
      "Gränsen mellan rån och utpressning. En man lät en okänd person hota en säljare med " +
      "vapen och kniv i hemmet för att få tillbaka köpeskillingen för en glassmaskin. " +
      "Betalningen skedde två dagar senare. HD: hotet var då inte omedelbart överhängande, " +
      "så det var utpressning av normalgraden och inte rån som underinstanserna ansett.",
    straffvarde_text:
      "Utpressning: fängelse 1 år (samma straff som underinstanserna dömt ut för anstiftan " +
      "av rån).",
    brottstyper: ["utpressning", "ran"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2021 s. 73",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2021s73",
    domstol: "Högsta domstolen (mål B 423-20, 2021-03-04) - \"Torpeden\"",
    brott_sammanfattning:
      "Försök till grov misshandel och ringa narkotikabrott. En man försökte mot betalning " +
      "krossa en knäskål på målsäganden men övermannades snabbt. HD: skadan han avsåg " +
      "skulle inte ha varit bestående i lagens mening, så försöket gällde grov och inte " +
      "synnerligen grov misshandel. Visar även hur straffvärdet sänks vid försök.",
    straffvarde_text:
      "Fullbordat brott hade motsvarat 3 år 6 månader; försöket drygt 2 år. " +
      "Narkotikabrottet påverkade inte det samlade straffvärdet. Påföljd: fängelse 2 år med " +
      "hänsyn till en tidigare villkorlig dom (34 kap. 2 § BrB). Hovrätten hade dömt till 3 " +
      "år.",
    brottstyper: ["grov_misshandel", "synnerligen_grov_misshandel"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2011 s. 89",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2011s89",
    domstol: "Högsta domstolen (mål B 53-11, 2011-04-19) - \"Synnerligen grov misshandel?\"",
    brott_sammanfattning:
      "Gränsen mellan grov och synnerligen grov misshandel. Två män sparkade en liggande " +
      "man upprepade gånger mot huvud och kropp, gick därifrån och återkom. Skadorna var " +
      "delvis livshotande men inte bestående. HD: misshandeln var grov, inte synnerligen " +
      "grov. Den uppsåtliga skadans omfattning är i allmänhet avgörande för graden. Hoten " +
      "under misshandeln bestraffades inte särskilt.",
    straffvarde_text:
      "Straffvärde och påföljd: fängelse 3 år för båda. Att den ene även dömdes för en " +
      "stöld ledde inte till längre straff. Minimistraffen var då lägre än i dag.",
    brottstyper: ["synnerligen_grov_misshandel", "grov_misshandel"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2021 s. 139",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2021s139",
    domstol: "Högsta domstolen (mål B 5575-20, 2021-03-19) - \"Fiskekniven\"",
    brott_sammanfattning:
      "Grov misshandel och grovt vållande till annans död genom samma gärning: två knivhugg " +
      "i låret som ledde till döden. HD: när omständigheterna är desamma för båda brotten " +
      "får de inte fullt genomslag för vart och ett av dem i den samlade bedömningen.",
    straffvarde_text:
      "Samlat straffvärde och påföljd: fängelse 4 år. HD sänkte hovrättens 5 år; " +
      "tingsrätten hade dömt till 3 år 6 månader.",
    brottstyper: ["grov_misshandel"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2017 s. 1129",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2017s1129",
    domstol: "Högsta domstolen (mål B 1776-17, 2017-12-22) - \"Skärpet\"",
    brott_sammanfattning:
      "Gränsen mellan ringa misshandel och normalgraden när offret är ett barn. En förälder " +
      "slog sin åttaåriga dotter en gång över benen med ett skärp, vilket gav kortvarig och " +
      "lindrig smärta. HD: ringa brott, även om det är försvårande att offret var ett litet " +
      "barn i hemmet och att ett föremål användes.",
    straffvarde_text:
      "Ringa misshandel: 100 dagsböter (HD höjde hovrättens 60).",
    brottstyper: ["ringa_misshandel", "misshandel"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2024 s. 335",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2024s335",
    domstol: "Högsta domstolen (mål B 406-24, 2024-05-31) - \"Vinkelslipen\"",
    brott_sammanfattning:
      "En cykeltjuv dödshotade en person med en påslagen vinkelslip. HD: vinkelslipen " +
      "räknas som vapen, men hotet var inte så akut att det påtagligt förstärkts, eftersom " +
      "han inte gjorde utfall och höll avstånd. Olaga hot av normalgraden, inte grovt som " +
      "underinstanserna ansett.",
    straffvarde_text:
      "Samlat straffvärde för hotet och stölden: 10 månader. Påföljd: fängelse 10 månader " +
      "(sänkt från 1 år) på grund av brottets art och återfall.",
    brottstyper: ["olaga_hot", "grovt_olaga_hot", "stold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2020 s. 510",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2020s510",
    domstol: "Högsta domstolen (mål B 6337-19, 2020-06-12) - \"Hotet mot gymnasieskolan\"",
    brott_sammanfattning:
      "En 16-åring skrev på Snapchat att han skulle skjuta alla på sin gymnasieskola, ca 2 " +
      "500 personer. HD: eleverna och personalen är en avgränsad krets, så hotet är ett " +
      "olaga hot och inte ett hot mot en obestämd allmänhet. Domen var oenig (3-2): två " +
      "justitieråd ville fria eftersom uppsåtet inte var styrkt.",
    straffvarde_text:
      "Ungdomstjänst 30 timmar (HD fastställde). Hovrätten bedömde straffvärdet till ett " +
      "par månaders fängelse för en vuxen.",
    brottstyper: ["olaga_hot"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2008 s. 1010",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2008s1010",
    domstol: "Högsta domstolen (mål B 4684-07, 2008-11-03)",
    brott_sammanfattning:
      "Misshandel och olaga hot vid samma tillfälle samt övergrepp i rättssak. En man drog " +
      "en kvinna nedför en trappa, tryckte en kniv mot hennes hals och hotade att skära av " +
      "den. HD: huvudregeln är att döma för alla brott när en gärning uppfyller flera " +
      "brottsbeskrivningar. Misshandeln var mer än en underordnad del av hotet, så han " +
      "dömdes för båda. Hotet var allvarligt men inte grovt.",
    straffvarde_text:
      "Samlat straffvärde: 4 månader. Påföljd: villkorlig dom med samhällstjänst 120 " +
      "timmar. Två skiljaktiga justitieråd ansåg hotet grovt och ville döma till fängelse 6 " +
      "månader.",
    brottstyper: ["olaga_hot", "grovt_olaga_hot", "misshandel"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2002 s. 270",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2002s270",
    domstol: "Högsta domstolen (mål B 1234-02, 2002-05-27)",
    brott_sammanfattning:
      "En 20-åring rånade en taxiförare under hot med laddad gaspistol och förde bort " +
      "henne. Han dömdes för grovt rån, olaga frihetsberövande, grov våldtäkt, stöld och " +
      "tillgrepp av fortskaffningsmedel. HD bedömde rånet som grovt, främst eftersom " +
      "vapenhotet riktades mot en så utsatt yrkesgrupp; hovrätten hade ansett det vara rån " +
      "av normalgraden.",
    straffvarde_text:
      "Samlat straffvärde för en vuxen: mellan 7 och 8 år. Påföljd: fängelse 5 år på grund " +
      "av ålder och bristande mognad. Minimistraffet för grovt rån var då 4 år.",
    brottstyper: ["grovt_ran"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2017 s. 814",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2017s814",
    domstol: "Högsta domstolen (mål B 3492-17, 2017-11-09) - \"Grillen\"",
    brott_sammanfattning:
      "Gränsen mellan grovt och synnerligen grovt narkotikabrott. En man ledde organiserad " +
      "försäljning av kokain (drygt 1 kg) och cannabis (drygt 700 g) från en grillkiosk " +
      "under en knapp månad. HD: mängden var särskilt stor men inte synnerligen stor, och " +
      "verksamheten var lokal med få inblandade. Därför grovt brott, inte synnerligen grovt " +
      "som tingsrätten ansett.",
    straffvarde_text:
      "Straffvärde 5 år 6 månader. Påföljd: fängelse 5 år 4 månader med hänsyn till " +
      "häktning med restriktioner.",
    brottstyper: ["grovt_narkotikabrott", "synnerligen_grovt_narkotikabrott"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2012 s. 528",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2012s528",
    domstol: "Högsta domstolen (mål B 1158-12, 2012-07-13)",
    brott_sammanfattning:
      "Riktpunkt för kokain. En man innehade 87,53 gram kokain för försäljning och dömdes " +
      "även för innehav och bruk av cannabis. HD: omkring 100 gram kokain är en riktpunkt " +
      "för grovt brott. Mängden låg strax under, men försäljnings- och vinstsyftet gjorde " +
      "brottet grovt.",
    straffvarde_text:
      "Straffvärde och påföljd: fängelse 2 år 3 månader (höjt från 1 år 9 månader). " +
      "Cannabisbrotten påverkade inte det samlade straffvärdet nämnvärt.",
    brottstyper: ["grovt_narkotikabrott", "narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1981 s. 718",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1981s718",
    domstol: "Högsta domstolen (mål B 246-79, 1981-06-18)",
    brott_sammanfattning:
      "FRIANDE DOM - visar gränsen för ocker vid gåvor. En man tog emot frimärksalbum värda " +
      "ca 100 000 kr av en äldre man som påstods handla i oförstånd. HD: vid gåva krävs att " +
      "mottagaren på något sätt har förmått eller påverkat givaren. Att bara ta emot gåvan " +
      "räcker inte, och någon påverkan hade åklagaren inte påstått.",
    straffvarde_text:
      "Ingen påföljd - åtalet ogillades. Hovrätten hade dömt till villkorlig dom och 50 " +
      "dagsböter.",
    brottstyper: ["ocker"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1996 s. 152",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1996s152",
    domstol: "Högsta domstolen (mål B 5321-93, 1996-03-12)",
    brott_sammanfattning:
      "FRIANDE DOM - visar gränsen för trolöshet mot huvudman. En styrelseordförande lät " +
      "ett börsbolag köpa aktier av bolagets VD till ett pris över börskursen. HD: det var " +
      "inte styrkt att ordföranden missbrukat sin ställning. VD:n var jävig och företrädde " +
      "inte bolaget i affären, och kunde därför inte heller dömas.",
    straffvarde_text:
      "Ingen påföljd - åtalen ogillades. Hovrätten hade dömt båda för trolöshet mot " +
      "huvudman till villkorlig dom och dagsböter.",
    brottstyper: ["troloshet_mot_huvudman", "grov_troloshet_mot_huvudman"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2007 s. 973",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2007s973",
    domstol: "Högsta domstolen (mål B 4554-06, 2007-12-10) - \"Socialbidragen\"",
    brott_sammanfattning:
      "25 felaktigt utbetalade socialbidrag under drygt 2,5 år, tillsammans 115 980 kr men " +
      "högst 6 300 kr per gång. HD: varje utbetalning var ett eget bedrägeri av " +
      "normalgraden. Att brotten är många gör dem inte grova; antalet ska i stället beaktas " +
      "när det gemensamma straffet bestäms (26 kap. 2 § BrB).",
    straffvarde_text:
      "Ingen påföljd: brott av normalgraden var preskriberade, så åtalet ogillades. Visar " +
      "att rubriceringen kan avgöra hela målet.",
    brottstyper: ["bedrageri", "grovt_bedrageri"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2023 s. 560",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2023s560",
    domstol: "Högsta domstolen (mål B 2659-22, 2023-06-16) - \"Fruktkniven\"",
    brott_sammanfattning:
      "Gränsen mellan misshandel och grov misshandel. En man tog struptag och högg med en " +
      "fruktkniv, men skadorna blev lindriga. HD: misshandel av normalgraden. Han dömdes " +
      "även för ytterligare en misshandel, tre fall av olaga hot och ringa narkotikabrott.",
    straffvarde_text:
      "Svåraste misshandeln: något över 1 år. Samlat straffvärde och påföljd: fängelse 1 år " +
      "4 månader (hovrätten: 1 år 8 månader).",
    brottstyper: ["misshandel", "grov_misshandel", "olaga_hot"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2012 s. 510",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2012s510",
    domstol: "Högsta domstolen (mål B 965-12, 2012-07-11) - \"Bagageutrymmesdomen\"",
    brott_sammanfattning:
      "En man förvarade 4 973 ecstasytabletter i en bil under ungefär ett dygn och dömdes " +
      "även för grovt vapenbrott m.m. HD: narkotikabrott av normalgraden, eftersom " +
      "befattningen var begränsad. Riktpunkten för grovt brott är omkring 5 000 " +
      "ecstasytabletter eller 500 gram amfetamin, men mängden är inte ensamt avgörande.",
    straffvarde_text:
      "Narkotikabrottet: 1 år 6 månader. Samlat med de övriga brotten: fängelse 2 år 6 " +
      "månader.",
    brottstyper: ["narkotikabrott", "grovt_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2012 s. 535",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2012s535",
    domstol: "Högsta domstolen (mål B 1018-12, 2012-07-17) - \"Cannabissmugglingsdomen\"",
    brott_sammanfattning:
      "Två kurirer transporterade nästan 68 kg cannabis från Danmark till Sverige. HD: " +
      "grovt narkotikabrott, men mängden får allt mindre betydelse ju större den är. " +
      "Riktpunkten för grovt brott är omkring 5 kg cannabis.",
    straffvarde_text:
      "Straffvärde och påföljd: fängelse 4 år 6 månader för den ene (underinstanserna: 6 " +
      "år) och 4 år för den andre, som var drygt 20 år. En mindre narkotikasmuggling " +
      "påverkade inte det samlade straffvärdet.",
    brottstyper: ["grovt_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2011 s. 357",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2011s357",
    domstol: "Högsta domstolen (mål B 5412-10, 2011-06-16) - \"Mefedrondomen\"",
    brott_sammanfattning:
      "Två inköp av vardera 1 kg mefedron samt försök och stämpling till ytterligare inköp. " +
      "HD: mängd och sort får inte tillämpas schematiskt; en helhetsbedömning ska göras av " +
      "bl.a. preparatets farlighet, gärningsmannens roll och vinstsyftet.",
    straffvarde_text:
      "Samlat straffvärde och påföljd: fängelse 4 år (tingsrätten: 6 år). En medtilltalad " +
      "som försökt köpa 100 gram: straffvärde 3 månader, villkorlig dom med samhällstjänst " +
      "100 timmar.",
    brottstyper: ["grovt_narkotikabrott", "narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2012 s. 650",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2012s650",
    domstol: "Högsta domstolen (mål B 5908-10, 2012-10-31) - \"Andra mefedrondomen\"",
    brott_sammanfattning:
      "Internethandel med mefedron mellan säljare, mellanhand och köpare. Köparnas " +
      "upprepade innehav bedömdes som fristående brott: fem gram eller mer räknades som " +
      "normalgraden, mindre mängder som ringa. Tydligt exempel på hur många små brott vägs " +
      "samman.",
    straffvarde_text:
      "Köpare med 16 innehav (elva av normalgraden à 14 dagar, fem ringa): samlat 2 " +
      "månader. Köpare med 8 respektive 9 innehav: 3 månader vardera. Säljarna: fängelse 3 " +
      "år respektive 1 år 8 månader (den senare var 19 år).",
    brottstyper: ["grovt_narkotikabrott", "narkotikabrott", "ringa_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2012 s. 849",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2012s849",
    domstol: "Högsta domstolen (mål B 5579-11, 2012-12-05) - \"Femtiotablettersdomen\"",
    brott_sammanfattning:
      "Tre innehav av ecstasy: ett med 50 tabletter, varav fem gavs bort till vänner, och " +
      "två med fem tabletter vardera. HD: 50 tabletter är narkotikabrott av normalgraden, " +
      "medan innehaven av fem tabletter är ringa brott värda 50 dagsböter var.",
    straffvarde_text:
      "Det större innehavet: något över 14 dagar. Samlat straffvärde: 21 dagar. Påföljd: " +
      "villkorlig dom och 140 dagsböter (underinstanserna: fängelse 8 månader).",
    brottstyper: ["narkotikabrott", "ringa_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2008 s. 653",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2008s653",
    domstol: "Högsta domstolen (mål B 301-08, 2008-06-03) - \"0,73 gram kokain\"",
    brott_sammanfattning:
      "Gränsen för ringa narkotikabrott vid kokain. En man innehade 0,73 gram för eget " +
      "bruk. HD: innehav av mer än 0,6 gram kokain är normalt inte ringa.",
    straffvarde_text:
      "Narkotikabrott av normalgraden: villkorlig dom och 90 dagsböter (hovrätten: fängelse " +
      "1 månad).",
    brottstyper: ["narkotikabrott", "ringa_narkotikabrott"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2017 s. 415",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2017s415",
    domstol: "Högsta domstolen (mål B 4368-16, 2017-05-19) - \"Det delvis förbrukade narkotikainnehavet\"",
    brott_sammanfattning:
      "Ska den som både innehaft och använt samma narkotika dömas för två brott? HD: nej, " +
      "bruket ingår i innehavet när det gäller samma narkotika. Då räknas det som ett " +
      "brott, och ingen sammanläggning ska göras.",
    straffvarde_text:
      "40 dagsböter för innehavet och ett senare bruk vid ett annat tillfälle (HD " +
      "fastställde).",
    brottstyper: ["ringa_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2021 s. 3",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2021s3",
    domstol: "Högsta domstolen (mål B 978-20, 2021-02-22) - \"Den andra sortens narkotika\"",
    brott_sammanfattning:
      "Uppföljning av NJA 2017 s. 415. HD: bruk av en annan sorts narkotika än den som " +
      "innehafts är ett eget brott. Den tilltalade dömdes därför för tre ringa " +
      "narkotikabrott.",
    straffvarde_text:
      "Samlat: 120 dagsböter (hovrätten: 110).",
    brottstyper: ["ringa_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2019 s. 1032",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2019s1032",
    domstol: "Högsta domstolen (mål B 5524-18, 2019-12-27) - \"Tablettförvaringen\"",
    brott_sammanfattning:
      "En person förvarade drygt 2 500 tramadoltabletter och knappt 6 300 " +
      "bensodiazepintabletter åt en vän. Frågan var om skyddstillsyn kombinerad med ett " +
      "kort fängelsestraff kunde ersätta ett längre fängelsestraff. HD: det kräver starka " +
      "skäl, t.ex. personliga förhållanden, och ordnad social situation räckte inte.",
    straffvarde_text:
      "Narkotikabrott av normalgraden, straffvärde drygt 1 år. Påföljd: fängelse 1 år (HD " +
      "fastställde).",
    brottstyper: ["narkotikabrott"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2021 s. 525",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2021s525",
    domstol: "Högsta domstolen (mål B 6249-20, 2021-06-30) - \"Narkotikadistributören\"",
    brott_sammanfattning:
      "Två fall av grovt narkotikabrott. En man packade och skickade narkotika som sålts " +
      "via Darknet och greps vid en överlämning. Han berättade tidigt och utförligt om " +
      "allt. HD: uppgifter av väsentlig betydelse för utredningen ska ge ett märkbart " +
      "avdrag på straffet (29 kap. 5 § BrB).",
    straffvarde_text:
      "Samlat straffvärde 5 år 3 månader, sänkt med 6 månader för medverkan i utredningen " +
      "och därutöver för ovanligt svåra häktningsförhållanden. Påföljd: fängelse 4 år 6 " +
      "månader (hovrätten: 5 år).",
    brottstyper: ["grovt_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2019 s. 553",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2019s553",
    domstol: "Högsta domstolen (mål B 549-19, 2019-06-19) - \"Människorovet\"",
    brott_sammanfattning:
      "Människorov och grov misshandel vid samma händelse. HD: lindrigare våld ingår " +
      "normalt i människorovet, men grov misshandel ska bestraffas särskilt. Eftersom " +
      "brotten överlappar kan det behöva beaktas så att det samlade straffet inte blir för " +
      "strängt.",
    straffvarde_text:
      "Samlat med övriga brott, bl.a. ett mindre grovt människorov mot en annan person: " +
      "fängelse 5 år 6 månader (HD fastställde; tingsrätten: 2 år 6 månader).",
    brottstyper: ["grov_misshandel"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2016 s. 763",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2016s763",
    domstol: "Högsta domstolen (mål B 379-16, 2016-07-14) - \"Knivhugget mot mopedisten\"",
    brott_sammanfattning:
      "Ett enda knivhugg i ryggen ledde till döden. HD: uppsåt att döda var inte styrkt, så " +
      "gärningen var synnerligen grov misshandel och grovt vållande till annans död i " +
      "stället för mord. Mannens psykiska störning var förmildrande. Ett skiljaktigt " +
      "justitieråd ville döma för mord.",
    straffvarde_text:
      "Samlat straffvärde och påföljd: fängelse 6 år (hovrätten: 14 år för mord). " +
      "Minimistraffet för synnerligen grov misshandel var då 4 år.",
    brottstyper: ["synnerligen_grov_misshandel", "grov_misshandel"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2018 s. 574",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2018s574",
    domstol: "Högsta domstolen (mål B 4885-17, 2018-07-05) - \"Brevinkastet\"",
    brott_sammanfattning:
      "Två personer kastade in en tänd smällare genom ett brevinkast. Den exploderade i " +
      "målsägandens hand och gav betydande skador. HD: grov misshandel, bl.a. därför att " +
      "angreppet var oprovocerat och skedde i hemmet, trots att skadorna inte var svåra i " +
      "lagens mening. Domen klargör också när asperation gäller vid tidigare domar (34 kap. " +
      "BrB).",
    straffvarde_text:
      "Fängelse 1 år 2 månader. Hovrätten hade bedömt misshandeln som normalgraden. " +
      "Minimistraffet för grov misshandel var då lägre än i dag.",
    brottstyper: ["grov_misshandel", "misshandel"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2013 s. 922",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2013s922",
    domstol: "Högsta domstolen (mål B 2089-12, 2013-11-01) - \"Misshandeln i Delsbo\"",
    brott_sammanfattning:
      "Val av påföljd vid misshandel med högt straffvärde. HD: när varken villkorlig dom " +
      "eller skyddstillsyn räcker ensamt kan skyddstillsyn förenas med ett kort " +
      "fängelsestraff.",
    straffvarde_text:
      "Straffvärde 10 månader. Påföljd: skyddstillsyn och fängelse 2 månader (HD " +
      "fastställde).",
    brottstyper: ["misshandel"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2025 s. 1408",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2025s1408",
    domstol: "Högsta domstolen (mål B 4130-24, 2025-12-30) - \"Andnöden\"",
    brott_sammanfattning:
      "Struptag under 10-15 sekunder som gav andnöd. HD: andnöd räknas i regel som smärta, " +
      "och utrymmet är litet för att bedöma en sådan gärning som ringa. Här var det med " +
      "marginal misshandel av normalgraden. Den tilltalade dömdes även för barnfridsbrott.",
    straffvarde_text:
      "Villkorlig dom med samhällstjänst 75 timmar; fängelse hade annars blivit 2 månader " +
      "(HD fastställde).",
    brottstyper: ["misshandel", "ringa_misshandel"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2025 s. 530",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2025s530",
    domstol: "Högsta domstolen (mål B 5190-24, 2025-05-22) - \"Det filmade hotet\"",
    brott_sammanfattning:
      "Ett hot uttalades till målsägandens far i ett samtal som filmades, och han visade " +
      "senare filmen för målsäganden. HD: även ett hot som förs vidare av någon annan kan " +
      "vara olaga hot, om det fanns en beaktansvärd risk för det och den som hotade var " +
      "likgiltig inför risken. Domen var oenig (3-2): två justitieråd ville fria.",
    straffvarde_text:
      "Olaga hot: 60 dagsböter (HD fastställde).",
    brottstyper: ["olaga_hot"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2009 s. 559",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2009s559",
    domstol: "Högsta domstolen (mål B 3439-07, 2009-09-29) - \"Fickstölden\"",
    brott_sammanfattning:
      "Grov stöld och försök till grov stöld genom fickstölder från äldre. HD: fickstöld " +
      "som är grov är brott av sådan art att fängelse normalt ska väljas. Ett skiljaktigt " +
      "justitieråd ville döma till villkorlig dom.",
    straffvarde_text:
      "Fängelse 6 månader för båda brotten (HD fastställde). Minimistraffet för grov stöld " +
      "var då 6 månader.",
    brottstyper: ["grov_stold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2021 s. 740",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2021s740",
    domstol: "Högsta domstolen (mål B 6641-20, 2021-10-08) - \"Kaféstölden\"",
    brott_sammanfattning:
      "Stöld av en ryggsäck som stod alldeles intill ägaren på ett kafé. HD: stölden var " +
      "grov, men presumtionen för fängelse vid fickstölder (NJA 2009 s. 559) ska inte " +
      "utvidgas till detta fall.",
    straffvarde_text:
      "Villkorlig dom i stället för underinstansens fängelse 6 månader. Inga dagsböter, " +
      "eftersom mannen redan varit frihetsberövad 14 dagar.",
    brottstyper: ["grov_stold"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2023 s. 9",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2023s9",
    domstol: "Högsta domstolen (mål B 6172-21, 2023-02-02) - \"Fentanylstölden\"",
    brott_sammanfattning:
      "En sjuksköterska stal vid upprepade tillfällen narkotikaklassade läkemedel på " +
      "arbetsplatsen. HD: flera fall av stöld av normalgraden, inte grov stöld, samt " +
      "narkotikabrott.",
    straffvarde_text:
      "Samlat straffvärde 10 månader. Påföljd: fängelse 6 månader med hänsyn till bl.a. " +
      "förlorad anställning och lång handläggning (hovrätten: 1 år).",
    brottstyper: ["stold", "grov_stold", "narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2003 s. 121",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2003s121",
    domstol: "Högsta domstolen (mål B 719-03, 2003-04-01) - \"Den öppna dörren\"",
    brott_sammanfattning:
      "En väska togs från hallen i en villa vars ytterdörr stod öppen. HD: intrång i bostad " +
      "talar för grov stöld men är inte ensamt avgörande. Detta var en impulshandling, " +
      "intrånget var lindrigt och värdet ringa, så brottet var stöld av normalgraden. Domen " +
      "är äldre än det särskilda brottet inbrottsstöld, så utgången kan bli en annan i dag.",
    straffvarde_text:
      "Fängelse 6 månader tillsammans med ytterligare en stöld (tingsrätten: 8 månader).",
    brottstyper: ["stold", "grov_stold", "inbrottsstold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1981 s. 273",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1981s273",
    domstol: "Högsta domstolen (mål B 16-81, 1981-02-04) - \"Rånet i lägenheten\"",
    brott_sammanfattning:
      "Tre unga män lockade en man till en lägenhet, överraskade honom där och fick honom " +
      "att lämna ifrån sig sin plånbok. Den dömde tog tag i honom och måttade ett slag. HD: " +
      "mannen var ensam mot tre i ett utsatt läge och upplevde trängande fara, så gärningen " +
      "var rån och inte stöld i kombination med olaga hot.",
    straffvarde_text:
      "Fängelse 1 år (HD fastställde; tingsrätten: 3 månader). Minimistraffet för rån var " +
      "då lägre än i dag.",
    brottstyper: ["ran", "stold", "olaga_hot"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2008 s. 900",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2008s900",
    domstol: "Högsta domstolen (mål B 104-08, 2008-09-30) - \"Två DVD-filmer\"",
    brott_sammanfattning:
      "En man snattade två filmer för 118 kr och slog väktaren flera gånger när han " +
      "stoppades. HD: våldet var så omfattande att gärningen var rån trots det låga värdet. " +
      "Domen var oenig (3-2): två justitieråd ville döma för snatteri och våld mot " +
      "tjänsteman.",
    straffvarde_text:
      "Fängelse 1 år, inklusive ett ringa narkotikabrott. Minimistraffet för rån var då 1 " +
      "år.",
    brottstyper: ["ran", "ringa_stold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2023 s. 540",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2023s540",
    domstol: "Högsta domstolen (mål B 1598-22, 2023-06-14) - \"Chauffören och rånförsöket\"",
    brott_sammanfattning:
      "En man körde rånarna till och från platsen för ett rånförsök. HD: han var " +
      "medhjälpare, inte gärningsman, eftersom det inte var visat att han deltagit i " +
      "planering eller genomförande. Att köra någon till eller från brottsplatsen är " +
      "typiskt sett medhjälp. Han dömdes även för ringa narkotikabrott.",
    straffvarde_text:
      "Skyddstillsyn och fängelse 2 månader (underinstanserna: 3 månader).",
    brottstyper: ["ran"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2023 s. 177",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2023s177",
    domstol: "Högsta domstolen (mål B 5666-22, 2023-03-22) - \"Medhjälparen i Linanäs\"",
    brott_sammanfattning:
      "En man följde med till ett rån, visste vad som skulle hända och stod med på platsen. " +
      "HD: redan närvaron kan vara medhjälp när den ger stöd åt gärningsmannen. Tingsrätten " +
      "hade friat.",
    straffvarde_text:
      "Medhjälp till rån: straffvärde och påföljd fängelse 1 år (hovrätten: 1 år 3 " +
      "månader).",
    brottstyper: ["ran"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1989 s. 810",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1989s810",
    domstol: "Högsta domstolen (mål B 814-88, 1989-12-20) - \"Bedrägeriet mot Fiskars\"",
    brott_sammanfattning:
      "Två personer beställde, var för sig, varor för ca 185 000 kr och förteg att de " +
      "saknade vilja och förmåga att betala. HD: grovt bedrägeri på grund av beloppen, " +
      "trots att säljaren inte kontrollerat köparna. Ett justitieråd var skiljaktigt i " +
      "fråga om rubriceringen.",
    straffvarde_text:
      "Villkorlig dom för båda (underinstanserna: fängelse 8 respektive 10 månader).",
    brottstyper: ["grovt_bedrageri", "bedrageri"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2016 s. 39",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2016s39",
    domstol: "Högsta domstolen (mål B 5336-14, 2016-02-24) - \"Budgivningsbedrägeriet\"",
    brott_sammanfattning:
      "Falska bud lämnades för att driva upp priset på en bostadsrätt till säljarnas " +
      "fördel. HD: det är bedrägeri mot köparna. Skada uppstår genom att budgivningen sätts " +
      "ur spel, även om det är oklart vad priset annars hade blivit.",
    straffvarde_text:
      "Villkorlig dom och 50 dagsböter samt skadestånd 200 000 kr. Hovrätten hade friat.",
    brottstyper: ["bedrageri"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2024 s. 763",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2024s763",
    domstol: "Högsta domstolen (mål B 394-23, 2024-11-20) - \"Bolånebedrägeriet\"",
    brott_sammanfattning:
      "Ett bolån på 1 581 950 kr beviljades med hjälp av falska handlingar. HD: banken led " +
      "skada redan genom den ökade risken, trots att den hade pant och lånet sköttes.",
    straffvarde_text:
      "Grovt bedrägeri: villkorlig dom och 100 dagsböter (HD fastställde hovrättens dom; " +
      "tingsrätten: normalgraden och 50 dagsböter).",
    brottstyper: ["grovt_bedrageri", "bedrageri"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2003 s. 414",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2003s414",
    domstol: "Högsta domstolen (mål B 2100-02, 2003-10-14) - \"Fondmäklaren på Alfred Berg\"",
    brott_sammanfattning:
      "En fondmäklare dömdes för grov trolöshet mot huvudman och grov förskingring. HD: " +
      "oskäligt lång handläggning, här nära nio år, ska ge en tydlig strafflindring.",
    straffvarde_text:
      "Samlat straffvärde 3 år, halverat till 1 år 6 månader på grund av tidsutdräkten. " +
      "Påföljd: fängelse 1 år efter hänsyn även till bl.a. avskedande.",
    brottstyper: ["grov_troloshet_mot_huvudman", "troloshet_mot_huvudman"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1984 s. 564",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1984s564",
    domstol: "Högsta domstolen (mål B 1118-83, 1984-07-13) - \"Omegaklockorna\"",
    brott_sammanfattning:
      "När preskriptionstiden börjar löpa vid häleri. HD: tiden räknas från den första " +
      "fullbordade hälerihandlingen, även om befattningen med stöldgodset fortsätter. Två " +
      "av hälerierna var därför preskriberade och ska inte räknas med i det samlade " +
      "straffet.",
    straffvarde_text:
      "Åtalet för två hälerier föll. Straffet för de övriga brotten, fängelse 6 månader, " +
      "stod fast.",
    brottstyper: ["haleri"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "HD B 3736-25 (2026-11-04)",
    kalla: "Högsta domstolen",
    kalla_url: "https://rattspraxis.etjanst.domstol.se/sok/publicering/8ece2634-a389-4b3b-b92b-96f6e2288aea",
    domstol: "Högsta domstolen (mål B 3736-25, 2026-11-04) - \"Underhållsstödet i Landskrona\"",
    brott_sammanfattning:
      "BIDRAGSBROTT - ledning för gränsen mellan ringa bedrägeri och bedrägeri. Fem " +
      "utbetalningar av underhållsstöd på vardera 1 723 kr. HD: värdet bör som utgångspunkt " +
      "väga lika vid olika ringa förmögenhetsbrott, så värdegränsen är densamma som för " +
      "ringa stöld, numera 1 500 kr. Vid bidragsbrott och bedrägeri finns dock särskild " +
      "anledning att också se till övriga omständigheter.",
    straffvarde_text:
      "Bidragsbrott av normalgraden, men straffet sattes under minimum eftersom kvinnan " +
      "pressats till gärningarna (23 kap. 5 § BrB): 80 dagsböter (underinstanserna: " +
      "villkorlig dom och böter).",
    brottstyper: ["ringa_bedrageri", "bedrageri"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2025 s. 992",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2025s992",
    domstol: "Högsta domstolen (mål B 2105-25, 2025-10-08) - \"Vapenbilden\"",
    brott_sammanfattning:
      "HOT MOT TJÄNSTEMAN - ledning även för gränsen mellan olaga hot och grovt olaga hot, " +
      "som har liknande kvalifikationsgrunder. En man skickade upprepade dödshot och en " +
      "bild där han riktade en pistol mot kameran till en socialtjänsthandläggare. HD: en " +
      "bild på ett vapen räcker normalt inte för att hotet ska vara påtagligt förstärkt med " +
      "vapen, men en samlad bedömning gjorde ändå brottet grovt.",
    straffvarde_text:
      "Samlat med brott mot knivlagen, våldsamt motstånd och tre ringa narkotikabrott: " +
      "fängelse 1 år 2 månader (HD fastställde; tingsrätten: 1 år 6 månader).",
    brottstyper: ["grovt_olaga_hot", "olaga_hot"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2025 s. 1203",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2025s1203",
    domstol: "Högsta domstolen (mål B 1462-25, 2025-12-09) - \"Datorsalen\"",
    brott_sammanfattning:
      "En 15-årig elev misshandlade sin lärare efter en diskussion som trappats upp mot " +
      "hans vilja. HD: en neuropsykiatrisk funktionsnedsättning kan sänka straffvärdet när " +
      "den gjort det svårare att kontrollera handlandet, särskilt om den tilltalade inte " +
      "ensam skapat situationen.",
    straffvarde_text:
      "Misshandeln: 2 månader, sänkt till 1 månad. En ringa misshandel vid sidan av " +
      "påverkade inte det samlade straffvärdet. Påföljd: ungdomsvård (straffmätningsvärde " +
      "100 dagsböter).",
    brottstyper: ["misshandel", "ringa_misshandel"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2020 s. 615",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2020s615",
    domstol: "Högsta domstolen (mål B 958-20, 2020-07-08) - \"Vapnet och kokainpartiet\"",
    brott_sammanfattning:
      "En man hade en pistol lätt åtkomlig i bostaden där han hanterade narkotika för " +
      "försäljning. HD: ett vapen i en sådan miljö talar starkt för att vapenbrottet är " +
      "grovt. Han dömdes också för två narkotikabrott, ett ringa narkotikabrott och " +
      "rattfylleri.",
    straffvarde_text:
      "Grovt vapenbrott: 2 år. Samlat för alla brott: fängelse 2 år 3 månader (tingsrättens " +
      "beräkning med asperationsprincipen, HD fastställde).",
    brottstyper: ["narkotikabrott", "narkotikabrott_forsaljning", "ringa_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2021 s. 1102",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2021s1102",
    domstol: "Högsta domstolen (mål B 4564-21, 2021-12-21) - \"Mopedtillgreppet i Västervik\"",
    brott_sammanfattning:
      "RINGA TILLGREPP AV FORTSKAFFNINGSMEDEL - exempel på samlad bedömning på bötesnivå. " +
      "En 15-åring tog en äldre moped tillsammans med en kamrat och åkte cirka 200 meter. " +
      "Han dömdes också för ringa narkotikabrott och för att ha åkt utan hjälm.",
    straffvarde_text:
      "Samlat straffvärde: cirka 80 dagsböter, halverat till 40 dagsböter på grund av " +
      "åldern (underinstanserna: 30 timmars ungdomstjänst).",
    brottstyper: ["ringa_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2022 s. 656",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2022s656",
    domstol: "Högsta domstolen (mål B 3089-22, 2022-07-13) - \"De båda k-pistarna\"",
    brott_sammanfattning:
      "Två helautomatiska kulsprutepistoler gömda i en bostad bedömdes som ett grovt " +
      "vapenbrott, inte synnerligen grovt. HD påpekar att samtidigt innehav av flera vapen " +
      "är ett enda brott, så mängden vapen vägs in i straffvärdet i stället för genom " +
      "mängdrabatt. Mannen dömdes också för ytterligare ett grovt vapenbrott, anstiftan av " +
      "misshandel, narkotikabrott och ringa narkotikabrott.",
    straffvarde_text:
      "Kulsprutepistolerna: 3 år 6 månader. Samlat för alla brott: 5 år, sänkt till " +
      "fängelse 2 år 6 månader eftersom han var drygt 18 år (då gällande ungdomsregler).",
    brottstyper: ["narkotikabrott", "ringa_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2022 s. 703",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2022s703",
    domstol: "Högsta domstolen (mål B 7106-21, 2022-09-09) - \"Dagsbot och skuldsanering\"",
    brott_sammanfattning:
      "En kvinna handlade varor för 2 194 kr i en annan persons namn och skaffade ett " +
      "kreditkort i samma namn med 60 000 kr i kredit, som hon utnyttjade. HD: vid pågående " +
      "skuldsanering ska dagsbotens belopp normalt bli lågt, eftersom nästan hela " +
      "betalningsförmågan redan är intecknad.",
    straffvarde_text:
      "Bedrägeri och grovt bedrägeri genom urkundsförfalskning: villkorlig dom och 60 " +
      "dagsböter. HD sänkte dagsboten till 90 kr (tingsrätten: 200 kr).",
    brottstyper: ["bedrageri", "grovt_bedrageri"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2022 s. 1094",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2022s1094",
    domstol: "Högsta domstolen (mål B 5097-22, 2022-12-28) - \"De två narkotikadistributörerna\"",
    brott_sammanfattning:
      "Två män förvarade bland annat 849 gram kokain och cirka 17 kg cannabis för " +
      "försäljning samt en pistol. De kontaktade själva polisen, och deras uppgifter var " +
      "avgörande för att brotten kunde klaras upp (29 kap. 5 a § BrB). Den ene dömdes " +
      "dessutom för tre narkotikabrott.",
    straffvarde_text:
      "Tingsrätten: narkotikan cirka 5 år och vapnet cirka 2 år, samlat 6 år. HD: samlat 6 " +
      "år respektive 5 år 10 månader, sänkt med 2 år var för medverkan till fängelse 4 år " +
      "respektive 3 år 10 månader.",
    brottstyper: ["grovt_narkotikabrott", "narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2023 s. 265",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2023s265",
    domstol: "Högsta domstolen (mål B 5836-22, 2023-04-04) - \"Glassplittret i väskan\"",
    brott_sammanfattning:
      "En kvinna förvarade knappt 15 kg cannabisharts och cirka 2 kg kokain hemma. Hon " +
      "lämnade uppgifter som hade väsentlig betydelse för utredningen mot en medtilltalad " +
      "och blev därefter utsatt för en allvarlig hotbild. HD: båda delarna ska sänka " +
      "straffet.",
    straffvarde_text:
      "Två grova narkotikabrott, samlat: 5 år 6 månader. Sänkt med 1 år 6 månader till " +
      "fängelse 4 år (HD fastställde hovrättens dom).",
    brottstyper: ["grovt_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2023 s. 1086",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2023s1086",
    domstol: "Högsta domstolen (mål B 7397-22, 2023-12-28) - \"Den ingripande behandlingsplanen\"",
    brott_sammanfattning:
      "En kvinna med långvarigt missbruk hade cirka 67 gram amfetamin för eget bruk och " +
      "hade använt alprazolam. HD: kontraktsvård kan väljas även om behandlingen är " +
      "tidsmässigt mer ingripande än det fängelsestraff som annars hade dömts ut.",
    straffvarde_text:
      "Samlat: fängelse 5 månader (alternativstraff). Påföljd: skyddstillsyn med " +
      "kontraktsvård (hovrätten: fängelse 5 månader).",
    brottstyper: ["narkotikabrott", "ringa_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2023 s. 1118",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2023s1118",
    domstol: "Högsta domstolen (mål B 3692-22, 2023-12-28) - \"Den positiva utvecklingen\"",
    brott_sammanfattning:
      "En man med drygt 30 gram amfetamin i bilen flydde från polisen genom centrala " +
      "Göteborg. Därefter blev han drogfri, bildade familj och fick arbete. HD: " +
      "utvecklingen räckte inte ensam för att undvika fängelse, men väl tillsammans med " +
      "samhällstjänst.",
    straffvarde_text:
      "Narkotikabrott, grov vårdslöshet i trafik och rattfylleri, samlat: 6 månader. Räknat " +
      "som nyupptäckta brott: 5 månader (alternativstraff). Påföljd: skyddstillsyn med 120 " +
      "timmars samhällstjänst.",
    brottstyper: ["narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2024 s. 293",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2024s293",
    domstol: "Högsta domstolen (mål B 8385-23, 2024-05-20) - \"Kontraktsvård och frihetsberövande\"",
    brott_sammanfattning:
      "Två män med långvarigt missbruk dömdes för två rån. Den ene dömdes också för två " +
      "narkotikabrott och tre ringa narkotikabrott. HD: tiden i häkte kan vägas in när " +
      "rätten avgör om kontraktsvård är tillräckligt ingripande.",
    straffvarde_text:
      "Samlat för var och en: 2 år 4 månader. Den ene fick skyddstillsyn med kontraktsvård " +
      "efter cirka tio månaders frihetsberövande. Den andre fick fängelse, eftersom ingen " +
      "behandlingsplats fanns.",
    brottstyper: ["ran", "narkotikabrott", "ringa_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2026 s. 117",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2026s117",
    domstol: "Högsta domstolen (mål B 3440-24, B 415-25, B 2746-25, B 4433-25, 2026-03-11) - \"Knivinnehavet I-IV\"",
    brott_sammanfattning:
      "KNIVBROTT - fyra mål om när knivinnehav är befogat och hur det bestraffas. I mål IV " +
      "bar en narkotikapåverkad man en lättåtkomlig slidkniv och två narkotikaklassade " +
      "tabletter. HD: de två ringa narkotikabrotten hade endast marginell betydelse för det " +
      "samlade straffvärdet.",
    straffvarde_text:
      "Mål IV - knivbrottet: minst 3 månader. Brotten var nyupptäckta i förhållande till en " +
      "dom på 3 månaders fängelse, så tillägget stannade vid fängelse 1 månad (34 kap. 2 § " +
      "BrB).",
    brottstyper: ["ringa_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2026 s. 185",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2026s185",
    domstol: "Högsta domstolen (mål B 9278-24, 2026-03-20) - \"EES-medborgaren\"",
    brott_sammanfattning:
      "En man stal varor för 6 395 kr i en butik. Han hade lagförts 17 gånger på tio år för " +
      "liknande brott, varav 13 gånger med fängelse i högst två månader. HD: upprepade " +
      "mindre allvarliga stölder kan räcka för att utvisa en EES-medborgare när " +
      "återfallsrisken är mycket stor.",
    straffvarde_text:
      "Stöld: fängelse 1 månad (tingsrätten, straffet överklagades inte). HD beslutade om " +
      "utvisning med återreseförbud i fem år.",
    brottstyper: ["stold"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2015 s. 386",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2015s386",
    domstol: "Högsta domstolen (mål B 1000-14, 2015-06-12) - \"Slaget med bokryggen\"",
    brott_sammanfattning:
      "En man slog sin sambo en gång med en bok på överarmen, så att hon fick en " +
      "underhudsblödning. HD: misshandeln är inte ringa, och att den skett i hemmet mot " +
      "sambon gör synen på brottet strängare. Ett enda slag, begränsad skada och tidigare " +
      "ostraffad räckte ändå för att undvika fängelse.",
    straffvarde_text:
      "Misshandel: straffvärde 1 månad. Påföljd: villkorlig dom utan samhällstjänst " +
      "(hovrätten: villkorlig dom med samhällstjänst 50 timmar). Inga böter, eftersom han " +
      "varit frihetsberövad i 24 dagar.",
    brottstyper: ["misshandel"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2015 s. 405",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2015s405",
    domstol: "Högsta domstolen (mål B 5390-13, 2015-06-16) - \"Stöldförsöket på Bauhaus\"",
    brott_sammanfattning:
      "En man försökte stjäla strömställare och andra varor för 1 156 kr i ett varuhus men " +
      "hade inte lämnat butiken. HD: ett åtal för fullbordad stöld rymmer även försök, så " +
      "länge den tilltalade i förväg har kunnat anpassa sitt försvar efter det.",
    straffvarde_text:
      "Försök till stöld: villkorlig dom och 40 dagsböter (HD fastställde hovrättens dom).",
    brottstyper: ["stold"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2016 s. 279",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2016s279",
    domstol: "Högsta domstolen (mål B 5298-14, 2016-04-22)",
    brott_sammanfattning:
      "NARKOTIKASMUGGLING - samma straffskalor och gränser som för narkotikabrott. Två " +
      "postförsändelser med 37,5 respektive 21,4 gram svamp med psilocin för eget bruk. HD: " +
      "psilocybin och psilocin jämställs närmast med ecstasy, LSD och amfetamin. Gränsen " +
      "mellan ringa brott och normalgraden går som utgångspunkt vid 50 missbruksdoser, för " +
      "torkad svamp vid 100 gram.",
    straffvarde_text:
      "Båda smugglingarna bedömdes som ringa och var då preskriberade, så åtalet ogillades " +
      "(tingsrätten: fängelse 2 månader, hovrätten: villkorlig dom med samhällstjänst 75 " +
      "timmar).",
    brottstyper: ["ringa_narkotikabrott", "narkotikabrott"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2016 s. 719",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2016s719",
    domstol: "Högsta domstolen (mål B 1346-16, 2016-07-11) - \"Flyktingpojkens ålder\"",
    brott_sammanfattning:
      "En man skar en kvinna med kniv i ansiktet på två ställen, med viss bestående " +
      "ärrbildning som följd. Hans ålder var oklar. HD: domstolen ska utgå från den ålder " +
      "som är mest sannolik, här strax över tjugo år. Han dömdes också för ringa " +
      "narkotikabrott, som inte påverkade straffet.",
    straffvarde_text:
      "Grov misshandel: straffvärde 1 år 6 månader, sänkt till fängelse 1 år 3 månader på " +
      "grund av åldern. Minimistraffet för grov misshandel var då lägre än i dag.",
    brottstyper: ["grov_misshandel", "ringa_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2017 s. 45",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2017s45",
    domstol: "Högsta domstolen (mål B 5248-15, 2017-02-08) - \"0,34 gram heroin\"",
    brott_sammanfattning:
      "En tidigare ostraffad man hade 0,34 gram heroin som han tänkte överlåta och gjorde " +
      "våldsamt motstånd när polisen skulle visitera honom. HD: vid överlåtelsesyfte är " +
      "presumtionen för fängelse klart starkare än vid eget bruk, men skyddstillsyn kan " +
      "väljas vid låga straffvärden om det finns särskilda skäl.",
    straffvarde_text:
      "Narkotikabrott och våldsamt motstånd, samlat: fängelse 2 månader (alternativstraff). " +
      "Påföljd: skyddstillsyn med samhällstjänst 60 timmar.",
    brottstyper: ["narkotikabrott", "narkotikabrott_forsaljning"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2017 s. 531",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2017s531",
    domstol: "Högsta domstolen (mål B 256-17, 2017-06-21) - \"Bussen i Östberga\"",
    brott_sammanfattning:
      "OLIKA BROTT - räkneexempel från HD. En man dömdes för rån och för försök till " +
      "mordbrand, mindre allvarligt brott, efter att dieselolja hällts ut i en buss. " +
      "Dessutom våld mot tjänsteman, två rattfyllerier och två ringa narkotikabrott. HD " +
      "godtog hovrättens värde för varje huvudbrott men ansåg att summan blivit för hög " +
      "enligt principerna för flerfaldig brottslighet.",
    straffvarde_text:
      "Rånet: drygt 2 år. Försöket till mordbrand: 1 år. Samlat för alla brott: fängelse 2 " +
      "år 6 månader (hovrätten: 3 år).",
    brottstyper: ["ran", "ringa_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2017 s. 872",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2017s872",
    domstol: "Högsta domstolen (mål B 2106-16, 2017-11-20) - \"Nöd och smärtlindring\"",
    brott_sammanfattning:
      "En förlamad man odlade cannabis med låg THC-halt för att lindra svåra smärtor. HD: " +
      "han kunde inte gå fri på grund av nöd, men syftet, den låga rusverkan och den " +
      "obefintliga spridningsrisken gjorde brottet ringa.",
    straffvarde_text:
      "Ringa narkotikabrott: 40 dagsböter (hovrätten: villkorlig dom och dagsböter för " +
      "brott av normalgraden).",
    brottstyper: ["ringa_narkotikabrott"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2018 s. 150",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2018s150",
    domstol: "Högsta domstolen (mål B 4531-17, 2018-03-20) - \"Lönnfacken I\"",
    brott_sammanfattning:
      "SYNNERLIGEN GROV NARKOTIKASMUGGLING. Två män förde tillsammans in cirka 10 kg " +
      "heroin, 7 kg kokain och 1,9 kg cannabisharts i bil. HD: när mängden redan har gjort " +
      "brottet synnerligen grovt kan den bara i begränsad omfattning höja straffvärdet " +
      "ytterligare. Rollen i smugglingen skilde männen åt. Kortare tid än sex månader i " +
      "häkte med restriktioner sänker normalt inte straffet.",
    straffvarde_text:
      "Fängelse 7 år för den ene och 8 år för den mer drivande (hovrätten: 9 respektive 10 " +
      "år).",
    brottstyper: ["synnerligen_grovt_narkotikabrott"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2018 s. 591",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2018s591",
    domstol: "Högsta domstolen (mål B 4888-17, 2018-07-10) - \"Cross-checking\"",
    brott_sammanfattning:
      "En ishockeyspelare slog en motståndare kraftigt med klubban i nacken under en match. " +
      "HD: våld som saknar direkt samband med spelet täcks varken av samtycke eller av " +
      "social adekvans.",
    straffvarde_text:
      "Misshandel av normalgraden: straffvärde 1 månad. Påföljd: villkorlig dom, utan böter " +
      "eftersom han redan fått disciplinstraff.",
    brottstyper: ["misshandel"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2018 s. 677",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2018s677",
    domstol: "Högsta domstolen (mål B 573-18, 2018-09-19) - \"Lönnfacken II\"",
    brott_sammanfattning:
      "GROV NARKOTIKASMUGGLING - gränsen mot synnerligen grovt brott. En kurir förde in " +
      "19,95 kg metamfetamin i en bil. HD: mängden var särskilt stor men inte synnerligen " +
      "stor, och tillvägagångssättet var inte tillräckligt förslaget för den högsta graden.",
    straffvarde_text:
      "Grov narkotikasmuggling: fängelse 5 år 6 månader (hovrätten: synnerligen grovt " +
      "brott, 6 år).",
    brottstyper: ["grovt_narkotikabrott"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2019 s. 492",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2019s492",
    domstol: "Högsta domstolen (mål B 6195-18, 2019-06-11) - \"Kvantumbranden\"",
    brott_sammanfattning:
      "OLIKA BROTT - visar hur lite mindre brott kan lägga till. En kvinna tände eld i en " +
      "livsmedelsbutik. HD bedömde branden som mordbrand, inte grov mordbrand. Hon dömdes " +
      "också för tre stölder, tillgrepp av fortskaffningsmedel, rattfylleri, två ringa " +
      "narkotikabrott, ringa vapenbrott och brott mot knivlagen.",
    straffvarde_text:
      "Mordbranden: 3 år. Alla övriga brott tillsammans gav ett tillägg på 2 månader. " +
      "Samlat: fängelse 3 år 2 månader (hovrätten: 6 år 2 månader för bland annat grov " +
      "mordbrand).",
    brottstyper: ["stold", "ringa_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2019 s. 544",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2019s544",
    domstol: "Högsta domstolen (mål B 4150-18, 2019-06-19) - \"Utvisning och familjevåld\"",
    brott_sammanfattning:
      "En man dömdes för två fall av misshandel, tre fall av ringa misshandel och ett " +
      "ofredande mot sin sambo och hennes två äldre barn i hemmet. HD: risken för nya brott " +
      "mot familjen räckte för utvisning trots att han var tidigare ostraffad.",
    straffvarde_text:
      "Samlat för sex brott: 3 månader, sänkt till fängelse 2 månader på grund av " +
      "utvisningen.",
    brottstyper: ["misshandel", "ringa_misshandel"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2010 s. 485",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2010s485",
    domstol: "Högsta domstolen (mål B 2377-09, 2010-10-19) - \"Den kroniska sjukdomen\"",
    brott_sammanfattning:
      "En man deltog med slag och sparkar i ett överfall där medgärningsmannen också " +
      "använde kniv. Han hade Crohns sjukdom och ville ha ett lindrigare straff. HD: " +
      "sjukdom sänker straffet bara om den gör fängelsetiden särskilt plågsam eller " +
      "förvärrar hälsan allvarligt. Så var det inte här.",
    straffvarde_text:
      "Grov misshandel: straffvärde 1 år 6 månader, fängelse 1 år 6 månader (HD fastställde " +
      "hovrättens dom). Minimistraffet för grov misshandel var då 1 år, lägre än i dag.",
    brottstyper: ["grov_misshandel"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2010 s. 592",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2010s592",
    domstol: "Högsta domstolen (mål B 1720-10, 2010-11-29)",
    brott_sammanfattning:
      "GROV NARKOTIKASMUGGLING - 40 477 gram cannabisharts och 5 959 gram kokain. Den dömde " +
      "riskerade att stängas ute från Schengenområdet där han hade bott i cirka 20 år. HD: " +
      "när straffvärdet klart överstiger vad som krävs för maxstraffet behövs det mer för " +
      "att sådana följder ska sänka straffet.",
    straffvarde_text:
      "Fängelse 10 år, då maxstraffet för ett enstaka brott (hovrätten: 9 år 6 månader).",
    brottstyper: ["grovt_narkotikabrott"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2011 s. 563",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2011s563",
    domstol: "Högsta domstolen (mål B 2130-11, 2011-09-16)",
    brott_sammanfattning:
      "En berusad och läkemedelspåverkad man högg två personer med kniv i en lägenhet. HD: " +
      "berusning ersätter inte uppsåt, utan vanliga uppsåtsregler gäller även vid " +
      "självförvållat rus. Uppsåt att döda var därför inte bevisat, och gärningarna " +
      "bedömdes som grov misshandel i stället för försök till dråp.",
    straffvarde_text:
      "Grov misshandel mot två personer: samlat fängelse 3 år 6 månader (hovrätten: 9 år " +
      "för försök till dråp). Minimistraffet för grov misshandel var då 1 år, lägre än i " +
      "dag.",
    brottstyper: ["grov_misshandel"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2011 s. 799",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2011s799",
    domstol: "Högsta domstolen (mål B 2521-11, 2011-12-06)",
    brott_sammanfattning:
      "NÄTHANDEL MED NARKOTIKA - mefedron och MDPV såldes via hemsidor. HD: de olika " +
      "delarna i den organiserade handeln hängde så nära samman att de blev ett enda grovt " +
      "narkotikabrott för varje deltagare. Rollen och att handeln skedde på nätet vägde " +
      "tyngre än mängden.",
    straffvarde_text:
      "Huvudmannen 7 år (hovrätten: 14 år), den som skötte hemsidan 4 år, en person med " +
      "betydande roll 4 år, förvaring vid två tillfällen 3 år, förvaring vid ett tillfälle " +
      "2 år. Huvudmannens och hemsideskötarens övriga brott påverkade inte straffvärdet. " +
      "Minimistraffet för grovt narkotikabrott var då 2 år.",
    brottstyper: ["grovt_narkotikabrott", "narkotikabrott", "ringa_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2012 s. 16",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2012s16",
    domstol: "Högsta domstolen (mål B 5566-11, 2012-01-31)",
    brott_sammanfattning:
      "En 18-åring stal varor för 766 kr i en butik (snatteri, i dag ringa stöld). HD: " +
      "ungdomsreduktion gäller även böter för den som är 18-20 år. För ett enstaka " +
      "bötesbrott bör 120 dagsböter vara det högsta i den åldern.",
    straffvarde_text:
      "Straffvärde för en vuxen: 110 dagsböter. Efter ungdomsreduktion: 80 dagsböter (HD " +
      "fastställde hovrättens dom).",
    brottstyper: ["ringa_stold"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2012 s. 45",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2012s45",
    domstol: "Högsta domstolen (mål B 4234-11, 2012-03-07) - \"Samurajsvärdet\"",
    brott_sammanfattning:
      "En man högg sin flickvän minst tio gånger med ett svärd. Skadorna var livshotande. " +
      "HD: uppsåt att döda var inte bevisat, men våldet var livsfarligt, riktades mot en " +
      "nästan försvarslös person och gav bestående men. Hans psykiska störning och att han " +
      "kan ha trott sig vara angripen sänkte straffvärdet.",
    straffvarde_text:
      "Synnerligen grov misshandel: fängelse 5 år (tingsrätten och hovrätten: 8 år för " +
      "försök till mord). Minimistraffet var då 4 år.",
    brottstyper: ["synnerligen_grov_misshandel"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2012 s. 70",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2012s70",
    domstol: "Högsta domstolen (mål B 4468-11, 2012-03-09)",
    brott_sammanfattning:
      "En man lät sin langare förvara 481 gram amfetamin i hans källarförråd som en " +
      "väntjänst. HD: trots den stora mängden var brottet inte grovt, eftersom hans roll " +
      "var tillfällig, passiv och utan betalning. Han dömdes också för innehav av 127 gram " +
      "amfetamin med mera för eget bruk, rattfylleri och ringa narkotikabrott.",
    straffvarde_text:
      "Förvaringen: 1 år 6 månader. Alla övriga brott gav ett tillägg på 3 månader. Samlat: " +
      "fängelse 1 år 9 månader (hovrätten: 3 år).",
    brottstyper: ["narkotikabrott", "ringa_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2012 s. 115",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2012s115",
    domstol: "Högsta domstolen (mål B 3851-11, 2012-03-23)",
    brott_sammanfattning:
      "En man lagrade, packade och skickade ecstasy (350 gram MDMA) som en kamrat sålde på " +
      "nätet. HD: förvärv, förvaring och försäljning av samma parti är ett brott, inte " +
      "flera. Nätförsäljningen, hans viktiga roll och vinstsyftet gjorde brottet grovt.",
    straffvarde_text:
      "Grovt narkotikabrott: fängelse 3 år. Innehav av 4,31 gram amfetamin (ringa brott) " +
      "påverkade inte det samlade straffvärdet. Minimistraffet för grovt narkotikabrott var " +
      "då 2 år.",
    brottstyper: ["grovt_narkotikabrott", "ringa_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2012 s. 144",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2012s144",
    domstol: "Högsta domstolen (mål B 4343-11, 2012-03-26)",
    brott_sammanfattning:
      "En man körde och förvarade 97 kilo cannabisharts under två dagar mot begränsad " +
      "betalning. HD: mängden ensam kan göra brottet grovt och ge klart mer än " +
      "minimistraffet, men den övre delen av straffskalan är till för särskilt farliga " +
      "eller hänsynslösa fall. Hans underordnade roll sänkte straffvärdet något.",
    straffvarde_text:
      "Fängelse 4 år (HD fastställde hovrättens dom). Ringa narkotikabrott och rattfylleri " +
      "påverkade inte märkbart det samlade straffvärdet. Minimistraffet för grovt " +
      "narkotikabrott var då 2 år.",
    brottstyper: ["grovt_narkotikabrott", "ringa_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2012 s. 614",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2012s614",
    domstol: "Högsta domstolen (mål B 2811-12, 2012-10-12)",
    brott_sammanfattning:
      "OLIKA BROTT - visar hur mindre brott lägger till. En man dömdes för två " +
      "narkotikabrott av normalgraden (bland annat 120 tabletter oxykodon åt någon annan), " +
      "flera ringa narkotikabrott, grov olovlig körning, rattfylleri, brott mot knivlagen " +
      "och vapenbrott. Han friades från övergrepp i rättssak.",
    straffvarde_text:
      "Narkotikabrotten: minst 7 månader. Samlat för alla brott: fängelse 8 månader " +
      "(hovrätten: 1 år).",
    brottstyper: ["narkotikabrott", "ringa_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2012 s. 968",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2012s968",
    domstol: "Högsta domstolen (mål B 2224-11, 2012-12-20) - \"Samhällstjänst och frihetsberövande\"",
    brott_sammanfattning:
      "En man slog ett barn i nioårsåldern flera gånger med ett bälte och hotade barnet vid " +
      "två tillfällen. HD: att han suttit häktad före domen gör inte att antalet timmar " +
      "samhällstjänst ska bli lägre.",
    straffvarde_text:
      "Samlat för en misshandel och två olaga hot: straffvärde 2 månader. Påföljd: " +
      "villkorlig dom med samhällstjänst 75 timmar.",
    brottstyper: ["misshandel", "olaga_hot"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2013 s. 321",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2013s321",
    domstol: "Högsta domstolen (mål B 1346-11, 2013-04-30)",
    brott_sammanfattning:
      "NARKOTIKASMUGGLING - två tillfällen med mefedron, 3,40 gram i ett brev avsett för en intagen på anstalt och 2,53 gram med låg renhet vid egen inresa. HD: renheten ska beaktas. Den första var " +
      "inte ringa eftersom narkotikan skulle in på anstalt, den andra var ringa.",
    straffvarde_text:
      "Samlat straffvärde: 1 månad. Det ringa brottet lade inte till något. Eftersom den " +
      "dömda suttit häktad i över fem månader blev straffet 30 dagsböter (hovrätten: " +
      "fängelse 8 månader).",
    brottstyper: ["narkotikabrott", "ringa_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2013 s. 1155",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2013s1155",
    domstol: "Högsta domstolen (mål B 5204-13, 2013-12-20)",
    brott_sammanfattning:
      "Två personer överföll en man bakifrån när han var på väg hem, med slag och sparkar " +
      "mot huvud och kropp även när han låg ner. HD: skadorna var inte särskilt allvarliga, " +
      "men angreppet var så överraskande och skrämmande att misshandeln var särskilt " +
      "hänsynslös och därför grov.",
    straffvarde_text:
      "Grov misshandel: fängelse 1 år, det dåvarande minimistraffet (HD fastställde " +
      "hovrättens dom).",
    brottstyper: ["grov_misshandel"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2014 s. 415",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2014s415",
    domstol: "Högsta domstolen (mål B 1310-14, 2014-06-03) - \"Butiksstölden på Datavägen\"",
    brott_sammanfattning:
      "En EU-medborgare stal kött för drygt 2 000 kr i en butik och hade två tidigare " +
      "stölder i Sverige. HD: butiksstölder av den här storleken är inte ett tillräckligt " +
      "allvarligt hot för att utvisa en EES-medborgare.",
    straffvarde_text:
      "Stöld: fängelse 1 månad. Utvisningen upphävdes.",
    brottstyper: ["stold"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2014 s. 658",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2014s658",
    domstol: "Högsta domstolen (mål B 1296-14, 2014-09-26)",
    brott_sammanfattning:
      "En pojke som nyss fyllt 17 år hade använt cannabis. HD: ungdomsreduktion görs vid " +
      "höga dagsböter men inte vid de lägsta bötesstraffen.",
    straffvarde_text:
      "Ringa narkotikabrott: 30 dagsböter, utan ungdomsreduktion.",
    brottstyper: ["ringa_narkotikabrott"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2005 s. 283",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2005s283",
    domstol: "Högsta domstolen (mål B 3808-04, 2005-04-27)",
    brott_sammanfattning:
      "En man som bott i Sverige sedan 1983 tog emot och sålde 92 gram heroin och 11 gram " +
      "kokain. Han dömdes också för innehav av cirka 40 gram amfetamin och en liten mängd " +
      "cannabis. HD: han skulle inte utvisas, trots tidigare dom för grovt narkotikabrott, " +
      "eftersom han levt nästan hela sitt vuxna liv i Norden och hade en dotter här.",
    straffvarde_text:
      "Samlat för grovt narkotikabrott och narkotikabrott: fängelse 4 år 6 månader. När " +
      "utvisningen upphävdes höjde HD straffet till den nivån, som tingsrätten hade " +
      "bestämt. Minimistraffet för grovt narkotikabrott var då 2 år.",
    brottstyper: ["grovt_narkotikabrott", "narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2005 s. 348",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2005s348",
    domstol: "Högsta domstolen (mål B 3825-04, B 3826-04, 2005-05-25)",
    brott_sammanfattning:
      "Två mål om eget bruk av amfetamin respektive heroin vid ett tillfälle. Riksåklagaren " +
      "ville ha 50 dagsböter för amfetamin och 80 för heroin. HD sade nej till att höja " +
      "bötesnivån beroende på vilket preparat som använts.",
    straffvarde_text:
      "Ringa narkotikabrott (eget bruk): 30 dagsböter i båda målen.",
    brottstyper: ["ringa_narkotikabrott"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2005 s. 661",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2005s661",
    domstol: "Högsta domstolen (mål B 3742-03, 2005-10-18) - \"Stölden i fraktterminalen\"",
    brott_sammanfattning:
      "En fraktkoordinator på Arlanda stal tillväxthormon värt cirka 1,2 miljoner kr på sin " +
      "arbetsplats och fick sparken. HD: att han missbrukade sin anställning höjer " +
      "straffvärdet, men avskedandet ska ändå sänka straffet.",
    straffvarde_text:
      "Grov stöld: straffvärde 2 år 6 månader, sänkt till fängelse 2 år på grund av " +
      "avskedandet.",
    brottstyper: ["grov_stold"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2005 s. 690",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2005s690",
    domstol: "Högsta domstolen (mål B 2159-05, 2005-10-20) - \"Synnerliga skäl för fängelse?\"",
    brott_sammanfattning:
      "OLIKA BROTT - en 17-åring sparkade tillsammans med en annan en liggande man mot " +
      "huvud och kropp och hade tidigare varit med om ett kioskinbrott (stöld för 2 758 " +
      "kr). HD: för den som är under 18 år krävs synnerliga skäl för fängelse, och det " +
      "fanns inte här. Att stölden kom till ändrade inte det.",
    straffvarde_text:
      "Misshandeln: cirka 1 år för en vuxen. Efter ungdomsreduktion motsvarade båda brotten " +
      "fängelse 4 månader. Påföljd: villkorlig dom med samhällstjänst 120 timmar " +
      "(hovrätten: sluten ungdomsvård 3 månader). Straffskalan för grov misshandel var då " +
      "1-10 år.",
    brottstyper: ["grov_misshandel", "stold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2005 s. 712",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2005s712",
    domstol: "Högsta domstolen (mål B 3193-05, 2005-11-02)",
    brott_sammanfattning:
      "UPPREPAT VÅLD I HEMMET - en man dömdes för grov kvinnofridskränkning mot sin hustru, " +
      "grov fridskränkning mot sönerna och misshandel av ytterligare en person. Åtalet för " +
      "våldtäkt ogillades. HD: skadorna var inte allvarliga, men brotten pågick länge och i " +
      "de utsattas eget hem.",
    straffvarde_text:
      "Samlat för alla brott: fängelse 2 år 6 månader (tingsrätten: 3 år 6 månader när även " +
      "våldtäkt ingick).",
    brottstyper: ["misshandel"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2005 s. 833",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2005s833",
    domstol: "Högsta domstolen (mål B 2448-03, 2005-12-02)",
    brott_sammanfattning:
      "PENNINGHÄLERI (i dag penningtvättsbrott) - en man tog ut och lämnade över cirka 2 miljoner kr som var betalning till två personer för osanna fakturor. HD: betalning " +
      "för ett brott räknas som pengar från brottsligt förvärv, så gärningen var " +
      "penninghäleri, grovt brott.",
    straffvarde_text:
      "Samlat för grovt penninghäleri och bokföringsbrott: fängelse 1 år (hovrättens " +
      "straff, som stod fast).",
    brottstyper: ["grovt_haleri"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2005 s. 878",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2005s878",
    domstol: "Högsta domstolen (mål B 1001-05, 2005-12-16)",
    brott_sammanfattning:
      "En pojke tog och körde två motorcrosscyklar när han var 15 år och rökte hasch vid " +
      "tre tillfällen när han var 16. HD: ingen fast regel om minst 100 dagsböter för " +
      "ungdomar när brottet motsvarar en månads fängelse för en vuxen.",
    straffvarde_text:
      "Samlat straffvärde för en vuxen: 1 månad. Efter ungdomsreduktion: 80 dagsböter (HD " +
      "fastställde hovrättens dom).",
    brottstyper: ["ringa_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2006 s. 103",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2006s103",
    domstol: "Högsta domstolen (mål B 71-05, 2006-03-17) - \"Penninghäleri vid bilköp\"",
    brott_sammanfattning:
      "PENNINGHÄLERI (i dag penningtvättsbrott) - en kvinna skrev sin mors namn som köpare " +
      "när hennes man köpte en bil för 155 000 kr i stulna kontanter. HD: det dolde " +
      "pengarnas ursprung och var penninghäleri. Åtalet för urkundsförfalskning ogillades.",
    straffvarde_text:
      "Hon hade redan skyddstillsyn för andra brott, motsvarande fängelse 5 månader. När " +
      "penninghäleriet lades till blev det samlat 6 månader, alltså ett tillägg på 1 månad. " +
      "Skyddstillsynen fick gälla även det nya brottet (hovrätten: fängelse 3 månader).",
    brottstyper: ["haleri"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2006 s. 375",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2006s375",
    domstol: "Högsta domstolen (mål B 1014-06, 2006-06-08)",
    brott_sammanfattning:
      "En ostraffad man utan anknytning till Sverige begick tre snatterier (i dag ringa " +
      "stöld) och en stöld på mindre än ett år. HD: han kunde utvisas trots att han inte " +
      "var tidigare dömd, eftersom de upprepade stölderna och hans livssituation tydde på " +
      "nya brott.",
    straffvarde_text:
      "Samlat för fyra brott: villkorlig dom. Utvisning i 5 år.",
    brottstyper: ["stold", "ringa_stold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2006 s. 388",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2006s388",
    domstol: "Högsta domstolen (mål B 2996-05, 2006-06-12)",
    brott_sammanfattning:
      "En man begick inbrott i en villa tillsammans med en annan person och tog minst 6 000 " +
      "kr. Han snattade också mat för cirka 158 kr och försökte använda våld mot " +
      "butikskontrollanten. Han hade dömts för liknande brott många gånger. HD: utvisning " +
      "trots att han hade en snart 13-årig dotter här.",
    straffvarde_text:
      "Samlat för grov stöld, snatteri och försök till våld mot tjänsteman: straffvärde 9 " +
      "månader enligt tingsrätten, fängelse 8 månader på grund av utvisningen.",
    brottstyper: ["grov_stold", "inbrottsstold", "ringa_stold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2006 s. 491",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2006s491",
    domstol: "Högsta domstolen (mål B 4126-03, 2006-07-07)",
    brott_sammanfattning:
      "En städchef i en kommun förde upp personer som inte arbetat på lönelistorna och " +
      "använde pengarna till att betala svart arbetskraft. HD: kommunen led skada även om " +
      "städningen blev gjord, eftersom den betalade mer än de verkliga kostnaderna.",
    straffvarde_text:
      "Grovt bedrägeri: villkorlig dom och skadestånd 531 517 kr (HD fastställde hovrättens " +
      "dom).",
    brottstyper: ["grovt_bedrageri"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2006 s. 535",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2006s535",
    domstol: "Högsta domstolen (mål B 2184-06, 2006-09-28) - \"Akallarånet\"",
    brott_sammanfattning:
      "MEDHJÄLP TILL GROVT RÅN - två män hade hjälpt till före ett rån mot en värdecentral " +
      "men var inte bevisat med vid själva rånet. HD: då är de medhjälpare, inte " +
      "gärningsmän. Straffet ska bestämmas efter vad var och en gjort och får inte skärpas " +
      "bara för att rubriceringen ändras.",
    straffvarde_text:
      "Hovrättens straff på 8 respektive 7 år undanröjdes och målet skickades tillbaka " +
      "(tingsrätten: 5 respektive 2 år, där även mindre brott ingick).",
    brottstyper: ["grovt_ran"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2006 s. 577",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2006s577",
    domstol: "Högsta domstolen (mål B 1256-06, 2006-10-19) - \"Vakthållningen\"",
    brott_sammanfattning:
      "MEDHJÄLP - en man blev motvilligt indragen när en bekant bröt sig in i ett öde hus " +
      "och gick med på att hålla vakt. HD: det var medhjälp till grov stöld och inte ett " +
      "ringa fall. Men den som medverkat i mindre mån än andra kan få ett straff under " +
      "minimum.",
    straffvarde_text:
      "Medhjälp till grov stöld: 80 dagsböter, alltså under minimistraffet (tingsrätten: " +
      "straffvärde 3 månader).",
    brottstyper: ["grov_stold", "inbrottsstold"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2007 s. 180",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2007s180",
    domstol: "Högsta domstolen (mål B 4592-06, 2007-03-23)",
    brott_sammanfattning:
      "En företagare lurade ett finansbolag att betala ut cirka 2,6 miljoner kr mot osanna " +
      "fakturor under ett halvår och bokförde fakturorna. Han hade en depression. HD: " +
      "brotten var rationella och utdragna, så depressionen hade inte haft avgörande " +
      "inflytande och fängelse var möjligt.",
    straffvarde_text:
      "Samlat för grovt bedrägeri och grovt bokföringsbrott: fängelse 1 år 6 månader (HD " +
      "fastställde hovrättens dom). Hans psykiska hälsa, näringsförbud och vilja att betala " +
      "tillbaka sänkte straffet.",
    brottstyper: ["grovt_bedrageri"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2007 s. 533",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2007s533",
    domstol: "Högsta domstolen (mål B 4965-05, 2007-07-06)",
    brott_sammanfattning:
      "En ostraffad asylsökande begick tre butikstillgrepp på tre veckor: varor för 97 kr, " +
      "parfym för 2 485 kr och sprit för 978 kr. HD: upprepade stölder under kort tid och " +
      "ingen anknytning till Sverige räckte för utvisning. Två av fem domare var emot.",
    straffvarde_text:
      "Samlat för två stölder och ett snatteri: fängelse 1 månad och utvisning.",
    brottstyper: ["stold", "ringa_stold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2007 s. 636",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2007s636",
    domstol: "Högsta domstolen (mål B 2693-07, 2007-10-04) - \"Ungdomstjänst tillräckligt ingripande påföljd?\"",
    brott_sammanfattning:
      "En 16-åring slog och sparkade en liggande man tillsammans med andra, så att han fick " +
      "bland annat näsbensfrakturer och tandskador. HD: ungdomstjänst räcker så länge " +
      "straffet efter ungdomsreduktion inte överstiger 6 månader. Det är alltså inte " +
      "straffvärdet för en vuxen som avgör.",
    straffvarde_text:
      "Grov misshandel: cirka 16 månader för en vuxen, 4 månader för 16-åringen. Påföljd: " +
      "ungdomstjänst 110 timmar. Straffskalan för grov misshandel var då 1-10 år.",
    brottstyper: ["grov_misshandel"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2008 s. 626",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2008s626",
    domstol: "Högsta domstolen (mål B 509-08, 2008-05-21)",
    brott_sammanfattning:
      "En 15-åring höll tillsammans med en annan fast en 13-årig pojke på en skola och nöp " +
      "och vred om hans bröst. HD: ungdomstjänst kan väljas i stället för böter även när " +
      "ett kort fängelsestraff för en vuxen blir böter för den unge.",
    straffvarde_text:
      "Misshandel: ett kortare fängelsestraff för en vuxen. Påföljd: ungdomstjänst 25 " +
      "timmar (hovrätten: 50 dagsböter).",
    brottstyper: ["misshandel"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2009 s. 34",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2009s34",
    domstol: "Högsta domstolen (mål B 1968-07, 2009-02-11)",
    brott_sammanfattning:
      "En man dömdes i två olika domar för tre misshandlar: först villkorlig dom med " +
      "samhällstjänst, sedan fängelse 3 månader. Bara han överklagade. HD: när hovrätten " +
      "slår ihop två domar får straffet inte bli strängare än tingsrättens påföljder " +
      "sammantaget.",
    straffvarde_text:
      "Samlat för tre misshandlar: fängelse 3 månader (hovrätten: 4 månader, vilket inte " +
      "var tillåtet).",
    brottstyper: ["misshandel"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2009 s. 121",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2009s121",
    domstol: "Högsta domstolen (mål B 3843-08, 2009-03-25) - \"Ungdomsvård och ungdomstjänst\"",
    brott_sammanfattning:
      "En 15-åring rånade en man på mobil och kontanter tillsammans med en annan och slog " +
      "med en trasig flaska. HD: ungdomsvård ska normalt räcka ensam, men rånets art gjorde " +
      "att ungdomstjänst behövdes som tillägg. Timmarna blir då färre än när ungdomstjänst " +
      "är enda påföljden.",
    straffvarde_text:
      "Rån: straffvärde 2 år för en vuxen, 5 månader efter ungdomsreduktion. Påföljd: " +
      "ungdomsvård och ungdomstjänst 85 timmar (hovrätten: 130 timmar).",
    brottstyper: ["ran"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2009 s. 485",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2009s485",
    domstol: "Högsta domstolen (mål B 5060-08, B 4144-08, B 3676-08, 2009-07-09)",
    brott_sammanfattning:
      "HD:S RÄKNEEXEMPEL PÅ MÄNGDRABATT - tre mål där någon redan var dömd för andra brott. " +
      "HD: straffen tillsammans ska i princip motsvara vad som hade dömts ut om allt " +
      "prövats samtidigt. Ju svagare samband i tid och brottstyp, desto mindre rabatt. Är " +
      "de nya brotten begångna efter den första domen får återfallet beaktas.",
    straffvarde_text:
      "I: rån 2 år och våldtäkt 2 år = samlat 3 år 4 månader, så rånet gav 1 år 4 månader. " +
      "II: sex grova bedrägerier 2 år, begångna långt efter sexualbrott som gett 2 år 6 " +
      "månader = ingen rabatt, 2 år. III: narkotikabrott 7 månader och tidigare " +
      "missbruksrelaterade brott 7 månader = samlat 10 månader, men återfallet gav ett par " +
      "månader till, så straffet blev 5 månader.",
    brottstyper: ["ran", "grovt_bedrageri", "narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2009 s. 586",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2009s586",
    domstol: "Högsta domstolen (mål B 5097-08, 2009-09-30)",
    brott_sammanfattning:
      "Tre personer stal varor för 869 kr i en leksaksbutik. HD höjde värdegränsen mellan " +
      "snatteri (i dag ringa stöld) och stöld från 800 kr till 1 000 kr på grund av " +
      "prisutvecklingen. Gränsen har höjts igen senare.",
    straffvarde_text:
      "Snatteri: 110 dagsböter (hovrätten: stöld, villkorlig dom och 30 dagsböter).",
    brottstyper: ["ringa_stold"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2012:51",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2012:51",
    domstol: "Svea hovrätt (mål B 824-12, 2012-05-30)",
    brott_sammanfattning:
      "FRIVILLIG ANGIVELSE - en man med strumpa över huvudet och kniv rånade ett apotek på " +
      "15 700 kr. Polisen saknade spår, men han ringde själv efteråt och angav " +
      "sig. Hovrätten: angivelsen (29 kap. 5 § BrB) ska ge en tydligt större sänkning " +
      "än tingsrätten gett.",
    straffvarde_text:
      "Rån: straffvärde 2 år, straffet blev fängelse 1 år (tingsrätten: 1 år 8 månader). " +
      "Annan påföljd än fängelse kom inte i fråga.",
    brottstyper: ["ran"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2011:22",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2011:22",
    domstol: "Svea hovrätt (mål B 10004-10, 2011-01-20)",
    brott_sammanfattning:
      "En man rånade en bank på 51 700 kr med en luftpistol som liknade ett skarpt vapen. " +
      "Försvårande: banken, beloppet, vapnet och dödshotet. Förmildrande: kort förlopp, " +
      "inget fysiskt våld och ingen visad planering. Hovrätten: lagändringen 2010 om " +
      "allvarliga angrepp på någons trygghet är ingen schablon, utan domstolen ska väga " +
      "alla omständigheter.",
    straffvarde_text:
      "Rån: fängelse 2 år 6 månader (tingsrätten: 1 år 9 månader). Tidigare brott beaktades " +
      "genom att villkorligt medgiven frihet förverkades.",
    brottstyper: ["ran"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2005:37",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2005:37",
    domstol: "Hovrätten för Västra Sverige (mål B 2053-05, 2005-06-21)",
    brott_sammanfattning:
      "FÖRSÖK TILL RÅN - en tidigare ostraffad 20-åring och en kamrat angrep en " +
      "spårvagnsförare på natten med ett hårt tag om halsen och dödshot, men föraren slet sig loss. " +
      "Hovrätten: brottets art talar för fängelse, men skyddstillsyn med samhällstjänst " +
      "räckte. Fängelse ihop med skyddstillsyn kräver att det är oundgängligen påkallat, " +
      "och då jämförs med straffet efter ungdomsreduktionen.",
    straffvarde_text:
      "Försök till rån: straffvärde 8 månader, 6 månader efter ungdomsreduktion. " +
      "Skyddstillsyn med samhällstjänst 140 timmar (tingsrätten: skyddstillsyn och fängelse " +
      "2 månader). Reglerna om ungdomsreduktion för 18-20-åringar har skärpts sedan dess.",
    brottstyper: ["ran"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1991 s. 444",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1991s444",
    domstol: "Högsta domstolen (mål B 573-91, 1991-07-15) - \"Gaturånet\"",
    brott_sammanfattning:
      "En 18-åring och en kamrat följde efter en äldre man på natten, misshandlade honom " +
      "och tog plånboken. 18-åringen dömdes också för en cykelstöld. HD: ungdomen sänker " +
      "straffet men inte brottets straffvärde, så det finns en presumtion för fängelse. " +
      "Hans behov av stöd talade ändå för skyddstillsyn, men samhällstjänst räckte inte som " +
      "tillägg.",
    straffvarde_text:
      "Rån och stöld: skyddstillsyn och fängelse 2 månader, där redan utförd samhällstjänst " +
      "räknades av (tingsrätten: fängelse 8 månader, hovrätten: skyddstillsyn med " +
      "samhällstjänst 200 timmar). Minimistraffet för rån var då 1 år.",
    brottstyper: ["ran", "stold"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1999 s. 25",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1999s25",
    domstol: "Högsta domstolen (mål B 3942-98, 1999-02-15)",
    brott_sammanfattning:
      "GRÄNSEN MOT GROVT RÅN - fyra män tog sig in i en villa för att stjäla ett kassaskåp. " +
      "En ensam 18-åring var hemma. Han hotades med en gas- och signalpistol, som inte visats vara laddad, och bands till " +
      "händer och fötter. HD: våldet var varken livsfarligt eller synnerligen rått, och " +
      "18-åringen var inte skyddslös i lagens mening. Brottet var därför inte grovt, men " +
      "allvarligt.",
    straffvarde_text:
      "Rån: fängelse 4 år för var och en (tingsrätten: grovt rån, 5 år, hovrätten: rån, 3 " +
      "år). Två justitieråd ville stanna vid 3 år. Straffskalorna för rån och grovt rån har " +
      "skärpts sedan dess.",
    brottstyper: ["ran", "grovt_ran"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2010:78",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2010:78",
    domstol: "Svea hovrätt (mål B 7128-10, 2010-10-15)",
    brott_sammanfattning:
      "RÅN ELLER STÖLD - fyra personer misshandlade en man, och en av dem tog hans telefon. " +
      "Tillgreppet var inte planerat eller gemensamt. Hovrätten: våldet före tillgreppet " +
      "bestraffas redan genom den grova misshandeln, så telefonen ska bedömas som stöld och " +
      "inte som rån. Samma våld räknas alltså inte två gånger.",
    straffvarde_text:
      "Grov misshandel och stöld: fängelse 1 år 2 månader (tingsrätten: grov misshandel och " +
      "rån, 1 år 7 månader). Straffet omfattar även brotten i två tidigare domar.",
    brottstyper: ["grov_misshandel", "stold", "ran"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2012:77",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2012:77",
    domstol: "Svea hovrätt (mål B 7551-12, 2012-10-17)",
    brott_sammanfattning:
      "PÅSTÅTT TVÅNG - en 19-åring rånade en guldbutik på smycken för cirka 200 000 kr med " +
      "ett vapenliknande föremål och sa att han pressats till det. Hovrätten trodde inte på " +
      "det. Rädsla för repressalier från kamrater räcker normalt inte för sänkt straff " +
      "enligt 23 kap. 5 § BrB, och han hade varit mycket aktiv i rånet.",
    straffvarde_text:
      "Rån och flera mindre brott: straffvärde cirka 3 år. Fängelse 2 år efter " +
      "ungdomsreduktion. Straffet omfattar även brotten i en undanröjd skyddstillsyn, bland " +
      "annat ett tidigare rån.",
    brottstyper: ["ran"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2014:29",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2014:29",
    domstol: "Svea hovrätt (mål B 2361-14, 2014-05-09)",
    brott_sammanfattning:
      "NÖD - en ung man rånade en butik med kniv sedan kriminella hotat honom med pistol " +
      "och hotat hans mamma. Hovrätten godtog att han var i en nödsituation men dömde honom " +
      "ändå: utrymmet för att anse ett rån försvarligt är ytterst begränsat, särskilt när " +
      "han själv bidragit till läget genom att vara med i en kriminell gruppering. Tvånget " +
      "sänkte inte heller straffvärdet.",
    straffvarde_text:
      "Rån: straffvärde 2 år 6 månader, fängelse 1 år 8 månader efter ungdomsreduktion " +
      "(tingsrätten friade). Snabbt återfall efter en dom för bland annat medhjälp till " +
      "rån.",
    brottstyper: ["ran"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2007:62",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2007:62",
    domstol: "Hovrätten över Skåne och Blekinge (mål B 2960-06, 2007-03-12)",
    brott_sammanfattning:
      "FÖRSÖKSPUNKTEN - en man gick mot en kvinna för att råna henne men vek av på upp emot " +
      "tio meters avstånd. Pistolen var hela tiden dold. Hovrätten: att gå mot någon räcker " +
      "normalt inte för försök till rån, oavsett avsikt. Gärningsmannen ska i allmänhet ha " +
      "nått fram till offret och gjort något för att sätta planen i verket.",
    straffvarde_text:
      "Åtalet för försök till rån ogillades, även mot den kamrat som ropat att han skulle " +
      "råna kvinnan (tingsrätten: båda dömdes för försök till rån).",
    brottstyper: ["ran"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2000:80",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2000:80",
    domstol: "Svea hovrätt (mål B 4053/99, 1999-11-23)",
    brott_sammanfattning:
      "MEDHJÄLP - en man följde med två andra hem till en familj, där en av dem hotade " +
      "familjen för att driva in hans fordran på 15 000 kr. Själv hotade han inte, men han " +
      "pekade på en utbetalningsavi. Hovrätten: det stärkte de andra i deras avsikt och var " +
      "medhjälp. Han var inte gärningsman, och utpressningen var inte grov. Två ledamöter " +
      "ville fria.",
    straffvarde_text:
      "Medhjälp till utpressning: villkorlig dom med samhällstjänst 60 timmar, motsvarande fängelse 2 " +
      "månader (tingsrätten friade).",
    brottstyper: ["utpressning"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 1995:80",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/1995:80",
    domstol: "Svea hovrätt (mål B 2070/95, 1995-09-06)",
    brott_sammanfattning:
      "HITTEGODS - en man tog hand om en låst cykel i en park, sågade av låset och cyklade " +
      "på den. Han förstod att den var stulen. Hovrätten: tjuven hade lämnat cykeln, så den " +
      "var hittegods, och att ta hand om hittegods är inte häleri. Det kunde inte uteslutas " +
      "att han tänkt lämna den till polisen, och han hade inte dröjt oskäligt länge.",
    straffvarde_text:
      "Åtalet för häleri, olovligt förfogande och häleriförseelse ogillades helt. Cykeln " +
      "var värd omkring 5 000 kr och togs i beslag dagen efter.",
    brottstyper: ["haleri", "haleriforseelse", "olovligt_forfogande"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2003:21",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2003:21",
    domstol: "Hovrätten över Skåne och Blekinge (mål B 2519-02, 2003-04-15)",
    brott_sammanfattning:
      "UPPSÅT OM VÄRDET - en man tog en datormus för 599 kr och fodral till dataspel i en " +
      "butik, men trodde att fodralen var värda 20-30 kr styck. Åklagaren värderade allt till 1 " +
      "712 kr. Hovrätten: värdet avgör hur svårt brottet är, och då måste gärningsmannens " +
      "uppsåt omfatta det. Brottet bedömdes därför efter det lägre värde han räknat med.",
    straffvarde_text:
      "Snatteri (i dag ringa stöld): 100 dagsböter (tingsrätten: stöld, fängelse 1 månad).",
    brottstyper: ["stold", "ringa_stold"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1987 s. 704",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1987s704",
    domstol: "Högsta domstolen (mål B 123-87, 1987-10-14)",
    brott_sammanfattning:
      "En nyss fylld 20-åring lät en bekant ställa in ett stort parti rånad tobak i en " +
      "stuga. Han förstod vad det var först under inlastningen men hjälpte till ändå. " +
      "Brottet var grovt. HD: det var en engångshändelse i en situation han inte klarade " +
      "av, och för unga utan tidigare brott ska man vara återhållsam med fängelse vid " +
      "enstaka förmögenhetsbrott.",
    straffvarde_text:
      "Grovt häleri: villkorlig dom och 80 dagsböter (hovrätten: fängelse 3 månader). " +
      "Riksåklagaren höll med den dömde.",
    brottstyper: ["grovt_haleri"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2007:77",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2007:77",
    domstol: "Hovrätten över Skåne och Blekinge (mål B 156-07, 2007-12-19)",
    brott_sammanfattning:
      "FRIVILLIG ANGIVELSE - en man hade köpt 95 gram kokain men angav sig själv och " +
      "begränsade därmed skadan. Hovrätten gick under minimistraffet. Presumtionen för " +
      "fängelse vid 1 år ska utgå från det straff som faktiskt skulle dömas ut, inte från " +
      "straffvärdet. Hans förbättrade livssituation blev ett särskilt skäl mot fängelse.",
    straffvarde_text:
      "Grovt narkotikabrott m.m.: straffvärde 3 år. Villkorlig dom med samhällstjänst 160 " +
      "timmar, motsvarande fängelse 6 månader (tingsrätten: narkotikabrott, fängelse 6 " +
      "månader).",
    brottstyper: ["grovt_narkotikabrott"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1984 s. 922",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1984s922",
    domstol: "Högsta domstolen (mål B 646-84, 1984-12-27)",
    brott_sammanfattning:
      "MEDHJÄLP - en 18-årig förare stannade bilen två gånger på en väns begäran, och " +
      "vännerna misshandlade fotgängare. HD friade för första gången, eftersom han inte " +
      "förstod vad som skulle hända, men dömde för den andra. En passagerare som stått " +
      "utanför händelserna friades helt. Den som bara ser på utan att påverka brottet " +
      "medverkar inte.",
    straffvarde_text:
      "Medhjälp till misshandel: 75 dagsböter, eftersom han medverkat i mindre mån och var " +
      "under 19 år (hovrätten: fängelse 2 månader för både föraren och passageraren).",
    brottstyper: ["misshandel"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2020:2",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2020:2",
    domstol: "Hovrätten över Skåne och Blekinge (mål B 3382-18, 2020-02-12)",
    brott_sammanfattning:
      "HOT OM POLISANMÄLAN - en kvinna fick en man att föra över 305 275 kr genom sms där " +
      "hon antydde att han annars skulle polisanmälas. Hovrätten: hotet kan vara " +
      "underförstått, och det är olaga tvång även om mannen inte hade begått något brott.",
    straffvarde_text:
      "Utpressning: straffvärde 5 månader. Villkorlig dom och 80 dagsböter (tingsrätten " +
      "friade).",
    brottstyper: ["utpressning"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2006:14",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2006:14",
    domstol: "Svea hovrätt (mål B 7087-05, 2005-11-25)",
    brott_sammanfattning:
      "En man skickade brev där han krävde 7 miljoner euro av ett läkemedelsbolag och 12 " +
      "miljoner euro av en länsstyrelse. Han hotade med förgiftade produkter och sprängning " +
      "och lade ut bombattrapper i en hamn. Hovrätten: brevet räckte för att försökspunkten " +
      "var passerad, även om hotet inte gick att genomföra. Utpressningen och sabotaget är " +
      "skilda brott som båda ska bestraffas.",
    straffvarde_text:
      "Försök till grov utpressning i tre fall och sabotage: fängelse 3 år 6 månader (samma " +
      "som i tingsrätten). Straffskalan har skärpts sedan dess.",
    brottstyper: ["grov_utpressning"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2004:70",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2004:70",
    domstol: "Svea hovrätt (mål B 7774-04, 2004-11-22)",
    brott_sammanfattning:
      "KLÄDSEL SOM HOT - en man i jacka med mc-klubbens märke krävde en företagare på 500 " +
      "000 kr i hans hem och kom tillbaka två gånger. Hovrätten: klädseln var i sig ett " +
      "hotfullt budskap, så även besöken utan uttalade hot var försök till utpressning.",
    straffvarde_text:
      "Försök till utpressning, rattfylleri och narkotikabrott: fängelse 1 år. Dessutom " +
      "förverkades 6 månader av villkorligt medgiven frihet.",
    brottstyper: ["utpressning"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2018:22",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2018:22",
    domstol: "Svea hovrätt (mål B 11857-17, 2018-09-18)",
    brott_sammanfattning:
      "FULLMAKT ÄR INTE EN FÖRMÅN - en man fick en äldre kvinna med nedsatt omdöme att " +
      "skriva en bankfullmakt och tog sedan ut pengar åt sig själv. Hovrätten: han " +
      "utnyttjade hennes oförstånd för att få fullmakten, men en fullmakt är ingen förmån i " +
      "ockerbestämmelsens mening. Uttagen var missbruk av fullmakten, vilket åtalet inte " +
      "gällde.",
    straffvarde_text:
      "Åtalet för grovt ocker ogillades (tingsrätten: villkorlig dom och dagsböter).",
    brottstyper: ["grovt_ocker"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1987 s. 215",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1987s215",
    domstol: "Högsta domstolen (mål B 1111-84, 1987-04-14)",
    brott_sammanfattning:
      "Fyra delgivningsmän hos polisen utförde uppdrag privat mot betalning i stället för " +
      "att diarieföra dem. HD: de skötte inte någon ekonomisk angelägenhet åt polisen, och " +
      "då kan de inte dömas för trolöshet mot huvudman.",
    straffvarde_text:
      "Inte trolöshet mot huvudman. De dömdes i stället för myndighetsmissbruk (dagens " +
      "tjänstefel) till 40-50 dagsböter.",
    brottstyper: ["troloshet_mot_huvudman"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 1997:77",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/1997:77",
    domstol: "Svea hovrätt (mål B 2332-96, 1997-04-04)",
    brott_sammanfattning:
      "En kontorschef på en bank beviljade en stor kredit utan tillräcklig säkerhet och " +
      "använde en betydande del för egen vinning. Hovrätten: skadan på knappt 10 miljoner " +
      "kr gjorde inte ensam brottet grovt, men tillsammans med den egna vinningen var det " +
      "grovt.",
    straffvarde_text:
      "Grov trolöshet mot huvudman: villkorlig dom och 150 dagsböter. Normalt hade det " +
      "blivit ett längre fängelsestraff, men han hade förlorat sitt yrke och målet hade " +
      "dragit ut mycket på tiden. Skadestånd 9 978 360 kr. Straffskalan har skärpts sedan dess.",
    brottstyper: ["grov_troloshet_mot_huvudman"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1992 s. 763",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1992s763",
    domstol: "Högsta domstolen (mål B 1192-92, 1992-12-10)",
    brott_sammanfattning:
      "FELAKTIG INSÄTTNING - 427 590 kr sattes av misstag in på en mc-klubbs konto. " +
      "Klubbens vice ordförande lurade två andra att ta ut 427 000 kr och ge honom " +
      "pengarna. HD: det är bedrägeri, eftersom de två lurades att lämna över pengar som " +
      "tillhörde någon annan. En ledamot ville döma för olovligt förfogande till fängelse 1 " +
      "år.",
    straffvarde_text:
      "Grovt bedrägeri: fängelse 1 år 6 månader. Straffskalan har skärpts sedan dess.",
    brottstyper: ["grovt_bedrageri", "olovligt_forfogande"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1985 s. 58",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1985s58",
    domstol: "Högsta domstolen (mål B 958-83, 1985-01-10)",
    brott_sammanfattning:
      "En man sa sig ha hittat gamla handskrifter, som var stulna, och sålde dem för 300 " +
      "kr. Köparen försökte sälja dem vidare. HD: för häleriförseelse krävs att köparen " +
      "haft skäl att misstänka brott. Det kravet är inte detsamma som kravet på god tro i " +
      "civilrätten.",
    straffvarde_text:
      "Säljaren: olovligt förfogande, 30 dagsböter (tingsrätten). Köparen friades helt i " +
      "HD.",
    brottstyper: ["olovligt_forfogande", "haleriforseelse"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2008:86",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2008:86",
    domstol: "Svea hovrätt (mål B 7996-07, 2008-04-16)",
    brott_sammanfattning:
      "MÅLVAKTSKONTO - en man lånade ut sitt bankkonto efter ett mejl från en okänd, och " +
      "pengar från ett bedrägeri fördes dit. Hovrätten: han måste ha misstänkt att pengarna " +
      "kom från brott men ställde ändå upp, och det räcker för uppsåt.",
    straffvarde_text:
      "Penninghäleri: villkorlig dom och 100 dagsböter (tingsrätten friade). Sådana " +
      "gärningar bedöms i dag enligt penningtvättslagen.",
    brottstyper: ["haleri"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1992 s. 37",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1992s37",
    domstol: "Högsta domstolen (mål B 140-91, 1992-02-05)",
    brott_sammanfattning:
      "LÖSENSUMMA FÖR STULEN KONST - två män tog emot stulna målningar värda cirka 4 " +
      "miljoner kr för att lämna tillbaka dem mot 3 miljoner kr. HD: den som kräver lösen " +
      "försvårar ett lagligt återställande, även om ägaren faktiskt får tillbaka sakerna.",
    straffvarde_text:
      "Grovt häleri: fängelse 1 år 6 månader för båda (tingsrätten: 2 år 6 månader). Den " +
      "ene dömdes också för olovlig sprittillverkning. Straffskalan har skärpts sedan dess.",
    brottstyper: ["grovt_haleri"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2011:57",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2011:57",
    domstol: "Svea hovrätt (mål B 8925-08, B 566-09, B 7238-09, 2010-11-08)",
    brott_sammanfattning:
      "INFÄRGADE SEDLAR - flera personer hade på olika sätt befattning med falska pengar " +
      "eller sedlar som färgats av värdetransporters säkerhetsfärg. Hovrätten: häleri med " +
      "sådana sedlar bidrar till värdetransportrån och bör normalt ge fängelse, även när " +
      "straffvärdet ligger under 1 år.",
    straffvarde_text:
      "Från 7 månader till 2 år 9 månader för de olika tilltalade. Två dömdes till 1 år där " +
      "grovt häleri var huvudbrottet. Straffskalan har skärpts sedan dess.",
    brottstyper: ["haleri", "grovt_haleri"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1981 s. 318",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1981s318",
    domstol: "Högsta domstolen (mål B 307-80, 1981-02-18)",
    brott_sammanfattning:
      "En man köpte under nästan ett år stulna däck och bilstereor och sålde dem vidare, " +
      "för minst 100 000 kr. HD: många mindre affärer under lång tid gjorde häleriet grovt, " +
      "även om han mest var förmedlare. Hans psykiska hälsa talade starkt mot ett långt " +
      "fängelsestraff.",
    straffvarde_text:
      "Grovt häleri: skyddstillsyn och fängelse 3 månader (hovrätten: fängelse 1 år). " +
      "Straffskalan har skärpts sedan dess.",
    brottstyper: ["grovt_haleri"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 1993:143",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/1993:143",
    domstol: "Svea hovrätt (mål B 3217-92, 1993-11-23)",
    brott_sammanfattning:
      "BYTT PRISLAPP - en man bytte prislapp på tre cd-skivor och tjänade 200 kr. " +
      "Hovrätten: gärningen är mer förslagen än ett vanligt snatteri, så värdegränsen för " +
      "snatteri kan inte användas rakt av. Brottet var ändå ringa.",
    straffvarde_text:
      "Bedrägligt beteende (i dag ringa bedrägeri): 50 dagsböter.",
    brottstyper: ["ringa_bedrageri"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 1994:96",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/1994:96",
    domstol: "Hovrätten över Skåne och Blekinge (mål B 1126-93, 1994-10-18)",
    brott_sammanfattning:
      "BYTT PRISLAPP - en man satte en realapp på ett par jeans och tjänade 300 kr. " +
      "Hovrätten: det är inte mer förslaget än att ta bort ett larm för hand och smuggla ut " +
      "varan, och det syntes inte ha planerats.",
    straffvarde_text:
      "Bedrägligt beteende (i dag ringa bedrägeri): 40 dagsböter (tingsrätten: bedrägeri, " +
      "villkorlig dom och 40 dagsböter).",
    brottstyper: ["ringa_bedrageri"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 1996:160",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/1996:160",
    domstol: "Svea hovrätt (mål B 1666-96, 1996-12-27)",
    brott_sammanfattning:
      "MYNT I SNÖRE - en person lurade en parkeringsautomat på en biljett för 10 kr med ett " +
      "mynt i ett snöre. Hovrätten: viss planering krävdes, men tillvägagångssättet var " +
      "inte så förslaget att brottet blev bedrägeri av normalgraden.",
    straffvarde_text:
      "Bedrägligt beteende (i dag ringa bedrägeri): 30 dagsböter.",
    brottstyper: ["ringa_bedrageri"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2009:81",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2009:81",
    domstol: "Hovrätten över Skåne och Blekinge (mål B 2075-08, 2009-03-16)",
    brott_sammanfattning:
      "LITET BYTE ÄR ÄNDÅ RÅN - en maskerad man hotade kassörskan med en rörtång, fick inga " +
      "kontanter och tog varor för 61 kr. På väg ut hotade han butiksägaren. Hovrätten: " +
      "båda momenten är rån. Det låga värdet hindrar inte det, eftersom hotet var " +
      "allvarligt och planen gällde mer pengar.",
    straffvarde_text:
      "Rån, försök till biltillgrepp, trafikbrott med mera: samlat straffvärde 1 år 2 " +
      "månader, fängelse 1 år 2 månader (tingsrätten: olaga hot och snatteri, 3 månader). " +
      "Straffskalan har skärpts sedan dess.",
    brottstyper: ["ran"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2006:26",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2006:26",
    domstol: "Hovrätten för Västra Sverige (mål B 3745-05, 2006-02-16)",
    brott_sammanfattning:
      "INTE MOTVÄRNSRÅN - en man tog telefon, kort och 1 000 kr och slog sedan ägaren när " +
      "denne ville ta tillbaka sakerna. Hovrätten: han hade troligen redan gömt bytet, så " +
      "våldet användes inte för att behålla det. Då är det stöld och misshandel, inte rån.",
    straffvarde_text:
      "Stöld och misshandel: villkorlig dom med samhällstjänst 120 timmar (tingsrätten: " +
      "rån, fängelse 1 år). Straffskalan för rån har skärpts sedan dess.",
    brottstyper: ["ran", "stold", "misshandel"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2016:43",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2016:43",
    domstol: "Hovrätten för Västra Sverige (mål B 3309-16, 2016-08-23)",
    brott_sammanfattning:
      "MOTVÄRNSRÅN - en man stal en jacka på en bar och slog ägaren flera gånger när denne " +
      "kom ikapp honom. Hovrätten: ägaren hade följt efter direkt och utan avbrott, så " +
      "tjuven påträffades på bar gärning och gärningen var rån.",
    straffvarde_text:
      "Rån och försök till stöld: straffvärde drygt 1 år, fängelse 7 månader eftersom han " +
      "räknades som 18 år (tingsrätten: 10 månader). Utvisning. Straffskalorna och reglerna " +
      "för unga har ändrats sedan dess.",
    brottstyper: ["ran"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 1999:116",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/1999:116",
    domstol: "Göta hovrätt (mål B 842-99, 1999-08-23)",
    brott_sammanfattning:
      "MOTVÄRNSRÅN - en man tog kläder för 1 397 kr i en butik och slog en väktare tre " +
      "gånger när denne ville ta tillbaka dem. Hovrätten: upprepade slag, delvis mot " +
      "ansiktet, gör att gärningen inte är av mindre allvarlig art. En ledamot ville döma " +
      "för stöld och misshandel till 10 månader.",
    straffvarde_text:
      "Rån med mera: fängelse 1 år 2 månader. Straffet omfattar även brotten i en undanröjd " +
      "skyddstillsyn. Straffskalan har skärpts sedan dess.",
    brottstyper: ["ran"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1992 s. 357",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1992s357",
    domstol: "Högsta domstolen (mål B 1601-92, 1992-06-17)",
    brott_sammanfattning:
      "OLIKA ANSVAR FÖR SAMMA RÅN - två män trängde sig in hos en blind man och tog pengar " +
      "och saker för cirka 20 000 kr. Den ene hotade med kniv och skar honom lätt i " +
      "ansiktet. HD: han utnyttjade hänsynslöst mannens skyddslöshet och begick grovt rån. " +
      "Den andre hade inte uppsåt till kniven och dömdes för rån.",
    straffvarde_text:
      "Grovt rån och olovlig körning: fängelse 4 år (dåvarande minimum). Den andre: rån och " +
      "grov skadegörelse, fängelse 3 år. Straffskalan har skärpts sedan dess.",
    brottstyper: ["grovt_ran", "ran"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1989 s. 829",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1989s829",
    domstol: "Högsta domstolen (mål B 1027-89, 1989-12-22)",
    brott_sammanfattning:
      "GRÄNSEN MOT GROVT RÅN - två män rånade ett postkontor med en ensam kassörska på 97 " +
      "667 kr. Vapnen var inte skarpladdade och planeringen var amatörmässig. HD: " +
      "domstolarna ska vara återhållsamma med att kalla rån grova, så brottet var rån, men " +
      "straffvärdet var högt.",
    straffvarde_text:
      "Rån: fängelse 3 år för båda (tingsrätten: grovt rån, 4 år, hovrätten: 2 år 6 " +
      "månader). Straffskalan har skärpts sedan dess.",
    brottstyper: ["ran", "grovt_ran"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1988 s. 321",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1988s321",
    domstol: "Högsta domstolen (mål B 432-88, 1988-06-02)",
    brott_sammanfattning:
      "GRÄNSEN MOT GROVT RÅN - en man tryckte en trasig flaska mot en kassörskas bröst och " +
      "tog sedlar ur kassan. HD: flaskan var farlig, men rånet var närmast en " +
      "impulshandling, skadorna var lindriga och flera personer fanns i butiken. Rånet var " +
      "därför inte grovt.",
    straffvarde_text:
      "Rån: fängelse 2 år 6 månader (hovrätten: grovt rån, 4 år 6 månader). Straffskalan " +
      "har skärpts sedan dess.",
    brottstyper: ["ran", "grovt_ran"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1995 s. 405",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1995s405",
    domstol: "Högsta domstolen (mål B 1469-95, 1995-06-26) - \"Getingerånet\"",
    brott_sammanfattning:
      "FÖRBEREDELSE ELLER FÖRSÖK - rånare körde flera gånger mot en bank i stulen bil med " +
      "rånarkläder och automatkarbin men vek av. HD: bilfärden till platsen är inte försök " +
      "till rån utan förberedelse till rån, även om bilen var stulen och vapnet olagligt.",
    straffvarde_text:
      "Den ene: grovt rån, förberedelse till rån, fyra biltillgrepp med mera, fängelse 5 år " +
      "4 månader (tidigare 5 år 6 månader). Den andre: 1 år 6 månader (tidigare 1 år 8 " +
      "månader). Straffskalan har skärpts sedan dess.",
    brottstyper: ["ran", "grovt_ran"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1981 s. 335",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1981s335",
    domstol: "Högsta domstolen (mål B 1067-80, 1981-02-25)",
    brott_sammanfattning:
      "MÅNGA GROVA BROTT AV EN 18-ÅRING - brotten var bland annat ett grovt rån, ett rån, " +
      "åtta grova stölder och nio stölder. HD: skyddstillsyn hade varit bäst för honom " +
      "själv, men brotten var så många och så allvarliga att fängelse inte gick att " +
      "undvika.",
    straffvarde_text:
      "Grovt rån, rån, grov stöld, stöld med mera: fängelse 1 år 6 månader (hovrätten: " +
      "skyddstillsyn). Straffet låg under minimum för grovt rån på grund av hans ålder. " +
      "Straffskalorna och reglerna för unga har ändrats sedan dess.",
    brottstyper: ["grovt_ran", "ran", "grov_stold", "stold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1990 s. 622",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1990s622",
    domstol: "Högsta domstolen (mål B 773-90, 1990-10-26)",
    brott_sammanfattning:
      "Två 16-åringar dömdes för rån, försök till rån, stölder och andra brott. HD: skälen " +
      "mot fängelse är starkare ju närmare 15 år den unge är, men vård inom socialtjänsten " +
      "räckte inte för så allvarliga brott.",
    straffvarde_text:
      "Skyddstillsyn och fängelse 3 respektive 2 månader (tingsrätten gav den ene fängelse " +
      "7 månader). Påföljderna för unga har ändrats sedan dess.",
    brottstyper: ["ran", "stold", "grov_stold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1993 s. 456",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1993s456",
    domstol: "Högsta domstolen (mål B 2860-93, 1993-09-15)",
    brott_sammanfattning:
      "En 16-åring dömdes för tre rån, tio stölder och två biltillgrepp. HD: för en vuxen " +
      "hade straffet legat klart över 1 års fängelse, men han hade utvecklats mycket väl i " +
      "familjehem och det fanns inte synnerliga skäl för fängelse.",
    straffvarde_text:
      "Skyddstillsyn utan fängelse (tingsrätten: 8 månader, hovrätten: 10 månader). " +
      "Påföljderna för unga har ändrats sedan dess.",
    brottstyper: ["ran", "stold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1990 s. 578",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1990s578",
    domstol: "Högsta domstolen (mål B 744-90, 1990-10-05)",
    brott_sammanfattning:
      "En 17-åring slog ned en man i en busskur medan en kamrat tog plånboken. HD: brottet " +
      "var så allvarligt att enbart skyddstillsyn inte räckte, men hans situation talade " +
      "för skyddstillsyn i kombination med ett kort fängelsestraff.",
    straffvarde_text:
      "Rån: skyddstillsyn och fängelse 1 månad (tingsrätten: fängelse 6 månader). Två " +
      "ledamöter ville ha enbart skyddstillsyn. Straffskalorna och reglerna för unga har " +
      "ändrats sedan dess.",
    brottstyper: ["ran"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1989 s. 870",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1989s870",
    domstol: "Högsta domstolen (mål B 798-89, 1989-11-28)",
    brott_sammanfattning:
      "Två unga män, 17 och 18 år, försökte råna någon på gatan nattetid med kniv. HD: att " +
      "brottet stannade vid försök berodde närmast på en slump och påverkade knappt " +
      "straffvärdet. Det fanns skäl för fängelse trots deras ålder.",
    straffvarde_text:
      "Försök till rån: straffvärde cirka 2 år för en vuxen, fängelse 6 månader för båda " +
      "(tidigare villkorlig dom och 120 dagsböter). Två ledamöter var skiljaktiga. " +
      "Straffskalorna och reglerna för unga har ändrats sedan dess.",
    brottstyper: ["ran"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1990 s. 159",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1990s159",
    domstol: "Högsta domstolen (mål B 129-90, 1990-03-20)",
    brott_sammanfattning:
      "MÅNGA BROTT AV EN 17-ÅRING - åtalet gällde bland annat 15 stölder och 9 " +
      "biltillgrepp. HD: det stora antalet brott gav ett högt samlat straffvärde, och det " +
      "räckte tillsammans med tidigare brott för synnerliga skäl för fängelse.",
    straffvarde_text:
      "Stöld, biltillgrepp, häleri med mera: fängelse 8 månader (tidigare vård inom " +
      "socialtjänsten). Reglerna för unga har ändrats sedan dess.",
    brottstyper: ["stold", "haleri"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2006:68",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2006:68",
    domstol: "Hovrätten för Västra Sverige (mål B 3630-06, 2006-10-02)",
    brott_sammanfattning:
      "47 GROVA STÖLDER - en 16-17-åring stal under ett år från äldre och personer med " +
      "funktionsnedsättning, ofta i deras hem. Hovrätten: straffvärdet var så högt att " +
      "ungdomsvård och ungdomstjänst inte räckte, trots att han skött sin behandling väl.",
    straffvarde_text:
      "Grov stöld i 47 fall med mera: straffvärde 3 år 6 månader för en vuxen, över 1 år " +
      "efter ungdomsreduktion. Sluten ungdomsvård 9 månader. Straffskalorna och reglerna " +
      "för unga har ändrats sedan dess.",
    brottstyper: ["grov_stold", "stold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2011:70",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2011:70",
    domstol: "Hovrätten för Övre Norrland (mål B 223-11, 2011-05-05)",
    brott_sammanfattning:
      "TVÅ VILLAINBROTT - tre män gjorde två inbrott tillsammans. Hovrätten: straffvärdet 9 " +
      "månader räcker inte ensamt för fängelse, men två av dem hade nyligen dömts för " +
      "liknande brott. Återfallet användes för att välja fängelse och får då inte också " +
      "höja straffet.",
    straffvarde_text:
      "Grov stöld i två fall: straffvärde 9 månader. Fängelse 9 månader för de två " +
      "återfallen, villkorlig dom för den tredje. Straffskalan har skärpts sedan dess.",
    brottstyper: ["grov_stold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2010:55",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2010:55",
    domstol: "Hovrätten över Skåne och Blekinge (mål B 1615-10, 2010-11-16)",
    brott_sammanfattning:
      "DELAD PÅFÖLJD - en man dömdes för två bedrägerier, häleri och grov olovlig körning. " +
      "Hovrätten: det vore för strängt att ge fängelse efter hela straffvärdet när bara " +
      "trafikbrottet krävde fängelse. Därför delades påföljden upp enligt 30 kap. 3 § BrB.",
    straffvarde_text:
      "Samlat straffvärde 4 månader. Fängelse 1 månad för körningen och skyddstillsyn för " +
      "bedrägerierna och häleriet (tingsrätten: fängelse 4 månader).",
    brottstyper: ["bedrageri", "haleri"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2020:12",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2020:12",
    domstol: "Hovrätten över Skåne och Blekinge (mål B 2913-19, 2020-05-05)",
    brott_sammanfattning:
      "ELVA BÖTESBROTT - en man köpte små mängder cannabis vid elva tillfällen. Hovrätten: " +
      "för bötesbrott läggs halva antalet dagsböter för övriga brott till det grövsta " +
      "brottet (50-procentsmodellen). Avtrappningen för fängelsestraff gör sig inte " +
      "gällande lika starkt, och summan låg under taket 200 dagsböter.",
    straffvarde_text:
      "Ringa narkotikabrott i elva fall: 30 dagsböter per brott, sammanlagt 180 dagsböter " +
      "(30 + 50 procent av 300). Tingsrätten friade.",
    brottstyper: ["ringa_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2004:87",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2004:87",
    domstol: "Hovrätten över Skåne och Blekinge (mål B 2239-04, 2004-11-03)",
    brott_sammanfattning:
      "NYA BROTT EFTER EN DOM - en man begick två misshandlar innan han börjat avtjäna ett " +
      "tidigare fängelsestraff på 6 månader. Hovrätten: utrymmet för mängdrabatt mellan " +
      "domarna är mycket litet när de nya brotten begåtts efter den första domen.",
    straffvarde_text:
      "Misshandel i två fall: fängelse 6 månader (tingsrätten: 8 månader). Dessutom " +
      "förverkades 6 månader av villkorligt medgiven frihet.",
    brottstyper: ["misshandel"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2021:52",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2021:52",
    domstol: "Göta hovrätt (mål B 3137-21, 2021-12-06)",
    brott_sammanfattning:
      "HOT MOT FÖRÄLDER INFÖR BARN - en man hotade en kvinna och deras sexåriga dotter med " +
      "yxa vid ett tält. Hovrätten: han ska dömas för ett hotbrott per person och dessutom " +
      "för barnfridsbrott, eftersom brotten skyddar olika intressen.",
    straffvarde_text:
      "Grovt olaga hot i två fall och barnfridsbrott: samlat straffvärde 1 år 3 månader, " +
      "fängelse 1 år 3 månader.",
    brottstyper: ["grovt_olaga_hot"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1990 s. 776",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1990s776",
    domstol: "Högsta domstolen (mål B 334-90, 1990-12-18)",
    brott_sammanfattning:
      "En man slog sin sambo, kastade henne i en å och höll hennes huvud under vatten. " +
      "Senare hotade han henne i bostaden. HD: misshandeln var allvarlig men inte grov, " +
      "bland annat för att hennes liv inte varit i fara och skadorna var lindriga. Hoten " +
      "efteråt är ett eget brott och ingår inte i misshandeln.",
    straffvarde_text:
      "Misshandel och olaga hot: fängelse 8 månader (hovrätten: grov misshandel, samma " +
      "straff). Synen på våld i nära relationer har skärpts sedan dess.",
    brottstyper: ["misshandel", "olaga_hot"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2004:19",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2004:19",
    domstol: "Hovrätten för Västra Sverige (mål B 4770-03, 2004-02-02)",
    brott_sammanfattning:
      "HUND SOM VAPEN - en man hetsade sin stora hund mot en förbipasserande, som blev " +
      "biten, och sedan mot en polis. Hovrätten: att använda hunden så är jämförbart med " +
      "ett tillhygge och särskilt hänsynslöst.",
    straffvarde_text:
      "Grov misshandel, försök till grov misshandel, misshandel, stöld med mera: fängelse 1 " +
      "år 6 månader. Straffskalan har skärpts sedan dess.",
    brottstyper: ["grov_misshandel"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2008:54",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2008:54",
    domstol: "Hovrätten för Västra Sverige (mål B 1660-07, 2007-05-15)",
    brott_sammanfattning:
      "En man fördes bort i bil, misshandlades av flera personer och krävdes på pengar. " +
      "Hovrätten: misshandeln bestraffas för sig och ska därför inte också göra " +
      "människorovet grövre. Den som medvetet deltar i en gemensam plan svarar även för de " +
      "andras våld.",
    straffvarde_text:
      "Människorov (mindre grovt) och grov misshandel: fängelse 3 år 6 månader för den " +
      "drivande och 3 år för den andre, som även dömdes för två andra brott. Straffskalan " +
      "har skärpts sedan dess.",
    brottstyper: ["grov_misshandel"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1982 s. 719",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1982s719",
    domstol: "Högsta domstolen (mål B 875-81, 1982-11-25)",
    brott_sammanfattning:
      "STÖLDER PÅ JOBBET - en fabriksarbetare stal under flera år varor för drygt 25 000 " +
      "kr. HD: det var illojalt och systematiskt, men han hade ingen förtroendeställning " +
      "och tillvägagångssättet var enkelt. Stölden var inte grov.",
    straffvarde_text:
      "Stöld och snatteri: villkorlig dom och 60 dagsböter.",
    brottstyper: ["stold", "ringa_stold"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1982 s. 645",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1982s645",
    domstol: "Högsta domstolen (mål B 512-82, 1982-10-25)",
    brott_sammanfattning:
      "STÖLDER PÅ JOBBET - en anställd tog möbler för omkring 100 000 kr och drog in många " +
      "andra. HD: brotten var systematiska och ett missbruk av arbetsgivarens förtroende, " +
      "så villkorlig dom räckte inte trots goda personliga förhållanden. Att han försökte " +
      "betala tillbaka sänkte straffet.",
    straffvarde_text:
      "Grov stöld och grovt bedrägeri: fängelse 10 månader (tingsrätten: 1 år 4 månader, " +
      "hovrätten: villkorlig dom). Straffskalan har skärpts sedan dess.",
    brottstyper: ["grov_stold", "grovt_bedrageri"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2000:92",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2000:92",
    domstol: "Hovrätten för Västra Sverige (mål B 2809-00, 2000-11-09)",
    brott_sammanfattning:
      "KAFFEKASSAN - en anställd tog 480 kr och sedan 30-40 kr vid tre tillfällen ur " +
      "arbetskamraternas kassor. Hovrätten: varje tillgrepp är stöld trots de låga " +
      "beloppen, eftersom han svek ett förtroende och agerade systematiskt.",
    straffvarde_text:
      "Stöld i fyra fall. Rubriceringen avgjorde målet: som snatterier hade brotten varit " +
      "preskriberade, vilket tingsrätten ansåg.",
    brottstyper: ["stold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2014:17",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2014:17",
    domstol: "Hovrätten för Nedre Norrland (mål B 1053-13, 2014-02-05)",
    brott_sammanfattning:
      "En sjuksköterska med ansvar för läkemedelsförrådet tog en ampull morfin vid två " +
      "tillfällen. Hovrätten: narkotikan och förtroendet gjorde brotten allvarliga, men " +
      "mängden var liten och inget skulle spridas. Stölderna var därför inte grova.",
    straffvarde_text:
      "Stöld i två fall: straffvärde 4 månader. Villkorlig dom och 30 dagsböter, få " +
      "eftersom hon riskerade sin legitimation (tingsrätten: grov stöld, skyddstillsyn).",
    brottstyper: ["stold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2019:49",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2019:49",
    domstol: "Göta hovrätt (mål B 3125-18, 2019-10-21)",
    brott_sammanfattning:
      "En butiksanställd tog hörlurar för 90 kr. Hovrätten: att stjäla från arbetsgivaren " +
      "är försvårande, men han hade ingen särskild förtroendeställning och gärningen var " +
      "varken planerad eller förslagen.",
    straffvarde_text:
      "Ringa stöld (tingsrätten: stöld).",
    brottstyper: ["ringa_stold"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 1995:67",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/1995:67",
    domstol: "Hovrätten för Västra Sverige (mål B 1227-94, 1995-04-24)",
    brott_sammanfattning:
      "OLÅST VILLA - en man gick in genom en olåst dörr och tog en cd-spelare och en flaska " +
      "sprit som betalning för en skuld. Hovrätten: stöld efter intrång i en bostad är i " +
      "allmänhet grov, även utan inbrott, planering eller högt värde.",
    straffvarde_text:
      "Grov stöld. Referatet anger inte påföljden. Straffskalan har skärpts sedan dess.",
    brottstyper: ["grov_stold"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2013:62",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2013:62",
    domstol: "Svea hovrätt (mål B 5889-13, 2013-12-13)",
    brott_sammanfattning:
      "AVBITARTÅNG - en person tog skor för 699 kr efter att ha klippt bort larmet med en " +
      "medhavd tång. Hovrätten: verktyget gjorde att gärningen var stöld, fast värdet låg " +
      "under gränsen för snatteri. En ledamot var skiljaktig.",
    straffvarde_text:
      "Stöld: villkorlig dom och 40 dagsböter (tingsrätten: snatteri).",
    brottstyper: ["stold"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 1996:51",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/1996:51",
    domstol: "Hovrätten över Skåne och Blekinge (mål B 492-96, 1996-05-29)",
    brott_sammanfattning:
      "STÖLDTURNÉ - en 19-åring på besök i Sverige stal i ett tiotal butiker och ur två " +
      "bilar för cirka 40 000 kr. Hovrätten: att godset skulle föras ur landet gör inte " +
      "brotten till sådana som kräver fängelse.",
    straffvarde_text:
      "Stöld i flera fall: villkorlig dom utan böter, eftersom han suttit frihetsberövad i " +
      "40 dagar och utvisades (tingsrätten: fängelse 3 månader).",
    brottstyper: ["stold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1984 s. 889",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1984s889",
    domstol: "Högsta domstolen (mål B 183-84, 1984-12-07)",
    brott_sammanfattning:
      "KOPIERADE SEDLAR - en man tankade bensin för 520 kr med 52 fotokopierade tior i en " +
      "automat. HD: det är stöld. Eftersom tillgreppen var systematiska och i viss mån " +
      "förslagna är varje tillgrepp stöld, även om värdet var lågt varje gång.",
    straffvarde_text:
      "Stöld, försök till stöld och förberedelse till stöld med mera: villkorlig dom och 60 " +
      "dagsböter.",
    brottstyper: ["stold"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2009:20",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2009:20",
    domstol: "Svea hovrätt (mål B 2843-09, 2009-05-08)",
    brott_sammanfattning:
      "ENVARSGRIPANDE - en väktare grep en man cirka tio minuter efter en skostöld, och " +
      "mannen slog honom. Hovrätten: en kollega hade följt tjuven utan avbrott, så " +
      "gripandet var lagligt och mannen hade ingen rätt till nödvärn.",
    straffvarde_text:
      "Stöld, snatteri, brott mot knivlagen och misshandel: fängelse 2 månader " +
      "(tingsrätten: 1 månad utan misshandeln).",
    brottstyper: ["stold", "misshandel"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2010:69",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2010:69",
    domstol: "Svea hovrätt (mål B 9305-09, 2009-12-23)",
    brott_sammanfattning:
      "NÖD - en ung man stal en tröja sedan några andra slagit och hotat honom. Hovrätten: " +
      "faran måste vara tämligen akut, och han hade tid att fly eller be om hjälp. Han " +
      "kunde därför inte gå fri på grund av nöd.",
    straffvarde_text:
      "Stöld: ungdomstjänst 20 timmar. Reglerna för unga har ändrats sedan dess.",
    brottstyper: ["stold"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  // Prejudikatsökning via Domstolsverket och genomgång av NJA 1981-2004 (2026-12-23).
  {
    id: "RH 2012:120",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2012:120",
    domstol: "Hovrätten för Nedre Norrland (mål B 556-12, 2012-06-11)",
    brott_sammanfattning:
      "OLIKA BROTTSTYPER - en man dömdes för grovt narkotikabrott, grovt vapenbrott " +
      "och flera mindre brott. Hovrätten: vapenbrottet hade inget sakligt samband " +
      "med narkotikan. Rabatten på det blev därför liten, trots att brotten begicks " +
      "samtidigt.",
    straffvarde_text:
      "Grovt narkotikabrott 2 år 3 månader och grovt vapenbrott 6 månader, plus " +
      "flera mindre brott. Samlat: fängelse 2 år 9 månader.",
    brottstyper: ["grovt_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2012:101",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2012:101",
    domstol: "Hovrätten över Skåne och Blekinge (mål B 360-12, 2012-04-04)",
    brott_sammanfattning:
      "STOR RABATT - två män hanterade 9,6 kg amfetamin vid tre tillfällen under en " +
      "och en halv månad. Hovrätten räknade först på vanligt sätt men ansåg att " +
      "summan blev för hög. Att det var tre brott räckte inte för ett så långt " +
      "straff.",
    straffvarde_text:
      "Vanlig sammanläggning hade gett ungefär 9 respektive 10 år. Samlat i stället: " +
      "fängelse 7 år 6 månader för den ena mannen. Den andra, som även dömdes för " +
      "grovt vapenbrott, fick 9 år.",
    brottstyper: ["grovt_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2012:111",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2012:111",
    domstol: "Hovrätten för Nedre Norrland (mål B 250-12, 2012-05-03)",
    brott_sammanfattning:
      "KRAFTIG REDUKTION - två likartade narkotikabrott låg mycket nära varandra i " +
      "tid. Hovrätten: då ska straffvärdet för det mindre partiet sänkas kraftigt.",
    straffvarde_text:
      "Det större partiet var värt 5 år. Samlat för båda partierna: fängelse 6 år. " +
      "För en medhjälpare med liten roll: samlat 1 år 2 månader, varav 9 månader för " +
      "hans egen odling.",
    brottstyper: ["grovt_narkotikabrott", "narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "HD B 4656-25 (2026-12-21)",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/hd/B4656-25/2026-12-21",
    domstol: "Högsta domstolen (mål B 4656-25, 2026-12-21)",
    brott_sammanfattning:
      "HÄNSYN TILL BARN - en förälder dömdes för grova bedrägerier med mera. HD: " +
      "följderna för de fyra barnen vägde så tungt att straffet inte behövde bli " +
      "fängelse, trots ett straffvärde över ett år.",
    straffvarde_text:
      "Samlat straffvärde 1 år 4 månader. HD ändrade från fängelse 1 år 4 månader " +
      "till skyddstillsyn med behandling.",
    brottstyper: ["grovt_bedrageri"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2006 not 70",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2006/not/70",
    domstol: "Högsta domstolen (mål B 468-06, 2006-11-03)",
    brott_sammanfattning:
      "KRAV MED MC-KLÄDER - tre män pressade en man på 300 000 kr. Han betalade 125 " +
      "000 kr. HD: det betalda är grov utpressning och resten försök till grov " +
      "utpressning.",
    straffvarde_text:
      "Fängelse 1 år för var och en. HD skärpte straffet för den tredje mannen till " +
      "samma nivå.",
    brottstyper: ["grov_utpressning"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2018:46",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2018:46",
    domstol: "Svea hovrätt (mål B 3104-18, 2018-11-19)",
    brott_sammanfattning:
      "SPELMISSBRUK - en ekonomiansvarig förde över drygt 6,4 miljoner kr från " +
      "bolaget till sig själv. Hovrätten: ju högre belopp, desto mindre betyder " +
      "varje ytterligare krona. Spelmissbruket sänkte inte straffet.",
    straffvarde_text:
      "Grov trolöshet mot huvudman: fängelse 2 år 6 månader.",
    brottstyper: ["grov_troloshet_mot_huvudman"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2014:65",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2014:65",
    domstol: "Hovrätten för Västra Sverige (mål B 2254-14 och B 2705-14, 2014-06-05)",
    brott_sammanfattning:
      "ETT BROTT ELLER TVÅ - tre män rånade och misshandlade en person mycket svårt. " +
      "Hovrätten dömde för ett brott: grovt rån genom synnerligen grov misshandel.",
    straffvarde_text:
      "Straffvärde 6 år för var och en. Övriga brott påverkade straffet bara " +
      "marginellt.",
    brottstyper: ["grovt_ran", "synnerligen_grov_misshandel"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 1998:94",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/1998:94",
    domstol: "Hovrätten över Skåne och Blekinge (mål Ö 1843-98, 1998-11-09)",
    brott_sammanfattning:
      "HÄKTNING - en man dömdes för bedrägligt beteende (i dag ringa bedrägeri) och " +
      "olovligt förfogande. Åklagaren överklagade bara avräkningen av häktestiden. " +
      "Hovrätten sa nej till att häkta honom igen.",
    straffvarde_text:
      "Fängelse 1 månad. OBS: äldre dom. Reglerna om straffmätning och påföljd har " +
      "ändrats sedan dess.",
    brottstyper: ["olovligt_forfogande", "ringa_bedrageri"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2002:85",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2002:85",
    domstol: "Svea hovrätt (mål B 7615-02, 2002-09-10)",
    brott_sammanfattning:
      "UNG MED MÅNGA BROTT - en 16-åring dömdes för tre rån, stöld, " +
      "urkundsförfalskning, olovligt förfogande, övergrepp i rättssak med mera.",
    straffvarde_text:
      "För en vuxen: nära 3 års fängelse. Hovrätten: sluten ungdomsvård 6 månader " +
      "(tingsrätten 5 månader). OBS: äldre dom. Reglerna om straffmätning och " +
      "påföljd har ändrats sedan dess.",
    brottstyper: ["ran", "stold", "olovligt_forfogande"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2002:86",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2002:86",
    domstol: "Svea hovrätt (mål B 239-02, 2002-02-05)",
    brott_sammanfattning:
      "UNGA MED FLERA VÅLDSBROTT - två unga dömdes för bland annat rån, grov " +
      "misshandel, olaga frihetsberövande och grov stöld. Den ena dömdes också för " +
      "misshandel och försök till utpressning.",
    straffvarde_text:
      "Sluten ungdomsvård 1 år 6 månader respektive 1 år. OBS: äldre dom. Reglerna " +
      "om straffmätning och påföljd har ändrats sedan dess.",
    brottstyper: ["ran", "grov_misshandel", "grov_stold", "misshandel", "utpressning"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2007:95",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2007:95",
    domstol: "Svea hovrätt (mål B 321-07, 2007-02-22)",
    brott_sammanfattning:
      "UNGDOMSVÅRD RÄCKTE - en 17-åring slog kamrater med ett bälte för att få " +
      "betalt. Han dömdes för misshandel, olaga hot, försök till utpressning med " +
      "mera.",
    straffvarde_text:
      "För en vuxen: minst 1 års fängelse. Hovrätten: ungdomsvård och 60 timmars " +
      "ungdomstjänst (tingsrätten: sluten ungdomsvård 6 månader). OBS: äldre dom. " +
      "Reglerna om straffmätning och påföljd har ändrats sedan dess.",
    brottstyper: ["utpressning", "misshandel", "olaga_hot"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2000 s. 421",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2000s421",
    domstol: "Högsta domstolen (mål B 3066-00, 2000-09-22)",
    brott_sammanfattning:
      "SKÅNERÅNEN - 18-åringar dömdes för två rån och förberedelse till fler. HD " +
      "prövade hur mycket straffet ska sänkas för unga.",
    straffvarde_text:
      "Samlat straffvärde 3 år respektive 2 år 3 månader. Straffen blev fängelse 1 " +
      "år respektive 9 månader på grund av åldern. OBS: äldre dom. Reglerna om " +
      "straffmätning och påföljd har ändrats sedan dess.",
    brottstyper: ["ran"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 1999:72",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/1999:72",
    domstol: "Göta hovrätt (mål B 1315-98, 1999-04-21)",
    brott_sammanfattning:
      "STÖLD HOS ÄLDRE - två kvinnor lurade sig in hos kvinnor över 90 år. " +
      "Hovrätten: brotten är så allvarliga att det blir fängelse, även för den som " +
      "var under 21 år och ostraffad.",
    straffvarde_text:
      "Fängelse 1 år var. Den yngre dömdes för en grov stöld och ett försök " +
      "(tingsrätten: 3 månader för försöket). Den andra dömdes för en grov stöld. " +
      "OBS: äldre dom. Reglerna om straffmätning och påföljd har ändrats sedan dess.",
    brottstyper: ["grov_stold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 1994:38",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/1994:38",
    domstol: "Hovrätten för Västra Sverige (mål B 258-94, 1994-04-21)",
    brott_sammanfattning:
      "RÅN MED TÅRGAS - fyra ungdomar på 16 och 17 år rånade bland annat en " +
      "kassörska på Liseberg. Tre dömdes för två rån, den fjärde för ett rån och " +
      "häleri.",
    straffvarde_text:
      "För vuxna: klart över 1 års fängelse. Hovrätten: skyddstillsyn med 150 " +
      "timmars samhällstjänst (motsvarar fängelse 6 månader), för den fjärde 100 " +
      "timmar (4 månader). OBS: äldre dom. Reglerna om straffmätning och påföljd har " +
      "ändrats sedan dess.",
    brottstyper: ["ran", "haleri"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 1993:75",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/1993:75",
    domstol: "Svea hovrätt (mål B 291-93, 1993-02-15)",
    brott_sammanfattning:
      "SERIEBROTT AV UNG - en 17-åring begick många stölder och biltillgrepp på en " +
      "och en halv månad, direkt efter en tidigare dom.",
    straffvarde_text:
      "Tingsrätten: straffvärde över 2 år. Hovrätten: skyddstillsyn med 200 timmars " +
      "samhällstjänst (motsvarar fängelse 8 månader). OBS: äldre dom. Reglerna om " +
      "straffmätning och påföljd har ändrats sedan dess.",
    brottstyper: ["stold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1982 s. 17",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1982s17",
    domstol: "Högsta domstolen (mål B 672-81, 1982-01-12)",
    brott_sammanfattning:
      "FÄNGELSE UNDVEKS - fyra personer dömdes för grov stöld, tre av dem även för " +
      "stöld, häleri eller häleriförseelse. HD: fängelse skadar ofta mer än det " +
      "hjälper.",
    straffvarde_text:
      "Tre fick villkorlig dom och en skyddstillsyn, alla med 40 dagsböter. " +
      "Tingsrätten hade dömt till mellan 3 och 8 månaders fängelse, för två av dem " +
      "ihop med skyddstillsyn. OBS: äldre dom. Reglerna om straffmätning och påföljd " +
      "har ändrats sedan dess.",
    brottstyper: ["grov_stold", "stold", "haleri", "haleriforseelse"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1985 s. 544",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1985s544",
    domstol: "Högsta domstolen (mål B 728-85, 1985-08-27)",
    brott_sammanfattning:
      "DE TOMMA RESVÄSKORNA - två män ville stjäla ädelstenar ur en bil. Ägaren hade " +
      "lagt tomma väskor där på polisens förslag. HD: det var ändå försök till grov " +
      "stöld. De dömdes också för biltillgrepp och häleri.",
    straffvarde_text:
      "Fängelse 2 år 6 månader för den ena. För den andra sänktes straffet från 2 år " +
      "till 1 år 6 månader, eftersom han nyligen fått andra fängelsestraff. OBS: " +
      "äldre dom. Reglerna om straffmätning och påföljd har ändrats sedan dess.",
    brottstyper: ["grov_stold", "haleri"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1996 s. 782",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1996s782",
    domstol: "Högsta domstolen (mål B 2890-95, 1996-12-20)",
    brott_sammanfattning:
      "ETT KNYTNÄVSSLAG - HD prövade uppsåtet och om ett enda slag kunde vara ringa " +
      "misshandel. Svaret blev ja.",
    straffvarde_text:
      "Ringa misshandel: 80 dagsböter. OBS: äldre dom. Reglerna om straffmätning och " +
      "påföljd har ändrats sedan dess.",
    brottstyper: ["ringa_misshandel"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1984 s. 137",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1984s137",
    domstol: "Högsta domstolen (mål B 1204-83, 1984-03-08)",
    brott_sammanfattning:
      "VÅLD MOT PATIENTER - en avdelningsföreståndare misshandlade flera patienter " +
      "under mer än två år. HD: patienterna var försvarslösa, så villkorlig dom " +
      "räckte inte.",
    straffvarde_text:
      "Flera misshandelsbrott: fängelse 2 månader. Att personen drabbades i sin " +
      "anställning vägdes in. OBS: äldre dom. Reglerna om straffmätning och påföljd " +
      "har ändrats sedan dess.",
    brottstyper: ["misshandel", "ringa_misshandel"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1988 s. 156",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1988s156",
    domstol: "Högsta domstolen (mål B 29-88, 1988-03-25)",
    brott_sammanfattning:
      "VÅLD MOT HUSTRU - en man dömdes för flera misshandelsbrott och ofredande mot " +
      "sin hustru. HD: brottens art krävde fängelse, trots goda personliga " +
      "förhållanden.",
    straffvarde_text:
      "Fängelse 2 månader (tingsrätten och hovrätten: villkorlig dom och 100 " +
      "dagsböter). OBS: äldre dom. Reglerna om straffmätning och påföljd har ändrats " +
      "sedan dess.",
    brottstyper: ["misshandel"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1984 s. 441",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1984s441",
    domstol: "Högsta domstolen (mål B 1156-83, 1984-06-14)",
    brott_sammanfattning:
      "VÅLD MOT SAMBO - en man misshandlade sin sambo vid två tillfällen med några " +
      "dagars mellanrum. HD valde fängelse i stället för skyddstillsyn.",
    straffvarde_text:
      "Fängelse 3 månader (tingsrätten: 4 månader). Straffet sänktes något för tiden " +
      "under övervakning. OBS: äldre dom. Reglerna om straffmätning och påföljd har " +
      "ändrats sedan dess.",
    brottstyper: ["misshandel"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1986 s. 324",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1986s324",
    domstol: "Högsta domstolen (mål B 6-86, 1986-06-04)",
    brott_sammanfattning:
      "UTVISNING OCH STRAFF - en man dömdes för grov misshandel och misshandel. HD " +
      "tog bort utvisningen och skärpte då fängelsestraffet.",
    straffvarde_text:
      "Fängelse 1 år 6 månader (hovrätten: 1 år 3 månader och utvisning). OBS: äldre " +
      "dom. Reglerna om straffmätning och påföljd har ändrats sedan dess.",
    brottstyper: ["grov_misshandel", "misshandel"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1988 s. 55",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1988s55",
    domstol: "Högsta domstolen (mål B 979-87, 1988-02-15)",
    brott_sammanfattning:
      "TVÅ UNGA, OLIKA PÅFÖLJD - en 18-åring och en 17-åring dömdes för " +
      "misshandelsbrott, den äldre även för grov misshandel. HD skilde på dem.",
    straffvarde_text:
      "18-åringen: fängelse 3 månader. 17-åringen: skyddstillsyn och 100 dagsböter " +
      "(hovrätten: fängelse 1 månad). OBS: äldre dom. Reglerna om straffmätning och " +
      "påföljd har ändrats sedan dess.",
    brottstyper: ["misshandel", "grov_misshandel"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1992 s. 235",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1992s235",
    domstol: "Högsta domstolen (mål B 569-92, 1992-04-10)",
    brott_sammanfattning:
      "LSD OCH ECSTASY - en man innehade och försökte föra in 1 500 doser LSD och " +
      "240 doser MDMA. HD prövade hur farliga ämnena är.",
    straffvarde_text:
      "Grovt narkotikabrott och försök till varusmuggling: fängelse 3 år " +
      "(tingsrätten och hovrätten: 6 år). OBS: äldre dom. Reglerna om straffmätning " +
      "och påföljd har ändrats sedan dess.",
    brottstyper: ["grovt_narkotikabrott"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1986 s. 736",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1986s736",
    domstol: "Högsta domstolen (mål B 643-85, 1986-12-22)",
    brott_sammanfattning:
      "MÅNGA SMÅ INNEHAV - en man skaffade små mängder narkotika för eget bruk vid " +
      "många tillfällen. HD: varje innehav är ett eget brott, inte ett enda stort.",
    straffvarde_text:
      "Narkotikabrott, narkotikaförseelser (i dag ringa narkotikabrott) och våldsamt " +
      "motstånd: skyddstillsyn. De äldsta förseelserna var preskriberade. OBS: äldre " +
      "dom. Reglerna om straffmätning och påföljd har ändrats sedan dess.",
    brottstyper: ["ringa_narkotikabrott", "narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  // Sökning i den lokala domdatabasen, omgång 2 (2026-12-23).
  {
    id: "RH 2012:132",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2012:132",
    domstol: "Svea hovrätt (mål B 5786-12, 2012-08-31)",
    brott_sammanfattning:
      "TVÅ LIKA GROVA BROTT - en man medverkade till två grova narkotikasmugglingar: " +
      "97 kg cannabis och 49 kg amfetamin. Hovrätten räknade ut värdet av varje " +
      "brott och sedan det samlade.",
    straffvarde_text:
      "6 år för varje brott. Samlat: fängelse 9 år (tingsrätten 10 år).",
    brottstyper: ["grovt_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2012:70",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2012:70",
    domstol: "Hovrätten för Västra Sverige (mål B 4121-12, 2012-11-16)",
    brott_sammanfattning:
      "30 GROVA STÖLDER - en man stal från äldre och andra utsatta. Han dömdes också " +
      "för fem bedrägerier och brott mot utlänningslagen.",
    straffvarde_text:
      "Varje stöld var värd mer än 6 månader. Samlat straffvärde 4 år (tingsrätten 5 " +
      "år). Återfallet höjde till 4 år 9 månader och utvisningen sänkte med 6 " +
      "månader: fängelse 4 år 3 månader.",
    brottstyper: ["grov_stold", "bedrageri"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2024:44",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2024:44",
    domstol: "Svea hovrätt (mål B 6269-23, 2024-10-18)",
    brott_sammanfattning:
      "VÅLD I NÄRA RELATION - grov misshandel, grov fridskränkning och flera andra " +
      "brott. Den dömda hade redan fullföljt sin skyddstillsyn när hovrätten dömde.",
    straffvarde_text:
      "Grov misshandel 1 år 6 månader och grov fridskränkning 1 år. Samlat " +
      "straffvärde 2 år 3 månader. Avdrag 9 månader för det som redan verkställts, " +
      "därefter fängelse 1 år 3 månader.",
    brottstyper: ["grov_misshandel", "misshandel", "olaga_hot"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2014:68",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2014:68",
    domstol: "Svea hovrätt (mål B 10116-14, 2014-12-19)",
    brott_sammanfattning:
      "INSPÄRRAD OCH MISSHANDLAD - två män höll en man inlåst och misshandlade honom " +
      "svårt. Den ena dömdes också för rån.",
    straffvarde_text:
      "Synnerligen grov misshandel (minst 4 år) och olaga frihetsberövande (2 år), " +
      "för den ena även rån (1 år). Samlat: fängelse 5 år 6 månader för var och en, " +
      "efter hänsyn till återfall.",
    brottstyper: ["synnerligen_grov_misshandel", "ran"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2012:99",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2012:99",
    domstol: "Hovrätten för Västra Sverige (mål B 1435-12, 2012-04-03)",
    brott_sammanfattning:
      "ETT PARTI OCH FEM FÖRSÄLJNINGAR - en man innehade 92,7 g kokain för " +
      "försäljning och sålde 1 g vid fem tillfällen. Hovrätten: varje sålt gram var " +
      "värd fängelse och inte ringa brott.",
    straffvarde_text:
      "Samlat: fängelse 2 år 3 månader. Leverantören, som bara dömdes för partiet, " +
      "fick 2 år.",
    brottstyper: ["grovt_narkotikabrott", "narkotikabrott", "narkotikabrott_forsaljning"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2023:53",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2023:53",
    domstol: "Hovrätten över Skåne och Blekinge (mål B 2577-23, 2023-12-12)",
    brott_sammanfattning:
      "OMOGEN 18-ÅRING - en berusad 18-åring högg en närstående i överkroppen med en stor " +
      "kniv. Uppsåt att döda var inte bevisat. Han fick ingen ungdomsreduktion för grov " +
      "misshandel, eftersom minimistraffet är minst 1 år. Hovrätten: då finns något större " +
      "utrymme att räkna omognad som förmildrande (29 kap. 3 § BrB), om den bidrog till " +
      "brottet och avviker från jämnåriga.",
    straffvarde_text:
      "Grov misshandel: 3 år, sänkt till 2 år för omognaden och att offret konfronterade " +
      "honom. Grovt knivbrott: 6 månader. Samlat drygt 2 år. Fängelse 1 år 10 månader " +
      "efter avdrag för påbörjad skyddstillsyn och åldern vid knivbrottet.",
    brottstyper: ["grov_misshandel"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2024:23",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2024:23",
    domstol: "Hovrätten över Skåne och Blekinge (mål B 1991-24, 2024-07-12)",
    brott_sammanfattning:
      "TRE GÄRNINGAR BLEV ETT BROTT - oxikodon såldes i organiserad form. " +
      "Tingsrätten dömde huvudmännen för tre grova brott, hovrätten för ett. En dos " +
      "räknades som 20 mg och gränsen för grovt brott sattes vid 3 000 doser.",
    straffvarde_text:
      "Huvudmännen: fängelse 6 år 6 månader. En säljare hade en äldre dom på 1 år 6 " +
      "månader och brottet var nyupptäckt. Därför blev hans straff 3 år i stället " +
      "för 3 år 9 månader (34 kap. 2 § BrB).",
    brottstyper: ["grovt_narkotikabrott", "narkotikabrott_forsaljning"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2025:2",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2025:2",
    domstol: "Hovrätten för Västra Sverige (mål B 1671-25, 2025-03-05)",
    brott_sammanfattning:
      "INGEN NY RABATT - en man dömdes för grovt narkotikabrott och " +
      "penningtvättsbrott och hade en tidigare dom för stöld. Narkotikabrottet " +
      "begicks efter den domen, och rabatt hade redan getts för de nyupptäckta " +
      "brotten. Hovrätten lade därför ihop straffen rakt av.",
    straffvarde_text:
      "3 år för de nya brotten och 3 månader för den tidigare domen. Gemensamt: " +
      "fängelse 3 år 3 månader. En domare ville stanna vid 3 år.",
    brottstyper: ["grovt_narkotikabrott", "stold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 1996:2",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/1996:2",
    domstol: "Svea hovrätt (mål B 1166-95, 1995-10-03)",
    brott_sammanfattning:
      "PENGAR FRÅN POSTEN - en kassör förskingrade 256 000 kr och stal 200 000 kr. " +
      "Hon dömdes också för grovt osant intygande.",
    straffvarde_text:
      "Samlat: fängelse 1 år. Tingsrätten vägde in att hon hade förlorat jobbet, och " +
      "hovrätten ändrade inget. OBS: äldre dom. Reglerna om straffmätning och " +
      "påföljd har ändrats sedan dess.",
    brottstyper: ["stold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2007:106",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2007:106",
    domstol: "Svea hovrätt (mål B 5783-07, 2007-09-27)",
    brott_sammanfattning:
      "UNGA MED FLERA RÅN - tre personer, 16 och 17 år, dömdes för rån, grovt rån " +
      "med mera. Hovrätten sänkte straffen mycket mer för ungdom än tingsrätten.",
    straffvarde_text:
      "För vuxna: över 5 år, 7 år och 8 år. Sluten ungdomsvård: 1 år 2 månader, 1 år " +
      "4 månader och 1 år 6 månader. OBS: äldre dom. Reglerna om straffmätning och " +
      "påföljd har ändrats sedan dess.",
    brottstyper: ["ran", "grovt_ran", "grov_stold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 1997:136",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/1997:136",
    domstol: "Hovrätten över Skåne och Blekinge (mål B 198-97, 1997-04-23)",
    brott_sammanfattning:
      "TVÅ TAXIRÅN OCH MER - fyra ungdomar, 16 och 17 år, dömdes för olika delar av " +
      "en serie brott: rån, medhjälp till rån, förberedelse till rån, stöld och " +
      "biltillgrepp.",
    straffvarde_text:
      "Två av dem: skyddstillsyn och fängelse 3 månader. De andra två: skyddstillsyn " +
      "med 180 respektive 150 timmars samhällstjänst. OBS: äldre dom. Reglerna om " +
      "straffmätning och påföljd har ändrats sedan dess.",
    brottstyper: ["ran", "stold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 1997:137",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/1997:137",
    domstol: "Svea hovrätt (mål B 588-97, 1997-04-29)",
    brott_sammanfattning:
      "INBROTT OCH BRÄNDER - tre ungdomar, 15 och 16 år, gjorde en rad inbrott. Två " +
      "av dem tände eld vid två tillfällen, den tredje var med vid ett.",
    straffvarde_text:
      "Tingsrätten: fängelse 8, 8 och 4 månader. Hovrätten: skyddstillsyn med " +
      "fängelse 2, 2 och 1 månad. OBS: äldre dom. Reglerna om straffmätning och " +
      "påföljd har ändrats sedan dess.",
    brottstyper: ["stold", "grov_stold", "inbrottsstold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2002:87",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2002:87",
    domstol: "Svea hovrätt (mål B 9031-02, 2002-12-16)",
    brott_sammanfattning:
      "BUTIKSRÅN OCH INBROTT - en ung man rånade en butik på nästan 50 000 kr med " +
      "pistol eller attrapp. Han hade också gjort inbrott i en villa.",
    straffvarde_text:
      "Straffvärde minst 2 år. Hovrätten: sluten ungdomsvård 10 månader (tingsrätten " +
      "6 månader). OBS: äldre dom. Reglerna om straffmätning och påföljd har ändrats " +
      "sedan dess.",
    brottstyper: ["ran", "grov_stold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2020:5",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2020:5",
    domstol: "Svea hovrätt (mål B 11878-19, 2019-12-17)",
    brott_sammanfattning:
      "SMUGGLING ELLER NARKOTIKABROTT - en man förde in narkotika och åkte vidare " +
      "med tåg från Malmö till Stockholm. Hovrätten: resan var en direkt " +
      "fortsättning på smugglingen. Han dömdes därför inte också för narkotikabrott.",
    straffvarde_text:
      "Bara grov narkotikasmuggling: fängelse 5 år.",
    brottstyper: ["grovt_narkotikabrott"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 1995:134",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/1995:134",
    domstol: "Hovrätten för Västra Sverige (mål B 1300-95, 1995-12-20)",
    brott_sammanfattning:
      "FLERA SMÅ INNEHAV - en kvinna köpte små mängder heroin för eget bruk vid fem " +
      "tillfällen. Hovrätten: varje gärning var ett ringa brott, men upprepningen " +
      "gjorde att fängelse kunde ingå i bedömningen.",
    straffvarde_text:
      "Skyddstillsyn med vård, som i tingsrätten. OBS: äldre dom. Reglerna om " +
      "straffmätning och påföljd har ändrats sedan dess.",
    brottstyper: ["ringa_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2016:29",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2016:29",
    domstol: "Svea hovrätt (mål B 10341-15, 2016-01-29)",
    brott_sammanfattning:
      "KORT RELATION - en man misshandlade en kvinna vid fyra tillfällen under drygt " +
      "två månader. Hovrätten: de var inte närstående i lagens mening. Han dömdes " +
      "därför för varje misshandel för sig, inte för fridskränkning.",
    straffvarde_text:
      "Tre misshandlar, en ringa misshandel, stöld och grov skadegörelse: " +
      "skyddstillsyn med behandling. Fängelse hade annars blivit 8 månader.",
    brottstyper: ["misshandel", "ringa_misshandel", "stold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2014:66",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2014:66",
    domstol: "Hovrätten för Övre Norrland (mål B 379-14, 2014-06-25)",
    brott_sammanfattning:
      "GRÄNSEN FÖR SYNNERLIGEN GROV - en man högg en kvinna i låret när hon hade " +
      "deras spädbarn intill sig. En nerv gick av. Hovrätten: skadan och " +
      "hänsynslösheten räckte inte för synnerligen grov misshandel.",
    straffvarde_text:
      "Grov misshandel. Straffets längd framgår inte av referatet.",
    brottstyper: ["grov_misshandel", "synnerligen_grov_misshandel"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2025:17",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2025:17",
    domstol: "Svea hovrätt (mål B 4492-25, 2025-09-16)",
    brott_sammanfattning:
      "KOKAIN SOM INTE GICK ATT VÄGA - en person innehade en mängd kokain som var " +
      "för liten att mäta. Hovrätten utgick från minsta möjliga mängd.",
    straffvarde_text:
      "30 dagsböter, det lägsta antalet.",
    brottstyper: ["ringa_narkotikabrott"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 1995:149",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/1995:149",
    domstol: "Hovrätten över Skåne och Blekinge (mål B 921-95, 1995-09-28)",
    brott_sammanfattning:
      "TVÅ SNATTERIER - en kvinna tog kläder för 298 kr och 797 kr i två butiker. " +
      "Åklagaren angav 40 och 120 dagsböter som praxis för brotten var för sig. " +
      "Hovrätten: 150 dagsböter var för högt för brotten tillsammans.",
    straffvarde_text:
      "Samlat: 120 dagsböter (tingsrätten 150). OBS: äldre dom. Reglerna om " +
      "straffmätning och påföljd har ändrats sedan dess.",
    brottstyper: ["ringa_stold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2012:88",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2012:88",
    domstol: "Göta hovrätt (mål B 3216-11, 2012-01-24)",
    brott_sammanfattning:
      "CANNABIS I VINSTSYFTE - en man skaffade 3 kg cannabis åt en uppdragsgivare. " +
      "Han dömdes även för annan brottslighet, som inte beskrivs i referatet.",
    straffvarde_text:
      "Grovt narkotikabrott 2 år. Samlat med övriga brott: 2 år 3 månader.",
    brottstyper: ["grovt_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2012:112",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2012:112",
    domstol: "Göta hovrätt (mål B 1284-12, 2012-05-10)",
    brott_sammanfattning:
      "ODLING - en man odlade 66 cannabisplantor. Hovrätten: inte grovt brott, men " +
      "högt straffvärde. Han dömdes även för annan brottslighet, som inte beskrivs i " +
      "referatet.",
    straffvarde_text:
      "Narkotikabrott 1 år 6 månader. Samlat med övriga brott: 2 år.",
    brottstyper: ["narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2012:114",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2012:114",
    domstol: "Svea hovrätt (mål B 2619-12, 2012-05-16)",
    brott_sammanfattning:
      "NARKOTIKA OCH VAPEN - en person hanterade bland annat omkring 500 g " +
      "metamfetamin och hade ingen framträdande roll. Personen dömdes för fyra brott.",
    straffvarde_text:
      "Grovt narkotikabrott (minst 2 år), två narkotikabrott och vapenbrott. Samlat: " +
      "fängelse 2 år 2 månader.",
    brottstyper: ["grovt_narkotikabrott", "narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2012:89",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2012:89",
    domstol: "Hovrätten över Skåne och Blekinge (mål B 2271-12, 2012-01-30)",
    brott_sammanfattning:
      "UTSPÄTT KOKAIN - en person hanterade 200 g kokain med bara 7 procents renhet " +
      "och 1 400 ecstasytabletter. Den låga renheten halverade i princip värdet, så " +
      "inget av brotten blev grovt.",
    straffvarde_text:
      "Två narkotikabrott, samlat: fängelse 2 år 3 månader. En annan person med ett " +
      "brott: 1 år.",
    brottstyper: ["narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2012:143",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2012:143",
    domstol: "Hovrätten för Västra Sverige (mål B 4402-12, 2012-11-30)",
    brott_sammanfattning:
      "NARKOTIKA OCH GROVT VAPENBROTT - en man innehade omkring 1 kg kokain, annan " +
      "narkotika och vapen.",
    straffvarde_text:
      "Grovt narkotikabrott och grovt vapenbrott. Samlat: fängelse 6 år. " +
      "Transportören, som bara dömdes för narkotikan, fick 5 år.",
    brottstyper: ["grovt_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2012:97",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2012:97",
    domstol: "Svea hovrätt (mål B 892-12, 2012-03-15)",
    brott_sammanfattning:
      "LEDANDE ROLL - en man dömdes för grova narkotikabrott och försök till grov " +
      "smuggling av kokain. Två andra var med i en del av verksamheten.",
    straffvarde_text:
      "Mannen med flera brott: fängelse 8 år. De andra två: 4 år respektive 2 år.",
    brottstyper: ["grovt_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2001:75",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2001:75",
    domstol: "Hovrätten för Västra Sverige (mål B 2248-01, 2001-05-28)",
    brott_sammanfattning:
      "KONTRAKTSVÅRD - en man med pågående skyddstillsyn dömdes för försök till " +
      "stöld och häleri. Hovrätten: straffet som anges vid kontraktsvård ska bara " +
      "gälla de nya brotten, inte dem i den tidigare domen.",
    straffvarde_text:
      "Skyddstillsynen fick omfatta även de nya brotten. Alternativt fängelse: 4 " +
      "månader (tingsrätten: fängelse 8 månader för alla brotten). OBS: äldre dom. " +
      "Reglerna om straffmätning och påföljd har ändrats sedan dess.",
    brottstyper: ["stold", "haleri"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2012:107",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2012:107",
    domstol: "Hovrätten för Övre Norrland (mål B 254-12, 2012-04-18)",
    brott_sammanfattning:
      "SEX ÖVERLÅTELSER BLEV ETT BROTT - en man överlät amfetamin och cannabis sex " +
      "gånger på en månad. Mängden räckte inte ensam för grovt brott, men " +
      "verksamheten var yrkesmässig.",
    straffvarde_text:
      "Ett grovt narkotikabrott: straffvärde 2 år 2 månader. Återfallet höjde till " +
      "fängelse 2 år 8 månader.",
    brottstyper: ["grovt_narkotikabrott", "narkotikabrott_forsaljning"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2018:7",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2018:7",
    domstol: "Svea hovrätt (mål B 5542-17, 2017-10-31)",
    brott_sammanfattning:
      "INNEHAV OCH EGET BRUK - en man innehade narkotika och hade använt av samma " +
      "sort. Hovrätten: den som döms för innehavet döms inte också för bruket.",
    straffvarde_text:
      "Ett ringa narkotikabrott i stället för två, plus ett snatteri. Samlat: 120 " +
      "dagsböter (tingsrätten 140).",
    brottstyper: ["ringa_narkotikabrott", "ringa_stold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2015:56",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2015:56",
    domstol: "Svea hovrätt (mål B 4656-14, 2015-04-30)",
    brott_sammanfattning:
      "ALLT INGICK I ETT BROTT - en man hölls fången i flera timmar på grund av en " +
      "skuld. Misshandel, hot och försök till utpressning ingick i ett människorov, " +
      "mindre grovt brott.",
    straffvarde_text:
      "Fängelse 2 år, även för ringa narkotikabrott. En domare ville fria från " +
      "människorovet.",
    brottstyper: ["utpressning", "misshandel", "olaga_hot"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2007:100",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2007:100",
    domstol: "Göta hovrätt (mål B 697-07, 2007-05-21)",
    brott_sammanfattning:
      "GROVT RÅN SOM 16-ÅRING - en ung person begick flera brott runt sin 16-årsdag " +
      "och det följande året. Hovrätten: ett fängelsestraff hade satts ned till " +
      "ungefär en fjärdedel av en vuxens.",
    straffvarde_text:
      "För en vuxen: minst 5 år. Hovrätten: sluten ungdomsvård 1 år 2 månader " +
      "(tingsrätten 2 år 6 månader). OBS: äldre dom. Reglerna om straffmätning och " +
      "påföljd har ändrats sedan dess.",
    brottstyper: ["grovt_ran"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2002:92",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2002:92",
    domstol: "Svea hovrätt (mål B 4879-02, 2002-06-12)",
    brott_sammanfattning:
      "TAXIRÅN MED KNIV OCH LUFTPISTOL - en ung person rånade en taxichaufför och " +
      "tvingade honom att köra vidare. Dessförinnan hade personen tagit en bil.",
    straffvarde_text:
      "Grovt rån, grovt olaga tvång och biltillgrepp, för en vuxen över 5 år. " +
      "Hovrätten: sluten ungdomsvård 1 år 2 månader (tingsrätten 1 år 6 månader). " +
      "OBS: äldre dom. Reglerna om straffmätning och påföljd har ändrats sedan dess.",
    brottstyper: ["grovt_ran"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2002:101",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2002:101",
    domstol: "Göta hovrätt (mål B 1123-01, 2002-01-07)",
    brott_sammanfattning:
      "INBROTT OCH MISSHANDEL - en ung man stal för minst 110 000 kr i en bostad. " +
      "Tre månader senare misshandlade han en person tillsammans med en kamrat.",
    straffvarde_text:
      "Grov stöld och grov misshandel, för en vuxen 2 år. Hovrätten: sluten " +
      "ungdomsvård 8 månader (tingsrätten 10 månader). OBS: äldre dom. Reglerna om " +
      "straffmätning och påföljd har ändrats sedan dess.",
    brottstyper: ["grov_stold", "grov_misshandel"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2007:109",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2007:109",
    domstol: "Hovrätten för Västra Sverige (mål B 3154-07, 2007-12-21)",
    brott_sammanfattning:
      "FÖRE OCH EFTER 18 - en ung person begick grov misshandel som 17-åring och " +
      "misshandel efter 18-årsdagen. Tingsrätten dömde för mord, hovrätten för grov " +
      "misshandel.",
    straffvarde_text:
      "För en vuxen: samlat 2 år. Hovrätten: sluten ungdomsvård 8 månader " +
      "(tingsrätten 3 år). OBS: äldre dom. Reglerna om straffmätning och påföljd har " +
      "ändrats sedan dess.",
    brottstyper: ["grov_misshandel", "misshandel"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2002:105",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2002:105",
    domstol: "Hovrätten för Nedre Norrland (mål B 221-01, B 536-02 och B 617-02, 2002-07-11)",
    brott_sammanfattning:
      "TVÅ DOMAR SLOGS IHOP - en 15-åring hade fått en dom för narkotika och doping " +
      "och en annan för grov misshandel. Hovrätten prövade dem samtidigt och " +
      "bestämde ett gemensamt straff.",
    straffvarde_text:
      "Tingsrätten: sluten ungdomsvård 6 månader, och i den andra domen villkorlig " +
      "dom med 80 dagsböter. Hovrätten: sluten ungdomsvård 4 månader för allt. OBS: " +
      "äldre dom. Reglerna om straffmätning och påföljd har ändrats sedan dess.",
    brottstyper: ["grovt_narkotikabrott", "grov_misshandel"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  // Sökning i den lokala domdatabasen, omgång 3 (2026-12-23).
  {
    id: "RH 2025:31",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2025:31",
    domstol: "Göta hovrätt (mål B 485-25, 2025-03-25)",
    brott_sammanfattning:
      "ETT TUNGT BROTT DOMINERAR - en man försökte värva en 16-åring till att utföra " +
      "ett mord (stämpling till mord). Han dömdes också för narkotikabrott, " +
      "penningtvättsbrott och olaga hot.",
    straffvarde_text:
      "Tingsrätten: stämpling 4 år, narkotikabrott 6 månader och penningtvätt 2 " +
      "månader, samlat 4 år 4 månader. Hovrätten höjde stämplingen till 6 år. Då " +
      "påverkade de andra brotten knappt straffet: fängelse 6 år.",
    brottstyper: ["narkotikabrott", "olaga_hot"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2012:103",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2012:103",
    domstol: "Svea hovrätt (mål B 2182-12, 2012-04-11)",
    brott_sammanfattning:
      "FLERA SORTERS NARKOTIKA - en man sålde MDMA och cannabis via internet i " +
      "företagsliknande former. Han hade också LSD och amfetamin för eget bruk. Allt " +
      "bedömdes som ett grovt narkotikabrott.",
    straffvarde_text:
      "Minst 200 g MDMA och drygt 1 360 g cannabis: fängelse 2 år 6 månader. LSD och " +
      "amfetamin påverkade inte straffvärdet märkbart.",
    brottstyper: ["grovt_narkotikabrott", "narkotikabrott_forsaljning"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2012:92",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2012:92",
    domstol: "Hovrätten över Skåne och Blekinge (mål B 2944-12, 2012-02-07)",
    brott_sammanfattning:
      "TAKET FÖR STRAFFET - en grupp planerade att föra in kokain från USA till " +
      "Sverige. Tre huvudmän dömdes för grova narkotikabrott och för grov " +
      "narkotikasmuggling eller försök till det.",
    straffvarde_text:
      "Två huvudmän låg bakom omkring 22 kg och en tredje omkring 4 kg: fängelse 14 " +
      "år var, det högsta straffet då. Två andra som dömdes för ett av partierna: 6 " +
      "respektive 4 år.",
    brottstyper: ["grovt_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2008:7",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2008:7",
    domstol: "Hovrätten över Skåne och Blekinge (mål B 2953-07, 2008-01-30)",
    brott_sammanfattning:
      "SEPARATA BROTT - en man slog en kvinna på två olika dagar, den ena gången med " +
      "ett bälte, och hotade henne i tre meddelanden. Hovrätten: det räckte inte för " +
      "grov kvinnofridskränkning, så han dömdes för misshandel och olaga hot.",
    straffvarde_text:
      "Samlat: fängelse 3 månader (tingsrätten 6 månader för grov " +
      "kvinnofridskränkning). OBS: äldre dom. Reglerna om straffmätning och påföljd " +
      "har ändrats sedan dess.",
    brottstyper: ["misshandel", "olaga_hot"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 1995:281",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/1995:281",
    domstol: "Hovrätten för Västra Sverige (mål B 1222-95, 1995-11-22)",
    brott_sammanfattning:
      "SERIE AV INBROTT OCH ANNAT - en man gjorde sex villainbrott på några veckor " +
      "och tog befattning med stöldgods. Han dömdes också för narkotikabrott, " +
      "dopningsbrott, olovlig körning och urkundsförfalskning.",
    straffvarde_text:
      "Samlat: fängelse 3 år. Referatet anger inte vad varje brott var värt. OBS: " +
      "äldre dom. Reglerna om straffmätning och påföljd har ändrats sedan dess.",
    brottstyper: ["grov_stold", "haleri", "narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 1993:180",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/1993:180",
    domstol: "Svea hovrätt (mål B 539-93, 1993-03-22)",
    brott_sammanfattning:
      "VILLAINBROTT OCH UPPHITTADE HJUL - en man stal silver och smycken för omkring " +
      "50 000 kr. Han behöll också bilhjul för 4 000 kr som han hade hittat.",
    straffvarde_text:
      "Grov stöld och olovligt förfogande, samlat: fängelse 9 månader. Han hade " +
      "återfallit och återstående villkorlig frigivning förverkades. Referatet " +
      "förklarar inte rabatten. OBS: äldre dom. Reglerna om straffmätning och " +
      "påföljd har ändrats sedan dess.",
    brottstyper: ["grov_stold", "olovligt_forfogande"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 1993:166",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/1993:166",
    domstol: "Göta hovrätt (mål B 1252-92, 1993-01-28)",
    brott_sammanfattning:
      "BIL OCH INBROTT - en man tog en bil tillsammans med en annan person. De stal " +
      "sedan gods för 112 700 kr från en golfklubb.",
    straffvarde_text:
      "Stöld och tillgrepp av fortskaffningsmedel, samlat: fängelse 8 månader. Han " +
      "hade återfallit och återstående villkorlig frigivning förverkades. Referatet " +
      "förklarar inte rabatten. OBS: äldre dom. Reglerna om straffmätning och " +
      "påföljd har ändrats sedan dess.",
    brottstyper: ["stold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 1993:177",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/1993:177",
    domstol: "Göta hovrätt (mål B 162-93, 1993-03-08)",
    brott_sammanfattning:
      "TAXI, TÅG OCH PLÅNBOK - en man åkte taxi för 1 108 kr och tåg för 73 kr utan " +
      "att betala. Han stal också en plånbok med omkring 1 000 kr.",
    straffvarde_text:
      "Bedrägeri, bedrägligt beteende (i dag ringa bedrägeri) och stöld, samlat: " +
      "fängelse 4 månader. Han hade återfallit och återstående villkorlig frigivning " +
      "förverkades. Referatet förklarar inte rabatten. OBS: äldre dom. Reglerna om " +
      "straffmätning och påföljd har ändrats sedan dess.",
    brottstyper: ["bedrageri", "ringa_bedrageri", "stold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2016:7",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2016:7",
    domstol: "Svea hovrätt (mål B 8498-15, 2015-11-20)",
    brott_sammanfattning:
      "TIDIGARE DOM FRÅN POLEN - en man dömdes för ett rån i en bostad. Efter rånet " +
      "hade han fått 3 års fängelse i Polen för andra brott. Hovrätten räknade in " +
      "den domen som om den vore svensk.",
    straffvarde_text:
      "Rånet var värt 3 år 3 månader. Straffet blev fängelse 2 år 2 månader " +
      "(tingsrätten 3 år). OBS: reglerna i 34 kap. BrB ändrades 2016.",
    brottstyper: ["ran"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2012:54",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2012:54",
    domstol: "Svea hovrätt (mål B 3331-12, 2012-06-12)",
    brott_sammanfattning:
      "TIDIGARE DOM FRÅN DANMARK - en man rånade en bank på 175 000 kr. Efter rånet " +
      "hade han fått 2 år 3 månader i Danmark för ett annat rån. Hovrätten räknade " +
      "in den domen som om den vore svensk.",
    straffvarde_text:
      "Tingsrätten: 3 år 6 månader. Hovrätten: fängelse 2 år 6 månader. En nämndeman " +
      "ville döma till 3 år. OBS: reglerna i 34 kap. BrB ändrades 2016.",
    brottstyper: ["ran"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2026:27",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2026:27",
    domstol: "Hovrätten för Västra Sverige (mål B 5733-25, 2026-09-16)",
    brott_sammanfattning:
      "TVÅ PÅFÖLJDER I STÄLLET FÖR EN - en man dömdes för mordbrand under en " +
      "allvarlig psykisk störning och för misshandel och barnfridsbrott ett år " +
      "tidigare. Hovrätten delade upp påföljden. Då görs ingen gemensam " +
      "straffmätning.",
    straffvarde_text:
      "Mordbranden: skyddstillsyn. Misshandeln och barnfridsbrottet mättes för sig: " +
      "fängelse 1 år (tingsrätten 3 månader).",
    brottstyper: ["misshandel"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2026:9",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2026:9",
    domstol: "Göta hovrätt (mål B 4241-25, 2026-03-05)",
    brott_sammanfattning:
      "NYTT STRAFF FÖR TVÅ DOMAR - en ung man hade skyddstillsyn för " +
      "penningtvättsbrott. En senare dom för försök till utpressning lades under " +
      "samma skyddstillsyn. När den upphävdes bestämdes ett gemensamt fängelsestraff.",
    straffvarde_text:
      "Penningtvätten var värd 3 månader före avdrag för ungdom, och " +
      "utpressningsförsöket 2 månader. Efter mängdrabatt (34 kap. 2 § BrB) och " +
      "avdrag för skyddstillsynen: fängelse 1 månad 14 dagar (tingsrätten 3 månader).",
    brottstyper: ["utpressning"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2009:21",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2009:21",
    domstol: "Svea hovrätt (mål B 8107-08, 2009-03-09)",
    brott_sammanfattning:
      "FÄNGELSE FÖR EN DEL, SKYDDSTILLSYN FÖR RESTEN - en man dömdes för bland annat " +
      "grov stöld, rattfylleri och fem fall av grov olovlig körning. Han hade " +
      "återfallit i trafikbrott, och därför delade hovrätten upp påföljden.",
    straffvarde_text:
      "Trafikbrotten: fängelse 2 månader. Övriga brott: skyddstillsyn. OBS: äldre " +
      "dom. Reglerna om straffmätning och påföljd har ändrats sedan dess.",
    brottstyper: ["grov_stold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2010 s. 3",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2010s3",
    domstol: "Högsta domstolen (mål B 4878-08, 2010-01-04)",
    brott_sammanfattning:
      "SKYDDSTILLSYN FICK OMFATTA FLER BROTT - en kvinna dömdes för snatteri, " +
      "knivbrott och narkotikabrott. Hon hade en skyddstillsyn från en annan dom och " +
      "fick vård för sitt missbruk. HD lät den omfatta även de här brotten.",
    straffvarde_text:
      "Inget nytt straff, trots återfall (tingsrätten och hovrätten: fängelse 2 " +
      "månader). OBS: reglerna i 34 kap. BrB ändrades 2016.",
    brottstyper: ["ringa_stold", "narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2025 s. 211",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2025s211",
    domstol: "Högsta domstolen (mål B 4573-24, 2025-03-19)",
    brott_sammanfattning:
      "UNG MED MÅNGA OLIKA BROTT - en 18-åring dömdes för grovt rattfylleri, stöld, " +
      "häleri, penningtvätt och flera andra brott. HD såg att han hade slutat med " +
      "droger och bytt umgänge.",
    straffvarde_text:
      "Samlat, med hänsyn till åldern: 5 månader. HD: skyddstillsyn med 60 timmars " +
      "samhällstjänst (tingsrätten: fängelse 5 månader, hovrätten: skyddstillsyn och " +
      "fängelse 21 dagar).",
    brottstyper: ["stold", "haleri", "haleriforseelse", "ringa_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2024:37",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2024:37",
    domstol: "Hovrätten för Västra Sverige (mål B 5506-24, 2024-10-10)",
    brott_sammanfattning:
      "19-ÅRING MED KOKAIN - en 19-åring dömdes för narkotikabrott och förgripelse " +
      "mot tjänsteman. Hovrätten: skyddstillsyn med fängelse kan användas mer " +
      "generöst för den som är 18 till 21 år.",
    straffvarde_text:
      "Samlat straffvärde 1 år. Hovrätten: skyddstillsyn och fängelse 3 månader " +
      "(tingsrätten: fängelse 1 år). Det mindre brottet påverkade knappt " +
      "straffvärdet.",
    brottstyper: ["narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2025 s. 793",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2025s793",
    domstol: "Högsta domstolen (mål B 294-25, 2025-07-11)",
    brott_sammanfattning:
      "UTREDNINGEN STOD STILL - en 16-åring erkände narkotikabrott direkt, men " +
      "ärendet låg stilla hos polisen i ungefär ett år. HD: ett års dröjsmål ger " +
      "ungefär samma lindring för barn som för vuxna, motsvarande en månads fängelse.",
    straffvarde_text:
      "Ungdomstjänst 50 timmar i stället för 80.",
    brottstyper: ["narkotikabrott"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2015 s. 769",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2015s769",
    domstol: "Högsta domstolen (mål B 410-15, 2015-11-11)",
    brott_sammanfattning:
      "ISOLERAD I HÄKTE - sex män i en narkotikahärva satt häktade med restriktioner " +
      "i omkring ett år. HD: så lång isolering ska sänka straffet, men häktningstid " +
      "utan restriktioner gör det normalt inte.",
    straffvarde_text:
      "Avdrag på 2 månader för var och en. Straffen blev mellan 1 år 4 månader och 7 " +
      "år.",
    brottstyper: ["grovt_narkotikabrott", "narkotikabrott"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2004:48",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2004:48",
    domstol: "Svea hovrätt (mål B 6021-04, 2004-09-08)",
    brott_sammanfattning:
      "HOT OCH TELEFONSAMTAL - en man hotade sin tidigare fru vid fyra tillfällen " +
      "och ringde henne ett mycket stort antal gånger. Hovrätten: varje gärning var " +
      "ett eget brott, inte tillsammans grov kvinnofridskränkning.",
    straffvarde_text:
      "Olaga hot och ofredande, samlat: fängelse 4 månader (tingsrätten 7 månader " +
      "för grov kvinnofridskränkning). En domare ville döma för grov " +
      "kvinnofridskränkning. OBS: äldre dom. Reglerna om straffmätning och påföljd " +
      "har ändrats sedan dess.",
    brottstyper: ["olaga_hot"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2000 s. 314",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2000s314",
    domstol: "Högsta domstolen (mål B 3231-99, 2000-06-22)",
    brott_sammanfattning:
      "\"SOCIALKONTORSFALLET\" - en 20-åring höll en chef instängd i två timmar med en " +
      "startpistol och hotade flera anställda. HD: hade ungdomen gett under ett års " +
      "fängelse finns ingen presumtion för fängelse, trots att straffvärdet är ett " +
      "år.",
    straffvarde_text:
      "Straffvärde 1 år, tänkt fängelse 8 månader. Skyddstillsyn med samhällstjänst. " +
      "Två domare var skiljaktiga. OBS: äldre dom. Reglerna om straffmätning och " +
      "påföljd har ändrats sedan dess.",
    brottstyper: ["grovt_olaga_hot", "olaga_hot"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1994 s. 153",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1994s153",
    domstol: "Högsta domstolen (mål B 5053-93, 1994-03-25)",
    brott_sammanfattning:
      "GATURÅN - tre unga män, 18-19 år, sparkade och slog en man och tog hans " +
      "klocka. HD: sådana rån bör normalt ge minst skyddstillsyn med ett kort " +
      "fängelse. Samhällstjänst räcker inte ensam.",
    straffvarde_text:
      "Skyddstillsyn med samhällstjänst fick ändå stå kvar, eftersom de redan hade " +
      "hunnit göra en del av den. OBS: äldre dom. Reglerna om straffmätning och " +
      "påföljd har ändrats sedan dess.",
    brottstyper: ["ran"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2000 s. 17",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2000s17",
    domstol: "Högsta domstolen (mål B 1330-99 m.fl., 2000-01-05)",
    brott_sammanfattning:
      "MISSHANDEL AV FLICKVÄN - måttliga skador. HD: misshandel leder ofta till " +
      "fängelse, och utrymmet för samhällstjänst är mindre vid våld mot närstående, " +
      "men det finns. Målet gällde också grovt rattfylleri.",
    straffvarde_text:
      "Villkorlig dom med 50 timmars samhällstjänst i stället för 1 månads fängelse. " +
      "OBS: äldre dom. Reglerna om straffmätning och påföljd har ändrats sedan dess.",
    brottstyper: ["misshandel"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1999 s. 269",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1999s269",
    domstol: "Högsta domstolen (mål B 5297-98, 1999-05-18)",
    brott_sammanfattning:
      "ÖLGLASET - en 19-åring kastade ett ölglas i ansiktet på en annan gäst, som " +
      "fick ett fyra centimeter långt sår. HD: utgångspunkten är fängelse, men åldern " +
      "och omständigheterna gav utrymme för samhällstjänst.",
    straffvarde_text:
      "Villkorlig dom med 60 timmars samhällstjänst i stället för 2 månaders " +
      "fängelse. OBS: äldre dom. Reglerna om straffmätning och påföljd har ändrats " +
      "sedan dess.",
    brottstyper: ["misshandel"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1990 s. 84",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1990s84",
    domstol: "Högsta domstolen (mål B 673-89, B 431-89, 1990-03-07)",
    brott_sammanfattning:
      "TVÅ MISSHANDELSFALL - HD: misshandel av normalgraden leder oftast till " +
      "fängelse, men omständigheterna vid brottet och personens situation kan ge " +
      "villkorlig dom. I det ena fallet gällde det flera knytnävsslag.",
    straffvarde_text:
      "Villkorlig dom i båda, med 100 respektive 120 dagsböter. Två domare ville döma " +
      "till 1 månads fängelse i det andra fallet. OBS: äldre dom. Reglerna om " +
      "straffmätning och påföljd har ändrats sedan dess.",
    brottstyper: ["misshandel"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1988 s. 413",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1988s413",
    domstol: "Högsta domstolen (mål B 667-88, 1988-08-17)",
    brott_sammanfattning:
      "VÅRD I STÄLLET FÖR FÄNGELSE - en kvinna med långvarigt missbruk dömdes för " +
      "grovt narkotikabrott (375 gram amfetamin), tre stölder, häleri och andra " +
      "brott. HD: kontraktsvård kan ersätta även ett tvåårigt fängelse om vårdplanen " +
      "är krävande nog.",
    straffvarde_text:
      "Skyddstillsyn med kontraktsvård. Alternativet var fängelse 2 år. OBS: äldre " +
      "dom. Reglerna om straffmätning och påföljd har ändrats sedan dess.",
    brottstyper: ["grovt_narkotikabrott", "stold", "haleri"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2014 s. 245",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2014s245",
    domstol: "Högsta domstolen (mål B 4080-13, 2014-04-07)",
    brott_sammanfattning:
      "STRAFFET VAR REDAN AVTJÄNAT - en man dömd för häleri, narkotikabrott och " +
      "vapenbrott hade av misstag avtjänat ett fängelsestraff innan domen var " +
      "slutlig. HD: ingen ny påföljd ska läggas på när resultatet annars blir " +
      "uppenbart oskäligt.",
    straffvarde_text:
      "Påföljdseftergift.",
    brottstyper: ["haleri", "ringa_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2001 s. 500",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2001s500",
    domstol: "Högsta domstolen (mål B 1299-01, 2001-06-28)",
    brott_sammanfattning:
      "UTVISNING OCH STRAFF - en utländsk man tog in 1,46 kg amfetamin. HD: utvisning " +
      "och spärr i hela Schengen sänker inte straffet för den som saknar anknytning " +
      "hit och till de andra länderna.",
    straffvarde_text:
      "Fängelse 5 år och återreseförbud i 10 år. OBS: äldre dom. Praxis för " +
      "narkotikabrott har ändrats sedan dess.",
    brottstyper: ["grovt_narkotikabrott"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1990 s. 210",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1990s210",
    domstol: "Högsta domstolen (mål B 717-89, 1990-04-11)",
    brott_sammanfattning:
      "KNIV MOT FÖRFÖLJARE - en man jagades och slogs av en grupp och skar en av dem " +
      "med en kniv. HD: åklagaren måste motbevisa ett påstått nödvärn så att det " +
      "framstår som obefogat. Våldet var för stort, men mannen kunde svårligen " +
      "besinna sig.",
    straffvarde_text:
      "Frikänd från grov misshandel (nödvärnsexcess).",
    brottstyper: ["grov_misshandel", "misshandel"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1994 s. 48",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1994s48",
    domstol: "Högsta domstolen (mål B 1641-93, 1994-02-16)",
    brott_sammanfattning:
      "BILÄGAREN OCH TJUVEN - en man tacklade en biltjuv med en dykarkniv i handen " +
      "och skadade honom, och höll sedan kniven mot hans hals. HD: den som tar " +
      "tillbaka stulet gods på bar gärning har nödvärnsrätt, men kniven var för " +
      "mycket.",
    straffvarde_text:
      "Frikänd för skadan (nödvärnsexcess). Dömd för olaga hot: 30 dagsböter. Två " +
      "domare var skiljaktiga.",
    brottstyper: ["olaga_hot", "misshandel"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2005 s. 732",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2005s732",
    domstol: "Högsta domstolen (mål B 1598-04, 2005-11-11)",
    brott_sammanfattning:
      "KNUFFEN - en person knuffade undan en annan, som föll och skadades. HD: " +
      "likgiltighetsuppsåt kräver att man är medveten om risken. Det räcker inte att " +
      "man borde ha förstått den.",
    straffvarde_text:
      "Frikänd från misshandel. Ofredande och vållande till kroppsskada: 60 " +
      "dagsböter.",
    brottstyper: ["misshandel"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2003 s. 229",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2003s229",
    domstol: "Högsta domstolen (mål B 4597-01, 2003-06-06)",
    brott_sammanfattning:
      "SPARKAR MOT LIGGANDE - två män slog och sparkade en man utan anledning, även " +
      "när han låg ner. HD: misshandeln var grov trots begränsade skador, eftersom de " +
      "var två mot en som inte kunde värja sig.",
    straffvarde_text:
      "Fängelse 1 år respektive 1 år 7 månader (även andra brott). Tre domare mot " +
      "två. OBS: äldre dom. Straffskalan för grov misshandel har skärpts sedan dess.",
    brottstyper: ["grov_misshandel", "misshandel"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2000 s. 612",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2000s612",
    domstol: "Högsta domstolen (mål B 2976-00, 2000-11-28)",
    brott_sammanfattning:
      "VÅLD MOT LITET BARN - ett kraftigt slag gav en fyraåring en livshotande " +
      "bukskada. HD: offrets utsatthet och det missbrukade förtroendet är " +
      "försvårande, men den övre delen av skalan är till för undantagsfall.",
    straffvarde_text:
      "Grov misshandel: fängelse 3 år. OBS: äldre dom. Straffskalan för grov " +
      "misshandel har skärpts sedan dess.",
    brottstyper: ["grov_misshandel", "synnerligen_grov_misshandel"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2001 s. 627",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2001s627",
    domstol: "Högsta domstolen (mål B 3016-00, 2001-10-18)",
    brott_sammanfattning:
      "BOMBHOTEN - tre ungdomar låg bakom falska larm och ett hot om bomber. HD: " +
      "olaga hot är grovt bara om det skiljer sig klart från vanliga fall, till " +
      "exempel genom upprepade allvarliga hot eller ett särskilt skyddslöst offer.",
    straffvarde_text:
      "Brotten bedömdes som normalgrad, inte grova. Påföljderna ändrades inte. Två " +
      "domare var skiljaktiga. OBS: äldre dom. Reglerna om grovt olaga hot har " +
      "ändrats sedan dess.",
    brottstyper: ["olaga_hot", "grovt_olaga_hot"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2013 s. 397",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2013s397",
    domstol: "Högsta domstolen (mål B 5689-12, 2013-05-28)",
    brott_sammanfattning:
      "\"VADET\" I SKOLAN - elever tejpade fast och duschade en klasskamrat som sa att " +
      "han gick med på det. HD: ett ja som lämnas under press är inget giltigt " +
      "samtycke. Hela händelsen blev ett enda brott, ofredande, och den lindriga " +
      "smärtan vägdes in.",
    straffvarde_text:
      "Straffvärde 3 månader. Ungdomstjänst 30-40 timmar eller ungdomsvård. En elev " +
      "som inte visste om pressen frikändes.",
    brottstyper: ["misshandel", "ringa_misshandel"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2021 s. 687",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2021s687",
    domstol: "Högsta domstolen (mål B 5960-20, 2021-09-10)",
    brott_sammanfattning:
      "OBOTLIGT SJUK - en man med livshotande cancer dömdes för 4,4 kg cannabis. HD: " +
      "dålig hälsa sänker straffet om fängelset skulle drabba honom oskäligt hårt. " +
      "Vid korta straff bör avdraget normalt vara någon månad, vid långa kan det bli " +
      "större.",
    straffvarde_text:
      "Straffvärde 1 år 8 månader. Fängelse 1 år.",
    brottstyper: ["narkotikabrott", "grovt_narkotikabrott"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2004 s. 354",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2004s354",
    domstol: "Högsta domstolen (mål B 1699-03, 2004-06-08)",
    brott_sammanfattning:
      "FÖRVARADE ÅT EN KAMRAT - en man förvarade tillfälligt 788 ecstasytabletter. " +
      "HD: mängden får inte ensam avgöra om narkotikabrottet är grovt. Rollen, " +
      "vinstsyftet och organisationen ska också vägas in. Brottet var ändå grovt.",
    straffvarde_text:
      "Samlat straffvärde med häleri och ringa narkotikabrott: fängelse 2 år 6 " +
      "månader (hovrätten 4 år 6 månader). OBS: äldre dom. Praxis för narkotikabrott " +
      "har ändrats sedan dess.",
    brottstyper: ["grovt_narkotikabrott", "haleri", "ringa_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1998 s. 512",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1998s512",
    domstol: "Högsta domstolen (mål B 2521-98, 1998-09-08)",
    brott_sammanfattning:
      "HEMODLINGEN - en man odlade 3,5 kg cannabis i sitt hus. HD: marijuana bedöms i " +
      "princip som hasch. Halten THC spelar bara roll om den är särskilt hög eller " +
      "låg, och växtdelar som inte går att använda räknas inte.",
    straffvarde_text:
      "Grovt narkotikabrott och vapenbrott: fängelse 2 år 3 månader. OBS: äldre dom. " +
      "Praxis för narkotikabrott har ändrats sedan dess.",
    brottstyper: ["grovt_narkotikabrott", "narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1997 s. 193",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1997s193",
    domstol: "Högsta domstolen (mål B 4379-96, 1997-03-26)",
    brott_sammanfattning:
      "TRE DOSER HEROIN - innehav av 0,17 gram för eget bruk. HD: innehav av heroin " +
      "är ringa bara när mängden är helt obetydlig, så detta var normalgrad.",
    straffvarde_text:
      "Skyddstillsyn, eftersom en behandling pågick. OBS: äldre dom. Praxis för " +
      "narkotikabrott har ändrats sedan dess.",
    brottstyper: ["narkotikabrott", "ringa_narkotikabrott"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1997 s. 522",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1997s522",
    domstol: "Högsta domstolen (mål B 5045-96, 1997-07-11)",
    brott_sammanfattning:
      "ÅTTA GRAM AMFETAMIN - innehav för eget bruk. HD: brottet var inte ringa, och " +
      "narkotikabrott av normalgraden ska normalt ge fängelse på grund av brottets " +
      "art.",
    straffvarde_text:
      "Fängelse 2 månader, även för ringa narkotikabrott. OBS: äldre dom. Praxis för " +
      "narkotikabrott har ändrats sedan dess.",
    brottstyper: ["narkotikabrott", "ringa_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2003 s. 339",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2003s339",
    domstol: "Högsta domstolen (mål B 2399-03, 2003-09-05)",
    brott_sammanfattning:
      "8 993 ROHYPNOL - två män smugglade in tabletterna. HD: preparatet är farligare " +
      "än man tidigare trott. Räknat bara på mängden går gränsen för grovt brott vid " +
      "omkring 1 000 tabletter.",
    straffvarde_text:
      "Grov narkotikasmuggling: fängelse 2 år 6 månader, och 2 år för den som var " +
      "under 21. OBS: äldre dom. Praxis för narkotikabrott har ändrats sedan dess.",
    brottstyper: ["grovt_narkotikabrott"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2002 s. 365",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2002s365",
    domstol: "Högsta domstolen (mål B 1193-02, 2002-06-17)",
    brott_sammanfattning:
      "GHB-TILLVERKNINGEN - två män tillverkade 13,4 liter GHB och hade kemikalier " +
      "till hundratals liter till. HD: GHB är minst lika farligt som ecstasy. En dos " +
      "är omkring en centiliter.",
    straffvarde_text:
      "Grovt narkotikabrott och förberedelse till grovt narkotikabrott: fängelse 7 år " +
      "var. OBS: äldre dom. Praxis för narkotikabrott har ändrats sedan dess.",
    brottstyper: ["grovt_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1992 s. 679",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1992s679",
    domstol: "Högsta domstolen (mål B 3064-92, 1992-11-26)",
    brott_sammanfattning:
      "POLISEN HADE REDAN TAGIT KOKAINET - flera personer försökte hämta 39 kg som " +
      "polisen hade beslagtagit. HD: det är ändå ett straffbart försök, eftersom det " +
      "bara berodde på tillfälligheter att brottet inte kunde lyckas.",
    straffvarde_text:
      "Försök till grovt narkotikabrott, i stället för förberedelse.",
    brottstyper: ["grovt_narkotikabrott"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1992 s. 108",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1992s108",
    domstol: "Högsta domstolen (mål B 818-91, 1992-02-18)",
    brott_sammanfattning:
      "23 GRAM HASCH - två innehav för eget bruk, 0,15 gram och 23 gram. HD: båda var " +
      "ringa brott, trots att mannen hade dömts tidigare.",
    straffvarde_text:
      "60 dagsböter. OBS: äldre dom. Praxis för narkotikabrott har ändrats sedan " +
      "dess.",
    brottstyper: ["ringa_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1983 s. 754",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1983s754",
    domstol: "Högsta domstolen (mål B 407-83, B 813-83, 1983-11-23)",
    brott_sammanfattning:
      "FÖRMEDLADE KOKAIN - en person förmedlade 25 gram och hade 5 gram för eget " +
      "bruk. HD: kokain är minst lika farligt som amfetamin, men den begränsade " +
      "rollen gjorde att brottet inte var grovt.",
    straffvarde_text:
      "Fängelse 1 år. OBS: äldre dom. Praxis för narkotikabrott har ändrats sedan " +
      "dess.",
    brottstyper: ["narkotikabrott", "narkotikabrott_forsaljning"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1989 s. 564",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1989s564",
    domstol: "Högsta domstolen (mål B 320-89, 1989-10-18)",
    brott_sammanfattning:
      "ENSAM MED ETT BARN - en kvinna levererade 4-5 kg hasch åt en säljare. Hon hade " +
      "slutat med droger, gick i terapi och var ensam med en tioårig dotter. HD: " +
      "skälen räckte tillsammans för att undvika ett långt fängelse.",
    straffvarde_text:
      "Skyddstillsyn med 3 månaders fängelse. Två domare ville döma till fängelse. " +
      "OBS: äldre dom. Praxis för narkotikabrott har ändrats sedan dess.",
    brottstyper: ["grovt_narkotikabrott"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2007 s. 1037",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2007s1037",
    domstol: "Högsta domstolen (mål B 5039-06, 2007-12-28)",
    brott_sammanfattning:
      "DEN STULNA TAVLAN - polisen låtsades vara köpare och fick tre män att ta fram " +
      "en stulen Rembrandt. HD: den som polisen har lockat till ett brott som annars " +
      "inte hade begåtts får inte dömas, eftersom rättegången inte blir rättvis " +
      "(artikel 6 Europakonventionen).",
    straffvarde_text:
      "Åtalen för grovt häleri ogillades. Vid mildare provokation kan straffet i " +
      "stället sänkas.",
    brottstyper: ["grovt_haleri", "haleri"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2006:61",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2006:61",
    domstol: "Hovrätten över Skåne och Blekinge (mål B 1061-06, 2006-10-17)",
    brott_sammanfattning:
      "SVAG CANNABIS - fyra outvecklade plantor, 71 gram med bara 2 procent THC. " +
      "Hovrätten: den låga halten halverade straffvärdet, och brottet blev ringa.",
    straffvarde_text:
      "110 dagsböter, även för eget bruk. OBS: äldre dom. Praxis för narkotikabrott " +
      "har ändrats sedan dess.",
    brottstyper: ["ringa_narkotikabrott", "narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2007:45",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2007:45",
    domstol: "Hovrätten för Övre Norrland (mål B 813-06, 2006-12-22)",
    brott_sammanfattning:
      "SUBUTEX - en man hanterade 218 tabletter vid tolv narkotikabrott och hjälpte " +
      "till vid sju bedrägerier. Hovrätten: en dos är 2 mg, och gränsen för grovt " +
      "brott går vid omkring 300 tabletter om 8 mg.",
    straffvarde_text:
      "Samlat, med hänsyn till en tidigare dom: fängelse 1 år 9 månader. OBS: äldre " +
      "dom. Praxis för narkotikabrott har ändrats sedan dess.",
    brottstyper: ["narkotikabrott", "ringa_narkotikabrott", "bedrageri"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2008:69",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2008:69",
    domstol: "Svea hovrätt (mål B 7430-08, 2008-11-13)",
    brott_sammanfattning:
      "UTSPÄTT KOKAIN - 107 gram för försäljning, men bara 8 procent var kokain. " +
      "Hovrätten: den mycket låga halten gjorde att brottet inte var grovt, men " +
      "mängden höjde ändå straffvärdet.",
    straffvarde_text:
      "Fängelse 1 år 8 månader för samtliga brott i målet. OBS: äldre dom. Praxis för " +
      "narkotikabrott har ändrats sedan dess.",
    brottstyper: ["narkotikabrott", "narkotikabrott_forsaljning", "grovt_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2010:54",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2010:54",
    domstol: "Hovrätten över Skåne och Blekinge (mål B 2310-09, 2009-12-03)",
    brott_sammanfattning:
      "SMUGGLING ELLER NARKOTIKABROTT - två personer tog 4,5 kg kokain över gränsen " +
      "med tåg och greps på första stationen. Hovrätten: den korta transporten efter " +
      "gränsen ingår i smugglingen och är inget eget narkotikabrott.",
    straffvarde_text:
      "Dömda bara för grov narkotikasmuggling, i stället för två brott.",
    brottstyper: ["grovt_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "RH 2011:29",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2011:29",
    domstol: "Svea hovrätt (mål B 3344-10, 2011-02-25)",
    brott_sammanfattning:
      "ODLING ÄR VÄRRE ÄN INNEHAV - en man odlade 21 gram cannabis dolt i ett garage. " +
      "Hovrätten: att framställa narkotika är allvarligare än att ha samma mängd, så " +
      "brottet var inte ringa. Han dömdes också för hasch i en jacka och för eget " +
      "bruk.",
    straffvarde_text:
      "Samlat straffvärde och straff: fängelse 2 månader. OBS: äldre dom. Praxis för " +
      "narkotikabrott har ändrats sedan dess.",
    brottstyper: ["narkotikabrott", "ringa_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1990 s. 743",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1990s743",
    domstol: "Högsta domstolen (mål B 384-90, 1990-12-06)",
    brott_sammanfattning:
      "KLÄDER FÖR 716 KR - stöld i ett varuhus. HD: gränsen mellan snatteri och stöld " +
      "i butik höjdes till omkring 800 kr eftersom pengarna hade tappat i värde.",
    straffvarde_text:
      "Snatteri (i dag ringa stöld): 100 dagsböter. OBS: äldre dom. Värdegränsen har " +
      "höjts flera gånger sedan dess.",
    brottstyper: ["ringa_stold", "stold"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1994 s. 699",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1994s699",
    domstol: "Högsta domstolen (mål B 1414-94, 1994-12-09)",
    brott_sammanfattning:
      "KLÄDER FÖR 928 KR - stöld i en butik. HD: gränsen mellan snatteri och stöld " +
      "ska höjas i tydliga steg, inte löpande. Att stölden var en impuls är vanligt " +
      "och gör den inte mildare.",
    straffvarde_text:
      "Stöld: villkorlig dom och 60 dagsböter. OBS: äldre dom. Värdegränsen har höjts " +
      "flera gånger sedan dess.",
    brottstyper: ["stold", "ringa_stold"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1995 s. 561",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1995s561",
    domstol: "Högsta domstolen (mål B 308-95, 1995-10-09)",
    brott_sammanfattning:
      "PENGAR UR HANDVÄSKOR - en man tog 40 och 100 kr ur två väskor på en " +
      "dansrestaurang. HD: att ta pengar ur någons väska kränker integriteten och är " +
      "normalt stöld, även när beloppet är litet.",
    straffvarde_text:
      "Stöld: villkorlig dom. OBS: äldre dom. Reglerna om straffmätning och påföljd " +
      "har ändrats sedan dess.",
    brottstyper: ["stold", "ringa_stold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 2007 s. 774",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2007s774",
    domstol: "Högsta domstolen (mål B 2231-06, 2007-10-30)",
    brott_sammanfattning:
      "KORTLÄSAREN - en man beställde utrustning för att kopiera bankkort. HD: " +
      "utrustningen skulle bara användas för att skaffa information och göra falska " +
      "kort, inte till själva bedrägeriet. Förberedelse till förberedelse är inte " +
      "straffbart.",
    straffvarde_text:
      "Frikänd från förberedelse till grovt bedrägeri. OBS: äldre dom. Reglerna om " +
      "förberedelse har ändrats sedan dess.",
    brottstyper: ["grovt_bedrageri"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1997 s. 781",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1997s781",
    domstol: "Högsta domstolen (mål B 1044-97, 1997-11-19)",
    brott_sammanfattning:
      "KASSÖREN I FÖRENINGEN - en man dömdes för grov förskingring och grov trolöshet " +
      "mot huvudman. HD: straffvärdet talade för fängelse, men hans sjukdom och " +
      "ansvaret för sonen vägde tyngre.",
    straffvarde_text:
      "Straffvärde omkring 1 år. Villkorlig dom utan böter. Två domare ville döma " +
      "till fängelse. OBS: äldre dom. Reglerna om straffmätning och påföljd har " +
      "ändrats sedan dess.",
    brottstyper: ["grov_troloshet_mot_huvudman", "troloshet_mot_huvudman"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1985 s. 796",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1985s796",
    domstol: "Högsta domstolen (mål B 448-84, 1985-12-13)",
    brott_sammanfattning:
      "TIO ÅR EFTER STÖLDEN - en man stal en silversamling och flyttade och gömde den " +
      "i över tio år. HD: tjuven döms inte dessutom för häleri av samma gods. När " +
      "stölden är preskriberad är även den senare hanteringen det.",
    straffvarde_text:
      "Åtalet för häleri ogillades.",
    brottstyper: ["haleri", "grovt_haleri", "grov_stold"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1992 s. 190",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1992s190",
    domstol: "Högsta domstolen (mål B 237-92, 1992-03-26)",
    brott_sammanfattning:
      "PÅHITTAT INBROTT - en man försökte få ut omkring 200 000 kr av sitt " +
      "försäkringsbolag. HD: försäkringsbedrägeri är inget brott som av sin art ska " +
      "ge fängelse, och straffvärdet krävde det inte heller.",
    straffvarde_text:
      "Försök till grovt bedrägeri: villkorlig dom och 80 dagsböter (tingsrätten: " +
      "fängelse 6 månader). OBS: äldre dom. Reglerna om straffmätning och påföljd har " +
      "ändrats sedan dess.",
    brottstyper: ["grovt_bedrageri", "bedrageri"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
  {
    id: "NJA 1985 s. 594",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1985s594",
    domstol: "Högsta domstolen (mål B 204-85, 1985-09-16)",
    brott_sammanfattning:
      "FALSKA SJUKANMÄLNINGAR - en man fick ut 23 679 kr genom oriktiga anmälningar " +
      "under tre år. HD: brottet var allvarligt, men en kännbar bot räckte eftersom " +
      "fängelse riskerade hans psykiska hälsa.",
    straffvarde_text:
      "Bedrägeri: villkorlig dom och 100 dagsböter (tingsrätten: fängelse 1 månad). " +
      "OBS: äldre dom. Reglerna om straffmätning och påföljd har ändrats sedan dess.",
    brottstyper: ["bedrageri"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
  },
];

export const FORKLARANDE_KALLOR = [
  {
    id: "rh-2010-8",
    kalla: "Hovrätten över Skåne och Blekinge",
    titel: "Mängdrabatt när samma mängd narkotika förs in vid två resor (RH 2010:8)",
    kalla_url: "https://lagen.nu/dom/rh/2010:8",
    sammanfattning:
      "En kurir smugglade 54 respektive 70 kg kat vid två resor. Hovrätten: den vanliga " +
      "avtrappningen gav ett något lägre straffvärde än om allt förts in på en gång, men " +
      "enbart uppdelningen på två resor ska inte ge ett lägre straff. Straffvärdet sattes " +
      "därför till 1 år 4 månader, samma som för hela mängden. Visar att mängdrabatten " +
      "måste kontrolleras mot ett rimligt helhetsresultat.",
    brottstyper: [], // principdom, annan brottstyp än appens
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2011-s-524",
    kalla: "Högsta domstolen",
    titel: "Fullmakt till bankkonto: inte förskingring (NJA 2011 s. 524)",
    kalla_url: "https://lagen.nu/dom/nja/2011s524",
    sammanfattning:
      "En ekonomichef förde över cirka 15,5 miljoner kr från arbetsgivarens konto till sitt " +
      "eget. HD: en fullmakt att använda kontot innebär inte att man fått hand om pengarna " +
      "på det sätt som förskingring kräver. Målet skickades tillbaka för prövning av " +
      "trolöshet mot huvudman. Viktig för gränsen mellan förskingring, trolöshet mot " +
      "huvudman och olovligt förfogande.",
    brottstyper: [], // principdom, annan brottstyp än appens
    granskningsdjup: "fulltext",
  },
  {
    id: "rh-2005-56",
    kalla: "Göta hovrätt",
    titel: "Att filma ett brott kan vara medhjälp (RH 2005:56)",
    kalla_url: "https://lagen.nu/dom/rh/2005:56",
    sammanfattning:
      "En ung man filmade när en kamrat krossade rutor på en skola och en vårdcentral. De " +
      "hade inte planerat det tillsammans, så han var inte gärningsman. Hovrätten: genom " +
      "att filma styrkte han kamraten i uppsåtet, och det är medhjälp till skadegörelse. " +
      "Domstolen var inte enig.",
    brottstyper: [], // principdom om medverkan, annan brottstyp än appens
    granskningsdjup: "fulltext",
  },
  {
    id: "rh-2021-20",
    kalla: "Hovrätten för Västra Sverige",
    titel: "Ringa medverkan ger inget ansvar (RH 2021:20)",
    kalla_url: "https://lagen.nu/dom/rh/2021:20",
    sammanfattning:
      "En man lät motvilligt en vän ta ett metallföremål ur hans ryggsäck och förstod att " +
      "en ruta skulle krossas. Det var medhjälp till skadegörelse, för gränsen för " +
      "medverkan är låg. Men insatsen var passiv och så liten att den var ett ringa fall " +
      "enligt 23 kap. 5 § BrB. Hovrätten friade honom. Tingsrätten hade dömt till " +
      "villkorlig dom och böter.",
    brottstyper: [], // principdom om medverkan, annan brottstyp än appens
    granskningsdjup: "fulltext",
  },
  {
    id: "rh-2020-33",
    kalla: "Svea hovrätt",
    titel: "Dömd för medhjälp utan att åklagaren påstått det (RH 2020:33)",
    kalla_url: "https://lagen.nu/dom/rh/2020:33",
    sammanfattning:
      "Två personer åtalades som gärningsmän för grov misshandel och försök till grov " +
      "utpressning men dömdes för medhjälp. Hovrätten: det var inget rättegångsfel som " +
      "krävde en ny prövning i tingsrätten, eftersom de kunde räkna med att åtalet även " +
      "omfattade medhjälp. Tingsrätten borde dock ha tagit upp frågan. Jämför NJA 2003 s. " +
      "645.",
    brottstyper: [], // principdom om medverkan, annan brottstyp än appens
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2005s674",
    kalla: "Högsta domstolen",
    titel: "Samlat straffvärde vid flera brott (NJA 2005 s. 674)",
    kalla_url: "https://lagen.nu/dom/nja/2005s674",
    sammanfattning:
      "Grovt rattfylleri och dödsolycka. En man med 2,17 promille körde ihjäl en kvinna och " +
      "hennes barnbarn. Han dömdes för grovt rattfylleri och vållande till annans död, " +
      "grovt brott. Samlat straffvärde och straff: fängelse 1 år 6 månader. Straffskalorna " +
      "för dessa brott har skärpts sedan dess.",
    brottstyper: [], // principdom om mängdrabatt, annan brottstyp än appens
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2006s510",
    kalla: "Högsta domstolen",
    titel: "Samlat straffvärde vid flera brott (NJA 2006 s. 510)",
    kalla_url: "https://lagen.nu/dom/nja/2006s510",
    sammanfattning:
      "Flera offer ger högre samlat straffvärde. En man dömdes för ett femtontal " +
      "sexualbrott mot fyra flickor under 15 år. HD: flera brott ska normalt höja " +
      "straffvärdet. Försiktighet med det kan ibland behövas när brotten rör samma person, " +
      "men inte när de riktas mot olika personer. HD höjde straffet från 2 år 6 månader " +
      "till 3 år 6 månader.",
    brottstyper: [], // principdom om mängdrabatt, annan brottstyp än appens
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2009s599",
    kalla: "Högsta domstolen",
    titel: "\"Kronvittnet\" (NJA 2009 s. 599)",
    kalla_url: "https://lagen.nu/dom/nja/2009s599",
    sammanfattning:
      "Samlat straffvärde 7 år blev 3 år. En man dömdes för medhjälp till försök till mord, " +
      "medhjälp till grov allmänfarlig ödeläggelse och flera mindre brott, bland annat " +
      "rattfylleri. Han hade själv anmält sig och avslöjat de andra. HD lät straffet stanna " +
      "vid fängelse 3 år. Rabatten beror alltså på hans agerande efter brottet, inte på " +
      "antalet brott.",
    brottstyper: [], // principdom om mängdrabatt, annan brottstyp än appens
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2009s636",
    kalla: "Högsta domstolen",
    titel: "\"Djurrättsaktionerna\" (NJA 2009 s. 636)",
    kalla_url: "https://lagen.nu/dom/nja/2009s636",
    sammanfattning:
      "Fyra aktioner blev fyra brott. Djurrättsaktivister trängde sig in hos flera företag " +
      "under två dagar. HD: aktionen på varje plats var avgränsad i tid och rum och är ett " +
      "eget brott. Ofredandena mot de anställda ingår däremot i det grova olaga intrånget " +
      "och bestraffas inte för sig. Samlat straffvärde enligt hovrätten: 2 månader.",
    brottstyper: [], // principdom om mängdrabatt, annan brottstyp än appens
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2011s627",
    kalla: "Högsta domstolen",
    titel: "\"Polisbomberna\" (NJA 2011 s. 627)",
    kalla_url: "https://lagen.nu/dom/nja/2011s627",
    sammanfattning:
      "Samlat straffvärde för helt olika brott. En man hade köpt kemikalier för att göra " +
      "bomber riktade mot poliser. HD bedömde det som förberedelse till allmänfarlig " +
      "ödeläggelse, inte förberedelse till mord. Tillsammans med de övriga brotten, bland " +
      "annat hot mot tjänsteman, grovt rattfylleri och narkotikabrott, blev det samlade " +
      "straffvärdet 1 år 6 månader.",
    brottstyper: [], // principdom om mängdrabatt, annan brottstyp än appens
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2012s247",
    kalla: "Högsta domstolen",
    titel: "\"Vildvittra\" (NJA 2012 s. 247)",
    kalla_url: "https://lagen.nu/dom/nja/2012s247",
    sammanfattning:
      "Ett samlat straffvärde för flera ekonomiska brott. En företagare dömdes för " +
      "bokföringsbrott, skattebrott och försvårande av skattekontroll. Hennes depression " +
      "sänkte straffvärdet, som sammantaget blev 4 månader. HD: förmildrande omständigheter " +
      "ska tillämpas relativt generöst.",
    brottstyper: [], // principdom om mängdrabatt, annan brottstyp än appens
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2012s826",
    kalla: "Högsta domstolen",
    titel: "\"Företagsboten och fängelsestraffet\" (NJA 2012 s. 826)",
    kalla_url: "https://lagen.nu/dom/nja/2012s826",
    sammanfattning:
      "Räkneexempel från HD: 1 år 6 månader och 1 år 3 månader blev samlat drygt 2 år. En " +
      "man hade inte skött bokföringen i två verksamheter, vilket var två grova " +
      "bokföringsbrott. Det mindre brottet gav alltså ett tillägg på ungefär hälften av " +
      "sitt straffvärde. Straffet blev fängelse 2 år, bland annat på grund av näringsförbud " +
      "och att lång tid hade gått.",
    brottstyper: [], // principdom om mängdrabatt, annan brottstyp än appens
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2012s886",
    kalla: "Högsta domstolen",
    titel: "Flera utbetalningar är flera brott (NJA 2012 s. 886)",
    kalla_url: "https://lagen.nu/dom/nja/2012s886",
    sammanfattning:
      "Bidrag som betalas ut varje månad: varje felaktig utbetalning är ett eget brott, " +
      "inte ett enda grovt brott. Målet gällde sjukersättning från Försäkringskassan under " +
      "flera år. Varje utbetalning var högst cirka 13 500 kr och skulle bedömas för sig, " +
      "vilket gjorde att de äldsta var preskriberade. Mannen friades helt eftersom uppsåt " +
      "inte var bevisat.",
    brottstyper: [], // principdom om mängdrabatt, annan brottstyp än appens
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2014s559",
    kalla: "Högsta domstolen",
    titel: "\"De kinesiska kullagren\" (NJA 2014 s. 559)",
    kalla_url: "https://lagen.nu/dom/nja/2014s559",
    sammanfattning:
      "Samlat straffvärde för tre likadana brott. En man sålde kullager med SKF:s varumärke " +
      "olovligen, vilket var tre varumärkesintrång. HD vägde in vinstsyftet, omfattningen " +
      "och risken för att någon skulle skadas. Samlat straffvärde: 8 månader. Påföljden " +
      "blev villkorlig dom och 140 dagsböter.",
    brottstyper: [], // principdom om mängdrabatt, annan brottstyp än appens
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2014s990",
    kalla: "Högsta domstolen",
    titel: "\"Tidaholmsfallet\" (NJA 2014 s. 990)",
    kalla_url: "https://lagen.nu/dom/nja/2014s990",
    sammanfattning:
      "Upprepning väger ibland lätt. HD: att det var tio tillfällen, och därmed flera " +
      "brott, höjde straffvärdet bara marginellt eftersom de ingick i samma sammanhängande " +
      "relation. Brottet var sexuellt utnyttjande av barn. Samlat straffvärde: 4 månader, 3 " +
      "månader efter ungdomsreduktion. Påföljden blev villkorlig dom med samhällstjänst 100 " +
      "timmar.",
    brottstyper: [], // principdom om mängdrabatt, annan brottstyp än appens
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2016s540",
    kalla: "Högsta domstolen",
    titel: "Samband mellan olika brott (NJA 2016 s. 540)",
    kalla_url: "https://lagen.nu/dom/nja/2016s540",
    sammanfattning:
      "Nära samband mellan olika brott sänker det samlade straffvärdet. En man förmedlade " +
      "hyresrätter olagligt (10 månader) och bokförde inte betalningarna (grovt " +
      "bokföringsbrott, något över 6 månader). Eftersom brotten gällde samma transaktioner " +
      "och låg nära i tid stannade det samlade straffvärdet vid 1 år. Straffet blev " +
      "fängelse 10 månader på grund av näringsförbud och att lång tid hade gått.",
    brottstyper: [], // principdom om mängdrabatt, annan brottstyp än appens
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2017s138",
    kalla: "Högsta domstolen",
    titel: "\"Sjuttioåringen\" (NJA 2017 s. 138)",
    kalla_url: "https://lagen.nu/dom/nja/2017s138",
    sammanfattning:
      "Samma försvårande omständighet får inte räknas fullt ut två gånger. Om den är " +
      "gemensam för flera brott ska det märkas när det samlade straffvärdet bestäms. En " +
      "berusad man körde cirka två mil mot trafiken: grov vårdslöshet i trafik och grovt " +
      "rattfylleri gav samlat fängelse 6 månader. Åldern, 70 år, sänkte inte ett så kort " +
      "straff.",
    brottstyper: [], // principdom om mängdrabatt, annan brottstyp än appens
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2018s456",
    kalla: "Högsta domstolen",
    titel: "\"Hundsmugglingen\" (NJA 2018 s. 456)",
    kalla_url: "https://lagen.nu/dom/nja/2018s456",
    sammanfattning:
      "Räkneexempel från HD: tre likadana brott på minimistraffet. Tre insmugglingar av " +
      "hundar från Serbien under tre månader var tre grova smugglingsbrott, inte ett, " +
      "eftersom varje resa var en avgränsad händelse. Varje brott: 6 månader. Samlat: 9 " +
      "månader. Straffet stannade vid hovrättens 6 månader, där även stöld ingick. Bara de " +
      "tilltalade hade överklagat.",
    brottstyper: [], // principdom om mängdrabatt, annan brottstyp än appens
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2021s341",
    kalla: "Högsta domstolen",
    titel: "\"Ett eller två vapenbrott\" (NJA 2021 s. 341)",
    kalla_url: "https://lagen.nu/dom/nja/2021s341",
    sammanfattning:
      "Ett eller flera brott? Fyra vapen på två olika platser var ett enda vapenbrott, " +
      "eftersom innehavet var sammanhängande. Mängden och spridningen höjer i stället " +
      "straffvärdet: vapenbrottet värderades till drygt 3 år. Resultatet blev detsamma som " +
      "när hovrätten räknade två brott, fängelse 3 år 3 månader för all brottslighet.",
    brottstyper: [], // principdom om mängdrabatt, annan brottstyp än appens
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2022s42",
    kalla: "Högsta domstolen",
    titel: "\"Näringspenningtvätten i Dackom Bygg\" (NJA 2022 s. 42)",
    kalla_url: "https://lagen.nu/dom/nja/2022s42",
    sammanfattning:
      "Varje uttag kan vara ett eget brott. 25 kontantuttag på sammanlagt drygt 2,7 " +
      "miljoner kr var 25 brott på mellan 1 och 8 månader vardera, samlat 2 år. Att brotten " +
      "upprepats många gånger ska påverka den samlade bedömningen. Straffet blev fängelse 1 " +
      "år 10 månader eftersom lång tid hade gått.",
    brottstyper: [], // principdom om mängdrabatt, annan brottstyp än appens
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2024s642",
    kalla: "Högsta domstolen",
    titel: "Hänsyn till barn när en förälder döms (NJA 2024 s. 642)",
    kalla_url: "https://lagen.nu/dom/nja/2024s642",
    sammanfattning:
      "En ensam förälder tog emot drygt 3 miljoner kr på sina konton från sin dåvarande " +
      "make, närmare 400 insättningar. Grov näringspenningtvätt, straffvärde 1 år. HD: " +
      "fängelse skulle drabba den traumatiserade sexåringen oproportionerligt hårt. " +
      "Påföljden blev villkorlig dom och 200 dagsböter (hovrätten: fängelse 1 år 6 " +
      "månader). Barnets bästa ska beaktas men avgör inte alltid. Det väger tyngst när " +
      "föräldern är ensam om omvårdnaden, och försvaret bör lägga fram utredningen.",
    brottstyper: [], // principdom om påföljdsval, annan brottstyp än appens
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2022s227",
    kalla: "Högsta domstolen",
    titel: "\"Rambeslut och nyupptäckt brott\" (NJA 2022 s. 227)",
    kalla_url: "https://lagen.nu/dom/nja/2022s227",
    sammanfattning:
      "Mängdrabatten gäller även mot domar från andra EU-länder. Den som döms för ett brott " +
      "som begicks före den utländska domen ska normalt få en viss strafflindring. Rätten " +
      "ansvarar för att domarna finns i utredningen. Målet gällde ett grovt rån och en " +
      "rumänsk dom på 8 år 1 månad, och påföljden fick prövas om i hovrätten.",
    brottstyper: [], // principdom om mängdrabatt, annan brottstyp än appens
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2022s562",
    kalla: "Högsta domstolen",
    titel: "\"Ett eller flera bokföringsbrott II\" (NJA 2022 s. 562)",
    kalla_url: "https://lagen.nu/dom/nja/2022s562",
    sammanfattning:
      "Ett eller flera brott? Brister i den löpande bokföringen under ett räkenskapsår är " +
      "ett brott, och utebliven årsredovisning är normalt ett till. HD påpekar att antalet " +
      "brott inte alltid behöver avgöras när det samlade straffvärdet bestäms. Straffet " +
      "ändrades inte här, trots att det blev ett brott mer.",
    brottstyper: [], // principdom om mängdrabatt, annan brottstyp än appens
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2023s323",
    kalla: "Högsta domstolen",
    titel: "\"Den verkställda skyddstillsynen II\" (NJA 2023 s. 323)",
    kalla_url: "https://lagen.nu/dom/nja/2023s323",
    sammanfattning:
      "En gemensam påföljd är huvudregeln när någon döms för flera brott. Att dela upp " +
      "brotten på fängelse och skyddstillsyn kräver särskilda skäl, och varje del måste då " +
      "klara reglerna för sig. Grovt rattfylleri, rattfylleri, två grova olovliga körningar " +
      "och två ringa narkotikabrott: samlat 2 månader, sänkt till fängelse 14 dagar " +
      "eftersom skyddstillsynen till stor del redan var verkställd.",
    brottstyper: [], // principdom om mängdrabatt, annan brottstyp än appens
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2026s161",
    kalla: "Högsta domstolen",
    titel: "\"Brevinkastet II\" (NJA 2026 s. 161)",
    kalla_url: "https://lagen.nu/dom/nja/2026s161",
    sammanfattning:
      "När gäller mängdrabatten inte? Om tingsrätten har dömt den tilltalade för något av " +
      "brotten, och denne sedan döms i ett annat mål, får hovrätten inte räkna brotten som " +
      "nyupptäckta i förhållande till den nya domen. Det gäller även om hovrätten dömer för " +
      "fler brott än tingsrätten. HD lämnar en öppning för undantag om resultatet blir " +
      "stötande.",
    brottstyper: [], // principdom om mängdrabatt, annan brottstyp än appens
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2025s1167",
    kalla: "Högsta domstolen",
    titel: "\"De tre sprängningarna\" (NJA 2025 s. 1167)",
    kalla_url: "https://lagen.nu/dom/nja/2025s1167",
    sammanfattning:
      "HD:s senaste genomgång av mängdrabatten. Den blir mindre när brotten hålls samman av " +
      "systematik och planering, och större när brotten överlappar varandra, t.ex. " +
      "mordförsök och allmänfarlig ödeläggelse genom samma sprängning. Två medhjälpsbrott " +
      "på ungefär 9 år vardera samt två grova brott med explosiva varor och ett grovt " +
      "vapenbrott gav samlat drygt 14 år. Den som placerade två sprängladdningar fick " +
      "livstids fängelse.",
    brottstyper: [], // principdom om mängdrabatt, annan brottstyp än appens
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2025s326",
    kalla: "Högsta domstolen",
    titel: "\"TV-rummet\" (NJA 2025 s. 326)",
    kalla_url: "https://lagen.nu/dom/nja/2025s326",
    sammanfattning:
      "När ska en händelse räknas som flera brott? HD: döm normalt för flera brott om " +
      "bestämmelserna skyddar olika intressen, men inte om det ena redan har beaktats i det " +
      "andra eller om resultatet blir orimligt. Ett sexuellt övergrepp mot ett barn inför " +
      "ett annat barn gav tre brott i stället för fyra. Samlat: fängelse 2 år. Ett " +
      "justitieråd var skiljaktigt.",
    brottstyper: [], // principdom om mängdrabatt, annan brottstyp än appens
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2019s238",
    kalla: "Högsta domstolen",
    titel: "\"Upprepade grova våldtäkter mot barn\" (NJA 2019 s. 238)",
    kalla_url: "https://lagen.nu/dom/nja/2019s238",
    sammanfattning:
      "HD:s tydligaste genomgång av metoden. Utgå från det allvarligaste brottet, lägg till " +
      "en efter hand minskande del av de övriga och kontrollera till sist att slutsumman är " +
      "proportionerlig. Omkring hundra grova våldtäkter mot barn där det allvarligaste " +
      "brottet motsvarade 5 år gav samlat fängelse 12 år (hovrätten: 9 år).",
    brottstyper: [], // principdom om mängdrabatt, annan brottstyp än appens
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2018s378",
    kalla: "Högsta domstolen",
    titel: "\"De upprepade förfalskningarna\" (NJA 2018 s. 378)",
    kalla_url: "https://lagen.nu/dom/nja/2018s378",
    sammanfattning:
      "Minst hundra falska urkunder, vardera värd 2-4 månader, gav samlat fängelse 1 år 6 " +
      "månader. HD: upprepning gör normalt inte det enskilda brottet grovt, men om brotten " +
      "är systematiska och hör ihop kan rabatten bli något mindre.",
    brottstyper: [], // principdom om mängdrabatt, annan brottstyp än appens
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2018s634",
    kalla: "Högsta domstolen",
    titel: "\"De upprepade skattebrotten\" (NJA 2018 s. 634)",
    kalla_url: "https://lagen.nu/dom/nja/2018s634",
    sammanfattning:
      "Nio skattebrott på vardera 2-3 månader gav samlat straffvärde 10 månader och " +
      "fängelse 8 månader. HD: upprepning räcker inte för grovt brott, men ett tydligt " +
      "samband och viss systematik kan göra rabatten mindre. Två justitieråd var " +
      "skiljaktiga, bl.a. om näringsförbudet.",
    brottstyper: [], // principdom om mängdrabatt, annan brottstyp än appens
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2019s747",
    kalla: "Högsta domstolen",
    titel: "\"Upprepade övergrepp i rättssak\" (NJA 2019 s. 747)",
    kalla_url: "https://lagen.nu/dom/nja/2019s747",
    sammanfattning:
      "Flera övergrepp i rättssak mot samma person. Det värsta motsvarade något över 1 år 6 " +
      "månader och samlat blev det fängelse 2 år. HD: vid flera brott av normalgraden får " +
      "även den del av straffskalan användas som överlappar grovt brott.",
    brottstyper: [], // principdom om mängdrabatt, annan brottstyp än appens
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2020s703",
    kalla: "Högsta domstolen",
    titel: "\"GPS-puckarna\" (NJA 2020 s. 703)",
    kalla_url: "https://lagen.nu/dom/nja/2020s703",
    sammanfattning:
      "Rabatten är inte fast. HD: den kan bli mindre när brotten ingår i samma plan eller " +
      "riktas mot samma person, och större när ett brott är ett led i ett annat. " +
      "Förberedelse till mord (5 år 6 månader), grovt vapenbrott, grovt häleri och en " +
      "tidigare dom för grov utpressning gav samlat 7 år. Visar också steg för steg hur en " +
      "tidigare dom räknas av enligt 34 kap. 2 § BrB.",
    brottstyper: [], // principdom om mängdrabatt, annan brottstyp än appens
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2018s1010",
    kalla: "Högsta domstolen",
    titel: "\"Penningtvättshjälpen I-III\" (NJA 2018 s. 1010)",
    kalla_url: "https://lagen.nu/dom/nja/2018s1010",
    sammanfattning:
      "HD förklarar varför mängdrabatten finns: annars nås straffskalans tak för snabbt, " +
      "och många lindriga brott skulle kunna ge samma straff som ett betydligt " +
      "allvarligare. Två grova penningtvättsbrott gav i det ena målet samlat straffvärde 4 " +
      "år 6 månader.",
    brottstyper: [], // principdom om mängdrabatt, annan brottstyp än appens
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2014s859",
    kalla: "Högsta domstolen",
    titel: "\"Fildelningsbrotten\" (NJA 2014 s. 859)",
    kalla_url: "https://lagen.nu/dom/nja/2014s859",
    sammanfattning:
      "Mängdrabatt vid böter. 51 upphovsrättsbrott gav samlat 180 dagsböter. HD: principen " +
      "om avtagande tillägg gäller även på bötesnivå, och högsta antalet dagsböter för " +
      "flera brott är 200.",
    brottstyper: [], // principdom om mängdrabatt, annan brottstyp än appens
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2026s387",
    kalla: "Högsta domstolen",
    titel: "\"Den tidigare bötesdomen\" (NJA 2026 s. 387)",
    kalla_url: "https://lagen.nu/dom/nja/2026s387",
    sammanfattning:
      "Den som redan dömts till böter får inte automatiskt avdrag när äldre bötesbrott " +
      "prövas senare. HD: regeln om samordning med tidigare dom (34 kap. 2 § BrB) gäller " +
      "inte rena bötesdomar. Straffet blev 200 dagsböter trots en tidigare dom på 100. " +
      "Undantagsvis kan dock ett orimligt strängt straff sättas ned.",
    brottstyper: [], // principdom om mängdrabatt, annan brottstyp än appens
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2012s79",
    kalla: "Högsta domstolen",
    titel: "\"Rydaholmsfallet\" (NJA 2012 s. 79)",
    kalla_url: "https://lagen.nu/dom/nja/2012s79",
    sammanfattning:
      "En dödsolycka med grovt vållande till annans död, grovt rattfylleri och grov " +
      "vårdslöshet i trafik. HD: omständigheter som är gemensamma för flera brott får inte " +
      "räknas fullt ut för varje brott, och små brott vid sidan av påverkar obetydligt. " +
      "Samlat: fängelse 3 år.",
    brottstyper: [], // principdom om mängdrabatt, annan brottstyp än appens
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2020s216",
    kalla: "Högsta domstolen",
    titel: "\"Nio månaders förföljelse\" (NJA 2020 s. 216)",
    kalla_url: "https://lagen.nu/dom/nja/2020s216",
    sammanfattning:
      "Olaga förföljelse (7 månader), två dataintrång och grovt förtal gav samlat minst 8 " +
      "månader. HD: när brotten har ett tydligt samband blir rabatten mindre. Påföljden " +
      "stannade vid villkorlig dom.",
    brottstyper: [], // principdom om mängdrabatt, annan brottstyp än appens
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2024s632",
    kalla: "Högsta domstolen",
    titel: "\"Den grova kvinnofridskränkningen II\" (NJA 2024 s. 632)",
    kalla_url: "https://lagen.nu/dom/nja/2024s632",
    sammanfattning:
      "Tre relativt lindriga misshandlar mot samma person under drygt ett år kan " +
      "tillsammans utgöra ett fridskränkningsbrott i stället för flera separata brott. HD " +
      "vägde in tidigare allvarligare våld och att gärningarna skedde inför barnen. Då " +
      "bestäms ett straff för helheten i stället för en sammanläggning av misshandlarna.",
    brottstyper: [], // principdom om mängdrabatt, annan brottstyp än appens
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2025s233",
    kalla: "Högsta domstolen",
    titel: "\"Mordet i Hagalund\" (NJA 2025 s. 233)",
    kalla_url: "https://lagen.nu/dom/nja/2025s233",
    sammanfattning:
      "Flera mycket allvarliga brott begångna av en 16-åring. HD: ungdomsreduktionen räknas " +
      "från 18 års fängelse när brottet motsvarar livstid, men ytterligare allvarliga brott " +
      "får höja straffet. Samlat: fängelse 8 år 10 månader. Domen avser reglerna före " +
      "reformen den 10 september 2026.",
    brottstyper: [], // principdom om mängdrabatt, annan brottstyp än appens
    granskningsdjup: "fulltext",
  },
  {
    id: "lawline-asperationsprincipen",
    kalla: "Lawline",
    titel: "Hur räknar man ut straffet vid flerfaldig brottslighet? (asperationsprincipen)",
    kalla_url:
      "https://lawline.se/answers/hur-raknar-man-ut-straffet-vid-flerfaldig-brottslighet-asperationsprincipen",
    sammanfattning:
      "Förklarar asperationsprincipens grundmekanik: det allvarligaste brottets fulla " +
      "straffvärde läggs samman med en avtagande andel av de övriga brottens straffvärden " +
      "(t.ex. ungefär hälften av det näst allvarligaste, en fjärdedel av det tredje) – i " +
      "stället för att brottens straffvärden summeras rakt av.",
    brottstyper: [], // generell mekanik, inte knuten till en viss brottstyp
    granskningsdjup: "fulltext",
  },
  {
    id: "lawline-15245",
    kalla: "Lawline",
    titel: "Straffmätning vid flerfaldig brottslighet – exempel enligt 26 kap. 2 § BrB",
    kalla_url: "https://lawline.se/answers/15245",
    sammanfattning:
      "Går igenom hur en domstol resonerar vid straffmätning för flera samtidigt lagförda " +
      "brott av olika slag, med ett räkneexempel som visar hur det gemensamma straffet hålls " +
      "inom taket och golvet i 26 kap. 2 § BrB.",
    brottstyper: [], // generellt räkneexempel, inte knutet till en viss brottstyp
    granskningsdjup: "fulltext",
  },
  {
    id: "lawline-ringa-stold-flertal",
    kalla: "Lawline",
    titel: "Ringa stöld vid flera tillfällen",
    kalla_url: "https://lawline.se/answers/ringa-stold-vid-flertal-tillfallen",
    sammanfattning:
      "Beskriver att upprepade fall av ringa stöld vid olika tillfällen bedöms som separata " +
      "brott – inte som ett enda sammanslaget värde – och att de därefter straffmäts " +
      "gemensamt enligt reglerna för flerfaldig brottslighet.",
    brottstyper: ["ringa_stold"],
    granskningsdjup: "fulltext",
  },
  {
    id: "lawline-butikstold-pafoljd",
    kalla: "Lawline",
    titel: "Påföljdsbedömning vid butikstöld",
    kalla_url: "https://lawline.se/answers/pafoljdsbedomning-vid-butikstold",
    sammanfattning:
      "Diskuterar påföljd vid butikstillgrepp, bl.a. ungdomsrabatt och värdegränsen mot " +
      "ringa stöld. Artikeln nämner flera rättsfall, varav NJA 2008 s. 359 och NJA 2019 s. " +
      "951 återfinns bland referensdomarna ovan (oberoende bekräftat). Den nämner även äldre " +
      "avgöranden (t.ex. NJA 1972 s. 253, RH 2007:49) som INTE har verifierats oberoende och " +
      "därför medvetet inte tagits med som referensdomar i kategori A.",
    brottstyper: ["ringa_stold", "stold"],
    granskningsdjup: "fulltext",
  },

  // Nedanstående fem är hittade via sökmotorsnutt (Google-liknande utdrag), INTE öppnade
  // och lästa i sin helhet - lawline.se/robots.txt nekar ClaudeBot, se scraper.js. Märkta
  // granskningsdjup: "snippet" i UI:t, till skillnad från fulltext-lästa poster ovan.
  {
    id: "lawline-vad-ar-mangdrabatt",
    kalla: "Lawline",
    titel: "Vad är mängdrabatt vid straff?",
    kalla_url: "https://lawline.se/answers/vad-ar-mangdrabatt-vid-straff",
    sammanfattning:
      "Enligt sökmotorutdraget: definierar mängdrabatt/asperationsprincipen - vid flera " +
      "samtidigt lagförda brott bestäms ett gemensamt straff i stället för att brottens " +
      "straffvärden läggs samman rakt av, med motiveringen att långa strafftider inte anses " +
      "minska återfallsrisken proportionerligt.",
    brottstyper: [], // generell definition, inte knuten till en viss brottstyp
    granskningsdjup: "snippet",
  },
  {
    id: "lawline-var-regleras-mangdreduktionen",
    kalla: "Lawline",
    titel: "Var regleras den straffrättsliga mängdreduktionen?",
    kalla_url: "https://lawline.se/answers/var-regleras-den-straffrattsliga-mangdreduktionen",
    sammanfattning:
      "Enligt sökmotorutdraget: pekar ut var i lagen mängdreduktionen regleras (26 kap. 2 § " +
      "BrB) - en hänvisningskälla snarare än en fördjupad förklaring.",
    brottstyper: [], // generell hänvisning, inte knuten till en viss brottstyp
    granskningsdjup: "snippet",
  },
  {
    id: "lawline-ringa-stold-500kr",
    kalla: "Lawline",
    titel: "Vad blir domen för flera olika fall av ringa stöld avseende ett värde om totalt 500 kronor?",
    kalla_url:
      "https://lawline.se/answers/vad-blir-domen-for-flera-olika-fall-av-ringa-stold-avseende-ett-varde-om-totalt-500-kronor",
    sammanfattning:
      "Enligt sökmotorutdraget: ett konkret räkneexempel med flera fall av ringa stöld som " +
      "tillsammans uppgår till ca 500 kr - ett lågvärdesscenario nära kalkylatorns egna " +
      "typexempel.",
    brottstyper: ["ringa_stold"],
    granskningsdjup: "snippet",
  },
  {
    id: "lawline-vad-raknas-som-grov-stold",
    kalla: "Lawline",
    titel: "Vad räknas som grov stöld?",
    kalla_url: "https://lawline.se/answers/vad-raknas-som-grov-stold",
    sammanfattning:
      "Enligt sökmotorutdraget: går igenom vilka omständigheter (t.ex. tillgreppets värde " +
      "eller tillvägagångssätt) som gör att en stöld bedöms som grov - bakgrund till " +
      "klassificeringssteget som föregår mängdrabattberäkningen.",
    brottstyper: ["grov_stold"],
    granskningsdjup: "snippet",
  },
  {
    id: "lawline-straff-inbrottsstold",
    kalla: "Lawline",
    titel: "Vad kan jag få för straff för inbrottsstöld?",
    kalla_url: "https://lawline.se/answers/vad-kan-jag-fa-for-straff-for-inbrottsstold",
    sammanfattning:
      "Enligt sökmotorutdraget: beskriver straffskalan och de omständigheter som beaktas vid " +
      "straffvärdesbedömning för inbrottsstöld (8 kap. 4 a § BrB) - den enda brottstyp i " +
      "kalkylatorn som tidigare helt saknade en förklarande Lawline-källa.",
    brottstyper: ["inbrottsstold"],
    granskningsdjup: "snippet",
  },

  // Två artiklar i Svensk Juristtidning - fulltextlästa (svjt.se tillåter allmän hämtning).
  {
    id: "svjt-jareborg-1999",
    kalla: "Svensk Juristtidning",
    titel: "Straffmätning vid flerfaldig brottslighet",
    kalla_url: "https://svjt.se/svjt/1999/264",
    sammanfattning:
      "Artikel av professor Nils Jareborg (SvJT 1999 s. 264) om den rättspolitiska grunden " +
      "för asperationsprincipen, med exemplet att två brott värda en månad vardera normalt " +
      "ger två månaders gemensamt straff - inte fyra. Jareborg avfärdar tidigare försök att " +
      "formalisera mängdrabatten som en exakt matematisk formel och förespråkar i stället en " +
      "normativ, skönsmässig bedömning - en påminnelse om att kalkylatorns halveringsmodell " +
      "är en pedagogisk förenkling, inte en återgivning av domstolarnas faktiska metod.",
    brottstyper: [], // generell rättspolitisk grund för asperationsprincipen
    granskningsdjup: "fulltext",
  },
  {
    id: "svjt-sunnqvist-2011",
    kalla: "Svensk Juristtidning",
    titel: "Sammanläggning av flera systematiskt begångna brott till ett grovt brott",
    kalla_url: "https://svjt.se/svjt/2011/495",
    sammanfattning:
      "Artikel av Martin Sunnqvist (SvJT 2011 s. 495) om hur flera systematiskt begångna, " +
      "lindrigare stölder historiskt och rättsligt kan behandlas som ett sammanhållet grovt " +
      "brott i stället för att varje tillfälle bedöms för sig - relevant för hur brott bör " +
      "klassificeras innan mängdrabatt över huvud taget blir aktuellt att räkna ut.",
    brottstyper: ["stold", "grov_stold"],
    granskningsdjup: "fulltext",
  },

  // Åklagarmyndighetens egen nyhet - fulltextläst (aklagare.se tillåter allmän hämtning).
  {
    id: "aklagarmyndigheten-vardegrans",
    kalla: "Åklagarmyndigheten",
    titel: "Höjd värdegräns för ringa stöld",
    kalla_url:
      "https://www.aklagare.se/for-media/aktuellt-pa-aklagarmyndigheten/2025/oktober/nu-galler-hojd-vardegrans-for-ringa-stold/",
    sammanfattning:
      "Åklagarmyndighetens egen nyhet om att värdegränsen mellan ringa stöld och stöld " +
      "höjdes från 1 250 kr till 1 500 kr från den 30 oktober 2025, till följd av HD:s " +
      "avgörande i mål B 712-25 (NJA 2025:67, som redan finns bland referensdomarna). " +
      "Bekräftar även justerade gränser för åtalsunderlåtelse (90 kr för vuxna, 30 kr för " +
      "unga).",
    brottstyper: ["ringa_stold", "stold"],
    granskningsdjup: "fulltext",
  },

  // Doktrin/förarbeten hittade vid en riktad sökning efter vägledning för de brottstyper
  // källtäckningsanalysen visade sakna referensdomar (ringa bedrägeri, häleriförseelse,
  // inbrottsstöld). regeringen.se och aklagare.se tillåter båda allmän hämtning enligt
  // sina robots.txt-filer.
  {
    id: "sou-2023-1-flerfaldig-brottslighet",
    kalla: "Regeringen",
    titel: "Skärpta straff för flerfaldig brottslighet (SOU 2023:1)",
    kalla_url:
      "https://www.regeringen.se/contentassets/c3577faba7894a7da9d5bcaf94750f7d/skarpta-straff-for-flerfaldig-brottslighet-sou-2023-1.pdf",
    sammanfattning:
      "Statlig utredning som dokumenterar hur domstolar tillämpat asperationsprincipen: " +
      "när det svåraste brottets straffvärde är högst 1 år 6 månader läggs normalt " +
      "hälften av varje ytterligare brotts straffvärde till, annars en tredjedel (med " +
      "hänvisning till bl.a. NJA 2008 s. 359, NJA 2018 s. 378 och NJA 2020 s. 703) - en " +
      "mer nyanserad, straffvärdesberoende andelsmodell än denna kalkylators fasta " +
      "halveringsmodell. Använder inbrottsstöld som eget räkneexempel: fem inbrottsstölder " +
      "ger ett samlat straffvärde om tre år, femton krävs för att nå maximistraffet. " +
      "Beskriver även bötesnivåns flerfaldighetsregel (dagsböter för det grövsta brottet " +
      "plus hälften av det sammanlagda antalet dagsböter för övriga, med hänvisning till " +
      "NJA 2014 s. 59 och NJA 2020 s. 344) - relevant vägledning för ringa bedrägeri och " +
      "häleriförseelse, som saknar egna referensdomar. Redogör också för varför ett " +
      "tidigare förslag om ett samlat \"grovt systematiskt häleri/stöld\"-brott avvisades.",
    brottstyper: ["inbrottsstold", "ringa_bedrageri", "haleriforseelse"],
    granskningsdjup: "fulltext",
  },
  {
    id: "prop-2020-21-52-inbrottsstold",
    kalla: "Regeringen",
    titel: "Tillträdesförbud till butik och förstärkt straffrättsligt skydd mot tillgreppsbrottslighet (Prop. 2020/21:52)",
    kalla_url: "https://www.regeringen.se/contentassets/c877a3de75dd4206a78d8f4d2e3a5461/prop-202021-52.pdf",
    sammanfattning:
      "Propositionen som införde inbrottsstöld (8 kap. 4 a § BrB) 2021. Övervägde och " +
      "avvisade uttryckligen ett samlat brott (\"grov systematisk stöld\"/\"grovt " +
      "systematiskt häleri\") som skulle ha slagit ihop flera tillgreppsbrott - även " +
      "upprepade fall av ringa stöld - till ett enda grovt brott, efter kritik från bl.a. " +
      "tingsrätter och Åklagarmyndigheten om gränsdragningssvårigheter. Konstaterar att " +
      "riksdagens tillkännagivande om att se upprepade stölder \"i ett sammanhang\" bara " +
      "delvis tillgodosågs genom den nya straffskalan för inbrottsstöld.",
    brottstyper: ["inbrottsstold"],
    granskningsdjup: "fulltext",
  },
  {
    id: "aklagarmyndigheten-normalstraff-botesbrott",
    kalla: "Åklagarmyndigheten",
    titel: "Normalstraff för vissa bötesbrott (RäV 2021:21)",
    kalla_url:
      "https://www.aklagare.se/globalassets/dokument/rattsliga-vagledningar/rav-202121-normalstraff-for-vissa-botesbrott.pdf",
    sammanfattning:
      "Åklagarmyndighetens rättsliga vägledning med normalstraff (antal dagsböter/kronor) " +
      "per värdeintervall för bl.a. ringa stöld och ringa bedrägeri, uppdaterad 30 oktober " +
      "2025 efter HD:s höjda värdegräns. Anger samma flerfaldighetsformel som SOU 2023:1: " +
      "antalet dagsböter för det grövsta brottet höjs normalt med hälften av det " +
      "sammanlagda antalet dagsböter för de övriga brotten. Häleriförseelse finns inte med " +
      "i tabellerna, men den allmänna flerfaldighetsformeln gäller bötesbrott generellt.",
    brottstyper: ["ringa_stold", "ringa_bedrageri", "haleriforseelse"],
    granskningsdjup: "fulltext",
  },

  // Doktrin/förarbeten för bedrägeri, grovt bedrägeri, häleri och grovt häleri - de fyra
  // brottstyper som tidigare bara täcktes av den allmänna asperationsprincip-doktrinen ovan
  // (lawline-asperationsprincipen m.fl.), inte av något brottsspecifikt förarbete. Hittade
  // vid riktad sökning 2026-09-08 och verifierade genom att läsa riksdagen.se:s egen
  // dokumenttext (inte bara sökmotorsammanfattningar).
  {
    id: "prop-2016-17-131-grovt-bedrageri",
    kalla: "Regeringen",
    titel: "Grovt fordringsbedrägeri och andra förmögenhetsbrott (Prop. 2016/17:131)",
    kalla_url:
      "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/proposition/grovt-fordringsbedrageri-och-andra_h403131/html/",
    sammanfattning:
      "Propositionen skärpte gradindelningen av grovt bedrägeri (9 kap. 3 § BrB): vid " +
      "bedömningen ska särskilt beaktas om gärningsmannen missbrukat allmänt förtroende, " +
      "använt urkund eller vilseledande bokföring, eller om gärningen annars varit av " +
      "särskilt farlig art. Samtidigt infördes ett nytt brott, grovt fordringsbedrägeri " +
      "(9 kap. 3 a § BrB), riktat mot systematiskt utskickade bluffakturor till en vidare " +
      "krets - straffbart redan vid utskicket, utan att någon faktiskt behöver ha betalat. " +
      "Relevant bakgrund till varför systematik och organiserad brottslighet väger tungt " +
      "vid bedömningen av bedrägeribrottens allvar, vilket i sin tur påverkar det " +
      "straffvärde som matas in i den här kalkylatorn. Samma proposition (titeln \"...och " +
      "andra förmögenhetsbrott\") skapade också en helt ny gradindelning för olovligt " +
      "förfogande (10 kap. 4 § BrB, SFS 2017:442, i kraft 2017-07-01): maxstraffet för " +
      "normalgraden sänktes från två år till ett år, och ett nytt grovt brott (\"grovt " +
      "olovligt förfogande\", fängelse lägst 6 månader högst 4 år) infördes samtidigt - " +
      "en direkt förklaring till varför den straffskalan finns i kalkylatorn.",
    brottstyper: ["bedrageri", "grovt_bedrageri", "olovligt_forfogande", "grovt_olovligt_forfogande"],
    granskningsdjup: "fulltext",
  },
  {
    id: "prop-1979-80-66-haleri",
    kalla: "Regeringen",
    titel: "Med förslag till lag om ändring i brottsbalken (häleri m.m.) (Prop. 1979/80:66)",
    kalla_url:
      "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/proposition/med-forslag-till-lag-om-andring-i-brottsbalken_g30366/html/",
    sammanfattning:
      "Den proposition som moderniserade häleribrottet (9 kap. 6 § BrB) och skärpte " +
      "straffskalorna. Reformens uttalade syfte var att komma åt \"yrkes- och " +
      "vanehälare\" - den som vanemässigt eller yrkesmässigt tar befattning med " +
      "stöldgods - snarare än den som vid ett enstaka tillfälle råkar köpa något " +
      "frånhänt annan. Historisk bakgrund till varför häleri (till skillnad från t.ex. " +
      "stöld) ofta bedöms strängare ju mer systematiskt det förekommit, vilket är direkt " +
      "relevant vid straffvärdesbedömning av flera häleribrott tillsammans. Notera att " +
      "de exakta straffskalorna propositionen beskriver senare har ändrats (se " +
      "straffskalor.js för aktuell lydelse) - källan citeras här för sitt resonemang, " +
      "inte som facit för dagens straffskala.",
    brottstyper: ["haleri", "grovt_haleri"],
    granskningsdjup: "fulltext",
  },
  {
    id: "ds-2019-1-haleri-systematik",
    kalla: "Regeringen",
    titel: "Straffrättsliga åtgärder mot tillgreppsbrott och vissa andra brott (Ds 2019:1)",
    kalla_url:
      "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/departementsserien/straffrattsliga-atgarder-mot-tillgreppsbrott-och_h7b41/html/",
    sammanfattning:
      "Departementspromemoria som föreslog att lägga till systematik som ett uttryckligt " +
      "kvalificerande rekvisit för grovt häleri (9 kap. 6 § BrB), definierat som brott " +
      "\"identiska eller likartade och föregåtts av planering eller kan betraktas som en " +
      "avgränsad närmast yrkesmässig eller organiserad verksamhet\". Diskuterar också " +
      "uttryckligen hur FLERA häleribrott bör läggas samman till ett samlat straffvärde - " +
      "två alternativa modeller övervägs (en kollektivbrottsmodell och en modell med " +
      "förebild i grov fridskränkning) - vilket gör den till den mest direkt relevanta " +
      "doktrinkällan för just mängdrabatt vid häleri i hela kalkylatorn.",
    brottstyper: ["haleri", "grovt_haleri"],
    granskningsdjup: "fulltext",
  },
  {
    id: "prop-2016-17-108-grovt-ran",
    kalla: "Regeringen",
    titel: "Straffskalorna för vissa allvarliga våldsbrott (Prop. 2016/17:108)",
    kalla_url:
      "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/proposition/straffskalorna-for-vissa-allvarliga-valdsbrott_H403108/html/",
    sammanfattning:
      "Propositionen höjde minimistraffet för grovt rån (8 kap. 6 § BrB) från fängelse " +
      "fyra år till fängelse fem år, i kraft sedan 2017-07-01. Samtidigt övervägdes och " +
      "avvisades uttryckligen en motsvarande höjning för rån av normalgraden (8 kap. 5 §): " +
      "\"Minimistraffet för rån bör därför lämnas oförändrat\", eftersom normalgradens rån " +
      "omfattar handlande av avsevärt mer skiftande karaktär än grovt rån och därför " +
      "behöver en vidare straffskala för nyanserad bedömning. Direkt förarbete till " +
      "gradindelningen mellan rån och grovt rån, vilket är avgörande för vilken " +
      "straffskala (och därmed vilket tak enligt 26 kap. 2 § BrB) som blir relevant vid " +
      "flerfaldiga rånbrott.",
    brottstyper: ["ran", "grovt_ran"],
    granskningsdjup: "fulltext",
  },
  {
    id: "prop-2022-23-53-utpressning",
    kalla: "Regeringen",
    titel: "Skärpta straff för brott i kriminella nätverk (Prop. 2022/23:53)",
    kalla_url:
      "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/proposition/skarpta-straff-for-brott-i-kriminella-natverk_ha0353/html/",
    sammanfattning:
      "Propositionen höjde straffskalan för utpressning (9 kap. 4 § BrB) från högst 2 år " +
      "till högst 3 år, och för grov utpressning från lägst 1 år/högst 6 år till lägst 2 " +
      "år/högst 8 år - i kraft sedan 2023-07-01 (SFS 2023:257). Motiveringen: utpressning " +
      "är \"kännetecknande för, framför allt, sådana lokala kriminella nätverk som driver " +
      "brottsutvecklingen\" och \"har utvecklats till en viktig inkomstkälla\" för många " +
      "kriminella grupper, riktat både mot näringsidkare i utsatta områden och inom den " +
      "kriminella miljön. Förklarar direkt varför NJA 2009 s. 300:s straffvärden (från " +
      "2009, innan denna höjning) ligger lägre än vad samma gärningar skulle bedömas till " +
      "idag.",
    brottstyper: ["utpressning", "grov_utpressning"],
    granskningsdjup: "fulltext",
  },
  {
    // Hittad via sökmotorutdrag - INTE öppnad och läst i sin helhet.
    id: "lawline-pafoljd-utpressning-grov-utpressning",
    kalla: "Lawline",
    titel: "Påföljd för utpressning alternativt grov utpressning",
    kalla_url: "https://www.lawline.se/answers/pafoljd-for-utpressning-alternativt-grov-utpressning",
    sammanfattning:
      "Enligt sökmotorutdraget: går igenom alla tre graderna av utpressning. OBS: " +
      "sökmotorutdraget återger en äldre skala för normalgraden (\"högst två år\") - " +
      "aktuell skala sedan 2023-07-01 är högst tre år, se Prop. 2022/23:53 ovan.",
    brottstyper: ["ringa_utpressning", "utpressning", "grov_utpressning"],
    granskningsdjup: "snippet",
  },
  {
    // Hittad via sökmotorutdrag - INTE öppnad och läst i sin helhet. Ingen referensdom
    // hittades för ocker vid denna sökning: den enda ordentligt belysta moderna NJA-domen
    // (NJA 2013 s. 1130) slutade i FRIKÄNNANDE (HD fastställde hovrättens frikännande),
    // med bara ett straffvärde nämnt av de skiljaktiga justitieråden i minoritet - för
    // missvisande för att tas med som en referensdom här, se README.
    id: "lawline-vad-ar-ocker",
    kalla: "Lawline",
    titel: "Vad innebär brottet \"ocker\"?",
    kalla_url: "https://lawline.se/answers/vad-innebar-brottet-ocker",
    sammanfattning:
      "Enligt sökmotorutdraget: förklarar rekvisiten för ocker (trångmål, oförstånd, " +
      "lättsinne eller beroendeställning som utnyttjas till en förmån i uppenbart " +
      "missförhållande till motprestationen) och gradindelningen mot grovt ocker " +
      "(hävdvunnet, i större omfattning, eller annars avsett betydande värde med särskild " +
      "hänsynslöshet). OBS: sökmotorutdraget återger en äldre skala för grovt ocker " +
      "(\"lägst 6 månader\") - minimistraffet höjdes till 1 år av SFS 2026:1318.",
    brottstyper: ["ocker", "grovt_ocker"],
    granskningsdjup: "snippet",
  },
  {
    // Hittad via sökmotorutdrag - INTE öppnad och läst i sin helhet.
    id: "lawline-pafoljd-troloshet-mot-huvudman",
    kalla: "Lawline",
    titel: "Vad blir påföljden vid trolöshet mot huvudman?",
    kalla_url: "https://lawline.se/answers/vad-blir-pafoljden-vid-troloshet-mot-huvudman",
    sammanfattning:
      "Enligt sökmotorutdraget: går igenom båda graderna - normalgraden (böter eller " +
      "högst 2 år) och grovt brott (lägst 6 månader högst 6 år, missbruk av urkund eller " +
      "vilseledande bokföring, eller betydande/kännbar skada för huvudmannen). OBS: " +
      "sökmotorutdraget återger en äldre skala för grov trolöshet (\"lägst 6 månader\") - " +
      "minimistraffet höjdes till 1 år av SFS 2026:1318, se RH 2019:16 ovan för ett " +
      "flerfaldighetsexempel.",
    brottstyper: ["troloshet_mot_huvudman", "grov_troloshet_mot_huvudman"],
    granskningsdjup: "snippet",
  },
  {
    // Hittad via sökmotorutdrag - INTE öppnad och läst i sin helhet. Enda källan för
    // grov_misshandel specifikt - RH 2003:11 och NJA 2020 s. 564 ovan täcker
    // misshandel/ringa_misshandel respektive synnerligen_grov_misshandel, men ingen
    // renodlad grov misshandel-referensdom hittades vid denna sökning.
    id: "lawline-misshandelsbrott-rekvisit-straff",
    kalla: "Lawline",
    titel: "Misshandelsbrott - rekvisit, bevisbörda och straff",
    kalla_url: "https://lawline.se/answers/misshandelsbrott-rekvisit-bevisborda-och-straff",
    sammanfattning:
      "Enligt sökmotorutdraget: går igenom gradindelningen (ringa/normalgrad/grov/" +
      "synnerligen grov) och rekvisiten för respektive grad - vid grov misshandel " +
      "beaktas särskilt om gärningen varit livsfarlig eller om gärningsmannen tillfogat " +
      "svår kroppsskada/sjukdom eller visat särskild hänsynslöshet/råhet. OBS: " +
      "sökmotorutdraget återger en äldre skala (grov: 1 år 6 mån-6 år, synnerligen " +
      "grov: 5-10 år) - minimistraffen höjdes ytterligare av SFS 2026:1318 till " +
      "nuvarande 1 år 6 mån-7 år respektive 6-12 år.",
    brottstyper: ["ringa_misshandel", "misshandel", "grov_misshandel", "synnerligen_grov_misshandel"],
    granskningsdjup: "snippet",
  },
  {
    // Svarar direkt på frågan "spelar det någon roll att brotten är av OLIKA slag?" -
    // frågeställaren är misstänkt för både bedrägeri och penningtvättsbrott (olika
    // brottsbalks-/specialstraffrättsliga brott) i sju separata ärenden. Svaret bekräftar
    // uttryckligen att mängdrabatt/asperationsprincipen tillämpas på precis samma sätt
    // oavsett om de sammanräknade brotten är av samma eller olika slag - ett gemensamt
    // straff bestäms för samtliga sju ärenden tillsammans.
    id: "lawline-penningtvatt-och-bedrageri",
    kalla: "Lawline",
    titel: "Vad är straffet för penningtvättsbrott och bedrägeri?",
    kalla_url: "https://lawline.se/answers/vad-ar-straffet-for-penningtvattsbrott-och-bedrageri-",
    sammanfattning:
      "Frågeställaren misstänks för sju olika ärenden, en blandning av bedrägeri och " +
      "penningtvättsbrott. Svaret bekräftar att svensk rätt i regel utdömer ETT gemensamt " +
      "straff när flera brott handläggs samtidigt (mängdrabatt/asperationsprincipen, 30 " +
      "kap. 3 § BrB) - domstolen bestämmer straffvärdet för respektive brott och drar " +
      "sedan av en viss andel för de övriga, oavsett att brotten är av olika slag och " +
      "regleras i olika lagar (BrB respektive penningtvättsbrottslagen).",
    brottstyper: ["bedrageri", "grovt_bedrageri", "ringa_bedrageri"],
    granskningsdjup: "fulltext",
  },
  {
    // Ett konkret, verklighetstroget exempel på en blandning som INTE är förmögenhetsbrott:
    // narkotikainnehav upptäckt efter en singelolycka, kombinerat med drograttfylleri och
    // vårdslöshet i trafik (de senare två är trafikbrott, inte brottstyper i denna
    // kalkylator, men visar mekaniken tydligt).
    id: "lawline-narkotika-rattfylleri-vardsloshet",
    kalla: "Lawline",
    titel: "Påföljdsbestämning vid flera brott",
    kalla_url: "https://lawline.se/answers/pafoljdsbestamning-vid-flera-brott",
    sammanfattning:
      "Frågeställaren misstänks för narkotikainnehav (flera olika preparat), " +
      "drograttfylleri och vårdslöshet i trafik efter en singelolycka. Svaret förklarar " +
      "att domstolen tillämpar asperationsprincipen oavsett brottstypernas art: det " +
      "brott som har högst straffvärde läggs till grund för påföljdsbestämningen, och en " +
      "reducerad del av de övriga brottens straffvärden läggs sedan till - ett enda " +
      "gemensamt straff, inte separata straff per brottstyp (30 kap. 3 § BrB).",
    brottstyper: ["ringa_narkotikabrott", "narkotikabrott"],
    granskningsdjup: "fulltext",
  },
  {
    // Fyller den tidigare tomma doktrin-luckan för olaga hot/grovt olaga hot (0
    // förklarande källor trots att brottstypen redan hade referensdomar).
    id: "lawline-pafoljd-vid-olaga-hot",
    kalla: "Lawline",
    titel: "Påföljd vid olaga hot",
    kalla_url: "https://lawline.se/answers/pafoljd-vid-olaga-hot",
    sammanfattning:
      "Går igenom gradindelningen mellan olaga hot och grovt olaga hot (4 kap. 5 § BrB): " +
      "lagtexten anger ingen exakt gräns, men förarbetena pekar på att brottet i " +
      "betydande grad måste skilja sig från normalfallet - faktorer som vägs in är " +
      "hotets innebörd, hur akut det framstår, om det riktas mot någon i särskilt " +
      "skyddslös ställning, och uttryckligen om det rör sig om UPPREPADE allvarliga hot.",
    brottstyper: ["olaga_hot", "grovt_olaga_hot"],
    granskningsdjup: "fulltext",
  },
  {
    // Fyller den tidigare tomma doktrin-luckan för grovt narkotikabrott (0 förklarande
    // källor trots två referensdomar).
    id: "lawline-grans-grovt-narkotikabrott-heroin",
    kalla: "Lawline",
    titel: "Vart går gränsen för grovt narkotikabrott för heroin?",
    kalla_url: "https://lawline.se/answers/vart-gar-gransen-for-grovt-narkotikabrott-for-heroin-",
    sammanfattning:
      "Förklarar att gradindelningen (3 § narkotikastrafflagen) inte bara avgörs av " +
      "mängd, utan en samlad bedömning av om brottet skett i större omfattning, avsett " +
      "en särskilt stor mängd eller varit av särskilt farlig/hänsynslös art - kravet på " +
      "mängd är lägre ju farligare preparatet är. Anger ungefärliga mängdriktmärken " +
      "(med hänvisning till SvJT 2013 s. 53 och NJA 1997 s. 193): cannabis ca 5 kg, " +
      "amfetamin/mefedron ca 500 g, ecstasy ca 5 000 tabletter, kokain ca 100 g, " +
      "heroin - som farligast - redan vid ca 50 g.",
    brottstyper: ["grovt_narkotikabrott"],
    granskningsdjup: "fulltext",
  },
  {
    // Fyller den tidigare tomma doktrin-luckan för synnerligen grovt narkotikabrott (0
    // förklarande källor). Tunnare innehåll än föregående post - handlar mest om
    // häktningsavdrag - men bekräftar straffskalan (6-10 år) och att den gäller oavsett
    // frigivning i väntan på dom.
    id: "lawline-straff-synnerligt-grovt-narkotikabrott",
    kalla: "Lawline",
    titel: "Straff vid synnerligt grovt narkotikabrott",
    kalla_url: "https://lawline.se/answers/straff-vid-synnerligt-grovt-narkotikabrott",
    sammanfattning:
      "Bekräftar straffskalan för synnerligen grovt narkotikabrott (6-10 år, 3 § " +
      "narkotikastrafflagen) och klargör att den tillämpas fullt ut även om den " +
      "misstänkte släppts ur häkte i väntan på dom - häktningstiden räknas i så fall av " +
      "från det slutliga straffet, men straffskalan i sig påverkas inte.",
    brottstyper: ["synnerligen_grovt_narkotikabrott"],
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2025s1114",
    kalla: "Högsta domstolen",
    titel: "\"Bilbesiktarens mutbrott\" (NJA 2025 s. 1114)",
    kalla_url: "https://lagen.nu/dom/nja/2025s1114",
    sammanfattning:
      "Tretton mutbrott bedömdes som grova delvis för att de upprepades. HD: då kan " +
      "rabatten bli större, så att upprepningen inte räknas två gånger. Varje brott " +
      "var värt 6 månader. Samlat: fängelse 1 år 4 månader.",
    brottstyper: [],
    granskningsdjup: "fulltext",
  },
  {
    id: "rh-2024-12",
    kalla: "Svea hovrätt",
    titel: "Nyupptäckt brott efter friande dom (RH 2024:12)",
    kalla_url: "https://lagen.nu/dom/rh/2024:12",
    sammanfattning:
      "En man friades i tingsrätten, dömdes sedan för andra brott och fälldes till " +
      "slut i hovrätten för det första. Hovrätten valde det alternativ som var bäst " +
      "för honom: brottet räknades som nyupptäckt och fick rabatt mot den andra " +
      "domen (34 kap. 2 § BrB). Grovt vapenbrott gav 1 år 6 månader.",
    brottstyper: [],
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-1995s711",
    kalla: "Högsta domstolen",
    titel: "Straff i skilda domar (NJA 1995 s. 711)",
    kalla_url: "https://lagen.nu/dom/nja/1995s711",
    sammanfattning:
      "En man fick först fängelse för rån och sedan fängelse för tretton olovliga " +
      "körningar i en egen dom. HD ändrade i efterhand straffet för körningarna till " +
      "90 dagsböter, bland annat för att han hade slutat med droger och skött sig. " +
      "OBS: äldre dom. Reglerna om straffmätning och påföljd har ändrats sedan dess.",
    brottstyper: [],
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-1990s315",
    kalla: "Högsta domstolen",
    titel: "Inbrott i bostad som ett brott (NJA 1990 s. 315)",
    kalla_url: "https://lagen.nu/dom/nja/1990s315",
    sammanfattning:
      "En man krossade ett fönster och tog sig in i en okänd kvinnas lägenhet. Det " +
      "var också skadegörelse och egenmäktigt förfarande, men HD dömde för ett enda " +
      "brott: grovt hemfridsbrott. Påföljden blev villkorlig dom och 25 dagsböter. " +
      "OBS: äldre dom. Reglerna om straffmätning och påföljd har ändrats sedan dess.",
    brottstyper: [],
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2007s557",
    kalla: "Högsta domstolen",
    titel: "Två åtal för samma narkotika (NJA 2007 s. 557)",
    kalla_url: "https://lagen.nu/dom/nja/2007s557",
    sammanfattning:
      "En man åtalades två gånger för narkotika som han hade tagit emot vid ett och " +
      "samma tillfälle. HD: det var samma gärning, även om åtalen gällde olika " +
      "sorter och mängder och en del senare flyttades. Det andra åtalet fick därför " +
      "inte prövas.",
    brottstyper: [],
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2006s582",
    kalla: "Högsta domstolen",
    titel: "Avtjänad tid måste räknas av (NJA 2006 s. 582)",
    kalla_url: "https://lagen.nu/dom/nja/2006s582",
    sammanfattning:
      "En man hade skyddstillsyn med 3 månaders fängelse. När nya brott lades till " +
      "fick han 1 år 8 månader för allt, utan att domstolarna räknade av det han " +
      "redan hade avtjänat. HD ändrade domen i efterhand till 1 år 5 månader. OBS: " +
      "äldre dom. Reglerna om straffmätning och påföljd har ändrats sedan dess.",
    brottstyper: [],
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2020s734",
    kalla: "Högsta domstolen",
    titel: "Skattetillägg kan sänka straffet (NJA 2020 s. 734)",
    kalla_url: "https://lagen.nu/dom/nja/2020s734",
    sammanfattning:
      "En man dömdes för tre grova skattebrott och tre bokföringsbrott och fick " +
      "betala omkring 430 000 kr i skattetillägg. HD: när samma gärning ger både " +
      "straff och skattetillägg ska det beaktas vid straffmätningen. Straffvärdet " +
      "var något över 1 år och straffet blev 1 års fängelse.",
    brottstyper: [],
    granskningsdjup: "fulltext",
  },
  {
    id: "rh-2012-43",
    kalla: "Svea hovrätt",
    titel: "Så mycket sänkte skattetillägget straffet (RH 2012:43)",
    kalla_url: "https://lagen.nu/dom/rh/2012:43",
    sammanfattning:
      "En man dömdes för två skattebrott med ett samlat straffvärde på 4 månader. " +
      "Han hade betalat 400 000 kr i skattetillägg. Hovrätten drog av 1 månad: " +
      "villkorlig dom med 100 timmars samhällstjänst, där fängelse annars hade " +
      "blivit 3 månader.",
    brottstyper: [],
    granskningsdjup: "fulltext",
  },
  {
    id: "rh-2009-94",
    kalla: "Hovrätten för Västra Sverige",
    titel: "Två årsredovisningar är två brott (RH 2009:94)",
    kalla_url: "https://lagen.nu/dom/rh/2009:94",
    sammanfattning:
      "En man lämnade inte årsredovisningen i tid för två olika räkenskapsår. " +
      "Hovrätten: varje räkenskapsår är ett eget bokföringsbrott, och inget av dem " +
      "var ringa. Påföljden blev villkorlig dom och 40 dagsböter (tingsrätten: 80 " +
      "dagsböter för ringa brott). OBS: äldre dom. Reglerna om straffmätning och " +
      "påföljd har ändrats sedan dess.",
    brottstyper: [],
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2004s176",
    kalla: "Högsta domstolen",
    titel: "Likgiltighetsuppsåt (NJA 2004 s. 176)",
    kalla_url: "https://lagen.nu/dom/nja/2004s176",
    sammanfattning:
      "HD förklarar uppsåtets nedre gräns. Gärningsmannen ska ha insett risken och " +
      "dessutom varit likgiltig inför att följden inträffar. Att bara ta en risk " +
      "räcker inte, och den som litar på att det går bra har inte uppsåt. Mycket hög " +
      "insedd sannolikhet räcker normalt som bevis.",
    brottstyper: [],
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-1999s561",
    kalla: "Högsta domstolen",
    titel: "Mened och samhällstjänst (NJA 1999 s. 561)",
    kalla_url: "https://lagen.nu/dom/nja/1999s561",
    sammanfattning:
      "Mened ger normalt fängelse på grund av brottets art, men hur starkt det väger " +
      "beror på omständigheterna. En 16-åring som ljugit av rädsla fick villkorlig " +
      "dom med samhällstjänst. Den 20-årige anstiftaren fick skyddstillsyn med " +
      "samhällstjänst. OBS: äldre dom. Reglerna om straffmätning och påföljd har " +
      "ändrats sedan dess.",
    brottstyper: [],
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2015s1024",
    kalla: "Högsta domstolen",
    titel: "\"28:3-fängelset\" (NJA 2015 s. 1024)",
    kalla_url: "https://lagen.nu/dom/nja/2015s1024",
    sammanfattning:
      "En 18-åring fick skyddstillsyn med 3 månaders fängelse i stället för 1 års " +
      "fängelse. HD: kombinationen är främst till för unga och kan användas när " +
      "alternativet är fängelse i ungefär 1 år till 1 år 6 månader. Straffet efter " +
      "avdrag för ungdom avgör om fängelse är utgångspunkten.",
    brottstyper: [],
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-1994s143",
    kalla: "Högsta domstolen",
    titel: "Småbrott före en lång dom (NJA 1994 s. 143)",
    kalla_url: "https://lagen.nu/dom/nja/1994s143",
    sammanfattning:
      "En man dömd till 4 års fängelse åtalades för snatteri, olovligt brukande och " +
      "grovt rattfylleri från tiden före domen. HD: brotten saknade nämnvärd " +
      "betydelse vid sidan av den tidigare domen, som fick gälla även dem. OBS: äldre " +
      "dom. 34 kap. brottsbalken har ändrats sedan dess.",
    brottstyper: [],
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2012s1038",
    kalla: "Högsta domstolen",
    titel: "Avdrag för långsam handläggning (NJA 2012 s. 1038)",
    kalla_url: "https://lagen.nu/dom/nja/2012s1038",
    sammanfattning:
      "HD: ett års dröjsmål hos polis, åklagare eller domstol motsvarar ungefär en " +
      "månads fängelse, ofta mer vid allvarliga brott. Avdraget ska redovisas öppet " +
      "och hållas isär från lindring för att brottet är gammalt. En smugglare med " +
      "straffvärdet 10 månader fick först 7 och sedan 4 månader.",
    brottstyper: [],
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2016s95",
    kalla: "Högsta domstolen",
    titel: "\"Förarprovet\" (NJA 2016 s. 95)",
    kalla_url: "https://lagen.nu/dom/nja/2016s95",
    sammanfattning:
      "En man gjorde körprov åt en annan med dennes legitimation. HD: om ett brott är " +
      "grovt avgörs främst av de yttre omständigheterna, men även syftet kan väga " +
      "tungt. Missbruket av urkund var grovt med straffvärde 4 månader. Med två andra " +
      "brott blev det sammanlagt 6 månader: villkorlig dom och dagsböter.",
    brottstyper: [],
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2000s195",
    kalla: "Högsta domstolen",
    titel: "Artbrott med sex månaders straffvärde (NJA 2000 s. 195)",
    kalla_url: "https://lagen.nu/dom/nja/2000s195",
    sammanfattning:
      "Grovt bokföringsbrott med straffvärde 6 månader. HD: vid artbrott på den nivån " +
      "krävs alldeles särskilda skäl för villkorlig dom med samhällstjänst. " +
      "Fängelsestraffet stod fast. En domare var skiljaktig. OBS: äldre dom. Reglerna " +
      "om straffmätning och påföljd har ändrats sedan dess.",
    brottstyper: [],
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2016s553",
    kalla: "Högsta domstolen",
    titel: "\"Pistolen på Tellusgatan\" (NJA 2016 s. 553)",
    kalla_url: "https://lagen.nu/dom/nja/2016s553",
    sammanfattning:
      "En drogpåverkad man bar en laddad pistol på allmän plats. Straffvärdet var 1 " +
      "år 2 månader, och det ringa narkotikabrottet höjde det inte nämnvärt. HD drog " +
      "av 4 månader för den skyddstillsyn han hunnit genomföra: fängelse 10 månader. " +
      "OBS: straffen för vapenbrott har skärpts sedan dess.",
    brottstyper: [],
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2016s859",
    kalla: "Högsta domstolen",
    titel: "\"Flyttkartongen\" (NJA 2016 s. 859)",
    kalla_url: "https://lagen.nu/dom/nja/2016s859",
    sammanfattning:
      "En man transporterade 133 000 enheter dopningsmedel mot 5 000 kr. HD: mängden " +
      "är bara en faktor, och dopningsbrott bedöms mildare än narkotikabrott. Brottet " +
      "var grovt med straffvärde 8 månader. Påföljden blev skyddstillsyn med 1 månads " +
      "fängelse.",
    brottstyper: [],
    granskningsdjup: "fulltext",
  },
  {
    id: "nja-2001s464",
    kalla: "Högsta domstolen",
    titel: "Vapensmuggling: ett eller två brott (NJA 2001 s. 464)",
    kalla_url: "https://lagen.nu/dom/nja/2001s464",
    sammanfattning:
      "En man tog in en laddad pistol genom tullens gröna filter. HD: innehavet ingår " +
      "i smugglingen och ger inget eget vapenbrott, men gör smugglingen grov. Brottet " +
      "är fullbordat redan när man går in i det gröna filtret. Fängelse 6 månader. " +
      "OBS: äldre dom. Reglerna om straffmätning och påföljd har ändrats sedan dess.",
    brottstyper: [],
    granskningsdjup: "fulltext",
  },
];
