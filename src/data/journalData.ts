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

export interface JournalImageGroup {
  id: string;
  images: JournalGalleryImage[];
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
  imageGroups: JournalImageGroup[];
  galleryImages: JournalGalleryImage[];
}

const HORIZONTAL_INDICES = new Set<number>([
  2, 6, 22, 25, 26, 28, 29, 33, 35, 36, 37, 39, 42, 46, 47, 52, 57,
  71, 72, 75, 77, 80, 82, 85, 86, 92, 98, 102, 103, 104, 106, 109,
  110, 112, 115, 118, 120, 122, 123, 125, 126
]);

function rangeList(start: number, end: number): number[] {
  return Array.from({ length: end - start + 1 }, (_, idx) => start + idx);
}

// Grouped strictly by Model + Outfit/Bag Color + Vehicle, starting with Pink Satin Dress & White Classic Car
const MODEL_COLOR_GROUPS: { id: string; indices: number[] }[] = [
  {
    // 1. Model in pink satin dress + black woven bag + white open-top classic
    id: 'pink-white-classic',
    indices: [28, 25, 24, 26, 27, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43],
  },
  {
    // 2. Model in royal blue lace gown + sky-blue woven bag + yellow Corvette
    id: 'blue-yellow-corvette',
    indices: [47, 44, 45, 46, ...rangeList(48, 66)],
  },
  {
    // 3. Model in lime-yellow dress + lime bag + orange SS classic
    id: 'lime-orange-ss',
    indices: [72, ...rangeList(67, 71), ...rangeList(73, 94)],
  },
  {
    // 4. Model in lilac lace gown + pearl-grey bag + burgundy cabriolet
    id: 'lilac-burgundy-cabriolet',
    indices: [98, 95, 96, 97, ...rangeList(99, 106)],
  },
  {
    // 5. Model in yellow satin blouse + chestnut leather/woven bag + chrome cruiser motorcycle
    id: 'yellow-chrome-cruiser',
    indices: [112, 107, 108, 109, 110, 111, 113, 114, 116, 117, 118, 119],
  },
  {
    // 6. Model in silver dress + coral-red woven bag + blue classic in garage
    id: 'red-silver-garage',
    indices: [...rangeList(12, 23), 129],
  },
  {
    // 7. Model in leopard dress & fuchsia silk scarf + black woven bag + burgundy roadster in garage
    id: 'fuchsia-black-garage',
    indices: [2, 1, ...rangeList(3, 11)],
  },
  {
    // 8. Multi-color bag showcase & full ensemble finale around the classic two-tone convertible
    id: 'ensemble-finale',
    indices: [126, 115, ...rangeList(120, 125), 127, 128],
  },
];

function toGalleryImage(num: number): JournalGalleryImage {
  return {
    imageUrl: `/images/journal/bolsos/bolsos-${String(num).padStart(3, '0')}.jpg?v=3`,
    isHorizontal: HORIZONTAL_INDICES.has(num),
  };
}

const IMAGE_GROUPS: JournalImageGroup[] = MODEL_COLOR_GROUPS.map((group) => ({
  id: group.id,
  images: group.indices.map(toGalleryImage),
}));

const ALL_ORDERED_IMAGES: JournalGalleryImage[] = IMAGE_GROUPS.flatMap((g) => g.images);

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
    'Jedes Model und jede Taschenfarbe wurde mit einem eigenen klassischen Fahrzeug kombiniert — vom offenen weissen Klassiker und dem bordeauxroten Vorkriegs-Cabriolet über die gelbe Corvette und den orangefarbenen SS-Klassiker bis zum verchromten Cruiser.'
  ],
  storyEn: [
    'For this editorial campaign dedicated to handcrafted woven bags finished with sculpted wood handles, we produced a cohesive visual series shifting between moody garage light and crisp afternoon sun.',
    'Each model and bag colorway was thoughtfully paired with an iconic classic vehicle—from an open-top white vintage roadster and a burgundy pre-war cabriolet to a yellow Corvette, an orange SS pickup, and a chrome cruiser motorcycle.'
  ],
  slides: [],
  imageGroups: IMAGE_GROUPS,
  galleryImages: ALL_ORDERED_IMAGES,
};
