/**
 * Storefront copy (M6-S11, David 2026-12-07: »sploh se na strani ne vidi, da kaj prodajamo«): the shop page that
 * lists every product, the shop item in the header, the shop strip on the home and pricing pages, and the short
 * hero of the gift voucher page. All 15 site languages. Product names come from the product pages' own copy
 * (gift `breadcrumb`, promise-kit `breadcrumb`); prices are formatted in code, never written into a sentence.
 * Facts only: what each product is, how it arrives, how long it is valid. No promise of a real pet.
 */
import type { Locale } from "../../i18n/config.ts";

export type StorefrontCopy = {
  /** Header / footer / mobile-menu label of the shop page. */
  nav: string;
  meta: { title: string; description: string };
  eyebrow: string;
  title: string;
  lead: string;
  /** Link from a product card to its own page. */
  more: string;
  gift: { line: string; points: string[] };
  kit: { line: string; points: string[] };
  /** The 12-week challenge is also sold inside the app (store purchase), not on the website. */
  app: { text: string; link: string };
  /**
   * Shop strip on the home and pricing pages (`title`) and, since M6-S14 (2026-12-19), on the pages search traffic
   * lands on — care / food, breed and colouring pages (`familyTitle`): their visitors mostly already have a pet, so the
   * heading names who the products are for (a child in the family who wants one) instead of »buy today«.
   */
  strip: { eyebrow: string; title: string; familyTitle: string; all: string };
  /**
   * Plush Curio (David 2026-12-07: »bomo prodajali tudi Curio pliškota … da vidimo zanimanje«): not made yet, so no
   * price and no buy button, only an e-mail to be told when it is available (POST /api/email-signups, source curio_plush).
   */
  plush: { name: string; badge: string; line: string; button: string; done: string; /** Alt text of the concept picture. */ imageAlt: string };
  /** Gift voucher page hero (short version, 2026-12-07). */
  giftHero: {
    lead: string;
    points: string[];
    /** Shown only while the Promise Kit page is on. */
    kitPoint: string;
    /** Caption under the voucher preview. */
    sample: string;
    /** Accessible name of the voucher preview. */
    sampleAlt: string;
  };
};

export const storefront: Record<Locale, StorefrontCopy> = {
  sl: {
    nav: "Trgovina",
    meta: { title: "Trgovina PetPrep: darilni bon in komplet za tisk", description: "Vse, kar PetPrep prodaja na spletu, na enem mestu: darilni bon za 12-tedenski izziv in družinski komplet za tisk »Obljuba o ljubljenčku«. Plačilo prek varne plačilne strani, dostava takoj po e-pošti." },
    eyebrow: "Trgovina",
    title: "Kupite takoj, prejmete takoj.",
    lead: "Vse, kar prodajamo na spletu. Plačate prek varne plačilne strani, kupljeno prejmete po e-pošti v nekaj minutah.",
    more: "Več o izdelku",
    gift: { line: "12-tedenski PetPrep izziv kot darilo. Bon natisnete doma.", points: ["Za psa ali mačko, katero koli pasmo v aplikaciji", "Kodo prejmete takoj po e-pošti", "Velja 12 mesecev od nakupa"] },
    kit: { line: "Družinski komplet za tisk: pogovor, dogovor s podpisi in štiritedenski preizkus.", points: ["Enajst strani A4 v obliki PDF", "Prenos takoj po nakupu", "Izpolnite na roko, nič se ne pošilja"] },
    app: { text: "12-tedenski izziv lahko kupite tudi neposredno v aplikaciji PetPrep.", link: "Poglejte cenik" },
    strip: { eyebrow: "Trgovina", title: "Kupite že danes", familyTitle: "Za otroka, ki si želi ljubljenčka", all: "Vse v trgovini" },
    plush: { name: "Plišasti Curio", badge: "V pripravi", line: "Curio iz aplikacije kot mehka igrača. Še ga izdelujemo, zato cene in datuma še ni.", button: "Obvestite me, ko bo na voljo", done: "Hvala! Javili se vam bomo, ko bo plišasti Curio na voljo.", imageAlt: "Zasnova plišastega Curia" },
    giftHero: {
      lead: "Otrok 12 tednov skrbi za ljubljenčka v aplikaciji, preden se družina odloči za pravega.",
      points: ["Za psa ali mačko, katero koli pasmo v aplikaciji", "Kodo prejmete takoj po e-pošti, bon natisnete doma"],
      kitPoint: "Priložen komplet za tisk »Obljuba o ljubljenčku«",
      sample: "Tako je videti bon. Na list A4 gresta dva.",
      sampleAlt: "Primer darilnega bona PetPrep s kodo in poljema »Za« in »Od«",
    },
  },
  en: {
    nav: "Shop",
    meta: { title: "PetPrep shop: gift voucher and printable kit", description: "Everything PetPrep sells online in one place: a gift voucher for the 12-week challenge and the printable family kit »Pet Promise«. Secure checkout, delivered by e-mail straight away." },
    eyebrow: "Shop",
    title: "Buy now, get it now.",
    lead: "Everything we sell online. Pay on a secure checkout page and get what you bought by e-mail within minutes.",
    more: "More about it",
    gift: { line: "The 12-week PetPrep challenge as a gift. You print the voucher at home.", points: ["For a dog or a cat, any breed in the app", "The code arrives by e-mail straight away", "Valid for 12 months from purchase"] },
    kit: { line: "A printable family kit: a talk, a signed agreement and a four-week trial.", points: ["Eleven A4 pages as a PDF", "Download right after you buy", "Filled in by hand, nothing is sent anywhere"] },
    app: { text: "You can also buy the 12-week challenge right inside the PetPrep app.", link: "See pricing" },
    strip: { eyebrow: "Shop", title: "Buy it today", familyTitle: "For a child who wants a pet", all: "Everything in the shop" },
    plush: { name: "Plush Curio", badge: "In the works", line: "Curio from the app as a soft toy. We are still making it, so there is no price or date yet.", button: "Tell me when it is available", done: "Thank you! We will let you know when the plush Curio is available.", imageAlt: "Concept of the plush Curio" },
    giftHero: {
      lead: "A child cares for a pet in the app for 12 weeks before the family decides on a real one.",
      points: ["For a dog or a cat, any breed in the app", "The code arrives by e-mail straight away, you print the voucher at home"],
      kitPoint: "Comes with the printable kit »Pet Promise«",
      sample: "This is what the voucher looks like. Two fit on one A4 sheet.",
      sampleAlt: "Sample PetPrep gift voucher with a code and »For« and »From« lines",
    },
  },
  de: {
    nav: "Shop",
    meta: { title: "PetPrep Shop: Geschenkgutschein und Set zum Ausdrucken", description: "Alles, was PetPrep online verkauft: ein Geschenkgutschein für die 12-Wochen-Challenge und das Familienset »Haustier-Versprechen« zum Ausdrucken. Sichere Bezahlung, Lieferung sofort per E-Mail." },
    eyebrow: "Shop",
    title: "Jetzt kaufen, sofort erhalten.",
    lead: "Alles, was wir online verkaufen. Sie bezahlen auf einer sicheren Zahlungsseite und erhalten Ihren Kauf innerhalb weniger Minuten per E-Mail.",
    more: "Mehr erfahren",
    gift: { line: "Die 12-Wochen-Challenge von PetPrep als Geschenk. Den Gutschein drucken Sie zu Hause aus.", points: ["Für Hund oder Katze, jede Rasse in der App", "Der Code kommt sofort per E-Mail", "12 Monate ab Kauf gültig"] },
    kit: { line: "Ein Familienset zum Ausdrucken: ein Gespräch, eine unterschriebene Vereinbarung und eine vierwöchige Probezeit.", points: ["Elf A4-Seiten als PDF", "Download direkt nach dem Kauf", "Wird von Hand ausgefüllt, nichts wird verschickt"] },
    app: { text: "Die 12-Wochen-Challenge können Sie auch direkt in der PetPrep-App kaufen.", link: "Zu den Preisen" },
    strip: { eyebrow: "Shop", title: "Heute schon kaufen", familyTitle: "Für ein Kind, das sich ein Haustier wünscht", all: "Alles im Shop" },
    plush: { name: "Curio als Plüschtier", badge: "In Vorbereitung", line: "Curio aus der App als Kuscheltier. Wir arbeiten noch daran, deshalb gibt es noch keinen Preis und kein Datum.", button: "Benachrichtigen Sie mich", done: "Danke! Wir melden uns, sobald der Plüsch-Curio erhältlich ist.", imageAlt: "Entwurf des Curio-Plüschtiers" },
    giftHero: {
      lead: "Das Kind versorgt 12 Wochen lang ein Haustier in der App, bevor die Familie über ein echtes entscheidet.",
      points: ["Für Hund oder Katze, jede Rasse in der App", "Der Code kommt sofort per E-Mail, den Gutschein drucken Sie zu Hause aus"],
      kitPoint: "Mit dem Set »Haustier-Versprechen« zum Ausdrucken dazu",
      sample: "So sieht der Gutschein aus. Zwei passen auf ein A4-Blatt.",
      sampleAlt: "Beispiel eines PetPrep-Geschenkgutscheins mit Code und den Zeilen „Für“ und „Von“",
    },
  },
  fr: {
    nav: "Boutique",
    meta: { title: "Boutique PetPrep : bon cadeau et kit à imprimer", description: "Tout ce que PetPrep vend en ligne, au même endroit : un bon cadeau pour le défi de 12 semaines et le kit familial à imprimer. Paiement sécurisé, livraison immédiate par e-mail." },
    eyebrow: "Boutique",
    title: "Achetez maintenant, recevez tout de suite.",
    lead: "Tout ce que nous vendons en ligne. Vous payez sur une page de paiement sécurisée et recevez votre achat par e-mail en quelques minutes.",
    more: "En savoir plus",
    gift: { line: "Le défi PetPrep de 12 semaines à offrir. Vous imprimez le bon chez vous.", points: ["Pour un chien ou un chat, toute race de l’application", "Le code arrive tout de suite par e-mail", "Valable 12 mois à partir de l’achat"] },
    kit: { line: "Un kit familial à imprimer : une discussion, un accord signé et un essai de quatre semaines.", points: ["Onze pages A4 en PDF", "Téléchargement juste après l’achat", "À remplir à la main, rien n’est envoyé"] },
    app: { text: "Vous pouvez aussi acheter le défi de 12 semaines directement dans l’application PetPrep.", link: "Voir les tarifs" },
    strip: { eyebrow: "Boutique", title: "À acheter dès aujourd’hui", familyTitle: "Pour un enfant qui rêve d’un animal", all: "Toute la boutique" },
    plush: { name: "Curio en peluche", badge: "En préparation", line: "Curio, de l’application, en peluche. Nous la fabriquons encore : pas encore de prix ni de date.", button: "Prévenez-moi quand elle sera disponible", done: "Merci ! Nous vous écrirons dès que la peluche Curio sera disponible.", imageAlt: "Maquette de la peluche Curio" },
    giftHero: {
      lead: "L’enfant s’occupe d’un animal dans l’application pendant 12 semaines avant que la famille décide d’en accueillir un vrai.",
      points: ["Pour un chien ou un chat, toute race de l’application", "Le code arrive tout de suite par e-mail, vous imprimez le bon chez vous"],
      kitPoint: "Le kit familial à imprimer est inclus",
      sample: "Voici à quoi ressemble le bon. Deux tiennent sur une feuille A4.",
      sampleAlt: "Exemple de bon cadeau PetPrep avec un code et les lignes « Pour » et « De la part de »",
    },
  },
  es: {
    nav: "Tienda",
    meta: { title: "Tienda PetPrep: vale regalo y kit para imprimir", description: "Todo lo que PetPrep vende en línea: un vale regalo para el reto de 12 semanas y el kit familiar para imprimir «La promesa de la mascota». Pago seguro y entrega inmediata por correo electrónico." },
    eyebrow: "Tienda",
    title: "Compra ahora, recíbelo al momento.",
    lead: "Todo lo que vendemos en línea. Pagas en una página de pago segura y recibes tu compra por correo electrónico en pocos minutos.",
    more: "Más información",
    gift: { line: "El reto PetPrep de 12 semanas como regalo. El vale se imprime en casa.", points: ["Para un perro o un gato, cualquier raza de la app", "El código llega al momento por correo", "Válido 12 meses desde la compra"] },
    kit: { line: "Un kit familiar para imprimir: una conversación, un acuerdo firmado y una prueba de cuatro semanas.", points: ["Once páginas A4 en PDF", "Descarga justo después de comprar", "Se rellena a mano, no se envía nada"] },
    app: { text: "El reto de 12 semanas también se puede comprar directamente en la app PetPrep.", link: "Ver precios" },
    strip: { eyebrow: "Tienda", title: "Cómpralo hoy", familyTitle: "Para un niño que quiere una mascota", all: "Todo en la tienda" },
    plush: { name: "Curio de peluche", badge: "En preparación", line: "Curio, el de la app, como peluche. Todavía lo estamos haciendo, así que aún no hay precio ni fecha.", button: "Avísame cuando esté disponible", done: "¡Gracias! Te escribiremos cuando el peluche de Curio esté disponible.", imageAlt: "Diseño del peluche de Curio" },
    giftHero: {
      lead: "El niño cuida de una mascota en la app durante 12 semanas antes de que la familia decida tener una de verdad.",
      points: ["Para un perro o un gato, cualquier raza de la app", "El código llega al momento por correo y el vale se imprime en casa"],
      kitPoint: "Incluye el kit para imprimir «La promesa de la mascota»",
      sample: "Así es el vale. Caben dos en una hoja A4.",
      sampleAlt: "Ejemplo de vale regalo PetPrep con un código y las líneas «Para» y «De»",
    },
  },
  it: {
    nav: "Negozio",
    meta: { title: "Negozio PetPrep: buono regalo e kit da stampare", description: "Tutto ciò che PetPrep vende online, in un unico posto: un buono regalo per la sfida di 12 settimane e il kit di famiglia da stampare. Pagamento sicuro, consegna immediata via email." },
    eyebrow: "Negozio",
    title: "Compra ora, ricevi subito.",
    lead: "Tutto ciò che vendiamo online. Paghi su una pagina di pagamento sicura e ricevi l’acquisto via email in pochi minuti.",
    more: "Scopri di più",
    gift: { line: "La sfida PetPrep di 12 settimane come regalo. Il buono si stampa a casa.", points: ["Per un cane o un gatto, qualsiasi razza dell’app", "Il codice arriva subito via email", "Valido 12 mesi dall’acquisto"] },
    kit: { line: "Un kit di famiglia da stampare: una conversazione, un accordo firmato e una prova di quattro settimane.", points: ["Undici pagine A4 in PDF", "Download subito dopo l’acquisto", "Si compila a mano, non viene inviato nulla"] },
    app: { text: "La sfida di 12 settimane si può acquistare anche direttamente nell’app PetPrep.", link: "Vedi i prezzi" },
    strip: { eyebrow: "Negozio", title: "Acquista già oggi", familyTitle: "Per un bambino che desidera un animale", all: "Tutto nel negozio" },
    plush: { name: "Curio di peluche", badge: "In preparazione", line: "Curio dell’app come peluche. Lo stiamo ancora realizzando, quindi non ci sono ancora prezzo né data.", button: "Avvisami quando sarà disponibile", done: "Grazie! Ti scriveremo quando il peluche di Curio sarà disponibile.", imageAlt: "Bozza del peluche di Curio" },
    giftHero: {
      lead: "Il bambino si prende cura di un animale nell’app per 12 settimane, prima che la famiglia decida di accoglierne uno vero.",
      points: ["Per un cane o un gatto, qualsiasi razza dell’app", "Il codice arriva subito via email, il buono si stampa a casa"],
      kitPoint: "Include il kit di famiglia da stampare",
      sample: "Ecco com’è il buono. Due stanno su un foglio A4.",
      sampleAlt: "Esempio di buono regalo PetPrep con un codice e le righe «Per» e «Da»",
    },
  },
  pt: {
    nav: "Loja",
    meta: { title: "Loja PetPrep: vale-oferta e kit para imprimir", description: "Tudo o que o PetPrep vende online, num só lugar: um vale-oferta para o desafio de 12 semanas e o kit familiar para imprimir «A promessa do animal». Pagamento seguro, entrega imediata por e-mail." },
    eyebrow: "Loja",
    title: "Compra agora, recebe já.",
    lead: "Tudo o que vendemos online. Paga numa página de pagamento segura e recebe a compra por e-mail em poucos minutos.",
    more: "Saber mais",
    gift: { line: "O desafio PetPrep de 12 semanas como presente. O vale imprime-se em casa.", points: ["Para um cão ou um gato, qualquer raça da app", "O código chega logo por e-mail", "Válido 12 meses a partir da compra"] },
    kit: { line: "Um kit familiar para imprimir: uma conversa, um acordo assinado e um teste de quatro semanas.", points: ["Onze páginas A4 em PDF", "Descarrega logo depois de comprar", "Preenche-se à mão, nada é enviado"] },
    app: { text: "O desafio de 12 semanas também pode ser comprado diretamente na app PetPrep.", link: "Ver preços" },
    strip: { eyebrow: "Loja", title: "Compra hoje mesmo", familyTitle: "Para uma criança que quer um animal de estimação", all: "Tudo na loja" },
    plush: { name: "Curio de peluche", badge: "Em preparação", line: "O Curio da app como peluche. Ainda o estamos a fazer, por isso ainda não há preço nem data.", button: "Avisa-me quando estiver disponível", done: "Obrigado! Avisamos quando o peluche do Curio estiver disponível.", imageAlt: "Conceito do peluche do Curio" },
    giftHero: {
      lead: "A criança cuida de um animal na app durante 12 semanas, antes de a família decidir ter um verdadeiro.",
      points: ["Para um cão ou um gato, qualquer raça da app", "O código chega logo por e-mail e o vale imprime-se em casa"],
      kitPoint: "Inclui o kit para imprimir «A promessa do animal»",
      sample: "É assim o vale. Cabem dois numa folha A4.",
      sampleAlt: "Exemplo de vale-oferta PetPrep com um código e as linhas «Para» e «De»",
    },
  },
  nl: {
    nav: "Winkel",
    meta: { title: "PetPrep-winkel: cadeaubon en printbare set", description: "Alles wat PetPrep online verkoopt op één plek: een cadeaubon voor de challenge van 12 weken en de printbare gezinsset. Veilig betalen, direct per e-mail geleverd." },
    eyebrow: "Winkel",
    title: "Nu kopen, meteen in huis.",
    lead: "Alles wat we online verkopen. Je betaalt op een veilige betaalpagina en krijgt je aankoop binnen enkele minuten per e-mail.",
    more: "Meer informatie",
    gift: { line: "De PetPrep-challenge van 12 weken als cadeau. De bon print je thuis.", points: ["Voor een hond of kat, elk ras in de app", "De code komt direct per e-mail", "12 maanden geldig na aankoop"] },
    kit: { line: "Een printbare gezinsset: een gesprek, een ondertekende afspraak en een proefperiode van vier weken.", points: ["Elf A4-pagina's als pdf", "Download direct na aankoop", "Met de hand ingevuld, er wordt niets verstuurd"] },
    app: { text: "De challenge van 12 weken kun je ook rechtstreeks in de PetPrep-app kopen.", link: "Bekijk de prijzen" },
    strip: { eyebrow: "Winkel", title: "Vandaag nog kopen", familyTitle: "Voor een kind dat graag een huisdier wil", all: "Alles in de winkel" },
    plush: { name: "Knuffel Curio", badge: "In voorbereiding", line: "Curio uit de app als knuffel. We maken het nog, dus er is nog geen prijs of datum.", button: "Laat het me weten als het er is", done: "Bedankt! We laten het je weten zodra de Curio-knuffel er is.", imageAlt: "Ontwerp van de Curio-knuffel" },
    giftHero: {
      lead: "Het kind zorgt 12 weken voor een huisdier in de app, voordat het gezin over een echt huisdier beslist.",
      points: ["Voor een hond of kat, elk ras in de app", "De code komt direct per e-mail, de bon print je thuis"],
      kitPoint: "Inclusief de printbare gezinsset",
      sample: "Zo ziet de bon eruit. Er passen er twee op een A4-vel.",
      sampleAlt: "Voorbeeld van een PetPrep-cadeaubon met een code en de regels “Voor” en “Van”",
    },
  },
  pl: {
    nav: "Sklep",
    meta: { title: "Sklep PetPrep: bon podarunkowy i zestaw do druku", description: "Wszystko, co PetPrep sprzedaje online, w jednym miejscu: bon podarunkowy na 12-tygodniowe wyzwanie i rodzinny zestaw do druku. Bezpieczna płatność, dostawa od razu e-mailem." },
    eyebrow: "Sklep",
    title: "Kup teraz, otrzymaj od razu.",
    lead: "Wszystko, co sprzedajemy online. Płacisz na bezpiecznej stronie płatności, a zakup dostajesz e-mailem w ciągu kilku minut.",
    more: "Więcej informacji",
    gift: { line: "12-tygodniowe wyzwanie PetPrep w prezencie. Bon drukujesz w domu.", points: ["Dla psa lub kota, każdej rasy w aplikacji", "Kod przychodzi od razu e-mailem", "Ważny 12 miesięcy od zakupu"] },
    kit: { line: "Rodzinny zestaw do druku: rozmowa, podpisane porozumienie i czterotygodniowa próba.", points: ["Jedenaście stron A4 w PDF", "Pobranie zaraz po zakupie", "Wypełniany ręcznie, nic nie jest wysyłane"] },
    app: { text: "12-tygodniowe wyzwanie można też kupić bezpośrednio w aplikacji PetPrep.", link: "Zobacz cennik" },
    strip: { eyebrow: "Sklep", title: "Kup już dziś", familyTitle: "Dla dziecka, które marzy o zwierzaku", all: "Wszystko w sklepie" },
    plush: { name: "Pluszowy Curio", badge: "W przygotowaniu", line: "Curio z aplikacji jako przytulanka. Wciąż nad nim pracujemy, więc nie ma jeszcze ceny ani daty.", button: "Powiadom mnie, gdy będzie dostępny", done: "Dziękujemy! Damy znać, gdy pluszowy Curio będzie dostępny.", imageAlt: "Projekt pluszowego Curio" },
    giftHero: {
      lead: "Dziecko przez 12 tygodni opiekuje się zwierzakiem w aplikacji, zanim rodzina zdecyduje się na prawdziwego.",
      points: ["Dla psa lub kota, każdej rasy w aplikacji", "Kod przychodzi od razu e-mailem, bon drukujesz w domu"],
      kitPoint: "Dołączony jest rodzinny zestaw do druku",
      sample: "Tak wygląda bon. Na kartce A4 mieszczą się dwa.",
      sampleAlt: "Przykładowy bon podarunkowy PetPrep z kodem i polami »Dla« i »Od«",
    },
  },
  cs: {
    nav: "Obchod",
    meta: { title: "Obchod PetPrep: dárkový poukaz a sada k tisku", description: "Vše, co PetPrep prodává online, na jednom místě: dárkový poukaz na 12týdenní výzvu a rodinná sada k tisku. Bezpečná platba, doručení ihned e-mailem." },
    eyebrow: "Obchod",
    title: "Kupte teď, máte to hned.",
    lead: "Vše, co prodáváme online. Zaplatíte na zabezpečené platební stránce a nákup dostanete e-mailem během několika minut.",
    more: "Více informací",
    gift: { line: "12týdenní výzva PetPrep jako dárek. Poukaz si vytisknete doma.", points: ["Pro psa nebo kočku, jakékoli plemeno v aplikaci", "Kód přijde hned e-mailem", "Platí 12 měsíců od nákupu"] },
    kit: { line: "Rodinná sada k tisku: rozhovor, podepsaná dohoda a čtyřtýdenní zkouška.", points: ["Jedenáct stran A4 v PDF", "Stažení hned po nákupu", "Vyplňuje se ručně, nic se neodesílá"] },
    app: { text: "12týdenní výzvu si můžete koupit i přímo v aplikaci PetPrep.", link: "Zobrazit ceník" },
    strip: { eyebrow: "Obchod", title: "Kupte ještě dnes", familyTitle: "Pro dítě, které si přeje mazlíčka", all: "Vše v obchodě" },
    plush: { name: "Plyšový Curio", badge: "Připravujeme", line: "Curio z aplikace jako plyšák. Ještě ho vyrábíme, proto zatím není cena ani datum.", button: "Dejte mi vědět, až bude k dispozici", done: "Děkujeme! Ozveme se, až bude plyšový Curio k dispozici.", imageAlt: "Návrh plyšového Curia" },
    giftHero: {
      lead: "Dítě se 12 týdnů stará o mazlíčka v aplikaci, než se rodina rozhodne pro skutečného.",
      points: ["Pro psa nebo kočku, jakékoli plemeno v aplikaci", "Kód přijde hned e-mailem, poukaz si vytisknete doma"],
      kitPoint: "Součástí je rodinná sada k tisku",
      sample: "Takhle poukaz vypadá. Na list A4 se vejdou dva.",
      sampleAlt: "Ukázka dárkového poukazu PetPrep s kódem a řádky »Pro« a »Od«",
    },
  },
  hr: {
    nav: "Trgovina",
    meta: { title: "Trgovina PetPrep: poklon bon i komplet za ispis", description: "Sve što PetPrep prodaje na internetu na jednom mjestu: poklon bon za 12-tjedni izazov i obiteljski komplet za ispis. Sigurno plaćanje, isporuka odmah e-poštom." },
    eyebrow: "Trgovina",
    title: "Kupi sada, dobij odmah.",
    lead: "Sve što prodajemo na internetu. Plaćaš na sigurnoj stranici za plaćanje, a kupljeno dobivaš e-poštom za nekoliko minuta.",
    more: "Više o proizvodu",
    gift: { line: "12-tjedni PetPrep izazov kao poklon. Bon ispisuješ kod kuće.", points: ["Za psa ili mačku, bilo koju pasminu u aplikaciji", "Kod stiže odmah e-poštom", "Vrijedi 12 mjeseci od kupnje"] },
    kit: { line: "Obiteljski komplet za ispis: razgovor, potpisani dogovor i četverotjedna proba.", points: ["Jedanaest stranica A4 u PDF-u", "Preuzimanje odmah nakon kupnje", "Ispunjava se rukom, ništa se ne šalje"] },
    app: { text: "12-tjedni izazov možeš kupiti i izravno u aplikaciji PetPrep.", link: "Pogledaj cjenik" },
    strip: { eyebrow: "Trgovina", title: "Kupi već danas", familyTitle: "Za dijete koje želi ljubimca", all: "Sve u trgovini" },
    plush: { name: "Plišani Curio", badge: "U pripremi", line: "Curio iz aplikacije kao plišana igračka. Još ga izrađujemo, pa još nema cijene ni datuma.", button: "Obavijesti me kad bude dostupan", done: "Hvala! Javit ćemo ti se kad plišani Curio bude dostupan.", imageAlt: "Nacrt plišanog Curija" },
    giftHero: {
      lead: "Dijete 12 tjedana brine o ljubimcu u aplikaciji prije nego što obitelj odluči o pravom.",
      points: ["Za psa ili mačku, bilo koju pasminu u aplikaciji", "Kod stiže odmah e-poštom, bon ispisuješ kod kuće"],
      kitPoint: "Uz bon dolazi obiteljski komplet za ispis",
      sample: "Ovako izgleda bon. Na list A4 stanu dva.",
      sampleAlt: "Primjer PetPrep poklon bona s kodom i poljima »Za« i »Od«",
    },
  },
  sv: {
    nav: "Butik",
    meta: { title: "PetPreps butik: presentkort och utskrivbart kit", description: "Allt PetPrep säljer på nätet på ett ställe: ett presentkort för 12-veckorsutmaningen och det utskrivbara paketet Husdjurslöftet. Säker betalning, levereras direkt via e-post." },
    eyebrow: "Butik",
    title: "Köp nu, få det direkt.",
    lead: "Allt vi säljer på nätet. Du betalar på en säker betalsida och får ditt köp via e-post inom några minuter.",
    more: "Läs mer",
    gift: { line: "PetPreps 12-veckorsutmaning som present. Presentkortet skriver du ut hemma.", points: ["För hund eller katt, vilken ras som helst i appen", "Koden kommer direkt via e-post", "Giltigt i 12 månader från köpet"] },
    kit: { line: "Ett familjepaket att skriva ut: ett samtal, en underskriven överenskommelse och en provperiod på fyra veckor.", points: ["Elva A4-sidor som pdf", "Nedladdning direkt efter köpet", "Fylls i för hand, inget skickas någonstans"] },
    app: { text: "12-veckorsutmaningen kan du också köpa direkt i PetPrep-appen.", link: "Se priser" },
    strip: { eyebrow: "Butik", title: "Köp redan i dag", familyTitle: "För ett barn som önskar sig ett husdjur", all: "Allt i butiken" },
    plush: { name: "Curio som gosedjur", badge: "På gång", line: "Curio från appen som gosedjur. Vi håller fortfarande på att ta fram den, så det finns inget pris eller datum än.", button: "Meddela mig när den finns", done: "Tack! Vi hör av oss när Curio som gosedjur finns.", imageAlt: "Skiss av Curio som gosedjur" },
    giftHero: {
      lead: "Barnet tar hand om ett husdjur i appen i 12 veckor innan familjen bestämmer sig för ett riktigt.",
      points: ["För hund eller katt, vilken ras som helst i appen", "Koden kommer direkt via e-post, kortet skriver du ut hemma"],
      kitPoint: "Det utskrivbara paketet Husdjurslöftet ingår",
      sample: "Så här ser presentkortet ut. Två får plats på ett A4-ark.",
      sampleAlt: "Exempel på ett presentkort från PetPrep med kod och raderna ”Till” och ”Från”",
    },
  },
  da: {
    nav: "Butik",
    meta: { title: "PetPreps butik: gavekort og sæt til print", description: "Alt, hvad PetPrep sælger online, samlet ét sted: et gavekort til 12-ugers-udfordringen og familiesættet »Kæledyrsløftet« til print. Sikker betaling, leveres straks på e-mail." },
    eyebrow: "Butik",
    title: "Køb nu, få det med det samme.",
    lead: "Alt, hvad vi sælger online. Du betaler på en sikker betalingsside og får dit køb på e-mail inden for få minutter.",
    more: "Læs mere",
    gift: { line: "PetPreps 12-ugers-udfordring som gave. Gavekortet printer du derhjemme.", points: ["Til hund eller kat, alle racer i appen", "Koden kommer straks på e-mail", "Gælder i 12 måneder fra købet"] },
    kit: { line: "Et familiesæt til print: en samtale, en underskrevet aftale og en prøveperiode på fire uger.", points: ["Elleve A4-sider som pdf", "Download lige efter købet", "Udfyldes i hånden, intet sendes nogen steder hen"] },
    app: { text: "12-ugers-udfordringen kan du også købe direkte i PetPrep-appen.", link: "Se priser" },
    strip: { eyebrow: "Butik", title: "Køb allerede i dag", familyTitle: "Til et barn, der ønsker sig et kæledyr", all: "Alt i butikken" },
    plush: { name: "Curio som tøjdyr", badge: "På vej", line: "Curio fra appen som tøjdyr. Vi er stadig ved at lave den, så der er endnu ingen pris eller dato.", button: "Giv mig besked, når den kommer", done: "Tak! Vi giver besked, når Curio som tøjdyr er klar.", imageAlt: "Udkast til Curio som tøjdyr" },
    giftHero: {
      lead: "Barnet passer et kæledyr i appen i 12 uger, før familien beslutter sig for et rigtigt.",
      points: ["Til hund eller kat, alle racer i appen", "Koden kommer straks på e-mail, gavekortet printer du derhjemme"],
      kitPoint: "Det printbare sæt Kæledyrsløftet følger med",
      sample: "Sådan ser gavekortet ud. Der er plads til to på et A4-ark.",
      sampleAlt: "Eksempel på et gavekort fra PetPrep med kode og linjerne «Til» og «Fra»",
    },
  },
  fi: {
    nav: "Kauppa",
    meta: { title: "PetPrep-kauppa: lahjakortti ja tulostettava paketti", description: "Kaikki, mitä PetPrep myy verkossa, yhdessä paikassa: lahjakortti 12 viikon haasteeseen ja tulostettava perhepaketti. Turvallinen maksu, toimitus heti sähköpostilla." },
    eyebrow: "Kauppa",
    title: "Osta nyt, saat heti.",
    lead: "Kaikki, mitä myymme verkossa. Maksat turvallisella maksusivulla ja saat ostoksesi sähköpostiin muutamassa minuutissa.",
    more: "Lue lisää",
    gift: { line: "PetPrepin 12 viikon haaste lahjaksi. Lahjakortin tulostat kotona.", points: ["Koiralle tai kissalle, mikä tahansa sovelluksen rotu", "Koodi tulee heti sähköpostiin", "Voimassa 12 kuukautta ostosta"] },
    kit: { line: "Tulostettava perhepaketti: keskustelu, allekirjoitettu sopimus ja neljän viikon kokeilu.", points: ["Yksitoista A4-sivua PDF-muodossa", "Lataus heti oston jälkeen", "Täytetään käsin, mitään ei lähetetä"] },
    app: { text: "12 viikon haasteen voi ostaa myös suoraan PetPrep-sovelluksesta.", link: "Katso hinnat" },
    strip: { eyebrow: "Kauppa", title: "Osta jo tänään", familyTitle: "Lapselle, joka toivoo lemmikkiä", all: "Kaikki kaupassa" },
    plush: { name: "Curio-pehmolelu", badge: "Tekeillä", line: "Sovelluksen Curio pehmoleluna. Teemme sitä vielä, joten hintaa tai päivää ei ole vielä.", button: "Ilmoita minulle, kun se on saatavilla", done: "Kiitos! Kerromme, kun Curio-pehmolelu on saatavilla.", imageAlt: "Luonnos Curio-pehmolelusta" },
    giftHero: {
      lead: "Lapsi hoitaa lemmikkiä sovelluksessa 12 viikkoa ennen kuin perhe päättää oikeasta.",
      points: ["Koiralle tai kissalle, mikä tahansa sovelluksen rotu", "Koodi tulee heti sähköpostiin, lahjakortin tulostat kotona"],
      kitPoint: "Mukana tulostettava perhepaketti",
      sample: "Tältä lahjakortti näyttää. A4-arkille mahtuu kaksi.",
      sampleAlt: "Esimerkki PetPrep-lahjakortista, jossa on koodi sekä rivit ”Kenelle” ja ”Keneltä”",
    },
  },
  nb: {
    nav: "Butikk",
    meta: { title: "PetPreps butikk: gavekort og sett til utskrift", description: "Alt PetPrep selger på nett, samlet på ett sted: et gavekort til 12-ukersutfordringen og familiesettet til utskrift. Sikker betaling, levert med en gang på e-post." },
    eyebrow: "Butikk",
    title: "Kjøp nå, få det med en gang.",
    lead: "Alt vi selger på nett. Du betaler på en sikker betalingsside og får kjøpet på e-post i løpet av noen minutter.",
    more: "Les mer",
    gift: { line: "PetPreps 12-ukersutfordring som gave. Gavekortet skriver du ut hjemme.", points: ["For hund eller katt, hvilken som helst rase i appen", "Koden kommer med en gang på e-post", "Gyldig i 12 måneder fra kjøpet"] },
    kit: { line: "Et familiesett til utskrift: en samtale, en signert avtale og en prøveperiode på fire uker.", points: ["Elleve A4-sider som pdf", "Nedlasting rett etter kjøpet", "Fylles ut for hånd, ingenting sendes noe sted"] },
    app: { text: "12-ukersutfordringen kan du også kjøpe direkte i PetPrep-appen.", link: "Se priser" },
    strip: { eyebrow: "Butikk", title: "Kjøp allerede i dag", familyTitle: "Til et barn som ønsker seg et kjæledyr", all: "Alt i butikken" },
    plush: { name: "Curio som kosedyr", badge: "På vei", line: "Curio fra appen som kosedyr. Vi lager den fortsatt, så det finnes ingen pris eller dato ennå.", button: "Gi meg beskjed når den kommer", done: "Takk! Vi gir beskjed når Curio som kosedyr er klar.", imageAlt: "Skisse av Curio som kosedyr" },
    giftHero: {
      lead: "Barnet tar vare på et kjæledyr i appen i 12 uker før familien bestemmer seg for et ekte.",
      points: ["For hund eller katt, hvilken som helst rase i appen", "Koden kommer med en gang på e-post, gavekortet skriver du ut hjemme"],
      kitPoint: "Familiesettet til utskrift følger med",
      sample: "Slik ser gavekortet ut. Det er plass til to på et A4-ark.",
      sampleAlt: "Eksempel på et gavekort fra PetPrep med kode og linjene «Til» og «Fra»",
    },
  },
};
