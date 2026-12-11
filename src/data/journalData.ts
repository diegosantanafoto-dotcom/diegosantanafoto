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

const ALL_BOLSOS_IMAGES: JournalGalleryImage[] = Array.from(
  { length: 129 },
  (_, index) => {
    const num = index + 1;
    return {
      imageUrl: `/images/journal/bolsos/bolsos-${String(num).padStart(3, '0')}.jpg?v=2`,
      isHorizontal: HORIZONTAL_INDICES.has(num),
    };
  }
);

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
    'Für diese Kampagne entstand eine vollständige Editorial-Serie rund um handgefertigte, geflochtene Taschen mit Holzgriffen. Die Idee war klar: Jedes Model und jede Taschenfarbe traf auf ein eigenes klassisches Fahrzeug — vom offenen Vintage-Roadster über die gelbe Corvette bis zum verchromten Cruiser.',
    'Zwischen tiefem Garagenlicht und voller Nachmittagssonne lag der Fokus auf dem Kontrast aus geflochtenen Fasern, warmen Holzgriffen und glänzendem Chrom. Oben im Widescreen-Slider siehst du die sieben ausgewählten Querformat-Highlights mit unterschiedlichen Models und Fahrzeugen — darunter folgt die komplette optimierte Galerie in höchster Schärfe.'
  ],
  storyEn: [
    'This editorial campaign celebrated an artisanal collection of hand-woven bags finished with sculpted wood handles. Each model and colorway was intentionally paired with an iconic vehicle—from open-top vintage roadsters and a yellow Corvette to an orange SS muscle pickup and a chrome cruiser motorcycle.',
    'Shifting between moody garage shadows and crisp sunlit reflections, every frame highlights the interplay between woven textures, timber craft, and automotive lines. Browse the widescreen horizontal showcase featuring distinct models and vehicles above, followed by all 129 high-resolution frames below.'
  ],
  slides: [
    {
      imageUrl: '/images/journal/bolsos/bolsos-002.jpg?v=2',
      vehicleLabelDe: '01 · Vintage Roadster Bordeaux',
      vehicleLabelEn: '01 · Two-Tone Vintage Roadster',
      captionDe: 'Schwarze Tasche & zweifarbiger Vintage-Roadster im Garagenlicht',
      captionEn: 'Black woven handbag paired with a two-tone vintage roadster'
    },
    {
      imageUrl: '/images/journal/bolsos/bolsos-028.jpg?v=2',
      vehicleLabelDe: '02 · Klassiker Weiss',
      vehicleLabelEn: '02 · White Open-Top Classic',
      captionDe: 'Weisser Klassiker mit rotem Leder & zartes Rosé-Styling',
      captionEn: 'Classic white open-top roadster & pastel editorial styling'
    },
    {
      imageUrl: '/images/journal/bolsos/bolsos-047.jpg?v=2',
      vehicleLabelDe: '03 · Gelbe Corvette',
      vehicleLabelEn: '03 · Yellow Corvette',
      captionDe: 'Himmelblaue Tasche & königsblaues Kleid vor gelber Corvette',
      captionEn: 'Sky-blue woven bag & royal blue gown beside a yellow Corvette'
    },
    {
      imageUrl: '/images/journal/bolsos/bolsos-072.jpg?v=2',
      vehicleLabelDe: '04 · SS Klassiker Orange',
      vehicleLabelEn: '04 · Orange SS Classic',
      captionDe: 'Limetten-Akzente vor orangefarbenem SS-Klassiker',
      captionEn: 'Lime-yellow collection paired with a vintage orange SS'
    },
    {
      imageUrl: '/images/journal/bolsos/bolsos-098.jpg?v=2',
      vehicleLabelDe: '05 · Vorkriegs-Cabriolet',
      vehicleLabelEn: '05 · Burgundy Vintage Cabriolet',
      captionDe: 'Silbergraue Tasche & bordeauxrotes Vorkriegs-Cabriolet',
      captionEn: 'Pearl-grey woven bag beside a burgundy classic cabriolet'
    },
    {
      imageUrl: '/images/journal/bolsos/bolsos-112.jpg?v=2',
      vehicleLabelDe: '06 · Cruiser Chrom-Bike',
      vehicleLabelEn: '06 · Chrome Cruiser Motorcycle',
      captionDe: 'Naturbraun & Chrom: Styling auf dem Cruiser-Motorrad',
      captionEn: 'Warm chestnut leather detail & chrome cruiser motorcycle'
    },
    {
      imageUrl: '/images/journal/bolsos/bolsos-126.jpg?v=2',
      vehicleLabelDe: '07 · Finale Alle Models',
      vehicleLabelEn: '07 · Full Collection Ensemble',
      captionDe: 'Gesamte Kollektion & Team beim Finale im Sonnenlicht',
      captionEn: 'Full ensemble finale around the classic two-tone convertible'
    }
  ],
  galleryImages: ALL_BOLSOS_IMAGES
};
