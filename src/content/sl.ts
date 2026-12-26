import type { Dictionary } from "./types";

const sl: Dictionary = {
  meta: {
    siteTitle: "PetPrep – Pripravljeni na ljubljenčka. Ob njem vse življenje.",
    siteDescription:
      "PetPrep je 12-tedenski simulator hišnega ljubljenčka, ki staršem pokaže, ali je otrok res pripravljen na pravega ljubljenčka – nato pa postane AI asistent, ki ljubljenčka spremlja vse življenje.",
    slogan: "Pripravljeni na ljubljenčka. Ob njem vse življenje.",
    keywords: [
      "ali je otrok pripravljen na psa",
      "aplikacija za učenje odgovornosti otrok",
      "virtualni ljubljenček",
      "simulator psa",
      "pred nakupom psa",
      "otroci in hišni ljubljenčki",
      "test pripravljenosti",
      "nadzorna plošča za starše",
      "preizkus pasme pred nakupom",
      "je ta pasma res zame",
    ],
  },
  nav: { home: "Domov", menu: "Meni", close: "Zapri meni", skip: "Preskoči na vsebino" },
  lang: { label: "Jezik", switchTo: "Zamenjaj jezik" },
  cta: {
    primary: "Preizkusite 7 dni brezplačno",
    secondary: "Poglejte, kako deluje",
    earlyAccess: "Prijava na zgodnji dostop",
    earlyAccessSubject: "PetPrep zgodnji dostop",
    ios: "Prenesite za iPhone",
    android: "Prenesite za Android",
    comingSoon: "Kmalu za iPhone in Android",
    readMore: "Več",
    contactUs: "Pišite nam",
  },
  common: {
    planned: "V načrtu",
    plannedNote:
      "Ta stran opisuje, kaj gradimo naslednje. V aplikaciji še ni na voljo, podrobnosti se lahko še spremenijo.",
    lastUpdated: "Zadnja posodobitev",
    breadcrumbHome: "Domov",
    screensNote: "Zasloni aplikacije na tej strani so predogled; končna aplikacija se lahko nekoliko razlikuje.",
    perPet: "na ljubljenčka",
    free: "Brezplačno",
    trialPeriod: "7 dni",
    notFoundTitle: "Ta stran je ušla s povodca.",
    notFoundText: "Stran, ki jo iščete, ne obstaja ali je bila premaknjena.",
    notFoundCta: "Nazaj na domačo stran",
  },
  footer: {
    tagline: "Pripravljeni na ljubljenčka. Ob njem vse življenje.",
    // Five even columns (David 2026-12-07: »v noga je spet grda, ker ma samo en stolpec polno vsebine«).
    groups: [
      { title: "Izdelek", links: ["howItWorks", "parents", "animals", "care", "afterAdoption", "faq"] },
      { title: "Za otroke", titlePage: "kids", links: ["coloring", "curio", "walkyourpet"] },
      { title: "Trgovina", shop: true, links: ["pricing"] },
      { title: "Podjetje", links: ["about", "partners", "investors", "contact"] },
      { title: "Zaupanje", links: ["privacy", "terms", "childSafety", "accessibility", "deleteAccount"] },
    ],
    rights: "Vse pravice pridržane.",
    dataEu: "Podatki so shranjeni v EU.",
    company: "Upravljavec:",
    cookieSettings: "Nastavitve piškotkov",
    a11yBadge: { title: "Dostopna igra", text: "Preprostejše kretnje · Bralniki zaslona · Manj gibanja" },
  },
  screens: {
    pin: "Otrok se prijavi s 6-mestno kodo staršev – brez e-pošte in gesla.",
    contract: "Pogodba o odgovornosti, podpisana s prstom. Ob podpisu se ljubljenček rodi.",
    hud: "Otrokov glavni zaslon: stanje ljubljenčka v živo, štiri potrebe in gumbi za oskrbo.",
    picker: "Starši izberejo ljubljenčka: pasmo, izvor (posvojen ali od vzreditelja) in starost ob prihodu.",
    parent: "Nadzorna plošča za starše: semafor, Care Score in današnje rutine za vsakega otroka.",
    report: "Poročilo otroka za 7, 30 ali 84 dni: rutine, sprehodi in zamujene naloge po dnevih.",
    assistant: "Ko pride domov: AI asistent podatke z ovratnice pretvori v jasen predlog.",
    certificate: "Po 12 tednih: Certifikat odgovornosti z otrokovim Care Score.",
  },
  pricingPlans: {
    free: {
      name: "Brezplačni prvi teden",
      text: "Prvi ljubljenček v družini začne s celotnim izzivom, 7 dni brezplačno. Kartica ni potrebna.",
      features: [
        "Katera koli pasma in barva psa ali mačke, tudi mešanček",
        "Vsakodnevna skrb z resničnimi posledicami",
        "Pravi sprehodi, pravi koraki iz telefona",
        "Nadzorna plošča za starše, semafor in Care Score",
        "Vse slike in AI videi ljubljenčka",
        "Poročilo o tednu in predogled certifikata",
        "Brez samodejnega plačila: brez nakupa ljubljenček preprosto zaspi",
      ],
      cta: "Začnite brezplačni teden",
    },
    challenge: {
      name: "12-tedenski PetPrep izziv",
      badge: "12 tednov + certifikat",
      unit: "na ljubljenčka · 12 tednov",
      text: "Za družine, ki želijo celotno izkušnjo s certifikatom na koncu.",
      features: [
        "Vse iz brezplačnega tedna, za celih 12 tednov",
        "Katera koli pasma, na primer [border collie](breed:border_collie), ali mešanček in domača mačka",
        "Razpoloženja ljubljenčka kot AI videi",
        "Certifikat odgovornosti",
        "Ena cena, ko si sorojenci delijo ljubljenčka",
        "Dostop za oba starša",
      ],
      cta: "Izberite izziv",
    },
    note:
      "Nakup poteka v aplikaciji prek App Store ali Google Play. En brezplačni teden na družino; drugi ljubljenček v isti družini je ločen izziv. Družine, ki že imajo brezplačnega mešančka ali domačo mačko, ga obdržijo brezplačno. Cene vključujejo DDV, kjer se obračuna.",
  },
  earlyAccess: {
    title: "Prijava na zgodnji dostop",
    text: "Bodite med prvimi družinami, ki preizkusijo PetPrep. Pisali vam bomo, ko bo pripravljen – nič drugega.",
    label: "Vaš e-poštni naslov",
    placeholder: "vi@primer.si",
    button: "Prijava na zgodnji dostop",
    sending: "Pošiljam …",
    successTitle: "Ste na seznamu.",
    successText: "Hvala! Ko bo PetPrep pripravljen, vam bomo pisali med prvimi.",
    invalid: "Vpišite veljaven e-poštni naslov.",
    error: "Nekaj je šlo narobe. Poskusite znova čez trenutek.",
    consent: "S prijavo se strinjate, da vam pošiljamo e-pošto o aplikaciji PetPrep. Odjava je mogoča kadar koli.",
    privacyLink: "Politika zasebnosti",
    forBreed: "Zgodnji dostop za pasmo: {mid}",
  },
  appPrompt: {
    default: { title: "Vaš otrok si želi hišnega ljubljenčka?", text: "Naj najprej skrbi za realističnega AI psa ali mačko v aplikaciji PetPrep: hranjenje, sprehodi in čiščenje, vsak dan. Prvih 7 dni je brezplačnih." },
    breed: { title: "Razmišljate o tej pasmi?", text: "Preden se odločite, živite z njo 12 tednov v aplikaciji PetPrep: z njeno resnično potrebo po gibanju, nego in dnevno rutino." },
    care: { title: "Imate otroke? Naj vadijo skrb za ljubljenčka.", text: "V aplikaciji PetPrep otrok vsak dan skrbi za realističnega AI psa ali mačko: prava hrana, voda, sprehodi in čiščenje. Tako se nauči, kaj ljubljenček sme jesti, še preden mu kaj podtakne pod mizo. Prvih 7 dni je brezplačnih." },
    button: "Obvestite me ob izidu",
    barText: "Vaš otrok si želi hišnega ljubljenčka?",
    barButton: "Kliknite tukaj",
    barLabel: "Aplikacija PetPrep",
    close: "Zapri",
    screenAlt: "Zaslon aplikacije PetPrep: pasji mladiček doma z gumbi za hranjenje, vodo, sprehod in čiščenje",
  },
  contactCards: [
    { title: "Družine", text: "Vprašanja o aplikaciji, računu ali izzivu.", email: "hello" },
    { title: "Zasebnost", text: "Dostop do podatkov, izvoz, izbris ali drugo vprašanje o zasebnosti.", email: "privacy" },
    { title: "Partnerji", text: "Trgovine, zavetišča, veterinarji, šole za pse, zavarovalnice in šole.", email: "partners" },
    { title: "Vlagatelji", text: "Povzetek za vlagatelje, predstavitev in podatkovna soba na zahtevo.", email: "investors" },
  ],
  home: {
    meta: {
      title: "PetPrep – Je vaš otrok pripravljen na ljubljenčka? Ugotovite v 12 tednih.",
      description:
        "Preden domov pride pravi ljubljenček, otrok 12 tednov skrbi za AI ljubljenčka: hranjenje, čiščenje, pravi sprehodi. Vsak dan vidite, ali je res pripravljen.",
    },
    hero: {
      eyebrow: "12-tedenski PetPrep izziv",
      title: "Pripravljeni na ljubljenčka. Ob njem vse življenje.",
      lead:
        "Preden domov pride pravi ljubljenček, otrok 12 tednov skrbi za realističnega AI ljubljenčka – ga hrani, čisti za njim in z njim zares hodi na sprehode. Vi vsak dan vidite, ali je res pripravljen.",
      trust: ["Prvih 7 dni brezplačno, brez kartice", "Brez oglasov in klepeta s tujci", "Otrok ne potrebuje e-pošte"],
    },
    phone: {
      petName: "Luna",
      petAge: "Mladiček · 3 mesece",
      live: "V ŽIVO",
      video: "Fotorealističen AI video ljubljenčka",
      actions: ["Hrani", "Voda", "Sprehod", "Počisti"],
    },
    parentCard: { child: "Maja", status: "Vse v redu", scoreLabel: "Care Score", progress: "Teden 3 od 12 · 31 od 36 rutin pravočasno" },
    notification: { app: "PetPrep", text: "Kuža te milo gleda in kaže na posodo s hrano. Zajtrk je do 9:00." },
    promoVideo: {
      eyebrow: "PetPrep v eni minuti",
      title: "Poglejte, kako poteka.",
      text: "Od izbire ljubljenčka in pogodbe do šole, sprehodov, nege in certifikata – vse, kar otrok dela v 12 tednih, in vse, kar vi vidite na nadzorni plošči. Curio, naša maskota, vas le pozdravi; ljubljenček v aplikaciji je realističen AI pes.",
      alt: "Promocijski video aplikacije PetPrep: zasloni aplikacije, otrok skrbi za psa, starš spremlja Care Score.",
      note: "Video je v angleščini. PetPrep je na voljo za iPhone v trgovini App Store in za Android v Googlu Play.",
    },
    promise: {
      quote: "Vsaka družina sliši „Obljubim, da bom skrbel zanj.“ PetPrep obljubo spremeni v",
      highlight: "dokaz",
      text:
        "Neuspeh v simulaciji je uspeh za vašo družino: to izveste, preden bi trpel pravi ljubljenček – in preden se zavežete za leta skrbi in stroškov.",
    },
    how: {
      eyebrow: "Kako deluje",
      title: "Trije koraki od „prosim“ do „pripravljen“.",
      steps: [
        {
          title: "Vi izberete ljubljenčka",
          text: "Ustvarite družinski račun, otroka dodate le z vzdevkom in izberete ljubljenčka: pasmo, izvor (posvojen ali od vzreditelja) in starost (mladiček ali starejši).",
        },
        {
          title: "Otrok podpiše obljubo",
          text: "Otrok se prijavi s 6-mestno kodo – brez e-pošte in gesla. S prstom podpiše Pogodbo o odgovornosti in rodi se njegov edinstveni ljubljenček.",
        },
        {
          title: "12 tednov prave skrbi",
          text: "En pravi teden je en mesec ljubljenčkovega življenja. Na koncu sledi Certifikat odgovornosti s Care Score – objektiven dokaz ali pošten „še ne“.",
        },
      ],
      link: "Podrobneje o delovanju",
    },
    realism: {
      title: "Tako blizu pravemu ljubljenčku, kot zmore aplikacija.",
      text: "Časi hranjenja, sprehodi in odraščanje temeljijo na virih, kot so veterinarska združenja in kinološke zveze – niso izmišljeni zgolj za igro.",
      items: [
        { title: "Pravi sprehodi, pravi koraki", text: "Dnevni sprehod šteje korake z otrokovega telefona. Danes brez sprehoda? Ljubljenček bo to jutri začutil." },
        { title: "Odrašča", text: "Mladiček poje štirikrat na dan, nato trikrat, nato dvakrat – in ko zraste, dobi novo fotografijo." },
        { title: "Obnaša se kot pravi", text: "Mladiček mora ven. Pes, ki se dolgočasi, pregrizne copat. Nered je treba počistiti pred večerjo." },
        { title: "Spoštuje šolo in spanje", text: "Tihe ure ustavijo opomnike. Obrok med poukom je vaša naloga, ne otrokova." },
        { title: "Resnične, a nežne posledice", text: "Zanemarjanje pomeni obisk pri veterinarju ali selitev v zavetišče – nikoli strašljivo in vedno z možnostjo novega začetka." },
        { title: "Edinstven", text: "Vsak ljubljenček ima svojo dlako, svoje lise in oči – fotorealističen in nikoli dvakrat enak." },
        { title: "Se uči", text: "Kratka vaja vsak dan – sedi, pridi, prostor. Vsaka pasma se uči po svoje." },
        { title: "Nega po pasmi", text: "Česanje, zobje, kremplji ali ušesa – samo tam, kjer vir pove, kako pogosto jih pasma potrebuje." },
        { title: "Želje", text: "Otrok lahko za ljubljenčka prosi za posteljo, igračo ali priboljške. Odločite vi; stvari so samo za videz." },
      ],
    },
    parents: {
      eyebrow: "Za starše",
      title: "Resnico vidite v živo.",
      text: "Jasen semafor za vsakega otroka, Care Score iz pravočasno opravljenih rutin in časovnica, kdo je kaj naredil. Sorojenci s skupnim ljubljenčkom imajo vsak svojo pošteno oceno.",
      points: [
        { strong: "Tihe ure in gumb za premor", text: "nadzor ostane pri vas." },
        { strong: "Otroci se prijavijo s kodo", text: "brez e-pošte, priimka in oglasov." },
        { strong: "Oba starša, vsi otroci", text: "ena družina, en pregled." },
      ],
      link: "Vse, kar vidijo starši",
    },
    adults: {
      eyebrow: "Za odrasle",
      title: "Preizkusite pasmo, preden jo pripeljete domov.",
      text: "Želite določeno pasmo? PetPrep ni samo za otroke. 12 tednov skrbite za AI ljubljenčka te pasme z njenimi resničnimi dnevnimi potrebami in vidite, ali je res za vas – preden jo kupite ali posvojite.",
      points: [
        {
          strong: "Resnične potrebe pasme",
          text: "obroki v časovnih oknih, voda, čiščenje in dnevni cilj korakov glede na vire o potrebnem gibanju: odrasel border collie 12.000 korakov na dan, mešanček 6.000.",
        },
        {
          strong: "Šolanje in nezgode mladička",
          text: "vsak dan kratka vaja ukazov; mladiček zdrži le približno eno uro na mesec starosti, nato mora ven – sicer je na tleh luža.",
        },
        {
          strong: "12 tednov pokaže, ali se pasma ujema z vašim življenjem",
          text: "z delovnikom, prostim časom in vremenom. Ker bo to družinski pes, lahko kasneje dodate partnerja ali otroke.",
        },
      ],
      how: "Kako začnete: ustvarite račun kot starš, sebe dodajte kot skrbnika in se prijavite s 6-mestno kodo – na istem ali drugem telefonu.",
      note: "Na voljo danes: 12-tedenski izziv s katero koli pasmo psa ali mačke iz [registra živali](page:animals), tudi z mešančkom in domačo mačko. Prvih 7 dni je brezplačnih.",
      link: "Kako PetPrep uporabljate sami",
    },
    after: {
      eyebrow: "Ko pride domov",
      title: "Ko pride pravi ljubljenček, PetPrep ostane.",
      text: "„Moj pravi ljubljenček“ bo samostojen del aplikacije za žival, ki živi z vami. 12-tedenskega izziva ne bo treba narediti prej — družine, ki ljubljenčka že imajo, lahko začnejo takoj.",
      features: [
        { title: "Pametna ovratnica", text: "Aktivnost in opozorila, ko nekaj ni v redu." },
        { title: "Prvi stik z AI", text: "Hiter odgovor, nato napotitev k pravemu veterinarju." },
        { title: "Rast in prehrana", text: "Tedenska teža, krivulja rasti, čas za menjavo hrane." },
        { title: "Zaupanja vredni partnerji", text: "Veterinarji, šole za pse in zavarovalnice v bližini – jasno označeni." },
        { title: "Genski test", text: "Katere pasme so v vašem mešančku – in na kaj morate biti pozorni." },
        { title: "Kartica za veterinarja", text: "Sestava pasem in izsledki genskega testa na enem mestu, pripravljeni za veterinarja." },
      ],
      link: "O AI asistentu",
      planned: "V načrtu",
    },
    species: {
      title: "Danes psi in mačke. Kmalu še druge živali.",
      text: "Narejen za družine po vsem svetu, v njihovem jeziku.",
      chips: [
        { label: "Pes · na voljo", active: true, link: "species:dog" },
        { label: "Mačka · na voljo", active: true, link: "species:cat" },
        { label: "Pasme psov in mačk · v izzivu", link: "page:animals" },
        { label: "Druge vrste · v načrtu", link: "page:animals" },
      ],
    },
    pricing: { eyebrow: "Cenik", title: "Preprosto in pošteno." },
    faq: { title: "Vprašanja staršev", link: "Vsa vprašanja" },
    final: { title: "Pripravljeni na ljubljenčka?", text: "Ugotovite v 12 tednih. Prvih 7 dni je brezplačnih, na iPhonu ali Androidu." },
  },
  pages: {
    howItWorks: {
      meta: {
        title: "Kako deluje PetPrep – 12-tedenski izziv pripravljenosti na ljubljenčka",
        description:
          "Kako poteka PetPrep izziv: izbira ljubljenčka, Pogodba o odgovornosti, vsakodnevna skrb, pravi sprehodi, tihe ure, posledice in Certifikat odgovornosti.",
      },
      eyebrow: "Kako deluje",
      title: "Dvanajst tednov, ki pokažejo, koliko je vredna obljuba.",
      lead:
        "Otrok skrbi za fotorealističnega AI ljubljenčka, ki se obnaša čim bolj kot pravi. En pravi teden je en mesec ljubljenčkovega življenja, zato v 12 tednih odraste – vi pa vidite, ali skrb zdrži.",
      blocks: [
        {
          type: "steps",
          heading: "Od prvega dotika do certifikata",
          items: [
            { title: "Starš ustvari družino", text: "Registrirate se z Googlom, Apple ali e-pošto. Vsakega otroka dodate z vzdevkom in po želji z letnico rojstva. To je vse, kar o otroku sprašujemo." },
            { title: "Izberete ljubljenčka", text: "Izberete pasmo in barvo (tudi mešančka z lastnim videzom) in od kod ljubljenček pride – posvojen iz zavetišča ali kupljen pri vzreditelju. Vsak nov ljubljenček pride kot mladiček ali mucek. Prvi ljubljenček v družini je 7 dni brezplačen." },
            { title: "Otrok se prijavi s kodo", text: "Dobite 6-mestno kodo, ki velja 15 minut. Otrok jo vtipka na svojem telefonu – brez e-pošte in gesla. Izgubljen telefon? Z enim dotikom ga odjavite z vseh naprav." },
            { title: "Pogodba o odgovornosti", text: "Otrok s prstom podpiše obljubo. Z podpisom se ljubljenček rodi: potrebe začnejo teči šele takrat, zato otrok ničesar ne izgubi, če podpiše kasneje." },
            { title: "Dvanajst tednov skrbi", text: "Hranjenje v pravih časovnih oknih, sveža voda, čiščenje in vsakodnevni sprehod s pravimi koraki – pa še šola, igra in nega, ki jo potrebuje pasma. Ko ljubljenček raste, se njegove potrebe spreminjajo." },
            { title: "Certifikat", text: "Po 12 tednih otrok prejme Certifikat odgovornosti s svojim Care Score – ali pa oba varno ugotovita, da zdaj še ni pravi čas." },
          ],
        },
        {
          type: "screens",
          heading: "Kaj vidi otrok",
          items: [
            { screen: "pin", caption: "" },
            { screen: "contract", caption: "" },
            { screen: "hud", caption: "" },
          ],
        },
        {
          type: "table",
          heading: "Kaj odrasel mešanček potrebuje vsak dan",
          intro: "Številke izhajajo iz veterinarskih in kinoloških virov; kjer viri podajo le razpon, vrednost določi PetPrep in to tudi izrecno navede.",
          head: ["Potreba", "Kako pogosto", "Če otrok pozabi"],
          rows: [
            ["Hrana", "Zjutraj (6–10) in zvečer (17–21), enkrat v vsakem oknu", "Lačen po približno 12,5 ure"],
            ["Voda", "Ko se skleda prazni, vsaj 3 ure narazen", "Žejen po približno 10 urah"],
            ["Sprehod", "6.000 pravih korakov (mladiček začne pri 2.000)", "Brez sprehoda → naslednje jutro zboli"],
            ["Čiščenje", "Ko naredi nered – nikoli med tihimi urami", "Hrane in vode ni, dokler ni počiščeno"],
          ],
          note: "Mladiček poje 4-krat na dan, nato 3-krat in 2-krat ter zdrži le približno eno uro na mesec starosti, nato mora ven. [Border collie](breed:border_collie) potrebuje 12.000 korakov in hitreje postane lačen.",
        },
        {
          type: "cards",
          heading: "Prilagojeno resničnemu družinskemu življenju",
          columns: 3,
          items: [
            { title: "Tihe ure", text: "Nastavite čas šole in spanja. Ljubljenček se upočasni, opomnikov ni in nereda v tem času ni." },
            { title: "Obroki med poukom", text: "Časovno okno hranjenja, ki v celoti pade v tihe ure, je naloga starša – otroku se nikoli ne zapiše kot napaka." },
            { title: "Premor kadar koli", text: "En gumb ustavi igro, na primer za družinski pogovor. Med premorom se nič ne poslabša." },
            { title: "Nežni opomniki", text: "Ljubljenček otroka najprej nežno opomni, nato nujneje. Šele ko potreba eno uro ostane na ničli, alarm dobite vi." },
            { title: "Resnične posledice", text: "Zanemarjanje pomeni 12 ur pri veterinarju. Cel dan brez oskrbe pomeni, da ljubljenčka prevzame zavetišče – nato lahko začnete znova." },
            { title: "Skupni ljubljenček", text: "Sorojenci si lahko delijo ljubljenčka. Vsako dejanje se šteje otroku, ki ga je naredil, zato je ocena poštena." },
          ],
        },
        {
          type: "cards",
          heading: "Več kot le opravila",
          columns: 3,
          items: [
            { title: "Pasja šola", text: "Kratka vaja vsak dan: sedi, pridi, prostor in lulanje zunaj. Vsaka pasma se uči po svoje, vi pa vidite, katere ukaze ljubljenček že zna." },
            { title: "Igra in crkljanje", text: "V 12-tedenskem izzivu se otrok lahko z ljubljenčkom kadar koli igra z žogo ali ga crklja. To izboljša razpoloženje ljubljenčka, ne pa ocene." },
            { title: "Nega po pasmi", text: "Česanje, zobje, kremplji, ušesa ali gube na obrazu – samo tam, kjer vir pove, kako pogosto. Frizer in kopanje sta opomnika za vas." },
            { title: "Tudi mačke", text: "Muca namesto sprehoda lovi palico s peresom, njen pesek pa je treba čistiti in enkrat na teden zamenjati." },
            { title: "Ime in album", text: "Ljubljenčku lahko daste ime. Njegove fotografije rastejo z njim v albumu, mladiček pa praznuje celo prvi rojstni dan." },
            { title: "Želje", text: "Otrok lahko za ljubljenčka prosi za posteljo, sklede, igračo ali priboljške. Odločite vi. Stvari so samo za videz in igre nikoli ne spremenijo." },
          ],
        },
        {
          type: "callout",
          title: "Tudi neuspeh je rezultat.",
          text: "Če ljubljenček konča v virtualnem zavetišču, ste se naučili nekaj dragocenega – preden je ceno plačal pravi ljubljenček. Lahko začnete znova.",
          tone: "dark",
        },
      ],
    },
    parents: {
      meta: {
        title: "Za starše – PetPrep nadzorna plošča, Care Score in nadzor",
        description:
          "Kaj vidijo starši v PetPrep: dnevni semafor za vsakega otroka, Care Score, rutine, poročila, obvestila, tihe ure, premor in zasebnost po zasnovi.",
      },
      eyebrow: "Za starše",
      title: "Objektiven dokaz, ne še ena obljuba.",
      lead:
        "Ne bo vam treba ugibati, ali so bili sprehodi res opravljeni. PetPrep skrb meri z jasnimi dnevnimi rutinami in vam za vsakega otroka posebej pokaže, kako mu gre.",
      blocks: [
        {
          type: "cards",
          heading: "Semafor",
          intro: "Vsak otrok in vsak ljubljenček dobi barvo za današnji dan po lokalnem času vaše družine – vedno s pojasnilom z besedami.",
          columns: 3,
          items: [
            { title: "Zelena – vse v redu", text: "Rutine potekajo po načrtu.", tag: "ok" },
            { title: "Rumena – potrebna pozornost", text: "Danes so bile zamujene več kot dve rutini.", tag: "warn" },
            { title: "Rdeča – nujno", text: "Ljubljenček je danes zbolel, ena od potreb je že več kot uro na ničli ali pa ga je prevzelo zavetišče.", tag: "danger" },
          ],
        },
        {
          type: "prose",
          heading: "Care Score",
          paragraphs: [
            "Care Score = pravočasno opravljene rutine ÷ pričakovane rutine × 100, minus 10 točk za vsako bolezen, med 0 in 100.",
            "Rutina je ena konkretna naloga: vsako okno hranjenja, vsako dolivanje vode, čiščenje vsakega nereda v dveh urah (šola in spanje se ne štejeta), dosežen dnevni cilj sprehoda, dnevna vaja v šoli in nega, ki jo potrebuje pasma. Muca ima namesto sprehoda igro in pesek.",
            "Čas, ko ste igro ustavili, ko je bil ljubljenček pri veterinarju ali pred podpisom pogodbe, nikoli ne vpliva negativno na otrokovo oceno. Pretekli dnevi so zaklenjeni, zato se ocena naknadno ne more spremeniti.",
            "Sorojenci s skupnim ljubljenčkom si vsako rutino pošteno razdelijo. Šteje le, kar je otrok naredil sam – če eden naredi vse, ima 100, drugi 0.",
          ],
        },
        {
          type: "screens",
          heading: "Vaš pogled",
          items: [
            { screen: "parent", caption: "" },
            { screen: "report", caption: "" },
            { screen: "picker", caption: "" },
          ],
        },
        {
          type: "list",
          heading: "Nadzor ostane pri vas",
          items: [
            "Tihe ure za šolo in spanje ter časovni pas – za vso družino ali posebej za vsakega ljubljenčka, tudi ob prestopu na poletni ali zimski čas.",
            "Premor za kateregakoli ljubljenčka z enim potrjenim dotikom; otrokov zaslon se zaklene takoj.",
            "Drugega starša povabite z enkratno kodo; oba vidita vse otroke in vse ljubljenčke.",
            "Otroka ob izgubi telefona odjavite z vseh naprav; kode so enkratne in potečejo v 15 minutah.",
            "Vse podatke družine lahko kar v aplikaciji izvozite v datoteko ali takoj izbrišete otrokov profil oziroma celoten račun.",
          ],
        },
        {
          type: "cards",
          heading: "Še v vaši aplikaciji",
          columns: 3,
          items: [
            { title: "Želje vašega otroka", text: "Vidite, za kaj je otrok prosil, in izberete Kupi ali Ne zdaj." },
            { title: "Opomniki za nego", text: "Pri pasmah, ki potrebujejo frizerja ali kopanje, dobite opomnik z datumom. Označite ga kot opravljenega; na otrokovo oceno nikoli ne vpliva." },
            { title: "Ime za ljubljenčka", text: "Ljubljenčku date ime in ga kadar koli spremenite – na primer, da se ujema s pravim ljubljenčkom, ki ga pozneje pripeljete domov." },
            { title: "En telefon za vso družino", text: "Z gumbom Igraj kot telefon preklopite v otrokovo igro. Nazaj v pogled starša pridete vedno samo s svojo prijavo." },
            { title: "Prijava po vaši izbiri", text: "Google, Apple ali e-pošta in geslo. Otroci se vedno prijavijo s kodo." },
            { title: "Nadgradnja brezplačnega ljubljenčka", text: "Že imate brezplačnega mešančka ali domačo mačko? Z njim začnite 12-tedenski izziv in izberite, ali dosedanji Care Score obdržite." },
          ],
        },
        {
          type: "list",
          heading: "Zasebnost po zasnovi",
          items: [
            "Otroci se prijavijo s kodo – brez e-pošte, gesla in priimka.",
            "Shranimo vzdevek in, če ga vpišete, letnico rojstva. Drugega o otroku ne zbiramo.",
            "Obvestila nikoli ne vsebujejo imena otroka, saj se lahko pokažejo na zaklenjenem zaslonu; v naslovu je lahko ime ljubljenčka, če ste mu ga dali.",
            "Koraki prihajajo iz aplikacije Apple Zdravje (iPhone) ali Health Connect (Android), če to dovolite (samo za branje), in s senzorja gibanja v telefonu, kjer je na voljo. PetPrep ne uporablja GPS in ne sledi lokaciji.",
            "Brez oglasov, brez klepeta s tujci, strežniki v EU.",
          ],
        },
      ],
    },
    afterAdoption: {
      meta: {
        title: "Ko pride domov – PetPrep AI asistent za vašega pravega ljubljenčka",
        description:
          "Ko družina dobi pravega ljubljenčka, PetPrep postane AI asistent: aktivnost z ovratnice, opozorila, prvi stik z AI in nato pravi veterinar, rast in prehrana.",
      },
      eyebrow: "Ko pride domov",
      title: "Simulacija se konča. Skrb ne.",
      lead:
        "„Moj pravi ljubljenček“ bo ločen del aplikacije PetPrep za žival, ki živi z vami: v realnem času, brez igralnih merilnikov. 12-tedenskega izziva ne bo treba narediti prej. Družine, ki ga končajo, lahko s seboj prinesejo svoj ritem, virtualni ljubljenček pa ostane.",
      planned: true,
      blocks: [
        {
          type: "cards",
          heading: "Kaj bo asistent znal",
          columns: 2,
          items: [
            { title: "Povezava s pametno ovratnico", text: "Povežite priljubljene GPS-sledilnike in sledilnike aktivnosti – ali ovratnico PetPrep – in aktivnost boste videli v kontekstu." },
            { title: "Opozorila, ki pojasnijo", text: "„Max je danes pretekel 2 km, polovico manj kot običajno, in dobil večji obrok. Dodaten večerni sprehod mu bo pomagal, da se umiri.“ Eno opažanje, en razlog, en predlog." },
            { title: "Najprej AI, nato pravi veterinar", text: "Postavite vprašanje ali naložite fotografijo. Asistent odgovori na splošna vprašanja, oceni nujnost in vas po potrebi napoti k pravemu veterinarju – ob nujnih znakih takoj." },
            { title: "Genski test za psa ali mačko", text: "Genski test naročite v aplikaciji ali naložite izvid testa, ki ga že imate. PetPrep pokaže, katere pasme so v mešančku, kaj je zanje značilno in katere zdravstvene težave so pri njih pogostejše – z navedbo virov. Odstotek pasme ni diagnoza in genski test ne pokaže alergij." },
            { title: "Kartica za veterinarja", text: "Sestava pasem in neposredni izsledki genskega testa na eni strani ali v kodi QR, da veterinar takoj ve, kaj je v mešančku." },
            { title: "Rast in prehrana", text: "Tedensko vpišete težo, vidite krivuljo rasti in dobite opomnik, ko je čas za drugo hrano." },
          ],
        },
        {
          type: "screens",
          heading: "Predogled",
          items: [{ screen: "assistant", caption: "" }],
        },
        {
          type: "list",
          heading: "Načela, pri katerih ne popuščamo",
          items: [
            "AI asistent ni veterinar in nikoli ne postavi diagnoze. Vsak zdravstveni odgovor vsebuje napotek k pravemu veterinarju.",
            "Ponudbe partnerjev (trgovine, zavarovalnice, šole za pse, veterinarji) so vedno označene, provizijo pa razkrijemo.",
            "Brez vašega soglasja partnerju ne posredujemo ničesar.",
            "Otrokovi podatki iz izziva se prenesejo k asistentu le, če se strinjate.",
          ],
        },
        {
          type: "faq",
          id: "real-pet",
          heading: "Vprašanja o „Mojem pravem ljubljenčku“",
          items: [
            { q: "Ali moramo najprej narediti 12-tedenski izziv?", a: "Ne. „Moj pravi ljubljenček“ bo samostojen izdelek z naročnino. Začeli boste lahko takoj, ko bo na voljo, tudi če ljubljenček že živi z vami in izziva niste nikoli naredili. Plačuje se mesečno, prekličete lahko v trgovini." },
            { q: "Kaj se zgodi z virtualnim ljubljenčkom?", a: "Ostane. Virtualni ljubljenček in „Moj pravi ljubljenček“ sta dva ločena dela aplikacije, zato ima družina lahko oboje — na primer pravega psa, mlajši otrok pa še vadi z virtualnim." },
            { q: "Kdaj bo na voljo in koliko bo stal?", a: "Datuma še ni. Cena bo 5,99 € na mesec za asistenta s klepetom in opomniki ali 10,99 € na mesec, če želite še 10 minut klicev. Vse cene so na strani [Cenik](page:pricing)." },
          ],
        },
      ],
    },
    pricing: {
      meta: {
        title: "Cenik – 7 dni brezplačno, nato 49,99 € za 12-tedenski izziv",
        description:
          "Prvi ljubljenček v družini je 7 dni brezplačen, brez kartice. 12-tedenski PetPrep izziv stane 49,99 € na ljubljenčka kot enkraten nakup, brezplačni teden pa šteje vanj. Ena cena za brate in sestre z istim ljubljenčkom.",
      },
      eyebrow: "Cenik",
      title: "Preprosto in pošteno.",
      lead: "Začnite s 7 brezplačnimi dnevi, brez kartice. 12-tedenski izziv kupite, ko ste pripravljeni: isti ljubljenček nadaljuje, brezplačni teden pa šteje kot prvi od 12.",
      blocks: [
        { type: "pricing" },
        {
          type: "table",
          id: "zelje",
          priceList: true,
          heading: "„Želje“ – stvari za ljubljenčka",
          intro:
            "Otrok v aplikaciji prosi za stvari za ljubljenčka; vi odločite in kupite. Otrok nikoli ne vidi cene. Stvari so samo videz: nikoli ne spremenijo potreb, Care Scora ali certifikata. Na voljo tudi v brezplačnem tednu in za brezplačne ljubljenčke, ki jih družine že imajo.",
          head: ["Stvar", "Cena"],
          rows: [
            ["Postelja (muca: košara)", "5,99 €"],
            ["Skledi za hrano in vodo", "5,99 €"],
            ["Igrača (pes: vrv ali piskajoča igrača, muca: plišasta miška ali palica s peresi)", "5,99 € na igračo"],
            ["Priboljški, paket po 10", "2,99 €"],
            ["Paket „Dobrodošlica“: postelja + skledi + igrača", "15,99 € (namesto 17,97 €)"],
          ],
          note: "Otrok v aplikaciji prosi za stvari, vi pa jih kupite prek trgovine App Store ali Google Play. Cene veljajo v Sloveniji, trgovina pokaže ceno za vašo državo.",
        },
        {
          type: "table",
          id: "chapters",
          priceList: true,
          heading: "Prihaja: nova poglavja",
          intro: "12-tedenski izziv je prvo poglavje zgodbe vašega ljubljenčka. Pripravljamo naslednja poglavja z istim ljubljenčkom — vsako s svojim ciljem, svojim koncem in novim certifikatom.",
          head: ["Poglavje", "Kaj se otrok nauči", "Cena"],
          rows: [
            ["1 — 12-tedenski izziv", "Vsakodnevna skrb za mladička ali starejšega ljubljenčka: obroki, voda, čiščenje, pravi sprehodi, ukazi", "49,99 €, enkratno"],
            ["2 — Najstnik (8 tednov)", "Trmasti dnevi in potrpežljivo šolanje, prvi dopust z varstvom, obisk pri veterinarju", "19,99 €, enkratno · prihaja"],
            ["3 — Starost (6 tednov)", "Skrb za ljubljenčka v starosti: nežnejši sprehodi, več počitka, pogostejši pregledi pri veterinarju", "14,99 €, enkratno · prihaja"],
            ["2 + 3 skupaj", "Obe poglavji v enem nakupu", "29,99 € (namesto 34,98 €) · prihaja"],
          ],
          note: "Poglavji 2 in 3 še nista v prodaji. Najprej bosta na voljo za pse, ki so prišli kot mladički; poglavje 3 sledi poglavju 2. Vsako poglavje bo enkraten nakup, ne naročnina. Cene veljajo v Sloveniji, trgovina pokaže ceno za vašo državo. Poglavja so za virtualnega ljubljenčka; „Moj pravi ljubljenček“ je ločen izdelek.",
        },
        {
          type: "table",
          id: "real-pet",
          priceList: true,
          heading: "Prihaja: „Moj pravi ljubljenček“",
          intro: "Za družine s pravim psom ali muco, tudi brez 12-tedenskega izziva. AI asistent ne nadomešča veterinarja in nikoli ne postavi diagnoze. [Več o delu „Moj pravi ljubljenček“](page:afterAdoption)",
          head: ["Paket", "Kaj dobite", "Cena"],
          rows: [
            ["Asistent", "Dnevnik skrbi, opomniki za cepljenja in veterinarja ter klepet z AI asistentom", "5,99 € na mesec · prihaja"],
            ["Asistent s klici", "Vse iz paketa Asistent in 10 minut klicev na mesec: vi pokličete, AI asistent se oglasi", "10,99 € na mesec · prihaja"],
            ["Dodatnih 10 minut klicev", "Enkraten nakup; neporabljene minute ne potečejo", "4,99 €, enkratno · prihaja"],
          ],
          note: "Še ni v prodaji in datuma še ni. Naročnina bo mesečna, prekličete jo lahko v trgovini App Store ali Google Play. Cene veljajo v Sloveniji, trgovina pokaže ceno za vašo državo. Za virtualnega ljubljenčka naročnine ni.",
        },
        {
          type: "faq",
          heading: "Vprašanja o ceni",
          items: [
            { q: "Je brezplačni teden res brezplačen?", a: "Da. Prvi ljubljenček v družini dobi celoten 12-tedenski izziv prvih 7 dni brezplačno: katerakoli pasma, vse slike in videi, pravi sprehodi in nadzorna plošča za starše. Kartica ni potrebna in nič se ne zaračuna samodejno. En brezplačni teden na družino." },
            { q: "Kaj se zgodi po 7 dneh?", a: "Če ne kupite, ljubljenček zaspi: potrebe se ustavijo in nič se ne izgubi. Otroka nikoli ne prosimo za plačilo. Ko izziv kupite (49,99 €, enkratno, brez naročnine), se isti ljubljenček zbudi in nadaljuje, brezplačni teden pa šteje kot 1. od 12 tednov. Ob koncu tedna dobite poročilo in predogled certifikata." },
            { q: "Kaj vključuje izziv?", a: "Zahtevne pasme, kot je [border collie](breed:border_collie), razpoloženja ljubljenčka v obliki AI videov, Certifikat odgovornosti na koncu in dostop za oba starša. Izberete ga lahko tudi z mešančkom ali domačo mačko." },
            { q: "Ali lahko brezplačnega ljubljenčka, ki ga otrok že ima, nadgradimo v izziv?", a: "Da. Družine, ki so brezplačnega mešančka ali domačo mačko dobile, preden ga je zamenjal brezplačni teden, ga obdržijo brezplačno in ga lahko nadgradijo, dokler je še v igri. V starševski aplikaciji izziv začnete na kartici otroka. Ljubljenček ostane isti: ime, videz, starost in naučeni ukazi. 12 tednov, Care Score in certifikat štejejo od nakupa; dnevi prej ostanejo v zgodovini z oznako „pred izzivom“ in ne štejejo. Cena je enaka: 49,99 € enkratno, brez naročnine. Mešančkov, ustvarjenih v zgodnji različici aplikacije, ni mogoče nadgraditi; aplikacija vam pove, če to velja za vašega." },
            { q: "Se lahko ljubljenček z izziva vrne na brezplačni načrt?", a: "Sami ga ne morete preklopiti nazaj. Mešanček ali domača mačka se vrne na brezplačni načrt samo, če trgovina vrne kupnino; izziv se takrat konča brez certifikata. Če izziv pozneje kupite znova, začne teči novih 12 tednov." },
            { q: "Me bo aplikacija silila v nakup?", a: "Ne. Med brezplačnim tednom v svoji aplikaciji vidite, koliko dni je še ostalo. Opomniki gredo samo staršem: dan pred koncem tedna, ob koncu, 7 dni pozneje in 30 dni pozneje, potem nikoli več, in nikoli v tihih urah. Otrok ne vidi ne cen ne odštevanja ne opomnikov." },
            { q: "Ali sorojenci plačajo dvakrat?", a: "Ne. Otroci, ki si delijo enega ljubljenčka, plačajo eno ceno. Drugi ljubljenček v družini je ločen izziv." },
            { q: "Kako plačam?", a: "V aplikaciji, prek App Store ali Google Play. Morebitna vračila urejate v svojem računu trgovine." },
            { q: "Kaj so „Želje“ in ali otrok lahko sam kupi?", a: "Otrok lahko prosi za posteljo, sklede, igračo ali priboljške za ljubljenčka – največ tri odprte prošnje naenkrat. Vi dobite obvestilo in prošnjo potrdite z nakupom ali izberete „Ne zdaj“. Otrok ne vidi cen in v otroški aplikaciji ne more kupiti ničesar." },
            { q: "Ali kupljene stvari olajšajo igro?", a: "Ne. Stvari so samo videz. Na potrebe, Care Score in certifikat ne vplivajo, veterinarja ali zdravil pa v „Željah“ ni – nikoli „plačaj, da rešiš ljubljenčka“." },
            { q: "Velja enako tudi za odrasle?", a: "Da. Če PetPrep uporabljate sami, da preizkusite pasmo, velja enako: prvih 7 dni je brezplačnih, 12-tedenski izziv pa stane 49,99 € na ljubljenčka." },
          ],
        },
      ],
    },
    faq: {
      meta: {
        title: "Pogosta vprašanja – kaj starši sprašujejo o PetPrep",
        description:
          "Odgovori o PetPrep: koliko časa vzame, uporaba za odrasle, zasebnost, lokacija, koraki, sorojenci, kaj če otrok ne uspe, jeziki in vrste živali.",
      },
      eyebrow: "Pogosta vprašanja",
      title: "Vprašanja staršev.",
      lead: "Kratki, pošteni odgovori. Kaj manjka? Pišite nam.",
      blocks: [
        {
          type: "faq",
          items: [
            { q: "Za koga je PetPrep?", a: "Za vsakega otroka, ki prosi za ljubljenčka, in za starše, ki želijo vedeti, ali bo obljuba zdržala. Uporabljajo ga tudi odrasli, ki želijo pred nakupom ali posvojitvijo preveriti, ali je določena pasma res zanje." },
            { q: "Ali lahko PetPrep uporabljam sam, brez otrok?", a: "Da. Ustvarite račun kot starš in sebe dodajte kot skrbnika – dovolj je vzdevek, letnice rojstva ne vpišete. Izberete pasmo, ustvarite 6-mestno kodo, nato na istem ali drugem telefonu izberete „Sem otrok“ in vtipkate kodo – tako postanete skrbnik. Ker bo to družinski pes, lahko kasneje dodate partnerja ali otroke, da skrbite skupaj. Cena je enaka kot za družine." },
            { q: "Koliko časa vzame na dan?", a: "Nekaj minut za hrano, vodo in čiščenje – in sprehod, ki bi ga pravi pes tako ali tako potreboval." },
            { q: "Ali aplikacija sledi lokaciji otroka?", a: "Ne. Aplikacija za sprehod samo šteje korake. Če to dovolite, jih bere iz aplikacije Apple Zdravje (iPhone) ali Health Connect (Android) – samo za branje in samo korake; kjer je na voljo, uporabi tudi senzor gibanja v telefonu. Za dovoljenje vpraša v oknu sprehoda. GPS se ne uporablja." },
            { q: "Ali otrok potrebuje e-poštni naslov?", a: "Ne. Račun ustvarite vi; otrok se prijavi s 6-mestno kodo, ki jo ustvarite vi. Shranimo le vzdevek in po želji letnico rojstva." },
            { q: "Kaj se zgodi, če otrok pozabi?", a: "Ljubljenček najprej pošlje nežne opomnike. Če potreba ostane na ničli, zboli in 12 ur preživi pri veterinarju. Po celem dnevu brez oskrbe ga prevzame virtualno zavetišče – in lahko začnete znova." },
            { q: "Ali si lahko sorojenci delijo ljubljenčka?", a: "Da. Vsak otrok podpiše svojo pogodbo, vsako dejanje se šteje tistemu, ki ga je naredil, in vsak dobi svoj pošten Care Score." },
            { q: "Kaj pa šola in spanje?", a: "Nastavite tihe ure. Ljubljenček se upočasni, obvestil ni, obroke, ki v celoti padejo v tihe ure, pa opravite vi." },
            { q: "Je za otroke strašljivo?", a: "Ne. Posledice so resnične, a nežne: ljubljenček gre k veterinarju ali v zavetišče, nikoli nič grafičnega, in vedno obstaja nov začetek." },
            { q: "Katere živali so na voljo?", a: "Danes [psi](species:dog) in [mačke](species:cat): 12-tedenski izziv s katero koli pasmo iz [registra živali](page:animals), ki navaja tudi njihove potrebe z viri, ali z mešančkom in domačo mačko. Prvi ljubljenček v družini je 7 dni brezplačen. Druge vrste so v načrtu." },
            { q: "V katerih jezikih?", a: "Aplikacija je v angleščini in slovenščini, ta spletna stran pa v 15 jezikih. Novi jeziki aplikacije pridejo, ko bo PetPrep prišel v nove države." },
            { q: "Kaj se zgodi, ko dobimo pravega ljubljenčka?", a: "„Moj pravi ljubljenček“ bo ločen del aplikacije za vašo pravo žival. Uporabljali ga boste lahko brez 12-tedenskega izziva, virtualni ljubljenček pa ostane. Je v načrtu." },
            { q: "Ali se otrok lahko igra z ljubljenčkom?", a: "Da. V 12-tedenskem izzivu se otrok lahko z ljubljenčkom kadar koli igra z žogo ali ga crklja, muca pa lovi palico s peresom. Igra izboljša razpoloženje ljubljenčka, Care Score pa se zaradi nje ne spremeni." },
            { q: "Ali ima lahko ljubljenček ime?", a: "Da. Starš mu lahko da ime in ga kadar koli spremeni. Ime je na otrokovem zaslonu, v albumu in na certifikatu." },
            { q: "Ali si starš in otrok lahko delita en telefon?", a: "Da. V aplikaciji starša pri otroku tapnete Igraj kot in telefon preklopi v njegovo igro. Nazaj v pogled starša pridete s svojo prijavo. Na skupnem telefonu se koraki štejejo le, ko je odprt otrokov profil." },
            { q: "Kaj, če potujemo v drug časovni pas?", a: "Časovni pas lahko spremenite za vso družino ali za vsakega ljubljenčka posebej, da obroki in tihe ure sledijo uri, kjer ste. Aplikacija to predlaga sama, ko je telefon v drugem časovnem pasu." },
            { q: "Kaj počne muca namesto sprehoda?", a: "Muca se igra s palico s peresom, njen pesek pa je treba čistiti in enkrat na teden zamenjati. Dolgodlake pasme je treba tudi česati." },
          ],
        },
      ],
    },
    partners: {
      meta: {
        title: "Partnerji in sponzorji – sodelujte s PetPrep",
        description:
          "Sponzorstvo serije »12 Weeks«, sponzorirane vsebine, zavarovalnice, ustanovni partnerji v imenikih ter zavetišča in društva. Označeno, brez vpliva na vsebino in vire.",
      },
      eyebrow: "Partnerji in sponzorji",
      title: "Do družin pridete tik pred odločitvijo za ljubljenčka.",
      lead:
        "PetPrep je aplikacija in register pasem, v katerem se družina pripravi, še preden domov pripelje psa ali mačko. Iščemo partnerje, ki jim je mar za odgovorno pridobitev ljubljenčka in ki to znajo povedati odkrito, z jasno oznako sodelovanja.",
      blocks: [
        {
          type: "prose",
          heading: "Komu je PetPrep namenjen",
          paragraphs: [
            "PetPrep nagovarja družine tik pred odločitvijo o ljubljenčku in odrasle, ki preizkušajo, ali jim določena pasma res ustreza. Bralec pri nas ne išče na slepo: že ve, katero vrsto in pasmo preučuje, in v [registru živali](page:animals) prebere, kaj ta žival potrebuje, z navedenimi viri.",
            "Za partnerja je to redek trenutek. Odločitev še ni sprejeta, zanimanje pa je konkretno. Zato je za nas pomembno, da je vsako sodelovanje jasno označeno in da ne vpliva na to, kar beremo družine.",
          ],
        },
        {
          type: "cards",
          heading: "Oblike sodelovanja",
          columns: 3,
          items: [
            { title: "Sponzorstvo serije »12 Weeks«", text: "Serija spremlja 12 tednov skrbi za ljubljenčka. Sponzor je omenjen v epizodi in v njenem opisu; vsebine serije sponzor ne ureja." },
            { title: "Sponzorirane vsebine na petprep.si", text: "Prispevek ob strani pasme ali v bazi znanja. Vedno je označen kot sponzoriran, sponzor pa ne vpliva na vsebino strani in na navedene vire." },
            { title: "Zavarovalnice", text: "Plačilo za posredovan stik ali fiksno sponzorstvo. Stik posredujemo samo z izrecno privolitvijo starša, podatkov otroka ne posredujemo nikoli. Posredovanje stikov je v pripravi in še ni na voljo." },
            { title: "Ustanovni partner v imenikih", text: "Za veterinarje, pasje šole, frizerje in vzreditelje: izpostavljen vpis z logotipom, opisom in povezavo. 190 € na leto; cena je za ustanovne partnerje zaklenjena. Število mest je omejeno na državo." },
            { title: "Zavetišča in društva", text: "Vpis je brezplačen. Posvojiteljem lahko priporočite PetPrep, da se bolje pripravijo na prihod ljubljenčka." },
          ],
        },
        {
          type: "list",
          heading: "Česa ne delamo",
          items: [
            "V otroški aplikaciji ne prikazujemo oglasov.",
            "Podatkov ne prodajamo.",
            "Ne dajemo zdravstvenih obljub.",
            "Ne promoviramo pasem, ki jih veterinarska združenja odsvetujejo v oglaševanju.",
            "Sponzorju ne dovolimo vpliva na vsebino in vire.",
          ],
        },
        { type: "partnerStats" },
        {
          type: "downloads",
          id: "medijski-komplet",
          heading: "Medijski komplet",
          intro: "Kratek pregled PetPrep za partnerje in medije: kaj je PetPrep, komu je namenjen, oblike sodelovanja in primeri vsebin.",
          items: [
            { href: "/media/petprep-media-kit-sl.pdf", label: "Medijski komplet (slovenščina)", meta: "PDF" },
            { href: "/media/petprep-media-kit-en.pdf", label: "Medijski komplet (angleščina)", meta: "PDF" },
          ],
        },
        { type: "partnerForm" },
      ],
    },
    investors: {
      meta: {
        title: "Vlagatelji – PetPrep, od preizkusa pripravljenosti do skrbi za ljubljenčka",
        description:
          "PetPrep otrokovo obljubo spremeni v dokaz, preden družina dobi ljubljenčka, nato pa postane AI asistent za vse njegovo življenje. Na voljo za iPhone in Android; povzetek na zahtevo.",
      },
      eyebrow: "Vlagatelji",
      title: "Od 12-tedenskega izziva do 10–15-letnega odnosa.",
      lead:
        "PetPrep staršem da objektiven dokaz, ali je otrok pripravljen na pravega ljubljenčka – nato pa ostane z družino vse njegovo življenje.",
      blocks: [
        {
          type: "cards",
          heading: "Priložnost",
          columns: 3,
          items: [
            { title: "Problem", text: "Otroci obljubijo, da bodo skrbeli za ljubljenčka; starši pa tega ne morejo nevtralno preveriti, preden vložijo denar in leta skrbi." },
            { title: "Rešitev", text: "Realistična 12-tedenska simulacija z nadzorno ploščo za starše v živo in objektivnim Care Score, ki se konča s Certifikatom odgovornosti." },
            { title: "Širitev", text: "Ko pride domov pravi ljubljenček, AI asistent zanj: podatki z ovratnice, prvi stik z AI in napotitev k veterinarjem, rast in prehrana, genski testi, partnerske storitve." },
          ],
        },
        {
          type: "table",
          heading: "Poslovni model",
          head: ["Vir", "Model", "Stanje"],
          rows: [
            [
        "7-dnevni brezplačni preizkus",
        "Prvi ljubljenček v družini, celoten izziv, brez kartice; nato 49,99 € (pridobivanje uporabnikov)",
        "V aplikaciji",
      ],
            ["12-tedenski PetPrep izziv", "49,99 € na ljubljenčka, enkratni nakup", "Odločeno"],
            ["„Želje“ – stvari za ljubljenčka (samo videz)", "Nakupi v aplikaciji: 5,99 € na stvar, priboljški 2,99 € za 10, paket 15,99 €; tudi v brezplačnem tednu", "Na voljo v aplikaciji"],
            ["Partnerske ponudbe", "Provizije trgovin, zavarovalnic, veterinarjev in šol", "V načrtu"],
            ["AI asistent za pravega ljubljenčka", "Naročnina", "V načrtu"],
            ["Genski testi za pse in mačke", "Prodaja testov in partnerska provizija", "V načrtu"],
          ],
        },
        {
          type: "list",
          heading: "Kaj je že zgrajeno",
          items: [
            "Strežniški igralni pogon s sinhronizacijo v živo, preizkušen na simulacijah celih dni, dnevih prehoda na drug čas in robnih primerih družin.",
            "Družine z več starši, več otroki in skupnimi ljubljenčki ter pošteno oceno za vsakega otroka.",
            "Edinstveni fotorealistični AI ljubljenčki z merjenimi in omejenimi stroški AI, mediji na najetih strežnikih v Nemčiji (Hetzner, EU).",
            "Potrebe živali na podlagi navedenih veterinarskih in kinoloških virov, vsaka številka sledljiva do vira.",
            "Varnost otrok po zasnovi: prijava s kodo brez e-pošte, minimalni podatki, brez oglasov, samo preverjeni mediji.",
          ],
        },
        {
          type: "prose",
          heading: "Faza",
          paragraphs: [
            "PetPrep je od decembra 2026 na voljo v trgovinah App Store in Google Play. Prvi trg sta Slovenija in regija, sledita DACH in Združeno kraljestvo; izdelek je od prvega dne zgrajen za lokalizacijo po svetu.",
            "Ustanovitelj: David Tacer, razvijalec programske opreme in podjetnik. Več [o nas](page:about).",
          ],
        },
        { type: "callout", title: "Zahtevajte povzetek za vlagatelje.", text: "Povzetek, predstavitev in podatkovno sobo pošljemo na zahtevo.", tone: "dark" },
        { type: "contact" },
      ],
    },
    contact: {
      meta: {
        title: "Kontakt PetPrep – družine, zasebnost, partnerji, vlagatelji",
        description: "Kontakt PetPrep: vprašanja družin, zahteve glede zasebnosti, partnerstva in vprašanja vlagateljev. Odgovorimo v slovenščini ali angleščini.",
      },
      eyebrow: "Kontakt",
      title: "Preberemo vsako sporočilo.",
      lead: "Pišite na pravi naslov in odgovorili vam bomo čim prej, v slovenščini ali angleščini.",
      blocks: [{ type: "contact" }, { type: "company", heading: "Podatki o podjetju" }],
    },
    privacy: {
      navLabel: "Zasebnost",
      meta: {
        title: "Politika zasebnosti – PetPrep",
        description: "Kako PetPrep zbira, uporablja in varuje osebne podatke staršev in otrok ter kako uveljavljate pravice po GDPR.",
      },
      eyebrow: "Pravno",
      title: "Politika zasebnosti",
      lead: "PetPrep je narejen predvsem za otroke, zato zbiramo čim manj in natančno pojasnimo, kaj s tem počnemo.",
      blocks: [
        {
          type: "legal",
          sections: [
            {
              heading: "1. Kdo je odgovoren",
              paragraphs: [
                "Upravljavec osebnih podatkov, ki se obdelujejo v aplikaciji PetPrep in na tej spletni strani, je podjetje {company}, {address}; {companyIds}. Kontakt za vprašanja o zasebnosti: {privacyEmail}.",
              ],
            },
            {
              heading: "2. Kaj zbiramo",
              items: [
                "Račun starša: ime (kako vas kliče družina), e-poštni naslov, geslo (shranjeno samo kot varna zgoščena vrednost), časovni pas vaše naprave in čas, ko ste sprejeli pogoje in to politiko.",
                "Prijava z Googlom ali Applom (v aplikaciji): namesto gesla shranimo oznako računa pri Googlu ali Applu, vaš potrjeni e-poštni naslov (pri Applu je to lahko posredovalni naslov, ki skrije vašega) in ime, ki nam ga posredujeta.",
                "Profil skrbnika (otrok ali odrasel, ki skrbi za ljubljenčka): vzdevek do 30 znakov in po želji letnica rojstva – pri odraslem je ne vpišete. Brez e-pošte, gesla, priimka ali datuma rojstva.",
                "Naprave: model telefona (na primer „iPhone“, nikoli ime, ki ga je telefonu dal uporabnik), za obvestila pa žeton naprave, vrsta sistema in različica aplikacije.",
                "Oskrba ljubljenčka: dejanja v simulaciji (hranjenje, voda, čiščenje, sprehodi), dnevno število korakov (ali potiskov invalidskega vozička v prilagojenem načinu – glejte točki 3 in 4), ocene in poročila.",
                "Pogodba o odgovornosti: otrokov podpis s prstom, shranjen kot vektorska črta s časom podpisa.",
                "Kode: kode za prijavo in povabila so shranjene samo kot zgoščene vrednosti in potečejo.",
                "Poročila o napakah v aplikaciji: če se aplikacija zatakne ali sesuje, lahko na naš strežnik v EU pošlje kratko tehnično poročilo (vrsta in besedilo napake, mesto v kodi, različica aplikacije in sistema, ime zaslona, vloga starš/otrok). Poročilo ne vsebuje imena, e-naslova, ID-ja uporabnika ali IP-naslova, se ne deli z nobeno tretjo osebo in se izbriše po 30 dneh.",
                "Seznam za zgodnji dostop (ta spletna stran): vaš e-poštni naslov, jezik strani, stran in obrazec, kjer ste se prijavili, pasma, če ste jo izbrali, oznake UTM povezave, po kateri ste prišli (če jih je imela), spletno mesto, od koder ste prišli (samo ime gostitelja), ter čas in besedilo vaše privolitve. IP-naslova ne shranimo. Podatke hranimo na našem strežniku v EU, dokler ne zahtevate izbrisa.",
                "Obrazec za partnerje (ta spletna stran): ime podjetja, ime kontaktne osebe, e-poštni naslov in sporočilo. Podatke uporabimo samo za odgovor na povpraševanje, hranimo jih 12 mesecev, nato jih izbrišemo. Pravna podlaga je vaša privolitev, ki jo date s kljukico pred pošiljanjem.",
                "Strani »Koliko je dela s psom?« in kviz pasem »Katera pasma je za vas?« (ta spletna stran): če vpišete e-naslov in označite privolitev, shranimo vaš e-naslov, čas in besedilo privolitve, kje ste ga oddali (kalkulator ali rezultat kviza), stran, izbrano pasmo, ali ste gledali psa ali mladička, rezultat kviza (do tri pasme) in vaše odgovore na vprašanja kviza, jezik strani, oznake UTM povezave, po kateri ste prišli (če jih je imela), spletno mesto, od koder ste prišli (samo ime gostitelja), ter kolikokrat in kdaj nazadnje ste naslov vpisali. IP-naslova in imena ne shranimo. Podatke hranimo na našem strežniku v EU, dokler ne zahtevate izbrisa. Povzetek za tisk nastane v vašem brskalniku in se nikamor ne pošlje.",
                "Unovčitev darilnega bona (ta spletna stran): starš se prijavi z Googlom, Applom ali z e-naslovom in geslom. Pri e-naslovu in geslu ju naš strežnik preveri z obstoječim starševskim računom in gesla nikoli ne shrani v berljivi obliki; od Googla ali Appla prejmemo le identifikator računa, drugih podatkov od njiju ne shranjujemo. Kratkotrajni prijavni žeton se hrani v pomnilniku brskalnika največ 15 minut. Med prijavo prek Googla ali Appla in vrnitvijo sta samo v tem zavihku brskalnika (sessionStorage) dva vnosa (petprep.signin in petprep.webSession.handoff). Izbrišeta se, takoj ko ju prebere vrnitvena stran, sicer ob zaprtju zavihka; predaja seje se sprejme samo v 60 sekundah. Po odjavi ali zaprtju zavihka v brskalniku ne ostane shranjeno nič. Na našem strežniku ostanejo le kratkotrajni tehnični zapisi: zapis o prijavnem žetonu (ID računa in časi, brez imena in e-naslova), ki se samodejno izbriše približno v dveh dneh po poteku, ter števci za omejevanje poskusov (neuspeli poskusi na račun v zgoščeni obliki 15 minut; zahtevki na omrežni naslov največ eno uro).",
                "Nakupi na tej spletni strani (darilni bon, Obljuba o ljubljenčku): plačate v blagajni Stripe. Podatke o kartici ali drugem plačilnem sredstvu vpišete neposredno pri Stripu; mi jih nikoli ne vidimo in ne shranjujemo. Od Stripa prejmemo in hranimo vaš e-naslov, ime in državo, izdelek, znesek z DDV, valuto, jezik nakupa, Stripove identifikatorje plačila in čas plačila, vračila ali spora ter našo številko naročila. E-naslov uporabimo za pošiljanje kode bona ali povezav do kompleta in za podporo pri naročilu, ne za novice: z nakupom niste uvrščeni na noben seznam prejemnikov. Kodo bona hranimo samo v zgoščeni in šifrirani obliki, skupaj s tem, kdaj in v kateri družini je bila unovčena.",
                "»Kje ste izvedeli za PetPrep?« (aplikacija): neobvezno vprašanje ob registraciji ali enkrat pozneje na nadzorni plošči. Shranimo izbrani odgovor (na primer prijatelji ali družina, Instagram, šola ali vrtec, iskalnik), pri »Drugo« ali »Oglas« kratek zapis do 60 znakov ter čas odgovora. Sprašujemo samo starše.",
                "Odpiranja nadzorne plošče (aplikacija): ko starš odpre nadzorno ploščo, zapišemo čas in povod (zagon aplikacije, vrnitev vanjo ali dotik obvestila), največ enkrat na 30 minut. Tako vidimo, ali starši PetPrep med izzivom res uporabljajo. Zapisi ne vsebujejo podatkov o otroku in se samodejno izbrišejo po 400 dneh.",
                "»Dobili smo pravo žival« (aplikacija, v pripravi): če ta del odprete, zapišemo, kdaj ste ga odprli prvič in kdaj nazadnje. Če odgovorite, shranimo izbrano ceno (samo brezplačno, 2,99 € ali 5,99 € na mesec) in samo, če označite »Obvestite me, ko bo na voljo«, e-naslov za obvestilo. Tam ničesar ne prodajamo. Obvestilo lahko kadar koli prekličete na istem mestu v aplikaciji.",
                "Nakupi v aplikaciji: iz trgovine prek storitve RevenueCat prejmemo podatek, kateri izdelek je bil kupljen in v kateri trgovini, številko transakcije, čas nakupa ali vračila ter interno oznako računa starša. Podatkov o kartici nikoli ne prejmemo.",
                "Strežniški dnevniki: ko se aplikacija ali ta stran poveže z našim strežnikom, ta zapiše naslov IP, čas, zahtevani naslov ter vrsto aplikacije ali brskalnika. To uporabljamo samo za varnost in odpravljanje napak; hranijo se le najnovejši zapisi, starejši se samodejno prepišejo.",
              ],
            },
            {
              heading: "3. Podatki o zdravju in telesni dejavnosti (koraki, Apple Zdravje in Health Connect)",
              paragraphs: [
                "PetPrep dostopa do ene vrste podatkov o zdravju in telesni dejavnosti in jih zbira: koliko korakov skrbnik prehodi vsak dan (telesna dejavnost). Uporabljamo jih samo za eno funkcijo – dnevni sprehod ljubljenčka v simulaciji: otrok hodi, njegovi koraki pa štejejo kot sprehod ljubljenčka.",
                "Kako dostopamo: aplikacija na otrokovem telefonu šteje korake. Če to dovolite v sistemskem oknu za dovoljenja, jih bere iz aplikacije Apple Zdravje (iPhone) ali Health Connect (Android) – samo za branje in samo korake. Kjer je na voljo, uporabi tudi senzor gibanja v telefonu (Android: dovoljenje „Telesna dejavnost“; iPhone: „Gibanje in telesna pripravljenost“); brez dovoljenja za Apple Zdravje ali Health Connect šteje samo senzor gibanja.",
                "Kaj zbiramo: aplikacija na naš strežnik pošlje samo današnje število korakov, vir (Apple Zdravje, Health Connect ali senzor gibanja) in čas pošiljanja. Hranimo en dnevni seštevek na profil skrbnika – nikoli posameznih gibov, poti, lokacije, srčnega utripa, spanja, teže ali drugih zdravstvenih podatkov. V Apple Zdravje ali Health Connect nikoli ničesar ne zapišemo.",
                "Kako jih uporabljamo in delimo: število korakov uporabljamo samo za sprehod v simulaciji in za prikaz staršu (nadzorna plošča in poročila). Ne uporabljamo ga za oglaševanje, profiliranje, zdravstvene ocene ali učenje modelov umetne inteligence, ga ne prodajamo in ga ne delimo s tretjimi osebami; v našem imenu ga hrani le ponudnik gostovanja (Hetzner, strežniki v EU). Podatke, ki jih prejmemo iz Health Connect, uporabljamo v skladu s pravili o dovoljenjih Health Connect, vključno z zahtevami glede omejene uporabe (Limited Use).",
                "Pravna podlaga in hramba: branje korakov je neobvezno in poteka samo z dovoljenjem, ki ga date na napravi; dnevni seštevek obdelujemo za storitev, ki ste jo izbrali (izvajanje pogodbe). Število korakov je vključeno v izvoz podatkov družine in se izbriše skupaj s profilom skrbnika ali računom; iz šifriranih varnostnih kopij izgine najpozneje v 35 dneh.",
                "Dovoljenje lahko kadar koli prekličete v nastavitvah naprave: iPhone → Nastavitve → Zdravje → Dostop do podatkov in naprave → PetPrep; Android → Health Connect → Dovoljenja aplikacij → PetPrep. Dovoljenje za senzor gibanja prekličete v nastavitvah telefona pri aplikaciji PetPrep. Sprehod potem ne šteje novih korakov.",
              ],
            },
            {
              heading: "4. Prilagojen način (potiski invalidskega vozička)",
              paragraphs: [
                "Prilagojen način je namenjen otrokom, ki uporabljajo invalidski voziček: sprehod takrat šteje potiske vozička namesto korakov. Starš ga vklopi v aplikaciji; spodaj opisujemo, katere podatke obdelamo v tem primeru.",
                "Če starš prilagojen način pri otroku vklopi, shranimo samo podatek, da je vklopljen. Razloga, diagnoze ali zdravstvenega stanja ne sprašujemo in ne shranjujemo.",
                "Ko je način vklopljen, aplikacija na otrokovem telefonu namesto korakov bere samo potiske invalidskega vozička – iz aplikacije Apple Zdravje (zapiše jih Apple Watch), z ločenim dovoljenjem samo za branje. Na Androidu aplikacija potiskov ne bere; namesto tega minute sprehoda vpiše starš. Senzorja gibanja takrat ne uporablja. Na strežnik gre samo današnje število potiskov; pri dnevu zapišemo, da gre za potiske.",
                "Starš lahko za otroka v prilagojenem načinu vpiše minute sprehoda (samo za danes). Shranimo datum, število minut in kateri starš je sprehod vpisal.",
                "Ker podatek, da je prilagojen način vklopljen, lahko kaže na zdravstveno stanje otroka, ga obdelujemo samo na podlagi vaše izrecne privolitve (člen 9(2)(a) GDPR), ki jo kot starš ali zakoniti zastopnik daste v imenu otroka (člen 8 GDPR) z vklopom stikala. Način lahko kadar koli izklopite; aplikacija potem spet šteje korake.",
                "Ti podatki (vklop, dnevi s potiski in vpisani sprehodi) so vključeni v izvoz podatkov družine in se izbrišejo skupaj s profilom otroka ali računom; iz šifriranih varnostnih kopij izginejo najpozneje v 35 dneh, kot vsi drugi podatki.",
              ],
            },
            {
              heading: "5. Česa ne zbiramo",
              items: [
                "Lokacije: PetPrep ne uporablja GPS.",
                "Drugih zdravstvenih podatkov iz aplikacije Apple Zdravje ali Health Connect razen dnevnega števila korakov oziroma potiskov vozička.",
                "Oglasov ter oglaševalskih ali sledilnih orodij tretjih oseb v aplikaciji.",
                "Klepeta med uporabniki.",
                "Oglaševalskih piškotkov na tej spletni strani brez vašega dovoljenja. Analitične piškotke nastavimo samo, če jih dovolite (glejte Piškotki spodaj). Za obiskovalce iz ZDA velja drugačno pravilo (15. razdelek).",
              ],
            },
            {
              heading: "6. Zakaj obdelujemo podatke (nameni in pravne podlage)",
              items: [
                "Za storitev, ki ste jo izbrali: računi, simulacija, nadzorna plošča, poročila in obvestila (izvajanje pogodbe).",
                "Za obdelavo nakupov prek App Store ali Google Play (izvajanje pogodbe).",
                "Za dnevni sprehod (dnevno število korakov – podatki o telesni dejavnosti, glejte točko 3): izvajanje pogodbe; branje iz aplikacije Apple Zdravje, Health Connect ali senzorja gibanja samo z dovoljenjem, ki ga date na napravi.",
                "Za prilagojen način (podatek, da je vklopljen, potiski vozička in vpisani sprehodi): izrecna privolitev starša z vklopom stikala (člen 9(2)(a) in člen 8 GDPR – glejte točko 4).",
                "Za varnost storitve, na primer omejevanje ponavljajočih se poskusov prijave (zakoniti interes).",
                "Za delovanje in varnost storitve s poročili o napakah v aplikaciji, ki nam pomagajo odpraviti zatikanja in sesutja (zakoniti interes).",
                "Za izpolnjevanje zakonskih obveznosti, na primer računovodstvo nakupov (zakonska obveznost).",
                "Za obveščanje o začetku PetPrep po e-pošti, če ste se prijavili na zgodnji dostop (privolitev – odjava je mogoča v vsakem sporočilu).",
                "Za odgovor na povpraševanje, poslano prek partnerskega obrazca (privolitev; podatke hranimo 12 mesecev).",
                "Za pošiljanje novic in nasvetov PetPrep po e-pošti, če ste na straneh »Koliko je dela s psom?« ali v kvizu pasem vpisali e-naslov in označili privolitev (privolitev – odjava je mogoča v vsakem sporočilu; izbris podatkov lahko zahtevate kadar koli).",
                "Da razumemo, kako obiskovalci uporabljajo to spletno stran, z Google Analytics, samo če dovolite analitične piškotke (privolitev – spremenite jo lahko kadar koli v Nastavitvah piškotkov).",
                "Da merimo uspešnost svojih oglasov na Facebooku in Instagramu ter jih prikažemo ljudem, ki jih utegnejo zanimati, z Meta Pixlom, samo če dovolite oglaševalske piškotke (privolitev – spremenite jo lahko kadar koli v Nastavitvah piškotkov).",
                "Za prodajo in dostavo nakupov na tej spletni strani (pošiljanje kode bona ali kompleta, podpora, vračila in spori) (izvajanje pogodbe) ter za hrambo evidenc o naročilih, ki jo zahteva zakon (zakonska obveznost).",
                "Da razumemo, ali je PetPrep koristen in kako ga družine najdejo: odgovor na »Kje ste izvedeli za PetPrep?«, odpiranja nadzorne plošče in odgovori v »Dobili smo pravo žival« (zakoniti interes; vprašanje je neobvezno, podatke gledamo samo kot skupne številke).",
                "Da vas obvestimo, ko bo »Dobili smo pravo žival« na voljo, če ste označili »Obvestite me, ko bo na voljo« (privolitev – prekličete jo lahko kadar koli v aplikaciji).",
                "Da vam po e-pošti pošiljamo novice, nasvete in ponudbe PetPrep, če ste to označili ob ustvarjanju računa v aplikaciji ali vklopili v njenih nastavitvah (privolitev – prekličete jo lahko kadar koli v aplikaciji ali s povezavo v vsakem sporočilu).",
                "Da vam po e-pošti sporočimo pomembno o storitvi: da se preizkus izteka ali je potekel, da za ljubljenčka nekaj časa ni nihče skrbel in da je izziv končan. Ta sporočila pošiljamo z lastnega strežnika; v njih je lahko ime ljubljenčka, nikoli pa ime otroka (zakoniti interes – izklopite jih lahko s povezavo v vsakem takem sporočilu). Poslane kopije izbrišemo po 90 dneh.",
              ],
            },
            {
              heading: "7. Otroci",
              paragraphs: [
                "Račun lahko ustvari in otroka doda samo starš ali zakoniti zastopnik. Starš odloča, kaj otrok lahko počne, in lahko otrokov profil kadar koli izbriše. Otroka nikoli ne vprašamo za kontaktne podatke, mu ne prikazujemo oglasov in ne omogočamo stika s tujci.",
                "Imetnik računa lahko profil skrbnika ustvari tudi zase ali za drugega odraslega člana družine – na primer, da pred nakupom ali posvojitvijo preizkusi, ali mu pasma ustreza. Za tak profil veljajo enaka pravila in enak najmanjši obseg podatkov; vsa zaščita, ki je namenjena otrokom, velja tudi zanj.",
              ],
            },
            {
              heading: "8. Slike in videi, ustvarjeni z umetno inteligenco",
              paragraphs: [
                "Fotografijo in kratke videe vsakega ljubljenčka ustvari AI storitev samo na podlagi opisa ljubljenčka (pasma, dlaka, lise ipd.). Opis nikoli ne vsebuje imen ali kakršnih koli podatkov o vaši družini. Končni mediji so shranjeni na najetih strežnikih v Nemčiji (Hetzner, EU) in prikazani prek kratkotrajnih povezav.",
              ],
            },
            {
              heading: "9. Ponudniki storitev",
              items: [
                "Gostovanje: Hetzner Online (strežniki v EU).",
                "Ustvarjanje AI slik in videov: fal.ai (prejme samo opis ljubljenčka).",
                "Potisna obvestila: Apple Push Notification service in Firebase Cloud Messaging prek Expo; naslov obvestila je lahko ime ljubljenčka, če ste mu ga dali, imena otroka pa obvestila nikoli ne vsebujejo.",
                "Nakupi: Apple App Store in Google Play; upravljanje nakupov prek storitve RevenueCat (prejme interno oznako računa starša in podatke o nakupu, nikoli podatkov otroka).",
                "E-pošta z novicami PetPrep: Klaviyo. Samo za ljudi, ki so na tej spletni strani ali v aplikaciji privolili v zgodnji dostop ali novice, prejme e-poštni naslov, jezik ter datum in vir privolitve; pri prijavah na spletni strani tudi stran ter žival in pasmo, če ste ju izbrali. Če ima ta oseba tudi račun starša, prejme še datum registracije, ali ima družina v aplikaciji psa ali mačko ter ali je uporabila preizkus, kaj kupila ali unovčila bon. Nikoli ne prejme podatkov otroka ali katerega koli imena. Staršev, ki v novice niso privolili, v Klaviyo ne prenesemo.",
                "Privolitev za piškotke na spletni strani: Kockica (shrani vašo izbiro).",
                "Analitika spletne strani: Google Analytics 4 podjetja Google Ireland Ltd., samo z vašo privolitvijo; Google Analytics 4 ne shranjuje naslovov IP.",
                "Merjenje naših oglasov: Meta Pixel podjetja Meta Platforms Ireland Ltd., samo če dovolite oglaševalske piškotke. Meta prejme naslov strani, ki jo obiščete, tehnične podatke o brskalniku in napravi, vaš naslov IP in identifikatorje piškotkov ter podatek, da ste kliknili gumb trgovine, začeli nakup ali oddali e-naslov (samega e-naslova nikoli). Na naših straneh za otroke se ne izvaja. Za zbiranje teh podatkov in njihov prenos Meti smo z Meto skupni upravljavci; nadaljnjo obdelavo opisuje [Metin pravilnik o zasebnosti](https://www.facebook.com/privacy/policy/).",
                "Upravljanje oznak na spletni strani: Google Tag Manager podjetja Google Ireland Ltd.; sam ne nastavlja piškotkov, oznake, ki jih naloži, pa upoštevajo vašo privolitev.",
                "Vdelani videi: YouTube podjetja Google Ireland Ltd. (youtube-nocookie.com), naložijo se šele, ko kliknete predvajanje in dovolite oglaševalske piškotke.",
                "Plačila na tej spletni strani: Stripe (Managed Payments). Prodajalec je Link, storitev Stripa: obračuna DDV, pošlje potrdilo in račun ter rešuje vprašanja o plačilu in spore; na izpisku vidite LINK.COM*. Plačila obdela Stripe Technology Europe Ltd. (Irska) ali druga družba Stripe. Za podatke, ki jih vpišete v blagajni, velja tudi [Stripova politika zasebnosti](https://stripe.com/privacy); Stripe lahko podatke prenese izven EU z lastnimi zaščitnimi ukrepi. Račun Stripe za to prodajo ima {distributor}, ki prodaja v imenu {company}.",
                "E-pošta o naročilu (koda bona, povezave do kompleta) in o računu (kode za potrditev e-naslova in geslo): pošljemo jo z lastnega poštnega strežnika.",
                "Prenosi zunaj EU: nekateri od teh ponudnikov (Apple, Google, Meta, Expo, RevenueCat, Klaviyo, Stripe) lahko podatke obdelujejo tudi v ZDA. Prenos temelji na okviru za varstvo podatkov med EU in ZDA (Data Privacy Framework), če je ponudnik vanj vključen, sicer pa na standardnih pogodbenih določilih, ki jih je odobrila Evropska komisija. Za podrobnosti pišite na {privacyEmail}.",
              ],
            },
            {
              heading: "10. Kako dolgo hranimo podatke",
              paragraphs: [
                "Podatke hranimo, dokler obstaja vaš račun. Ko v aplikaciji izbrišete profil otroka ali svoj račun, se podatki takoj izbrišejo in jih ni mogoče obnoviti; iz šifriranih varnostnih kopij samodejno izginejo najpozneje v 35 dneh. Zapise, ki jih moramo hraniti po zakonu (na primer za nakupe), hranimo toliko časa, kot to zahteva zakon. Tehnična poročila o napakah v aplikaciji samodejno izbrišemo po 30 dneh.",
                "Naročila na spletni strani (naročilo ter e-naslov, ime in država kupca) hranimo, dokler jih potrebujemo za dostavo, podporo, vračila in spore, in toliko časa, kot zahtevajo računovodski in davčni predpisi. Odpiranja nadzorne plošče izbrišemo po 400 dneh. Odgovore na »Kje ste izvedeli za PetPrep?« in v »Dobili smo pravo žival« hranimo, dokler obstaja vaš račun; e-naslov za obvestilo izbrišemo, takoj ko obvestilo prekličete ali izbrišete račun.",
              ],
            },
            {
              heading: "11. Vaše pravice",
              paragraphs: [
                "Imate pravico do dostopa, popravka, izvoza in izbrisa podatkov, do ugovora in omejitve obdelave ter do pritožbe pri nadzornem organu – v Sloveniji je to Informacijski pooblaščenec. V aplikaciji lahko vse podatke družine izvozite v datoteko (Nadzor → Račun → Izvozi moje podatke) ter izbrišete profil otroka ali celoten račun. Za vse drugo pišite na {privacyEmail}. Imate tudi pravico, da svoje podatke prejmete v strojno berljivi obliki, vsako privolitev pa lahko kadar koli prekličete; to ne vpliva na obdelavo pred preklicem. Na zahteve odgovorimo v enem mesecu. Za račun potrebujemo ime in e-poštni naslov, vse drugo je prostovoljno. Ne sprejemamo avtomatiziranih odločitev, ki bi imele za vas ali otroka pravne ali podobno pomembne učinke.",
              ],
            },
            {
              heading: "12. Varnost",
              paragraphs: [
                "Gesla in kode so shranjeni kot zgoščene vrednosti, povezave so šifrirane, posodobitve v živo prejmejo samo člani vaše družine, AI mediji pa so preverjeni, preden pridejo na otrokov zaslon.",
              ],
            },
            {
              heading: "13. Spremembe",
              paragraphs: ["O pomembnih spremembah vas obvestimo v aplikaciji, preden začnejo veljati. Datum na vrhu kaže zadnjo različico."],
            },
            {
              heading: "14. Storitve YouTube API",
              paragraphs: [
                "PetPrep svoje kratke videe objavlja na lastnem YouTube kanalu (@petprep-si) z notranjim orodjem, ki uporablja storitve YouTube API. Orodje se prijavi samo v naš kanal, z našim Google računom. Obiskovalcev te spletne strani in uporabnikov aplikacije nikoli ne prosi za prijavo z Googlom ter do podatkov uporabnikov YouTuba ne dostopa, jih ne zbira, ne hrani in ne deli.",
                "Ko si naše videe ogledate na YouTubu ali vdelane na tej spletni strani, veljajo [pogoji storitve YouTube](https://www.youtube.com/t/terms), Google pa podatke obdeluje, kot je opisano v [Googlovem pravilniku o zasebnosti](https://policies.google.com/privacy).",
                "Orodje hrani samo podatke o naših lastnih objavah: ID videa, naslov in čas objave. Pooblastilo, ki smo ga dali orodju, je mogoče kadar koli preklicati na [Googlovi strani z varnostnimi nastavitvami](https://security.google.com/settings/security/permissions); po preklicu shranjene žetone za pooblastilo izbrišemo v 7 dneh.",
              ],
            },
          ],
        },
        {
          type: "cookies",
          heading: "15. Piškotki",
          paragraphs: [
            "Nujni piškotki skrbijo za delovanje strani in si zapomnijo vašo izbiro glede piškotkov. Vse druge piškotke nastavimo samo, če jih dovolite v pasici, po kategorijah: funkcionalni (dodatne funkcije), analitični (Google Analytics: katere strani obiskovalci odpirajo) in oglaševalski (Meta Pixel, ki meri naše oglase na Facebooku in Instagramu, ter videi z YouTuba, vdelani na nekaterih straneh; oglasov na tej spletni strani ne prikazujemo). Google Tag Manager sam ne nastavlja piškotkov, vsaka oznaka, ki jo naloži, pa upošteva vašo izbiro. Izbiro lahko kadar koli spremenite ali prekličete.",
            "Obiskovalci iz ZDA: kjer koli ta politika pravi, da analitične ali oglaševalske piškotke nastavimo samo z vašo privolitvijo, velja drugačno pravilo, če je časovni pas vašega brskalnika v ZDA. Pasice tam ne pokažemo in ti piškotki so vklopljeni že na začetku, razen na naših straneh za otroke, kjer se Google Analytics, Google Tag Manager in Meta Pixel ne izvajajo. Kadar koli jih lahko izklopite v nastavitvah piškotkov na dnu vsake strani. Če jih izklopite, si to zapomnimo do 400 dni v nujnem piškotku (petprep_cookie_optout). Če vaš brskalnik pošilja signal Global Privacy Control, ga upoštevamo kot zavrnitev in jih ne vklopimo. Časovni pas preberemo samo v vašem brskalniku; za ta namen ga ne shranimo in nikomur ne pošljemo.",
            "Spodnjo tabelo samodejno ustvari pasica za privolitev glede na to, kar zazna na tej spletni strani, zato prikazuje piškotke, ki jih dejansko uporabljamo.",
            "Seansko shranjevanje zavihka brskalnika: ob prihodu si spletna stran v seanskem pomnilniku zavihka (ključ petprep.utm) zapomni oznake utm_* povezave, po kateri ste prišli, in ime gostitelja prve druge spletne strani, od koder ste prišli. To ni piškotek, ostane v vašem brskalniku, se izbriše, ko zaprete zavihek, in nam ga pošljete samo, če oddate obrazec z e-naslovom in date privolitev, da vidimo, iz katere akcije je prijava.",
            "Lokalna shramba brskalnika: ko zaprete vrstico ali okno za prijavo na aplikacijo ali oddate e-naslov v obrazcu za zgodnji dostop, si spletna stran to zapiše v lokalno shrambo vašega brskalnika (ključ petprep.prompt: čas zaprtja in podatek, da je bila prijava oddana; brez e-naslova in brez identifikatorja), da vas ne sprašuje znova. To ni piškotek, ostane v vašem brskalniku in se nam nikoli ne pošlje. Če v seznamu salonov za nego izberete kraj, si ga stran zapomni na enak način (ključ petprep.groomerTown).",
          ],
          settings: "Spremeni nastavitve piškotkov",
          fallback: "Seznam piškotkov se naloži skupaj s pasico za piškotke. Če ga ne vidite, dovolite skripte na tej strani ali pišite na {privacyEmail}.",
        },
      ],
    },
    terms: {
      navLabel: "Pogoji uporabe",
      meta: {
        title: "Pogoji uporabe – PetPrep",
        description:
          "Pogoji uporabe aplikacije in spletne strani PetPrep: računi in profili otrok, 12-tedenski izziv in certifikat, nakupi in vračila, vsebine AI, prilagojen način, poštena raba, izbris in pravo.",
      },
      eyebrow: "Pravno",
      title: "Pogoji uporabe",
      lead: "Pravila za uporabo PetPrep, napisana tako, da jih je mogoče zares prebrati.",
      blocks: [
        {
          type: "legal",
          sections: [
            {
              heading: "1. Storitev",
              paragraphs: [
                "PetPrep zagotavlja podjetje {company}, {address}; {companyIds} – isto podjetje, ki je upravljavec podatkov po politiki zasebnosti. Ti pogoji veljajo za aplikacijo PetPrep in spletno stran petprep.si.",
                "Aplikacijo PetPrep v trgovinah App Store in Google Play v imenu in za račun podjetja {company} distribuira {distributor}, {distributorAddress}; {distributorIds}, zato je v trgovini naveden kot prodajalec. Plačila obdelata Apple in Google. Za storitev, njeno vsebino in delovanje ter za podporo uporabnikom odgovarja {company}.",
                "PetPrep je simulacija skrbi za ljubljenčka. Družinam in posameznikom pomaga preveriti, ali so pripravljeni skrbeti za pravega ljubljenčka – otrokom in odraslim, ki pred nakupom ali posvojitvijo preizkušajo, ali jim pasma ustreza. Je izobraževalno orodje, ne veterinarski ali drug strokovni nasvet.",
              ],
            },
            {
              heading: "2. Računi, profili in otroci",
              items: [
                "Račun ustvari odrasla oseba: starš, zakoniti zastopnik ali odrasel, ki PetPrep uporablja zase. Ob registraciji se strinjate s temi pogoji in s politiko zasebnosti.",
                "Za ljubljenčka skrbijo skrbniki (otroci ali odrasli) prek profila skrbnika, ki ga ustvari imetnik računa; profil lahko ustvari tudi zase. Za profil vpišete samo vzdevek in po želji letnico rojstva – več podatkov o otroku ne potrebujemo, zato jih ne vpisujte nikjer v aplikaciji.",
                "Otrok se prijavi s 6-mestno kodo (PIN), ki jo ustvarite v svoji aplikaciji. Koda velja kratek čas in samo enkrat; dajte jo samo otroku, ki mu je namenjena.",
                "Kot starš ali zakoniti zastopnik ste odgovorni za to, kako otrok uporablja PetPrep: ali je primeren zanj, koliko časa ga uporablja in ali je pri sprehodih varen (na primer v prometu). Igro lahko za vsakega ljubljenčka kadar koli ustavite.",
                "Drugega starša lahko v družino povabite s kodo povabila; oba vidita vse podatke družine in oba lahko ustavita igro.",
                "Navajajte točne podatke ter skrbite za varnost svojega gesla, kod in naprav.",
              ],
            },
            {
              heading: "3. 12-tedenski izziv, Care Score in certifikat",
              items: [
                "Izziv traja 12 tednov (84 dni programa) in se začne z nakupom ali, pri ljubljenčku z brezplačnim tednom, ob njegovem rojstvu (ko je pogodba podpisana); brezplačni teden šteje v 12 tednov. Vsak skrbnik ima svoj zaključek. Čas, ko igra čaka na plačilo, se v 12 tednov ne šteje. Če brezplačnega ljubljenčka nadgradite v izziv, se 12 tednov začne z nakupom; starost ljubljenčka se ne ponastavi, dnevi pred nakupom pa ostanejo vidni v zgodovini z oznako „pred izzivom“, vendar ne štejejo ne v 12 tednov ne v Care Score ali certifikat.",
                "Care Score (od 0 do 100) pokaže, kolikšen del pričakovanih rutin (hranjenje, voda, čiščenje, sprehod, vaja ukazov) je skrbnik opravil sam; vsaka bolezen ljubljenčka ga zniža. Čas, ko je igra ustavljena, ko je ljubljenček pri veterinarju, in tihe ure ne vplivajo negativno na skrbnikovo oceno.",
                "Po 12 tednih se zapiše končna ocena, ki se pozneje ne spremeni; skrb po koncu izziva nanjo ne vpliva. Pri oceni 70 ali več lahko v aplikaciji ustvarite Certifikat odgovornosti (PDF), pri nižji oceni pa dobite poročilo o izzivu.",
                "Če je hrana, voda ali čistoča 24 ur na 0 %, ljubljenčka „prevzame zavetišče“ (konec igre). Igra s tem ljubljenčkom se konča, certifikata ni, dobite poročilo o izzivu.",
                "Care Score in certifikat kažeta samo, kako je skrbnik skrbel za simuliranega ljubljenčka v aplikaciji. Nista zagotovilo, da je otrok ali kdor koli drug pripravljen na pravega ljubljenčka, nista strokovna ocena in ne nadomeščata vaše presoje ali nasveta veterinarja, vzreditelja ali zavetišča. Odločitev o pravem ljubljenčku je vedno vaša.",
                "Pravila igre (obroki, sprehodi in nega po pasmi in starosti) so poenostavljena in povzeta po javnih virih. Niso veterinarski nasvet; o zdravju in negi pravega ljubljenčka se posvetujte z veterinarjem.",
              ],
            },
            {
              heading: "4. Brezplačne in plačljive funkcije, nakupi in vračila",
              items: [
                "Prvi nov ljubljenček v družini dobi brezplačni teden: celoten izziv 7 dni od rojstva, z vsemi slikami in videi, brez podatkov za plačilo in brez samodejnega plačila. Brezplačni teden je en na družino. Če izziva nihče ne kupi, ljubljenček po 7 dneh spi: potrebe se ustavijo in nič se ne izgubi, dokler starš izziva ne kupi in isti ljubljenček nadaljuje. Mešančki in domače mačke, ki so bili ustvarjeni brezplačno, preden smo uvedli brezplačni teden, ostanejo brezplačni: brezplačni ljubljenček nima 12-tedenskega programa in certifikata, starš vidi zgodovino zadnjih 7 dni, ljubljenček pa ima osnovni nabor slik in videov.",
                "12-tedenski PetPrep izziv je enkratni nakup, ne naročnina (49,99 € v Sloveniji; trgovina pokaže ceno za vašo državo). V trenutni različici aplikacije ga lahko izberete s katero koli pasmo, tudi z mešančkom in domačo mačko. En nakup je en izziv za enega ljubljenčka; vsak nov izziv z novim ljubljenčkom je nov nakup. Sorojenci, ki skrbijo za istega ljubljenčka, plačajo enkrat.",
                "Starš lahko brezplačnega mešančka ali domačo mačko, za katerega nekdo že skrbi, nadgradi v izziv po isti ceni in z istim ljubljenčkom. Nadgradnja ni mogoča po koncu igre in pri mešančkih, ustvarjenih v zgodnji različici aplikacije; aplikacija pokaže, kdaj to velja. Ljubljenčka na izzivu (tudi nadgrajenega ter mešančka ali domače mačke, izbranih za izziv) ni mogoče preklopiti nazaj na brezplačni načrt; mešančka ali domačo mačko nanj vrne samo vračilo kupnine (spodaj).",
                "Nakup opravi starš v svoji aplikaciji prek App Store ali Google Play; v otroški aplikaciji nakupov ni. Plačilo obdela trgovina po svojih pogojih.",
                "Ljubljenčka za izziv lahko ustvarite pred nakupom. Dokler izziv ni plačan, igra stoji: ljubljenček varno čaka, njegove potrebe ne padajo in nič se ne poslabša. Ko kupite, se igra nadaljuje, kjer je obstala.",
                "Vračila urejata App Store in Google Play po svojih pravilih; zahtevo oddajte v trgovini, kjer ste kupili. Če trgovina nakup vrne, preden je izziv končan, se igra tega ljubljenčka znova ustavi. Slike in videi, ustvarjeni po nakupu, ostanejo. Mešanček ali domača mačka, ki je bil pred nakupom brezplačen, se ne ustavi, ampak se vrne na brezplačni načrt: izziv se konča brez certifikata, spet veljajo pravila brezplačnega načrta in ljubljenček spet kaže osnovni nabor slik in videov. Če za tega ljubljenčka pozneje izziv znova kupite, se z novim nakupom začne novih 12 tednov.",
                "Po koncu igre (zavetišče) nakup ljubljenčka ne odklene; nov izziv je nov ljubljenček in nov nakup.",
                "„Želje“ (stvari za ljubljenčka, ko so na voljo): otrok lahko prosi, kupi pa samo starš v svoji aplikaciji. Kupljena stvar pripada ljubljenčku, za katerega je kupljena, in je samo videz – ne vpliva na igro, oceno ali certifikat. Ob koncu igre ali izbrisu ljubljenčka nakup ostane porabljen in se ne vrne. Če trgovina kupnino vrne, se stvar (pri priboljških neporabljeni priboljški) odstrani.",
                "Če izbrišete ljubljenčka, otroka ali račun, pri katerem je kupljen izziv še v teku, ostane nakup porabljen: ne prenese se na drugega ljubljenčka in izbris ne pomeni vračila kupnine. Aplikacija vas na to prej opozori in zahteva potrditev.",
                "Poglavja (ko jih vklopimo v aplikaciji; najprej samo za pse, ki so prišli kot mladički): po koncu 12-tedenskega izziva lahko isti ljubljenček nadaljuje s poglavjem 2 „Najstnik“ (8 tednov, 19,99 €) in nato s poglavjem 3 „Starost“ (6 tednov, 14,99 €); cene veljajo v Sloveniji, trgovina pokaže ceno za vašo državo. Vsako poglavje je enkraten nakup za enega ljubljenčka, ne naročnina. Po koncu poglavja se ljubljenček ne stara več, dokler ne kupite naslednjega, skrb zanj pa lahko teče naprej. Za certifikat poglavja je potreben Care Score 70 ali več, pri poglavju 2 tudi vsi trije najstniški ukazi. Otrok lahko staršem pošlje željo za naslednje poglavje, kupi pa samo starš; opomnike lahko v aplikaciji izklopite. Če trgovina nakup poglavja vrne, se poglavje konča brez certifikata.",
                "Na petprep.si lahko kupite darilni bon za 12-tedenski izziv in natisljiv komplet Obljuba o ljubljenčku (PDF). Plačilo poteka prek Stripe Managed Payments: prodajalec je Link, storitev Stripa, ki obračuna DDV, pošlje potrdilo in račun ter rešuje vprašanja o plačilu in spore; na izpisku vidite LINK.COM*. Veljajo tudi plačilni pogoji, prikazani v blagajni. Te izdelke v imenu {company} prodaja {distributor}; za bon, kodo, komplet in podporo odgovarja {company}.",
                "Darilni bon: en bon je en 12-tedenski izziv za enega ljubljenčka, s katero koli vrsto in pasmo v aplikaciji. Kodo dobite na strani po plačilu in po e-pošti. Bon velja 12 mesecev od nakupa. Starš ga unovči na petprep.si s prijavo v svoj račun PetPrep in nato izziv v aplikaciji dodeli ljubljenčku; takrat začne teči 12 tednov. Unovčen izziv ne poteče.",
                "Vračilo bona: neunovčen bon lahko vrnemo v 14 dneh od nakupa; pišite na {helloEmail} s številko naročila iz e-pošte. Unovčenega bona ne vračamo, razen če vam to pravico daje zakon ali pogoji storitve Link. Link lahko v nekaterih primerih nakup vrne sam (v 60 dneh). Po vsakem vračilu koda ne deluje več; če je bila že unovčena, se kupljen izziv odvzame, kot je zgoraj opisano za vračila. Vaše zakonske pravice potrošnika ostanejo nespremenjene.",
                "Obljuba o ljubljenčku: datoteke PDF prenesete prek povezav na strani po plačilu in v e-pošti. Po vračilu kupnine povezave ne delujejo več.",
                "Pravica do odstopa: če ste potrošnik v Evropski uniji, lahko od nakupa na tej spletni strani (darilni bon ali komplet Obljuba o ljubljenčku) odstopite v 14 dneh brez navedbe razloga. Pišite na {helloEmail} s številko naročila ali se obrnite na podporo storitve Link. Pri nakupih v App Store ali Google Play vračilo zahtevajte pri Applu ali Googlu, ki tam vodita plačila in vračila.",
                "E-naslov kupca uporabimo samo za pošiljanje kode ali povezav do kompleta in za podporo pri naročilu (politika zasebnosti, točka 2).",
              ],
            },
            {
              heading: "5. Slike in videi, ustvarjeni z umetno inteligenco",
              items: [
                "Slike in videe ljubljenčkov ustvari umetna inteligenca (AI) samo na podlagi opisa ljubljenčka (pasma, barva, dlaka ipd.), nikoli na podlagi podatkov o vaši družini. So ponazoritve simuliranega ljubljenčka in se morda ne ujemajo povsem z nobenim pravim ljubljenčkom ali standardom pasme.",
                "Kjer jih pokažemo javno, na primer portrete pasem na tej spletni strani, so označeni kot ustvarjeni z AI.",
                "Videz ni nujno edinstven: ljubljenčki iste pasme in barve imajo lahko iste slike in videe, brezplačni ljubljenčki pa dobijo enega od skupnih videzov svoje pasme. Ljubljenček v brezplačnem tednu ali na plačanem izzivu ima večji nabor videov kot brezplačni ljubljenček.",
                "Po podpisu pogodbe ali nakupu lahko priprava slik in videov traja nekaj minut; medtem aplikacija pokaže, da se ljubljenček pripravlja, in označi, kar se še pripravlja.",
                "Podatki o pasmah v aplikaciji in v registru živali na tej strani so povzeti po javnih virih, ki jih navajamo, in niso veterinarsko preverjeni.",
              ],
            },
            {
              heading: "6. Koraki, podatki o zdravju in prilagojen način",
              items: [
                "Dnevni sprehod šteje skrbnikove prave korake. Če to dovolite, jih aplikacija bere iz aplikacije Apple Zdravje ali Health Connect samo za branje (vanje nikoli ničesar ne zapiše) ali iz senzorja gibanja v telefonu. Katere podatke obdelujemo, piše v politiki zasebnosti (točka 3).",
                "Prilagojen način je namenjen otrokom, ki uporabljajo invalidski voziček: sprehod takrat šteje potiske vozička namesto korakov. Uporabite ga lahko, če je funkcija na voljo v vaši različici aplikacije. Vklopi ga starš za posameznega otroka; vklop je vaša privolitev, izklop jo prekliče (politika zasebnosti, točka 4).",
                "V prilagojenem načinu lahko starš za otroka vpiše minute sprehoda, samo za današnji dan. Za vpise ste odgovorni vi: vpišite samo sprehode, ki so se res zgodili, saj štejejo v Care Score in certifikat.",
                "PetPrep ne uporablja lokacije in med sprehodom ne opozarja na nevarnosti; za varnost na sprehodu poskrbite sami.",
              ],
            },
            {
              heading: "7. Obvestila",
              paragraphs: [
                "Če jih na napravi dovolite, aplikacija pošilja potisna obvestila: opomnike skrbniku, opozorila staršem, ko ljubljenček nima hrane, vode ali čistoče, ter novice o bolezni, koncu igre in koncu izziva. Naslov obvestila je lahko ime ljubljenčka, če ste ga poimenovali; obvestila nikoli ne vsebujejo imena otroka in se ne pošiljajo v tihih urah. Dovoljenje lahko kadar koli prekličete v nastavitvah naprave; brez obvestil lahko skrbnik zamudi rutine, kar vpliva na igro in oceno. Starši dobijo tudi opomnike o brezplačnem tednu (dan pred koncem, ob koncu, 7 in 30 dni pozneje) in največ enkrat na brezplačnega ljubljenčka opomnik o izzivu, ko je zanj nekdo skrbel vsaj 5 od prvih 7 dni.",
              ],
            },
            {
              heading: "8. Poštena uporaba",
              items: [
                "Ne poskušajte goljufati pri štetju korakov ali potiskov, ne vpisujte sprehodov, ki se niso zgodili, ne dostopajte do podatkov drugih družin, ne razstavljajte programske opreme in ne motite storitve.",
                "Ljubljenčkom ne dajajte žaljivih ali neprimernih imen in v aplikacijo ne vpisujte osebnih podatkov o otroku, ki jih aplikacija ne zahteva.",
                "Račune, ki kršijo ta pravila ali ogrožajo otroke, lahko omejimo ali začasno ukinemo; neprimerno ime ljubljenčka lahko izbrišemo.",
              ],
            },
            {
              heading: "9. Intelektualna lastnina",
              paragraphs: [
                "PetPrep, njegov logotip, oblikovanje, programska oprema in vsebina pripadajo podjetju {company} ali njegovim dajalcem licenc. Aplikacijo ter slike, videe in certifikat svojega ljubljenčka lahko uporabljate za osebno, nekomercialno rabo svoje družine, na primer jih delite s sorodniki.",
              ],
            },
            {
              heading: "10. Odgovornost",
              paragraphs: [
                "Trudimo se, da je PetPrep dosegljiv in točen, vendar se opira tudi na storitve drugih (trgovine, Apple Zdravje, Health Connect, potisna obvestila, AI storitev), na katere nimamo vpliva. V obsegu, ki ga dovoljuje zakon, ne odgovarjamo za posredno škodo ali za odločitve o nakupu ali posvojitvi pravega ljubljenčka. Nič v teh pogojih ne omejuje pravic, ki jih imate kot potrošnik po prisilnih predpisih. Za skladnost aplikacije in plačljivih digitalnih vsebin s pogodbo odgovarjamo, kot določajo predpisi o varstvu potrošnikov; če kaj ne deluje, kot bi moralo, pišite na {helloEmail}.",
              ],
            },
            {
              heading: "11. Izbris računa in prenehanje uporabe",
              paragraphs: [
                "Profil otroka ali svoj račun lahko kadar koli izbrišete v aplikaciji. Izbris je takojšen in trajen; ko račun izbriše zadnji starš družine, se izbriše vsa družina. Podatke lahko prej izvozite (Nadzor → Račun → Izvozi moje podatke). Kaj se zgodi s podatki, piše v politiki zasebnosti; kaj se zgodi z nakupom, piše v točki 4.",
              ],
            },
            {
              heading: "12. Spremembe pogojev",
              paragraphs: [
                "Pogoje posodobimo, ko se spremeni aplikacija ali zakonodaja. O pomembnih spremembah vas obvestimo v aplikaciji, preden začnejo veljati. Datum na vrhu kaže zadnjo različico. Če se s spremembami ne strinjate, lahko račun kadar koli izbrišete.",
              ],
            },
            {
              heading: "13. Pravo in spori",
              paragraphs: [
                "Za te pogoje velja pravo Republike Slovenije. Potrošniki se lahko sklicujejo tudi na prisilne predpise države, v kateri živijo. Če je kaj narobe, najprej pišite na {helloEmail} in poskusili bomo težavo rešiti skupaj. Nobenega izvajalca izvensodnega reševanja potrošniških sporov ne priznavamo kot pristojnega za reševanje potrošniškega spora z nami. To ne vpliva na vašo pravico do sodnega varstva.",
              ],
            },
            {
              heading: "14. Kontakt",
              paragraphs: [
                "Vprašanja o teh pogojih: {termsEmail}. Ponudnik storitve: {company}, {address}; {companyIds}. Vprašanja o zasebnosti: {privacyEmail}.",
              ],
            },
          ],
        },
      ],
    },
    childSafety: {
      navLabel: "Varnost otrok",
      meta: {
        title: "Varnost otrok – kako PetPrep varuje otroke",
        description:
          "Kako PetPrep varuje otroke: račune ustvarijo starši, prijava s kodo brez e-pošte, malo podatkov, brez oglasov, klepeta in lokacije, preverjeni mediji.",
      },
      eyebrow: "Zaupanje",
      title: "Narejen za otroke od prve vrstice kode.",
      lead: "Glavni uporabnik PetPrep je otrok, zato sta varnost in zasebnost pravili izdelka, ne nastavitvi.",
      blocks: [
        {
          type: "cards",
          heading: "Naši standardi",
          columns: 2,
          items: [
            { title: "Vsak račun ustvari starš", text: "Otroci se ne morejo registrirati sami. Starš doda otroka in ustvari enkratno kodo za prijavo, ki velja 15 minut." },
            { title: "Otroci brez e-pošte in gesla", text: "Otrok se prijavi s kodo starša. Napačna, potekla in porabljena koda dobijo enak odgovor, zato nihče ne more ugotoviti, kateri otroci obstajajo." },
            { title: "Minimalni podatki", text: "Vzdevek in po želji letnica rojstva. Brez priimka, datuma rojstva in fotografij otroka." },
            { title: "Brez oglasov, klepeta in tujcev", text: "Oglasov ni in z drugimi uporabniki ni mogoče stopiti v stik." },
            { title: "Brez sledenja lokaciji", text: "Sprehod šteje samo korake – iz aplikacije Apple Zdravje ali Health Connect (z vašim dovoljenjem, samo za branje) ali s senzorja gibanja v telefonu. GPS se ne uporablja." },
            { title: "Zasebne posodobitve v živo", text: "Posodobitve v realnem času prejmejo samo otroci, ki skrbijo za tega ljubljenčka, in starši iste družine." },
            { title: "Preverjeni mediji", text: "Prikazane so samo slike in videi, ustvarjeni za PetPrep in preverjeni na našem strežniku, iz naše hrambe v EU." },
            { title: "Obvestila brez imena otroka", text: "Obvestila nikoli ne vsebujejo imena otroka, saj se lahko pokažejo na zaklenjenem zaslonu. Kot naslov je lahko prikazano le ime ljubljenčka, če ste mu ga dali." },
          ],
        },
        {
          type: "list",
          heading: "Nadzor ostane pri starših",
          items: [
            "Tihe ure za šolo in spanje, brez obvestil.",
            "Gumb za premor, ki otrokov zaslon takoj zaklene.",
            "Odjava otroka z vseh naprav hkrati.",
            "Takojšen izvoz ali izbris vseh podatkov kar v aplikaciji.",
          ],
        },
        { type: "callout", title: "Sporočite pomislek", text: "Če vas karkoli pri PetPrep skrbi, nam pišite – odgovorimo prednostno.", tone: "dark" },
        { type: "contact" },
      ],
    },
    accessibility: {
      navLabel: "Dostopnost",
      meta: {
        title: "Dostopnost – PetPrep za vsakega otroka",
        description:
          "Kako se PetPrep prilagodi otrokom, ki jim potegi s prstom delajo težave, uporabljajo VoiceOver ali TalkBack ali želijo manj gibanja – z enakimi pravili in točkami za vse.",
      },
      eyebrow: "Zaupanje",
      title: "Za svojega ljubljenčka lahko skrbi vsak otrok.",
      lead: "Nekaterim otrokom potegi s prstom delajo težave, drugi uporabljajo bralnik zaslona ali jim je ljubše, če je na zaslonu manj gibanja. PetPrep se jim prilagodi – z enakimi pravili, enakimi točkami in enakim certifikatom kot za vse ostale.",
      blocks: [
        {
          type: "cards",
          heading: "V aplikaciji",
          columns: 3,
          items: [
            { title: "Preprostejše kretnje", text: "Namesto potega s prstom otrok drži prst ali pritisne gumb – v vseh igrah s potegom: pri česanju, palici s peresom, menjavi peska in igri z žogo. Vklopi jih starš za vsakega otroka posebej." },
            { title: "Bralniki zaslona", text: "Ko je vklopljen VoiceOver ali TalkBack, igre same preklopijo na držanje. Glava zaslona prebere vse o ljubljenčku, vsak korak v negovalnih igrah je svoj gumb." },
            { title: "Manj gibanja", text: "Ko je telefon nastavljen na manj gibanja, utripajoči gumbi in zibajoči se Curio mirujejo." },
          ],
        },
        {
          type: "cards",
          heading: "Prihaja z naslednjo posodobitvijo aplikacije",
          items: [
            { title: "Sprehodi z invalidskim vozičkom", text: "V prilagojenem načinu se potiski vozička štejejo natanko kot koraki – en potisk je en korak. Starš lahko vpiše tudi današnje minute sprehoda, tako da otroku ni treba narediti ničesar več. Vklopi ga starš za vsakega otroka posebej; z izklopom se oznaka odstrani iz zgodovine." },
          ],
        },
        { type: "callout", title: "Isti izziv za vse", text: "Prilagoditve spremenijo, kako otrok igra, nikoli pa, kaj šteje. Točke, čas in Certifikat odgovornosti delujejo popolnoma enako. Nikoli ne sprašujemo, zakaj otrok prilagoditev potrebuje.", tone: "mint" },
        { type: "callout", title: "Vašemu otroku kaj ne ustreza?", text: "Povejte nam, kaj ga je oviralo, in si bomo to ogledali.", tone: "dark" },
        { type: "contact" },
      ],
    },
    deleteAccount: {
      navLabel: "Izbris računa",
      meta: {
        title: "Izbris računa in podatkov PetPrep",
        description:
          "Kako izbrišete račun PetPrep v aplikaciji ali po e-pošti, kateri podatki se izbrišejo, kaj ostane in kako dolgo.",
      },
      eyebrow: "Zaupanje",
      title: "Izbris računa PetPrep",
      lead: "Račun in podatke družine lahko izbrišete kadar koli – takoj v aplikaciji ali po e-pošti, če aplikacije nimate več.",
      blocks: [
        {
          type: "steps",
          heading: "Izbris v aplikaciji (takoj)",
          items: [
            { title: "Prijavite se kot starš", text: "Odprite PetPrep, tapnite „Sem starš“ in se prijavite." },
            { title: "Odprite račun", text: "Pojdite v Nadzor → Račun. Če želite kopijo, najprej tapnite „Izvozi moje podatke“." },
            { title: "Izbrišite", text: "Tapnite „Izbriši račun“, potrdite z geslom (ali s prijavo z Google / Apple), vpišite IZBRIŠI in tapnite „Izbriši za vedno“." },
            { title: "Končano", text: "Izbris je takojšen in ga ni mogoče razveljaviti. Vse vaše naprave in naprave otrok se odjavijo." },
          ],
        },
        {
          type: "prose",
          heading: "Aplikacije nimate več? Zahtevajte izbris po e-pošti",
          paragraphs: [
            "Pišite na [privacy@petprep.si](mailto:privacy@petprep.si) z e-naslova svojega starševskega računa PetPrep, z zadevo „Izbris računa“. Preverimo, da zahteva prihaja od lastnika računa, račun izbrišemo najpozneje v enem mesecu (običajno v nekaj dneh) in izbris potrdimo po e-pošti.",
            "Če želite izbrisati samo profil enega otroka, se prijavite kot starš in v Nadzor → Otroci odprite otroka → Izbriši profil.",
          ],
        },
        {
          type: "table",
          heading: "Kaj se izbriše in kaj ostane",
          head: ["Podatki", "Kaj se zgodi"],
          rows: [
            ["Vaš starševski račun (ime, e-pošta, geslo, povezava prijave z Googlom / Apple)", "Takoj izbrisan"],
            ["Če ste edini starš v družini: profili otrok (vzdevek, letnica rojstva), ljubljenčki, AI slike in videi, pogodbe in podpisi, dnevnik oskrbe, Care Score, certifikati, koraki, tihe ure, kode za prijavo", "Takoj izbrisano"],
            ["Če v družini ostane drug starš", "Izbriše se samo vaš račun; družina ostane drugemu staršu"],
            ["Naprave in žetoni za obvestila", "Takoj odjavljeno in izbrisano"],
            ["Evidenca nakupov (izdelek, datum, številka transakcije trgovine, anonimna oznaka nakupa – brez imena in e-pošte)", "Hranimo, dokler to zahtevajo računovodski in davčni predpisi, brez povezave z vašo družino"],
            ["Evidenca stroškov AI", "Hranimo za računovodstvo, brez povezave z vami, otroki ali ljubljenčki"],
            ["Šifrirane varnostne kopije", "Samodejno odstranjene v 35 dneh"],
          ],
          note: "Plačila obdelata App Store in Google Play, ki svoje evidence hranita po svojih pravilih. Za kupljen, a nedokončan izziv ob izbrisu računa ni vračila.",
        },
        { type: "callout", title: "Vprašanja?", text: "Pišite na privacy@petprep.si. Podrobnosti so v politiki zasebnosti.", tone: "dark" },
      ],
    },
    animals: {
      meta: {
        title: "PetPrep register živali – vrste in pasme z viri",
        description:
          "Psi, mačke in pasme: kaj potrebujejo, za koga so primerne in kako jih simulira PetPrep. Iščite in primerjajte pasme; vsako dejstvo ima vir.",
      },
      navLabel: "Živali",
      eyebrow: "Register živali",
      title: "Spoznajte ljubljenčka, preden pride domov.",
      lead:
        "Kaj vsaka vrsta in pasma v PetPrep res potrebuje – iz kinoloških zvez, mačjih zvez, veterinarskih dobrodelnih organizacij in raziskav, z vsemi viri. In pravila, po katerih jo PetPrep simulira.",
      blocks: [{ type: "animalsHub" }],
    },
    about: {
      meta: {
        title: "O nas – podjetje, ustanovitelj in viri naših dejstev",
        description:
          "Kdo stoji za PetPrep: ustanovitelj David Tacer, naše poslanstvo in kako register živali zbira in preverja dejstva.",
      },
      navLabel: "O nas",
      eyebrow: "O nas",
      title: "Kdo stoji za PetPrep.",
      lead: "PetPrep nastaja v Mariboru, v majhnem podjetju za razvoj programske opreme. Na tej strani piše, kdo smo, zakaj razvijamo PetPrep in kako odločamo, kaj aplikacija in register živali povesta o živalih.",
      blocks: [
        {
          type: "letter",
          id: "founder",
          heading: "Zakaj sem naredil PetPrep",
          paragraphs: [
            "Julija 2026 nam je umrla naša psička Toja, mops. Stara je bila 16 let. Večino časa sem jaz skrbel zanjo. Zdaj si otroka želita novega ljubljenčka.",
            "Avto pred nakupom preizkusimo. Psa nikoli.",
            "Ukvarjam se z razvojem programske opreme. Zato jima namesto „ja“ ali „ne“ nisem odgovoril, ampak sem jima naredil test: 12 tednov skrbi za ljubljenčka, preden pride pravi.",
            "Doma se je hitro prijelo. Prijatelj mojih otrok je na obisku rekel: „Lahko gremo sprehodit tvojega ljubljenčka.“ Zdaj je to naš hashtag [#walkyourpet](page:walkyourpet). Neko jutro ob osmih se je eden od otrok obuval. Vprašal sem, kam gre. „Na sprehod. S psom.“ Psa nimamo. Pes živi na telefonu. Koraki so pravi.",
            "Ko vam bo otrok naslednjič rekel „Obljubim“, mu odgovorite: „Pokaži mi. Dvanajst tednov.“",
          ],
          signature: "David Tacer",
          role: "Ustanovitelj PetPrep",
          photo: { src: "/team/david-tacer.webp", alt: "David Tacer, ustanovitelj PetPrep" },
        },
        {
          type: "memorial",
          id: "toja",
          heading: "V spomin na Tojo",
          paragraphs: [
            "Draga Toja,",
            "prišla si kot kepica, ki je zaspala na blazini. Ostala si 16 let. Hvala za vsak sprehod in vsako jutro.",
            "Pes ni za eno poletje, je za vse življenje. To si nas naučila ti. Zaradi tebe vemo, kaj pomeni obljubiti psu, da boš skrbel zanj.",
            "Pogrešamo te ❤️",
          ],
          photos: [
            { src: "/team/toja-puppy.webp", alt: "Toja kot mladiček spi na blazini", caption: "Mladiček" },
            { src: "/team/toja-leaves.webp", alt: "Toja stoji v jesenskem listju z odprtim gobčkom", caption: "V jesenskem listju" },
            { src: "/team/toja-david.webp", alt: "David in Toja sedita skupaj na soncu", caption: "Skupaj", wide: true },
            { src: "/team/toja-old.webp", alt: "Toja, siv mops, v svoji postelji", caption: "Pri 16 letih" },
          ],
        },
        {
          type: "prose",
          id: "company",
          heading: "Podjetje",
          paragraphs: [
            "PetPrep nudi PetPrep d.o.o., družba za razvoj in izdajanje programske opreme s sedežem v Mariboru. Ista družba upravlja to spletno stran in aplikacijo PetPrep ter je upravljavec osebnih podatkov (glejte [politiko zasebnosti](page:privacy)).",
          ],
        },
        { type: "company" },
        {
          type: "prose",
          id: "mission",
          heading: "Naše poslanstvo",
          paragraphs: [
            "Vsaka družina sliši „Obljubim, da bom skrbel zanj.“ PetPrep obljubo spremeni v dokaz: 12 tednov otrok – ali odrasel, ki si želi točno določeno pasmo – skrbi za realističnega AI ljubljenčka z vsakodnevnimi potrebami pravega ljubljenčka, starš pa vsak dan vidi, ali skrb zdrži.",
            "Tudi neuspeh v simulaciji je dober rezultat: družina to izve, preden bi trpel pravi ljubljenček, in preden se zaveže za leta skrbi in stroškov. Ko pa pravi ljubljenček pride domov, želimo, da je PetPrep v pomoč vse njegovo življenje.",
          ],
        },
        {
          type: "list",
          id: "metodologija",
          heading: "Kako nastaja register živali",
          intro: "[Register živali](page:animals) in aplikacija uporabljata iste podatke. O tem, kaj sme register povedati, odločajo ta pravila:",
          items: [
            "Vsako dejstvo navaja svoj vir in povezavo nanj. Vire razvrščamo po zanesljivosti: A – standardi pasem, recenzirani znanstveni članki in smernice veterinarskih združenj; B – svetovalne strani veterinarskih bolnišnic, univerz in nacionalnih organizacij za zaščito živali; C – sekundarni povzetki (enciklopedije, časopisni članki), ki jih uporabimo samo skupaj z virom A ali B.",
            "Kot dejstvo objavimo samo podatek z virom. Vrednosti, ki je noben vir ne podpira, ne objavimo. Kjer se viri razlikujejo, navedemo vsakega z njegovo vrednostjo.",
            "Pravila igre niso veterinarski nasvet. Kjer igra potrebuje število, ki ga viri ne podajo natančno (na primer dnevni cilj korakov), ga PetPrep določi na podlagi virov in ga prikaže samo v razdelku „Kako to simulira PetPrep“, označenem kot pravilo igre.",
            "Podatki o zdravju so samo informativni. Povzemajo, kaj o pasmi pravijo viri, in jih ni pregledal veterinar. Za pravega ljubljenčka se posvetujte z veterinarjem.",
            "Standarde pasem povzemamo s svojimi besedami in jih ne prepisujemo, nobene pasme pa ne označimo kot „hipoalergene“.",
            "Register nastane iz raziskovalnih podatkov PetPrep, ki jih uporablja tudi aplikacija. Ko se vir ali vrednost spremeni, register znova izvozimo, na strani vsake pasme pa je datum zadnje posodobitve. Če opazite napako, nam pišite na hello@petprep.si.",
          ],
        },
        { type: "callout", title: "Vprašanja o PetPrep?", text: "Na strani s kontakti izberite pravi naslov – za družine, zasebnost, partnerje ali vlagatelje.", tone: "mint" },
        { type: "contact" },
      ],
    },
    curio: {
      meta: {
        title: "Spoznajte Curia – maskoto PetPrepa",
        description:
          "Curio je maskota PetPrepa: radovedna kockica iz našega logotipa in zvezda naših kratkih videov. Kdo je, v čem se razlikuje od realističnega ljubljenčka v aplikaciji, slike in medijski paket.",
      },
      navLabel: "Spoznajte Curia",
      eyebrow: "Naša maskota",
      title: "Spoznajte Curia.",
      lead: "Curio je radovedna kockica iz logotipa PetPrep, ki je oživela. V naših kratkih videih igra ljubljenčka, ki pri vratih čaka, da bo nekdo izpolnil obljubo. Je naša maskota – ne ljubljenček, za katerega skrbite v aplikaciji.",
      hero: { src: "/curio/curio-waving.webp", alt: "Curio, maskota PetPrepa: mehka grafitna kocka z velikima belima očesoma, malinastim nosom in metino ovratnico, ki maha.", width: 720, height: 948 },
      blocks: [
        {
          type: "prose",
          id: "kdo",
          heading: "Kdo je Curio?",
          paragraphs: [
            "Curio se je rodil kot znak v našem logotipu: zaobljen grafitni kvadrat z velikima očesoma, ki gledata gor in desno, ter z majhnim malinastim nosom. Po slovensko mu rečemo Radovednež. Oktobra 2026 je dobil kratke roke, čokate nožice in metino ovratnico z okroglo ploščico – in postal lik.",
            "Curio nima ust. Vse, kar čuti, pokaže z očmi: široko odprte, ko nekdo zašepeta „sprehod?“; dve zaspani črti, ko še nihče ni prišel domov; veseli loki, ko je skleda polna.",
            "Curio ni ne fant ne punca, ne pes ne mačka. Predstavlja vsakega ljubljenčka, ki vsak dan čaka, da bo nekdo izpolnil obljubo.",
          ],
        },
        {
          type: "cards",
          id: "dejstva",
          heading: "Curio na kratko",
          columns: 3,
          items: [
            { title: "Ime", text: "Po angleško Curio, po slovensko Radovednež." },
            { title: "Iz česa je", text: "Mehak grafit, metina ovratnica in malinasta ploščica – barve PetPrepa." },
            { title: "Govori", text: "Nikoli. Samo z očmi." },
            { title: "Ima rad", text: "Sprehode, polno skledo in otroke, ki se vrnejo tudi 15. dan." },
            { title: "Kje živi", text: "V naših kratkih videih na [TikToku](https://www.tiktok.com/@petprep.si) in [Instagramu](https://www.instagram.com/petprep.si/), @petprep.si." },
            { title: "Njegova naloga", text: "Družine z nasmehom spomniti, da ljubljenček potrebuje skrb prav vsak dan." },
          ],
        },
        {
          type: "pair",
          id: "ni-ljubljencek",
          heading: "Curio ni ljubljenček v aplikaciji",
          intro: "V videih Curio igra ljubljenčka, ki potrebuje skrb, ker jo potrebuje vsak ljubljenček. V PetPrepu otroci – in odrasli, ki preizkušajo pasmo – skrbijo za ljubljenčka, ki je pravemu veliko bolj podoben.",
          items: [
            {
              src: "/curio/curio-profile-light.webp",
              alt: "Curio, risana maskota, maha na svetlem ozadju.",
              label: "Maskota",
              title: "Curio – naša maskota",
              text: "Risani lik za naše videe, nalepke in to stran. Pokaže, za kaj gre v PetPrepu. Posvojiti ga ne morete.",
            },
            {
              src: "/animals/dogs/labrador-retriever.webp",
              alt: "Realističen portret labradorca, ustvarjen z umetno inteligenco, kakršni so ljubljenčki v aplikaciji PetPrep.",
              label: "V aplikaciji · slika AI",
              tone: "mint",
              title: "Vaš ljubljenček v PetPrepu",
              text: "Realistična simulacija prave pasme, ustvarjena z umetno inteligenco – na primer [labradorca](+breed:labrador_retriever) – z vsakodnevnimi potrebami pravega ljubljenčka: obroki, voda, sprehodi, ki se štejejo v pravih korakih, čiščenje in šolanje. Poglejte, [kako deluje](+page:howItWorks).",
            },
          ],
        },
        {
          type: "gallery",
          id: "galerija",
          heading: "Curio v slikah",
          intro: "Curio je stiliziran 3D lik, ustvarjen z orodji umetne inteligence po naši lastni zasnovi. Novi prizori najprej izidejo v naših videih.",
          items: [
            { src: "/curio/curio-profile-mint.webp", alt: "Curio maha na metinem ozadju.", caption: "Živijo! Klasično mahanje.", bg: "mint" },
            { src: "/curio/curio-shelf.webp", alt: "Curio stoji na beli polici in maha.", caption: "Na polici, ko na nekoga čaka." },
            { src: "/curio/curio-character-sheet.webp", alt: "Curio od spredaj, s strani in od zadaj ter štirje izrazi oči.", caption: "Z vseh strani – in kako z očmi pokaže čustva." },
            { src: "/curio/curio-waving.webp", alt: "Curio na prosojnem ozadju.", caption: "Izrezan – pripravljen za vašo objavo (v medijskem paketu).", bg: "graphite" },
          ],
        },
        {
          type: "downloads",
          id: "medijski-paket",
          heading: "Medijski paket",
          intro: "Za ustvarjalce, novinarje in partnerje, ki pišejo o PetPrepu. Vprašanja ali ideje za sodelovanje: hello@petprep.si.",
          all: { href: "/curio/petprep-curio-media-kit.zip", label: "Prenesite vse", meta: "ZIP, 1,1 MB" },
          items: [
            { href: "/curio/kit/curio-transparent.png", label: "Curio, prosojno ozadje", meta: "PNG, 848 × 1117" },
            { href: "/curio/kit/curio-square-light.png", label: "Curio, kvadrat, svetlo", meta: "PNG, 1080 × 1080" },
            { href: "/curio/kit/curio-square-mint.png", label: "Curio, kvadrat, meta", meta: "PNG, 1080 × 1080" },
            { href: "/curio/kit/curio-character-sheet.jpg", label: "Pregled lika", meta: "JPG, 823 × 1080" },
            { href: "/curio/kit/petprep-logo-horizontal.svg", label: "Logotip PetPrep", meta: "SVG" },
            { href: "/curio/kit/petprep-mark.svg", label: "Znak PetPrep", meta: "SVG" },
          ],
          rulesHeading: "Kako uporabljati Curia",
          rules: [
            "Curia uporabite v objavah, člankih in videih o PetPrepu. Za oglase, izdelke ali promocijske predmete nas najprej vprašajte.",
            "Curia pokažite takšnega, kot je: grafitna kocka, beli očesi, malinast nos, metina ovratnica. Ne dodajajte ust, ušes, dlake ali obrvi in mu ne spreminjajte barv ali razmerij.",
            "Curio je maskota PetPrepa. Ne predstavljajte ga kot ljubljenčka v aplikaciji ali kot pravega psa ali mačko.",
            "Curia ne uporabljajte tako, da bi se zdelo, da PetPrep podpira drug izdelek, namen ali osebo.",
          ],
        },
        {
          type: "faq",
          id: "vprasanja",
          heading: "Vprašanja o Curiu",
          items: [
            { q: "Je Curio pes ali mačka?", a: "Ne eno ne drugo. Curio je kockica iz našega logotipa. V videih igra ljubljenčka, a ni nobena živalska vrsta." },
            { q: "Ali lahko otrok v aplikaciji skrbi za Curia?", a: "Ne. V aplikaciji vaša družina skrbi za realističnega ljubljenčka prave pasme z enakimi vsakodnevnimi potrebami kot pravi ljubljenček. Curio se pojavlja samo v naših videih in na spletni strani." },
            { q: "Zakaj Curio nima ust?", a: "Ker jih nima niti naš logotip. Curio vse pove z očmi – in nikoli na glas ne prosi za priboljške." },
            { q: "Kje lahko vidim nove videe s Curiem?", a: "Na TikToku in Instagramu, @petprep.si." },
          ],
        },
      ],
    },
    care: {
      meta: {
        title: "Skrb za ljubljenčka – kaj lahko jedo psi in mačke, z viri | PetPrep",
        description:
          "Katera hrana je za pse in mačke strupena, tvegana ali v redu – razlog, znaki in kaj storiti, z vsemi viri. Pripravil PetPrep za družine, ki se pripravljajo na ljubljenčka.",
      },
      navLabel: "Skrb",
      eyebrow: "Znanje o skrbi",
      title: "Kaj je varno za vašega ljubljenčka?",
      lead:
        "Jasni odgovori z viri za družine: katera hrana je strupena, katera tvegana in katera v redu kot priboljšek – za pse in mačke, druge vrste sledijo. Vsak odgovor ima povezave do virov.",
      blocks: [{ type: "careHub" }],
    },
    coloring: {
      meta: {
        title: "Brezplačne pobarvanke za tiskanje: psi in mačke | PetPrep",
        description:
          "Brezplačne pobarvanke za tiskanje: zlati prinašalec, labradorec, border collie, mladiček mešanček, mucek in Curio. PDF A4 in US Letter, vsaka z resnično zanimivostjo o skrbi za ljubljenčka in virom.",
      },
      navLabel: "Pobarvanke",
      eyebrow: "Pobarvanke",
      title: "Brezplačne pobarvanke za tiskanje.",
      lead:
        "Psi, mačke in Curio za barvanje ali prerisovanje – natisnite eno stran ali celo knjižico. Na vsaki strani je resnična zanimivost o skrbi za ljubljenčka, povzeta po virih veterinarjev ali kinoloških zvez – preberite jo skupaj.",
      blocks: [{ type: "coloringHub" }],
    },
    kids: {
      meta: {
        title: "Za otroke, ki si želijo hišnega ljubljenčka – pobarvanke, Curio in #walkyourpet | PetPrep",
        description:
          "Vse, kar ima PetPrep za otroke: brezplačne pobarvanke za tiskanje z resničnimi zanimivostmi o skrbi, maskota Curio in #walkyourpet – za otroke in starše, ki se skupaj pripravljajo na hišnega ljubljenčka.",
      },
      navLabel: "Za otroke",
      eyebrow: "Za otroke",
      title: "Za otroke, ki si želijo hišnega ljubljenčka.",
      lead: "Pobarvanke za tiskanje, Curio in #walkyourpet – za otroke in starše, ki se skupaj pripravljajo na hišnega ljubljenčka.",
      hero: { src: "/curio/curio-waving.webp", alt: "Curio, maskota PetPrepa: mehka grafitna kocka z velikima belima očesoma, malinastim nosom in metino ovratnico, ki maha.", width: 720, height: 948 },
      blocks: [
        { type: "kidsHub" },
        {
          type: "cards",
          heading: "V aplikaciji PetPrep",
          columns: 3,
          items: [
            { title: "Pasja šola", text: "Nauči ljubljenčka sedi, pridi in prostor. Pohvali ga ob pravem trenutku!" },
            { title: "Igra in crkljanje", text: "Vrzi žogo, poboži ljubljenčka ali muci pomahaj s palico s peresom." },
            { title: "Želje", text: "Bi si tvoj ljubljenček želel novo posteljo ali igračo? V aplikaciji prosi starše." },
            { title: "Album tvojega ljubljenčka", text: "Glej, kako ljubljenček raste na fotografijah. Mladiček ima celo prvi rojstni dan." },
            { title: "Pravi sprehodi", text: "Tvoji sprehodi štejejo prave korake. Ljubljenček jih potrebuje – in zabavni so tudi zate." },
            { title: "Obljuba s podpisom", text: "Preden ljubljenček pride, s prstom podpišeš obljubo." },
          ],
        },
      ],
    },
    walkyourpet: {
      meta: {
        title: "#walkyourpet – gibanje, ki ga je sprožil otrok",
        description:
          "„Lahko bi šli walk your pet.“ To je rekel otrok, zdaj pa je iz tega nastalo gibanje: družine gredo ven, ker ljubljenček potrebuje sprehod. Kako se je začelo, kaj pomeni v PetPrepu in kako se pridružite.",
      },
      navLabel: "#walkyourpet",
      eyebrow: "#walkyourpet",
      title: "Walk your pet.",
      lead: "Te fraze si nismo izmislili mi, ampak otrok. Zdaj je povabilo vsaki družini: pojdite ven, ker ljubljenček potrebuje sprehod – pa naj bo to pravi ljubljenček ali tisti, za katerega skrbite v PetPrepu.",
      hero: { src: "/walkyourpet/story-01.webp", alt: "Kartica z napisom „Overheard at the founder's house.“ Otrok reče „Lahko bi šli walk your pet“, spodaj pa piše „#walkyourpet is a thing now.“", width: 720, height: 1280 },
      blocks: [
        {
          type: "prose",
          id: "kako-se-je-zacelo",
          heading: "Kako se je začelo",
          paragraphs: [
            "Oktobra 2026 je bila pri otrocih našega ustanovitelja na obisku prijateljica. Odločali so se, ali bi šli ven, in rekla je, pol po slovensko in pol po angleško: „Lahko bi šli walk your pet.“",
            "Nihče ji tega ni narekoval. Poznala je PetPrep, kjer sprehod s psom šteje le, če otrok res gre ven, in fraza „walk your pet“ je zanjo preprosto pomenila razlog za odhod ven. Tako nam je ugajala, da smo jo obdržali – v angleščini, v vseh jezikih.",
            "Resničen pogovor. Resnični otroci.",
          ],
        },
        {
          type: "screens",
          id: "v-aplikaciji",
          heading: "Kaj to pomeni v PetPrepu",
          intro: "V PetPrepu dnevni sprehod psa sestavljajo otrokovi pravi koraki, ki jih aplikacija z vašim dovoljenjem prebere iz aplikacije Apple Zdravje ali Health Connect. Sedenje na kavču ne šteje, zato „walk your pet“ vedno pomeni odhod ven. Brez GPS-a in brez lokacije – samo koraki.",
          items: [{ screen: "hud", caption: "" }],
        },
        {
          type: "steps",
          id: "pridruzite-se",
          heading: "Pridružite se gibanju",
          intro: "Za to ne potrebujete aplikacije. Del gibanja je vsaka družina, ki gre ven zaradi ljubljenčka – pravega ali tistega, s katerim vadi v aplikaciji.",
          items: [
            { title: "Pojdite ven", text: "Peljite psa na sprehod. Če se o ljubljenčku še odločate, pojdite na takšen sprehod, kakršnega bi imeli z njim." },
            { title: "Fotografirajte trenutek", text: "Čevlji pri vratih, povodec, pot, tačke na travi. Brez obrazov in brez imen." },
            { title: "Delite ga", text: "Objavite ga s #walkyourpet in na Instagramu ali TikToku označite @petprep.si. Z vašim dovoljenjem bomo najlepše trenutke delili tudi tukaj in na naših profilih." },
          ],
        },
        {
          type: "list",
          id: "varno-deljenje",
          heading: "Varno deljenje",
          intro: "Pri #walkyourpet gre za otroke, zato za vse, kar delimo, veljajo ta pravila:",
          items: [
            "Objavljajo starši, ne otroci. Kaj bo objavljeno na spletu, odloči samo starš.",
            "Nikoli ne objavljamo obrazov, imen, šol ali naslovov otrok, prav tako ne otrok iz drugih družin.",
            "Ponovno objavimo samo z dovoljenjem starša, objavo pa umaknemo, kadar koli nas za to prosite.",
            "Citati otrok so vedno resnični. Ničesar si ne izmislimo in ne „izboljšujemo“ tega, kar je otrok rekel.",
            "To je povabilo, ne obveznost. Brez štetja zaporednih dni in brez pritiska – samo dober razlog za odhod ven.",
          ],
        },
        {
          type: "callout",
          title: "Prvi trenutek je naš. Naslednji je lahko vaš.",
          text: "Delite sprehod svoje družine s #walkyourpet in označite @petprep.si. Imate vprašanje ali zgodbo, ki bi jo radi delili? Pišite nam na hello@petprep.si.",
          tone: "dark",
        },
        {
          type: "faq",
          id: "vprasanja",
          heading: "Vprašanja",
          items: [
            { q: "Ali za sodelovanje potrebujem PetPrep?", a: "Ne. #walkyourpet lahko uporablja vsak, ki gre ven zaradi ljubljenčka. Fraza se je rodila ob PetPrepu, kjer sprehod psa v simulaciji šteje samo v pravih korakih." },
            { q: "Ali to v PetPrepu velja tudi za mačke?", a: "Ne v obliki sprehoda. Mačke ne hodijo na sprehode, zato v PetPrepu za mačko skrbite z igro, ne s koraki. Sprehodi so namenjeni psom." },
            { q: "Zakaj je fraza v angleščini?", a: "Ker jo je otrok tako izrekel – v angleščini, sredi slovenskega stavka. Otroci povsod radi vmešajo angleške besede, zato jo puščamo enako v vseh jezikih." },
            { q: "Ali boste objavili fotografije mojega otroka?", a: "Objavimo samo tisto, kar delite sami in nam dovolite ponovno objaviti – nikoli pa otrokovega obraza ali imena. Če želite, da kaj umaknemo, nam pišite na hello@petprep.si." },
          ],
        },
      ],
    },
  },
};

export default sl;
