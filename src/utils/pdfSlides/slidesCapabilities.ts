import type jsPDF from 'jspdf';
import { COMPANY } from '../../config/company';
import {
  DECK_ACHIEVEMENTS,
  DECK_SERVICES,
  DECK_TIMELINE_STAGES,
  DECK_WHY_PILLARS,
  DECK_WORKFLOW_STEPS,
} from '../../data/deckContent';
import { drawDarkSlideCard, drawLightSlideCard, gridPosition, setTextStyle } from '../pdfTheme';

export function drawCapabilitySlide(doc: jsPDF, index: number): boolean {
  switch (index) {
    case 5: {
      setTextStyle(doc, 'normal', 13, [203, 213, 225]);
      doc.text('Key hallmarks of our engineering capabilities and commercial reliability:', 40, 105);

      DECK_ACHIEVEMENTS.forEach((ac, i) => {
        const { x, y } = gridPosition(i, 2, 40, 140, 365, 110);
        drawDarkSlideCard(doc, x, y, 350, 90, [16, 185, 129]);
        setTextStyle(doc, 'bold', 15, [255, 255, 255]);
        doc.text(ac.title, x + 20, y + 32);
        setTextStyle(doc, 'normal', 10.5, [148, 163, 184]);
        doc.text(doc.splitTextToSize(ac.desc, 310), x + 20, y + 52);
      });

      doc.setFillColor(11, 41, 79);
      doc.rect(40, 360, 715, 45, 'F');
      setTextStyle(doc, 'bold', 11, [255, 124, 26]);
      doc.text('Enterprise Registration Status:', 55, 385);
      setTextStyle(doc, 'normal', 11, [255, 255, 255]);
      doc.text(`Government of India Registered MSME (${COMPANY.enterpriseTier}).`, 230, 385);
      return true;
    }

    case 6: {
      DECK_WORKFLOW_STEPS.forEach((st, i) => {
        const x = 45 + i * 142;
        doc.setFillColor(255, 255, 255);
        doc.rect(x, 120, 130, 190, 'F');
        doc.setDrawColor(226, 232, 240);
        doc.rect(x, 120, 130, 190, 'S');
        doc.setFillColor(25, 96, 163);
        doc.circle(x + 65, 160, 20, 'F');
        setTextStyle(doc, 'bold', 14, [255, 255, 255]);
        doc.text(st.num, x + 61, 165);
        setTextStyle(doc, 'bold', 13, [0, 32, 69]);
        doc.text(st.title, x + 15, 200);
        setTextStyle(doc, 'normal', 9.5, [100, 116, 139]);
        doc.text(doc.splitTextToSize(st.desc, 105), x + 12, 220);
      });

      doc.setFillColor(239, 246, 255);
      doc.rect(45, 335, 710, 50, 'F');
      setTextStyle(doc, 'bold', 11, [25, 96, 163]);
      doc.text(
        'Transparent coordination at every stage reduces technical delays, layout errors, and installation confusions.',
        75,
        365
      );
      return true;
    }

    case 7: {
      DECK_SERVICES.forEach((sr, i) => {
        const { x, y } = gridPosition(i, 3, 45, 110, 245, 140);
        drawLightSlideCard(doc, x, y, 230, 120, [255, 124, 26]);
        setTextStyle(doc, 'bold', 14, [25, 96, 163]);
        doc.text(sr.num, x + 15, y + 28);
        setTextStyle(doc, 'bold', 12.5, [0, 32, 69]);
        doc.text(doc.splitTextToSize(sr.title, 175)[0], x + 40, y + 28);
        setTextStyle(doc, 'normal', 9.5, [100, 116, 139]);
        doc.text(doc.splitTextToSize(sr.desc, 200), x + 15, y + 48);
      });
      return true;
    }

    case 8: {
      doc.setFillColor(255, 255, 255);
      doc.rect(45, 110, 335, 270, 'F');
      doc.setDrawColor(226, 232, 240);
      doc.rect(45, 110, 335, 270, 'S');
      doc.setFillColor(25, 96, 163);
      doc.rect(45, 110, 335, 30, 'F');
      setTextStyle(doc, 'bold', 13, [255, 255, 255]);
      doc.text('CLEAN PROCESS, BETTER OUTCOME', 65, 130);

      DECK_TIMELINE_STAGES.forEach((item, idx) => {
        const y = 175 + idx * 50;
        setTextStyle(doc, 'bold', 11, item.rgb);
        doc.text(item.stage, 65, y);
        setTextStyle(doc, 'normal', 10, [71, 85, 105]);
        doc.text(doc.splitTextToSize(item.text, 220), 140, y);
      });

      DECK_WHY_PILLARS.forEach((item, i) => {
        const y = 110 + i * 90;
        drawLightSlideCard(doc, 400, y, 355, 80, [25, 96, 163], true);
        setTextStyle(doc, 'bold', 13, [0, 32, 69]);
        doc.text(item.title, 420, y + 28);
        setTextStyle(doc, 'normal', 10, [100, 116, 139]);
        doc.text(doc.splitTextToSize(item.desc, 315), 420, y + 48);
      });
      return true;
    }

    default:
      return false;
  }
}
