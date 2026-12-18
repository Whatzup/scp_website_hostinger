import React from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Minimize2, Pause, Play } from 'lucide-react';

interface DeckControlsProps {
  isPlaying: boolean;
  isFullscreen: boolean;
  onPrev: () => void;
  onTogglePlay: () => void;
  onNext: () => void;
  onToggleFullscreen: () => void;
}

export default function DeckControls({
  isPlaying,
  isFullscreen,
  onPrev,
  onTogglePlay,
  onNext,
  onToggleFullscreen,
}: DeckControlsProps) {
  return (
    <div className="absolute bottom-16 right-6 sm:right-12 z-10 flex items-center gap-2.5 bg-black/50 backdrop-blur-md px-3.5 py-2 rounded-xl text-white">
      <button
        onClick={onPrev}
        className="p-1 hover:text-sky-300 transition-colors cursor-pointer"
        title="Previous Slide (Left Arrow)"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        onClick={onTogglePlay}
        className="p-1 hover:text-sky-300 transition-colors cursor-pointer"
        title={isPlaying ? 'Pause Auto-Play' : 'Start Auto-Play'}
      >
        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
      </button>

      <button
        onClick={onNext}
        className="p-1 hover:text-sky-300 transition-colors cursor-pointer"
        title="Next Slide (Right Arrow / Spacebar)"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      <div className="w-px h-4 bg-slate-500/50" />

      <button
        onClick={onToggleFullscreen}
        className="p-1 hover:text-sky-300 transition-colors cursor-pointer"
        title={isFullscreen ? 'Exit Full Screen' : 'View Full Screen'}
      >
        {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
      </button>
    </div>
  );
}
