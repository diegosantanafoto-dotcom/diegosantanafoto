import React, { useState } from 'react';
import { X, ShieldCheck, FileText, Cookie, Lock, SlidersHorizontal } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export type LegalTab = 'IMPRESSUM' | 'PRIVACY' | 'COOKIES';

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: LegalTab;
  onOpenCookieSettings?: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({
  isOpen,
  onClose,
  initialTab = 'IMPRESSUM',
  onOpenCookieSettings,
}) => {
  const { lang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<LegalTab>(initialTab);

  const isDe = lang === 'DE';

  React.useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab, isOpen]);

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200 overflow-y-auto cursor-default"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl bg-white border border-gray-200 text-[#0F0F12] shadow-2xl overflow-hidden my-auto rounded-none flex flex-col max-h-[85vh]"
      >
        {/* HEADER */}
        <div className="p-6 sm:p-8 border-b border-gray-100 flex items-start justify-between bg-gray-50/50 shrink-0">
          <div className="space-y-1">
            <div className="flex items-center space-x-2 text-xs font-sans text-[#00B5DA] font-bold uppercase tracking-widest">
              <ShieldCheck className="w-4 h-4 text-[#00B5DA]" />
              <span>{t('legal.badge')}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-normal font-cormorant text-[#111111]">
              {t('legal.title')}
            </h2>
            <p className="text-xs text-gray-500 font-sans">
              {t('legal.subtitle')}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2.5 bg-gray-100 hover:bg-[#00B5DA] text-[#0F0F12] hover:text-white transition-colors cursor-pointer rounded-none"
            aria-label={t('modal.close')}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* TAB NAVIGATION */}
        <div className="flex border-b border-gray-200 bg-white px-6 sm:px-8 space-x-6 text-xs font-sans font-medium uppercase tracking-[0.18em] overflow-x-auto shrink-0">
          <button
            onClick={() => setActiveTab('IMPRESSUM')}
            className={`py-4 border-b-2 transition-colors flex items-center space-x-2 cursor-pointer whitespace-nowrap ${
              activeTab === 'IMPRESSUM'
                ? 'border-[#0F0F12] text-[#0F0F12]'
                : 'border-transparent text-gray-400 hover:text-[#0F0F12]'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>{t('legal.impressum')}</span>
          </button>

          <button
            onClick={() => setActiveTab('PRIVACY')}
            className={`py-4 border-b-2 transition-colors flex items-center space-x-2 cursor-pointer whitespace-nowrap ${
              activeTab === 'PRIVACY'
                ? 'border-[#0F0F12] text-[#0F0F12]'
                : 'border-transparent text-gray-400 hover:text-[#0F0F12]'
            }`}
          >
            <Lock className="w-4 h-4" />
            <span>{t('legal.privacy')}</span>
          </button>

          <button
            onClick={() => setActiveTab('COOKIES')}
            className={`py-4 border-b-2 transition-colors flex items-center space-x-2 cursor-pointer whitespace-nowrap ${
              activeTab === 'COOKIES'
                ? 'border-[#0F0F12] text-[#0F0F12]'
                : 'border-transparent text-gray-400 hover:text-[#0F0F12]'
            }`}
          >
            <Cookie className="w-4 h-4" />
            <span>{t('legal.cookies')}</span>
          </button>
        </div>

        {/* TAB CONTENT BODY */}
        <div className="p-6 sm:p-10 space-y-6 overflow-y-auto font-sans text-xs sm:text-sm text-[#444449] leading-relaxed font-light">

          {/* TAB 1: IMPRESSUM */}
          {activeTab === 'IMPRESSUM' && (
            <div className="space-y-6 animate-in fade-in duration-150">
              {isDe ? (
                <>
                  <div>
                    <h3 className="text-base font-bold text-[#0F0F12] font-outfit uppercase tracking-wider mb-2">
                      1. Impressum — Angaben gemäss Art. 3 Abs. 1 lit. s UWG (Schweiz) &amp; EU-Informationspflichten
                    </h3>
                    <p>
                      Nachfolgend erhalten Sie alle gesetzlich vorgeschriebenen Angaben zum verantwortlichen Betreiber dieser Website für die Schweiz und den Europäischen Wirtschaftsraum (EWR / EU):
                    </p>
                    <div className="mt-3 p-4 bg-gray-50 border border-gray-200 space-y-1 font-mono text-xs text-[#0F0F12] rounded-none">
                      <p><strong>Anbieter / Inhaber:</strong> Diego Sánchez Santana — Diego Santana Foto</p>
                      <p><strong>Rechtsform:</strong> Einzelunternehmen / Freiberuflicher Fotograf &amp; Videograf</p>
                      <p><strong>Standort / Sitz:</strong> St. Gallen, Kanton St. Gallen, Schweiz</p>
                      <p><strong>E-Mail:</strong> diegosantanafoto@gmail.com</p>
                      <p><strong>Telefon / WhatsApp:</strong> +41 76 215 52 03</p>
                      <p><strong>Website:</strong> https://diegosantanafoto.com</p>
                      <p><strong>Tätigkeitsbereich:</strong> Kommerzielle Fotografie, Video- &amp; Filmproduktion, Art Direction und digitale Lösungen.</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-[#0F0F12] font-outfit uppercase tracking-wider mb-2">
                      2. Urheberrechte &amp; Geistiges Eigentum
                    </h3>
                    <p>
                      Die Urheber- und alle anderen Rechte an Inhalten, Fotografien, Videos, Texten, Logos, Grafiken oder Quellcodes auf <strong>diegosantanafoto.com</strong> gehören ausschliesslich Diego Sánchez Santana oder den ausdrücklich genannten Rechtsinhabern. Jede Vervielfältigung, Bearbeitung, Verbreitung oder öffentliche Wiedergabe bedarf der vorherigen schriftlichen Zustimmung.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-[#0F0F12] font-outfit uppercase tracking-wider mb-2">
                      3. Haftung für Inhalte &amp; externe Links
                    </h3>
                    <p>
                      Wir erstellen alle Inhalte mit grösster Sorgfalt, übernehmen jedoch keine Gewähr für Richtigkeit, Vollständigkeit und Aktualität. Verweise und Links auf Webseiten Dritter liegen ausserhalb unseres Verantwortungsbereichs; bei Rechtsverletzungen werden entsprechende Links umgehend entfernt.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-[#0F0F12] font-outfit uppercase tracking-wider mb-2">
                      4. Verbraucherstreitbeilegung (EU) &amp; Gerichtsstand
                    </h3>
                    <p>
                      Wir sind weder verpflichtet noch bereit, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen. Es gilt Schweizer Recht unter Ausschluss des UN-Kaufrechts (CISG); für Verbraucher in der EU bleiben zwingende gesetzliche Verbraucherschutzvorschriften ihres Wohnsitzstaates unberührt.
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <h3 className="text-base font-bold text-[#0F0F12] font-outfit uppercase tracking-wider mb-2">
                      1. Legal Notice (Impressum) — Swiss UWG Art. 3(1)(s) &amp; EU E-Commerce Disclosures
                    </h3>
                    <p>
                      In compliance with Swiss federal law (UWG / Code of Obligations) and European Union transparency obligations, the operator and responsible entity for this website is:
                    </p>
                    <div className="mt-3 p-4 bg-gray-50 border border-gray-200 space-y-1 font-mono text-xs text-[#0F0F12] rounded-none">
                      <p><strong>Operator / Owner:</strong> Diego Sánchez Santana — Diego Santana Foto</p>
                      <p><strong>Legal Status:</strong> Sole Proprietorship / Independent Photographer &amp; Videographer</p>
                      <p><strong>Domicile:</strong> St. Gallen, Canton of St. Gallen, Switzerland</p>
                      <p><strong>Email:</strong> diegosantanafoto@gmail.com</p>
                      <p><strong>Phone / WhatsApp:</strong> +41 76 215 52 03</p>
                      <p><strong>Website:</strong> https://diegosantanafoto.com</p>
                      <p><strong>Scope of Activity:</strong> Commercial photography, cinema &amp; video production, art direction, and digital solutions.</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-[#0F0F12] font-outfit uppercase tracking-wider mb-2">
                      2. Intellectual Property &amp; Copyright
                    </h3>
                    <p>
                      All copyrights and intellectual property rights to photographs, films, texts, graphics, trademarks, and code published on <strong>diegosantanafoto.com</strong> remain the exclusive property of Diego Sánchez Santana or expressly credited rights holders. Reproduction, redistribution, or commercial adaptation requires prior written authorization.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-[#0F0F12] font-outfit uppercase tracking-wider mb-2">
                      3. Liability &amp; External Links
                    </h3>
                    <p>
                      While all content is curated with utmost care, no warranty is assumed regarding completeness or current accuracy. We hold no control over external third-party links and disclaim liability for their content or privacy practices.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-[#0F0F12] font-outfit uppercase tracking-wider mb-2">
                      4. Dispute Resolution (EU) &amp; Applicable Law
                    </h3>
                    <p>
                      We are neither obliged nor willing to participate in consumer dispute resolution proceedings before an arbitration board. Swiss substantive law governs this website (excluding CISG); mandatory consumer protection rights applicable in an EU visitor&apos;s country of habitual residence remain unaffected.
                    </p>
                  </div>
                </>
              )}
            </div>
          )}

          {/* TAB 2: PRIVACY POLICY */}
          {activeTab === 'PRIVACY' && (
            <div className="space-y-6 animate-in fade-in duration-150">
              <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-medium flex items-center space-x-2 rounded-none">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  {isDe
                    ? 'Konform mit dem revidierten Schweizer Datenschutzgesetz (revDSG / nLPD) sowie der EU-Datenschutz-Grundverordnung (DSGVO / GDPR) und ePrivacy.'
                    : 'Compliant with the Swiss Federal Act on Data Protection (FADP / revDSG) and EU General Data Protection Regulation (GDPR) & ePrivacy rules.'}
                </span>
              </div>

              {isDe ? (
                <>
                  <div>
                    <h3 className="text-base font-bold text-[#0F0F12] font-outfit uppercase tracking-wider mb-2">
                      1. Verantwortliche Stelle
                    </h3>
                    <p>
                      Verantwortlich für die Datenverarbeitung auf <strong>diegosantanafoto.com</strong> im Sinne des Schweizer Datenschutzgesetzes (DSG) und Art. 4 Ziff. 7 DSGVO ist: <strong>Diego Sánchez Santana</strong>, St. Gallen, Schweiz, E-Mail: <strong>diegosantanafoto@gmail.com</strong>, Telefon: <strong>+41 76 215 52 03</strong>.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-[#0F0F12] font-outfit uppercase tracking-wider mb-2">
                      2. Rechtsgrundlagen (Schweiz &amp; EU/EWR)
                    </h3>
                    <p>
                      Wir verarbeiten Personendaten rechtmässig und zweckgebunden gemäss Art. 6 und 31 DSG (Schweiz) sowie für Besucher aus der EU/dem EWR auf Grundlage von Art. 6 Abs. 1 lit. a DSGVO (Einwilligung, z. B. für Newsletter und externe Videos), lit. b (Vertragserfüllung / vorvertragliche Projektanfragen) und lit. f (berechtigtes Interesse am sicheren, stabilen Websitebetrieb).
                    </p>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-[#0F0F12] font-outfit uppercase tracking-wider mb-2">
                      3. Hosting, TLS-Verschlüsselung &amp; Server-Logdaten
                    </h3>
                    <p>
                      Diese Website wird bei Hostinger (mit SSL-/TLS-Verschlüsselung via HTTPS) betrieben. Beim Aufruf speichert der Webserver technisch notwendige Zugriffsdaten (IP-Adresse, Datum/Uhrzeit, abgerufene URL, HTTP-Status, Browser-Typ) zur Gewährleistung der Betriebssicherheit und Abwehr von Angriffen (Art. 6 Abs. 1 lit. f DSGVO). Eine Zusammenführung mit anderen Datenquellen findet nicht statt. Alle Schriftarten werden lokal vom eigenen Server geladen — es erfolgt keine Verbindung zu Google Fonts.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-[#0F0F12] font-outfit uppercase tracking-wider mb-2">
                      4. Kontakt, Briefing-Formular &amp; Newsletter
                    </h3>
                    <p>
                      Wenn Sie uns per Formular, E-Mail oder WhatsApp kontaktieren oder den Newsletter abonnieren, verarbeiten wir Ihre angegebenen Daten (Name, E-Mail, Telefonnummer, Projektangaben) ausschliesslich zur Bearbeitung Ihres Auftrags bzw. Ihrer Anfrage. Es erfolgt kein Verkauf und keine Weitergabe an unbeteiligte Dritte. Sie können eine erteilte Einwilligung jederzeit per E-Mail widerrufen.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-[#0F0F12] font-outfit uppercase tracking-wider mb-2">
                      5. Externe Video-Einbettungen &amp; Drittlandübermittlung (2-Klick-Lösung)
                    </h3>
                    <p>
                      Vorschaubilder auf der Videoseite werden lokal ausgeliefert. Video-Player von <strong>YouTube</strong> (Google Ireland Limited / Google LLC, USA, eingebunden im erweiterten Datenschutzmodus <code>youtube-nocookie.com</code>) und <strong>Vimeo</strong> (Vimeo Inc., USA, mit <code>dnt=1</code>) werden erst geladen, nachdem Sie über das Cookie-Banner oder direkt im Videoplayer eingewilligt haben (Art. 6 Abs. 1 lit. a DSGVO / § 25 TTDSG). Bei Aktivierung können Daten in die USA übermittelt werden; die Absicherung erfolgt über das EU-US bzw. Swiss-US Data Privacy Framework sowie Standardvertragsklauseln nach Art. 16 DSG / Art. 46 DSGVO.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-[#0F0F12] font-outfit uppercase tracking-wider mb-2">
                      6. Speicherdauer &amp; Ihre Rechte (Auskunft, Löschung, Beschwerderecht)
                    </h3>
                    <p>
                      Personenbezogene Daten werden nur so lange gespeichert, wie dies für den jeweiligen Zweck oder aufgrund gesetzlicher Aufbewahrungspflichten (z. B. 10 Jahre gemäss Schweizer OR) erforderlich ist. Sie haben das Recht auf Auskunft (Art. 25 DSG / Art. 15 DSGVO), Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenherausgabe/-übertragbarkeit sowie Widerspruch und jederzeitigen Widerruf erteilter Einwilligungen unter <strong>diegosantanafoto@gmail.com</strong>.
                    </p>
                    <p className="mt-2">
                      Zudem besteht ein Beschwerderecht beim <strong>Eidgenössischen Datenschutz- und Öffentlichkeitsbeauftragten (EDÖB)</strong>, Feldeggweg 1, 3003 Bern, Schweiz, oder bei der zuständigen EU-Datenschutzaufsichtsbehörde Ihres Wohnsitzes.
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <h3 className="text-base font-bold text-[#0F0F12] font-outfit uppercase tracking-wider mb-2">
                      1. Data Controller
                    </h3>
                    <p>
                      The controller responsible for data processing on <strong>diegosantanafoto.com</strong> under the Swiss Federal Act on Data Protection (FADP / revDSG) and Art. 4(7) EU GDPR is: <strong>Diego Sánchez Santana</strong>, St. Gallen, Switzerland, Email: <strong>diegosantanafoto@gmail.com</strong>, Phone: <strong>+41 76 215 52 03</strong>.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-[#0F0F12] font-outfit uppercase tracking-wider mb-2">
                      2. Legal Bases (Switzerland &amp; EU/EEA)
                    </h3>
                    <p>
                      Personal data is processed lawfully and strictly for defined purposes in accordance with Articles 6 and 31 of the Swiss FADP, and for EU/EEA visitors on the legal bases of Art. 6(1)(a) GDPR (explicit consent for optional external video embeds and newsletter), Art. 6(1)(b) (contractual performance and pre-contractual project inquiries), and Art. 6(1)(f) (legitimate interest in secure, reliable website operation).
                    </p>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-[#0F0F12] font-outfit uppercase tracking-wider mb-2">
                      3. Hosting, TLS Encryption &amp; Server Log Files
                    </h3>
                    <p>
                      This site is hosted on Hostinger with full HTTPS/TLS transport encryption. Technical access logs (IP address, timestamp, requested URL, status code, user agent) are processed solely to guarantee security and system stability (Art. 6(1)(f) GDPR). Web fonts are self-hosted directly from our domain — no visitor IP address is transmitted to Google Fonts.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-[#0F0F12] font-outfit uppercase tracking-wider mb-2">
                      4. Contact Forms, Briefings &amp; Newsletter
                    </h3>
                    <p>
                      Data submitted via project briefings, email, WhatsApp, or newsletter subscription (name, email, phone number, project brief) is processed exclusively to respond to your inquiry or manage your visual production. Personal data is never sold or shared with unauthorized third parties, and consent may be revoked at any time via email.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-[#0F0F12] font-outfit uppercase tracking-wider mb-2">
                      5. External Video Players &amp; International Transfers (2-Click Privacy Gate)
                    </h3>
                    <p>
                      Video preview thumbnails are cached and served locally. External players from <strong>YouTube</strong> (Google Ireland Limited / Google LLC, USA, using privacy-enhanced <code>youtube-nocookie.com</code>) and <strong>Vimeo</strong> (Vimeo Inc., USA, with <code>dnt=1</code>) remain blocked until you explicitly consent via the cookie banner or the 2-click player gate (Art. 6(1)(a) GDPR). US transfers rely on the EU-US / Swiss-US Data Privacy Framework and Standard Contractual Clauses under Art. 16 Swiss FADP / Art. 46 GDPR.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-[#0F0F12] font-outfit uppercase tracking-wider mb-2">
                      6. Retention &amp; Your Rights (Access, Erasure, Supervisory Authorities)
                    </h3>
                    <p>
                      Personal data is retained only as long as needed for its stated purpose or mandatory Swiss statutory retention periods (e.g., 10 years under the Swiss Code of Obligations). You hold full rights to access (Art. 25 FADP / Art. 15 GDPR), rectification, erasure, restriction, data portability, objection, and withdrawal of consent by contacting <strong>diegosantanafoto@gmail.com</strong>.
                    </p>
                    <p className="mt-2">
                      You also have the right to lodge a complaint with the <strong>Swiss Federal Data Protection and Information Commissioner (FDPIC / EDÖB)</strong>, Feldeggweg 1, 3003 Bern, Switzerland, or your competent EU Data Protection Authority.
                    </p>
                  </div>
                </>
              )}
            </div>
          )}

          {/* TAB 3: COOKIES */}
          {activeTab === 'COOKIES' && (
            <div className="space-y-6 animate-in fade-in duration-150">
              {isDe ? (
                <>
                  <div>
                    <h3 className="text-base font-bold text-[#0F0F12] font-outfit uppercase tracking-wider mb-2">
                      1. Cookie- &amp; Speicher-Transparenz (ePrivacy / TTDSG &amp; DSG)
                    </h3>
                    <p>
                      <strong>diegosantanafoto.com</strong> setzt keine Werbe-, Tracking- oder Analytics-Cookies ein. Wir verwenden lediglich minimalen lokalen Browserspeicher für essenzielle Funktionen sowie – ausschliesslich nach Ihrer Einwilligung – externe Video-Einbettungen beim Abspielen.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-[#0F0F12] font-outfit uppercase tracking-wider mb-2">
                      2. Verzeichnis der eingesetzten Speicher-Einträge &amp; Dienste
                    </h3>
                    <div className="space-y-3">
                      <div className="p-3.5 bg-gray-50 border border-gray-200 rounded-none">
                        <p className="font-bold text-[#0F0F12]"><code>dsf_lang</code> — Notwendig (Lokal / First-Party)</p>
                        <p className="text-xs text-[#555560] mt-1">Speichert die gewählte Website-Sprache (DE oder EN). Speicherdauer: dauerhaft bis zur Löschung. Kein Personenbezug.</p>
                      </div>
                      <div className="p-3.5 bg-gray-50 border border-gray-200 rounded-none">
                        <p className="font-bold text-[#0F0F12]"><code>dsf_cookie_consent</code> — Notwendig (Lokal / First-Party)</p>
                        <p className="text-xs text-[#555560] mt-1">Dokumentiert Ihre gewählten Datenschutz-Präferenzen und Einwilligungszeitstempel gemäss Art. 7 DSGVO / DSG.</p>
                      </div>
                      <div className="p-3.5 bg-gray-50 border border-gray-200 rounded-none">
                        <p className="font-bold text-[#0F0F12]">YouTube-Nocookie &amp; Vimeo Player (<code>dnt=1</code>) — Optional (Externe Medien)</p>
                        <p className="text-xs text-[#555560] mt-1">Wird nur nach ausdrücklicher Zustimmung (Opt-in) geladen. Bei Ablehnung bleiben Videos durch eine 2-Klick-Schranke geschützt.</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-[#0F0F12] font-outfit uppercase tracking-wider mb-2">
                      3. Einwilligung jederzeit ändern oder widerrufen
                    </h3>
                    <p className="mb-4">
                      Gemäss Art. 7 Abs. 3 DSGVO können Sie Ihre Entscheidung jederzeit genauso einfach widerrufen oder anpassen, wie Sie sie erteilt haben:
                    </p>
                    {onOpenCookieSettings && (
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenCookieSettings();
                        }}
                        className="px-6 py-3 bg-[#0F0F12] hover:bg-[#00B5DA] text-white font-sans font-medium text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer rounded-none inline-flex items-center space-x-2"
                      >
                        <SlidersHorizontal className="w-4 h-4" />
                        <span>Cookie-Einstellungen öffnen</span>
                      </button>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <h3 className="text-base font-bold text-[#0F0F12] font-outfit uppercase tracking-wider mb-2">
                      1. Cookie &amp; Storage Transparency (EU ePrivacy &amp; Swiss FADP)
                    </h3>
                    <p>
                      <strong>diegosantanafoto.com</strong> uses zero advertising, tracking, or analytics cookies. We rely strictly on minimal essential browser storage and—only upon your explicit opt-in—external cinema video embeds.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-[#0F0F12] font-outfit uppercase tracking-wider mb-2">
                      2. Inventory of Active Storage Keys &amp; Third-Party Services
                    </h3>
                    <div className="space-y-3">
                      <div className="p-3.5 bg-gray-50 border border-gray-200 rounded-none">
                        <p className="font-bold text-[#0F0F12]"><code>dsf_lang</code> — Strictly Necessary (Local / First-Party)</p>
                        <p className="text-xs text-[#555560] mt-1">Preserves your selected site language (DE or EN). Duration: persistent until cleared. Contains no personal identifiers.</p>
                      </div>
                      <div className="p-3.5 bg-gray-50 border border-gray-200 rounded-none">
                        <p className="font-bold text-[#0F0F12]"><code>dsf_cookie_consent</code> — Strictly Necessary (Local / First-Party)</p>
                        <p className="text-xs text-[#555560] mt-1">Records your privacy preferences and timestamp as proof of consent under Art. 7 GDPR / Swiss FADP.</p>
                      </div>
                      <div className="p-3.5 bg-gray-50 border border-gray-200 rounded-none">
                        <p className="font-bold text-[#0F0F12]">YouTube-Nocookie &amp; Vimeo Player (<code>dnt=1</code>) — Optional (External Media)</p>
                        <p className="text-xs text-[#555560] mt-1">Loaded only upon explicit opt-in consent. Without consent, embedded videos remain blocked behind a 2-click privacy gate.</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-[#0F0F12] font-outfit uppercase tracking-wider mb-2">
                      3. Withdraw or Modify Consent Anytime
                    </h3>
                    <p className="mb-4">
                      Under Art. 7(3) GDPR, withdrawing or updating your consent is as easy as granting it:
                    </p>
                    {onOpenCookieSettings && (
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenCookieSettings();
                        }}
                        className="px-6 py-3 bg-[#0F0F12] hover:bg-[#00B5DA] text-white font-sans font-medium text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer rounded-none inline-flex items-center space-x-2"
                      >
                        <SlidersHorizontal className="w-4 h-4" />
                        <span>Open Cookie Settings</span>
                      </button>
                    )}
                  </div>
                </>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
