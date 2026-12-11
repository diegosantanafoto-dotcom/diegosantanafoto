import React from 'react';
import { Camera, Film, MapPin, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface AboutGearProps {
  onOpenBooking?: (type?: string) => void;
}

export const AboutGear: React.FC<AboutGearProps> = ({ onOpenBooking }) => {
  const { lang, t } = useLanguage();

  const isDe = lang === 'DE';
  const notableCredits = ['Stadler IT (Schweiz)', 'Ático Norte', 'Fluge AV', 'Monkie Films'];

  return (
    <section id="about" className="relative pt-36 sm:pt-40 pb-28 bg-[#FAFAFC] border-t border-gray-200/60 overflow-hidden cursor-default">
      {/* APPLE LIQUID GLASS AMBIENT CYAN LIGHT HALOS */}
      <div className="pointer-events-none absolute inset-x-0 top-10 h-[520px] overflow-hidden">
        <div className="absolute -top-10 left-[14%] w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(0,181,218,0.18),transparent_68%)] blur-3xl"></div>
        <div className="absolute top-20 right-[10%] w-[460px] h-[460px] rounded-full bg-[radial-gradient(circle,rgba(0,181,218,0.14),transparent_68%)] blur-3xl"></div>
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        
        {/* CENTERED BALANCED HERO SECTION: DIEGO SÁNCHEZ SANTANA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* EDITORIAL PORTRAIT OF DIEGO SÁNCHEZ SANTANA (CENTERED/BALANCED) */}
          <div className="lg:col-span-5 relative group w-full max-w-[440px] mx-auto">
            
            <div className="w-full overflow-hidden rounded-3xl shadow-[0_24px_70px_rgba(0,181,218,0.18)] bg-gray-200 relative border border-white/70">
              <img
                src="/images/team/diego-santana.jpg"
                alt="Diego Sánchez Santana — Diego Santana Foto"
                className="w-full h-auto block group-hover:scale-[1.03] transition-transform duration-700 select-none cursor-default"
              />
              <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/30"></div>
              <div className="absolute bottom-4 left-4 right-4 apple-glass-hud rounded-2xl p-4 sm:p-5 text-white pointer-events-none">
                <span className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-[#33D1F0] block mb-0.5">
                  {t('about.role')}
                </span>
                <h4 className="text-lg sm:text-xl font-bold font-outfit text-white leading-tight">
                  Diego Sánchez Santana
                </h4>
              </div>
            </div>

            {/* FLOATING APPLE LIQUID GLASS EXPERIENCE & LOCATION BADGE */}
            <div className="mt-4 sm:mt-0 sm:absolute sm:-top-5 sm:-right-5 apple-glass-panel px-4 py-3 rounded-2xl flex items-center space-x-3 z-10">
              <div className="w-8 h-8 rounded-full bg-[#00B5DA]/15 flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4 text-[#00B5DA]" />
              </div>
              <div className="text-left font-sans">
                <span className="text-[9px] uppercase font-bold text-gray-500 block tracking-widest">
                  {t('about.operationsBase')}
                </span>
                <span className="text-xs font-bold text-[#0F0F12]">
                  St. Gallen · 15+ {isDe ? 'Jahre' : 'Years'}
                </span>
              </div>
            </div>
          </div>

          {/* EDITORIAL STORYTELLING & BIO OF DIEGO SÁNCHEZ SANTANA */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="space-y-3">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full apple-glass-panel text-[11px] font-sans uppercase tracking-[0.2em] text-[#00B5DA] font-bold">
                <span className="w-2 h-2 rounded-full bg-[#00B5DA] shadow-[0_0_10px_#00B5DA] animate-pulse"></span>
                <span>{t('about.tag')}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0F0F12] font-outfit leading-[1.08] tracking-tight">
                {t('about.headlinePart1')}
                <span className="block font-editorial-italic font-normal text-2xl sm:text-4xl mt-1.5 bg-gradient-to-r from-[#0099B8] via-[#00B5DA] to-[#03B8DF] bg-clip-text text-transparent">
                  {t('about.headlinePart2')}
                </span>
              </h1>
            </div>

            <p className="text-sm sm:text-base font-sans text-[#4A4A55] leading-relaxed font-light">
              {isDe ? (
                <>
                  Ich bin <strong className="font-semibold text-[#0F0F12]">Diego Sánchez Santana</strong>, freiberuflicher Fotograf, Videograf und audiovisueller Produzent mit über <strong className="font-semibold text-[#0F0F12]">15 Jahren Erfahrung</strong>. Mit Sitz in <strong className="font-semibold text-[#0F0F12]">St. Gallen</strong> spezialisiere ich mich auf Porträts, Unternehmensfotografie und Events — und übernehme dabei den gesamten Produktionsprozess aus einer Hand: Planung, Lichtgestaltung, Aufnahme und Postproduktion.
                </>
              ) : (
                <>
                  I am <strong className="font-semibold text-[#0F0F12]">Diego Sánchez Santana</strong>, an independent photographer, videographer, and audiovisual producer with over <strong className="font-semibold text-[#0F0F12]">15 years of experience</strong>. Based in <strong className="font-semibold text-[#0F0F12]">St. Gallen, Switzerland</strong>, I specialize in portraits, corporate photography, and events—overseeing every stage from planning and lighting to capture and final editing.
                </>
              )}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div className="p-5 sm:p-6 apple-glass-panel rounded-2xl space-y-2.5">
                <div className="flex items-center space-x-2.5 text-xs font-bold text-[#0F0F12]">
                  <div className="w-7 h-7 rounded-full bg-[#00B5DA]/15 flex items-center justify-center shrink-0">
                    <Camera className="w-3.5 h-3.5 text-[#00B5DA]" />
                  </div>
                  <span>
                    {isDe ? 'Corporate, Porträts & Produktionen' : 'Corporate, Portraits & Productions'}
                  </span>
                </div>
                <p className="text-xs font-sans text-[#555562] font-light leading-relaxed">
                  {isDe
                    ? 'Für Stadler IT habe ich Teamporträts, Unternehmensvideos, Interviews und Videopodcasts produziert. In Madrid arbeitete ich zudem mit Produktionsfirmen wie Ático Norte, Fluge AV und Monkie Films sowie eigenen Kunden.'
                    : 'For Stadler IT, I have produced team portraits, corporate films, interviews, and video podcasts. In Madrid, I collaborated with production houses including Ático Norte, Fluge AV, and Monkie Films alongside direct clients.'}
                </p>
              </div>

              <div className="p-5 sm:p-6 apple-glass-panel rounded-2xl space-y-2.5">
                <div className="flex items-center space-x-2.5 text-xs font-bold text-[#0F0F12]">
                  <div className="w-7 h-7 rounded-full bg-[#00B5DA]/15 flex items-center justify-center shrink-0">
                    <Film className="w-3.5 h-3.5 text-[#00B5DA]" />
                  </div>
                  <span>
                    {isDe ? 'Tontechnik & Moderne KI-Workflows' : 'Sound Engineering & AI Workflows'}
                  </span>
                </div>
                <p className="text-xs font-sans text-[#555562] font-light leading-relaxed">
                  {isDe
                    ? 'Neben Kamera und Licht bringe ich fundierte Erfahrung in der Audioproduktion mit und integriere gezielt KI-Tools in meinen Workflow — für präzise, zeitgemässe Resultate.'
                    : 'Alongside camera direction and lighting, I bring hands-on experience in audio production and integrate modern AI tools directly into my workflow for fast, refined results.'}
                </p>
              </div>
            </div>

            {/* SELECTED CREDITS GLASS CHIPS */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-gray-400 mr-1">
                {isDe ? 'Referenzen:' : 'Selected Clients:'}
              </span>
              {notableCredits.map((credit) => (
                <span
                  key={credit}
                  className="px-3 py-1 rounded-full apple-glass-panel text-[11px] font-sans font-medium text-[#0F0F12]"
                >
                  {credit}
                </span>
              ))}
            </div>

            {onOpenBooking && (
              <div className="pt-2">
                <button
                  onClick={() => onOpenBooking(isDe ? 'Beratungsgespräch mit Diego Santana' : 'Consultation with Diego Santana')}
                  className="px-8 py-4 rounded-full bg-gradient-to-r from-[#0099B8] to-[#03B8DF] text-white font-bold text-xs uppercase tracking-widest neon-blue-glow hover:brightness-110 transition-all cursor-pointer inline-flex items-center space-x-3"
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
