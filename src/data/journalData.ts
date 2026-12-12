export interface JournalSlide {
  imageUrl: string;
  vehicleLabelDe: string;
  vehicleLabelEn: string;
  captionDe: string;
  captionEn: string;
}

export interface JournalGalleryImage {
  imageUrl: string;
  isHorizontal: boolean;
  captionDe?: string;
  captionEn?: string;
}

export interface JournalSession {
  id: string;
  dateDe: string;
  dateEn: string;
  locationDe: string;
  locationEn: string;
  titleDe: string;
  titleEn: string;
  subtitleDe: string;
  subtitleEn: string;
  storyDe: string[];
  storyEn: string[];
  slides: JournalSlide[];
  galleryImages: JournalGalleryImage[];
}

const HORIZONTAL_INDICES = new Set<number>([
  2, 6, 22, 25, 26, 28, 29, 33, 35, 36, 37, 39, 42, 46, 47, 52, 57,
  71, 72, 75, 77, 80, 82, 85, 86, 92, 98, 102, 103, 104, 106, 109,
  110, 112, 115, 118, 120, 122, 123, 125, 126
]);

// Curated best 2800px flagship hero shots ordered first, followed by remaining horizontal frames, then vertical editorial portraits
const HERO_PRIORITY_INDICES = [72, 98, 2, 112, 47, 28, 126];
const HERO_PRIORITY_SET = new Set<number>(HERO_PRIORITY_INDICES);

const REMAINING_HORIZONTAL = Array.from(HORIZONTAL_INDICES).filter(
  (num) => !HERO_PRIORITY_SET.has(num)
);

const VERTICAL_INDICES = Array.from({ length: 129 }, (_, idx) => idx + 1).filter(
  (num) => !HORIZONTAL_INDICES.has(num)
);

const ORDERED_INDICES = [
  ...HERO_PRIORITY_INDICES,
  ...REMAINING_HORIZONTAL,
  ...VERTICAL_INDICES,
];

const SLIDE_METADATA: Record<
  number,
  { vehicleLabelDe: string; vehicleLabelEn: string; captionDe: string; captionEn: string }
> = {
  72: {
    vehicleLabelDe: 'SS Klassiker Orange',
    vehicleLabelEn: 'Orange SS Classic',
    captionDe: 'Limetten-Akzente vor orangefarbenem SS-Klassiker im Sonnenlicht',
    captionEn: 'Lime-yellow collection paired with a vintage orange SS in crisp daylight',
  },
  98: {
    vehicleLabelDe: 'Vorkriegs-Cabriolet Bordeaux',
    vehicleLabelEn: 'Burgundy Classic Cabriolet',
    captionDe: 'Silbergraue Tasche & bordeauxrotes Vorkriegs-Cabriolet',
    captionEn: 'Pearl-grey woven bag beside a burgundy classic cabriolet',
  },
  2: {
    vehicleLabelDe: 'Vintage Roadster Garagenlicht',
    vehicleLabelEn: 'Vintage Roadster Studio Garage',
    captionDe: 'Schwarze Tasche & zweifarbiger Vintage-Roadster im dramatischen Garagenlicht',
    captionEn: 'Black woven handbag paired with a two-tone vintage roadster in garage lighting',
  },
  112: {
    vehicleLabelDe: 'Cruiser Chrom-Bike',
    vehicleLabelEn: 'Chrome Cruiser Motorcycle',
    captionDe: 'Naturbraune Tasche & verchromter Cruiser im Editorial-Styling',
    captionEn: 'Warm chestnut woven detail & chrome cruiser motorcycle styling',
  },
  47: {
    vehicleLabelDe: 'Gelbe Corvette',
    vehicleLabelEn: 'Yellow Corvette',
    captionDe: 'Himmelblaue Tasche & königsblaues Spitzenkleid vor gelber Corvette',
    captionEn: 'Sky-blue woven bag & royal blue lace gown beside a yellow Corvette',
  },
  28: {
    vehicleLabelDe: 'Klassiker Weiss',
    vehicleLabelEn: 'White Open-Top Classic',
    captionDe: 'Weisser Roadster mit rotem Leder & zartes Rosé-Styling',
    captionEn: 'Classic white open-top roadster & pastel editorial styling',
  },
  126: {
    vehicleLabelDe: 'Finale Alle Models',
    vehicleLabelEn: 'Full Collection Ensemble',
    captionDe: 'Gesamte Kollektion & alle Models beim Finale rund um den Oldtimer',
    captionEn: 'Full ensemble finale around the classic two-tone convertible',
  },
};

const ALL_ORDERED_IMAGES: JournalGalleryImage[] = ORDERED_INDICES.map((num) => {
  const meta = SLIDE_METADATA[num];
  return {
    imageUrl: `/images/journal/bolsos/bolsos-${String(num).padStart(3, '0')}.jpg?v=3`,
    isHorizontal: HORIZONTAL_INDICES.has(num),
    captionDe: meta?.captionDe,
    captionEn: meta?.captionEn,
  };
});

export const LATEST_JOURNAL_SESSION: JournalSession = {
  id: 'handmade-bags-classic-motors',
  dateDe: 'NEW · Kollektion 2026',
  dateEn: 'NEW · 2026 Campaign',
  locationDe: 'Outdoor & Garage Editorial · Schweiz',
  locationEn: 'Outdoor & Garage Editorial · Switzerland',
  titleDe: 'Handgefertigte Taschen & Klassische Automobile',
  titleEn: 'Handcrafted Bags & Classic Motors',
  subtitleDe: 'Textur, Farbe & Bewegung',
  subtitleEn: 'Craftsmanship, Texture & Motion',
  storyDe: [
    'Für diese Editorial-Kampagne rund um handgefertigte, geflochtene Taschen mit Holzgriffen entstand eine umfangreiche Bildserie zwischen tiefem Garagenlicht und voller Nachmittagssonne.',
    'Jedes Model und jede Taschenfarbe wurde mit einem eigenen klassischen Fahrzeug kombiniert — vom offenen Vintage-Roadster und dem bordeauxroten Vorkriegs-Cabriolet über die gelbe Corvette und den orangefarbenen SS-Klassiker bis zum verchromten Cruiser.'
  ],
  storyEn: [
    'For this editorial campaign dedicated to handcrafted woven bags finished with sculpted wood handles, we produced a cohesive visual series shifting between moody garage light and crisp afternoon sun.',
    'Each model and bag colorway was thoughtfully paired with an iconic classic vehicle—from open-top vintage roadsters and a burgundy pre-war cabriolet to a yellow Corvette, an orange SS pickup, and a chrome cruiser motorcycle.'
  ],
  slides: HERO_PRIORITY_INDICES.map((num) => ({
    imageUrl: `/images/journal/bolsos/bolsos-${String(num).padStart(3, '0')}.jpg?v=3`,
    ...SLIDE_METADATA[num],
  })),
  galleryImages: ALL_ORDERED_IMAGES,
};
