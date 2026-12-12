import React from 'react';
import { Camera, Film, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface AboutGearProps {
  onOpenBooking?: (type?: string) => void;
}

export const AboutGear: React.FC<AboutGearProps> = ({ onOpenBooking }) => {
  const { lang, t } = useLanguage();

  const isDe = lang === 'DE';
  const notableCredits = ['Stadler IT (Schweiz)', 'Ático Norte', 'Fluge AV', 'Monkie Films'];

  return (
    <section id="about" className="relative pt-32 sm:pt-36 pb-24 bg-[#FAFAFC] border-t border-gray-200/60 overflow-hidden cursor-default">
      <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        
        {/* CENTERED HERO SECTION: DIEGO SÁNCHEZ SANTANA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* PURE SHARP-CORNER PORTRAIT (PHOTO ONLY, NO OVERLAYS OR BADGES) */}
          <div className="lg:col-span-5 relative w-full max-w-[440px] mx-auto">
            <div className="w-full overflow-hidden rounded-none shadow-2xl bg-gray-200 border-0">
              <img
                src="/images/team/diego-santana.jpg"
                alt="Diego Sánchez Santana — Diego Santana Foto"
                className="w-full h-auto block rounded-none select-none cursor-default"
              />
            </div>
          </div>

          {/* EDITORIAL STORYTELLING & BIO (CONSISTENT SHARP 0PX STYLE) */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="space-y-3 border-b border-gray-200 pb-6">
              <div className="inline-flex items-center space-x-2 text-xs font-sans uppercase tracking-[0.2em] text-[#00B5DA] font-extrabold">
                <span>{t('about.tag')}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal text-[#111111] font-cormorant leading-[1.08] tracking-tight">
                {t('about.headlinePart1')} <br />
                <span className="font-editorial-italic font-normal text-3xl sm:text-5xl text-[#00B5DA]">
                  {t('about.headlinePart2')}
                </span>
              </h1>
            </div>

            <p className="text-sm sm:text-base font-sans text-[#555560] leading-relaxed font-light">
              {isDe ? (
                <>
                  Ich bin <strong className="font-semibold text-[#0F0F12]">Diego Sánchez Santana</strong>, freiberuflicher Fotograf und Videograf mit über <strong className="font-semibold text-[#0F0F12]">15 Jahren Erfahrung</strong>. Mit Sitz in <strong className="font-semibold text-[#0F0F12]">St. Gallen</strong> spezialisiere ich mich auf Porträts, Unternehmensfotografie, Filmproduktionen und Events — und übernehme dabei den gesamten Produktionsprozess aus einer Hand: Planung, Lichtgestaltung, Aufnahme und Postproduktion.
                </>
              ) : (
                <>
                  I am <strong className="font-semibold text-[#0F0F12]">Diego Sánchez Santana</strong>, an independent photographer and videographer with over <strong className="font-semibold text-[#0F0F12]">15 years of experience</strong>. Based in <strong className="font-semibold text-[#0F0F12]">St. Gallen, Switzerland</strong>, I specialize in portraits, corporate photography, video production, and events—overseeing every stage from planning and lighting to capture and final editing.
                </>
              )}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-1">
              <div className="p-6 apple-glass-panel border border-gray-200 hover:border-[#00B5DA] transition-colors space-y-3 rounded-none shadow-sm">
                <div className="flex items-center space-x-3 text-xs font-bold text-[#0F0F12]">
                  <div className="p-2 bg-[#FAFAFC] border border-gray-200 text-[#00B5DA] shrink-0 rounded-none">
                    <Camera className="w-4 h-4" />
                  </div>
                  <span>
                    {isDe ? 'Corporate, Porträts & Produktionen' : 'Corporate, Portraits & Productions'}
                  </span>
                </div>
                <p className="text-xs font-sans text-[#555560] font-light leading-relaxed">
                  {isDe
                    ? 'Für Stadler IT habe ich Teamporträts, Unternehmensvideos, Interviews und Videopodcasts produziert. In Madrid arbeitete ich zudem mit Produktionsfirmen wie Ático Norte, Fluge AV und Monkie Films sowie eigenen Kunden.'
                    : 'For Stadler IT, I have produced team portraits, corporate films, interviews, and video podcasts. In Madrid, I collaborated with production houses including Ático Norte, Fluge AV, and Monkie Films alongside direct clients.'}
                </p>
              </div>

              <div className="p-6 apple-glass-panel border border-gray-200 hover:border-[#00B5DA] transition-colors space-y-3 rounded-none shadow-sm">
                <div className="flex items-center space-x-3 text-xs font-bold text-[#0F0F12]">
                  <div className="p-2 bg-[#FAFAFC] border border-gray-200 text-[#00B5DA] shrink-0 rounded-none">
                    <Film className="w-4 h-4" />
                  </div>
                  <span>
                    {isDe ? 'Licht, Schnitt & KI-Workflows' : 'Lighting, Editing & AI Workflows'}
                  </span>
                </div>
                <p className="text-xs font-sans text-[#555560] font-light leading-relaxed">
                  {isDe
                    ? 'Von der Konzeption und Lichtgestaltung bis zu Kamera, Schnitt und Color Grading integriere ich gezielt KI-Tools in meinen Workflow — für präzise Foto- und Videoresultate.'
                    : 'From concept and lighting design to camera direction, editing, and color grading, I integrate modern AI tools directly into my workflow for crisp photography and film results.'}
                </p>
              </div>
            </div>

            {/* SHARP ARCHITECTURAL REFERENCE TAGS */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-gray-400 mr-1">
                {isDe ? 'Referenzen:' : 'Selected Clients:'}
              </span>
              {notableCredits.map((credit) => (
                <span
                  key={credit}
                  className="px-3 py-1 rounded-none bg-white border border-gray-200 text-[11px] font-sans font-medium text-[#0F0F12]"
                >
                  {credit}
                </span>
              ))}
            </div>

            {onOpenBooking && (
              <div className="pt-2">
                <button
                  onClick={() => onOpenBooking(isDe ? 'Beratungsgespräch mit Diego Santana' : 'Consultation with Diego Santana')}
                  className="px-8 py-4 bg-[#0F0F12] hover:bg-[#00B5DA] text-white font-extrabold text-xs uppercase tracking-widest transition-colors cursor-pointer inline-flex items-center space-x-3 rounded-none font-outfit shadow-xl"
                >
                  <span>{isDe ? 'Mit Diego Santana sprechen' : 'Connect with Diego Santana'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
