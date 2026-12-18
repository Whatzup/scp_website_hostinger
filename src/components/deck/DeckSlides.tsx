import { DECK_SLIDES_INTRO } from './DeckSlidesIntro';
import { DECK_SLIDES_SERVICES } from './DeckSlidesServices';
import { DECK_SLIDES_CLOSING } from './DeckSlidesClosing';
import type { DeckSlide } from './deckSlideTypes';

export const DECK_SLIDES: DeckSlide[] = [
  ...DECK_SLIDES_INTRO,
  ...DECK_SLIDES_SERVICES,
  ...DECK_SLIDES_CLOSING,
];
