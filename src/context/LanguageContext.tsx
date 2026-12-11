import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'DE' | 'EN';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

const TRANSLATIONS: Record<string, Record<Language, string>> = {
  // Navigation
  'nav.portfolio': { DE: 'PORTFOLIO', EN: 'PORTFOLIO' },
  'nav.videos': { DE: 'VIDEOS', EN: 'VIDEOS' },
  'nav.merch': { DE: 'DRUCK & STICKEREI', EN: 'PRINT & EMBROIDERY' },
  'nav.digital': { DE: 'DIGITAL & KI', EN: 'DIGITAL & AI' },
  'nav.info': { DE: 'ÜBER MICH', EN: 'ABOUT' },

  // Submenu & Filter Categories
  'sub.todos': { DE: 'ALLE PROJEKTE', EN: 'ALL PROJECTS' },
  'sub.bodas': { DE: 'HOCHZEITEN', EN: 'WEDDINGS' },
  'sub.lifestyle': { DE: 'LIFESTYLE', EN: 'LIFESTYLE' },
  'sub.retratos': { DE: 'PORTRÄTS', EN: 'PORTRAITS' },
  'sub.moda': { DE: 'MODE', EN: 'FASHION' },
  'sub.marcas': { DE: 'MARKEN', EN: 'BRANDS' },
  'sub.latest': { DE: 'NEW', EN: 'NEW' },
  'portfolio.empty': { DE: 'Keine Projekte in dieser Kategorie gefunden.', EN: 'No projects found in this category.' },

  // Header
  'header.homeTitle': { DE: 'Diego Santana Foto — Zurück zur Startseite', EN: 'Diego Santana Foto — Back to Home' },
  'header.whatsappDirect': { DE: 'WhatsApp Kontakt', EN: 'WhatsApp Direct' },
  'header.cartTitle': { DE: 'Warenkorb / Presets', EN: 'Shopping Cart / Presets' },

  // Contact / Footer
  'contact.heading': { DE: 'Haben Sie ein visuelles Projekt', EN: 'Do you have a visual project' },
  'contact.headingItalic': { DE: 'im Sinn?', EN: 'in mind?' },
  'contact.description': { 
    DE: 'Über 15 Jahre Erfahrung in Fotografie, Video und ganzheitlicher Produktion — in St. Gallen, der gesamten Schweiz und weltweit.', 
    EN: 'Over 15 years of experience in photography, video, and end-to-end production — in St. Gallen, across Switzerland, and worldwide.' 
  },
  'contact.location': { DE: 'Schweiz - International', EN: 'Switzerland - International' },
  'contact.newsletterPlaceholder': { DE: 'Ihre E-Mail-Adresse', EN: 'Your email address' },
  'contact.newsletterButton': { DE: 'Abonnieren', EN: 'Subscribe' },
  'contact.newsletterSuccess': { DE: 'Vielen Dank fürs Abonnieren. Wir melden uns in Kürze.', EN: 'Thank you for subscribing. We will be in touch shortly.' },
  'contact.ctaBooking': { DE: 'Session buchen', EN: 'Book a Session' },
  'contact.quickAvailability': { DE: 'Sofortige Verfügbarkeit in der Schweiz & Europa', EN: 'Immediate availability in Switzerland & Europe' },
  'contact.directPhone': { DE: 'Direktes Telefon', EN: 'Direct Phone' },
  'contact.office': { DE: 'Studio St. Gallen, Schweiz', EN: 'Studio St. Gallen, Switzerland' },
  'contact.rights': { DE: 'Alle Rechte vorbehalten.', EN: 'All rights reserved.' },

  // About Section
  'about.tag': { DE: 'Über mich', EN: 'About Me' },
  'about.role': { DE: 'Fotograf · Videograf', EN: 'Photographer · Videographer' },
  'about.headlinePart1': { DE: 'Diego Sánchez Santana', EN: 'Diego Sánchez Santana' },
  'about.headlinePart2': { DE: 'Über 15 Jahre Erfahrung in Foto & Video', EN: '15+ Years in Photo & Video Production' },
  'about.operationsBase': { DE: 'Standort', EN: 'Location' },
  'about.bio1': {
    DE: 'Freiberuflicher Fotograf und Videograf in St. Gallen mit über 15 Jahren Erfahrung in Porträts, Unternehmensfotografie, Filmproduktionen und Events.',
    EN: 'Independent photographer and videographer in St. Gallen with 15+ years of experience in portraits, corporate photography, video production, and events.'
  },
  'about.bio2': {
    DE: 'Ganzheitliche Produktion von Planung und Licht bis Aufnahme, Postproduktion und KI-gestützten Workflows — u. a. für Stadler IT sowie Ático Norte, Fluge AV und Monkie Films in Madrid.',
    EN: 'End-to-end production spanning planning, lighting, capture, editing, and AI-enhanced workflows — including projects for Stadler IT and collaborations in Madrid with Ático Norte, Fluge AV, and Monkie Films.'
  },
  'about.ctaBtn': { DE: 'Session oder Projekt buchen', EN: 'Book Session or Project' },
  'about.gearTag': { DE: 'Technischer Standard', EN: 'Technical Standard' },
  'about.gearHeadline': { DE: 'Kino- und Optik-Standard der Spitzenklasse', EN: 'Top-tier Cinema & Optical Standard' },
  'about.gearDesc': {
    DE: 'Wir arbeiten mit Sony FX Cinema Line Kameras, Festbrennweiten der G-Master Serie und 4K 10-Bit Farbabstimmung für maximale Bildqualität.',
    EN: 'We work with Sony FX Cinema Line cameras, G-Master prime lenses, and 4K 10-bit color grading for maximum image fidelity.'
  },

  // Digital Section
  'digital.tag': { DE: 'Digitale Lösungen & KI', EN: 'Digital Solutions & AI' },
  'digital.headline': { DE: 'Entwicklung, Branding & Künstliche Intelligenz', EN: 'Development, Branding & Artificial Intelligence' },
  'digital.subtitle': { 
    DE: 'Maßgeschneiderte digitale Lösungen: von virtuellen KI-Assistenten und automatisierten Buchungs-Apps bis hin zu Autoren-Branding und modernen Webplattformen.', 
    EN: 'Bespoke digital solutions: from virtual AI assistants and automated booking apps to bespoke branding and modern web platforms.' 
  },
  'digital.viewPack': { DE: 'Paket ansehen', EN: 'View Package' },
  'digital.closePack': { DE: 'Schließen', EN: 'Close' },
  'digital.requestService': { DE: 'Diesen Service anfragen', EN: 'Request this Service' },

  // Video Section
  'video.watch': { DE: 'Ansehen', EN: 'Watch' },
  'video.close': { DE: 'Schließen', EN: 'Close' },

  // Modals & General
  'modal.close': { DE: 'Schließen', EN: 'Close' },
  'booking.directBriefing': { DE: 'Direkte Briefing-Anfrage', EN: 'Direct Project Briefing' },
  'booking.title': { DE: 'Projekt / Session anfragen', EN: 'Book Project / Session' },
  'booking.subtitle': { DE: 'Teilen Sie uns Ihre Wünsche mit. Wir antworten innerhalb von 12 Stunden.', EN: 'Tell us about your project. We respond within 12 hours.' },
  'booking.name': { DE: 'Vollständiger Name *', EN: 'Full Name *' },
  'booking.namePlaceholder': { DE: 'z.B. Sarah Müller', EN: 'e.g. Sarah Miller' },
  'booking.email': { DE: 'E-Mail-Adresse *', EN: 'Email Address *' },
  'booking.phone': { DE: 'Telefon / WhatsApp', EN: 'Phone / WhatsApp' },
  'booking.category': { DE: 'Projektkategorie', EN: 'Project Category' },
  'booking.budget': { DE: 'Budgetrahmen (CHF)', EN: 'Estimated Budget (CHF)' },
  'booking.date': { DE: 'Voraussichtliches Datum', EN: 'Estimated Date' },
  'booking.notes': { DE: 'Details zum Briefing / Vision', EN: 'Briefing Details / Vision' },
  'booking.notesPlaceholder': { DE: 'Beschreiben Sie den Ort, gewünschte Deliverables, Videoformat, Marke oder Design...', EN: 'Describe the location, deliverables, video format, brand or design...' },
  'booking.submit': { DE: 'Briefing-Anfrage absenden', EN: 'Submit Briefing Request' },
  'booking.successTitle': { DE: 'Anfrage erfolgreich erhalten!', EN: 'Inquiry Successfully Received!' },
  'booking.successDesc': { DE: 'Vielen Dank! Wir haben Ihre Anfrage erhalten und melden uns in Kürze per E-Mail bei Ihnen.', EN: 'Thank you! We have received your inquiry and will contact you via email shortly.' },
  'booking.backBtn': { DE: 'Zurück zur Website', EN: 'Back to Website' },

  // Legal
  'legal.badge': { DE: 'Schweiz (DSG / nLPD) & EU (DSGVO / ePrivacy)', EN: 'Switzerland (FADP / nDSG) & EU (GDPR / ePrivacy)' },
  'legal.title': { DE: 'Rechtliche Hinweise & Datenschutz', EN: 'Legal Notice & Privacy' },
  'legal.subtitle': { DE: 'diegosantanafoto.com • St. Gallen, Schweiz & EU/EWR', EN: 'diegosantanafoto.com • St. Gallen, Switzerland & EU/EEA' },
  'legal.impressum': { DE: 'Impressum', EN: 'Legal Notice / Impressum' },
  'legal.privacy': { DE: 'Datenschutz', EN: 'Privacy Policy' },
  'legal.cookies': { DE: 'Cookies', EN: 'Cookie Policy' },
  'legal.cookieSettings': { DE: 'Cookie-Einstellungen', EN: 'Cookie Settings' }
};

const LanguageContext = createContext<LanguageContextType>({
  lang: 'DE',
  setLang: () => {},
  t: (key: string) => key,
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('dsf_lang') as Language;
      if (saved && (saved === 'DE' || saved === 'EN')) {
        return saved;
      }
    }
    return 'DE';
  });

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    if (typeof window !== 'undefined') {
      localStorage.setItem('dsf_lang', newLang);
      document.documentElement.lang = newLang.toLowerCase();
    }
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      document.documentElement.lang = lang.toLowerCase();
    }
  }, [lang]);

  const t = (key: string): string => {
    const item = TRANSLATIONS[key];
    if (!item) return key;
    return item[lang] || item['DE'] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
