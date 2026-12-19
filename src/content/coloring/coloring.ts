import type { Locale, PageKey } from "@/i18n/config";

/**
 * Free printable colouring pages (David 2026-10-31): line art made from PetPrep's own AI breed
 * portraits and Curio (CGP exception: line art only for colouring pages). Files live in
 * public/coloring/<id>.png (1-bit, 1792×2620, logo outline in the bottom band) and <id>.a4.pdf / <id>.letter.pdf (scripts/coloring-pdf.mjs).
 * Every page carries one sourced tip that links to a care or breed page — never a new claim.
 */
export type ColoringTip =
  | { kind: "food"; species: "dog" | "cat"; slug: string }
  | { kind: "breed"; breed: string; key: "exercise" | "coat" | "mind" }
  | { kind: "page"; page: PageKey };

export type ColoringAnimal = "dog" | "cat" | "curio";

export type ColoringPage = {
  id: string;
  animal: ColoringAnimal;
  tip: ColoringTip;
  title: Record<Locale, string>;
  slug: Record<Locale, string>;
  alt: Record<Locale, string>;
};

export const coloringUpdated = "2026-12-17";
export const coloringSize = { width: 1792, height: 2620 };

/** Order = order on the hub and in the printable book (keep scripts/coloring-pdf.mjs in sync). */
/** Polish plural: 1 / 2–4 (not 12–14) / otherwise; non-integers take the 2–4 form. */
function plForm(n: number, one: string, few: string, many: string): string {
  if (!Number.isInteger(n)) return few;
  if (n === 1) return one;
  const m10 = n % 10, m100 = n % 100;
  return m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? few : many;
}

/** Czech plural: 1 / 2–4 / otherwise (0, 5+); non-integers take the genitive (many) form. */
function csForm(n: number, one: string, few: string, many: string): string {
  if (!Number.isInteger(n)) return many;
  if (n === 1) return one;
  return n >= 2 && n <= 4 ? few : many;
}

/** Croatian plural: 1, 21, 31… (not 11) / 2–4, 22–24… (not 12–14) / otherwise; non-integers take the 2–4 form ("2,5 godine"). */
function hrForm(n: number, one: string, few: string, many: string): string {
  if (!Number.isInteger(n)) return few;
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  return m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? few : many;
}

export const coloringPages: ColoringPage[] = [
  {
    id: "curio-hello",
    animal: "curio",
    tip: { kind: "page", page: "curio" },
    title: { en: "Curio says hello", sl: "Curio pozdravlja", de: "Curio sagt Hallo", fr: "Curio dit bonjour", es: "Curio te saluda", it: "Curio ti saluta", pt: "O Curio diz olá", nl: "Curio zegt hallo", pl: "Curio mówi cześć", cs: "Curio tě zdraví", hr: "Curio te pozdravlja", sv: "Curio säger hej", da: "Curio siger hej", fi: "Curio sanoo hei", nb: "Curio sier hei" },
    slug: { en: "curio-says-hello", sl: "curio-pozdravlja", de: "curio-sagt-hallo", fr: "curio-dit-bonjour", es: "curio-te-saluda", it: "curio-ti-saluta", pt: "o-curio-diz-ola", nl: "curio-zegt-hallo", pl: "curio-mowi-czesc", cs: "curio-te-zdravi", hr: "curio-te-pozdravlja", sv: "curio-sager-hej", da: "curio-siger-hej", fi: "curio-sanoo-hei", nb: "curio-sier-hei" },
    alt: { en: "Colouring page: Curio, the PetPrep mascot, waving on a hill with flowers, the sun and clouds.", sl: "Pobarvanka: Curio, maskota PetPrepa, maha na griču s cvetlicami, soncem in oblaki.", de: "Ausmalbild: Curio, das PetPrep-Maskottchen, winkt auf einem Hügel mit Blumen, Sonne und Wolken.", fr: "Coloriage : Curio, la mascotte de PetPrep, fait coucou sur une colline avec des fleurs, le soleil et des nuages.", es: "Dibujo para colorear: Curio, la mascota de PetPrep, saluda con la mano en una colina con flores, sol y nubes.", it: "Disegno da colorare: Curio, la mascotte di PetPrep, saluta con la mano su una collina con fiori, sole e nuvole.", pt: "Desenho para colorir: o Curio, a mascote do PetPrep, a acenar numa colina com flores, o sol e nuvens.", nl: "Kleurplaat: Curio, de mascotte van PetPrep, zwaait op een heuvel met bloemen, de zon en wolken.", pl: "Kolorowanka: Curio, maskotka PetPrep, macha na wzgórzu wśród kwiatów, a na niebie świeci słońce i płyną chmury.", cs: "Omalovánka: Curio, maskot PetPrepu, mává na kopci plném květin, nad ním svítí slunce a plují mraky.", hr: "Bojanka: Curio, maskota PetPrepa, maše na brežuljku punom cvijeća, a iznad njega sja sunce i plove oblaci.", sv: "Målarbild: Curio, PetPreps maskot, vinkar på en kulle med blommor, solen och moln.", da: "Tegning til farvelægning: Curio, PetPreps maskot, vinker på en bakke med blomster, sol og skyer.", fi: "Värityskuva: PetPrepin maskotti Curio vilkuttaa kukkulalla kukkien, auringon ja pilvien keskellä.", nb: "Fargeleggingsark: Curio, maskoten til PetPrep, vinker på en bakke med blomster, sol og skyer." },
  },
  {
    id: "golden-retriever-ball",
    animal: "dog",
    tip: { kind: "breed", breed: "golden_retriever", key: "exercise" },
    title: { en: "Golden retriever with a ball", sl: "Zlati prinašalec z žogo", de: "Golden Retriever mit Ball", fr: "Golden retriever avec une balle", es: "Golden retriever con una pelota", it: "Golden retriever con la palla", pt: "Golden retriever com uma bola", nl: "Golden retriever met een bal", pl: "Golden retriever z piłką", cs: "Zlatý retrívr s míčkem", hr: "Zlatni retriver s lopticom", sv: "Golden retriever med en boll", da: "Golden retriever med en bold", fi: "Kultainennoutaja ja pallo", nb: "Golden retriever med ball" },
    slug: { en: "golden-retriever-with-a-ball", sl: "zlati-prinasalec-z-zogo", de: "golden-retriever-mit-ball", fr: "golden-retriever-avec-une-balle", es: "golden-retriever-con-una-pelota", it: "golden-retriever-con-la-palla", pt: "golden-retriever-com-uma-bola", nl: "golden-retriever-met-een-bal", pl: "golden-retriever-z-pilka", cs: "zlaty-retrivr-s-mickem", hr: "zlatni-retriver-s-lopticom", sv: "golden-retriever-med-en-boll", da: "golden-retriever-med-en-bold", fi: "kultainennoutaja-ja-pallo", nb: "golden-retriever-med-ball" },
    alt: { en: "Colouring page: a golden retriever running across a park with a ball in its mouth.", sl: "Pobarvanka: zlati prinašalec teče po parku z žogo v gobčku.", de: "Ausmalbild: ein Golden Retriever, der mit einem Ball im Maul durch einen Park läuft.", fr: "Coloriage : un golden retriever court dans un parc, une balle dans la gueule.", es: "Dibujo para colorear: un golden retriever corre por un parque con una pelota en la boca.", it: "Disegno da colorare: un golden retriever corre in un parco con una palla in bocca.", pt: "Desenho para colorir: um golden retriever a correr num parque com uma bola na boca.", nl: "Kleurplaat: een golden retriever rent met een bal in zijn bek door een park.", pl: "Kolorowanka: golden retriever biegnie przez park z piłką w pysku.", cs: "Omalovánka: zlatý retrívr běží parkem s míčkem v tlamě.", hr: "Bojanka: zlatni retriver trči kroz park s lopticom u zubima.", sv: "Målarbild: en golden retriever springer genom en park med en boll i munnen.", da: "Tegning til farvelægning: en golden retriever løber gennem en park med en bold i munden.", fi: "Värityskuva: kultainennoutaja juoksee puistossa pallo suussaan.", nb: "Fargeleggingsark: en golden retriever løper gjennom en park med en ball i munnen." },
  },
  {
    id: "golden-retriever-bed",
    animal: "dog",
    tip: { kind: "breed", breed: "golden_retriever", key: "coat" },
    title: { en: "Golden retriever on its bed", sl: "Zlati prinašalec na postelji", de: "Golden Retriever auf seinem Bett", fr: "Golden retriever sur son panier", es: "Golden retriever en su cama", it: "Golden retriever sul suo lettino", pt: "Golden retriever na sua cama", nl: "Golden retriever in zijn mand", pl: "Golden retriever na swoim legowisku", cs: "Zlatý retrívr na pelíšku", hr: "Zlatni retriver na svom ležaju", sv: "Golden retriever i sin bädd", da: "Golden retriever i sin seng", fi: "Kultainennoutaja pedillään", nb: "Golden retriever i sengen sin" },
    slug: { en: "golden-retriever-on-its-bed", sl: "zlati-prinasalec-na-postelji", de: "golden-retriever-auf-seinem-bett", fr: "golden-retriever-sur-son-panier", es: "golden-retriever-en-su-cama", it: "golden-retriever-sul-suo-lettino", pt: "golden-retriever-na-sua-cama", nl: "golden-retriever-in-zijn-mand", pl: "golden-retriever-na-swoim-legowisku", cs: "zlaty-retrivr-na-pelisku", hr: "zlatni-retriver-na-svom-lezaju", sv: "golden-retriever-i-sin-badd", da: "golden-retriever-i-sin-seng", fi: "kultainennoutaja-pedillaan", nb: "golden-retriever-i-sengen-sin" },
    alt: { en: "Colouring page: a golden retriever lying on a round dog bed, with a brush on the floor.", sl: "Pobarvanka: zlati prinašalec leži na okrogli pasji postelji, na tleh je krtača.", de: "Ausmalbild: ein Golden Retriever liegt auf einem runden Hundebett, auf dem Boden eine Bürste.", fr: "Coloriage : un golden retriever couché sur un panier rond, une brosse posée par terre.", es: "Dibujo para colorear: un golden retriever tumbado en una cama redonda para perros, con un cepillo en el suelo.", it: "Disegno da colorare: un golden retriever sdraiato su un lettino rotondo per cani, con una spazzola sul pavimento.", pt: "Desenho para colorir: um golden retriever deitado numa cama redonda para cães, com uma escova no chão.", nl: "Kleurplaat: een golden retriever ligt in een ronde hondenmand, met een borstel op de grond.", pl: "Kolorowanka: golden retriever leży na okrągłym psim legowisku, a na podłodze widać szczotkę.", cs: "Omalovánka: zlatý retrívr leží na kulatém psím pelíšku, na zemi je kartáč.", hr: "Bojanka: zlatni retriver leži na okruglom ležaju za pse, a na podu je četka.", sv: "Målarbild: en golden retriever ligger i en rund hundbädd, med en borste på golvet.", da: "Tegning til farvelægning: en golden retriever ligger i en rund hundeseng med en børste på gulvet.", fi: "Värityskuva: kultainennoutaja makaa pyöreällä koiranpedillä ja lattialla on harja.", nb: "Fargeleggingsark: en golden retriever ligger i en rund hundeseng, og på gulvet ligger en børste." },
  },
  {
    id: "labrador-lake",
    animal: "dog",
    tip: { kind: "breed", breed: "labrador_retriever", key: "exercise" },
    title: { en: "Labrador retriever by the lake", sl: "Labradorec ob jezeru", de: "Labrador Retriever am See", fr: "Labrador au bord du lac", es: "Labrador junto al lago", it: "Labrador in riva al lago", pt: "Labrador junto ao lago", nl: "Labrador retriever bij het meer", pl: "Labrador retriever nad jeziorem", cs: "Labradorský retrívr u jezera", hr: "Labrador retriver uz jezero", sv: "Labrador retriever vid sjön", da: "Labrador retriever ved søen", fi: "Labradorinnoutaja järven rannalla", nb: "Labrador retriever ved innsjøen" },
    slug: { en: "labrador-retriever-by-the-lake", sl: "labradorec-ob-jezeru", de: "labrador-retriever-am-see", fr: "labrador-au-bord-du-lac", es: "labrador-junto-al-lago", it: "labrador-in-riva-al-lago", pt: "labrador-junto-ao-lago", nl: "labrador-retriever-bij-het-meer", pl: "labrador-retriever-nad-jeziorem", cs: "labradorsky-retrivr-u-jezera", hr: "labrador-retriver-uz-jezero", sv: "labrador-retriever-vid-sjon", da: "labrador-retriever-ved-soeen", fi: "labradorinnoutaja-jarven-rannalla", nb: "labrador-retriever-ved-innsjoen" },
    alt: { en: "Colouring page: a labrador retriever with a stick in its mouth at the edge of a lake.", sl: "Pobarvanka: labradorec s palico v gobčku ob jezeru.", de: "Ausmalbild: ein Labrador Retriever mit einem Stock im Maul am Ufer eines Sees.", fr: "Coloriage : un labrador avec un bâton dans la gueule, au bord d’un lac.", es: "Dibujo para colorear: un labrador retriever con un palo en la boca a la orilla de un lago.", it: "Disegno da colorare: un labrador retriever con un bastone in bocca in riva a un lago.", pt: "Desenho para colorir: um labrador com um pau na boca à beira de um lago.", nl: "Kleurplaat: een labrador retriever met een stok in zijn bek aan de rand van een meer.", pl: "Kolorowanka: labrador retriever z patykiem w pysku na brzegu jeziora.", cs: "Omalovánka: labradorský retrívr s klackem v tlamě na břehu jezera.", hr: "Bojanka: labrador retriver sa štapom u zubima na obali jezera.", sv: "Målarbild: en labrador retriever med en pinne i munnen vid kanten av en sjö.", da: "Tegning til farvelægning: en labrador retriever med en pind i munden ved bredden af en sø.", fi: "Värityskuva: labradorinnoutaja järven rannalla keppi suussaan.", nb: "Fargeleggingsark: en labrador retriever med en pinne i munnen i vannkanten ved en innsjø." },
  },
  {
    id: "labrador-puppy-bowls",
    animal: "dog",
    tip: { kind: "food", species: "dog", slug: "grapes" },
    title: { en: "Labrador puppy and its bowls", sl: "Mladiček labradorca in njegovi skledi", de: "Labrador-Welpe mit seinen Näpfen", fr: "Chiot labrador et ses gamelles", es: "Cachorro de labrador y sus cuencos", it: "Cucciolo di labrador e le sue ciotole", pt: "Cachorro labrador e as suas tigelas", nl: "Labradorpup met zijn bakjes", pl: "Szczeniak labradora i jego miski", cs: "Štěně labradora a jeho misky", hr: "Štene labradora i njegove zdjelice", sv: "Labradorvalp med sina skålar", da: "Labradorhvalp og dens skåle", fi: "Labradorinpentu ja sen kupit", nb: "Labradorvalp med skålene sine" },
    slug: { en: "labrador-puppy-and-its-bowls", sl: "mladicek-labradorca-in-skledi", de: "labrador-welpe-mit-seinen-naepfen", fr: "chiot-labrador-et-ses-gamelles", es: "cachorro-de-labrador-y-sus-cuencos", it: "cucciolo-di-labrador-e-le-sue-ciotole", pt: "cachorro-labrador-e-as-suas-tacas", nl: "labradorpup-met-zijn-bakjes", pl: "szczeniak-labradora-i-jego-miski", cs: "stene-labradora-a-jeho-misky", hr: "stene-labradora-i-njegove-zdjelice", sv: "labradorvalp-med-sina-skalar", da: "labradorhvalp-og-dens-skaale", fi: "labradorinpentu-ja-sen-kupit", nb: "labradorvalp-med-skalene-sine" },
    alt: { en: "Colouring page: a labrador puppy sitting in a kitchen next to its food and water bowls.", sl: "Pobarvanka: mladiček labradorca sedi v kuhinji poleg sklede za hrano in sklede za vodo.", de: "Ausmalbild: ein Labrador-Welpe sitzt in einer Küche neben seinem Futter- und Wassernapf.", fr: "Coloriage : un chiot labrador assis dans une cuisine, à côté de sa gamelle de nourriture et de sa gamelle d’eau.", es: "Dibujo para colorear: un cachorro de labrador sentado en una cocina junto a su cuenco de comida y su cuenco de agua.", it: "Disegno da colorare: un cucciolo di labrador seduto in cucina accanto alla ciotola del cibo e a quella dell’acqua.", pt: "Desenho para colorir: um cachorro labrador sentado numa cozinha, ao lado da tigela da comida e da tigela da água.", nl: "Kleurplaat: een labradorpup zit in een keuken naast zijn voerbak en waterbak.", pl: "Kolorowanka: szczeniak labradora siedzi w kuchni obok swojej miski na jedzenie i miski na wodę.", cs: "Omalovánka: štěně labradora sedí v kuchyni vedle misky na krmení a misky na vodu.", hr: "Bojanka: štene labradora sjedi u kuhinji pokraj svoje zdjelice za hranu i zdjelice za vodu.", sv: "Målarbild: en labradorvalp sitter i ett kök bredvid sin matskål och sin vattenskål.", da: "Tegning til farvelægning: en labradorhvalp sidder i et køkken ved siden af sin mad- og vandskål.", fi: "Värityskuva: labradorinpentu istuu keittiössä ruoka- ja vesikuppiensa vieressä.", nb: "Fargeleggingsark: en labradorvalp sitter på et kjøkken ved siden av mat- og vannskålen sin." },
  },
  {
    id: "border-collie-frisbee",
    animal: "dog",
    tip: { kind: "breed", breed: "border_collie", key: "exercise" },
    title: { en: "Border collie catching a frisbee", sl: "Border collie lovi frizbi", de: "Border Collie fängt ein Frisbee", fr: "Border collie qui attrape un frisbee", es: "Border collie atrapando un frisbee", it: "Border collie che afferra un frisbee", pt: "Border collie a apanhar um frisbee", nl: "Border collie vangt een frisbee", pl: "Border collie łapie frisbee", cs: "Border kolie chytá frisbee", hr: "Border collie hvata frizbi", sv: "Border collie fångar en frisbee", da: "Border collie griber en frisbee", fi: "Bordercollie nappaa frisbeen", nb: "Border collie fanger en frisbee" },
    slug: { en: "border-collie-catching-a-frisbee", sl: "border-collie-lovi-frizbi", de: "border-collie-faengt-ein-frisbee", fr: "border-collie-qui-attrape-un-frisbee", es: "border-collie-atrapando-un-frisbee", it: "border-collie-che-afferra-un-frisbee", pt: "border-collie-a-apanhar-um-frisbee", nl: "border-collie-vangt-een-frisbee", pl: "border-collie-lapie-frisbee", cs: "border-kolie-chyta-frisbee", hr: "border-collie-hvata-frizbi", sv: "border-collie-fangar-en-frisbee", da: "border-collie-griber-en-frisbee", fi: "bordercollie-nappaa-frisbeen", nb: "border-collie-fanger-en-frisbee" },
    alt: { en: "Colouring page: a border collie leaping to catch a flying disc in a meadow.", sl: "Pobarvanka: border collie skoči, da ujame leteči disk na travniku.", de: "Ausmalbild: ein Border Collie springt auf einer Wiese hoch, um eine fliegende Scheibe zu fangen.", fr: "Coloriage : un border collie bondit dans une prairie pour attraper un disque volant.", es: "Dibujo para colorear: un border collie salta en un prado para atrapar un disco volador.", it: "Disegno da colorare: un border collie salta in un prato per afferrare al volo un frisbee.", pt: "Desenho para colorir: um border collie a saltar num prado para apanhar um disco voador.", nl: "Kleurplaat: een border collie springt in een weiland op om een frisbee te vangen.", pl: "Kolorowanka: border collie skacze na łące, żeby złapać latający dysk.", cs: "Omalovánka: border kolie vyskočí na louce, aby chytila létající disk.", hr: "Bojanka: border collie skače na livadi kako bi uhvatio leteći disk.", sv: "Målarbild: en border collie hoppar upp för att fånga en frisbee på en äng.", da: "Tegning til farvelægning: en border collie springer op for at gribe en flyvende frisbee på en eng.", fi: "Värityskuva: bordercollie hyppää niityllä napatakseen lentävän kiekon.", nb: "Fargeleggingsark: en border collie hopper for å fange en flygende frisbee på en eng." },
  },
  {
    id: "border-collie-puzzle",
    animal: "dog",
    tip: { kind: "breed", breed: "border_collie", key: "mind" },
    title: { en: "Border collie with a puzzle toy", sl: "Border collie z miselno igračo", de: "Border Collie mit Intelligenzspielzeug", fr: "Border collie et son jouet d’occupation", es: "Border collie con un juguete de inteligencia", it: "Border collie con un gioco di intelligenza", pt: "Border collie com um brinquedo interativo", nl: "Border collie met een puzzelspeeltje", pl: "Border collie z zabawką logiczną", cs: "Border kolie s interaktivní hračkou", hr: "Border collie s interaktivnom igračkom", sv: "Border collie med en aktiveringsleksak", da: "Border collie med aktivitetslegetøj", fi: "Bordercollie ja aktivointilelu", nb: "Border collie med aktivitetsleke" },
    slug: { en: "border-collie-with-a-puzzle-toy", sl: "border-collie-z-igraco-uganko", de: "border-collie-mit-intelligenzspielzeug", fr: "border-collie-et-son-jouet-d-occupation", es: "border-collie-con-un-juguete-de-inteligencia", it: "border-collie-con-un-gioco-di-intelligenza", pt: "border-collie-com-um-brinquedo-interativo", nl: "border-collie-met-een-puzzelspeeltje", pl: "border-collie-z-zabawka-logiczna", cs: "border-kolie-s-interaktivni-hrackou", hr: "border-collie-s-interaktivnom-igrackom", sv: "border-collie-med-en-aktiveringsleksak", da: "border-collie-med-aktivitetslegetoej", fi: "bordercollie-ja-aktivointilelu", nb: "border-collie-med-aktivitetsleke" },
    alt: { en: "Colouring page: a border collie lying on a rug and pawing at a puzzle toy.", sl: "Pobarvanka: border collie leži na preprogi in s tačko tipa miselno igračo.", de: "Ausmalbild: ein Border Collie liegt auf einem Teppich und macht sich mit der Pfote an einem Intelligenzspielzeug zu schaffen.", fr: "Coloriage : un border collie couché sur un tapis gratte de la patte un jouet d’occupation.", es: "Dibujo para colorear: un border collie tumbado en una alfombra toca con la pata un juguete de inteligencia.", it: "Disegno da colorare: un border collie sdraiato su un tappeto tocca con la zampa un gioco di intelligenza.", pt: "Desenho para colorir: um border collie deitado num tapete a tocar com a pata num brinquedo interativo.", nl: "Kleurplaat: een border collie ligt op een kleed en duwt met zijn poot tegen een puzzelspeeltje.", pl: "Kolorowanka: border collie leży na dywanie i trąca łapą zabawkę logiczną.", cs: "Omalovánka: border kolie leží na koberci a tlapkou zkoumá interaktivní hračku.", hr: "Bojanka: border collie leži na tepihu i šapom gura interaktivnu igračku.", sv: "Målarbild: en border collie ligger på en matta och tassar på en aktiveringsleksak.", da: "Tegning til farvelægning: en border collie ligger på et tæppe og skraber med poten på et aktivitetslegetøj.", fi: "Värityskuva: bordercollie makaa matolla ja tutkii aktivointilelua tassullaan.", nb: "Fargeleggingsark: en border collie ligger på et teppe og prøver seg på en aktivitetsleke med labben." },
  },
  {
    id: "mixed-puppy-sleeping",
    animal: "dog",
    tip: { kind: "food", species: "dog", slug: "chocolate" },
    title: { en: "Sleeping mixed-breed puppy", sl: "Speči mladiček mešanček", de: "Schlafender Mischlingswelpe", fr: "Chiot croisé endormi", es: "Cachorro mestizo dormido", it: "Cucciolo meticcio che dorme", pt: "Cachorro sem raça definida a dormir", nl: "Slapende kruisingspup", pl: "Śpiący szczeniak mieszaniec", cs: "Spící štěně kříženec", hr: "Usnulo štene mješanac", sv: "Sovande blandrasvalp", da: "Sovende blandingshvalp", fi: "Nukkuva sekarotuinen pentu", nb: "Sovende blandingsvalp" },
    slug: { en: "sleeping-mixed-breed-puppy", sl: "speci-mladicek-mesancek", de: "schlafender-mischlingswelpe", fr: "chiot-croise-endormi", es: "cachorro-mestizo-dormido", it: "cucciolo-meticcio-che-dorme", pt: "cachorro-sem-raca-definida-a-dormir", nl: "slapende-kruisingspup", pl: "spiacy-szczeniak-mieszaniec", cs: "spici-stene-krizenec", hr: "usnulo-stene-mjesanac", sv: "sovande-blandrasvalp", da: "sovende-blandingshvalp", fi: "nukkuva-sekarotuinen-pentu", nb: "sovende-blandingsvalp" },
    alt: { en: "Colouring page: a mixed-breed puppy asleep in its bed, a moon and stars in the window.", sl: "Pobarvanka: mladiček mešanček spi v postelji, v oknu sta luna in zvezde.", de: "Ausmalbild: ein Mischlingswelpe schläft in seinem Bett, im Fenster Mond und Sterne.", fr: "Coloriage : un chiot croisé dort dans son panier, la lune et des étoiles à la fenêtre.", es: "Dibujo para colorear: un cachorro mestizo duerme en su cama, con la luna y las estrellas en la ventana.", it: "Disegno da colorare: un cucciolo meticcio dorme nel suo lettino, con la luna e le stelle alla finestra.", pt: "Desenho para colorir: um cachorro sem raça definida a dormir na sua cama, com a lua e as estrelas na janela.", nl: "Kleurplaat: een kruisingspup slaapt in zijn mand, met de maan en sterren in het raam.", pl: "Kolorowanka: szczeniak mieszaniec śpi na swoim posłaniu, a w oknie widać księżyc i gwiazdy.", cs: "Omalovánka: štěně kříženec spí ve svém pelíšku, za oknem svítí měsíc a hvězdy.", hr: "Bojanka: štene mješanac spava u svom krevetiću, a kroz prozor se vide mjesec i zvijezde.", sv: "Målarbild: en blandrasvalp sover i sin bädd, med en måne och stjärnor i fönstret.", da: "Tegning til farvelægning: en blandingshvalp sover i sin seng med måne og stjerner i vinduet.", fi: "Värityskuva: sekarotuinen pentu nukkuu pedissään ja ikkunasta näkyvät kuu ja tähdet.", nb: "Fargeleggingsark: en blandingsvalp sover i sengen sin, med måne og stjerner i vinduet." },
  },
  {
    id: "mixed-dog-water",
    animal: "dog",
    tip: { kind: "food", species: "dog", slug: "onion" },
    title: { en: "Mixed-breed dog drinking water", sl: "Mešanček pije vodo", de: "Mischling trinkt Wasser", fr: "Chien croisé qui boit de l’eau", es: "Perro mestizo bebiendo agua", it: "Cane meticcio che beve acqua", pt: "Cão sem raça definida a beber água", nl: "Kruising drinkt water", pl: "Mieszaniec pije wodę", cs: "Kříženec pije vodu", hr: "Mješanac pije vodu", sv: "Blandrashund som dricker vatten", da: "Blandingshund drikker vand", fi: "Sekarotuinen koira juo vettä", nb: "Blandingshund drikker vann" },
    slug: { en: "mixed-breed-dog-drinking-water", sl: "mesancek-pije-vodo", de: "mischling-trinkt-wasser", fr: "chien-croise-qui-boit-de-l-eau", es: "perro-mestizo-bebiendo-agua", it: "cane-meticcio-che-beve-acqua", pt: "cao-sem-raca-definida-a-beber-agua", nl: "kruising-drinkt-water", pl: "mieszaniec-pije-wode", cs: "krizenec-pije-vodu", hr: "mjesanac-pije-vodu", sv: "blandrashund-som-dricker-vatten", da: "blandingshund-drikker-vand", fi: "sekarotuinen-koira-juo-vetta", nb: "blandingshund-drikker-vann" },
    alt: { en: "Colouring page: a mixed-breed dog drinking from a water bowl in a garden with a doghouse.", sl: "Pobarvanka: mešanček pije iz sklede za vodo na vrtu s pasjo uto.", de: "Ausmalbild: ein Mischling trinkt in einem Garten mit Hundehütte aus seinem Wassernapf.", fr: "Coloriage : un chien croisé boit dans sa gamelle d’eau, dans un jardin avec une niche.", es: "Dibujo para colorear: un perro mestizo bebe de su cuenco de agua en un jardín con una caseta.", it: "Disegno da colorare: un cane meticcio beve dalla sua ciotola dell’acqua in un giardino con una cuccia.", pt: "Desenho para colorir: um cão sem raça definida a beber da sua tigela de água num jardim com uma casota.", nl: "Kleurplaat: een kruisingshond drinkt uit zijn waterbak in een tuin met een hondenhok.", pl: "Kolorowanka: pies mieszaniec pije ze swojej miski z wodą w ogrodzie z budą.", cs: "Omalovánka: pes kříženec pije ze své misky s vodou na zahradě s boudou.", hr: "Bojanka: pas mješanac pije iz svoje zdjelice za vodu u vrtu s kućicom za psa.", sv: "Målarbild: en blandrashund dricker ur sin vattenskål i en trädgård med en hundkoja.", da: "Tegning til farvelægning: en blandingshund drikker af en vandskål i en have med et hundehus.", fi: "Värityskuva: sekarotuinen koira juo vesikupistaan puutarhassa, jossa on koirankoppi.", nb: "Fargeleggingsark: en blandingshund drikker fra en vannskål i en hage med en hundehytte." },
  },
  {
    id: "kitten-yarn",
    animal: "cat",
    tip: { kind: "food", species: "cat", slug: "chocolate" },
    title: { en: "Kitten with a ball of yarn", sl: "Mucek s klopčičem volne", de: "Kätzchen mit Wollknäuel", fr: "Chaton et sa pelote de laine", es: "Gatito con un ovillo de lana", it: "Gattino con un gomitolo di lana", pt: "Gatinho com um novelo de lã", nl: "Kitten met een bolletje wol", pl: "Kocię z kłębkiem włóczki", cs: "Koťátko s klubíčkem vlny", hr: "Mače s klupkom vune", sv: "Kattunge med ett garnnystan", da: "Killing med et nøgle garn", fi: "Kissanpentu ja lankakerä", nb: "Kattunge med garnnøste" },
    slug: { en: "kitten-with-a-ball-of-yarn", sl: "mucek-s-klopcicem-volne", de: "kaetzchen-mit-wollknaeuel", fr: "chaton-et-sa-pelote-de-laine", es: "gatito-con-un-ovillo-de-lana", it: "gattino-con-un-gomitolo-di-lana", pt: "gatinho-com-um-novelo-de-la", nl: "kitten-met-een-bolletje-wol", pl: "kocie-z-klebkiem-wloczki", cs: "kotatko-s-klubickem-vlny", hr: "mace-s-klupkom-vune", sv: "kattunge-med-ett-garnnystan", da: "killing-med-et-garnnoegle", fi: "kissanpentu-ja-lankakera", nb: "kattunge-med-garnnoste" },
    alt: { en: "Colouring page: a kitten playing with a ball of yarn next to a scratching post.", sl: "Pobarvanka: mucek se igra s klopčičem volne poleg praskalnika.", de: "Ausmalbild: ein Kätzchen spielt neben einem Kratzbaum mit einem Wollknäuel.", fr: "Coloriage : un chaton joue avec une pelote de laine à côté d’un griffoir.", es: "Dibujo para colorear: un gatito juega con un ovillo de lana junto a un rascador.", it: "Disegno da colorare: un gattino gioca con un gomitolo di lana accanto a un tiragraffi.", pt: "Desenho para colorir: um gatinho a brincar com um novelo de lã ao lado de um arranhador.", nl: "Kleurplaat: een kitten speelt met een bolletje wol naast een krabpaal.", pl: "Kolorowanka: kocię bawi się kłębkiem włóczki obok drapaka.", cs: "Omalovánka: koťátko si hraje s klubíčkem vlny vedle škrabadla.", hr: "Bojanka: mače se igra s klupkom vune pokraj grebalice.", sv: "Målarbild: en kattunge leker med ett garnnystan bredvid en klösstolpe.", da: "Tegning til farvelægning: en killing leger med et nøgle garn ved siden af et kradsetræ.", fi: "Värityskuva: kissanpentu leikkii lankakerällä raapimapuun vieressä.", nb: "Fargeleggingsark: en kattunge leker med et garnnøste ved siden av et klorestativ." },
  },
  {
    id: "cat-box",
    animal: "cat",
    tip: { kind: "food", species: "cat", slug: "grapes" },
    title: { en: "Cat in a box", sl: "Muca v škatli", de: "Katze im Karton", fr: "Chat dans un carton", es: "Gato en una caja", it: "Gatto nella scatola", pt: "Gato numa caixa", nl: "Kat in een doos", pl: "Kot w pudełku", cs: "Kočka v krabici", hr: "Mačka u kutiji", sv: "Katt i en låda", da: "Kat i en kasse", fi: "Kissa laatikossa", nb: "Katt i en eske" },
    slug: { en: "cat-in-a-box", sl: "muca-v-skatli", de: "katze-im-karton", fr: "chat-dans-un-carton", es: "gato-en-una-caja", it: "gatto-nella-scatola", pt: "gato-numa-caixa", nl: "kat-in-een-doos", pl: "kot-w-pudelku", cs: "kocka-v-krabici", hr: "macka-u-kutiji", sv: "katt-i-en-lada", da: "kat-i-en-kasse", fi: "kissa-laatikossa", nb: "katt-i-en-eske" },
    alt: { en: "Colouring page: a cat peeking out of a cardboard box, with a toy mouse and a feather toy.", sl: "Pobarvanka: muca kuka iz kartonske škatle, zraven sta igrača miška in palica s peresi.", de: "Ausmalbild: eine Katze lugt aus einem Pappkarton hervor, daneben eine Spielzeugmaus und eine Federangel.", fr: "Coloriage : un chat pointe le bout de son nez hors d’un carton, à côté d’une souris jouet et d’une canne à plumes.", es: "Dibujo para colorear: un gato asoma la cabeza por una caja de cartón, junto a un ratón de juguete y una caña con plumas.", it: "Disegno da colorare: un gatto fa capolino da una scatola di cartone, accanto a un topolino giocattolo e a una canna con le piume.", pt: "Desenho para colorir: um gato a espreitar de uma caixa de cartão, com um rato de brinquedo e uma cana com penas.", nl: "Kleurplaat: een kat gluurt uit een kartonnen doos, met een speelgoedmuis en een hengel met veren.", pl: "Kolorowanka: kot wygląda z kartonowego pudełka, a obok leżą zabawkowa myszka i wędka z piórkami.", cs: "Omalovánka: kočka vykukuje z kartonové krabice, vedle leží hračka myška a hůlka s peříčky.", hr: "Bojanka: mačka viri iz kartonske kutije, a pokraj nje su igračka miš i štapić s perjem.", sv: "Målarbild: en katt kikar fram ur en kartong, med en leksaksmus och ett fjäderspö bredvid.", da: "Tegning til farvelægning: en kat kigger ud af en papkasse med en legetøjsmus og en fjerstang ved siden af.", fi: "Värityskuva: kissa kurkistaa pahvilaatikosta ja vieressä ovat leluhiiri ja höyhenonki.", nb: "Fargeleggingsark: en katt titter ut av en pappeske, med en lekemus og en fjærleke." },
  },
  {
    id: "corgi-garden",
    animal: "dog",
    tip: { kind: "breed", breed: "pembroke_welsh_corgi", key: "exercise" },
    title: { en: "Corgi in the garden", sl: "Corgi na vrtu", de: "Corgi im Garten", fr: "Corgi au jardin", es: "Corgi en el jardín", it: "Corgi in giardino", pt: "Corgi no jardim", nl: "Corgi in de tuin", pl: "Corgi w ogrodzie", cs: "Corgi na zahradě", hr: "Corgi u vrtu", sv: "Corgi i trädgården", da: "Corgi i haven", fi: "Corgi puutarhassa", nb: "Corgi i hagen" },
    slug: { en: "corgi-in-the-garden", sl: "corgi-na-vrtu", de: "corgi-im-garten", fr: "corgi-au-jardin", es: "corgi-en-el-jardin", it: "corgi-in-giardino", pt: "corgi-no-jardim", nl: "corgi-in-de-tuin", pl: "corgi-w-ogrodzie", cs: "corgi-na-zahrade", hr: "corgi-u-vrtu", sv: "corgi-i-tradgarden", da: "corgi-i-haven", fi: "corgi-puutarhassa", nb: "corgi-i-hagen" },
    alt: { en: "Colouring page: a Pembroke Welsh corgi sitting in a garden by a fence, with a watering can, flowers, the sun and clouds.", sl: "Pobarvanka: welsh corgi pembroke sedi na vrtu ob ograji, zraven so zalivalka, cvetlice, sonce in oblaki.", de: "Ausmalbild: ein Welsh Corgi Pembroke sitzt im Garten am Zaun, mit Gießkanne, Blumen, Sonne und Wolken.", fr: "Coloriage : un welsh corgi pembroke assis dans un jardin près d’une clôture, avec un arrosoir, des fleurs, le soleil et des nuages.", es: "Dibujo para colorear: un welsh corgi pembroke sentado en un jardín junto a una valla, con una regadera, flores, el sol y nubes.", it: "Disegno da colorare: un welsh corgi pembroke seduto in giardino vicino a uno steccato, con un annaffiatoio, fiori, il sole e le nuvole.", pt: "Desenho para colorir: um welsh corgi pembroke sentado num jardim junto a uma vedação, com um regador, flores, o sol e nuvens.", nl: "Kleurplaat: een Welsh corgi pembroke zit in de tuin bij een hek, met een gieter, bloemen, de zon en wolken.", pl: "Kolorowanka: welsh corgi pembroke siedzi w ogrodzie przy płocie, obok konewka, kwiaty, słońce i chmury.", cs: "Omalovánka: welsh corgi pembroke sedí na zahradě u plotu, vedle konev, květiny, slunce a mraky.", hr: "Bojanka: welsh corgi pembroke sjedi u vrtu uz ogradu, pokraj su kanta za zalijevanje, cvijeće, sunce i oblaci.", sv: "Målarbild: en welsh corgi pembroke sitter i trädgården vid ett staket, med en vattenkanna, blommor, solen och moln.", da: "Tegning til farvelægning: en welsh corgi pembroke sidder i haven ved et hegn med en vandkande, blomster, sol og skyer.", fi: "Värityskuva: welsh corgi pembroke istuu puutarhassa aidan vieressä, ja ympärillä ovat kastelukannu, kukat, aurinko ja pilvet.", nb: "Fargeleggingsark: en welsh corgi pembroke sitter i hagen ved et gjerde, med en vannkanne, blomster, sol og skyer." },
  },
  {
    id: "beagle-forest",
    animal: "dog",
    tip: { kind: "breed", breed: "beagle", key: "exercise" },
    title: { en: "Beagle on a forest trail", sl: "Bigl na gozdni poti", de: "Beagle auf dem Waldweg", fr: "Beagle sur un sentier en forêt", es: "Beagle en un sendero del bosque", it: "Beagle su un sentiero nel bosco", pt: "Beagle num trilho da floresta", nl: "Beagle op een bospad", pl: "Beagle na leśnej ścieżce", cs: "Bígl na lesní cestě", hr: "Bigl na šumskoj stazi", sv: "Beagle på en skogsstig", da: "Beagle på en skovsti", fi: "Beagle metsäpolulla", nb: "Beagle på en skogssti" },
    slug: { en: "beagle-on-a-forest-trail", sl: "bigl-na-gozdni-poti", de: "beagle-auf-dem-waldweg", fr: "beagle-sur-un-sentier-en-foret", es: "beagle-en-un-sendero-del-bosque", it: "beagle-su-un-sentiero-nel-bosco", pt: "beagle-num-trilho-da-floresta", nl: "beagle-op-een-bospad", pl: "beagle-na-lesnej-sciezce", cs: "bigl-na-lesni-ceste", hr: "bigl-na-sumskoj-stazi", sv: "beagle-pa-en-skogsstig", da: "beagle-paa-en-skovsti", fi: "beagle-metsapolulla", nb: "beagle-pa-en-skogssti" },
    alt: { en: "Colouring page: a beagle with its nose to the ground, following a scent along a forest path with leaves and mushrooms.", sl: "Pobarvanka: bigl z nosom pri tleh sledi vonju po gozdni poti z listjem in gobami.", de: "Ausmalbild: ein Beagle folgt mit der Nase am Boden einer Spur auf einem Waldweg mit Blättern und Pilzen.", fr: "Coloriage : un beagle, la truffe au sol, suit une piste sur un sentier forestier parmi les feuilles et les champignons.", es: "Dibujo para colorear: un beagle con el hocico pegado al suelo sigue un rastro por un sendero del bosque con hojas y setas.", it: "Disegno da colorare: un beagle con il naso a terra segue una traccia su un sentiero nel bosco tra foglie e funghi.", pt: "Desenho para colorir: um beagle de focinho no chão segue um rasto num trilho da floresta com folhas e cogumelos.", nl: "Kleurplaat: een beagle volgt met zijn neus aan de grond een geurspoor over een bospad met bladeren en paddenstoelen.", pl: "Kolorowanka: beagle z nosem przy ziemi idzie tropem po leśnej ścieżce wśród liści i grzybów.", cs: "Omalovánka: bígl s čenichem u země sleduje stopu po lesní cestě mezi listím a houbami.", hr: "Bojanka: bigl s njuškom pri tlu prati trag šumskom stazom punom lišća i gljiva.", sv: "Målarbild: en beagle med nosen i marken följer ett spår längs en skogsstig med löv och svampar.", da: "Tegning til farvelægning: en beagle med næsen i jorden følger et spor ad en skovsti med blade og svampe.", fi: "Värityskuva: beagle seuraa hajujälkeä nenä maassa metsäpolulla lehtien ja sienten keskellä.", nb: "Fargeleggingsark: en beagle med nesen i bakken følger et spor langs en skogssti med løv og sopp." },
  },
  {
    id: "husky-snow",
    animal: "dog",
    tip: { kind: "breed", breed: "siberian_husky", key: "exercise" },
    title: { en: "Husky and a snowman", sl: "Haski in snežak", de: "Husky und Schneemann", fr: "Husky et bonhomme de neige", es: "Husky y muñeco de nieve", it: "Husky e pupazzo di neve", pt: "Husky e boneco de neve", nl: "Husky en sneeuwpop", pl: "Husky i bałwan", cs: "Husky a sněhulák", hr: "Haski i snjegović", sv: "Husky och snögubbe", da: "Husky og snemand", fi: "Husky ja lumiukko", nb: "Husky og snømann" },
    slug: { en: "husky-and-a-snowman", sl: "haski-in-snezak", de: "husky-und-schneemann", fr: "husky-et-bonhomme-de-neige", es: "husky-y-muneco-de-nieve", it: "husky-e-pupazzo-di-neve", pt: "husky-e-boneco-de-neve", nl: "husky-en-sneeuwpop", pl: "husky-i-balwan", cs: "husky-a-snehulak", hr: "haski-i-snjegovic", sv: "husky-och-snogubbe", da: "husky-og-snemand", fi: "husky-ja-lumiukko", nb: "husky-og-snomann" },
    alt: { en: "Colouring page: a Siberian husky playing in the snow next to a snowman, with fir trees and snowflakes.", sl: "Pobarvanka: sibirski haski se igra v snegu poleg snežaka, zraven so smreke in snežinke.", de: "Ausmalbild: ein Siberian Husky spielt im Schnee neben einem Schneemann, mit Tannen und Schneeflocken.", fr: "Coloriage : un husky sibérien joue dans la neige à côté d’un bonhomme de neige, avec des sapins et des flocons.", es: "Dibujo para colorear: un husky siberiano juega en la nieve junto a un muñeco de nieve, con abetos y copos de nieve.", it: "Disegno da colorare: un husky siberiano gioca nella neve accanto a un pupazzo di neve, tra abeti e fiocchi di neve.", pt: "Desenho para colorir: um husky siberiano a brincar na neve ao lado de um boneco de neve, com abetos e flocos de neve.", nl: "Kleurplaat: een Siberian husky speelt in de sneeuw naast een sneeuwpop, met dennenbomen en sneeuwvlokken.", pl: "Kolorowanka: husky syberyjski bawi się w śniegu obok bałwana, wokół jodły i płatki śniegu.", cs: "Omalovánka: sibiřský husky si hraje ve sněhu vedle sněhuláka, kolem jsou jedle a sněhové vločky.", hr: "Bojanka: sibirski haski igra se u snijegu pokraj snjegovića, okolo su jele i pahulje.", sv: "Målarbild: en siberian husky leker i snön bredvid en snögubbe, med granar och snöflingor.", da: "Tegning til farvelægning: en siberian husky leger i sneen ved siden af en snemand med grantræer og snefnug.", fi: "Värityskuva: siperianhusky leikkii lumessa lumiukon vieressä kuusten ja lumihiutaleiden keskellä.", nb: "Fargeleggingsark: en siberian husky leker i snøen ved siden av en snømann, med grantrær og snøfnugg." },
  },
  {
    id: "dachshund-rug",
    animal: "dog",
    tip: { kind: "breed", breed: "dachshund", key: "coat" },
    title: { en: "Dachshund on the rug", sl: "Jazbečar na preprogi", de: "Dackel auf dem Teppich", fr: "Teckel sur le tapis", es: "Teckel en la alfombra", it: "Bassotto sul tappeto", pt: "Teckel no tapete", nl: "Teckel op het kleed", pl: "Jamnik na dywanie", cs: "Jezevčík na koberci", hr: "Jazavčar na tepihu", sv: "Tax på mattan", da: "Gravhund på tæppet", fi: "Mäyräkoira matolla", nb: "Dachshund på teppet" },
    slug: { en: "dachshund-on-the-rug", sl: "jazbecar-na-preprogi", de: "dackel-auf-dem-teppich", fr: "teckel-sur-le-tapis", es: "teckel-en-la-alfombra", it: "bassotto-sul-tappeto", pt: "teckel-no-tapete", nl: "teckel-op-het-kleed", pl: "jamnik-na-dywanie", cs: "jezevcik-na-koberci", hr: "jazavcar-na-tepihu", sv: "tax-pa-mattan", da: "gravhund-paa-taeppet", fi: "mayrakoira-matolla", nb: "dachshund-pa-teppet" },
    alt: { en: "Colouring page: a dachshund resting on a striped rug in a living room, with a rope toy and a sofa behind it.", sl: "Pobarvanka: jazbečar počiva na črtasti preprogi v dnevni sobi, zraven je igrača iz vrvi, zadaj kavč.", de: "Ausmalbild: ein Dackel ruht auf einem gestreiften Teppich im Wohnzimmer, mit einem Seilspielzeug und einem Sofa dahinter.", fr: "Coloriage : un teckel se repose sur un tapis rayé dans le salon, avec un jouet en corde et un canapé derrière lui.", es: "Dibujo para colorear: un teckel descansa en una alfombra de rayas en el salón, con un juguete de cuerda y un sofá detrás.", it: "Disegno da colorare: un bassotto riposa su un tappeto a righe in soggiorno, con un giocattolo di corda e un divano alle spalle.", pt: "Desenho para colorir: um teckel a descansar num tapete às riscas na sala, com um brinquedo de corda e um sofá atrás.", nl: "Kleurplaat: een teckel rust op een gestreept kleed in de woonkamer, met een touwspeeltje en een bank erachter.", pl: "Kolorowanka: jamnik odpoczywa na pasiastym dywanie w salonie, obok zabawka ze sznurka, za nim kanapa.", cs: "Omalovánka: jezevčík odpočívá na pruhovaném koberci v obýváku, vedle hračka z provazu, za ním pohovka.", hr: "Bojanka: jazavčar odmara na prugastom tepihu u dnevnoj sobi, pokraj je igračka od užeta, a iza njega kauč.", sv: "Målarbild: en tax vilar på en randig matta i vardagsrummet, med en repleksak och en soffa bakom.", da: "Tegning til farvelægning: en gravhund hviler på et stribet tæppe i stuen med et reblegetøj og en sofa bag sig.", fi: "Värityskuva: mäyräkoira lepää raidallisella matolla olohuoneessa, vieressä köysilelu ja takana sohva.", nb: "Fargeleggingsark: en dachshund hviler på et stripete teppe i stua, med en tauleke og en sofa bak seg." },
  },
  {
    id: "australian-shepherd-agility",
    animal: "dog",
    tip: { kind: "breed", breed: "australian_shepherd", key: "exercise" },
    title: { en: "Australian shepherd at agility", sl: "Avstralski ovčar na agilityju", de: "Australian Shepherd beim Agility", fr: "Berger australien en agility", es: "Pastor australiano haciendo agility", it: "Pastore australiano all’agility", pt: "Pastor australiano no agility", nl: "Australian shepherd bij agility", pl: "Owczarek australijski na agility", cs: "Australský ovčák na agility", hr: "Australski ovčar na agilityju", sv: "Australian shepherd tränar agility", da: "Australian shepherd til agility", fi: "Australianpaimenkoira agilityssä", nb: "Australian shepherd på agility" },
    slug: { en: "australian-shepherd-at-agility", sl: "avstralski-ovcar-na-agilityju", de: "australian-shepherd-beim-agility", fr: "berger-australien-en-agility", es: "pastor-australiano-haciendo-agility", it: "pastore-australiano-allagility", pt: "pastor-australiano-no-agility", nl: "australian-shepherd-bij-agility", pl: "owczarek-australijski-na-agility", cs: "australsky-ovcak-na-agility", hr: "australski-ovcar-na-agilityju", sv: "australian-shepherd-tranar-agility", da: "australian-shepherd-til-agility", fi: "australianpaimenkoira-agilityssa", nb: "australian-shepherd-pa-agility" },
    alt: { en: "Colouring page: an Australian shepherd jumping over a low agility hurdle on a field, with a tunnel and cones behind it.", sl: "Pobarvanka: avstralski ovčar skoči čez nizko oviro na travniku, zadaj sta tunel in stožci.", de: "Ausmalbild: ein Australian Shepherd springt auf einer Wiese über eine niedrige Agility-Hürde, dahinter ein Tunnel und Pylonen.", fr: "Coloriage : un berger australien saute une petite haie d’agility dans un pré, avec un tunnel et des plots derrière.", es: "Dibujo para colorear: un pastor australiano salta una valla baja de agility en un prado, con un túnel y conos detrás.", it: "Disegno da colorare: un pastore australiano salta un ostacolo basso di agility in un prato, con un tunnel e dei coni dietro.", pt: "Desenho para colorir: um pastor australiano salta um obstáculo baixo de agility num prado, com um túnel e cones atrás.", nl: "Kleurplaat: een Australian shepherd springt in een weiland over een lage agilityhorde, met een tunnel en pionnen erachter.", pl: "Kolorowanka: owczarek australijski skacze przez niską przeszkodę agility na łące, za nim tunel i pachołki.", cs: "Omalovánka: australský ovčák skáče na louce přes nízkou překážku agility, za ním tunel a kužely.", hr: "Bojanka: australski ovčar skače preko niske prepreke za agility na livadi, iza njega su tunel i čunjevi.", sv: "Målarbild: en australian shepherd hoppar över ett lågt agilityhinder på en äng, med en tunnel och koner bakom.", da: "Tegning til farvelægning: en australian shepherd springer over en lav agilityforhindring på en eng med en tunnel og kegler bagved.", fi: "Värityskuva: australianpaimenkoira hyppää matalan agilityesteen yli niityllä, takana tunneli ja kartiot.", nb: "Fargeleggingsark: en australian shepherd hopper over et lavt agilityhinder på en eng, med en tunnel og kjegler bak." },
  },
  {
    id: "bernese-meadow",
    animal: "dog",
    tip: { kind: "breed", breed: "bernese_mountain_dog", key: "coat" },
    title: { en: "Bernese mountain dog in a meadow", sl: "Bernski planšarski pes na travniku", de: "Berner Sennenhund auf der Wiese", fr: "Bouvier bernois dans un pré", es: "Boyero de Berna en un prado", it: "Bovaro del Bernese su un prato", pt: "Boieiro de Berna num prado", nl: "Berner sennenhond in de wei", pl: "Berneński pies pasterski na łące", cs: "Bernský salašnický pes na louce", hr: "Bernski planinski pas na livadi", sv: "Berner sennenhund på en äng", da: "Berner sennenhund på en eng", fi: "Berninpaimenkoira niityllä", nb: "Berner sennenhund på en eng" },
    slug: { en: "bernese-mountain-dog-in-a-meadow", sl: "bernski-plansarski-pes-na-travniku", de: "berner-sennenhund-auf-der-wiese", fr: "bouvier-bernois-dans-un-pre", es: "boyero-de-berna-en-un-prado", it: "bovaro-del-bernese-su-un-prato", pt: "boieiro-de-berna-num-prado", nl: "berner-sennenhond-in-de-wei", pl: "bernenski-pies-pasterski-na-lace", cs: "bernsky-salasnicky-pes-na-louce", hr: "bernski-planinski-pas-na-livadi", sv: "berner-sennenhund-pa-en-ang", da: "berner-sennenhund-paa-en-eng", fi: "berninpaimenkoira-niitylla", nb: "berner-sennenhund-pa-en-eng" },
    alt: { en: "Colouring page: a Bernese mountain dog lying in an alpine meadow with flowers and butterflies, mountains behind it.", sl: "Pobarvanka: bernski planšarski pes leži na planinskem travniku s cvetlicami in metulji, zadaj so gore.", de: "Ausmalbild: ein Berner Sennenhund liegt auf einer Almwiese mit Blumen und Schmetterlingen, dahinter Berge.", fr: "Coloriage : un bouvier bernois couché dans un alpage plein de fleurs et de papillons, avec des montagnes derrière.", es: "Dibujo para colorear: un boyero de Berna tumbado en un prado alpino con flores y mariposas, con montañas detrás.", it: "Disegno da colorare: un bovaro del Bernese sdraiato in un prato alpino con fiori e farfalle, con le montagne sullo sfondo.", pt: "Desenho para colorir: um boieiro de Berna deitado num prado alpino com flores e borboletas, com montanhas atrás.", nl: "Kleurplaat: een Berner sennenhond ligt in een bergweide met bloemen en vlinders, met bergen erachter.", pl: "Kolorowanka: berneński pies pasterski leży na górskiej łące wśród kwiatów i motyli, za nim góry.", cs: "Omalovánka: bernský salašnický pes leží na horské louce s květinami a motýly, za ním hory.", hr: "Bojanka: bernski planinski pas leži na planinskoj livadi s cvijećem i leptirima, a iza njega su planine.", sv: "Målarbild: en berner sennenhund ligger på en fjälläng med blommor och fjärilar, med berg bakom.", da: "Tegning til farvelægning: en berner sennenhund ligger på en bjergeng med blomster og sommerfugle, og bjerge bagved.", fi: "Värityskuva: berninpaimenkoira makaa vuoristoniityllä kukkien ja perhosten keskellä, taustalla vuoret.", nb: "Fargeleggingsark: en berner sennenhund ligger på en fjelleng med blomster og sommerfugler, med fjell bak." },
  },
  {
    id: "cat-window",
    animal: "cat",
    tip: { kind: "food", species: "cat", slug: "tuna" },
    title: { en: "Cat at the window", sl: "Muca na oknu", de: "Katze am Fenster", fr: "Chat à la fenêtre", es: "Gato en la ventana", it: "Gatto alla finestra", pt: "Gato à janela", nl: "Kat bij het raam", pl: "Kot w oknie", cs: "Kočka u okna", hr: "Mačka na prozoru", sv: "Katt i fönstret", da: "Kat i vinduet", fi: "Kissa ikkunalla", nb: "Katt i vinduet" },
    slug: { en: "cat-at-the-window", sl: "muca-na-oknu", de: "katze-am-fenster", fr: "chat-a-la-fenetre", es: "gato-en-la-ventana", it: "gatto-alla-finestra", pt: "gato-a-janela", nl: "kat-bij-het-raam", pl: "kot-w-oknie", cs: "kocka-u-okna", hr: "macka-na-prozoru", sv: "katt-i-fonstret", da: "kat-i-vinduet", fi: "kissa-ikkunalla", nb: "katt-i-vinduet" },
    alt: { en: "Colouring page: a cat sitting on a windowsill watching two birds on a branch, with a pot of cat grass and curtains.", sl: "Pobarvanka: muca sedi na okenski polici in opazuje dve ptici na veji, zraven sta lonček mačje trave in zavese.", de: "Ausmalbild: eine Katze sitzt auf der Fensterbank und beobachtet zwei Vögel auf einem Ast, mit einem Topf Katzengras und Vorhängen.", fr: "Coloriage : un chat assis sur le rebord de la fenêtre regarde deux oiseaux sur une branche, avec un pot d’herbe à chat et des rideaux.", es: "Dibujo para colorear: un gato sentado en el alféizar mira dos pájaros en una rama, con una maceta de hierba para gatos y cortinas.", it: "Disegno da colorare: un gatto seduto sul davanzale osserva due uccellini su un ramo, con un vaso di erba gatta e le tende.", pt: "Desenho para colorir: um gato sentado no parapeito da janela a observar dois pássaros num ramo, com um vaso de relva para gatos e cortinas.", nl: "Kleurplaat: een kat zit op de vensterbank en kijkt naar twee vogels op een tak, met een pot kattengras en gordijnen.", pl: "Kolorowanka: kot siedzi na parapecie i obserwuje dwa ptaki na gałęzi, obok doniczka z trawą dla kota i zasłony.", cs: "Omalovánka: kočka sedí na parapetu a pozoruje dva ptáčky na větvi, vedle květináč s kočičí trávou a závěsy.", hr: "Bojanka: mačka sjedi na prozorskoj dasci i promatra dvije ptice na grani, pokraj su posuda s mačjom travom i zavjese.", sv: "Målarbild: en katt sitter i fönstret och tittar på två fåglar på en gren, med en kruka kattgräs och gardiner.", da: "Tegning til farvelægning: en kat sidder i vindueskarmen og kigger på to fugle på en gren, med en potte kattegræs og gardiner.", fi: "Värityskuva: kissa istuu ikkunalaudalla ja katselee kahta lintua oksalla, vieressä kissanruohoruukku ja verhot.", nb: "Fargeleggingsark: en katt sitter i vinduskarmen og ser på to fugler på en gren, med en potte kattegress og gardiner." },
  },
  {
    id: "kitten-basket",
    animal: "cat",
    tip: { kind: "food", species: "cat", slug: "milk" },
    title: { en: "Kitten asleep in its basket", sl: "Mucek spi v košari", de: "Kätzchen schläft im Körbchen", fr: "Chaton endormi dans son panier", es: "Gatito dormido en su cesta", it: "Gattino che dorme nella cesta", pt: "Gatinho a dormir no cesto", nl: "Kitten slaapt in zijn mand", pl: "Kocię śpi w koszyku", cs: "Koťátko spí v košíku", hr: "Mače spava u košari", sv: "Kattunge sover i sin korg", da: "Killing sover i sin kurv", fi: "Kissanpentu nukkuu korissaan", nb: "Kattunge sover i kurven sin" },
    slug: { en: "kitten-asleep-in-its-basket", sl: "mucek-spi-v-kosari", de: "kaetzchen-schlaeft-im-koerbchen", fr: "chaton-endormi-dans-son-panier", es: "gatito-dormido-en-su-cesta", it: "gattino-che-dorme-nella-cesta", pt: "gatinho-a-dormir-no-cesto", nl: "kitten-slaapt-in-zijn-mand", pl: "kocie-spi-w-koszyku", cs: "kotatko-spi-v-kosiku", hr: "mace-spava-u-kosari", sv: "kattunge-sover-i-sin-korg", da: "killing-sover-i-sin-kurv", fi: "kissanpentu-nukkuu-korissaan", nb: "kattunge-sover-i-kurven-sin" },
    alt: { en: "Colouring page: a kitten asleep in a round basket with a blanket, its food and water bowls, a ball of yarn and a toy mouse on the floor.", sl: "Pobarvanka: mucek spi v okrogli košari z odejico, na tleh sta skledi za hrano in vodo, klobčič in igrača miška.", de: "Ausmalbild: ein Kätzchen schläft in einem runden Körbchen mit Decke, auf dem Boden Futter- und Wassernapf, ein Wollknäuel und eine Spielzeugmaus.", fr: "Coloriage : un chaton dort dans un panier rond avec une couverture ; par terre, ses gamelles de nourriture et d’eau, une pelote et une souris jouet.", es: "Dibujo para colorear: un gatito duerme en una cesta redonda con una manta; en el suelo, sus cuencos de comida y agua, un ovillo y un ratón de juguete.", it: "Disegno da colorare: un gattino dorme in una cesta rotonda con una copertina; sul pavimento le ciotole del cibo e dell’acqua, un gomitolo e un topolino giocattolo.", pt: "Desenho para colorir: um gatinho a dormir num cesto redondo com uma manta; no chão, as tigelas da comida e da água, um novelo e um rato de brinquedo.", nl: "Kleurplaat: een kitten slaapt in een ronde mand met een dekentje; op de grond staan zijn voer- en waterbak, een kluwen wol en een speelgoedmuis.", pl: "Kolorowanka: kocię śpi w okrągłym koszyku z kocykiem, a na podłodze stoją miski na jedzenie i wodę, leży kłębek włóczki i zabawkowa myszka.", cs: "Omalovánka: koťátko spí v kulatém košíku s dečkou, na zemi stojí misky s jídlem a vodou, leží klubíčko a hračka myška.", hr: "Bojanka: mače spava u okrugloj košari s dekicom, a na podu su zdjelice za hranu i vodu, klupko i igračka miš.", sv: "Målarbild: en kattunge sover i en rund korg med en filt; på golvet står skålar för mat och vatten, ett garnnystan och en leksaksmus.", da: "Tegning til farvelægning: en killing sover i en rund kurv med et tæppe; på gulvet står mad- og vandskåle, en garnnøgle og en legetøjsmus.", fi: "Värityskuva: kissanpentu nukkuu pyöreässä korissa peiton päällä, lattialla ovat ruoka- ja vesikupit, lankakerä ja leluhiiri.", nb: "Fargeleggingsark: en kattunge sover i en rund kurv med et teppe; på gulvet står mat- og vannskålen, et garnnøste og en lekemus." },
  },
  {
    id: "curio-park",
    animal: "curio",
    tip: { kind: "page", page: "walkyourpet" },
    title: { en: "Curio in the park", sl: "Curio v parku", de: "Curio im Park", fr: "Curio au parc", es: "Curio en el parque", it: "Curio al parco", pt: "O Curio no parque", nl: "Curio in het park", pl: "Curio w parku", cs: "Curio v parku", hr: "Curio u parku", sv: "Curio i parken", da: "Curio i parken", fi: "Curio puistossa", nb: "Curio i parken" },
    slug: { en: "curio-in-the-park", sl: "curio-v-parku", de: "curio-im-park", fr: "curio-au-parc", es: "curio-en-el-parque", it: "curio-al-parco", pt: "o-curio-no-parque", nl: "curio-in-het-park", pl: "curio-w-parku", cs: "curio-v-parku", hr: "curio-u-parku", sv: "curio-i-parken", da: "curio-i-parken", fi: "curio-puistossa", nb: "curio-i-parken" },
    alt: { en: "Colouring page: Curio peeking from behind a tree while a golden retriever runs along a park path.", sl: "Pobarvanka: Curio kuka izza drevesa, po parkovni poti pa teče zlati prinašalec.", de: "Ausmalbild: Curio schaut hinter einem Baum hervor, während ein Golden Retriever einen Parkweg entlangläuft.", fr: "Coloriage : Curio jette un coup d’œil de derrière un arbre pendant qu’un golden retriever court dans une allée du parc.", es: "Dibujo para colorear: Curio se asoma por detrás de un árbol mientras un golden retriever corre por un camino del parque.", it: "Disegno da colorare: Curio fa capolino da dietro un albero mentre un golden retriever corre lungo un sentiero del parco.", pt: "Desenho para colorir: o Curio a espreitar de trás de uma árvore enquanto um golden retriever corre por um caminho do parque.", nl: "Kleurplaat: Curio gluurt achter een boom vandaan terwijl een golden retriever over een pad in het park rent.", pl: "Kolorowanka: Curio wygląda zza drzewa, a parkową alejką biegnie golden retriever.", cs: "Omalovánka: Curio vykukuje zpoza stromu a po cestě v parku běží zlatý retrívr.", hr: "Bojanka: Curio viri iza stabla, a stazom u parku trči zlatni retriver.", sv: "Målarbild: Curio kikar fram bakom ett träd medan en golden retriever springer längs en stig i parken.", da: "Tegning til farvelægning: Curio kigger frem bag et træ mens en golden retriever løber hen ad en sti i parken.", fi: "Värityskuva: Curio kurkistaa puun takaa, kun kultainennoutaja juoksee puiston polkua pitkin.", nb: "Fargeleggingsark: Curio titter fram bak et tre mens en golden retriever løper langs en sti i parken." },
  },
];

export type ColoringCopy = {
  animals: Record<ColoringAnimal | "all", string>;
  count: (n: number) => string;
  open: string;
  all: { title: string; text: string; a4: string; letter: string };
  how: { title: string; steps: string[] };
  share: { title: string; text: string };
  licence: string;
  page: {
    metaTitle: (title: string) => string;
    metaDescription: (title: string) => string;
    lead: string;
    print: string;
    pdfA4: string;
    pdfLetter: string;
    png: string;
    didYouKnow: string;
    readMore: string;
    more: string;
    back: string;
  };
  pageTip: Partial<Record<PageKey, { title: string; text: string }>>;
};

export const coloringCopy: Record<Locale, ColoringCopy> = {
  en: {
    animals: { all: "All", dog: "Dogs", cat: "Cats", curio: "Curio" },
    count: (n) => `${n} free colouring pages`,
    open: "Open and print",
    all: {
      title: "All pages in one PDF",
      text: "Every colouring page in one file — print the whole book for a rainy afternoon.",
      a4: "Book PDF (A4)",
      letter: "Book PDF (US Letter)",
    },
    how: {
      title: "How it works",
      steps: [
        "Pick a page and print it — A4 or US Letter, black and white is enough.",
        "Colour it, or copy the drawing on a blank sheet.",
        "Read the fact on the page together: every one comes from a vet or kennel-club source.",
      ],
    },
    share: {
      title: "Share the drawing",
      text: "Parents: post a photo of the finished drawing and tag @petprep.si with #walkyourpet — we'd love to see it. Please show only the drawing, not your child's face or name.",
    },
    licence: "Free for personal, family and classroom use. Please don't sell or republish the pages.",
    page: {
      metaTitle: (t) => `${t} — free printable coloring page | PetPrep`,
      metaDescription: (t) => `${t}: a free printable coloring page for kids (A4 and US Letter PDF), with a real pet-care fact and its source. From PetPrep.`,
      lead: "Free to print and colour. On the page: a real pet-care fact to read together.",
      print: "Print",
      pdfA4: "PDF (A4)",
      pdfLetter: "PDF (US Letter)",
      png: "Image (PNG)",
      didYouKnow: "Did you know?",
      readMore: "Read more",
      more: "More colouring pages",
      back: "All colouring pages",
    },
    pageTip: {
      curio: { title: "Meet Curio", text: "Curio is the curious little cube from the PetPrep logo, brought to life: big eyes, a raspberry nose and a mint collar. Colour it in the real colours — or invent your own." },
      walkyourpet: { title: "#walkyourpet", text: "A dog needs its walk every day — in PetPrep it only counts if you really go outside." },
    },
  },
  sl: {
    animals: { all: "Vse", dog: "Psi", cat: "Mačke", curio: "Curio" },
    count: (n) => {
      const m = n % 100;
      const form = m === 1 ? "brezplačna pobarvanka" : m === 2 ? "brezplačni pobarvanki" : m === 3 || m === 4 ? "brezplačne pobarvanke" : "brezplačnih pobarvank";
      return `${n} ${form}`;
    },
    open: "Odpri in natisni",
    all: {
      title: "Vse pobarvanke v enem PDF",
      text: "Vse pobarvanke v eni datoteki – natisnite celo knjižico za deževno popoldne.",
      a4: "Knjižica PDF (A4)",
      letter: "Knjižica PDF (US Letter)",
    },
    how: {
      title: "Kako to poteka",
      steps: [
        "Izberite pobarvanko in jo natisnite – A4 ali US Letter, dovolj je črno-belo.",
        "Pobarvajte jo ali risbo prerišite na prazen list.",
        "Skupaj preberite zanimivost na strani: vsaka je povzeta po viru veterinarjev ali kinoloških zvez.",
      ],
    },
    share: {
      title: "Delite risbo",
      text: "Starši, objavite fotografijo dokončane risbe s #walkyourpet in označite @petprep.si – z veseljem si jo bomo ogledali. Prosimo, pokažite samo risbo, ne obraza ali imena otroka.",
    },
    licence: "Brezplačno za osebno, družinsko in šolsko uporabo. Prosimo, pobarvank ne prodajajte in ne objavljajte drugje.",
    page: {
      metaTitle: (t) => `${t} – brezplačna pobarvanka za tiskanje | PetPrep`,
      metaDescription: (t) => `${t}: brezplačna pobarvanka za otroke za tiskanje (PDF A4 in US Letter), z resnično zanimivostjo o skrbi za ljubljenčka in navedbo vira. Pripravil PetPrep.`,
      lead: "Brezplačno za tiskanje in barvanje. Na strani je resnična zanimivost o skrbi za ljubljenčka, ki jo preberete skupaj.",
      print: "Natisni",
      pdfA4: "PDF (A4)",
      pdfLetter: "PDF (US Letter)",
      png: "Slika (PNG)",
      didYouKnow: "Ali veš?",
      readMore: "Preberi več",
      more: "Še več pobarvank",
      back: "Vse pobarvanke",
    },
    pageTip: {
      curio: { title: "To je Curio", text: "Curio je radovedna kockica iz logotipa PetPrep, ki je oživela: velike oči, malinast nos in metina ovratnica. Pobarvaj ga v pravih barvah – ali si izmisli svoje." },
      walkyourpet: { title: "#walkyourpet", text: "Pes potrebuje sprehod vsak dan – v PetPrepu šteje samo, če res greš ven." },
    },
  },
  de: {
    animals: { all: "Alle", dog: "Hunde", cat: "Katzen", curio: "Curio" },
    count: (n) => (n === 1 ? "1 kostenloses Ausmalbild" : `${n} kostenlose Ausmalbilder`),
    open: "Öffnen und drucken",
    all: {
      title: "Alle Ausmalbilder in einem PDF",
      text: "Alle Ausmalbilder in einer Datei – drucken Sie das ganze Malbuch für einen verregneten Nachmittag.",
      a4: "Malbuch als PDF (A4)",
      letter: "Malbuch als PDF (US Letter)",
    },
    how: {
      title: "So funktioniert es",
      steps: [
        "Wählen Sie ein Ausmalbild und drucken Sie es aus – A4 oder US Letter, Schwarz-Weiß genügt.",
        "Malen Sie es aus – oder zeichnen Sie das Motiv auf ein leeres Blatt ab.",
        "Lesen Sie gemeinsam den Wissenstipp auf dem Blatt: Jeder stammt aus einer tierärztlichen Quelle oder von einem Zuchtverband.",
      ],
    },
    share: {
      title: "Teilen Sie das Bild",
      text: "Liebe Eltern: Posten Sie ein Foto des fertigen Bildes und markieren Sie @petprep.si mit #walkyourpet – wir freuen uns darauf. Bitte zeigen Sie nur das Bild, nicht das Gesicht oder den Namen Ihres Kindes.",
    },
    licence: "Kostenlos für den privaten und familiären Gebrauch sowie für den Unterricht. Bitte verkaufen Sie die Ausmalbilder nicht und veröffentlichen Sie sie nicht an anderer Stelle.",
    page: {
      metaTitle: (t) => `${t} – kostenloses Ausmalbild zum Ausdrucken | PetPrep`,
      metaDescription: (t) => `${t}: ein kostenloses Ausmalbild für Kinder zum Ausdrucken (PDF in A4 und US Letter), mit einem echten Wissenstipp zur Tierpflege und seiner Quelle. Von PetPrep.`,
      lead: "Kostenlos zum Ausdrucken und Ausmalen. Auf dem Blatt: ein echter Wissenstipp zur Tierpflege zum gemeinsamen Lesen.",
      print: "Drucken",
      pdfA4: "PDF (A4)",
      pdfLetter: "PDF (US Letter)",
      png: "Bild (PNG)",
      didYouKnow: "Wusstest du schon?",
      readMore: "Mehr lesen",
      more: "Weitere Ausmalbilder",
      back: "Alle Ausmalbilder",
    },
    pageTip: {
      curio: { title: "Das ist Curio", text: "Curio ist der neugierige kleine Würfel aus dem PetPrep-Logo, der lebendig geworden ist: große Augen, eine himbeerrote Nase und ein mintgrünes Halsband. Male ihn in seinen echten Farben aus – oder erfinde deine eigenen." },
      walkyourpet: { title: "#walkyourpet", text: "Ein Hund braucht jeden Tag seinen Spaziergang – in PetPrep zählt er nur, wenn ihr wirklich nach draußen geht." },
    },
  },
  fr: {
    animals: { all: "Tous", dog: "Chiens", cat: "Chats", curio: "Curio" },
    count: (n) => (n < 2 ? `${n} coloriage gratuit` : `${n} coloriages gratuits`),
    open: "Ouvrir et imprimer",
    all: {
      title: "Tous les coloriages dans un seul PDF",
      text: "Tous les coloriages dans un seul fichier – imprimez le cahier complet pour un après-midi pluvieux.",
      a4: "Cahier en PDF (A4)",
      letter: "Cahier en PDF (US Letter)",
    },
    how: {
      title: "Comment ça marche",
      steps: [
        "Choisissez un coloriage et imprimez-le – en A4 ou US Letter, le noir et blanc suffit.",
        "Coloriez-le, ou recopiez le dessin sur une feuille blanche.",
        "Lisez ensemble l’information de la page : chacune provient d’une source vétérinaire ou d’un club de race.",
      ],
    },
    share: {
      title: "Partagez le dessin",
      text: "Parents : publiez une photo du dessin terminé et identifiez @petprep.si en ajoutant #walkyourpet – nous serons ravis de le voir. Merci de ne montrer que le dessin, sans le visage ni le prénom de votre enfant.",
    },
    licence: "Gratuit pour un usage personnel, familial et en classe. Merci de ne pas vendre ni republier les coloriages.",
    page: {
      metaTitle: (t) => `${t} – coloriage gratuit à imprimer | PetPrep`,
      metaDescription: (t) => `${t} : un coloriage gratuit à imprimer pour les enfants (PDF A4 et US Letter), avec une vraie information sur les soins aux animaux et sa source. Par PetPrep.`,
      lead: "Gratuit à imprimer et à colorier. Sur la page : une vraie information sur les soins aux animaux, à lire ensemble.",
      print: "Imprimer",
      pdfA4: "PDF (A4)",
      pdfLetter: "PDF (US Letter)",
      png: "Image (PNG)",
      didYouKnow: "Le savais-tu ?",
      readMore: "En savoir plus",
      more: "Plus de coloriages",
      back: "Tous les coloriages",
    },
    pageTip: {
      curio: { title: "Voici Curio", text: "Curio, c’est le petit cube curieux du logo PetPrep, qui a pris vie : de grands yeux, un nez framboise et un collier menthe. Colorie-le avec ses vraies couleurs – ou invente les tiennes." },
      walkyourpet: { title: "#walkyourpet", text: "Un chien a besoin de sa promenade tous les jours – dans PetPrep, elle ne compte que si tu sors vraiment." },
    },
  },
  es: {
    animals: { all: "Todos", dog: "Perros", cat: "Gatos", curio: "Curio" },
    count: (n) => (n === 1 ? `${n} dibujo gratis para colorear` : `${n} dibujos gratis para colorear`),
    open: "Abrir e imprimir",
    all: {
      title: "Todos los dibujos en un solo PDF",
      text: "Todos los dibujos para colorear en un solo archivo: imprime el cuaderno completo para una tarde de lluvia.",
      a4: "Cuaderno en PDF (A4)",
      letter: "Cuaderno en PDF (US Letter)",
    },
    how: {
      title: "Cómo funciona",
      steps: [
        "Elige un dibujo e imprímelo en A4 o US Letter; en blanco y negro es suficiente.",
        "Coloréalo o copia el dibujo en una hoja en blanco.",
        "Lee con tu hijo el dato de la página: cada uno procede de una fuente veterinaria o de un club canino.",
      ],
    },
    share: {
      title: "Comparte el dibujo",
      text: "Para madres y padres: publica una foto del dibujo terminado y etiqueta a @petprep.si con #walkyourpet. ¡Nos encantará verlo! Muestra solo el dibujo, nunca la cara ni el nombre de tu hijo.",
    },
    licence: "Gratis para uso personal, familiar y en el aula. Por favor, no vendas ni vuelvas a publicar los dibujos.",
    page: {
      metaTitle: (t) => `${t} — dibujo gratis para colorear e imprimir | PetPrep`,
      metaDescription: (t) => `${t}: un dibujo infantil gratis para colorear e imprimir (PDF en A4 y US Letter), con un dato real sobre el cuidado de mascotas y su fuente. De PetPrep.`,
      lead: "Gratis para imprimir y colorear. En la página, un dato real sobre el cuidado de mascotas para leer juntos.",
      print: "Imprimir",
      pdfA4: "PDF (A4)",
      pdfLetter: "PDF (US Letter)",
      png: "Imagen (PNG)",
      didYouKnow: "¿Sabías que…?",
      readMore: "Leer más",
      more: "Más dibujos para colorear",
      back: "Todos los dibujos para colorear",
    },
    pageTip: {
      curio: { title: "Te presentamos a Curio", text: "Curio es el cubito curioso del logotipo de PetPrep, que ha cobrado vida: ojos grandes, nariz de color frambuesa y collar de color menta. Coloréalo con sus colores de verdad… o inventa los tuyos." },
      walkyourpet: { title: "#walkyourpet", text: "Un perro necesita su paseo todos los días. En PetPrep solo cuenta si sales a la calle de verdad." },
    },
  },
  it: {
    animals: { all: "Tutti", dog: "Cani", cat: "Gatti", curio: "Curio" },
    count: (n) => (n === 1 ? `${n} disegno da colorare gratis` : `${n} disegni da colorare gratis`),
    open: "Apri e stampa",
    all: {
      title: "Tutti i disegni in un unico PDF",
      text: "Tutti i disegni da colorare in un unico file: stampa l’album completo per un pomeriggio di pioggia.",
      a4: "Album in PDF (A4)",
      letter: "Album in PDF (US Letter)",
    },
    how: {
      title: "Come funziona",
      steps: [
        "Scegli un disegno e stampalo in A4 o US Letter: basta il bianco e nero.",
        "Coloralo, oppure ricopia il disegno su un foglio bianco.",
        "Leggi insieme la curiosità sulla pagina: ognuna proviene da una fonte veterinaria o da un ente cinofilo.",
      ],
    },
    share: {
      title: "Condividi il disegno",
      text: "Per i genitori: pubblica una foto del disegno finito e tagga @petprep.si con #walkyourpet. Non vediamo l’ora di vederlo! Mostra solo il disegno, mai il viso né il nome del bambino.",
    },
    licence: "Gratis per uso personale, familiare e in classe. Per favore, non vendere né ripubblicare i disegni.",
    page: {
      metaTitle: (t) => `${t} — disegno da colorare gratis da stampare | PetPrep`,
      metaDescription: (t) => `${t}: un disegno da colorare gratis per bambini, da stampare (PDF in A4 e US Letter), con una vera curiosità sulla cura degli animali e la sua fonte. Da PetPrep.`,
      lead: "Gratis da stampare e colorare. Sulla pagina, una vera curiosità sulla cura degli animali da leggere insieme.",
      print: "Stampa",
      pdfA4: "PDF (A4)",
      pdfLetter: "PDF (US Letter)",
      png: "Immagine (PNG)",
      didYouKnow: "Lo sapevi?",
      readMore: "Scopri di più",
      more: "Altri disegni da colorare",
      back: "Tutti i disegni da colorare",
    },
    pageTip: {
      curio: { title: "Ti presento Curio", text: "Curio è il piccolo cubo curioso del logo di PetPrep che ha preso vita: occhi grandi, naso color lampone e collare color menta. Coloralo con i suoi veri colori… oppure inventa i tuoi." },
      walkyourpet: { title: "#walkyourpet", text: "Un cane ha bisogno della sua passeggiata ogni giorno. In PetPrep conta solo se esci davvero." },
    },
  },
  pt: {
    animals: { all: "Todos", dog: "Cães", cat: "Gatos", curio: "Curio" },
    count: (n) => (n === 1 ? `${n} desenho para colorir gratuito` : `${n} desenhos para colorir gratuitos`),
    open: "Abrir e imprimir",
    all: {
      title: "Todos os desenhos num só PDF",
      text: "Todos os desenhos para colorir num só ficheiro: imprime o caderno completo para uma tarde de chuva.",
      a4: "Caderno em PDF (A4)",
      letter: "Caderno em PDF (US Letter)",
    },
    how: {
      title: "Como funciona",
      steps: [
        "Escolhe um desenho e imprime-o em A4 ou US Letter – a preto e branco chega.",
        "Pinta-o ou copia o desenho para uma folha em branco.",
        "Leiam juntos a curiosidade da página: cada uma vem de uma fonte veterinária ou de um clube de canicultura.",
      ],
    },
    share: {
      title: "Partilha o desenho",
      text: "Para os pais: publica uma fotografia do desenho terminado e identifica @petprep.si com #walkyourpet – vamos adorar vê-lo! Mostra apenas o desenho, nunca a cara nem o nome do teu filho.",
    },
    licence: "Gratuito para uso pessoal, familiar e na sala de aula. Por favor, não vendas nem voltes a publicar os desenhos.",
    page: {
      metaTitle: (t) => `${t} – desenho para colorir gratuito para imprimir | PetPrep`,
      metaDescription: (t) => `${t}: um desenho para colorir gratuito para crianças, para imprimir (PDF em A4 e US Letter), com uma curiosidade real sobre cuidados com animais de estimação e a respetiva fonte. Do PetPrep.`,
      lead: "Gratuito para imprimir e colorir. Na página, uma curiosidade real sobre cuidados com animais de estimação para lerem juntos.",
      print: "Imprimir",
      pdfA4: "PDF (A4)",
      pdfLetter: "PDF (US Letter)",
      png: "Imagem (PNG)",
      didYouKnow: "Sabias que…?",
      readMore: "Ler mais",
      more: "Mais desenhos para colorir",
      back: "Todos os desenhos para colorir",
    },
    pageTip: {
      curio: { title: "Conhece o Curio", text: "O Curio é o pequeno cubo curioso do logótipo do PetPrep, que ganhou vida: olhos grandes, nariz cor de framboesa e coleira verde-menta. Pinta-o com as cores verdadeiras… ou inventa as tuas." },
      walkyourpet: { title: "#walkyourpet", text: "Um cão precisa do seu passeio todos os dias. No PetPrep, só conta se saíres mesmo à rua." },
    },
  },
  nl: {
    animals: { all: "Alle", dog: "Honden", cat: "Katten", curio: "Curio" },
    count: (n) => (n === 1 ? "1 gratis kleurplaat" : `${n} gratis kleurplaten`),
    open: "Openen en printen",
    all: {
      title: "Alle kleurplaten in één pdf",
      text: "Alle kleurplaten in één bestand – print het hele kleurboek voor een regenachtige middag.",
      a4: "Kleurboek als pdf (A4)",
      letter: "Kleurboek als pdf (US Letter)",
    },
    how: {
      title: "Zo werkt het",
      steps: [
        "Kies een kleurplaat en print hem – A4 of US Letter, zwart-wit is genoeg.",
        "Kleur hem in, of teken de tekening na op een leeg vel.",
        "Lees samen het weetje op de kleurplaat: elk weetje komt uit een bron van dierenartsen of een kennelclub.",
      ],
    },
    share: {
      title: "Deel de tekening",
      text: "Ouders: post een foto van de afgemaakte tekening en tag @petprep.si met #walkyourpet – we zien hem graag. Laat alleen de tekening zien, niet het gezicht of de naam van je kind.",
    },
    licence: "Gratis voor persoonlijk gebruik, in het gezin en in de klas. Verkoop de kleurplaten niet en publiceer ze nergens anders.",
    page: {
      metaTitle: (t) => `${t} – gratis kleurplaat om te printen | PetPrep`,
      metaDescription: (t) => `${t}: een gratis kleurplaat voor kinderen om te printen (pdf in A4 en US Letter), met een echt weetje over de verzorging van huisdieren en de bron. Van PetPrep.`,
      lead: "Gratis om te printen en in te kleuren. Op de kleurplaat: een echt weetje over de verzorging van huisdieren om samen te lezen.",
      print: "Printen",
      pdfA4: "Pdf (A4)",
      pdfLetter: "Pdf (US Letter)",
      png: "Afbeelding (PNG)",
      didYouKnow: "Wist je dat?",
      readMore: "Lees meer",
      more: "Meer kleurplaten",
      back: "Alle kleurplaten",
    },
    pageTip: {
      curio: { title: "Dit is Curio", text: "Curio is het nieuwsgierige blokje uit het logo van PetPrep, dat tot leven is gekomen: grote ogen, een frambozenrode neus en een mintgroene halsband. Kleur Curio in de echte kleuren – of verzin je eigen kleuren." },
      walkyourpet: { title: "#walkyourpet", text: "Een hond heeft elke dag zijn wandeling nodig – in PetPrep telt die alleen als je echt naar buiten gaat." },
    },
  },
  pl: {
    animals: { all: "Wszystkie", dog: "Psy", cat: "Koty", curio: "Curio" },
    count: (n) => `${n} ${plForm(n, "darmowa kolorowanka", "darmowe kolorowanki", "darmowych kolorowanek")}`,
    open: "Otwórz i wydrukuj",
    all: {
      title: "Wszystkie kolorowanki w jednym pliku PDF",
      text: "Wszystkie kolorowanki w jednym pliku – wydrukuj całą książeczkę na deszczowe popołudnie.",
      a4: "Książeczka w PDF (A4)",
      letter: "Książeczka w PDF (US Letter)",
    },
    how: {
      title: "Jak to działa",
      steps: [
        "Wybierz kolorowankę i wydrukuj ją – A4 lub US Letter, wystarczy wydruk czarno-biały.",
        "Pokoloruj ją albo przerysuj obrazek na czystą kartkę.",
        "Przeczytajcie razem ciekawostkę na kartce: każda pochodzi ze źródła weterynaryjnego lub od związku kynologicznego.",
      ],
    },
    share: {
      title: "Pochwal się rysunkiem",
      text: "Dla rodziców: opublikuj zdjęcie gotowego rysunku, oznacz @petprep.si i dodaj hasztag #walkyourpet – chętnie go zobaczymy. Pokaż tylko rysunek, bez twarzy i imienia swojego dziecka.",
    },
    licence: "Bezpłatnie do użytku osobistego, rodzinnego i szkolnego. Nie sprzedawaj kolorowanek i nie publikuj ich w innych miejscach.",
    page: {
      metaTitle: (t) => `${t} – darmowa kolorowanka do druku | PetPrep`,
      metaDescription: (t) => `${t}: darmowa kolorowanka do druku dla dzieci (PDF w formacie A4 i US Letter) z prawdziwą ciekawostką o opiece nad zwierzętami i jej źródłem. Od PetPrep.`,
      lead: "Do wydrukowania i pokolorowania za darmo. Na kartce: prawdziwa ciekawostka o opiece nad zwierzętami do wspólnego przeczytania.",
      print: "Drukuj",
      pdfA4: "PDF (A4)",
      pdfLetter: "PDF (US Letter)",
      png: "Obrazek (PNG)",
      didYouKnow: "Czy wiesz?",
      readMore: "Czytaj więcej",
      more: "Więcej kolorowanek",
      back: "Wszystkie kolorowanki",
    },
    pageTip: {
      curio: { title: "Poznaj Curio", text: "Curio to mała, ciekawska kostka z logo PetPrep, która ożyła: duże oczy, malinowy nosek i miętowa obroża. Pokoloruj je w prawdziwych kolorach – albo wymyśl własne." },
      walkyourpet: { title: "#walkyourpet", text: "Pies potrzebuje spaceru każdego dnia – w aplikacji PetPrep spacer liczy się tylko wtedy, gdy naprawdę wyjdziesz na zewnątrz." },
    },
  },
  cs: {
    animals: { all: "Vše", dog: "Psi", cat: "Kočky", curio: "Curio" },
    count: (n) => `${n}\u00a0${csForm(n, "omalovánka zdarma", "omalovánky zdarma", "omalovánek zdarma")}`,
    open: "Otevřít a vytisknout",
    all: {
      title: "Všechny omalovánky v jednom PDF",
      text: "Všechny omalovánky v jednom souboru – vytiskněte si celou knížku na deštivé odpoledne.",
      a4: "Knížka v PDF (A4)",
      letter: "Knížka v PDF (US Letter)",
    },
    how: {
      title: "Jak to funguje",
      steps: [
        "Vyberte omalovánku a vytiskněte ji – na A4 nebo US Letter, stačí černobílý tisk.",
        "Vybarvěte ji nebo obrázek překreslete na čistý papír.",
        "Přečtěte si společně zajímavost na stránce – každá vychází z veterinárního nebo kynologického zdroje.",
      ],
    },
    share: {
      title: "Pochlubte se obrázkem",
      text: "Pro rodiče: zveřejněte fotku hotového obrázku, označte @petprep.si a přidejte #walkyourpet – rádi se na něj podíváme. Ukažte prosím jen obrázek, ne obličej ani jméno svého dítěte.",
    },
    licence: "Zdarma pro osobní, rodinné a školní použití. Omalovánky prosím neprodávejte a nezveřejňujte jinde.",
    page: {
      metaTitle: (t) => `${t} – omalovánka zdarma k vytištění | PetPrep`,
      metaDescription: (t) => `${t}: omalovánka pro děti zdarma k vytištění (PDF ve formátu A4 a US Letter) se skutečnou zajímavostí o péči o zvířata a jejím zdrojem. Od PetPrepu.`,
      lead: "Zdarma k vytištění a vybarvení. Na stránce najdete skutečnou zajímavost o péči o zvířata, kterou si můžete přečíst společně.",
      print: "Vytisknout",
      pdfA4: "PDF (A4)",
      pdfLetter: "PDF (US Letter)",
      png: "Obrázek (PNG)",
      didYouKnow: "Víš, že…?",
      readMore: "Číst dál",
      more: "Další omalovánky",
      back: "Všechny omalovánky",
    },
    pageTip: {
      curio: { title: "Seznam se s Curio", text: "Curio je malá zvědavá kostička z loga PetPrep, která ožila: velké oči, malinový nos a mátový obojek. Vybarvi ho ve skutečných barvách – nebo si vymysli vlastní." },
      walkyourpet: { title: "#walkyourpet", text: "Pes potřebuje procházku každý den – v PetPrepu se počítá jen ta, při které opravdu vyjdeš ven." },
    },
  },
  hr: {
    animals: { all: "Sve", dog: "Psi", cat: "Mačke", curio: "Curio" },
    count: (n) => `${n} ${hrForm(n, "besplatna bojanka", "besplatne bojanke", "besplatnih bojanki")}`,
    open: "Otvori i ispiši",
    all: {
      title: "Sve bojanke u jednom PDF-u",
      text: "Sve bojanke u jednoj datoteci – ispiši cijelu knjižicu za kišno poslijepodne.",
      a4: "Knjižica u PDF-u (A4)",
      letter: "Knjižica u PDF-u (US Letter)",
    },
    how: {
      title: "Kako funkcionira",
      steps: [
        "Odaberi bojanku i ispiši je u formatu A4 ili US Letter – dovoljan je crno-bijeli ispis.",
        "Oboji je ili precrtaj crtež na prazan list papira.",
        "Zajedno pročitajte zanimljivost na stranici: svaka dolazi iz veterinarskog ili kinološkog izvora.",
      ],
    },
    share: {
      title: "Pokaži svoj crtež",
      text: "Za roditelje: objavi fotografiju gotovog crteža, označi @petprep.si i dodaj #walkyourpet – rado bismo ga vidjeli. Pokaži samo crtež, a ne i lice ili ime svog djeteta.",
    },
    licence: "Besplatno za osobnu, obiteljsku i školsku upotrebu. Molimo te da bojanke ne prodaješ niti ih objavljuješ drugdje.",
    page: {
      metaTitle: (t) => `${t} – besplatna bojanka za ispis | PetPrep`,
      metaDescription: (t) => `${t}: besplatna dječja bojanka za ispis (PDF u formatima A4 i US Letter), uz pravu zanimljivost o brizi za ljubimca i njezin izvor. Pripremio PetPrep.`,
      lead: "Besplatno za ispis i bojanje. Na stranici je i prava zanimljivost o brizi za ljubimca – pročitajte je zajedno.",
      print: "Ispiši",
      pdfA4: "PDF (A4)",
      pdfLetter: "PDF (US Letter)",
      png: "Slika (PNG)",
      didYouKnow: "Znaš li?",
      readMore: "Pročitaj više",
      more: "Još bojanki",
      back: "Sve bojanke",
    },
    pageTip: {
      curio: { title: "Upoznaj Curija", text: "Curio je mala znatiželjna kocka iz logotipa PetPrepa koja je oživjela: velike oči, nos boje maline i ogrlica boje mente. Oboji ga u njegove prave boje – ili izmisli svoje." },
      walkyourpet: { title: "#walkyourpet", text: "Pas treba svoju šetnju svaki dan – u PetPrepu se računa samo ona na kojoj stvarno izađeš iz kuće." },
    },
  },
  sv: {
    animals: { all: "Alla", dog: "Hundar", cat: "Katter", curio: "Curio" },
    count: (n) => (n === 1 ? "1 gratis målarbild" : `${n} gratis målarbilder`),
    open: "Öppna och skriv ut",
    all: {
      title: "Alla målarbilder i en PDF",
      text: "Alla målarbilder i en enda fil – skriv ut hela målarboken för en regnig eftermiddag.",
      a4: "Målarbok som PDF (A4)",
      letter: "Målarbok som PDF (US Letter)",
    },
    how: {
      title: "Så fungerar det",
      steps: [
        "Välj en målarbild och skriv ut den – A4 eller US Letter, svartvitt räcker.",
        "Färglägg den, eller rita av teckningen på ett tomt papper.",
        "Läs faktarutan på sidan tillsammans: varje faktauppgift kommer från en veterinärkälla eller en kennelklubb.",
      ],
    },
    share: {
      title: "Dela teckningen",
      text: "Till föräldrar: lägg upp ett foto på den färdiga teckningen och tagga @petprep.si med #walkyourpet – vi blir glada att se den. Visa bara teckningen, inte ditt barns ansikte eller namn.",
    },
    licence: "Gratis för privat bruk, i familjen och i klassrummet. Sälj inte målarbilderna och lägg inte ut dem någon annanstans.",
    page: {
      metaTitle: (t) => `${t} – gratis målarbild att skriva ut | PetPrep`,
      metaDescription: (t) => `${t}: en gratis målarbild för barn att skriva ut (pdf i A4 och US Letter), med en riktig faktauppgift om djurskötsel och källan till den. Från PetPrep.`,
      lead: "Gratis att skriva ut och färglägga. På sidan finns en riktig faktauppgift om djurskötsel att läsa tillsammans.",
      print: "Skriv ut",
      pdfA4: "PDF (A4)",
      pdfLetter: "PDF (US Letter)",
      png: "Bild (PNG)",
      didYouKnow: "Visste du?",
      readMore: "Läs mer",
      more: "Fler målarbilder",
      back: "Alla målarbilder",
    },
    pageTip: {
      curio: { title: "Möt Curio", text: "Curio är den nyfikna lilla kuben från PetPreps logotyp som har fått liv: stora ögon, en hallonröd nos och ett mintgrönt halsband. Måla Curio i de riktiga färgerna – eller hitta på dina egna." },
      walkyourpet: { title: "#walkyourpet", text: "En hund behöver sin promenad varje dag – i PetPrep räknas den bara om du verkligen går ut." },
    },
  },
  da: {
    animals: { all: "Alle", dog: "Hunde", cat: "Katte", curio: "Curio" },
    count: (n) => (n === 1 ? "1 gratis tegning til farvelægning" : `${n} gratis tegninger til farvelægning`),
    open: "Åbn og print",
    all: {
      title: "Alle tegninger i én PDF",
      text: "Alle tegningerne i én fil – print hele hæftet til en regnvejrseftermiddag.",
      a4: "Hæftet som PDF (A4)",
      letter: "Hæftet som PDF (US Letter)",
    },
    how: {
      title: "Sådan gør du",
      steps: [
        "Vælg en tegning, og print den – A4 eller US Letter, sort-hvid er fint.",
        "Farvelæg den, eller tegn den af på et tomt stykke papir.",
        "Læs faktaboksen på siden sammen: Hver eneste oplysning kommer fra en dyrlægekilde eller en kennelklub.",
      ],
    },
    share: {
      title: "Del tegningen",
      text: "Til forældre: Læg et billede af den færdige tegning op med #walkyourpet, og tag @petprep.si – vi glæder os til at se den. Vis kun tegningen, ikke dit barns ansigt eller navn.",
    },
    licence: "Gratis til privat brug, i familien og i klasseværelset. Sælg ikke tegningerne, og udgiv dem ikke andre steder.",
    page: {
      metaTitle: (t) => `${t} – gratis tegning til farvelægning, klar til print | PetPrep`,
      metaDescription: (t) => `${t}: en gratis tegning til farvelægning for børn, klar til print (PDF i A4 og US Letter), med et faktum om pasning af kæledyr og kilden til det. Fra PetPrep.`,
      lead: "Gratis at printe og farvelægge. På siden står et faktum om pasning af kæledyr som I kan læse sammen.",
      print: "Print",
      pdfA4: "PDF (A4)",
      pdfLetter: "PDF (US Letter)",
      png: "Billede (PNG)",
      didYouKnow: "Vidste du det?",
      readMore: "Læs mere",
      more: "Flere tegninger til farvelægning",
      back: "Alle tegninger til farvelægning",
    },
    pageTip: {
      curio: { title: "Mød Curio", text: "Curio er den nysgerrige lille terning fra PetPreps logo. Nu er den blevet levende: store øjne, en hindbærrød næse og et mintgrønt halsbånd. Farvelæg den i de rigtige farver – eller find på dine egne." },
      walkyourpet: { title: "#walkyourpet", text: "En hund skal have sin gåtur hver dag – i PetPrep tæller den kun hvis du virkelig går udenfor." },
    },
  },
  fi: {
    animals: { all: "Kaikki", dog: "Koirat", cat: "Kissat", curio: "Curio" },
    count: (n) => (n === 1 ? "1 ilmainen värityskuva" : `${n} ilmaista värityskuvaa`),
    open: "Avaa ja tulosta",
    all: {
      title: "Kaikki kuvat yhtenä PDF-tiedostona",
      text: "Kaikki värityskuvat yhdessä tiedostossa – tulosta koko kirja sateista iltapäivää varten.",
      a4: "Värityskirja PDF:nä (A4)",
      letter: "Värityskirja PDF:nä (US Letter)",
    },
    how: {
      title: "Näin se toimii",
      steps: [
        "Valitse kuva ja tulosta se – A4 tai US Letter, mustavalkoinen tulostus riittää.",
        "Väritä kuva tai piirrä se uudelleen tyhjälle paperille.",
        "Lukekaa sivun tieto yhdessä: se on peräisin eläinlääkäreiden tai kennelliittojen lähteistä.",
      ],
    },
    share: {
      title: "Jaa piirros",
      text: "Vanhemmille: julkaise kuva valmiista piirroksesta, merkitse siihen @petprep.si ja lisää tunniste #walkyourpet – näemme sen mielellämme. Näytä vain piirros, älä lapsesi kasvoja tai nimeä.",
    },
    licence: "Maksutta henkilökohtaiseen, perheen ja koululuokan käyttöön. Älä myy kuvia äläkä julkaise niitä uudelleen.",
    page: {
      metaTitle: (t) => `${t} – ilmainen tulostettava värityskuva | PetPrep`,
      metaDescription: (t) => `${t}: ilmainen tulostettava värityskuva lapsille (PDF, A4 ja US Letter) ja oikea tieto lemmikin hoidosta lähteineen. PetPrepiltä.`,
      lead: "Tulosta ja väritä maksutta. Sivulla on oikea tieto lemmikin hoidosta – lukekaa se yhdessä.",
      print: "Tulosta",
      pdfA4: "PDF (A4)",
      pdfLetter: "PDF (US Letter)",
      png: "Kuva (PNG)",
      didYouKnow: "Tiesitkö?",
      readMore: "Lue lisää",
      more: "Lisää värityskuvia",
      back: "Kaikki värityskuvat",
    },
    pageTip: {
      curio: { title: "Tutustu Curioon", text: "Curio on PetPrepin logon utelias pikku kuutio, joka on herännyt eloon: isot silmät, vadelmanpunainen nenä ja mintunvihreä panta. Väritä se oikeilla väreillä – tai keksi omat." },
      walkyourpet: { title: "#walkyourpet", text: "Koira tarvitsee lenkkinsä joka päivä – PetPrepissä lenkki lasketaan vain, jos todella lähdet ulos." },
    },
  },
  nb: {
    animals: { all: "Alle", dog: "Hunder", cat: "Katter", curio: "Curio" },
    count: (n) => `${n} gratis fargeleggingsark`,
    open: "Åpne og skriv ut",
    all: {
      title: "Alle arkene i én PDF",
      text: "Alle fargeleggingsarkene i én fil – skriv ut hele boken en regnværsdag.",
      a4: "Bok som PDF (A4)",
      letter: "Bok som PDF (US Letter)",
    },
    how: {
      title: "Slik gjør du det",
      steps: [
        "Velg et ark, og skriv det ut – A4 eller US Letter, svart-hvitt holder.",
        "Fargelegg det, eller tegn det av på et blankt ark.",
        "Les faktumet på arket sammen: Hvert faktum er hentet fra en veterinærmedisinsk kilde eller en kennelklubb.",
      ],
    },
    share: {
      title: "Del tegningen",
      text: "Til foreldre: Legg ut et bilde av den ferdige tegningen, og tagg @petprep.si med #walkyourpet – vi gleder oss til å se den. Vis bare tegningen, ikke ansiktet eller navnet til barnet ditt.",
    },
    licence: "Gratis til privat bruk, i familien og i klasserommet. Ikke selg arkene, og ikke publiser dem andre steder.",
    page: {
      metaTitle: (t) => `${t} – gratis fargeleggingsark til utskrift | PetPrep`,
      metaDescription: (t) => `${t}: et gratis fargeleggingsark til utskrift for barn (PDF i A4 og US Letter), med et ekte faktum om stell av kjæledyr og kilden til det. Fra PetPrep.`,
      lead: "Gratis å skrive ut og fargelegge. På arket står et ekte faktum om stell av kjæledyr som dere kan lese sammen.",
      print: "Skriv ut",
      pdfA4: "PDF (A4)",
      pdfLetter: "PDF (US Letter)",
      png: "Bilde (PNG)",
      didYouKnow: "Visste du?",
      readMore: "Les mer",
      more: "Flere fargeleggingsark",
      back: "Alle fargeleggingsark",
    },
    pageTip: {
      curio: { title: "Møt Curio", text: "Curio er den nysgjerrige lille kuben fra PetPrep-logoen, som nå har fått liv: store øyne, bringebærrød nese og mintgrønt halsbånd. Fargelegg den i de ekte fargene – eller finn på dine egne." },
      walkyourpet: { title: "#walkyourpet", text: "En hund trenger turen sin hver dag – i PetPrep teller turen bare hvis du virkelig går ut." },
    },
  },
};

export const coloringBySlug = (locale: Locale, slug: string) => coloringPages.find((p) => p.slug[locale] === slug);
