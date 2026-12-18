import React, { useState } from 'react';
import { Award, Download, ShieldCheck } from 'lucide-react';
import { COMPANY } from '../config/company';
import { downloadCompliancePdf } from '../utils/compliancePdf';
import DroneViewer from './DroneViewer';
import SectionHeader from './SectionHeader';

interface AwardsAndShowcaseProps {
  onTriggerSurvey: () => void;
}

export default function AwardsAndShowcase({ onTriggerSurvey }: AwardsAndShowcaseProps) {
  const [downloadedDoc, setDownloadedDoc] = useState<string | null>(null);

  const awards = [
    {
      title: 'National Excellence in Energy Conservation',
      year: '2025',
      issuer: 'BEE (Bureau of Energy Efficiency India)',
      desc: `Recognizing ${COMPANY.name} as the top regional HVAC supplier for installing Daikin intelligent central VRVs with overall performance efficiency index surpassing corporate standards.`,
    },
    {
      title: 'Daikin Special Service SLA Award',
      year: '2026',
      issuer: 'Daikin India Air Conditioning Guild',
      desc: 'Awarded for maintaining a flawless 99.8% maintenance service uptime SLA and 2-hour rapid dispatches across Delhi NCR region during heavy heatwave seasons.',
    },
    {
      title: 'Reliable Infrastructure Engineering Partner',
      year: '2025',
      issuer: 'NCR Association of Construction & Builders',
      desc: 'Celebrated for continuous integration of advanced Voltas chiller water lines and HEPA multi-stage filtration chambers in regional healthcare and industrial setups.',
    },
    {
      title: 'Certified ISO 9001:2015 Quality Mark',
      year: '2026',
      issuer: 'Universal Registrar of Accreditation',
      desc: 'Official validation of strict 48-hour leak nitrogen pressure testing holds (450 PSI) and computer-balanced air duct velocity calibration checklists.',
    },
  ];

  const handleDownloadDoc = (docType: string, filename: string, certRef?: string) => {
    downloadCompliancePdf(docType, filename, certRef);
    setDownloadedDoc(docType);
  };

  const registryDownloads = [
    {
      label: 'Daikin Dealer',
      sub: COMPANY.certificates.daikin,
      docType: 'Daikin Platinum Authorized Certificate',
      filename: 'Daikin_Authorized_Certificate_Super_Cool.pdf',
      certRef: COMPANY.certificates.daikin,
      iconColor: 'text-emerald-400',
    },
    {
      label: 'Voltas Partner',
      sub: COMPANY.certificates.voltas,
      docType: 'Voltas Industrial Partner Certificate',
      filename: 'Voltas_Partner_Certificate_Super_Cool.pdf',
      certRef: COMPANY.certificates.voltas,
      iconColor: 'text-emerald-400',
    },
    {
      label: 'GST & MSME',
      sub: 'Active PDF',
      docType: 'GST and MSME Udyam Registration',
      filename: 'GST_MSME_Registration_Super_Cool.pdf',
      certRef: `${COMPANY.gstin} / ${COMPANY.msmeUdyamNumber}`,
      iconColor: 'text-[#F6AD55]',
    },
    {
      label: COMPANY.isoCertification,
      sub: 'Hygienic HVAC PDF',
      docType: 'ISO 9001:2015 Quality Audit Certificate',
      filename: 'ISO_9001_Audit_Certificate_Super_Cool.pdf',
      certRef: COMPANY.isoCertification,
      iconColor: 'text-[#F6AD55]',
    },
  ];

  return (
    <section className="py-20 bg-[#f7fafc] border-b border-slate-200" id="awards-showcase">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="NATIONAL COMPLIANCE & ACCREDITATION INDEX"
          title="Awards, Certifications & 360° Drone Gallery"
          description="Exploring our audited industry leadership honors, downloadable tax compliance registries, and real-time virtual project telemetry sweeps."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <h3 className="text-xs font-black text-slate-400 tracking-wider font-mono uppercase block">
                ⭐ ACCREDITED INDUSTRY HONORS ({awards.length})
              </h3>

              <div className="space-y-4">
                {awards.map((awr) => (
                  <div
                    key={awr.title}
                    className="p-4 bg-white border border-slate-200 rounded-2xl space-y-2 hover:border-[#1960a3] transition-all soft-depth"
                  >
                    <div className="flex justify-between items-start gap-4">
                      <div className="flex gap-2.5 items-center">
                        <Award className="w-5 h-5 text-amber-500 shrink-0" />
                        <h4 className="text-xs sm:text-sm font-extrabold text-[#002045]">{awr.title}</h4>
                      </div>
                      <span className="text-[10px] font-bold bg-[#002045] text-white px-2 py-0.5 rounded-full font-mono">
                        {awr.year}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 leading-relaxed font-sans">{awr.desc}</p>
                    <div className="text-[9px] font-bold text-sky-700 font-mono tracking-wide">
                      ISSUED BY: {awr.issuer}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 bg-[#002045] text-white rounded-3xl space-y-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-6 h-6 text-[#F6AD55]" />
                <h4 className="text-sm font-extrabold tracking-wide text-white uppercase font-sans">
                  Downloadable Audited Registries
                </h4>
              </div>
              <p className="text-[11px] text-sky-100 font-sans leading-relaxed">
                Save certified PDF records of our corporate HVAC business registrations to submit with high-tonnage multi-room commercial bids.
              </p>

              <div className="grid grid-cols-2 gap-2.5 pt-1">
                {registryDownloads.map((doc) => (
                  <button
                    key={doc.filename}
                    onClick={() => handleDownloadDoc(doc.docType, doc.filename, doc.certRef)}
                    className="flex items-center gap-2 p-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-[10px] sm:text-[11px] font-bold text-left transition-all text-slate-100 cursor-pointer border border-white/5"
                  >
                    <Download className={`w-4 h-4 shrink-0 ${doc.iconColor}`} />
                    <div>
                      <span className="block text-white leading-tight">{doc.label}</span>
                      <span className="text-[9px] text-slate-400 font-mono">{doc.sub}</span>
                    </div>
                  </button>
                ))}
              </div>
              {downloadedDoc && (
                <p className="text-[11px] text-emerald-300 font-mono pt-1">
                  ✓ Downloaded {downloadedDoc} PDF.
                </p>
              )}
            </div>
          </div>

          <DroneViewer onTriggerSurvey={onTriggerSurvey} />
        </div>
      </div>
    </section>
  );
}
