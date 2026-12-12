import React, { useState, useEffect } from 'react';
import { ShieldCheck, SlidersHorizontal, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useConsent } from '../context/ConsentContext';
import type { LegalTab } from './LegalModal';

interface CookieBannerProps {
  onOpenLegal: (tab: LegalTab) => void;
}

export const CookieBanner: React.FC<CookieBannerProps> = ({ onOpenLegal }) => {
  const { lang } = useLanguage();
  const isDe = lang === 'DE';

  const {
    hasDecided,
    mediaAllowed,
    preferencesOpen,
    acceptAll,
    acceptEssentialOnly,
    savePreferences,
    closePreferences,
  } = useConsent();

  const [showDetails, setShowDetails] = useState<boolean>(false);
  const [mediaToggle, setMediaToggle] = useState<boolean>(mediaAllowed);

  useEffect(() => {
    setMediaToggle(mediaAllowed);
    if (preferencesOpen) {
      setShowDetails(true);
    }
  }, [mediaAllowed, preferencesOpen]);

  const isVisible = !hasDecided || preferencesOpen;
  if (!isVisible) return null;

  return (
    <div
      role="dialog"
      aria-modal={preferencesOpen ? 'true' : 'false'}
      aria-label={isDe ? 'Datenschutz- & Cookie-Einstellungen' : 'Privacy & Cookie Preferences'}
      className="fixed inset-x-0 bottom-0 z-[70] p-3 sm:p-5 pointer-events-none cursor-default"
    >
      <div className="pointer-events-auto max-w-5xl mx-auto bg-white border border-gray-300 shadow-[0_-10px_45px_rgba(15,23,42,0.14)] rounded-none p-5 sm:p-6 text-[#0F0F12]">
        {/* TOP HEADER */}
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center space-x-2 text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-[#00B5DA]">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{isDe ? 'Datenschutz · Schweiz (DSG) & EU (DSGVO)' : 'Privacy · Switzerland (FADP) & EU (GDPR)'}</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-medium font-cormorant text-[#111111]">
              {isDe ? 'Ihre Privatsphäre- & Cookie-Einstellungen' : 'Your Privacy & Cookie Preferences'}
            </h3>
            <p className="text-xs font-sans text-[#555560] leading-relaxed max-w-3xl">
              {isDe
                ? 'Wir nutzen technisch notwendigen lokalen Speicher für Ihre Sprachauswahl (DE/EN) und diese Einwilligung. Externe Video-Player (YouTube-Nocookie / Vimeo) werden erst nach Ihrer ausdrücklichen Zustimmung geladen. Es findet kein Tracking oder Werbe-Profiling statt.'
                : 'We use strictly necessary local storage for your language selection (DE/EN) and this consent record. External video players (YouTube-Nocookie / Vimeo) load only after your explicit opt-in. No advertising tracking or profiling is used.'}
            </p>
          </div>

          {preferencesOpen && hasDecided && (
            <button
              onClick={closePreferences}
              aria-label={isDe ? 'Schließen' : 'Close'}
              className="p-2 text-gray-500 hover:text-[#0F0F12] hover:bg-gray-100 transition-colors cursor-pointer shrink-0 rounded-none"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* EXPANDABLE PREFERENCES PANEL */}
        {showDetails && (
          <div className="mt-4 pt-4 border-t border-gray-200 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-sans">
            <div className="p-3.5 bg-gray-50 border border-gray-200 rounded-none space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-[#0F0F12]">
                  {isDe ? '1. Notwendige Speicherung' : '1. Strictly Necessary Storage'}
                </span>
                <span className="px-2 py-0.5 bg-gray-200 text-[#0F0F12] text-[10px] font-bold uppercase tracking-wider rounded-none">
                  {isDe ? 'Immer aktiv' : 'Always Active'}
                </span>
              </div>
              <p className="text-[11px] text-[#555560] leading-relaxed">
                {isDe
                  ? 'Speichert Ihre Sprache (dsf_lang) und Cookie-Entscheidung (dsf_cookie_consent) lokal — erforderlich gemäss Art. 6 DSGVO / Art. 6 DSG.'
                  : 'Stores your language (dsf_lang) and consent choice (dsf_cookie_consent) locally — required for core functionality.'}
              </p>
            </div>

            <div className="p-3.5 bg-gray-50 border border-gray-200 rounded-none space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-[#0F0F12]">
                  {isDe ? '2. Externe Medien (YouTube / Vimeo)' : '2. External Media (YouTube / Vimeo)'}
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={mediaToggle}
                  onClick={() => setMediaToggle(!mediaToggle)}
                  className={`relative inline-flex h-5 w-10 shrink-0 cursor-pointer border transition-colors rounded-none items-center ${
                    mediaToggle ? 'bg-[#00B5DA] border-[#00B5DA]' : 'bg-gray-300 border-gray-300'
                  }`}
                  aria-label={isDe ? 'Externe Medien aktivieren oder deaktivieren' : 'Toggle external media'}
                >
                  <span
                    className={`inline-block h-3.5 w-3.5 bg-white transition-transform rounded-none ${
                      mediaToggle ? 'translate-x-5' : 'translate-x-0.5'
                    }`}
                  />
                </button>
              </div>
              <p className="text-[11px] text-[#555560] leading-relaxed">
                {isDe
                  ? 'Ermöglicht die direkte Wiedergabe eingebetteter Videos. Dabei können IP-Adresse und technische Daten an YouTube (Google) / Vimeo (USA) übertragen werden.'
                  : 'Allows direct playback of embedded videos. When enabled, technical data including IP address may be transmitted to YouTube (Google) / Vimeo (USA).'}
              </p>
            </div>
          </div>
        )}

        {/* FOOTER ACTIONS & POLICY LINKS (EQUAL PROMINENCE — NO DARK PATTERNS) */}
        <div className="mt-4 pt-3 border-t border-gray-100 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <div className="flex flex-wrap items-center gap-4 text-[11px] font-sans text-gray-500">
            <button
              type="button"
              onClick={() => onOpenLegal('IMPRESSUM')}
              className="hover:text-[#0F0F12] underline underline-offset-4 cursor-pointer"
            >
              {isDe ? 'Impressum' : 'Legal Notice'}
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('PRIVACY')}
              className="hover:text-[#0F0F12] underline underline-offset-4 cursor-pointer"
            >
              {isDe ? 'Datenschutzerklärung' : 'Privacy Policy'}
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('COOKIES')}
              className="hover:text-[#0F0F12] underline underline-offset-4 cursor-pointer"
            >
              {isDe ? 'Cookie-Richtlinie' : 'Cookie Policy'}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowDetails(!showDetails)}
              className="px-4 py-2.5 border border-gray-300 bg-white hover:border-[#00B5DA] text-[#0F0F12] text-[11px] font-sans font-medium uppercase tracking-[0.18em] transition-colors cursor-pointer rounded-none inline-flex items-center space-x-1.5"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>{showDetails ? (isDe ? 'Weniger' : 'Hide') : (isDe ? 'Einstellungen' : 'Preferences')}</span>
            </button>

            <button
              type="button"
              onClick={acceptEssentialOnly}
              className="px-5 py-2.5 border border-[#0F0F12] bg-white hover:bg-gray-100 text-[#0F0F12] text-[11px] font-sans font-medium uppercase tracking-[0.18em] transition-colors cursor-pointer rounded-none"
            >
              {isDe ? 'Nur Notwendige' : 'Essential Only'}
            </button>

            {showDetails && (
              <button
                type="button"
                onClick={() => savePreferences(mediaToggle)}
                className="px-5 py-2.5 border border-[#00B5DA] bg-[#00B5DA] hover:bg-[#0099B8] text-white text-[11px] font-sans font-medium uppercase tracking-[0.18em] transition-colors cursor-pointer rounded-none"
              >
                {isDe ? 'Auswahl speichern' : 'Save Preferences'}
              </button>
            )}

            <button
              type="button"
              onClick={acceptAll}
              className="px-5 py-2.5 border border-[#0F0F12] bg-[#0F0F12] hover:bg-[#00B5DA] hover:border-[#00B5DA] text-white text-[11px] font-sans font-medium uppercase tracking-[0.18em] transition-colors cursor-pointer rounded-none"
            >
              {isDe ? 'Alle akzeptieren' : 'Accept All'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
