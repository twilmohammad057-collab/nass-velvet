import { createContext, useContext, useState } from "react";

export const T = {
  fr: {
    locale: "fr-FR",

    // ── Nav
    navLinks: [
      { label: "Services", href: "#services" },
      { label: "Galerie", href: "#galerie" },
      { label: "L'Atelier", href: "#atelier" },
      { label: "Contact", href: "#contact" },
    ],
    navCta: "Réserver",

    // ── Date picker
    dpMonths: ["Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"],
    dpDays: ["Lu","Ma","Me","Je","Ve","Sa","Di"],
    dpPlaceholder: "Choisir une date",

    // ── Hero
    heroEyebrow: "✦ Maison de Beauté — Guéliz, Marrakech",
    heroSubtitle: "Un sanctuaire éditorial dédié au cheveu, au regard, aux ongles et à la haute esthétique. Précision, discrétion, raffinement — au cœur de Guéliz.",
    heroCtaPrimary: "Réserver un rendez-vous",
    heroCtaSecondary: "Voir les soins",

    // ── Promo card
    promoBadge: "✦ Pour les 10 premières réservations ONLY",
    promoEyebrow: "Offre Exclusive · Édition Limitée",
    promoTitle: "Pack Beauté",
    promoTitleItalic: "Complet.",
    promoItems: [
      "Soin de Cheveux — Protéine / Kératine / Botox ou Olaplex",
      "Soin de Visage — Hydrafacial Signature by Nass",
      "Manucure Russe + Vernis Permanent",
      "Pédicure Russe + Vernis Permanent",
    ],
    promoCta: "Réserver Maintenant",

    // ── Tarifs
    tarifsEyebrow: "✦ Les Tarifs",
    tarifsTitle: "Tarifs Aïd —",
    tarifsItalic: "−20% sur tout.",
    tabManiPedi: "Manucure & Pédicure",
    tabCils: "Cils & Regard",
    tabSourcils: "Sourcils",

    // ── Blog
    blogEyebrow: "✦ Le Journal",
    blogTitle: "Conseils, tendances",
    blogItalic: "& expertise.",
    blogReadMore: "Lire l'article",
    blogReadTime: "de lecture",

    // ── Services section
    servicesEyebrow: "✦ 01 — Nos Services",
    servicesTitle: "Quatre univers,",
    servicesItalic: "une seule signature.",
    servicesDesc: "Chaque prestation est conçue comme une pièce sur-mesure — gestes précis, produits d'exception, atmosphère feutrée. Voici le répertoire complet du studio.",
    serviceCategories: {
      coiffure:   { label: "Coiffure & Cheveux",      subtitle: "Brushing · Coupe · Coloration · Soin Kératine" },
      esthetique: { label: "Esthétique & Onglerie",   subtitle: "Manucure · Pédicure · Semi-Permanent · Pose Gel" },
      regard:     { label: "Regard & Cils",            subtitle: "Extension de cils · Rehaussement · Sourcils" },
      visage:     { label: "Soin Visage & Makeup",     subtitle: "Hydrafacial · Soin Éclat Natus · Maquillage Soirée" },
    },
    servicesCta: "Réserver",

    // ── Gallery
    galleryEyebrow: "✦ 02 — Galerie",
    galleryTitle: "Le geste,",
    galleryItalic: "en lumière.",

    // ── Atelier
    atelierEyebrow: "✦ Manifeste",
    atelierTitle: "L'art beauté,",
    atelierItalic: "au ralenti.",
    atelierText1: "By Nass est née d'une obsession simple : redonner au geste beauté son temps, son silence, sa précision. Un studio feutré où chaque cliente devient le centre de gravité.",
    atelierText2: "Produits sélectionnés à la main, gestes calibrés au millimètre, atmosphère cinématique. Nous ne vendons pas un soin — nous offrons une parenthèse.",
    atelierStats: [
      { number: "08",     label: "ans d'expertise" },
      { number: "4.9",    label: "note moyenne" },
      { number: "2 500+", label: "clientes fidèles" },
      { number: "100%",   label: "rendez-vous privé" },
    ],

    // ── Reservation form
    resEyebrow: "✦ 03 — Réservation",
    resTitle: "Un instant pour soi,",
    resTitleItalic: "prenez rendez-vous.",
    formName: "Votre nom",
    formNamePh: "Nom & prénom",
    formPhone: "Téléphone",
    formPhonePh: "+212 6XX XXX XXX",
    formService: "Service souhaité",
    formDate: "Date souhaitée",
    formNotes: "Note (facultatif)",
    formNotesPh: "Précisions, préférences, allergies…",
    formSubmit: "Envoyer la demande",
    formSending: "Envoi…",
    formErrRequired: "Merci de renseigner votre nom, téléphone et date souhaitée.",
    formErrPhone: "Numéro invalide (7–15 chiffres, « + » autorisé).",
    formErrServer: "Une erreur est survenue. Veuillez réessayer.",
    formQuote: "« Chaque rendez-vous est pensé comme une pièce unique. »",
    formQuoteAuthor: "— Nass, Fondatrice",

    // ── Smart Review
    reviewEyebrow: "✦ 04 — Votre Avis",
    reviewTitle: "Votre avis compte",
    reviewTitleItalic: "pour nous.",
    reviewPrompt: "Comment s'est passé votre visite ?",
    reviewPositive: "Merci pour votre confiance ! Aidez-nous à grandir en partageant votre avis sur Google Maps.",
    reviewBtn: "Laisser un avis sur Google Maps",
    reviewNegative: "Nous sommes désolés de l'apprendre. Dites-nous comment nous pouvons nous améliorer :",
    reviewPlaceholder: "Votre message…",
    reviewSubmit: "Envoyer",
    reviewSent: "Merci pour votre retour. Nous allons nous améliorer.",

    // ── Footer
    footerAddress: "Adresse",
    footerHours: "Horaires",
    footerContact: "Contact",
    footerDirections: "Itinéraire ↗",
    footerCopy: "Tous droits réservés",
    footerWaLabel: "WhatsApp · Appel",
  },

  en: {
    locale: "en-GB",

    // ── Nav
    navLinks: [
      { label: "Services", href: "#services" },
      { label: "Gallery", href: "#galerie" },
      { label: "The Studio", href: "#atelier" },
      { label: "Contact", href: "#contact" },
    ],
    navCta: "Book",

    // ── Date picker
    dpMonths: ["January","February","March","April","May","June","July","August","September","October","November","December"],
    dpDays: ["Mo","Tu","We","Th","Fr","Sa","Su"],
    dpPlaceholder: "Choose a date",

    // ── Hero
    heroEyebrow: "✦ Beauty House — Guéliz, Marrakech",
    heroSubtitle: "An editorial sanctuary dedicated to hair, eyes, nails and high aesthetics. Precision, discretion, refinement — in the heart of Guéliz.",
    heroCtaPrimary: "Book an appointment",
    heroCtaSecondary: "See our services",

    // ── Promo card
    promoBadge: "✦ First 10 reservations ONLY",
    promoEyebrow: "Exclusive Offer · Limited Edition",
    promoTitle: "Complete Beauty",
    promoTitleItalic: "Package.",
    promoItems: [
      "Hair Treatment — Protein / Keratin / Botox or Olaplex",
      "Face Treatment — Hydrafacial Signature by Nass",
      "Russian Manicure + Permanent Polish",
      "Russian Pedicure + Permanent Polish",
    ],
    promoCta: "Book Now",

    // ── Tarifs
    tarifsEyebrow: "✦ Pricing",
    tarifsTitle: "Eid Prices —",
    tarifsItalic: "−20% off everything.",
    tabManiPedi: "Mani & Pedi",
    tabCils: "Lashes & Eyes",
    tabSourcils: "Eyebrows",

    // ── Blog
    blogEyebrow: "✦ The Journal",
    blogTitle: "Advice, trends",
    blogItalic: "& expertise.",
    blogReadMore: "Read article",
    blogReadTime: "read",

    // ── Services section
    servicesEyebrow: "✦ 01 — Our Services",
    servicesTitle: "Four worlds,",
    servicesItalic: "one signature.",
    servicesDesc: "Each treatment is crafted as a bespoke experience — precise gestures, exceptional products, hushed atmosphere. The complete studio repertoire.",
    serviceCategories: {
      coiffure:   { label: "Hair & Styling",    subtitle: "Blowdry · Cut · Colour · Keratin Treatment" },
      esthetique: { label: "Nails & Beauty",    subtitle: "Manicure · Pedicure · Semi-Permanent · Gel" },
      regard:     { label: "Eyes & Lashes",     subtitle: "Lash Extensions · Lamination · Brows" },
      visage:     { label: "Face & Makeup",     subtitle: "Hydrafacial · Glow Treatment · Bridal Makeup" },
    },
    servicesCta: "Book",

    // ── Gallery
    galleryEyebrow: "✦ 02 — Gallery",
    galleryTitle: "The gesture,",
    galleryItalic: "in light.",

    // ── Atelier
    atelierEyebrow: "✦ Manifesto",
    atelierTitle: "Beauty as art,",
    atelierItalic: "slowly.",
    atelierText1: "By Nass was born from a simple obsession: giving the beauty gesture back its time, silence, and precision. A hushed studio where each client becomes the centre of gravity.",
    atelierText2: "Hand-selected products, millimetre-calibrated gestures, cinematic atmosphere. We don't sell a treatment — we offer a parenthesis.",
    atelierStats: [
      { number: "08",     label: "years of expertise" },
      { number: "4.9",    label: "average rating" },
      { number: "2 500+", label: "loyal clients" },
      { number: "100%",   label: "private appointments" },
    ],

    // ── Reservation form
    resEyebrow: "✦ 03 — Booking",
    resTitle: "A moment for yourself,",
    resTitleItalic: "book your appointment.",
    formName: "Your name",
    formNamePh: "First & last name",
    formPhone: "Phone",
    formPhonePh: "+212 6XX XXX XXX",
    formService: "Desired service",
    formDate: "Preferred date",
    formNotes: "Note (optional)",
    formNotesPh: "Specifics, preferences, allergies…",
    formSubmit: "Send request",
    formSending: "Sending…",
    formErrRequired: "Please fill in your name, phone, and preferred date.",
    formErrPhone: "Invalid phone (7–15 digits, '+' allowed).",
    formErrServer: "An error occurred. Please try again.",
    formQuote: "« Every appointment is crafted as a unique piece. »",
    formQuoteAuthor: "— Nass, Founder",

    // ── Smart Review
    reviewEyebrow: "✦ 04 — Your Review",
    reviewTitle: "We value your",
    reviewTitleItalic: "feedback.",
    reviewPrompt: "How was your visit?",
    reviewPositive: "Thank you for your support! Please help us grow by sharing your review on Google Maps.",
    reviewBtn: "Review us on Google Maps",
    reviewNegative: "We are sorry to hear that. Please let us know how we can improve your experience:",
    reviewPlaceholder: "Your message…",
    reviewSubmit: "Send Feedback",
    reviewSent: "Thank you for your feedback. We will do better.",

    // ── Footer
    footerAddress: "Address",
    footerHours: "Opening hours",
    footerContact: "Contact",
    footerDirections: "Directions ↗",
    footerCopy: "All rights reserved",
    footerWaLabel: "WhatsApp · Call",
  },
};

const LangContext = createContext({ lang: "fr", t: T.fr, setLang: () => {} });

export function LangProvider({ children }) {
  const [lang, setLang] = useState("fr");
  return (
    <LangContext.Provider value={{ lang, t: T[lang], setLang }}>
      {children}
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);
