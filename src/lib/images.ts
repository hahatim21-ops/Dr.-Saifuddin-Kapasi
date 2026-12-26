/**
 * Site-level images that don't belong to a content collection.
 * The portrait is from his Kampala master class, 7 November 2026 (his LinkedIn).
 */
import portraitHero from '../assets/photos/portrait-dr-kapasi.jpg';

export const heroPortrait = {
  src: portraitHero,
  alt: 'Dr. Saifuddin Kapasi speaking at his Growth Mindset Master Class in Kampala',
  /** Phones: full width minus gutters. Tablet/desktop: the right-hand column. */
  sizes: '(min-width: 1280px) 590px, (min-width: 1024px) 46vw, (min-width: 768px) 40vw, calc(100vw - 2.5rem)',
  widths: [400, 640, 800, 1000, 1280],
  /** Keep the face in frame when the phone crop gets shorter. */
  position: '50% 30%',
  placeholder: false,
};
