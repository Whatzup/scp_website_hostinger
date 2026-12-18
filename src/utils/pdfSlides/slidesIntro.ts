import type jsPDF from 'jspdf';
import { COMPANY } from '../../config/company';
import { DECK_PRODUCTS, DECK_PROJECT_REFS, DECK_SECTORS, DECK_STATS } from '../../data/deckContent';
import { drawDarkSlideCard, drawLightSlideCard, gridPosition, setTextStyle } from '../pdfTheme';

export function drawIntroSlide(doc: jsPDF, index: number): boolean {
  switch (index) {
    case 0: {
      doc.setFillColor(25, 96, 163);
      doc.circle(100, 120, 35, 'F');
      setTextStyle(doc, 'bold', 24, [255, 255, 255]);
      doc.text(COMPANY.initials, 82, 128);

      setTextStyle(doc, 'bold', 36, [255, 255, 255]);
      doc.text(COMPANY.shortName.toUpperCase(), 160, 115);
      setTextStyle(doc, 'bold', 12, [56, 189, 248]);
      doc.text(COMPANY.websiteUrl, 160, 138);

      setTextStyle(doc, 'bold', 28, [255, 255, 255]);
      doc.text(COMPANY.tagline, 80, 210);

      setTextStyle(doc, 'normal', 15, [203, 213, 225]);
      doc.text('Sales   |   Installation   |   Service   |   Project Execution', 80, 245);

      doc.setFillColor(15, 76, 129);
      doc.rect(80, 280, 220, 45, 'F');
      setTextStyle(doc, 'bold', 12, [255, 255, 255]);
      doc.text('Daikin Authorized Dealer', 110, 306);

      doc.setFillColor(22, 101, 142);
      doc.rect(320, 280, 220, 45, 'F');
      doc.text('Voltas Authorized Dealer', 350, 306);

      doc.setFillColor(255, 124, 26);
      doc.rect(0, 442, 800, 8, 'F');

      setTextStyle(doc, 'normal', 12, [148, 163, 184]);
      doc.text(`${COMPANY.cityRegion}   |   Mob: ${COMPANY.phoneDisplay}`, 80, 380);
      return true;
    }

    case 1: {
      setTextStyle(doc, 'normal', 14, [51, 65, 85]);
      doc.text(
        `${COMPANY.shortName} supports Commercial, Hospitality, Institutional and Industrial clients`,
        45,
        110
      );
      doc.text('with professional AC Sales, AC Installation, and full-cycle Service.', 45, 128);

      DECK_STATS.forEach((st, i) => {
        const x = 45 + i * 180;
        doc.setFillColor(st.rgb[0], st.rgb[1], st.rgb[2]);
        doc.rect(x, 160, 160, 110, 'F');
        setTextStyle(doc, 'bold', 26, [255, 255, 255]);
        doc.text(st.label, x + 15, 205);
        setTextStyle(doc, 'normal', 11, [241, 245, 249]);
        doc.text(st.desc, x + 15, 240);
      });

      doc.setFillColor(226, 232, 240);
      doc.rect(45, 300, 710, 75, 'F');
      setTextStyle(doc, 'bold', 12, [15, 23, 42]);
      doc.text('Core Physical Deliveries Sited:', 60, 325);
      setTextStyle(doc, 'normal', 11, [71, 85, 105]);
      DECK_PROJECT_REFS.slice(0, 2).forEach((p, idx) => {
        doc.text(`- ${p.name} (${p.loc} — ${p.spec})`, 60, 345 + idx * 15);
      });
      return true;
    }

    case 2: {
      setTextStyle(doc, 'bold', 15, [15, 23, 42]);
      doc.text(
        'Complete Commercial HVAC support tailored for below client segments with Sales & Service:',
        45,
        105
      );

      DECK_SECTORS.forEach((sec, i) => {
        const { x, y } = gridPosition(i, 2, 45, 140, 360, 120);
        drawLightSlideCard(doc, x, y, 340, 100, sec.rgb, true);
        setTextStyle(doc, 'bold', 14, [0, 32, 69]);
        doc.text(sec.title, x + 25, y + 30);
        setTextStyle(doc, 'normal', 10.5, [71, 85, 105]);
        doc.text(doc.splitTextToSize(sec.desc, 290), x + 25, y + 50);
      });
      return true;
    }

    case 3: {
      setTextStyle(doc, 'normal', 12, [203, 213, 225]);
      doc.text(
        'We design and commission real commercial HVAC projects across Gurugram, Delhi, and Noida.',
        40,
        105
      );

      DECK_PROJECT_REFS.forEach((ph, i) => {
        const { x, y } = gridPosition(i, 3, 40, 135, 245, 125);
        drawDarkSlideCard(doc, x, y, 230, 110, [255, 124, 26]);
        setTextStyle(doc, 'bold', 12, [255, 255, 255]);
        doc.text(doc.splitTextToSize(ph.name, 200)[0], x + 15, y + 42);
        setTextStyle(doc, 'normal', 9.5, [148, 163, 184]);
        doc.text(doc.splitTextToSize(`${ph.loc} — ${ph.spec}`, 200), x + 15, y + 64);
        setTextStyle(doc, 'bold', 9, [16, 185, 129]);
        doc.text('● VERIFIED ACTIVE', x + 15, y + 92);
      });
      return true;
    }

    case 4: {
      DECK_PRODUCTS.forEach((pr, i) => {
        const { x, y } = gridPosition(i, 3, 45, 110, 245, 135);
        drawLightSlideCard(doc, x, y, 230, 115, [25, 96, 163]);
        setTextStyle(doc, 'bold', 13, [0, 32, 69]);
        doc.text(pr.title, x + 15, y + 28);
        setTextStyle(doc, 'normal', 9.5, [100, 116, 139]);
        doc.text(doc.splitTextToSize(pr.desc, 200), x + 15, y + 48);
        setTextStyle(doc, 'bold', 9, [255, 124, 26]);
        doc.text('Sales, Laying & Commissioning', x + 15, y + 98);
      });
      return true;
    }

    default:
      return false;
  }
}
