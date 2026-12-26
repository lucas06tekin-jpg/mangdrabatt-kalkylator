// Argumentbanken till utkastet. Lagrummen är kontrollerade mot brottsbalken i lydelse
// t.o.m. SFS 2026:1976 (2026-12-23). Varje dom pekar på ett id i data/referensdomar.json eller
// data/forklarande-kallor.json - backend/test/dokument.test.js kontrollerar att alla finns.
//
// signaler/uteslut: söks per mening i de inlästa filerna (se hittaSignal i analys.js).
// auto(ctx): argumentet föreslås utan träff i filerna. ctx byggs i utkast.js.
// domar: [id, vad domen ger stöd för, ev. brottstyper som domen är begränsad till].
// mot: den invändning man bör räkna med. yrkande: vilket yrkande argumentet leder till.

export const GRUPPER = ['Skuld och rubricering', 'Straffvärdet', 'Lägre straff än straffvärdet', 'Påföljden'];

// Förnekande, men inte "förnekar inte", "förnekar hon inte" eller "har inte bestritt".
const FORNEKANDE = String.raw`(?<!(?<!\p{L})(?:inte|ej|aldrig)\s+)(?:förneka\p{L}*|(?<!\p{L})nekar|bestrid\p{L}*|bestritt)(?!\p{L}|\s+(?:(?!att\s)\p{L}+\s+)?(?:inte|ej)(?!\p{L}))`;

export const ARGUMENT = [
  {
    id: 'bevis', grupp: 0, rubrik: 'Åklagaren har inte bevisat gärningen', lagrum: '',
    signaler: new RegExp(FORNEKANDE, 'iu'),
    fakta: 'Beskriv vad som är omtvistat och vilken bevisning som brister.',
    text: 'Det är åklagaren som ska bevisa åtalet, och beviskravet är att det är ställt utom rimligt tvivel att den tilltalade har begått gärningen. Det gäller både vad som har hänt och den tilltalades uppsåt. Finns det en rimlig alternativ förklaring som utredningen inte utesluter ska åtalet ogillas i den delen.',
    domar: [
      ['NJA 2016 s. 763', 'Uppsåt att döda var inte styrkt. HD dömde därför för ett mindre allvarligt brott än mord.'],
      ['NJA 2023 s. 540', 'Det var inte visat att mannen deltagit i planering eller genomförande. Han dömdes som medhjälpare och inte som gärningsman.'],
      ['NJA 1986 s. 374', 'HD ogillade åtalet för häleri eftersom omständigheterna inte gav köparen skälig anledning att anta att föremålen var stulna.', ['haleriforseelse', 'haleri', 'grovt_haleri']],
      ['NJA 2013 s. 1130', 'HD friade eftersom det inte var visat att den beroende ställningen låg bakom överföringen av pengarna.', ['ocker', 'grovt_ocker']],
    ],
    mot: 'Åklagaren kan hävda att bevisningen räcker när den bedöms samlat. Gå igenom varje bevis för sig och visa vad det faktiskt styrker.',
  },
  {
    id: 'rubricering', grupp: 0, rubrik: 'Brottet ska bedömas mildare än åklagaren påstår', lagrum: '', yrkande: 'rubricering',
    auto: (ctx) => RUBRICERING.some((r) => r.typer.some((t) => ctx.typer.has(t))),
    fakta: 'Ange vilken åtalspunkt det gäller och vilka omständigheter som talar för den lägre graden.',
    text: 'Graden av ett brott avgörs efter en samlad bedömning av omständigheterna. Att en enskild omständighet talar för det grövre brottet är inte ensamt avgörande.',
    domar: [], // Hämtas ur RUBRICERING efter brottstyp.
    mot: 'Åklagaren kan peka på värde, våld, planering eller målsägandens utsatthet. Bemöt de omständigheterna var för sig och jämför med domarna ovan.',
  },
  {
    id: 'nodvarn', grupp: 0, rubrik: 'Den tilltalade försvarade sig', lagrum: '24 kap. 1 och 6 §§ samt 29 kap. 3 § BrB',
    signaler: /nödvärn|självförsvar|försvara(?:r|de|t)?(?: \p{L}+)? sig(?!\p{L})/iu,
    fakta: 'Beskriv angreppet och varför den tilltalade uppfattade det som pågående eller överhängande.',
    text: 'Den som möter ett påbörjat eller överhängande brottsligt angrepp har rätt till nödvärn. Gärningen är brottslig bara om den är uppenbart oförsvarlig. Även den som har gjort mer än vad som är tillåtet går fri om det var svårt att besinna sig. Om ansvar ändå anses föreligga är situationen en förmildrande omständighet.',
    domar: [['NJA 2012 s. 45', 'Att mannen kan ha trott sig vara angripen bidrog till ett lägre straffvärde.']],
    mot: 'Åklagaren kan hävda att angreppet var över eller att våldet var uppenbart oförsvarligt.',
  },
  {
    id: 'medverkan', grupp: 1, rubrik: 'Den tilltalade hade en underordnad roll', lagrum: '23 kap. 4 och 5 §§ BrB', yrkande: 'straffvarde',
    signaler: /medhjälp|(?:hålla|höll|hållit) vakt|körde bilen|skjutsa|blev ombedd|blivit ombedd|på uppdrag av|underordnad|mindre roll/iu,
    fakta: 'Beskriv vad den tilltalade gjorde och inte gjorde, vem som tog initiativet och vad den tilltalade fick för det.',
    text: 'Var och en ska bedömas efter det egna uppsåtet och den egna insatsen. Den som bara har främjat brottet är medhjälpare och inte gärningsman. Den som har medverkat endast i mindre mån får dömas till lindrigare straff än vad som är föreskrivet för brottet.',
    domar: [
      ['NJA 2006 s. 577', 'En man gick motvilligt med på att hålla vakt vid ett inbrott. Han dömdes för medhjälp till 80 dagsböter, alltså under minimistraffet.', ['ringa_stold', 'stold', 'grov_stold', 'inbrottsstold']],
      ['NJA 2023 s. 540', 'Att köra någon till eller från brottsplatsen är typiskt sett medhjälp.'],
      ['NJA 2006 s. 535', 'Straffet ska bestämmas efter vad var och en har gjort.'],
      ['NJA 2012 s. 144', 'En underordnad roll sänkte straffvärdet något.', ['narkotikabrott', 'narkotikabrott_forsaljning', 'grovt_narkotikabrott', 'synnerligen_grovt_narkotikabrott']],
    ],
    mot: 'Åklagaren kan hävda att redan närvaron gav stöd åt gärningsmannen, jämför NJA 2023 s. 177.',
  },
  {
    id: 'pressad', grupp: 1, rubrik: 'Den tilltalade pressades att medverka', lagrum: '23 kap. 5 § BrB', yrkande: 'straffvarde',
    signaler: /tvingades att|blev tvingad|hotades till|pressades|på grund av (?:en |sin |sina )?skuld/iu,
    fakta: 'Beskriv trycket, vem som utövade det och varför den tilltalade inte kunde säga nej.',
    text: 'Den som har förmåtts att medverka genom tvång, svek eller missbruk av sin ungdom, sitt oförstånd eller sin beroende ställning får dömas till lindrigare straff än vad som är föreskrivet för brottet.',
    domar: [],
    mot: 'Åklagaren kan hävda att den tilltalade kunde ha vänt sig till polisen eller avstått.',
  },
  {
    id: 'provokation', grupp: 1, rubrik: 'Gärningen föregicks av provokation', lagrum: '29 kap. 3 § första stycket 1 BrB', yrkande: 'straffvarde',
    signaler: /(?<!o)provoc|(?<!o)provokation|kränkande beteende|slog först|började bråk/iu,
    fakta: 'Beskriv vad som föregick gärningen och hur det påverkade den tilltalade.',
    text: 'Att brottet har föranletts av någon annans uppenbart kränkande beteende är en förmildrande omständighet som ska sänka straffvärdet.',
    domar: [['NJA 2025 s. 1203', 'Situationen hade trappats upp mot den tilltalades vilja. HD vägde in att den tilltalade inte ensam hade skapat situationen.']],
    mot: 'Åklagaren kan hävda att beteendet inte var uppenbart kränkande eller att reaktionen inte stod i proportion till det.',
  },
  {
    id: 'psyk', grupp: 1, rubrik: 'Nedsatt förmåga att kontrollera handlandet', lagrum: '29 kap. 3 § första stycket 2 BrB', yrkande: 'straffvarde',
    signaler: /psykisk\p{L}* (?:störning|sjukdom|ohälsa|funktionsnedsättning)|psykos|depression|(?<!\p{L})(?:adhd|add|autism)|neuropsykiatrisk|rättspsykiatrisk/iu,
    fakta: 'Beskriv diagnosen, hur den påverkade handlandet just vid gärningen och vilket intyg som styrker det.',
    text: 'Straffvärdet ska sänkas om den tilltalade till följd av en psykisk störning, sinnesrörelse eller någon annan orsak hade nedsatt förmåga att kontrollera sitt handlande. Om störningen är allvarlig ska rätten i första hand välja en annan påföljd än fängelse (30 kap. 6 § BrB).',
    domar: [
      ['NJA 2025 s. 1203', 'En neuropsykiatrisk funktionsnedsättning kan sänka straffvärdet när den har gjort det svårare att kontrollera handlandet. Straffvärdet halverades från 2 månader till 1 månad.'],
      ['NJA 2016 s. 763', 'Den tilltalades psykiska störning var förmildrande.', ['misshandel', 'grov_misshandel', 'synnerligen_grov_misshandel']],
    ],
    mot: 'Åklagaren kan hävda att gärningen var planerad och rationell. I NJA 2007 s. 180 hade en depression därför inte haft avgörande inflytande på brotten.',
  },
  {
    id: 'mognad', grupp: 1, rubrik: 'Bristande utveckling eller omdöme', lagrum: '29 kap. 3 § första stycket 3 BrB', yrkande: 'straffvarde',
    signaler: /omogen|bristande mognad|utvecklingsstörning|intellektuell funktionsnedsättning|lättledd/iu,
    fakta: 'Beskriv den tilltalades mognad och hur den hänger ihop med gärningen.',
    text: 'Att handlandet har stått i samband med den tilltalades bristande utveckling, erfarenhet eller omdömesförmåga är en förmildrande omständighet. Den gäller i alla åldrar och är något annat än ungdomsreduktionen.',
    domar: [['NJA 2002 s. 270', 'Straffet för en 20-åring sattes klart under det samlade straffvärdet på grund av ålder och bristande mognad.']],
    mot: 'Åklagaren kan hävda att sambandet mellan mognaden och gärningen inte är visat.',
  },
  {
    id: 'mangdrabatt', grupp: 1, rubrik: 'Straffvärdena ska inte läggas ihop fullt ut', lagrum: '26 kap. 2 § BrB', yrkande: 'straffvarde',
    auto: (ctx) => ctx.antalBrott > 1,
    fakta: '',
    text: (ctx) => `När någon döms för flera brott bestäms ett gemensamt straff efter den samlade brottslighetens straffvärde. Utgångspunkten är det allvarligaste brottet. Därefter läggs en ${ctx.andelsmodell ? 'del av vart och ett' : 'efter hand minskande del'} av de övriga brottens straffvärde till. Till sist kontrolleras att slutsumman är proportionerlig.`,
    domar: [
      ['nja-2019s238', 'HD beskriver metoden steg för steg.'],
      ['NJA 2008 s. 359', 'En grov stöld på 6 månader och ett trettiotal stölder motsvarade tillsammans något över 1 år.', ['ringa_stold', 'stold', 'grov_stold', 'inbrottsstold']],
      ['nja-2018s634', 'Nio brott på vardera 2–3 månader fick ett samlat straffvärde på 10 månader.'],
    ],
    mot: 'Åklagaren kan hävda att rabatten ska vara mindre eftersom brotten hålls samman av systematik och planering, jämför NJA 2025 s. 1167.',
  },
  {
    id: 'samband', grupp: 1, rubrik: 'Brotten hänger nära ihop', lagrum: '26 kap. 2 § BrB', yrkande: 'straffvarde',
    signaler: /vid samma tillfälle|i ett sammanhang|i (?:nära|omedelbart) (?:anslutning|samband)|i en följd|samma dag/iu,
    kraver: (ctx) => ctx.antalBrott > 1 || ctx.typer.size > 1,
    fakta: 'Beskriv hur brotten hänger ihop i tid, plats och syfte.',
    text: 'När flera brott överlappar varandra eller gäller samma händelse är det samlade straffvärdet lägre än annars. Rätten ska också pröva om en händelse alls ska räknas som flera brott. En försvårande omständighet som är gemensam för brotten får inte räknas fullt ut mer än en gång.',
    domar: [
      ['nja-2016s540', 'Brott på 10 och drygt 6 månader som gällde samma transaktioner stannade vid ett samlat straffvärde på 1 år.'],
      ['nja-2025s326', 'Rätten ska inte döma för flera brott om det ena redan har beaktats i det andra eller om resultatet blir orimligt.'],
      ['nja-2017s138', 'Samma försvårande omständighet får inte räknas fullt ut två gånger.'],
    ],
    mot: 'Åklagaren kan hävda att brotten skyddar olika intressen eller riktas mot olika personer.',
  },
  {
    id: 'ungdom', grupp: 2, rubrik: 'Den tilltalades ungdom ska sänka straffet', lagrum: '29 kap. 7 § BrB', yrkande: 'straffmatning',
    auto: (ctx) => ctx.ungdomsreduktion,
    fakta: '',
    text: (ctx) => (ctx.alder < 18
      ? 'För den som var under 18 år vid brottet ska ungdomen beaktas i skälig omfattning, med hänsyn till åldern och brottstypen. Rätten får då gå under minimistraffet. Fängelse får bara dömas ut om det finns synnerliga skäl (30 kap. 5 § BrB).'
      : 'För brott före den 10 september 2026 gäller den äldre regeln, där även den som var 18–20 år kan få lägre straff på grund av sin ungdom. Reduktionen är utesluten vid vissa allvarligare brott.'),
    domar: [
      ['NJA 2007 s. 636', 'En grov misshandel på cirka 16 månader för en vuxen motsvarade 4 månader för en 16-åring.', null, (ctx) => ctx.alder < 18],
      ['NJA 2009 s. 121', 'Ett rån på 2 år för en vuxen motsvarade 5 månader för en 15-åring.', null, (ctx) => ctx.alder < 18],
      ['NJA 2005 s. 690', 'Det krävs synnerliga skäl för fängelse för den som är under 18 år. Att ett andra brott tillkom ändrade inte det.', null, (ctx) => ctx.alder < 18],
      ['NJA 2022 s. 656', 'Det samlade straffvärdet 5 år sänktes till 2 år 6 månader för den som var drygt 18 år.', null, (ctx) => ctx.alder >= 18],
      ['NJA 2025:12', 'Straffvärdet 10 månader sänktes till 6 månader för den som var 18 år och 8 månader.', null, (ctx) => ctx.alder >= 18],
    ],
    mot: 'Domarna bygger på äldre regler. För brott från den 10 september 2026 är reduktionen mindre, och den gäller bara den som var under 18 år.',
  },
  {
    id: 'utredning', grupp: 2, rubrik: 'Den tilltalade har hjälpt utredningen', lagrum: '29 kap. 5 a § BrB', yrkande: 'straffmatning',
    signaler: /erkän(?:ner|t|nande)|erkände|berättade (?:själv|frivilligt|utförligt|tidigt)|medverka\p{L}* (?:till|i) utredningen/iu,
    uteslut: new RegExp(`erkän\\p{L}* (?:inte|ej)|inte erkän|${FORNEKANDE}`, 'iu'),
    fakta: 'Beskriv vilka uppgifter den tilltalade lämnade, när det skedde och vad de betydde för utredningen.',
    text: 'Rätten ska ta hänsyn till att den tilltalade har lämnat uppgifter som är av väsentlig betydelse för utredningen av brottet, eller av någon annans allvarligare brott. Vid särskilda skäl får straffet sättas under minimistraffet.',
    domar: [
      ['NJA 2021 s. 525', 'Den tilltalade berättade tidigt och utförligt. Straffet sänktes med 6 månader. HD uttalade att avdraget ska vara märkbart.'],
      ['NJA 2022 s. 1094', 'De tilltalade kontaktade själva polisen, och deras uppgifter var avgörande. Straffen sänktes med 2 år vardera.'],
      ['NJA 2023 s. 265', 'Uppgifter mot en medtilltalad och en hotbild till följd av dem sänkte straffet med 1 år 6 månader.'],
    ],
    mot: 'Ett erkännande räcker inte i sig. Uppgifterna måste ha haft väsentlig betydelse, och det bör framgå av förundersökningen.',
  },
  {
    id: 'angett', grupp: 2, rubrik: 'Den tilltalade angav sig själv', lagrum: '29 kap. 5 § första stycket 5 BrB', yrkande: 'straffmatning',
    signaler: /ang(?:av|ett|ivit) sig|anmäl(?:de|t) sig själv|kontakta(?:de|t) själva? polisen|ringde själv(?:a)? (?:till )?polisen/iu,
    fakta: 'Beskriv när och hur den tilltalade tog kontakt med polisen och vad polisen då kände till.',
    text: 'Att den tilltalade frivilligt har angett sig ska beaktas i skälig omfattning vid straffmätningen.',
    domar: [
      ['nja-2009s599', 'Mannen anmälde sig själv och avslöjade de andra. Ett samlat straffvärde på 7 år gav fängelse 3 år.'],
      ['NJA 2022 s. 1094', 'De tilltalade kontaktade själva polisen. Det var en del av skälen till att straffen sänktes.'],
    ],
    mot: 'Åklagaren kan hävda att den tilltalade redan var misstänkt och att angivelsen därför inte var frivillig.',
  },
  {
    id: 'ersatt', grupp: 2, rubrik: 'Den tilltalade har försökt gottgöra skadan', lagrum: '29 kap. 5 § första stycket 4 BrB', yrkande: 'straffmatning',
    signaler: /(?:har |hade )?ersatt (?:skada|målsägande|belopp|kostnad)|betala(?:t|de) tillbaka|återbetala|(?:lämna(?:t|de) tillbaka|återlämna)|kom(?:mit)? till rätta|bett om ursäkt/iu,
    uteslut: /(?:har|hade|har ännu) inte|ej återbetal/iu,
    fakta: 'Beskriv vad den tilltalade har betalat tillbaka, lämnat åter eller gjort för att begränsa skadan.',
    text: 'Rätten ska beakta att den tilltalade efter förmåga har försökt förebygga, avhjälpa eller begränsa skadliga verkningar av brottet.',
    domar: [
      ['NJA 2008 s. 359', 'Att de tilltalade själva hade berättat om brotten och ersatt skadorna bidrog till skyddstillsyn med samhällstjänst i stället för fängelse.'],
      ['NJA 2007 s. 180', 'Viljan att betala tillbaka var ett av skälen till att straffet sänktes.', ['bedrageri', 'grovt_bedrageri', 'troloshet_mot_huvudman', 'grov_troloshet_mot_huvudman']],
      ['RH 1993:130', 'Mannen medverkade till att mycket av godset kom till rätta. Påföljden blev skyddstillsyn med samhällstjänst.', ['haleri', 'grovt_haleri']],
    ],
    mot: 'Åklagaren kan hävda att godset kom till rätta genom polisens arbete och inte genom den tilltalade.',
  },
  {
    id: 'tid', grupp: 2, rubrik: 'Det har gått lång tid sedan brottet', lagrum: '29 kap. 5 § första stycket 3 BrB', yrkande: 'straffmatning',
    signaler: /lång(?:a|dragen)? handläggning|legat ohandlagd|dröjsmål|lång tid (?:har )?(?:gått|förflutit)/iu,
    auto: (ctx) => ctx.arSedanBrott >= 2,
    fakta: 'Ange när brottet begicks, när den tilltalade blev misstänkt och vilka uppehåll utredningen har haft.',
    text: 'Straffet ska sättas lägre om det har gått ovanligt lång tid sedan brottet begicks, i förhållande till brottets art. Den som är anklagad för brott har också rätt till rättegång inom skälig tid (artikel 6 i Europakonventionen).',
    domar: [
      ['NJA 2003 s. 414', 'Nära nio års handläggning halverade straffet, från 3 år till 1 år 6 månader.'],
      ['NJA 2023 s. 9', 'Lång handläggning var ett av skälen till att straffet blev 6 månader vid ett samlat straffvärde på 10 månader.'],
      ['NJA 2021 s. 970', 'Hovrätten valde villkorlig dom trots ett samlat straffvärde på 2 år, på grund av den långa tiden och allvarlig sjukdom.'],
    ],
    mot: 'Åklagaren kan hävda att tiden är normal för brottstypen eller beror på den tilltalade.',
  },
  {
    id: 'jobb', grupp: 2, rubrik: 'Den tilltalade förlorar sitt arbete', lagrum: '29 kap. 5 § första stycket 6 BrB', yrkande: 'straffmatning',
    signaler: /avsked(?:a|ande)|uppsagd|uppsägning|sagts upp|förlora(?:t|de|r) (?:sitt arbete|sin anställning|jobbet)/iu,
    fakta: 'Beskriv anställningen, varför den har upphört eller hotas och vad det betyder för den tilltalade.',
    text: 'Rätten ska beakta att den tilltalade på grund av brottet blir, eller kan antas bli, avskedad eller uppsagd eller får stora svårigheter i sin yrkesutövning.',
    domar: [
      ['NJA 2005 s. 661', 'Avskedandet sänkte straffet från 2 år 6 månader till 2 år, trots att mannen hade missbrukat sin anställning.'],
      ['RH 2015:26', 'Straffet sattes till 1 år 4 månader i stället för 1 år 8 månader eftersom kvinnan hade förlorat sin anställning.'],
      ['NJA 2023 s. 9', 'Förlorad anställning var ett av skälen till att straffet blev lägre än straffvärdet.'],
    ],
    mot: 'Åklagaren kan hävda att den tilltalade lätt kan få nytt arbete, eller att brottet riktades mot arbetsgivaren.',
  },
  {
    id: 'halsa', grupp: 2, rubrik: 'Ålder eller hälsa gör straffet oskäligt hårt', lagrum: '29 kap. 5 § första stycket 1 och 2 BrB', yrkande: 'straffmatning',
    signaler: /(?:allvarlig|svår|kronisk)\p{L}* (?:sjuk|sjukdom)|cancer|hjärtsvikt|rullstol|hög ålder|dålig hälsa/iu,
    uteslut: /psykisk/iu,
    fakta: 'Beskriv den tilltalades ålder, sjukdom eller skada och hur den påverkar ett fängelsestraff. Bifoga intyg.',
    text: 'Rätten ska beakta om den tilltalade på grund av hög ålder eller dålig hälsa skulle drabbas oskäligt hårt av straffet, eller själv har fått en allvarlig kroppsskada till följd av brottet.',
    domar: [['NJA 2021 s. 970', 'Allvarlig sjukdom var ett av skälen till att hovrätten valde villkorlig dom trots ett samlat straffvärde på 2 år.']],
    mot: 'Åklagaren kan hävda att vården går att ge i anstalt. I NJA 2017 s. 138 sänkte åldern 70 år inte ett kort fängelsestraff.',
  },
  {
    id: 'sanktion', grupp: 2, rubrik: 'Den tilltalade drabbas även på andra sätt', lagrum: '29 kap. 5 § första stycket 7 BrB', yrkande: 'straffmatning',
    signaler: /näringsförbud|företagsbot|sanktionsavgift|skattetillägg/iu,
    fakta: 'Ange vilken annan rättslig sanktion det gäller och vad den innebär.',
    text: 'Straffet ska sättas lägre om det annars skulle bli oproportionerligt strängt med hänsyn till andra rättsliga sanktioner till följd av brottet.',
    domar: [
      ['nja-2016s540', 'Näringsförbudet var ett av skälen till att straffet sattes till 10 månader vid ett samlat straffvärde på 1 år.'],
      ['NJA 2007 s. 180', 'Näringsförbud var ett av skälen till att straffet sänktes.'],
    ],
    mot: 'Åklagaren kan hävda att sanktionen är en normal följd av brottet.',
  },
  {
    id: 'hakte', grupp: 2, rubrik: 'Häktningstiden har varit ovanligt svår', lagrum: '29 kap. 5 § första stycket 8 BrB', yrkande: 'straffmatning',
    signaler: /restriktioner|isolerad|isolering/iu,
    fakta: 'Ange hur länge den tilltalade har varit häktad, med vilka restriktioner och hur det har påverkat hen.',
    text: 'Även andra omständigheter än de som räknas upp i lagen kan ge ett lägre straff. Ovanligt svåra häktningsförhållanden är en sådan omständighet.',
    domar: [['NJA 2021 s. 525', 'Straffet sänktes, utöver avdraget för medverkan i utredningen, för ovanligt svåra häktningsförhållanden.']],
    mot: 'Vanliga restriktioner räcker normalt inte. Visa vad som var ovanligt i just det här fallet.',
  },
  {
    id: 'villkorlig', grupp: 3, rubrik: 'Villkorlig dom räcker', lagrum: '30 kap. 4 och 7 §§ BrB', yrkande: 'villkorlig',
    signaler: /(?<!\p{L})ostraffad|(?:inte|ej) (?:är )?tidigare (?:dömd|straffad|lagförd)|förekommer (?:inte|ej) i (?:belastnings|misstanke)|samhällstjänst/iu,
    fakta: 'Beskriv den tilltalades sociala situation, arbete och bostad. Ange om den tilltalade samtycker till samhällstjänst.',
    text: 'Rätten ska fästa särskilt avseende vid omständigheter som talar för en lindrigare påföljd än fängelse. Villkorlig dom ska väljas när det saknas särskild anledning att befara nya brott. Att den tilltalade samtycker till samhällstjänst kan vara ett särskilt skäl för villkorlig dom i stället för fängelse.',
    domar: [
      ['NJA 2013 s. 654', 'Grovt häleri med ett straffvärde på 10 månader gav villkorlig dom och dagsböter i stället för fängelse.', ['haleri', 'grovt_haleri']],
      ['NJA 2021 s. 740', 'En grov stöld gav villkorlig dom i stället för fängelse 6 månader.', ['stold', 'grov_stold', 'inbrottsstold']],
      ['NJA 2008 s. 1010', 'Misshandel, olaga hot och övergrepp i rättssak gav villkorlig dom med samhällstjänst 120 timmar.', ['misshandel', 'grov_misshandel', 'olaga_hot', 'grovt_olaga_hot']],
      ['NJA 2024 s. 763', 'Ett grovt bedrägeri gav villkorlig dom och 100 dagsböter.', ['bedrageri', 'grovt_bedrageri']],
    ],
    mot: 'Åklagaren kan hävda att straffvärdet, brottets art eller tidigare brott talar för fängelse.',
  },
  {
    id: 'skyddstillsyn', grupp: 3, rubrik: 'Skyddstillsyn med behandling är bättre än fängelse', lagrum: '30 kap. 9 § BrB', yrkande: 'skyddstillsyn',
    signaler: /(?:alkohol|drog|narkotika|läkemedels)?missbruk|beroende av (?:alkohol|narkotika|droger|spel)|spelberoende|kontraktsvård|behandlingshem|avgiftning/iu,
    uteslut: /missbrukat|missbruk av (?:sin |sitt )?(?:förtroende|ställning|anställning)/iu,
    fakta: 'Beskriv missbruket, sambandet med brotten, pågående eller planerad behandling och att den tilltalade är villig att gå igenom den.',
    text: 'Skyddstillsyn kan väljas i stället för fängelse om missbruk i väsentlig grad har bidragit till brottet och den tilltalade är villig att gå igenom behandling enligt en plan. Det gäller också om den tilltalades situation tydligt har förbättrats eller om behandling redan pågår.',
    domar: [
      ['NJA 2023 s. 1086', 'HD valde skyddstillsyn med kontraktsvård i stället för fängelse 5 månader för en kvinna med långvarigt missbruk.'],
      ['NJA 2013 s. 922', 'När varken villkorlig dom eller skyddstillsyn räcker ensamt kan skyddstillsyn förenas med ett kort fängelsestraff.'],
    ],
    mot: 'I NJA 2019 s. 1032 räckte en ordnad social situation inte för att undvika fängelse. Det behövs starkare skäl, till exempel en konkret vårdplan.',
  },
];

// Domar där rätten valde en lägre grad, per brottstyp.
export const RUBRICERING = [
  { typer: ['stold'], till: 'ringa stöld', id: 'NJA 2006 s. 524', text: 'Varje butikstillgrepp är normalt ett eget brott. Att det sammanlagda värdet är högt gör inte de enskilda tillgreppen till stöld.' },
  { typer: ['grov_stold'], till: 'stöld', id: 'NJA 2024:2', text: 'Att gärningsmannen hade släppts in i bostaden räckte inte för grov stöld.' },
  { typer: ['grov_stold'], till: 'stöld', id: 'NJA 2023 s. 9', text: 'Upprepade stölder av läkemedel på arbetsplatsen var flera fall av stöld av normalgraden.' },
  { typer: ['ran'], till: 'grov stöld', id: 'NJA 2025:12', text: 'Ett verbalt hot utan våld eller tillhygge var av mindre allvarlig art. Gärningen bedömdes som grov stöld i stället för rån.' },
  { typer: ['grovt_ran'], till: 'rån av normalgraden', id: 'NJA 2018 s. 767', text: 'Våldet var inte livsfarligt och synnerlig råhet hade inte visats. Det ena rånet bedömdes därför som rån av normalgraden.' },
  { typer: ['grovt_bedrageri'], till: 'bedrägeri av normalgraden', id: 'NJA 2007 s. 973', text: 'Varje utbetalning var ett eget bedrägeri av normalgraden. Att brotten är många gör dem inte grova.' },
  { typer: ['grov_utpressning'], till: 'utpressning av normalgraden', id: 'Stockholms tingsrätt B 2798-23', text: 'Åklagaren yrkade ansvar för grov utpressning, men tingsrätten ansåg att brotten inte var grova.' },
  { typer: ['grov_misshandel'], till: 'misshandel av normalgraden', id: 'NJA 2023 s. 560', text: 'Struptag och hugg med en fruktkniv bedömdes som misshandel av normalgraden eftersom skadorna blev lindriga.' },
  { typer: ['synnerligen_grov_misshandel'], till: 'grov misshandel', id: 'NJA 2011 s. 89', text: 'Skadorna var delvis livshotande men inte bestående. Misshandeln var grov, inte synnerligen grov.' },
  { typer: ['grovt_olaga_hot'], till: 'olaga hot av normalgraden', id: 'NJA 2024 s. 335', text: 'Hotet med en påslagen vinkelslip var inte så akut att det påtagligt hade förstärkts. Det var därför inte grovt.' },
  { typer: ['narkotikabrott'], till: 'ringa narkotikabrott', id: 'NJA 2017 s. 872', text: 'Syftet att lindra smärta, den låga rusverkan och den obefintliga spridningsrisken gjorde brottet ringa.' },
  { typer: ['grovt_narkotikabrott'], till: 'narkotikabrott av normalgraden', id: 'NJA 2012 s. 510', text: 'En begränsad befattning under ungefär ett dygn med 4 973 ecstasytabletter bedömdes som normalgraden.' },
  { typer: ['grovt_narkotikabrott'], till: 'narkotikabrott av normalgraden', id: 'NJA 2011 s. 675', text: 'Kvinnan saknade vinstsyfte och köpen berodde på eget missbruk. Brotten bedömdes som normalgraden.' },
  { typer: ['synnerligen_grovt_narkotikabrott'], till: 'grovt narkotikabrott', id: 'NJA 2017 s. 814', text: 'Mängden var inte synnerligen stor och verksamheten var lokal med få inblandade.' },
];

// Försvårande uppgifter i filerna som åklagaren kan ta fasta på, med förslag på hur de kan bemötas.
export const INVANDNINGAR = [
  {
    id: 'aterfall', rubrik: 'Tidigare brottslighet', lagrum: '29 kap. 4 § BrB',
    signaler: /tidigare (?:dömd|straffad|lagförd)|återfall|villkorligt frigiven|prövotid|belastningsregist/iu,
    uteslut: /(?:inte|ej) (?:är )?tidigare|förekommer (?:inte|ej)|ostraffad/iu,
    svar: 'Tidigare brott får bara skärpa straffet om de inte redan beaktas genom påföljdsvalet eller förverkad villkorlig frihet. Peka på hur lång tid som har gått, om brotten är olika till sin art och om de tidigare brotten var lindrigare.',
  },
  {
    id: 'planering', rubrik: 'Planering och systematik', lagrum: '29 kap. 2 § 6 BrB',
    signaler: /(?<!\p{L})planer(?:at|ad|ade|ing)|systematisk|förberett|yrkesmässig/iu, uteslut: /inte (?:varit )?planera|oplanera/iu,
    svar: 'Visa om gärningen var spontan eller enkel. Om planeringen redan har gjort brottet grovt, eller är gemensam för flera brott, får den inte räknas fullt ut en gång till, jämför NJA 2017 s. 138.',
  },
  {
    id: 'gang', rubrik: 'Koppling till organiserad brottslighet', lagrum: '29 kap. 2 a § BrB',
    signaler: /kriminellt nätverk|kriminella nätverk|gängkrim|(?<!\p{L})gäng(?:et|konflikt)?(?!\p{L})|organiserad (?:form|brottslighet)|sprängämne|skjutvapen/iu,
    svar: 'Regeln kan fördubbla straffvärdet och är därför viktig att bemöta. Den är ny från 2026, så kontrollera först om den gällde när brottet begicks. Rätten kan bedöma saken annorlunda med hänsyn till den tilltalades roll i verksamheten.',
  },
  {
    id: 'utsatt', rubrik: 'Målsäganden var i en utsatt ställning', lagrum: '29 kap. 2 § 3 BrB',
    signaler: /äldre (?:kvinna|man|person)|rullator|skyddslös|ensam hemma|(?<!\p{L})sovande|numerärt överläge/iu,
    svar: 'Bemöt om den tilltalade kände till och faktiskt utnyttjade utsattheten. Den ska inte heller räknas dubbelt om den redan ingår i rubriceringen.',
  },
  {
    id: 'fortroende', rubrik: 'Missbruk av förtroende', lagrum: '29 kap. 2 § 4 BrB',
    signaler: /utnyttja(?:t|de) sin (?:ställning|anställning)|missbruka(?:t|de) (?:sitt|sin|ett)|förtroendeställning|hemtjänst|fullmakt/iu,
    svar: 'Vid trolöshet mot huvudman ingår förtroendet redan i brottet. I andra fall: visa att ställningen inte var särskilt betrodd eller att den inte gjorde brottet lättare.',
  },
  {
    id: 'hansyn', rubrik: 'Hänsynslöshet, vapen eller rått våld', lagrum: '29 kap. 2 § 2 BrB',
    signaler: /hänsynslös|(?<!\p{L})(?:kniv|pistol|tillhygge)|sparka(?:t|de)[^.]{0,40}huvud/iu,
    svar: 'Bemöt vad som faktiskt är visat om vapnet eller våldet, vem som använde det och vilken skada det ledde till. Det får inte räknas dubbelt om det redan har gjort brottet grovt.',
  },
];

// Domarna till ett argument som passar brottstyperna och åldern i ctx.
export function domarFor(a, ctx) {
  if (a.id === 'rubricering') return RUBRICERING.filter((r) => r.typer.some((t) => ctx.typer.has(t))).map((r) => [r.id, r.text]);
  return a.domar.filter(([, , typer, villkor]) => (!typer || typer.some((t) => ctx.typer.has(t))) && (villkor?.(ctx) ?? true));
}
