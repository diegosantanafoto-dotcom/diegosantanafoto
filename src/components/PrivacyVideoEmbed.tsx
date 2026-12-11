import React from 'react';
import { ShieldCheck, Play } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useConsent } from '../context/ConsentContext';

interface PrivacyVideoEmbedProps {
  url: string;
  title: string;
}

/**
 * Converts YouTube and Vimeo URLs to privacy-enhanced embed URLs (`youtube-nocookie.com` / `dnt=1`).
 */
function buildPrivacyEmbedUrl(rawUrl: string): string {
  let normalized = rawUrl.replace('https://www.youtube.com/embed/', 'https://www.youtube-nocookie.com/embed/');
  normalized = normalized.replace('https://youtube.com/embed/', 'https://www.youtube-nocookie.com/embed/');
  const separator = normalized.includes('?') ? '&' : '?';

  if (normalized.includes('vimeo.com')) {
    return normalized.includes('autoplay=')
      ? `${normalized}${normalized.includes('dnt=') ? '' : '&dnt=1'}`
      : `${normalized}${separator}autoplay=1&dnt=1`;
  }

  return `${normalized}${separator}autoplay=1&controls=1&rel=0&playsinline=1`;
}

export const PrivacyVideoEmbed: React.FC<PrivacyVideoEmbedProps> = ({ url, title }) => {
  const { lang } = useLanguage();
  const { mediaAllowed, savePreferences, openPreferences } = useConsent();
  const isDe = lang === 'DE';

  if (!mediaAllowed) {
    const provider = url.includes('vimeo') ? 'Vimeo (Vimeo Inc., USA)' : 'YouTube (Google Ireland Ltd. / USA)';
    return (
      <div className="w-full h-full bg-[#0F0F12] text-white flex flex-col items-center justify-center p-6 sm:p-10 text-center space-y-5">
        <div className="w-12 h-12 border border-[#00B5DA]/60 bg-[#00B5DA]/10 text-[#00B5DA] flex items-center justify-center rounded-none">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <div className="space-y-2 max-w-md">
          <h4 className="text-lg sm:text-xl font-bold font-outfit">
            {isDe ? 'Externes Video durch Datenschutz blockiert' : 'External Video Blocked by Privacy Settings'}
          </h4>
          <p className="text-xs font-sans text-gray-300 leading-relaxed">
            {isDe
              ? `Zum Schutz Ihrer Daten (DSG / DSGVO) wird dieses Video von ${provider} erst geladen, wenn Sie der Übertragung Ihrer IP-Adresse und technischer Daten zustimmen.`
              : `To protect your privacy (FADP / GDPR), this video from ${provider} only loads once you consent to transmitting your IP address and technical data to the provider.`}
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => savePreferences(true)}
            className="px-6 py-3 bg-[#00B5DA] hover:bg-[#0099B8] text-white font-outfit font-bold text-xs uppercase tracking-widest transition-colors cursor-pointer rounded-none inline-flex items-center space-x-2"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>{isDe ? 'Video laden & Medien akzeptieren' : 'Load Video & Accept Media'}</span>
          </button>
          <button
            type="button"
            onClick={openPreferences}
            className="px-5 py-3 border border-white/30 hover:border-white text-white font-sans font-semibold text-xs uppercase tracking-wider transition-colors cursor-pointer rounded-none"
          >
            {isDe ? 'Cookie-Einstellungen' : 'Cookie Settings'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <iframe
      src={buildPrivacyEmbedUrl(url)}
      title={title}
      className="w-full h-full border-0 outline-none"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
    ></iframe>
  );
};
