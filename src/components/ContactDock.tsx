import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Film } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface ContactDockProps {
  onOpenBooking: (type?: string) => void;
  onOpenLegal?: (tab?: 'IMPRESSUM' | 'PRIVACY' | 'COOKIES') => void;
  onOpenCookieSettings?: () => void;
  onSelectTab?: (tab: 'HOME' | 'PORTFOLIO' | 'VÍDEOS' | 'DIGITAL' | '+INFO') => void;
}

export const ContactDock: React.FC<ContactDockProps> = ({
  onOpenBooking,
  onOpenLegal,
  onOpenCookieSettings,
  onSelectTab,
}) => {
  const { lang, t } = useLanguage();
  const [quickEmail, setQuickEmail] = useState('');
  const [newsletterConsent, setNewsletterConsent] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const isDe = lang === 'DE';

  const handleQuickSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (quickEmail && newsletterConsent) setSubscribed(true);
  };

  return (
    <footer id="contacto" className="bg-white border-t border-gray-100 pt-20 pb-28 relative text-[#0F0F12]">
      
      {/* AMBIENT LENS FLARE */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-64 bg-[radial-gradient(circle_at_center,rgba(240,240,245,0.7),transparent_70%)] pointer-events-none"></div>

      <div className="w-full max-w-[1766px] mx-auto px-6 sm:px-10 md:px-14 space-y-16 relative z-10">
        
        {/* MAIN CONTACT BLOCK */}
        <div className="max-w-4xl mx-auto text-center space-y-8">
          
          <h2 className="text-4xl sm:text-6xl font-cormorant font-normal text-[#111111] leading-tight tracking-normal">
            {t('contact.heading')} <span className="font-editorial-italic font-normal">{t('contact.headingItalic')}</span>
          </h2>

          <p className="text-sm sm:text-base text-[#666670] font-normal leading-relaxed max-w-2xl mx-auto">
            {t('contact.description')}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 font-sans text-xs font-medium pt-4">
            <a
              href="mailto:diegosantanafoto@gmail.com"
              className="flex items-center space-x-2 text-[#111111] hover:text-[#00B5DA] transition-colors font-medium text-sm"
            >
              <Mail className="w-4 h-4 text-gray-400" />
              <span>diegosantanafoto@gmail.com</span>
            </a>

            <span className="hidden sm:inline text-gray-300">•</span>

            <a
              href="tel:+41762155203"
              className="flex items-center space-x-2 text-[#111111] hover:text-[#00B5DA] transition-colors font-medium text-sm"
            >
              <Phone className="w-4 h-4 text-gray-400" />
              <span>+41 76 215 52 03</span>
            </a>

            <span className="hidden sm:inline text-gray-300">•</span>

            <div className="flex items-center space-x-2 text-gray-500 text-sm">
              <MapPin className="w-4 h-4 text-gray-400" />
              <span>{t('contact.location')}</span>
            </div>
          </div>

          {/* QUICK NEWSLETTER INPUT WITH CONSENT */}
          <div className="pt-6 max-w-md mx-auto">
            {!subscribed ? (
              <form onSubmit={handleQuickSubscribe} className="space-y-3 text-left">
                <div className="flex border-b border-gray-300 focus-within:border-[#0F0F12] py-2">
                  <input
                    type="email"
                    required
                    value={quickEmail}
                    onChange={(e) => setQuickEmail(e.target.value)}
                    placeholder={t('contact.newsletterPlaceholder')}
                    className="flex-1 bg-transparent text-xs font-sans font-medium text-[#0F0F12] placeholder-gray-400 outline-none"
                  />
                  <button
                    type="submit"
                    className="text-xs font-sans font-medium text-[#111111] hover:text-[#00B5DA] uppercase tracking-[0.2em] pl-2 cursor-pointer flex items-center space-x-1"
                  >
                    <span>{t('contact.newsletterButton')}</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>

                <label className="flex items-start space-x-2 text-[10px] font-sans text-gray-500 leading-relaxed cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={newsletterConsent}
                    onChange={(e) => setNewsletterConsent(e.target.checked)}
                    className="mt-0.5 accent-[#0F0F12] cursor-pointer shrink-0"
                  />
                  <span>
                    {isDe ? (
                      <>
                        Einverstanden mit der Zusendung per E-Mail gemäss{' '}
                        <button
                          type="button"
                          onClick={() => onOpenLegal?.('PRIVACY')}
                          className="underline hover:text-[#0F0F12] cursor-pointer"
                        >
                          Datenschutzerklärung
                        </button>{' '}
                        (jederzeit widerrufbar).
                      </>
                    ) : (
                      <>
                        I consent to email updates per the{' '}
                        <button
                          type="button"
                          onClick={() => onOpenLegal?.('PRIVACY')}
                          className="underline hover:text-[#0F0F12] cursor-pointer"
                        >
                          Privacy Policy
                        </button>{' '}
                        (revocable anytime).
                      </>
                    )}
                  </span>
                </label>
              </form>
            ) : (
              <p className="text-xs font-sans text-[#0F0F12] font-bold">
                ✓ {t('contact.newsletterSuccess')}
              </p>
            )}
          </div>

        </div>

        {/* CENTERED MINIMAL SOCIAL ICONS ONLY */}
        <div className="pt-12 border-t border-gray-100 flex flex-col items-center space-y-4 font-sans">
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">
            {isDe ? 'Folgen Sie unserer Arbeit' : 'Follow Our Work'}
          </span>

          <div className="flex items-center space-x-8 text-[#0F0F12]">
            
            <a
              href="https://www.facebook.com/matices.ch"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 text-[#0F0F12] hover:text-gray-400 hover:scale-110 transition-all"
              title="Facebook Diego Santana Foto"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>

            <a
              href="https://www.instagram.com/diegosantanagtr"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 text-[#0F0F12] hover:text-gray-400 hover:scale-110 transition-all"
              title="Instagram @diegosantanagtr"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>

            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 text-[#0F0F12] hover:text-gray-400 hover:scale-110 transition-all"
              title="YouTube Diego Santana Foto"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </a>

            <a
              href="https://vimeo.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 text-[#0F0F12] hover:text-gray-400 hover:scale-110 transition-all"
              title="Vimeo Pro Films"
            >
              <Film className="w-5 h-5" />
            </a>

            <a
              href="mailto:diegosantanafoto@gmail.com"
              className="p-3 text-[#0F0F12] hover:text-gray-400 hover:scale-110 transition-all"
              title="Email Diego Santana Foto"
            >
              <Mail className="w-5 h-5" />
            </a>

          </div>
        </div>

        {/* BOTTOM COPYRIGHT */}
        <div className="pt-8 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between text-xs font-sans text-gray-400 gap-4">
          <p>© {new Date().getFullYear()} Diego Santana Foto. {t('contact.rights')}</p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <a
              href="/about"
              onClick={(e) => {
                if (onSelectTab) {
                  e.preventDefault();
                  onSelectTab('+INFO');
                }
              }}
              className="hover:text-[#0F0F12] transition-colors cursor-pointer"
            >
              {t('nav.info')}
            </a>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onOpenBooking(isDe ? 'Kontakt & Projektanfrage' : 'Contact & Project Inquiry');
              }}
              className="hover:text-[#0F0F12] transition-colors cursor-pointer"
            >
              {isDe ? 'Kontakt' : 'Contact'}
            </a>
            <a
              href="/impressum"
              onClick={(e) => {
                e.preventDefault();
                if (onOpenLegal) onOpenLegal('IMPRESSUM');
              }}
              className="hover:text-[#0F0F12] transition-colors cursor-pointer"
            >
              {t('legal.impressum')}
            </a>
            <a
              href="/privacy"
              onClick={(e) => {
                e.preventDefault();
                if (onOpenLegal) onOpenLegal('PRIVACY');
              }}
              className="hover:text-[#0F0F12] transition-colors cursor-pointer"
            >
              {t('legal.privacy')}
            </a>
            <a
              href="/cookies"
              onClick={(e) => {
                e.preventDefault();
                if (onOpenLegal) onOpenLegal('COOKIES');
              }}
              className="hover:text-[#0F0F12] transition-colors cursor-pointer"
            >
              {t('legal.cookies')}
            </a>
            {onOpenCookieSettings && (
              <button
                type="button"
                onClick={onOpenCookieSettings}
                className="hover:text-[#0F0F12] underline underline-offset-4 transition-colors cursor-pointer"
              >
                {t('legal.cookieSettings')}
              </button>
            )}
          </div>
        </div>

      </div>

      {/* FLOATING BOTTOM APPLE LIQUID GLASS DOCK */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40">
        <div className="apple-glass-panel px-6 py-2.5 rounded-full flex items-center space-x-6 text-xs font-sans">
          
          <button
            onClick={() => onOpenBooking(isDe ? 'Projekt reservieren' : 'Book Project')}
            className="flex items-center space-x-2 font-medium text-[#111111] hover:text-[#00B5DA] transition-colors cursor-pointer whitespace-nowrap"
          >
            <span className="w-2 h-2 rounded-full bg-[#00B5DA] shadow-[0_0_10px_#00B5DA] animate-pulse"></span>
            <span>{isDe ? 'Projekt anfragen' : 'Book Project'}</span>
          </button>

          <span className="text-gray-300">|</span>

          <button
            onClick={() => onOpenBooking(isDe ? 'Express-Briefing' : 'Express Briefing')}
            className="font-medium text-[#111111] hover:text-[#00B5DA] uppercase tracking-[0.14em] transition-colors cursor-pointer flex items-center space-x-1.5 whitespace-nowrap"
          >
            <span>{isDe ? 'Express-Briefing' : 'Express Briefing'}</span>
          </button>
        </div>
      </div>

    </footer>
  );
};
