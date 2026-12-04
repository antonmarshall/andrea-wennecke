const base = import.meta.env.BASE_URL;

export type GalleryImage = {
  id: string;
  title: string;
  description: string;
  image: string;
};

/** Ausgewählte Praxisfotos (umbenannt in public/images/) */
export const practiceGalleryImages: GalleryImage[] = [
  {
    id: 'therapieraum',
    title: 'Therapieraum',
    description:
      'Weitwinkelansicht des Praxisraums mit Beratungsecke, Bibliothek und Atelier.',
    image: `${base}images/hero-praxis.jpeg`,
  },
  {
    id: 'beratungsecke',
    title: 'Beratungsecke',
    description:
      'Gesprächsbereich mit Sesseln und Bücherregal – ruhiger Rahmen für Therapiegespräche.',
    image: `${base}images/22275baf-ca34-4a83-94c5-fbe0aa8ca825%20Jonas%20Wennecke.jpeg`,
  },
  {
    id: 'atelier-tisch',
    title: 'Atelier & Arbeitstisch',
    description:
      'Kreativer Arbeitsplatz für ausdrucksorientierte und kunsttherapeutische Arbeit.',
    image: `${base}images/IMG_1027%20Jonas%20Wennecke.jpeg`,
  },
  {
    id: 'atelier-fenster',
    title: 'Atelier mit Fensterblick',
    description:
      'Heller Atelierraum mit großzügigen Fenstern und Platz für gemeinsames Gestalten.',
    image: `${base}images/1e1977f1-598d-4d9c-8850-257546a36d25%20Jonas%20Wennecke.jpeg`,
  },
  {
    id: 'bibliothek-kachelofen',
    title: 'Bibliothek & Kachelofen',
    description:
      'Bibliothek, Kachelofen und Besprechungstisch – charakteristischer Altbau-Charme.',
    image: `${base}images/IMG_1080%20Jonas%20Wennecke.jpeg`,
  },
];
