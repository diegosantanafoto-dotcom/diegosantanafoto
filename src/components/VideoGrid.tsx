import { useState } from 'react';
import { VIDEO_SECTIONS } from '../data/videoData';
import type { VideoItem } from '../data/videoData';
import { Play, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface VideoGridProps {
  onOpenBooking: (type?: string) => void;
}

export const VideoGrid: React.FC<VideoGridProps> = () => {
  const { lang, t } = useLanguage();
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);

  const isDe = lang === 'DE';

  // HELPER TO CONVERT YOUTUBE URL TO AUTOPLAY WITH FULLSCREEN & SHARE CONTROLS
  const getCleanAutoplayEmbedUrl = (url: string) => {
    const separator = url.includes('?') ? '&' : '?';
    return `${url}${separator}autoplay=1&controls=1&rel=0&playsinline=1`;
  };

  const getCategoryBadge = (cat: string) => {
    const c = cat.toUpperCase();
    if (c === 'MODA') return isDe ? 'MODE' : 'FASHION';
    if (c === 'BODA') return isDe ? 'HOCHZEIT' : 'WEDDING';
    if (c === 'MUSICAL') return isDe ? 'MUSIK' : 'MUSIC';
    if (c === 'MARCA') return isDe ? 'MARKE' : 'BRAND';
    if (c === 'PUBLICIDAD') return isDe ? 'WERBUNG' : 'COMMERCIAL';
    if (c === 'EVENTO') return 'EVENT';
    return c;
  };

  const getVideoDescription = (video: VideoItem) => {
    const descriptions: Record<string, { DE: string; EN: string }> = {
      'v1-1': {
        DE: 'Offizieller Werbespot und filmische Berichterstattung über Hochzeitsmode.',
        EN: 'Official commercial and cinematic editorial bridal fashion coverage.'
      },
      'v1-2': {
        DE: 'Exklusives Studio-Interview und filmische Podcast-Produktion.',
        EN: 'Exclusive studio interview and cinematic podcast production.'
      },
      'v1-3': {
        DE: 'Offizielles Musikvideo mit filmischer 4K-Ästhetik und Color Grading.',
        EN: 'Official music video with 4K cinematic visual direction and color grading.'
      },
      'v2-1': {
        DE: 'Markenfilm und visuelle Erzählung für Luxusmarken.',
        EN: 'Brand film and visual narrative for luxury brands.'
      },
      'v2-2': {
        DE: 'High-End-Werbespot für Mode- und Lifestyle-Kampagnen.',
        EN: 'High-end commercial spot for fashion and lifestyle campaigns.'
      },
      'v2-3': {
        DE: 'Filmische Dokumentation und unvergessliche Momente.',
        EN: 'Cinematic event documentary and memorable highlights.'
      },
      'v3-1': {
        DE: 'Hochzeitsteaser und filmische Begleitung von Iris & Dario in Málaga.',
        EN: 'Wedding teaser and cinematic coverage for Iris & Dario in Málaga.'
      },
      'v3-2': {
        DE: 'Werbespot für das Einkaufszentrum Único Outlet mit Carolina Cruz — Kamera, Licht und Bildregie.',
        EN: 'Commercial spot for Único Outlet Shopping Center with Carolina Cruz — cinematography, lighting, and camera direction.'
      },
      'v3-3': {
        DE: 'Offizielles Musikvideo für Elite Music — filmische Regie, Lichtsetzung und Color Grading.',
        EN: 'Official music video for Elite Music — cinematic direction, lighting design, and color grading.'
      },
      'v4-1': {
        DE: 'Musikvideo und Akustik-Session für Lucas Briglia — Kamera, Licht und Postproduktion.',
        EN: 'Music video and acoustic session for Lucas Briglia — cinematography, lighting, and editing.'
      },
      'v4-2': {
        DE: 'Offizielles Musikvideo für Lucas Briglia — filmische Bildgestaltung und Color Grading.',
        EN: 'Official music video for Lucas Briglia — cinematic visual direction and color grading.'
      },
      'v4-3': {
        DE: 'Weihnachtswerbespot für das Einkaufszentrum Único Outlet — Bildregie, Lichtgestaltung und Kamera.',
        EN: 'Holiday commercial spot for Único Outlet Shopping Center — cinematography, lighting, and camera operation.'
      }
    };

    return descriptions[video.id]?.[lang] || video.description;
  };

  return (
    <section id="videos" className="pt-56 pb-20 bg-white w-full border-0 cursor-default">
      
      {/* BACKGROUND LENS FLARE */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-[radial-gradient(ellipse_at_center,rgba(0,181,218,0.12),transparent_70%)] pointer-events-none"></div>

      <div className="w-full max-w-[100vw] px-4 sm:px-8 md:px-12 lg:px-16 space-y-16 relative z-10">
        
        {/* 2 ROWS OF 3 VIDEOS WITH EXTRA SPACING */}
        <div className="space-y-24">
          {VIDEO_SECTIONS.map((section) => (
            <div key={section.id} className="space-y-10">
              
              {/* 3 CINEMATIC VIDEOS GRID IN THIS ROW */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-16">
                {section.videos.map((video) => (
                  <div
                    key={video.id}
                    onClick={() => setSelectedVideo(video)}
                    className="group cursor-default space-y-3 border-0"
                  >
                    
                    {/* MODERN APPLE LIQUID GLASS VIDEO CARD WITH ROUNDED GLASS PLAY ICON */}
                    <div className="aspect-[16/9] w-full relative overflow-hidden bg-[#090D16] rounded-2xl shadow-sm group-hover:shadow-[0_20px_50px_rgba(0,181,218,0.22)] group-hover:-translate-y-1 transition-all duration-500 border border-gray-100 cursor-pointer">
                      <img
                        src={video.thumbnailUrl}
                        alt={video.title}
                        className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                      />
                      
                      {/* SPECULAR RIM & SUBTLE VIGNETTE */}
                      <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/20 bg-gradient-to-t from-black/35 via-transparent to-black/10"></div>

                      {/* MODERN FLOATING APPLE LIQUID GLASS PLAY BUTTON */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="relative w-16 h-16 rounded-full apple-glass-hud bg-white/20 border border-white/50 text-white flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-[#00B5DA]/90 group-hover:border-white/80 group-hover:shadow-[0_0_32px_rgba(0,181,218,0.65)]">
                          <span className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/40"></span>
                          <Play className="w-6 h-6 fill-current ml-0.5 drop-shadow" strokeWidth={1.75} />
                        </div>
                      </div>

                      {/* CATEGORY GLASS PILL IN TOP RIGHT CORNER */}
                      <div className="absolute top-3.5 right-3.5 z-10 apple-glass-hud px-3.5 py-1 rounded-full text-[10px] font-sans text-white uppercase tracking-widest font-extrabold select-none">
                        <span>{getCategoryBadge(video.category)}</span>
                      </div>
                    </div>

                    {/* CLEAN MINIMAL DESCRIPTION TEXT BELOW */}
                    <div className="space-y-1.5 pt-1 border-0">
                      <h3 className="text-xl font-bold text-[#0F0F12] group-hover:text-[#00B5DA] transition-colors font-outfit leading-snug cursor-pointer">
                        {video.title}
                      </h3>

                      <p className="text-xs text-[#666670] font-light leading-relaxed">
                        {getVideoDescription(video)}
                      </p>
                    </div>

                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* PURE VIDEO MODAL (NO TEXT/INFO BARS, PURE VIDEO CENTERED, AUTOPLAY, CLICK OUTSIDE CLOSES) */}
      {selectedVideo && (
        <div
          onClick={() => setSelectedVideo(null)}
          className="fixed inset-0 z-50 bg-white/86 flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-300 cursor-default"
        >
          {/* TOP RIGHT CLOSE BUTTON */}
          <button
            onClick={() => setSelectedVideo(null)}
            className="absolute top-6 right-6 z-50 p-2 text-[#111111] hover:text-[#00B5DA] transition-colors cursor-pointer focus:outline-none"
            aria-label={t('video.close')}
          >
            <X className="w-7 h-7 stroke-[1.5]" />
          </button>

          {/* PURE 16:9 VIDEO CONTAINER WITHOUT TEXT BARS */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl aspect-[16/9] bg-black rounded-none shadow-2xl overflow-hidden border-0 cursor-default"
          >
            <iframe
              src={getCleanAutoplayEmbedUrl(selectedVideo.videoUrl)}
              title={selectedVideo.title}
              className="w-full h-full border-0 outline-none"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>

        </div>
      )}

    </section>
  );
};
