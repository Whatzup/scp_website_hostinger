import { COMPANY } from '../config/company';
import {
  createCorporatePortraitPdf,
  drawCorporateHeader,
  drawVerificationFooter,
  setTextStyle,
} from './pdfTheme';

export function downloadCompliancePdf(
  docType: string,
  filename: string,
  certRef?: string
) {
  const doc = createCorporatePortraitPdf();
  drawCorporateHeader(
    doc,
    `${COMPANY.subHeadline} | ${COMPANY.isoCertification} Certified Contractor`,
    42
  );

  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(203, 213, 225);
  doc.rect(18, 54, 174, 24, 'FD');

  setTextStyle(doc, 'bold', 10, [25, 96, 163]);
  doc.text('OFFICIAL COMPLIANCE & VENDOR CREDENTIAL DOSSIER', 24, 63);

  setTextStyle(doc, 'bold', 13, [0, 32, 69]);
  doc.text(docType.toUpperCase(), 24, 72);

  let y = 94;
  const rows: [string, string][] = [
    ['Legal Entity:', COMPANY.legalEntityName],
    ['Accreditation Registry ID:', COMPANY.certificates.credentialRegistryId],
    ...(certRef ? [['Authorization / Certificate ID:', certRef] as [string, string]] : []),
    ['GSTIN:', `${COMPANY.gstin} (${COMPANY.gstStateJurisdiction})`],
    ['MSME / Udyam Registration:', `${COMPANY.msmeUdyamNumber} (${COMPANY.msmeClassification})`],
    ['Quality Standard:', `${COMPANY.isoCertification} | ${COMPANY.enterpriseTier}`],
    ['Registered Office:', COMPANY.primaryAddress],
    ['Contact & Website:', `${COMPANY.phoneDisplay} | ${COMPANY.email} | ${COMPANY.websiteUrl}`],
  ];

  rows.forEach(([label, value]) => {
    setTextStyle(doc, 'bold', 10, [71, 85, 105]);
    doc.text(label, 18, y);
    setTextStyle(doc, 'normal', 10, [15, 23, 42]);
    const wrapped = doc.splitTextToSize(value, 114);
    doc.text(wrapped, 78, y);
    y += Math.max(8, wrapped.length * 5.5 + 2);
  });

  y += 6;
  doc.setDrawColor(226, 232, 240);
  doc.line(18, y, 192, y);
  y += 10;

  setTextStyle(doc, 'bold', 11, [0, 32, 69]);
  doc.text('Technical & Statutory Execution Standards Verified:', 18, y);
  y += 8;

  const standards = [
    '• SMACNA Galvanized Iron Sheet Metal Ducting & Class-O Nitrile Insulation compliance.',
    '• 48-Hour Dry Nitrogen Pressure Hold Validation at 450 PSI across copper refrigerant lines.',
    '• Deep Chemical Coil Disinfection, CFM Anemometer Balancing & Electrical Load Auditing.',
    `• Authorized Channel Partner: Daikin (${COMPANY.certificates.daikin}) & Voltas (${COMPANY.certificates.voltas}).`,
  ];

  setTextStyle(doc, 'normal', 10, [51, 65, 85]);
  standards.forEach((line) => {
    const wrapped = doc.splitTextToSize(line, 174);
    doc.text(wrapped, 18, y);
    y += wrapped.length * 5.5 + 3;
  });

  drawVerificationFooter(
    doc,
    `VERIFIED DOCUMENT — ${COMPANY.name.toUpperCase()}`,
    `Issued via ${COMPANY.websiteUrl} | HSN ${COMPANY.gstHsnCode}`
  );

  doc.save(filename);
}
