import React from 'react';
import { MapPin, ShieldCheck } from 'lucide-react';
import type { ProjectSection } from '../data';

interface ProjectDetailCardProps {
  project: ProjectSection;
  industryLabel: string;
}

export default function ProjectDetailCard({ project, industryLabel }: ProjectDetailCardProps) {
  const stats = [
    { label: 'HVAC CAPACITY', value: project.hvacCapacity },
    { label: 'AREA COVERED', value: project.areaCovered },
    { label: 'PROJECT LIFETIME', value: project.duration },
    { label: 'GEOGRAPHY PLOT', value: project.location.split(',')[0], title: project.location },
  ];

  return (
    <div className="lg:col-span-8 flex flex-col justify-between space-y-6">
      <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-slate-200 shadow-lg bg-slate-900 select-none">
        <img
          src={project.afterImg}
          alt={`${project.clientName} HVAC Installation`}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />

        <div className="absolute left-4 top-4 bg-[#002045]/90 backdrop-blur-sm border border-sky-400/30 text-white px-3 py-1.5 rounded-lg text-xs font-bold tracking-wide flex items-center gap-1.5 shadow-sm">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          Verified Commercial Installation
        </div>

        <div className="absolute right-4 top-4 bg-emerald-600 text-white px-3 py-1 rounded-full text-xs font-bold font-mono shadow-sm">
          Active &amp; Running
        </div>

        <div className="absolute left-4 right-4 bottom-4 p-4 bg-gradient-to-t from-black/80 via-black/50 to-transparent text-white rounded-xl flex justify-between items-end">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-sky-300 tracking-wider uppercase block font-mono">
              {project.industry} Segment
            </span>
            <h3 className="text-lg font-bold leading-tight drop-shadow-sm">{project.clientName}</h3>
          </div>
          <div className="text-right text-xs text-slate-300 font-mono hidden sm:block">
            <p>{project.year} Project Launch</p>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap gap-2 items-center justify-between border-b pb-3 border-slate-100">
          <div>
            <h4 className="text-xl font-black text-[#002045]">{project.clientName}</h4>
            <span className="text-xs text-slate-500 font-medium">
              Industry Segment: <strong className="text-slate-700">{industryLabel}</strong>
            </span>
          </div>
          <div className="bg-blue-50 text-[#1960a3] border border-blue-100 px-3 py-1 rounded-full text-xs font-bold leading-none shrink-0 font-mono">
            Certified {project.brandUsed} Partner Build
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-1">
          {stats.map((stat) => (
            <div key={stat.label} className="p-3 bg-slate-50 rounded-lg">
              <span className="text-[10px] text-slate-400 block font-bold uppercase">
                {stat.label}
              </span>
              <span
                className={`${stat.title ? 'text-xs line-clamp-1' : 'text-sm'} font-bold text-slate-800`}
                title={stat.title}
              >
                {stat.value}
              </span>
            </div>
          ))}
        </div>

        <div className="p-3 bg-sky-50/40 border border-sky-100 rounded-xl flex items-start gap-2.5 text-xs">
          <MapPin className="w-4 h-4 text-[#1960a3] shrink-0 mt-0.5" />
          <div>
            <strong className="text-slate-800 block mb-0.5">Physical Installation Address:</strong>
            <span className="text-slate-600 leading-normal">{project.location}</span>
          </div>
        </div>

        <div className="space-y-3 text-xs leading-relaxed text-slate-600">
          <p>
            <strong className="text-[#002045] block text-sm font-bold mb-1">
              🏗️ Engineering Integration Challenge:
            </strong>
            {project.challenges}
          </p>
          <p className="border-t border-slate-100 pt-3">
            <strong className="text-teal-700 block text-sm font-bold mb-1">
              💡 Solution &amp; Commissioning Implemented:
            </strong>
            {project.solution}
          </p>
        </div>
      </div>
    </div>
  );
}
