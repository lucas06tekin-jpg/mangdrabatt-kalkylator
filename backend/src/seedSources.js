// Manuellt verifierade källor, insamlade 2026-09-03.
//
// Kategori A (REFERENSDOMAR): varje post är kontrollerad genom att den faktiska domstexten
// (via lagen.nu) eller ett officiellt pressmeddelande (domstol.se) har lästs innan den lades
// till här. Sammanfattningarna är egenformulerade - inga citat ur domarna.
// autoUppdateras=true innebär att scraper.js periodiskt kontrollerar att URL:en fortfarande
// svarar (lagen.nu och domstol.se tillåter detta enligt deras robots.txt).
// Ett enda undantag: verifieringsstatus "manuell_nyhetsartikel" markerar en post där varken
// domstexten eller ett domstolspressmeddelande gick att hitta/läsa - bara en lokaltidnings
// referat, utan målnummer. Används bara för brottstyper där ingen bättre källa hittats
// trots upprepade riktade sökningar (se README för sökhistoriken).
//
// Kategori B (FÖRKLARANDE KÄLLOR): Lawline-artiklar. VIKTIGT: lawline.se/robots.txt nekar
// uttryckligen "ClaudeBot" (även om User-agent: * tillåter allt). Dessa poster är därför
// manuellt granskade en gång och auto_uppdateras=false - scraper.js rör aldrig lawline.se.
// Om innehållet behöver verifieras på nytt måste det göras manuellt av en människa.

export const REFERENSDOMAR = [
  {
    id: "NJA 2008 s. 359",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2008s359",
    domstol: "Högsta domstolen (mål B 1735-07, 2008-03-20)",
    brott_sammanfattning:
      "Två tilltalade dömda för en grov stöld och omkring 34–35 fall av stöld (bildelar, " +
      "båtmotorer, två inbrott varav ett med stöld av vapen), begångna 2004–2005.",
    straffvarde_text:
      "Sammantaget straffvärde motsvarande drygt ett års fängelse. Påföljden bestämdes dock " +
      "till skyddstillsyn med samhällstjänst 180 timmar, med hänsyn till bl.a. frivilligt " +
      "erkännande och skadestånd.",
    brottstyper: ["grov_stold", "stold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
    autoUppdateras: true,
  },
  {
    id: "NJA 2016 s. 1143",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2016s1143",
    domstol: "Högsta domstolen (mål B 3380-16)",
    brott_sammanfattning:
      "24 fall av stöld (systematisk stöld av handbagage från tågresenärer), 26 fall av " +
      "bedrägeri med stulet bankkort (ca 265 800 kr, åtalat enligt 9 kap. 1 § andra " +
      "stycket BrB - ordinarie bedrägeri, ej grovt) samt narkotikainnehav.",
    straffvarde_text:
      "Påföljd: fängelse 2 år 3 månader. HD prövade om de upprepade stölderna skulle " +
      "rubriceras som grov stöld och fann att ordinarie stöld var korrekt rubricering trots " +
      "det systematiska tillvägagångssättet. Bedrägerirubriceringen (ordinarie, ej grovt) " +
      "var inte tvistig i målet.",
    brottstyper: ["stold", "bedrageri"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
    autoUppdateras: true,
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
      "Varje enskild stöld värderades till ca 6 månaders straffvärde. Med tillämpning av " +
      "asperationsprincipen bestämdes det sammantagna straffvärdet till ca 1 år 8 månader; " +
      "hovrätten satte påföljden till fängelse 1 år 4 månader (tingsrättens 3 år sänktes). " +
      "Domen betonar att asperationsprincipen ska ges tydligt genomslag vid upprepad, " +
      "likartad brottslighet – sannolikt den mest direkt relevanta domen för denna kalkylator.",
    brottstyper: ["grov_stold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
    autoUppdateras: true,
  },
  {
    id: "RH 2006:49",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2006:49",
    domstol: "Hovrätten över Skåne och Blekinge (mål B 2080-05)",
    brott_sammanfattning:
      "Stöld, tre fall av grov stöld (inbrott, 20 000–50 000 kr vardera), ytterligare stöld " +
      "av båt/gods (ca 50 000 kr), olovlig körning och narkotikainnehav.",
    straffvarde_text:
      "Sammantaget straffvärde bedömt till drygt ett år. Tingsrätten dömde till 10 månaders " +
      "fängelse; hovrätten skärpte till 13 månader med hänsyn till tidigare belastning.",
    brottstyper: ["stold", "grov_stold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
    autoUppdateras: true,
  },
  {
    id: "NJA 2019 s. 951",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2019s951",
    domstol: "Högsta domstolen (mål B 6140-18, 2019-12-10)",
    brott_sammanfattning:
      "Gränsdragningsmål, INTE ett exempel på flerfaldighetsbedömning: enstaka stöld av " +
      "varor värda 1 142 kr. HD satte då gränsen mellan ringa stöld och stöld vid ett " +
      "tillgripet värde om 1 250 kr.",
    straffvarde_text:
      "Gränsvärdet 1 250 kr gällde fram till att det höjdes genom NJA 2025:67 (se nedan). " +
      "Relevant för att klassificera varje enskilt brott innan mängdrabatt beräknas.",
    brottstyper: ["ringa_stold", "stold"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
    autoUppdateras: true,
  },
  {
    id: "NJA 2025:67",
    kalla: "domstol.se (pressmeddelande)",
    kalla_url:
      "https://www.domstol.se/nyheter/2025/10/vardegransen-mellan-stold-och-ringa-stold-vid-butikstillgrepp-har-bestamts-till-1-500-kr/",
    domstol: "Högsta domstolen (mål B 712-25)",
    brott_sammanfattning:
      "Gränsdragningsmål, INTE ett exempel på flerfaldighetsbedömning: två separata " +
      "butikstillgrepp (1 311 kr och 1 250 kr). HD höjde gränsen mellan ringa stöld och " +
      "stöld till 1 500 kr (inflationsjustering av NJA 2019 s. 951).",
    straffvarde_text:
      "Gränsvärdet 1 500 kr är aktuell gällande rätt (2026). OBS: endast domstol.se:s " +
      "pressmeddelande har lästs här, inte hela HD-domens fulltext.",
    brottstyper: ["ringa_stold", "stold"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_pressmeddelande",
    autoUppdateras: true,
  },
  {
    id: "RH 2021:17",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2021:17",
    domstol: "Hovrätten för Västra Sverige (mål B 4725-21, 2021-09-07)",
    brott_sammanfattning:
      "Enstaka brott, INTE ett flerfaldighetsexempel - men det enda verifierbara avgörandet " +
      "om inbrottsstöld: en kvinna utgav sig falskt för att vara vikarierande " +
      "hälsocentralspersonal, tog sig in på ett äldreboende och stal sex oskrapade lotter " +
      "(värda 180 kr) från en rullstolsburen boende.",
    straffvarde_text:
      "Hovrätten satte ned tingsrättens straff från 1 år 6 månader till 1 år 3 månaders " +
      "fängelse, med hänsyn till bl.a. offrets utsatta situation.",
    brottstyper: ["inbrottsstold"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
    autoUppdateras: true,
  },
  {
    id: "NJA 2024:2",
    kalla: "domstol.se (pressmeddelande)",
    kalla_url: "https://www.domstol.se/nyheter/2024/01/stold-i-bostad-bedoms-inte-som-grov/",
    domstol: "Högsta domstolen (mål B 7974-22, 2024-01-04) - även refererad som NJA 2024 s. 12",
    brott_sammanfattning:
      "Gränsdragningsmål (\"Pianobäraren\"), INTE ett flerfaldighetsexempel: en man som " +
      "hjälpte till att bära in ett piano hos en säljare tog tillfället att stjäla en " +
      "plånbok (ca 800 kr, bankkort, körkort) ur en jacka i hallen medan säljare och köpare " +
      "förhandlade i ett angränsande rum.",
    straffvarde_text:
      "HD klargjorde att kvalifikationsgrunden \"omedelbar närhet\" för grov stöld kräver " +
      "att saken fysiskt befinner sig nära offret vid tillgreppet, och att en enskild " +
      "kvalifikationsgrund inte automatiskt medför att brottet ska bedömas som grovt - en " +
      "helhetsbedömning krävs. Gärningen bedömdes som stöld (ej grovt); påföljd 5 månaders " +
      "fängelse. OBS: endast domstol.se:s pressmeddelande har lästs här, inte hela HD-domens " +
      "fulltext.",
    brottstyper: ["stold", "grov_stold"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_pressmeddelande",
    autoUppdateras: true,
  },
  {
    id: "NJA 2006 s. 524",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2006s524",
    domstol: "Högsta domstolen (mål B 391-06, 2006-09-13)",
    brott_sammanfattning:
      "Två ungdomar (17 och 15 år) snattade/stal under en eftermiddag i flera butiker i ett " +
      "köpcentrum i Lund - den ena i 8 butiker (ca 3 840 kr sammanlagt), den andra i 5 " +
      "butiker (ca 2 759 kr) plus ett håleribrott. I en butik vardera hade larmbrickor " +
      "avlägsnats och värdet var högre - dessa två tillfällen bedömdes som stöld, medan " +
      "övriga tillfällen (19-598 kr styck) bedömdes som ringa stöld (domen använder den " +
      "äldre beteckningen \"snatteri\" - samma brott, 8 kap. 2 § BrB, före 2017 års " +
      "namnbyte), trots att de ingick i samma \"snatteritur\".",
    straffvarde_text:
      "HD avvisade uttryckligen åklagarens argument att spreens sammanlagda värde skulle " +
      "styra rubriceringen av varje enskild gärning, satte straffvärdet per stöldbrott till " +
      "ca en månads fängelse (räknat som vuxen) och fastställde den gemensamma påföljden om " +
      "100 dagsböter. Det mest citerade avgörandet om hur en butikstursspree med både ringa " +
      "stöld och stöld ska hanteras vid gemensam straffmätning - åberopat i minst åtta " +
      "senare avgöranden och två regeringspropositioner.",
    brottstyper: ["ringa_stold", "stold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
    autoUppdateras: true,
  },
  {
    id: "RH 1998:101",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/1998:101",
    domstol: "Hovrätten över Skåne och Blekinge (mål B 712/97, 1998-02-16)",
    brott_sammanfattning:
      "5 fullbordade och 1 försök till stöld under en \"stöldrajd\" i ett köpcentrum i Malmö " +
      "- gärningsmannen tog varor från sex butiker under några timmar (bl.a. Åhléns, " +
      "Intersport, Hennes & Mauritz, samt ett försök där en larmbricka avlägsnats innan han " +
      "greps), sammanlagt värde över 8 000 kr. Flera enskilda tillgrepp låg under den " +
      "dåvarande värdegränsen för stöld, men hovrätten rubricerade ändå samtliga som stöld " +
      "(inte ringa stöld/snatteri) på grund av det systematiska, planerade tillvägagångssättet.",
    straffvarde_text:
      "OBS: äldre avgörande (1998) utan fängelsestraff att jämföra siffermässigt - påföljden " +
      "blev villkorlig dom och 80 dagsböter, ingen fängelsemånader-siffra. Tas med som en " +
      "renodlad flerfaldig \"stöld\"-dom utan komplicerande sidobrott, och som exempel på hur " +
      "ett systematiskt tillvägagångssätt kan motivera stöld-rubricering (i stället för ringa " +
      "stöld) av flera lågvärdestillgrepp - inte för sifferjämförelse av straffvärde.",
    brottstyper: ["stold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
    autoUppdateras: true,
  },
  {
    id: "NJA 2021 s. 970",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2021s970",
    domstol: "Högsta domstolen",
    brott_sammanfattning:
      "13 åtalade fall av grovt bedrägeri medelst urkundsförfalskning, begångna 2009-2014. " +
      "Tingsrätten friade helt; hovrätten dömde för 11 av de 13 fallen (2 hade preskriberats).",
    straffvarde_text:
      "Hovrätten satte det gemensamma straffvärdet för de 11 fallen till fängelse 2 år, men " +
      "påföljden blev villkorlig dom och 200 dagsböter med hänsyn till den mycket långa tid " +
      "som förflutit och den tilltalades allvarliga sjukdom. HD:s egen prövning gällde en " +
      "processfråga (rättegång i den tilltalades utevaro via sjukhustelefon), inte själva " +
      "straffmätningen. OBS: straffvärdet 2 år avser den äldre straffskalan för grovt " +
      "bedrägeri (lägre golv än dagens 1 år, som gäller sedan SFS 2026:1318).",
    brottstyper: ["grovt_bedrageri"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
    autoUppdateras: true,
  },
  {
    id: "RH 1993:201",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/1993:201",
    domstol: "Svea hovrätt (mål B 2736-93, 1993-11-19)",
    brott_sammanfattning:
      "En villkorligt frigiven man begick under en dryg månad 1993 en serie förmögenhetsbrott: " +
      "4 fall av bedrägeri/urkundsförfalskning (falska hyreskontrakt, bedrägligt kort-/" +
      "checkanvändande, ca 31 300 kr), 2 fall av grovt bedrägeri medelst urkundsförfalskning " +
      "(bl.a. hyra av telefon och bil för ca 15 000 kr), försök till bedrägeri, häleri, " +
      "förskingring samt olaga knivinnehav - 10 åtalspunkter totalt.",
    straffvarde_text:
      "OBS: äldre avgörande (1993). Påföljden blev fängelse 1 år, och den villkorliga " +
      "frigivningen förverkades till 4 månader. Exempel på hur bedrägeri och grovt bedrägeri " +
      "blandas med annan förmögenhetsbrottslighet (häleri, förskingring) i en och samma dom.",
    brottstyper: ["bedrageri", "grovt_bedrageri", "haleri"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
    autoUppdateras: true,
  },
  {
    id: "Svea hovrätt B 8808-25",
    kalla: "domstol.se (pressmeddelande)",
    kalla_url: "https://www.domstol.se/nyheter/2025/10/langa-fangelsestraff-for-aldringsbedragerier/",
    domstol: "Svea hovrätt (mål B 8808-25, 2025-10)",
    brott_sammanfattning:
      "Telefon-/sms-bedrägerier mot äldre (\"vishing\") - falska sms om påstådda beställningar " +
      "fick offren att ringa upp och luras att föra över pengar eller ge fjärråtkomst till sin " +
      "dator. Omkring 70 brottstillfällen sammanlagt, tre tilltalade; en av dem dömdes för ett " +
      "fullbordat bedrägeri, ett försök samt medhjälp till grovt bedrägeri i nio fall.",
    straffvarde_text:
      "Påföljder: fängelse 5 år 3 månader, 4 år 10 månader respektive 1 år 10 månader för de " +
      "tre tilltalade. OBS: endast domstol.se:s pressmeddelande har lästs här, inte hela " +
      "hovrättsdomens fulltext.",
    brottstyper: ["grovt_bedrageri"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_pressmeddelande",
    autoUppdateras: true,
  },
  {
    id: "RH 2021:25",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2021:25",
    domstol: "Göta hovrätt (mål B 864-21, 2021-04-29)",
    brott_sammanfattning:
      "Stöldgods från K.K. anträffades av polis vid fyra separata tillfällen/platser " +
      "(lägenheter) under oktober-november 2020, en del av godset spårat till samma " +
      "förbrott. Tingsrätten (Kalmar) dömde för tre fall av grovt häleri, ett fall av " +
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
    autoUppdateras: true,
  },
  {
    id: "RH 1995:249",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/1995:249",
    domstol: "Svea hovrätt (mål B 625-95, 1995-04-26)",
    brott_sammanfattning:
      "En estnisk medborgare dömd för fyra fall av grovt häleri - fyra stulna Volvo-bilar " +
      "(vardera värda ca 200 000-325 000 kr) omhändertagna dagar efter respektive stöld och " +
      "utförda via Arlanda mellan mitten av 1994 och tidigt 1995. En organiserad " +
      "exporthärva för stulna bilar, med fyra tydligt räknade brottstillfällen.",
    straffvarde_text:
      "Påföljd: fängelse 1 år 6 månader samt utvisning med tio års återreseförbud. " +
      "OBS: äldre avgörande (1995) - referatets huvudfråga rör utvisningsbedömningen, " +
      "men den underliggande fällande domen är genuint fyra räknade fall av grovt häleri.",
    brottstyper: ["grovt_haleri"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
    autoUppdateras: true,
  },
  {
    id: "RH 1993:130",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/1993:130",
    domstol: "Hovrätten för Västra Sverige (mål B 197-93, 1993-11-12)",
    brott_sammanfattning:
      "Dömd för grovt häleri \"av stor omfattning\" - upprepat förvärvande av stulna " +
      "datorer och laserskrivare under en tvåårsperiod (maj 1989-maj 1991), sammanlagt " +
      "värde 600 000-750 000 kr, med en egen vinning på ca 150 000 kr. En systematisk, " +
      "yrkesmässig häleriverksamhet bedömd som ett sammanhållet grovt brott.",
    straffvarde_text:
      "OBS: äldre avgörande (1993). Tingsrätten dömde till skyddstillsyn och " +
      "samhällstjänst; hovrätten fann brottet allvarligt nog för skyddstillsyn i " +
      "förening med fängelse men lät den ursprungliga påföljden bestå eftersom " +
      "samhällstjänsten redan fullgjorts. Ingen ren fängelsemånader-siffra att jämföra " +
      "mot, men ett tydligt exempel på yrkesmässig häleriverksamhet som grovt brott.",
    brottstyper: ["grovt_haleri"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
    autoUppdateras: true,
  },
  {
    id: "NJA 1994 s. 732",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1994s732",
    domstol: "Högsta domstolen (mål B 4446-94, 1994-12-22)",
    brott_sammanfattning:
      "Två tilltalade, vardera dömda för TVÅ fall av rån (bankrån) samt tillgrepp av " +
      "fortskaffningsmedel. HD underkände hovrättens grova rubricering - eftersom " +
      "attrapper användes och inget fysiskt våld förekom - och fastslog att en " +
      "tillräckligt kraftfull reaktion kan beslutas inom straffskalan för normalgraden " +
      "av rån, utan att gå upp i grovt rån.",
    straffvarde_text:
      "R.A.: fängelse 6 år (sänkt från tingsrättens 10 år). M.L.: fängelse 4 år. Ett " +
      "genuint flerfaldighetsexempel - två räknade rånbrott per tilltalad - men OBS: " +
      "1994 års avgörande, innan grovt råns minimistraff höjdes från 4 till 5 år " +
      "(prop. 2016/17:108, i kraft 2017-07-01). Citerat för sitt flerfaldighetsresonemang " +
      "kring rån av normalgraden, inte som facit för dagens exakta straffnivå.",
    brottstyper: ["ran"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
    autoUppdateras: true,
  },
  {
    id: "RH 2006:31",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2006:31",
    domstol: "Svea hovrätt (från Stockholms tingsrätt)",
    brott_sammanfattning:
      "Rån vid 13 tillfällen, försök till rån vid 2 tillfällen, och häleri - systematiska " +
      "väpnade rån mot ensamarbetande butikspersonal under en kort period. Ett tydligt " +
      "räknat flerfaldighetsexempel med många brottstillfällen av samma brottstyp.",
    straffvarde_text:
      "Tingsrätten (2005-09-09): fängelse 3 år. Hovrätten (2005-11-04) fördubblade till " +
      "fängelse 6 år, med hänvisning till systematiken, vapen-/knivhot mot utsatta " +
      "ensamarbetande målsägande och den tilltalades återfall under prövotid.",
    brottstyper: ["ran", "haleri"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
    autoUppdateras: true,
  },
  {
    id: "NJA 2025:12",
    kalla: "domstol.se (pressmeddelande)",
    kalla_url:
      "https://www.domstol.se/nyheter/2025/03/ett-fall-av-ran-har-ansetts-vara-av-mindre-allvarlig-art/",
    domstol: "Högsta domstolen (mål B 5428-24, 2025-03-13) - kallat \"Jackan\"",
    brott_sammanfattning:
      "Gränsdragningsmål, INTE ett flerfaldighetsexempel: en 18-åring hotade en " +
      "14-åring för att få hans jacka. HD tillämpade 8 kap. 5 § fjärde stycket BrB - " +
      "gärningen var, trots att den formellt uppfyllde rånrekvisiten, \"av mindre " +
      "allvarlig art\" (inget våld, verbalt hot utan tillhygge) och omklassificerades " +
      "därför till grov stöld i stället för rån.",
    straffvarde_text:
      "Straffvärde bedömt till fängelse 10 månader, reducerat till 6 månader för " +
      "ungdom. Påföljd: skyddstillsyn med 140 timmars samhällstjänst.",
    brottstyper: ["ran", "grov_stold"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_pressmeddelande",
    autoUppdateras: true,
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
      "Hovrättens bedömning: fängelse 4 år 6 månader. HD:s slutliga straffvärde för den " +
      "samlade brottsligheten: ca fängelse 6 år 6 månader.",
    brottstyper: ["grov_utpressning"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
    autoUppdateras: true,
  },
  {
    id: "RH 2018:44",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2018:44",
    domstol: "Svea hovrätt (mål B 3135-17, 2018-05-31)",
    brott_sammanfattning:
      "Gränsdragningsmål, INTE flerfaldighet: försök till utpressning vid ETT tillfälle. " +
      "Huvudfrågan var om en fordran på svart lön (odeklarerad arbetsinkomst) är av sådan " +
      "beskaffenhet att den är \"oerkänd\" av rättsordningen vid bedömning av " +
      "förmögenhetsöverföring - hovrätten fann att den inte var det, men att kravet ändå " +
      "riktades mot personen och därför utgjorde utpressning.",
    straffvarde_text:
      "F.T. och E.A.: straffvärde 6 månader vardera (fängelse). Medhjälparen S.D.: " +
      "straffvärde 3 månader, villkorlig dom med 100 timmars samhällstjänst.",
    brottstyper: ["utpressning"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
    autoUppdateras: true,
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
      "Hovrättens straffvärde: fängelse 2 år 6 månader. Utdömd påföljd: fängelse 9 " +
      "månader, kraftigt reducerad med hänsyn till betydande medverkan i utredningen.",
    brottstyper: ["grov_troloshet_mot_huvudman"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
    autoUppdateras: true,
  },
  {
    id: "NJA 2020 s. 564",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2020s564",
    domstol: "Högsta domstolen (mål B 5306-19, 2020-07-02) - \"Den utdragna misshandeln\"",
    brott_sammanfattning:
      "Flerfaldighetsexempel över tre brottsfamiljer samtidigt: synnerligen grov " +
      "misshandel (en utdragen gärning över en niodagarsperiod), misshandel av " +
      "normalgraden vid TRE separata tillfällen, skadegörelse och ringa narkotikabrott. " +
      "Allvarligt våld med bestående men för målsäganden.",
    straffvarde_text:
      "HD:s straffvärde för den samlade brottsligheten: strax under 5 år 6 månader. " +
      "Utdömd påföljd: fängelse 6 år (HD skärpte underinstansernas 4 år 6 månader).",
    brottstyper: ["synnerligen_grov_misshandel", "misshandel", "ringa_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
    autoUppdateras: true,
  },
  {
    id: "RH 2003:11",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2003:11",
    domstol: "Hovrätten för Västra Sverige (mål B 3138-02, 2002-08-30)",
    brott_sammanfattning:
      "Flerfaldighetsexempel OCH gränsdragningsmål: tre fall av misshandel vid separata " +
      "tillfällen mot en sammanboende. Hovrätten klassade samtliga tre som normalgraden - " +
      "varken ringa eller grovt - trots att våldet var av \"jämförelsevis begränsad " +
      "omfattning\": upprepningen och den nära relationen hindrade en ringa-klassning.",
    straffvarde_text: "Hovrättens straffvärde/påföljd: fängelse 4 månader.",
    brottstyper: ["misshandel", "ringa_misshandel"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
    autoUppdateras: true,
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
      "75 timmar plus dagsböter.",
    brottstyper: ["olaga_hot", "haleri"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
    autoUppdateras: true,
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
    straffvarde_text: "Påföljd: sluten ungdomsvård 2 år 6 månader (ung gärningsman).",
    brottstyper: ["grovt_olaga_hot"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_pressmeddelande",
    autoUppdateras: true,
  },
  {
    id: "RH 2005:57",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2005:57",
    domstol: "Hovrätten över Skåne och Blekinge (mål B 2168-05, 2005-10-26)",
    brott_sammanfattning:
      "Gränsdragningsmål/straffvärdesreferens, inte flerfaldighet: grovt narkotikabrott " +
      "vid ETT tillfälle (innehav av ca 1 982 g amfetamin, 93 g kokain och cannabis, " +
      "samt överlåtelse av 29 g amfetamin), plus grov olovlig körning. Hovrätten " +
      "tillämpade särskild restriktivitet vid bedömningen av ett tidigare återfall från " +
      "2003-2004, utan att skärpa straffet utöver brottslighetens eget straffvärde.",
    straffvarde_text: "Straffvärde och påföljd: fängelse 5 år 6 månader.",
    brottstyper: ["grovt_narkotikabrott"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
    autoUppdateras: true,
  },
  {
    id: "Hovrätten för Övre Norrland B 379-26",
    kalla: "domstol.se (pressmeddelande)",
    kalla_url: "https://www.domstol.se/nyheter/2026/07/dom-i-mal-om-synnerligen-grovt-narkotikabrott-m-m/",
    domstol: "Hovrätten för Övre Norrland (mål B 379-26, publicerad 2026-07-17) - " +
      "\"Dalen-nätverket\"",
    brott_sammanfattning:
      "Gränsdragningsmål/straffvärdesreferens för den högsta graden: organiserad " +
      "narkotikaförsäljning kopplad till ett kriminellt nätverk. Hovrätten klassade " +
      "brottsligheten som synnerligen grovt narkotikabrott med hänvisning till " +
      "\"verksamhetens organisation och brottslighetens farlighet och hänsynslöshet\" - " +
      "trots att den hanterade mängden narkotika ensam inte hade räckt för den graden. " +
      "En av de tre dömdes även för försök till grov utpressning.",
    straffvarde_text:
      "Påföljd: fängelse 8 år (en tilltalad) respektive 7 år (två tilltalade).",
    brottstyper: ["synnerligen_grovt_narkotikabrott", "grov_utpressning"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_pressmeddelande",
    autoUppdateras: true,
  },
  {
    id: "HD B 8157-25 (2026-05-08)",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/hd/B8157-25/2026-05-08",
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
    autoUppdateras: true,
  },
  {
    id: "RH 2005:6",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2005:6",
    domstol: "Hovrätten för Övre Norrland (mål B 1018-03, 2004-09-22)",
    brott_sammanfattning:
      "Straffvärdesreferens, INTE ett flerfaldighetsexempel (åtalat och dömt som ett " +
      "sammanhängande brott, inte flera separata brott): två makar utnyttjade under " +
      "1997-2000 en 76-årig änkas oförstånd, beroendeställning och tilltagande åldersdemens " +
      "till att via en rad rättshandlingar (fullmakter, testamente, gåvobrev, skenköp) " +
      "tillägna sig hennes samlade tillgångar om ca 3,3 miljoner kr.",
    straffvarde_text:
      "Hovrätten dömde för ocker, grovt brott, till fängelse 2 år respektive 1 år - det " +
      "enda verifierade avgörandet i denna kalkylator för grovt ocker, som annars helt " +
      "saknar referensdomar.",
    brottstyper: ["grovt_ocker"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
    autoUppdateras: true,
  },
  {
    id: "NJA 1986 s. 374",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1986s374",
    domstol: "Högsta domstolen (mål B 1083-83, 1986-07-01) - \"De stulna silverföremålen\"",
    brott_sammanfattning:
      "Gränsdragningsmål mellan häleri och häleriförseelse, INTE ett flerfaldighetsexempel: " +
      "en inköpare på en metallhandel köpte ett parti stulna antika silverföremål (museigods) " +
      "för 1 300 kr - klart under det verkliga värdet - utan att närmare undersöka säljarens " +
      "åtkomst.",
    straffvarde_text:
      "HD fann att köparen haft \"skälig anledning antaga\" att godset var stulet (jfr det " +
      "uppsåtskrav som gäller för häleri), men inte styrkt faktisk vetskap - gärningen " +
      "bedömdes därför som häleriförseelse, inte häleri. Påföljd: 60 dagsböter.",
    brottstyper: ["haleriforseelse"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
    autoUppdateras: true,
  },
  {
    id: "RH 2011:64",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/rh/2011:64",
    domstol: "Hovrätten för Nedre Norrland (mål B 798-11, 2011-12-06)",
    brott_sammanfattning:
      "Straffvärdesreferens, INTE ett flerfaldighetsexempel (ett enda, mycket allvarligt " +
      "tillfälle): en man tilldelade ett tvåårigt barn flera slag i ansiktet och kastade " +
      "henne i golvet flera gånger, vilket orsakade skallbensbrott och hjärnblödning. Det " +
      "enda verifierade avgörandet i denna kalkylator för grov misshandel, som annars helt " +
      "saknar referensdomar.",
    straffvarde_text:
      "OBS, kraftigt nedsatt av två billighetsskäl - representerar INTE ett typiskt " +
      "straffvärde för grov misshandel: hovrätten satte straffvärdet till \"något under tre " +
      "års fängelse\", men satte påföljden till fängelse 2 år efter att ha beaktat dels att " +
      "gärningsmannen haft starkt nedsatt förmåga att kontrollera sitt handlande (29 kap. " +
      "3 § 1 st. 2 p. BrB), dels att han frivilligt angett sig själv till sin terapeut och " +
      "sedan polisen (29 kap. 5 § 1 st. 3 p. BrB).",
    brottstyper: ["grov_misshandel"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
    autoUppdateras: true,
  },
  {
    id: "NJA 2018 s. 767",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2018s767",
    domstol: "Högsta domstolen (mål B 2678-18, 2018-10-10) - \"Rånet i guldsmedsbutiken\"",
    brott_sammanfattning:
      "Gränsdragningsmål mellan rån och grovt rån, INTE ett flerfaldighetsexempel: två " +
      "gärningsmän hotade en butiksinnehavare med att döda hans dotter om han inte öppnade " +
      "kassaskåpet, misshandlade honom (slag, sparkar, kvävningsgrepp) och hotade med en " +
      "(oladdad) startpistol.",
    straffvarde_text:
      "Trots det mycket allvarliga våldet och hotet fann HD att gärningen INTE nådde upp " +
      "till grovt rån (kräver livsfarligt våld/hot eller synnerlig råhet) - hovrättens dom " +
      "för grovt rån (5 år) ändrades till rån av normalgraden, med straffvärde/påföljd " +
      "fängelse 4 år 8 månader. Visar att ribban för grovt rån ligger högt även vid " +
      "flermannaöverfall med dödshot.",
    brottstyper: ["ran", "grovt_ran"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
    autoUppdateras: true,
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
    autoUppdateras: true,
  },
  {
    id: "NJA 1994 s. 480",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/1994s480",
    domstol: "Högsta domstolen (mål B 1156-92, 1994-07-12)",
    brott_sammanfattning:
      "Straffvärdesreferens, INTE ett flerfaldighetsexempel (ett enda tillfälle): en man tog " +
      "ut 46 000 kr som av misstag hade satts in på hans vilande bolags postgirokonto, och " +
      "behöll pengarna i två månader trots vetskap om felet. Det enda verifierade " +
      "avgörandet i denna kalkylator för olovligt förfogande, som annars helt saknar " +
      "referensdomar.",
    straffvarde_text:
      "HD fastställde hovrättens dom: villkorlig dom (utan bötesstraff, med hänsyn till " +
      "svarandens ekonomiska situation). Domen är främst känd för sitt principiella " +
      "uttalande om att pengar på ett bankkonto kan vara i \"besittning\" i brottsbalkens " +
      "mening - avgörande för att olovligt förfogande överhuvudtaget var tillämpligt.",
    brottstyper: ["olovligt_forfogande"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
    autoUppdateras: true,
  },
  {
    id: "NJA 2011 s. 675",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2011s675",
    domstol: "Högsta domstolen (mål B 2613-11, 2011-10-21)",
    brott_sammanfattning:
      "Gränsdragningsmål, INTE ett flerfaldighetsexempel: hovrätten dömde en kvinna för " +
      "grovt narkotikabrott/grov narkotikasmuggling i åtta fall (sammanlagt 347,7 gram " +
      "MDPV, beställt från Kina i åtta leveranser) till fängelse 7 år, med ett rent " +
      "mängdresonemang. HD fann att den etablerade mängdtabellen för denna syntetiska " +
      "drog byggde på en överskattning av dess farlighet och nedgraderade samtliga åtta " +
      "fall till narkotikabrott/narkotikasmuggling av NORMALGRADEN i stället.",
    straffvarde_text:
      "Straffvärdet/påföljden för den samlade brottsligheten (de åtta fallen plus " +
      "ytterligare sex mindre poster) sänktes dramatiskt, från hovrättens 7 år till " +
      "fängelse 1 år. En tydlig påminnelse om att ribban för \"grovt\" narkotikabrott " +
      "inte är en ren mängdfråga - preparatets faktiska farlighet väger tyngre.",
    brottstyper: ["narkotikabrott", "grovt_narkotikabrott"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
    autoUppdateras: true,
  },
  {
    id: "NJA 2011 s. 466",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2011s466",
    domstol: "Högsta domstolen (mål B 2175-11, 2011-06-30) - \"Det grova överfallsrånet\"",
    brott_sammanfattning:
      "Tre gärningsmän rånade en man på gatan och förde honom sedan till hans egen bostad, " +
      "där han under hotfulla och förnedrande former hölls frihetsberövad i närmare en " +
      "timme innan han bands, fick ögon och mun täckta och låstes in i en garderob. HD " +
      "fastställde att gärningen (metodisk, flera gärningsmän, förlängt händelseförlopp i " +
      "offrets eget hem) utgjorde grovt rån - ett tydligt motexempel till NJA 2018 s. 767 " +
      "ovan, som visar var gränsen faktiskt går uppåt. En av gärningsmännen (16 år vid " +
      "brottet) dömdes dessutom för rån i två fall, misshandel och ringa narkotikabrott.",
    straffvarde_text:
      "Den samlade brottslighetens straffvärde (grovt rån + rån i två fall + misshandel + " +
      "ringa narkotikabrott + olovligt knivinnehav) bedömdes motsvara fängelse 6 år för en " +
      "vuxen person. Eftersom gärningsmannen var 16 år vid brotten satte tingsrätten " +
      "(fastställt av HD) i stället tiden för sluten ungdomsvård till 1 år - en kvot på " +
      "ungefär en fjärdedel som stämmer väl med denna kalkylators egen ungdomsreduktions-" +
      "tabell för just 16 år (29 kap. 7 § BrB).",
    brottstyper: ["grovt_ran", "ran", "misshandel", "ringa_narkotikabrott"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_fulltext",
    autoUppdateras: true,
  },
  {
    id: "NJA 2000 s. 652",
    kalla: "lagen.nu",
    kalla_url: "https://lagen.nu/dom/nja/2000s652",
    domstol: "Högsta domstolen (mål B 5030-99, 2000-12-08)",
    brott_sammanfattning:
      "Gränsdragningsmål, INTE ett flerfaldighetsexempel (ett enda tillfälle): en man " +
      "köpte en stulen fritidsbåt med två utombordsmotorer (verkligt värde ca 350 000 kr) " +
      "för 100 000 kr av en okänd säljare, utan att skaffa några ägarhandlingar eller " +
      "kunna nå säljaren i efterhand. En andra referensdom för häleriförseelse, med ett " +
      "betydligt högre värde än NJA 1986 s. 374 ovan - visar att häleriförseelse inte är " +
      "begränsat till lågvärdesgods.",
    straffvarde_text:
      "HD fann att omständigheterna gav skälig anledning att anta att båten var stulen, " +
      "men att det inte var styrkt att köparen faktiskt insett detta - därför " +
      "häleriförseelse, inte häleri. Påföljd: 80 dagsböter. En skiljaktig justitieråd " +
      "ville döma för häleri.",
    brottstyper: ["haleriforseelse"],
    flerfaldighetsexempel: false,
    verifieringsstatus: "manuell_fulltext",
    autoUppdateras: true,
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
      "Påföljd: villkorlig dom utan bötesstraff - hovrätten avstod medvetet från " +
      "bötesstraffet (annars normalt vid villkorlig dom) med hänsyn till att VD:n redan " +
      "förlorat sin anställning utan ekonomisk kompensation till följd av åtalet. OBS: " +
      "endast domstol.se:s pressmeddelande har lästs här, inte hela hovrättsdomens " +
      "fulltext.",
    brottstyper: ["troloshet_mot_huvudman"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_pressmeddelande",
    autoUppdateras: true,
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
      "orelaterad dom (samma \"nyupptäckt brottslighet\"-mekanik som NJA 2009 s. 485 ovan) " +
      "- de 6 månaderna representerar alltså INTE det renodlade 26 kap. 2 §-resultatet.",
    brottstyper: ["inbrottsstold", "stold"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_nyhetsartikel",
    autoUppdateras: true,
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
      "En av elva män som dömdes i en större dom om våldsamt upplopp (Fridhemsplan, " +
      "Malmö/Djurgården-supportrar) dömdes därutöver, i en helt separat händelse " +
      "(MFF:s guldmatch mot Elfsborg i november 2023), för rån och grov misshandel - " +
      "han och medgärningsmän rånade maskerade kioskpersonal på en fotbollsarena på " +
      "ett flak folköl och misshandlade sedan två anställda som hämnd. Han dömdes " +
      "också för olovligt förfogande avseende två värmepumpar - ett konkret exempel " +
      "på flerfaldighet med tre helt olika brottstyper kombinerade.",
    straffvarde_text: "Påföljd för mannens samlade brottslighet: fängelse 2 år.",
    brottstyper: ["ran", "grov_misshandel", "olovligt_forfogande"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_pressmeddelande",
    autoUppdateras: true,
  },
  {
    id: "Stockholms tingsrätt B 2798-23",
    kalla: "domstol.se (pressmeddelande)",
    kalla_url: "https://www.domstol.se/nyheter/2023/04/kvinna-doms-for-utpressning-mot-riksdagsledamot/",
    domstol: "Stockholms tingsrätt (mål B 2798-23, 2023-04-04)",
    brott_sammanfattning:
      "Fyller luckan för flerfaldighet inom utpressning av NORMALGRADEN (fanns tidigare " +
      "bara ett gränsdragningsmål, RH 2018:44 ovan): en kvinna dömd för både fullbordad " +
      "utpressning och försök till utpressning - två separata brott - mot en " +
      "riksdagsledamot, genom hot om att polisanmäla denne för köp av sexuell tjänst och " +
      "hot om att publicera en bild av sexuell natur. Åklagaren yrkade grov utpressning, " +
      "men tingsrätten fann att brotten inte skulle bedömas som grova.",
    straffvarde_text:
      "Påföljd: skyddstillsyn med samhällstjänst, samt skyldighet att betala tillbaka " +
      "utbytet av brottsligheten.",
    brottstyper: ["utpressning"],
    flerfaldighetsexempel: true,
    verifieringsstatus: "manuell_pressmeddelande",
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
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
    autoUppdateras: true,
  },
];

export const FORKLARANDE_KALLOR = [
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
];
