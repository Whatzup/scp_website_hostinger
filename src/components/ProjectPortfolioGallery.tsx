import React, { useState } from 'react';
import { Award } from 'lucide-react';
import { SAVED_PROJECTS } from '../data';
import { COMPANY } from '../config/company';
import { downloadCorporateProfilePdf } from '../utils/corporateProfilePdf';
import SectionHeader from './SectionHeader';
import ProjectDetailCard from './ProjectDetailCard';

const PROJECT_CATEGORIES = [
  { id: 'all', title: 'Show All' },
  { id: 'Hotels', title: 'Hotels & Restaurants' },
  { id: 'Societies', title: 'Clubhouses & Societies' },
  { id: 'Schools', title: 'Schools & Colleges' },
] as const;

export default function ProjectPortfolioGallery() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeProject, setActiveProject] = useState(SAVED_PROJECTS[0]);
  const [downloadedProfile, setDownloadedProfile] = useState(false);

  const filteredProjects =
    activeCategory === 'all'
      ? SAVED_PROJECTS
      : SAVED_PROJECTS.filter((p) => p.industry === activeCategory);

  const activeIndustryLabel =
    PROJECT_CATEGORIES.find((cat) => cat.id === activeProject.industry)?.title ||
    activeProject.industry;

  const handleDownloadCorporateProfile = () => {
    downloadCorporateProfilePdf();
    setDownloadedProfile(true);
  };

  return (
    <section className="py-20 bg-slate-50 border-b border-gray-100" id="project-portfolio">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          eyebrow="VERIFIED PORTFOLIO OF EXCELLENCE"
          title="Our Actual Company Projects"
          description="Explore our real-world, certified commercial HVAC installations across schools, high-end societies, and luxury hotels. Click on any project below to inspect the full design challenges, technical capacity, and engineering solutions implemented on-site."
          eyebrowClassName="text-[#1960a3]"
        />

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {PROJECT_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id);
                const projects =
                  cat.id === 'all'
                    ? SAVED_PROJECTS
                    : SAVED_PROJECTS.filter((p) => p.industry === cat.id);
                if (projects.length > 0) {
                  setActiveProject(projects[0]);
                }
              }}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-full transition-all cursor-pointer border ${
                activeCategory === cat.id
                  ? 'bg-[#002045] text-white border-transparent shadow-sm'
                  : 'bg-white text-slate-600 border-slate-200 hover:text-[#1a365d] hover:bg-slate-100'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-4 flex flex-col gap-3">
            <h4 className="text-xs font-bold text-slate-400 tracking-wider uppercase mb-1">
              Select HVAC Project Profile ({filteredProjects.length})
            </h4>

            <div className="space-y-3 max-h-[480px] overflow-y-auto pr-1">
              {filteredProjects.map((proj) => {
                const isSelected = activeProject.id === proj.id;
                return (
                  <button
                    key={proj.id}
                    onClick={() => setActiveProject(proj)}
                    className={`w-full text-left p-4 rounded-xl border transition-all text-sm flex gap-3 cursor-pointer items-start ${
                      isSelected
                        ? 'border-[#1960a3] bg-blue-50/50 soft-depth shadow-sm'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 ${
                        isSelected ? 'bg-[#002045] text-white' : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {proj.brandUsed === 'Daikin' ? 'DK' : 'VT'}
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between items-start gap-2">
                        <span className="font-extrabold text-[#002045] block leading-tight">
                          {proj.clientName}
                        </span>
                        <span className="text-[10px] font-mono text-slate-400 shrink-0">
                          {proj.year}
                        </span>
                      </div>
                      <span className="text-[11px] text-slate-500 block">
                        {proj.location.split(',')[0]}
                      </span>
                      <span className="inline-block text-[10px] bg-slate-100 text-slate-600 font-bold px-2 py-0.5 rounded mt-1">
                        {proj.hvacCapacity}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 p-5 bg-gradient-to-br from-[#002045] to-[#1960a3] text-white rounded-2xl space-y-3 soft-depth">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-300" />
                <span className="text-xs font-bold font-mono tracking-widest text-amber-300">
                  CORPORATE BENCHMARK
                </span>
              </div>
              <h5 className="font-bold text-sm leading-snug">
                Download {COMPANY.isoCertification} HVAC Corporate Profile
              </h5>
              <p className="text-[11px] text-sky-100 leading-snug">
                Download our complete credentials dossier including ISHRAE compliance, project
                references, and authorized Daikin/Voltas registrations.
              </p>
              <button
                onClick={handleDownloadCorporateProfile}
                className="w-full py-2.5 bg-amber-400 text-[#002045] font-extrabold text-xs rounded-lg hover:bg-amber-300 transition-all cursor-pointer shrink-0"
              >
                Download Company Profile PDF
              </button>
              {downloadedProfile && (
                <p className="text-[11px] text-emerald-300 font-mono">
                  ✓ Super_Cool_Projects_Corporate_Profile_2026.pdf downloaded.
                </p>
              )}
            </div>
          </div>

          <ProjectDetailCard project={activeProject} industryLabel={activeIndustryLabel} />
        </div>
      </div>
    </section>
  );
}
