export interface JournalSlide {
  imageUrl: string;
  captionDe: string;
  captionEn: string;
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
  galleryImages: string[];
}

const ALL_BOLSOS_IMAGES: string[] = Array.from(
  { length: 129 },
  (_, index) => `/images/journal/bolsos/bolsos-${String(index + 1).padStart(3, '0')}.jpg`
);

export const LATEST_JOURNAL_SESSION: JournalSession = {
  id: 'handmade-bags-classic-motors',
  dateDe: 'Aktuelle Produktion · Kollektion 2026',
  dateEn: 'Latest Production · 2026 Lookbook',
  locationDe: 'Outdoor & Garage Editorial · Schweiz',
  locationEn: 'Outdoor & Garage Editorial · Switzerland',
  titleDe: 'Handgefertigte Taschen & Klassische Automobile',
  titleEn: 'Handcrafted Bags & Classic Motors',
  subtitleDe: 'Farbe, Struktur und Bewegung unter freiem Himmel',
  subtitleEn: 'Craftsmanship, Leather & Classic Iron in Motion',
  storyDe: [
    'Für diese Kampagne entstand eine vollständige Editorial-Serie rund um handgefertigte, geflochtene Taschen mit Holzgriffen. Die Idee war klar: Jedes Modell und jede Taschenfarbe sollte auf ein eigenes klassisches Fahrzeug treffen — von offenen Vintage-Roadstern über Muscle-Cars bis hin zum verchromten Cruiser.',
    'Zwischen tiefem Garagenlicht und voller Nachmittagssonne lag der Fokus auf den feinen Materialkontrasten: geflochtene Strukturen, warmes Holz, Lackreflexe und authentische Posen in Bewegung. Unten findest du zuerst ausgewählte Querformat-Highlights mit verschiedenen Models und Fahrzeugen und direkt darunter die komplette optimierte Galerie mit allen 129 Aufnahmen.'
  ],
  storyEn: [
    'This editorial production centered on a handcrafted collection of woven bags finished with natural wood handles. The creative concept paired each model and colorway with a distinct classic vehicle—from vintage open-top roadsters to a classic American SS muscle pickup and a chrome cruiser.',
    'Moving between moody studio garage lighting and bright afternoon sun, we focused on crisp texture contrast: woven fibers, warm timber handles, metallic reflections, and effortless fashion movement. Explore the wide horizontal highlights across different models and vehicles below, followed by the full 129-photo optimized gallery.'
  ],
  slides: [
    {
      imageUrl: '/images/journal/bolsos/bolsos-002.jpg',
      captionDe: 'Schwarze Tasche & zweifarbiger Vintage-Roadster im Garagenlicht',
      captionEn: 'Black woven handbag paired with a two-tone vintage roadster'
    },
    {
      imageUrl: '/images/journal/bolsos/bolsos-028.jpg',
      captionDe: 'Weisser Klassiker mit rotem Leder & zartes Rosé-Styling',
      captionEn: 'Classic white open-top roadster & pastel editorial styling'
    },
    {
      imageUrl: '/images/journal/bolsos/bolsos-047.jpg',
      captionDe: 'Himmelblaue Tasche & königsblaues Kleid vor gelber Corvette',
      captionEn: 'Sky-blue woven bag & royal blue gown beside a yellow Corvette'
    },
    {
      imageUrl: '/images/journal/bolsos/bolsos-072.jpg',
      captionDe: 'Limetten-Akzente vor orangefarbenem SS-Klassiker',
      captionEn: 'Lime-yellow collection paired with a vintage orange SS'
    },
    {
      imageUrl: '/images/journal/bolsos/bolsos-098.jpg',
      captionDe: 'Silbergraue Tasche & bordeauxrotes Vorkriegs-Cabriolet',
      captionEn: 'Pearl-grey woven bag beside a burgundy classic cabriolet'
    },
    {
      imageUrl: '/images/journal/bolsos/bolsos-112.jpg',
      captionDe: 'Naturbraun & Chrom: Styling auf dem Cruiser-Motorrad',
      captionEn: 'Warm chestnut leather detail & chrome cruiser motorcycle'
    },
    {
      imageUrl: '/images/journal/bolsos/bolsos-126.jpg',
      captionDe: 'Gesamte Kollektion & Team beim Finale im Sonnenlicht',
      captionEn: 'Full ensemble finale around the classic two-tone convertible'
    }
  ],
  galleryImages: ALL_BOLSOS_IMAGES
};
