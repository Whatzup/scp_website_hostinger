import jsPDF from 'jspdf';
import { COMPANY } from '../config/company';

export type RgbColor = readonly [number, number, number];

export function setTextStyle(
  doc: jsPDF,
  style: 'bold' | 'normal',
  size: number,
  color: RgbColor | number
) {
  doc.setFont('Helvetica', style);
  doc.setFontSize(size);
  if (typeof color === 'number') {
    doc.setTextColor(color);
  } else {
    doc.setTextColor(color[0], color[1], color[2]);
  }
}

export function gridPosition(
  index: number,
  columns: number,
  originX: number,
  originY: number,
  colStep: number,
  rowStep: number
) {
  return {
    x: originX + (index % columns) * colStep,
    y: originY + Math.floor(index / columns) * rowStep,
  };
}

export function createCorporatePortraitPdf() {
  return new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
}

export function drawCorporateHeader(
  doc: jsPDF,
  subtitle: string,
  headerHeight = 42
) {
  doc.setFillColor(0, 32, 69);
  doc.rect(0, 0, 210, headerHeight, 'F');
  doc.setFillColor(246, 173, 85);
  doc.rect(0, headerHeight, 210, 2, 'F');

  setTextStyle(doc, 'bold', 18, [255, 255, 255]);
  doc.text(COMPANY.legalEntityName.toUpperCase(), 18, 20);

  setTextStyle(doc, 'normal', 10, [190, 227, 248]);
  doc.text(subtitle, 18, 29);
}

export function drawVerificationFooter(doc: jsPDF, title: string, detail: string) {
  doc.setFillColor(236, 253, 245);
  doc.setDrawColor(167, 243, 208);
  doc.rect(18, 252, 174, 22, 'FD');
  setTextStyle(doc, 'bold', 10, [6, 95, 70]);
  doc.text(title, 24, 261);
  setTextStyle(doc, 'normal', 9, [6, 95, 70]);
  doc.text(detail, 24, 268);
}

export function drawLandscapeSlideFooter(
  doc: jsPDF,
  index: number,
  pagesCount: number,
  isDark: boolean
) {
  setTextStyle(doc, 'bold', 9, isDark ? 100 : 150);
  doc.text(`Page ${index + 1} of ${pagesCount}`, 720, 425);

  doc.setFont('Helvetica', 'normal');
  doc.text(`${COMPANY.shortName.toUpperCase()} COMPANY PROFILE`, 40, 425);
}

export function drawLightSlideCard(
  doc: jsPDF,
  x: number,
  y: number,
  w: number,
  h: number,
  accentRgb: RgbColor,
  sideStripe = false
) {
  doc.setFillColor(255, 255, 255);
  doc.rect(x, y, w, h, 'F');
  doc.setDrawColor(226, 232, 240);
  doc.rect(x, y, w, h, 'S');
  doc.setFillColor(accentRgb[0], accentRgb[1], accentRgb[2]);
  if (sideStripe) {
    doc.rect(x, y, 6, h, 'F');
  } else {
    doc.rect(x, y, w, 4, 'F');
  }
}

export function drawDarkSlideCard(
  doc: jsPDF,
  x: number,
  y: number,
  w: number,
  h: number,
  stripeRgb: RgbColor
) {
  doc.setFillColor(15, 33, 59);
  doc.rect(x, y, w, h, 'F');
  doc.setDrawColor(30, 58, 95);
  doc.rect(x, y, w, h, 'S');
  doc.setFillColor(stripeRgb[0], stripeRgb[1], stripeRgb[2]);
  doc.rect(x, y, 5, h, 'F');
}
