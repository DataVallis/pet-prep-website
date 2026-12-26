import type { Dictionary } from "./types";
import { partnerPages } from "./partners";

const fr: Dictionary = {
  meta: {
    siteTitle: "PetPrep – Prêt pour un animal. À ses côtés toute sa vie.",
    siteDescription:
      "PetPrep est un simulateur d’animal de compagnie sur 12 semaines : il montre aux parents si leur enfant est vraiment prêt à accueillir un animal, puis devient un assistant IA pour toute la vie de l’animal.",
    slogan: "Prêt pour un animal. À ses côtés toute sa vie.",
    keywords: [
      "mon enfant est-il prêt pour un chien",
      "application responsabilité enfant animal de compagnie",
      "simulateur d’animal virtuel",
      "simulateur d’animal virtuel IA",
      "avant d’adopter un chien",
      "enfants et animaux de compagnie",
      "test avant d’adopter un animal de compagnie",
      "tableau de bord parent",
      "essayer une race de chien avant de l’adopter",
      "cette race est-elle faite pour moi",
    ],
  },
  nav: { home: "Accueil", menu: "Menu", close: "Fermer le menu", skip: "Aller au contenu" },
  lang: { label: "Langue", switchTo: "Changer de langue" },
  cta: {
    primary: "Essayer gratuitement 7 jours",
    secondary: "Découvrir le fonctionnement",
    earlyAccess: "Obtenir l’accès anticipé",
    earlyAccessSubject: "PetPrep – accès anticipé",
    ios: "Télécharger pour iPhone",
    android: "Télécharger pour Android",
    comingSoon: "Bientôt sur iPhone et Android",
    readMore: "En savoir plus",
    contactUs: "Nous contacter",
  },
  common: {
    planned: "Prévu",
    plannedNote:
      "Cette page présente ce que nous préparons pour la suite. Ce n’est pas encore disponible dans l’application, et certains détails peuvent changer.",
    lastUpdated: "Dernière mise à jour",
    breadcrumbHome: "Accueil",
    screensNote: "Les écrans de l’application montrés sur ce site sont des aperçus : la version finale pourra légèrement différer.",
    perPet: "par animal",
    free: "Gratuit",
    trialPeriod: "pendant 7 jours",
    notFoundTitle: "Cette page a filé sans sa laisse.",
    notFoundText: "La page que vous cherchez n’existe pas ou a été déplacée.",
    notFoundCta: "Retour à l’accueil",
  },
  footer: {
    tagline: "Prêt pour un animal. À ses côtés toute sa vie.",
    // Five even columns (David 2026-12-07: »v noga je spet grda, ker ma samo en stolpec polno vsebine«).
    groups: [
      { title: "Produit", links: ["howItWorks", "parents", "animals", "care", "afterAdoption", "faq"] },
      { title: "Pour les enfants", titlePage: "kids", links: ["coloring", "curio", "walkyourpet"] },
      { title: "Boutique", shop: true, links: ["pricing"] },
      { title: "Entreprise", links: ["about", "partners", "investors", "contact"] },
      { title: "Confiance", links: ["privacy", "terms", "childSafety", "accessibility", "deleteAccount"] },
    ],
    rights: "Tous droits réservés.",
    dataEu: "Données hébergées dans l’UE.",
    company: "Exploitant :",
    cookieSettings: "Paramètres des cookies",
    a11yBadge: { title: "Jeu accessible", text: "Gestes simplifiés · Lecteurs d’écran · Moins d’animations" },
  },
  screens: {
    pin: "L’enfant se connecte avec un code à 6 chiffres donné par le parent – sans e-mail ni mot de passe.",
    contract: "Le contrat de responsabilité, signé du bout du doigt. La signature donne vie à l’animal.",
    hud: "L’écran d’accueil de l’enfant : l’état de l’animal en direct, quatre besoins et les boutons de soins.",
    picker: "Les parents choisissent l’animal : race, origine (adopté ou acheté chez un éleveur) et âge à l’arrivée.",
    parent: "Le tableau de bord parent : un feu tricolore, le Care Score et les routines du jour pour chaque enfant.",
    report: "Le bilan d’un enfant sur 7, 30 ou 84 jours : routines, promenades et tâches oubliées, jour après jour.",
    assistant: "Quand l’animal arrive à la maison : l’assistant IA transforme les données du collier en une suggestion claire.",
    certificate: "Après 12 semaines : le certificat de responsabilité avec le Care Score de l’enfant.",
  },
  pricingPlans: {
    free: {
      name: "Première semaine gratuite",
      text: "Le premier animal de votre famille commence avec le Challenge complet, gratuit pendant 7 jours. Aucune carte requise.",
      features: [
        "N’importe quelle race et couleur de chien ou de chat, aussi un croisé",
        "Des soins quotidiens aux vraies conséquences",
        "De vraies promenades, comptées en vrais pas par le téléphone",
        "Tableau de bord parent, feu tricolore et Care Score",
        "Toutes les images et vidéos IA de votre animal",
        "Un bilan de la semaine et un aperçu du certificat",
        "Aucun prélèvement automatique : sans achat, l’animal s’endort simplement",
      ],
      cta: "Commencer la semaine gratuite",
    },
    challenge: {
      name: "Le PetPrep Challenge de 12 semaines",
      badge: "12 semaines + certificat",
      unit: "par animal · 12 semaines",
      text: "Pour les familles qui veulent l’expérience complète et un certificat à la fin.",
      features: [
        "Tout ce qu’offre la semaine gratuite, pendant 12 semaines",
        "Toutes les races, comme le [Border Collie](breed:border_collie), ou le chien croisé et le chat domestique",
        "Les humeurs de votre animal en vidéos générées par IA",
        "Certificat de responsabilité",
        "Un seul prix quand des frères et sœurs partagent un animal",
        "Accès pour les deux parents",
      ],
      cta: "Choisir le Challenge",
    },
    note:
      "Les achats se font dans l’app via l’App Store ou Google Play. Une semaine gratuite par famille ; un deuxième animal dans la même famille est un Challenge distinct. Les familles qui ont déjà un chien croisé ou un chat domestique gratuit le gardent gratuitement. Prix TTC le cas échéant.",
  },
  earlyAccess: {
    title: "Obtenir l’accès anticipé",
    text: "Faites partie des premières familles à essayer PetPrep. Nous vous écrirons quand ce sera prêt, rien de plus.",
    label: "Votre adresse e-mail",
    placeholder: "vous@exemple.fr",
    button: "Obtenir l’accès anticipé",
    sending: "Envoi en cours…",
    successTitle: "Vous êtes sur la liste.",
    successText: "Merci ! Vous serez parmi les premiers prévenus par e-mail quand PetPrep sera prêt.",
    invalid: "Veuillez saisir une adresse e-mail valide.",
    error: "Une erreur s’est produite. Veuillez réessayer dans un instant.",
    consent: "En vous inscrivant, vous acceptez de recevoir des e-mails au sujet de PetPrep. Vous pouvez vous désinscrire à tout moment.",
    privacyLink: "Politique de confidentialité",
    forBreed: "Accès anticipé pour la race : {mid}",
  },
  appPrompt: {
    default: { title: "Votre enfant réclame un animal ?", text: "Laissez-le d’abord s’occuper d’un chien ou d’un chat IA réaliste dans l’app PetPrep : nourrir, promener et nettoyer, chaque jour. Les 7 premiers jours sont gratuits." },
    breed: { title: "Vous pensez à cette race ?", text: "Vivez 12 semaines avec elle dans l’application PetPrep avant de vous décider : son vrai besoin d’exercice, ses soins et sa routine quotidienne." },
    care: { title: "Vous avez des enfants ? Qu’ils s’entraînent à s’occuper d’un animal.", text: "Dans l’app PetPrep, votre enfant s’occupe chaque jour d’un chien ou d’un chat IA réaliste : la bonne nourriture, l’eau, les promenades et le nettoyage. Il apprend ce qu’un animal peut manger avant de lui glisser quelque chose sous la table. Les 7 premiers jours sont gratuits." },
    button: "Prévenez-moi à la sortie",
    barText: "Votre enfant réclame un animal ?",
    barButton: "Cliquez ici",
    barLabel: "Application PetPrep",
    close: "Fermer",
    screenAlt: "Écran de l’application PetPrep : un chiot à la maison avec les boutons pour nourrir, donner à boire, promener et nettoyer",
  },
  contactCards: [
    { title: "Familles", text: "Questions sur l’application, votre compte ou le Challenge.", email: "hello" },
    { title: "Confidentialité", text: "Accès, export ou suppression de données, et toute question de confidentialité.", email: "privacy" },
    { title: "Partenaires", text: "Animaleries, refuges, vétérinaires, éducateurs, assureurs et écoles.", email: "partners" },
    { title: "Investisseurs", text: "Note aux investisseurs, présentation et data room sur demande.", email: "investors" },
  ],
  home: {
    meta: {
      title: "PetPrep – Votre enfant est-il prêt pour un animal ? Réponse en 12 semaines.",
      description:
        "Avant qu’un vrai animal n’arrive à la maison, votre enfant s’occupe pendant 12 semaines d’un animal virtuel généré par IA, plus vrai que nature : repas, nettoyage, vraies promenades. Chaque jour, vous voyez s’il est vraiment prêt.",
    },
    hero: {
      eyebrow: "Le PetPrep Challenge de 12 semaines",
      title: "Prêt pour un animal. À ses côtés toute sa vie.",
      lead:
        "Avant qu’un vrai animal n’arrive à la maison, votre enfant s’occupe pendant 12 semaines d’un animal virtuel généré par IA, plus vrai que nature – il le nourrit, nettoie derrière lui et l’emmène faire de vraies promenades. Chaque jour, vous voyez s’il est vraiment prêt.",
      trust: ["7 premiers jours gratuits, sans carte", "Sans publicité ni échanges avec des inconnus", "Aucun e-mail requis pour les enfants"],
    },
    phone: {
      petName: "Luna",
      petAge: "Chiot · 3 mois",
      live: "EN DIRECT",
      video: "Vidéo photoréaliste de l’animal généré par IA",
      actions: ["Nourrir", "Eau", "Promener", "Nettoyer"],
    },
    parentCard: { child: "Léa", status: "Tout va bien", scoreLabel: "Care Score", progress: "Semaine 3 sur 12 · 31 routines sur 36 à l’heure" },
    notification: { app: "PetPrep", text: "Ton animal regarde sa gamelle. Il a jusqu’à 9 h pour son petit-déjeuner." },
    promoVideo: {
      eyebrow: "PetPrep en une minute",
      title: "Découvrez comment ça marche.",
      text: "Du choix de l’animal et de la signature du contrat jusqu’au certificat, en passant par l’école, les promenades et le toilettage : tout ce que fait votre enfant en 12 semaines, et tout ce que vous voyez sur le tableau de bord. Curio, notre mascotte, se contente de dire bonjour : l’animal de l’application est un chien virtuel généré par IA, plus vrai que nature.",
      alt: "Vidéo de présentation de PetPrep : écrans de l’application, un enfant qui s’occupe d’un chien, un parent qui suit le Care Score.",
      note: "La vidéo est en anglais. PetPrep est disponible sur iPhone dans l’App Store et sur Android dans Google Play.",
    },
    promise: {
      quote: "Toutes les familles ont déjà entendu « Promis, je m’en occuperai. » PetPrep transforme cette promesse en",
      highlight: "preuve",
      text:
        "Échouer à la simulation, c’est une réussite pour votre famille : vous le découvrez avant qu’un vrai animal n’en souffre – et avant de vous engager pour des années de soins et de dépenses.",
    },
    how: {
      eyebrow: "Comment ça marche",
      title: "Trois étapes entre « s’il te plaît » et « prêt ».",
      steps: [
        {
          title: "Vous choisissez l’animal",
          text: "Créez un compte famille, ajoutez votre enfant avec un simple surnom et choisissez l’animal – race, adopté ou acheté chez un éleveur, chiot ou senior.",
        },
        {
          title: "Votre enfant signe la promesse",
          text: "Un code à 6 chiffres permet à votre enfant de se connecter – sans e-mail ni mot de passe. Il signe le contrat de responsabilité du bout du doigt, et son animal, unique au monde, voit le jour.",
        },
        {
          title: "12 semaines de vrais soins",
          text: "Une vraie semaine correspond à un mois de la vie de l’animal. À la fin : un certificat de responsabilité avec le Care Score – une preuve objective, ou un « non » honnête.",
        },
      ],
      link: "Le fonctionnement en détail",
    },
    realism: {
      title: "Aussi proche d’un vrai animal qu’une application peut l’être.",
      text: "Les heures de repas, les promenades et la croissance s’appuient sur des sources telles que les associations vétérinaires et les clubs de race – pas sur des règles inventées pour un jeu.",
      items: [
        { title: "Vraies promenades, vrais pas", text: "La promenade quotidienne compte les pas du téléphone de votre enfant. Aucune promenade aujourd’hui ? L’animal le ressent dès demain." },
        { title: "Il grandit", text: "Un chiot mange quatre fois par jour, puis trois, puis deux – et reçoit une nouvelle photo en grandissant." },
        { title: "Il se comporte comme un vrai", text: "Les chiots doivent sortir. Les chiens qui s’ennuient mâchouillent les chaussons. Le nettoyage passe avant le dîner." },
        { title: "L’école et le sommeil sont respectés", text: "Pendant les heures calmes, les rappels sont en pause. Un repas qui tombe pendant l’école, c’est à vous de le donner, pas à votre enfant." },
        { title: "De vraies conséquences, en douceur", text: "La négligence mène chez le vétérinaire ou au refuge – jamais rien d’effrayant, toujours avec un nouveau départ." },
        { title: "Unique au monde", text: "Chaque animal a son propre pelage, ses marques et ses yeux – photoréaliste, et jamais deux fois le même." },
        { title: "Il apprend", text: "Une courte séance chaque jour – assis, au pied, couché. Chaque race apprend à son rythme." },
        { title: "Soins selon la race", text: "Brossage, dents, griffes ou oreilles – uniquement quand une source indique la fréquence dont la race a besoin." },
        { title: "Souhaits", text: "Votre enfant peut demander un panier, un jouet ou des friandises pour l’animal. Vous décidez ; les objets ne changent que l’apparence." },
      ],
    },
    parents: {
      eyebrow: "Pour les parents",
      title: "Vous voyez la vérité, en direct.",
      text: "Un feu tricolore clair pour chaque enfant, un Care Score fondé sur les routines faites à l’heure et un historique de qui a fait quoi. Les frères et sœurs qui partagent un animal ont chacun leur propre score, calculé équitablement.",
      points: [
        { strong: "Heures calmes et bouton pause", text: "vous gardez la main." },
        { strong: "Les enfants se connectent avec un code", text: "pas d’e-mail, pas de nom de famille, pas de publicité." },
        { strong: "Les deux parents, tous les enfants", text: "une famille, une seule vue." },
      ],
      link: "Tout ce que voient les parents",
    },
    adults: {
      eyebrow: "Pour les adultes",
      title: "Essayez la race avant de l’accueillir.",
      text: "Vous avez craqué pour une race en particulier ? PetPrep n’est pas réservé aux enfants. Pendant 12 semaines, vous vous occupez d’un animal virtuel généré par IA de cette race, avec ses vrais besoins quotidiens – et vous découvrez s’il est vraiment fait pour vous, avant de l’acheter ou de l’adopter.",
      points: [
        {
          strong: "Les vrais besoins de la race",
          text: "repas à heures fixes, eau, nettoyage et un objectif de pas quotidien fondé sur des besoins d’exercice documentés par des sources : un Border Collie adulte a besoin de 12 000 pas par jour, un chien croisé de 6 000.",
        },
        {
          strong: "Éducation et petits accidents de chiot",
          text: "une courte séance d’éducation chaque jour, et un chiot qui ne peut se retenir qu’environ une heure par mois d’âge avant de devoir sortir – sinon, c’est la flaque par terre.",
        },
        {
          strong: "12 semaines pour voir si cela colle à votre vie",
          text: "à vos journées de travail, à votre temps libre et à la météo. Comme ce sera un chien de famille, vous pourrez ajouter votre conjoint ou vos enfants plus tard.",
        },
      ],
      how: "Pour commencer : créez un compte en tant que parent, ajoutez-vous comme personne qui s’occupe de l’animal et connectez-vous avec le code à 6 chiffres – sur le même téléphone ou sur un autre.",
      note: "Disponible aujourd’hui : le Challenge de 12 semaines avec n’importe quelle race de chien ou de chat du [registre des animaux](page:animals), aussi avec le chien croisé et le chat domestique. Les 7 premiers jours sont gratuits.",
      link: "Utiliser PetPrep seul",
    },
    after: {
      eyebrow: "Quand l’animal arrive à la maison",
      title: "Quand le vrai animal arrive, PetPrep reste.",
      text: "« Mon vrai animal » sera un espace à part dans l'appli, pour l'animal qui vit avec vous. Pas besoin de faire d'abord le défi de 12 semaines : les familles qui ont déjà un animal pourront commencer tout de suite.",
      features: [
        { title: "Collier connecté", text: "L’activité, et des alertes quand quelque chose ne va pas." },
        { title: "Premier contact par l’IA", text: "Répond vite, puis passe le relais à un vrai vétérinaire." },
        { title: "Croissance et alimentation", text: "Poids hebdomadaire, courbe de croissance, moment de changer d’alimentation." },
        { title: "Partenaires de confiance", text: "Vétérinaires, éducateurs et assureurs près de chez vous – clairement signalés." },
        { title: "Test ADN", text: "Quelles races composent votre chien croisé – et à quoi faire attention." },
        { title: "Fiche pour le vétérinaire", text: "Mélange de races et résultats ADN réunis au même endroit, prêts pour le vétérinaire." },
      ],
      link: "À propos de l’assistant IA",
      planned: "Prévu",
    },
    species: {
      title: "Des chiens et des chats aujourd’hui. D’autres espèces à venir.",
      text: "Conçu pour les familles du monde entier, dans leur propre langue.",
      chips: [
        { label: "Chien · disponible", active: true, link: "species:dog" },
        { label: "Chat · disponible", active: true, link: "species:cat" },
        { label: "Races de chiens et de chats · dans le Challenge", link: "page:animals" },
        { label: "Autres espèces · prévues", link: "page:animals" },
      ],
    },
    pricing: { eyebrow: "Tarifs", title: "Des tarifs simples et justes." },
    faq: { title: "Les questions des parents", link: "Toutes les questions" },
    final: { title: "Prêt pour un animal ?", text: "Découvrez-le en 12 semaines. Les 7 premiers jours sont gratuits, sur iPhone ou Android." },
  },
  pages: {
    howItWorks: {
      meta: {
        title: "Comment fonctionne PetPrep – un Challenge de 12 semaines pour savoir si l’on est prêt pour un animal",
        description:
          "Le fonctionnement du PetPrep Challenge de 12 semaines : choix de l’animal, contrat de responsabilité, soins quotidiens, vraies promenades, heures calmes et certificat.",
      },
      eyebrow: "Comment ça marche",
      title: "Douze semaines pour voir ce que vaut une promesse.",
      lead:
        "Votre enfant s’occupe d’un animal virtuel photoréaliste, généré par IA, qui se comporte autant que possible comme un vrai. Une vraie semaine équivaut à un mois de la vie de l’animal : en 12 semaines, il devient adulte – et vous voyez si les soins tiennent la distance.",
      blocks: [
        {
          type: "steps",
          heading: "Du premier geste au certificat",
          items: [
            { title: "Le parent crée la famille", text: "Vous vous inscrivez avec Google, Apple ou votre adresse e-mail. Ajoutez chaque enfant avec un surnom et, si vous le souhaitez, une année de naissance. C’est tout ce que nous demandons sur votre enfant." },
            { title: "Vous choisissez l’animal", text: "Choisissez la race et la couleur (aussi un croisé avec son propre look) et d’où vient l’animal – adopté dans un refuge ou acheté chez un éleveur. Chaque nouvel animal arrive en tant que chiot ou chaton. Le premier animal de votre famille est gratuit pendant 7 jours." },
            { title: "Votre enfant se connecte avec un code", text: "Vous recevez un code à 6 chiffres valable 15 minutes. Votre enfant le saisit sur son téléphone – sans e-mail ni mot de passe. Téléphone perdu ? Déconnectez-le de tous ses appareils d’un seul geste." },
            { title: "Le contrat de responsabilité", text: "Votre enfant signe une promesse du bout du doigt. La signature marque la naissance de l’animal : les besoins commencent à compter à partir de ce moment, donc rien n’est perdu s’il signe plus tard." },
            { title: "Douze semaines de soins", text: "Nourrir dans les bons créneaux, de l’eau fraîche, le nettoyage et une promenade quotidienne avec de vrais pas – plus le dressage, le jeu et les soins dont la race a besoin. En grandissant, ses besoins changent." },
            { title: "Le certificat", text: "Votre enfant reçoit un certificat de responsabilité avec son Care Score – ou vous découvrez ensemble, sans risque, que ce n’est pas encore le moment." },
          ],
        },
        {
          type: "screens",
          heading: "Ce que voit votre enfant",
          items: [
            { screen: "pin", caption: "" },
            { screen: "contract", caption: "" },
            { screen: "hud", caption: "" },
          ],
        },
        {
          type: "table",
          heading: "Les besoins quotidiens d’un chien croisé adulte",
          intro: "Les chiffres proviennent de sources vétérinaires et de clubs de race ; quand les sources ne donnent qu’une fourchette, PetPrep fixe la valeur et l’indique.",
          head: ["Besoin", "Fréquence", "En cas d’oubli"],
          rows: [
            ["Nourriture", "Le matin (6 h–10 h) et le soir (17 h–21 h), une fois par plage", "Faim au bout d’environ 12,5 heures"],
            ["Eau", "Quand la gamelle se vide, au moins 3 heures d’intervalle", "Soif au bout d’environ 10 heures"],
            ["Promenade", "6 000 vrais pas (les chiots commencent à 2 000)", "Aucune promenade → malade le lendemain matin"],
            ["Nettoyage", "Quand l’animal fait des saletés – jamais pendant les heures calmes", "Ni nourriture ni eau tant que ce n’est pas propre"],
          ],
          note: "Les chiots mangent 4, puis 3, puis 2 fois par jour et ne peuvent se retenir qu’environ une heure par mois d’âge. Un [Border Collie](breed:border_collie) a besoin de 12 000 pas et a faim plus vite.",
        },
        {
          type: "cards",
          heading: "Pensé pour la vraie vie de famille",
          columns: 3,
          items: [
            { title: "Heures calmes", text: "Définissez les horaires d’école et de sommeil. L’animal ralentit, aucun rappel n’est envoyé et aucune saleté n’apparaît pendant ces heures." },
            { title: "Les repas pendant l’école", text: "Une plage de repas qui tombe entièrement pendant les heures calmes revient au parent – elle ne compte jamais contre votre enfant." },
            { title: "Pause à tout moment", text: "Un bouton met le jeu en pause, par exemple pour une discussion en famille. Rien ne se dégrade pendant la pause." },
            { title: "Des rappels en douceur", text: "L’animal fait d’abord signe à votre enfant, puis insiste. Ce n’est que si un besoin reste à zéro pendant une heure que vous recevez une alerte." },
            { title: "De vraies conséquences", text: "La négligence, c’est 12 heures chez le vétérinaire. Une journée entière de négligence, et le refuge recueille l’animal – vous pouvez alors recommencer." },
            { title: "Animaux partagés", text: "Des frères et sœurs peuvent partager un animal. Chaque action est attribuée à l’enfant qui l’a faite : le score reste équitable." },
          ],
        },
        {
          type: "cards",
          heading: "Plus que des corvées",
          columns: 3,
          items: [
            { title: "École du chien", text: "Une courte séance chaque jour : assis, au pied, couché et faire ses besoins dehors. Chaque race apprend à son rythme, et vous voyez les ordres que votre animal connaît." },
            { title: "Jeux et câlins", text: "Dans le défi de 12 semaines, votre enfant peut jouer à la balle ou câliner l’animal quand il le veut. Cela améliore son humeur, jamais le score." },
            { title: "Soins selon la race", text: "Brossage, dents, griffes, oreilles ou plis du visage – uniquement quand une source indique la fréquence. Toilettage et bain sont des rappels pour vous." },
            { title: "Les chats aussi", text: "Un chat poursuit une canne à plumes au lieu de se promener, et sa litière doit être nettoyée et changée chaque semaine." },
            { title: "Un nom et un album", text: "Vous pouvez donner un nom à l’animal. Ses photos grandissent avec lui dans un album, et un chiot fête même son premier anniversaire." },
            { title: "Souhaits", text: "Votre enfant peut demander un panier, des gamelles, un jouet ou des friandises pour l’animal. Vous décidez. Les objets ne changent que l’apparence, jamais le jeu." },
          ],
        },
        {
          type: "callout",
          title: "Échouer, c’est aussi un résultat.",
          text: "Si l’animal finit au refuge virtuel, vous avez appris quelque chose de précieux – avant qu’un vrai animal n’en paie le prix. Vous pouvez recommencer.",
          tone: "dark",
        },
      ],
    },
    parents: {
      meta: {
        title: "Pour les parents – le tableau de bord PetPrep, le Care Score et les outils de contrôle",
        description:
          "Ce que les parents voient dans PetPrep : un feu tricolore quotidien par enfant, le Care Score, les routines, les bilans, les notifications, les heures calmes, la pause et une confidentialité dès la conception.",
      },
      eyebrow: "Pour les parents",
      title: "Une preuve objective, pas une promesse de plus.",
      lead:
        "Plus besoin de deviner si les promenades ont vraiment eu lieu. PetPrep mesure les soins par rapport à des routines quotidiennes claires et vous montre, enfant par enfant, comment ça se passe.",
      blocks: [
        {
          type: "cards",
          heading: "Le feu tricolore",
          intro: "Chaque enfant et chaque animal reçoit une couleur pour la journée, à l’heure locale de votre famille – toujours accompagnée de la raison, en toutes lettres.",
          columns: 3,
          items: [
            { title: "Vert – tout va bien", text: "Les routines sont sur les rails.", tag: "ok" },
            { title: "Jaune – à surveiller", text: "Plus de deux routines ont été manquées aujourd’hui.", tag: "warn" },
            { title: "Rouge – urgent", text: "L’animal est tombé malade aujourd’hui, un besoin est à zéro depuis plus d’une heure, ou l’animal est parti au refuge.", tag: "danger" },
          ],
        },
        {
          type: "prose",
          heading: "Le Care Score",
          paragraphs: [
            "Care Score = routines faites à l’heure ÷ routines attendues × 100, moins 10 points par maladie, entre 0 et 100.",
            "Une routine est une tâche concrète : chaque créneau de repas, chaque remplissage d’eau, le nettoyage de chaque bêtise dans les deux heures (l’école et le sommeil ne comptent pas), l’objectif de promenade du jour, la séance de dressage quotidienne et les soins dont la race a besoin. Un chat a des séances de jeu et sa litière à la place de la promenade.",
            "Le temps de pause, le temps passé par l’animal chez le vétérinaire et la période qui précède la signature du contrat ne comptent jamais contre votre enfant. Les jours passés sont figés : un score ne peut pas être réécrit après coup.",
            "Les frères et sœurs qui partagent un animal se répartissent chaque routine équitablement. Seules les actions de l’enfant lui-même comptent – si l’un fait tout, il obtient 100 et l’autre 0.",
          ],
        },
        {
          type: "screens",
          heading: "Votre vue",
          items: [
            { screen: "parent", caption: "" },
            { screen: "report", caption: "" },
            { screen: "picker", caption: "" },
          ],
        },
        {
          type: "list",
          heading: "Vous gardez la main",
          items: [
            "Des heures calmes pour l’école et le sommeil, et le fuseau horaire – pour toute la famille ou pour chaque animal séparément, y compris lors des changements d’heure.",
            "Mettez le jeu en pause pour n’importe quel animal d’une simple pression, après confirmation ; l’écran de votre enfant se verrouille en direct.",
            "Invitez l’autre parent avec un code à usage unique ; vous voyez tous les deux chaque enfant et chaque animal.",
            "Déconnectez un enfant de tous ses appareils en cas de perte de téléphone ; les codes sont à usage unique et expirent au bout de 15 minutes.",
            "Exportez toutes les données de votre famille dans un fichier, ou supprimez instantanément le profil d’un enfant ou tout votre compte depuis l’application.",
          ],
        },
        {
          type: "cards",
          heading: "Aussi dans votre application",
          columns: 3,
          items: [
            { title: "Les souhaits de votre enfant", text: "Voyez ce que votre enfant a demandé et choisissez Acheter ou Pas maintenant." },
            { title: "Rappels de soins", text: "Pour les races qui ont besoin du toiletteur ou d’un bain, vous recevez un rappel daté. Marquez-le comme fait ; il n’influence jamais le score de votre enfant." },
            { title: "Un nom pour l’animal", text: "Donnez un nom à l’animal et changez-le quand vous voulez – par exemple pour qu’il corresponde au vrai animal que vous adopterez plus tard." },
            { title: "Un seul téléphone pour la famille", text: "Avec Jouer en tant que, le téléphone passe au jeu de votre enfant. Pour revenir à la vue parent, il faut toujours votre connexion." },
            { title: "Connexion à votre façon", text: "Google, Apple ou e-mail et mot de passe. Les enfants se connectent toujours avec un code." },
            { title: "Passer un animal gratuit au Challenge", text: "Vous avez déjà un chien croisé ou un chat domestique gratuit ? Lancez le Challenge de 12 semaines avec lui et choisissez de garder ou non le Care Score acquis." },
          ],
        },
        {
          type: "list",
          heading: "Confidentialité dès la conception",
          items: [
            "Les enfants se connectent avec un code – sans e-mail, sans mot de passe, sans nom de famille.",
            "Nous enregistrons un surnom et, si vous l’ajoutez, une année de naissance. Rien d’autre sur votre enfant.",
            "Les notifications ne contiennent jamais le nom de votre enfant, car elles peuvent s’afficher sur l’écran verrouillé ; leur titre peut être le nom de l’animal, si vous lui en avez donné un.",
            "Les pas proviennent d’Apple Santé (iPhone) ou de Health Connect (Android) si vous l’autorisez (en lecture seule), et du capteur de mouvement du téléphone lorsqu’il est disponible. PetPrep n’utilise pas le GPS et ne suit pas la localisation.",
            "Pas de publicité, pas d’échanges avec des inconnus, des serveurs dans l’UE.",
          ],
        },
      ],
    },
    afterAdoption: {
      meta: {
        title: "Quand l’animal arrive à la maison – l’assistant IA de PetPrep pour votre vrai animal",
        description:
          "Quand votre famille accueille un vrai animal, PetPrep devient un assistant IA : activité du collier connecté, alertes, premier contact par l’IA puis un vrai vétérinaire, croissance et alimentation.",
      },
      eyebrow: "Quand l’animal arrive à la maison",
      title: "La simulation se termine. Les soins, non.",
      lead:
        "« Mon vrai animal » sera un espace à part dans l'appli PetPrep, pour l'animal qui vit avec vous : en temps réel, sans jauges. Vous n'aurez pas besoin de faire d'abord le défi de 12 semaines. Les familles qui le terminent gardent leur rythme, et l'animal virtuel reste.",
      planned: true,
      blocks: [
        {
          type: "cards",
          heading: "Ce que fera l’assistant",
          columns: 2,
          items: [
            { title: "Intégration du collier connecté", text: "Connectez les traceurs GPS et d’activité les plus répandus – ou un collier PetPrep – et voyez l’activité dans son contexte." },
            { title: "Des alertes qui expliquent", text: "« Max a couru 2 km aujourd’hui, moitié moins que d’habitude, et a mangé un plus gros repas. Une promenade de plus ce soir l’aidera à se calmer. » Une observation, une raison, une suggestion." },
            { title: "D’abord l’IA, ensuite un vrai vétérinaire", text: "Posez une question ou envoyez une photo. L’assistant répond aux questions générales, évalue l’urgence et vous oriente vers un vrai vétérinaire si nécessaire – devant des signes d’urgence, il vous envoie tout droit chez un vétérinaire." },
            { title: "Test ADN pour votre chien ou votre chat", text: "Commandez un test ADN dans l’application ou importez le résultat d’un test déjà fait. PetPrep montre quelles races composent le mélange, ce qui est typique chez elles et quels problèmes de santé y sont plus fréquents – avec les sources. Les pourcentages de races ne sont pas un diagnostic, et un test ADN ne révèle pas les allergies." },
            { title: "Une fiche pour le vétérinaire", text: "Le mélange de races et les éventuels résultats de tests ADN réunis sur une seule page ou un QR code, pour que votre vétérinaire sache tout de suite ce que contient votre chien croisé." },
            { title: "Croissance et nutrition", text: "Notez le poids chaque semaine, suivez la courbe de croissance et recevez un rappel quand il est temps de changer d’alimentation." },
          ],
        },
        {
          type: "screens",
          heading: "Un aperçu",
          items: [{ screen: "assistant", caption: "" }],
        },
        {
          type: "list",
          heading: "Des principes sur lesquels nous ne transigerons pas",
          items: [
            "L’assistant IA n’est pas un vétérinaire et ne pose jamais de diagnostic. Chaque réponse liée à la santé indique un moyen de joindre un vrai vétérinaire.",
            "Les offres de partenaires (boutiques, assureurs, éducateurs, vétérinaires) sont toujours signalées, et nous indiquons quand nous touchons une commission.",
            "Rien n’est partagé avec un partenaire sans votre consentement.",
            "Les données de votre enfant issues du Challenge ne sont transférées à l’assistant qu’avec votre accord.",
          ],
        },
        {
          type: "faq",
          id: "real-pet",
          heading: "Questions sur « Mon vrai animal »",
          items: [
            { q: "Faut-il d'abord faire le défi de 12 semaines ?", a: "Non. « Mon vrai animal » sera un produit à part entière, avec un abonnement. Vous pourrez commencer dès qu'il sera disponible, même si votre animal vit déjà avec vous et que vous n'avez jamais fait le défi. Vous payez chaque mois et pouvez résilier dans la boutique." },
            { q: "Que devient l'animal virtuel ?", a: "Il reste. L'animal virtuel et « Mon vrai animal » sont deux espaces séparés de l'appli : une famille peut avoir les deux, par exemple un vrai chien et un enfant plus jeune qui s'entraîne encore avec un animal virtuel." },
            { q: "Quand sera-t-il disponible, et à quel prix ?", a: "Il n'y a pas encore de date. L'assistant avec discussion et rappels coûtera 5,99 € par mois, ou 10,99 € par mois avec 10 minutes d'appel en plus. Tous les prix sont sur la [page des tarifs](page:pricing)." },
          ],
        },
      ],
    },
    pricing: {
      meta: {
        title: "Tarifs – 7 jours gratuits, puis 49,99 € pour le Challenge de 12 semaines",
        description:
          "Le premier animal de votre famille est gratuit pendant 7 jours, sans carte. Le PetPrep Challenge de 12 semaines coûte 49,99 € par animal en achat unique, et la semaine gratuite en fait partie. Un seul prix pour des frères et sœurs qui partagent un animal.",
      },
      eyebrow: "Tarifs",
      title: "Des tarifs simples et justes.",
      lead: "Commencez par 7 jours gratuits, sans carte. Achetez le Challenge de 12 semaines quand vous êtes prêts : le même animal continue, et la semaine gratuite compte comme la première des 12.",
      blocks: [
        { type: "pricing" },
        {
          type: "table",
          id: "wishes",
          priceList: true,
          heading: "Souhaits – des objets pour votre animal",
          intro:
            "Dans l’app, votre enfant demande des objets pour son animal ; vous décidez et achetez. Votre enfant ne voit jamais de prix. Les objets ne changent que l’apparence : jamais les besoins, le Care Score ni le certificat. Aussi disponibles pendant la semaine gratuite et pour les animaux gratuits que des familles ont déjà.",
          head: ["Objet", "Prix"],
          rows: [
            ["Panier (chat : corbeille)", "5,99 €"],
            ["Gamelles pour la nourriture et l’eau", "5,99 €"],
            ["Jouet (chien : corde ou jouet qui couine ; chat : souris en peluche ou canne à plumes)", "5,99 € par jouet"],
            ["Friandises, paquet de 10", "2,99 €"],
            ["Pack de bienvenue : panier + gamelles + jouet", "15,99 € (au lieu de 17,97 €)"],
          ],
          note: "Votre enfant demande des objets dans l’application et vous les achetez via l’App Store ou Google Play. Les prix indiqués sont ceux de la Slovénie ; la boutique affiche le prix de votre pays.",
        },
        {
          type: "table",
          id: "chapters",
          priceList: true,
          heading: "À venir : de nouveaux chapitres",
          intro: "Le défi de 12 semaines est le chapitre 1 de l'histoire de votre animal. Nous préparons les chapitres suivants avec le même animal, chacun avec son objectif, sa fin et un nouveau certificat.",
          head: ["Chapitre", "Ce que votre enfant apprend", "Prix"],
          rows: [
            ["1 — Le défi de 12 semaines", "Les soins quotidiens d'un chiot ou d'un animal plus âgé : repas, eau, nettoyage, vraies promenades, ordres", "49,99 €, achat unique"],
            ["2 — Ado (8 semaines)", "Les jours de têtes de mule et l'éducation patiente, les premières vacances avec un pet-sitter, une visite chez le vétérinaire", "19,99 €, achat unique · à venir"],
            ["3 — Vieillesse (6 semaines)", "Prendre soin d'un animal âgé : promenades plus douces, plus de repos, visites plus fréquentes chez le vétérinaire", "14,99 €, achat unique · à venir"],
            ["2 + 3 ensemble", "Les deux chapitres en un seul achat", "29,99 € (au lieu de 34,98 €) · à venir"],
          ],
          note: "Les chapitres 2 et 3 ne sont pas encore en vente. Ils arriveront d'abord pour les chiens adoptés chiots ; le chapitre 3 suit le chapitre 2. Chaque chapitre sera un achat unique, pas un abonnement. Les prix indiqués sont ceux de la Slovénie ; la boutique affiche le prix de votre pays. Les chapitres concernent l'animal virtuel ; « Mon vrai animal » est un produit à part.",
        },
        {
          type: "table",
          id: "real-pet",
          priceList: true,
          heading: "À venir : « Mon vrai animal »",
          intro: "Pour les familles qui ont un vrai chien ou un vrai chat, même sans le défi de 12 semaines. L'assistant IA ne remplace pas un vétérinaire et ne pose jamais de diagnostic. [En savoir plus sur « Mon vrai animal »](page:afterAdoption)",
          head: ["Formule", "Ce que vous obtenez", "Prix"],
          rows: [
            ["Assistant", "Un carnet de soins, des rappels pour les vaccins et le vétérinaire, et une discussion avec l'assistant IA", "5,99 € par mois · à venir"],
            ["Assistant avec appels", "Tout ce que comprend la formule Assistant, plus 10 minutes d'appel par mois : vous téléphonez, l'assistant IA répond", "10,99 € par mois · à venir"],
            ["10 minutes d'appel en plus", "Achat unique ; les minutes non utilisées n'expirent pas", "4,99 €, achat unique · à venir"],
          ],
          note: "Pas encore en vente, et il n'y a pas encore de date. Ce sera un abonnement mensuel, résiliable dans l'App Store ou Google Play. Les prix indiqués sont ceux de la Slovénie ; la boutique affiche le prix de votre pays. L'animal virtuel est sans abonnement.",
        },
        {
          type: "faq",
          heading: "Questions sur les tarifs",
          items: [
            { q: "La semaine gratuite est-elle vraiment gratuite ?", a: "Oui. Le premier animal de votre famille reçoit le Challenge complet de 12 semaines gratuitement pendant ses 7 premiers jours : n’importe quelle race, toutes les images et vidéos, de vraies promenades et le tableau de bord parent. Aucune carte n’est requise et rien n’est prélevé automatiquement. Une semaine gratuite par famille." },
            { q: "Que se passe-t-il après les 7 jours ?", a: "Si vous n’achetez pas, l’animal s’endort : ses besoins s’arrêtent et rien n’est perdu. On ne demande jamais à votre enfant de payer. Quand vous achetez le Challenge (49,99 €, achat unique, sans abonnement), le même animal se réveille et continue, et la semaine gratuite compte comme la semaine 1 sur 12. À la fin de la semaine, vous recevez un bilan et un aperçu du certificat." },
            { q: "Que comprend le Challenge ?", a: "Des races exigeantes comme le [Border Collie](breed:border_collie), les humeurs de votre animal en vidéos générées par IA, le certificat de responsabilité à la fin et l’accès pour les deux parents. Vous pouvez aussi le choisir avec le chien croisé ou le chat domestique." },
            { q: "Peut-on passer au Challenge avec l’animal gratuit que mon enfant a déjà ?", a: "Oui. Les familles qui ont reçu un chien croisé ou un chat domestique gratuit avant que la semaine gratuite ne le remplace le gardent gratuitement et peuvent le passer au Challenge tant qu’il est encore dans le jeu. Dans l’app parent, lancez le Challenge depuis la carte de votre enfant. L’animal reste le même : nom, apparence, âge et ordres appris. Les 12 semaines, le Care Score et le certificat comptent à partir de l’achat ; les jours précédents restent dans l’historique, marqués « avant le Challenge », et ne comptent pas. Le prix est le même : 49,99 €, achat unique, sans abonnement. Les chiens croisés créés dans une première version de l’app ne peuvent pas être passés au Challenge ; l’app vous indique si c’est le cas du vôtre." },
            { q: "Un animal du Challenge peut-il revenir à la formule gratuite ?", a: "Pas à votre demande. Un chien croisé ou un chat domestique ne revient à la formule gratuite que si la boutique rembourse l’achat ; le Challenge s’arrête alors, sans certificat. Si vous rachetez le Challenge plus tard, 12 nouvelles semaines commencent." },
            { q: "L’application va-t-elle me pousser à acheter ?", a: "Non. Pendant la semaine gratuite, vous voyez dans votre app combien de jours il reste. Les rappels vont uniquement aux parents : la veille de la fin de la semaine, à la fin, 7 jours après et 30 jours après, puis plus jamais, et jamais pendant les heures calmes. Votre enfant ne voit ni prix, ni compte à rebours, ni rappel." },
            { q: "Les frères et sœurs paient-ils deux fois ?", a: "Non. Les enfants qui partagent un même animal paient un seul prix. Un deuxième animal dans la famille constitue un Challenge distinct." },
            { q: "Comment payer ?", a: "Dans l’application, via l’App Store ou Google Play. Les remboursements passent par votre compte de la boutique." },
            { q: "Que sont les Souhaits, et mon enfant peut-il acheter seul ?", a: "Votre enfant peut demander un panier, des gamelles, un jouet ou des friandises pour son animal – jusqu’à trois demandes en cours à la fois. Vous recevez une notification et vous l’achetez ou choisissez « Not now » (« Pas maintenant »). Votre enfant ne voit jamais les prix et ne peut rien acheter dans l’application enfant." },
            { q: "Les objets achetés rendent-ils le jeu plus facile ?", a: "Non. Les objets sont purement esthétiques. Ils ne modifient jamais les besoins, le Care Score ni le certificat, et il n’y a ni vétérinaire ni médicament dans les Souhaits – jamais de « payez pour sauver votre animal »." },
            { q: "Est-ce la même chose pour les adultes ?", a: "Oui. Si vous utilisez PetPrep seul pour essayer une race, c’est la même chose : les 7 premiers jours sont gratuits et le Challenge de 12 semaines coûte 49,99 € par animal." },
          ],
        },
      ],
    },
    faq: {
      meta: {
        title: "FAQ – les questions des parents sur PetPrep",
        description:
          "Réponses sur PetPrep : temps quotidien, utilisation par un adulte, confidentialité et localisation, pas, frères et sœurs, ce qui se passe en cas d’échec, langues, espèces, vrais animaux.",
      },
      eyebrow: "FAQ",
      title: "Les questions des parents.",
      lead: "Des réponses courtes et honnêtes. Une question reste sans réponse ? Écrivez-nous.",
      blocks: [
        {
          type: "faq",
          items: [
            { q: "À qui s’adresse PetPrep ?", a: "À tous les enfants qui réclament un animal, et aux parents qui veulent savoir si la promesse tiendra. Les adultes l’utilisent aussi pour vérifier, avant d’acheter ou d’adopter, si une race leur convient vraiment." },
            { q: "Puis-je utiliser PetPrep seul, sans enfants ?", a: "Oui. Créez un compte en tant que parent et ajoutez-vous comme personne qui s’occupe de l’animal – un surnom suffit, laissez l’année de naissance vide. Choisissez la race, créez un code à 6 chiffres, puis, sur le même téléphone ou sur un autre, choisissez « I’m a kid » (« Je suis un enfant ») et saisissez le code – c’est ainsi que vous devenez la personne qui s’occupe de l’animal. Comme ce sera un chien de famille, vous pourrez ajouter votre conjoint ou vos enfants plus tard pour vous en occuper ensemble. Le prix est le même que pour les familles." },
            { q: "Combien de temps cela prend-il chaque jour ?", a: "Quelques minutes pour la nourriture, l’eau et le nettoyage – plus la promenade dont un vrai chien aurait de toute façon besoin." },
            { q: "L’application suit-elle la localisation de mon enfant ?", a: "Non. Pour les promenades, elle compte uniquement les pas. Si vous l’autorisez, elle les lit dans Apple Santé (iPhone) ou Health Connect (Android) – en lecture seule et uniquement les pas ; lorsqu’il est disponible, elle utilise aussi le capteur de mouvement du téléphone. Elle demande l’autorisation sur l’écran de promenade. Le GPS n’est pas utilisé." },
            { q: "Mon enfant a-t-il besoin d’une adresse e-mail ?", a: "Non. C’est vous qui créez le compte ; votre enfant se connecte avec un code à 6 chiffres que vous générez. Nous enregistrons seulement un surnom et, si vous le souhaitez, une année de naissance." },
            { q: "Que se passe-t-il si mon enfant oublie ?", a: "L’animal envoie d’abord de gentils rappels. Si un besoin reste à zéro, l’animal tombe malade et passe 12 heures chez le vétérinaire. Après une journée entière sans soins, le refuge virtuel le recueille – et vous pouvez recommencer." },
            { q: "Des frères et sœurs peuvent-ils partager un animal ?", a: "Oui. Chaque enfant signe son propre contrat, chaque action est attribuée à celui qui l’a faite et chaque enfant obtient son propre Care Score, calculé équitablement." },
            { q: "Et l’école, et l’heure du coucher ?", a: "Définissez des heures calmes. L’animal ralentit, rien n’est envoyé, et c’est vous qui vous chargez des repas qui tombent entièrement pendant les heures calmes." },
            { q: "Est-ce effrayant pour les enfants ?", a: "Non. Les conséquences sont réelles mais douces : l’animal va chez le vétérinaire ou au refuge, jamais rien de choquant, et il y a toujours un nouveau départ." },
            { q: "Quels animaux sont disponibles ?", a: "Aujourd’hui les [chiens](species:dog) et les [chats](species:cat) : le Challenge de 12 semaines avec n’importe quelle race du [registre des animaux](page:animals), qui détaille aussi leurs besoins, sources à l’appui, ou avec un chien croisé ou un chat domestique. Le premier animal de votre famille est gratuit pendant 7 jours. D’autres espèces sont prévues." },
            { q: "Dans quelles langues ?", a: "L’application est en anglais et en slovène ; ce site est disponible en 15 langues. D’autres langues arriveront dans l’application à mesure que PetPrep sera lancé dans de nouveaux pays." },
            { q: "Que se passe-t-il quand nous avons un vrai animal ?", a: "« Mon vrai animal » sera un espace à part dans l'appli pour votre vrai animal. Vous pourrez l'utiliser sans faire le défi de 12 semaines, et l'animal virtuel reste. Il est prévu." },
            { q: "Mon enfant peut-il jouer avec l’animal ?", a: "Oui. Dans le défi de 12 semaines, votre enfant peut jouer à la balle ou faire des câlins quand il le veut, et un chat poursuit une canne à plumes. Le jeu améliore l’humeur de l’animal mais ne change jamais le Care Score." },
            { q: "L’animal peut-il avoir un nom ?", a: "Oui. Un parent peut lui donner un nom et le changer à tout moment. Le nom apparaît sur l’écran de votre enfant, dans l’album et sur le certificat." },
            { q: "Un parent et un enfant peuvent-ils partager un téléphone ?", a: "Oui. Dans l’application parent, touchez Jouer en tant que à côté de votre enfant et le téléphone passe à son jeu. Pour revenir à la vue parent, il faut votre connexion. Sur un téléphone partagé, les pas ne comptent que lorsque le profil de l’enfant est actif." },
            { q: "Et si nous voyageons dans un autre fuseau horaire ?", a: "Vous pouvez changer le fuseau horaire de toute la famille ou de chaque animal, pour que les repas et les heures calmes suivent l’heure locale. L’application le propose quand votre téléphone est dans un autre fuseau." },
            { q: "Que fait un chat à la place de la promenade ?", a: "Un chat a des séances de jeu avec une canne à plumes, et sa litière doit être nettoyée et changée chaque semaine. Les races à poil long doivent aussi être brossées." },
          ],
        },
      ],
    },
    partners: partnerPages.fr,
    investors: {
      meta: {
        title: "Investir dans PetPrep – de la préparation à l’accueil d’un animal aux soins de toute une vie",
        description:
          "PetPrep transforme la promesse d’un enfant en preuve avant que la famille n’accueille un animal, puis devient un assistant IA pour toute sa vie. Disponible sur iPhone et Android ; note sur demande.",
      },
      eyebrow: "Investisseurs",
      title: "D’un Challenge de 12 semaines à une relation de 10 à 15 ans.",
      lead:
        "PetPrep apporte aux parents une preuve objective que leur enfant est prêt – ou non – pour un vrai animal, puis accompagne la famille pendant toute la vie de l’animal.",
      blocks: [
        {
          type: "cards",
          heading: "L’opportunité",
          columns: 3,
          items: [
            { title: "Problème", text: "Les enfants promettent de s’occuper d’un animal ; les parents n’ont aucun moyen neutre de le vérifier avant d’engager de l’argent et des années de soins." },
            { title: "Solution", text: "Une simulation réaliste de 12 semaines avec un tableau de bord parent en direct et un Care Score objectif, qui se conclut par un certificat de responsabilité." },
            { title: "Expansion", text: "Quand le vrai animal arrive à la maison, un assistant IA dédié : données du collier, premier contact par l’IA avec des vétérinaires, croissance et nutrition, tests ADN, services partenaires." },
          ],
        },
        {
          type: "table",
          heading: "Modèle économique",
          head: ["Source de revenus", "Modèle", "Statut"],
          rows: [
            [
        "Essai gratuit de 7 jours",
        "Premier animal de la famille, Challenge complet, sans carte ; puis 49,99 € (acquisition)",
        "Dans l’app",
      ],
            ["PetPrep Challenge de 12 semaines", "49,99 € par animal, achat unique", "Décidé"],
            ["Souhaits – objets pour l’animal (purement esthétiques)", "Achats intégrés : 5,99 € par objet, friandises 2,99 € les 10, lot 15,99 € ; aussi pendant la semaine gratuite", "Disponible dans l’application"],
            ["Offres partenaires", "Commissions des boutiques, assureurs, vétérinaires et éducateurs", "Prévu"],
            ["Assistant IA pour le vrai animal", "Abonnement", "Prévu"],
            ["Tests ADN pour chiens et chats", "Vente de tests et commission partenaire", "Prévu"],
          ],
        },
        {
          type: "list",
          heading: "Ce qui est déjà construit",
          items: [
            "Moteur de jeu côté serveur avec synchronisation en temps réel, testé sur des simulations de journées entières, des jours de changement d’heure et des cas particuliers de familles.",
            "Familles avec plusieurs parents, plusieurs enfants et des animaux partagés, avec un score équitable pour chaque enfant.",
            "Des animaux virtuels photoréalistes et uniques, générés par IA, avec des coûts d’IA mesurés et plafonnés, et des médias stockés sur des serveurs loués en Allemagne (Hetzner, UE).",
            "Des besoins des animaux fondés sur des sources citées (vétérinaires et clubs de race), chaque chiffre pouvant être rattaché à sa source.",
            "Sécurité des enfants dès la conception : connexion par code PIN sans e-mail, données minimales, aucune publicité, uniquement des médias vérifiés.",
          ],
        },
        {
          type: "prose",
          heading: "Stade",
          paragraphs: [
            "PetPrep est disponible sur l’App Store et Google Play depuis décembre 2026. Le premier marché est la Slovénie et la région, suivi de la zone DACH et du Royaume-Uni ; le produit est conçu dès le premier jour pour être localisé dans le monde entier.",
            "Fondateur : David Tacer, développeur de logiciels et entrepreneur. Pour en savoir plus : [à propos de nous](page:about).",
          ],
        },
        { type: "callout", title: "Demandez la note investisseurs.", text: "Nous communiquons la note, la présentation et la data room sur demande.", tone: "dark" },
        { type: "contact" },
      ],
    },
    contact: {
      meta: {
        title: "Contacter PetPrep – familles, confidentialité, partenaires, investisseurs",
        description: "Contactez PetPrep : questions des familles, demandes liées à la confidentialité, partenariats et demandes d’investisseurs. Nous répondons en anglais ou en slovène.",
      },
      eyebrow: "Contact",
      title: "Nous lisons chaque message.",
      lead: "Écrivez à la bonne adresse et nous vous répondrons dès que possible, en anglais ou en slovène.",
      blocks: [{ type: "contact" }, { type: "company", heading: "Informations sur l’entreprise" }],
    },
    privacy: {
      navLabel: "Confidentialité",
      meta: {
        title: "Politique de confidentialité – PetPrep",
        description: "Comment PetPrep collecte, utilise et protège les données personnelles des parents et des enfants, et comment exercer vos droits au titre du RGPD.",
      },
      eyebrow: "Mentions légales",
      title: "Politique de confidentialité",
      lead: "Traduction – seule la version anglaise fait foi. PetPrep est conçu avant tout pour les enfants : nous collectons donc le moins de données possible et expliquons précisément ce que nous en faisons.",
      blocks: [
        {
          type: "legal",
          sections: [
            {
              heading: "1. Qui est responsable",
              paragraphs: [
                "Le responsable du traitement des données personnelles traitées via l’application PetPrep et ce site web est {company}, {address} ; {companyIds}. Contact pour les questions de confidentialité : {privacyEmail}.",
              ],
            },
            {
              heading: "2. Ce que nous collectons",
              items: [
                "Compte parent : nom (la façon dont votre famille vous appelle), adresse e-mail, mot de passe (stocké uniquement sous forme de hachage sécurisé), fuseau horaire de votre appareil, et date et heure auxquelles vous avez accepté les conditions et la présente politique.",
                "Connexion avec Google ou Apple (dans l’application) : au lieu d’un mot de passe, nous conservons l’identifiant de compte fourni par Google ou Apple, votre adresse e-mail vérifiée (avec Apple, il peut s’agir d’une adresse relais qui masque la vôtre) et le nom qui nous est transmis.",
                "Profil de la personne qui s’occupe de l’animal (un enfant ou un adulte) : un surnom de 30 caractères au maximum et, facultativement, une année de naissance – laissée vide pour un adulte. Ni e-mail, ni mot de passe, ni nom de famille, ni date de naissance.",
                "Appareils : le modèle du téléphone (par exemple « iPhone », jamais le nom que l’utilisateur a donné à son téléphone) et, pour les notifications, un jeton push, la plateforme et la version de l’application.",
                "Activité de soins : actions dans la simulation (nourriture, eau, nettoyage, promenades), totaux quotidiens de pas (ou de poussées de fauteuil roulant en mode adapté – voir les sections 3 et 4), scores et bilans.",
                "Le contrat de responsabilité : la signature que l’enfant trace du doigt, enregistrée sous forme de tracé vectoriel avec la date et l’heure de signature.",
                "Codes : les codes de connexion et d’invitation sont stockés uniquement sous forme de hachage et expirent.",
                "Rapports d’erreur de l’application : si l’application se fige ou plante, elle peut envoyer un court rapport technique à notre serveur dans l’UE (type et texte de l’erreur, emplacement dans le code, version de l’application et du système, nom de l’écran, rôle parent/enfant). Il ne contient ni nom, ni adresse e-mail, ni identifiant d’utilisateur, ni adresse IP, n’est partagé avec aucun tiers et est supprimé au bout de 30 jours.",
                "Liste d’accès anticipé (ce site web) : votre adresse e-mail, la langue de la page, la page et le formulaire où vous vous êtes inscrit, la race si vous en avez choisi une, les paramètres UTM du lien par lequel vous êtes arrivé (s’il en avait), le site d’où vous venez (son nom d’hôte uniquement), ainsi que la date et le texte de votre consentement. Nous n’enregistrons pas votre adresse IP. Les données restent sur notre serveur dans l’UE jusqu’à ce que vous demandiez leur suppression.",
                "Formulaire partenaires (ce site web) : nom de l’entreprise, nom de la personne de contact, adresse e-mail et message. Nous les utilisons uniquement pour répondre à votre demande, les conservons 12 mois, puis les supprimons. La base légale est votre consentement, donné en cochant la case avant l’envoi.",
                "Les pages « Quel travail demande un chien ? » et le quiz des races « Quelle race est faite pour vous ? » (ce site) : si vous saisissez votre adresse e-mail et cochez la case de consentement, nous enregistrons votre adresse e-mail, la date et le texte du consentement, l’endroit où vous l’avez laissée (calculateur ou résultat du quiz), la page, la race choisie, le fait que vous ayez regardé un chien ou un chiot, le résultat du quiz (jusqu’à trois races) et vos réponses aux questions, la langue de la page, les paramètres UTM du lien par lequel vous êtes arrivé (s’il en avait), le site d’où vous venez (son nom d’hôte uniquement), ainsi que le nombre de fois et la dernière date où vous avez saisi l’adresse. Nous n’enregistrons ni votre adresse IP ni votre nom. Les données restent sur notre serveur dans l’UE jusqu’à ce que vous demandiez leur suppression. Le récapitulatif imprimable est créé dans votre navigateur et n’est envoyé nulle part.",
                "Utilisation d’un bon cadeau (ce site) : le parent se connecte avec Google, Apple ou avec une adresse e-mail et un mot de passe. Avec une adresse e-mail et un mot de passe, notre serveur les vérifie par rapport au compte parent existant et ne conserve jamais le mot de passe en clair ; de la part de Google ou d’Apple, nous recevons uniquement l’identifiant du compte et ne conservons aucune autre donnée provenant d’eux. Un jeton de connexion de courte durée est conservé dans la mémoire du navigateur pendant 15 minutes au plus. Pendant la redirection vers Google ou Apple et le retour, deux entrées (petprep.signin et petprep.webSession.handoff) existent uniquement dans le stockage de session de cet onglet du navigateur. Elles sont supprimées dès que la page de retour les lit, sinon à la fermeture de l’onglet ; la transmission n’est acceptée que dans les 60 secondes. Après la déconnexion ou la fermeture de l’onglet, plus rien n’est conservé dans le navigateur. Sur notre serveur ne subsistent que des enregistrements techniques de courte durée : une trace du jeton de connexion (identifiant du compte et horaires, sans nom ni adresse e-mail), supprimée automatiquement environ deux jours après son expiration, et des compteurs de limitation (tentatives échouées par compte sous forme hachée pendant 15 minutes ; requêtes par adresse réseau pendant une heure au plus).",
                "Achats sur ce site (bon cadeau, La Promesse de l’animal) : vous payez sur une page de paiement Stripe. Vous saisissez votre carte ou un autre moyen de paiement directement chez Stripe ; nous ne les voyons ni ne les conservons jamais. De Stripe, nous recevons et conservons votre adresse e-mail, votre nom et votre pays, le produit, le montant TTC, la devise, la langue de l’achat, les identifiants de paiement Stripe et la date du paiement, du remboursement ou du litige, ainsi que notre propre numéro de commande. Nous utilisons votre adresse e-mail pour envoyer le code du bon ou les liens de téléchargement du kit et pour l’assistance liée à votre commande, pas pour des actualités : l’achat ne vous inscrit sur aucune liste de diffusion. Un code de bon n’est conservé que sous forme hachée et chiffrée, avec la date et la famille où il a été utilisé.",
                "« Comment avez-vous connu PetPrep ? » (application) : une question facultative à l’inscription, ou une seule fois plus tard dans le tableau de bord parent. Nous conservons la réponse choisie (par exemple amis ou famille, Instagram, école ou crèche, moteur de recherche), une courte précision de 60 caractères maximum, uniquement pour « Autre » ou « Publicité », et l’heure de la réponse. Seuls les parents sont interrogés.",
                "Ouvertures du tableau de bord (application) : quand un parent ouvre le tableau de bord parent, nous enregistrons l’heure et ce qui l’a ouvert (lancement de l’application, retour dans l’application ou appui sur une notification), au plus une fois toutes les 30 minutes. Cela nous montre si les parents utilisent vraiment PetPrep pendant le challenge. Ces enregistrements ne contiennent aucune donnée sur l’enfant et sont supprimés automatiquement après 400 jours.",
                "« Nous avons un vrai animal » (application, en préparation) : si vous ouvrez cette partie, nous enregistrons la première et la dernière fois que vous l’avez ouverte. Si vous répondez, nous conservons le prix choisi (gratuit uniquement, 2,99 € ou 5,99 € par mois) et, seulement si vous cochez « Prévenez-moi quand ce sera disponible », l’adresse e-mail à prévenir. Rien n’y est vendu. Vous pouvez retirer cette demande à tout moment au même endroit dans l’application.",
                "Achats dans l’application : la boutique nous transmet, via RevenueCat, le produit acheté, la boutique concernée, le numéro de transaction, la date et l’heure de l’achat ou du remboursement et l’identifiant interne du compte parent. Nous ne recevons jamais les données de carte.",
                "Journaux du serveur : lorsque l’application ou ce site contacte notre serveur, celui-ci enregistre l’adresse IP, l’heure, l’adresse demandée et le type d’application ou de navigateur. Nous les utilisons uniquement pour la sécurité et le dépannage ; seules les entrées les plus récentes sont conservées, les plus anciennes sont écrasées automatiquement.",
              ],
            },
            {
              heading: "3. Données de santé et de forme (pas, Apple Santé et Health Connect)",
              paragraphs: [
                "PetPrep accède à un seul type de données de santé et de forme et le collecte : le nombre de pas que fait chaque jour la personne qui s’occupe de l’animal (activité physique). Nous l’utilisons pour une seule fonctionnalité – la promenade quotidienne de l’animal dans la simulation : l’enfant marche, et ses pas comptent comme la promenade de l’animal.",
                "Comment nous y accédons : l’application sur le téléphone de l’enfant compte les pas. Si vous l’autorisez dans la boîte de dialogue d’autorisation du système, elle les lit dans Apple Santé (iPhone) ou Health Connect (Android) – en lecture seule et uniquement les pas. Lorsqu’il est disponible, elle utilise aussi le capteur de mouvement du téléphone (Android : autorisation « Activité physique » ; iPhone : « Mouvements et forme ») ; sans autorisation pour Apple Santé ou Health Connect, seul le capteur de mouvement compte les pas.",
                "Ce que nous collectons : l’application n’envoie à notre serveur que le total de pas du jour, sa source (Apple Santé, Health Connect ou le capteur de mouvement) et l’heure de l’envoi. Nous enregistrons un total quotidien par profil – jamais de mouvements individuels, d’itinéraires, de localisation, de fréquence cardiaque, de sommeil, de poids ni aucune autre donnée de santé. Nous n’écrivons jamais rien dans Apple Santé ni dans Health Connect.",
                "Comment nous les utilisons et les partageons : les totaux de pas servent uniquement à faire fonctionner la promenade dans la simulation et à l’afficher au parent (tableau de bord et bilans). Nous ne les utilisons pas pour la publicité, le profilage, des évaluations de santé ni pour entraîner des modèles d’IA, nous ne les vendons pas et nous ne les partageons pas avec des tiers ; seul notre hébergeur (Hetzner, serveurs dans l’UE) les stocke pour notre compte. Notre utilisation des données reçues de Health Connect respecte la politique d’autorisations de Health Connect, y compris ses exigences d’utilisation limitée (Limited Use).",
                "Base juridique et conservation : la lecture des pas est facultative et n’a lieu qu’avec l’autorisation que vous donnez sur l’appareil ; nous traitons le total quotidien pour fournir le service que vous avez choisi (exécution d’un contrat). Les totaux de pas sont inclus dans l’export des données de votre famille et sont supprimés avec ce profil ou votre compte ; ils disparaissent de nos sauvegardes chiffrées dans un délai de 35 jours au plus tard.",
                "Vous pouvez retirer l’autorisation à tout moment dans les réglages de votre appareil : iPhone → Réglages → Santé → Accès aux données et appareils → PetPrep ; Android → Health Connect → Autorisations des applications → PetPrep. L’autorisation du capteur de mouvement peut être retirée dans les paramètres du téléphone pour l’application PetPrep. La promenade ne compte alors plus de nouveaux pas.",
              ],
            },
            {
              heading: "4. Mode adapté (poussées de fauteuil roulant)",
              paragraphs: [
                "Le mode adapté s’adresse aux enfants qui utilisent un fauteuil roulant : la promenade compte alors les poussées de fauteuil roulant au lieu des pas. Un parent l’active dans l’application ; nous décrivons ci-dessous les données que nous traitons dans ce cas.",
                "Si un parent active le mode adapté pour un enfant, nous enregistrons uniquement le fait qu’il est activé. Nous ne demandons ni n’enregistrons aucune raison, aucun diagnostic ni aucun état de santé.",
                "Tant qu’il est activé, l’application sur le téléphone de l’enfant lit uniquement les poussées de fauteuil roulant au lieu des pas – dans Apple Santé (enregistrées par une Apple Watch), avec une autorisation distincte en lecture seule. Sur Android, l’application ne lit pas les poussées ; c’est un parent qui saisit les minutes de promenade. Elle n’utilise alors pas le capteur de mouvement. Seul le nombre de poussées du jour est envoyé à notre serveur ; nous notons pour ce jour-là qu’il compte des poussées.",
                "Un parent peut saisir des minutes de promenade pour un enfant en mode adapté (pour le jour même uniquement). Nous enregistrons la date, le nombre de minutes et le parent qui a saisi la promenade.",
                "Comme le fait que le mode adapté soit activé peut révéler un état de santé de l’enfant, nous ne le traitons que sur la base de votre consentement explicite (art. 9, paragraphe 2, point a), du RGPD), que vous donnez en tant que parent ou représentant légal au nom de l’enfant (art. 8 du RGPD) en activant l’interrupteur. Vous pouvez désactiver le mode à tout moment ; l’application compte alors de nouveau les pas.",
                "Ces données (l’interrupteur, les jours comptés en poussées et les promenades saisies) sont incluses dans l’export des données de votre famille et sont supprimées avec le profil de l’enfant ou votre compte ; elles disparaissent de nos sauvegardes chiffrées dans un délai de 35 jours au plus tard, comme toutes les autres données.",
              ],
            },
            {
              heading: "5. Ce que nous ne collectons pas",
              items: [
                "Aucune localisation : PetPrep n’utilise pas le GPS.",
                "Aucune autre donnée de santé provenant d’Apple Santé ou de Health Connect au-delà du nombre quotidien de pas ou de poussées de fauteuil roulant.",
                "Aucune publicité et aucun SDK publicitaire ou de suivi tiers dans l’application.",
                "Aucune messagerie entre utilisateurs.",
                "Aucun cookie publicitaire sur ce site web sans votre autorisation. Les cookies analytiques ne sont déposés que si vous les autorisez (voir Cookies ci-dessous). Une règle différente s’applique aux visiteurs des États-Unis (section 15).",
              ],
            },
            {
              heading: "6. Pourquoi nous traitons des données (finalités et bases juridiques)",
              items: [
                "Pour fournir le service que vous avez demandé : comptes, simulation, tableau de bord, bilans et notifications (exécution d’un contrat).",
                "Pour traiter les achats via l’App Store ou Google Play (exécution d’un contrat).",
                "Pour la promenade quotidienne (totaux quotidiens de pas – données de santé et de forme, voir la section 3) : exécution d’un contrat ; lecture depuis Apple Santé, Health Connect ou le capteur de mouvement uniquement avec l’autorisation que vous donnez sur l’appareil.",
                "Pour le mode adapté (le fait qu’il soit activé, les poussées de fauteuil roulant et les promenades saisies) : le consentement explicite du parent, donné en activant l’interrupteur (art. 9, paragraphe 2, point a), et art. 8 du RGPD – voir la section 4).",
                "Pour assurer la sécurité du service, par exemple en limitant les tentatives de connexion répétées (intérêt légitime).",
                "Pour faire fonctionner et sécuriser le service grâce aux rapports d’erreur de l’application, qui nous aident à corriger les blocages et les plantages (intérêt légitime).",
                "Pour respecter nos obligations légales, comme la comptabilisation des achats (obligation légale).",
                "Pour vous écrire au sujet du lancement de PetPrep si vous vous êtes inscrit à la liste d’accès anticipé (consentement – vous pouvez vous désinscrire dans chaque e-mail).",
                "Pour répondre à une demande envoyée via le formulaire partenaires (consentement ; nous conservons les données 12 mois).",
                "Pour vous envoyer par e-mail les nouvelles et conseils PetPrep si vous avez saisi votre adresse e-mail et coché la case de consentement sur les pages « Quel travail demande un chien ? » ou dans le quiz des races (consentement – vous pouvez vous désinscrire dans chaque message et demander la suppression des données à tout moment).",
                "Pour comprendre comment les visiteurs utilisent ce site web, avec Google Analytics, uniquement si vous autorisez les cookies analytiques (consentement – vous pouvez modifier votre choix à tout moment dans les paramètres des cookies).",
                "Pour mesurer l’efficacité de nos publicités sur Facebook et Instagram et les montrer aux personnes susceptibles d’être intéressées, avec le pixel Meta, uniquement si vous autorisez les cookies publicitaires (consentement – vous pouvez modifier votre choix à tout moment dans les paramètres des cookies).",
                "Pour vendre et livrer les achats faits sur ce site (envoi du code du bon ou du kit, assistance, remboursements et litiges) (exécution d’un contrat), et pour conserver les documents de commande exigés par la loi (obligation légale).",
                "Pour comprendre si PetPrep est utile et comment les familles le découvrent : la réponse à « Comment avez-vous connu PetPrep ? », les ouvertures du tableau de bord et les réponses dans « Nous avons un vrai animal » (intérêt légitime ; la question est facultative et nous n’examinons les données que sous forme de totaux).",
                "Pour vous prévenir quand « Nous avons un vrai animal » sera disponible, si vous avez coché « Prévenez-moi quand ce sera disponible » (consentement – vous pouvez le retirer à tout moment dans l’application).",
                "Pour vous envoyer par e-mail les actualités, conseils et offres de PetPrep, si vous avez coché cette case en créant votre compte dans l’application ou activé cette option dans ses réglages (consentement – vous pouvez le retirer à tout moment dans l’application ou via le lien présent dans chaque message).",
                "Pour vous informer par e-mail au sujet du service : lorsque la période d’essai se termine bientôt ou est terminée, lorsque personne ne s’est occupé de l’animal depuis un moment et lorsque le défi est terminé. Nous envoyons ces e-mails depuis notre propre serveur ; ils peuvent contenir le nom de l’animal, mais jamais celui de l’enfant (intérêt légitime – vous pouvez les désactiver via le lien présent dans chacun de ces e-mails). Nous supprimons les copies envoyées au bout de 90 jours.",
              ],
            },
            {
              heading: "7. Enfants",
              paragraphs: [
                "Seul un parent ou un représentant légal peut créer un compte et ajouter un enfant. Le parent décide de ce que l’enfant peut faire et peut supprimer le profil de l’enfant à tout moment. Nous ne demandons jamais de coordonnées à un enfant, ne montrons jamais de publicité et ne permettons jamais de contact avec des inconnus.",
                "Le titulaire du compte peut aussi créer un profil de soins pour lui-même ou pour un autre adulte de la famille – par exemple pour vérifier si une race lui convient avant de l’acheter ou de l’adopter. Les mêmes règles et les mêmes données minimales s’appliquent à ce profil ; toutes les protections conçues pour les enfants s’y appliquent également.",
              ],
            },
            {
              heading: "8. Images et vidéos générées par IA",
              paragraphs: [
                "La photo et les courtes vidéos de chaque animal sont créées par un service d’IA uniquement à partir d’une description de l’animal (race, pelage, marques, etc.). Cette description ne contient jamais de noms ni aucune information sur votre famille. Les médias finalisés sont stockés sur des serveurs loués en Allemagne (Hetzner, UE) et affichés via des liens à durée de vie limitée.",
              ],
            },
            {
              heading: "9. Prestataires de services",
              items: [
                "Hébergement : Hetzner Online (serveurs dans l’UE).",
                "Génération d’images et de vidéos par IA : fal.ai (ne reçoit que la description de l’animal).",
                "Notifications push : Apple Push Notification service et Firebase Cloud Messaging via Expo ; le titre d’une notification peut être le nom de l’animal, si vous lui en avez donné un, mais les notifications ne contiennent jamais le nom de l’enfant.",
                "Achats : Apple App Store et Google Play ; gestion des achats via RevenueCat (reçoit l’identifiant interne du compte parent et les données de l’achat, jamais les données de l’enfant).",
                "E-mails d’actualités de PetPrep : Klaviyo. Uniquement pour les personnes qui ont accepté l’accès anticipé ou les actualités, sur ce site web ou dans l’application, il reçoit l’adresse e-mail, la langue, ainsi que la date et la provenance du consentement ; pour les inscriptions sur le site, également la page et, si vous les avez choisis, l’animal et la race. Si cette personne a aussi un compte parent, il reçoit la date d’inscription, si la famille a un chien ou un chat dans l’application et si elle a utilisé la période d’essai, effectué un achat ou utilisé un bon. Il ne reçoit jamais les données d’un enfant ni aucun nom. Les parents qui n’ont pas accepté les actualités ne sont pas transmis à Klaviyo.",
                "Consentement aux cookies du site web : Kockica (enregistre votre choix de consentement).",
                "Mesure d’audience du site web : Google Analytics 4 de Google Ireland Ltd., uniquement avec votre consentement ; Google Analytics 4 n’enregistre pas les adresses IP.",
                "Mesure de nos publicités : pixel Meta de Meta Platforms Ireland Ltd., uniquement si vous autorisez les cookies publicitaires. Meta reçoit l’adresse de la page consultée, des données techniques sur votre navigateur et votre appareil, votre adresse IP et des identifiants de cookies, ainsi que le fait que vous avez appuyé sur un bouton de boutique d’applications, commencé un achat ou laissé votre e-mail (jamais l’adresse e-mail elle-même). Il ne fonctionne pas sur nos pages destinées aux enfants. Meta et nous sommes responsables conjoints de la collecte de ces données et de leur transmission à Meta ; la suite du traitement est décrite dans la [politique de confidentialité de Meta](https://www.facebook.com/privacy/policy/).",
                "Gestion des balises du site web : Google Tag Manager de Google Ireland Ltd. ; ne dépose lui-même aucun cookie, et les balises qu’il charge respectent votre consentement.",
                "Vidéos intégrées : YouTube de Google Ireland Ltd. (youtube-nocookie.com), chargées seulement après que vous avez lancé la lecture et autorisé les cookies publicitaires.",
                "Paiements sur ce site : Stripe (Managed Payments). Le vendeur est Link, un service de Stripe : il facture la TVA, envoie le reçu et la facture et traite les questions de paiement et les litiges ; votre relevé indique LINK.COM*. Les paiements sont traités par Stripe Technology Europe Ltd. (Irlande) ou une autre société Stripe. Pour les données saisies lors du paiement, la [politique de confidentialité de Stripe](https://stripe.com/privacy) s’applique également ; Stripe peut transférer des données hors de l’UE avec ses propres garanties. Le compte Stripe utilisé pour ces ventes est détenu par {distributor}, qui vend pour le compte de {company}.",
                "E-mails de commande (code du bon, liens du kit) et de compte (codes de confirmation de l’adresse e-mail et de mot de passe) : envoyés depuis notre propre serveur de messagerie.",
                "Transferts hors de l’UE : certains de ces prestataires (Apple, Google, Meta, Expo, RevenueCat, Klaviyo, Stripe) peuvent aussi traiter des données aux États-Unis. Ces transferts reposent sur le cadre de protection des données UE-États-Unis (Data Privacy Framework) lorsque le prestataire est certifié et, à défaut, sur les clauses contractuelles types approuvées par la Commission européenne. Pour en savoir plus, écrivez à {privacyEmail}.",
              ],
            },
            {
              heading: "10. Durée de conservation des données",
              paragraphs: [
                "Nous conservons vos données tant que votre compte existe. Lorsque vous supprimez le profil d’un enfant ou votre compte dans l’application, les données sont supprimées immédiatement et ne peuvent pas être restaurées ; elles disparaissent automatiquement de nos sauvegardes chiffrées dans un délai de 35 jours au plus tard. Les enregistrements que la loi nous oblige à conserver (par exemple pour les achats) sont conservés pendant la durée légale requise. Les rapports d’erreur de l’application sont supprimés automatiquement au bout de 30 jours.",
                "Les commandes passées sur le site (la commande ainsi que l’adresse e-mail, le nom et le pays de l’acheteur) sont conservées tant que nous en avons besoin pour la livraison, l’assistance, les remboursements et les litiges, et aussi longtemps que les règles comptables et fiscales l’exigent. Les ouvertures du tableau de bord sont supprimées après 400 jours. Les réponses à « Comment avez-vous connu PetPrep ? » et dans « Nous avons un vrai animal » sont conservées tant que votre compte existe ; l’adresse e-mail pour la notification est supprimée dès que vous la retirez ou supprimez votre compte.",
              ],
            },
            {
              heading: "11. Vos droits",
              paragraphs: [
                "Vous avez le droit d’accéder à vos données, de les rectifier, de les exporter et de les supprimer, de vous opposer à leur traitement et d’en demander la limitation, ainsi que d’introduire une réclamation auprès d’une autorité de contrôle – en Slovénie, le Commissaire à l’information (Informacijski pooblaščenec). Dans l’application, vous pouvez exporter toutes les données de votre famille dans un fichier (Control → Account → Export my data – « Exporter mes données ») et supprimer le profil d’un enfant ou tout votre compte. Pour toute autre demande, écrivez à {privacyEmail}. Vous avez également le droit de recevoir vos données dans un format lisible par machine et vous pouvez retirer tout consentement à tout moment, sans que cela affecte le traitement antérieur au retrait. Nous répondons aux demandes dans un délai d’un mois. Un compte nécessite un nom et une adresse e-mail ; tout le reste est facultatif. Nous ne prenons aucune décision automatisée produisant des effets juridiques ou d’importance comparable pour vous ou votre enfant.",
              ],
            },
            {
              heading: "12. Sécurité",
              paragraphs: [
                "Les mots de passe et les codes sont stockés sous forme de hachage, les connexions sont chiffrées, les mises à jour en direct ne sont transmises qu’aux membres de votre famille et les médias générés par IA sont vérifiés avant d’apparaître sur l’écran d’un enfant.",
              ],
            },
            {
              heading: "13. Modifications",
              paragraphs: ["Nous vous informerons dans l’application des modifications importantes avant leur entrée en vigueur. La date indiquée en haut de la page correspond à la dernière version."],
            },
            {
              heading: "14. Services d’API YouTube",
              paragraphs: [
                "PetPrep publie ses propres vidéos courtes sur sa propre chaîne YouTube (@petprep-si) à l’aide d’un outil interne qui utilise les services d’API YouTube. L’outil se connecte uniquement à notre chaîne, avec notre propre compte Google. Il ne demande jamais aux visiteurs de ce site ni aux utilisateurs de l’application de se connecter avec Google, et il n’accède à aucune donnée des utilisateurs de YouTube, ne la collecte, ne la conserve ni ne la partage.",
                "Lorsque vous regardez nos vidéos sur YouTube ou intégrées à ce site, les [conditions d’utilisation de YouTube](https://www.youtube.com/t/terms) s’appliquent, et Google traite les données comme décrit dans les [règles de confidentialité de Google](https://policies.google.com/privacy).",
                "Les seules données que l’outil conserve concernent nos propres mises en ligne : identifiant de la vidéo, titre et heure de mise en ligne. L’autorisation donnée à l’outil peut être révoquée à tout moment sur la [page des paramètres de sécurité Google](https://security.google.com/settings/security/permissions) ; après la révocation, nous supprimons les jetons d’autorisation enregistrés dans un délai de 7 jours.",
              ],
            },
          ],
        },
        {
          type: "cookies",
          heading: "15. Cookies",
          paragraphs: [
            "Les cookies nécessaires assurent le fonctionnement du site web et mémorisent votre choix de consentement. Tous les autres cookies ne sont déposés que si vous les autorisez dans le bandeau, par catégorie : fonctionnels (fonctions supplémentaires), analytiques (Google Analytics : pages consultées) et publicitaires (pixel Meta, qui mesure nos publicités sur Facebook et Instagram, et vidéos YouTube intégrées sur certaines pages ; nous ne diffusons pas de publicité sur ce site web). Google Tag Manager ne dépose lui-même aucun cookie, et chaque balise qu’il charge respecte votre choix. Vous pouvez modifier ou retirer votre choix à tout moment.",
            "Visiteurs des États-Unis : partout où cette politique indique que les cookies analytiques ou publicitaires ne sont déposés qu’avec votre consentement, une règle différente s’applique si le fuseau horaire de votre navigateur se trouve aux États-Unis. Nous n’y affichons pas le bandeau et ces cookies sont activés dès le départ, sauf sur nos pages pour enfants, où Google Analytics, Google Tag Manager et le pixel Meta ne fonctionnent pas. Vous pouvez les désactiver à tout moment dans les paramètres des cookies, en bas de chaque page. Si vous les désactivez, nous le mémorisons jusqu’à 400 jours dans un cookie nécessaire (petprep_cookie_optout). Si votre navigateur envoie le signal Global Privacy Control, nous le traitons comme un refus et ne les activons pas. Nous lisons le fuseau horaire uniquement dans votre navigateur ; nous ne le conservons pas et ne l’envoyons à personne à cette fin.",
            "Le tableau ci-dessous est généré automatiquement par le bandeau de consentement à partir de ce qu’il détecte sur ce site web : il indique donc les cookies que nous utilisons réellement.",
            "Stockage de session de cet onglet : à votre arrivée, le site mémorise dans le stockage de session de l’onglet (clé petprep.utm) les paramètres utm_* du lien par lequel vous êtes arrivé et le nom d’hôte du premier autre site d’où vous venez. Ce n’est pas un cookie, il reste dans votre navigateur, il est supprimé à la fermeture de l’onglet et ne nous est envoyé que si vous envoyez un formulaire d’e-mail et donnez votre consentement, afin que nous voyions de quelle campagne vient l’inscription.",
            "Stockage local de ce navigateur : lorsque vous fermez le bandeau ou la fenêtre d’inscription à l’application, ou que vous laissez votre e-mail dans un formulaire d’accès anticipé, le site le note dans le stockage local de votre navigateur (clé petprep.prompt : l’heure de fermeture et le fait qu’une inscription a été faite ; aucune adresse e-mail ni identifiant) afin de ne plus vous le demander. Ce n’est pas un cookie, il reste dans votre navigateur et ne nous est jamais envoyé. Si vous choisissez une ville dans la liste des salons de toilettage, le site la mémorise de la même façon (clé petprep.groomerTown).",
          ],
          settings: "Modifier les paramètres des cookies",
          fallback: "La liste des cookies se charge avec le bandeau de consentement. Si vous ne la voyez pas, autorisez les scripts sur cette page ou écrivez à {privacyEmail}.",
        },
      ],
    },
    terms: {
      navLabel: "Conditions d’utilisation",
      meta: {
        title: "Conditions d’utilisation – PetPrep",
        description:
          "Les conditions d’utilisation de l’application et du site web PetPrep : comptes et profils d’enfants, Challenge de 12 semaines et certificat, achats et remboursements, contenus générés par IA, mode adapté, usage loyal, suppression et droit applicable.",
      },
      eyebrow: "Mentions légales",
      title: "Conditions d’utilisation",
      lead: "Traduction – seule la version anglaise fait foi. Les règles d’utilisation de PetPrep, écrites pour être lues.",
      blocks: [
        {
          type: "legal",
          sections: [
            {
              heading: "1. Le service",
              paragraphs: [
                "PetPrep est fourni par {company}, {address} ; {companyIds} – la même entreprise que le responsable du traitement désigné dans la politique de confidentialité. Les présentes conditions s’appliquent à l’application PetPrep et au site web petprep.si.",
                "Dans l’App Store et Google Play, l’application PetPrep est distribuée au nom et pour le compte de {company} par {distributor}, {distributorAddress} ; {distributorIds}, c’est pourquoi la boutique l’indique comme vendeur. Les paiements sont traités par Apple et Google. {company} est responsable du service, de son contenu, de son fonctionnement et de l’assistance aux utilisateurs.",
                "PetPrep est une simulation de soins pour un animal de compagnie. Elle aide les familles et les particuliers à savoir s’ils sont prêts à s’occuper d’un vrai animal – les enfants, ainsi que les adultes qui veulent vérifier si une race leur convient avant de l’acheter ou de l’adopter. Il s’agit d’un outil éducatif, qui ne remplace ni l’avis d’un vétérinaire ni aucun autre conseil professionnel.",
              ],
            },
            {
              heading: "2. Comptes, profils et enfants",
              items: [
                "Les comptes sont créés par des adultes : parents, représentants légaux ou adultes qui utilisent PetPrep pour eux-mêmes. En vous inscrivant, vous acceptez les présentes conditions et la politique de confidentialité.",
                "Les personnes qui s’occupent de l’animal (enfants ou adultes) le font à partir d’un profil de soins créé par le titulaire du compte, qui peut aussi en créer un pour lui-même. Un profil ne nécessite qu’un surnom et, facultativement, une année de naissance – nous n’avons besoin de rien d’autre concernant un enfant : merci de ne saisir aucune autre information à son sujet dans l’application.",
                "Un enfant se connecte avec un code à 6 chiffres (PIN) que vous créez dans votre application. Le code a une courte durée de validité et ne fonctionne qu’une fois ; ne le donnez qu’à l’enfant auquel il est destiné.",
                "En tant que parent ou représentant légal, vous êtes responsable de l’utilisation de PetPrep par votre enfant : de savoir si elle lui convient, du temps qu’il y consacre et de sa sécurité pendant les promenades (par exemple dans la circulation). Vous pouvez arrêter le jeu pour n’importe quel animal à tout moment.",
                "Vous pouvez inviter un autre parent dans la famille avec un code d’invitation ; tous deux voient l’ensemble des données de la famille et tous deux peuvent arrêter le jeu.",
                "Fournissez des informations exactes et protégez votre mot de passe, vos codes et vos appareils.",
              ],
            },
            {
              heading: "3. Le Challenge de 12 semaines, le Care Score et le certificat",
              items: [
                "Le Challenge dure 12 semaines (84 jours de programme) et commence avec l’achat ou, pour un animal avec la semaine gratuite, à sa naissance (lors de la signature du contrat) ; la semaine gratuite compte dans les 12 semaines. La fin est propre à chaque personne qui s’occupe de l’animal. Le temps pendant lequel le jeu attend un paiement ne compte pas dans les 12 semaines. Si vous passez un animal gratuit au Challenge, les 12 semaines commencent avec l’achat ; l’âge de l’animal n’est pas remis à zéro, et les jours avant l’achat restent visibles dans l’historique, marqués « avant le Challenge », mais ne comptent ni dans les 12 semaines, ni dans le Care Score, ni pour le certificat.",
                "Le Care Score (0–100) indique la part des routines attendues (nourriture, eau, nettoyage, promenade, séance d’éducation) que la personne qui s’occupe de l’animal a effectuées elle-même ; chaque maladie de l’animal le fait baisser. Le temps pendant lequel le jeu est arrêté ou l’animal est chez le vétérinaire, ainsi que les heures calmes, ne comptent jamais contre elle.",
                "Après 12 semaines, un score final est enregistré et ne change plus ; les soins prodigués après le Challenge ne l’affectent pas. Avec un score de 70 ou plus, vous pouvez créer un certificat de responsabilité (PDF) dans l’application ; en dessous de 70, vous recevez un bilan du Challenge.",
                "Si la nourriture, l’eau ou la propreté reste à 0 % pendant 24 heures, l’animal est « confié au refuge » (fin de partie). La partie avec cet animal se termine, il n’y a pas de certificat et vous recevez un bilan du Challenge.",
                "Le Care Score et le certificat montrent uniquement comment la personne qui s’en occupe a pris soin d’un animal simulé dans l’application. Ils ne garantissent pas qu’un enfant, ou qui que ce soit, est prêt pour un vrai animal, ne constituent pas une évaluation professionnelle et ne remplacent ni votre propre jugement ni les conseils d’un vétérinaire, d’un éleveur ou d’un refuge. La décision concernant un vrai animal vous appartient toujours.",
                "Les règles du jeu (repas, promenades et soins selon la race et l’âge) sont simplifiées et fondées sur des sources publiques. Elles ne constituent pas un conseil vétérinaire ; pour la santé et les soins d’un vrai animal, adressez-vous à un vétérinaire.",
              ],
            },
            {
              heading: "4. Fonctionnalités gratuites et payantes, achats et remboursements",
              items: [
                "Le premier nouvel animal d’une famille reçoit une semaine gratuite : le Challenge complet pendant 7 jours à partir de sa naissance, avec toutes les images et vidéos, sans données de paiement et sans prélèvement automatique. Il y a une semaine gratuite par famille. Si personne n’achète le Challenge, l’animal dort après les 7 jours : ses besoins s’arrêtent et rien n’est perdu, jusqu’à ce qu’un parent achète le Challenge et que le même animal continue. Les chiens croisés et les chats domestiques créés gratuitement avant l’introduction de la semaine gratuite restent gratuits : un animal gratuit n’a ni programme de 12 semaines ni certificat ; le parent voit l’historique des 7 derniers jours, et l’animal dispose d’un ensemble de base d’images et de vidéos.",
                "Le PetPrep Challenge de 12 semaines est un achat unique, pas un abonnement (49,99 € en Slovénie ; la boutique affiche le prix de votre pays). Dans la version actuelle de l’application, vous pouvez le choisir avec n’importe quelle race, y compris le chien croisé et le chat domestique. Un achat correspond à un Challenge pour un animal ; chaque nouveau Challenge avec un nouvel animal est un nouvel achat. Les frères et sœurs qui s’occupent du même animal paient une seule fois.",
                "Un parent peut faire passer au Challenge un chien croisé ou un chat domestique gratuit dont quelqu’un s’occupe déjà, au même prix et avec le même animal. Ce n’est pas possible après une fin de partie, ni pour les chiens croisés créés dans une première version de l’application ; l’application l’indique le cas échéant. Un animal du Challenge (y compris un animal passé au Challenge et un chien croisé ou un chat domestique choisi pour le Challenge) ne peut pas être remis dans la formule gratuite ; seul un remboursement y ramène un chien croisé ou un chat domestique (voir ci-dessous).",
                "Un parent achète dans sa propre application via l’App Store ou Google Play ; il n’y a aucun achat dans l’application de l’enfant. La boutique traite le paiement selon ses propres conditions.",
                "Vous pouvez créer un animal de Challenge avant de l’acheter. Tant que le Challenge n’est pas payé, le jeu est en pause : l’animal attend en sécurité, ses besoins ne baissent pas et rien ne se dégrade. Une fois l’achat effectué, le jeu reprend là où il s’était arrêté.",
                "Les remboursements sont gérés par l’App Store et Google Play selon leurs propres règles ; demandez-les au store où vous avez acheté. Si le store rembourse un achat avant la fin du Challenge, le jeu de cet animal est de nouveau mis en pause. Les images et vidéos créées après l’achat restent. Un chien croisé ou un chat domestique qui était gratuit avant l’achat n’est pas mis en pause mais revient à la formule gratuite : le Challenge se termine sans certificat, les règles de la formule gratuite s’appliquent de nouveau et l’animal affiche de nouveau son ensemble de base d’images et de vidéos. Si vous rachetez plus tard le Challenge pour cet animal, de nouvelles 12 semaines commencent avec le nouvel achat.",
                "Après une fin de partie (refuge), un achat ne débloque pas l’animal ; un nouveau Challenge signifie un nouvel animal et un nouvel achat.",
                "Souhaits (objets pour l’animal, lorsqu’ils seront disponibles) : un enfant peut en demander, mais seul un parent peut les acheter, dans sa propre application. Un objet acheté appartient à l’animal pour lequel il a été acheté et est purement esthétique – il n’a aucun effet sur le jeu, le score ou le certificat. Après une fin de partie ou la suppression de l’animal, l’achat reste consommé et n’est pas remboursé. Si la boutique rembourse l’achat, l’objet (pour les friandises, les friandises non utilisées) est retiré.",
                "Si vous supprimez un animal, un enfant ou le compte alors qu’un Challenge acheté est encore en cours, l’achat reste consommé : il n’est pas transféré à un autre animal et la suppression ne vaut pas remboursement. L’application vous prévient d’abord et vous demande de confirmer.",
                "Chapitres (dès que nous les activons dans l’app ; d’abord uniquement pour les chiens arrivés chiots) : après le défi de 12 semaines, le même animal peut continuer avec le chapitre 2 « Ado » (8 semaines, 19,99 €), puis le chapitre 3 « Vieillesse » (6 semaines, 14,99 €) ; les prix sont ceux de la Slovénie, la boutique affiche le prix de votre pays. Chaque chapitre est un achat unique pour un animal, pas un abonnement. À la fin d’un chapitre, l’animal ne vieillit plus tant que vous n’achetez pas le suivant, et l’on peut continuer à s’en occuper. Le certificat d’un chapitre demande un Care Score d’au moins 70 et, pour le chapitre 2, les trois ordres d’ado. Votre enfant peut vous envoyer un souhait pour le chapitre suivant, mais seul un parent peut acheter ; les rappels se désactivent dans l’app. Si la boutique rembourse l’achat d’un chapitre, le chapitre se termine sans certificat.",
                "Sur petprep.si, vous pouvez acheter un bon cadeau pour le challenge de 12 semaines et le kit imprimable La Promesse de l’animal (PDF). Le paiement passe par Stripe Managed Payments : le vendeur est Link, un service de Stripe, qui facture la TVA, envoie le reçu et la facture et traite les questions de paiement et les litiges ; votre relevé indique LINK.COM*. Les conditions de paiement affichées lors du paiement s’appliquent aussi. {distributor} vend ces produits pour le compte de {company} ; {company} est responsable du bon, du code, du kit et de l’assistance.",
                "Bon cadeau : un bon correspond à un challenge de 12 semaines pour un animal, avec n’importe quelle espèce et race de l’application. Vous recevez le code sur la page après le paiement et par e-mail. Le bon est valable 12 mois à compter de l’achat. Un parent l’utilise sur petprep.si en se connectant à son compte PetPrep, puis attribue le challenge à un animal dans l’application ; les 12 semaines commencent alors. Un challenge activé n’expire pas.",
                "Remboursement d’un bon : un bon non utilisé peut être remboursé dans les 14 jours suivant l’achat ; écrivez à {helloEmail} avec le numéro de commande figurant dans l’e-mail. Un bon déjà utilisé n’est pas remboursé, sauf si la loi ou les conditions de Link vous donnent ce droit. Dans certains cas, Link peut rembourser un achat de sa propre initiative (dans les 60 jours). Après tout remboursement, le code ne fonctionne plus ; s’il avait déjà été utilisé, le challenge acheté est retiré comme décrit ci-dessus pour les remboursements. Vos droits légaux de consommateur ne sont pas affectés.",
                "La Promesse de l’animal : vous téléchargez les fichiers PDF via les liens de la page après le paiement et dans l’e-mail. Après un remboursement, les liens ne fonctionnent plus.",
                "Droit de rétractation : si vous êtes un consommateur dans l’Union européenne, vous pouvez vous rétracter d’un achat effectué sur ce site (le bon ou le kit « La Promesse de l’animal ») dans un délai de 14 jours, sans donner de motif. Écrivez à {helloEmail} avec le numéro de commande ou contactez l’assistance de Link. Pour les achats effectués dans l’App Store ou sur Google Play, demandez le remboursement à Apple ou à Google, qui y gèrent les paiements et les remboursements.",
                "Nous utilisons l’adresse e-mail de l’acheteur uniquement pour envoyer le code ou les liens du kit et pour l’assistance liée à la commande (politique de confidentialité, section 2).",
              ],
            },
            {
              heading: "5. Images et vidéos générées par IA",
              items: [
                "Les images et vidéos des animaux sont générées par intelligence artificielle (IA) uniquement à partir d’une description de l’animal (race, couleur, pelage, etc.), jamais à partir de données sur votre famille. Ce sont des illustrations d’un animal simulé, qui peuvent ne pas correspondre parfaitement à un animal réel ou à un standard de race.",
                "Lorsque nous les montrons publiquement, comme les portraits de races sur ce site web, elles sont signalées comme générées par IA.",
                "Une apparence n’est pas forcément unique : des animaux de la même race et de la même couleur peuvent partager les mêmes images et vidéos, et les animaux gratuits reçoivent l’une des apparences partagées de leur race. Un animal en semaine gratuite ou en Challenge payant dispose de plus de vidéos qu’un animal gratuit.",
                "Après la signature du contrat ou un achat, la préparation des images et des vidéos peut prendre quelques minutes ; pendant ce temps, l’application indique que l’animal se prépare et signale ce qui est encore en cours de préparation.",
                "Les informations sur les races présentées dans l’application et dans le registre des animaux de ce site web sont résumées à partir des sources publiques que nous citons et ne sont pas vérifiées par un vétérinaire.",
              ],
            },
            {
              heading: "6. Pas, données de santé et mode adapté",
              items: [
                "La promenade quotidienne compte les vrais pas de la personne qui s’occupe de l’animal. Si vous l’autorisez, l’application les lit dans Apple Santé ou Health Connect, en lecture seule (elle n’y écrit jamais rien), ou à partir du capteur de mouvement du téléphone. Les données que nous traitons sont décrites dans la politique de confidentialité (section 3).",
                "Le mode adapté s’adresse aux enfants qui utilisent un fauteuil roulant : la promenade compte alors les poussées de fauteuil roulant au lieu des pas. Vous pouvez l’utiliser si la fonctionnalité est disponible dans votre version de l’application. Un parent l’active pour un enfant donné ; l’activer vaut consentement et le désactiver retire ce consentement (politique de confidentialité, section 4).",
                "En mode adapté, un parent peut saisir des minutes de promenade pour l’enfant, pour le jour même uniquement. Vous êtes responsable de ces saisies : n’enregistrez que des promenades qui ont réellement eu lieu, car elles comptent pour le Care Score et le certificat.",
                "PetPrep n’utilise pas la localisation et ne signale aucun danger pendant une promenade ; la sécurité des promenades relève de votre responsabilité.",
              ],
            },
            {
              heading: "7. Notifications",
              paragraphs: [
                "Si vous les autorisez sur l’appareil, l’app envoie des notifications push : des rappels à la personne qui s’occupe de l’animal, des alertes aux parents lorsqu’un animal manque de nourriture, d’eau ou de propreté, et des nouvelles sur une maladie, la fin du jeu et la fin du Challenge. Le titre d’une notification peut être le nom de l’animal, si vous lui en avez donné un ; les notifications ne contiennent jamais le nom de l’enfant et ne sont pas envoyées pendant les heures calmes. Vous pouvez retirer l’autorisation à tout moment dans les réglages de l’appareil ; sans notifications, la personne qui s’occupe de l’animal peut manquer des routines, ce qui affecte le jeu et le score. Les parents reçoivent aussi des rappels sur la semaine gratuite (la veille de sa fin, à sa fin, 7 et 30 jours après) et, au plus une fois par animal gratuit, un rappel sur le Challenge lorsque quelqu’un s’en est occupé au moins 5 de ses 7 premiers jours.",
              ],
            },
            {
              heading: "8. Usage loyal",
              items: [
                "N’essayez pas de tricher sur le nombre de pas ou de poussées, de saisir des promenades qui n’ont pas eu lieu, d’accéder aux données d’autres familles, de faire de l’ingénierie inverse ou de perturber le service.",
                "Ne donnez pas aux animaux de noms offensants ou inappropriés, et ne saisissez pas de données personnelles sur un enfant que l’application ne demande pas.",
                "Nous pouvons limiter ou suspendre les comptes qui enfreignent ces règles ou mettent des enfants en danger, et nous pouvons supprimer un nom d’animal inapproprié.",
              ],
            },
            {
              heading: "9. Propriété intellectuelle",
              paragraphs: [
                "PetPrep, son logo, son design, son logiciel et ses contenus appartiennent à {company} ou à ses concédants de licence. Vous pouvez utiliser l’application, ainsi que les images, les vidéos et le certificat de votre animal, pour un usage personnel et non commercial au sein de votre famille – par exemple pour les partager avec vos proches.",
              ],
            },
            {
              heading: "10. Responsabilité",
              paragraphs: [
                "Nous nous efforçons de maintenir PetPrep disponible et exact, mais il dépend aussi de services de tiers (les boutiques d’applications, Apple Santé, Health Connect, les notifications push, le service d’IA) que nous ne contrôlons pas. Dans la mesure permise par la loi, nous ne sommes pas responsables des dommages indirects ni des décisions d’acheter ou d’adopter un vrai animal. Rien dans les présentes conditions ne limite les droits dont vous bénéficiez en tant que consommateur en vertu de dispositions légales impératives. Nous répondons de la conformité de l’application et des contenus numériques payants au contrat, comme l’exige le droit de la consommation ; si quelque chose ne fonctionne pas comme prévu, écrivez à {helloEmail}.",
              ],
            },
            {
              heading: "11. Suppression de votre compte et fin de l’utilisation",
              paragraphs: [
                "Vous pouvez supprimer le profil d’un enfant ou votre compte à tout moment dans l’application. La suppression est immédiate et définitive ; lorsque le dernier parent d’une famille supprime son compte, toute la famille est supprimée. Vous pouvez d’abord exporter vos données (Control → Account → Export my data – « Exporter mes données »). Ce qu’il advient des données est décrit dans la politique de confidentialité ; ce qu’il advient d’un achat est décrit à la section 4.",
              ],
            },
            {
              heading: "12. Modifications des présentes conditions",
              paragraphs: [
                "Nous mettons à jour ces conditions lorsque l’application ou la loi évolue. Nous vous informerons dans l’application des modifications importantes avant leur entrée en vigueur. La date indiquée en haut de la page correspond à la dernière version. Si vous n’acceptez pas une modification, vous pouvez supprimer votre compte à tout moment.",
              ],
            },
            {
              heading: "13. Droit applicable et litiges",
              paragraphs: [
                "Les présentes conditions sont régies par le droit de la République de Slovénie. Les consommateurs peuvent également se prévaloir des protections impératives du pays où ils résident. En cas de problème, écrivez d’abord à {helloEmail} et nous essaierons de le résoudre ensemble. Nous ne reconnaissons aucun organisme de règlement extrajudiciaire des litiges de consommation comme compétent pour les litiges avec nous. Cela n’affecte pas votre droit de saisir un tribunal.",
              ],
            },
            {
              heading: "14. Contact",
              paragraphs: [
                "Questions sur les présentes conditions : {termsEmail}. Prestataire du service : {company}, {address} ; {companyIds}. Questions de confidentialité : {privacyEmail}.",
              ],
            },
          ],
        },
      ],
    },
    childSafety: {
      navLabel: "Sécurité des enfants",
      meta: {
        title: "Sécurité des enfants – comment PetPrep protège les enfants",
        description:
          "Comment PetPrep protège les enfants : comptes créés par les parents, connexion par code sans e-mail, données minimales, ni publicité ni messagerie, aucun suivi de localisation, médias vérifiés.",
      },
      eyebrow: "Confiance",
      title: "Pensé pour les enfants dès la première ligne de code.",
      lead: "Traduction – seule la version anglaise fait foi. L’enfant est le principal utilisateur de PetPrep : la sécurité et la confidentialité sont donc des règles du produit, pas des réglages.",
      blocks: [
        {
          type: "cards",
          heading: "Nos standards",
          columns: 2,
          items: [
            { title: "Les parents créent chaque compte", text: "Les enfants ne peuvent pas s’inscrire seuls. Un parent ajoute l’enfant et génère un code de connexion à usage unique valable 15 minutes." },
            { title: "Ni e-mail ni mot de passe pour les enfants", text: "L’enfant se connecte avec le code du parent. Un code erroné, expiré ou déjà utilisé reçoit toujours la même réponse : personne ne peut ainsi deviner quels enfants existent." },
            { title: "Données minimales", text: "Un surnom et, facultativement, une année de naissance. Ni nom de famille, ni date de naissance, ni photo de l’enfant." },
            { title: "Ni publicité, ni messagerie, ni inconnus", text: "Il n’y a aucune publicité et aucun moyen de contacter d’autres utilisateurs." },
            { title: "Aucun suivi de localisation", text: "Les promenades comptent uniquement les pas – depuis Apple Santé ou Health Connect (avec votre autorisation, en lecture seule) ou depuis le capteur de mouvement du téléphone. Le GPS n’est pas utilisé." },
            { title: "Mises à jour en direct privées", text: "Les mises à jour en temps réel n’atteignent que les enfants qui s’occupent de cet animal et les parents de la même famille." },
            { title: "Médias vérifiés", text: "Seules les images et vidéos produites pour PetPrep et vérifiées par notre serveur sont affichées, depuis notre stockage dans l’UE." },
            { title: "Pas de nom d’enfant dans les notifications", text: "Les notifications n’incluent jamais le nom de l’enfant, car elles peuvent s’afficher sur l’écran verrouillé. Seul le nom de l’animal, si vous lui en avez donné un, peut apparaître comme titre." },
          ],
        },
        {
          type: "list",
          heading: "Les parents gardent la main",
          items: [
            "Des heures calmes pour l’école et le sommeil, sans notifications.",
            "Un bouton pause qui verrouille l’écran de l’enfant en direct.",
            "Déconnexion d’un enfant de tous ses appareils en une seule fois.",
            "Export ou suppression instantanée de toutes les données depuis l’application.",
          ],
        },
        { type: "callout", title: "Signaler un problème", text: "Si quelque chose dans PetPrep vous inquiète, écrivez-nous : nous vous répondrons en priorité.", tone: "dark" },
        { type: "contact" },
      ],
    },
    accessibility: {
      navLabel: "Accessibilité",
      meta: {
        title: "Accessibilité – PetPrep pour chaque enfant",
        description:
          "Comment PetPrep s’adapte aux enfants pour qui les balayages sont difficiles, qui utilisent VoiceOver ou TalkBack ou qui préfèrent moins d’animations – avec les mêmes règles et les mêmes points pour tous.",
      },
      eyebrow: "Confiance",
      title: "Chaque enfant peut s’occuper de son animal.",
      lead: "Certains enfants ont du mal avec les gestes de balayage, utilisent un lecteur d’écran ou préfèrent moins d’animations à l’écran. PetPrep s’adapte à eux – avec les mêmes règles, les mêmes points et le même certificat que pour tous les autres.",
      blocks: [
        {
          type: "cards",
          heading: "Dans l’application",
          columns: 3,
          items: [
            { title: "Gestes simplifiés", text: "Au lieu de balayer, l’enfant garde le doigt appuyé ou appuie sur un bouton – dans tous les jeux à balayage : le brossage, la canne à plumes, le changement de litière et le lancer de balle. Un parent l’active pour chaque enfant dans l’espace parent." },
            { title: "Lecteurs d’écran", text: "Quand VoiceOver ou TalkBack est activé, les jeux passent d’eux-mêmes à l’appui prolongé. L’en-tête de l’animal lit à voix haute tout ce qui le concerne, et chaque étape des jeux de soins est un bouton à part entière." },
            { title: "Moins d’animations", text: "Quand le téléphone est réglé pour réduire les animations, les boutons qui pulsent et Curio qui se balance restent immobiles." },
          ],
        },
        {
          type: "cards",
          heading: "Avec la prochaine mise à jour de l’application",
          items: [
            { title: "Promenades en fauteuil roulant", text: "En mode adapté, les poussées de fauteuil roulant comptent exactement comme des pas – une poussée vaut un pas. Un parent peut aussi saisir les minutes de promenade du jour, pour que l’enfant n’ait rien à faire de plus. Un parent l’active pour chaque enfant, et le désactiver retire la mention de l’historique." },
          ],
        },
        { type: "callout", title: "Le même Challenge pour tous", text: "Les adaptations changent la façon dont un enfant joue, jamais ce qui compte. Les scores, les horaires et le certificat de responsabilité fonctionnent exactement de la même manière. Nous ne demandons jamais pourquoi un enfant a besoin d’une adaptation.", tone: "mint" },
        { type: "callout", title: "Quelque chose ne fonctionne pas pour votre enfant ?", text: "Dites-nous ce qui l’a gêné et nous examinerons la question.", tone: "dark" },
        { type: "contact" },
      ],
    },
    deleteAccount: {
      navLabel: "Supprimer le compte",
      meta: {
        title: "Supprimer votre compte PetPrep et vos données",
        description:
          "Comment supprimer votre compte PetPrep dans l’application ou par e-mail, quelles données sont supprimées, ce qui est conservé et pendant combien de temps.",
      },
      eyebrow: "Confiance",
      title: "Supprimer votre compte PetPrep",
      lead: "Traduction – seule la version anglaise fait foi. Vous pouvez supprimer votre compte et les données de votre famille à tout moment – instantanément dans l’application, ou par e-mail si vous n’avez plus l’application.",
      blocks: [
        {
          type: "steps",
          heading: "Supprimer votre compte dans l’application (instantané)",
          items: [
            { title: "Connectez-vous en tant que parent", text: "Ouvrez PetPrep, appuyez sur « I’m a parent » (« Je suis un parent ») et connectez-vous." },
            { title: "Ouvrez votre compte", text: "Allez dans Controls → Account. Facultatif : appuyez d’abord sur « Export my data » (« Exporter mes données ») pour en garder une copie." },
            { title: "Supprimez", text: "Appuyez sur « Delete account » (« Supprimer le compte »), confirmez avec votre mot de passe (ou votre connexion Google / Apple) et saisissez DELETE, puis appuyez sur « Delete for good » (« Supprimer définitivement »)." },
            { title: "C’est fait", text: "La suppression est immédiate et irréversible. Tous vos appareils et ceux de vos enfants sont déconnectés." },
          ],
        },
        {
          type: "prose",
          heading: "Vous n’avez plus l’application ? Demandez la suppression par e-mail",
          paragraphs: [
            "Écrivez à [privacy@petprep.si](mailto:privacy@petprep.si) depuis l’adresse e-mail de votre compte parent PetPrep, avec pour objet « Delete my account » (« Supprimer mon compte »). Nous vérifions que la demande provient bien du titulaire du compte, supprimons le compte dans un délai d’un mois au plus tard (généralement en quelques jours), puis vous le confirmons par e-mail.",
            "Pour supprimer uniquement le profil d’un enfant, connectez-vous en tant que parent et ouvrez l’enfant dans Controls → Children → Delete profile.",
          ],
        },
        {
          type: "table",
          heading: "Ce qui est supprimé et ce qui est conservé",
          head: ["Données", "Ce qui se passe"],
          rows: [
            ["Votre compte parent (nom, e-mail, mot de passe, lien de connexion Google / Apple)", "Supprimé immédiatement"],
            ["Si vous êtes le seul parent de la famille : profils des enfants (surnom, année de naissance), animaux, images et vidéos IA, contrats et signatures, journal des soins, Care Scores, certificats, nombres de pas, heures calmes, codes de connexion", "Supprimés immédiatement"],
            ["Si un autre parent reste dans la famille", "Seul votre compte est supprimé ; la famille reste avec l’autre parent"],
            ["Appareils et jetons de notification", "Déconnectés et supprimés immédiatement"],
            ["Enregistrements d’achat (produit, date, identifiant de transaction de la boutique, identifiant d’achat anonyme – ni nom ni e-mail)", "Conservés aussi longtemps que l’exige la législation comptable et fiscale, sans plus aucun lien avec votre famille"],
            ["Enregistrements des coûts d’IA", "Conservés à des fins comptables, sans aucun lien avec vous, vos enfants ou vos animaux"],
            ["Sauvegardes chiffrées", "Effacées automatiquement dans un délai de 35 jours"],
          ],
          note: "Les achats eux-mêmes sont gérés par l’App Store et Google Play ; leurs enregistrements sont conservés par Apple et Google selon leurs propres règles. Un Challenge acheté mais non terminé n’est pas remboursé lorsque vous supprimez le compte.",
        },
        { type: "callout", title: "Des questions ?", text: "Écrivez à privacy@petprep.si. Vous trouverez tous les détails dans notre politique de confidentialité.", tone: "dark" },
      ],
    },
    animals: {
      meta: {
        title: "Registre des animaux PetPrep – espèces et races, avec leurs sources",
        description:
          "Les chiens, les chats et leurs races : ce dont chacun a besoin, à qui il convient et comment PetPrep le simule. Recherchez et comparez les races ; chaque information renvoie à sa source.",
      },
      navLabel: "Animaux",
      eyebrow: "Registre des animaux",
      title: "Connaître l’animal avant qu’il n’arrive à la maison.",
      lead:
        "Ce dont chaque espèce et chaque race de PetPrep a vraiment besoin – d’après les clubs de race, les registres félins, les associations vétérinaires caritatives et les études, chaque source étant indiquée par un lien. Avec, en plus, les règles que PetPrep utilise pour le simuler.",
      blocks: [{ type: "animalsHub" }],
    },
    about: {
      meta: {
        title: "À propos de PetPrep – l’entreprise, le fondateur et l’origine de nos informations sur les animaux",
        description:
          "Qui fait PetPrep : son fondateur David Tacer, notre mission, et la façon dont le registre des animaux source et vérifie ses informations.",
      },
      navLabel: "À propos",
      eyebrow: "À propos",
      title: "Qui fait PetPrep.",
      lead: "PetPrep est conçu à Maribor, en Slovénie, par une petite entreprise de logiciels. Cette page explique qui nous sommes, pourquoi nous construisons PetPrep et comment nous décidons de ce que l’application et le registre des animaux disent des animaux.",
      blocks: [
        {
          type: "letter",
          id: "founder",
          heading: "Pourquoi j’ai créé PetPrep",
          paragraphs: [
            "Toja, notre chienne carlin, est morte en juillet 2026. Elle avait 16 ans. La plupart du temps, c’est moi qui m’occupais d’elle. Aujourd’hui, nos enfants veulent un nouvel animal.",
            "On essaie une voiture avant de l’acheter. Un chien, jamais.",
            "Je crée des logiciels. Alors, au lieu de dire oui ou non, je leur ai créé un test : 12 semaines à s’occuper d’un animal avant l’arrivée du vrai.",
            "À la maison, ça a vite pris. Un ami de mes enfants, en visite, a dit : « On pourrait aller promener ton animal. » C’est devenu notre hashtag : [#walkyourpet](page:walkyourpet). Un matin à 8 h, l’un des enfants mettait ses chaussures. J’ai demandé : « Tu vas où ? » « Me promener. Avec le chien. » Nous n’avons pas de chien. Le chien vit dans le téléphone. Les pas sont réels.",
            "La prochaine fois qu’un enfant vous dit « Promis », répondez : « Montre-moi. Douze semaines. »",
          ],
          signature: "David Tacer",
          role: "Fondateur de PetPrep",
          photo: { src: "/team/david-tacer.webp", alt: "David Tacer, fondateur de PetPrep" },
        },
        {
          type: "memorial",
          id: "toja",
          heading: "En souvenir de Toja",
          paragraphs: [
            "Chère Toja,",
            "tu es arrivée comme une petite boule de poils qui s’est endormie sur un coussin. Tu es restée 16 ans. Merci pour chaque promenade et chaque matin.",
            "Un chien, ce n’est pas pour un été, c’est pour la vie. C’est toi qui nous l’as appris. Grâce à toi, nous savons ce que veut dire promettre à un chien de prendre soin de lui.",
            "Tu nous manques ❤️",
          ],
          photos: [
            { src: "/team/toja-puppy.webp", alt: "Toja chiot, endormie sur un coussin", caption: "Chiot" },
            { src: "/team/toja-leaves.webp", alt: "Toja debout dans les feuilles d’automne, la gueule ouverte", caption: "Dans les feuilles d’automne" },
            { src: "/team/toja-david.webp", alt: "David et Toja assis côte à côte au soleil", caption: "Ensemble", wide: true },
            { src: "/team/toja-old.webp", alt: "Toja, une carline au poil gris, dans son panier", caption: "À 16 ans" },
          ],
        },
        {
          type: "prose",
          id: "company",
          heading: "L’entreprise",
          paragraphs: [
            "PetPrep est fourni par PetPrep d.o.o., une société de développement et d’édition de logiciels (société à responsabilité limitée) dont le siège est à Maribor, en Slovénie. Cette même entreprise exploite ce site web et l’application PetPrep, et elle est responsable du traitement des données personnelles (voir la [politique de confidentialité](page:privacy)).",
          ],
        },
        { type: "company" },
        {
          type: "prose",
          id: "mission",
          heading: "Notre mission",
          paragraphs: [
            "Toutes les familles ont déjà entendu « Promis, je m’en occuperai. » PetPrep transforme cette promesse en preuve : pendant 12 semaines, un enfant – ou un adulte qui rêve d’une race en particulier – s’occupe d’un animal virtuel généré par IA, plus vrai que nature, avec les besoins quotidiens d’un vrai animal, et le parent voit chaque jour si les soins tiennent la distance.",
            "Échouer à la simulation est aussi un bon résultat : la famille le découvre avant qu’un vrai animal n’en souffre, et avant de s’engager pour des années de soins et de dépenses. Et quand un vrai animal arrive à la maison, nous voulons que PetPrep reste utile pendant toute sa vie.",
          ],
        },
        {
          type: "list",
          id: "methodologie",
          heading: "Comment le registre des animaux est construit",
          intro: "Le [registre des animaux](page:animals) et l’application utilisent les mêmes données. Ces règles déterminent ce qu’il peut affirmer :",
          items: [
            "Chaque information cite sa source et renvoie vers elle. Les sources sont classées selon leur niveau de fiabilité : A – standards de race, articles évalués par des pairs et recommandations d’associations vétérinaires ; B – pages de conseils d’hôpitaux vétérinaires, d’universités et d’associations nationales de protection animale ; C – synthèses secondaires (encyclopédies, articles de presse), utilisées uniquement en complément d’une source A ou B.",
            "Seules les informations appuyées sur une source sont présentées comme des faits. Une valeur qu’aucune source n’étaye n’est pas publiée. Lorsque les sources divergent, chacune est présentée avec sa propre valeur.",
            "Les règles du jeu ne sont pas des conseils vétérinaires. Lorsque le jeu a besoin d’un chiffre que les sources ne donnent pas précisément (par exemple un objectif de pas quotidien), PetPrep le fixe à partir des sources et ne l’affiche que sous « Comment PetPrep le simule », en le signalant comme règle du jeu.",
            "Les remarques sur la santé sont fournies à titre informatif uniquement. Elles résument ce que disent les sources sur une race et n’ont pas été relues par un vétérinaire. Pour un vrai animal, adressez-vous à un vétérinaire.",
            "Les standards de race sont résumés avec nos propres mots, jamais recopiés longuement, et aucune race n’est jamais qualifiée d’« hypoallergénique ».",
            "Le registre est généré à partir des données de recherche de PetPrep, les mêmes que celles de l’application. Lorsqu’une source ou une valeur change, le registre est de nouveau exporté et chaque page de race indique la date de sa dernière mise à jour. Si vous repérez une erreur, écrivez à hello@petprep.si.",
          ],
        },
        { type: "callout", title: "Des questions sur PetPrep ?", text: "Écrivez à la bonne adresse depuis la page de contact – familles, confidentialité, partenaires ou investisseurs.", tone: "mint" },
        { type: "contact" },
      ],
    },
    curio: {
      meta: {
        title: "Découvrez Curio – la mascotte de PetPrep",
        description:
          "Curio est la mascotte de PetPrep : le petit cube curieux de notre logo et la vedette de nos courtes vidéos. Qui il est, en quoi il diffère de l’animal plus vrai que nature de l’application, des images et un kit média.",
      },
      navLabel: "Découvrir Curio",
      eyebrow: "Notre mascotte",
      title: "Voici Curio.",
      lead: "Curio, c’est le petit cube curieux du logo PetPrep, qui a pris vie. Dans nos courtes vidéos, il joue l’animal qui attend près de la porte que quelqu’un tienne sa promesse. C’est notre mascotte – pas l’animal dont vous vous occupez dans l’application.",
      hero: { src: "/curio/curio-waving.webp", alt: "Curio, la mascotte de PetPrep : un cube graphite tout doux, avec de grands yeux blancs, un petit nez framboise et un collier menthe, qui fait coucou de la main.", width: 720, height: 948 },
      blocks: [
        {
          type: "prose",
          id: "who",
          heading: "Qui est Curio ?",
          paragraphs: [
            "Au départ, Curio était le symbole de notre logo : un carré graphite aux coins arrondis, avec deux grands yeux qui regardent en haut à droite et un petit nez framboise. En slovène, nous l’appelons Radovednež – « le curieux ». En octobre 2026, il a reçu de petits bras, de courtes pattes et un collier menthe avec une médaille ronde, et il est devenu un personnage.",
            "Curio n’a pas de bouche. Tout ce qu’il ressent se lit dans ses yeux : grands ouverts quand quelqu’un chuchote « promenade ? », deux traits ensommeillés quand personne n’est encore rentré, des arcs joyeux quand la gamelle est pleine.",
            "Curio n’est ni un garçon ni une fille, ni un chien ni un chat. Il représente chaque animal qui attend, jour après jour, que quelqu’un tienne sa promesse.",
          ],
        },
        {
          type: "cards",
          id: "facts",
          heading: "Curio en bref",
          columns: 3,
          items: [
            { title: "Nom", text: "Curio en anglais, Radovednež en slovène." },
            { title: "Fait de", text: "Graphite tout doux, un collier menthe et une médaille framboise – les couleurs de PetPrep." },
            { title: "Parle", text: "Jamais. Seulement avec ses yeux." },
            { title: "Adore", text: "Les promenades, une gamelle pleine et les enfants qui sont toujours là au 15ᵉ jour." },
            { title: "Habite", text: "Dans nos courtes vidéos sur [TikTok](https://www.tiktok.com/@petprep.si) et [Instagram](https://www.instagram.com/petprep.si/), @petprep.si." },
            { title: "Mission", text: "Rappeler aux familles, avec un clin d’œil, qu’un animal a besoin de soins chaque jour, sans exception." },
          ],
        },
        {
          type: "pair",
          id: "not-the-pet",
          heading: "Curio n’est pas l’animal de l’application",
          intro: "Dans nos vidéos, Curio joue un animal qui a besoin de soins, car c’est le cas de tous les animaux. Dans PetPrep, les enfants – et les adultes qui testent une race – s’occupent de quelque chose de bien plus proche de la réalité.",
          items: [
            {
              src: "/curio/curio-profile-light.webp",
              alt: "Curio, la mascotte dessinée, fait coucou sur un fond clair.",
              label: "Mascotte",
              title: "Curio – notre mascotte",
              text: "Un personnage de dessin animé pour nos vidéos, nos autocollants et cette page. Il incarne l’esprit de PetPrep. On ne peut pas l’adopter.",
            },
            {
              src: "/animals/dogs/labrador-retriever.webp",
              alt: "Portrait réaliste d’un Labrador Retriever, généré par IA, tel que les animaux apparaissent dans l’application PetPrep.",
              label: "Dans l’application · image IA",
              tone: "mint",
              title: "Votre animal dans PetPrep",
              text: "Une simulation IA plus vraie que nature d’une vraie race – comme ce [Labrador Retriever](+breed:labrador_retriever) – avec les besoins quotidiens d’un vrai animal : repas, eau, promenades comptées en vrais pas, nettoyage et éducation. Découvrez [comment ça marche](+page:howItWorks).",
            },
          ],
        },
        {
          type: "gallery",
          id: "gallery",
          heading: "Curio en images",
          intro: "Curio est un personnage 3D stylisé, créé avec des outils d’IA à partir de notre propre design. Les nouvelles scènes apparaissent d’abord dans nos vidéos.",
          items: [
            { src: "/curio/curio-profile-mint.webp", alt: "Curio fait coucou sur un fond menthe.", caption: "Coucou ! Le salut classique.", bg: "mint" },
            { src: "/curio/curio-shelf.webp", alt: "Curio debout sur une étagère blanche, qui fait coucou.", caption: "Sur l’étagère, à attendre quelqu’un." },
            { src: "/curio/curio-character-sheet.webp", alt: "Curio de face, de profil et de dos, avec quatre expressions des yeux.", caption: "Sous tous les angles, et comment ses yeux expriment ses émotions." },
            { src: "/curio/curio-waving.webp", alt: "Curio sur fond transparent.", caption: "Détouré – prêt pour votre publication (voir le kit média).", bg: "graphite" },
          ],
        },
        {
          type: "downloads",
          id: "media-kit",
          heading: "Kit média",
          intro: "Pour les créateurs, les journalistes et les partenaires qui parlent de PetPrep. Questions ou idées de collaboration : hello@petprep.si.",
          all: { href: "/curio/petprep-curio-media-kit.zip", label: "Tout télécharger", meta: "ZIP, 1,1 Mo" },
          items: [
            { href: "/curio/kit/curio-transparent.png", label: "Curio, fond transparent", meta: "PNG, 848 × 1117" },
            { href: "/curio/kit/curio-square-light.png", label: "Curio, carré, clair", meta: "PNG, 1080 × 1080" },
            { href: "/curio/kit/curio-square-mint.png", label: "Curio, carré, menthe", meta: "PNG, 1080 × 1080" },
            { href: "/curio/kit/curio-character-sheet.jpg", label: "Fiche personnage", meta: "JPG, 823 × 1080" },
            { href: "/curio/kit/petprep-logo-horizontal.svg", label: "Logo PetPrep", meta: "SVG" },
            { href: "/curio/kit/petprep-mark.svg", label: "Symbole PetPrep", meta: "SVG" },
          ],
          rulesHeading: "Utiliser Curio",
          rules: [
            "Utilisez Curio dans des publications, articles et vidéos consacrés à PetPrep. Pour des publicités, des produits ou du merchandising, demandez-nous d’abord.",
            "Montrez Curio tel qu’il est : cube graphite, yeux blancs, nez framboise, collier menthe. N’ajoutez ni bouche, ni oreilles, ni poils, ni sourcils ; ne modifiez pas ses couleurs et ne le déformez pas.",
            "Curio est la mascotte de PetPrep. Ne le présentez pas comme l’animal de l’application ni comme un vrai chien ou un vrai chat.",
            "N’utilisez pas Curio d’une manière qui laisserait entendre que PetPrep soutient un autre produit, une autre cause ou une autre personne.",
          ],
        },
        {
          type: "faq",
          id: "questions",
          heading: "Questions sur Curio",
          items: [
            { q: "Curio est-il un chien ou un chat ?", a: "Ni l’un ni l’autre. Curio est un petit cube issu de notre logo. Il joue un animal dans nos vidéos, mais il n’appartient à aucune espèce." },
            { q: "Mon enfant peut-il s’occuper de Curio dans l’application ?", a: "Non. Dans l’application, votre famille s’occupe d’un animal plus vrai que nature d’une vraie race, avec les mêmes besoins quotidiens que l’animal réel. Curio n’apparaît que dans nos vidéos et sur le site web." },
            { q: "Pourquoi Curio n’a-t-il pas de bouche ?", a: "Parce que notre logo n’en a pas. Curio dit tout avec ses yeux – et il ne réclame jamais de friandises à voix haute." },
            { q: "Où voir les nouvelles vidéos de Curio ?", a: "Sur TikTok et Instagram, @petprep.si." },
          ],
        },
      ],
    },
    care: {
      meta: {
        title: "Conseils de soins – ce que les chiens et les chats peuvent manger, avec les sources | PetPrep",
        description:
          "Quels aliments sont toxiques, risqués ou sans danger pour les chiens et les chats – pourquoi, les signes à surveiller et que faire, chaque source étant indiquée par un lien. Par PetPrep, pour les familles qui se préparent à accueillir un animal.",
      },
      navLabel: "Conseils",
      eyebrow: "Conseils de soins",
      title: "Qu’est-ce qui est sans danger pour votre animal ?",
      lead:
        "Des réponses claires, appuyées sur des sources, pour les familles : quels aliments sont toxiques, lesquels sont risqués et lesquels conviennent en friandise – pour les chiens et les chats, et bientôt d’autres espèces. Chaque réponse indique ses sources.",
      blocks: [{ type: "careHub" }],
    },
    coloring: {
      meta: {
        title: "Coloriages gratuits de chiens et de chats à imprimer pour les enfants | PetPrep",
        description:
          "Des coloriages gratuits à imprimer : Golden Retriever, Labrador, Border Collie, chiot croisé, chaton et Curio. PDF en A4 et en format US Letter, chacun avec une vraie information sur les soins aux animaux et sa source.",
      },
      navLabel: "Coloriages",
      eyebrow: "Coloriages",
      title: "Des coloriages gratuits à imprimer.",
      lead:
        "Des chiens, des chats et Curio à colorier ou à recopier – imprimez une seule page ou le cahier entier. Chaque page comporte une vraie information sur les soins aux animaux, tirée d’une source vétérinaire ou d’un club de race, à lire ensemble.",
      blocks: [{ type: "coloringHub" }],
    },
    kids: {
      meta: {
        title: "Pour les enfants qui rêvent d’un animal – coloriages, Curio et #walkyourpet | PetPrep",
        description:
          "Tout ce que PetPrep propose aux enfants : des coloriages gratuits à imprimer avec de vraies informations sur les soins aux animaux, Curio, la mascotte de PetPrep, et #walkyourpet – pour les enfants et les parents qui se préparent ensemble à accueillir un animal.",
      },
      navLabel: "Pour les enfants",
      eyebrow: "Pour les enfants",
      title: "Pour les enfants qui rêvent d’un animal.",
      lead: "Des coloriages à imprimer, Curio et #walkyourpet – pour les enfants et les parents qui se préparent ensemble à accueillir un animal.",
      hero: { src: "/curio/curio-waving.webp", alt: "Curio, la mascotte de PetPrep : un cube graphite tout doux, avec de grands yeux blancs, un petit nez framboise et un collier menthe, qui fait coucou de la main.", width: 720, height: 948 },
      blocks: [
        { type: "kidsHub" },
        {
          type: "cards",
          heading: "Dans l’application PetPrep",
          columns: 3,
          items: [
            { title: "École du chien", text: "Apprends à ton animal assis, au pied et couché. Félicite-le au bon moment !" },
            { title: "Jeux et câlins", text: "Lance la balle, caresse ton animal ou agite une canne à plumes pour ton chat." },
            { title: "Souhaits", text: "Ton animal aimerait un nouveau panier ou un jouet ? Demande à tes parents dans l’application." },
            { title: "L’album de ton animal", text: "Regarde ton animal grandir en photos. Un chiot fête même son premier anniversaire." },
            { title: "De vraies promenades", text: "Tes promenades comptent de vrais pas. Ton animal en a besoin – et c’est amusant pour toi aussi." },
            { title: "Une promesse signée", text: "Avant l’arrivée de ton animal, tu signes une promesse avec ton doigt." },
          ],
        },
      ],
    },
    walkyourpet: {
      meta: {
        title: "#walkyourpet – le mouvement né d’une phrase d’enfant",
        description:
          "« We could go walk your pet. » Une enfant l’a dit, et c’est devenu un mouvement : des familles qui sortent parce qu’un animal a besoin de sa promenade. Comment tout a commencé, ce que cela signifie dans PetPrep et comment participer.",
      },
      navLabel: "#walkyourpet",
      eyebrow: "#walkyourpet",
      title: "Walk your pet.",
      lead: "Ce n’est pas nous qui avons inventé cette phrase, c’est une enfant. Aujourd’hui, c’est une invitation pour toutes les familles : sortez, parce qu’un animal a besoin de sa promenade – un vrai, ou celui avec lequel vous vous entraînez dans PetPrep.",
      hero: { src: "/walkyourpet/story-01.webp", alt: "Carte story : « Overheard at the founder’s house. » (« Entendu chez le fondateur. ») Une enfant dit « Lahko bi šli walk your pet » – « On pourrait aller walk your pet » – et le titre annonce « #walkyourpet is a thing now. » (« #walkyourpet, c’est devenu un truc. »)", width: 720, height: 1280 },
      blocks: [
        {
          type: "prose",
          id: "how-it-started",
          heading: "Comment tout a commencé",
          paragraphs: [
            "En octobre 2026, les enfants de notre fondateur recevaient une amie. Ils se demandaient s’ils allaient sortir, et elle a dit, moitié en slovène, moitié en anglais : « Lahko bi šli walk your pet » – « On pourrait aller walk your pet. »",
            "Personne ne le lui avait demandé. Elle connaissait PetPrep, où la promenade d’un chien ne compte que si l’on sort vraiment, et « walk your pet » était tout simplement devenu une raison de sortir. Nous avons tellement aimé l’expression que nous l’avons gardée – en anglais, pour toutes les langues.",
            "Une vraie conversation. De vrais enfants.",
          ],
        },
        {
          type: "screens",
          id: "in-the-app",
          heading: "Ce que cela signifie dans PetPrep",
          intro: "Dans PetPrep, la promenade quotidienne du chien, ce sont les vrais pas de votre enfant, lus dans Apple Santé ou Health Connect si vous l’autorisez. Rester sur le canapé ne compte pas : « walk your pet » veut donc toujours dire sortir. Ni GPS ni localisation – seulement des pas.",
          items: [{ screen: "hud", caption: "" }],
        },
        {
          type: "steps",
          id: "join",
          heading: "Rejoignez le mouvement",
          intro: "Pas besoin de l’application pour cela. Toute famille qui sort pour un animal – un vrai ou un animal d’entraînement – en fait partie.",
          items: [
            { title: "Sortez", text: "Emmenez le chien en promenade. Ou, si vous hésitez encore à accueillir un animal, faites la promenade que vous feriez avec lui." },
            { title: "Immortalisez le moment", text: "Les chaussures près de la porte, une laisse, le chemin, des pattes dans l’herbe. Pas de visages, pas de noms." },
            { title: "Partagez-le", text: "Publiez-le avec #walkyourpet et identifiez @petprep.si sur Instagram ou TikTok. Avec votre autorisation, nous pourrons partager les plus beaux moments ici et sur nos profils." },
          ],
        },
        {
          type: "list",
          id: "sharing-safely",
          heading: "Partager en toute sécurité",
          intro: "#walkyourpet concerne des enfants ; ces règles s’appliquent donc à tout ce que nous partageons :",
          items: [
            "Ce sont les parents qui publient, pas les enfants. Seul un parent décide de ce qui est mis en ligne.",
            "Pas de visages, de noms, d’écoles ni d’adresses d’enfants – et jamais l’enfant d’une autre famille.",
            "Nous ne republions qu’avec l’autorisation d’un parent, et nous retirons une publication dès que vous le demandez.",
            "Les paroles d’enfants sont toujours authentiques. Nous n’inventons ni n’« améliorons » jamais ce qu’un enfant a dit.",
            "C’est une invitation, pas une obligation. Pas de série à maintenir, pas de pression – juste une bonne raison de sortir.",
          ],
        },
        {
          type: "callout",
          title: "Le premier moment est le nôtre. Le prochain pourrait être le vôtre.",
          text: "Partagez la promenade de votre famille avec #walkyourpet et identifiez @petprep.si. Des questions, ou une histoire à raconter : hello@petprep.si.",
          tone: "dark",
        },
        {
          type: "faq",
          id: "questions",
          heading: "Questions",
          items: [
            { q: "Faut-il PetPrep pour participer ?", a: "Non. Toute personne qui sort pour un animal peut utiliser #walkyourpet. PetPrep est l’endroit où la phrase est née, et où la promenade d’un chien d’entraînement ne compte qu’en vrais pas." },
            { q: "Est-ce que ça marche aussi pour les chats dans PetPrep ?", a: "Pas sous forme de promenade. Les chats ne se promènent pas : dans PetPrep, on répond aux besoins d’un chat par le jeu, pas par les pas. La promenade, c’est pour les chiens." },
            { q: "Pourquoi la phrase est-elle en anglais ?", a: "Parce que c’est ainsi que l’enfant l’a dite – en anglais, au milieu d’une phrase en slovène. Partout, les enfants glissent de l’anglais dans leurs phrases : elle reste donc la même dans toutes les langues." },
            { q: "Allez-vous publier des images de mon enfant ?", a: "Seulement ce que vous partagez vous-même et nous autorisez à republier, et jamais le visage ni le nom d’un enfant. Écrivez-nous à hello@petprep.si et nous le retirerons." },
          ],
        },
      ],
    },
  },
};

export default fr;
