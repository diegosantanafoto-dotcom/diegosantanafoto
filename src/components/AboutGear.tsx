import React from 'react';
import { Camera, Film, MapPin, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface AboutGearProps {
  onOpenBooking?: (type?: string) => void;
}

export const AboutGear: React.FC<AboutGearProps> = ({ onOpenBooking }) => {
  const { lang, t } = useLanguage();

  const isDe = lang === 'DE';

  return (
    <section id="about" className="pt-56 pb-24 bg-[#FAFAFC] border-t border-gray-200/60 cursor-default">
      <div className="w-full max-w-[100vw] px-4 sm:px-8 md:px-12 lg:px-16 space-y-24">
        
        {/* HERO SECTION: DIEGO SÁNCHEZ SANTANA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* EDITORIAL SINGLE PORTRAIT OF DIEGO SÁNCHEZ SANTANA */}
          <div className="lg:col-span-5 relative group max-w-md mx-auto lg:mx-0 w-full">
            
            <div className="w-full overflow-hidden rounded-none shadow-xl bg-gray-200 relative border-0">
              <img
                src="/images/team/diego-santana.jpg"
                alt="Diego Sánchez Santana — Diego Santana Foto"
                className="w-full h-auto block rounded-none hover:scale-105 transition-all duration-700 select-none cursor-default"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex flex-col justify-end p-6 text-white pointer-events-none">
                <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-[#D9BA9F]">
                  {t('about.role')}
                </span>
                <h4 className="text-xl font-bold font-outfit text-white">
                  Diego Sánchez Santana
                </h4>
              </div>
            </div>

            {/* DECORATIVE BADGE */}
            <div className="absolute -bottom-5 -right-5 bg-white p-3.5 shadow-xl border border-gray-100 hidden sm:flex items-center space-x-3 rounded-none z-10">
              <MapPin className="w-4 h-4 text-[#966B4D]" />
              <div className="text-left font-sans">
                <span className="text-[9px] uppercase font-bold text-gray-400 block tracking-widest">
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
              <div className="inline-flex items-center space-x-2 text-xs font-sans uppercase tracking-widest text-[#966B4D] font-bold">
                <span>{t('about.tag')}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0F0F12] font-outfit leading-tight tracking-tight">
                {t('about.headlinePart1')} <br />
                <span className="font-editorial-italic font-normal text-3xl sm:text-5xl text-[#966B4D]">
                  {t('about.headlinePart2')}
                </span>
              </h1>
            </div>

            <p className="text-sm sm:text-base font-sans text-[#666670] leading-relaxed font-light">
              {isDe ? (
                <>
                  Ich bin <strong>Diego Sánchez Santana</strong>, freiberuflicher Fotograf, Videograf und audiovisueller Produzent mit über <strong>15 Jahren Erfahrung</strong>. Mit Sitz in <strong>St. Gallen</strong> spezialisiere ich mich auf Porträts, Unternehmensfotografie und Events — und übernehme dabei den gesamten Produktionsprozess aus einer Hand: Planung, Lichtgestaltung, Aufnahme und Postproduktion.
                </>
              ) : (
                <>
                  I am <strong>Diego Sánchez Santana</strong>, an independent photographer, videographer, and audiovisual producer with over <strong>15 years of experience</strong>. Based in <strong>St. Gallen, Switzerland</strong>, I specialize in portraits, corporate photography, and events—overseeing every stage from planning and lighting to capture and final editing.
                </>
              )}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div className="p-5 bg-white border border-gray-100 space-y-2 rounded-none shadow-sm">
                <div className="flex items-center space-x-2 text-xs font-bold text-[#0F0F12]">
                  <Camera className="w-4 h-4 text-[#966B4D]" />
                  <span>
                    {isDe ? 'Corporate, Porträts & Produktionen' : 'Corporate, Portraits & Productions'}
                  </span>
                </div>
                <p className="text-xs font-sans text-gray-500 font-light leading-relaxed">
                  {isDe
                    ? 'Für Stadler IT habe ich Teamporträts, Unternehmensvideos, Interviews und Videopodcasts produziert. In Madrid arbeitete ich zudem mit Produktionsfirmen wie Ático Norte, Fluge AV und Monkie Films sowie eigenen Kunden.'
                    : 'For Stadler IT, I have produced team portraits, corporate films, interviews, and video podcasts. In Madrid, I collaborated with production houses including Ático Norte, Fluge AV, and Monkie Films alongside direct clients.'}
                </p>
              </div>

              <div className="p-5 bg-white border border-gray-100 space-y-2 rounded-none shadow-sm">
                <div className="flex items-center space-x-2 text-xs font-bold text-[#0F0F12]">
                  <Film className="w-4 h-4 text-[#966B4D]" />
                  <span>
                    {isDe ? 'Tontechnik & Moderne KI-Workflows' : 'Sound Engineering & AI Workflows'}
                  </span>
                </div>
                <p className="text-xs font-sans text-gray-500 font-light leading-relaxed">
                  {isDe
                    ? 'Neben Kamera und Licht bringe ich fundierte Erfahrung in der Audioproduktion mit und integriere gezielt KI-Tools in meinen Workflow — für präzise, zeitgemässe Resultate.'
                    : 'Alongside camera direction and lighting, I bring hands-on experience in audio production and integrate modern AI tools directly into my workflow for fast, refined results.'}
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm font-sans text-[#666670] leading-relaxed font-light">
              {isDe
                ? 'Ausgewählte Stationen & Referenzen: Stadler IT (Schweiz) · Ático Norte · Fluge AV · Monkie Films (Madrid).'
                : 'Selected clients & collaborations: Stadler IT (Switzerland) · Ático Norte · Fluge AV · Monkie Films (Madrid).'}
            </p>

            {onOpenBooking && (
              <div className="pt-4">
                <button
                  onClick={() => onOpenBooking(isDe ? 'Beratungsgespräch mit Diego Santana' : 'Consultation with Diego Santana')}
                  className="px-8 py-4 bg-[#0F0F12] hover:bg-[#966B4D] text-white font-bold text-xs uppercase tracking-widest transition-colors cursor-pointer flex items-center space-x-3 rounded-none shadow-xl"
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
