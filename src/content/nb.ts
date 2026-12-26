import type { Dictionary } from "./types";
import { partnerPages } from "./partners";

const nb: Dictionary = {
  meta: {
    siteTitle: "PetPrep – Klar for et kjæledyr. Der for hele livet.",
    siteDescription:
      "PetPrep er en kjæledyrsimulator på 12 uker som viser foreldre om barnet virkelig er klart for et ekte kjæledyr – og som siden blir en AI-assistent gjennom hele dyrets liv.",
    slogan: "Klar for et kjæledyr. Der for hele livet.",
    keywords: [
      "er barnet mitt klart for hund",
      "app som lærer barn ansvar for kjæledyr",
      "virtuell kjæledyrsimulator",
      "AI-kjæledyrsimulator",
      "før man skaffer hund",
      "barn og kjæledyr",
      "test om vi er klare for et kjæledyr",
      "foreldreoversikt",
      "prøv en hunderase før kjøp",
      "passer denne rasen for meg",
    ],
  },
  nav: { home: "Forside", menu: "Meny", close: "Lukk menyen", skip: "Gå til innholdet" },
  lang: { label: "Språk", switchTo: "Bytt språk" },
  cta: {
    primary: "Prøv gratis i 7 dager",
    secondary: "Se hvordan det fungerer",
    earlyAccess: "Få tidlig tilgang",
    earlyAccessSubject: "Tidlig tilgang til PetPrep",
    ios: "Last ned for iPhone",
    android: "Last ned for Android",
    comingSoon: "Kommer til iPhone og Android",
    readMore: "Les mer",
    contactUs: "Kontakt oss",
  },
  common: {
    planned: "Planlagt",
    plannedNote:
      "Denne siden beskriver det vi skal bygge som neste steg. Det finnes ikke i appen ennå, og detaljene kan endre seg.",
    lastUpdated: "Sist oppdatert",
    breadcrumbHome: "Forside",
    screensNote: "Skjermbildene fra appen på dette nettstedet er forhåndsvisninger; den ferdige appen kan se litt annerledes ut.",
    perPet: "per kjæledyr",
    free: "Gratis",
    trialPeriod: "i 7 dager",
    notFoundTitle: "Denne siden har stukket av fra båndet.",
    notFoundText: "Siden du leter etter, finnes ikke eller er flyttet.",
    notFoundCta: "Tilbake til forsiden",
  },
  footer: {
    tagline: "Klar for et kjæledyr. Der for hele livet.",
    // Five even columns (David 2026-12-07: »v noga je spet grda, ker ma samo en stolpec polno vsebine«).
    groups: [
      { title: "Produkt", links: ["howItWorks", "parents", "animals", "care", "afterAdoption", "faq"] },
      { title: "For barn", titlePage: "kids", links: ["coloring", "curio", "walkyourpet"] },
      { title: "Butikk", shop: true, links: ["pricing"] },
      { title: "Selskap", links: ["about", "partners", "investors", "contact"] },
      { title: "Tillit", links: ["privacy", "terms", "childSafety", "accessibility", "deleteAccount"] },
    ],
    rights: "Alle rettigheter forbeholdt.",
    dataEu: "Data lagres i EU.",
    company: "Drives av:",
    cookieSettings: "Innstillinger for informasjonskapsler",
    a11yBadge: { title: "Tilgjengelig lek", text: "Enklere bevegelser · Skjermlesere · Mindre bevegelse" },
  },
  screens: {
    pin: "Barnet logger inn med en sekssifret kode fra forelderen – ingen e-post, ikke noe passord.",
    contract: "Ansvarskontrakten, signert med en finger. Signaturen gir kjæledyret liv.",
    hud: "Barnets startskjerm: kjæledyrets tilstand i sanntid, fire behov og knappene for stell.",
    picker: "Foreldrene velger kjæledyret: rase, opprinnelse (adoptert eller fra oppdretter) og alder ved ankomst.",
    parent: "Foreldreoversikten: et trafikklys, Care Score og dagens rutiner for hvert barn.",
    report: "Barnets rapport for 7, 30 eller 84 dager: rutiner, turer og glemte oppgaver dag for dag.",
    assistant: "Når kjæledyret er kommet hjem: AI-assistenten gjør data fra halsbåndet om til ett tydelig forslag.",
    certificate: "Etter 12 uker: Ansvarsdiplomet med barnets Care Score.",
  },
  pricingPlans: {
    free: {
      name: "Gratis første uke",
      text: "Familiens første kjæledyr starter med hele utfordringen, gratis i 7 dager. Ingen kort nødvendig.",
      features: [
        "Hvilken som helst hunde- eller katterase og farge, også blandingsrase",
        "Daglig stell med ekte konsekvenser",
        "Ekte turer talt i ekte skritt fra telefonen",
        "Foreldreoversikt, trafikklys og Care Score",
        "Alle bilder og AI-videoer av kjæledyret ditt",
        "En rapport om uken og en forhåndsvisning av diplomet",
        "Ingen automatisk trekk: uten kjøp sovner kjæledyret bare",
      ],
      cta: "Start den gratis uken",
    },
    challenge: {
      name: "12-ukersutfordringen fra PetPrep",
      badge: "12 uker + diplom",
      unit: "per kjæledyr · 12 uker",
      text: "For familier som vil ha hele opplevelsen og et diplom til slutt.",
      features: [
        "Alt fra den gratis uken, i hele 12 uker",
        "Alle raser, som [border collie](breed:border_collie), eller blandingshunden og huskatten",
        "Kjæledyrets humør i AI-videoer",
        "Ansvarsdiplom",
        "Én pris når søsken deler et kjæledyr",
        "Tilgang for begge foreldrene",
      ],
      cta: "Velg utfordringen",
    },
    note:
      "Kjøp gjøres i appen via App Store eller Google Play. Én gratis uke per familie; et kjæledyr nummer to i samme familie er en egen utfordring. Familier som allerede har en gratis blandingshund eller huskatt, beholder den gratis. Prisene inkluderer mva. der det gjelder.",
  },
  earlyAccess: {
    title: "Få tidlig tilgang",
    text: "Bli en av de første familiene som prøver PetPrep. Vi sender deg en e-post når appen er klar – ikke noe annet.",
    label: "E-postadressen din",
    placeholder: "du@eksempel.no",
    button: "Få tidlig tilgang",
    sending: "Sender …",
    successTitle: "Du står på listen.",
    successText: "Takk! Du hører fra oss blant de første når PetPrep er klar.",
    invalid: "Skriv inn en gyldig e-postadresse.",
    error: "Noe gikk galt. Prøv igjen om et øyeblikk.",
    consent: "Når du melder deg på, godtar du å få e-post om PetPrep. Du kan melde deg av når som helst.",
    privacyLink: "Personvernerklæring",
    forBreed: "Tidlig tilgang for rasen: {mid}",
  },
  appPrompt: {
    default: { title: "Ønsker barnet ditt seg et kjæledyr?", text: "La barnet først stelle en realistisk AI-hund eller -katt i PetPrep-appen: mat, turer og rydding, hver dag. De første 7 dagene er gratis." },
    breed: { title: "Vurderer du denne rasen?", text: "Lev med den i PetPrep-appen i 12 uker før du bestemmer deg: med rasens reelle mosjonsbehov, stell og daglige rutiner." },
    care: { title: "Har du barn? La dem øve på å stelle et kjæledyr.", text: "I PetPrep-appen steller barnet ditt en realistisk AI-hund eller AI-katt hver dag: riktig mat, vann, turer og rydding. Slik lærer barnet hva et dyr får spise, før det rekker dyret noe under bordet. De første 7 dagene er gratis." },
    button: "Si fra når appen kommer",
    barText: "Ønsker barnet ditt seg et kjæledyr?",
    barButton: "Klikk her",
    barLabel: "PetPrep-appen",
    close: "Lukk",
    screenAlt: "Skjerm i PetPrep-appen: en valp hjemme med knapper for å mate, gi vann, gå tur og rydde",
  },
  contactCards: [
    { title: "Familier", text: "Spørsmål om appen, kontoen din eller utfordringen.", email: "hello" },
    { title: "Personvern", text: "Innsyn, eksport, sletting eller andre spørsmål om personvern.", email: "privacy" },
    { title: "Partnere", text: "Dyrebutikker, dyrehjem, dyrleger, trenere, forsikringsselskaper og skoler.", email: "partners" },
    { title: "Investorer", text: "Investornotat, presentasjon og datarom på forespørsel.", email: "investors" },
  ],
  home: {
    meta: {
      title: "PetPrep – Er barnet ditt klart for et kjæledyr? Finn det ut på 12 uker.",
      description:
        "Før et ekte kjæledyr flytter inn, steller barnet ditt et naturtro AI-kjæledyr i 12 uker – med måltider, rydding og ekte turer. Du ser hver dag om barnet virkelig er klart.",
    },
    hero: {
      eyebrow: "12-ukersutfordringen fra PetPrep",
      title: "Klar for et kjæledyr. Der for hele livet.",
      lead:
        "Før et ekte kjæledyr flytter inn, steller barnet ditt et naturtro AI-kjæledyr i 12 uker – gir mat, rydder opp og går ekte turer. Du ser hver dag om barnet virkelig er klart.",
      trust: ["De første 7 dagene gratis, uten kort", "Ingen reklame, ingen chat med fremmede", "Barn trenger ingen e-post"],
    },
    phone: {
      petName: "Luna",
      petAge: "Valp · 3 måneder",
      live: "LIVE",
      video: "Fotorealistisk AI-video av kjæledyret",
      actions: ["Mat", "Vann", "Tur", "Rydd"],
    },
    parentCard: { child: "Maja", status: "Alt i orden", scoreLabel: "Care Score", progress: "Uke 3 av 12 · 31 av 36 rutiner i tide" },
    notification: { app: "PetPrep", text: "Kjæledyret ditt ser på matskålen. Frokosttiden slutter kl. 09.00." },
    promoVideo: {
      eyebrow: "PetPrep på ett minutt",
      title: "Se hvordan det fungerer.",
      text: "Fra valg av kjæledyr og signering av kontrakten til skole, turer, pelsstell og diplom – alt barnet ditt gjør i løpet av 12 uker, og alt du ser i foreldreoversikten. Curio, maskoten vår, sier bare hei; kjæledyret i appen er en naturtro AI-hund.",
      alt: "Reklamevideo for PetPrep: skjermbilder fra appen, et barn som steller en hund, og en forelder som følger med på Care Score.",
      note: "PetPrep er tilgjengelig for iPhone i App Store og for Android på Google Play.",
    },
    promise: {
      quote: "Alle familier får høre «Jeg lover å ta vare på den.» PetPrep gjør løftet om til",
      highlight: "bevis",
      text:
        "Å mislykkes i simuleringen er en suksess for familien: Dere finner det ut før et ekte dyr lider – og før dere binder dere til mange år med stell og utgifter.",
    },
    how: {
      eyebrow: "Slik fungerer det",
      title: "Tre steg fra «vær så snill» til «klar».",
      steps: [
        {
          title: "Du velger kjæledyret",
          text: "Opprett en familiekonto, legg til barnet ditt med bare et kallenavn og velg kjæledyret – rase, adoptert eller fra oppdretter, valp eller senior.",
        },
        {
          title: "Barnet ditt signerer løftet",
          text: "En sekssifret kode logger barnet inn – ingen e-post, ikke noe passord. Barnet signerer Ansvarskontrakten med en finger, og det helt unike kjæledyret blir født.",
        },
        {
          title: "12 uker med ekte stell",
          text: "Én ekte uke tilsvarer én måned av kjæledyrets liv. Til slutt: et Ansvarsdiplom med Care Score – et objektivt bevis eller et ærlig nei.",
        },
      ],
      link: "Slik fungerer det i detalj",
    },
    realism: {
      title: "Så nær et ekte kjæledyr som en app kan komme.",
      text: "Matetider, turer og vekst bygger på kilder som veterinærforeninger og kennelklubber – ikke på noe vi har funnet på for spillets skyld.",
      items: [
        { title: "Ekte turer, ekte skritt", text: "Den daglige turen teller skritt fra barnets telefon. Ingen tur i det hele tatt i dag? Det merker kjæledyret i morgen." },
        { title: "Det vokser opp", text: "En valp spiser fire ganger om dagen, så tre, så to – og får et nytt bilde etter hvert som den vokser." },
        { title: "Det oppfører seg som et ekte dyr", text: "Valper må ut. Hunder som kjeder seg, tygger på tøfler. Og uhellene kommer før middag." },
        { title: "Tar hensyn til skole og søvn", text: "Stille timer setter påminnelsene på pause. Et måltid som faller i skoletiden, er ditt ansvar, ikke barnets." },
        { title: "Ekte konsekvenser, på en skånsom måte", text: "Forsømmelse betyr et besøk hos dyrlegen eller på dyrehjemmet – aldri skummelt, alltid med en ny start." },
        { title: "Helt unikt", text: "Hvert kjæledyr får sin egen pels, sine egne tegninger og øyne – fotorealistisk og aldri det samme to ganger." },
        { title: "Det lærer", text: "En kort økt hver dag – sitt, kom, dekk. Hver rase lærer i sitt eget tempo." },
        { title: "Stell etter rase", text: "Børsting, tenner, klør eller ører – bare der en kilde sier hvor ofte rasen trenger det." },
        { title: "Ønsker", text: "Barnet ditt kan ønske seg en seng, en leke eller godbiter til kjæledyret. Du bestemmer; tingene endrer bare utseendet." },
      ],
    },
    parents: {
      eyebrow: "For foreldre",
      title: "Du ser hvordan det virkelig går, i sanntid.",
      text: "Et tydelig trafikklys for hvert barn, en Care Score som bygger på rutiner gjort i tide, og en tidslinje over hvem som gjorde hva. Søsken som deler et kjæledyr, får hver sin rettferdige score.",
      points: [
        { strong: "Stille timer og en pauseknapp", text: "du har kontrollen." },
        { strong: "Barn logger inn med en kode", text: "ingen e-post, ikke noe etternavn, ingen reklame." },
        { strong: "Begge foreldrene, alle barna", text: "én familie, én oversikt." },
      ],
      link: "Alt foreldre ser",
    },
    adults: {
      eyebrow: "For voksne",
      title: "Prøv rasen før du tar den med hjem.",
      text: "Har du allerede en bestemt rase i tankene? PetPrep er ikke bare for barn. I 12 uker steller du et AI-kjæledyr av den rasen, med rasens ekte daglige behov – og finner ut om den virkelig passer for deg, før du kjøper eller adopterer.",
      points: [
        {
          strong: "Rasens ekte behov",
          text: "måltider innenfor faste tidsvinduer, vann, rydding og et daglig skrittmål som bygger på dokumenterte aktivitetsbehov. En voksen border collie trenger 12 000 skritt om dagen, en blandingshund 6 000.",
        },
        {
          strong: "Trening og valpeuhell",
          text: "en kort treningsøkt hver dag, og en valp som bare kan holde seg i omtrent én time for hver måned den er gammel før den må ut – ellers blir det en dam på gulvet.",
        },
        {
          strong: "12 uker viser om det passer inn i livet ditt",
          text: "arbeidsdagene dine, fritiden din og været. Fordi det blir familiens hund, kan du legge til partneren din eller barna senere.",
        },
      ],
      how: "Slik kommer du i gang: Opprett en konto som forelder, legg til deg selv som passerprofil og logg inn med den sekssifrede koden – på samme telefon eller en annen.",
      note: "Tilgjengelig i dag: 12-ukersutfordringen med hvilken som helst hunde- eller katterase i [dyreleksikonet](page:animals), også med blandingshunden og huskatten. De første 7 dagene er gratis.",
      link: "Slik bruker du PetPrep på egen hånd",
    },
    after: {
      eyebrow: "Når det kommer hjem",
      title: "Når det ekte kjæledyret kommer, blir PetPrep værende.",
      text: "«Mitt ekte kjæledyr» blir en egen del av appen for dyret som bor hos dere. Dere trenger ikke ta 12-ukersutfordringen først — familier som allerede har et kjæledyr, kan begynne med en gang.",
      features: [
        { title: "Smart halsbånd", text: "Aktivitet og varsler når noe ikke stemmer." },
        { title: "AI som første kontakt", text: "Svarer raskt og sender deg videre til en ekte dyrlege." },
        { title: "Vekst og fôr", text: "Ukentlig veiing, vekstkurve og beskjed når det er på tide å bytte fôr." },
        { title: "Pålitelige partnere", text: "Dyrleger, trenere og forsikringsselskaper i nærheten – tydelig merket." },
        { title: "DNA-test", text: "Hvilke raser som finnes i blandingshunden din – og hva du bør følge med på." },
        { title: "Kort til dyrlegen", text: "Rasesammensetning og DNA-funn samlet på ett sted, klart for dyrlegen." },
      ],
      link: "Om AI-assistenten",
      planned: "Planlagt",
    },
    species: {
      title: "Hunder og katter i dag. Flere arter kommer.",
      text: "Laget for familier over hele verden, på deres eget språk.",
      chips: [
        { label: "Hund · tilgjengelig", active: true, link: "species:dog" },
        { label: "Katt · tilgjengelig", active: true, link: "species:cat" },
        { label: "Hunde- og katteraser · i utfordringen", link: "page:animals" },
        { label: "Flere arter · planlagt", link: "page:animals" },
      ],
    },
    pricing: { eyebrow: "Priser", title: "Enkle, rettferdige priser." },
    faq: { title: "Det foreldre lurer på", link: "Alle spørsmål" },
    final: { title: "Klar for et kjæledyr?", text: "Finn det ut på 12 uker. De første 7 dagene er gratis, på iPhone eller Android." },
  },
  pages: {
    howItWorks: {
      meta: {
        title: "Slik fungerer PetPrep – en 12-ukersutfordring som viser om dere er klare for et kjæledyr",
        description:
          "Slik fungerer 12-ukersutfordringen fra PetPrep: valg av kjæledyr, Ansvarskontrakten, daglig stell, ekte turer, stille timer og diplomet.",
      },
      eyebrow: "Slik fungerer det",
      title: "Tolv uker som viser hva et løfte er verdt.",
      lead:
        "Barnet ditt steller et fotorealistisk AI-kjæledyr som oppfører seg så likt et ekte dyr som det går an i en app. Én ekte uke tilsvarer én måned av kjæledyrets liv, så i løpet av 12 uker vokser kjæledyret opp – og du ser om stellet holder.",
      blocks: [
        {
          type: "steps",
          heading: "Fra første trykk til diplom",
          items: [
            { title: "Forelderen oppretter familien", text: "Du registrerer deg med Google, Apple eller e-post. Legg til hvert barn med et kallenavn og eventuelt et fødselsår. Mer spør vi ikke om barnet ditt." },
            { title: "Du velger kjæledyret", text: "Velg rase og farge (også en blanding med sitt eget utseende) og hvor kjæledyret kommer fra – adoptert fra et dyrehjem eller kjøpt hos en oppdretter. Hvert nye kjæledyr kommer som valp eller kattunge. Familiens første kjæledyr er gratis i 7 dager." },
            { title: "Barnet ditt logger inn med en kode", text: "Du får en sekssifret kode som gjelder i 15 minutter. Barnet skriver den inn på telefonen sin – verken e-post eller passord. Har barnet mistet telefonen? Logg barnet ut av alle enheter med ett trykk." },
            { title: "Ansvarskontrakten", text: "Barnet ditt signerer et løfte med en finger. Signaturen er kjæledyrets fødsel: Behovene begynner å telle fra det øyeblikket, så ingenting går tapt om barnet signerer senere." },
            { title: "Tolv uker med stell", text: "Mating til riktig tid, friskt vann, rydding og en daglig tur med ekte skritt – pluss trening, lek og stellet rasen trenger. Når kjæledyret vokser, endrer behovene seg." },
            { title: "Diplomet", text: "Barnet ditt får et Ansvarsdiplom med sin Care Score – eller dere lærer begge to, på en trygg måte, at tiden ikke er inne ennå." },
          ],
        },
        {
          type: "screens",
          heading: "Det barnet ditt ser",
          items: [
            { screen: "pin", caption: "" },
            { screen: "contract", caption: "" },
            { screen: "hud", caption: "" },
          ],
        },
        {
          type: "table",
          heading: "Dette trenger en voksen blandingshund hver dag",
          intro: "Tallene kommer fra veterinærmedisinske kilder og kennelklubber; der kildene bare oppgir et intervall, setter PetPrep verdien selv og sier det åpent.",
          head: ["Behov", "Hvor ofte", "Hvis det blir glemt"],
          rows: [
            ["Mat", "Morgen (6–10) og kveld (17–21), én gang per tidsvindu", "Sulten etter ca. 12,5 timer"],
            ["Vann", "Når skålen begynner å bli tom, minst 3 timer imellom", "Tørst etter ca. 10 timer"],
            ["Tur", "6 000 ekte skritt (valper begynner på 2 000)", "Ingen tur i det hele tatt → syk neste morgen"],
            ["Rydding", "Når kjæledyret har hatt et uhell – aldri i stille timer", "Ingen mat eller vann før det er rent"],
          ],
          note: "Valper spiser 4, så 3, så 2 ganger om dagen og kan bare holde seg i omtrent én time per måned av alderen. En [border collie](breed:border_collie) trenger 12 000 skritt og blir fortere sulten.",
        },
        {
          type: "cards",
          heading: "Bygget rundt ekte familieliv",
          columns: 3,
          items: [
            { title: "Stille timer", text: "Angi skoletid og leggetid. Da blir kjæledyret rolig, det sendes ingen påminnelser, og det skjer aldri uhell." },
            { title: "Måltider i skoletiden", text: "Et tidsvindu for mat som faller helt innenfor stille timer, er forelderens oppgave – det teller aldri mot barnet ditt." },
            { title: "Pause når som helst", text: "Én knapp setter spillet på pause, for eksempel for en familiesamtale. Ingenting blir verre under pausen." },
            { title: "Skånsomme påminnelser", text: "Kjæledyret minner først barnet ditt forsiktig på det, så mer insisterende. Du får bare en alarm hvis et behov står på null i en time." },
            { title: "Ekte konsekvenser", text: "Forsømmelse betyr 12 timer hos dyrlegen. Et helt døgn med forsømmelse betyr at dyrehjemmet tar kjæledyret – og dere kan begynne på nytt." },
            { title: "Delte kjæledyr", text: "Søsken kan dele ett kjæledyr. Hver handling føres på kontoen til barnet som gjorde den, så scoren blir rettferdig." },
          ],
        },
        {
          type: "cards",
          heading: "Mer enn plikter",
          columns: 3,
          items: [
            { title: "Hundeskole", text: "En kort økt hver dag: sitt, kom, dekk og tisse ute. Hver rase lærer i sitt eget tempo, og du ser hvilke kommandoer kjæledyret allerede kan." },
            { title: "Lek og kos", text: "I 12-ukersutfordringen kan barnet leke med ball eller kose med kjæledyret når det vil. Det løfter humøret til dyret, aldri poengene." },
            { title: "Stell etter rase", text: "Børsting, tenner, klør, ører eller hudfolder – bare der en kilde sier hvor ofte. Hundefrisør og bad er påminnelser til deg." },
            { title: "Katter også", text: "En katt jakter på en fjærstang i stedet for å gå tur, og kattedoen må renses og byttes hver uke." },
            { title: "Et navn og et album", text: "Du kan gi kjæledyret et navn. Bildene vokser med det i et album, og en valp feirer til og med sin første bursdag." },
            { title: "Ønsker", text: "Barnet ditt kan ønske seg en seng, skåler, en leke eller godbiter til kjæledyret. Du bestemmer. Tingene endrer bare utseendet, aldri spillet." },
          ],
        },
        {
          type: "callout",
          title: "Å mislykkes er også et resultat.",
          text: "Havner kjæledyret på det virtuelle dyrehjemmet, har dere lært noe verdifullt – før et ekte dyr betalte prisen. Dere kan begynne på nytt.",
          tone: "dark",
        },
      ],
    },
    parents: {
      meta: {
        title: "For foreldre – foreldreoversikten, Care Score og kontrollene i PetPrep",
        description:
          "Dette ser foreldre i PetPrep: et daglig trafikklys per barn, Care Score, rutiner, rapporter, varsler, stille timer, pause og innebygd personvern.",
      },
      eyebrow: "For foreldre",
      title: "Objektivt bevis, ikke enda et løfte.",
      lead:
        "Du slipper å gjette om turene virkelig ble gått. PetPrep måler stellet mot tydelige daglige rutiner og viser deg, barn for barn, hvordan det går.",
      blocks: [
        {
          type: "cards",
          heading: "Trafikklyset",
          intro: "Hvert barn og hvert kjæledyr får en farge for i dag, etter familiens lokale tid – alltid med en forklaring i ord.",
          columns: 3,
          items: [
            { title: "Grønt – alt i orden", text: "Rutinene går som de skal.", tag: "ok" },
            { title: "Gult – trenger oppmerksomhet", text: "Mer enn to rutiner er glemt i dag.", tag: "warn" },
            { title: "Rødt – haster", text: "Kjæledyret ble sykt i dag, et behov har stått på null i over en time, eller kjæledyret kom på dyrehjem.", tag: "danger" },
          ],
        },
        {
          type: "prose",
          heading: "Care Score",
          paragraphs: [
            "Care Score = rutiner gjort i tide ÷ forventede rutiner × 100, minus 10 poeng for hver sykdom, mellom 0 og 100.",
            "En rutine er én konkret oppgave: hvert matvindu, hver påfylling av vann, å rydde opp hvert uhell innen to timer (skole og søvn teller ikke), dagens turmål, den daglige treningsøkten og stellet rasen trenger. En katt har lekestunder og kattedoen i stedet for turen.",
            "Tid da du hadde satt spillet på pause, kjæledyret var hos dyrlegen, eller før kontrakten ble signert, teller aldri mot barnet ditt. Tidligere dager fryses, så en score kan ikke skrives om i ettertid.",
            "Søsken som deler et kjæledyr, deler hver rutine rettferdig. Bare barnets egne handlinger teller – hvis ett barn gjør alt, får det 100 og det andre 0.",
          ],
        },
        {
          type: "screens",
          heading: "Din oversikt",
          items: [
            { screen: "parent", caption: "" },
            { screen: "report", caption: "" },
            { screen: "picker", caption: "" },
          ],
        },
        {
          type: "list",
          heading: "Du har kontrollen",
          items: [
            "Stille timer for skole og søvn, og tidssonen – for hele familien eller for hvert kjæledyr for seg, også når det skiftes mellom sommertid og vintertid.",
            "Sett spillet på pause for hvilket som helst kjæledyr med ett bekreftet trykk; barnets skjerm låses med en gang.",
            "Inviter den andre forelderen med en engangskode; dere ser begge alle barna og alle kjæledyrene.",
            "Logg et barn ut av alle enheter hvis en telefon blir borte; kodene kan bare brukes én gang og utløper etter 15 minutter.",
            "Eksporter alle familiens data som en fil, eller slett et barns profil eller hele kontoen din umiddelbart i appen.",
          ],
        },
        {
          type: "cards",
          heading: "Også i appen din",
          columns: 3,
          items: [
            { title: "Barnets ønsker", text: "Du ser hva barnet har ønsket seg, og velger Kjøp eller Ikke nå." },
            { title: "Påminnelser om stell", text: "For raser som trenger hundefrisør eller bad, får du en påminnelse med dato. Merk den som gjort; den påvirker aldri barnets poeng." },
            { title: "Et navn til kjæledyret", text: "Gi kjæledyret et navn og bytt det når du vil – for eksempel slik at det passer til det ekte dyret dere tar med hjem senere." },
            { title: "Én telefon for familien", text: "Med Spill som bytter telefonen til barnets spill. Tilbake til foreldrevisningen kommer du alltid bare med din innlogging." },
            { title: "Logg inn som du vil", text: "Google, Apple eller e-post og passord. Barn logger alltid inn med en kode." },
            { title: "Oppgrader et gratis kjæledyr", text: "Har dere allerede en gratis blandingshund eller huskatt? Start 12-ukersutfordringen med den, og velg om Care Score så langt skal beholdes." },
          ],
        },
        {
          type: "list",
          heading: "Innebygd personvern",
          items: [
            "Barn logger inn med en kode – ingen e-post, ikke noe passord, ikke noe etternavn.",
            "Vi lagrer et kallenavn og, hvis du legger det til, et fødselsår. Ikke noe annet om barnet ditt.",
            "Varsler inneholder aldri navnet på barnet, fordi de kan vises på låseskjermen; tittelen kan være kjæledyrets navn, hvis du har gitt det et.",
            "Skrittene kommer fra Apple Helse (iPhone) eller Health Connect (Android) hvis du tillater det (bare lesing), og fra telefonens bevegelsessensor der den finnes. PetPrep bruker ikke GPS og sporer ikke posisjon.",
            "Ingen reklame, ingen chat med fremmede, servere i EU.",
          ],
        },
      ],
    },
    afterAdoption: {
      meta: {
        title: "Når det kommer hjem – AI-assistenten fra PetPrep for det ekte kjæledyret",
        description:
          "Når familien får et ekte kjæledyr, blir PetPrep en AI-assistent: aktivitet fra smarte halsbånd, varsler, AI som første kontakt med en ekte dyrlege, vekst og fôr.",
      },
      eyebrow: "Når det kommer hjem",
      title: "Simuleringen slutter. Stellet gjør det ikke.",
      lead:
        "«Mitt ekte kjæledyr» blir en egen del av PetPrep-appen for dyret som bor hos dere: i sanntid, uten behovsmålere. Dere trenger ikke ta 12-ukersutfordringen først. Familier som fullfører den, tar med seg rytmen sin, og det virtuelle kjæledyret blir værende.",
      planned: true,
      blocks: [
        {
          type: "cards",
          heading: "Dette skal assistenten gjøre",
          columns: 2,
          items: [
            { title: "Integrasjon med smarte halsbånd", text: "Koble til populære GPS- og aktivitetsmålere – eller et PetPrep-halsbånd – og se aktiviteten i sammenheng." },
            { title: "Varsler som forklarer", text: "«Max løp 2 km i dag, halvparten av det vanlige, og spiste et større måltid. En ekstra kveldstur vil hjelpe ham å falle til ro.» Én observasjon, én grunn, ett forslag." },
            { title: "AI først, ekte dyrlege etterpå", text: "Still et spørsmål eller last opp et bilde. Assistenten svarer på generelle spørsmål, anslår hvor mye det haster, og sender deg videre til en ekte dyrlege ved behov – symptomer som haster, går rett til en dyrlege." },
            { title: "DNA-test for hunden eller katten din", text: "Bestill en DNA-test i appen eller last opp resultatet av en du allerede har. PetPrep viser hvilke raser som inngår i blandingen, hva som er typisk for dem, og hvilke helseproblemer som er vanligere hos disse rasene – med kilder. Raseprosenter er ingen diagnose, og en DNA-test viser ikke allergier." },
            { title: "Et kort til dyrlegen", text: "Rasesammensetningen og eventuelle direkte DNA-funn på én side eller i en QR-kode, så dyrlegen med en gang vet hva som finnes i en blandingshund." },
            { title: "Vekst og ernæring", text: "Registrer vekten hver uke, se vekstkurven og få en påminnelse når det er tid for å bytte fôr." },
          ],
        },
        {
          type: "screens",
          heading: "En forsmak",
          items: [{ screen: "assistant", caption: "" }],
        },
        {
          type: "list",
          heading: "Prinsipper vi ikke går på akkord med",
          items: [
            "AI-assistenten er ikke en dyrlege og stiller aldri diagnoser. Hvert svar om helse inneholder en vei til en ekte dyrlege.",
            "Tilbud fra partnere (butikker, forsikringsselskaper, trenere, dyrleger) er alltid merket, og vi opplyser når vi får provisjon.",
            "Ingenting deles med en partner uten ditt samtykke.",
            "Barnets data fra utfordringen flyttes til assistenten bare hvis du samtykker.",
          ],
        },
        {
          type: "faq",
          id: "real-pet",
          heading: "Spørsmål om «Mitt ekte kjæledyr»",
          items: [
            { q: "Må vi ta 12-ukersutfordringen først?", a: "Nei. «Mitt ekte kjæledyr» blir et eget produkt med abonnement. Dere kan begynne så snart det er tilgjengelig, også om kjæledyret allerede bor hos dere og dere aldri har tatt utfordringen. Dere betaler hver måned og kan si opp i butikken." },
            { q: "Hva skjer med det virtuelle kjæledyret?", a: "Det blir værende. Det virtuelle kjæledyret og «Mitt ekte kjæledyr» er to separate deler av appen, så en familie kan ha begge — for eksempel en ekte hund mens et yngre barn fortsatt øver med en virtuell." },
            { q: "Når kommer det, og hva vil det koste?", a: "Det finnes ingen dato ennå. Assistenten med chat og påminnelser vil koste 5,99 € i måneden, eller 10,99 € i måneden med 10 minutter med samtaler. Alle priser står på [prissiden](page:pricing)." },
          ],
        },
      ],
    },
    pricing: {
      meta: {
        title: "Priser – 7 dager gratis, deretter 49,99 € for 12-ukersutfordringen",
        description:
          "Familiens første kjæledyr er gratis i 7 dager, uten kort. 12-ukersutfordringen fra PetPrep koster 49,99 € per kjæledyr som et engangskjøp, og den gratis uken teller med. Én pris for søsken som deler et kjæledyr.",
      },
      eyebrow: "Priser",
      title: "Enkle, rettferdige priser.",
      lead: "Start med 7 gratis dager, uten kort. Kjøp 12-ukersutfordringen når dere er klare: det samme kjæledyret fortsetter, og den gratis uken teller som den første av de 12.",
      blocks: [
        { type: "pricing" },
        {
          type: "table",
          id: "wishes",
          priceList: true,
          heading: "Ønsker – ting til kjæledyret",
          intro:
            "I appen ønsker barnet seg ting til kjæledyret sitt; du bestemmer og kjøper. Barnet ser aldri en pris. Tingene endrer bare utseendet: aldri behov, Care Score eller diplomet. Finnes også i den gratis uken og for gratis kjæledyr familier allerede har.",
          head: ["Ting", "Pris"],
          rows: [
            ["Seng (katt: kurv)", "5,99 €"],
            ["Mat- og vannskåler", "5,99 €"],
            ["Leke (hund: taulek eller pipeleke, katt: plysjmus eller lekestang)", "5,99 € per leke"],
            ["Godbiter, pakke med 10", "2,99 €"],
            ["Velkomstpakke: seng + skåler + leke", "15,99 € (i stedet for 17,97 €)"],
          ],
          note: "Barnet ditt ønsker seg ting i appen, og du kjøper dem via App Store eller Google Play. Prisene gjelder for Slovenia; butikken viser prisen for ditt land.",
        },
        {
          type: "table",
          id: "chapters",
          priceList: true,
          heading: "Senere: nye kapitler",
          intro: "12-ukersutfordringen er kapittel 1 i kjæledyrets historie. Vi planlegger de neste kapitlene med det samme kjæledyret — hvert med eget mål, egen slutt og et nytt sertifikat.",
          head: ["Kapittel", "Hva barnet lærer", "Pris"],
          rows: [
            ["1 — 12-ukersutfordringen", "Daglig stell av en valp eller et eldre dyr: mat, vann, rydding, ekte turer, kommandoer", "49,99 €, engangskjøp"],
            ["2 — Tenåring (8 uker)", "Sta dager og tålmodig trening, den første ferien med dyrepasser, et besøk hos dyrlegen", "19,99 €, engangskjøp · kommer senere"],
            ["3 — Alderdom (6 uker)", "Å ta vare på et kjæledyr i alderdommen: roligere turer, mer hvile, flere kontroller hos dyrlegen", "14,99 €, engangskjøp · kommer senere"],
            ["2 + 3 sammen", "Begge kapitlene i ett kjøp", "29,99 € (i stedet for 34,98 €) · kommer senere"],
          ],
          note: "Kapittel 2 og 3 er ikke til salgs ennå. De kommer først for hunder som flyttet inn som valper; kapittel 3 følger etter kapittel 2. Hvert kapittel blir et engangskjøp, ikke et abonnement. Prisene gjelder for Slovenia; butikken viser prisen for ditt land. Kapitlene gjelder det virtuelle kjæledyret; «Mitt ekte kjæledyr» er et eget produkt.",
        },
        {
          type: "table",
          id: "real-pet",
          priceList: true,
          heading: "Senere: «Mitt ekte kjæledyr»",
          intro: "For familier med en ekte hund eller katt, også uten 12-ukersutfordringen. AI-assistenten erstatter ikke en veterinær og stiller aldri en diagnose. [Mer om «Mitt ekte kjæledyr»](page:afterAdoption)",
          head: ["Pakke", "Dette får dere", "Pris"],
          rows: [
            ["Assistent", "En stelldagbok, påminnelser om vaksiner og dyrlegen og en chat med AI-assistenten", "5,99 € i måneden · kommer senere"],
            ["Assistent med samtaler", "Alt i pakken Assistent pluss 10 minutter med samtaler i måneden: dere ringer, AI-assistenten svarer", "10,99 € i måneden · kommer senere"],
            ["10 ekstra samtaleminutter", "Engangskjøp; ubrukte minutter utløper ikke", "4,99 €, engangskjøp · kommer senere"],
          ],
          note: "Ikke til salgs ennå, og det finnes ingen dato ennå. Det blir et månedsabonnement som dere kan si opp i App Store eller Google Play. Prisene gjelder for Slovenia; butikken viser prisen for ditt land. Det virtuelle kjæledyret har ikke abonnement.",
        },
        {
          type: "faq",
          heading: "Spørsmål om priser",
          items: [
            { q: "Er den gratis uken virkelig gratis?", a: "Ja. Familiens første kjæledyr får hele 12-ukersutfordringen gratis de første 7 dagene: hvilken som helst rase, alle bilder og videoer, ekte turer og foreldreoversikten. Det trengs ikke kort, og ingenting trekkes automatisk. Én gratis uke per familie." },
            { q: "Hva skjer etter de 7 dagene?", a: "Hvis du ikke kjøper, sovner kjæledyret: behovene stopper opp, og ingenting går tapt. Barnet blir aldri bedt om å betale. Når du kjøper utfordringen (49,99 €, engangskjøp, ikke abonnement), våkner det samme kjæledyret og fortsetter, og den gratis uken teller som uke 1 av 12. På slutten av uken får du en rapport og en forhåndsvisning av diplomet." },
            { q: "Hva inneholder utfordringen?", a: "Krevende raser som [border collie](breed:border_collie), kjæledyrets humør i AI-videoer, Ansvarsdiplomet til slutt og tilgang for begge foreldrene. Du kan også velge den med blandingshunden eller huskatten." },
            { q: "Kan vi oppgradere det gratis kjæledyret barnet mitt allerede har?", a: "Ja. Familier som fikk en gratis blandingshund eller huskatt før den gratis uken erstattet den, beholder den gratis og kan oppgradere den så lenge den fortsatt er med i spillet. Start utfordringen i foreldreappen fra barnets kort. Kjæledyret forblir det samme: navn, utseende, alder og innlærte kommandoer. De 12 ukene, Care Score og diplomet teller fra kjøpet; tidligere dager blir liggende i historikken, merket «før utfordringen», og teller ikke. Prisen er den samme: 49,99 €, engangskjøp, ikke abonnement. Blandingshunder som ble opprettet i en tidlig versjon av appen, kan ikke oppgraderes; appen sier fra hvis det gjelder deres." },
            { q: "Kan et kjæledyr i utfordringen gå tilbake til gratisplanen?", a: "Ikke etter ønske. En blandingshund eller huskatt går bare tilbake til gratisplanen hvis butikken refunderer kjøpet; utfordringen avsluttes da uten diplom. Kjøper du utfordringen igjen senere, starter 12 nye uker." },
            { q: "Presser appen meg til å kjøpe?", a: "Nei. I den gratis uken ser du i appen din hvor mange dager som er igjen. Påminnelser går bare til foreldre: dagen før uken er over, når den er over, 7 dager senere og 30 dager senere, deretter aldri mer, og aldri i stille timer. Barnet ser aldri priser, nedtelling eller påminnelser." },
            { q: "Betaler søsken to ganger?", a: "Nei. Barn som deler ett kjæledyr, betaler én pris. Et ekstra kjæledyr i familien er en egen utfordring." },
            { q: "Hvordan betaler jeg?", a: "I appen, via App Store eller Google Play. Refusjoner håndteres via kontoen din i butikken." },
            { q: "Hva er Ønsker, og kan barnet mitt kjøpe ting alene?", a: "Barnet ditt kan ønske seg en seng, skåler, en leke eller godbiter til kjæledyret – opptil tre åpne ønsker om gangen. Du får et varsel og kjøper enten tingen eller velger «Ikke nå». Barnet ser aldri priser og kan ikke kjøpe noe i barneappen." },
            { q: "Gjør kjøpte ting spillet enklere?", a: "Nei. Tingene påvirker bare utseendet. De endrer aldri behov, Care Score eller diplomet, og det finnes ingen dyrlege eller medisin i Ønsker – aldri «betal for å redde kjæledyret ditt»." },
            { q: "Er det likt for voksne?", a: "Ja. Hvis du bruker PetPrep alene for å prøve en rase, gjelder det samme: de første 7 dagene er gratis, og 12-ukersutfordringen koster 49,99 € per kjæledyr." },
          ],
        },
      ],
    },
    faq: {
      meta: {
        title: "Ofte stilte spørsmål – det foreldre spør om PetPrep",
        description:
          "Svar om PetPrep: tid per dag, bruk som voksen, personvern og posisjon, skritt, søsken, hva om barnet ikke klarer det, språk, arter og ekte kjæledyr.",
      },
      eyebrow: "Ofte stilte spørsmål",
      title: "Det foreldre lurer på.",
      lead: "Korte, ærlige svar. Savner du noe? Skriv til oss.",
      blocks: [
        {
          type: "faq",
          items: [
            { q: "Hvem er PetPrep for?", a: "For alle barn som ber om et kjæledyr, og for foreldre som vil vite om løftet holder. Voksne bruker det også for å teste om en bestemt rase virkelig passer for dem før de kjøper eller adopterer." },
            { q: "Kan jeg bruke PetPrep på egen hånd, uten barn?", a: "Ja. Opprett en konto som forelder og legg til deg selv som passerprofil – et kallenavn er nok, la fødselsåret stå tomt. Velg rasen, lag en sekssifret kode, og velg så «I'm a kid» («Jeg er et barn») på samme telefon eller en annen og skriv inn koden – slik blir du passeren. Fordi det blir familiens hund, kan du senere legge til partneren din eller barna, så dere steller den sammen. Prisen er den samme som for familier." },
            { q: "Hvor mye tid tar det hver dag?", a: "Noen minutter til mat, vann og rydding – pluss turen en ekte hund uansett ville trengt." },
            { q: "Sporer appen hvor barnet mitt er?", a: "Nei. Til turene teller den bare skritt. Hvis du tillater det, leser den dem fra Apple Helse (iPhone) eller Health Connect (Android) – bare lesing og bare skritt; der det er mulig, bruker den også telefonens bevegelsessensor. Den ber om tillatelse på turskjermen. GPS brukes ikke." },
            { q: "Trenger barnet mitt en e-postadresse?", a: "Nei. Du oppretter kontoen; barnet logger inn med en sekssifret kode som du lager. Vi lagrer bare et kallenavn og eventuelt et fødselsår." },
            { q: "Hva skjer hvis barnet mitt glemmer det?", a: "Kjæledyret sender først skånsomme påminnelser. Hvis et behov blir stående på null, blir kjæledyret sykt og tilbringer 12 timer hos dyrlegen. Etter et helt døgn uten stell tar det virtuelle dyrehjemmet det – og dere kan begynne på nytt." },
            { q: "Kan søsken dele et kjæledyr?", a: "Ja. Hvert barn signerer sin egen kontrakt, hver handling godskrives den som gjorde den, og hvert barn får sin egen rettferdige Care Score." },
            { q: "Hva med skole og leggetid?", a: "Angi stille timer. Da roer kjæledyret seg, ingenting sendes, og måltider som faller helt innenfor stille timer, tar du deg av." },
            { q: "Er det skummelt for barn?", a: "Nei. Konsekvensene er ekte, men skånsomme: Kjæledyret kommer til dyrlegen eller på dyrehjem, aldri noe grafisk, og det er alltid mulig å starte på nytt." },
            { q: "Hvilke dyr er tilgjengelige?", a: "I dag [hunder](species:dog) og [katter](species:cat): 12-ukersutfordringen med hvilken som helst rase i [dyreleksikonet](page:animals), som også viser behovene deres med kilder, eller med en blandingshund eller huskatt. Familiens første kjæledyr er gratis i 7 dager. Flere dyrearter er planlagt." },
            { q: "Hvilke språk?", a: "Appen finnes på engelsk og slovensk, og dette nettstedet på 15 språk. Flere språk kommer i appen når PetPrep lanseres i nye land." },
            { q: "Hva skjer når vi får et ekte kjæledyr?", a: "«Mitt ekte kjæledyr» blir en egen del av appen for det ekte dyret deres. Dere kan bruke den uten 12-ukersutfordringen, og det virtuelle kjæledyret blir værende. Den er planlagt." },
            { q: "Kan barnet mitt leke med kjæledyret?", a: "Ja. I 12-ukersutfordringen kan barnet leke med ball eller kose når det vil, og en katt jakter på en fjærstang. Lek løfter humøret til kjæledyret, men endrer aldri Care Score." },
            { q: "Kan kjæledyret få et navn?", a: "Ja. En forelder kan gi det et navn og endre det når som helst. Navnet vises på barnets skjerm, i albumet og på diplomet." },
            { q: "Kan forelder og barn dele én telefon?", a: "Ja. Trykk på Spill som ved barnet i foreldreappen, så bytter telefonen til barnets spill. Tilbake til foreldrevisningen kommer du med din innlogging. På en delt telefon teller skritt bare mens barnets profil er aktiv." },
            { q: "Hva om vi reiser til en annen tidssone?", a: "Du kan endre tidssonen for hele familien eller for hvert kjæledyr, slik at måltider og stille timer følger klokka der dere er. Appen foreslår det når telefonen er i en annen tidssone." },
            { q: "Hva gjør en katt i stedet for å gå tur?", a: "En katt får lekestunder med en fjærstang, og kattedoen må renses og byttes hver uke. Langhårede raser må også børstes." },
          ],
        },
      ],
    },
    partners: partnerPages.nb,
    investors: {
      meta: {
        title: "Invester i PetPrep – fra forberedelse til livslangt stell av kjæledyr",
        description:
          "PetPrep gjør barnets løfte om til bevis før familien skaffer et kjæledyr, og blir deretter en AI-assistent gjennom hele dyrets liv. Tilgjengelig for iPhone og Android; investornotat på forespørsel.",
      },
      eyebrow: "Investorer",
      title: "Fra en 12-ukersutfordring til et forhold på 10–15 år.",
      lead:
        "PetPrep gir foreldre et objektivt bevis på om barnet er klart for et ekte kjæledyr – og blir deretter værende hos familien gjennom hele dyrets liv.",
      blocks: [
        {
          type: "cards",
          heading: "Muligheten",
          columns: 3,
          items: [
            { title: "Problem", text: "Barn lover å ta vare på et kjæledyr; foreldre har ingen nøytral måte å teste det på før de binder seg til utgifter og mange år med stell." },
            { title: "Løsning", text: "En realistisk simulering over 12 uker med foreldreoversikt i sanntid og en objektiv Care Score, som avsluttes med et Ansvarsdiplom." },
            { title: "Utvidelse", text: "Når det ekte kjæledyret flytter inn: en AI-assistent med data fra halsbåndet, AI som første kontakt med dyrlege, vekst og ernæring, DNA-tester og partnertjenester." },
          ],
        },
        {
          type: "table",
          heading: "Forretningsmodell",
          head: ["Inntektskilde", "Modell", "Status"],
          rows: [
            [
        "7 dagers gratis prøveperiode",
        "Familiens første kjæledyr, hele utfordringen, uten kort; deretter 49,99 € (kundeanskaffelse)",
        "I appen",
      ],
            ["12-ukersutfordringen fra PetPrep", "49,99 € per kjæledyr, engangskjøp", "Besluttet"],
            ["Ønsker – ting til kjæledyret (bare kosmetisk)", "Kjøp i appen: 5,99 € per ting, godbiter 2,99 € for 10, pakke 15,99 €; også i den gratis uken", "Tilgjengelig i appen"],
            ["Partnertilbud", "Provisjon fra butikker, forsikringsselskaper, dyrleger og trenere", "Planlagt"],
            ["AI-assistent for det ekte kjæledyret", "Abonnement", "Planlagt"],
            ["DNA-tester for hunder og katter", "Salg av tester og partnerprovisjon", "Planlagt"],
          ],
        },
        {
          type: "list",
          heading: "Bygget så langt",
          items: [
            "Spillmotor på serveren med synkronisering i sanntid, testet med simuleringer av hele døgn, overgangen til og fra sommertid og uvanlige familiesituasjoner.",
            "Familier med flere foreldre, flere barn og delte kjæledyr, med rettferdig score per barn.",
            "Unike fotorealistiske AI-kjæledyr med målte og begrensede AI-kostnader; mediene lagres på leide servere i Tyskland (Hetzner, EU).",
            "Kjæledyrenes behov bygger på siterte veterinærmedisinske kilder og kennelklubber, og hvert tall kan spores til kilden.",
            "Innebygd barnesikkerhet: innlogging med PIN uten e-post, minimalt med data, ingen reklame, bare kontrollerte medier.",
          ],
        },
        {
          type: "prose",
          heading: "Fase",
          paragraphs: [
            "PetPrep har vært tilgjengelig i App Store og på Google Play siden desember 2026. Det første markedet er Slovenia og regionen, deretter DACH og Storbritannia; produktet er bygget for global lokalisering fra første dag.",
            "Grunnlegger: David Tacer, programvareutvikler og gründer. Mer [om oss](page:about).",
          ],
        },
        { type: "callout", title: "Be om investornotatet.", text: "Vi deler notat, presentasjon og datarom på forespørsel.", tone: "dark" },
        { type: "contact" },
      ],
    },
    contact: {
      meta: {
        title: "Kontakt PetPrep – familier, personvern, partnere, investorer",
        description: "Kontakt PetPrep: spørsmål fra familier, henvendelser om personvern, partnerskap og henvendelser fra investorer. Vi svarer på engelsk eller slovensk.",
      },
      eyebrow: "Kontakt",
      title: "Vi leser hver eneste melding.",
      lead: "Skriv til riktig innboks, så svarer vi så snart vi kan, på engelsk eller slovensk.",
      blocks: [{ type: "contact" }, { type: "company", heading: "Opplysninger om selskapet" }],
    },
    privacy: {
      navLabel: "Personvern",
      meta: {
        title: "Personvernerklæring – PetPrep",
        description: "Hvordan PetPrep samler inn, bruker og beskytter personopplysninger om foreldre og barn, og hvordan du utøver rettighetene dine etter GDPR.",
      },
      eyebrow: "Juridisk",
      title: "Personvernerklæring",
      lead: "Oversettelse – kun den engelske versjonen er juridisk bindende. PetPrep er først og fremst laget for barn, så vi samler inn så lite som mulig og forklarer nøyaktig hva vi gjør med det.",
      blocks: [
        {
          type: "legal",
          sections: [
            {
              heading: "1. Hvem som er ansvarlig",
              paragraphs: [
                "Behandlingsansvarlig for personopplysninger som behandles via PetPrep-appen og dette nettstedet, er {company}, {address}; {companyIds}. Kontakt for spørsmål om personvern: {privacyEmail}.",
              ],
            },
            {
              heading: "2. Hva vi samler inn",
              items: [
                "Foreldrekonto: navn (det familien kaller deg), e-postadresse, passord (lagres bare som en sikker hash), enhetens tidssone og tidspunktet da du godtok vilkårene og denne erklæringen.",
                "Innlogging med Google eller Apple (i appen): i stedet for et passord lagrer vi konto-ID-en fra Google eller Apple, den bekreftede e-postadressen din (hos Apple kan det være en videresendingsadresse som skjuler din egen) og navnet de sender til oss.",
                "Passerprofil (et barn eller en voksen som steller kjæledyret): et kallenavn på opptil 30 tegn og eventuelt et fødselsår – står tomt for en voksen. Ingen e-post, ikke noe passord, ikke noe etternavn og ingen fødselsdato.",
                "Enheter: telefonmodellen (for eksempel «iPhone», aldri et navn brukeren har gitt telefonen) og, for varsler, et push-token, plattform og appversjon.",
                "Stellaktivitet: handlinger i simuleringen (mat, vann, rydding, turer), daglig antall skritt (eller antall rulletak med rullestol i tilpasset modus – se punkt 3 og 4), score og rapporter.",
                "Ansvarskontrakten: barnets signatur med fingeren, lagret som en vektorlinje sammen med tidspunktet for signeringen.",
                "Koder: innloggings- og invitasjonskoder lagres bare som hasher og utløper.",
                "Feilrapporter fra appen: Hvis appen fryser eller krasjer, kan den sende en kort teknisk rapport til serveren vår i EU (feiltype og feiltekst, sted i koden, app- og OS-versjon, skjermnavn, rolle som forelder/barn). Den inneholder ikke navn, e-postadresse, bruker-ID eller IP-adresse, deles ikke med noen tredjepart og slettes etter 30 dager.",
                "Listen for tidlig tilgang (dette nettstedet): e-postadressen din, språket på siden, siden og skjemaet der du meldte deg på, rasen hvis du valgte en, UTM-merkene i lenken du kom via (hvis den hadde noen), nettstedet du kom fra (bare vertsnavnet) og tidspunktet for og ordlyden av samtykket ditt. Vi lagrer ikke IP-adressen din. Vi beholder opplysningene på serveren vår i EU til du ber om at de slettes.",
                "Partnerskjema (dette nettstedet): firmanavn, navn på kontaktpersonen, e-postadresse og melding. Vi bruker dem bare til å svare på henvendelsen din, oppbevarer dem i 12 måneder og sletter dem deretter. Rettslig grunnlag er samtykket ditt, som du gir ved å krysse av i ruten før du sender.",
                "Sidene «Hvor mye jobb er en hund?» og raseguiden «Hvilken rase passer for deg?» (dette nettstedet): hvis du skriver inn e-postadressen din og krysser av i samtykkeboksen, lagrer vi e-postadressen din, tidspunktet for og ordlyden av samtykket, hvor du la den igjen (kalkulatoren eller quizresultatet), siden, rasen du valgte, om du så på en hund eller en valp, quizresultatet (opptil tre raser) og svarene dine på spørsmålene, språket på siden, UTM-merkene i lenken du kom via (hvis den hadde noen), nettstedet du kom fra (bare vertsnavnet) og hvor mange ganger og når du sist skrev inn adressen. Vi lagrer verken IP-adressen eller navnet ditt. Vi beholder opplysningene på serveren vår i EU til du ber om at de slettes. Den utskrivbare oppsummeringen lages i nettleseren din og sendes ingen steder.",
                "Innløsning av gavekort (denne nettsiden): forelderen logger inn med Google, Apple eller med e-postadresse og passord. Ved e-postadresse og passord sjekker serveren vår dem mot den eksisterende foreldrekontoen og lagrer aldri passordet i klartekst; fra Google eller Apple får vi bare kontoens identifikator og lagrer ingen andre opplysninger fra dem. Et kortvarig innloggingstoken holdes i nettleserens minne i høyst 15 minutter. Under videresendingen til Google eller Apple og tilbakevendingen finnes to oppføringer (petprep.signin og petprep.webSession.handoff) bare i øktlagringen til denne nettleserfanen. De slettes så snart returneringssiden leser dem, ellers når fanen lukkes; overleveringen godtas bare innen 60 sekunder. Etter utlogging eller når fanen lukkes, er ingenting lagret i nettleseren. På serveren vår blir bare kortvarige tekniske poster igjen: en post om innloggingstokenet (konto-ID og tidspunkter, ikke navn eller e-postadresse) som slettes automatisk omtrent to døgn etter utløp, og tellere for begrensning (mislykkede forsøk per konto i hashet form i 15 minutter; forespørsler per nettverksadresse i høyst én time).",
                "Kjøp på dette nettstedet (gavekort, Kjæledyrløftet): du betaler på en betalingsside fra Stripe. Kortopplysninger eller andre betalingsopplysninger skriver du inn direkte hos Stripe; vi ser eller lagrer dem aldri. Fra Stripe mottar og lagrer vi e-postadressen din, navnet ditt og landet ditt, produktet, beløpet inkl. mva., valutaen, språket for kjøpet, Stripes betalings-ID-er og tidspunktet for betaling, refusjon eller tvist, i tillegg til vårt eget ordrenummer. E-postadressen bruker vi til å sende gavekortkoden eller nedlastingslenkene til settet og til hjelp med bestillingen, ikke til nyheter: et kjøp setter deg ikke på noen e-postliste. En gavekortkode lagres bare hashet og kryptert, sammen med når og i hvilken familie den ble løst inn.",
                "«Hvor hørte du om PetPrep?» (appen): et frivillig spørsmål ved registrering, eller én gang senere på foreldreoversikten. Vi lagrer svaret du velger (for eksempel venner eller familie, Instagram, skole eller barnehage, søkemotor), bare ved «Annet» eller «Annonse» en kort merknad på inntil 60 tegn, og tidspunktet for svaret. Bare foreldre blir spurt.",
                "Åpninger av oversikten (appen): når en forelder åpner foreldreoversikten, registrerer vi tidspunktet og hva som åpnet den (oppstart av appen, retur til appen eller trykk på et varsel), høyst én gang hvert 30. minutt. Slik ser vi om foreldre virkelig bruker PetPrep under utfordringen. Registreringene inneholder ingen opplysninger om barnet og slettes automatisk etter 400 dager.",
                "«Vi har fått et ekte kjæledyr» (appen, under forberedelse): hvis du åpner denne delen, registrerer vi når du åpnet den første og siste gang. Hvis du svarer, lagrer vi prisen du valgte (bare gratis, 2,99 € eller 5,99 € i måneden) og, bare hvis du krysser av for «Gi meg beskjed når det er klart», e-postadressen vi skal varsle. Der selges ingenting. Du kan når som helst trekke tilbake varselet på samme sted i appen.",
                "Kjøp i appen: fra butikken får vi via RevenueCat vite hvilket produkt som er kjøpt og i hvilken butikk, transaksjonsnummeret, tidspunktet for kjøpet eller refusjonen og den interne ID-en til foreldrekontoen. Vi mottar aldri kortopplysninger.",
                "Serverlogger: når appen eller dette nettstedet kontakter serveren vår, registrerer den IP-adressen, tidspunktet, adressen som ble bedt om, og typen app eller nettleser. Vi bruker dette bare til sikkerhet og feilsøking; bare de nyeste oppføringene beholdes, og eldre overskrives automatisk.",
              ],
            },
            {
              heading: "3. Helse- og treningsdata (skritt, Apple Helse og Health Connect)",
              paragraphs: [
                "PetPrep får tilgang til og samler inn én type helse- og treningsdata: hvor mange skritt passeren går hver dag (fysisk aktivitet). Vi bruker dem bare til én funksjon – kjæledyrets daglige tur i simuleringen: Barnet går, og skrittene teller som kjæledyrets tur.",
                "Slik får vi tilgang: Appen på barnets telefon teller skritt. Hvis du tillater det i systemets dialogboks for tillatelser, leser den dem fra Apple Helse (iPhone) eller Health Connect (Android) – bare lesing og bare skritt. Der det er mulig, bruker den også telefonens bevegelsessensor (Android: tillatelsen «Fysisk aktivitet»; iPhone: «Bevegelse og trening»); uten tillatelse til Apple Helse eller Health Connect er det bare bevegelsessensoren som teller.",
                "Hva vi samler inn: Appen sender bare dagens totale antall skritt til serveren vår, kilden (Apple Helse, Health Connect eller bevegelsessensoren) og tidspunktet da det ble sendt. Vi lagrer én daglig sum per passerprofil – aldri enkeltbevegelser, ruter, posisjon, puls, søvn, vekt eller andre helsedata. Vi skriver aldri noe til Apple Helse eller Health Connect.",
                "Slik bruker og deler vi dem: Antall skritt brukes bare til å gjennomføre turen i simuleringen og til å vise den for forelderen (foreldreoversikt og rapporter). Vi bruker dem ikke til reklame, profilering, helsevurderinger eller trening av AI-modeller, vi selger dem ikke, og vi deler dem ikke med tredjeparter; bare vår hostingleverandør (Hetzner, servere i EU) lagrer dem på våre vegne. Vår bruk av data mottatt fra Health Connect følger retningslinjene for tillatelser i Health Connect, inkludert kravene om begrenset bruk (Limited Use).",
                "Rettslig grunnlag og lagringstid: Lesing av skritt er valgfritt og skjer bare med tillatelsen du gir på enheten; vi behandler den daglige summen for å levere tjenesten du har valgt (oppfyllelse av en avtale). Antall skritt er med i familiens dataeksport og slettes sammen med passerprofilen eller kontoen din; det forsvinner fra de krypterte sikkerhetskopiene våre innen 35 dager.",
                "Du kan når som helst trekke tilbake tillatelsen i innstillingene på enheten: iPhone → Innstillinger → Helse → Datatilgang og enheter → PetPrep; Android → Health Connect → Apptillatelser → PetPrep. Tillatelsen til bevegelsessensoren kan trekkes tilbake i telefonens innstillinger for PetPrep-appen. Turen teller da ingen nye skritt.",
              ],
            },
            {
              heading: "4. Tilpasset modus (rulletak med rullestol)",
              paragraphs: [
                "Tilpasset modus er for barn som bruker rullestol: Turen teller da rulletak i stedet for skritt. En forelder slår den på i appen; nedenfor beskriver vi hvilke data vi da behandler.",
                "Hvis en forelder slår på tilpasset modus for et barn, lagrer vi bare at den er slått på. Vi spør ikke om og lagrer ikke noen grunn, diagnose eller helsetilstand.",
                "Mens modusen er på, leser appen på barnets telefon bare rulletak i stedet for skritt – fra Apple Helse (registrert av en Apple Watch), med en egen tillatelse som bare gir lesetilgang. På Android leser ikke appen rulletak; i stedet registrerer en forelder turminuttene. Den bruker da ikke bevegelsessensoren. Bare dagens antall rulletak sendes til serveren vår; vi noterer for den dagen at det telles rulletak.",
                "En forelder kan registrere turminutter for et barn i tilpasset modus (bare for i dag). Vi lagrer datoen, antall minutter og hvilken forelder som registrerte turen.",
                "Fordi en påslått tilpasset modus kan tyde på en helsetilstand hos barnet, behandler vi det bare på grunnlag av ditt uttrykkelige samtykke (GDPR art. 9 nr. 2 bokstav a), som du gir som forelder eller verge på barnets vegne (GDPR art. 8) ved å slå på bryteren. Du kan når som helst slå av modusen; appen teller da skritt igjen.",
                "Disse dataene (bryteren, dager som telles i rulletak, og registrerte turer) er med i familiens dataeksport og slettes sammen med barnets profil eller kontoen din; de forsvinner fra de krypterte sikkerhetskopiene våre innen 35 dager, som alle andre data.",
              ],
            },
            {
              heading: "5. Hva vi ikke samler inn",
              items: [
                "Ingen posisjon: PetPrep bruker ikke GPS.",
                "Ingen andre helsedata fra Apple Helse eller Health Connect enn det daglige antallet skritt eller rulletak.",
                "Ingen reklame og ingen SDK-er for reklame eller sporing fra tredjeparter i appen.",
                "Ingen chat mellom brukere.",
                "Ingen informasjonskapsler for reklame på dette nettstedet uten din tillatelse. Informasjonskapsler for analyse settes bare hvis du tillater det (se Informasjonskapsler nedenfor). For besøkende fra USA gjelder en annen regel (avsnitt 15).",
              ],
            },
            {
              heading: "6. Hvorfor vi behandler data (formål og rettslig grunnlag)",
              items: [
                "For å levere tjenesten du har bedt om: kontoer, simuleringen, foreldreoversikten, rapporter og varsler (oppfyllelse av en avtale).",
                "For å behandle kjøp via App Store eller Google Play (oppfyllelse av en avtale).",
                "For den daglige turen (daglig antall skritt – helse- og treningsdata, se punkt 3): oppfyllelse av en avtale; lesing fra Apple Helse, Health Connect eller bevegelsessensoren bare med tillatelsen du gir på enheten.",
                "For tilpasset modus (at den er slått på, rulletak og registrerte turer): forelderens uttrykkelige samtykke, gitt ved å slå på bryteren (GDPR art. 9 nr. 2 bokstav a og art. 8 – se punkt 4).",
                "For å holde tjenesten sikker, for eksempel ved å begrense gjentatte innloggingsforsøk (berettiget interesse).",
                "For å drifte og sikre tjenesten med feilrapporter fra appen som hjelper oss å rette opp frysing og krasj (berettiget interesse).",
                "For å oppfylle rettslige forpliktelser, for eksempel regnskap for kjøp (rettslig forpliktelse).",
                "For å sende deg e-post om lanseringen av PetPrep hvis du har meldt deg på listen for tidlig tilgang (samtykke – du kan melde deg av i hver e-post).",
                "For å svare på en henvendelse sendt via partnerskjemaet (samtykke – vi oppbevarer opplysningene i 12 måneder).",
                "For å sende deg PetPrep-nyheter og tips på e-post hvis du har skrevet inn e-postadressen din og krysset av i samtykkeboksen på sidene «Hvor mye jobb er en hund?» eller i raseguiden (samtykke – du kan melde deg av i hver melding og når som helst be om at opplysningene slettes).",
                "For å forstå hvordan besøkende bruker dette nettstedet, med Google Analytics, bare hvis du tillater informasjonskapsler for analyse (samtykke – du kan når som helst endre det under Innstillinger for informasjonskapsler).",
                "For å måle hvordan annonsene våre på Facebook og Instagram fungerer, og vise dem til personer som kan være interessert, med Meta-pikselen, bare hvis du tillater informasjonskapsler for markedsføring (samtykke – du kan når som helst endre det under Innstillinger for informasjonskapsler).",
                "For å selge og levere kjøp på dette nettstedet (sende gavekortkoden eller settet, hjelp, refusjoner og tvister) (oppfyllelse av avtale) og for å oppbevare ordreopplysningene loven krever (rettslig forpliktelse).",
                "For å forstå om PetPrep er nyttig og hvordan familier finner det: svaret på «Hvor hørte du om PetPrep?», åpninger av oversikten og svar i «Vi har fått et ekte kjæledyr» (berettiget interesse; spørsmålet er frivillig, og vi ser bare på opplysningene som samlede tall).",
                "For å gi deg beskjed når «Vi har fått et ekte kjæledyr» er klart, hvis du krysset av for «Gi meg beskjed når det er klart» (samtykke – du kan når som helst trekke det tilbake i appen).",
                "For å sende deg nyheter, tips og tilbud fra PetPrep på e-post hvis du krysset av for det da du opprettet kontoen i appen, eller slo det på i appens innstillinger (samtykke – du kan når som helst trekke det tilbake i appen eller med lenken i hver melding).",
                "For å skrive til deg på e-post om tjenesten: når prøveperioden snart er over eller er over, når ingen har stelt kjæledyret på en stund, og når utfordringen er fullført. Vi sender disse e-postene fra vår egen server; de kan inneholde kjæledyrets navn, men aldri barnets (berettiget interesse – du kan slå dem av med lenken i hver slik e-post). Vi sletter de sendte kopiene etter 90 dager.",
              ],
            },
            {
              heading: "7. Barn",
              paragraphs: [
                "Bare en forelder eller verge kan opprette en konto og legge til et barn. Forelderen bestemmer hva barnet kan gjøre, og kan når som helst slette barnets profil. Vi ber aldri et barn om kontaktopplysninger, viser aldri reklame og tillater aldri kontakt med fremmede.",
                "Kontoinnehaveren kan også opprette en passerprofil for seg selv eller for en annen voksen i familien – for eksempel for å teste om en rase passer før kjøp eller adopsjon. De samme reglene og det samme minimum av data gjelder for en slik profil; alle beskyttelser som er laget for barn, gjelder også for den.",
              ],
            },
            {
              heading: "8. AI-genererte bilder og videoer",
              paragraphs: [
                "Bildet og de korte videoene av hvert kjæledyr lages av en AI-tjeneste bare ut fra en beskrivelse av kjæledyret (rase, pels, tegninger og lignende). Beskrivelsen inneholder aldri navn eller opplysninger om familien din. Ferdige medier lagres på leide servere i Tyskland (Hetzner, EU) og vises via kortvarige lenker.",
              ],
            },
            {
              heading: "9. Tjenesteleverandører",
              items: [
                "Hosting: Hetzner Online (servere i EU).",
                "Generering av AI-bilder og -videoer: fal.ai (mottar bare beskrivelsen av kjæledyret).",
                "Push-varsler: Apple Push Notification service og Firebase Cloud Messaging via Expo; tittelen på et varsel kan være kjæledyrets navn, hvis du har gitt det et, men varslene inneholder aldri navnet på barnet.",
                "Kjøp: Apple App Store og Google Play; administrasjon av kjøp via RevenueCat (mottar den interne ID-en til foreldrekontoen og opplysninger om kjøpet, aldri barnets data).",
                "E-post med nyheter fra PetPrep: Klaviyo. Bare for personer som har sagt ja til tidlig tilgang eller nyheter, på dette nettstedet eller i appen, mottar det e-postadressen, språket og datoen og kilden for samtykket; for påmeldinger på nettstedet også siden og, hvis du valgte dem, dyret og rasen. Hvis personen også har en foreldrekonto, mottar det registreringsdatoen, om familien har en hund eller en katt i appen, og om den har brukt prøveperioden, kjøpt noe eller løst inn et gavekort. Det mottar aldri et barns opplysninger eller noens navn. Foreldre som ikke har sagt ja til nyheter, overføres ikke til Klaviyo.",
                "Samtykke til informasjonskapsler på nettstedet: Kockica (lagrer samtykkevalget ditt).",
                "Analyse av nettstedet: Google Analytics 4 fra Google Ireland Ltd., bare med ditt samtykke; IP-adresser lagres ikke av Google Analytics 4.",
                "Måling av annonsene våre: Meta-pikselen fra Meta Platforms Ireland Ltd., bare hvis du tillater informasjonskapsler for markedsføring. Meta mottar adressen til siden du besøker, tekniske opplysninger om nettleseren og enheten din, IP-adressen din og ID-er fra informasjonskapsler, samt opplysning om at du har trykket på en appbutikk-knapp, startet et kjøp eller lagt igjen e-posten din (aldri selve e-postadressen). Den kjører ikke på sidene våre for barn. Vi og Meta er felles behandlingsansvarlige for innsamlingen av disse opplysningene og overføringen til Meta; den videre behandlingen er beskrevet i [Metas personvernerklæring](https://www.facebook.com/privacy/policy/).",
                "Taggstyring på nettstedet: Google Tag Manager fra Google Ireland Ltd.; setter ikke selv informasjonskapsler, og taggene den laster inn, følger samtykket ditt.",
                "Innebygde videoer: YouTube fra Google Ireland Ltd. (youtube-nocookie.com), lastes først når du trykker på spill av og tillater informasjonskapsler for markedsføring.",
                "Betalinger på dette nettstedet: Stripe (Managed Payments). Selger er Link, en tjeneste fra Stripe: Link krever inn mva., sender kvittering og faktura og håndterer spørsmål om betaling og tvister; på kontoutskriften står LINK.COM*. Betalingene behandles av Stripe Technology Europe Ltd. (Irland) eller et annet Stripe-selskap. For opplysningene du skriver inn ved betalingen, gjelder også [Stripes personvernerklæring](https://stripe.com/privacy); Stripe kan overføre opplysninger utenfor EU med egne garantier. Stripe-kontoen for dette salget eies av {distributor}, som selger på vegne av {company}.",
                "E-post om bestillingen (gavekortkode, lenker til settet) og om kontoen (koder for å bekrefte e-postadressen og for passordet): sendes fra vår egen e-postserver.",
                "Overføring utenfor EU: noen av disse leverandørene (Apple, Google, Meta, Expo, RevenueCat, Klaviyo, Stripe) kan også behandle data i USA. Overføringen bygger på rammeverket for personvern mellom EU og USA (Data Privacy Framework) hvis leverandøren er sertifisert, og ellers på standard personvernbestemmelser godkjent av Europakommisjonen. Skriv til {privacyEmail} hvis du vil vite mer.",
              ],
            },
            {
              heading: "10. Hvor lenge vi lagrer data",
              paragraphs: [
                "Vi lagrer dataene dine så lenge kontoen din finnes. Når du sletter et barns profil eller kontoen din i appen, slettes dataene umiddelbart og kan ikke gjenopprettes; de forsvinner automatisk fra de krypterte sikkerhetskopiene våre innen 35 dager. Opplysninger vi er lovpålagt å oppbevare (for eksempel om kjøp), oppbevares så lenge loven krever. Feilrapporter fra appen slettes automatisk etter 30 dager.",
                "Bestillinger på nettstedet (bestillingen og kjøperens e-postadresse, navn og land) lagrer vi så lenge vi trenger dem til levering, hjelp, refusjoner og tvister, og så lenge regnskaps- og skatteregler krever det. Åpninger av oversikten slettes etter 400 dager. Svar på «Hvor hørte du om PetPrep?» og i «Vi har fått et ekte kjæledyr» lagres så lenge kontoen din finnes; e-postadressen for varselet slettes så snart du trekker det tilbake eller sletter kontoen.",
              ],
            },
            {
              heading: "11. Rettighetene dine",
              paragraphs: [
                "Du har rett til innsyn i, retting, eksport og sletting av dataene dine, til å protestere mot og begrense behandlingen og til å klage til en tilsynsmyndighet – i Slovenia informasjonskommissæren (Informacijski pooblaščenec). I appen kan du eksportere alle familiens data som en fil (Control → Account → Export my data) og slette et barns profil eller hele kontoen din. For alt annet kan du skrive til {privacyEmail}. Du har også rett til å få dataene dine i et maskinlesbart format, og du kan når som helst trekke tilbake et samtykke; det påvirker ikke behandlingen før tilbaketrekkingen. Vi svarer på henvendelser innen en måned. En konto krever et navn og en e-postadresse; alt annet er frivillig. Vi tar ingen automatiserte avgjørelser som har rettslige eller tilsvarende betydelige virkninger for deg eller barnet ditt.",
              ],
            },
            {
              heading: "12. Sikkerhet",
              paragraphs: [
                "Passord og koder lagres som hasher, forbindelsene er kryptert, oppdateringer i sanntid leveres bare til medlemmer av familien din, og AI-medier kontrolleres før de når barnets skjerm.",
              ],
            },
            {
              heading: "13. Endringer",
              paragraphs: ["Vi gir deg beskjed i appen om viktige endringer før de trer i kraft. Datoen øverst viser den nyeste versjonen."],
            },
            {
              heading: "14. YouTube API-tjenester",
              paragraphs: [
                "PetPrep publiserer egne korte videoer på sin egen YouTube-kanal (@petprep-si) med et internt verktøy som bruker YouTube API-tjenester. Verktøyet logger bare inn på vår egen kanal, med vår egen Google-konto. Det ber aldri besøkende på dette nettstedet eller brukere av appen om å logge inn med Google, og det verken får tilgang til, samler inn, lagrer eller deler data om YouTube-brukere.",
                "Når du ser videoene våre på YouTube eller innebygd på dette nettstedet, gjelder [YouTubes vilkår for bruk](https://www.youtube.com/t/terms), og Google behandler data som beskrevet i [Googles personvernerklæring](https://policies.google.com/privacy).",
                "De eneste dataene verktøyet lagrer, gjelder våre egne opplastinger: video-ID, tittel og tidspunkt for opplasting. Tillatelsen vi har gitt verktøyet, kan når som helst trekkes tilbake på [siden for Googles sikkerhetsinnstillinger](https://security.google.com/settings/security/permissions); etter tilbaketrekking sletter vi de lagrede autorisasjonstokenene innen 7 dager.",
              ],
            },
          ],
        },
        {
          type: "cookies",
          heading: "15. Informasjonskapsler",
          paragraphs: [
            "Nødvendige informasjonskapsler holder nettstedet i gang og husker samtykkevalget ditt. Alle andre informasjonskapsler settes bare hvis du tillater dem i banneret, etter kategori: funksjonelle (ekstra funksjoner), analyse (Google Analytics: hvilke sider som besøkes) og markedsføring (Meta-pikselen, som måler annonsene våre på Facebook og Instagram, og YouTube-videoer innebygd på noen sider; vi viser ikke annonser på dette nettstedet). Google Tag Manager setter ikke selv informasjonskapsler, og hver tagg den laster inn, følger valget ditt. Du kan når som helst endre eller trekke tilbake valget ditt.",
            "Besøkende fra USA: Overalt der denne erklæringen sier at informasjonskapsler for analyse eller markedsføring bare settes med ditt samtykke, gjelder en annen regel hvis tidssonen i nettleseren din er i USA. Der viser vi ikke banneret, og disse informasjonskapslene er på fra starten, unntatt på sidene våre for barn, der Google Analytics, Google Tag Manager og Meta-pikselen ikke kjører. Du kan når som helst slå dem av i innstillingene for informasjonskapsler nederst på hver side. Hvis du slår dem av, husker vi det i opptil 400 dager i en nødvendig informasjonskapsel (petprep_cookie_optout). Hvis nettleseren din sender signalet Global Privacy Control, behandler vi det som et avslag og slår dem ikke på. Vi leser tidssonen bare i nettleseren din; vi lagrer den ikke og sender den ikke til noen for dette formålet.",
            "Tabellen nedenfor lages automatisk av samtykkebanneret ut fra det det finner på dette nettstedet, så den viser informasjonskapslene vi faktisk bruker.",
            "Øktlagring i denne nettleserfanen: når du kommer inn, husker nettstedet i fanens øktlagring (nøkkel petprep.utm) UTM-merkene (utm_*) i lenken du kom via og vertsnavnet på det første andre nettstedet du kom fra. Det er ikke en informasjonskapsel, den blir i nettleseren din, slettes når du lukker fanen og sendes til oss bare hvis du sender inn et e-postskjema og gir samtykke, slik at vi ser hvilken kampanje påmeldingen kommer fra.",
            "Lokal lagring i denne nettleseren: når du lukker feltet eller vinduet for påmelding til appen, eller legger igjen e-postadressen din i et skjema for tidlig tilgang, noterer nettstedet det i nettleserens lokale lagring (nøkkel petprep.prompt: tidspunktet for lukkingen og at en påmelding er gjort; ingen e-postadresse og ingen identifikator), slik at det ikke spør igjen. Det er ikke en informasjonskapsel, den blir i nettleseren din og sendes aldri til oss. Hvis du velger et sted i listen over hundesalonger, husker nettstedet det på samme måte (nøkkel petprep.groomerTown).",
          ],
          settings: "Endre innstillinger for informasjonskapsler",
          fallback: "Listen over informasjonskapsler lastes sammen med samtykkebanneret. Hvis du ikke ser den, må du tillate skript på denne siden eller skrive til {privacyEmail}.",
        },
      ],
    },
    terms: {
      navLabel: "Brukervilkår",
      meta: {
        title: "Brukervilkår – PetPrep",
        description:
          "Vilkårene for bruk av PetPrep-appen og nettstedet: kontoer og barneprofiler, 12-ukersutfordringen og diplomet, kjøp og refusjon, AI-innhold, tilpasset modus, rimelig bruk, sletting og lovvalg.",
      },
      eyebrow: "Juridisk",
      title: "Brukervilkår",
      lead: "Oversettelse – kun den engelske versjonen er juridisk bindende. Reglene for bruk av PetPrep, skrevet for å bli lest.",
      blocks: [
        {
          type: "legal",
          sections: [
            {
              heading: "1. Tjenesten",
              paragraphs: [
                "PetPrep leveres av {company}, {address}; {companyIds} – det samme selskapet som er behandlingsansvarlig etter personvernerklæringen. Disse vilkårene gjelder for PetPrep-appen og nettstedet petprep.si.",
                "I App Store og Google Play distribueres PetPrep-appen på vegne av og for regning av {company} av {distributor}, {distributorAddress}; {distributorIds}, og derfor oppgir butikken dette foretaket som selger. Betalinger behandles av Apple og Google. {company} er ansvarlig for tjenesten, innholdet og driften av den og for brukerstøtte.",
                "PetPrep er en simulering av stell av kjæledyr. Den hjelper familier og enkeltpersoner med å finne ut om de er klare til å ta vare på et ekte kjæledyr – barn, og voksne som vil teste om en rase passer for dem før de kjøper eller adopterer. Det er et læringsverktøy, ikke veterinærmedisinske eller andre faglige råd.",
              ],
            },
            {
              heading: "2. Kontoer, profiler og barn",
              items: [
                "Kontoer opprettes av voksne: foreldre, verger eller voksne som bruker PetPrep selv. Når du registrerer deg, godtar du disse vilkårene og personvernerklæringen.",
                "Passere (barn eller voksne) steller kjæledyret via en passerprofil som kontoinnehaveren oppretter, og kontoinnehaveren kan også opprette en for seg selv. En profil trenger bare et kallenavn og eventuelt et fødselsår – vi trenger ikke noe mer om et barn, så ikke skriv det inn noe sted i appen.",
                "Et barn logger inn med en sekssifret kode (PIN) som du lager i appen din. Koden er kortvarig og virker bare én gang; gi den bare til barnet den er ment for.",
                "Som forelder eller verge er du ansvarlig for hvordan barnet ditt bruker PetPrep: om appen passer for barnet, hvor mye tid barnet bruker på den, og om barnet er trygt på turene (for eksempel i trafikken). Du kan når som helst stoppe spillet for hvilket som helst kjæledyr.",
                "Du kan invitere en annen forelder inn i familien med en invitasjonskode; begge ser alle familiens data, og begge kan stoppe spillet.",
                "Oppgi korrekte opplysninger, og hold passordet, kodene og enhetene dine sikre.",
              ],
            },
            {
              heading: "3. 12-ukersutfordringen, Care Score og diplomet",
              items: [
                "Utfordringen varer i 12 uker (84 programdager) og starter ved kjøpet eller, for et kjæledyr med den gratis uken, ved fødselen (når kontrakten signeres); den gratis uken teller med i de 12 ukene. Hver omsorgsperson har sin egen sluttdato. Tid der spillet venter på betaling, teller ikke med i de 12 ukene. Hvis du oppgraderer et gratis kjæledyr til utfordringen, starter de 12 ukene ved kjøpet; kjæledyrets alder nullstilles ikke, og dagene før kjøpet er fortsatt synlige i historikken, merket «før utfordringen», men teller verken med i de 12 ukene, i Care Score eller på diplomet.",
                "Care Score (0–100) viser hvor stor andel av de forventede rutinene (mat, vann, rydding, turen, en treningsøkt) passeren gjorde selv; hver sykdom hos kjæledyret trekker den ned. Tid da spillet er stoppet, da kjæledyret er hos dyrlegen, og stille timer teller aldri mot passeren.",
                "Etter 12 uker registreres en endelig score som ikke endres senere; stell etter utfordringen påvirker den ikke. Med en score på 70 eller mer kan du lage et Ansvarsdiplom (PDF) i appen; under 70 får du en rapport om utfordringen.",
                "Hvis mat, vann eller renslighet står på 0 % i 24 timer, blir kjæledyret «tatt med til dyrehjemmet» (game over). Spillet med det kjæledyret slutter, det blir ikke noe diplom, og du får en rapport om utfordringen.",
                "Care Score og diplomet viser bare hvordan passeren tok vare på et simulert kjæledyr i appen. De er ingen garanti for at et barn, eller noen andre, er klart for et ekte kjæledyr, ingen faglig vurdering og ingen erstatning for din egen vurdering eller råd fra en dyrlege, oppdretter eller et dyrehjem. Beslutningen om et ekte kjæledyr er alltid din.",
                "Spillereglene (måltider, turer og stell etter rase og alder) er forenklet og bygger på offentlige kilder. De er ikke veterinærmedisinske råd; spør en dyrlege om helse og stell av et ekte dyr.",
              ],
            },
            {
              heading: "4. Gratis og betalte funksjoner, kjøp og refusjon",
              items: [
                "En families første nye kjæledyr får en gratis uke: hele utfordringen i 7 dager fra fødselen, med alle bilder og videoer, uten betalingsopplysninger og uten automatisk trekk. Det er én gratis uke per familie. Hvis ingen kjøper utfordringen, sover kjæledyret etter de 7 dagene: behovene stopper opp, og ingenting går tapt, til en forelder kjøper utfordringen og det samme kjæledyret fortsetter. Blandingshunder og huskatter som ble opprettet gratis før den gratis uken ble innført, forblir gratis: et gratis kjæledyr har ikke noe 12-ukersprogram og ikke noe diplom, forelderen ser historikken for de siste 7 dagene, og kjæledyret har et grunnleggende utvalg bilder og videoer.",
                "12-ukersutfordringen fra PetPrep er et engangskjøp, ikke et abonnement (49,99 € i Slovenia; butikken viser prisen for ditt land). I den nåværende versjonen av appen kan du velge den med alle raser, også blandingshunden og huskatten. Ett kjøp er én utfordring for ett kjæledyr; hver nye utfordring med et nytt kjæledyr er et nytt kjøp. Søsken som steller det samme kjæledyret, betaler én gang.",
                "En forelder kan oppgradere en gratis blandingshund eller huskatt som noen allerede steller, til utfordringen til samme pris og med det samme kjæledyret. Det er ikke mulig etter game over eller for blandingshunder som ble opprettet i en tidlig versjon av appen; appen viser når det gjelder. Et kjæledyr i utfordringen (også et oppgradert kjæledyr og en blandingshund eller huskatt valgt for utfordringen) kan ikke byttes tilbake til gratisplanen; bare en refusjon fører en blandingshund eller huskatt tilbake dit (se nedenfor).",
                "En forelder kjøper i sin egen app via App Store eller Google Play; det finnes ingen kjøp i barnets app. Butikken behandler betalingen etter sine egne vilkår.",
                "Du kan opprette et kjæledyr for utfordringen før du kjøper. Til utfordringen er betalt, står spillet på pause: Kjæledyret venter trygt, behovene synker ikke, og ingenting blir verre. Når du kjøper, fortsetter spillet der det stoppet.",
                "Refusjoner håndteres av App Store og Google Play etter deres egne regler; be om den i butikken der du kjøpte. Hvis butikken refunderer et kjøp før utfordringen er over, settes spillet til det kjæledyret på pause igjen. Bilder og videoer laget etter kjøpet blir værende. En blandingshund eller huskatt som var gratis før kjøpet, settes ikke på pause, men går tilbake til gratisplanen: utfordringen slutter uten diplom, gratisplanens regler gjelder igjen, og kjæledyret viser igjen sitt grunnleggende utvalg bilder og videoer. Kjøper du utfordringen på nytt for det kjæledyret senere, starter nye 12 uker med det nye kjøpet.",
                "Etter game over (dyrehjem) låser ikke et kjøp opp kjæledyret; en ny utfordring er et nytt kjæledyr og et nytt kjøp.",
                "Ønsker (ting til kjæledyret, når de er tilgjengelige): Et barn kan ønske seg noe, men bare en forelder kan kjøpe, i sin egen app. En kjøpt ting tilhører kjæledyret den ble kjøpt til, og er bare kosmetisk – den påvirker ikke spillet, scoren eller diplomet. Etter game over eller når kjæledyret slettes, regnes kjøpet som brukt og refunderes ikke. Hvis butikken refunderer kjøpet, fjernes tingen (for godbiter: de ubrukte godbitene).",
                "Hvis du sletter et kjæledyr, et barn eller kontoen mens en kjøpt utfordring fortsatt pågår, regnes kjøpet som brukt: Det flyttes ikke til et annet kjæledyr, og sletting er ingen refusjon. Appen advarer deg først og ber deg bekrefte.",
                "Kapitler (når vi slår dem på i appen; først bare for hunder som kom som valper): etter 12-ukersutfordringen kan det samme kjæledyret fortsette med kapittel 2 «Tenåring» (8 uker, 19,99 €) og deretter kapittel 3 «Alderdom» (6 uker, 14,99 €); prisene gjelder i Slovenia, butikken viser prisen for ditt land. Hvert kapittel er et engangskjøp for ett kjæledyr, ikke et abonnement. Når et kapittel er over, slutter kjæledyret å eldes til du kjøper det neste, og omsorgen kan fortsette. Et kapittelsertifikat krever en Care Score på 70 eller mer, og for kapittel 2 også alle tre tenåringskommandoene. Barnet kan sende deg et ønske om neste kapittel, men bare en forelder kan kjøpe; påminnelsene kan slås av i appen. Hvis butikken refunderer et kapittelkjøp, slutter kapittelet uten sertifikat.",
                "På petprep.si kan du kjøpe et gavekort for 12-ukersutfordringen og det utskrivbare settet Kjæledyrløftet (PDF). Betalingen går gjennom Stripe Managed Payments: selger er Link, en tjeneste fra Stripe, som krever inn mva., sender kvittering og faktura og håndterer spørsmål om betaling og tvister; på kontoutskriften står LINK.COM*. Betalingsvilkårene som vises ved betalingen, gjelder også. {distributor} selger disse produktene på vegne av {company}; {company} er ansvarlig for gavekortet, koden, settet og kundestøtten.",
                "Gavekort: ett gavekort er én 12-ukersutfordring for ett kjæledyr, med hvilken som helst art og rase i appen. Du får koden på siden etter betalingen og på e-post. Gavekortet gjelder i 12 måneder fra kjøpet. En forelder løser det inn på petprep.si ved å logge inn på PetPrep-kontoen sin og tildeler deretter utfordringen til et kjæledyr i appen; da begynner de 12 ukene. En innløst utfordring utløper ikke.",
                "Refusjon av gavekort: et gavekort som ikke er løst inn, kan refunderes innen 14 dager etter kjøpet; skriv til {helloEmail} med ordrenummeret fra e-posten. Et innløst gavekort refunderes ikke, med mindre loven eller vilkårene til Link gir deg den retten. I noen tilfeller kan Link selv refundere et kjøp (innen 60 dager). Etter enhver refusjon virker koden ikke lenger; var den allerede løst inn, trekkes den kjøpte utfordringen tilbake som beskrevet ovenfor om refusjoner. De lovfestede forbrukerrettighetene dine påvirkes ikke.",
                "Kjæledyrløftet: du laster ned PDF-filene via lenkene på siden etter betalingen og i e-posten. Etter en refusjon virker lenkene ikke lenger.",
                "Angrerett: hvis du er forbruker i Den europeiske union, kan du gå fra et kjøp på dette nettstedet (gavekortet eller settet Kjæledyrløftet) innen 14 dager uten å oppgi noen grunn. Skriv til {helloEmail} med ordrenummeret, eller kontakt kundestøtten til Link. For kjøp i App Store eller Google Play ber du om refusjon hos Apple eller Google, som håndterer betalinger og refusjoner der.",
                "Kjøperens e-postadresse bruker vi bare til å sende koden eller lenkene til settet og til hjelp med bestillingen (personvernerklæringen, punkt 2).",
              ],
            },
            {
              heading: "5. AI-genererte bilder og videoer",
              items: [
                "Bilder og videoer av kjæledyr genereres av kunstig intelligens (AI) bare ut fra en beskrivelse av kjæledyret (rase, farge, pels og så videre), aldri ut fra data om familien din. De er illustrasjoner av et simulert kjæledyr og stemmer ikke nødvendigvis helt med noe ekte dyr eller noen rasestandard.",
                "Der vi viser dem offentlig, som raseportrettene på dette nettstedet, er de merket som AI-generert.",
                "Et utseende er ikke nødvendigvis unikt: kjæledyr av samme rase og farge kan dele de samme bildene og videoene, og gratis kjæledyr får et av rasens felles utseender. Et kjæledyr i den gratis uken eller på en betalt utfordring har flere videoer enn et gratis kjæledyr.",
                "Etter at kontrakten er signert eller et kjøp er gjort, kan det ta noen minutter å lage bildene og videoene; i mellomtiden viser appen at kjæledyret gjør seg klart, og markerer det som fortsatt lages.",
                "Rasefakta i appen og i dyreleksikonet på dette nettstedet er oppsummert fra de offentlige kildene vi siterer, og er ikke kontrollert av en dyrlege.",
              ],
            },
            {
              heading: "6. Skritt, helsedata og tilpasset modus",
              items: [
                "Den daglige turen teller passerens ekte skritt. Hvis du tillater det, leser appen dem fra Apple Helse eller Health Connect, bare lesing (den skriver aldri noe dit), eller fra telefonens bevegelsessensor. Hvilke data vi behandler, er beskrevet i personvernerklæringen (punkt 3).",
                "Tilpasset modus er for barn som bruker rullestol: Turen teller da rulletak i stedet for skritt. Du kan bruke den hvis funksjonen er tilgjengelig i din versjon av appen. En forelder slår den på for hvert enkelt barn; å slå den på er ditt samtykke, og å slå den av trekker samtykket tilbake (personvernerklæringen, punkt 4).",
                "I tilpasset modus kan en forelder registrere turminutter for barnet, bare for i dag. Du er ansvarlig for disse registreringene: Registrer bare turer som virkelig har funnet sted, fordi de teller med i Care Score og diplomet.",
                "PetPrep bruker ikke posisjon og varsler ikke om farer underveis på en tur; det er ditt ansvar at turene er trygge.",
              ],
            },
            {
              heading: "7. Varsler",
              paragraphs: [
                "Hvis du tillater dem på enheten, sender appen pushvarsler: påminnelser til omsorgspersonen, varsler til foreldre når et kjæledyr mangler mat, vann eller renslighet, og beskjed om sykdom, game over og at utfordringen er over. Tittelen på et varsel kan være kjæledyrets navn, hvis du har gitt det et; varsler inneholder aldri barnets navn og sendes ikke i stille timer. Du kan når som helst trekke tilbake tillatelsen i enhetens innstillinger; uten varsler kan en omsorgsperson gå glipp av rutiner, noe som påvirker spillet og poengsummen. Foreldre får også påminnelser om den gratis uken (dagen før den er over, når den er over, 7 og 30 dager senere) og høyst én gang per gratis kjæledyr en påminnelse om utfordringen når noen har stelt det minst 5 av de første 7 dagene.",
              ],
            },
            {
              heading: "8. Rimelig bruk",
              items: [
                "Ikke prøv å jukse med antall skritt eller rulletak, registrere turer som ikke har funnet sted, få tilgang til andre familiers data, utføre omvendt utvikling av tjenesten eller forstyrre den.",
                "Ikke gi kjæledyr støtende eller upassende navn, og ikke skriv inn personopplysninger om et barn som appen ikke ber om.",
                "Vi kan begrense eller suspendere kontoer som bryter disse reglene eller setter barn i fare, og vi kan fjerne et upassende navn på et kjæledyr.",
              ],
            },
            {
              heading: "9. Immaterielle rettigheter",
              paragraphs: [
                "PetPrep, logoen, designet, programvaren og innholdet tilhører {company} eller selskapets lisensgivere. Du kan bruke appen, og kjæledyrets bilder, videoer og diplom, til familiens personlige, ikke-kommersielle bruk – for eksempel ved å dele dem med slektninger.",
              ],
            },
            {
              heading: "10. Ansvar",
              paragraphs: [
                "Vi arbeider for at PetPrep skal være tilgjengelig og korrekt, men tjenesten er også avhengig av tjenester fra andre (appbutikkene, Apple Helse, Health Connect, push-varsler, AI-tjenesten) som vi ikke kontrollerer. I den grad loven tillater det, er vi ikke ansvarlige for indirekte tap eller for beslutninger om å kjøpe eller adoptere et ekte kjæledyr. Ingenting i disse vilkårene begrenser rettighetene du har som forbruker etter ufravikelig lov. Vi svarer for at appen og betalt digitalt innhold er i samsvar med avtalen, slik forbrukerlovgivningen krever; hvis noe ikke fungerer som det skal, kan du skrive til {helloEmail}.",
              ],
            },
            {
              heading: "11. Sletting av kontoen og avslutning av bruken",
              paragraphs: [
                "Du kan når som helst slette et barns profil eller kontoen din i appen. Slettingen skjer umiddelbart og er endelig; når den siste forelderen i en familie sletter kontoen sin, slettes hele familien. Du kan eksportere dataene dine først (Control → Account → Export my data). Hva som skjer med dataene, er beskrevet i personvernerklæringen; hva som skjer med et kjøp, er beskrevet i punkt 4.",
              ],
            },
            {
              heading: "12. Endringer i disse vilkårene",
              paragraphs: [
                "Vi oppdaterer disse vilkårene når appen eller loven endres. Vi gir deg beskjed i appen om viktige endringer før de trer i kraft. Datoen øverst viser den nyeste versjonen. Hvis du ikke er enig i en endring, kan du når som helst slette kontoen din.",
              ],
            },
            {
              heading: "13. Lovvalg og tvister",
              paragraphs: [
                "Disse vilkårene er underlagt lovgivningen i Republikken Slovenia. Forbrukere kan også påberope seg den ufravikelige beskyttelsen i landet der de bor. Hvis noe er galt, skriv først til {helloEmail}, så prøver vi å løse det sammen. Vi anerkjenner ikke noe organ for utenrettslig løsning av forbrukertvister som kompetent i tvister med oss. Dette påvirker ikke retten din til å gå til domstolene.",
              ],
            },
            {
              heading: "14. Kontakt",
              paragraphs: [
                "Spørsmål om disse vilkårene: {termsEmail}. Tjenesteleverandør: {company}, {address}; {companyIds}. Spørsmål om personvern: {privacyEmail}.",
              ],
            },
          ],
        },
      ],
    },
    childSafety: {
      navLabel: "Barns sikkerhet",
      meta: {
        title: "Barns sikkerhet – slik beskytter PetPrep barn",
        description:
          "Slik beskytter PetPrep barn: kontoer som opprettes av foreldre, innlogging med kode uten e-post, minimalt med data, ingen reklame eller chat, ingen posisjonssporing og kontrollerte medier.",
      },
      eyebrow: "Tillit",
      title: "Bygget for barn fra første kodelinje.",
      lead: "Oversettelse – kun den engelske versjonen er juridisk bindende. Barnet er PetPreps viktigste bruker, så sikkerhet og personvern er produktregler, ikke innstillinger.",
      blocks: [
        {
          type: "cards",
          heading: "Våre standarder",
          columns: 2,
          items: [
            { title: "Foreldre oppretter alle kontoer", text: "Barn kan ikke registrere seg på egen hånd. En forelder legger til barnet og lager en innloggingskode til engangsbruk som gjelder i 15 minutter." },
            { title: "Ingen e-post eller passord for barn", text: "Et barn logger inn med koden fra forelderen. Feil, utløpte og brukte koder får alle det samme svaret, så ingen kan gjette hvilke barn som finnes." },
            { title: "Minimalt med data", text: "Et kallenavn og eventuelt et fødselsår. Ikke noe etternavn, ingen fødselsdato, ingen bilder av barnet." },
            { title: "Ingen reklame, ingen chat, ingen fremmede", text: "Det finnes ingen reklame og ingen mulighet til å kontakte andre brukere." },
            { title: "Ingen posisjonssporing", text: "Turer teller bare skritt – fra Apple Helse eller Health Connect (med din tillatelse, bare lesing) eller fra telefonens bevegelsessensor. GPS brukes ikke." },
            { title: "Private oppdateringer i sanntid", text: "Oppdateringer i sanntid når bare barna som steller det kjæledyret, og foreldrene i samme familie." },
            { title: "Kontrollerte medier", text: "Bare bilder og videoer som er laget for PetPrep og kontrollert av serveren vår, vises – fra vår lagring i EU." },
            { title: "Varsler uten barnets navn", text: "Varsler inneholder aldri navnet på barnet, fordi de kan vises på låseskjermen. Bare kjæledyrets navn kan vises som tittel, hvis du har gitt det et." },
          ],
        },
        {
          type: "list",
          heading: "Foreldrene har kontrollen",
          items: [
            "Stille timer for skole og søvn, uten varsler.",
            "En pauseknapp som låser barnets skjerm med en gang.",
            "Logg et barn ut av alle enheter på én gang.",
            "Eksporter eller slett alle data umiddelbart i appen.",
          ],
        },
        { type: "callout", title: "Meld fra om en bekymring", text: "Hvis noe i PetPrep bekymrer deg, skriv til oss, så svarer vi med høy prioritet.", tone: "dark" },
        { type: "contact" },
      ],
    },
    accessibility: {
      navLabel: "Tilgjengelighet",
      meta: {
        title: "Tilgjengelighet – PetPrep for alle barn",
        description:
          "Slik tilpasser PetPrep seg barn som synes sveip er vanskelig, bruker VoiceOver eller TalkBack eller foretrekker mindre bevegelse – med de samme reglene og poengene for alle.",
      },
      eyebrow: "Tillit",
      title: "Alle barn kan ta vare på kjæledyret sitt.",
      lead: "Noen barn synes sveip er vanskelig, bruker skjermleser eller foretrekker mindre bevegelse på skjermen. PetPrep tilpasser seg dem – med de samme reglene, de samme poengene og det samme diplomet som alle andre.",
      blocks: [
        {
          type: "cards",
          heading: "I appen",
          columns: 3,
          items: [
            { title: "Enklere bevegelser", text: "I stedet for å sveipe holder barnet fingeren nede eller trykker på en knapp – i alle spill med sveip: børsting, lekestangen, skifte av kattesand og ballkasting. En forelder slår det på for hvert barn i foreldredelen." },
            { title: "Skjermlesere", text: "Når VoiceOver eller TalkBack er slått på, bytter spillene av seg selv til å holde inne. Toppfeltet med kjæledyret leser opp alt om kjæledyret, og hvert steg i stellespillene er en egen knapp." },
            { title: "Mindre bevegelse", text: "Når telefonen er innstilt på redusert bevegelse, står pulserende knapper og den vuggende Curio stille." },
          ],
        },
        {
          type: "cards",
          heading: "Kommer med neste oppdatering av appen",
          items: [
            { title: "Turer med rullestol", text: "I tilpasset modus teller rulletak med rullestolen akkurat som skritt – ett rulletak er ett skritt. En forelder kan også registrere dagens turminutter, så barnet ikke trenger å gjøre noe ekstra. En forelder slår det på for hvert barn, og når det slås av, fjernes markeringen fra historikken." },
          ],
        },
        { type: "callout", title: "Den samme utfordringen for alle", text: "Tilpasninger endrer hvordan et barn spiller, aldri hva som teller. Score, tidspunkter og Ansvarsdiplomet fungerer helt likt. Vi spør aldri hvorfor et barn trenger en tilpasning.", tone: "mint" },
        { type: "callout", title: "Er det noe som ikke fungerer for barnet ditt?", text: "Fortell oss hva som var i veien, så ser vi på det.", tone: "dark" },
        { type: "contact" },
      ],
    },
    deleteAccount: {
      navLabel: "Slett konto",
      meta: {
        title: "Slett PetPrep-kontoen og dataene dine",
        description:
          "Slik sletter du PetPrep-kontoen din i appen eller via e-post, hvilke data som slettes, hva som oppbevares og hvor lenge.",
      },
      eyebrow: "Tillit",
      title: "Slett PetPrep-kontoen din",
      lead: "Oversettelse – kun den engelske versjonen er juridisk bindende. Du kan når som helst slette kontoen din og familiens data – i appen, umiddelbart, eller via e-post hvis du ikke lenger har appen.",
      blocks: [
        {
          type: "steps",
          heading: "Slett kontoen i appen (umiddelbart)",
          items: [
            { title: "Logg inn som forelder", text: "Åpne PetPrep, trykk på «I'm a parent» («Jeg er forelder») og logg inn." },
            { title: "Åpne kontoen din", text: "Gå til Controls → Account. Valgfritt: Trykk først på «Export my data» («Eksporter dataene mine») for å beholde en kopi." },
            { title: "Slett", text: "Trykk på «Delete account» («Slett konto»), bekreft med passordet ditt (eller innloggingen med Google/Apple) og skriv DELETE, og trykk deretter på «Delete for good» («Slett for godt»)." },
            { title: "Ferdig", text: "Slettingen skjer umiddelbart og kan ikke angres. Alle enhetene dine og barnas enheter logges ut." },
          ],
        },
        {
          type: "prose",
          heading: "Har du ikke appen lenger? Be om sletting via e-post",
          paragraphs: [
            "Skriv til [privacy@petprep.si](mailto:privacy@petprep.si) fra e-postadressen til foreldrekontoen din i PetPrep, med emnet «Slett kontoen min». Vi bekrefter at forespørselen kommer fra kontoinnehaveren, og sletter kontoen senest innen én måned (vanligvis innen noen dager), og deretter bekrefter vi det på e-post.",
            "Hvis du bare vil slette ett barns profil, logger du inn som forelder og åpner barnet under Controls → Children → Delete profile.",
          ],
        },
        {
          type: "table",
          heading: "Hva som slettes, og hva som oppbevares",
          head: ["Data", "Hva som skjer"],
          rows: [
            ["Foreldrekontoen din (navn, e-post, passord, kobling til innlogging med Google/Apple)", "Slettes umiddelbart"],
            ["Hvis du er familiens eneste forelder: barnas profiler (kallenavn, fødselsår), kjæledyr, AI-bilder og -videoer, kontrakter og signaturer, stellogg, Care Score, diplomer, antall skritt, stille timer, innloggingskoder", "Slettes umiddelbart"],
            ["Hvis det fortsatt er en annen forelder i familien", "Bare kontoen din slettes; familien blir værende hos den andre forelderen"],
            ["Enheter og varslingstokener", "Logges ut og slettes umiddelbart"],
            ["Kjøpsopplysninger (produkt, dato, butikkens transaksjons-ID, en anonym kjøps-ID – ikke navn eller e-post)", "Oppbevares så lenge regnskaps- og skattelovgivningen krever, uten kobling til familien din"],
            ["Opplysninger om AI-kostnader", "Oppbevares for regnskapet uten noen kobling til deg, barna dine eller kjæledyrene dine"],
            ["Krypterte sikkerhetskopier", "Fjernes automatisk innen 35 dager"],
          ],
          note: "Selve kjøpene håndteres av App Store og Google Play; opplysningene om dem oppbevares av Apple og Google etter deres egne retningslinjer. En utfordring som er kjøpt, men ikke fullført, refunderes ikke når du sletter kontoen.",
        },
        { type: "callout", title: "Spørsmål?", text: "Skriv til privacy@petprep.si. Detaljene står i personvernerklæringen vår.", tone: "dark" },
      ],
    },
    animals: {
      meta: {
        title: "Dyreleksikonet fra PetPrep – arter og raser, med kilder",
        description:
          "Hunder, katter og rasene deres: hva hver av dem trenger, hvem den passer for, og hvordan PetPrep simulerer den. Søk og sammenlign raser; hvert faktum lenker til kilden.",
      },
      navLabel: "Dyr",
      eyebrow: "Dyreleksikon",
      title: "Bli kjent med dyret før det kommer hjem.",
      lead:
        "Hva hver art og rase i PetPrep egentlig trenger – fra kennelklubber, katteregistre, veldedige veterinærorganisasjoner og studier, med lenke til hver kilde. I tillegg reglene PetPrep bruker for å simulere den.",
      blocks: [{ type: "animalsHub" }],
    },
    about: {
      meta: {
        title: "Om PetPrep – selskapet, grunnleggeren og hvordan vi henter fakta om dyr",
        description:
          "Hvem som lager PetPrep: grunnlegger David Tacer, vårt oppdrag og hvordan dyreleksikonet henter og kontrollerer fakta.",
      },
      navLabel: "Om oss",
      eyebrow: "Om oss",
      title: "Hvem som lager PetPrep.",
      lead: "PetPrep lages i Maribor i Slovenia av et lite programvareselskap. Denne siden forteller hvem vi er, hvorfor vi lager PetPrep, og hvordan vi bestemmer hva appen og dyreleksikonet sier om dyr.",
      blocks: [
        {
          type: "letter",
          id: "founder",
          heading: "Hvorfor jeg laget PetPrep",
          paragraphs: [
            "I juli 2026 døde mopsen vår, Toja. Hun ble 16 år. Det var stort sett jeg som passet henne. Nå ønsker barna våre seg et nytt kjæledyr.",
            "En bil prøvekjører vi før vi kjøper den. En hund aldri.",
            "Jeg lager programvare. Så i stedet for å si ja eller nei laget jeg en test til dem: 12 uker med omsorg for et kjæledyr før det ekte kommer.",
            "Hjemme slo det raskt an. En venn av barna mine sa på besøk: «Vi kan gå tur med kjæledyret ditt.» Nå er det emneknaggen vår: [#walkyourpet](page:walkyourpet). En morgen klokka 8 holdt et av barna på å ta på seg skoene. Jeg spurte: «Hvor skal du?» «På tur. Med hunden.» Vi har ingen hund. Hunden bor i telefonen. Skrittene er ekte.",
            "Neste gang et barn sier «Jeg lover», svar: «Vis meg. Tolv uker.»",
          ],
          signature: "David Tacer",
          role: "Grunnlegger av PetPrep",
          photo: { src: "/team/david-tacer.webp", alt: "David Tacer, grunnlegger av PetPrep" },
        },
        {
          type: "memorial",
          id: "toja",
          heading: "Til minne om Toja",
          paragraphs: [
            "Kjære Toja",
            "Du kom til oss som et lite nøste som sovnet på en pute. Du ble i 16 år. Takk for hver tur og hver morgen.",
            "En hund er ikke for én sommer, men for livet. Det lærte du oss. Takket være deg vet vi hva det betyr å love en hund at man skal ta vare på den.",
            "Vi savner deg ❤️",
          ],
          photos: [
            { src: "/team/toja-puppy.webp", alt: "Toja som valp, sovende på en pute", caption: "Som valp" },
            { src: "/team/toja-leaves.webp", alt: "Toja står i høstløvet med åpen munn", caption: "I høstløvet" },
            { src: "/team/toja-david.webp", alt: "David og Toja sitter sammen i solen", caption: "Sammen", wide: true },
            { src: "/team/toja-old.webp", alt: "Toja, en grånet mops, i sengen sin", caption: "16 år gammel" },
          ],
        },
        {
          type: "prose",
          id: "company",
          heading: "Selskapet",
          paragraphs: [
            "PetPrep tilbys av PetPrep d.o.o., et selskap som utvikler og gir ut programvare (aksjeselskap) med forretningsadresse i Maribor i Slovenia. Det samme selskapet driver dette nettstedet og PetPrep-appen og er behandlingsansvarlig for personopplysninger (se [personvernerklæringen](page:privacy)).",
          ],
        },
        { type: "company" },
        {
          type: "prose",
          id: "mission",
          heading: "Vårt oppdrag",
          paragraphs: [
            "Alle familier får høre «Jeg lover å ta vare på den.» PetPrep gjør det løftet om til bevis: I 12 uker steller et barn – eller en voksen som ønsker seg en bestemt rase – et naturtro AI-kjæledyr med et ekte dyrs daglige behov, og forelderen ser hver dag hvordan stellet holder.",
            "Å mislykkes i simuleringen er også et godt resultat: Familien finner det ut før et ekte dyr lider, og før de binder seg til mange år med stell og utgifter. Når et ekte kjæledyr faktisk kommer hjem, vil vi at PetPrep skal være nyttig gjennom hele dyrets liv.",
          ],
        },
        {
          type: "list",
          id: "methodology",
          heading: "Slik er dyreleksikonet bygget opp",
          intro: "[Dyreleksikonet](page:animals) og appen bruker de samme dataene. Disse reglene avgjør hva det kan si:",
          items: [
            "Hvert faktum oppgir kilden sin og lenker til den. Kildene graderes etter hvor mye vekt de fortjener: A – rasestandarder, fagfellevurderte artikler og retningslinjer fra veterinærforeninger; B – rådgivningssider fra dyresykehus, universiteter og nasjonale dyrevernorganisasjoner; C – sekundære sammendrag (leksikoner, presseartikler), som bare brukes sammen med en A- eller B-kilde.",
            "Bare kildebelagte fakta vises som fakta. En verdi som ingen kilde støtter, publiseres ikke. Der kildene er uenige, vises hver av dem med sin egen verdi.",
            "Spilleregler er ikke veterinærmedisinske råd. Der spillet trenger et tall som kildene ikke oppgir nøyaktig (for eksempel et daglig skrittmål), fastsetter PetPrep det ut fra kildene og viser det bare under «Slik simulerer PetPrep det», merket som spilleregel.",
            "Helseopplysninger er bare til informasjon. De oppsummerer hva kildene sier om en rase, og er ikke gjennomgått av en dyrlege. Spør en dyrlege når det gjelder et ekte dyr.",
            "Rasestandarder oppsummeres med våre egne ord, kopieres aldri i lange utdrag, og en rase kalles aldri «allergivennlig».",
            "Leksikonet genereres fra forskningsdataene til PetPrep, de samme dataene som appen bruker. Når en kilde eller en verdi endres, eksporteres leksikonet på nytt, og hver raseside viser datoen for siste oppdatering. Hvis du oppdager en feil, skriv til hello@petprep.si.",
          ],
        },
        { type: "callout", title: "Spørsmål om PetPrep?", text: "Skriv til riktig innboks på kontaktsiden – familier, personvern, partnere eller investorer.", tone: "mint" },
        { type: "contact" },
      ],
    },
    curio: {
      meta: {
        title: "Møt Curio – maskoten til PetPrep",
        description:
          "Curio er maskoten til PetPrep: den nysgjerrige lille kuben fra logoen vår og stjernen i de korte videoene våre. Hvem den er, hvordan den skiller seg fra det naturtro kjæledyret i appen, bilder og et mediesett.",
      },
      navLabel: "Møt Curio",
      eyebrow: "Maskoten vår",
      title: "Møt Curio.",
      lead: "Curio er den nysgjerrige lille kuben fra PetPrep-logoen, vekket til live. Den har hovedrollen i de korte videoene våre som kjæledyret som venter ved døren på at noen skal holde et løfte. Den er maskoten vår – ikke kjæledyret du steller i appen.",
      hero: { src: "/curio/curio-waving.webp", alt: "Curio, maskoten til PetPrep: en myk, grafittgrå kube med store hvite øyne, en liten bringebærrød nese og et mintgrønt halsbånd, som vinker.", width: 720, height: 948 },
      blocks: [
        {
          type: "prose",
          id: "who",
          heading: "Hvem er Curio?",
          paragraphs: [
            "Curio begynte som symbolet i logoen vår: en avrundet grafittgrå firkant med to store øyne som ser opp mot høyre, og en liten bringebærrød nese. På slovensk kaller vi den Radovednež – «den nysgjerrige». I oktober 2026 fikk den korte armer, små stumpe bein og et mintgrønt halsbånd med et rundt merke, og ble en figur.",
            "Curio har ingen munn. Alt den føler, synes i øynene: vidåpne når noen hvisker «tur?», to søvnige streker når ingen har kommet hjem ennå, glade buer når skålen er full.",
            "Curio er en «den» – ikke en gutt eller en jente, ikke en hund eller en katt. Den står for alle kjæledyr som hver dag venter på at noen skal holde et løfte.",
          ],
        },
        {
          type: "cards",
          id: "facts",
          heading: "Curio i korte trekk",
          columns: 3,
          items: [
            { title: "Navn", text: "Curio på engelsk, Radovednež på slovensk." },
            { title: "Laget av", text: "Myk grafitt, et mintgrønt halsbånd og et bringebærrødt merke – fargene til PetPrep." },
            { title: "Snakker", text: "Aldri. Bare med øynene." },
            { title: "Elsker", text: "Turer, en full skål og barn som kommer tilbake på dag 15." },
            { title: "Bor", text: "I de korte videoene våre på [TikTok](https://www.tiktok.com/@petprep.si) og [Instagram](https://www.instagram.com/petprep.si/), @petprep.si." },
            { title: "Jobb", text: "Å minne familier på, med et glimt i øyet, at et kjæledyr trenger stell hver eneste dag." },
          ],
        },
        {
          type: "pair",
          id: "not-the-pet",
          heading: "Curio er ikke kjæledyret i appen",
          intro: "I videoene våre spiller Curio et kjæledyr som trenger stell, for det gjør alle kjæledyr. I PetPrep steller barn – og voksne som tester en rase – noe som ligger mye nærmere det ekte.",
          items: [
            {
              src: "/curio/curio-profile-light.webp",
              alt: "Curio, den tegnede maskoten, vinker på lys bakgrunn.",
              label: "Maskot",
              title: "Curio – maskoten vår",
              text: "En tegnet figur til videoene våre, klistremerker og denne siden. Den viser hva PetPrep handler om. Du kan ikke adoptere den.",
            },
            {
              src: "/animals/dogs/labrador-retriever.webp",
              alt: "Et naturtro AI-generert portrett av en labrador retriever, slik kjæledyrene ser ut i PetPrep-appen.",
              label: "I appen · AI-bilde",
              tone: "mint",
              title: "Kjæledyret ditt i PetPrep",
              text: "En naturtro AI-simulering av en ekte rase – som denne [labrador retrieveren](+breed:labrador_retriever) – med et ekte dyrs daglige behov: måltider, vann, turer telt i ekte skritt, rydding og trening. Se [slik fungerer det](+page:howItWorks).",
            },
          ],
        },
        {
          type: "gallery",
          id: "gallery",
          heading: "Curio i bilder",
          intro: "Curio er en stilisert 3D-figur laget med AI-verktøy ut fra vårt eget design. Nye scener dukker først opp i videoene våre.",
          items: [
            { src: "/curio/curio-profile-mint.webp", alt: "Curio vinker på mintgrønn bakgrunn.", caption: "Hei! Den klassiske vinken.", bg: "mint" },
            { src: "/curio/curio-shelf.webp", alt: "Curio står på en hvit hylle og vinker.", caption: "På hyllen, venter på noen." },
            { src: "/curio/curio-character-sheet.webp", alt: "Curio forfra, fra siden og bakfra, med fire uttrykk i øynene.", caption: "Fra alle sider, og hvordan øynene viser følelser." },
            { src: "/curio/curio-waving.webp", alt: "Curio på gjennomsiktig bakgrunn.", caption: "Frilagt – klar for innlegget ditt (se mediesettet).", bg: "graphite" },
          ],
        },
        {
          type: "downloads",
          id: "media-kit",
          heading: "Mediesett",
          intro: "For innholdsskapere, journalister og partnere som skriver om PetPrep. Spørsmål eller ideer til et samarbeid: hello@petprep.si.",
          all: { href: "/curio/petprep-curio-media-kit.zip", label: "Last ned alt", meta: "ZIP, 1,1 MB" },
          items: [
            { href: "/curio/kit/curio-transparent.png", label: "Curio, gjennomsiktig bakgrunn", meta: "PNG, 848 × 1117" },
            { href: "/curio/kit/curio-square-light.png", label: "Curio, kvadratisk, lys", meta: "PNG, 1080 × 1080" },
            { href: "/curio/kit/curio-square-mint.png", label: "Curio, kvadratisk, mintgrønn", meta: "PNG, 1080 × 1080" },
            { href: "/curio/kit/curio-character-sheet.jpg", label: "Figurark", meta: "JPG, 823 × 1080" },
            { href: "/curio/kit/petprep-logo-horizontal.svg", label: "PetPrep-logo", meta: "SVG" },
            { href: "/curio/kit/petprep-mark.svg", label: "PetPrep-symbol", meta: "SVG" },
          ],
          rulesHeading: "Slik bruker du Curio",
          rules: [
            "Bruk Curio i innlegg, artikler og videoer om PetPrep. Til reklame, produkter eller merchandise må du spørre oss først.",
            "Vis Curio slik den er: grafittgrå kube, hvite øyne, bringebærrød nese, mintgrønt halsbånd. Ikke legg til munn, ører, pels eller øyenbryn, ikke endre fargene og ikke strekk ut figuren.",
            "Curio er maskoten til PetPrep. Ikke fremstill den som kjæledyret i appen eller som en ekte hund eller katt.",
            "Ikke bruk Curio på en måte som antyder at PetPrep støtter et annet produkt, en annen sak eller en annen person.",
          ],
        },
        {
          type: "faq",
          id: "questions",
          heading: "Spørsmål om Curio",
          items: [
            { q: "Er Curio en hund eller en katt?", a: "Ingen av delene. Curio er en liten kube fra logoen vår. Den spiller et kjæledyr i videoene våre, men den tilhører ingen art." },
            { q: "Kan barnet mitt ta vare på Curio i appen?", a: "Nei. I appen steller familien et naturtro kjæledyr av en ekte rase, med de samme daglige behovene som det ekte dyret. Curio finnes bare i videoene våre og på nettstedet." },
            { q: "Hvorfor har ikke Curio munn?", a: "Fordi logoen vår ikke har noen. Curio sier alt med øynene – og den tigger aldri høylytt om godbiter." },
            { q: "Hvor kan jeg se nye videoer med Curio?", a: "På TikTok og Instagram, @petprep.si." },
          ],
        },
      ],
    },
    care: {
      meta: {
        title: "Kunnskap om stell av kjæledyr – hva hunder og katter kan spise, med kilder | PetPrep",
        description:
          "Hvilke matvarer som er giftige, risikable eller i orden for hunder og katter – årsaken, symptomene og hva du skal gjøre, med lenke til hver kilde. Laget av PetPrep for familier som forbereder seg på et kjæledyr.",
      },
      navLabel: "Stell",
      eyebrow: "Kunnskap om stell",
      title: "Hva er trygt for kjæledyret ditt?",
      lead:
        "Tydelige, kildebelagte svar for familier: hvilke matvarer som er giftige, hvilke som er risikable, og hvilke som er i orden som godbit – for hunder og katter, og flere arter kommer. Hvert svar lenker til kildene.",
      blocks: [{ type: "careHub" }],
    },
    coloring: {
      meta: {
        title: "Gratis fargeleggingsark med hunder og katter til utskrift for barn | PetPrep",
        description:
          "Gratis fargeleggingsark til utskrift: golden retriever, labrador, border collie, blandingsvalp, kattunge og Curio. PDF i A4 og US Letter, hver med et ekte faktum om stell av kjæledyr og kilden.",
      },
      navLabel: "Fargeleggingsark",
      eyebrow: "Fargeleggingsark",
      title: "Gratis fargeleggingsark til utskrift.",
      lead:
        "Hunder, katter og Curio til å fargelegge eller tegne av – skriv ut ett ark eller hele boken. Hvert ark har et ekte faktum om stell av kjæledyr fra en dyrlege eller en kennelklubb, som dere kan lese sammen.",
      blocks: [{ type: "coloringHub" }],
    },
    kids: {
      meta: {
        title: "For barn som ønsker seg et kjæledyr – fargeleggingsark, Curio og #walkyourpet | PetPrep",
        description:
          "Alt PetPrep har for barn: gratis fargeleggingsark til utskrift med ekte fakta om stell av kjæledyr, maskoten Curio og #walkyourpet – for barn og foreldre som forbereder seg på et kjæledyr sammen.",
      },
      navLabel: "For barn",
      eyebrow: "For barn",
      title: "For barn som ønsker seg et kjæledyr.",
      lead: "Fargeleggingsark til utskrift, Curio og #walkyourpet – for barn og foreldre som forbereder seg på et kjæledyr sammen.",
      hero: { src: "/curio/curio-waving.webp", alt: "Curio, maskoten til PetPrep: en myk, grafittgrå kube med store hvite øyne, en liten bringebærrød nese og et mintgrønt halsbånd, som vinker.", width: 720, height: 948 },
      blocks: [
        { type: "kidsHub" },
        {
          type: "cards",
          heading: "I PetPrep-appen",
          columns: 3,
          items: [
            { title: "Hundeskole", text: "Lær kjæledyret ditt «sitt», «kom» og «dekk». Ros det akkurat i riktig øyeblikk!" },
            { title: "Lek og kos", text: "Kast ballen, klapp kjæledyret ditt eller sving en fjærstang for katten din." },
            { title: "Ønsker", text: "Vil kjæledyret ditt ha en ny seng eller en leke? Spør foreldrene dine i appen." },
            { title: "Kjæledyrets album", text: "Se kjæledyret ditt vokse opp på bilder. En valp har til og med sin første bursdag." },
            { title: "Ekte turer", text: "Turene dine teller ekte skritt. Kjæledyret ditt trenger dem – og de er gøy for deg også." },
            { title: "Et signert løfte", text: "Før kjæledyret ditt kommer, skriver du under på et løfte med fingeren." },
          ],
        },
      ],
    },
    walkyourpet: {
      meta: {
        title: "#walkyourpet – bevegelsen som startet med et ekte barn",
        description:
          "«We could go walk your pet.» Et barn sa det, og nå er det en bevegelse: familier som går ut fordi et kjæledyr trenger en tur. Hvordan det startet, hva det betyr i PetPrep, og hvordan du blir med.",
      },
      navLabel: "#walkyourpet",
      eyebrow: "#walkyourpet",
      title: "Walk your pet – ta kjæledyret med på tur.",
      lead: "Vi fant ikke på dette uttrykket. Det gjorde et barn. Nå er det en invitasjon til alle familier: Gå ut, fordi et kjæledyr trenger turen sin – et ekte kjæledyr eller det du øver med i PetPrep.",
      hero: { src: "/walkyourpet/story-01.webp", alt: "Story-kort: «Overheard at the founder's house.» Et barn sier «Lahko bi šli walk your pet» – «Vi kunne gått walk your pet» – og overskriften lyder «#walkyourpet is a thing now.»", width: 720, height: 1280 },
      blocks: [
        {
          type: "prose",
          id: "how-it-started",
          heading: "Slik startet det",
          paragraphs: [
            "I oktober 2026 hadde barna til grunnleggeren vår besøk av en venninne. De holdt på å bestemme seg for om de skulle gå ut, og hun sa, halvt på slovensk og halvt på engelsk: «Lahko bi šli walk your pet» – «Vi kunne gått walk your pet.»",
            "Ingen hadde bedt henne om det. Hun kjente PetPrep, der en hunds tur bare teller hvis du virkelig går ut, og «walk your pet» hadde rett og slett blitt en grunn til å gå ut. Vi likte det så godt at vi beholdt det – på engelsk, på alle språk.",
            "Ekte samtale. Ekte barn.",
          ],
        },
        {
          type: "screens",
          id: "in-the-app",
          heading: "Hva det betyr i PetPrep",
          intro: "I PetPrep er hundens daglige tur barnets ekte skritt, lest fra Apple Helse eller Health Connect hvis du tillater det. Å bli liggende på sofaen teller ikke, så «walk your pet» betyr alltid å gå ut. Ingen GPS og ingen posisjon – bare skritt.",
          items: [{ screen: "hud", caption: "" }],
        },
        {
          type: "steps",
          id: "join",
          heading: "Bli med i bevegelsen",
          intro: "Du trenger ikke appen for dette. Alle familier som går ut for et kjæledyrs skyld – et ekte eller et øvingsdyr – er en del av det.",
          items: [
            { title: "Gå ut", text: "Ta hunden med på tur. Eller, hvis du fortsatt vurderer et kjæledyr, gå den turen du ville gått med et." },
            { title: "Fang øyeblikket", text: "Sko ved døren, et bånd, stien, poter i gresset. Ikke ansikter, ikke navn." },
            { title: "Del det", text: "Legg det ut med #walkyourpet og tagg @petprep.si på Instagram eller TikTok. Med din tillatelse kan vi dele de beste øyeblikkene her og på profilene våre." },
          ],
        },
        {
          type: "list",
          id: "sharing-safely",
          heading: "Del trygt",
          intro: "#walkyourpet handler om barn, så disse reglene gjelder for alt vi deler:",
          items: [
            "Foreldre legger ut, ikke barn. Bare en forelder bestemmer hva som havner på nettet.",
            "Ingen ansikter, navn, skoler eller adresser til barn – og aldri en annen families barn.",
            "Vi deler bare videre med tillatelse fra en forelder, og vi fjerner et innlegg når du ber om det.",
            "Sitater fra barn er alltid ekte. Vi finner aldri på eller «forbedrer» det et barn har sagt.",
            "Det er en invitasjon, ikke en plikt. Ingen rekke av dager å holde ved like, ikke noe press – bare en god grunn til å gå ut.",
          ],
        },
        {
          type: "callout",
          title: "Det første øyeblikket er vårt. Det neste kan bli ditt.",
          text: "Del familiens tur med #walkyourpet og tagg @petprep.si. Spørsmål eller en historie du vil fortelle: hello@petprep.si.",
          tone: "dark",
        },
        {
          type: "faq",
          id: "questions",
          heading: "Spørsmål",
          items: [
            { q: "Trenger jeg PetPrep for å bli med?", a: "Nei. Alle som går ut for et kjæledyrs skyld, kan bruke #walkyourpet. PetPrep er der uttrykket ble født, og der en øvingshunds tur bare teller i ekte skritt." },
            { q: "Fungerer det for katter i PetPrep?", a: "Ikke som tur. Katter går ikke på tur, så i PetPrep dekkes kattens behov med lek, ikke skritt. Turer er for hunder." },
            { q: "Hvorfor er uttrykket på engelsk?", a: "Fordi det var slik barnet sa det – på engelsk midt i en slovensk setning. Barn over hele verden blander inn engelsk, så det er det samme på alle språk." },
            { q: "Kommer dere til å legge ut barnet mitt?", a: "Bare det du deler selv og gir oss lov til å dele videre, og aldri et barns ansikt eller navn. Spør oss på hello@petprep.si, så fjerner vi det." },
          ],
        },
      ],
    },
  },
};

export default nb;
