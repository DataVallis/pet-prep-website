import type { RegistryCopy } from "./types";

/** Slovenian plural: 1 / 2 / 3–4 / 5+ (by the last two digits); decimals take the 3–4 form ("13,1 leta"). */
function form(n: number, one: string, two: string, few: string, many: string): string {
  if (!Number.isInteger(n)) return few;
  const h = Math.abs(n) % 100;
  if (h === 1) return one;
  if (h === 2) return two;
  if (h === 3 || h === 4) return few;
  return many;
}
type Fci = { number: number; group: number; origin: string };
/** Breed names are common nouns in Slovenian: lower case inside a sentence ("labradorec", "zlati prinašalec"). */
/** Name inside a sentence: "Labradorec" → "labradorec". Names that start with a proper name keep the capital
 * ("Maine Coon", "Chesapeake Bay retriver", "Jack Russell terier"); "Kavalir King Charles španjel" → "kavalir …". */
const PROPER_START = /^(Maine Coon|Chesapeake|Jack Russell)\b/;
const mid = (name: string) => (PROPER_START.test(name) ? name : name.charAt(0).toLocaleLowerCase("sl") + name.slice(1));
const fciGroups: Record<number, string> = { 1: "ovčarski in pastirski psi", 2: "pinči in šnavcerji, molosi ter švicarski planšarski in pastirski psi", 3: "terierji", 4: "jazbečarji", 5: "špici in pasme pramaternega tipa", 6: "goniči, krvosledniki in sorodne pasme", 7: "ptičarji", 8: "prinašalci, šarivci in vodni psi", 9: "psi za družbo in pritlikavi psi", 10: "hrti" };
const origins: Record<string, string> = { GB: "Velika Britanija", FR: "Francija", DE: "Nemčija", US: "ZDA", CU: "Kuba", CH: "Švica", IT: "Italija", "CN-XZ": "Tibet (Kitajska)", CN: "Kitajska", MX: "Mehika", BE: "Belgija", HU: "Madžarska", JP: "Japonska", ZA: "Južna Afrika", "BE-FR": "Belgija / Francija", PT: "Portugalska", CA: "Kanada", HR: "Hrvaška", AU: "Avstralija", RU: "Rusija", IE: "Irska", "AF-C": "Srednja Afrika", TR: "Turčija", MG: "Madagaskar", AF: "Afganistan", NO: "Norveška", FI: "Finska", IS: "Islandija", XME: "Bližnji vzhod" };

const sl: RegistryCopy = {
  mistakes: {
    title: (breed) => `Pogoste napake lastnikov: ${breed}`,
    intro: "Majhne navade, ki sčasoma povzročijo večje težave – vsaka točka izhaja iz virov za to pasmo.",
    exercise: "Premalo vsakodnevnega gibanja",
    exerciseText: (amount) => `Potrebno gibanje: ${amount}. Načrtujte ga vsak dan, ne samo ob koncih tedna.`,
    coat: "Zanemarjena nega dlake",
    coatText: (brushing, shedding) => `Krtačenje: ${brushing}.${shedding ? ` ${shedding.charAt(0).toUpperCase()}${shedding.slice(1)}.` : ""}`,
    weight: "Preveč priboljškov in preveliki obroki",
    heat: "Sprehodi v vročini",
    growth: "Pozabiti, da mladič še raste",
    growthText: (growthEnd) => `Odraslo velikost doseže pri: ${growthEnd}. Do takrat gibanje in hrano prilagodite mladi živali, ki še raste, veterinarja pa vprašajte, kaj je primerno za vašega ljubljenčka.`,
    mind: "Premalo miselne zaposlitve",
    health: "Spregledane znane zdravstvene težave pasme",
    practise: "V PetPrepu otrok vadi prav te navade – korake, obroke, nego – preden pride pravi ljubljenček domov.",
  },
  hub: {
    title: "Spoznajte ljubljenčka, preden pride domov.",
    intro:
      "Kaj posamezna vrsta in pasma v PetPrepu zares potrebuje – po podatkih kinoloških in mačjih zvez, veterinarskih dobrodelnih organizacij ter raziskav, z navedbo vseh virov. Dodana so še pravila, po katerih PetPrep to simulira.",
    breedCount: (n) => `${n} ${form(n, "pasma", "pasmi", "pasme", "pasem")} v registru`,
    open: "Oglejte si pasme",
    openA11y: (many) => `Oglejte si pasme: ${many.toLowerCase()}`,
    freePlan: (name, activity) => `${name} (pri odraslem: ${activity}): na voljo v 12-tedenskem izzivu kot vsaka pasma. Nima strani v registru.`,
    otherSpecies: "Druge živali so v načrtu.",
    methodTitle: "Kako nastaja ta register",
    method: [
      "Vsako dejstvo izhaja iz imenovanega vira – kinoloških in mačjih zvez, veterinarskih dobrodelnih organizacij in združenj ali recenziranih raziskav – in vsebuje povezavo nanj. Standarde pasem povzemamo s svojimi besedami.",
      "Vrednosti, ki jih noben vir ne potrjuje, ne prikazujemo kot dejstev. Kjer mora PetPrep za igro izbrati številko, jo najdete samo v razdelku „Kako to simulira PetPrep“ in je označena kot pravilo igre.",
      "Iste podatke uporablja tudi aplikacija: oznake, število obrokov, cilji korakov in igre na teh straneh so enaki tistim, ki veljajo za ljubljenčka v aplikaciji.",
      "Register ni veterinarski nasvet. Podatki o zdravju so zgolj informativni in jih ni pregledal veterinar.",
    ],
  },
  speciesStatus: { available: "V aplikaciji", coming_soon: "Kmalu v aplikaciji", info_only: "Samo informativno" },
  availability: {
    in_app: { label: "V aplikaciji", text: "Na voljo v 12-tedenskem izzivu PetPrep." },
    coming_soon: { label: "Kmalu v aplikaciji", text: "Pasma je izdelana in preizkušena; v aplikaciji bo na voljo s katero od prihodnjih različic." },
    info_only: { label: "Samo informativno", text: "Pasma je v registru zaradi informacij; v aplikaciji je še ni mogoče izbrati." },
  },
  catalogue: {
    eyebrow: "Register živali",
    title: (many) => `${many}: pasme v registru`,
    lead: (many, count) =>
      `${count} ${form(count, "pasma", "pasmi", "pasme", "pasem")} (${many.toLowerCase()}): potrebe z navedenimi viri, za koga so primerne in kako jih simulira PetPrep. Iščite, filtrirajte in primerjajte do tri.`,
    metaTitle: (many) => `${many} – register pasem z viri | PetPrep`,
    metaDescription: (many) =>
      `${many}: iščite in primerjajte pasme glede na potrebe, velikost in primernost. Vsako dejstvo ima povezavo do vira, dodana pa so tudi pravila, po katerih PetPrep simulira posamezno pasmo.`,
    searchLabel: "Iskanje pasem",
    searchPlaceholder: "Ime, npr. labradorec",
    filtersTitle: "Filtri",
    any: "Vse",
    availabilityLabel: "V PetPrepu",
    sortLabel: "Razvrsti po",
    sort: { recommended: "Najprej v aplikaciji", az: "A–Ž", size: "Velikost (od majhnih do velikih)" },
    clear: "Počistite vse",
    results: (total) => `{n} od ${total} ${form(total, "pasme", "pasem", "pasem", "pasem")}`,
    none: "Nobena pasma ne ustreza. Poskusite z manj filtri.",
    loading: "Nalaganje iskanja …",
    page: "Stran {n} od {total}",
    prev: "Prejšnja",
    next: "Naslednja",
    compareAdd: "Primerjajte: {name}",
    compareBar: "Za primerjavo izbrano: {n} od {max}",
    compareGo: "Primerjajte",
    compareMax: "Primerjate lahko največ {max} pasme.",
    azTitle: "Vse pasme od A do Ž",
    azIntro: "Vse pasme v registru po abecedi.",
    freePlanTitle: "Brez rodovnika",
    guideTitle: "Kako izbrati pasmo",
    guide: () => [
      "Začnite pri tem, kar lahko vaše gospodinjstvo vsak dan ponudi: čas za gibanje in nego ter prostor. Na strani vsake pasme so te potrebe povzete na kratko, pri vsaki vrednosti je naveden vir, kjer se viri razlikujejo, pa so prikazane vse vrednosti.",
      "Kjer ima pasma velikostni razred (pri psih: zelo majhen, majhen, srednje velik, srednje velik do velik, velik ali zelo velik), je to razred, ki ga navaja imenovani vir (običajno kinološka zveza), teže pa so razponi iz virov, ne naše ocene.",
      "Oznake, kot je „Primerno za: aktivno družino“, so enake kot v aplikaciji in vsako podpirajo viri. Številke v razdelku „Kako to simulira PetPrep“ so pravila igre PetPrep, ne navodila za nego. [Kako nastaja register](page:about#metodologija)",
    ],
  },
  compare: {
    title: (many) => `Primerjava: ${many.toLowerCase()}`,
    metaTitle: (many) => `Primerjava pasem (${many.toLowerCase()}) | PetPrep register`,
    intro: "Ključne potrebe ena ob drugi, iz istih virov kot na straneh pasem.",
    pick: "V katalogu izberite dve ali tri pasme in jih primerjajte.",
    back: "Nazaj na katalog",
    remove: "Odstranite: {name}",
    note: "Vrednosti so take, kot jih navaja posamezni vir. Kjer se viri razlikujejo, so na strani pasme prikazani vsi.",
    availabilityRow: "V PetPrepu",
    activityRow: "Dnevni cilj odraslega ljubljenčka v PetPrepu (pravilo igre)",
  },
  facets: {
    size: { label: "Velikost", values: { toy: "Zelo majhen", small: "Majhen", small_medium: "Majhen do srednje velik", medium: "Srednje velik", medium_large: "Srednje velik do velik", large: "Velik", giant: "Zelo velik" } },
    exercise: { label: "Gibanje na dan", values: { under_1h: "Do 1 ure", h1_2: "1–2 uri", over_2h: "Več kot 2 uri" }, line: (v) => `${v.toLowerCase()} gibanja na dan` },
    grooming: { label: "Krtačenje", values: { weekly: "Enkrat na teden", several_weekly: "Večkrat na teden", daily: "Vsak dan", other: "Drugo" }, line: (v) => `krtačenje ${v.toLowerCase()}` },
  },
  groups: {
    exercise: "Gibanje",
    play: "Igra",
    litter: "Mačje stranišče",
    scratching: "Praskanje",
    grooming: "Dlaka in nega",
    feeding: "Obroki",
    water: "Voda",
    lifespan: "Življenjska doba",
    stages: "Življenjska obdobja",
    size: "Velikost in teža",
    training: "Šolanje",
  },
  fields: {
    size: "Velikost",
    height: "Višina v vihru",
    weight: "Teža odrasle živali",
    growth_end: "Odraslo velikost doseže pri",
    lifespan: "Življenjska doba",
    exercise: "Gibanje na dan",
    coat: "Dlaka",
    grooming_frequency: "Krtačenje",
    grooming_level: "Potrebe po negi",
    shedding: "Izpadanje dlake",
    litter_scoop: "Čiščenje peska",
    litter_full_change: "Menjava vsega peska",
    litter_pee: "Uriniranje (odrasla mačka)",
    litter_poo: "Iztrebljanje (odrasla mačka)",
    water_need: "Potreba po vodi",
    sleep: "Spanje (odrasla mačka)",
  },
  contexts: {
    puppy_8_12_weeks: "8–12 tednov",
    puppy_3_6_months: "3–6 mesecev",
    puppy_6_12_months: "6–12 mesecev",
    kitten_6_12_weeks: "6–12 tednov",
    kitten_3_6_months: "3–6 mesecev",
    kitten_6_12_months: "6–12 mesecev",
    puppy: "Mladiček",
    kitten: "Mucek",
    young_adult: "Mlada odrasla žival",
    mature_adult: "Zrela žival",
    adult: "Odrasla žival",
    senior: "Starejša žival",
  },
  categories: {
    size: { toy: "zelo majhen", small: "majhen", small_medium: "majhen do srednje velik", medium: "srednje velik", medium_large: "srednje velik do velik", large: "velik", giant: "zelo velik" },
    coat: { moderately_long: "zmerno dolga", smooth: "gladka (kratka)", short: "kratka", medium: "srednje dolga", short_long: "kratka ali dolga (dve različici dlake)", long: "dolga" },
    grooming_frequency: { at_least_once_a_week: "vsaj enkrat na teden", at_least_once_or_twice_a_week: "vsaj enkrat do dvakrat na teden", once_a_week: "enkrat na teden", more_than_once_a_week: "večkrat na teden", daily: "vsak dan", every_day: "vsak dan" },
    grooming_level: { moderate: "zmerne", high: "velike", low: "majhne" },
    shedding: { yes: "dlaka izpada", no: "dlaka ne izpada (to ne pomeni, da je pasma hipoalergena)", high: "dlaka močno izpada", moderate: "dlaka zmerno izpada", low: "dlaka malo izpada", minimal: "dlaka zelo malo izpada" },
  },
  statements: {
    professional_grooming: (v, f) => {
      const x = v as { kind: string; every: null | { unit: "weeks" | "months"; min: number; max: number } };
      const kinds: Record<string, string> = {"clip": "Striženje pri pasjem frizerju", "hand_strip": "Trimanje (ročno puljenje odmrle dlake) pri pasjem frizerju", "clip_or_strip": "Striženje ali trimanje pri pasjem frizerju", "deshed": "Izčesavanje podlanke ob menjavi dlake (frizer pomaga, ni pa nujen)", "groom": "Redna nega pri pasjem frizerju"};
      const every = (t: string, n: number, wk: boolean): string => (n === 1 ? (wk ? "približno enkrat na teden" : "približno enkrat na mesec") : `približno na ${t} ${wk ? (n === 2 ? "tedna" : n <= 4 ? "tedne" : "tednov") : n === 2 ? "meseca" : n <= 4 ? "mesece" : "mesecev"}`);
      const r = x.every;
      const t = r ? (r.min === r.max ? f.num(r.min) : `${f.num(r.min)}–${f.num(r.max)}`) : "";
      return `${kinds[x.kind] ?? kinds.groom}${r ? `, ${every(t, r.max, r.unit === "weeks")}` : ""}.`;
    },
    food_motivated: () => "Hrana ga zelo motivira – to je v pomoč pri šolanju, a pazite na količino.",
    coren_rank: (v) => `${String(v)}. mesto na lestvici delovne in poslušnostne inteligence Stanleyja Corena.`,
    fci_standard: (v) => {
      const x = v as Fci;
      return `Standard FCI št. ${x.number}, skupina ${x.group} (${fciGroups[x.group] ?? "—"}); izvor: ${origins[x.origin] ?? x.origin}.`;
    },
    play_sessions: (v, f) => {
      const x = v as { sessions: [number, number]; minutes: [number, number] };
      return `Igra: ${f.num(x.sessions[0])}- do ${f.num(x.sessions[1])}-krat na dan po ${f.num(x.minutes[0])}–${f.num(x.minutes[1])} minut.`;
    },
    kittens_play_more: () => "Mucki se morajo igrati pogosteje.",
    scratching_natural: () => "Praskanje je naravno in nujno: priskrbite praskalnik in mačke zaradi praskanja nikoli ne kaznujte.",
    water_fresh: () => "Sveža voda ves čas; skledo vsak dan operite in napolnite.",
    grooming_sources_differ: () => "Viri se o česanju razlikujejo: od vsakodnevnega do tedenskega.",
  },
  qualifiers: {
    exact: (t) => t,
    median: (t) => `mediana ${t}`,
    more_than: (t) => `več kot ${t}`,
    less_than: (t) => `manj kot ${t}`,
    at_least: (t) => `vsaj ${t}`,
    up_to: (t) => `največ ${t}`,
    ideal: (t) => `idealno (standard pasme): ${t}`,
    mean: (t) => `izmerjeno povprečje: ${t}`,
    about: (t) => `približno ${t}`,
    until: (t) => `do ${t}`,
    until_about: (t) => `do približno ${t}`,
    span: (t) => t,
    from: (t) => `od ${t}`,
    last: (t) => `zadnjih ${t}`,
    every: (t) => `vsakih ${t}`,
    expectancy: (t) => `pričakovana življenjska doba ob rojstvu ${t}`,
    smaller_meals: (t) => `${t}, manjši obroki`,
  },
  units: {
    cm: (t) => `${t}\u00a0cm`,
    kg: (t) => `${t}\u00a0kg`,
    years: (t, n) => `${t} ${form(n, "leto", "leti", "leta", "let")}`,
    months: (t, n) => `${t} ${form(n, "mesec", "meseca", "mesece", "mesecev")}`,
    days: (t, n) => `${t} ${form(n, "dan", "dneva", "dni", "dni")}`,
    min_per_day: (t, n, f) =>
      n % 60 === 0 ? `${f.num(n / 60)} ${form(n / 60, "uro", "uri", "ure", "ur")} na dan` : `${t} ${form(n, "minuto", "minuti", "minute", "minut")} na dan`,
    meals_per_day: (t, n) => `${t} ${form(n, "obrok", "obroka", "obroki", "obrokov")} na dan`,
    times_per_day: (t) => `${t}-krat na dan`,
    hours_per_day: (t, n) => `${t} ${form(n, "uro", "uri", "ure", "ur")} na dan`,
    ml_per_kg_day: (t) => `${t}\u00a0ml na kg telesne teže na dan`,
    share_of_lifespan: (_t, n, f) => `${f.num(n * 100, 0)}\u00a0% pričakovane življenjske dobe`,
  },
  males: "samci",
  females: "samice",
  or: " ali ",
  notes: { size_class_guidance: "priporočilo za ustrezen velikostni razred" },
  stageLabels: {
    dog: { puppy: "Mladiček", young: "Mlad pes", adult: "Odrasel pes", senior: "Starejši pes" },
    cat: { puppy: "Mucek", young: "Mlada mačka", adult: "Zrela mačka", senior: "Starejša mačka" },
  },
  activity: {
    steps: (n, raw) => `${n} ${form(raw, "korak", "koraka", "koraki", "korakov")}`,
    steps_range: (from, to) => `${from} → ${to} korakov`,
    steps_growing: (perMonth, first, cap, capMonth) => `${perMonth} korakov na mesec starosti (ob prihodu ${first}), od ${capMonth}. meseca naprej največ ${cap}`,
    play_sessions: (n) => `${n} ${form(n, "igra", "igri", "igre", "iger")}`,
  },
  rules: {
    steps_rule: (p, f) =>
      `Cilj korakov = minute gibanja na dan × ${p.per_minute} korakov: odrasel pes potrebuje ${p.minutes % 60 === 0 ? `${f.num(p.minutes / 60)} ${form(p.minutes / 60, "uro", "uri", "ure", "ur")}` : `${p.minutes} ${form(p.minutes, "minuto", "minuti", "minute", "minut")}`} gibanja, kar je ${f.num(p.steps)} korakov na dan.`,
    learning: (p, f) =>
      p.multiplier < 1
        ? `Ukaze se uči počasneje kot mešanček (${f.num(p.multiplier)} njegove hitrosti).`
        : p.multiplier === 1
          ? "Ukaze se uči enako hitro kot mešanček."
          : `Ukaze se uči ${f.num(p.multiplier)}-krat hitreje kot mešanček.`,
    senior_share: (p, f) => `Za starejšega velja od ${p.months}. meseca (${f.num(p.months / 12, 1)} ${form(p.months / 12, "leto", "leti", "leta", "let")}) – to je zadnja četrtina pričakovane življenjske dobe pasme.`,
    walk_sensor: () => "Pri sprehodih se štejejo pravi koraki iz aplikacije Apple Zdravje ali Health Connect (z dovoljenjem, samo za branje) in iz senzorja gibanja v telefonu – brez GPS.",
    play_instead_of_steps: (p, f) =>
      `Brez sprehodov: odrasla mačka potrebuje ${p.sessions} ${form(p.sessions, "igro", "igri", "igre", "iger")} na dan z igračo na palici, med igrami pa vsaj ${f.num(p.gap_minutes / 60)} ${form(p.gap_minutes / 60, "uro", "uri", "ure", "ur")} premora.`,
    litter_rule: (p) =>
      `Mačje stranišče: odrasla mačka ga uporabi ${p.uses}-krat na dan; po vsaki uporabi ga je treba počistiti v ${p.scoop_hours} urah (zunaj tihih ur), ves pesek pa zamenjati vsakih ${p.change_days} dni.`,
    scratching_after_missed_play: () => "Po dnevu brez dovolj igre mačka enkrat nekaj popraska; otrok jo odnese do praskalnika.",
    grooming_rule: (p) => (p.per_week === 1 ? "Česanje enkrat na teden." : p.per_week === 2 ? "Česanje dvakrat na teden." : `Česanje ${p.per_week}-krat na teden.`),
    no_walk_in_heat: (p) =>
      `Poleti (od junija do avgusta; na južni polobli od decembra do februarja) otrokov zaslon in zaslon sprehoda med ${p.from} in ${p.to} po času družine mirno opozorita: v vročini brez sprehodov. Brez vremenskih podatkov in brez kazni – koraki se še vedno štejejo.`,
    care_task: (p) => {
      const q = p as unknown as { task: string; actor: string; times: number; period_days: number };
      const task: Record<string, string> = {
        fold_cleaning: "čiščenje kožnih gub",
        tooth_brushing: "ščetkanje zob",
        ear_cleaning: "pregled in čiščenje ušes",
        nail_trim: "striženje krempljev",
        bath: "kopanje",
        groomer_visit: "obisk pri pasjem frizerju",
      };
      const what = task[q.task] ?? q.task.replace(/_/g, " ");
      const weeks = q.period_days / 7;
      const when =
        q.period_days === 7 && q.times === 7
          ? "vsak dan"
          : q.times === 1 && q.period_days % 7 === 0
            ? q.period_days === 7
              ? "enkrat na teden"
              : `${weeks === 2 ? "vsaka" : weeks <= 4 ? "vsake" : "vsakih"} ${weeks} ${form(weeks, "teden", "tedna", "tedne", "tednov")}`
            : `${q.times}-krat vsakih ${q.period_days} dni`;
      const who = q.actor === "parent" ? "opomnik za starša" : "naloga za otroka";
      return `Nega: ${what} ${when} – ${who}.`;
    },
  },
  checklist: {
    items: {
      see_mother: "Mladička si oglejte skupaj z njegovo mamo, in sicer tam, kjer se je skotil.",
      min_age_puppy: "Mladiček naj ne zapusti mame pred 8. tednom starosti.",
      pedigree_fci: "Prosite za rodovnik. Po pravilih FCI se rodovnik lahko izda samo, če je poreklo pravilno.",
      parents_health_tests: "Prosite za izvide zdravstvenih testov obeh staršev. Kateri testi so pomembni, je odvisno od pasme.",
      breed_club_rules: "Nacionalne kinološke zveze lahko postavijo vzrejna pravila, ki presegajo pravila FCI – vprašajte pasemski klub, katere teste morajo opraviti starši.",
      written_contract: "Prosite za pisno kupoprodajno pogodbo, ki zapiše poreklo in zdravje mladička.",
      kitten_see_mother: "Mladiča si oglejte skupaj z njegovo mamo, tam, kjer mladiči živijo.",
      kitten_min_age: "Po pravilih FIFe za rodovniške mačke mladič ne sme v nov dom pred 14. tednom starosti.",
      kitten_vaccination: "Mladič je v celoti cepljen (panlevkopenija, kalicivirus, herpesvirus) in ima potrdilo o cepljenju.",
      kitten_pedigree: "Rodovniški mladič ima rodovnik z vsaj tremi generacijami prednikov.",
      kitten_parents_tests: "Vprašajte, ali je imel kateri od staršev zdravstvene težave, ki bi jih mladiček lahko podedoval.",
      min_age_puppy_si: "Po pravilniku o zaščiti hišnih živali (2009) mladička ni dovoljeno odvzeti od psice pred dopolnjenim 8. tednom starosti.",
      microchip_registration: "Pes mora biti do dopolnjenega 8. tedna starosti označen z mikročipom, novi lastnik pa lastništvo prijavi v 7 dneh.",
      vaccination_records: "Po pravilniku o zaščiti hišnih živali (2009) vam mora prodajalec izročiti predpisane veterinarske dokumente.",
      rabies_vaccination: "Cepljenje psov proti steklini je obvezno; po pravilniku iz leta 2006 ga lastnik zagotovi, ko pes dopolni 3 mesece.",
      kzs_member_si: "Slovenska članica FCI je Kinološka zveza Slovenije.",
      parents_dna_profile: "Veterinarska fakulteta v Ljubljani, uradni izvajalec za Kinološko zvezo Slovenije, navaja, da je profil DNK za lastnike vzrejnih psov obvezen – vprašajte, ali ga imata oba starša.",
      kitten_min_age_si: "Po pravilniku o zaščiti hišnih živali (2009) mladiča ni dovoljeno odvzeti od mačke pred dopolnjenim 12. tednom starosti.",
      zfds_member_si: "Slovenska članica FIFe je Zveza felinoloških društev Slovenije (ZFDS).",
    },
    tests: {
      dna_poag_pll: "DNK test za primarni glavkom odprtega zakotja in primarno luksacijo leče (POAG/PLL), dedni bolezni oči, ki lahko povzročita slepoto",
      hip_scheme: "Rentgensko slikanje kolkov za displazijo kolkov (VB: shema BVA/KC)",
      elbow_scheme: "Rentgensko slikanje komolcev za displazijo komolcev (VB: shema BVA/KC)",
      eye_scheme: "Pregled oči pri veterinarskem specialistu za oči (VB: shema BVA/KC/ISDS; pri nekaterih pasmah z gonioskopijo)",
      heart_scheme: "Pregled srca za bolezen mitralne zaklopke",
      boas_grading: "Test dihanja za brahicefalični obstruktivni sindrom dihalnih poti (ocena BOAS)",
      ivdd_screening: "Pregled hrbtenice za bolezen medvretenčnih ploščic (IVDD)",
      hearing_baer: "Test sluha za gluhost (BAER)",
      cm_sm_mri: "Slikanje z magnetno resonanco za Chiarijevi podobno malformacijo in siringomielijo (VB: shema BVA/KC CM/SM)",
      inbreeding_coi: "Genska pestrost – preverite koeficient inbridinga",
      dna_prcd_pra: "Test DNK za progresivno atrofijo mrežnice (prcd-PRA)",
      dna_rcd4_pra: "Test DNK za progresivno atrofijo mrežnice (rcd4)",
      dna_gr_pra2: "Test DNK za progresivno atrofijo mrežnice (GR_PRA2)",
      dna_cnm: "Test DNK za centronuklearno miopatijo (CNM)",
      dna_eic: "Test DNK za kolaps ob naporu (EIC)",
      dna_hnpk: "Test DNK za dedno nosno parakeratozo (HNPK)",
      dna_sd2: "Test DNK za skeletno displazijo 2 (SD2)",
      dna_mcd: "Test DNK za makularno distrofijo roženice (MCD)",
      dna_stgd: "Test DNK za Stargardtovo bolezen (STGD)",
      dna_cc_de: "Test DNK za sindrom kodraste dlake in suhega očesa (CC/DE)",
      dna_ef: "Test DNK za epizodično padanje (EF)",
      dna_cea: "Test DNK za anomalijo očesa ovčarjev (CEA/CH)",
      dna_cl: "Test DNK za ceroidno lipofuscinozo (CL)",
      dna_igs: "Test DNK za Imerslund-Gräsbeckov sindrom (IGS)",
      dna_mdr1: "Test DNK za občutljivost na zdravila (MDR1)",
      dna_tns: "Test DNK za sindrom ujetih nevtrofilcev (TNS)",
      dna_sn: "Test DNK za senzorično nevropatijo (SN)",
      dna_ggd: "Test DNK za goniodisgenezo in tveganje za glavkom (GGD)",
      dna_raines: "Test DNK za Rainov sindrom",
      dna_dm: "Test DNK za degenerativno mielopatijo (DM)",
      dna_de: "Test DNK za degenerativno encefalopatijo (DE)",
      dna_jadd: "Test DNK za juvenilno Addisonovo bolezen (JADD)",
      dermoid_sinus_scheme: "Pregled mladičkov na dermoidni sinus (shema klubov pasme)",
      dna_jme: "Test DNK za juvenilno mioklonično epilepsijo (JME)",
      dna_je: "Test DNK za juvenilno epilepsijo (JE)",
      dna_lsd: "Test DNK za lizosomsko bolezen kopičenja (LSD)",
      dna_ampn: "Test DNK za polinevropatijo aljaškega malamuta (AMPN)",
      dna_fanconi: "Test DNK za Fanconijev sindrom (bolezen ledvic)",
      dna_pra_bj1: "Test DNK za progresivno atrofijo mrežnice pri basenjiju (PRA-BJ1)",
      thyroid_scheme: "Pregled ščitnice staršev",
      dna_pap_pra1: "Test DNK za progresivno atrofijo mrežnice pri papijonih (Pap-PRA1)",
      dna_nad: "Test DNK za nevroaksonsko distrofijo (NAD)",
      dna_eopra: "Test DNK za zgodaj nastopajočo progresivno atrofijo mrežnice (EOPRA)",
      dna_cu: "Test DNK za cistinurijo (CU), dedno bolezen s kamni v ledvicah in mehurju",
      heart_echo_scheme: "Pregled srca z barvnim dopplerskim ultrazvokom (shema pasemskega kluba)",
      cardiac_exam: "Pregled srca staršev (priporočilo pasemskega kluba)",
      dna_rd_osd: "Test DNK za displazijo mrežnice / okulo-skeletno displazijo (RD/OSD)",
      dna_xlpra1: "Test DNK za na X vezano progresivno atrofijo mrežnice (XLPRA1)",
      dna_cmo: "Test za kraniomandibularno osteopatijo (CMO), dedno bolezen kosti čeljusti",
      dna_hsf4: "Test DNK za dedno sivo mreno (HSF4)",
      dna_lafora: "Test DNK za Laforino bolezen",
      dna_nccd: "Test DNK za neonatalno degeneracijo skorje malih možganov (NCCD)",
      dna_fviid: "Test DNK za pomanjkanje faktorja VII (FVIID)",
      dna_mls: "Test DNK za Musladin-Luekejev sindrom (MLS)",
      dna_vwd1: "Test DNK za von Willebrandovo bolezen tipa 1 (vWD1)",
      dna_mac: "Test DNK za dovzetnost za okužbo z bakterijami Mycobacterium avium (MAC)",
      dna_imgd: "Test DNK za dedno miopatijo nemških dog (IMGD), bolezen, pri kateri mišice slabijo",
      dna_poag: "Test DNK za primarni glavkom odprtega zakota (POAG), dedno očesno bolezen, ki lahko vodi v slepoto",
      dna_aon: "Test DNK za nevropatijo z začetkom v odrasli dobi (AON), dedno bolezen živcev",
      dna_fn: "Test DNK za družinsko nefropatijo (FN), dedno bolezen ledvic",
      patella_scheme: "Pregled pogačic za zdrsavanje pogačice (luksacijo patele) pred parjenjem",
      legg_perthes_scheme: "Rentgenski pregled kolkov za Legg-Calvé-Perthesovo bolezen pred parjenjem",
      kidney_scheme: "Ultrazvok ledvic zaradi manjkajoče ali nepravilno razvite ledvice (priporočilo pasemskega kluba)",
      kidney_upc_scheme: "Test urina (razmerje beljakovine : kreatinin) za bolezen ledvic (priporočilo pasemskega kluba)",
      dna_gld: "Test DNK za globoidnocelično levkodistrofijo (GLD), dedno bolezen živčevja",
      liver_shunt_scheme: "Pregled jeter za portosistemski šant ali mikrovaskularno displazijo (priporočilo pasemskega kluba)",
      breed_health_scheme: "Zdravstveni program pasemskega kluba za starša",
      hemivertebrae_scheme: "Rentgen hrbtenice staršev za hemivertebre (nepravilno oblikovana vretenca), po 12. mesecu starosti",
      dna_dings2: "Test DNK za „plesočo bolezen dobermanov“ (DINGS2), bolezen živcev in mišic",
      dna_slem: "Test DNK za spongiformno levkoencefalomielopatijo (SLEM, „sindrom tresočega mladička“), motnjo možganov in hrbtenjače pri mladih mladičkih",
      dna_ams: "Test DNK za akralni mutilacijski sindrom (AMS), motnjo živcev, zaradi katere pes v tačkah ne čuti bolečine",
      dna_dams: "Test DNK za diseritropoetsko anemijo in miopatijo (DAMS), motnjo krvi in mišic",
      dna_fuco: "Test DNK za fukozidozo, dedno bolezen živčevja",
      dna_pfk: "Test DNK za pomanjkanje fosfofruktokinaze (PFK), dedno encimsko motnjo krvi in mišic",
      dna_pra_cord1: "Test DNK za progresivno atrofijo mrežnice (PRA cord1)",
      dna_bbs2_pra: "Test DNK za progresivno atrofijo mrežnice (BBS2-PRA)",
      dna_cnga1_pra: "Test DNK za progresivno atrofijo mrežnice (CNGA1-PRA)",
      dna_pra_rcd2: "Test DNK za progresivno atrofijo mrežnice (PRA-rcd2)",
      dna_gm1: "Test DNK za gangliozidozo GM1 (dedna bolezen živčevja)",
      dna_gm2: "Test DNK za gangliozidozo GM2 (dedna bolezen živčevja)",
      dna_vwd3: "Test DNK za von Willebrandovo bolezen tipa 3 (vWD3), dedno motnjo strjevanja krvi",
      dna_commd1: "Test za bakrovo toksikozo (COMMD1), dedno kopičenje bakra v jetrih",
      dna_hfh: "DNK test za dedno hiperkeratozo blazinic (HFH), dedno zadebelitev tačnih blazinic",
      dna_pra_rcd3: "Test DNK za progresivno atrofijo mrežnice (PRA-rcd3)",
      dna_clad: "Test DNK za pomanjkanje adhezije levkocitov (CLAD), dedno motnjo imunskega sistema",
      dna_ncl8: "Test DNK za nevronsko ceroidno lipofuscinozo (NCL8), dedno bolezen živčevja",
      dna_pra_rcd1: "Test DNK za progresivno atrofijo mrežnice (rcd1)",
      dna_pra4: "Test DNK za progresivno atrofijo mrežnice (PRA4)",
      dna_vwd2: "Test DNK za von Willebrandovo bolezen tipa 2 (vWD2), dedno motnjo strjevanja krvi",
      dna_l2hga: "Test DNK za L-2-hidroksiglutarno acidurijo (L-2-HGA), dedno presnovno bolezen živčevja",
      dna_pll: "Test DNK za primarno luksacijo leče (PLL), dedno bolezen oči, pri kateri leča zdrsne s svojega mesta",
      dna_mps3b: "Test DNK za mukopolisaharidozo tipa IIIB (MPS IIIB), dedno presnovno bolezen živčevja",
      dna_tbox: "Test DNK za gen T-box, ki povzroča naravno kratek rep",
      dna_loa: "Test DNK za pozno nastalo ataksijo (LOA), dedno bolezen, ki prizadene ravnotežje in usklajenost gibov",
      dna_sca: "Test DNK za spinocerebelarno ataksijo (SCA), dedno bolezen živčevja",
      dna_chg: "Test DNK za prirojeno hipotiroidijo z golšo (CHG), dedno bolezen ščitnice, ki je prisotna od rojstva",
      dna_hcm_mc: "Test DNK za hipertrofično kardiomiopatijo (MC HCM)",
      dna_sma: "Test DNK za spinalno mišično atrofijo (SMA)",
      dna_pk_def: "Test DNK za pomanjkanje piruvat-kinaze (PK def)",
      hcm_negative: "Vzrejne mačke morajo biti HCM negativne (bolezen srca: hipertrofična kardiomiopatija)",
      dna_gsd2: "Test DNK za bolezen kopičenja glikogena tipa II (GSD II, Pompejeva bolezen)",
      dna_gsd4: "Test DNK za bolezen kopičenja glikogena tipa IV (GSD IV)",
      dna_pra_b: "Test DNK za progresivno atrofijo mrežnice pri bengalski mački (PRA-b)",
      dna_jlpp: "Test DNK za juvenilno paralizo grla in polinevropatijo (JLPP)",
      dna_lemp2: "Test DNK za levkoencefalomielopatijo (LEMP-2)",
      dna_lemp: "Test DNK za levkoencefalomielopatijo (LEMP)",
      dna_lpn1: "Test DNK za polinevropatijo leonbergerja (LPN1)",
      dna_lpn2: "Test DNK za polinevropatijo leonbergerja (LPN2)",
      dna_lppn3: "Test DNK za paralizo grla in polinevropatijo (LPPN3)",
      dna_huu: "Test DNK za hiperurikozurijo (HUU)",
      dna_dcm: "Test DNK za dilatacijsko kardiomiopatijo (DCM), bolezen srčne mišice",
      dna_pra5: "Test DNK za progresivno atrofijo mrežnice (PRA5)",
    },
  },
  health: {
    shar_pei_fever: "Pri pasmi se lahko pojavi družinska vročica šarpejev: napadi visoke vročine z bolečimi, otečenimi sklepi in otečenim obrazom — takoj k veterinarju.",
    weight_gain: "Hitro se zredi – pazite na velikost obrokov in priboljške.",
    hip_elbow_dysplasia_eye_conditions: "Lahko je nagnjen k displaziji kolkov in komolcev ter k več dednim boleznim oči.",
    cancer_risk: "Viri pri tej pasmi navajajo večje tveganje za raka.",
    flat_face_breathing: "Pasma s ploščatim obrazom (brahicefalna): kratek gobček, ozke nosnice in odvečno mehko tkivo v dihalih lahko otežijo dihanje (brahicefalni obstruktivni sindrom dihalnih poti, BOAS).",
    heat_stroke_risk: "Hitro se pregreje in je bolj dovzeten za toplotni udar kot večina psov, zlasti v toplem vremenu.",
    skin_fold_ear_problems: "Nagnjen je k vnetjem ušes in okužbam kožnih gub; kožne gube morajo biti čiste in suhe.",
    ear_infections_long_ears: "Zaradi dolgih ušes se lahko pojavijo vnetja ušes; v sluhovodu se lahko namnožijo bakterije.",
    collie_eye_pra: "Pri pasmi se pojavljata dedni bolezni oči: anomalija očesa škotskih ovčarjev (collie eye anomaly), nepravilnost v zadnjem delu očesa, in progresivna atrofija mrežnice, ki lahko počasi vodi v slepoto; na voljo so pregledi oči in testi DNK.",
    merle_colour_risk: "Barva merle ni v standardu pasme; pri tej pasmi pomeni večje tveganje za težave s sluhom in vidom.",
    hind_leg_conformation: "The Royal Kennel Club pri tej pasmi opozarja na obliko zadnjih nog in način gibanja; zdrav pes ima raven hrbet in zmerno zakotene zadnje noge.",
    hip_elbow_dysplasia: "Lahko je nagnjen k displaziji kolkov in komolcev; vzrediteljem svetujejo, naj psom pred paritvijo pregledajo kolke in komolce.",
    degenerative_myelopathy: "Pri pasmi se pojavlja degenerativna mielopatija, bolezen hrbtenjače, ki počasi slabi zadnje noge; na voljo je test DNK.",
    exercise_induced_collapse: "Pri pasmi se pojavlja kolaps ob naporu (EIC), dedna živčno-mišična bolezen, zaradi katere se pes po močnem naporu lahko zgrudi.",
    heart_valve_disease: "Bolezen srca zaradi oslabljene mitralne zaklopke je pri tej pasmi velika težava; pogosto jo najprej opazijo kot srčni šum, zato naj imajo psi za vzrejo najprej pregledano srce.",
    chiari_syringomyelia: "Pri pasmi se pojavljata Chiarijeva malformacija in siringomielija, boleča bolezen z votlinicami, polnimi tekočine, v hrbtenjači ob možganih; povezana je z obliko lobanje, ugotovijo jo z MRI.",
    eye_conditions: "Pri pasmi se pojavljajo dedne bolezni oči, na primer siva mrena, izbuljene ali razdražene oči pa so opozorilo pri presoji; na voljo so pregledi oči in testi DNK.",
    epilepsy: "Pri pasmi se pojavlja epilepsija, bolezen možganov, ki lahko povzroči napade.",
    storage_disease: "Pri mladih psih te pasme se lahko pojavi dedna bolezen kopičenja, ki prizadene živčevje; test DNK staršev vzrediteljem omogoča, da se ji izognejo.",
    chondrodysplasia: "Pri pasmi se pojavlja hondrodisplazija, motnja rasti hrustanca in kosti; mladičke je mogoče pregledati z rentgenom.",
    polyneuropathy: "Pri pasmi se pojavlja dedna bolezen živcev (polinevropatija); test DNK staršev vzrediteljem omogoča, da se ji izognejo.",
    fanconi_kidney_disease: "Pri pasmi se lahko pojavi Fanconijev sindrom, dedna bolezen ledvic, pri kateri sladkor uhaja v urin.",
    fanconi_syndrome: "Pri pasmi se pojavlja Fanconijev sindrom, dedna bolezen ledvic, pri kateri sladkor uhaja v urin; test DNK staršev vzrediteljem omogoča, da se mu izognejo.",
    pyruvate_kinase_deficiency: "Pri pasmi se lahko pojavi pomanjkanje piruvat kinaze, dedna okvara rdečih krvnih celic, ki povzroča slabokrvnost.",
    back_disc_disease: "Pri pasmi se pojavlja bolezen medvretenčnih ploščic, ki blažijo stik med vretenci hrbtenice.",
    pra_eye_disease: "Pri pasmi se pojavlja progresivna atrofija mrežnice, dedna bolezen oči, ki lahko počasi vodi v slepoto; na voljo so DNK testi in pregledi oči.",
    hip_dysplasia: "Pri pasmi se pojavlja displazija kolkov, slabo razvit kolčni sklep, ki lahko vodi v artrozo; vzrediteljem svetujejo pregled kolkov staršev.",
    bloat_gdv: "Pri pasmi se lahko pojavi zasuk želodca (napihnjenost, GDV) – to je nujno stanje, ki takoj potrebuje veterinarja.",
    inherited_eye_disease: "Pri pasmi se pojavljajo dedne bolezni oči, na primer anomalija očesa škotskih ovčarjev (CEA), siva mrena in progresivna atrofija mrežnice.",
    drug_sensitivity_mdr1: "Nekateri psi te pasme so dedno občutljivi na nekatera zdravila (MDR1) – če je vaš pes občutljiv, to povejte veterinarju.",
    merle_to_merle_breeding: "Merle je pri tej pasmi barva iz standarda; dveh psov merle pa ne smemo pariti med seboj, ker imajo takšni mladiči večje tveganje za okvare vida in sluha – The Royal Kennel Club jih ne registrira.",
    kneecap_luxation: "Pri pasmi se pojavlja zdrsavanje pogačice (luksacija patele), ko pogačica začasno skoči iz ležišča.",
    copper_liver_disease: "Pri pasmi se pojavlja bakrova toksikoza, dedno kopičenje bakra v jetrih, ki lahko vodi v kronični hepatitis; vzreditelji lahko starše testirajo.",
    retinal_eye_conditions: "Pri pasmi se pojavljajo dedne bolezni oči, na primer displazija mrežnice; na voljo so pregledi oči.",
    pra_and_eyelashes: "Pri pasmi se pojavljajo težave z očmi: progresivna atrofija mrežnice, ki lahko počasi vodi v slepoto, in dodatne trepalnice, ki drgnejo oko (distihiaza); vzrediteljem svetujejo pregled oči staršev.",
    liver_shunt: "Pri pasmi se lahko pojavi portosistemski (jetrni) šant, pri katerem kri obide jetra.",
    skin_allergies: "Kožne alergije so pri pasmi znana skrb; The Royal Kennel Club sodnikom naroča, naj bodo pozorni na znake vnetja kože, lastnikom pa svetujejo, naj se pred izbiro šampona posvetujejo z veterinarjem.",
    westie_lung: "Pri pasmi se lahko pojavi bolezen pljuč, imenovana „westie lung“ (idiopatska pljučna fibroza), ki otežuje dihanje – največkrat pri starejših psih.",
    jaw_bone_disorder: "Pri pasmi se lahko pojavi dedna bolezen čeljustne kosti.",
    dry_eye: "Pri pasmi se lahko pojavi suho oko, ko oči ne tvorijo dovolj solz ter postanejo suhe in boleče.",
    heart_hcm: "Pri pasmi se pojavlja hipertrofična kardiomiopatija (HCM), dedna bolezen srca, pri kateri se srčna mišica zadebeli.",
    dental_weight_nail_care: "Velika britanska raziskava med najpogostejšimi težavami pasme navaja bolezni zob, prekomerno težo in predolge kremplje, zato lastnikom svetujejo redno nego zob, nadzor teže in skrajševanje krempljev.",
    dental_weight_care: "PetMD med težavami, na katere je treba paziti, navaja bolezni zob in prekomerno težo, zato lastnikom svetuje redno ščetkanje zob in nadzor teže.",
    gsd_iv: "Pri pasmi se pojavlja dedna bolezen kopičenja glikogena tipa IV (GSD IV), ki prizadene mucke; z DNK-testom staršev se ji vzreditelji lahko izognejo.",
    hip_dysplasia_weight: "Pri pasmi se lahko pojavi displazija kolkov (slabo razvit kolčni sklep); PetMD svetuje, da mačka ohranja zdravo težo, ki varuje sklepe.",
    laryngeal_paralysis_polyneuropathy: "Pri pasmi se pojavlja juvenilna paraliza grla in polinevropatija (JLPP), dedna bolezen živcev, ki prizadene grlo in zadnje noge; z DNK-testom staršev se ji vzreditelji lahko izognejo.",
    heart_sas: "Pri pasmi se pojavlja subaortna stenoza, zožitev tik pod srčno zaklopko, ki lahko povzroči srčni šum; psi za vzrejo naj imajo najprej pregledano srce.",
    inherited_eye_defects: "Pri pasmi se pojavljajo dedne bolezni oči, na primer displazija mrežnice in obstojna zenična membrana; na voljo je pregled oči.",
    skin_fold_infections: "Kožne gube, zlasti na obrazu, lahko zadržujejo vlago in se okužijo (piodermija kožnih gub); gube na obrazu je treba čistiti vsak dan.",
    eyelid_eye_problems: "Pri pasmi se pojavljajo težave z vekami (navznoter ali navzven obrnjene veke), suho oko in „češnjevo oko“; na voljo je pregled oči.",
    hip_elbow_joint_disease: "Pri pasmi se pojavljata displazija kolkov in komolcev, ko se sklepi ne razvijejo pravilno, kar lahko vodi v bolezen sklepov.",
    hip_dysplasia_arthritis: "Pri pasmi se pojavlja displazija kolkov – ohlapen, slabo razvit kolčni sklep, ki sčasoma lahko vodi v artritis.",
    bleeding_disorder_vwd: "Pri pasmi se pojavlja von Willebrandova bolezen, podedovana motnja strjevanja krvi, ki lahko povzroči čezmerno krvavitev.",
    heart_muscle_disease: "Pri pasmi se lahko pojavi kardiomiopatija – povečano srce zaradi oslabljene srčne mišice.",
    itchy_skin_allergy: "Pri pasmi se lahko pojavijo kožne alergije (atopija), ki povzročajo srbenje in razdraženo kožo.",
    entropion_cherry_eye: "Pri pasmi se lahko pojavijo navznoter zavihane veke (entropij) in „češnjevo oko“, ko izstopi tretja veka; češnjevo oko je mogoče kirurško popraviti.",
    dental_disease_tooth_brushing: "Velika britanska raziskava navaja bolezen zob kot daleč najpogostejšo težavo pasme, pogosti so tudi mlečni zobje, ki ne izpadejo, zato lastnikom svetuje vsakodnevno nego zob, na primer ščetkanje.",
    windpipe_collapse: "Pri pasmi se lahko pojavi kolaps sapnika – sapnik izgubi trdnost, kar lahko povzroči šibkost in kolaps.",
    eye_problems_pra_lens_dry_eye: "Pri pasmi se pojavljajo težave z očmi, na primer progresivna atrofija mrežnice, ki lahko počasi vodi v slepoto, izpah očesne leče in suho oko.",
    cataracts_lens_luxation: "Pri pasmi se lahko pojavijo težave z očmi, na primer siva mrena, ki zamegli lečo, in izpah leče.",
    wobbler_syndrome: "Pri pasmi se lahko pojavi sindrom wobbler: nestabilna vratna vretenca pritiskajo na hrbtenjačo in oslabijo zadnje noge.",
    eye_phpv: "Pri pasmi se lahko pojavi prirojena okvara očesa (persistentni hiperplastični primarni steklovinec, PHPV); vzrediteljem priporočajo pregled oči staršev.",
    certain_cancers: "Pri pasmi se lahko pojavijo nekatere vrste raka.",
    bare_skin_sun_cold: "Golo kožo gole različice je treba zaščititi pred soncem in mrazom.",
    l2hga_nervous_system: "Pri pasmi se lahko pojavi L-2-hidroksiglutarna acidurija (L-2-HGA), dedna presnovna motnja, ki prizadene živčevje; za starše je na voljo test DNK.",
    short_face_breathing: "Zmerno kratkoglava pasma: nekateri psi s krajšim gobčkom imajo lahko resne težave z dihanjem (brahicefalni obstruktivni sindrom dihalnih poti, BOAS).",
    corneal_ulcers: "Zaradi oblike lobanje in izbočenih oči so pogostejše težave z očmi, kot je razjeda roženice; očesni pregled je na voljo.",
    skin_folds_allergies: "Pojavijo se lahko kožne težave, kot so alergije, bradavice, kožni izrastki in vnete kožne gube na obrazu (dermatitis kožnih gub); gube na obrazu naj bodo čiste in suhe.",
    heart_cardiomyopathy_aortic_stenosis: "Pri pasmi se lahko pojavijo bolezni srca, kot sta kardiomiopatija in zožitev aorte (aortna stenoza).",
    dental_disease_care: "Velika britanska raziskava navaja bolezen zob kot najpogostejšo težavo pasme, zato lastnikom svetuje, naj negi zob namenijo posebno pozornost.",
    bladder_stones: "Pri pasmi se lahko pojavijo kamni v mehurju, skupki mineralov, ki nastanejo v mehurju in urinu.",
    footpad_hyperkeratosis: "Pri pasmi se lahko pojavi dedna hiperkeratoza blazinic (HFH), dedna zadebelitev tačnih blazinic, ki lahko razpokajo.",
    deafness: "Pri pasmi se pojavlja gluhost na eno ali obe ušesi; sluh mladičev je mogoče preveriti s testom BAER.",
    mitral_valve_disease: "Pri pasmi se pojavlja bolezen mitralne zaklopke – oslabljena srčna zaklopka pušča kri nazaj v srce; veterinar lahko psom pred vzrejo posluša srce.",
    eye_problems_pra_cataracts_dry_eye: "Pri pasmi se pojavljajo težave z očmi, na primer progresivna atrofija mrežnice, ki lahko počasi vodi v slepoto, siva mrena in suho oko; očesni pregled je na voljo.",
    skin_comedo_allergy: "Pojavijo se lahko kožne težave, kot sta komedonski sindrom šnavcerjev (vrsta vnetja dlačnih mešičkov) in kožne alergije (atopija), ki povzročajo srbenje.",
    shorter_face_boas: "Brahicefalna pasma s kratkim obrazom: krajši obraz lahko povzroči resne težave z dihanjem (brahicefalni obstruktivni sindrom dihalnih poti, BOAS).",
    eye_problems_dry_eye_cataracts_pra_retina: "Pri pasmi se pojavljajo težave z očmi, na primer suho oko, siva mrena, progresivna atrofija mrežnice, ki lahko počasi vodi v slepoto, in odstop mrežnice.",
    hypothyroidism: "Pri pasmi se lahko pojavi premalo delujoča ščitnica (hipotiroza), ki vpliva na težo, kožo in energijo.",
    open_fontanelle: "Pri pasmi se lahko pojavi odprta mečava, mehko mesto na lobanji, ki se ne zapre povsem.",
    collapsing_trachea: "Pri pasmi se lahko pojavi kolaps sapnika, šibkost sapnika, ki lahko povzroča kašelj in težko dihanje.",
    gm1_gangliosidosis: "Pri pasmi se lahko pojavi gangliozidoza GM1, dedna bolezen živčevja; test DNK staršev jo lahko izključi.",
    gm2_gangliosidosis: "Pri pasmi so ugotovili gangliozidozo GM2, smrtno dedno bolezen živčevja.",
    addisons_disease: "Pri pasmi se lahko pojavi Addisonova bolezen, pomanjkanje hormonov nadledvične žleze.",
    protein_losing_disease: "Pri pasmi se lahko pojavijo bolezni, pri katerih telo izgublja beljakovine skozi ledvice ali črevesje, kar lahko povzroči drisko in hujšanje.",
    diabetes_mellitus: "Pri pasmi se lahko pojavi sladkorna bolezen (diabetes mellitus), pri kateri telo ne uravnava dobro krvnega sladkorja.",
    dental_disease_home_brushing: "Kot mnogi majhni psi je pasma nagnjena k boleznim zob, zato je priporočljivo psu doma ščetkati zobe s pasjo zobno ščetko in zobno pasto.",
    dermoid_sinus: "Pri pasmi se lahko pojavi dermoidni sinus, boleča bolezen, pri kateri je koža na hrbtu povezana s hrbtenjačo; klubi pasme imajo shemo za pregled mladičkov.",
    cataracts: "Pri pasmi se lahko pojavi siva mrena, ki zamegli očesno lečo in lahko vodi v slabši vid.",
    pra_inherited_blindness: "Pri pasmi se lahko pojavi progresivna atrofija mrežnice, dedna očesna bolezen, ki lahko počasi vodi v slepoto.",
    eyelids_turned: "Pri pasmi se lahko pojavijo veke, zavihane navznoter (entropij) ali navzven (ektropij); vprašajte za pregledane oči staršev.",
    glaucoma_poag: "Pri pasmi se lahko pojavi primarni glavkom odprtega zakota, ko se v očesu nabira tekočina, kar povzroča bolečino in lahko slepoto; za starše obstaja test DNK.",
    skin_fold_dermatitis: "Ohlapna koža dela gube, ki se lahko vnamejo in okužijo; vsak dan jih je treba pregledati ter ohranjati čiste in suhe.",
    skin_fold_care: "Kožne gube na obrazu se lahko vnamejo in okužijo (dermatitis kožnih gub); redno jih je treba očistiti in osušiti.",
    eyelid_problems: "Pri pasmi se lahko pojavijo težave z vekami: navznoter (entropij) ali navzven (ektropij) zavihane veke in „češnjevo oko“, ko izstopi tretja veka.",
    skin_allergy_face_folds: "Pri pasmi se lahko pojavijo kožne alergije (atopija), ki povzročajo srbenje; kožne gube na obrazu je treba čistiti vsak dan.",
    skin_ear_allergies: "Pri pasmi se lahko pojavijo alergije na snovi iz okolja, ki lahko vodijo v ponavljajoča se vnetja kože ali ušes; PetMD psu z alergijami svetuje čiščenje ušes enkrat na teden.",
    gum_disease_daily_brushing: "Pasma je nagnjena k boleznim dlesni (gingivitis in parodontalna bolezen), zato PetMD svetuje vsakodnevno ščetkanje zob in letni pregled zob pri veterinarju.",
    pra_pk_def: "Pri pasmi se pojavljata dve dedni bolezni: progresivna atrofija mrežnice, očesna bolezen, ki lahko vodi v slepoto, in pomanjkanje piruvat-kinaze, bolezen krvi; z DNK-testi staršev se jima vzreditelji lahko izognejo.",
    windpipe_collapse_breathing: "Pri pasmi se lahko pojavi kolaps sapnika: obročki sapnika se sesedejo in otežijo dihanje.",
    eye_problems_pra_cataracts_entropion: "Pri pasmi se pojavljajo težave z očmi, na primer progresivna atrofija mrežnice, ki lahko počasi vodi v slepoto, siva mrena, ki zamegli lečo, in navznoter zavihane veke (entropij); na voljo so pregledi oči.",
    elbow_dysplasia_arthritis: "Pri pasmi se lahko pojavi displazija komolca, slabo razvit komolčni sklep, ki sčasoma lahko vodi v artritis.",
    entropion: "Pri pasmi se lahko pojavi entropij – veke, zavihane navznoter, ki dražijo oko; vprašajte za pregledane oči staršev.",
    autoimmune_conditions: "Pri pasmi se lahko pojavijo avtoimunske bolezni, pri katerih se telo odziva proti samemu sebi.",
    ear_infections_prone: "Pasma je nagnjena k vnetjem ušes; skrbno pazite na higieno ušes.",
    familial_nephropathy: "Pri pasmi se pojavlja dedna bolezen ledvic (družinska nefropatija); za starše je na voljo test DNK.",
    hereditary_nephritis: "Pri pasmi se pojavlja dedna bolezen ledvic (dedni nefritis, imenovan tudi samojedska dedna glomerulopatija).",
    hereditary_nephritis_pkd: "Pri pasmi se pojavljata dedni bolezni ledvic (dedni nefritis in policistična bolezen ledvic).",
    mucopolysaccharidosis_mps3b: "Pri pasmi se pojavlja mukopolisaharidoza tipa IIIB, dedna presnovna bolezen, ki prizadene živčevje; na voljo je test DNK staršev.",
    panosteitis: "Pri pasmi se lahko pojavi panosteitis, boleče vnetje dolgih kosti, ki navadno prizadene mlade pse med rastjo.",
    splenic_torsion: "Pri pasmi je zasuk vranice, ki zahteva nujno pomoč veterinarja, pogostejši kot pri drugih velikih pasmah.",
    urinary_incontinence: "Pri pasmi se lahko pojavi inkontinenca, nehotno uhajanje urina.",
    osteochondritis: "Pri pasmi se lahko pojavi osteohondritis dissecans (OCD), motnja sklepnega hrustanca pri psih med rastjo.",
    scottie_cramp: "Pri pasmi se pojavlja „škotski krč“ – kratki napadi krčenja mišic, navadno ob vznemirjenju; ni boleč.",
    slem_shaking_puppy: "Pri pasmi se lahko pojavi spongiformna levkoencefalomielopatija (SLEM), imenovana tudi sindrom tresočega mladička; s testom DNK se ji vzreditelji lahko izognejo.",
    cecs_cramping: "Pri pasmi se pojavlja epileptoidni sindrom krčev (CECS) – napadi tresenja in mišičnih krčev.",
    gallbladder_mucocele: "Pri pasmi se lahko pojavi mukokela žolčnika – žolčnik se napolni z gosto sluzjo in se ne more pravilno prazniti; včasih je potrebna operacija.",
    periodontal_disease: "Pri pasmi je znana težava bolezen obzobnih tkiv (parodontalna bolezen), okužba in vnetje dlesni in tkiv, ki držijo zobe.",
    extra_eyelashes: "Pri pasmi se lahko pojavi distihiaza – dodatne drobne trepalnice na notranji strani ali robu veke, ki lahko drgnejo oko; vprašajte za starše, pregledane po shemi za oči.",
    cm_sm_screening: "Pri pasmi se lahko pojavita Chiarijeva malformacija in siringomielija, boleča bolezen z votlinicami, polnimi tekočine, v hrbtenjači ob možganih; vzrediteljem svetujejo pregled staršev (v Združenem kraljestvu: shema BVA/KC).",
    prominent_eyes_injury_dry_eye: "Izbuljene oči se lažje poškodujejo, na njih pa lahko nastanejo razjede in izsušenost; pri pasmi se pojavljata tudi suho oko in češnjevo oko (izpad žleze tretje veke).",
    legg_perthes: "Pri pasmi se lahko pojavi Legg-Perthesova bolezen, boleče stanje, pri katerem kolčni sklep odmre in razpade.",
    glaucoma: "Pri pasmi se lahko pojavi glavkom, povečan pritisk v očesu, ki je lahko boleč in lahko vodi v slepoto.",
    lethal_acrodermatitis: "Pri pasmi se pojavlja letalni akrodermatitis, dedna bolezen, ki pri mladičih povzroča hude težave s kožo in rastjo.",
    kidney_disease_urine_screening: "Pri pasmi se pojavljajo težave z ledvicami; s testi urina lahko starše preverijo pred parjenjem.",
    primary_lens_luxation: "Pri pasmi se pojavlja primarna luksacija leče, boleča dedna bolezen oči, pri kateri leča zdrsne s svojega mesta in lahko povzroči slepoto; za pse v vzreji je na voljo test DNK.",
    inherited_ataxia: "Pri pasmi se pojavljajo dedne ataksije (pozno nastala in spinocerebelarna ataksija), ki povzročajo izgubo ravnotežja in usklajenosti gibov; za pse v vzreji so na voljo testi DNK.",
    hydrocephalus: "Pri pasmi se lahko pojavi hidrocefalus, kopičenje tekočine okoli možganov.",
    heart_disease_pda: "Pri pasmi se lahko pojavijo bolezni srca, tudi odprt arterijski vod (PDA) – žila ob srcu, ki se po rojstvu ne zapre; veterinar ga lahko zasliši že ob prvem pregledu mladička.",
    chiari_malformation: "Pri pasmi se lahko pojavi Chiarijeva malformacija s siringomielijo – boleče stanje, pri katerem se v hrbtenjači blizu možganov tvorijo votline s tekočino.",
    cataracts_entropion: "Pri pasmi se lahko pojavita siva mrena, ki zamegli očesno lečo, in navznoter zavihane veke (entropij); vprašajte za starša s pregledanimi očmi.",
    periodontal_daily_brushing: "Pasma je nagnjena k bolezni dlesni (parodontalni bolezni), zato je priporočljivo vsakodnevno ščetkanje zob s pasjo zobno pasto.",
    eye_problems_shallow_sockets: "Pri pasmi se pojavljajo težave z očmi, na primer suho oko, okužbe oči in razjede na površini očesa; zaradi plitvih očesnih votlin so poškodbe oči tudi verjetnejše.",
    eye_problems_dry_eye_entropion_lens_luxation: "Pri pasmi se pojavljajo težave z očmi, na primer suho oko, navznoter zavihane veke (entropij) in izpah leče; na voljo je pregled oči.",
    heart_valve_screening: "Pri pasmi se lahko pojavi bolezen srca; s pregledom srca lahko pred parjenjem preverijo, ali imajo starši težave s srčnimi zaklopkami.",
    dental_weight_problems: "Velika britanska raziskava navaja bolezni zob in prekomerno težo kot posebej pogosti težavi pri pasmi – lastniki ju lahko preprečujejo; pojavljajo se tudi prenatrpani zobje in mlečni zobje, ki ne izpadejo.",
  },
  page: {
    coatCare: {
      title: "Nega dlake",
      intro: "Kaj potrebuje dlaka te pasme, po naših virih.",
      pro: "Pri frizerju",
      home: "Doma",
      salons: "Frizerji, ki negujejo to pasmo:",
      allIn: (town, n) => `Vsi v kraju ${town} (${n})`,
      otherTown: "Drug kraj",
      featured: "Izpostavljen",
      label: "Partner · oglasno sporočilo",
      join: "Ste pasji frizer? Pridružite se.",
      call: "Pokliči",
      website: "Spletna stran",
    },
    eyebrow: "Register živali",
    // Search terms people use ("ragdoll mačka", "značaj"); "značaj" only when the page has an intro about it.
    metaTitle: (name, one, species, hasIntro) =>
      species === "dog"
        ? `${name}: ${hasIntro ? "značaj, " : ""}gibanje, velikost in nega | PetPrep`
        : species === "cat"
          ? `${/mačka/i.test(name) ? name : `${name} mačka`}: ${hasIntro ? "značaj, " : ""}nega, velikost in življenjska doba | PetPrep`
          : `${name} (${one.toLowerCase()}): potrebe, življenjska doba in nega | PetPrep`,
    metaFacts: (name, facts) => `${name}: ${facts.join("; ")}. Viri, zdravje in nasveti za nakup.`,
    metaLabels: { weight: "teža", exercise: "gibanje", lifespan: "življenjska doba" },
    metaDescription: (name) =>
      `${name}: potrebe pasme z navedenimi viri – gibanje, nega, obroki, velikost, življenjska doba in za koga je primerna – ter kako jo simulira PetPrep.`,
    suitabilityTitle: "Za koga je primerna",
    suitabilityNote: "Iste oznake kot v aplikaciji. Vsako oznako podpirajo viri, navedeni na dnu strani.",
    suitabilityNone: "Za to pasmo še nimamo oznak, podprtih z viri.",
    needsTitle: "Kaj potrebuje",
    needsIntro: (species) =>
      species === "cat"
        ? "Iz podatkov mačjih zvez, veterinarskih organizacij in raziskav. Kjer se viri razlikujejo, navajamo vse."
        : "Iz standardov pasem, kinoloških zvez, veterinarskih dobrodelnih organizacij in raziskav. Kjer se viri razlikujejo, navajamo vse.",
    general: (many) => `Splošna priporočila (${many.toLowerCase()}, ne posebej za to pasmo):`,
    noData: "V naših virih tega še ni.",
    simTitle: "Kako to simulira PetPrep",
    simBadge: "Pravila igre, ne veterinarski nasvet",
    simIntro:
      "V PetPrepu en resnični teden pomeni en mesec ljubljenčkovega življenja. To so pravila, ki jih igra uporablja za to pasmo. PetPrep jih je izbral na podlagi virov s te strani; niso navodila za nego pravega ljubljenčka.",
    simInfoOnly: "Pasma je v registru samo zaradi informacij; aplikacija je še ne simulira.",
    simTable: { stage: "Obdobje", starts: "Začetek", meals: "Obrokov na dan", activity: { steps: "Cilj korakov na dan", play_sessions: "Igra na dan" } },
    arrives: (m) => `nastopi pri starosti ${m} ${form(m, "meseca", "mesecev", "mesecev", "mesecev")}`,
    fromMonth: (m, years) => (years ? `${m}. mesec (${years})` : `${m}. mesec`),
    meals: (steps) => steps.map((x) => (x.from === null ? String(x.meals) : `od ${x.from}. meseca: ${x.meals}`)).join("; "),
    simDecisions: "Vsaka številka v igri je zapisana kot odločitev PetPrepa z navedenimi viri.",
    healthTitle: "Zdravje",
    healthNote: "Samo za informacijo, ni veterinarsko preverjeno. O zdravju svojega ljubljenčka se posvetujte z veterinarjem.",
    healthNone: "V naših virih za to pasmo še ni podatkov o zdravju, značilnih za pasmo.",
    checklistTitle: "Pred nakupom: kaj preveriti pri vzreditelju",
    checklistIntro: () => "Vprašanja, ki jih razjasnite, preden mladička odpeljete domov. Točke so nasveti veterinarjev, organizacij za dobrobit živali in zvez vzrediteljev; vsaka navaja vir.",
    checklistCountry: { code: "SI", title: "V Sloveniji velja" },
    checklistLocalNote: "",
    checklistGeneralTitle: "Za vse pasme",
    checklistTestsTitle: "Zdravstveni testi staršev za to pasmo",
    checklistLevels: (speciesId) => ({
      minimum: speciesId === "cat" ? "Testi, ki jih felinološka zveza zahteva pred vzrejo" : "Testi, ki jih Royal Kennel Club priporoča kot minimum",
      best_practice: "Dodatni testi za najboljšo prakso",
      other_scheme: "Druge sheme pregledov za to pasmo",
    }),
    checklistUkNote: (speciesId) =>
      speciesId === "cat"
        ? "Seznam izhaja iz vzrejnih pravil tuje felinološke zveze (glejte vir) in je zgolj orientacijski. Vprašajte vzreditelja, katere teste so opravili starši."
        : "Seznami izhajajo iz priporočil britanskega Royal Kennel Cluba in so zgolj orientacijski; nacionalne kinološke zveze lahko postavijo svoja, strožja pravila. Vprašajte pasemski klub in vzreditelja, katere teste so opravili starši.",
    checklistStatus: {
      none_recommended: "Royal Kennel Club za to pasmo trenutno ne navaja priporočenih zdravstvenih pregledov pred vzrejo. Vzreditelja vseeno vprašajte o zdravju staršev.",
      not_found: "Za to pasmo še nismo našli zanesljivega vira, ki bi navajal zdravstvene teste staršev. Vprašajte pasemski klub in vzreditelja, katere teste so opravili starši.",
      not_checked: "Zdravstvenih testov staršev za to pasmo še nismo preverili. Vprašajte pasemski klub in vzreditelja, katere teste so opravili starši.",
    },
    sourcesTitle: "Viri",
    sourcesIntro: "Vsako dejstvo na tej strani navaja enega od teh virov.",
    sourcesAll: "Prikaži vse vire",
    sourcesFewer: "Prikaži manj",
    sourceLabel: (id, publisher) => `Vir ${id}: ${publisher}`,
    disclaimer: "PetPrep je simulacija za družine. Ta stran ni veterinarski nasvet – za pravega ljubljenčka se posvetujte z veterinarjem ali klubom pasme.",
    backTo: (many) => `Vse pasme: ${many.toLowerCase()}`,
    compareWith: "Primerjajte z drugimi pasmami",
    related: { title: "Podobne pasme", intro: (many) => `Druge pasme (${many.toLowerCase()}) v registru s podobnimi potrebami – vsaka z dejstvi iz virov.` },
    updated: "Posodobljeno",
    glanceTitle: "Na kratko",
    glanceNote: "Ključna dejstva iz virov na dnu strani. Kjer se viri razlikujejo, je navedena vsaka vrednost.",
    portraitAlt: { ai_photo: (name) => `${name} – fotografija (AI)`, ai_illustration: (name) => `${name} – ilustracija (AI)` },
    portraitCaption: { ai_photo: "Fotografija, ustvarjena z AI", ai_illustration: "Ilustracija, ustvarjena z AI" },
    portraitColours: {
      legend: "Barva dlake",
      alt: { ai_photo: (name, colour) => `${name}, ${colour} – fotografija (AI)`, ai_illustration: (name, colour) => `${name}, ${colour} – ilustracija (AI)` },
    },
    share: {
      button: "Delite",
      title: "Delite to pasmo",
      copy: "Kopirajte",
      copied: "Kopirano",
      linkLabel: "Povezava do te strani",
      more: "Več možnosti",
      text: (name) => `${name}: potrebe, viri in kako jo simulira PetPrep`,
      emailSubject: (name) => `${name} – register živali PetPrep`,
      on: (network) => `Delite na ${network}`,
    },
    og: { lead: "Potrebe, viri in kako jo simulira PetPrep", photoLabel: "AI fotografija" },
    qa: {
      title: "Vprašanja in odgovori",
      intro: "Odgovori temeljijo samo na dejstvih z viri s te strani; vsak odgovor navaja svoje vire.",
      questions: {
        exercise: (n) => `Koliko gibanja potrebuje ${mid(n)}?`,
        lifespan: (n) => `Kako dolgo živi ${mid(n)}?`,
        size: (n) => `Kakšne velikosti je ${mid(n)} in koliko tehta?`,
        grooming: (n) => `Koliko nege dlake potrebuje ${mid(n)}?`,
        suits: (n) => `Za koga je primerna pasma ${mid(n)}?`,
      },
      leads: {
        exercise: (n) => `Po naših virih potrebuje ${mid(n)} toliko gibanja:`,
        lifespan: (n) => `Po naših virih je življenjska doba pasme ${mid(n)}:`,
        size: (n) => `Velikost in teža pasme ${mid(n)} po naših virih:`,
        grooming: (n) => `Dlaka in nega pasme ${mid(n)} po naših virih:`,
        suits: (n) => `Po naših virih je pasma ${mid(n)} primerna izbira za:`,
      },
      considerLead: "Upoštevajte:",
      differ: "Viri navajajo različne vrednosti, zato navajamo vsako.",
      join: "; ",
    },
  },
  intros: {
    keeshond: {
      aka: "volčji špic, nemški volčji špic, Wolfsspitz, Keeshond",
      text: [
        "Keeshond je srednje velik špic iz Nemčije — različica nemškega špica, imenovana volčji špic — z dolgo, štrlečo volčje sivo dlako, gosto grivo in temnimi »očali« okoli oči (standard FCI). Standard FCI navaja višino 49 ± 6 cm; PDSA navaja povprečno težo 16–20 kg. Pes te velikosti doraste pri približno 12–15 mesecih (PetMD); PDSA navaja življenjsko dobo več kot 10 let, VCA pa 12–14 let.",
        "PDSA piše, da potrebuje do ene ure gibanja na dan, da je treba gosto dvojno dlako česati vsak dan, da je keeshond odličen družinski pes, da se razume z drugimi ljubljenčki v domu in da se ob potrpežljivosti dobro uči. VCA ga opiše kot igrivega in previdnega z otroki, svetuje kopanje približno enkrat na mesec in opozarja, da mu dlaka močno izpada in da se zaradi goste dlake lahko pregreje.",
      ],
      sources: ["S246", "S709", "S710", "S10"],
    },
    standard_schnauzer: {
      aka: "šnavcer, mittelschnauzer, Standard Schnauzer, Schnauzer",
      text: [
        "Srednji šnavcer izvira iz Nemčije; FCI ga vodi preprosto kot šnavcerja med pinči in šnavcerji. Standard FCI ga opisuje kot srednje velikega, močnega psa, bolj čokatega kot vitkega, z žimasto, trdo in gosto dlako, povešenimi ušesi in naravnim repom. Za pse in psice navaja višino 45–50 cm in težo 14–20 kg; barvi sta poper in sol ter čisto črna. Pes te velikosti doraste pri približno 12–15 mesecih (PetMD); Royal Kennel Club navaja življenjsko dobo več kot 10 let, VCA pa 12–14 let.",
        "Royal Kennel Club priporoča do eno uro gibanja na dan in navaja, da mu ustreza manjša hiša z majhnim ali srednjim vrtom v mestu ali na podeželju ter da potrebuje česanje večkrat na teden. PDSA navaja, da so šnavcerji nežni, potrpežljivi psi, ki se dobro razumejo z otroki, če se z njimi seznanijo že zgodaj, in da je dlako treba česati dva- do trikrat na teden. VCA dodaja, da se hitro uči, a se tudi hitro naveliča, zato mu igre in triki dajo potrebno miselno delo; PetMD priporoča kopanje enkrat na mesec, striženje krempljev in čiščenje ušes na en do dva tedna ter obisk strokovnega frizerja vsake tri mesece.",
      ],
      sources: ["S10", "S711", "S712", "S714", "S715", "S716", "S717"],
    },
    english_setter: {
      aka: "English Setter, angleski seter, seter, Laverack",
      text: [
        "Angleški seter je eleganten ptičar iz Velike Britanije, vzrejen za iskanje pernate divjadi. Standard FCI opisuje psa srednje višine, čistih obrisov in elegantnega gibanja z belo dlako, posuto z barvnimi pikicami — modri, oranžni, limonin ali jetrni »belton« ali tribarven — in višino 65–68 cm za pse ter 61–65 cm za psice; PDSA navaja povprečno težo 22–29 kg. Pes te velikosti doraste pri približno 15–18 mesecih (PetMD), The Royal Kennel Club pa navaja življenjsko dobo več kot 10 let.",
        "The Royal Kennel Club priporoča več kot 2 uri gibanja na dan in česanje večkrat na teden, navaja, da mu izpada dlaka in da potrebuje veliko hišo z velikim vrtom, ter ga uvršča v 1. kategorijo programa Breed Watch. PDSA piše, da angleški setri obožujejo otroke in druge živali in so zato odlični za družine, ter svetuje česanje 2- do 3-krat na teden; PetMD svetuje kopanje vsakih šest do osem tednov in piše, da ne marajo biti dolgo sami, VCA pa omenja nekaj striženja in urejanja dlake vsak mesec.",
      ],
      sources: ["S730", "S731", "S732", "S733", "S734", "S10"],
    },
    dogue_de_bordeaux: {
      aka: "Dogue de Bordeaux, bordoška doga, francoski mastif, Bordeaux Mastiff",
      text: [
        "Bordojska doga je močan francoski molos. Standard FCI jo opisuje kot čokatega, atletskega in impozantnega psa, mirnega, uravnoteženega in zelo navezanega na lastnika, s tanko, kratko dlako v vseh odtenkih plave (fawn) barve, od mahagonija do izabele. Za samce navaja višino 60–68 cm, za samice 58–66 cm, težo pa vsaj 50 kg za samce in vsaj 45 kg za samice; PetMD navaja 110–145 funtov (približno 50–66 kg) za samce in 99–120 funtov (približno 45–54 kg) za samice. Pes te velikosti doraste pri približno 18–24 mesecih (PetMD). Viri si o življenjski dobi nasprotujejo: PetMD piše, da ti psi običajno živijo le 5–8 let, The Royal Kennel Club pa navaja več kot 10 let.",
        "The Royal Kennel Club priporoča do 1 ure gibanja na dan in česanje enkrat na teden, navaja, da ji izpada dlaka in da potrebuje veliko hišo z velikim vrtom, ter jo uvršča v 3. kategorijo programa Breed Watch. PDSA piše, da se doge običajno dobro razumejo s starejšimi otroki, ne priporoča pa jih družinam z manjšimi otroki in prvim lastnikom, opozarja na veliko slinjenja in zelo močan lovski nagon ter svetuje redno čiščenje gub na obrazu in premor po obroku pred gibanjem. PetMD piše, da ji kratek gobček v vročini lahko otežuje dihanje.",
      ],
      sources: ["S755", "S756", "S757", "S759", "S10"],
    },
    flat_coated_retriever: {
      aka: "Flat-Coated Retriever, flat coated retriever, flatcoat, ravnodlaki prinasalec",
      text: [
        "Ravnodlaki prinašalec je bister, živahen lovski pes iz Velike Britanije, vzrejen za prinašanje divjadi. Standard FCI opisuje gosto, čim bolj gladko ležečo dlako z dobro poraslimi nogami in repom, samo v črni ali jetrno rjavi barvi, ter optimističen, prijazen, samozavesten in dobrodušen značaj. Za samce navaja zaželeno višino 59–61,5 cm, za samice 56,5–59 cm, zaželeno težo pa 27–36 kg za samce in 25–32 kg za samice. Pes te velikosti doraste pri približno 15–18 mesecih (PetMD). The Royal Kennel Club navaja življenjsko dobo manj kot 10 let, britanska raziskava iz leta 2024 v preglednici Dogs Trust pa mediano 11,7 leta.",
        "The Royal Kennel Club priporoča več kot 2 uri gibanja na dan in česanje večkrat na teden, navaja, da mu izpada dlaka in da potrebuje veliko hišo z velikim vrtom, ter ga uvršča v 1. kategorijo programa Breed Watch. PetMD ravnodlake prinašalce opisuje kot čudovite družinske pse, ki se običajno dobro razumejo z otroki in drugimi ljubljenčki, še posebej ob pravilnem seznanjanju in socializaciji; svetuje česanje dvakrat na teden, čiščenje ušes vsak teden ali dva, kopanje in striženje krempljev vsak mesec ali dva, odsvetuje pa gibanje tik pred obrokom ali po njem.",
      ],
      sources: ["S761", "S762", "S763", "S123", "S10"],
    },
    border_terrier: {
      aka: "Border Terrier, border terier, borderski terier",
      text: [
        "Borderski terier je majhen delovni terier iz Velike Britanije; standard FCI ga opisuje kot pravega delovnega terierja, ki zmore slediti konju, ter kot psa, ki združuje živahnost in pogum. Opisuje trdo, gosto dlako z gosto podlanko, temne oči z budnim izrazom in majhna, V-oblikovana uhlja, v rdeči, pšenični, sivkasti z rjavimi oznakami (grizzle and tan) ali modri z rjavimi oznakami (blue and tan) barvi, ter navaja težo 5,9–7,1 kg za samce in 5,1–6,4 kg za samice. Pes te velikosti doraste pri približno 9–12 mesecih (PetMD). The Royal Kennel Club navaja življenjsko dobo več kot 12 let, britanska raziskava iz leta 2024 (McMillan in sod.) pa mediano 14,2 leta.",
        "The Royal Kennel Club priporoča do 1 ure gibanja na dan in česanje večkrat na teden, navaja, da mu izpada dlaka in da je primeren za stanovanje, ter ga uvršča v 1. kategorijo programa Breed Watch. PDSA piše, da bo borderski terier ob pravi socializaciji rad preživljal čas z otroki vseh starosti, a svetuje nadzor; opozarja, da lahko razvije ločitveno tesnobo, če ostane sam, da ima močan lovski nagon in naj ne živi s kunci, morskimi prašički ali podganami, ter svetuje česanje nekajkrat na teden in premor med obrokom in gibanjem. Woodgreen svetuje dom z nekoliko starejšimi otroki.",
      ],
      sources: ["S768", "S769", "S770", "S771", "S773", "S10"],
    },
    leonberger: {
      aka: "Leonberger, leonberški pes, leonberg",
      text: [
        "Leonberger je velik pes iz Nemčije; standard FCI ga opisuje kot velikega, močnega, mišičastega, a elegantnega psa z dolgo, prilegajočo se dlako, visečimi uhlji in bogato poraščenim repom, levje rumene, rdeče, rdečkasto rjave ali peščene barve, vedno s črno masko, ter navaja višino 72–80 cm pri psih in 65–75 cm pri psicah. PDSA navaja povprečno težo 30–50 kg za pse in psice ter življenjsko dobo pod 10 let; kot zelo velika pasma doraste pri približno 18–24 mesecih (velikostni razred PetMD).",
        "The Royal Kennel Club priporoča več kot 2 uri gibanja na dan ter veliko hišo z velikim vrtom; PDSA leonbergerje imenuje nežne velikane in odlične družinske pse. Woodgreen svetuje česanje dva- do trikrat na teden, poudarja, da sta zaradi velikosti nujni zgodnja vzgoja in socializacija, ter da težko prenašajo dolgo samoto. Britanska raziskava iz leta 2024 (McMillan in sod., tabela Dogs Trust) navaja mediano pričakovane življenjske dobe 10,0 leta.",
      ],
      sources: ["S783", "S781", "S10", "S780", "S784", "S123"],
    },
    beauceron: {
      aka: "Beauceron, berger de beauce, beauce sheepdog, bas rouge",
      text: [
        "Beauceron ali berger de beauce je velik francoski ovčar; standard FCI ga opisuje kot velikega, čvrstega, vzdržljivega, močnega in mišičastega psa brez okornosti, s kratko, gosto dlako, repom z rahlim kavljem v obliki črke J in dvojnimi krempeljčki na zadnjih nogah, črno-rjavkaste ali harlekinske barve, ter navaja višino 65–70 cm pri psih in 61–68 cm pri psicah. Tabela teže AKC navaja 70–110 funtov (približno 32–50 kg) za pse in psice; pes te velikosti doraste pri približno 15–18 mesecih (velikostni razred PetMD). The Royal Kennel Club navaja življenjsko dobo več kot 10 let, PetMD pa 10–12 let.",
        "The Royal Kennel Club beaucerona opisuje kot mirnega in samozavestnega, zvestega spremljevalca in čuvaja, priporoča več kot 2 uri gibanja na dan in česanje večkrat na teden, veliko hišo z velikim vrtom ter ga uvršča v 1. kategorijo programa Breed Watch. PetMD piše, da se lahko dobro razume z majhnimi otroki in drugimi psi, če so prvi stiki pod nadzorom, da je do novih ljudi lahko zadržan, zato naj mladiček nove ljudi spozna zgodaj, da je najraje čim več z družino, ter svetuje česanje vsaj enkrat na teden in nobenega gibanja eno uro pred obrokom in eno uro po njem.",
      ],
      sources: ["S790", "S268", "S10", "S787", "S791"],
    },
    bouvier_des_flandres: {
      aka: "Bouvier des Flandres, bouvier, flandrijski govedar, flanders cattle dog, vlaamse koehond",
      text: [
        "Flandrijski govedar (bouvier des Flandres) je gonič goveda iz Flandrije v Belgiji in Franciji; standard FCI ga opisuje kot kratkega, čokatega, močnega psa z močnimi, mišičastimi nogami in grobo, suho, rahlo skuštrano dlako, dolgo približno 6 cm, z brki in polno brado, navadno sive, tigraste ali s črnim nadihom (sprejeta je tudi enotno črna), ter navaja višino 62–68 cm in težo približno 35–40 kg pri psih ter 59–65 cm in približno 27–35 kg pri psicah. Pes te velikosti doraste pri približno 15–18 mesecih (velikostni razred PetMD); britanska raziskava iz leta 2024 (McMillan in sod., tabela Dogs Trust) navaja mediano pričakovane življenjske dobe 11,3 leta.",
        "The Royal Kennel Club ga opisuje kot močnega in vsestranskega psa, ki je sprva gnal govedo, priporoča do 1 ure gibanja na dan, česanje vsak dan ter veliko hišo z velikim vrtom in ga uvršča v 1. kategorijo programa Breed Watch. PetMD piše, da se lahko dobro razume z majhnimi otroki in drugimi velikimi psi, če so prvi stiki pod nadzorom, da ima močan lovski nagon do mačk in malih živali, da potrebuje zgodnjo socializacijo in se rad zredi, ter svetuje česanje vsaj enkrat do dvakrat na teden, čiščenje ušes vsaka dva do tri tedne, striženje krempljev vsake tri do štiri tedne in nobenega gibanja eno uro pred obrokom in eno uro po njem.",
      ],
      sources: ["S797", "S10", "S123", "S795", "S798"],
    },
    borzoi: {
      aka: "Borzoi, borzoj, ruski chrt, Russian Wolfhound, Russian Hunting Sighthound",
      text: [
        "Ruski hrt (borzoj) je dolgodlaki hrt iz Rusije, vzrejen za lov na zajce in lisice; standard FCI ga opisuje kot plemenitega, visokega, vitkega in močnega psa na razmeroma dolgih nogah z dolgo, svilnato, valovito dlako, ki je lahko katere koli barve od bele do črne, razen rjave, modre in izabelne, ter navaja zaželeno višino 75–85 cm pri psih in 68–78 cm pri psicah. PDSA navaja povprečno težo 27–47 kg pri psih in psicah ter življenjsko dobo več kot 10 let, PetMD 9–14 let; pes te velikosti doraste pri približno 15–18 mesecih (velikostni razred PetMD).",
        "PDSA priporoča najmanj 1 uro gibanja na dan, razdeljeno na nekaj sprehodov, brez povodca le na varnem, ograjenem mestu. Piše, da imajo ruski hrti zelo močan lovski nagon in jih ne priporoča k manjšim ljubljenčkom ali mlajšim otrokom, da so primerni za izkušene lastnike in potrebujejo nekoga doma večino časa, da jih je treba socializirati že od mladosti in česati nekajkrat na teden; med obrokom in gibanjem naj bo premor. PetMD svetuje česanje vsaj dva- do trikrat na teden in kot najpogostejšo zdravstveno težavo navaja napihnjenost želodca.",
      ],
      sources: ["S802", "S800", "S803", "S10"],
    },
    japanese_chin: {
      aka: "Japanese Chin, japonski cin, čin, Japanese Spaniel",
      text: [
        "Japonski čin je majhen spremljevalni pes z Japonske; standard The Royal Kennel Club ga opisuje kot elegantnega, plemenitega, čvrstega malega psa z bujno, dolgo, svilnato dlako, črno-belo ali rdeče-belo (nikoli trobarvno), s kratkim, širokim gobčkom in začudenim pogledom ter navaja idealno težo 1,8–3,2 kg, PetMD pa višino 8–11 palcev (približno 20–28 cm). Pes te velikosti doraste pri približno 8–12 mesecih (velikostni razred PetMD); britanska raziskava iz leta 2024 (McMillan in sod., tabela Dogs Trust) navaja mediano pričakovane življenjske dobe 12,5 leta.",
        "The Royal Kennel Club priporoča do 30 minut gibanja na dan in česanje večkrat na teden, navaja, da mu dlaka izpada in da je primeren za stanovanje, ter ga uvršča v 1. kategorijo programa Breed Watch. PetMD piše, da je japonski čin ploskoobrazna (brahicefalna) pasma, ki lahko težje diha in se hitro pregreje, zato naj bo gibanje v vročem ali soparnem vremenu ob hladnejših delih dneva; da se z otroki na splošno dobro razume, če so stiki pod nadzorom, da lahko razvije ločitveno tesnobo in naj gre zgodaj v šolo socializacije; svetuje česanje enkrat do dvakrat na teden, čiščenje ušes vsaka dva do tri tedne in kopanje približno enkrat na mesec.",
      ],
      sources: ["S806", "S10", "S123", "S805", "S809"],
    },    norwich_terrier: {
      aka: "Norwich Terrier, norwiški terier, norwich",
      text: [
        "Norwich terier je eden najmanjših terierjev, iz Velike Britanije; standard FCI ga opisuje kot nizkega, živahnega, čvrstega in močnega malega psa s trdo, žimasto, ravno dlako, ki okoli glave tvori ovratnik, s pokonci stoječimi ušesi s koničastimi vrhovi, v vseh odtenkih rdeče, pšenično rumene, črno-rjave ali sivkaste (grizzle) barve, ter navaja idealno višino 25 cm. Standard UKC navaja idealno težo približno 12 funtov (približno 5,4 kg) za samce in samice; pes te velikosti doraste pri približno 9–12 mesecih (velikostni razred PetMD). The Royal Kennel Club navaja življenjsko dobo več kot 10 let, PetMD pa 12–15 let.",
        "The Royal Kennel Club ga opisuje kot enega najmanjših terierjev ljubeznive narave, priporoča do 1 ure gibanja na dan in česanje večkrat na teden, navaja, da mu dlaka izpada in da je primeren za stanovanje, ter ga uvršča med ogrožene britanske pasme. PetMD piše, da se norwich terierji navadno dobro razumejo z otroki in drugimi ljubljenčki, da so zelo živahni in potrebujejo vsakodnevno gibanje in miselne izzive, da imajo močan lovski nagon, zato sta varen povodec in dobro ograjen vrt nujna, in da jih je treba socializirati že zgodaj; svetuje česanje vsaj dvakrat na teden, ščetkanje zob vsaj enkrat na teden, striženje krempljev približno enkrat na mesec in kopanje največ enkrat na tri mesece.",
      ],
      sources: ["S812", "S815", "S10", "S813", "S814"],
    },
    miniature_bull_terrier: {
      aka: "Miniature Bull Terrier, mini bulterier, mini bull, mini bull terier, pritlikavi bulterier",
      text: [
        "Miniaturni bulterier je majhen terier iz Velike Britanije; FCI ga uvršča med bulterierje, The Royal Kennel Club pa piše, da je bil kot samostojna različica priznan leta 1943 in da so ga vzrejali iz manjših bulterierjev, da bi ostal pod 35,5 cm (14 palcev). PetMD navaja višino 10–14 palcev (približno 25–36 cm) in težo 18–28 funtov (približno 8–13 kg); pes te velikosti doraste pri približno 9–12 mesecih (velikostni razred PetMD). The Royal Kennel Club navaja življenjsko dobo več kot 10 let, PetMD pa 11–13 let.",
        "The Royal Kennel Club ga opisuje kot pogumnega, polnega energije in igrivega, priporoča do 1 ure gibanja na dan in česanje enkrat na teden, navaja, da mu dlaka izpada, ter ga uvršča med ogrožene britanske pasme. PetMD piše, da so miniaturni bulterierji na splošno ljubeči in dobri z otroki ter prijazni družinski spremljevalci, da se ob pravilni socializaciji lahko razumejo z drugimi ljubljenčki, da potrebujejo redno gibanje in miselne izzive ter da ne uspevajo, če so dolgo sami; svetuje zgodnjo socializacijo in česanje približno enkrat na teden.",
      ],
      sources: ["S818", "S820", "S821", "S10"],
    },
    schipperke: {
      aka: "Schipperke, šiperke, siperke, mali kapitan, Little Captain",
      text: [
        "Schipperke je majhen ovčarski pes iz Belgije; FCI ga uvršča med ovčarske pse, njen standard pa ga opisuje kot volčjemu podobnega psa majhnih mer, a zelo čvrste postave, povsem črnega, z ovratnikom, grivo in »hlačkami«. Standard FCI navaja težo 3–9 kg (zaželeno povprečje 4–7 kg), PetMD pa višino 10–13 palcev (približno 25–33 cm); pes te velikosti doraste pri približno 9–12 mesecih (velikostni razred PetMD). Velika britanska raziskava (McMillan in sod. 2024) je ugotovila mediano življenjske dobe 14,2 leta, The Royal Kennel Club pa navaja več kot 12 let.",
        "Standard FCI ga opisuje kot odličnega malega čuvaja, polnega življenjske energije, zadržanega do tujcev in zelo nežnega z otroki. The Royal Kennel Club priporoča do 1 ure gibanja na dan in česanje večkrat na teden, navaja, da mu dlaka izpada in da je primeren za stanovanje, ter ga uvršča v 1. kategorijo programa Breed Watch. PetMD piše, da schipperke potrebuje dejavnosti, ki zaposlijo um in telo, da je bister, a svojeglav, da imajo nekateri močan lovski nagon, ter svetuje zgodnjo socializacijo, vsakodnevno ščetkanje zob in čiščenje ušes vsaka dva tedna; VCA svetuje česanje vsaj dvakrat na teden.",
      ],
      sources: ["S824", "S825", "S826", "S827", "S828", "S771", "S10"],
    },
    belgian_tervuren: {
      aka: "tervuren, tervueren, terv, belgijski ovčar (tervuren), Belgian Tervuren, Belgian Shepherd Dog (Tervueren)",
      text: [
        "Belgijski ovčar tervuren je dolgodlaka, plava različica belgijskega ovčarja, ovčarskega psa iz Belgije; FCI priznava eno pasmo belgijskega ovčarja s štirimi različicami. Standard FCI opisuje skladno grajenega psa, ki združuje eleganco in moč, z dolgo dlako, ki tvori ovratnik, »hlačke« in košat rep, in za tervurena dovoljuje le plavo ali sivo barvo s črnim nadihom in črno masko (prednost ima plava). Navaja višino približno 62 cm za pse in 58 cm za psice ter težo približno 25–30 kg za pse in 20–25 kg za psice; pes te velikosti doraste pri približno 12–15 mesecih (velikostni razred PetMD). The Royal Kennel Club navaja življenjsko dobo več kot 10 let, PetMD pa 12–14 let.",
        "Standard FCI opisuje belgijskega ovčarja kot pozornega in dejavnega psa, polnega energije, brez strahu ali napadalnosti. The Royal Kennel Club priporoča več kot dve uri gibanja na dan in česanje večkrat na teden, navaja, da mu dlaka izpada in da potrebuje veliko hišo z velikim vrtom, ter ga uvršča v 1. kategorijo programa Breed Watch. PetMD piše, da se tervuren tesno naveže na družino, potrebuje veliko gibanja in miselnih izzivov ter lahko poskuša »pasti« otroke in manjše živali; svetuje zgodnjo socializacijo, česanje enkrat na teden (med menjavo dlake skoraj vsak dan), čiščenje ušes vsakih en do dva tedna in kopanje vsakih štiri do šest tednov.",
      ],
      sources: ["S312", "S313", "S830", "S832", "S10"],
    },
    toy_fox_terrier: {
      aka: "toy fox terrier, amertoy, American Toy Terrier, TFT, Toy Fox Terrier",
      text: [
        "Toy fox terier je majhen ameriški terier iz skupine pritlikavih psov AKC; standard AKC opisuje uravnoteženega, atletsko grajenega pritlikavega psa s kratko, svilnato dlako, pokončnimi koničastimi uhlji in pretežno belim telesom ter trobarvno, belo-rjavkasto, belo-črno ali belo-čokoladno-rjavkasto glavo. PetMD navaja težo 4–9 funtov (okoli 1,8–4 kg) in višino 8,5–11,5 palca (okoli 21–29 cm); pes te velikosti zraste do okoli 8–12 mesecev (PetMD). PetMD in WebMD navajata življenjsko dobo 13–15 let.",
        "Standard AKC toy fox terierja opisuje kot inteligentnega, budnega, prijaznega in zvestega lastnikom. PetMD priporoča vsaj eno uro gibanja na dan, česanje enkrat ali dvakrat na teden ter zgodnjo vzgojo in socializacijo, in piše, da ima pasma še vedno močan lovski nagon. WebMD navaja, da so odlični družabniki za obzirne, predvsem starejše otroke, družinam z majhnimi otroki pa jih ne priporoča; ob dolgem samotenju lahko pokažejo ločitveno tesnobo, svetuje pa vsakodnevno umivanje zob, tedensko čiščenje ušes in mesečno striženje krempljev.",
      ],
      sources: ["S833", "S834", "S835", "S10"],
    },
    gordon_setter: {
      aka: "gordon seter, škotski seter, gordon, Gordon Setter, Black and Tan Setter",
      text: [
        "Gordonski seter je velik črno-rjav ptičar s Škotske (FCI skupina 7, ptičarji; država izvora Velika Britanija). Standard FCI ga opisuje kot elegantnega psa »galopirajočih linij« z globoko, sijočo premogovo črno dlako in kostanjevo rdečimi rjavimi oznakami; za pse navaja višino 66 cm in težo 29,5 kg, za psice 62 cm in 25,5 kg. Pes te velikosti zraste do okoli 15–18 mesecev (PetMD), Royal Kennel Club pa navaja življenjsko dobo več kot 10 let.",
        "Standard FCI gordonskega setra opisuje kot pogumnega, odprtega in prijazne, umirjene narave; PDSA kot prijazno, inteligentno pasmo, ki rada ima opravila. Royal Kennel Club priporoča več kot dve uri gibanja na dan ter veliko hišo z vrtom, PDSA pa piše, da gosto dlako potrebuje vsakodnevno česanje. PetMD svetuje, naj se pes uro pred obrokom in po njem ne giblje intenzivno, naj se mladiči zgodaj socializirajo in naj se zaradi močnega lovskega nagona posebej vadi odpoklic. WebMD priporoča vsakodnevno umivanje zob in kopanje približno enkrat na mesec ter navaja, da se z majhnimi otroki razume le zmerno dobro.",
      ],
      sources: ["S841", "S842", "S843", "S844", "S845", "S10"],
    },
    afghan_hound: {
      aka: "afganec, afgan, tazi, Afghan Hound, Afghan",
      text: [
        "Afganski hrt je visok, dolgodlak hrt iz Afganistana (FCI skupina 10, hrti; država izvora Afganistan, pod britanskim pokroviteljstvom). Standard FCI ga opisuje kot psa, ki daje vtis moči in dostojanstva ter združuje hitrost in moč, z dolgo, zelo fino dlako; dovoljuje vse barve razen merle. Za pse navaja idealno višino 68–74 cm, za psice 63–69 cm, standard AKC pa težo okoli 60 funtov (27 kg) za pse in okoli 50 funtov (23 kg) za psice. Pes te velikosti zraste do okoli 15–18 mesecev (PetMD), Royal Kennel Club pa navaja življenjsko dobo več kot 10 let.",
        "Standard FCI afganskega hrta opisuje kot dostojanstvenega in zadržanega, z nekaj ostre bojevitosti. Royal Kennel Club priporoča več kot dve uri gibanja na dan, vsakodnevno nego dlake ter veliko hišo z vrtom; PDSA piše, da dolgo, svilnato dlako potrebuje vsakodnevno česanje, da se afganski hrti ob dobri socializaciji dobro razumejo z otroki in da je zaradi močnega nagona za lovljenje potrebna previdnost ob drugih hišnih živalih. PetMD svetuje, naj po obroku vsaj eno uro počaka s sprehodom, in kopanje vsaj na teden ali dva, WebMD pa vsakodnevno umivanje zob.",
      ],
      sources: ["S849", "S850", "S851", "S852", "S853", "S854", "S10"],
    },
    australian_silky_terrier: {
      aka: "silky terier, svilnati terier, silky, Australian Silky Terrier, Silky Terrier",
      text: [
        "Avstralski svilnati terier je majhen, zelo pozoren pritlikavi terier iz Avstralije (FCI skupina 3, terierji; sekcija pritlikavi terierji), v Severni Ameriki znan kot Silky Terrier. Standard FCI zahteva ravno, fino, bleščečo dlako svilnate strukture v modri in rjavkasti barvi — sprejemljivi so vsi odtenki modre in rjavkaste, srebrna in bela pa ne — in višino 23–26 cm za pse, psice so lahko nekoliko nižje. Standardi teže ne navajajo (»v sorazmerju z višino«); PetMD in WebMD navajata okoli 10 funtov (približno 4,5 kg). Pes te velikosti zraste do okoli 8–12 mesecev (PetMD), Royal Kennel Club pa navaja življenjsko dobo več kot 12 let (PetMD in WebMD: 13–15 let).",
        "Standard FCI ga opisuje kot pogumnega in dostojanstvenega pritlikavega terierja, ki mu kot spremljevalcu ni para. Royal Kennel Club priporoča do 30 minut gibanja na dan in vsakodnevno nego dlake ter piše, da je primeren za stanovanje. PetMD piše, da se svilnati terierji ob pravilni zgodnji socializaciji dobro razumejo z drugimi hišnimi živalmi in otroki, priporoča tečaj socializacije pred 16. tednom, čiščenje ušes na dva do tri tedne ter povodec ali ograjo zaradi lovskega nagona; WebMD svetuje vsakodnevno umivanje zob in kopanje približno enkrat na mesec.",
      ],
      sources: ["S855", "S856", "S857", "S858", "S10"],
    },
    parson_russell_terrier: {
      aka: "parson jack russell terier, parson terier, parson, Parson Russell Terrier, Parson Jack Russell Terrier",
      text: [
        "Parson russell terier je delovni terier iz Velike Britanije — delaven, živahen in gibčen, prvotno vzrejen za lov na lisice (FCI skupina 3, terierji; sekcija veliki in srednji terierji). Je druga pasma kot jack russell terier: Kennel Club ga je prvič priznal leta 1990 kot parson jack russell terierja. Standard FCI zahteva belega ali pretežno belega psa z rjavimi, limonastimi ali črnimi lisami ali katero koli kombinacijo teh barv, s kocinasto, polkocinasto ali kratko dlako, in idealno višino 36 cm za pse in 33 cm za psice. PDSA navaja povprečno težo 6–8 kg. Pes te velikosti doraste pri približno 9–12 mesecih (PetMD), Royal Kennel Club pa navaja življenjsko dobo več kot 12 let (WebMD: 13 do 15 let).",
        "Standard FCI ga opisuje kot pogumnega in prijaznega. Royal Kennel Club priporoča do 1 ure gibanja na dan in česanje enkrat na teden; PDSA piše, da so ti psi polni energije, da jim najbolj ustreza 1–2 uri gibanja na dan, da se dobro razumejo z otroki, da so odlični družinski psi in da jih je treba že mlade socializirati z drugimi ljubljenčki v družini. PetMD navaja, da imajo nekateri močan lovski nagon, ter priporoča vsakodnevno ščetkanje zob, čiščenje ušes vsaka dva tedna in kopanje na dva do štiri tedne; WebMD dodaja, da ne marajo biti sami in imajo lahko ločitveno tesnobo.",
      ],
      sources: ["S864", "S865", "S866", "S867", "S868", "S10"],
    },
    wire_fox_terrier: {
      aka: "foksterier, žimavi foksterier, ostrodlaki fox terier, fox terier, Wire Fox Terrier, Fox Terrier (Wire)",
      text: [
        "Ostrodlaki foksterier je živahen in živ terier iz Velike Britanije (FCI skupina 3, terierji; sekcija veliki in srednji terierji) — ni toy fox terier. Standard FCI zahteva čvrste kosti in moč v majhnem telesu, nikoli okornem ali grobem, gosto, zelo žimasto dlako z mehkejšo podlanko, pretežno belo barvo s črnimi, črno-rjavimi ali rjavimi lisami ter višino do 39 cm za pse, psice so nekoliko manjše. Standard AKC navaja za psa v razstavni kondiciji 18 funtov, za psico približno dva funta manj, z odstopanjem enega funta (približno 7,7–8,6 kg za pse in 6,8–7,7 kg za psice). Pes te velikosti doraste pri približno 9–12 mesecih (PetMD), Royal Kennel Club pa navaja življenjsko dobo več kot 12 let (PetMD: 12–15 let).",
        "Standard FCI ga opisuje kot prijaznega, odprtega in neustrašnega. Royal Kennel Club priporoča do 1 ure gibanja na dan in česanje večkrat na teden; PDSA piše, da se foksterierji radi igrajo in raziskujejo, da so odlični družinski psi in da jih je treba česati enkrat ali dvakrat na teden. WebMD jih opisuje kot odlične spremljevalce otrok, a svetuje stalen nadzor ob majhnih otrocih; PetMD piše, da jih je treba zaradi močnega lovskega nagona skrbno nadzorovati ob malih živalih, ter priporoča dobro socializacijo mladička, vsakodnevno ščetkanje zob, kopanje približno enkrat na mesec in ročno trimanje dlake tri- do štirikrat na leto; WebMD svetuje striženje krempljev približno enkrat na mesec.",
      ],
      sources: ["S871", "S872", "S873", "S874", "S875", "S876", "S10"],
    },

    manchester_terrier: {
      aka: "manchester terier, manchester, Manchester Terrier, Manchester Terrier (Standard), Black and Tan Terrier",
      text: [
        "Manchesterski terier je kompakten, eleganten terier iz Velike Britanije (FCI skupina 3, terierji; sekcija veliki in srednji terierji) — standardne velikosti, ne toy. Standard FCI zahteva kompaktnega, elegantnega in zdravega psa s substanco, s tesno prilegajočo, gladko, kratko in svetlečo dlako izključno globoko črne in bogate mahagonijevo rjave barve, ter navaja idealno višino 41 cm za pse in 38 cm za psice. Standard kanadske kinološke zveze (CKC) navaja težo od 5,5 do 10 kg. Pes te velikosti doraste pri približno 9–12 mesecih (PetMD), PDSA pa navaja življenjsko dobo več kot 12 let (WebMD: 15 do 17 let).",
        "Standard FCI ga opisuje kot zagnanega, pozornega, veselega in športnega, preudarnega in predanega. PDSA priporoča do 1 ure gibanja na dan in piše, da je česanje enkrat na teden običajno dovolj. PetMD piše, da se manchesterski terierji dobro razumejo z otroki, še posebej če jih spoznajo kot mladički, in priporoča socializacijo mladička od prvega dne doma; zaradi zgodovine lovcev na podgane imajo lahko močan lovski nagon, zato morda niso primerni za dom s hrčki ali puščavskimi podganami. WebMD svetuje, da majhnih otrok nikoli ne puščate s psom brez nadzora, priporoča vsakodnevno ščetkanje zob in piše, da je pasma občutljiva na mraz, zato včasih potrebuje plašček ali pulover.",
      ],
      sources: ["S888", "S889", "S890", "S891", "S892", "S10"],
    },

    tibetan_terrier: {
      aka: "tibetan terier, tibet terier, Tibetan Terrier, Tibet Terrier",
      text: [
        "Tibetanski terier je čvrst, srednje velik dolgodlak pes družabnik iz Tibeta (FCI skupina 9, psi družabniki in pritlikavi psi; sekcija tibetanske pasme) — terier je le po imenu. Standard FCI zahteva pretežno kvadratno postavo, dvojno dlako z obilno, fino in dolgo krovno dlako, ki je ravna ali valovita, viseča, bogato operjena ušesa in rep, zavihan čez hrbet; dovoljena je vsaka barva razen čokoladne, jetrne in merle, psi pa merijo 36–41 cm v vihru, psice so nekoliko manjše. Standard kanadske kinološke zveze (CKC) navaja težo od 8,25 do 13,5 kg. Pes te velikosti doraste pri približno 12–15 mesecih (PetMD), PDSA pa navaja življenjsko dobo več kot 12 let (PetMD: 15–16 let).",
        "Standard FCI ga opisuje kot živahnega in dobrodušnega, odprtega, pozornega in inteligentnega, a do tujcev zadržanega. PDSA tibetanske terierje opisuje kot nežne, prijazne in ljubeče pse, ki so dobri družinski psi, priporoča približno uro gibanja na dan in piše, da je nega dlake vsakodnevna obveznost. PetMD opozarja, da lahko razvijejo ločitveno tesnobo, če so dolgo sami, in priporoča tečaj socializacije za mladička pred 16. tednom starosti; piše, da se ob nadzorovanem uvajanju lahko dobro razumejo z majhnimi otroki in drugimi psi, WebMD pa, da imajo nekateri z majhnimi otroki in drugimi psi težave. WebMD priporoča vsakodnevno ščetkanje zob.",
      ],
      sources: ["S904", "S905", "S906", "S907", "S909", "S10"],
    },

    greyhound: {
      aka: "greyhound, grejhaund, Greyhound, English Greyhound",
      text: [
        "Angleški hrt (greyhound) je velik hrt iz Velike Britanije; FCI ga uvršča v 10. skupino med kratkodlake hrte. Standard FCI opisuje močno grajenega, pokončnega psa velikodušnih proporcev, mišične moči in skladne postave, ki je inteligenten, nežen, ljubeč in umirjen, s fino, tesno prilegajočo dlako v črni, beli, rdeči, modri, plavo rjavi, bledo rjavi ali tigrasti barvi ali v kateri od teh barv z belimi lisami; navaja idealno višino 71–76\u00a0cm za pse in 68–71\u00a0cm za psice. Standard AKC navaja težo 65 do 70 funtov (okoli 29,5–31,8\u00a0kg) za pse in 60 do 65 funtov (okoli 27,2–29,5\u00a0kg) za psice. Pes te velikosti doraste pri okoli 15–18 mesecih (PetMD). Britanska študija VetCompass hrtov v veterinarski oskrbi je ugotovila mediano življenjske dobe 11,4 leta; PDSA navaja življenjsko dobo več kot 10 let.",
        "PDSA pravi, da angleški hrti niso pretirano energični: potrebujejo okoli uro gibanja na dan, raje kot dolge sprehode pa imajo nekaj dobrih tekov; njihovo kratko dlako je treba negovati enkrat na teden. Če so kot mladički pravilno socializirani, so lahko dobri družinski psi, a imajo močan nagon za lovljenje — PetMD pravi, da zaradi zelo močnega lovskega nagona niso primerni za dom z mačkami ali drugimi malimi ljubljenčki. WebMD priporoča vsakodnevno ščetkanje zob in opozarja, da so hrti brez izolacijske podlanke lahko občutljivi na skrajne temperature.",
      ],
      sources: ["S912", "S913", "S914", "S916", "S917", "S918", "S920", "S10"],
    },

    xoloitzcuintli: {
      aka: "xoloitzcuintli, xoloitzcuintle, xolo, šolo, mehiški goli, Mexican Hairless Dog, Xoloitzcuintli",
      text: [
        "Mehiški goli pes (xoloitzcuintli) je starodavna primitivna pasma iz Mehike; FCI ga uvršča v 5. skupino med primitivne tipe. Standard FCI opisuje tihega in mirnega psa, veselega, pozornega in inteligentnega, ki ni nikoli napadalen, v dveh različicah, ki se razlikujeta le po dlaki in zobeh: goli z gladko golo kožo in dlakavi s kratko, ravno dlako. Pasma ima tri velikosti — 25–35\u00a0cm, 35–45\u00a0cm in 46–60\u00a0cm v višini vihra — ter barve črno, črnikasto sivo, skrilasto sivo, temno sivo, rdečkasto, jetrno rjavo, bronasto ali svetlo zlato; zaželena je enobarvna temna koža. WebMD navaja težo 10 do 15 funtov za najmanjše, 15 do 30 za srednje in 30 do 55 funtov za standardne pse (okoli 4,5–24,9\u00a0kg za vse velikosti). Pes standardne velikosti doraste pri okoli 12–15 mesecih (PetMD). PetMD in WebMD navajata življenjsko dobo 13–18 let.",
        "PetMD pravi, da mehiški goli psi potrebujejo okoli 20 minut gibanja na dan. Gola koža potrebuje nego: PetMD svetuje pasjo kremo za sončenje pred vsakim izhodom (nikoli kreme za ljudi), VCA pa pravi, da jim najbolj ustreza toplo podnebje in da v hladnejšem vremenu potrebujejo pulover. WebMD ga opisuje kot dobrega družinskega psa za družine z otroki in priporoča ščetkanje zob dva- do trikrat na teden; PetMD dodaja, da je treba stike z otroki vedno nadzorovati, da je treba mladička socializirati, da ne postane nezaupljiv do novih ljudi, in da ima pasma močan lovski nagon do manjših živali.",
      ],
      sources: ["S923", "S924", "S926", "S927", "S928", "S10"],
    },

    spinone_italiano: {
      aka: "spinone, spinone italiano, italijanski spinone, italijanski ostrodlaki pticar, Italian Spinone, Spinone Italiano",
      text: [
        "Italijanski ostrodlaki ptičar (spinone) je italijanski ptičar; FCI ga uvršča v 7. skupino med celinske ptičarje tipa grifon. Standard FCI opisuje trdno grajenega, robustnega in krepkega psa z močnimi kostmi in ostro dlako — po naravi družabnega, krotkega in potrpežljivega ter izkušenega lovca na vsakem terenu. Barve so čisto bela, bela z oranžnimi lisami, oranžno lisasta, bela z rjavimi lisami in rjavo lisasta. Standard FCI navaja višino 60–70\u00a0cm za pse in 58–65\u00a0cm za psice ter težo 32–37\u00a0kg za pse in 28–30\u00a0kg za psice. Pes te velikosti doraste pri okoli 15–18 mesecih (PetMD). PDSA navaja življenjsko dobo več kot 10 let, PetMD 10–12 let.",
        "PDSA ga opisuje kot energično pasmo, ki potrebuje idealno več kot 2 uri gibanja na dan, gosto in delno ostro dlako pa je treba doma česati 2- do 3-krat na teden. WebMD priporoča striženje krempljev enkrat na teden in vsakodnevno ščetkanje zob, pravi, da se praviloma dobro razume z drugimi psi in otroki, in opozarja, da se pes, ki je dolgo sam, rad spravi v težave. PetMD svetuje zgodnjo socializacijo mladička, zunaj povodec ali ograjen prostor ter da pes eno uro pred obrokom in po njem ne teče, ker obstaja nevarnost napihnjenosti.",
      ],
      sources: ["S935", "S936", "S937", "S938", "S10"],
    },

    pointer: {
      aka: "pointer, angleski pointer, English Pointer, Pointer",
      text: [
        "Angleški pointer je britanski ptičar; FCI ga uvršča v 7. skupino med britanske in irske ptičarje in seterje. Standard FCI opisuje simetričnega, dobro grajenega psa z obrisom mehkih lokov, močnega, a gibkega, pozornega ter prijazne, umirjene narave, s fino, kratko, trdo in izrazito svetlečo dlako. Običajne barve so limonasto-bela, oranžno-bela, rjavo-bela in črno-bela. Standard FCI navaja višino 63–69\u00a0cm za pse in 61–66\u00a0cm za psice, standard UKC pa delovno težo 55–75 funtov (približno 25–34\u00a0kg) za pse in 44–65 funtov (približno 20–29,5\u00a0kg) za psice. Pes te velikosti doraste pri okoli 15–18 mesecih (PetMD). PDSA navaja življenjsko dobo več kot 12 let, PetMD 10–12 let.",
        "PDSA piše, da so pointerji zelo energični in potrebujejo idealno več kot 2 uri gibanja na dan, aktivne lastnike in dobro izurjen odpoklic, kratko dlako pa je treba česati le enkrat na teden. PetMD svetuje ograjeno dvorišče, da pes ne odtava, in opozarja, da je lahko nevaren za domače ptice; WebMD priporoča vsakodnevno ščetkanje zob in pravi, da se ne razume najbolje z majhnimi otroki. PDSA dodaja, da se ob pravi socializaciji v mladosti, kot pri vseh pasmah, dobro vključi v družinsko življenje.",
      ],
      sources: ["S943", "S944", "S945", "S946", "S947", "S10"],
    },

    welsh_terrier: {
      aka: "valižanski terier, valizanski terier, velški terier, welsh terier, welshie, Welsh Terrier",
      text: [
        "Valižanski terier je terier iz Velike Britanije; FCI ga uvršča v 3. skupino med velike in srednje velike terierje. Standard FCI opisuje urejenega, delavnega, uravnoteženega in čvrstega psa z žičnato, trdo, zelo tesno in bogato dlako — ljubečega, ubogljivega in lahko vodljivega, veselega in redko plašnega. Je črn z rjavimi oznakami ali črno-sivkast z rjavimi oznakami. Standard FCI navaja višino do 39\u00a0cm in težo 9–9,5\u00a0kg (20–21 funtov). Pes te velikosti doraste pri okoli 9–12 mesecih (PetMD). Royal Kennel Club in PDSA navajata življenjsko dobo več kot 12 let, PetMD 12–15 let.",
        "Royal Kennel Club piše, da valižanski terier potrebuje do 1 ure gibanja na dan in česanje večkrat na teden; PDSA navaja okoli uro gibanja na dan in česanje dva- do trikrat na teden ter ga opisuje kot igrivega, prijaznega psa, ki ima rad otroke in je odličen družinski pes. PetMD opozarja na močan lovski nagon — manjše živali lahko lovi — in svetuje povodec ali ograjen prostor zunaj ter socializacijo in šolanje že od mladih nog.",
      ],
      sources: ["S955", "S956", "S957", "S958", "S10"],
    },

    american_hairless_terrier: {
      aka: "ameriški goli terier, ameriski goli terier, goli terier, AHT, American Hairless Terrier",
      text: [
        "Ameriški goli terier je majhen do srednje velik, gladko mišičast in živahen terier iz ZDA, ki ga Ameriški kinološki klub (AKC) uvršča v skupino terierjev; FCI ga ne priznava. Standard pasme opisuje energičnega, budnega, radovednega in inteligentnega psa z ušesi v obliki črke V in naravnim repom, ki ga nikoli ne krajšajo. Pasma ima dve različici: golo, brez dlake razen brkov ter dlak na obrveh in gobčku, in kratkodlako z gladko dlako. Standard navaja idealno višino 12–16 palcev (30–41\u00a0cm); PetMD navaja težo 12–28 funtov (5,4–12,7\u00a0kg) in življenjsko dobo 14–16 let, pes te velikosti pa doraste pri okoli 9–12 mesecih (PetMD).",
        "Dogs NSW navaja okoli 20 minut gibanja na dan, PetMD pa piše, da sta redno gibanje in miselni izzivi za to pasmo nujna; opisuje jo kot odlično družbo za igro z otroki, z nadzorom ob majhnih otrocih. Gola koža potrebuje nego: pasemski klub piše, da sta krema za sončenje ali zaščitno oblačilo nujna, da se pes ne opeče, PetMD svetuje pulover v mrazu in redno kopanje, najbolje vsak teden, WebMD svetuje vsakodnevno ščetkanje zob, pasemski klub pa tedensko striženje krempljev. Pasemski klub opozarja tudi na močan lovski nagon.",
      ],
      sources: ["S967", "S971", "S972", "S973", "S977", "S10"],
    },

    tibetan_spaniel: {
      aka: "tibetanski španjel, tibetanski spanjel, Tibbie, Tibetan Spaniel",
      text: [
        "Tibetanski španjel je majhen, živahen in buden pes družabnik iz Tibeta (Kitajska), ki ga FCI uvršča med pse družabnike, v sekcijo tibetanskih pasem, z Veliko Britanijo kot državo pokroviteljico pasme. Standard FCI ga opisuje kot veselega in samozavestnega, zelo inteligentnega in zadržanega do tujcev, budnega, zvestega, a samostojnega; telo je nekoliko daljše od višine, dlaka svilnata in srednje dolga, ušesa poraščena z resicami, košat rep pa zavihan čez hrbet. Dovoljene so vse barve razen merle. Standard navaja višino okoli 25,4 cm in idealno težo 4,1–6,8 kg; pes te velikosti doraste pri približno 9–12 mesecih (PetMD). V veliki britanski raziskavi (McMillan in sodelavci, 2024) je bil med najdlje živečimi pasmami, z mediano 15,2 leta; PDSA navaja življenjsko dobo več kot 12 let.",
        "PDSA piše, da tibetanski španjeli potrebujejo okoli uro gibanja na dan, se radi pridružijo družinskim igram, se navadno dobro razumejo z vsemi in so dobri družinski psi, za nego dlake pa navadno zadošča česanje dvakrat na teden. WebMD piše, da so nagnjeni k ločitveni tesnobi in se bolje ujamejo z družinami s starejšimi otroki, da potrebujejo varno ograjeno dvorišče in se v vročem vremenu lahko pregrejejo; svetuje vsakodnevno ščetkanje zob, pregled ušes vsaj enkrat na teden, mesečni pregled krempljev in kopanje približno enkrat na mesec.",
      ],
      sources: ["S980", "S981", "S982", "S771", "S10"],
    },
    black_russian_terrier: {
      aka: "ruski črni terier, ruski crni terier, črni ruski terier, ruski terier, Black Russian Terrier, Russian Black Terrier",
      text: [
        "Ruski črni terier je velik, robusten in zelo atletski delovni pes iz Rusije, ki ga FCI uvršča med pinče in šnavcerje. Standard FCI ga opisuje kot dostojanstvenega, samozavestnega in obvladanega, prijaznega, nezahtevnega, pametnega in družabnega; ima grobo, gosto dvojno dlako z bujnimi obrvmi, brki in brado. Dovoljeni sta le črna barva in črna s posameznimi sivimi dlakami. Standard navaja za samce 72–76 cm in 50–60 kg, za samice 68–72 cm in 45–50 kg; pes te velikosti doseže odraslo težo navadno pri 18–24 mesecih. Royal Kennel Club navaja življenjsko dobo več kot 10 let.",
        "Royal Kennel Club navaja več kot 2 uri gibanja in česanje vsak dan, veliko hišo z vrtom ter dlako, ki ne izpada. PetMD piše, da je pasma predana družini in se z otroki lahko dobro razume pod nadzorom, da je zgodnja in dosledna socializacija pomembna ter da se je treba zaradi nevarnosti zasuka želodca izogibati napornemu gibanju tik pred obrokom in po njem. VCA navaja kot najprimernejše starejše otroke in priporoča striženje pri frizerju vsakih šest do osem tednov.",
      ],
      sources: ["S985", "S986", "S989", "S990", "S10"],
    },

    neapolitan_mastiff: {
      aka: "napolitanski mastif, neapeljski mastif, mastino napoletano, mastino, Neapolitan Mastiff, Neo",
      text: [
        "Napolitanski mastif (Mastino Napoletano) je velik, težak in masiven čuvaj iz Italije, ki ga FCI uvršča v 2. skupino med molose tipa doge. Standard FCI ga opisuje kot mirnega in zvestega, ne napadalnega, s kratko, trdo in gosto dlako ter debelo, ohlapno kožo, ki zlasti na glavi tvori številne gube in nagubanosti. Zaželene barve so siva, svinčeno siva in črna, pa tudi rjava, plava in temno plava. Standard navaja za samce 65–75 cm in 60–70 kg, za samice 60–68 cm in 50–60 kg; pes te velikosti doseže odraslo težo navadno pri 18–24 mesecih. Royal Kennel Club in PDSA navajata življenjsko dobo manj kot 10 let, PetMD le 7–9 let.",
        "Royal Kennel Club navaja do 1 uro gibanja na dan, česanje enkrat na teden, dlako, ki izpada, ter veliko hišo z vrtom; pasmo uvršča v 3. kategorijo programa Breed Watch, PDSA pa piše, da se zaradi odvečne kože na obrazu pojavljajo težave z vekami, kot sta entropij in ektropij. PDSA napolitanske mastife opisuje kot zveste, predane pse, ki uživajo v družinskem življenju, in poudarja, da je treba kožne gube čistiti vsak dan. PetMD piše, da se odlično razumejo z družinami in otroki, a jih ne smemo pustiti samih z majhnim otrokom, da se močno slinijo in da sta socializacija in učenje s pozitivno spodbudo pomembna od malih nog.",
      ],
      sources: ["S993", "S994", "S995", "S996", "S10"],
    },

    norfolk_terrier: {
      aka: "norfolk terier, norfolški terier, norfolk, Norfolk Terrier",
      text: [
        "Norfolk terier je eden najmanjših terierjev in prihaja iz Velike Britanije; FCI ga uvršča v 3. skupino med male terierje. Standard FCI ga opisuje kot nizkega, živahnega, kompaktnega in močnega psička, »vraga« za svojo velikost, ljubeznive narave, pozornega in neustrašnega, s trdo, žimasto, ravno dlako ter srednje velikimi ušesi v obliki črke V, ki visijo naprej tik ob licih; barve so vsi odtenki rdeče, pšenično rumena, črno-rjava ali sivkasta (grizzle). Standard navaja idealno višino 25 cm, teže pa ne; standard UKC navaja 11 do 12 funtov (približno 5–5,4 kg), PDSA pa 5–5,5 kg. Pes te velikosti doseže odraslo težo navadno pri 9–12 mesecih. Royal Kennel Club navaja življenjsko dobo več kot 10 let, Woodgreen pa 12–15 let.",
        "Royal Kennel Club navaja do 1 uro gibanja na dan, česanje večkrat na teden in dlako, ki izpada, ter piše, da lahko pasma živi v stanovanju; uvršča jo v 1. kategorijo programa Breed Watch in ne navaja priporočenih zdravstvenih pregledov pred vzrejo. PDSA piše, da je žimasto dlako treba česati nekajkrat na teden in trimati tri- do štirikrat na leto ter da norfolki radi kopljejo. Woodgreen piše, da so nežni in potrpežljivi z otroki, vedno pod nadzorom, da ne marajo biti dolgo sami, da znajo pobegniti in potrebujejo ograjo, skozi katero ne morejo uiti, ter da imajo močan lovski nagon, zato manjše živali, kot so kunci ali morski prašički, ob njih morda niso varne.",
      ],
      sources: ["S1010", "S1011", "S1012", "S1013", "S1016", "S10"],
    },
    belgian_sheepdog: {
      aka: "groenendael, grunendal, belgijski ovčar, belgijski ovčar (groenendael), Belgian Sheepdog, Belgian Shepherd Groenendael",
      text: [
        "Belgijski ovčar groenendael je dolgodlaka, črna različica belgijskega ovčarja, ovčarskega psa iz Belgije; FCI priznava eno pasmo belgijskega ovčarja s štirimi različicami in jo uvršča v 1. skupino med ovčarske pse. Standard FCI opisuje skladno grajenega psa, ki združuje eleganco in moč, z razmeroma majhnimi, visoko nasajenimi pokončnimi ušesi in dolgo, gladko dlako, ki je okrog vratu in na prsih daljša; za groenendaela dovoljuje le enotno črno barvo. Navaja višino približno 62 cm za pse in 58 cm za psice ter težo približno 25–30 kg za pse in 20–25 kg za psice; pes te velikosti doraste pri približno 12–15 mesecih (velikostni razred PetMD). The Royal Kennel Club navaja življenjsko dobo več kot 10 let, PetMD in WebMD pa 12–14 let.",
        "The Royal Kennel Club ga opisuje kot pozornega, previdnega in zelo inteligentnega psa, ki rad dela, priporoča več kot dve uri gibanja na dan in česanje večkrat na teden, navaja, da mu dlaka izpada in da potrebuje veliko hišo z velikim vrtom, ter ga uvršča v 1. kategorijo programa Breed Watch. PetMD piše, da se belgijski ovčar tesno naveže na svoje ljudi, potrebuje veliko gibanja in miselnih izzivov ter lahko poskuša »pasti« otroke in mačke; svetuje zgodnjo socializacijo, česanje enkrat na teden in čiščenje ušes enkrat do dvakrat na mesec. WebMD navaja, da potrebuje skoraj dve uri gibanja na dan, da ni primeren za ljudi, ki so dolge ure zdoma, ter svetuje vsakodnevno ščetkanje zob in kopanje enkrat na mesec.",
      ],
      sources: ["S312", "S313", "S1019", "S1020", "S1021", "S10"],
    },
    bracco_italiano: {
      aka: "bracco, braco, italijanski pticar, Bracco Italiano, Italian Pointer, Italian Pointing Dog",
      text: [
        "Italijanski ptičar (bracco italiano) je ptičar iz Italije; FCI ga uvršča v 7. skupino med celinske ptičarje tipa »braque«. Standard FCI opisuje močnega, skladno grajenega psa mogočnega videza s kratko, gosto in svetlečo dlako ter dolgimi uhlji, ki sežejo do konice nosu; dovoljuje belo barvo, belo z oranžnimi ali jantarnimi lisami, belo z rjavimi lisami ter oranžno in rjavo lisasto (roan) barvo. Navaja višino 58–67 cm za pse in 55–62 cm za psice ter težo 25–40 kg, odvisno od velikosti; pes te velikosti doraste pri približno 15–18 mesecih (velikostni razred PetMD). The Royal Kennel Club navaja življenjsko dobo manj kot 10 let, PetMD 10–14 let, ameriški klub pasme (Bracco Italiano Club of America) pa mediano 11 let.",
        "The Royal Kennel Club priporoča več kot dve uri gibanja na dan in česanje enkrat na teden, navaja, da mu dlaka izpada in da potrebuje veliko hišo z velikim vrtom na podeželju, ter ga uvršča v 1. kategorijo programa Breed Watch. PetMD ga opisuje kot igrivega, inteligentnega, nežnega in ljubečega psa, ki se praviloma dobro razume z drugimi psi in z otroki, rad je blizu svojih ljudi in morda ni primeren za družino, ki je pogosto zdoma; svetuje zgodnjo socializacijo, česanje enkrat na teden in manj gibanja tik pred obrokom in po njem zaradi nevarnosti napenjanja (zasuka želodca). Ameriški klub pasme vzrediteljem svetuje pregled kolkov, komolcev, oči in ledvic staršev.",
      ],
      sources: ["S1023", "S1024", "S1027", "S1028", "S10"],
    },
    german_pinscher: {
      aka: "pinč, srednji pinč, nemski pinc, German Pinscher, Deutscher Pinscher, Standard Pinscher",
      text: [
        "Nemški pinč (Deutscher Pinscher) je čuvaj in družabni pes iz Nemčije ter prednik dobermana in pritlikavega pinča; FCI ga uvršča v 2. skupino med pinče in šnavcerje. Standard FCI opisuje gladkodlakega, srednje velikega, elegantnega psa kvadratne postave in ponosne drže, živahnega, samozavestnega in uravnovešenega značaja, z naravnimi povešenimi uhlji v obliki črke V in naravnim repom; dovoljuje le enobarvno jelenje rdečo do temno rdečerjavo ter lakasto črno barvo z rdečimi ali rjavimi oznakami. Navaja višino 45–50 cm in težo 14–20 kg za pse in psice; pes te velikosti doraste pri približno 12–15 mesecih (velikostni razred PetMD). The Royal Kennel Club navaja življenjsko dobo več kot 10 let, PetMD in WebMD pa 12–14 let.",
        "The Royal Kennel Club priporoča do eno uro gibanja na dan in česanje enkrat na teden, navaja, da mu dlaka izpada, da se dobro vklopi v družinsko življenje in da mu zadošča manjša hiša z majhnim ali srednje velikim vrtom, ter ga uvršča v 1. kategorijo programa Breed Watch. PetMD piše, da je nemški pinč ob dobri vzgoji in socializaciji lahko dober z otroki, a vedno pod nadzorom, da ima močan lovski nagon, potrebuje ograjeno dvorišče in vsak dan miselne izzive; svetuje dosledno socializacijo od mladička, česanje in čiščenje ušes enkrat na teden ter kopanje približno vsakih šest do osem tednov. WebMD piše, da je primeren za izkušenega lastnika in da mu je treba kremplje striči enkrat na mesec.",
      ],
      sources: ["S1030", "S1031", "S1032", "S1033", "S10"],
    },
    bedlington_terrier: {
      aka: "bedlington, bedlingtonski terier, Bedlington Terrier",
      text: [
        "Bedlington terier je terier iz Velike Britanije, imenovan po rudarskem mestu Bedlington v Northumberlandu; FCI ga uvršča v 3. skupino med velike in srednje velike terierje. Standard FCI opisuje gracioznega, gibkega in mišičastega psa, dobre narave, ljubečega in dostojanstvenega, živahnega in samozavestnega, z zelo značilno gosto, mehko dlako, ki stoji stran od kože, in bujnim, skoraj belim čopom na glavi; dovoljuje modro, jetrno rjavo ali peščeno barvo, s porjavelimi oznakami ali brez njih. Navaja višino okoli 41 cm in težo 8,2–10,4 kg; pes te velikosti doraste pri približno 9–12 mesecih (velikostni razred PetMD). Britanska raziskava iz leta 2024, ki jo povzema Dogs Trust, navaja mediano življenjske dobe 13,7 leta, PDSA pa več kot 10 let.",
        "PDSA priporoča vsaj eno uro gibanja na dan in piše, da bedlingtonu dlaka ne izpada močno, da je lahko potrpežljiv in strpen do otrok (vedno pod nadzorom), da ima zelo močan lovski nagon in naj ne bo sam več kot štiri ure; med boleznimi navaja bakrovo toksikozo, dedno kopičenje bakra v jetrih, za klasičen videz pa obisk pri pasjem frizerju približno vsakih šest tednov. Woodgreen svetuje česanje dva- do trikrat na teden in povsem ograjen vrt ter piše, da ni primeren za stanovanje. PetMD piše, da je primeren za družine s starejšimi otroki in da mladiček potrebuje dosledno socializacijo; WebMD svetuje vsakodnevno ščetkanje zob.",
      ],
      sources: ["S1035", "S1037", "S1038", "S1040", "S1041", "S123", "S10"],
    },
    kerry_blue_terrier: {
      aka: "kerry blue, kerry, Kerry Blue Terrier",
      text: [
        "Kerry blue terier je terier z Irske; FCI ga uvršča v 3. skupino med velike in srednje velike terierje. Standard FCI ga opisuje kot pokončnega, čvrsto grajenega, mišičastega psa s terierskim značajem in mehko, bogato, valovito dlako, ki je lahko modra v kateremkoli odtenku, s temnejšimi črnimi deli ali brez njih. Standard FCI navaja težo 15–18 kg za pse (psice so sorazmerno lažje) in višino 45,5–49,5 cm za pse ter 44,5–48 cm za psice; pes te velikosti doraste pri približno 12–15 mesecih (velikostni razred PetMD). WebMD navaja življenjsko dobo 12–15 let, VCA pa 10–12 let.",
        "PetMD priporoča približno uro gibanja na dan in piše, da je kerry čudovit pes za družine, ki zmorejo njegovo nego in gibanje, da je družaben in lahko razvije ločitveno tesnobo, če je dolgo sam, ter da lahko lovi manjše živali. Priporoča vsakodnevno ščetkanje zob, čiščenje ušes vsaka dva do štiri tedne, kopanje približno enkrat na mesec in obisk pasjega frizerja približno vsakih šest tednov. WebMD piše, da so kerryji ljubeči, dobri z otroki in se zlahka učijo, da njihova dlaka zelo malo izpada in da jih morajo lastniki socializirati; VCA priporoča česanje vsak drugi dan.",
      ],
      sources: ["S1043", "S1046", "S1047", "S1048", "S10"],
    },    irish_terrier: {
      aka: "Irish Terrier",
      text: [
        "Irski terier je terier z Irske; FCI ga uvršča v 3. skupino med velike in srednje velike terierje. Standard FCI ga opisuje kot dejavnega, živahnega, gibčnega in žilavega psa elegantne, hitre postave z gosto, žičasto dlako enotne barve – rdeče, rdeče pšenične ali rumeno rdeče. Standard FCI navaja težo 12,25 kg za pse in 11,4 kg za psice ter višino približno 45,5 cm; pes te velikosti doraste pri približno 12–15 mesecih (velikostni razred PetMD). Royal Kennel Club in PDSA navajata življenjsko dobo več kot 12 let, PetMD pa 13–15 let.",
        "Royal Kennel Club priporoča do ene ure gibanja na dan in česanje večkrat na teden; PDSA piše, da imajo irski terierji veliko energije, da jih je treba česati dvakrat ali trikrat na teden ter da sta socializacija in šolanje v mladosti zelo pomembna. Woodgreen piše, da so lahko odlični družinski psi, nežni in ljubeči do otrok v svojem domu, da njihov močan lovski nagon sprožijo manjše živali, da je treba oči, ušesa in usta pregledati vsak teden ter da jim mnogi lastniki dajo dlako ostriči približno vsaka dva meseca. WebMD priporoča vsakodnevno ščetkanje zob.",
      ],
      sources: ["S1051", "S1053", "S1055", "S1056", "S1057", "S1058", "S10"],
    },
    bluetick_coonhound: {
      aka: "Bluetick Coonhound, bluetick, blue tick coonhound, coonhound",
      text: [
        "Bluetick coonhound je gonič, ki izvira iz Združenih držav Amerike. Standard pasme, ki ga objavlja Dogs NSW, ga opisuje kot hitrega, mišičastega goniča s čvrstim, kompaktnim telesom in sijočo dlako: temno modro, gosto pegasto telo s črnimi lisami, pretežno črno glavo in ušesi, z rjavimi oznakami ali brez njih. Psi tehtajo 55–80 funtov (približno 25–36 kg) in merijo 56–69 cm, psice tehtajo 45–65 funtov (približno 20–30 kg) in merijo 53–64 cm; pes te velikosti doraste pri približno 15–18 mesecih (velikostni razred PetMD). PetMD navaja povprečno življenjsko dobo 11–12 let.",
        "Dogs NSW priporoča približno 40 minut gibanja na dan in piše, da je treba psa nadzorovati ob mačkah in drugih manjših živalih. PetMD piše, da bluetick coonhound vsak dan potrebuje veliko miselnih izzivov in gibanja, da sta povodec in dobro ograjen vrt nujna, ker vztrajno sledi vonju, da je morda primernejši za starejše otroke in izkušene lastnike, da je glasnejši od povprečja in da njegovo kratko dlako zadostuje česati enkrat na teden.",
      ],
      sources: ["S1061", "S1060", "S10"],
    },
    welsh_springer_spaniel: {
      aka: "velški springer, velski springer spanjel, Welsh Springer Spaniel, Welsh Springer, Welshie",
      text: [
        "Velški springer španjel je pes za dviganje divjadi iz Velike Britanije; FCI ga uvršča v 8. skupino med pse za dviganje divjadi. Standard FCI ga opisuje kot skladnega, kompaktnega psa, ki ni visokonog in je zgrajen za vzdržljivost in trdo delo, z ravno, gladko, svilnato dlako samo rdeče-bele barve ter z močnim, veselim in zelo dejavnim značajem prijazne narave. Standard FCI navaja višino približno 48 cm za pse in 46 cm za psice; PetMD navaja težo 35–55 funtov (približno 16–25 kg), pes te velikosti pa doraste pri približno 12–15 mesecih (velikostni razred PetMD). Velika britanska raziskava iz leta 2024 (McMillan in sodelavci, v tabeli Dogs Trust) navaja mediano pričakovane življenjske dobe 14,0 leta; Royal Kennel Club navaja več kot 10 let.",
        "Royal Kennel Club priporoča več kot dve uri gibanja na dan in česanje večkrat na teden ter navaja, da mu izpada dlaka. VCA piše, da nega dlake ni zahtevna in zadostuje česanje enkrat ali dvakrat na teden. PetMD piše, da so velški springerji ljubeči, zvesti in umirjeni družinski psi, da jih je zaradi močnega lovskega nagona treba vedno imeti na povodcu ali na varno ograjenem prostoru in da ne sodijo v dom z malimi živalmi ter da sta zgodnja socializacija in dosledno šolanje še posebej pomembna. WebMD piše, da so dobri z otroki, in priporoča vsakodnevno ščetkanje zob ter kopanje in striženje krempljev enkrat na mesec.",
      ],
      sources: ["S1062", "S1064", "S1065", "S1066", "S1067", "S123", "S10"],
    },
    smooth_fox_terrier: {
      aka: "foksterier, gladkodlaki fox terier, kratkodlaki foksterier, fox terier, Smooth Fox Terrier, Fox Terrier (Smooth)",
      text: [
        "Gladkodlaki foksterier je živahen in živ terier iz Velike Britanije (FCI skupina 3, terierji; sekcija veliki in srednji terierji) — gladkodlaki brat ostrodlakega foksterierja, ne toy fox terier. Standard FCI zahteva čvrste kosti in moč v majhnem telesu, nikoli okornem ali grobem, ravno, gladko, trdo in gosto dlako, pretežno belo barvo — povsem belo ali belo z rjavimi, črno-rjavimi ali črnimi lisami — ter višino do 39 cm za pse, psice so nekoliko manjše. Standard FCI navaja težo 7,5–8 kg za pse in 7–7,5 kg za psice. Pes te velikosti doraste pri približno 9–12 mesecih (PetMD), Dogs Trust pa navaja življenjsko dobo običajno več kot 12 let (PetMD: 10–13 let).",
        "Standard FCI ga opisuje kot prijaznega, odprtega in neustrašnega. PDSA priporoča vsaj 1 uro gibanja na dan, WebMD 1 do 2 uri. PetMD piše, da se gladkodlaki foksterierji dobro razumejo z otroki, da so idealni družinski psi in da jim kljub kratki dlaki zmerno izpada dlaka, priporoča česanje enkrat na teden in poudarja zgodnjo socializacijo z drugimi psi in mačkami; WebMD jih opisuje kot odlične spremljevalce otrok, a svetuje nadzor ob igri z otroki, opozarja na močan lovski nagon ter priporoča vsakodnevno ščetkanje zob in tedenski pregled ušes.",
      ],
      sources: ["S1070", "S873", "S1071", "S1072", "S1075", "S10"],
    },
    bearded_collie: {
      aka: "bearded collie, beardie, bradati collie, Bearded Collie, Highland Collie",
      text: [
        "Bradati koli je vitek, dejaven ovčarski pes iz Velike Britanije; FCI ga uvršča v skupino 1 med ovčarske pse. Standard FCI opisuje močno grajenega psa, ki ne sme delovati pretežko, z bistrim, radovednim izrazom in kosmato dvojno dlako — mehko, gosto podlanko pod ravno, trdo krovno dlako, ki je ne smemo striči — v skrilasto sivi, rdečkasto plavi, črni, modri, vseh odtenkih sive, rjavi ali peščeni barvi, z belimi lisami ali brez njih, nikoli marmorirano (merle). Standard FCI navaja višino 53–56 cm za pse in 51–53 cm za psice, teže pa ne; PDSA navaja povprečno težo 20–25 kg, pes te velikosti pa doraste pri približno 12–15 mesecih (velikostni razred PetMD). Velika britanska raziskava iz leta 2024 (McMillan in sod., v tabeli Dogs Trust) navaja mediano življenjske dobe 13,9 leta; Royal Kennel Club navaja več kot 12 let.",
        "Royal Kennel Club priporoča do 1 uro gibanja na dan in česanje vsak dan, navaja, da mu izpada dlaka, in da mu ustreza velika hiša z velikim vrtom. PDSA ga opisuje kot nežnega, ljubkega in veselega psa ter odličnega družinskega psa, a opozarja, da zaradi močnega ovčarskega nagona doma rad »pase« odrasle in otroke. PetMD piše, da je nežen z otroki, vendar mora biti vsako druženje otrok in psa pod nadzorom, priporoča vsakodnevno česanje in socializacijo mladička od prvega dne doma. WebMD piše, da je družaben in lahko postane tesnoben, če je dolgo sam, da potrebuje telesno in miselno zaposlitev ter da ni hipoalergen.",
      ],
      sources: ["S1076", "S1078", "S1079", "S1081", "S1082", "S123", "S10"],
    },
    saluki: {
      aka: "perzijski hrt, saluki hrt, Saluki, Persian Greyhound, Gazelle Hound",
      text: [
        "Saluki je vitek in zelo hiter hrt z Bližnjega vzhoda; FCI ga uvršča v skupino 10 med dolgodlake in resaste hrte, pod pokroviteljstvom FCI. Standard FCI opisuje psa, ki daje vtis gracioznosti in skladnosti, velike hitrosti in vzdržljivosti, z gladko, mehko in svilnato dlako — pri resasti različici z resami na uhljih, nogah, zadnji strani stegen in repu — ter dovoljuje vse barve in njihove kombinacije, tigrasta (brindle) pa ni zaželena. Standard FCI navaja povprečno višino 58–71 cm (psice so sorazmerno manjše), teže pa ne; PDSA navaja povprečno težo 16–29,5 kg in povprečno življenjsko dobo več kot 10 let. Kot velik pes navadno doraste pri 15–18 mesecih (PetMD).",
        "PDSA piše, da saluki potrebuje več kot dve uri gibanja na dan, najbolje v ograjenem prostoru, saj ima močan lovski nagon in ga ni vedno lahko odpoklicati; WebMD svetuje, naj bo vedno na povodcu in za visoko ograjo. PetMD priporoča hitro česanje enkrat ali dvakrat na teden in piše, da saluki ne mara biti ves dan sam in da se lahko pri njem razvije ločitvena tesnoba; WebMD priporoča vsakodnevno ščetkanje zob. PetMD piše, da ni najbolj primeren za otroke, ker ima rad miren in tih dom, WebMD, da je bolje v družinah s starejšimi otroki, PDSA pa opozarja, naj imajo lastniki njegov lovski nagon v mislih tudi ob drugih živalih v domu.",
      ],
      sources: ["S1085", "S1086", "S1087", "S1088", "S10"],
    },
    barbet: {
      aka: "francoski vodni pes, Barbet, French Water Dog",
      text: [
        "Barbet je srednje velik francoski vodni pes, vzrejen za lov na vodne ptice; FCI ga uvršča v skupino 8 med vodne pse. Standard FCI opisuje gosto, volnato, dolgo in kodrasto dlako, ki v naravnem stanju pokriva vse telo in pod gobcem tvori brado — po njej je pasma dobila ime — ter dovoljuje enobarvno črno, sivo, rjavo, plavo rjavo, svetlo plavo rjavo, belo ali bolj ali manj lisasto barvo. Standard FCI navaja višino 58–65 cm za pse in 53–61 cm za psice, teže pa ne; WebMD navaja 18–27 kg za pse in 13,5–23 kg za psice ter povprečno življenjsko dobo več kot 10 let, pri čemer mnogi psi živijo 12 do 14 let (PetMD: 12–15 let). Kot srednje velik pes navadno doraste pri 12–15 mesecih (PetMD).",
        "PetMD priporoča vsaj uro gibanja na dan in po navedbah kluba pasme česanje dvakrat do trikrat na teden, da se dlaka ne sprijemlje; WebMD priporoča ščetkanje zob vsak dan ali vsak drugi dan in opozarja, da se barbet zaradi gostega kožuha hitro pregreje, zato ni dober spremljevalec pri teku. PetMD in WebMD ga opisujeta kot prijaznega, mirnega psa, ki se dobro razume z otroki in drugimi živalmi, mu ne izpada veliko dlake in ne mara biti dolgo sam; PetMD piše, da mladiči barbeta potrebujejo dobro socializacijo.",
      ],
      sources: ["S1094", "S1095", "S1096", "S10"],
    },
    icelandic_sheepdog: {
      aka: "islandski špic, islandski ovcar, Icelandic Sheepdog, Íslenskur Fjárhundur",
      text: [
        "Islandski ovčar je nordijski pastirski špic, nekoliko manjši od srednje velikega, čvrst, s pokončnimi ušesi in zavitim repom; FCI ga uvršča v skupino 5 med nordijske čuvaje in pastirske pse, z Islandijo kot državo izvora. Standard FCI opisuje gosto, izjemno odporno dvojno dlako v več barvah, vedno z belimi oznakami, in navaja idealno višino 46 cm za pse in 42 cm za psice, teže pa ne; WebMD navaja 11,3–13,6 kg (25 do 30 funtov) in povprečno življenjsko dobo 12 do 14 let (tudi PetMD: 12–14 let). Kot pes te velikosti navadno doraste pri 12–15 mesecih (PetMD).",
        "Dogs NSW navaja približno 40 minut gibanja na dan, WebMD pa piše, da pasma potrebuje zmerno gibanje vsak dan in je primerna za aktivno družino. PetMD priporoča česanje vsaj enkrat na teden in pregled ušes enkrat na mesec; WebMD priporoča ščetkanje zob vsak dan in kopanje vsakih 4 do 6 tednov. WebMD ga opisuje kot ljubečega družinskega psa, ki je potrpežljiv z otroki in je lahko nesrečen, če je pogosto dolgo sam; PetMD piše, da mu dlaka izpada vse leto, da lahko veliko laja in da je treba mladiče socializirati že od malega. Zaradi pastirskega nagona lovi avtomobile in druge premikajoče se predmete (WebMD), AKC pa poudarja, da je varna ograja nujna, da ne pobegne z vrta.",
      ],
      sources: ["S1100", "S1101", "S1102", "S1104", "S1106", "S10"],
    },


    finnish_lapphund: {
      aka: "finski laponski pes, finski lapphund, laponski pes, lapinkoira, suomenlapinkoira, Finnish Lapphund, Finnish Lapponian Dog",
      text: [
        "Finski laponski pes (Suomenlapinkoira) je pastirski pes in čuvaj s Finske, ki so ga nekoč uporabljali pri reji severnih jelenov; FCI ga uvršča v 5. skupino med nordijske čuvaje in pastirske pse. Standard FCI ga opisuje kot manjšega od srednje velikega, inteligentnega, pogumnega, mirnega in vodljivega, prijaznega in zvestega, z bogato, dolgo in trdo krovno dlako ter mehko, gosto podlanko; dovoljene so vse barve. Standard navaja idealno višino 49 cm za samce in 44 cm za samice z odstopanjem 3 cm, teže pa ne; PetMD in WebMD navajata 33–53 funtov (približno 15–24 kg), pes te velikosti pa doseže odraslo težo navadno pri 12–15 mesecih. Royal Kennel Club navaja življenjsko dobo več kot 12 let, PetMD in WebMD 12–15 let.",
        "Royal Kennel Club navaja do 1 uro gibanja na dan, česanje enkrat na teden, dlako, ki izpada, ter manjšo hišo z majhnim ali srednje velikim vrtom; pasmo uvršča v 1. kategorijo programa Breed Watch. WebMD piše, da se finski laponski psi dobro razumejo z otroki, ker so družinski spremljevalci, in da jim je treba kremplje striči enkrat na mesec. PetMD piše, da hrepenijo po družbi, da radi lajajo, da jih je dovolj kopati enkrat na mesec in da se, če so socializirani kot mladički, razumejo z ljudmi vseh starosti; med težavami, ki jih je dobro poznati, navaja displazijo kolkov in komolcev ter progresivno atrofijo mrežnice.",
      ],
      sources: ["S1003", "S1004", "S1006", "S1007", "S10"],
    },

    norwegian_elkhound: {
      aka: "norveški losovec, norveski losovec, losovec, norveški elkhund, elkhound, Norwegian Elkhound, Norsk Elghund Grå",
      text: [
        "Norveški losovec je siv nordijski lovski špic z Norveške, vzrejen za lov na lose; FCI ga uvršča v 5. skupino med nordijske lovske pse. Standard FCI opisuje tipičnega špica — čvrstega, kratkega in kvadratne postave, z majhnimi pokončnimi ušesi, repom, tesno zavitim čez hrbet, in gosto, grobo dlako srednje dolžine — ki je neustrašen, energičen in pogumen. Siva v različnih odtenkih je edina barva, ki jo standard dovoljuje. Standard FCI navaja idealno višino 52\u00a0cm za pse in 49\u00a0cm za psice, standard AKC pa težo okoli 55 funtov (25\u00a0kg) za pse in okoli 48 funtov (22\u00a0kg) za psice. Pes te velikosti doraste pri okoli 12–15 mesecih (PetMD), PetMD in WebMD pa navajata življenjsko dobo 12–15 let.",
        "PetMD priporoča uro gibanja na dan in piše, da pasma potrebuje miselne izzive prav toliko kot telesno gibanje; z otroki vseh starosti se razume odlično, če so stiki pod nadzorom, in je čudovit družinski pes, če je kot mladiček socializiran in zgodaj šolan. PetMD svetuje varno ograjen prostor ali povodec zunaj, opozarja, da mu močno izpada dlaka in da se zaradi gostega kožuha hitro pregreje; WebMD svetuje, da dlako vsak dan češete vsaj dve minuti in mu vsak dan ščetkate zobe.",
      ],
      sources: ["S960", "S961", "S963", "S964", "S10"],
    },

    mudi: {
      aka: "mudi, madžarski mudi, madzarski mudi, Hungarian Mudi",
      text: [
        "Mudi je madžarski ovčarski pes; FCI ga uvršča v 1. skupino med ovčarje. Standard FCI opisuje srednje velikega psa s klinasto glavo, pokončnimi ušesi in hrbtno linijo, ki se spušča proti zadku, z gosto, svetlečo, valovito ali rahlo kodrasto dlako — zelo učljivega, živahnega, pogumnega, budnega in delavnega. Barve so črna, bela, rumenorjava, pepelnata (modra), rjava, pepelnato rjava in cifra (marmorirana). Standard FCI navaja višino 41–47\u00a0cm za pse in 38–44\u00a0cm za psice, PetMD pa težo 18–29 funtov (približno 8–13\u00a0kg). Pes te velikosti doraste pri okoli 12–15 mesecih (PetMD). Royal Kennel Club navaja življenjsko dobo več kot 10 let, PetMD 12–14 let.",
        "Royal Kennel Club piše, da mudi potrebuje do 1 ure gibanja na dan in česanje enkrat na teden, da je zvest in ljubeč do svoje družine ter potrebuje izziv za svojo energijo in inteligenco — najbolje se znajde pri izkušenem lastniku, ki mu da spodbudo, red in nalogo. PetMD ga opisuje kot pametnega, samostojnega in glasnega psa ter piše, da morajo mladički že zgodaj spoznavati otroke, druge živali in nove ljudi.",
      ],
      sources: ["S949", "S950", "S952", "S10"],
    },

    lhasa_apso: {
      aka: "Lhasa Apso, lhasa, apso, lasa apso, tibetanski pes",
      text: [
        "Lhasa apso je majhen spremljevalni pes iz Tibeta; The Royal Kennel Club piše, da so ga sprva imeli tibetanski menihi kot spremljevalca in čuvaja. Je majhen pes z dolgo dlako; VCA navaja višino 10–11 palcev (približno 25–28 cm) in težo 13–15 funtov (približno 6–7 kg); pes te velikosti doraste pri približno 9–12 mesecih (PetMD), The Royal Kennel Club pa navaja življenjsko dobo več kot 12 let.",
        "The Royal Kennel Club priporoča do 1 ure gibanja na dan in česanje vsak dan, navaja, da mu dlaka ne izpada in da je primeren za stanovanje, ter ga uvršča v 1. kategorijo programa Breed Watch. PDSA piše, da se lhasa apsi ob pravi socializaciji v mladičkovi dobi dobro razumejo z otroki in drugimi ljubljenčki v gospodinjstvu ter da so do tujcev nekoliko bolj zadržani; WebMD svetuje kopanje vsaj enkrat na dva tedna, striženje krempljev vsake 3 do 4 tedne in čim bolj redno ščetkanje zob.",
      ],
      sources: ["S740", "S741", "S742", "S743", "S10"],
    },
    coton_de_tulear: {
      aka: "coton, cotonček, coton de tuléar, Coton de Tulear, kraljevi pes",
      text: [
        "Coton de tulear izvira z Madagaskarja, pokroviteljica pasme je Francija; FCI ga uvršča med bišone in sorodne pasme. Standard FCI ga opisuje kot majhnega dolgodlakega psa za družbo z belo dlako, mehko kot bombaž, okroglimi temnimi očmi in živahnim, bistrim izrazom, veselega in stabilnega značaja ter zelo družabnega z ljudmi in drugimi psi. Za samce navaja višino 26–28 cm in težo 4–6 kg, za samice 23–25 cm in 3,5–5 kg; osnovna barva je bela. Pes te velikosti doraste pri približno 8–12 mesecih (PetMD); Royal Kennel Club navaja življenjsko dobo več kot 12 let.",
        "Royal Kennel Club priporoča do 30 minut gibanja na dan in navaja, da mu ustreza stanovanje, da mu dlaka skoraj ne izpada in da potrebuje česanje vsak dan. PDSA ga opisuje kot zvestega in ljubečega psa, ki uživa v družinskem življenju in je odličen družinski pes. PetMD navaja, da se ob pravilnem uvajanju dobro razume z otroki in drugimi ljubljenčki, da lahko razvije ločitveno tesnobo, če ostane sam več kot nekaj ur, ter priporoča pregled ušes vsaj enkrat na teden in kopanje približno enkrat na mesec.",
      ],
      sources: ["S10", "S721", "S722", "S724", "S725", "S726"],
    },
    chow_chow: {
      aka: "Chow chow, čau-čau, čau, Chow-Chow",
      text: [
        "Čau čau je kompakten špic levjega videza s Kitajske z gosto, štrlečo dlako ene same barve: črne, rdeče, modre, plave, kremaste ali bele (standard FCI). Standard FCI navaja višino 48–56 cm za pse in 46–51 cm za psice; PDSA navaja povprečno težo 20–30 kg. Pes te velikosti doraste pri približno 15–18 mesecih (PetMD); PDSA navaja življenjsko dobo manj kot 10 let, PetMD pa osem do 12 let.",
        "PDSA piše, da potrebuje vsaj eno uro gibanja na dan, česanje vsak dan in premor med hranjenjem in gibanjem. Opisuje zveste pse, ki so v pravem domu lahko odlični družinski psi, najbolje pri izkušenih lastnikih; z majhnimi otroki pasme ne priporoča, opozarja pa tudi na močan lovski nagon, na to, da težko prenaša samoto, in na socializacijo že od malega. PetMD dodaja, da se zaradi goste dlake in kratkega gobčka hitreje pregreje.",
      ],
      sources: ["S696", "S700", "S701", "S10"],
    },
    old_english_sheepdog: {
      aka: "Old English Sheepdog, bobtail, bobtejl",
      text: [
        "Staroangleški ovčar (bobtail) je velik, močan ovčarski pes iz Velike Britanije kvadratne postave, z bogato, grobo in kosmato dlako: telo je sivo, prošarano ali modro, glava, vrat in prednji del pa beli (standard FCI). Standard FCI navaja višino od 61 cm naprej za pse in od 56 cm naprej za psice; PDSA navaja povprečno višino 56–61 cm in povprečno težo 27–30 kg. Pes te velikosti doraste pri približno 15–18 mesecih (PetMD); PDSA navaja življenjsko dobo več kot 10 let, PetMD pa 10–12 let.",
        "PDSA piše, da potrebuje vsaj dve uri gibanja na dan, razdeljeni na več sprehodov, da dolgo dlako češemo vsak dan, pri pasjem frizerju pa jo skrajšamo približno vsakih šest tednov. Opiše ga kot sproščenega družinskega psa, ki se bolje znajde v družinah s starejšimi otroki, lahko trpi zaradi ločitvene tesnobe, če ostane sam, ima močan pastirski in lovski nagon, med obrokom in gibanjem pa svetuje premor.",
      ],
      sources: ["S704", "S705", "S706", "S10"],
    },
    pekingese: {
      aka: "Pekingese, pekinez, pekinški pes, peke",
      text: [
        "Pekinezer je majhen pes za družbo s Kitajske, levjega videza, z zmerno dolgo, ravno dlako in grivo okoli vratu. Standard FCI navaja idealno težo največ 5 kg za pse in 5,4 kg za psice; PDSA navaja povprečno težo 5 kg in višino 15–22 cm. Pes te velikosti doraste pri približno 8–12 mesecih (PetMD); PDSA navaja življenjsko dobo več kot 12 let, PetMD pa 12–14 let.",
        "PDSA priporoča vsaj pol ure gibanja na dan, a brez pretiravanja, ker mu kratek gobček lahko otežuje dihanje, ob vročih dneh pa naj se ne giblje. Piše, da dolgo dlako češemo vsak dan, da mu dlaka močno izpada, zlasti spomladi in jeseni, da gube na obrazu lahko vodijo v vnetje kožnih gub, da se bolje znajde z odraslimi ali starejšimi otroki, da lahko trpi zaradi ločitvene tesnobe, če ostane sam, in da ga moramo socializirati že od malega. PetMD svetuje ščetkanje zob vsak dan, čiščenje ušes na teden ali dva in obisk pasjega frizerja vsakih šest do osem tednov za dolgo dlako.",
      ],
      sources: ["S690", "S693", "S694", "S10"],
    },
    anatolian_shepherd_dog: {
      aka: "Anatolian Shepherd Dog, anatolski pastirski pes, kangal, kangalski ovčar",
      text: [
        "Anatolski ovčar je velik, močno grajen pes čuvaj čred iz Turčije; FCI turškega pastirskega psa opisuje kot kangala (Kangal Shepherd Dog) — enobarvnega, od plave do volčje sive barve s črno masko, visokega 72–78 cm (psi) in 65–73 cm (psice). Ameriški standard pasme navaja 110–150 funtov (približno 50–68 kg) za pse in 80–120 funtov (približno 36–54 kg) za psice. Pes te velikosti doraste pri približno 18–24 mesecih (PetMD); The Royal Kennel Club navaja življenjsko dobo več kot 10 let, WebMD pa povprečno 11 do 13 let.",
        "The Royal Kennel Club priporoča več kot 2 uri gibanja na dan in česanje večkrat na teden, navaja, da mu izpada dlaka in da potrebuje veliko hišo z velikim vrtom na podeželju, ter ga uvršča v 1. kategorijo programa Breed Watch. PetMD piše, da je anatolski ovčar morda najbolj primeren za dom brez majhnih otrok, da se mladički, ki jih zgodaj seznanimo z drugimi ljubljenčki, z njimi običajno razumejo, da je zgodnja socializacija ključna, da dlako zunaj menjave dvakrat na leto češemo enkrat na teden in da se je okoli obrokov treba izogibati gibanju.",
      ],
      sources: ["S682", "S685", "S686", "S687", "S688", "S10"],
    },
    irish_setter: {
      aka: "Irish Setter, irski rdeči seter, rdeči seter, seter",
      text: [
        "Irski seter (Irish Red Setter) je vitek, atletski ptičar iz Irske, vzrejen za iskanje divjadi na prostranem terenu. Standard FCI opisuje eno samo barvo — bogato kostanjevo brez sledi črne — in višino 58–67 cm za pse ter 55–62 cm za psice; ameriški standard pasme kot idealno navaja okoli 70 funtov (približno 32 kg) za psa in 60 funtov (približno 27 kg) za psico. Pes te velikosti doraste pri približno 15–18 mesecih (PetMD), The Royal Kennel Club pa navaja življenjsko dobo več kot 10 let.",
        "The Royal Kennel Club priporoča več kot 2 uri gibanja na dan in česanje večkrat na teden, navaja, da mu izpada dlaka in da potrebuje veliko hišo z velikim vrtom, ter ga uvršča v 1. kategorijo programa Breed Watch. PDSA ga opisuje kot zelo prijaznega in ljubečega psa, ki se dobro razume z otroki in drugimi ljubljenčki, in svetuje česanje 2- do 3-krat na teden; PetMD priporoča tedenski pregled in čiščenje ušes ter piše, da irski setri potrebujejo veliko človeške družbe.",
      ],
      sources: ["S675", "S676", "S678", "S680", "S10"],
    },
    brussels_griffon: {
      aka: "Brussels Griffon, Griffon Bruxellois, grifon",
      text: [
        "Bruseljski grifon (Griffon Bruxellois) je majhen pes družnik iz Belgije s kratkim, ploščatim obrazom. Standard FCI opisuje rdečo, naravno trdo, rahlo valovito dlako in težo 3,5–6 kg; britanski The Royal Kennel Club, ki vodi grobodlako in gladkodlako različico, ga opisuje kot pametnega malega psa s terierskim značajem. Pes te velikosti doraste pri približno 8–12 mesecih (PetMD), The Royal Kennel Club pa navaja življenjsko dobo več kot 12 let (PetMD: 12–15 let).",
        "The Royal Kennel Club priporoča do 30 minut gibanja na dan in česanje večkrat na teden, navaja, da mu izpada dlaka in da je primeren za stanovanje, ter ga uvršča v 2. kategorijo programa Breed Watch. PetMD ga opisuje kot ploskoobraznega (brahicefalnega) psa, ki slabo prenaša vroče in vlažno vreme, svetuje čiščenje kožnih gub na obrazu približno enkrat na teden in vsakodnevno ščetkanje zob ter piše, da se bruseljski grifoni ob nadzoru dobro razumejo z otroki in drugimi ljubljenčki, ne marajo pa dolgo ostajati sami.",
      ],
      sources: ["S669", "S670", "S672", "S10"],
    },
    rat_terrier: {
      aka: "rattie, ameriški rat terier, terier za podgane, Rat Terrier",
      text: [
        "Rat terier je majhen ameriški terier v dveh velikostih — miniaturni in standardni — s kratko, tesno prilegajočo, gladko in svetlečo dlako. Standard pasme dovoljuje višino do 18 palcev (46 cm) v vihru, PetMD pa za obe velikosti navaja težo 10–25 funtov (okoli 4,5–11 kg); pes te velikosti zraste do okoli 9–12 mesecev (PetMD). VCA navaja življenjsko dobo 12–16 let, PetMD 12–18 let.",
        "Ameriški klub rat terierjev navaja, da so rat terierji dobri z otroki, še posebej če odraščajo z njimi, in da gredo v stanovanje, a potrebujejo vsaj 30 minut gibanja na dan. PetMD piše, da potrebujejo veliko telesnih in miselnih izzivov, ne marajo biti dolgo sami in jim dlaka rahlo izpada vse leto; VCA svetuje česanje enkrat na teden in opozarja, da morda niso primerni za dom z malimi ljubljenčki, še posebej z glodavci.",
      ],
      sources: ["S650", "S648", "S10", "S647"],
    },
    shar_pei: {
      aka: "šar pej, sharpei, shar pei, kitajski šarpej, Chinese Shar-Pei",
      text: [
        "Šarpej (v ZDA »Chinese Shar-Pei«) je dejaven, kompakten, kvadratno grajen srednje velik pes s Kitajske s kratko, trdo, ščetinasto dlako ene barve (katerekoli razen bele), z gubami na glavi in vihru ter širokim gobcem. Standard Royal Kennel Cluba navaja višino 46–51 cm, PDSA pa težo 20–27 kg; pes te velikosti zraste do okoli 12–15 mesecev (PetMD). Royal Kennel Club in PDSA navajata življenjsko dobo več kot 10 let, študija VetCompass pri psih v Veliki Britaniji pa je ugotovila mediano 7,3 leta.",
        "Royal Kennel Club priporoča do eno uro gibanja na dan in česanje enkrat na teden ter pasmo uvršča v 2. kategorijo programa Breed Watch zaradi težav z vekami in kožnimi gubami. PDSA šarpeje opisuje kot zveste, vdane družinske pse, ki so najboljši z izkušenimi lastniki in starejšimi otroki, opozarja na močan lovski nagon do manjših živali ter svetuje, naj bodo kožne gube čiste in suhe in naj med obrokom in gibanjem mine nekaj časa.",
      ],
      sources: ["S665", "S660", "S10", "S664", "S667", "S666"],
    },
    border_collie: {
      text: [
        "Border collie je srednje velik ovčarski pes iz Velike Britanije, grajen za vzdržljivost in trdo delo. Standard pasme ga opisuje kot vnetega, pozornega, odzivnega in inteligentnega psa, ki ni niti plašen niti napadalen.",
        "Kinološke zveze in veterinarji se strinjajo predvsem v enem: to je pasma z zelo veliko energije. Vsak dan potrebuje več kot dve uri gibanja in veliko miselnih izzivov. Če se dolgočasi ali se premalo giblje, si delo poišče sam – grize, kar doseže, ali pri igri „pase“ otroke.",
      ],
      sources: ["S1", "S2", "S4", "S5", "S7"],
    },
    labrador_retriever: {
      aka: "labradorski prinašalec, Labrador Retriever",
      text: [
        "Labradorec (labradorski prinašalec) je velik, močno grajen lovski pes iz Velike Britanije, vzrejen za prinašanje. Standard ga opisuje kot dobrovoljnega, prijaznega in prilagodljivega spremljevalca, ki rad ugodi in obožuje vodo. Dlaka je kratka in gosta, črna, rumena ali jetrno rjava (čokoladna).",
        "Britanske dobrodelne organizacije ga opisujejo kot družinskega psa, ki se ob dobri socializaciji naveže na vso družino. Je zelo aktiven in zelo rad je: priboljški pomagajo pri šolanju, a se labradorci tudi hitro zredijo.",
      ],
      sources: ["S48", "S49", "S50", "S53", "S59"],
    },
    golden_retriever: {
      aka: "Golden Retriever",
      text: [
        "Zlati prinašalec je velik lovski pes iz Velike Britanije z ravno ali valovito dlako v odtenkih zlate ali kremne barve. Standard ga opisuje kot ubogljivega in inteligentnega psa, ki je prijazen, družaben in samozavesten.",
        "Britanske dobrodelne organizacije ga opisujejo kot odličnega psa za aktivno družino, ki je lahko tudi dober prvi pes. Viri pa jasno povedo, kaj to pomeni: vsaj dve uri gibanja na dan, krtačenje večkrat na teden in dlako, ki močno izpada.",
      ],
      sources: ["S63", "S64", "S65", "S66", "S68", "S69"],
    },
    french_bulldog: {
      aka: "French Bulldog, frenchie",
      text: [
        "Francoski buldog je majhen, čvrst pes za družbo iz Francije s kratko, gladko dlako in pokončnimi „netopirskimi“ ušesi. Standard ga opisuje kot družabnega, živahnega in igrivega psa, britanske dobrodelne organizacije pa kot sproščenega in prilagodljivega psa, ki se praviloma dobro razume z otroki – zato je priljubljen družinski pes.",
        "Potrebuje največ eno uro gibanja na dan in je primeren za stanovanje. Vsi viri pa opozarjajo na ploščat obraz: francoski buldog lahko težje diha in se hitro pregreje, zlasti v toplem vremenu, zato potrebuje senco, vodo in mirne sprehode. PDSA družinam svetuje, naj razmislijo tudi o posvojitvi odraslega francoskega buldoga.",
      ],
      sources: ["S76", "S78", "S79", "S81", "S82"],
    },
    german_shepherd: {
      aka: "German Shepherd, alzaški ovčar",
      text: [
        "Nemški ovčar je velik, močan ovčarski pes iz Nemčije s pokončnimi ušesi in gosto dvojno dlako, kratko ali dolgo. Standard ga opisuje kot uravnoteženega, samozavestnega psa z močnimi živci, The Royal Kennel Club pa kot vsestranskega delovnega in službenega psa, znanega po pogumu in inteligenci.",
        "Potrebuje vsaj dve uri gibanja na dan, primeren je za veliko hišo z vrtom in mu močno izpada dlaka. Britanske dobrodelne organizacije pišejo, da so nekateri lahko odlični družinski psi, ob majhnih otrocih pa naj bodo vedno pod nadzorom. The Royal Kennel Club vzrediteljem svetuje, naj psom pred paritvijo pregledajo kolke in komolce, in pri pasmi opozarja na obliko zadnjih nog.",
      ],
      sources: ["S95", "S97", "S99", "S100"],
    },
    cavalier_king_charles_spaniel: {
      aka: "Cavalier King Charles Spaniel, kavalir",
      text: [
        "Kavalir King Charles španjel je majhen pritlikavi španjel iz Velike Britanije z dolgimi, pernatimi ušesi in dolgo, svilnato dlako v štirih barvah: blenheim, rubinasta, črno-rjava in tribarvna. Standard ga opisuje kot živahnega, gracioznega psa z nežnim izrazom – športnega, ljubečega, prijaznega in neustrašnega.",
        "Potrebuje okoli eno uro gibanja na dan, lahko živi v stanovanju in velja za dobrega z otroki, a naj bo igra pod nadzorom in ne mara biti sam. Dlako je treba česati večkrat na teden. Britanski viri kot glavni zdravstveni težavi navajajo bolezen srčne zaklopke in bolečo bolezen hrbtenjače, povezano z obliko lobanje, zato vzrediteljem svetujejo pregled srca in MRI psov.",
      ],
      sources: ["S103", "S105", "S106", "S108", "S110"],
    },
    beagle: {
      aka: "beagle",
      text: [
        "Bigl je majhen gonič iz Velike Britanije, vzrejen za lov na zajce po sledi. Standard ga opisuje kot čvrstega, kompaktnega, veselega goniča – pogumnega, živahnega in pozornega, prijaznega, brez napadalnosti in plašnosti – s kratko, gosto dlako v barvah goničev, na primer tribarvno, rjavo-belo ali limonasto-belo, in vedno z belo konico repa.",
        "Potrebuje do približno eno uro gibanja na dan in se, če ga od mladega dobro socializirate, zelo dobro znajde v družini, a naj bo ob otrocih pod nadzorom in naj ne ostaja sam, ker takrat laja in lahko grize stvari. Kratko dlako je dovolj krtačiti enkrat na teden, a izpada. Šolanje začnite zgodaj in z nagradami. Britanski veterinarji pri biglih najpogosteje zabeležijo prekomerno težo in bolezni zob, zato pazite na obroke in zobe.",
      ],
      sources: ["S111", "S113", "S115", "S116"],
    },
    standard_poodle: {
      aka: "pudelj, veliki pudelj, standardni pudelj",
      text: [
        "Veliki pudelj je največji od štirih velikosti pudljev, pes za družbo iz Francije, ki izhaja iz evropskih psov za lov na race. Standard ga opisuje kot elegantnega, uravnoteženega psa ponosne drže – zvestega, veselega in dobrodušnega, učljivega – z bogato, kodrasto dlako ene same barve: črne, bele, rjave, sive ali plave (fawn).",
        "Potrebuje do približno eno uro gibanja na dan in mu ustreza velika hiša z velikim vrtom. Če ga kot mladička dobro socializirate, se z otroki in drugimi ljubljenčki praviloma dobro razume. Dlaka mu ne izpada, a zato ni hipoalergen: potrebuje vsakodnevno česanje in redno striženje pri pasjem frizerju. Znan je kot zelo ubogljiv pes, ki se dobro uči.",
      ],
      sources: ["S118", "S120", "S121", "S122"],
    },
    dachshund: {
      aka: "dachshund, teckel, jazbecar",
      text: [
        "Jazbečar je nemški lovec na jazbece in kunce, doma znan kot teckel, ki ga poznamo v več velikostih in s tremi vrstami dlake; ta stran je o standardni velikosti s kratko, gladko dlako. Standard ga opisuje kot psa, ki je glede na višino zmerno dolg, brez pretiravanja – zvestega, vsestranskega in dobrodušnega; inteligentnega, živahnega in pogumnega – z gosto, kratko, gladko dlako rdeče barve ali črne oziroma čokoladne s porjavelimi oznakami.",
        "Potrebuje do približno eno uro gibanja na dan, razdeljeno na nekaj sprehodov s časom za vohanje, in mu ustreza majhna hiša. Ljudi ima rad in se z otroki vseh starosti praviloma dobro razume, vedno pod nadzorom; zaradi močnega lovskega nagona pa ga ne priporočajo k manjšim ljubljenčkom, sam doma pa ne zdrži dobro. Zaradi dolgega hrbta in kratkih nog je nagnjen k zdrsu diska, zato naj ne skače; vzrediteljem svetujejo pregled hrbtenice pred parjenjem.",
      ],
      sources: ["S124", "S125", "S126", "S127", "S129"],
    },
    australian_shepherd: {
      aka: "aussie, avstralski ovcar",
      text: [
        "Avstralski ovčar je kljub imenu ameriška pasma – inteligenten delovni pes z močnim pastirskim in čuvajskim nagonom. Standard ga opisuje kot uravnoteženega psa srednje velikosti, nekoliko daljšega kot visokega, dobrodušnega in ob prvem srečanju včasih zadržanega, s srednje dolgo, ravno do valovito dlako modre merle, črne, rdeče merle ali rdeče barve, z belimi in porjavelimi oznakami ali brez njih.",
        "Potrebuje več kot dve uri gibanja na dan in miselne izzive, kot so igre z ugankami in šolanje, ustreza pa mu velika hiša z velikim vrtom na podeželju. V pravem domu je lahko res dober družinski pes, a zaradi močnega pastirskega nagona rad „pase“ otroke, zato ga ne priporočajo družinam z manjšimi otroki. Sam doma ne zdrži rad, dlako pa je treba ščetkati nekajkrat na teden.",
      ],
      sources: ["S131", "S133", "S134"],
    },
    havanese: {
      aka: "havanez, bichon havanais, havanski bison",
      text: [
        "Havanski bišon je majhen pes iz družine bišonov in nacionalni pes Kube. Standard ga opisuje kot čvrstega malega psa nizkih nog z zelo dolgo, mehko, ravno ali valovito dlako, ki je ne strižemo, in z repom, nošenim visoko čez hrbet. Je plave, črne, havansko rjave, tobačne, rdečerjave in redko bele barve, z lisami in žganimi oznakami ali brez njih.",
        "Standard ga opisuje kot ljubečega, igrivega in celo malo klovna, ki ima rad otroke in se z njimi neutrudno igra; britanski viri pravijo, da je ob pravi socializaciji odličen družinski pes in da se hitro uči. Potrebuje okoli 30 minut gibanja na dan, lahko živi v stanovanju in mu dlaka ne izpada – dolgo dlako pa je treba česati vsak dan, da se ne zavozla.",
      ],
      sources: ["S136", "S138", "S140"],
    },
    west_highland_white_terrier: {
      aka: "westie, west highland white terrier",
      text: [
        "Zahodnoškotski beli terier ali westie je majhen terier iz Velike Britanije. Standard ga opisuje kot čvrsto grajenega malega psa z globokimi prsmi, ravnim hrbtom in trdo dvojno dlako, dolgo približno 5\u00a0cm, z majhnimi pokončnimi koničastimi ušesi in temnimi očmi pod gostimi obrvmi. Edina barva, ki jo standard dovoljuje, je bela.",
        "Standard ga opisuje kot pozornega, veselega, pogumnega in samostojnega, a prijaznega psa. Britanski viri pravijo, da je ljubeč in igriv družinski pes za otroke vseh starosti, igro pa je treba vedno nadzorovati; potrebuje okoli uro gibanja na dan, lahko živi v stanovanju, dlaka mu izpada in česati ga je treba nekajkrat na teden. Zaradi lovskega nagona ne sodi k manjšim ljubljenčkom, sam pa ne ostaja rad. Koža je znana skrb: The Royal Kennel Club sodnikom naroča, naj bodo pri tej pasmi pozorni na znake vnetja kože.",
      ],
      sources: ["S142", "S144", "S146", "S147"],
    },
    bernese_mountain_dog: {
      aka: "berner, berner sennenhund, bernese mountain dog",
      text: [
        "Bernski planšarski pes je velik švicarski kmečki pes, ki so ga v kantonu Bern nekoč uporabljali kot čuvaja, vlečnega psa in psa za govedo. Standard ga opisuje kot močnega, okretnega delovnega psa s čvrstimi nogami ter dolgo, sijočo, ravno ali rahlo valovito dlako. Edina barva, ki jo standard dovoljuje, je trobarvna: globoko črna z rjavimi oznakami na licih, nad očmi, na nogah in prsih ter z belimi oznakami na glavi in prsih.",
        "Standard ga opisuje kot samozavestnega in dobrodušnega psa ter „prijaznega in vdanega družinskega psa“, ki počasi dozoreva. Britanski viri pravijo, da potrebuje do eno uro gibanja na dan, sodi v veliko hišo z velikim vrtom, dlaka mu močno izpada in česati ga je treba večkrat na teden; sam naj ne ostaja dolgo. Običajno živi manj kot deset let, britanski viri pa med zdravstvenimi skrbmi navajajo displazijo kolkov in komolcev, zasuk želodca in nekatere vrste raka.",
      ],
      sources: ["S150", "S152", "S153", "S154"],
    },
    siberian_husky: {
      aka: "haski, husky, siberian husky",
      text: [
        "Sibirski haski je srednje velik delovni vlečni pes, ki ga FCI vodi kot ameriško pasmo, The Royal Kennel Club pa ga opisuje kot najlažjega in najhitrejšega med vlečnimi psi. Standard zahteva psa, ki je hiter in lahkoten, z dvojno, srednje dolgo dlako, debelimi pokončnimi uhlji, rjavimi ali modrimi očmi (dovoljeno je tudi eno rjavo in eno modro) in košatim repom. Barve segajo od črne do čisto bele; merle in tigrasta nista dovoljeni.",
        "Standard ga opisuje kot prijaznega in nežnega, pozornega in odprtega psa. Britanski viri pravijo, da potrebuje več kot dve uri gibanja na dan, veliko hišo z velikim vrtom ter zelo varno, visoko ograjo, saj haskiji radi pobegnejo; dlaka mu močno izpada, česati ga je treba nekajkrat na teden in sam se ne znajde dobro. PDSA ga priporoča za gospodinjstva z odraslimi ali najstniki, ne za družine z manjšimi otroki, med zdravstvenimi skrbmi pa navaja displazijo kolkov, težave z očmi in epilepsijo.",
      ],
      sources: ["S158", "S160", "S162"],
    },
    rottweiler: {
      aka: "rottweiler, rottie",
      text: [
        "Rotvajler je srednje velik do velik, močan delovni pes iz Nemčije. Standard opisuje čvrstega psa, ne pretežkega in ne prelahkega, s kratko, grobo in gladko prilegajočo se dlako, srednje velikimi visečimi uhlji in temno rjavimi mandljastimi očmi. Edina dovoljena barva je črna z jasno omejenimi rjavimi (tan) oznakami na licih, gobcu, grlu, prsih in nogah; bele lise so napaka.",
        "Standard ga opisuje kot dobrodušnega, mirnega, zelo vdanega, ubogljivega in delavnega psa, The Royal Kennel Club pa pravi, da je dobro vzgojen rotvajler čudovit družinski pes. Britanski viri pravijo, da potrebuje več kot dve uri gibanja na dan, veliko hišo z velikim vrtom in izkušenega lastnika, ker je tako močan; socializirati ga je treba že od malega. PDSA ga družinam z mlajšimi otroki in dojenčki ne priporoča, z drugimi ljubljenčki pa ga nikoli ne puščajte brez nadzora. Dovolj je krtačenje enkrat na teden. Običajno živi manj kot deset let, The Royal Kennel Club pa pri pasmi spremlja obliko zadnjih nog.",
      ],
      sources: ["S166", "S168", "S169", "S171"],
    },
    bulldog: {
      aka: "bulldog, buldog, english bulldog",
      text: [
        "Angleški buldog je srednje velik pes kratke, gladke dlake iz Velike Britanije: precej čokat, nizek, širok, močan in kompakten, z razmeroma kratkim obrazom, majhnimi tankimi „rose“ uhlji in okroglimi, zelo temnimi očmi. Standard dovoljuje enobarvne pse, na primer rdeče, rumenorjave, peščene in bele, ter tigraste in pied; črna in črna z rjavim sta zelo nezaželeni. Zahteva velike, široko odprte nosnice in pravi, da so psi s težavami pri dihanju zelo nezaželeni.",
        "Standard ga opisuje kot pozornega, pogumnega, zvestega, zanesljivega in neustrašnega psa, ki je videti strog, a je ljubeč, The Royal Kennel Club pa pravi, da je zaradi značaja in zvestobe še vedno zelo priljubljen družinski pes. Britanski viri pravijo, da potrebuje do ene ure gibanja na dan, nikoli v vročini dneva, in da se ob socializaciji v mladosti dobro razume z drugimi hišnimi ljubljenčki; krtačenje je potrebno enkrat na teden, gube na obrazu pa je treba čistiti vsak dan. PDSA ga opisuje kot pasmo z zelo sploščenim obrazom, ki ima zelo verjetno resne zdravstvene težave, na primer težko dihanje, in močno priporoča razmislek o bolj zdravi pasmi, križancu ali mešančku. Običajno živi manj kot deset let.",
      ],
      sources: ["S175", "S177", "S180"],
    },
    german_shorthaired_pointer: {
      aka: "kratkodlaki ptičar, GSP, german shorthaired pointer, deutsch kurzhaar",
      text: [
        "Nemški kratkodlaki ptičar je vsestranski lovski pes iz Nemčije za delo na polju in v vodi, s kratko, gosto dlako, ki je na otip trda, širokimi ploščatimi ušesi, nastavljenimi visoko, ter temno rjavimi mandljastimi očmi. Ameriški standard dovoljuje jetrno rjavo, jetrno rjavo z belim (npr. pikasto), črno in črno z belim; rdeče, oranžne, limonaste ali rumenorjave lise in povsem bel pes so izključujoča napaka. Standard opisuje kupiran rep – PetPrep psa vedno pokaže z naravnim repom.",
        "Standard ga opisuje kot prijaznega, inteligentnega in voljnega. The Royal Kennel Club in PDSA pravita, da potrebuje več kot dve uri gibanja na dan; PDSA dodaja, da ga na sprehodu lahko odnese nagon za lovom, označevanjem in prinašanjem, zato potrebuje dober odpoklic, in da se razmeroma lahko uči. Česati ga je treba enkrat do dvakrat na teden, dlaka mu zmerno izpada. Velika britanska raziskava navaja mediano pričakovane življenjske dobe 13,4 leta.",
      ],
      sources: ["S185", "S186", "S187", "S188", "S189", "S123"],
    },
    yorkshire_terrier: {
      aka: "jorkširski terier, yorkie, jorki",
      text: [
        "Yorkshirski terier je pritlikavi terier iz Velike Britanije, ki po standardu pasme tehta do 3,2\u00a0kg, z dolgo, povsem ravno, svetlečo in svilnato dlako, ki od preče po hrbtu enakomerno pada ob obeh straneh. Standard dovoljuje eno barvo: temno jekleno modro od zatilja do repa ter bogato, svetlo zlatorjavo na glavi, prsih in nogah; majhna ušesa v obliki črke V nosi pokončno. Standard opisuje kupiran in nekupiran rep – PetPrep psa vedno pokaže z naravnim repom.",
        "Standard ga opisuje kot pozornega, inteligentnega in živahnega, a uravnovešenega. The Royal Kennel Club priporoča do 30 minut gibanja na dan in česanje vsak dan; PDSA dodaja, da rad teka, prinaša in se igra, da zna biti pri učenju precej trmast in da je zaradi zelo krhkih kosti primernejši za družine s starejšimi otroki. Velika britanska raziskava je kot najpogostejšo težavo pasme ugotovila bolezen zob, svetuje vsakodnevno nego zob, npr. ščetkanje, in navaja mediano starosti ob smrti 13,56 leta.",
      ],
      sources: ["S190", "S192", "S194", "S195", "S196"],
    },
    cane_corso: {
      aka: "italijanski cane corso, Cane Corso Italiano, korzo",
      text: [
        "Cane corso je srednje velik do velik italijanski molos, robusten in čvrst pes z nekaj elegance, nekoliko daljši kot visok. Standard opisuje kratko, svetlečo, zelo gosto dlako v črni, sivih odtenkih, plavi ali rdeči barvi s temno masko, temno pšenični ali progasti barvi; velike bele lise niso dovoljene. Po veljavnem standardu FCI so ušesa nekupirana in rep naraven – v Združenem kraljestvu je kupiranje prepovedano –, zato ga PetPrep vedno pokaže z naravnimi ušesi in repom.",
        "Standard ga opisuje kot čuvaja posesti, družine in živine, zelo okretnega in odzivnega. PDSA pravi, da je družaben in ljubeč do svojih ljudi, da potrebuje okoli dve uri gibanja na dan in zaposlitev, ker sovraži dolgčas, in da je zaradi velikosti primernejši za izkušene lastnike. Ne priporoča ga za dom z majhnimi otroki, ki bi jih lahko po nesreči podrl; primeren je za dom brez otrok ali s starejšimi otroki. Zadošča česanje enkrat na teden, a dlaka mu izpada in se rad slini. PDSA navaja povprečno življenjsko dobo manj kot deset let.",
      ],
      sources: ["S197", "S199"],
    },
    pembroke_welsh_corgi: {
      aka: "corgi, korgi, Welsh Corgi (Pembroke)",
      text: [
        "Welsh corgi pembroke je majhen pastirski pes za govedo iz Walesa, nizek, močan in čvrsto grajen, ki na majhnem prostoru deluje vzdržljivo in krepko. Standard opisuje srednje dolgo, ravno dlako z gosto podlanko v rdeči, soboljevi, plavi ali črni barvi z rjavimi oznakami, z belimi oznakami na nogah, prsih in vratu ali brez, ter pokončna ušesa. Rep so nekoč običajno kupirali; standard opisuje tudi naravni rep in PetPrep psa vedno pokaže z naravnim repom.",
        "Standard ga opisuje kot pogumnega, delavnega, odprtega in prijaznega. The Royal Kennel Club priporoča do eno uro gibanja na dan in česanje večkrat na teden; PDSA ga opisuje kot prijaznega, veselega in igrivega psa, ki rad ugaja in se razmeroma lahko uči, a lahko grize za pete otrok, ki tečejo, zato pomagata socializacija z otroki in učenje od malega. The Royal Kennel Club navaja življenjsko dobo več kot 12 let in vzrediteljem priporoča pregled kolkov staršev.",
      ],
      sources: ["S202", "S204", "S206"],
    },
    dobermann: {
      aka: "dobermann, Doberman Pinscher",
      text: [
        "Doberman je nemški spremljevalni, zaščitni in delovni pes srednje velikosti, močan in mišičast, z elegantnimi linijami in ponosno držo. Standard FCI opisuje kratko, trdo in gosto dlako, ki se tesno in gladko prilega telesu, v črni ali rjavi barvi z jasno omejenimi rjasto rdečimi oznakami; bele lise niso dovoljene. Ušesa in rep po standardu FCI ostanejo naravni in PetPrep psa vedno pokaže z naravnimi ušesi in repom.",
        "Standard ga opisuje kot prijaznega, mirnega in zelo predanega družini. The Royal Kennel Club pravi, da je zaradi zvestobe in ubogljivosti odličen družinski pes, ter priporoča več kot dve uri gibanja na dan in česanje enkrat na teden. PDSA dodaja, da je zelo energičen, da potrebuje veliko miselnega in telesnega gibanja ter zgodnjo socializacijo in da ga zaradi velikosti in moči ne priporočajo družinam z majhnimi otroki ali začetnikom. The Royal Kennel Club navaja življenjsko dobo več kot 10 let.",
      ],
      sources: ["S207", "S209", "S211"],
    },
    boxer: {
      aka: "nemški boksar, Deutscher Boxer",
      text: [
        "Boksar je nemški delovni in družinski pes srednje velikosti, kvadratne postave, z močnimi kostmi in dobro razvitimi mišicami. Standardi opisujejo kratko, svetlečo in gladko dlako v rumeni ali tigrasti barvi s črno masko; bele oznake so dovoljene, a ne smejo pokrivati več kot tretjine dlake. Gobec naj bo širok in globok, nikoli kratek, z odprtimi nosnicami. Rep so nekoč običajno kupirali; standard opisuje tudi nekupiran rep in PetPrep psa vedno pokaže z naravnimi ušesi in repom.",
        "Standard ga opisuje kot uravnovešenega, vodljivega, neustrašnega in samozavestnega. The Royal Kennel Club pravi, da je zelo priljubljen družinski spremljevalec, ter priporoča več kot dve uri gibanja na dan in česanje enkrat na teden. PDSA ga opisuje kot zelo energičnega in igrivega psa, ki ima rad družbo ljudi in lahko razvije ločitveno tesnobo, če ostaja sam, ima zelo močan lovski nagon, zaradi velikosti in živahnosti pa ga ne priporočajo za dom z mlajšimi otroki ali za začetnike; nekateri boksarji s krajšim gobčkom imajo lahko resne težave z dihanjem. The Royal Kennel Club navaja življenjsko dobo več kot 10 let.",
      ],
      sources: ["S215", "S217", "S219"],
    },
    miniature_schnauzer: {
      aka: "Zwergschnauzer, mali šnavcer",
      text: [
        "Pritlikavi šnavcer je majhen nemški družabni pes: močan, čokat in skoraj kvadraten, z ostro, žimasto in gosto dlako, košatimi obrvmi in brado. Standard FCI dovoljuje barve poper in sol, črno s srebrno, čisto črno in čisto belo; PetPrep pokaže prve tri. Rep so nekoč običajno kupirali, ušesa včasih tudi; standard FCI zahteva naraven rep in viseča ušesa, PetPrep pa psa vedno pokaže z naravnimi ušesi in repom.",
        "FCI ga uvršča med hišne in družabne pse, The Royal Kennel Club pa pravi, da je kot spremljevalec zelo priljubljen. The Royal Kennel Club priporoča do eno uro gibanja na dan in česanje večkrat na teden ter navaja, da mu dlaka ne izpada. PDSA ga opisuje kot igrivega in radovednega psa, ki se lahko dobro razume z otroki, če jih spozna zgodaj, je pri šolanju lahko trmast, česati pa ga je treba dva- do trikrat na teden in ga občasno dati ostriči ali trimati profesionalnemu frizerju. The Royal Kennel Club navaja življenjsko dobo več kot 10 let.",
      ],
      sources: ["S221", "S223", "S226"],
    },
    shih_tzu: {
      aka: "ši-cu, šicu, shih-tzu",
      text: [
        "Shih tzu je majhen družabni pes iz Tibeta; za njegov standard FCI skrbi Velika Britanija. Standardi ga opisujejo kot čvrstega psa z bogato dlako, ponosno držo in obrazom, ki spominja na krizantemo: z dolgo, gosto krovno dlako, velikimi temnimi okroglimi očmi, velikimi visečimi ušesi in bogato operjenim repom, nošenim čez hrbet. Standardi dovoljujejo veliko barv; PetPrep pokaže zlato-belo, črno-belo in jetrno-belo, nikoli pa merle. Gobček je kratek in ploščat, PDSA pa navaja težave z dihanjem zaradi krajšega obraza, zato PetPrep psa vedno nariše z zmernim obrazom in odprtimi nosnicami.",
        "FCI ga opisuje kot inteligentnega, dejavnega in budnega, prijaznega in samostojnega. The Royal Kennel Club priporoča do eno uro gibanja na dan in vsakodnevno česanje ter navaja, da je primeren tudi za stanovanje. PDSA pravi, da je shih tzu lahko dobrodušen družinski pes, če ima pravo socializacijo in šolanje, da je odlična izbira za začetnike in da ga moramo z otroki vedno nadzorovati; svetuje vsakodnevno česanje in pri večini psov striženje pri profesionalnem frizerju na šest do osem tednov. The Royal Kennel Club navaja življenjsko dobo več kot 10 let.",
      ],
      sources: ["S229", "S231", "S233"],
    },
    great_dane: {
      aka: "doga, deutsche dogge",
      text: [
        "Nemška doga je nemški velikan: standard FCI pravi, da združuje veliko, močno in skladno grajeno telo s ponosom, močjo in eleganco, z dolgo, ozko glavo, naravno visečimi ušesi in zelo kratko, gladko, svetlečo dlako. Standarda navajata rumeno in tigrasto barvo – najraje s črno masko – ter harlekin, črno in modro; PetPrep pokaže samo barve, ki jih navajata FCI in The Royal Kennel Club, nikoli merle ali mantle, in psa vedno nariše z naravnimi ušesi in repom ter tesno prilegajočimi vekami, ker The Royal Kennel Club sodnikom naroča, naj pazijo na veke, zavihane navznoter ali navzven, in na slabo grajene zadnje noge.",
        "FCI jo opisuje kot prijazno, ljubečo in vdano lastnikom, do tujcev pa je lahko zadržana. The Royal Kennel Club pravi, da je kljub velikosti čudovit družinski pes, in priporoča več kot dve uri gibanja na dan, veliko hišo z vrtom in česanje enkrat na teden. PDSA pravi, da se nemške doge rade slinijo, da imajo precej močan lovski nagon in da jih zaradi velikosti in moči ne priporoča v domu z mlajšimi otroki; svetuje premor med obrokom in gibanjem, da se prepreči zasuk želodca. The Royal Kennel Club navaja življenjsko dobo manj kot 10 let.",
      ],
      sources: ["S239", "S241", "S243"],
    },
    pomeranian: {
      aka: "pom, pritlikavi špic, nemški pritlikavi špic",
      text: [
        "Pomeranec je najmanjši špic: FCI ga vodi kot pritlikavo različico nemškega špica z višino 21\u00a0cm ± 3\u00a0cm, standard The Royal Kennel Club pa opisuje kompaktnega, kratkega psička z lisičjo glavo, majhnimi pokončnimi ušesi in repom, zavihanim čez hrbet. Dvojna dlaka ima mehko, puhasto podlanko in dolgo, ravno krovno dlako, ki okoli vratu oblikuje ovratnik. Standard dovoljuje veliko enobarvnih barv, na primer oranžno, krem, belo, črno in rjavo, nikoli pa merle; PetPrep ga riše z naravno, nepostriženo dlako.",
        "FCI njegov značaj opisuje kot družaben in vesel, standard The Royal Kennel Club pa kot odprt, živahen in inteligenten. The Royal Kennel Club priporoča do 30 minut gibanja na dan in ga uvršča v stanovanje; PDSA pravi, da je treba dvojno dlako česati dva- do trikrat na teden. AKC pravi, da pomeranec bolj ustreza družinam s starejšimi otroki, da se z drugimi ljubljenčki lahko dobro razume, če je zgodaj socializiran, in močno priporoča zgodnjo socializacijo in šolo za mladičke. The Royal Kennel Club navaja življenjsko dobo več kot 12 let.",
      ],
      sources: ["S246", "S247", "S249", "S250", "S251"],
    },
    boston_terrier: {
      aka: "boston, ameriški gentleman",
      text: [
        "Bostonski terier izvira iz Združenih držav Amerike. Standard FCI opisuje živahnega, zelo inteligentnega psa z gladko dlako, kratko glavo, kompaktnim telesom, kratkim repom in skladno postavo, tigrastega, črnega z rdečkastim odsevom („seal“) ali črnega, z enakomernimi belimi oznakami: obvezni so bel pas na gobčku, bela lisa med očmi in bele prsi, prednost ima tigrasta barva. PetPrep ga riše tigrastega z belimi oznakami, z zmernim gobčkom, odprtimi nosnicami ter naravnimi ušesi in repom.",
        "Je pasma s sploščenim obrazom (brahicefalna), zato PDSA opozarja, da z njim nikoli ne hodite na sprehod v vročini dneva, ker se hitro pregreje. The Royal Kennel Club priporoča do eno uro gibanja na dan in česanje enkrat na teden, uvršča ga v stanovanje in navaja življenjsko dobo več kot 10 let. PDSA bostonske terierje opisuje kot odlične družinske ljubljenčke, ki se ob dobri socializaciji v mladosti še posebej dobro razumejo z otroki; AKC pravi, da se dobro razumejo z otroki, ki znajo z živalmi ravnati nežno, da ne prenašajo dobro dolgega samovanja, in močno priporoča zgodnjo socializacijo in šolo za mladičke.",
      ],
      sources: ["S254", "S255", "S259", "S260"],
    },
    miniature_american_shepherd: {
      aka: "mini american, miniaturni avstralski ovčar",
      text: [
        "Mali ameriški ovčar izvira iz Združenih držav Amerike. Standard FCI opisuje majhnega pastirskega psa z močnim pastirskim in čuvajskim nagonom, inteligentnega in predvsem delovnega psa, nekoliko daljšega kot visokega, s srednje dolgo, ravno do valovito dlako, odporno proti vremenu. Barve so črna, modra merle, rdeča in rdeča merle, z belimi in rjavimi oznakami ali brez njih, oči so lahko rjave, modre, lešnikove ali jantarne. PetPrep ga riše v modri merle barvi z naravnim repom.",
        "PetMD pravi, da ima veliko energije in potrebuje vsaj eno uro gibanja na dan, najbolje dve, ter naloge, ki mu zaposlijo glavo, in da ga je treba česati nekajkrat na teden; AKC pravi, da je večji del leta dovolj česanje enkrat na teden, v času menjave dlake pa vsak dan. Po AKC je lahko odličen družinski pes, če je vzgojen in zgodaj socializiran, z otroki se navadno dobro razume, a jih lahko poskuša „pasti“; PetMD dodaja, da ga navezanost na družino lahko pripelje do ločitvene tesnobe, ko ostane sam. PetMD navaja življenjsko dobo 12 do 13 let.",
      ],
      sources: ["S265", "S267", "S269"],
    },
    chihuahua: {
      aka: "chihuahua, civava",
      text: [
        "Čivava izvira iz Mehike. Standard The Kennel Club opisuje majhnega, drobnega in čvrstega psa predrznega izraza ter veselega, živahnega in inteligentnega značaja, z zaobljeno lobanjo v obliki jabolka, zmerno kratkim, rahlo koničastim gobčkom, velikimi okroglimi očmi, ki ne izstopajo, velikimi ušesi in srpastim repom; dovoljena je vsaka barva ali kombinacija barv, nikoli pa merle, zaželena teža je 1,8–2,7\u00a0kg. The Royal Kennel Club vodi kratkodlako in dolgodlako čivavo kot dve pasmi; PetPrep riše kratkodlako čivavo rumenorjave barve z zmerno glavo.",
        "The Royal Kennel Club priporoča do 30 minut gibanja na dan in česanje enkrat na teden, primerna je za stanovanje, življenjska doba pa je več kot 12 let. PDSA piše, da so čivave tako majhne in lahke, da jih otroci radi dvigujejo, česar same ne marajo, zato so primernejše za družine z nekoliko starejšimi otroki. PDSA dodaja, da imajo kot psi spremljevalci radi družbo in potrebujejo nekoga doma ves čas, ter da jih je treba že od mladosti socializirati z veliko različnimi ljudmi, izkušnjami in kraji.",
      ],
      sources: ["S272", "S274", "S275", "S277"],
    },
    english_springer_spaniel: {
      aka: "springer španjel, springer, English Springer Spaniel",
      text: [
        "Angleški springer španjel izvira iz Velike Britanije, kjer so ga vzredili za iskanje, dvigovanje in prinašanje divjadi. Standard The Kennel Club opisuje simetrično grajenega, čvrstega, močnega, veselega in dejavnega psa – med britanskimi španjeli z najdaljšimi nogami – prijaznega, veselega in ubogljivega značaja, z dolgimi, z dlako obraslimi ušesi, temno lešnikovimi očmi ter tesno, ravno dlako, ki je odporna proti vremenu; barve so jetrno-bela ali črno-bela, obe tudi z žganimi oznakami, višina je približno 51\u00a0cm. PetPrep ga riše jetrno-belega, z naravnim repom.",
        "The Royal Kennel Club priporoča več kot 2 uri gibanja na dan in česanje večkrat na teden, življenjska doba pa je več kot 10 let. PDSA piše, da so springerji dobri družinski psi, ki se dobro razumejo z otroki in drugimi domačimi ljubljenčki, so ubogljivi in se radi učijo ter jih je treba česati enkrat ali dvakrat na teden in ostriči vsake 3 mesece. American Kennel Club dodaja, da jih ne smete dolgo puščati samih ter da sta zgodnja socializacija in tečaj za mladičke ključna.",
      ],
      sources: ["S281", "S282", "S284", "S285", "S286"],
    },
    shetland_sheepdog: {
      aka: "sheltie, šeltie, Shetland Sheepdog",
      text: [
        "Šetlandski ovčar izvira iz Velike Britanije in je majhen dolgodlaki delovni pes. Standard FCI ga opisuje kot pozornega, nežnega, inteligentnega, močnega in dejavnega psa, ki je naklonjen in zvest lastniku ter zadržan do tujcev, z glavo v obliki dolgega, topega klina, majhnimi, napol pokončnimi ušesi s konicami, ki padajo naprej, in dvojno dlako z dolgo, trdo krovno dlako; barve so sable (od svetlo zlate do temno mahagonijeve), tribarvna, modri merle, črno-bela ter črna z žganimi oznakami, idealna višina je 37\u00a0cm za psa in 35,5\u00a0cm za psico. PetPrep ga riše zlato sable barve z belimi oznakami.",
        "The Royal Kennel Club priporoča do ene ure gibanja na dan in česanje vsak dan, življenjska doba pa je več kot 10 let. PDSA piše, da so šetlandski ovčarji zelo nežni, igrivi in ubogljivi psi, ki se pogosto dobro vključijo v družinsko življenje in se lepo razumejo z otroki, ter da sta vzgoja in socializacija v mladosti zelo pomembni. American Kennel Club dodaja, da potrebujejo redno telesno in miselno zaposlitev, da se zaradi pastirskega nagona najbolje znajdejo v domu s starejšimi otroki in da so znani kot zelo glasni.",
      ],
      sources: ["S289", "S290", "S291", "S293", "S294"],
    },
    brittany: {
      aka: "epagneul breton, bretonski španjel, Brittany",
      text: [
        "Bretonski ptičar je ptičar iz Francije, kjer mu pravijo epagneul breton. The Royal Kennel Club ga opisuje kot zelo energičnega in inteligentnega psa, ki išče, nakaže in prinese divjad, nežnega in ljubečega, a polnega življenja in razigranosti, z gosto, precej fino dlako, visoko nasajenimi trikotnimi ušesi in repom, ki je pogosto naravno kratek; barve standarda so oranžna, jetrna ali črna z belo, roan ali tribarvna, višina je 48–51\u00a0cm za psa in 47–50\u00a0cm za psico. PetPrep ga riše oranžno-belega.",
        "The Royal Kennel Club priporoča več kot dve uri gibanja na dan in česanje večkrat na teden, življenjska doba pa je več kot 10 let. American Kennel Club piše, da so bretonski ptičarji psi z veliko energije, ki potrebujejo veliko gibanja in miselne zaposlitve, da so nežni in z otroki običajno potrpežljivi ter da jih tedensko krtačenje ohranja lepe. PetMD dodaja, da je zgodnja socializacija mladičkov nujna, da ne marajo biti dolgo sami in da imajo kot psi, vzrejeni za lov na ptice, močan lovski nagon.",
      ],
      sources: ["S296", "S298", "S299", "S301", "S302"],
    },
    american_cocker_spaniel: {
      aka: "Cocker Spaniel (ZDA), ameriški koker",
      text: [
        "Ameriški koker španjel – v Združenih državah kar Cocker Spaniel – je druga pasma kot angleški koker španjel. Standard American Kennel Club ga opisuje kot najmanjšega psa v skupini lovskih psov, z dolgimi, operjenimi ušesi, zaobljeno lobanjo, širokim in globokim gobcem ter svilnato, ravno ali rahlo valovito dlako; je lahko črn, enobarven od svetlo kremaste do temno rdeče barve ali večbarven z belo. Standard zahteva uravnotežen značaj brez plašnosti.",
        "The Royal Kennel Club priporoča česanje vsak dan in več kot dve uri gibanja na dan, življenjska doba pa je več kot 10 let; American Kennel Club in PetMD pišeta, da ne potrebuje veliko gibanja. PetMD te prijazne pse opisuje kot odlične družinske pse, prijazne do ljudi in drugih ljubljenčkov, in svetuje zgodnjo socializacijo in šolanje; VCA piše, da so z otroki običajno zelo dobri, da se radi zredijo in da jim je treba ušesa pregledati vsak teden.",
      ],
      sources: ["S303", "S305", "S307", "S308", "S309", "S310"],
    },
    belgian_malinois: {
      aka: "malinois, belgijski ovčar (malinois)",
      text: [
        "Belgijski ovčar malinois je kratkodlaka različica belgijskega ovčarja, ovčarskega psa iz Belgije. Standard FCI opisuje skladno grajenega psa, ki združuje eleganco in moč, in dovoljuje eno samo barvo: plavo s črnim nadihom in črno masko. Standarda FCI in American Kennel Club opisujeta razmeroma majhna, pokončna, trikotna ušesa, kratko, trdo dlako z gosto podlanko ter pozoren, inteligenten, radoveden in samozavesten značaj.",
        "The Royal Kennel Club priporoča več kot dve uri gibanja na dan in česanje večkrat na teden, življenjska doba pa je več kot 10 let. American Kennel Club piše, da ni dobra izbira za prvega psa, da se najbolje znajde v družini s starejšimi, odgovornimi otroki in da ne sme biti dolgo sam; PetMD omenja močan lovski nagon, da lahko poskuša „pasti“ otroke ter da potrebuje vsakodnevno šolanje in zgodnjo socializacijo.",
      ],
      sources: ["S312", "S313", "S314", "S315", "S316", "S317"],
    },
    basset_hound: {
      aka: "basset hound, basset",
      text: [
        "Baset je kratkonog goniški pes, ki sledi vonju, iz Velike Britanije. Standard FCI opisuje čvrstega, uravnoteženega goniča, ki je miren, nikoli napadalen ali plašen, in ljubeč, z nizko nastavljenimi, dolgimi, žametnimi ušesi, gladko kratko dlako ter v barvah črno-belo-rjavi ali limonasto-beli. The Royal Kennel Club v programu Breed Watch sodnike na razstavah prosi, naj bodo pozorni na zavihane veke, predolga ušesa, vnete kožne gube in odvečno kožo.",
        "The Royal Kennel Club priporoča do eno uro gibanja na dan in česanje enkrat na teden, življenjska doba pa je več kot 10 let. PDSA ga opisuje kot potrpežljivega psa, ki se z otroki zelo dobro razume in ima rad družbo, a ima velik apetit, zato je treba paziti na težo; svetuje vsakodnevni pregled kožnih gub in premor med obrokom in gibanjem. American Kennel Club dodaja, da ga nos rad odpelje drugam, zato sta pomembna varen povodec in ograjen prostor.",
      ],
      sources: ["S320", "S321", "S322", "S323", "S324"],
    },
    hungarian_vizsla: {
      aka: "vižla, madžarska vižla, Hungarian Vizsla",
      text: [
        "Madžarski kratkodlaki ptičar ali vižla je srednje velik, eleganten lovski pes z Madžarske s kratko rdečkasto zlato dlako. Standard FCI opisuje živahnega, prijaznega in uravnoteženega psa, ki se zlahka uči in pri delu ostaja v tesnem stiku z vodnikom; barve so odtenki rdečkasto zlate in temno peščeno zlate. The Royal Kennel Club v programu Breed Watch za pasmo ne navaja posebnih točk za pozornost sodnikov.",
        "The Royal Kennel Club priporoča več kot dve uri gibanja na dan in česanje enkrat na teden, življenjska doba pa je več kot 12 let. PDSA ga opisuje kot psa, ki je zelo navezan na ljudi, ima rad družbo in lahko trpi zaradi ločitvene tesnobe, ko ostane sam; s starejšimi otroki se dobro razume, za dom z zelo majhnimi otroki in za začetnike pa ga PDSA ne priporoča, zaradi močnega lovskega nagona pa tudi ne skupaj z manjšimi ljubljenčki. PDSA svetuje tudi premor med obrokom in gibanjem.",
      ],
      sources: ["S327", "S328", "S329"],
    },
    english_cocker_spaniel: {
      aka: "koker španjel, angleški koker, English Cocker Spaniel",
      text: [
        "Angleški koker španjel – v Veliki Britaniji preprosto koker španjel – je druga pasma kot ameriški koker španjel. Standard FCI opisuje veselega, čvrstega lovskega psa, uravnoteženega in kompaktnega, z nizko nasajenimi uhlji in ploskim, svilnatim kožuhom; standard AKC ga opisuje kot veselega in ljubečega psa uravnotežene narave ter navaja enobarvno črno, čokoladno rjavo in odtenke rdeče ter večbarvne vzorce z belo. The Royal Kennel Club v programu Breed Watch za pasmo ne navaja posebnih točk za pozornost sodnikov.",
        "The Royal Kennel Club priporoča do eno uro gibanja na dan in česanje vsak dan, življenjska doba pa je več kot 10 let; raziskava VetCompass med britanskimi angleškimi koker španjeli je ugotovila srednjo starost ob smrti 11,44 leta. PDSA piše, da se zaradi potrpežljive narave praviloma dobro razume z otroki, vedno pod nadzorom, a opozarja, da je znan po ločitveni tesnobi in naj nikoli ne ostane sam več kot štiri ure. PDSA svetuje tudi vsakodnevno česanje in premor med obrokom in gibanjem.",
      ],
      sources: ["S336", "S337", "S339", "S342", "S343"],
    },
    maltese: {
      aka: "malteški bišon, malteški psiček, Maltese",
      text: [
        "Maltežan je pritlikavi pes iz osrednjega Sredozemlja, pri FCI pod italijanskim pokroviteljstvom. Standard FCI opisuje majhnega psa s podolgovatim telesom, živahnega, ljubečega, zelo mirnega in zelo inteligentnega, ki tehta 3–4\u00a0kg in ima zelo dolgo, gosto, svilnato dlako, ki težko pada po vsem telesu. Kožuh nima podlanke, edina barva pa je čisto bela (dovoljen je bled slonokoščen odtenek). The Royal Kennel Club v programu Breed Watch za pasmo ne navaja posebnih točk za pozornost sodnikov.",
        "The Royal Kennel Club priporoča do 30 minut gibanja na dan in česanje vsak dan, navaja, da ne izgublja dlake, življenjska doba pa je več kot 12 let. PDSA ga opisuje kot bistrega, prijaznega in ljubečega psa, ki je lahko do neznancev zadržan, a se s pravo socializacijo v mladosti lahko nauči samozavesti in družabnosti. PetMD opozarja, da lahko razvije ločitveno tesnobo, če je predolgo sam, da morajo biti srečanja z majhnimi otroki pod nadzorom, in svetuje vsakodnevno ščetkanje zob.",
      ],
      sources: ["S346", "S347", "S348", "S351"],
    },
    pug: {
      aka: "mopsek, Pug, Carlin",
      text: [
        "Mops je majhen pes družnik s Kitajske, pri FCI pod britanskim pokroviteljstvom. Standard FCI opisuje izrazito kvadratnega in čokatega psa – „multum in parvo“ – z velikim šarmom, dostojanstvom in inteligenco ter umirjeno, veselo in živahno naravo, z idealno težo 6,3–8,1\u00a0kg, fino, gladko, kratko in svetlečo dlako srebrne, marelične, plave ali črne barve in repom, tesno zavitim čez bok. Zahteva dokaj velike, dobro odprte nosnice, stisnjene nosnice in težka guba nad nosom pa so nesprejemljive. The Royal Kennel Club pasmo uvršča v 3. kategorijo programa Breed Watch, med točkami za pozornost pa so težave z dihanjem, izbuljene oči, dermatitis v kožnih gubah in prekomerna teža.",
        "PDSA mopsa opisuje kot pasmo z močno sploščenim obrazom (brahicefalno), ki se hitro zadiha, svetuje, naj se ne giba v vročini, njihovi veterinarji pa toplo priporočajo raje pasmo z normalnim gobčkom ali mešanca z mopsom. The Royal Kennel Club priporoča do 1 ure gibanja na dan in česanje enkrat na teden, navaja, da izgublja dlako, življenjska doba pa je več kot 10 let. PDSA ga opisuje kot psa, ki se pogosto dobro razume z otroki in drugimi ljubljenčki, a ima zelo rad družbo in ne prenaša dobro samote; PetMD svetuje vsakodnevno čiščenje in sušenje kožnih gub na obrazu in navaja, da je debelost pri pasmi pogosta.",
      ],
      sources: ["S354", "S355", "S356", "S357", "S359"],
    },
    rough_collie: {
      aka: "škotski ovčar, collie, Rough Collie",
      text: [
        "Dolgodlaki škotski ovčar je velik ovčarski pes iz Velike Britanije. Standard FCI opisuje psa izjemne lepote, ki stoji z mirnim dostojanstvom, prijazne narave brez sledu živčnosti ali napadalnosti, z zelo gosto dlako z ravno, trdo krovno dlako in s tremi barvami: soboljo, trobarvno in modri merle. Standard The Royal Kennel Club ga opisuje kot odličnega psa družnika – prijaznega, veselega in dejavnega, dobrega z otroki in drugimi psi – z višino 56–61\u00a0cm pri psih in 51–56\u00a0cm pri psicah. The Royal Kennel Club pasmo uvršča v 2. kategorijo programa Breed Watch in ne registrira mladičev iz parjenja merle × merle.",
        "The Royal Kennel Club priporoča do 1 ure gibanja na dan in česanje vsak dan, navaja, da izgublja dlako, življenjska doba pa je več kot 12 let. PetMD piše, da so škotski ovčarji ljubeči, posebej do otrok, in se dobro razumejo z drugimi ljubljenčki, a ne prenašajo dobro dolge samote, ko so razburjeni, pa lahko ščipajo za gležnje in pete. Navaja tudi, da je socializacija mladička ključna in da se pri pasmi pojavlja mutacija MDR1, ki vpliva na to, kako pes presnavlja nekatera zdravila.",
      ],
      sources: ["S364", "S365", "S366", "S368"],
    },
    mastiff: {
      aka: "mastif, Mastiff, English Mastiff",
      text: [
        "Angleški mastif je zelo velik čuvaj iz Velike Britanije. Standard FCI ga opisuje kot spoj veličine in poguma – miren, naklonjen lastnikom, a zmožen varovanja – s kvadratasto glavo, širokim, globokim in močnim telesom ter kratko, tesno prilegajočo se dlako marelične, plave ali tigraste barve. PDSA navaja povprečno višino 71–78\u00a0cm in povprečno težo 80–85\u00a0kg ter piše, da ga The Kennel Club uvršča v 3. kategorijo: med pasme z vidnimi težavami v zgradbi, ki lahko povzročajo bolečino, nelagodje ali zdravstvene težave.",
        "PDSA odraslemu psu priporoča okoli uro gibanja na dan – mladička pa ne smemo preobremenjevati, dokler se mu razvijajo kosti in sklepi –, česanje enkrat na teden in vsakodnevno čiščenje gub na obrazu, povprečna življenjska doba pa je manj kot 10 let. PetMD piše, da so mastifi odlični družinski psi za dom z otroki, ki znajo ravnati z živalmi, morda pa ne za dom z malčki ali dojenčki, ker so tako veliki; z drugimi ljubljenčki se navadno dobro razumejo, če jih spoznajo kot mladiči, veliko se slinijo, uro pred obrokom in po njem pa naj ne bodo dejavni zaradi nevarnosti zasuka želodca.",
      ],
      sources: ["S370", "S371", "S374"],
    },
    shiba_inu: {
      aka: "shiba inu, japonski šiba inu, Shiba Inu",
      text: [
        "Šiba inu je majhen špic z Japonske; ime pomeni „majhen pes“, po navedbah The Royal Kennel Club pa so ga vzgojili za lov na manjše ptice. Standard FCI ga opisuje kot majhnega, uravnoteženega psa z močnimi kostmi, zvestega, z ostrimi čuti in zelo pozornega, z ostro zunanjo dlako nad mehko, gosto podlanko, majhnimi pokončnimi trikotnimi ušesi in debelim zavitim repom; barve so rdeča, črna s porjavelimi oznakami in sezamova, vedno z belkastimi oznakami „urajiro“ na licih, prsih in spodnji strani telesa. Standard AKC navaja povprečno težo okoli 10\u00a0kg za pse in okoli 8\u00a0kg za psice.",
        "The Royal Kennel Club priporoča do ene ure gibanja na dan in česanje enkrat na teden, piše, da linja, življenjsko dobo pa navaja kot več kot 10 let; velika britanska študija je ugotovila mediano 14,6 leta. AKC ga opisuje kot samozavestnega, samostojnega psa, ki je primernejši za izkušenega lastnika, se najbolje počuti s starejšimi otroki in ga zunaj ograjenega prostora nikoli ne smemo spustiti s povodca. PetMD dodaja, da potrebuje veliko miselnih izzivov, da mu koristi socializacija v mladičkovem obdobju in da mu je treba zobe ščetkati vsak dan.",
      ],
      sources: ["S376", "S377", "S378", "S380", "S381", "S383"],
    },
    rhodesian_ridgeback: {
      aka: "ridgeback, Rhodesian Ridgeback, afriški levji pes",
      text: [
        "Rodezijski ridgeback izvira iz južne Afrike. Najbolj prepoznaven je po grebenu na hrbtu – pasu dlake, ki raste v nasprotno smer kot preostala dlaka. Standard FCI ga opisuje kot uravnoteženega, močnega, mišičastega, okretnega in dejavnega psa, ki je dostojanstven, inteligenten in do tujcev zadržan, posebej cenjen kot čuvaj in družinski pes. Kratka, gosta dlaka je svetlo do rdeče pšenične barve, standard pa navaja težo okoli 36,5\u00a0kg za pse in 32\u00a0kg za psice.",
        "The Royal Kennel Club priporoča več kot dve uri gibanja na dan in česanje enkrat na teden, piše, da linja in da sodi v veliko hišo z velikim vrtom, življenjsko dobo pa navaja kot več kot 10 let. PDSA ga opisuje kot igrivega, močnega in zelo zvestega psa z zelo močnim lovskim nagonom, ki ga ne priporoča lastnikom brez izkušenj; nikoli naj ne bo sam več kot štiri ure, socializirati ga je treba že od malega, med obrokom in gibanjem pa svetuje premor. Woodgreen dodaja, da se najbolje znajde s starejšimi otroki.",
      ],
      sources: ["S385", "S387", "S390", "S392"],
    },
    papillon: {
      aka: "kontinentalni pritlikavi španjel, falen (različica s povešenimi ušesi), Papillon",
      text: [
        "Papijon je različica kontinentalnega pritlikavega španjela s pokončnimi ušesi; pasma izvira iz Belgije in Francije, različico s povešenimi ušesi pa imenujejo falen. Standard FCI ga opisuje kot majhnega, elegantnega pritlikavega španjela z dolgo dlako in živahnim značajem, visokega okoli 28\u00a0cm, ki tehta do 4,5\u00a0kg (psi) oziroma 5\u00a0kg (psice). Velika ušesa nosi kot razprta metuljeva krila, dlaka pa je vedno bela z barvnimi lisami.",
        "The Royal Kennel Club priporoča do 30 minut gibanja na dan in česanje večkrat na teden, piše, da linja in da lahko živi v stanovanju, življenjsko dobo pa navaja kot več kot 12 let. PDSA ga opisuje kot nežnega, igrivega in zelo ubogljivega psa, ki se dobro razume z vsemi ter potrebuje šolanje in socializacijo že od malega; svetuje česanje dvakrat do trikrat na teden. PetMD dodaja, da papijon vsak dan potrebuje miselne izzive, da se pri nekaterih lahko razvije stiska ob ločitvi, da mu je treba vsak dan ščetkati zobe in da ga lahko zelo majhni otroci po nesreči poškodujejo.",
      ],
      sources: ["S396", "S397", "S398", "S400"],
    },
    portuguese_water_dog: {
      aka: "Cão de Água Português, Portie, Portuguese Water Dog",
      text: [
        "Portugalski vodni pes izvira s Portugalske, kjer je pomagal ribičem. Standard The Royal Kennel Club ga opisuje kot čvrstega, skoraj kvadratnega in zelo mišičastega psa – zelo inteligentnega in neutrudno energičnega, odličnega plavalca in potapljača – visokega 50–57\u00a0cm (psi) oziroma 43–52\u00a0cm (psice), ki tehta 19–25\u00a0kg (psi) oziroma 16–22\u00a0kg (psice). Bogata enojna dlaka nima podlanke in je črna, bela, rjava ali črna oziroma rjava z belim; pri tradicionalnem „levjem“ striženju sta gobec in zadnji del telesa ostrižena na kratko.",
        "The Royal Kennel Club priporoča do eno uro gibanja na dan in česanje vsak dan, piše, da ne linja in da mu ustreza velika hiša, življenjsko dobo pa navaja kot več kot 10 let. PDSA ga opisuje kot zelo prijaznega in ljubečega psa, ki se dobro razume z drugimi ljubljenčki, je odličen družinski pes ter potrebuje šolanje in socializacijo že od malega; doda še striženje in oblikovanje dlake pri pasjem frizerju večkrat na leto.",
      ],
      sources: ["S403", "S404", "S405"],
    },
    bichon_frise: {
      aka: "Bichon Frise, Bichon à poil frisé, Bichon Tenerife",
      text: [
        "Kodrasti bišon je francosko-belgijski pes za družbo. Standard FCI ga opisuje kot veselega malega psa živahnega koraka z zelo ohlapno belo dlako v spiralnih kodrih – pravega psa za družbo, ki ga lahko vzamete povsod, ni živčen in ne laja pogosto – visokega 25–29\u00a0cm, ki tehta približno 5\u00a0kg. Odrasel pes je vedno čisto bel, z zelo temnimi okroglimi očmi, črnim smrčkom, povešenimi ušesi in košatim repom, nošenim čez hrbet.",
        "The Royal Kennel Club priporoča do 30 minut gibanja na dan in česanje vsak dan, piše, da ne linja in da mu ustreza stanovanje, življenjsko dobo pa navaja kot več kot 12 let. PDSA ga opisuje kot zelo ljubečega psa, ki se odlično razume z otroki in drugimi ljubljenčki; doda še, da je treba dlako striči na vsakih nekaj mesecev, pogosto pri pasjem frizerju.",
      ],
      sources: ["S410", "S411", "S413"],
    },
    newfoundland: {
      aka: "Newfoundland, novofundlandski pes, njufi",
      text: [
        "Novofundlandec izvira iz Kanade; FCI ga uvršča med molose gorskega tipa in priznava tri barve: črno, belo-črno (landseer) in rjavo. PDSA ga opisuje kot nežnega velikana in navaja povprečno višino 66–71\u00a0cm ter povprečno težo 50–69\u00a0kg; PetMD dodaja, da je zaradi svoje zgodovine rojen plavalec.",
        "PDSA za odraslega psa priporoča vsaj eno uro gibanja na dan, mladička pa ne smete preobremeniti, dokler se mu razvijajo kosti in sklepi; česanje opisuje kot vsakodnevno opravilo, piše, da se rad slini, in navaja življenjsko dobo pod 10 let. PetMD ga opisuje kot odličnega družinskega psa, ki se dobro razume z otroki, malimi ljubljenčki in drugimi psi; svetuje, da igro majhnih otrok s psom vedno nadzorujete, in opozarja, da ima lahko kdaj težave, ko ostane sam.",
      ],
      sources: ["S419", "S423", "S424"],
    },
    dalmatian: {
      aka: "dalmatinski pas, Dalmatian, Carriage Dog",
      text: [
        "Dalmatinec izvira iz Hrvaške; FCI ga uvršča med pasme, sorodne goničem. Kratka, sijoča dlaka je čisto bela z jasno ločenimi črnimi ali rjavimi pikami, standard pa zahteva tudi pikasta ušesa. FCI navaja višino 56–62\u00a0cm za pse in 54–60\u00a0cm za psice; PDSA navaja povprečno težo 18–27\u00a0kg.",
        "Royal Kennel Club priporoča več kot dve uri gibanja na dan in česanje enkrat na teden ter navaja, da linja in da potrebuje veliko hišo z vrtom. PDSA ga opisuje kot odličnega psa za aktivna gospodinjstva, ki se bolje znajde ob starejših otrocih, potrebuje družbo in ga nikoli ne smete pustiti samega več kot štiri ure; med zdravstvenimi težavami pasme navaja gluhost in omenja, da obstaja test sluha BAER.",
      ],
      sources: ["S428", "S429", "S430"],
    },
    australian_cattle_dog: {
      aka: "avstralski govedarski pes, Blue Heeler, Queensland Heeler",
      text: [
        "Avstralski govedar izvira iz Avstralije; FCI ga uvršča med pse za vodenje goveda. Standard Kennel Cluba opisuje močnega, kompaktnega delovnega psa z gladko, vremensko odporno dvojno dlako v modri (marmorirani ali pegasti) ali enakomerno rdeče pegasti barvi in navaja višino 46–51\u00a0cm za pse in 43–48\u00a0cm za psice; PDSA navaja povprečno težo 16–20\u00a0kg.",
        "Royal Kennel Club priporoča več kot dve uri gibanja na dan in česanje enkrat na teden ter navaja, da linja. PDSA ga opisuje kot zelo pametnega in zelo energičnega psa, ki potrebuje veliko telesnega in miselnega dela; zaradi močnega pastirskega nagona lahko otroke, ki tečejo, grize za pete, pomagata pa socializacija in vzgoja že v mladosti.",
      ],
      sources: ["S436", "S437", "S438"],
    },
    whippet: {
      aka: "whippet, vipet",
      text: [
        "Mali angleški hrt (whippet) izvira iz Velike Britanije; FCI ga uvršča med kratkodlake hrte. Standard Kennel Cluba opisuje uravnoteženo povezavo mišične moči in elegance, fino, kratko in tesno prilegajočo dlako v kateri koli barvi ali kombinaciji barv razen merle ter nežen, ljubeč in umirjen značaj; navaja višino 47–51\u00a0cm za pse in 44–47\u00a0cm za psice, PDSA pa povprečno težo 11–18\u00a0kg.",
        "PDSA priporoča vsaj uro gibanja na dan, tudi tek brez povodca na varovanem prostoru, in česanje z mehko krtačo enkrat na teden. Opisuje ga kot priljubljeno izbiro za družine, ker je ob otrocih miren in nežen, a priporoča dom s starejšimi otroki; ne mara biti sam in ima zelo močan lovski nagon, zato ga PDSA ne priporoča v domu z manjšimi ljubljenčki. Pozimi mu lahko pomaga plašček, debelo in mehko ležišče pa varuje izstopajoče kosti.",
      ],
      sources: ["S442", "S443", "S444"],
    },
    wirehaired_pointing_griffon: {
      aka: "korthals, korthalsov grifon, grifon",
      text: [
        "Francoski ostrodlaki ptičar (Korthalsov grifon) izvira iz Francije; FCI ga uvršča med celinske ptičarje in ga opisuje kot vsestranskega ptičarja. Standard FCI opisuje krepkega, robustnega psa, ki je daljši kot višji, z ostro, grobo dlako, ki ni nikoli kodrasta ali volnata, z vedno rjavim nosom in najraje jekleno sivo dlako z rjavimi (jetrnimi) lisami; navaja višino približno 55–60\u00a0cm za pse in 50–55\u00a0cm za psice ter ga opisuje kot nežnega, ponosnega in zelo nežnega do otrok. PetMD navaja težo 35–70 funtov (približno 16–32\u00a0kg).",
        "Royal Kennel Club priporoča več kot dve uri gibanja na dan, veliko hišo in velik vrt ter česanje večkrat na teden. PetMD svetuje tedensko česanje (nekateri psi potrebujejo tudi ročno trimanje), pravi, da so grifoni do otrok praviloma potrpežljivi in nežni, če so bili kot mladički socializirani, in da imajo zaradi lovske preteklosti lahko močan lovski nagon, zato lahko lovijo manjše živali, kot so mačke in kunci.",
      ],
      sources: ["S449", "S450", "S453"],
    },
    chesapeake_bay_retriever: {
      aka: "chessie, Chesapeake",
      text: [
        "Chesapeake Bay retriver, pogosto imenovan Chessie, izvira iz Združenih držav Amerike; FCI ga uvršča med prinašalce. Standard FCI opisuje delovnega prinašalca, ki je enako spreten na kopnem in v vodi, ne sme biti prevelik ali pretežak, ima gosto, kratko dlako z gosto, volnato podlanko ter jasne rumenkaste ali jantarne oči; dovoljena je vsaka rjava barva, barva „sedge“ (rdečkasto zlata) ali barva suhe trave, črna dlaka pa ga izloči. Navaja višino 58–66\u00a0cm in težo 29,5–36,5\u00a0kg za pse ter 53–61\u00a0cm in 25–32\u00a0kg za psice.",
        "Royal Kennel Club priporoča več kot dve uri gibanja na dan, veliko hišo in velik vrt ter česanje enkrat na teden. PetMD ga opisuje kot vedrega, veselega in zelo ljubečega psa, ki lahko postane uničevalen, če nima dovolj spodbud ali je predolgo sam, pravi, da je ob pravilnem uvajanju in socializaciji odličen družinski pes, in svetuje, naj pes ne teče tik pred jedjo ali po njej.",
      ],
      sources: ["S458", "S459", "S461"],
    },
    samoyed: {
      aka: "sammy, samojedski pes",
      text: [
        "Samojed izvira iz severne Rusije in Sibirije; FCI ga uvršča med nordijske vlečne pse. Standard FCI opisuje belega, elegantnega arktičnega špica srednje velikosti z bogato, gosto polarno dlako, temno rjavimi očmi, majhnimi, debelimi, pokončnimi uhlji in rahlo privzdignjenimi kotički ustnic v značilnem „samojedskem nasmešku“; dlaka je čisto bela, krem ali bela s piškotno barvo, modre ali raznobarvne oči pa ga izločijo. Navaja idealno višino 57\u00a0cm za pse in 53\u00a0cm za psice, z dovoljenim odstopanjem 3\u00a0cm.",
        "PDSA priporoča vsaj dve uri gibanja vsak dan in vsakodnevno česanje, pravi, da samojedi zelo izgubljajo dlako, da se navadno odlično razumejo z otroki in so zvesti vsej družini, da jih nikoli ne smemo pustiti samih več kot štiri ure, da zaradi spretnega pobegovanja potrebujejo zelo varen vrt in da imajo močan lovski nagon, ter svetuje premor med obrokom in gibanjem. PetMD dodaja, da samojedi slabo prenašajo vročino.",
      ],
      sources: ["S464", "S467", "S469"],
    },
    scottish_terrier: {
      aka: "scottie, škotski terier",
      text: [
        "Škotski terier, pogosto imenovan scottie, izvira iz Velike Britanije; FCI ga uvršča med male terierje. Standard Kennel Cluba opisuje čvrstega psa s kratkimi nogami, budne drže, ki v majhnem telesu kaže veliko moči in živahnosti; je zvest in vdan, dostojanstven, samostojen in zadržan, a pogumen in zelo inteligenten – drzen, a nikoli napadalen. Tesno prilegajoča se dvojna dlaka ima trdo, žičnato krovno dlako; barva je črna, pšenično rumena ali tigrasta v katerem koli odtenku. Navaja višino 25–28\u00a0cm in težo 8,5–10,5\u00a0kg.",
        "PDSA pravi, da škotski terierji potrebujejo približno uro gibanja na dan in vsakodnevno nego dlake, na dva do tri mesece pa trimanje in striženje pri pasjem frizerju; opisuje jih kot zveste in vdane svoji družini ter pravi, da so lahko trmasti, zato učenje zahteva potrpežljivost in vztrajnost. PetMD piše, da so ob pravem učenju in socializaciji lahko dobri družinski psi, da je socializacija mladička pomembna in da jih ne smemo dolgo puščati samih.",
      ],
      sources: ["S473", "S474", "S475"],
    },
    weimaraner: {
      aka: "weimarec, vajmarski ptičar, Weimaraner",
      text: [
        "Weimarski ptičar izvira iz Nemčije; FCI ga uvršča med celinske ptičarje in priznava kratkodlako in dolgodlako različico. Standard FCI opisuje srednje velikega do velikega lovskega psa delovnega tipa, žilavega in zelo mišičastega, z jantarnimi očmi in širokimi, precej dolgimi uhlji; dlaka je srebrno, srnje ali mišje siva, dovoljene so le majhne bele lise na prsih in prstih, vsaka barva razen sive pa psa izključi. Navaja višino 59–70\u00a0cm in težo okoli 30–40\u00a0kg za pse ter 57–65\u00a0cm in okoli 25–35\u00a0kg za psice.",
        "Royal Kennel Club priporoča več kot dve uri gibanja na dan, veliko hišo in velik vrt ter nego dlake enkrat na teden. PDSA piše, da so weimarski ptičarji v pravih rokah čudoviti družinski psi in da so najboljši pri lastnikih, ki pasmo poznajo, a jih zaradi zelo močnega lovskega nagona ne priporoča za dom z manjšimi otroki ali manjšimi ljubljenčki; pravi, da lahko ob samoti razvijejo ločitveno tesnobo, ter svetuje socializacijo od malega in premor med obrokom in gibanjem. PetMD dodaja čiščenje ušes in kopanje enkrat na mesec.",
      ],
      sources: ["S478", "S479", "S480", "S481"],
    },
    italian_greyhound: {
      aka: "italijanski hrt, italijanski hrtek, Piccolo Levriero Italiano, Italian Greyhound",
      text: [
        "Mali italijanski hrt izvira iz Italije; FCI ga kot „Piccolo Levriero Italiano“ uvršča med kratkodlake hrte. Standard Kennel Club ga opisuje kot hrta v malem, v vseh razmerjih bolj vitkega, elegantnega, gracioznega in hitrega v gibanju, inteligentnega, ljubečega in živahnega, čeprav se lahko zdi zadržan, s kratko, fino, svetlečo dlako na tanki koži. Navaja višino 32–38\u00a0cm in težo 3,6–4,5\u00a0kg; sprejete barve so črna, modra, kremasta, rumenorjava, rdeča in bela ali katera koli od teh z belimi lisami – nikoli merle, tigrasta ali s porjavelimi oznakami.",
        "Royal Kennel Club priporoča do eno uro gibanja na dan, pravi, da je primeren za majhno hišo v mestu ali na podeželju, da potrebuje nego dlake enkrat na teden in da mu dlaka ne izpada. PDSA piše, da so mali italijanski hrti polni energije in naj se gibljejo v ograjenem prostoru, ker jih je težko priklicati, ko zagledajo plen, da so lahko plašni, zato je zgodnja socializacija nujna, in da zaradi krhkih kosti med rastjo morda niso najboljša izbira za dom z majhnimi otroki ali drugimi ljubljenčki. PetMD dodaja, da jih tanka dlaka slabo greje, zato jih hitro zebe.",
      ],
      sources: ["S485", "S486", "S487", "S488"],
    },
    giant_schnauzer: {
      aka: "riesenschnauzer, veliki snavcer, Giant Schnauzer",
      text: [
        "Veliki šnavcer izvira iz Nemčije; FCI ga kot „Riesenschnauzer“ uvršča med pinčerje in šnavcerje. Standard Royal Kennel Club ga opisuje kot močno grajenega, robustnega in žilavega psa skoraj kvadratne oblike, pogumnega, zanesljivega, dobrodušnega in umirjenega, s trdo, žičasto krovno dlako in dobro podlanko. Navaja višino 65–70\u00a0cm za pse in 60–65\u00a0cm za psice; standard FCI navaja težo 35–47\u00a0kg. Sprejete barve so čisto črna, poper in sol s temno masko na obrazu ter črno-srebrna – druge barve niso.",
        "Royal Kennel Club priporoča več kot dve uri gibanja na dan, pravi, da je primeren za veliko hišo z velikim vrtom, da potrebuje nego dlake vsak dan in da mu dlaka ne izpada. PDSA piše, da dlaka potrebuje vsakodnevno nego in redno striženje, da so veliki šnavcerji lahko ljubki družinski psi za družine s starejšimi otroki, če so kot mladički dobro socializirani, in da so ti psi z močno voljo primerni za izkušene lastnike. PetMD dodaja, da dlako na nekaj mesecev strokovno trimajo in da pasma ni primerna za dom, kjer ljudi pogosto ni doma.",
      ],
      sources: ["S494", "S495", "S496", "S497"],
    },
    bloodhound: {
      aka: "pes svetega Huberta, Chien de Saint-Hubert, St. Hubert Hound",
      text: [
        "Bloodhound izvira iz Belgije, kjer ga FCI vodi kot „Chien de Saint-Hubert“, velikega goniča. Standard FCI ga opisuje kot najmočnejšega med vsemi goniči: nežnega, mirnega, prijaznega in družabnega z ljudmi ter posebej navezanega na lastnika, s kratko, gosto dlako, odporno proti vremenu, in mehko, ohlapno kožo. Psi tehtajo približno 46–54\u00a0kg, psice približno 40–48\u00a0kg; barve so tri: črno-rjava, jetrno-rjava in rdeča.",
        "Royal Kennel Club priporoča več kot dve uri gibanja na dan, pravi, da je primeren za veliko hišo z velikim vrtom, da potrebuje nego dlake enkrat na teden in da mu dlaka izpada. PDSA piše, da je bloodhound primernejši za izkušene lastnike, da ga zaradi velikosti in zelo močnega lovskega nagona ne priporočajo za dom z manjšimi otroki ali manjšimi ljubljenčki, da se slini in da morajo biti kožne gube čiste in suhe. Svetuje tudi premor med hranjenjem in gibanjem.",
      ],
      sources: ["S501", "S502", "S503"],
    },
    akita: {
      aka: "akita, American Akita, Great Japanese Dog",
      text: [
        "Akita v tem registru je ameriški tip: FCI jo vodi kot ameriško akito („American Akita“), pasmo japonskega izvora, ločeno od japonske akite inu. Standard FCI opisuje velikega, čvrsto grajenega, uravnoteženega psa z močnimi kostmi, majhnimi pokončnimi uhlji in velikim repom, zavitim čez hrbet; psi so v vihru visoki 66–71\u00a0cm. Dovoljena je vsaka barva, na primer rdeča, rdečkasto plava, bela, lisasta ali tigrasta. PDSA navaja povprečno težo 31–59\u00a0kg.",
        "PDSA opisuje izjemno zveste družinske pse, ki so samostojni in zelo veliki, zato so najprimernejši za izkušene lastnike; akite ne priporoča za dom z majhnimi otroki in odsvetuje, da bi jo puščali samo, ker mnoge tega ne prenašajo dobro. Priporoča vsaj dve uri gibanja vsak dan, socializacijo od mladih nog, premor med hranjenjem in gibanjem ter vsaj tedensko krtačenje – akiti dlaka močno izpada. Opozarja tudi na močan lovski nagon in na to, da se v zelo vročem vremenu lahko pregreje.",
      ],
      sources: ["S506", "S507", "S508"],
    },
    cardigan_welsh_corgi: {
      aka: "Welsh Corgi (Cardigan), cardi, valižanski korgi",
      text: [
        "Welsh corgi cardigan izvira iz Velike Britanije; FCI ga uvršča med goniče goveda. Standard ameriškega kinološkega kluba (AKC) navaja višino 10,5–12,5 palca (približno 27–32\u00a0cm) v vihru in idealno težo psov 30–38 funtov (približno 14–17\u00a0kg). Za razliko od bratranca pembroka ima dolg, košat rep.",
        "Royal Kennel Club priporoča do eno uro gibanja na dan, kot dovolj navaja majhno hišo z majhnim ali srednjim vrtom, pravi, da potrebuje nego dlake večkrat na teden in da mu dlaka izpada; življenjska doba je po njegovih podatkih več kot 12 let, cardigan pa je na seznamu ogroženih britanskih pasem. PDSA piše, da valižanski korgiji radi ugajajo, zato je šolanje razmeroma lahko, da navadno zadostuje krtačenje dva- do trikrat na teden in da lahko tekajoče otroke ščipnejo v pete – pomagata socializacija z otroki in šolanje v mladosti.",
      ],
      sources: ["S206", "S513", "S515", "S517"],
    },
    german_wirehaired_pointer: {
      aka: "Deutsch Drahthaar, drahthaar, GWP",
      text: [
        "Nemški ostrodlaki ptičar izvira iz Nemčije; FCI ga vodi kot „Deutsch Drahthaar“ med celinskimi ptičarji. Standard Royal Kennel Cluba opisuje srednje velikega lovskega psa z ostro dlako, ki v celoti pokriva kožo – nežnega, ljubečega in umirjenega, pozornega, vodljivega in zelo zvestega. Psi so visoki 60–67\u00a0cm in tehtajo 25–34\u00a0kg, psice 56–62\u00a0cm in 20,5–29\u00a0kg. Standardne barve so rjavo-bela, enobarvno rjava in črno-bela.",
        "Royal Kennel Club priporoča več kot dve uri gibanja na dan, pravi, da je primeren za veliko hišo z velikim vrtom na podeželju, da potrebuje nego dlake večkrat na teden in da mu dlaka izpada. PetMD piše, da potrebuje veliko gibanja in miselnih izzivov, da se tesno naveže na družino in je ob zgodnjem šolanju in socializaciji lahko odličen družinski pes, da se dobro razume z otroki, ki znajo ravnati z živalmi, da ga nikoli ne smemo dolgo puščati samega in da ima močan lovski nagon. Dlako dvakrat na leto ročno trimajo.",
      ],
      sources: ["S519", "S521", "S522", "S524"],
    },
    saint_bernard: {
      aka: "St. Bernard, bernhardiner, sveti bernard, pes svetega Bernarda",
      text: [
        "Bernardinec izvira iz Švice; FCI ga vodi kot „St. Bernard“ med molosi gorskega tipa. Standard FCI opisuje psa, ki je po naravi prijazen, umirjen do živahen in pozoren, ter priznava dve različici: kratkodlako z gosto, gladko, tesno prilegajočo se dlako in dolgodlako. Psi so visoki najmanj 70\u00a0cm, psice najmanj 65\u00a0cm, do 90 oziroma 80\u00a0cm; PDSA navaja težo 54–81\u00a0kg.",
        "Royal Kennel Club priporoča do eno uro gibanja na dan, pravi, da je primeren za veliko hišo z velikim vrtom, da potrebuje nego dlake večkrat na teden, da mu dlaka izpada in da običajno živi manj kot deset let. PDSA piše, da bernardinci najraje preživljajo čas z družino in se odlično razumejo z ljudmi vseh starosti, tudi z otroki, da jih je treba kot mladičke dobro socializirati, da jih je treba počesati vsaj trikrat na teden, da se slinijo, da slabše prenašajo vročino in da morajo po obroku nekaj časa počakati, preden gredo na sprehod. PetMD dodaja, da se lahko pri teh na ljudi navezanih psih razvije ločitvena tesnoba, če jih dolgo puščamo same.",
      ],
      sources: ["S527", "S528", "S529", "S532", "S533"],
    },
    staffordshire_bull_terrier: {
      aka: "staffie, staffy, stafford, staffordshirski bulterier",
      text: [
        "Stafordširski bulterier izvira iz Velike Britanije; FCI ga uvršča med terierje bulterierskega tipa. Standard FCI opisuje gladkodlakega, uravnoteženega psa, ki je za svojo velikost zelo močan – po tradiciji izjemno pogumen in vztrajen, zelo inteligenten in ljubeč, posebej z otroki. Visok je 35,5–40,5\u00a0cm; psi tehtajo 12,7–17\u00a0kg, psice 11–15,4\u00a0kg. Je tigrast, rdeč, plav, črn, moder ali bel, sam ali z belo.",
        "Royal Kennel Club ga imenuje čudovit družinski pes in priporoča do eno uro gibanja na dan; potrebuje nego dlake enkrat na teden, dlaka mu izpada in običajno živi več kot 12 let. PDSA piše, da so „staffiji“ do otrok potrpežljivi in prijazni, a ker so zelo navezani na ljudi, so znani po ločitveni tesnobi, ko ostanejo sami, znani so tudi po grizenju stvari, in zaradi zelo močnega lovskega nagona manjše živali v njihovi bližini niso dobra ideja.",
      ],
      sources: ["S536", "S537", "S538", "S540"],
    },
    airedale_terrier: {
      aka: "kralj terierjev, airedale terier, erdelterier",
      text: [
        "Airedalski terier izvira iz Velike Britanije; FCI ga uvršča med velike in srednje velike terierje. Standard FCI ga imenuje največji med terierji – mišičast, dejaven, precej čokat pes, ki je odprt in samozavesten, prijazen, pogumen in inteligenten, vedno pozoren, ne napadalen, a neustrašen. Psi so visoki okoli 58–61\u00a0cm, psice okoli 56–59\u00a0cm. Trda, gosta, žimnata dlaka je rjava s črnim ali sivim sedlom.",
        "Royal Kennel Club priporoča do eno uro gibanja na dan; dlaka potrebuje nego vsak dan, ne izpada, pasma pa običajno živi več kot 10 let. PetMD ga opisuje kot odličnega družinskega psa, ki se ob dobri vzgoji praviloma razume z otroki, a ga ne smete predolgo pustiti samega sebi; svetuje česanje nekajkrat na teden, hitro čiščenje ušes vsak teden in obisk pasjega frizerja trikrat ali štirikrat na leto.",
      ],
      sources: ["S545", "S546", "S547", "S549"],
    },
    russell_terrier: {
      aka: "russell terier (AKC), jack russell, JRT",
      text: [
        "Jack Russell terier – ameriški kinološki klub (AKC) ga imenuje russell terier – izvira iz Anglije, razvili pa so ga v Avstraliji; FCI ga uvršča med male terierje. Standard ga opisuje kot močnega, dejavnega in gibčnega delovnega terierja z izrazitim značajem: živahen, pozoren in dejaven, drzen in neustrašen, prijazen, a mirno samozavesten. Visok je 25–30\u00a0cm in tehta okoli 5–6\u00a0kg. Gladka, lomljena ali groba dlaka je pretežno bela s črnimi in/ali rjavimi lisami.",
        "Royal Kennel Club priporoča do eno uro gibanja na dan in česanje enkrat na teden; pasmi dlaka izpada, običajno pa živi več kot 10 let. PDSA ga opisuje kot pametnega, živahnega psa, ki je lahko dober družinski pes, če ga od malega vzgajate in socializirate, a se bolje znajde v družinah z malo starejšimi otroki; ima zelo močan lovski nagon, zato manjših živali v domu ne priporočajo, rad pa tudi koplje.",
      ],
      sources: ["S557", "S558", "S559", "S560"],
    },
    bullmastiff: {
      aka: "bull mastif",
      text: [
        "Bulmastif je stara angleška čuvajska pasma iz 19. stoletja, ki izvira iz buldoga in starega angleškega mastifa; FCI ga uvršča med molose. Standard ga opisuje kot močnega, sorazmernega psa velike moči, ki pa ni okoren – vzdržljiv, dejaven, zanesljiv, živahen, pozoren in zvest. Psi so visoki 64–69\u00a0cm in tehtajo 50–59\u00a0kg, psice 61–66\u00a0cm in 41–50\u00a0kg. Kratka, trda dlaka je katerega koli odtenka plavo rjave, rdeče ali tigraste barve, vedno s črnim gobcem.",
        "Royal Kennel Club priporoča več kot dve uri gibanja na dan in česanje enkrat na teden, pasma pa običajno živi manj kot 10 let. PDSA ga opisuje kot zelo zvestega psa, ki je zaradi velikosti in moči primernejši za dom samo z odraslimi ali za družine s starejšimi otroki; potrebuje zgodnjo socializacijo, najbolje je, da je nekdo ves čas doma, ima zelo močan lovski nagon, se veliko slini, med hranjenjem in gibanjem pa potrebuje premor.",
      ],
      sources: ["S565", "S566", "S567", "S568"],
    },
    chinese_crested: {
      aka: "kitajski čopasti pes, powder puff",
      text: [
        "Kitajski goli pes je majhen, živahen in eleganten družabni pes s Kitajske; FCI ga uvršča med gole pse. Ima dve različici: golo, z gladkim golim telesom in dlako le na glavi (čop), nogah in repu, ter „powder puff“, ki jo v celoti pokriva tančica dolge mehke dlake. Psi so visoki 28–33\u00a0cm, psice 23–30\u00a0cm; PetMD navaja težo 3,6–5,4\u00a0kg. Dovoljena je vsaka barva razen merle, značaj pa je opisan kot vesel in nikoli napadalen.",
        "Royal Kennel Club priporoča do 30 minut gibanja na dan in česanje enkrat na teden; primeren je za stanovanje, pasma pa običajno živi več kot 12 let. PetMD ga opisuje kot prijaznega psa, ki se vklopi v večino družin, tudi z otroki in drugimi ljubljenčki – vsak stik z otroki naj bo pod nadzorom. Golo kožo je treba zaščititi pred soncem in mrazom, kremplje vsak teden pregledati, mladičke pa zgodaj in dosledno socializirati.",
      ],
      sources: ["S570", "S571", "S572", "S574"],
    },
    nova_scotia_duck_tolling_retriever: {
      aka: "toller, novoškotski retriver, novoskotski prinasalec, Nova Scotia Duck Tolling Retriever",
      text: [
        "Novoškotski prinašalec – „toller“ – je prinašalec iz Kanade; standard FCI opisuje, kako teka in se igra ob obali na očeh rac, da jih privabi bliže, nato pa jih prinese. Standard ga opisuje kot srednje velikega, močnega, kompaktnega in mišičastega psa, ki je zelo inteligenten, se zlahka uči in je izjemno vzdržljiv. FCI navaja za pse 48–51\u00a0cm in 20–23\u00a0kg, za psice 45–48\u00a0cm in 17–20\u00a0kg. Vodoodbojna dvojna dlaka je v odtenkih rdeče ali oranžne, običajno z belo na konici repa, tačkah, prsih ali lisi na glavi.",
        "Royal Kennel Club priporoča do eno uro gibanja na dan in česanje večkrat na teden, pasmi pa izpada dlaka; PetMD svetuje česanje enkrat do dvakrat na teden. Velika britanska raziskava (McMillan 2024, prek Dogs Trust) navaja mediano življenjske dobe 13,2 leta, PetMD 12–14 let; kot drugi srednje veliki psi zraste do približno 12–15 mesecev (PetMD). AKC ga opisuje kot zelo ljubečega psa, ki se običajno dobro razume z otroki, potrebuje veliko gibanja in miselnih izzivov, ima lahko močan lovski nagon do manjših živali in mu koristita zgodnja socializacija ter tečaj za mladičke.",
      ],
      sources: ["S576", "S577", "S578", "S579", "S580", "S123", "S10"],
    },
    cairn_terrier: {
      aka: "cairn, kern terier, cairnie, Cairn Terrier",
      text: [
        "Cairn terier izvira iz Velike Britanije; FCI ga uvršča med male terierje. Standard Kennel Cluba ga opisuje kot okretnega, budnega terierja delovnega, naravnega videza – živahnega, pogumnega in trdoživega, neustrašne in vesele narave, samozavestnega, a ne napadalnega. Vremensko odporna dvojna dlaka ima bogato, ostro krovno dlako; barva je kremasta, pšenično rumena, rdeča, siva ali skoraj črna, dovoljena je tudi tigrasta, značilna pa so temnejša ušesa in gobec. Standard navaja višino približno 28–31\u00a0cm in idealno težo 6–7,5\u00a0kg.",
        "PDSA priporoča vsaj eno uro gibanja na dan in pravi, da imajo cairn terierji neskončno energije in močan lovski nagon, zato jih je treba zgodaj socializirati z mačkami in drugimi malimi ljubljenčki ter biti previden brez povodca; ko so socializirani, se zelo dobro razumejo z otroki in so odlični družinski psi. Svetuje ročno trimanje dlake dvakrat na leto in česanje enkrat do dvakrat na teden; po Dogs Trust zelo malo izgubljajo dlako. Velika britanska raziskava (McMillan 2024, prek Dogs Trust) navaja mediano življenjske dobe 14,0 leta, PetMD 13–15 let; kot drugi majhni psi zraste do približno 9–12 mesecev (PetMD). PetMD dodaja, da potrebujejo veliko gibanja in miselnih izzivov.",
      ],
      sources: ["S583", "S584", "S585", "S586", "S587", "S123", "S10"],
    },
    bull_terrier: {
      aka: "bulterier, bul terier, Bull Terrier, English Bull Terrier",
      text: [
        "Bulterier izvira iz Velike Britanije; FCI ga uvršča med terierje bul tipa (skupina 3). Je srednje velik terier s kratko dlako: PDSA navaja povprečno višino 51–61\u00a0cm in povprečno težo 22–31\u00a0kg, PetMD pa atletsko postavo, visoko približno 53–56\u00a0cm, s težo približno 23–32\u00a0kg. PetMD pravi, da je redno gibanje nujno, da so bulterierji ljubeči do družine, tudi do otrok, a niso vedno prijazni do drugih psov ali mačk, ter da sta ključni zgodnja in pogosta socializacija in vzgoja.",
        "PDSA priporoča vsaj eno uro gibanja na dan, razdeljeno čez dan, in premor po obroku pred gibanjem. Pravi, da se dobro socializiran bulterier razume z ljudmi vseh starosti, a je, ker je nekoliko razburljiv, bolje za družine s starejšimi otroki; rad ima čim več družbe in ima močan lovski nagon, zato je ob mačkah in drugih malih živalih potrebna previdnost. Za dlako zadošča česanje enkrat na teden. PDSA navaja povprečno življenjsko dobo več kot 10 let, PetMD 12–13 let; kot drugi srednje veliki psi zraste do približno 12–15 mesecev (PetMD).",
      ],
      sources: ["S589", "S591", "S592", "S10"],
    },
    miniature_pinscher: {
      aka: "pritlikavi pinč, pinč, min pin, Miniature Pinscher, Zwergpinscher",
      text: [
        "Pritlikavi pinč izvira iz Nemčije; FCI ga uvršča med pinče in šnavcerje (skupina 2) in ga opisuje kot pomanjšano podobo nemškega pinča – živahnega, ognjevitega, samozavestnega in uravnovešenega. Dlaka je kratka, gosta, gladka in svetleča, enobarvno jelenje rdeča do temno rdečerjava ali črna s porjavelimi oznakami, rep je naraven. Standard FCI za pse in psice navaja višino 25–30\u00a0cm in težo 4–6\u00a0kg; kot drugi zelo majhni psi zraste do približno 8–12 mesecev (PetMD).",
        "PDSA za te energične, nemirne male pse priporoča do pol ure gibanja na dan, pravi, da za dlako običajno zadošča česanje enkrat na teden, in opozarja, da so lahko trmasti in samostojni, zato vzgoja zahteva vajo in potrpežljivost. PetMD pravi, da so ob pravi socializaciji in vzgoji lahko odlični družinski psi. VCA pasmo opisuje kot igrivo in zelo dobro z otroki, vendar ga zelo majhni ali neukrotljivi otroci pri grobi igri lahko poškodujejo; zaradi tanke dlake in majhnosti ga hitro zebe. PDSA navaja povprečno življenjsko dobo več kot 12 let, PetMD 12–16 let.",
      ],
      sources: ["S594", "S595", "S596", "S597", "S10"],
    },
    pyrenean_mountain_dog: {
      aka: "pirenejski gorski pes, pirenejski pes, pirenejec, patou, Pyrenean Mountain Dog, Great Pyrenees, Chien de Montagne des Pyrénées",
      text: [
        "Pirenejski gorski pes – v ZDA „Great Pyrenees“ – izvira iz Francije; FCI ga uvršča med molose gorskega tipa (skupina 2) in opisuje kot psa velike rasti, mogočnega in močne postave, a z določeno eleganco. Dlaka je bela ali bela z jazbečastimi, volčje sivimi, bledo rumenimi ali oranžnimi lisami na glavi in ušesih. Standard FCI navaja višino 70–80\u00a0cm za pse in 65–75\u00a0cm za psice; PDSA navaja povprečno težo 40–50\u00a0kg. Kot drugi zelo veliki psi zraste do približno 18–24 mesecev (PetMD).",
        "Royal Kennel Club priporoča do eno uro gibanja na dan, pravi, da je primeren za veliko hišo z velikim vrtom, da potrebuje nego dlake večkrat na teden, da mu dlaka izpada in da običajno živi manj kot deset let (PetMD in VCA navajata 10–12 let). PDSA jih opisuje kot nežne velikane – mirne, dobrodušne pse, ki se običajno dobro razumejo z vsemi – in pravi, da vzgoja zahteva potrpežljivost in nagrajevanje. VCA piše, da je vdan družini, posebej otrokom, in da je zgodnja socializacija zelo pomembna; PetMD dodaja, da se dobro razume z drugimi ljubljenčki, a je morda najbolje v domu brez majhnih otrok, ter svetuje, da se okoli obrokov izogibamo napornemu gibanju zaradi nevarnosti napenjanja želodca.",
      ],
      sources: ["S599", "S600", "S603", "S604", "S605", "S10"],
    },
    soft_coated_wheaten_terrier: {
      aka: "irski mehkodlaki pšenični terier, pšenični terier, irski pšenični terier, wheaten terier, Soft Coated Wheaten Terrier, Wheaten Terrier, SCWT",
      text: [
        "Irski mehkodlaki pšenični terier (Soft Coated Wheaten Terrier) izvira z Irske; FCI ga uvršča med velike in srednje terierje. Standard Royal Kennel Cluba opisuje srednje velikega, kompaktnega, pokončnega terierja z mehko, svilnato dlako pšenične barve, ki pada v ohlapnih kodrih ali valovih – dobrovoljnega, živahnega in pogumnega, polnega samozavesti in humorja. Edina barva je čista pšenična. PDSA navaja povprečno višino 46–49\u00a0cm in povprečno težo 16–20,5\u00a0kg (standard Kennel Cluba navaja za pse 16–20,5\u00a0kg, psice so nekoliko lažje); kot drugi srednje veliki psi zraste do približno 12–15 mesecev (PetMD).",
        "Royal Kennel Club priporoča do eno uro gibanja na dan, pravi, da je primeren za majhno hišo, da potrebuje nego dlake vsak dan in da mu dlaka ne izpada. Velika britanska raziskava (McMillan 2024, prek Dogs Trust) navaja mediano pričakovane življenjske dobe 13,7 leta; PetMD in VCA navajata 12–14 let. PDSA jih opisuje kot prijazne, zanesljive pse, ki so odlični družinski ljubljenčki, a so lahko nekoliko trmasti. VCA piše, da je zaradi nežne in igrive narave dobra izbira za otroke; PetMD dodaja, da naj bo igra z otroki pod nadzorom, da ne mara biti dolgo sam, in svetuje obisk pasjega frizerja vsake štiri do šest tednov, kopanje približno enkrat na mesec in čiščenje ušes vsak teden ali dva.",
      ],
      sources: ["S608", "S610", "S612", "S613", "S614", "S123", "S10"],
    },
    irish_wolfhound: {
      aka: "irski volčji hrt, volčji hrt, irski hrt, irski volcji hrt, Irish Wolfhound, Wolfhound",
      text: [
        "Irski volčji hrt (Irish Wolfhound) izvira z Irske; FCI ga uvršča med hrte z ostro dlako. PDSA navaja povprečno višino 71–79\u00a0cm in povprečno težo 40–55\u00a0kg; kot drugi zelo veliki psi zraste do približno 18–24 mesecev (PetMD). Royal Kennel Club ga uvršča med zelo velike pse in pravi, da je primeren za veliko hišo z velikim vrtom na podeželju.",
        "Royal Kennel Club priporoča več kot dve uri gibanja na dan in nego dlake večkrat na teden ter pravi, da mu dlaka izpada. Kennel Club in PDSA navajata življenjsko dobo pod 10 let; PetMD navaja 6–8 let. PDSA ga zaradi velikosti in moči ne priporoča za dom z manjšimi otroki, zaradi močnega lovskega nagona ne z manjšimi ljubljenčki, in pravi, da naj nikoli ne bo sam več kot štiri ure. PetMD svetuje socializacijo mladička od prvega dne doma, brez gibanja tik pred obrokom ali po njem (zasuk želodca) in čiščenje ušes vsaka dva do štiri tedne.",
      ],
      sources: ["S615", "S617", "S619", "S620", "S10"],
    },
    american_staffordshire_terrier: {
      aka: "ameriški staffordshirski terier, ameriški stafordširski terier, amstaff, ameriski staffordshirski terier, American Staffordshire Terrier, AmStaff",
      text: [
        "Ameriški staffordshirski terier (American Staffordshire Terrier) izvira iz ZDA; FCI ga uvršča med terierje bulterierskega tipa. Standard zahteva veliko moč glede na velikost in navaja višino 46–48\u00a0cm za samce in 43–46\u00a0cm za samice, teže pa ne. PetMD navaja 40–70 funtov (približno 18–32\u00a0kg) za oba spola; pes te velikosti zraste do približno 12–15 mesecev (PetMD).",
        "PetMD priporoča vsaj 60 minut gibanja na dan in pravi, da je potrpežljiv in ljubeč z otroki, da je lahko nagnjen k tesnobi ob ločitvi in da je zaradi močnega lovskega nagona življenje z manjšimi psi ali mačkami lahko težje. Britanska raziskava (McMillan in sod., 2024, v tabeli Dogs Trust) navaja mediano pričakovane življenjske dobe 12,5 leta; PetMD navaja 12–16 let. VCA priporoča česanje enkrat na teden; PetMD svetuje socializacijo mladička, brez gibanja takoj po obroku (zasuk želodca) ter kopanje in čiščenje ušes približno vsakih 4–6 tednov.",
      ],
      sources: ["S625", "S626", "S628", "S629", "S123", "S10"],
    },
    lagotto_romagnolo: {
      aka: "lagotto, lagotti, romanjski vodni pes, pes za tartufe, Lagotto Romagnolo, Romagna Water Dog",
      text: [
        "Lagotto romagnolo (Lagotto Romagnolo) je majhen do srednje velik kodrodlaki vodni pes iz Italije, znan kot pes za iskanje tartufov; FCI ga uvršča med vodne pse. Standard navaja višino 43–48\u00a0cm in težo 13–16\u00a0kg za samce ter 41–46\u00a0cm in 11–14\u00a0kg za samice; pes te velikosti zraste do približno 12–15 mesecev (PetMD).",
        "Royal Kennel Club ga opisuje kot odličnega in pozornega družinskega spremljevalca, priporoča več kot dve uri gibanja na dan in česanje večkrat na teden, pravi, da se ne lisa, in navaja življenjsko dobo več kot 12 let; po PetMD lahko dočaka 15–17 let. PetMD poudarja, da potrebuje stalne miselne in telesne izzive ter veliko socializacije, ker je lahko plašen; Woodgreen pravi, da težko prenaša pogosto samoto, in priporoča obisk frizerja vsakih šest do osem tednov.",
      ],
      sources: ["S630", "S631", "S632", "S633", "S635", "S636", "S10"],
    },
    alaskan_malamute: {
      aka: "malamut, aljaski malamut, malamute, Alaskan Malamute",
      text: [
        "Aljaški malamut (Alaskan Malamute) je eden najstarejših arktičnih vlečnih psov: močan, krepko grajen nordijski vlečni pes iz ZDA z gosto, grobo dlako. Standard FCI navaja želeno velikost 63,5\u00a0cm in 38\u00a0kg za samce ter 58,5\u00a0cm in 34\u00a0kg za samice; PDSA navaja 58–64\u00a0cm in 34–39\u00a0kg. Pes te velikosti zraste do približno 15–18 mesecev (PetMD), PDSA pa navaja življenjsko dobo več kot 10 let (PetMD: 10–14 let).",
        "PDSA priporoča najmanj dve uri napornega gibanja in česanje vsak dan ter pravi, da se malamuti močno lisajo, imajo zelo močan lovski nagon, ne smejo biti sami več kot štiri ure in se najbolje znajdejo pri aktivnih odraslih ali v družinah s starejšimi otroki; za začetnike so po PDSA zahtevni. PetMD svetuje pregled ušes enkrat na teden in kopanje vsakih 6–8 tednov ter opozarja, da zaradi goste dlake težko prenašajo vročino.",
      ],
      sources: ["S637", "S639", "S640", "S10"],
    },
    basenji: {
      aka: "basendži, basendzi, pes, ki ne laja, kongovski pes, Basenji, African Barkless Dog",
      text: [
        "Basenji je lahek, fino grajen lovski pes iz Srednje Afrike, ki ne laja, ampak se oglaša s svojim „jodlanjem“; FCI ga uvršča med primitivne pasme. PDSA navaja višino 40–43\u00a0cm in težo 9–11\u00a0kg. Pes te velikosti zraste do približno 9–12 mesecev (PetMD), PDSA pa navaja življenjsko dobo več kot 12 let (WebMD: 13–14 let).",
        "PDSA priporoča vsaj uro gibanja na dan (približno 60–90 minut), veliko miselnih izzivov in česanje enkrat na teden; basenjije opisuje kot zadržane, a zanesljive, trmaste in brez občutka za promet. WebMD pravi, da lovijo vse, kar je videti kot plen, potrebujejo zelo visoko ograjo ali stalen nadzor in so z majhnimi otroki le zmerno dobri, ter svetuje čiščenje ušes vsak teden in ščetkanje zob vsaj dvakrat na teden.",
      ],
      sources: ["S642", "S644", "S646", "S10"],
    },
    greater_swiss_mountain_dog: {
      aka: "veliki švicarski planšar, švicarski planšar, Swissy, Greater Swiss Mountain Dog, Grosser Schweizer Sennenhund",
      text: [
        "Veliki švicarski planšarski pes (pri FCI in v Veliki Britaniji »Great Swiss Mountain Dog«) je čvrst, mišičast vlečni pes močnih kosti iz Švice, trobarven: črn s somernimi rjavkastimi in belimi oznakami. Standard FCI navaja višino 65–72 cm za samce in 60–68 cm za samice, teže pa ne; WebMD navaja 52–64 kg za samce in 39–50 kg za samice. Pes te velikosti zraste do okoli 18–24 mesecev (PetMD), Royal Kennel Club pa navaja življenjsko dobo več kot 10 let (PetMD: 8–11 let).",
        "Royal Kennel Club priporoča do eno uro gibanja na dan in česanje enkrat na teden ter navaja, da mu izpada dlaka in da potrebuje veliko hišo z velikim vrtom. PetMD ga opisuje kot odličnega družinskega psa, ki je nežen z otroki (igro z otroki je vedno treba nadzorovati), svetuje tedensko čiščenje ušes in naj se pes ne giba tik pred obrokom ali po njem zaradi nevarnosti napenjanja želodca (GDV); WebMD svetuje vsakodnevno ščetkanje zob in čim manj priboljškov, ker se pasma rada zredi.",
      ],
      sources: ["S653", "S654", "S656", "S658", "S10"],
    },
    british_shorthair: {
      aka: "britanka, British Blue",
      text: [
        "Britanska kratkodlaka mačka je čvrsta mačka z gosto dlako in velikimi okroglimi očmi – CFA jo imenuje mačka „medvedek“. Večina ljudi si jo predstavlja modro-sivo, a je v več barvah in vzorcih. Počasi dozoreva: po CFA doseže polno velikost pri približno treh letih, po VCA telesna zrelost lahko traja do pet let.",
        "CFA jo opisuje kot zelo ljubečo mačko, ki se naveže na svoje ljudi; razume se z vsemi v gospodinjstvu ne glede na starost, a običajno ne mara, da jo nosite naokrog, in živela je že s psi, kunci in pticami. VCA navaja zmerno aktivnost in svetuje, da dlako počešete vsaj enkrat na teden. Rodovniški mucki gredo v nov dom običajno pri 12–13 tednih (PDSA).",
      ],
      sources: ["C13", "C27", "C28"],
    },
    ragdoll: {
      aka: "ragdolka, ragdoll mačka, Rag doll",
      text: [
        "CFA opisuje ragdolla kot veliko, umirjeno mačko s poldolgo, gosto in svilnato dlako ter modrimi očmi. Temnejše „točke“ ima v več vzorcih – colourpoint brez bele, mitted z belimi tačkami, bicolour z več bele in van. Počasi dozoreva: polno barvo dlake doseže pri dveh letih, polno velikost in težo pa pri približno štirih.",
        "CFA ga opisuje kot nežno mačko, ki vas pričaka pri vratih in vam sledi iz sobe v sobo; pogosto se igra brez iztegnjenih krempljev. PetMD piše, da je primeren tudi za družine z otroki, a naj bo prvo srečanje z otroki ali drugimi ljubljenčki počasno in pod nadzorom, ter navaja, da nekaterim ragdollom zadošča česanje enkrat do dvakrat na teden; CFA svetuje redno česanje. Rodovniški mucki gredo v nov dom običajno pri 12–13 tednih (PDSA).",
      ],
      sources: ["C13", "C30", "C32"],
    },
    siberian_cat: {
      aka: "sibirka, Siberian",
      text: [
        "GCCF opisuje sibirsko mačko kot pasmo, ki se razvija počasi, z gosto, vremensko odporno dlako: pod bolj grobo krovno dlako ima gosto, mehko podlanko, ki jo spomladi in jeseni močno menja. Samci tehtajo približno 7,7–11,8\u00a0kg, samice 5,9–7,7\u00a0kg, popolnoma razvita je lahko šele pri štirih do petih letih, GCCF pa navaja življenjsko dobo 12 do 15 let ali več.",
        "GCCF jo opisuje kot energično in igrivo, a potrpežljivo mačko – dobro izbiro za družine z majhnimi otroki –, ki se dobro razume tudi z drugimi ljubljenčki, tudi s psi. PetMD svetuje česanje vsaj enkrat na teden, med spomladanskim in jesenskim linjanjem pa več, in poudarja, da sibirska mačka ne velja za hipoalergeno. Rodovniški mucki gredo v nov dom običajno pri 12–13 tednih (PDSA).",
      ],
      sources: ["C13", "C34", "C35"],
    },
    maine_coon: {
      aka: "maine coon mačka, majkun",
      text: [
        "Maine Coon velja za eno največjih pasem domačih mačk: ima mišičasto, pravokotno telo s širokimi prsmi, velike tačke in dolg, košat rep. TICA navaja, da odrasli samci tehtajo v povprečju približno 5,9–8,2\u00a0kg, samice 4,1–5,9\u00a0kg, CFA pa, da so nekateri samci težji od 9\u00a0kg. Raste počasi: po CFA se pogosto povsem razvije šele pri treh ali štirih letih, po TICA lahko popolna zrelost traja tri do pet let.",
        "TICA ga opisuje kot nežno, prijazno in igrivo mačko, CFA kot družabno, zvesto in inteligentno; namesto mijavkanja se pogosto oglaša s čivkajočim trilčkom. Vetstreet piše, da se razume z vsemi, tudi z otroki, psi in drugimi mačkami. Ima težko, poldolgo dlako, ki je na ramenih krajša, na ovratniku, trebuhu in zadnjem delu pa daljša. Viri se glede nege razlikujejo: Vetstreet navaja, da zadošča česanje enkrat na teden, CFA svetuje krtačenje ali česanje vsaj nekajkrat na teden, TICA pa, da gostejša dlaka lahko potrebuje vsakodnevno česanje. Rodovniški mucki gredo v nov dom običajno pri 12–13 tednih (PDSA).",
      ],
      sources: ["C13", "C17", "C18"],
    },
    bengal: {
      aka: "bengalka, Bengal",
      text: [
        "PDSA opisuje bengalsko mačko kot zelo inteligentno in energično mačko, ki potrebuje veliko miselnih izzivov in priložnosti za gibanje ter ima rada visoko razgledno točko, na primer mačje drevo. Je ljubeča, a se bo raje zvila ob vas kot v vašem naročju, in zna biti precej glasna. VCA navaja, da bengalke rastejo počasi in lahko telesno dozorijo šele pri dveh letih.",
        "Njena kratka, mehka, pegasta ali marmorirana dlaka potrebuje le rahlo krtačenje ali česanje enkrat na teden (PDSA). PetMD opozarja, da bengalka morda ni najboljša izbira za družine z majhnimi otroki, s psi in drugimi mačkami pa se ob pravilnem uvajanju lahko razume. Pasma je nastala s križanjem azijske leopardje mačke z domačimi mačkami; PetPrep prikazuje le registrirano domačo bengalsko mačko. Rodovniški mucki gredo v nov dom običajno pri 12–13 tednih (PDSA).",
      ],
      sources: ["C13", "C44", "C45", "C46"],
    },
    norwegian_forest_cat: {
      aka: "wegie, skogkatt, Norwegian Forest Cat",
      text: [
        "GCCF opisuje norveško gozdno mačko kot nežno in prijazno mačko, ki rada živi v družini. Počasi dozoreva in povsem zraste šele pri približno štirih do petih letih; samci tehtajo približno 5,4–7,3\u00a0kg, samice 4,1–5,4\u00a0kg, GCCF pa navaja življenjsko dobo 14 do 16 let.",
        "Ima veliko energije, rada se igra in pleza; po GCCF dobro prenaša otroke, ki jo spoštujejo, druge mačke in pse, ki so navajeni mačk. PetMD svetuje česanje in krtačenje vsaj enkrat na teden, med spomladanskim in jesenskim linjanjem pogosteje, in opozarja, da se lahko pojavi ločitvena tesnoba, če je pogosto in dolgo sama. Rodovniški mucki gredo v nov dom običajno pri 12–13 tednih (PDSA).",
      ],
      sources: ["C13", "C37", "C38"],
    },
  },
};

export default sl;
