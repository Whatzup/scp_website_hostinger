import jsPDF from 'jspdf';
import { DECK_SLIDES_META } from '../data/deckSlidesMeta';
import { drawLandscapeSlideFooter, setTextStyle } from './pdfTheme';
import { drawDeckSlideBody } from './pdfSlides/drawDeckSlide';

export function generateCompanyProfilePdf() {
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'px',
    format: [800, 450],
  });

  const pagesCount = DECK_SLIDES_META.length;

  DECK_SLIDES_META.forEach((slide, index) => {
    if (index > 0) {
      doc.addPage([800, 450], 'landscape');
    }

    const isDark = slide.theme === 'dark';

    if (isDark) {
      doc.setFillColor(6, 26, 51);
      doc.rect(0, 0, 800, 450, 'F');
      doc.setFillColor(11, 41, 79);
      doc.rect(500, 0, 300, 450, 'F');
    } else {
      doc.setFillColor(248, 250, 252);
      doc.rect(0, 0, 800, 450, 'F');
      doc.setFillColor(25, 96, 163);
      doc.rect(0, 0, 15, 450, 'F');
      doc.setFillColor(255, 124, 26);
      doc.rect(0, 0, 800, 6, 'F');
    }

    if (index > 0) {
      const headerX = isDark ? 40 : 45;
      setTextStyle(doc, 'bold', 10, isDark ? [56, 189, 248] : [25, 96, 163]);
      doc.text(slide.category.toUpperCase(), headerX, 35);
      setTextStyle(doc, 'bold', 22, isDark ? [255, 255, 255] : [0, 32, 69]);
      doc.text(slide.title, headerX, 60);

      doc.setDrawColor(isDark ? 30 : 226, isDark ? 41 : 232, isDark ? 59 : 240);
      doc.setLineWidth(1);
      doc.line(40, 75, 760, 75);
    }

    setTextStyle(doc, 'normal', 11, isDark ? 200 : 70);

    drawDeckSlideBody(doc, index);
    drawLandscapeSlideFooter(doc, index, pagesCount, isDark);
  });

  doc.save('Super_Cool_Project_Company_Profile_2026.pdf');
}
