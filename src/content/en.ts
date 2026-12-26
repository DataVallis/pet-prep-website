import type { Dictionary } from "./types";

const en: Dictionary = {
  meta: {
    siteTitle: "PetPrep — Ready for a pet. There for its whole life.",
    siteDescription:
      "PetPrep is a 12-week pet simulator that shows parents whether their child is truly ready for a real pet — then becomes an AI assistant for the real animal's whole life.",
    slogan: "Ready for a pet. There for its whole life.",
    keywords: [
      "is my child ready for a dog",
      "pet responsibility app for kids",
      "virtual pet simulator",
      "AI pet simulator",
      "before getting a dog",
      "kids and pets",
      "pet readiness test",
      "parent dashboard",
      "try a dog breed before buying",
      "is this breed right for me",
    ],
  },
  nav: { home: "Home", menu: "Menu", close: "Close menu", skip: "Skip to content" },
  lang: { label: "Language", switchTo: "Switch language" },
  cta: {
    primary: "Try it free for 7 days",
    secondary: "See how it works",
    earlyAccess: "Get early access",
    earlyAccessSubject: "PetPrep early access",
    ios: "Get it for iPhone",
    android: "Get it for Android",
    comingSoon: "Coming to iPhone and Android",
    readMore: "Read more",
    contactUs: "Contact us",
  },
  common: {
    planned: "Planned",
    plannedNote:
      "This page describes what we are building next. It is not available in the app yet, and details may change.",
    lastUpdated: "Last updated",
    breadcrumbHome: "Home",
    screensNote: "App screens shown on this site are product previews; the final app may look slightly different.",
    perPet: "per pet",
    free: "Free",
    trialPeriod: "for 7 days",
    notFoundTitle: "This page ran off the leash.",
    notFoundText: "The page you are looking for does not exist or has moved.",
    notFoundCta: "Back to the home page",
  },
  footer: {
    tagline: "Ready for a pet. There for its whole life.",
    // Five even columns (David 2026-12-07: »v noga je spet grda, ker ma samo en stolpec polno vsebine«).
    groups: [
      { title: "Product", links: ["howItWorks", "parents", "animals", "care", "afterAdoption", "faq"] },
      { title: "For kids", titlePage: "kids", links: ["coloring", "curio", "walkyourpet"] },
      { title: "Shop", shop: true, links: ["pricing"] },
      { title: "Company", links: ["about", "partners", "investors", "contact"] },
      { title: "Trust", links: ["privacy", "terms", "childSafety", "accessibility", "deleteAccount"] },
    ],
    rights: "All rights reserved.",
    dataEu: "Data stored in the EU.",
    company: "Operator:",
    cookieSettings: "Cookie settings",
    a11yBadge: { title: "Accessible play", text: "Easier gestures · Screen readers · Less motion" },
  },
  screens: {
    pin: "Child login with a 6-digit code from the parent — no email, no password.",
    contract: "The Responsibility Contract, signed with a finger. Signing brings the pet to life.",
    hud: "The child's home screen: the pet's live state, four care needs and the care buttons.",
    picker: "Parents choose the pet: breed, origin (adopted or from a breeder) and age on arrival.",
    parent: "The parent dashboard: a traffic light, Care Score and today's routines for every child.",
    report: "A child's report for 7, 30 or 84 days: routines, walks and missed tasks day by day.",
    assistant: "When it comes home: the AI assistant turns collar data into one clear suggestion.",
    certificate: "After 12 weeks: the Certificate of Responsibility with the child's Care Score.",
  },
  pricingPlans: {
    free: {
      name: "Free first week",
      text: "Your family's first pet starts with the full challenge, free for 7 days. No card needed.",
      features: [
        "Any dog or cat breed and colour, also a mixed breed",
        "Daily care with real consequences",
        "Real walks counted in real steps from the phone",
        "Parent dashboard, traffic light and Care Score",
        "Every image and AI video of your pet",
        "A report on the week and a preview of the certificate",
        "No automatic charge: without a purchase, the pet simply sleeps",
      ],
      cta: "Start the free week",
    },
    challenge: {
      name: "The 12-week PetPrep Challenge",
      badge: "12 weeks + certificate",
      unit: "per pet · 12 weeks",
      text: "For families who want the full experience and a certificate at the end.",
      features: [
        "Everything in the free week, for the full 12 weeks",
        "Any breed, such as the [Border Collie](breed:border_collie), or the mixed breed and domestic cat",
        "Your pet's moods as AI videos",
        "Certificate of Responsibility",
        "One price when siblings share a pet",
        "Access for both parents",
      ],
      cta: "Choose the challenge",
    },
    note:
      "Purchases are made in the app through the App Store or Google Play. One free week per family; a second pet in the same family is a separate challenge. Families who already have a free mixed-breed dog or domestic cat keep it free. Prices include VAT where applicable.",
  },
  earlyAccess: {
    title: "Get early access",
    text: "Be among the first families to try PetPrep. We will email you when it is ready — nothing else.",
    label: "Your email address",
    placeholder: "you@example.com",
    button: "Get early access",
    sending: "Sending…",
    successTitle: "You are on the list.",
    successText: "Thank you! We will email you first when PetPrep is ready.",
    invalid: "Please enter a valid email address.",
    error: "Something went wrong. Please try again in a moment.",
    consent: "By subscribing you agree to receive emails about PetPrep. Unsubscribe anytime.",
    privacyLink: "Privacy policy",
    forBreed: "Early access for the breed: {mid}",
  },
  appPrompt: {
    default: { title: "Is your child asking for a pet?", text: "Let them look after a realistic AI dog or cat in the PetPrep app first: feeding, walks and cleaning up, every day. The first 7 days are free." },
    breed: { title: "Thinking about this breed?", text: "Live with one in the PetPrep app for 12 weeks before you decide: its real exercise needs, care and daily routine." },
    care: { title: "Got kids? Let them practise caring for a pet.", text: "In the PetPrep app your child looks after a realistic AI dog or cat every day: the right food, water, walks and cleaning up. They learn what a pet may eat before slipping it something under the table. The first 7 days are free." },
    button: "Tell me when it’s out",
    barText: "Is your child asking for a pet?",
    barButton: "Click here",
    barLabel: "PetPrep app",
    close: "Close",
    screenAlt: "PetPrep app screen: a puppy at home with buttons to feed, give water, walk and clean",
  },
  contactCards: [
    { title: "Families", text: "Questions about the app, your account or the challenge.", email: "hello" },
    { title: "Privacy", text: "Data access, export, deletion or any privacy question.", email: "privacy" },
    { title: "Partners", text: "Pet stores, shelters, vets, trainers, insurers and schools.", email: "partners" },
    { title: "Investors", text: "Investor brief, deck and data room on request.", email: "investors" },
  ],
  home: {
    meta: {
      title: "PetPrep — Is your child ready for a pet? Find out in 12 weeks.",
      description:
        "Before a real pet comes home, your child cares for a lifelike AI pet for 12 weeks: meals, cleaning up, real walks. You see daily if they are truly ready.",
    },
    hero: {
      eyebrow: "The 12-week PetPrep Challenge",
      title: "Ready for a pet. There for its whole life.",
      lead:
        "Before a real pet comes home, your child cares for a lifelike AI pet for 12 weeks — feeding, cleaning up and going on real walks. You see every day whether they are truly ready.",
      trust: ["First 7 days free, no card", "No ads, no chat with strangers", "No email needed for kids"],
    },
    phone: {
      petName: "Luna",
      petAge: "Puppy · 3 months",
      live: "LIVE",
      video: "Photorealistic AI pet video",
      actions: ["Feed", "Water", "Walk", "Clean"],
    },
    parentCard: { child: "Maya", status: "All good", scoreLabel: "Care Score", progress: "Week 3 of 12 · 31 of 36 routines on time" },
    notification: { app: "PetPrep", text: "Your pet is looking at its food bowl. Breakfast time ends at 9:00." },
    promoVideo: {
      eyebrow: "PetPrep in one minute",
      title: "See how it works.",
      text: "From choosing the pet and signing the contract to school, walks, grooming and the certificate — everything your child does in 12 weeks, and everything you see on the dashboard. Curio, our mascot, just says hello; the pet in the app is a lifelike AI dog.",
      alt: "PetPrep promo video: app screens, a child caring for a dog, a parent following the Care Score.",
      note: "PetPrep is available for iPhone in the App Store and for Android on Google Play.",
    },
    promise: {
      quote: "Every family hears “I promise I'll take care of it.” PetPrep turns the promise into",
      highlight: "proof",
      text:
        "Failing in the simulation is a success for your family: you find out before a real animal suffers — and before you commit to years of care and costs.",
    },
    how: {
      eyebrow: "How it works",
      title: "Three steps from “please” to “ready”.",
      steps: [
        {
          title: "You choose the pet",
          text: "Create a family account, add your child with just a nickname and choose the pet — breed, adopted or from a breeder, puppy or senior.",
        },
        {
          title: "Your child signs the promise",
          text: "A 6-digit code logs your child in — no email, no password. They sign the Responsibility Contract with a finger and their one-of-a-kind pet is born.",
        },
        {
          title: "12 weeks of real care",
          text: "One real week is one month of the pet's life. At the end: a Certificate of Responsibility with the Care Score — objective proof, or an honest no.",
        },
      ],
      link: "How it works in detail",
    },
    realism: {
      title: "As close to a real pet as an app can get.",
      text: "Feeding times, walks and growth are based on sources such as veterinary associations and kennel clubs — not made up for a game.",
      items: [
        { title: "Real walks, real steps", text: "The daily walk counts steps from your child's phone. No walk at all today? The pet feels it tomorrow." },
        { title: "It grows up", text: "A puppy eats four times a day, then three, then two — and gets a new photo as it grows." },
        { title: "It behaves like one", text: "Puppies need to go out. Bored dogs chew slippers. Messes come before dinner." },
        { title: "Respects school and sleep", text: "Quiet hours pause reminders. A meal that falls during school is yours, not your child's." },
        { title: "Real consequences, gently", text: "Neglect means a vet visit or the shelter — never scary, always with a fresh start." },
        { title: "One of a kind", text: "Every pet gets its own coat, markings and eyes — photorealistic and never the same twice." },
        { title: "It learns", text: "A short training session a day — sit, come, stay. Every breed learns at its own pace." },
        { title: "Care for its breed", text: "Brushing, teeth, claws or ears — only where a source says how often the breed needs it." },
        { title: "Wishes", text: "Your child can ask for a bed, a toy or treats for the pet. You decide; items are looks only." },
      ],
    },
    parents: {
      eyebrow: "For parents",
      title: "You see the truth, live.",
      text: "A clear traffic light for every child, a Care Score built from routines done on time and a timeline of who did what. Siblings sharing a pet each get their own fair score.",
      points: [
        { strong: "Quiet hours and a pause button", text: "you stay in control." },
        { strong: "Kids log in with a code", text: "no email, no surname, no ads." },
        { strong: "Both parents, all children", text: "one family, one view." },
      ],
      link: "Everything parents see",
    },
    adults: {
      eyebrow: "For adults",
      title: "Try the breed before you bring it home.",
      text: "Have your heart set on a particular breed? PetPrep is not only for kids. For 12 weeks you care for an AI pet of that breed with its real daily needs — and find out whether it is really for you, before you buy or adopt.",
      points: [
        {
          strong: "The breed's real needs",
          text: "meals in time windows, water, cleaning up and a daily step goal based on sourced exercise needs: an adult Border Collie needs 12,000 steps a day, a mixed breed 6,000.",
        },
        {
          strong: "Training and puppy accidents",
          text: "a short training session every day, and a puppy that can only hold it for about one hour per month of age before it has to go out — or there is a puddle on the floor.",
        },
        {
          strong: "12 weeks show whether it fits your life",
          text: "your working days, your free time and the weather. Because it will be a family dog, you can add your partner or children later.",
        },
      ],
      how: "How to start: create an account as a parent, add yourself as the carer profile and log in with the 6-digit code — on the same phone or another one.",
      note: "Available today: the 12-week challenge with any dog or cat breed in the [animal register](page:animals), also the mixed-breed dog and the domestic cat. The first 7 days are free.",
      link: "How to use PetPrep on your own",
    },
    after: {
      eyebrow: "When it comes home",
      title: "When the real pet arrives, PetPrep stays.",
      text: "“My real pet” will be its own part of the app for the animal that lives with you. You won't need the 12-week challenge first — families who already have a pet can start right away.",
      features: [
        { title: "Smart collar", text: "Activity and alerts when something is off." },
        { title: "AI first contact", text: "Answers fast, then hands over to a real vet." },
        { title: "Growth and food", text: "Weekly weight, growth chart, when to switch food." },
        { title: "Trusted partners", text: "Vets, trainers and insurers near you — clearly labelled." },
        { title: "DNA test", text: "Which breeds are in your mixed breed — and what to watch for." },
        { title: "Card for the vet", text: "Breed mix and DNA findings in one place, ready for the vet." },
      ],
      link: "About the AI assistant",
      planned: "Planned",
    },
    species: {
      title: "Dogs and cats today. More species to come.",
      text: "Built for families worldwide, in their own language.",
      chips: [
        { label: "Dog · available", active: true, link: "species:dog" },
        { label: "Cat · available", active: true, link: "species:cat" },
        { label: "Dog and cat breeds · in the challenge", link: "page:animals" },
        { label: "More species · planned", link: "page:animals" },
      ],
    },
    pricing: { eyebrow: "Pricing", title: "Simple, fair pricing." },
    faq: { title: "Questions parents ask", link: "All questions" },
    final: { title: "Ready for a pet?", text: "Find out in 12 weeks. The first 7 days are free, on iPhone or Android." },
  },
  pages: {
    howItWorks: {
      meta: {
        title: "How PetPrep works — a 12-week pet readiness challenge",
        description:
          "How the 12-week PetPrep challenge works: choosing a pet, the Responsibility Contract, daily care, real walks, quiet hours and the certificate.",
      },
      eyebrow: "How it works",
      title: "Twelve weeks that show what a promise is worth.",
      lead:
        "Your child cares for a photorealistic AI pet that behaves as much like a real one as an app can. One real week equals one month of the pet's life, so in 12 weeks the pet grows up — and you see whether the care holds.",
      blocks: [
        {
          type: "steps",
          heading: "From first tap to certificate",
          items: [
            { title: "The parent creates the family", text: "You register with Google, Apple or your email. Add each child with a nickname and, optionally, a birth year. That is all we ask about your child." },
            { title: "You choose the pet", text: "Pick the breed and colour (also a mixed breed with its own look) and where the pet comes from — adopted from a shelter or bought from a breeder. Every new pet arrives as a puppy or kitten. Your family's first pet is free for 7 days." },
            { title: "Your child logs in with a code", text: "You get a 6-digit code valid for 15 minutes. Your child types it on their phone — no email and no password. A lost phone? Sign them out of every device with one tap." },
            { title: "The Responsibility Contract", text: "Your child signs a promise with a finger. Signing is the pet's birth: needs start counting from that moment, so nothing is lost if they sign later." },
            { title: "Twelve weeks of care", text: "Feeding in the right time windows, fresh water, cleaning up and a daily walk with real steps — plus training, play and the grooming the breed needs. As the pet grows, its needs change." },
            { title: "The certificate", text: "After 12 weeks your child receives a Certificate of Responsibility with their Care Score — or you both learn, safely, that now is not the time." },
          ],
        },
        {
          type: "screens",
          heading: "What your child sees",
          items: [
            { screen: "pin", caption: "" },
            { screen: "contract", caption: "" },
            { screen: "hud", caption: "" },
          ],
        },
        {
          type: "table",
          heading: "What an adult mixed-breed dog needs each day",
          intro: "Numbers come from veterinary and kennel-club sources; where sources give only a range, PetPrep sets the value and says so.",
          head: ["Need", "How often", "If it is forgotten"],
          rows: [
            ["Food", "Morning (6–10) and evening (17–21), once per window", "Hungry after about 12.5 hours"],
            ["Water", "When the bowl runs low, at least 3 hours apart", "Thirsty after about 10 hours"],
            ["Walk", "6,000 real steps (puppies start at 2,000)", "No walk at all → ill the next morning"],
            ["Cleaning", "When the pet makes a mess — never during quiet hours", "No food or water until it is clean"],
          ],
          note: "Puppies eat 4, then 3, then 2 times a day and can only hold it for about one hour per month of age. A [Border Collie](breed:border_collie) needs 12,000 steps and gets hungry faster.",
        },
        {
          type: "cards",
          heading: "Built around real family life",
          columns: 3,
          items: [
            { title: "Quiet hours", text: "Set school and sleep times. The pet slows down, no reminders are sent and messes never happen then." },
            { title: "Meals during school", text: "A feeding window that falls entirely within quiet hours is the parent's job — it never counts against your child." },
            { title: "Pause anytime", text: "One button pauses the game, for example for a family talk. Nothing gets worse while paused." },
            { title: "Gentle reminders", text: "The pet first nudges your child, then urgently. Only if a need stays at zero for an hour do you get an alarm." },
            { title: "Real consequences", text: "Neglect means 12 hours at the vet. A full day of neglect means the shelter takes the pet — and you can start again." },
            { title: "Shared pets", text: "Siblings can share one pet. Every action is credited to the child who did it, so the score stays fair." },
          ],
        },
        {
          type: "cards",
          heading: "More than chores",
          columns: 3,
          items: [
            { title: "Dog school", text: "A short training session a day: sit, come, stay and going outside. Each breed learns at its own pace, and you see which commands your pet knows." },
            { title: "Play and cuddles", text: "In the 12-week challenge your child can play ball or cuddle the pet whenever they like. It lifts the pet's mood, never the score." },
            { title: "Care for its breed", text: "Brushing, teeth, claws, ears or face folds — only where a source says how often. Trips to the groomer and baths are reminders for you." },
            { title: "Cats too", text: "A cat chases a feather wand instead of going for a walk, and its litter tray needs scooping and a weekly change." },
            { title: "A name and an album", text: "You can give the pet a name. Its photos grow with it in an album, and a puppy even celebrates its first birthday." },
            { title: "Wishes", text: "Your child can ask for a bed, bowls, a toy or treats for the pet. You decide. Items are looks only and never change the game." },
          ],
        },
        {
          type: "callout",
          title: "Failing is a result too.",
          text: "If the pet ends up at the virtual shelter, you have learned something valuable — before a real animal paid the price. You can start again.",
          tone: "dark",
        },
      ],
    },
    parents: {
      meta: {
        title: "For parents — the PetPrep dashboard, Care Score and controls",
        description:
          "What parents see in PetPrep: a daily traffic light per child, the Care Score, routines, reports, notifications, quiet hours, pause and privacy by design.",
      },
      eyebrow: "For parents",
      title: "Objective proof, not another promise.",
      lead:
        "You will not have to guess whether the walks really happened. PetPrep measures care against clear daily routines and shows you, child by child, how it is going.",
      blocks: [
        {
          type: "cards",
          heading: "The traffic light",
          intro: "Every child and every pet gets a colour for today, in your family's local time — always with the reason in words.",
          columns: 3,
          items: [
            { title: "Green — all good", text: "Routines are on track.", tag: "ok" },
            { title: "Yellow — needs attention", text: "More than two routines were missed today.", tag: "warn" },
            { title: "Red — urgent", text: "The pet fell ill today, a need has been at zero for over an hour, or the pet went to the shelter.", tag: "danger" },
          ],
        },
        {
          type: "prose",
          heading: "The Care Score",
          paragraphs: [
            "Care Score = routines done on time ÷ routines expected × 100, minus 10 points for each illness, between 0 and 100.",
            "A routine is one concrete task: each feeding window, each water refill, cleaning every mess within two hours (school and sleep do not count), reaching the daily walk goal, the daily training session and the grooming the breed needs. A cat has play sessions and its litter tray instead of the walk.",
            "Time when you paused the game, the pet was at the vet, or before the contract was signed never counts against your child. Past days are frozen, so a score cannot be rewritten later.",
            "Siblings sharing a pet split every routine fairly. Only a child's own actions count — if one does everything, they score 100 and the other 0.",
          ],
        },
        {
          type: "screens",
          heading: "Your view",
          items: [
            { screen: "parent", caption: "" },
            { screen: "report", caption: "" },
            { screen: "picker", caption: "" },
          ],
        },
        {
          type: "list",
          heading: "You stay in control",
          items: [
            "Quiet hours for school and sleep, and the time zone — for the whole family or separately for each pet, also across daylight saving changes.",
            "Pause the game for any pet with one confirmed tap; your child's screen locks live.",
            "Invite the other parent with a one-time code; both of you see every child and every pet.",
            "Sign a child out of all devices if a phone is lost; codes are single-use and expire in 15 minutes.",
            "Export all your family's data as a file, or delete a child's profile or your whole account instantly from the app.",
          ],
        },
        {
          type: "cards",
          heading: "Also in your app",
          columns: 3,
          items: [
            { title: "Your child's wishes", text: "See what your child asked for and choose Buy or Not now." },
            { title: "Care reminders", text: "For breeds that need a groomer or a bath, you get a reminder with a date. Mark it done; it never affects your child's score." },
            { title: "A name for the pet", text: "Give the pet a name and change it anytime — for example to match the real pet you bring home later." },
            { title: "One phone for the family", text: "Play as switches the phone to your child's game. Getting back to the parent view always needs your sign-in." },
            { title: "Sign in your way", text: "Google, Apple or email and password. Children always log in with a code." },
            { title: "Upgrade a free pet", text: "Already have a free mixed-breed dog or domestic cat? Start the 12-week challenge with it and choose whether the Care Score so far is kept." },
          ],
        },
        {
          type: "list",
          heading: "Privacy by design",
          items: [
            "Children log in with a code — no email, no password, no surname.",
            "We store a nickname and, if you add it, a birth year. Nothing else about your child.",
            "Notifications never contain your child's name, because they can appear on a lock screen; their title may be your pet's name, if you gave it one.",
            "Steps come from Apple Health (iPhone) or Health Connect (Android) if you allow it (read-only), and from the phone's motion sensor where available. PetPrep does not use GPS or track location.",
            "No ads, no chat with strangers, servers in the EU.",
          ],
        },
      ],
    },
    afterAdoption: {
      meta: {
        title: "When it comes home — the PetPrep AI assistant for your real pet",
        description:
          "When your family gets a real pet, PetPrep becomes an AI assistant: smart-collar activity, alerts, AI first contact with a real vet, growth and food.",
      },
      eyebrow: "When it comes home",
      title: "The simulation ends. The care does not.",
      lead:
        "“My real pet” will be a separate part of the PetPrep app for the animal that lives with you: in real time, without health bars. You won't need to do the 12-week challenge first. Families who finish it can bring their routine along, and the virtual pet stays.",
      planned: true,
      blocks: [
        {
          type: "cards",
          heading: "What the assistant will do",
          columns: 2,
          items: [
            { title: "Smart collar integration", text: "Connect popular GPS and activity trackers — or a PetPrep collar — and see activity in context." },
            { title: "Alerts that explain", text: "“Max ran 2 km today, half his usual, and had a bigger meal. An extra evening walk will help him settle.” One observation, one reason, one suggestion." },
            { title: "AI first contact, real vet second", text: "Ask a question or upload a photo. The assistant answers general questions, estimates urgency and hands you over to a real vet when needed — urgent signs go straight to a vet." },
            { title: "DNA test for your dog or cat", text: "Order a DNA test in the app or upload the result of one you already have. PetPrep shows which breeds are in the mix, what is typical for them and which health problems are more common in those breeds — with sources. Breed percentages are not a diagnosis, and a DNA test does not show allergies." },
            { title: "A card for the vet", text: "The breed mix and any direct DNA findings on one page or QR code, so your vet knows what is in a mixed breed straight away." },
            { title: "Growth and nutrition", text: "Log weight weekly, see the growth chart and get a reminder when it is time to change food." },
          ],
        },
        {
          type: "screens",
          heading: "A preview",
          items: [{ screen: "assistant", caption: "" }],
        },
        {
          type: "list",
          heading: "Principles we will not compromise on",
          items: [
            "The AI assistant is not a veterinarian and never gives a diagnosis. Every health answer includes a way to reach a real vet.",
            "Partner offers (shops, insurers, trainers, vets) are always labelled, and we disclose when we earn a commission.",
            "Nothing is shared with a partner without your consent.",
            "Your child's data from the challenge moves to the assistant only if you agree.",
          ],
        },
        {
          type: "faq",
          id: "real-pet",
          heading: "Questions about “My real pet”",
          items: [
            { q: "Do we need to do the 12-week challenge first?", a: "No. “My real pet” will be a product of its own, with a subscription. You will be able to start as soon as it is available, even if your pet already lives with you and you never did the challenge. You pay monthly and can cancel in the store." },
            { q: "What happens to the virtual pet?", a: "It stays. The virtual pet and “My real pet” are two separate parts of the app, so a family can have both — for example a real dog, and a younger child who is still practising with a virtual one." },
            { q: "When will it be available, and what will it cost?", a: "There is no date yet. It will cost €5.99 a month for the assistant with chat and reminders, or €10.99 a month with 10 minutes of calls as well. All prices are on the [pricing page](page:pricing)." },
          ],
        },
      ],
    },
    pricing: {
      meta: {
        title: "Pricing — 7 days free, then €49.99 for the 12-week challenge",
        description:
          "Your family's first pet is free for 7 days, no card needed. The 12-week PetPrep Challenge costs €49.99 per pet as a one-time purchase, and the free week counts towards it. One price for siblings sharing a pet.",
      },
      eyebrow: "Pricing",
      title: "Simple, fair pricing.",
      lead: "Start with 7 free days, no card needed. Buy the 12-week challenge when you are ready: the same pet carries on, and the free week counts as the first of the 12.",
      blocks: [
        { type: "pricing" },
        {
          type: "table",
          id: "wishes",
          priceList: true,
          heading: "Wishes — things for your pet",
          intro:
            "In the app, your child asks for things for their pet; you decide and buy. Your child never sees a price. Items are looks only: they never change needs, the Care Score or the certificate. Also available during the free week and for free pets families already have.",
          head: ["Item", "Price"],
          rows: [
            ["Bed (cat: basket)", "€5.99"],
            ["Food and water bowls", "€5.99"],
            ["Toy (dog: rope toy or squeaky toy, cat: plush mouse or feather wand)", "€5.99 per toy"],
            ["Treats, pack of 10", "€2.99"],
            ["Welcome bundle: bed + bowls + toy", "€15.99 (instead of €17.97)"],
          ],
          note: "Your child asks for things in the app and you buy them through the App Store or Google Play. Prices are for Slovenia; the store shows the price for your country.",
        },
        {
          type: "table",
          id: "chapters",
          priceList: true,
          heading: "Coming later: new chapters",
          intro: "The 12-week challenge is chapter 1 of your pet's story. We are planning the next chapters with the same pet — each with its own goal, its own ending and a new certificate.",
          head: ["Chapter", "What your child learns", "Price"],
          rows: [
            ["1 — The 12-week challenge", "Daily care for a puppy or an older pet: meals, water, cleaning up, real walks, commands", "€49.99, one-time"],
            ["2 — Teenager (8 weeks)", "Stubborn days and patient training, the first holiday with a pet-sitter, a visit to the vet", "€19.99, one-time · coming later"],
            ["3 — Senior years (6 weeks)", "Caring for a pet in its senior years: gentler walks, more rest, more check-ups at the vet", "€14.99, one-time · coming later"],
            ["2 + 3 together", "Both chapters in one purchase", "€29.99 (instead of €34.98) · coming later"],
          ],
          note: "Chapters 2 and 3 are not on sale yet. They come first for dogs that arrived as puppies, and chapter 3 follows chapter 2. Each chapter will be a one-time purchase, not a subscription. Prices are for Slovenia; the store shows the price for your country. Chapters are for the virtual pet; “My real pet” is a separate product.",
        },
        {
          type: "table",
          id: "real-pet",
          priceList: true,
          heading: "Coming later: “My real pet”",
          intro: "For families with a real dog or cat, also without the 12-week challenge. The AI assistant does not replace a vet and never gives a diagnosis. [More about “My real pet”](page:afterAdoption)",
          head: ["Package", "What you get", "Price"],
          rows: [
            ["Assistant", "A care diary, reminders for vaccinations and the vet, and a chat with the AI assistant", "€5.99 a month · coming later"],
            ["Assistant with calls", "Everything in Assistant, plus 10 minutes of calls a month: you phone, the AI assistant answers", "€10.99 a month · coming later"],
            ["10 extra call minutes", "One-time purchase; unused minutes do not expire", "€4.99, one-time · coming later"],
          ],
          note: "Not on sale yet, and there is no date. It will be a monthly subscription that you can cancel in the App Store or Google Play. Prices are for Slovenia; the store shows the price for your country. The virtual pet has no subscription.",
        },
        {
          type: "faq",
          heading: "Pricing questions",
          items: [
            { q: "Is the free week really free?", a: "Yes. Your family's first pet gets the full 12-week challenge free for its first 7 days: any breed, every image and video, real walks and the parent dashboard. No card is needed and nothing is charged automatically. One free week per family." },
            { q: "What happens after the 7 days?", a: "If you do not buy, the pet falls asleep: its needs stop and nothing is lost. Your child is never asked to pay. When you buy the challenge (€49.99, one-time, no subscription), the same pet wakes up and carries on, and the free week counts as week 1 of the 12. At the end of the week you get a report and a preview of the certificate." },
            { q: "What does the challenge include?", a: "Demanding breeds such as the [Border Collie](breed:border_collie), your pet's moods as AI videos, the Certificate of Responsibility at the end and access for both parents. You can choose it with the mixed-breed dog or domestic cat too." },
            { q: "Can we upgrade the free pet my child already has?", a: "Yes. Families who got a free mixed-breed dog or domestic cat before the free week replaced it keep it free, and can upgrade it as long as it is still in the game. In the parent app, start the 12-week challenge from your child's card. The pet stays the same: name, look, age and learned commands. The 12 weeks, the Care Score and the certificate count from the purchase; earlier days stay in the history, marked “before the challenge”, and do not count. The price is the same: €49.99, one-time, no subscription. Mixed-breed dogs created in an early version of the app cannot be upgraded; the app tells you if this applies to yours." },
            { q: "Can a challenge pet go back to the free plan?", a: "Not by choice. A mixed-breed dog or domestic cat returns to the free plan only if the store refunds the purchase; the challenge then ends without a certificate. If you buy the challenge again later, a new 12 weeks start." },
            { q: "Will the app push me to buy?", a: "No. During the free week you see in your app how many days are left. Reminders go to parents only: the day before the week ends, when it ends, 7 days later and 30 days later, then never again, and never during quiet hours. Your child never sees prices, a countdown or a reminder." },
            { q: "Do siblings pay twice?", a: "No. Children who share one pet pay one price. A second pet in the family is a separate challenge." },
            { q: "How do I pay?", a: "In the app, through the App Store or Google Play. Refunds are handled by your store account." },
            { q: "What are Wishes, and can my child buy things alone?", a: "Your child can ask for a bed, bowls, a toy or treats for their pet — up to three open requests at a time. You get a notification and either buy it or choose \u201cNot now\u201d. Your child never sees prices and cannot buy anything in the child app." },
            { q: "Do bought items make the game easier?", a: "No. Items are looks only. They never change needs, the Care Score or the certificate, and there is no vet or medicine in Wishes — never \u201cpay to save your pet\u201d." },
            { q: "Is it the same for adults?", a: "Yes. If you use PetPrep on your own to try a breed, the same applies: the first 7 days are free and the 12-week challenge costs €49.99 per pet." },
          ],
        },
      ],
    },
    faq: {
      meta: {
        title: "FAQ — questions parents ask about PetPrep",
        description:
          "Answers about PetPrep: daily time, using it as an adult, privacy and location, steps, siblings, what if a child fails, languages, species, real pets.",
      },
      eyebrow: "FAQ",
      title: "Questions parents ask.",
      lead: "Short, honest answers. Missing something? Write to us.",
      blocks: [
        {
          type: "faq",
          items: [
            { q: "Who is PetPrep for?", a: "For any child who keeps asking for a pet, and for parents who want to know whether the promise will hold. Adults use it too, to test whether a particular breed is really for them before they buy or adopt." },
            { q: "Can I use PetPrep on my own, without kids?", a: "Yes. Create an account as a parent and add yourself as the carer profile — a nickname is enough, leave the birth year empty. Choose the breed, create a 6-digit code, then on the same phone or another one choose “I'm a kid” and type the code — that is how you become the carer. Because it will be a family dog, you can add your partner or children later so you care for it together. The price is the same as for families." },
            { q: "How much time does it take each day?", a: "A few minutes for food, water and cleaning — plus the walk a real dog would need anyway." },
            { q: "Does the app track my child's location?", a: "No. For walks it counts steps only. If you allow it, it reads them from Apple Health (iPhone) or Health Connect (Android) — read-only and steps only; where available it also uses the phone's motion sensor. It asks for permission in the walk screen. GPS is not used." },
            { q: "Does my child need an email address?", a: "No. You create the account; your child logs in with a 6-digit code you generate. We only store a nickname and, optionally, a birth year." },
            { q: "What happens if my child forgets?", a: "The pet first sends gentle reminders. If a need stays at zero, the pet gets ill and spends 12 hours at the vet. After a full day without care, the virtual shelter takes it — and you can start again." },
            { q: "Can siblings share a pet?", a: "Yes. Each child signs their own contract, every action is credited to whoever did it and each child gets their own fair Care Score." },
            { q: "What about school and bedtime?", a: "Set quiet hours. The pet slows down, nothing is sent and meals that fall entirely in quiet hours are handled by you." },
            { q: "Is it scary for children?", a: "No. Consequences are real but gentle: the pet goes to the vet or the shelter, never anything graphic, and there is always a fresh start." },
            { q: "Which animals are available?", a: "[Dogs](species:dog) and [cats](species:cat) today: the 12-week challenge with any breed in the [animal register](page:animals), which also lists their sourced needs, or with a mixed-breed dog or domestic cat. Your family's first pet is free for 7 days. More species are planned." },
            { q: "Which languages?", a: "The app is in English and Slovenian; this website is in 15 languages. More app languages are coming as PetPrep launches in new countries." },
            { q: "What happens after we get a real pet?", a: "“My real pet” will be a separate part of the app for your real animal. You will be able to use it without doing the 12-week challenge first, and the virtual pet stays. It is planned." },
            { q: "Can my child play with the pet?", a: "Yes. In the 12-week challenge your child can play ball or cuddle the pet whenever they like, and a cat chases a feather wand. Play lifts the pet's mood but never changes the Care Score." },
            { q: "Can the pet have a name?", a: "Yes. A parent can give it a name and change it anytime. The name shows on your child's screen, in the album and on the certificate." },
            { q: "Can a parent and a child share one phone?", a: "Yes. In the parent app, tap Play as next to your child and the phone switches to their game. Getting back to the parent view needs your sign-in. On a shared phone, steps count only while the child's profile is active." },
            { q: "What if we travel to another time zone?", a: "You can change the time zone for the whole family or for each pet, so meals and quiet hours follow the clock where you are. The app suggests it when your phone is in another time zone." },
            { q: "What does a cat do instead of a walk?", a: "A cat gets play sessions with a feather wand, and its litter tray needs scooping and a weekly change. Long-haired breeds also need brushing." },
          ],
        },
      ],
    },
    partners: {
      meta: {
        title: "Partners and sponsors — work with PetPrep",
        description:
          "Sponsor the “12 Weeks” series, sponsored content, insurers, founding directory partners, shelters and associations. Labelled, with no influence on content or sources.",
      },
      eyebrow: "Partners and sponsors",
      title: "Reach families right before they decide on a pet.",
      lead:
        "PetPrep is an app and breed register where a family prepares before bringing a dog or a cat home. We look for partners who care about responsible pet ownership and are happy to say so openly, with the cooperation clearly labelled.",
      blocks: [
        {
          type: "prose",
          heading: "Who PetPrep is for",
          paragraphs: [
            "PetPrep speaks to families just before they decide on a pet, and to adults testing whether a breed really suits them. Our reader is not searching blindly: they already know which species and breed they are studying, and in the [animal register](page:animals) they read what that animal needs, with cited sources.",
            "For a partner this is a rare moment: the decision is not yet made, but the interest is concrete. That is why every cooperation is clearly labelled and never changes what families read.",
          ],
        },
        {
          type: "cards",
          heading: "Ways to work together",
          columns: 3,
          items: [
            { title: "Sponsoring the “12 Weeks” series", text: "The series follows 12 weeks of caring for a pet. The sponsor is mentioned in the episode and its description; the sponsor does not edit the series." },
            { title: "Sponsored content on petprep.si", text: "A piece beside a breed page or in the knowledge base. It is always labelled as sponsored, and the sponsor has no influence on the page or its cited sources." },
            { title: "Insurers", text: "Payment per referred contact, or a fixed sponsorship. We pass on a contact only with a parent’s explicit consent and never a child’s data. Lead referral is in preparation and not available yet." },
            { title: "Founding directory partner", text: "For vets, dog schools, groomers and breeders: a highlighted listing with logo, description and link. 190 € per year; the price is locked for founding partners. Places are limited per country." },
            { title: "Shelters and associations", text: "A listing is free. You can recommend PetPrep to adopters so they are better prepared for the animal’s arrival." },
          ],
        },
        {
          type: "list",
          heading: "What we do not do",
          items: [
            "We do not show ads in the children’s app.",
            "We do not sell data.",
            "We do not make health promises.",
            "We do not promote breeds that veterinary associations advise against advertising.",
            "We do not let a sponsor influence content or sources.",
          ],
        },
        { type: "partnerStats" },
        {
          type: "downloads",
          id: "media-kit",
          heading: "Media kit",
          intro: "A short overview of PetPrep for partners and media: what PetPrep is, who it is for, forms of cooperation and content examples.",
          items: [
            { href: "/media/petprep-media-kit-en.pdf", label: "Media kit (English)", meta: "PDF" },
            { href: "/media/petprep-media-kit-sl.pdf", label: "Media kit (Slovenian)", meta: "PDF" },
          ],
        },
        { type: "partnerForm" },
      ],
    },
    investors: {
      meta: {
        title: "Invest in PetPrep — from pet readiness to lifelong pet care",
        description:
          "PetPrep turns a child's promise into proof before a family gets a pet, then becomes an AI assistant for its whole life. Available for iPhone and Android; brief on request.",
      },
      eyebrow: "Investors",
      title: "From a 12-week challenge to a 10–15-year relationship.",
      lead:
        "PetPrep gives parents objective proof of whether their child is ready for a real pet — and then stays with the family for the animal's whole life.",
      blocks: [
        {
          type: "cards",
          heading: "The opportunity",
          columns: 3,
          items: [
            { title: "Problem", text: "Children promise to care for a pet; parents have no neutral way to test it before committing money and years of care." },
            { title: "Solution", text: "A realistic 12-week simulation with a live parent dashboard and an objective Care Score, ending in a Certificate of Responsibility." },
            { title: "Expansion", text: "Once the real pet comes home, an AI assistant for it: collar data, AI first contact with vets, growth and nutrition, DNA tests, partner services." },
          ],
        },
        {
          type: "table",
          heading: "Business model",
          head: ["Stream", "Model", "Status"],
          rows: [
            [
        "7-day free trial",
        "Family's first pet, the full challenge, no card; then €49.99 (acquisition)",
        "In the app",
      ],
            ["12-week PetPrep Challenge", "€49.99 per pet, one-time purchase", "Decided"],
            ["Wishes — things for the pet (looks only)", "In-app purchases: €5.99 per item, treats €2.99 for 10, bundle €15.99; also during the free week", "Available in the app"],
            ["Partner offers", "Commissions from stores, insurers, vets and trainers", "Planned"],
            ["AI assistant for the real pet", "Subscription", "Planned"],
            ["DNA tests for dogs and cats", "Test sales and partner commission", "Planned"],
          ],
        },
        {
          type: "list",
          heading: "Built so far",
          items: [
            "Server-side game engine with real-time sync, tested on whole-day simulations, daylight saving days and family edge cases.",
            "Families with several parents, several children and shared pets, with fair per-child scoring.",
            "Unique photorealistic AI pets with measured and capped AI costs, media stored on rented servers in Germany (Hetzner, EU).",
            "Pet needs based on cited veterinary and kennel-club sources, with every number traceable to its source.",
            "Child safety by design: PIN login without email, minimal data, no ads, verified media only.",
          ],
        },
        {
          type: "prose",
          heading: "Stage",
          paragraphs: [
            "PetPrep launched in the App Store and on Google Play in December 2026. The first market is Slovenia and the region, followed by DACH and the UK; the product is built for global localization from day one.",
            "Founder: David Tacer, software developer and entrepreneur. More [about us](page:about).",
          ],
        },
        { type: "callout", title: "Request the investor brief.", text: "We share the brief, deck and data room on request.", tone: "dark" },
        { type: "contact" },
      ],
    },
    contact: {
      meta: {
        title: "Contact PetPrep — families, privacy, partners, investors",
        description: "Contact PetPrep: questions from families, privacy requests, partnerships and investor enquiries. We reply in English or Slovenian.",
      },
      eyebrow: "Contact",
      title: "We read every message.",
      lead: "Write to the right inbox and we will reply as soon as we can, in English or Slovenian.",
      blocks: [{ type: "contact" }, { type: "company", heading: "Company details" }],
    },
    privacy: {
      navLabel: "Privacy",
      meta: {
        title: "Privacy Policy — PetPrep",
        description: "How PetPrep collects, uses and protects personal data of parents and children, and how to exercise your rights under the GDPR.",
      },
      eyebrow: "Legal",
      title: "Privacy Policy",
      lead: "PetPrep is built mainly for children, so we collect as little as possible and explain exactly what we do with it.",
      blocks: [
        {
          type: "legal",
          sections: [
            {
              heading: "1. Who is responsible",
              paragraphs: [
                "The controller of personal data processed through the PetPrep app and this website is {company}, {address}; {companyIds}. Contact for privacy questions: {privacyEmail}.",
              ],
            },
            {
              heading: "2. What we collect",
              items: [
                "Parent account: name (how your family calls you), email address, password (stored only as a secure hash), your device's time zone, and the time you accepted the terms and this policy.",
                "Sign-in with Google or Apple (in the app): instead of a password we store the account identifier from Google or Apple, your verified email address (with Apple this may be a relay address that hides yours) and the name they pass on to us.",
                "Carer profile (a child or an adult who cares for the pet): a nickname of up to 30 characters and, optionally, a birth year — left empty for an adult. No email, password, surname or date of birth.",
                "Devices: the phone model (for example “iPhone”, never a name the user gave the phone), and for notifications a push token, platform and app version.",
                "Care activity: actions in the simulation (feeding, water, cleaning, walks), daily step totals (or wheelchair push totals in adapted mode — see sections 3 and 4), scores and reports.",
                "The Responsibility Contract: the child's finger signature, stored as a vector line with the time of signing.",
                "Codes: login and invite codes are stored only as hashes and expire.",
                "App error reports: if the app freezes or crashes, it may send a short technical report to our EU server (error type and text, code location, app and OS version, screen name, parent/child role). It contains no name, email address, user ID or IP address, is shared with no third party and is deleted after 30 days.",
                "Early access list (this website): your email address, the language of the page, the page and the form where you signed up, the breed if you chose one, the UTM tags of the link you arrived by (if it had any), the website you came from (its host name only), and the time and wording of your consent. We do not store your IP address. We keep the data on our server in the EU until you ask us to delete it.",
                "Partner form (this website): company name, contact name, email address and message. We use them only to reply to your enquiry, keep them for 12 months and then delete them. The legal basis is your consent, given by ticking the box before sending.",
                "The \"How much work is a dog?\" pages and the breed quiz \"Which breed is for you?\" (this website): if you enter your email and tick the consent box, we store your email address, the time and wording of your consent, where you left it (calculator or quiz result), the page, the breed you chose, whether you looked at a dog or a puppy, the quiz result (up to three breeds) and your answers to the quiz questions, the page language, the UTM tags of the link you arrived by (if it had any), the website you came from (its host name only), and how many times and when you last entered the address. We do not store your IP address or name. We keep the data on our server in the EU until you ask us to delete it. The printable summary is built in your browser and is not sent anywhere.",
                "Redeeming a gift voucher (this website): the parent signs in with Google, Apple or email and password. With email and password, our server checks them against the existing parent account and never stores the password in plain text; from Google or Apple we receive only the account identifier and store no other data from them. A short-lived sign-in token is kept in the browser's memory for at most 15 minutes. While the parent is sent to and returned from Google or Apple, two entries (petprep.signin and petprep.webSession.handoff) exist in the session storage of this browser tab only. They are deleted as soon as the return page reads them and otherwise when the tab is closed; the handoff is accepted only within 60 seconds. After signing out or closing the tab, nothing remains stored in the browser. On our server only short-lived technical records remain: a record of the sign-in token (account ID and times, no name or email) that is deleted automatically within about two days after it expires, and rate-limiting counters (failed attempts per account in hashed form for 15 minutes; requests per network address for at most an hour).",
                "Purchases on this website (gift voucher, Pet Promise Kit): you pay on a Stripe checkout page. You enter your card or other payment details directly with Stripe; we never see or store them. From Stripe we receive and keep your email address, name and country, the product, the amount with VAT, the currency, the language of the purchase, Stripe's payment identifiers and the time of the payment, refund or dispute, plus our own order number. We use your email address to send the voucher code or the kit download links and for support with your order, not for news: buying does not put you on any mailing list. A voucher code is stored only in hashed and encrypted form, together with when and to which family it was redeemed.",
                "\"Where did you hear about PetPrep?\" (app): an optional question at sign-up, or once later on the parent dashboard. We store the answer you choose (for example friends or family, Instagram, school or kindergarten, search), a short note of up to 60 characters only for \"Other\" or \"Ad\", and the time of the answer. Only parents are asked.",
                "Dashboard opens (app): when a parent opens the parent dashboard, we record the time and what opened it (starting the app, returning to it or tapping a notification), at most once every 30 minutes. This tells us whether parents really use PetPrep during the challenge. The records contain no child data and are deleted automatically after 400 days.",
                "\"We got a real pet\" (app, in preparation): if you open this section, we record the first and the last time you opened it. If you answer, we store the price you chose (free only, €2.99 or €5.99 a month) and, only if you tick \"Let me know when it's available\", the email address to notify. Nothing is sold there. You can withdraw the notification at any time in the same place in the app.",
                "In-app purchases: from the store, through RevenueCat, we receive which product was bought, in which store, the transaction number, the time of the purchase or refund and the internal ID of the parent account. We never receive card details.",
                "Server logs: when the app or this website contacts our server, the server records the IP address, the time, the address requested and the type of app or browser. We use this only for security and troubleshooting; only the newest entries are kept and older ones are overwritten automatically.",
              ],
            },
            {
              heading: "3. Health and fitness data (steps, Apple Health and Health Connect)",
              paragraphs: [
                "PetPrep accesses and collects one kind of health and fitness data: how many steps the carer walks each day (physical activity). We use it for one feature only — the pet's daily walk in the simulation: the child walks, and their steps count as the pet's walk.",
                "How we access it: the app on the child's phone counts steps. If you allow it in the system permission dialog, it reads them from Apple Health (iPhone) or Health Connect (Android) — read-only and steps only. Where available it also uses the phone's motion sensor (Android: “Physical activity” permission; iPhone: “Motion & Fitness”); without permission for Apple Health or Health Connect, only the motion sensor counts.",
                "What we collect: the app sends our server only today's step total, its source (Apple Health, Health Connect or the motion sensor) and the time it was sent. We store one daily total per carer profile — never individual movements, routes, location, heart rate, sleep, weight or any other health data. We never write anything to Apple Health or Health Connect.",
                "How we use and share it: step totals are used only to run the walk in the simulation and to show it to the parent (dashboard and reports). We do not use them for advertising, profiling, health assessments or training AI models, we do not sell them, and we do not share them with third parties; only our hosting provider (Hetzner, servers in the EU) stores them on our behalf. Our use of data received from Health Connect complies with the Health Connect permissions policy, including its Limited Use requirements.",
                "Legal basis and retention: reading steps is optional and happens only with the permission you give on the device; we process the daily total to provide the service you chose (performance of a contract). Step totals are included in your family's data export and are deleted together with the carer profile or your account; they leave our encrypted backups within 35 days at the latest.",
                "You can revoke the permission at any time in your device settings: iPhone → Settings → Health → Data Access & Devices → PetPrep; Android → Health Connect → App permissions → PetPrep. The motion sensor permission can be revoked in the phone's settings for the PetPrep app. The walk then counts no new steps.",
              ],
            },
            {
              heading: "4. Adapted mode (wheelchair pushes)",
              paragraphs: [
                "Adapted mode is for children who use a wheelchair: the walk then counts wheelchair pushes instead of steps. A parent turns it on in the app; below we describe what data we process if they do.",
                "If a parent turns on adapted mode for a child, we store only the fact that it is on. We do not ask for or store a reason, diagnosis or health condition.",
                "While it is on, the app on the child's phone reads only wheelchair pushes instead of steps — from Apple Health (recorded by an Apple Watch), with a separate read-only permission. On Android the app does not read pushes; instead, a parent logs the walk minutes. It does not use the motion sensor then. Only today's push count goes to our server; we note on that day that it counts pushes.",
                "A parent can log walk minutes for a child in adapted mode (for today only). We store the date, the number of minutes and which parent logged the walk.",
                "Because the fact that adapted mode is on may indicate a child's health condition, we process it only on the basis of your explicit consent (GDPR Art. 9(2)(a)), which you give as a parent or legal guardian on the child's behalf (GDPR Art. 8) by turning the switch on. You can turn the mode off at any time; the app then counts steps again.",
                "This data (the switch, days counted in pushes and logged walks) is included in your family's data export and is deleted together with the child's profile or your account; it leaves our encrypted backups within 35 days at the latest, like all other data.",
              ],
            },
            {
              heading: "5. What we do not collect",
              items: [
                "No location: PetPrep does not use GPS.",
                "No other health data from Apple Health or Health Connect beyond the daily step count or wheelchair push count.",
                "No advertising and no third-party advertising or tracking SDKs in the app.",
                "No chat between users.",
                "No advertising cookies on this website without your permission. Analytics cookies are set only if you allow them (see Cookies below). Different rules apply to visitors from the USA (section 15).",
              ],
            },
            {
              heading: "6. Why we process data (purposes and legal bases)",
              items: [
                "To provide the service you asked for: accounts, the simulation, the dashboard, reports and notifications (performance of a contract).",
                "To process purchases through the App Store or Google Play (performance of a contract).",
                "For the daily walk (daily step totals — health and fitness data, see section 3): performance of a contract; reading from Apple Health, Health Connect or the motion sensor only with the permission you give on the device.",
                "For adapted mode (the fact that it is on, wheelchair pushes and logged walks): the parent's explicit consent given by turning the switch on (GDPR Art. 9(2)(a) and Art. 8 — see section 4).",
                "To keep the service secure, for example limiting repeated login attempts (legitimate interest).",
                "To operate and secure the service with app error reports that help us fix freezes and crashes (legitimate interest).",
                "To meet legal obligations, such as accounting for purchases (legal obligation).",
                "To email you about the PetPrep launch if you joined the early access list (consent — you can unsubscribe in every email).",
                "To reply to an enquiry sent through the partner form (consent; we keep the data for 12 months).",
                "To send you PetPrep news and tips by email if you entered your email and ticked the consent box on the \"How much work is a dog?\" pages or in the breed quiz (consent – you can unsubscribe in every message and ask us to delete the data at any time).",
                "To understand how visitors use this website, with Google Analytics, only if you allow analytics cookies (consent — you can change it at any time under Cookie settings).",
                "To measure how our ads on Facebook and Instagram perform and to show them to people who may be interested, with Meta Pixel, only if you allow advertising cookies (consent — you can change it at any time under Cookie settings).",
                "To sell and deliver purchases made on this website (sending the voucher code or the kit, support, refunds and disputes) (performance of a contract), and to keep the order records the law requires (legal obligation).",
                "To understand whether PetPrep is useful and how families find it: the answer to \"Where did you hear about PetPrep?\", dashboard opens and answers in \"We got a real pet\" (legitimate interest; the question is optional and we look at the data only as totals).",
                "To let you know when \"We got a real pet\" is available, if you ticked \"Let me know when it's available\" (consent – you can withdraw it at any time in the app).",
                "To send you PetPrep news, tips and offers by email if you ticked this when creating your account in the app or turned it on in the app's settings (consent – you can withdraw it at any time in the app or with the link in every message).",
                "To email you about the service when your trial is about to end or has ended, when nobody has cared for the pet for a while and when the challenge is finished. We send these emails from our own server; they may contain the pet's name but never the child's (legitimate interest – you can switch them off with the link in every such email). We delete the sent copies after 90 days.",
              ],
            },
            {
              heading: "7. Children",
              paragraphs: [
                "Only a parent or legal guardian can create an account and add a child. The parent decides what the child can do and can delete the child's profile at any time. We never ask a child for contact details, never show ads and never allow contact with strangers.",
                "The account holder can also create a carer profile for themselves or for another adult in the family — for example to test whether a breed suits them before buying or adopting. The same rules and the same minimal data apply to such a profile; every protection designed for children applies to it too.",
              ],
            },
            {
              heading: "8. AI-generated images and videos",
              paragraphs: [
                "Each pet's photo and short videos are created by an AI service from a description of the pet only (breed, coat, markings and similar). The description never contains names or any information about your family. Finished media are stored on servers we rent in Germany (Hetzner, EU) and shown through short-lived links.",
              ],
            },
            {
              heading: "9. Service providers",
              items: [
                "Hosting: Hetzner Online (servers in the EU).",
                "AI image and video generation: fal.ai (receives only the pet description).",
                "Push notifications: Apple Push Notification service and Firebase Cloud Messaging via Expo; a notification's title may be the pet's name, if you gave it one, but notifications never contain the child's name.",
                "Purchases: Apple App Store and Google Play; purchase management through RevenueCat (receives the internal ID of the parent account and data about the purchase, never the child's data).",
                "PetPrep news emails: Klaviyo. Only for people who agreed to early access or news, on this website or in the app, it receives the email address, the language, and the date and source of the consent; for website sign-ups also the page and, if you chose them, the animal and the breed. If that person also has a parent account, it receives the registration date, whether the family has a dog or a cat in the app, and whether it has used the trial, bought something or redeemed a voucher. It never receives a child's data or anyone's name. Parents who did not agree to news are not passed to Klaviyo.",
                "Website cookie consent: Kockica (stores your consent choice).",
                "Website analytics: Google Analytics 4 by Google Ireland Ltd., only with your consent; IP addresses are not stored by Google Analytics 4.",
                "Measuring our ads: Meta Pixel by Meta Platforms Ireland Ltd., only if you allow advertising cookies. Meta receives the address of the page you visit, technical data about your browser and device, your IP address and cookie identifiers, and the fact that you tapped a store button, started a purchase or left your e-mail (never the e-mail address itself). It does not run on our pages for children. We and Meta are joint controllers for collecting this data and passing it to Meta; Meta's further processing is described in [Meta's privacy policy](https://www.facebook.com/privacy/policy/).",
                "Website tag management: Google Tag Manager by Google Ireland Ltd.; sets no cookies itself, and the tags it loads follow your consent choice.",
                "Embedded videos: YouTube by Google Ireland Ltd. (youtube-nocookie.com), loaded only after you press play and allow advertising cookies.",
                "Payments on this website: Stripe (Managed Payments). The seller is Link, a Stripe service: it charges VAT, sends the receipt and invoice and handles payment questions and disputes; your statement shows LINK.COM*. Payments are processed by Stripe Technology Europe Ltd. (Ireland) or another Stripe company. For the data you enter at checkout, [Stripe's privacy policy](https://stripe.com/privacy) also applies; Stripe may transfer data outside the EU under its own safeguards. The Stripe account for these sales is held by {distributor}, which sells on behalf of {company}.",
                "Order emails (voucher code, kit links) and account emails (email confirmation and password codes): sent from our own mail server.",
                "Transfers outside the EU: some of these providers (Apple, Google, Meta, Expo, RevenueCat, Klaviyo, Stripe) may also process data in the United States. Such transfers rely on the EU-US Data Privacy Framework where the provider is certified, and otherwise on the standard contractual clauses approved by the European Commission. For details, write to {privacyEmail}.",
              ],
            },
            {
              heading: "10. How long we keep data",
              paragraphs: [
                "We keep your data while your account exists. When you delete a child's profile or your account in the app, the data is deleted immediately and cannot be restored; it leaves our encrypted backups automatically within 35 days at the latest. Records we must keep by law (for example for purchases) are kept for the period the law requires. App error reports are deleted automatically after 30 days.",
                "Website orders (the order, and the buyer's email address, name and country) are kept as long as we need them for delivery, support, refunds and disputes, and as long as accounting and tax rules require. Dashboard opens are deleted after 400 days. Answers to \"Where did you hear about PetPrep?\" and \"We got a real pet\" are kept while your account exists; the email address for the notification is deleted as soon as you withdraw it or delete your account.",
              ],
            },
            {
              heading: "11. Your rights",
              paragraphs: [
                "You have the right to access, correct, export and delete your data, to object to and restrict processing, and to complain to a supervisory authority — in Slovenia the Information Commissioner (Informacijski pooblaščenec). In the app you can export all your family's data as a file (Control → Account → Export my data) and delete a child's profile or your whole account. For anything else, write to {privacyEmail}. You also have the right to receive your data in a machine-readable form, and you can withdraw any consent at any time; this does not affect processing before the withdrawal. We answer requests within one month. An account needs a name and an email address; everything else is optional. We do not make automated decisions that have legal or similarly significant effects on you or your child.",
              ],
            },
            {
              heading: "12. Security",
              paragraphs: [
                "Passwords and codes are stored as hashes, connections are encrypted, live updates are only delivered to members of your family, and AI media are verified before they reach a child's screen.",
              ],
            },
            {
              heading: "13. Changes",
              paragraphs: ["We will tell you about important changes in the app before they take effect. The date at the top shows the latest version."],
            },
            {
              heading: "14. YouTube API Services",
              paragraphs: [
                "PetPrep publishes its own short videos to its own YouTube channel (@petprep-si) with an internal tool that uses YouTube API Services. The tool signs in only to our own channel, with our own Google account. It never asks visitors of this website or users of the app to sign in with Google, and it does not access, collect, store or share any data of YouTube users.",
                "When you watch our videos on YouTube or embedded on this website, the [YouTube Terms of Service](https://www.youtube.com/t/terms) apply, and Google processes data as described in the [Google Privacy Policy](https://policies.google.com/privacy).",
                "The only data the tool keeps is about our own uploads: video ID, title and upload time. The authorization we gave the tool can be revoked at any time on the [Google security settings page](https://security.google.com/settings/security/permissions); after it is revoked, we delete the stored authorization tokens within 7 days.",
              ],
            },
          ],
        },
        {
          type: "cookies",
          heading: "15. Cookies",
          paragraphs: [
            "Necessary cookies keep the website working and remember your consent choice. All other cookies are set only if you allow them in the banner, by category: functional (extra features), analytics (Google Analytics: which pages are visited) and advertising (Meta Pixel, which measures our ads on Facebook and Instagram, and YouTube videos embedded on some pages; we do not run ads on this website). Google Tag Manager itself sets no cookies, and every tag it loads follows your choice. You can change or withdraw your choice at any time.",
            "Visitors from the USA: wherever this policy says that analytics or advertising cookies are set only with your consent, a different rule applies if your browser's time zone is in the USA. We do not show the banner there, and these cookies are on from the start, except on our pages for children, where Google Analytics, Google Tag Manager and Meta Pixel do not run. You can turn them off at any time under Cookie settings at the bottom of every page. If you turn them off, we remember it for up to 400 days in a necessary cookie (petprep_cookie_optout). If your browser sends the Global Privacy Control signal, we treat it as an opt-out and do not turn them on. We read the time zone only in your browser; we do not store it or send it to anyone for this purpose.",
            "The table below is generated automatically by the consent banner from what it finds on this website, so it lists the cookies we actually use.",
            "Session storage of this browser tab: when you arrive, the site remembers in the tab’s session storage (key petprep.utm) the utm_* tags of the link you came by and the host name of the first other website you came from. It is not a cookie, stays in your browser, is deleted when you close the tab and is sent to us only if you submit an email form and give your consent, so we can see which campaign the sign-up came from.",
            "Local storage of this browser: when you close the app sign-up bar or pop-up, or leave your email in an early-access form, the site notes this in your browser’s local storage (key petprep.prompt: the time you closed it and that a sign-up was made; no email address and no identifier) so that it does not ask again. It is not a cookie, stays in your browser and is never sent to us. If you choose a town in the list of grooming salons, the site remembers it in the same way (key petprep.groomerTown).",
          ],
          settings: "Change cookie settings",
          fallback: "The cookie list loads with the consent banner. If you do not see it, allow scripts on this page or write to {privacyEmail}.",
        },
      ],
    },
    terms: {
      navLabel: "Terms of use",
      meta: {
        title: "Terms of Use — PetPrep",
        description:
          "The terms for using the PetPrep app and website: accounts and child profiles, the 12-week challenge and certificate, purchases and refunds, AI content, adapted mode, fair use, deletion and governing law.",
      },
      eyebrow: "Legal",
      title: "Terms of Use",
      lead: "The rules for using PetPrep, written to be read.",
      blocks: [
        {
          type: "legal",
          sections: [
            {
              heading: "1. The service",
              paragraphs: [
                "PetPrep is provided by {company}, {address}; {companyIds} — the same company that is the data controller under the privacy policy. These terms apply to the PetPrep app and the petprep.si website.",
                "In the App Store and Google Play the PetPrep app is distributed on behalf of {company} by {distributor}, {distributorAddress}; {distributorIds}, which is why the store names it as the seller. Payments are processed by Apple and Google. {company} is responsible for the service, its content and operation and for user support.",
                "PetPrep is a pet-care simulation. It helps families and individuals find out whether they are ready to care for a real pet — children, and adults who want to test whether a breed suits them before buying or adopting. It is an educational tool, not veterinary or other professional advice.",
              ],
            },
            {
              heading: "2. Accounts, profiles and children",
              items: [
                "Accounts are created by adults: parents, legal guardians or adults using PetPrep for themselves. When you register, you agree to these terms and the privacy policy.",
                "Carers (children or adults) look after the pet through a carer profile created by the account holder, who can also create one for themselves. A profile needs only a nickname and, optionally, a birth year — we need nothing more about a child, so please do not enter it anywhere in the app.",
                "A child signs in with a 6-digit code (PIN) that you create in your app. The code is short-lived and works only once; give it only to the child it is meant for.",
                "As a parent or legal guardian you are responsible for how your child uses PetPrep: whether it suits them, how much time they spend on it and whether they are safe on walks (for example in traffic). You can stop the game for any pet at any time.",
                "You can invite another parent into the family with an invitation code; both see all of the family's data and both can stop the game.",
                "Provide accurate information and keep your password, codes and devices secure.",
              ],
            },
            {
              heading: "3. The 12-week challenge, Care Score and certificate",
              items: [
                "The challenge lasts 12 weeks (84 programme days) and starts with the purchase or, for a pet with the free week, at its birth (when the contract is signed); the free week counts towards the 12 weeks. Each carer has their own finish. Time while the game is waiting for payment does not count towards the 12 weeks. If you upgrade a free pet to the challenge, the 12 weeks start with the purchase; the pet's age does not reset, and the days before the purchase stay visible in the history, marked “before the challenge”, but count neither towards the 12 weeks nor towards the Care Score or the certificate.",
                "The Care Score (0–100) shows what share of the expected routines (feeding, water, cleaning, the walk, a training session) the carer did themselves; each illness of the pet lowers it. Time while the game is stopped, while the pet is at the vet, and quiet hours never count against the carer.",
                "After 12 weeks a final score is recorded and does not change later; care after the challenge does not affect it. With a score of 70 or more you can create a Responsibility Certificate (PDF) in the app; below 70 you get a challenge report.",
                "If food, water or cleanliness stays at 0% for 24 hours, the pet is “taken to the shelter” (game over). The game with that pet ends, there is no certificate, and you get a challenge report.",
                "The Care Score and the certificate only show how the carer looked after a simulated pet in the app. They are not a guarantee that a child, or anyone else, is ready for a real pet, not a professional assessment, and no substitute for your own judgement or the advice of a vet, breeder or shelter. The decision about a real pet is always yours.",
                "The game rules (meals, walks and care by breed and age) are simplified and based on public sources. They are not veterinary advice; ask a vet about the health and care of a real animal.",
              ],
            },
            {
              heading: "4. Free and paid features, purchases and refunds",
              items: [
                "The family's first new pet gets a free week: the full challenge for 7 days from its birth, with every image and video, no payment details and no automatic charge. There is one free week per family. If no one buys the challenge, the pet sleeps after the 7 days: its needs stop and nothing is lost, until a parent buys the challenge and the same pet carries on. Mixed-breed dogs and domestic cats created free before the free week was introduced stay free: a free pet has no 12-week programme and no certificate, the parent sees the last 7 days of history, and the pet has a basic set of images and videos.",
                "The 12-week PetPrep Challenge is a one-time purchase, not a subscription (€49.99 in Slovenia; the store shows the price for your country). In the current version of the app you can choose it with any breed, including the mixed-breed dog and the domestic cat. One purchase is one challenge for one pet; each new challenge with a new pet is a new purchase. Siblings caring for the same pet pay once.",
                "A parent can upgrade a free mixed-breed dog or domestic cat that someone already looks after to the challenge, at the same price and with the same pet. An upgrade is not possible after a game over or for mixed-breed dogs created in an early version of the app; the app shows when this applies. A pet on the challenge (including an upgraded pet and a mixed-breed dog or domestic cat chosen for the challenge) cannot be switched back to the free plan; only a refund returns a mixed-breed dog or domestic cat to it (see below).",
                "A parent buys in their own app through the App Store or Google Play; there are no purchases in the child's app. The store processes the payment under its own terms.",
                "You can create a challenge pet before buying. Until the challenge is paid, the game is paused: the pet waits safely, its needs do not drop and nothing gets worse. Once you buy, the game continues where it stopped.",
                "Refunds are handled by the App Store and Google Play under their own rules; request one from the store where you bought. If the store refunds a purchase before the challenge is finished, that pet's game is paused again. Images and videos created after the purchase remain. A mixed-breed dog or domestic cat that was free before the purchase is not paused but returns to the free plan: the challenge ends without a certificate, the free-plan rules apply again and the pet shows its basic set of images and videos again. If you later buy the challenge again for that pet, a new 12 weeks start with the new purchase.",
                "After a game over (shelter), a purchase does not unlock the pet; a new challenge is a new pet and a new purchase.",
                "Wishes (things for the pet, once available): a child can ask, but only a parent can buy, in their own app. A bought item belongs to the pet it was bought for and is looks only — it does not affect the game, the score or the certificate. After a game over or when the pet is deleted, the purchase stays used and is not refunded. If the store refunds the purchase, the item (for treats, the unused treats) is removed.",
                "If you delete a pet, a child or the account while a purchased challenge is still running, the purchase stays used: it does not move to another pet and deleting is not a refund. The app warns you first and asks you to confirm.",
                "Chapters (once we switch them on in the app; at first only for dogs that arrived as puppies): after the 12-week challenge the same pet can continue with chapter 2 “Teenager” (8 weeks, €19.99) and then chapter 3 “Senior years” (6 weeks, €14.99); prices are for Slovenia, the store shows the price for your country. Each chapter is a one-off purchase for one pet, not a subscription. When a chapter ends, the pet stops ageing until you buy the next one, and caring for it can go on. A chapter certificate needs a Care Score of 70 or more, and for chapter 2 also all three teenage commands. Your child can send you a wish for the next chapter, but only a parent can buy; you can turn the reminders off in the app. If the store refunds a chapter purchase, the chapter ends without a certificate.",
                "On petprep.si you can buy a gift voucher for the 12-week challenge and the printable Pet Promise Kit (PDF). Payment goes through Stripe Managed Payments: the seller is Link, a Stripe service, which charges VAT, sends the receipt and invoice and handles payment questions and disputes; your statement shows LINK.COM*. The payment terms shown at checkout also apply. {distributor} sells these products on behalf of {company}; {company} is responsible for the voucher, the code, the kit and support.",
                "Gift voucher: one voucher is one 12-week challenge for one pet, with any species and breed in the app. You get the code on the page after payment and by email. The voucher is valid for 12 months from purchase. A parent redeems it on petprep.si by signing in to their PetPrep account and then assigns the challenge to a pet in the app; the 12 weeks start then. A redeemed challenge does not expire.",
                "Voucher refunds: an unredeemed voucher can be refunded within 14 days of purchase; write to {helloEmail} with the order number from the email. A redeemed voucher is not refunded, unless the law or Link's terms give you that right. In some cases Link may refund a purchase on its own (within 60 days). After any refund the code no longer works; if it was already redeemed, the purchased challenge is withdrawn as described above for refunds. Your statutory consumer rights are not affected.",
                "Pet Promise Kit: you download the PDF files through the links on the page after payment and in the email. After a refund the links no longer work.",
                "Right of withdrawal: if you are a consumer in the European Union, you can withdraw from a purchase on this website (the voucher or the Pet Promise Kit) within 14 days without giving a reason. Write to {helloEmail} with the order number, or contact Link's customer support. For purchases in the App Store or Google Play, request a refund from Apple or Google, which handle payments and refunds there.",
                "We use the buyer's email address only to send the code or the kit links and for support with the order (privacy policy, section 2).",
              ],
            },
            {
              heading: "5. AI-generated images and videos",
              items: [
                "Pet images and videos are generated by artificial intelligence (AI) only from a description of the pet (breed, colour, coat and so on), never from data about your family. They are illustrations of a simulated pet and may not perfectly match any real animal or breed standard.",
                "Where we show them publicly, such as the breed portraits on this website, they are labelled as AI-generated.",
                "A look is not necessarily unique: pets of the same breed and colour may share the same images and videos, and free pets get one of their breed's shared looks. A pet in the free week or on a paid challenge has a larger set of videos than a free pet.",
                "After the contract is signed or a purchase is made, preparing the images and videos can take a few minutes; meanwhile the app shows that the pet is getting ready and marks whatever is still being prepared.",
                "Breed facts in the app and in the animal register on this website are summarised from the public sources we cite and are not verified by a vet.",
              ],
            },
            {
              heading: "6. Steps, health data and adapted mode",
              items: [
                "The daily walk counts the carer's real steps. If you allow it, the app reads them from Apple Health or Health Connect, read-only (it never writes anything there), or from the phone's motion sensor. Which data we process is described in the privacy policy (section 3).",
                "Adapted mode is for children who use a wheelchair: the walk then counts wheelchair pushes instead of steps. You can use it if the feature is available in your version of the app. A parent turns it on for an individual child; turning it on is your consent and turning it off withdraws it (privacy policy, section 4).",
                "In adapted mode a parent can log walk minutes for the child, for today only. You are responsible for these entries: log only walks that really happened, as they count towards the Care Score and the certificate.",
                "PetPrep does not use location and does not warn about dangers during a walk; keeping walks safe is up to you.",
              ],
            },
            {
              heading: "7. Notifications",
              paragraphs: [
                "If you allow them on the device, the app sends push notifications: reminders to the carer, alerts to parents when a pet has no food, water or cleanliness, and news about illness, game over and the end of the challenge. A notification's title may be the pet's name, if you gave it one; notifications never contain the child's name and are not sent during quiet hours. You can withdraw permission at any time in the device settings; without notifications a carer may miss routines, which affects the game and the score. Parents also get reminders about the free week (the day before it ends, when it ends, 7 and 30 days later) and, at most once per free pet, a reminder about the challenge when someone has looked after it on at least 5 of its first 7 days.",
              ],
            },
            {
              heading: "8. Fair use",
              items: [
                "Do not try to cheat the step or push count, log walks that did not happen, access other families' data, reverse engineer or disrupt the service.",
                "Do not give pets offensive or inappropriate names, and do not enter personal data about a child that the app does not ask for.",
                "We may limit or suspend accounts that break these rules or put children at risk, and we may remove an inappropriate pet name.",
              ],
            },
            {
              heading: "9. Intellectual property",
              paragraphs: [
                "PetPrep, its logo, design, software and content belong to {company} or its licensors. You may use the app, and your pet's images, videos and certificate, for your family's personal, non-commercial use — for example, sharing them with relatives.",
              ],
            },
            {
              heading: "10. Liability",
              paragraphs: [
                "We work to keep PetPrep available and accurate, but it also relies on services of others (the app stores, Apple Health, Health Connect, push notifications, the AI service) that we do not control. To the extent permitted by law, we are not liable for indirect damage or for decisions about buying or adopting a real pet. Nothing in these terms limits rights you have as a consumer under mandatory law. We are responsible for the app and paid digital content conforming to the contract, as consumer law requires; if something does not work as it should, write to {helloEmail}.",
              ],
            },
            {
              heading: "11. Deleting your account and ending use",
              paragraphs: [
                "You can delete a child's profile or your account at any time in the app. Deletion is immediate and permanent; when the last parent of a family deletes their account, the whole family is deleted. You can export your data first (Control → Account → Export my data). What happens to the data is described in the privacy policy; what happens to a purchase is described in section 4.",
              ],
            },
            {
              heading: "12. Changes to these terms",
              paragraphs: [
                "We update these terms when the app or the law changes. We will tell you about important changes in the app before they take effect. The date at the top shows the latest version. If you do not agree with a change, you can delete your account at any time.",
              ],
            },
            {
              heading: "13. Law and disputes",
              paragraphs: [
                "These terms are governed by the law of the Republic of Slovenia. Consumers may also rely on the mandatory protections of the country where they live. If something is wrong, write to {helloEmail} first and we will try to resolve it together. We do not recognise any out-of-court consumer dispute resolution provider as competent for resolving consumer disputes with us. This does not affect your right to go to court.",
              ],
            },
            {
              heading: "14. Contact",
              paragraphs: [
                "Questions about these terms: {termsEmail}. Service provider: {company}, {address}; {companyIds}. Privacy questions: {privacyEmail}.",
              ],
            },
          ],
        },
      ],
    },
    childSafety: {
      navLabel: "Child safety",
      meta: {
        title: "Child safety — how PetPrep protects children",
        description:
          "How PetPrep protects children: parent-created accounts, code login without email, minimal data, no ads or chat, no location tracking, verified media.",
      },
      eyebrow: "Trust",
      title: "Built for children from the first line of code.",
      lead: "A child is the main user of PetPrep, so safety and privacy are product rules, not settings.",
      blocks: [
        {
          type: "cards",
          heading: "Our standards",
          columns: 2,
          items: [
            { title: "Parents create every account", text: "Children cannot sign up on their own. A parent adds the child and generates a single-use login code valid for 15 minutes." },
            { title: "No email or password for kids", text: "A child logs in with the parent's code. Wrong, expired and used codes all get the same answer, so nobody can guess which children exist." },
            { title: "Minimal data", text: "A nickname and, optionally, a birth year. No surname, no date of birth, no photos of the child." },
            { title: "No ads, no chat, no strangers", text: "There is no advertising and no way to contact other users." },
            { title: "No location tracking", text: "Walks count steps only — from Apple Health or Health Connect (with your permission, read-only) or from the phone's motion sensor. GPS is not used." },
            { title: "Private live updates", text: "Real-time updates reach only the children who care for that pet and the parents of the same family." },
            { title: "Verified media", text: "Only images and videos produced for PetPrep and checked by our server are shown, from our storage in the EU." },
            { title: "No child names in notifications", text: "Notifications never include the child's name, because they can appear on a lock screen. Only the pet's name, if you gave it one, may appear as the title." },
          ],
        },
        {
          type: "list",
          heading: "Parents stay in control",
          items: [
            "Quiet hours for school and sleep, with no notifications.",
            "A pause button that locks the child's screen live.",
            "Sign a child out of every device at once.",
            "Export or delete all data instantly from the app.",
          ],
        },
        { type: "callout", title: "Report a concern", text: "If something in PetPrep worries you, write to us and we will respond with priority.", tone: "dark" },
        { type: "contact" },
      ],
    },
    accessibility: {
      navLabel: "Accessibility",
      meta: {
        title: "Accessibility — PetPrep for every child",
        description:
          "How PetPrep adapts to children who find swipes hard, use VoiceOver or TalkBack, or prefer less motion — with the same rules and points for everyone.",
      },
      eyebrow: "Trust",
      title: "Every child can take care of their pet.",
      lead: "Some children find swipes hard, use a screen reader or prefer less motion on screen. PetPrep adapts to them — with the same rules, the same points and the same certificate as everyone else.",
      blocks: [
        {
          type: "cards",
          heading: "In the app",
          columns: 3,
          items: [
            { title: "Easier gestures", text: "Instead of swiping, the child holds a finger down or presses a button — in every swipe game: brushing, the feather wand, changing the litter and throwing the ball. A parent turns it on for each child in the parent area." },
            { title: "Screen readers", text: "With VoiceOver or TalkBack on, the games switch to holding by themselves. The pet header reads out everything about the pet, and each step in the care games is its own button." },
            { title: "Less motion", text: "When the phone is set to reduce motion, pulsing buttons and the swaying Curio stand still." },
          ],
        },
        {
          type: "cards",
          heading: "Coming with the next app update",
          items: [
            { title: "Wheelchair walks", text: "In adapted mode, wheelchair pushes count exactly like steps — one push is one step. A parent can also log today's walk minutes, so the child doesn't have to do anything extra. A parent turns it on for each child, and turning it off removes the marker from the history." },
          ],
        },
        { type: "callout", title: "The same challenge for everyone", text: "Adaptations change how a child plays, never what counts. Scores, timing and the Responsibility Certificate work exactly the same. We never ask why a child needs an adaptation.", tone: "mint" },
        { type: "callout", title: "Something doesn't work for your child?", text: "Tell us what got in the way and we will look at it.", tone: "dark" },
        { type: "contact" },
      ],
    },
    deleteAccount: {
      navLabel: "Delete account",
      meta: {
        title: "Delete your PetPrep account and data",
        description:
          "How to delete your PetPrep account in the app or by e-mail, which data is deleted, what is kept and for how long.",
      },
      eyebrow: "Trust",
      title: "Delete your PetPrep account",
      lead: "You can delete your account and your family's data at any time — in the app, instantly, or by e-mail if you no longer have the app.",
      blocks: [
        {
          type: "steps",
          heading: "Delete your account in the app (instant)",
          items: [
            { title: "Sign in as a parent", text: "Open PetPrep, tap “I'm a parent” and sign in." },
            { title: "Open your account", text: "Go to Controls → Account. Optional: tap “Export my data” first to keep a copy." },
            { title: "Delete", text: "Tap “Delete account”, confirm with your password (or your Google / Apple sign-in) and type DELETE, then tap “Delete for good”." },
            { title: "Done", text: "Deletion is immediate and cannot be undone. All your devices and your children's devices are signed out." },
          ],
        },
        {
          type: "prose",
          heading: "No longer have the app? Request deletion by e-mail",
          paragraphs: [
            "Write to [privacy@petprep.si](mailto:privacy@petprep.si) from the e-mail address of your PetPrep parent account, with the subject “Delete my account”. We confirm that the request comes from the account owner and delete the account within one month at the latest (usually within a few days), then confirm by e-mail.",
            "To delete only one child's profile, sign in as a parent and open the child in Controls → Children → Delete profile.",
          ],
        },
        {
          type: "table",
          heading: "What is deleted and what is kept",
          head: ["Data", "What happens"],
          rows: [
            ["Your parent account (name, e-mail, password, Google / Apple sign-in link)", "Deleted immediately"],
            ["If you are the family's only parent: children's profiles (nickname, birth year), pets, AI pictures and videos, contracts and signatures, care log, Care Scores, certificates, step counts, quiet hours, login codes", "Deleted immediately"],
            ["If another parent remains in the family", "Only your account is deleted; the family stays with the other parent"],
            ["Devices and notification tokens", "Signed out and deleted immediately"],
            ["Purchase records (product, date, store transaction ID, an anonymous purchase ID — no name or e-mail)", "Kept for as long as accounting and tax law requires, no longer linked to your family"],
            ["AI cost records", "Kept for accounting without any link to you, your children or your pets"],
            ["Encrypted backups", "Removed automatically within 35 days"],
          ],
          note: "Purchases themselves are handled by the App Store and Google Play; their records are kept by Apple and Google under their own policies. A challenge that was bought but not finished is not refunded when you delete the account.",
        },
        { type: "callout", title: "Questions?", text: "Write to privacy@petprep.si. Details are in our privacy policy.", tone: "dark" },
      ],
    },
    animals: {
      meta: {
        title: "PetPrep animal register — species and breeds, with sources",
        description:
          "Dogs, cats and their breeds: what each needs, who it suits and how PetPrep simulates it. Search and compare breeds; every fact links to its source.",
      },
      navLabel: "Animals",
      eyebrow: "Animal register",
      title: "Know the animal before it comes home.",
      lead:
        "What each species and breed in PetPrep really needs — from kennel clubs, cat registries, veterinary charities and studies, with every source linked. Plus the rules PetPrep uses to simulate it.",
      blocks: [{ type: "animalsHub" }],
    },
    about: {
      meta: {
        title: "About PetPrep — company, founder and how we source pet facts",
        description:
          "Who makes PetPrep: founder David Tacer, our mission, and how the animal register sources and checks its facts.",
      },
      navLabel: "About us",
      eyebrow: "About us",
      title: "Who makes PetPrep.",
      lead: "PetPrep is made in Maribor, Slovenia, by a small software company. This page says who we are, why we build PetPrep and how we decide what the app and the animal register say about animals.",
      blocks: [
        {
          type: "letter",
          id: "founder",
          heading: "Why I built PetPrep",
          paragraphs: [
            "In July 2026 our pug Toja died. She was 16. Most of the time, I was the one who looked after her. Now our kids want a new pet.",
            "We test-drive a car before we buy it. We never test-drive a dog.",
            "I build software. So instead of saying yes or no, I built them a test: 12 weeks of caring for a pet before the real one comes.",
            "It caught on at home fast. A friend of my kids came over and said: “We could go walk your pet.” Now it's our hashtag: [#walkyourpet](page:walkyourpet). One morning at 8 a.m., one of the kids was putting on shoes. I asked: “Where are you going?” “For a walk. With the dog.” We don't have a dog. The dog lives on the phone. The steps are real.",
            "Next time a child says “I promise”, say: “Show me. Twelve weeks.”",
          ],
          signature: "David Tacer",
          role: "Founder of PetPrep",
          photo: { src: "/team/david-tacer.webp", alt: "David Tacer, founder of PetPrep" },
        },
        {
          type: "memorial",
          id: "toja",
          heading: "In memory of Toja",
          paragraphs: [
            "Dear Toja,",
            "you came to us as a little bundle that fell asleep on a cushion. You stayed for 16 years. Thank you for every walk and every morning.",
            "A dog is not for one summer, it is for life. You taught us that. Because of you, we know what it means to promise a dog that you will take care of it.",
            "We miss you ❤️",
          ],
          photos: [
            { src: "/team/toja-puppy.webp", alt: "Toja as a puppy, asleep on a cushion", caption: "Puppy" },
            { src: "/team/toja-leaves.webp", alt: "Toja standing in autumn leaves with her mouth open", caption: "In the autumn leaves" },
            { src: "/team/toja-david.webp", alt: "David and Toja sitting side by side in the sun", caption: "Together", wide: true },
            { src: "/team/toja-old.webp", alt: "Toja, a grey pug, in her bed", caption: "At 16" },
          ],
        },
        {
          type: "prose",
          id: "company",
          heading: "The company",
          paragraphs: [
            "PetPrep is provided by PetPrep d.o.o., a software development and publishing company (private limited company) with its registered office in Maribor, Slovenia. The same company operates this website and the PetPrep app and is the controller of personal data (see the [privacy policy](page:privacy)).",
          ],
        },
        { type: "company" },
        {
          type: "prose",
          id: "mission",
          heading: "Our mission",
          paragraphs: [
            "Every family hears “I promise I'll take care of it.” PetPrep turns that promise into proof: for 12 weeks a child — or an adult who wants a particular breed — cares for a lifelike AI pet with a real animal's daily needs, and the parent sees every day how the care holds.",
            "Failing in the simulation is a good result too: the family finds out before a real animal suffers, and before committing to years of care and costs. When a real pet does come home, we want PetPrep to stay useful for the animal's whole life.",
          ],
        },
        {
          type: "list",
          id: "methodology",
          heading: "How the animal register is built",
          intro: "The [animal register](page:animals) and the app use the same data. These rules decide what it may say:",
          items: [
            "Every fact names its source and links to it. Sources are graded by how much weight they deserve: A — breed standards, peer-reviewed papers and veterinary association guidelines; B — advice pages of veterinary hospitals, universities and national animal-welfare charities; C — secondary summaries (encyclopedias, press articles), used only together with an A or B source.",
            "Only sourced facts are shown as facts. A value that no source supports is not published. Where sources disagree, each one is shown with its own value.",
            "Game rules are not veterinary advice. Where the game needs a number that sources do not give exactly (for example a daily step goal), PetPrep decides it from the sources and shows it only under “How PetPrep simulates it”, labelled as a game rule.",
            "Health notes are for information only. They summarise what the sources say about a breed and have not been reviewed by a veterinarian. For a real animal, ask a vet.",
            "Breed standards are summarised in our own words, never copied at length, and a breed is never called “hypoallergenic”.",
            "The register is generated from PetPrep's research data, the same data the app uses. When a source or a value changes, the register is exported again and each breed page shows the date of its last update. If you spot a mistake, write to hello@petprep.si.",
          ],
        },
        { type: "callout", title: "Questions about PetPrep?", text: "Write to the right inbox on the contact page — families, privacy, partners or investors.", tone: "mint" },
        { type: "contact" },
      ],
    },
    curio: {
      meta: {
        title: "Meet Curio — the PetPrep mascot",
        description:
          "Curio is PetPrep's mascot: the curious little cube from our logo and the star of our short videos. Who it is, how it differs from the lifelike pet in the app, pictures and a media kit.",
      },
      navLabel: "Meet Curio",
      eyebrow: "Our mascot",
      title: "Meet Curio.",
      lead: "Curio is the curious little cube from the PetPrep logo, brought to life. It stars in our short videos as the pet that waits by the door for someone to keep a promise. It is our mascot — not the pet you care for in the app.",
      hero: { src: "/curio/curio-waving.webp", alt: "Curio, the PetPrep mascot: a soft graphite cube with big white eyes, a small raspberry nose and a mint collar, waving.", width: 720, height: 948 },
      blocks: [
        {
          type: "prose",
          id: "who",
          heading: "Who is Curio?",
          paragraphs: [
            "Curio started as the mark in our logo: a rounded graphite square with two big eyes looking up and to the right, and a small raspberry nose. In Slovenian we call it Radovednež — “the curious one”. In October 2026 it got short arms, stubby legs and a mint collar with a round tag, and became a character.",
            "Curio has no mouth. Everything it feels shows in its eyes: wide open when someone whispers “walk?”, two sleepy lines when nobody has come home yet, happy arcs when the bowl is full.",
            "Curio is an “it” — not a boy or a girl, not a dog or a cat. It stands for every pet that waits, every day, for someone to keep a promise.",
          ],
        },
        {
          type: "cards",
          id: "facts",
          heading: "Curio at a glance",
          columns: 3,
          items: [
            { title: "Name", text: "Curio in English, Radovednež in Slovenian." },
            { title: "Made of", text: "Soft graphite, a mint collar and a raspberry tag — the PetPrep colours." },
            { title: "Speaks", text: "Never. Only with its eyes." },
            { title: "Loves", text: "Walks, a full bowl, and kids who come back on day 15." },
            { title: "Lives", text: "In our short videos on [TikTok](https://www.tiktok.com/@petprep.si) and [Instagram](https://www.instagram.com/petprep.si/), @petprep.si." },
            { title: "Job", text: "Reminding families, with a wink, that a pet needs care every single day." },
          ],
        },
        {
          type: "pair",
          id: "not-the-pet",
          heading: "Curio is not the pet in the app",
          intro: "In our videos Curio plays a pet that needs care, because every pet does. In PetPrep, children — and adults testing a breed — care for something much closer to the real thing.",
          items: [
            {
              src: "/curio/curio-profile-light.webp",
              alt: "Curio, the cartoon mascot, waving on a light background.",
              label: "Mascot",
              title: "Curio — our mascot",
              text: "A cartoon character for our videos, stickers and this page. It shows what PetPrep is about. You can't adopt it.",
            },
            {
              src: "/animals/dogs/labrador-retriever.webp",
              alt: "A lifelike AI-generated portrait of a Labrador Retriever, as pets look in the PetPrep app.",
              label: "In the app · AI image",
              tone: "mint",
              title: "Your pet in PetPrep",
              text: "A lifelike AI simulation of a real breed — like this [Labrador Retriever](+breed:labrador_retriever) — with a real animal's daily needs: meals, water, walks counted in real steps, cleaning and training. See [how it works](+page:howItWorks).",
            },
          ],
        },
        {
          type: "gallery",
          id: "gallery",
          heading: "Curio in pictures",
          intro: "Curio is a stylised 3D character made with AI tools from our own design. New scenes appear in our videos first.",
          items: [
            { src: "/curio/curio-profile-mint.webp", alt: "Curio waving on a mint background.", caption: "Hello! The classic wave.", bg: "mint" },
            { src: "/curio/curio-shelf.webp", alt: "Curio standing on a white shelf, waving.", caption: "On the shelf, waiting for someone." },
            { src: "/curio/curio-character-sheet.webp", alt: "Curio from the front, side and back, with four eye expressions.", caption: "From every side, and how its eyes show feelings." },
            { src: "/curio/curio-waving.webp", alt: "Curio on a transparent background.", caption: "Cut out — ready for your post (see the media kit).", bg: "graphite" },
          ],
        },
        {
          type: "downloads",
          id: "media-kit",
          heading: "Media kit",
          intro: "For creators, journalists and partners writing about PetPrep. Questions or ideas for a collaboration: hello@petprep.si.",
          all: { href: "/curio/petprep-curio-media-kit.zip", label: "Download everything", meta: "ZIP, 1.1 MB" },
          items: [
            { href: "/curio/kit/curio-transparent.png", label: "Curio, transparent background", meta: "PNG, 848 × 1117" },
            { href: "/curio/kit/curio-square-light.png", label: "Curio, square, light", meta: "PNG, 1080 × 1080" },
            { href: "/curio/kit/curio-square-mint.png", label: "Curio, square, mint", meta: "PNG, 1080 × 1080" },
            { href: "/curio/kit/curio-character-sheet.jpg", label: "Character sheet", meta: "JPG, 823 × 1080" },
            { href: "/curio/kit/petprep-logo-horizontal.svg", label: "PetPrep logo", meta: "SVG" },
            { href: "/curio/kit/petprep-mark.svg", label: "PetPrep mark", meta: "SVG" },
          ],
          rulesHeading: "Using Curio",
          rules: [
            "Use Curio in posts, articles and videos about PetPrep. For ads, products or merchandise, ask us first.",
            "Show Curio as it is: graphite cube, white eyes, raspberry nose, mint collar. Don't add a mouth, ears, fur or eyebrows, and don't change its colours or stretch it.",
            "Curio is the PetPrep mascot. Don't present it as the pet in the app or as a real dog or cat.",
            "Don't use Curio in a way that suggests PetPrep endorses another product, cause or person.",
          ],
        },
        {
          type: "faq",
          id: "questions",
          heading: "Questions about Curio",
          items: [
            { q: "Is Curio a dog or a cat?", a: "Neither. Curio is a little cube from our logo. It plays a pet in our videos, but it is not any species." },
            { q: "Can my child look after Curio in the app?", a: "No. In the app your family cares for a lifelike pet of a real breed, with the same daily needs as the real animal. Curio only appears in our videos and on the website." },
            { q: "Why doesn't Curio have a mouth?", a: "Because our logo doesn't. Curio says everything with its eyes — and it never begs for treats out loud." },
            { q: "Where can I see new Curio videos?", a: "On TikTok and Instagram, @petprep.si." },
          ],
        },
      ],
    },
    care: {
      meta: {
        title: "Pet care knowledge — what dogs and cats can eat, with sources | PetPrep",
        description:
          "Which foods are toxic, risky or fine for dogs and cats — the reason, the signs and what to do, with every source linked. Made by PetPrep for families getting ready for a pet.",
      },
      navLabel: "Care",
      eyebrow: "Care knowledge",
      title: "What is safe for your pet?",
      lead:
        "Clear, sourced answers for families: which foods are toxic, which are risky and which are fine as a treat — for dogs and cats, with more species to come. Every answer links its sources.",
      blocks: [{ type: "careHub" }],
    },
    coloring: {
      meta: {
        title: "Free printable dog and cat coloring pages for kids | PetPrep",
        description:
          "Free coloring pages to print: golden retriever, labrador, border collie, mixed-breed puppy, kitten and Curio. A4 and US Letter PDFs, each with a real pet-care fact and its source.",
      },
      navLabel: "Colouring pages",
      eyebrow: "Colouring pages",
      title: "Free colouring pages to print.",
      lead:
        "Dogs, cats and Curio to colour or copy — print one page or the whole book. Each page has a real pet-care fact from a vet or kennel-club source to read together.",
      blocks: [{ type: "coloringHub" }],
    },
    kids: {
      meta: {
        title: "For kids who want a pet — colouring pages, Curio and #walkyourpet | PetPrep",
        description:
          "Everything PetPrep has for kids: free printable coloring pages with real pet-care facts, Curio the mascot and #walkyourpet — for kids and parents getting ready for a pet together.",
      },
      navLabel: "For kids",
      eyebrow: "For kids",
      title: "For kids who want a pet.",
      lead: "Colouring pages to print, Curio and #walkyourpet — for kids and parents getting ready for a pet together.",
      hero: { src: "/curio/curio-waving.webp", alt: "Curio, the PetPrep mascot: a soft graphite cube with big white eyes, a small raspberry nose and a mint collar, waving.", width: 720, height: 948 },
      blocks: [
        { type: "kidsHub" },
        {
          type: "cards",
          heading: "In the PetPrep app",
          columns: 3,
          items: [
            { title: "Dog school", text: "Teach your pet to sit, come and stay. Praise it at just the right moment!" },
            { title: "Play and cuddles", text: "Throw the ball, stroke your pet, or wave a feather wand for your cat." },
            { title: "Wishes", text: "Would your pet like a new bed or a toy? Ask your parents in the app." },
            { title: "Your pet's album", text: "Watch your pet grow up in photos. A puppy even has its first birthday." },
            { title: "Real walks", text: "Your walks count real steps. Your pet needs them — and they are fun for you too." },
            { title: "A promise you sign", text: "Before your pet arrives, you sign a promise with your finger." },
          ],
        },
      ],
    },
    walkyourpet: {
      meta: {
        title: "#walkyourpet — the movement that started with a real kid",
        description:
          "“We could go walk your pet.” A child said it, and now it's a movement: families going outside because a pet needs a walk. How it started, what it means in PetPrep, and how to join.",
      },
      navLabel: "#walkyourpet",
      eyebrow: "#walkyourpet",
      title: "Walk your pet.",
      lead: "We didn't invent this phrase. A child did. Now it's an invitation for every family: go outside, because a pet needs its walk — a real one, or the one you're practising with in PetPrep.",
      hero: { src: "/walkyourpet/story-01.webp", alt: "Story card: “Overheard at the founder's house.” A child says “Lahko bi šli walk your pet” — “We could go walk your pet” — and the title reads “#walkyourpet is a thing now.”", width: 720, height: 1280 },
      blocks: [
        {
          type: "prose",
          id: "how-it-started",
          heading: "How it started",
          paragraphs: [
            "In October 2026 our founder's kids had a friend over. They were deciding whether to go out, and she said, half in Slovenian and half in English: “Lahko bi šli walk your pet” — “We could go walk your pet.”",
            "Nobody asked her to. She knew PetPrep, where a dog's walk only counts if you really go outside, and “walk your pet” had simply become a reason to go. We liked it so much that we kept it — in English, for every language.",
            "Real conversation. Real kids.",
          ],
        },
        {
          type: "screens",
          id: "in-the-app",
          heading: "What it means in PetPrep",
          intro: "In PetPrep the dog's daily walk is your child's real steps, read from Apple Health or Health Connect if you allow it. Staying on the sofa doesn't count, so “walk your pet” always means going outside. No GPS and no location — just steps.",
          items: [{ screen: "hud", caption: "" }],
        },
        {
          type: "steps",
          id: "join",
          heading: "Join the movement",
          intro: "You don't need the app for this. Any family that goes outside for a pet — a real one or a practice one — is part of it.",
          items: [
            { title: "Go outside", text: "Take the dog for its walk. Or, if you're still deciding about a pet, go for the walk you would take with one." },
            { title: "Capture the moment", text: "Shoes by the door, a leash, the path, paws on the grass. Not faces, not names." },
            { title: "Share it", text: "Post it with #walkyourpet and tag @petprep.si on Instagram or TikTok. With your permission, we may share the best moments here and on our profiles." },
          ],
        },
        {
          type: "list",
          id: "sharing-safely",
          heading: "Sharing safely",
          intro: "#walkyourpet is about children, so these rules apply to everything we share:",
          items: [
            "Parents post, not children. Only a parent decides what goes online.",
            "No children's faces, names, schools or addresses — and never another family's child.",
            "We only repost with a parent's permission, and we take a post down whenever you ask.",
            "Quotes from children are always real. We never invent or “improve” what a child said.",
            "It's an invitation, not a duty. No streaks to keep, no pressure — just a good reason to go out.",
          ],
        },
        {
          type: "callout",
          title: "The first moment is ours. The next one could be yours.",
          text: "Share your family's walk with #walkyourpet and tag @petprep.si. Questions or a story you'd like to tell: hello@petprep.si.",
          tone: "dark",
        },
        {
          type: "faq",
          id: "questions",
          heading: "Questions",
          items: [
            { q: "Do I need PetPrep to join?", a: "No. Anyone who goes outside for a pet can use #walkyourpet. PetPrep is where the phrase was born, and where a practice dog's walk only counts in real steps." },
            { q: "Does it work for cats in PetPrep?", a: "Not as a walk. Cats don't go for walks, so in PetPrep a cat's needs are met with play, not steps. Walking is for dogs." },
            { q: "Why is the phrase in English?", a: "Because that's how the child said it — in English in the middle of a Slovenian sentence. Kids everywhere mix it in, so it stays the same in every language." },
            { q: "Will you post my child?", a: "Only what you share yourself and allow us to repost, and never a child's face or name. Ask us at hello@petprep.si and we remove it." },
          ],
        },
      ],
    },
  },
};

export default en;
