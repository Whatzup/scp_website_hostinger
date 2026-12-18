import { COMPANY } from '../config/company';
import { SAVED_PROJECTS } from '../data';
import {
  createCorporatePortraitPdf,
  drawCorporateHeader,
  drawVerificationFooter,
  setTextStyle,
} from './pdfTheme';

export function downloadCorporateProfilePdf(): void {
  const doc = createCorporatePortraitPdf();
  drawCorporateHeader(
    doc,
    `${COMPANY.isoCertification} Certified Commercial HVAC Contractor | ${COMPANY.tagline}`,
    44
  );

  setTextStyle(doc, 'bold', 11, [0, 32, 69]);
  doc.text('Corporate Credentials & Registration Summary', 18, 58);

  setTextStyle(doc, 'normal', 9.5, [51, 65, 85]);
  const metaLines = [
    `Authorized Partnerships: Daikin (${COMPANY.certificates.daikin}) & Voltas (${COMPANY.certificates.voltas})`,
    `GSTIN: ${COMPANY.gstin}   |   MSME Udyam: ${COMPANY.msmeUdyamNumber}   |   ISO: ${COMPANY.isoCertification}`,
    `Track Record: ${COMPANY.stats.completedProjects}+ Completed Projects | ${COMPANY.stats.installedTR.toLocaleString()}+ TR Installed | ${COMPANY.stats.commercialClients}+ Commercial Clients`,
    `Headquarters: ${COMPANY.primaryAddress}`,
    `Contact: ${COMPANY.phoneDisplay} | ${COMPANY.email} | ${COMPANY.websiteUrl}`,
  ];
  let y = 66;
  metaLines.forEach((line) => {
    const wrapped = doc.splitTextToSize(line, 174);
    doc.text(wrapped, 18, y);
    y += wrapped.length * 5 + 1.5;
  });

  y += 4;
  doc.setDrawColor(226, 232, 240);
  doc.line(18, y, 192, y);
  y += 9;

  setTextStyle(doc, 'bold', 11, [0, 32, 69]);
  doc.text('Verified Commissioned Projects Portfolio', 18, y);
  y += 8;

  const pageBottomLimit = 244;
  SAVED_PROJECTS.forEach((proj) => {
    if (y + 26 > pageBottomLimit) {
      doc.addPage();
      y = 20;
    }

    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(226, 232, 240);
    doc.rect(18, y, 174, 24, 'FD');

    setTextStyle(doc, 'bold', 10, [0, 32, 69]);
    doc.text(`${proj.clientName} (${proj.year})`, 22, y + 6.5);

    setTextStyle(doc, 'bold', 9, [25, 96, 163]);
    doc.text(`${proj.brandUsed} | ${proj.hvacCapacity} | ${proj.areaCovered}`, 22, y + 12.5);

    setTextStyle(doc, 'normal', 8.5, [71, 85, 105]);
    const locLine = doc.splitTextToSize(`${proj.location}`, 166);
    doc.text(locLine[0] || proj.location, 22, y + 18.5);
    y += 28;
  });

  drawVerificationFooter(
    doc,
    'OFFICIAL VERIFIED CORPORATE PROFILE',
    `Digitally issued by ${COMPANY.legalEntityName} | Support: ${COMPANY.email}`
  );

  doc.save('Super_Cool_Projects_Corporate_Profile_2026.pdf');
}
