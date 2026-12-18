import type jsPDF from 'jspdf';
import { COMPANY } from '../../config/company';
import { DECK_INDUSTRIES, DECK_PROJECT_REFS } from '../../data/deckContent';
import { drawLightSlideCard, gridPosition, setTextStyle } from '../pdfTheme';

export function drawProofAndContactSlide(doc: jsPDF, index: number): boolean {
  switch (index) {
    case 9: {
      DECK_INDUSTRIES.forEach((ind, i) => {
        const { x, y } = gridPosition(i, 3, 45, 120, 245, 130);
        doc.setFillColor(255, 255, 255);
        doc.rect(x, y, 230, 110, 'F');
        doc.setDrawColor(226, 232, 240);
        doc.rect(x, y, 230, 110, 'S');
        doc.setFillColor(255, 124, 26);
        doc.circle(x + 25, y + 30, 15, 'F');
        setTextStyle(doc, 'bold', 13, [255, 255, 255]);
        doc.text(ind.letter, x + 20, y + 34);
        setTextStyle(doc, 'bold', 13, [0, 32, 69]);
        doc.text(ind.name, x + 50, y + 34);
        setTextStyle(doc, 'normal', 9.5, [100, 116, 139]);
        doc.text(doc.splitTextToSize(ind.use, 200), x + 15, y + 60);
      });
      return true;
    }

    case 10: {
      DECK_PROJECT_REFS.forEach((ref, i) => {
        const { x, y } = gridPosition(i, 3, 45, 110, 245, 140);
        drawLightSlideCard(doc, x, y, 230, 115, [25, 96, 163]);
        setTextStyle(doc, 'bold', 12, [0, 32, 69]);
        doc.text(doc.splitTextToSize(ref.name, 200)[0], x + 15, y + 25);
        setTextStyle(doc, 'normal', 9.5, [71, 85, 105]);
        doc.text(doc.splitTextToSize(`Location: ${ref.loc}`, 200), x + 15, y + 46);
        doc.text(doc.splitTextToSize(`Tonnage: ${ref.spec}`, 200), x + 15, y + 72);
        setTextStyle(doc, 'bold', 9.5, [16, 185, 129]);
        doc.text('✓ Handed Over & Commissioned', x + 15, y + 96);
      });
      return true;
    }

    case 11: {
      doc.setFillColor(15, 33, 59);
      doc.rect(40, 110, 350, 150, 'F');
      doc.setDrawColor(30, 58, 95);
      doc.rect(40, 110, 350, 150, 'S');
      setTextStyle(doc, 'bold', 13, [255, 255, 255]);
      doc.text('HEAD OFFICE', 55, 135);
      setTextStyle(doc, 'normal', 10.5, [148, 163, 184]);
      doc.text(COMPANY.deckOffices.headOfficeLine1, 55, 160);
      doc.text(COMPANY.deckOffices.headOfficeLine2, 55, 178);
      setTextStyle(doc, 'bold', 10.5, [255, 255, 255]);
      doc.text('2ND OFFICE', 55, 212);
      setTextStyle(doc, 'normal', 10.5, [148, 163, 184]);
      doc.text(COMPANY.deckOffices.branchOfficeLine1, 55, 230);
      doc.text(COMPANY.deckOffices.branchOfficeLine2, 55, 245);

      doc.setFillColor(11, 41, 79);
      doc.rect(410, 110, 350, 150, 'F');
      doc.rect(410, 110, 350, 150, 'S');
      setTextStyle(doc, 'bold', 15, [255, 255, 255]);
      doc.text('Direct Contacts:', 430, 135);
      setTextStyle(doc, 'normal', 12, [226, 232, 240]);
      doc.text(`Mob: ${COMPANY.phoneDisplay}`, 430, 165);
      doc.text(`Email: ${COMPANY.email}`, 430, 188);
      doc.text(`GST No: ${COMPANY.gstin}`, 430, 210);

      setTextStyle(doc, 'bold', 22, [255, 255, 255]);
      doc.text('Let us support your next HVAC requirement.', 40, 315);
      setTextStyle(doc, 'normal', 13, [56, 189, 248]);
      doc.text(
        'Submit your site blueprints today for a custom computational TR sizing report.',
        40,
        345
      );
      return true;
    }

    case 12: {
      setTextStyle(doc, 'bold', 48, [0, 32, 69]);
      doc.text('Thank You', 270, 210);
      setTextStyle(doc, 'normal', 14, [71, 85, 105]);
      doc.text(`${COMPANY.shortName}  •  ${COMPANY.tagline}`, 190, 250);
      setTextStyle(doc, 'bold', 12, [25, 96, 163]);
      doc.text(`Contact No: ${COMPANY.phoneDisplay}  •  Email: ${COMPANY.email}`, 190, 280);
      return true;
    }

    default:
      return false;
  }
}
