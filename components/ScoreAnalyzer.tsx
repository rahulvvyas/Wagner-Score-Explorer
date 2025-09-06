import React, { useState, useRef, useEffect, useCallback } from 'react';
import { scoreAnalysisData } from '../data/scoreAnalysis';
import type { AnalysisPoint } from '../types';

const Explanation: React.FC<{ text: string }> = ({ text }) => {
  const [displayedText, setDisplayedText] = useState(text);
  const [key, setKey] = useState(0);

  useEffect(() => {
    setKey(prevKey => prevKey + 1);
    setDisplayedText(text);
  }, [text]);

  return (
    <div key={key} className="mt-6 p-6 bg-black/40 border border-gray-700/50 rounded-lg shadow-2xl min-h-[150px] animate-fade-in">
      <h3 className="text-2xl font-bold text-amber-300 mb-3">Analysis</h3>
      <p className="text-gray-200 leading-relaxed text-lg">{displayedText}</p>
    </div>
  );
};

const DraggablePin: React.FC<{ position: number }> = ({ position }) => (
  <div
    className="absolute top-0 bottom-0 w-1 bg-red-500/80 cursor-ew-resize select-none pointer-events-none"
    style={{ left: `${position}%` }}
  >
    <div className="absolute -top-2 -left-2.5 w-6 h-6 rounded-full bg-red-500 border-2 border-white shadow-lg flex items-center justify-center">
      <div className="w-2 h-2 rounded-full bg-white/50"></div>
    </div>
  </div>
);

interface ScoreAnalyzerProps {
  pinPosition: number;
  onPositionChange: (position: number) => void;
  onScrubStart: () => void;
  onScrubEnd: () => void;
}

export const ScoreAnalyzer: React.FC<ScoreAnalyzerProps> = ({ pinPosition, onPositionChange, onScrubStart, onScrubEnd }) => {
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [currentAnalysis, setCurrentAnalysis] = useState<string>('');
  const containerRef = useRef<HTMLDivElement>(null);

  const getAnalysisForPosition = (position: number): string => {
    const analysisPoint = scoreAnalysisData.find(point => position >= point.start && position <= point.end);
    return analysisPoint ? analysisPoint.description : 'Move the pin to begin analysis.';
  };
  
  const handleInteraction = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let newPosition = (x / rect.width) * 100;
    newPosition = Math.max(0, Math.min(100, newPosition)); // Clamp between 0 and 100
    onPositionChange(newPosition);
  }, [onPositionChange]);
  
  const stopDragging = useCallback(() => {
    if (isDragging) {
      setIsDragging(false);
      onScrubEnd();
    }
  }, [isDragging, onScrubEnd]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (isDragging) {
      handleInteraction(e.clientX);
    }
  }, [isDragging, handleInteraction]);

  const handleTouchMove = useCallback((e: TouchEvent) => {
    if (isDragging) {
      handleInteraction(e.touches[0].clientX);
    }
  }, [isDragging, handleInteraction]);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', stopDragging);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', stopDragging);
    } else {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', stopDragging);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', stopDragging);
    }
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', stopDragging);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', stopDragging);
    };
  }, [isDragging, handleMouseMove, stopDragging, handleTouchMove]);

  useEffect(() => {
    setCurrentAnalysis(getAnalysisForPosition(pinPosition));
  }, [pinPosition]);
  
  const startDragging = useCallback((clientX: number) => {
    onScrubStart();
    setIsDragging(true);
    handleInteraction(clientX);
  }, [handleInteraction, onScrubStart]);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    startDragging(e.clientX);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    startDragging(e.touches[0].clientX);
  };


  return (
    <div className="bg-black/60 backdrop-blur-md p-4 sm:p-6 rounded-lg shadow-xl border border-gray-700/50">
      <div
        ref={containerRef}
        className="relative w-full select-none cursor-ew-resize overflow-hidden rounded-md"
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
        role="slider"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pinPosition}
        aria-label="Score analysis scrubber"
        tabIndex={0}
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/e/e3/Richard_Wagner_-_Ride_of_the_Valkyries_-_piano_arrangement_by_Karl_Tausig.jpg"
          alt="Musical score of Wagner's Ride of the Valkyries"
          className="w-full h-auto pointer-events-none rounded-md"
        />
        <DraggablePin position={pinPosition} />
      </div>
      <Explanation text={currentAnalysis} />
    </div>
  );
};
