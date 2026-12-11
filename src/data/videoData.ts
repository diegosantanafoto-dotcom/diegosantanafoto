export interface VideoItem {
  id: string;
  title: string;
  category: string;
  client: string;
  duration: string;
  videoUrl: string;
  thumbnailUrl: string;
  description: string;
  specs: {
    camera: string;
    resolution: string;
    fps: string;
    colorGrade: string;
  };
}

export interface VideoSection {
  id: string;
  sectionTitle: string;
  sectionSubtitle: string;
  categoryTag: string;
  description: string;
  videos: VideoItem[];
}

export const VIDEO_SECTIONS: VideoSection[] = [
  {
    id: 'sec-1',
    sectionTitle: 'Producciones Principales',
    sectionSubtitle: 'Marca, Podcast & Wedding Cinema',
    categoryTag: 'Featured Brand, Podcast & Wedding Films',
    description: 'Selección principal de lanzamientos de marca, videopódcasts corporativos y cine de autor.',
    videos: [
      {
        id: 'v2-1',
        title: "VIDEO PRESENTACIÓN UEGO'S 2025 BY STADLER",
        category: 'MARCA',
        client: 'Stadler IT AG • Moving Films',
        duration: '01:50 min',
        videoUrl: 'https://player.vimeo.com/video/1126177678',
        thumbnailUrl: 'https://i.vimeocdn.com/video/2068537239-f636742352e41d8283a5c781eae2b285562cec1b469c49ac9155f8e6c4f828b6-d_640x360',
        description: "Vídeo de presentación corporativa y lanzamiento oficial UEGO'S 2025.",
        specs: {
          camera: 'RED V-Raptor 8K',
          resolution: '8K High Frame Rate',
          fps: '240 fps Super Slow Motion',
          colorGrade: 'Vibrant Corporate Grade'
        }
      },
      {
        id: 'v1-2',
        title: 'PODCAST: Real Talk IT mit Wortmann AG',
        category: 'PODCAST',
        client: 'Stadler IT AG',
        duration: '04:30 min',
        videoUrl: 'https://www.youtube.com/embed/HRl13VpE1tM',
        thumbnailUrl: 'https://img.youtube.com/vi/HRl13VpE1tM/hqdefault.jpg',
        description: 'Entrevista y producción audiovisual sobre seguridad, servidores y colaboración IT.',
        specs: {
          camera: 'Sony FX3 Cinema Line',
          resolution: '4K DCI Uncompressed',
          fps: '24 fps Cinema',
          colorGrade: 'Clean Broadcast Grade'
        }
      },
      {
        id: 'v3-1',
        title: 'Teaser - Iris & Dario - Malaga 2026',
        category: 'BODA',
        client: 'Diego Santana Foto',
        duration: '01:30 min',
        videoUrl: 'https://www.youtube.com/embed/YR17Vmzz2Rc',
        thumbnailUrl: 'https://img.youtube.com/vi/YR17Vmzz2Rc/maxresdefault.jpg',
        description: 'Teaser cinematográfico de boda para Iris & Dario en Málaga.',
        specs: {
          camera: 'Sony FX Cinema Line',
          resolution: '4K DCI',
          fps: '50 fps Cinema',
          colorGrade: 'Film Emulation Grade'
        }
      }
    ]
  },
  {
    id: 'sec-2',
    sectionTitle: 'Eventos, Publicidad & Videoclips',
    sectionSubtitle: 'Grandes Coberturas, Campañas & Música',
    categoryTag: 'Events, Commercial & Music Videos',
    description: 'Coberturas de eventos, spots de campaña y videoclips musicales en formato cinematográfico.',
    videos: [
      {
        id: 'v2-3',
        title: 'NEW OPENING MADRID',
        category: 'EVENTO',
        client: 'Moving Films',
        duration: '02:10 min',
        videoUrl: 'https://player.vimeo.com/video/478007185',
        thumbnailUrl: 'https://i.vimeocdn.com/video/992703208-271da54e1a24dba5a9666be3c3607dc2c232e4af14bae18d87cc84cb2e3c58d7-d_640x360',
        description: 'Cobertura cinemática de gran apertura comercial y gala en Madrid.',
        specs: {
          camera: 'Sony FX6 Cinema Line',
          resolution: '4K DCI (4096 x 2160)',
          fps: '60 fps',
          colorGrade: 'S-Cinetone / Custom Log'
        }
      },
      {
        id: 'v2-2',
        title: 'PSOE Alcázar de San Juan 2023',
        category: 'PUBLICIDAD',
        client: 'Moving Films',
        duration: '01:45 min',
        videoUrl: 'https://player.vimeo.com/video/823539920',
        thumbnailUrl: 'https://i.vimeocdn.com/video/1802057483-249cdef60f4288fca017e446de7e897c949099a5e86f6e5876557480a9b3a65d-d_640x360',
        description: 'Producción audiovisual y spot documental publicitario para campaña.',
        specs: {
          camera: 'RED V-Raptor 8K VV',
          resolution: '8K DCI (8192 x 4320)',
          fps: '50 fps High Speed',
          colorGrade: 'ACEScc / DaVinci Kodak 2383 LUT'
        }
      },
      {
        id: 'v1-3',
        title: 'Mi Meta Es El Cielo — Elite Music',
        category: 'MUSICAL',
        client: 'Elite Music',
        duration: '03:20 min',
        videoUrl: 'https://www.youtube.com/embed/if4Tt5wGylQ',
        thumbnailUrl: 'https://img.youtube.com/vi/if4Tt5wGylQ/hqdefault.jpg',
        description: 'Videoclip oficial con iluminación de estudio y estética cinemática urbana.',
        specs: {
          camera: 'Sony FX6 Cinema Line',
          resolution: '4K DCI',
          fps: '120 fps Macro',
          colorGrade: 'High Contrast Urban'
        }
      }
    ]
  },
  {
    id: 'sec-3',
    sectionTitle: 'Archivo Comercial, Música & Moda',
    sectionSubtitle: 'Spots, Videoclips & Moda Nupcial',
    categoryTag: 'Commercial, Music & Bridal Fashion',
    description: 'Spots publicitarios, videoclips musicales y editoriales cinematográficos.',
    videos: [
      {
        id: 'v3-2',
        title: 'SPOT PUBLICITARIO PARA EL CC UNICO OUTLET',
        category: 'PUBLICIDAD',
        client: 'CC Único Outlet • Moving Films',
        duration: '00:15 min',
        videoUrl: 'https://player.vimeo.com/video/269572343',
        thumbnailUrl: 'https://i.vimeocdn.com/video/700517816-ed692b62bea77a499a29ba7795164dbecda63cb68ce20ce57b607dda57984532-d_640',
        description: 'Spot publicitario con Carolina Cruz para el Centro Comercial Único Outlet.',
        specs: {
          camera: 'Cinema Camera',
          resolution: 'Full HD / Cinema',
          fps: '24 fps',
          colorGrade: 'Commercial Master'
        }
      },
      {
        id: 'v3-3',
        title: 'Elite Music - Inefable',
        category: 'MUSICAL',
        client: 'Elite Music',
        duration: '03:30 min',
        videoUrl: 'https://www.youtube.com/embed/zC9tjolYhYw',
        thumbnailUrl: 'https://img.youtube.com/vi/zC9tjolYhYw/maxresdefault.jpg',
        description: 'Videoclip oficial producido para Elite Music — dirección, iluminación y color.',
        specs: {
          camera: 'Sony FX Cinema Line',
          resolution: '4K DCI',
          fps: '50 fps',
          colorGrade: 'Cinematic Grade'
        }
      },
      {
        id: 'v1-1',
        title: 'Feria del ¡sí quiero!',
        category: 'MODA',
        client: 'Moving Films',
        duration: '01:30 min',
        videoUrl: 'https://player.vimeo.com/video/647066144',
        thumbnailUrl: 'https://i.vimeocdn.com/video/1342591596-252e61e071e4745ab0d98f7e2224e0827da35190d8fcb75017a4f5c892a70772-d_640x360',
        description: 'Spot oficial y cobertura cinematográfica editorial de moda nupcial.',
        specs: {
          camera: 'RED Komodo 6K',
          resolution: '6K REDCODE RAW',
          fps: '48 fps Cinematic',
          colorGrade: 'Rec.709 Gold Master'
        }
      }
    ]
  },
  {
    id: 'sec-4',
    sectionTitle: 'Videoclips & Campañas Comerciales',
    sectionSubtitle: 'Música de Autor & Spots de Temporada',
    categoryTag: 'Music Sessions & Commercial Spots',
    description: 'Producción audiovisual para artistas musicales y campañas comerciales de marca.',
    videos: [
      {
        id: 'v4-1',
        title: 'LUCAS BRIGLIA (Manual de Supervivencia - Cover)',
        category: 'MUSICAL',
        client: 'Lucas Briglia',
        duration: '03:45 min',
        videoUrl: 'https://www.youtube.com/embed/vnQojyOSlzM',
        thumbnailUrl: 'https://img.youtube.com/vi/vnQojyOSlzM/maxresdefault.jpg',
        description: 'Videoclip y sesión acústica producida para Lucas Briglia.',
        specs: {
          camera: 'Cinema Camera',
          resolution: 'Full HD / Cinema',
          fps: '24 fps',
          colorGrade: 'Cinematic Grade'
        }
      },
      {
        id: 'v4-2',
        title: 'Vanidad de Vanidades — Lucas Briglia',
        category: 'MUSICAL',
        client: 'Lucas Briglia',
        duration: '04:00 min',
        videoUrl: 'https://www.youtube.com/embed/N7DpxIDCXCM',
        thumbnailUrl: 'https://i.ytimg.com/vi/N7DpxIDCXCM/hqdefault.jpg',
        description: 'Video oficial para Lucas Briglia — dirección audiovisual, iluminación y edición.',
        specs: {
          camera: 'Cinema Camera',
          resolution: 'Full HD / Cinema',
          fps: '24 fps',
          colorGrade: 'Cinematic Grade'
        }
      },
      {
        id: 'v4-3',
        title: 'SPOT PUBLICITARIO PARA EL CC UNICO OUTLET (NAVIDAD)',
        category: 'PUBLICIDAD',
        client: 'CC Único Outlet • Moving Films',
        duration: '00:17 min',
        videoUrl: 'https://player.vimeo.com/video/269570714',
        thumbnailUrl: 'https://i.vimeocdn.com/video/700516277-699cced9c1a2ad251c946e4d8fc0a971eb5520c93e7bd3a96527fdf6cd85b35a-d_640',
        description: 'Spot publicitario de Navidad para el Centro Comercial Único Outlet.',
        specs: {
          camera: 'Cinema Camera',
          resolution: 'Full HD / Cinema',
          fps: '24 fps',
          colorGrade: 'Commercial Master'
        }
      }
    ]
  }
];

// BACKWARD COMPATIBILITY FLAT ARRAY
export const VIDEO_ITEMS: VideoItem[] = VIDEO_SECTIONS.flatMap(sec => sec.videos);
