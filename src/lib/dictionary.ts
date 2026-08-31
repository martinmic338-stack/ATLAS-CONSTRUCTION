/**
 * Type des traductions du site.
 * Chaque clé doit exister en français ET en anglais (voir dictionaries).
 */

export type Dictionary = {
  meta: {
    titleTemplate: string;
    homeTitle: string;
    homeDescription: string;
    servicesTitle: string;
    servicesDescription: string;
    aboutTitle: string;
    aboutDescription: string;
    contactTitle: string;
    contactDescription: string;
  };
  nav: {
    home: string;
    services: string;
    about: string;
    contact: string;
    requestQuote: string;
    openMenu: string;
    call: string;
  };
  hero: {
    tagline: string;
    titleLine1: string;
    titleAccent: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
    detailLine: string;
    detailLocation: string;
  };
  trust: {
    sectorShort: string;
    sectorValue: string;
    cityValue: string;
    sarlValue: string;
    contactLabel: string;
    statsYears: string;
    statsProjects: string;
    statsPeople: string;
    rccm: string;
    location: string;
    contact: string;
  };
  intro: {
    cta: string;
  };
  servicesSection: {
    eyebrow: string;
    title: string;
    highlight: string;
    description: string;
    allServices: string;
    requestInfo: string;
    view: string;
  };
  metierSection: {
    eyebrow: string;
    title: string;
    highlight: string;
    description: string;
    statLabel: string;
    statValue: string;
  };
  valuesSection: {
    eyebrow: string;
    title: string;
    highlight: string;
    description: string;
    values: Array<{ title: string; description: string }>;
  };
  processSection: {
    eyebrow: string;
    title: string;
    highlight: string;
    description: string;
    cta: string;
    steps: Array<{ title: string; description: string }>;
  };
  projectsSection: {
    eyebrow: string;
    title: string;
    description: string;
    suggestProject: string;
    illustrative: string;
    note: string;
    viewProject: string;
  };
  contactSection: {
    eyebrow: string;
    title: string;
    description: string;
    address: string;
    phone: string;
    email: string;
    location: string;
    whatsapp: string;
    fastResponse: string;
    discussTitle: string;
    discussDescription: string;
    contactOnWhatsapp: string;
    callUs: string;
    whatsappFast: string;
  };
  identitySection: {
    eyebrow: string;
    title: string;
    sectorLabel: string;
    rccmLabel: string;
    numeroLabel: string;
    identifiantLabel: string;
    validityLabel: string;
  };
  finalCta: {
    title: string;
    description: string;
    cta: string;
  };
  footer: {
    description: string;
    navigation: string;
    contact: string;
    quote: string;
    quoteDescription: string;
    requestQuote: string;
    rights: string;
  };
  whatsapp: {
    tooltip: string;
  };
  pageHeaders: {
    services: {
      eyebrow: string;
      title: string;
      highlight: string;
      description: string;
    };
    servicesIntro: {
      eyebrow: string;
      title: string;
      description: string;
    };
    servicesNote: {
      text: string;
      cta: string;
    };
    about: {
      eyebrow: string;
      title: string;
      highlight: string;
      description: string;
      sectionEyebrow: string;
      sectionTitle: string;
      sectionHighlight: string;
      paragraphs: string[];
      bullets: string[];
      cta: string;
    };
    aboutFinalCta: {
      title: string;
      description: string;
    };
    contact: {
      eyebrow: string;
      title: string;
      description: string;
    };
    homeIntro: {
      eyebrow: string;
      title: string;
      highlight: string;
      paragraphs: string[];
    };
  };
};
