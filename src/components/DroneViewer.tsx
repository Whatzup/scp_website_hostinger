import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronRight,
  Compass,
  Maximize2,
  RotateCcw,
  Video,
} from 'lucide-react';

import { SAVED_PROJECTS } from '../data/projects';

interface DroneViewerProps {
  onTriggerSurvey: () => void;
}

const SITE_KEYS = [
  { key: 'proj-4', label: 'One Stayz', project: SAVED_PROJECTS[3] },
  { key: 'proj-2', label: 'Zakir Husain', project: SAVED_PROJECTS[1] },
  { key: 'proj-5', label: 'Limewood Stay', project: SAVED_PROJECTS[4] },
] as const;

type SiteKey = (typeof SITE_KEYS)[number]['key'];

export default function DroneViewer({ onTriggerSurvey }: DroneViewerProps) {
  const [activeSite, setActiveSite] = useState<SiteKey>('proj-4');
  const [panAngle, setPanAngle] = useState(120);
  const [zoomLevel, setZoomLevel] = useState(1);

  const currentEntry = SITE_KEYS.find((s) => s.key === activeSite) || SITE_KEYS[0];
  const currentProject = currentEntry.project;

  return (
    <div className="lg:col-span-7 bg-[#00132c] text-white p-6 sm:p-8 rounded-3xl border border-[#001c3d] flex flex-col justify-between space-y-6">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#001c3d] pb-4">
          <div className="flex items-center gap-2">
            <Video className="w-6 h-6 text-sky-400 shrink-0" />
            <div>
              <h3 className="font-extrabold text-white text-base">Site Walkthrough Preview</h3>
              <p className="text-[10px] text-slate-400 font-mono">COMMISSIONED PROJECT VIEWER</p>
            </div>
          </div>

          <div className="flex bg-[#000a18] p-1 rounded-xl border border-[#001c3d]">
            {SITE_KEYS.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setActiveSite(key)}
                className={`px-3 py-1 text-[10px] font-black tracking-wide rounded-lg transition-all cursor-pointer uppercase ${
                  activeSite === key ? 'bg-[#1960a3] text-white shadow-md' : 'text-slate-400 hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="relative aspect-video rounded-2xl overflow-hidden border border-[#001c3d] shadow-2xl bg-[#000a18]">
          <img
            src={currentProject.afterImg}
            alt={currentProject.clientName}
            className="w-full h-full object-cover opacity-70 filter saturate-75 transition-all duration-700"
            style={{
              transform: `scale(${zoomLevel}) rotate(${(panAngle - 120) / 10}deg)`,
              objectPosition: `${(panAngle / 240) * 100}% center`,
            }}
          />

          <span className="absolute top-4 left-4 bg-black/80 backdrop-blur-md px-3 py-1 rounded text-[9px] font-mono border border-sky-500/30 text-sky-400 tracking-wider flex items-center gap-1.5 z-10 shrink-0 select-none">
            <span>{currentProject.brandUsed.toUpperCase()} • {currentProject.year}</span>
          </span>

          <div className="absolute top-4 right-4 text-right bg-black/75 px-3 py-1.5 rounded-lg border border-[#001c3d] text-[8px] font-mono text-slate-400 space-y-0.5 select-none z-10">
            <div>SITE: <span className="text-white font-extrabold">{currentProject.clientName.toUpperCase()}</span></div>
            <div>AREA: <span className="text-sky-300 font-bold">{currentProject.areaCovered}</span></div>
            <div>DURATION: <span className="text-amber-400">{currentProject.duration}</span></div>
          </div>

          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
            <div className="w-24 h-[1px] bg-sky-200" />
            <div className="h-24 w-[1px] bg-sky-200 absolute" />
            <div className="w-6 h-6 border border-sky-200 rounded-full absolute" />
          </div>

          <div className="absolute bottom-4 left-4 right-4 sm:right-auto max-w-md bg-black/80 backdrop-blur-md p-3 rounded-xl border border-white/10 space-y-1 select-none z-10">
            <div className="text-[9px] text-[#F6AD55] font-black uppercase font-mono tracking-widest">
              {currentProject.industry} PROJECT
            </div>
            <div className="text-xs font-black block text-slate-100">{currentProject.hvacCapacity}</div>
            <div className="text-[10px] text-slate-400 leading-snug line-clamp-2">{currentProject.location}</div>
          </div>
        </div>

        <div className="bg-[#000a18]/70 border border-[#001c3d] p-4 rounded-2xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-slate-400">
            <div className="flex items-center gap-3">
              <Compass className="w-5 h-5 text-sky-400 shrink-0" />
              <div className="space-y-1">
                <span className="text-[9px] uppercase tracking-wider block">360° Camera Virtual Pan</span>
                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    min="0"
                    max="240"
                    value={panAngle}
                    onChange={(e) => setPanAngle(Number(e.target.value))}
                    className="w-32 accent-sky-400 cursor-ew-resize h-1"
                  />
                  <span className="text-white text-[10px] font-bold block w-8 font-sans">{panAngle}°</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Maximize2 className="w-4 h-4 text-sky-400 shrink-0" />
              <div className="space-y-1">
                <span className="text-[9px] uppercase tracking-wider block">Zoom Factor</span>
                <div className="flex items-center gap-2 bg-[#00132c] px-2.5 py-1 rounded-lg border border-[#001c3d]">
                  <button
                    onClick={() => setZoomLevel(Math.max(1, zoomLevel - 0.25))}
                    className="text-[#F6AD55] hover:text-white font-black text-xs px-1 cursor-pointer"
                  >
                    -
                  </button>
                  <span className="text-white text-[10px] font-bold w-10 text-center font-sans">
                    {zoomLevel.toFixed(2)}x
                  </span>
                  <button
                    onClick={() => setZoomLevel(Math.min(2, zoomLevel + 0.25))}
                    className="text-[#F6AD55] hover:text-white font-black text-xs px-1 cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                setPanAngle(120);
                setZoomLevel(1);
              }}
              className="bg-[#00132c] hover:bg-[#002045] p-2 rounded-xl border border-[#001c3d] text-slate-200 hover:text-white transition-all font-sans font-bold flex items-center gap-1 cursor-pointer"
              title="Reset Camera Parameters"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#001c3d] text-xs">
        <div className="space-y-1 text-center sm:text-left">
          <span className="text-emerald-400 font-extrabold flex items-center justify-center sm:justify-start gap-1">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            Symmetrical Deployment Verification
          </span>
          <p className="text-slate-400 text-xs">
            We generate continuous telemetry snapshots on large builds for remote operational clarity.
          </p>
        </div>

        <button
          onClick={onTriggerSurvey}
          className="bg-[#1960a3] hover:bg-sky-500 text-white font-extrabold px-6 py-3 rounded-xl transition-all w-full sm:w-auto text-center cursor-pointer shadow-lg hover:shadow-sky-500/10 flex items-center justify-center gap-1"
        >
          <span>Book Site Survey Verification</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
