import type jsPDF from 'jspdf';
import { drawIntroSlide } from './slidesIntro';
import { drawCapabilitySlide } from './slidesCapabilities';
import { drawProofAndContactSlide } from './slidesProofAndContact';

export function drawDeckSlideBody(doc: jsPDF, index: number) {
  if (drawIntroSlide(doc, index)) return;
  if (drawCapabilitySlide(doc, index)) return;
  drawProofAndContactSlide(doc, index);
}
