import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Download, Maximize2 } from 'lucide-react';
import { COMPANY } from '../config/company';
import { useDeckControls } from '../hooks/useDeckControls';
import { DECK_SLIDES } from './deck/DeckSlides';
import DeckControls from './deck/DeckControls';
import { generateCompanyProfilePdf } from '../utils/deckPdfGenerator';

export default function CompanyProfileDeck() {
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const {
    currentSlide,
    setCurrentSlide,
    isPlaying,
    togglePlay,
    isFullscreen,
    toggleFullscreen,
    containerRef,
    nextSlide,
    prevSlide,
  } = useDeckControls(DECK_SLIDES.length);

  const handleDownloadPdfPresentation = () => {
    setIsGeneratingPdf(true);
    try {
      generateCompanyProfilePdf();
    } catch (err) {
      console.error(err);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const activeSlide = DECK_SLIDES[currentSlide];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b pb-5 border-slate-200">
        <div>
          <span className="text-[#1960a3] font-bold tracking-widest text-xs uppercase font-mono block mb-1">
            OFFICIAL COMPANY PRESENTATION
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#002045] tracking-tight">
            {COMPANY.shortName} Profile
          </h3>
          <p className="text-xs text-slate-500 max-w-2xl mt-1 leading-relaxed">
            Browse through the verified company profile slides detailing our Authorized Daikin &amp; Voltas dealerships, client sectors, real engineering workflows, and on-site Gurugram portfolios.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            onClick={handleDownloadPdfPresentation}
            disabled={isGeneratingPdf}
            className="flex items-center gap-1.5 bg-[#1960a3] hover:bg-[#002045] disabled:bg-slate-300 text-white font-extrabold text-xs px-4 py-2.5 rounded-xl cursor-pointer shadow-sm transition-all uppercase tracking-wide"
          >
            <Download className="w-3.5 h-3.5" />
            {isGeneratingPdf ? 'Creating PDF...' : 'Download Deck (PDF)'}
          </button>
          <button
            onClick={toggleFullscreen}
            className="flex items-center gap-1.5 border border-slate-200 hover:bg-slate-50 text-[#002045] font-extrabold text-xs px-4 py-2.5 rounded-xl cursor-pointer transition-all uppercase tracking-wide"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            Full Screen View
          </button>
        </div>
      </div>

      <div
        ref={containerRef}
        id="presentation-container"
        tabIndex={0}
        className={`relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-slate-200 shadow-xl select-none focus:outline-none focus:ring-2 focus:ring-sky-400/50 ${
          isFullscreen ? 'fixed inset-0 z-[100] w-screen h-screen rounded-none border-none' : 'bg-[#061a33]'
        }`}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.3 }}
            className={`w-full h-full flex flex-col justify-between p-6 sm:p-12 ${
              activeSlide.theme === 'dark'
                ? 'bg-gradient-to-br from-[#061a33] via-[#0c2445] to-[#041122] text-white'
                : 'bg-gradient-to-br from-[#f8fafc] via-white to-[#f1f5f9] text-[#002045]'
            }`}
          >
            <div className="flex justify-between items-center text-xs border-b pb-3 border-slate-200/20">
              <span
                className={`font-mono font-bold tracking-widest uppercase ${
                  activeSlide.theme === 'dark' ? 'text-sky-400' : 'text-[#1960a3]'
                }`}
              >
                {activeSlide.category}
              </span>
              <span className="font-mono text-slate-400 font-bold">
                Slide {currentSlide + 1} / {DECK_SLIDES.length}
              </span>
            </div>

            <div className="flex-1 flex flex-col justify-center py-4">{activeSlide.content}</div>

            <div className="flex justify-between items-center text-[10px] font-mono border-t pt-3 border-slate-200/15">
              <span className={activeSlide.theme === 'dark' ? 'text-slate-400' : 'text-slate-500'}>
                {COMPANY.shortName.toUpperCase()}  •  AUTHORIZED DEALER
              </span>
              <span className="text-[#ff7c1a] font-bold">MOB: {COMPANY.phoneDisplay}</span>
            </div>
          </motion.div>
        </AnimatePresence>

        <DeckControls
          isPlaying={isPlaying}
          isFullscreen={isFullscreen}
          onPrev={prevSlide}
          onTogglePlay={togglePlay}
          onNext={nextSlide}
          onToggleFullscreen={toggleFullscreen}
        />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2 py-2">
        {DECK_SLIDES.map((sl, index) => (
          <button
            key={sl.id}
            onClick={() => setCurrentSlide(index)}
            className={`transition-all duration-300 rounded-lg p-1 text-center cursor-pointer ${
              currentSlide === index
                ? 'bg-[#1960a3] text-white font-bold scale-110 shadow-md ring-2 ring-sky-300'
                : 'bg-white hover:bg-slate-100 border border-slate-200 text-[#002045] text-[10px]'
            }`}
          >
            <span className="block px-2 text-[10px] uppercase font-mono font-black">{index + 1}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
