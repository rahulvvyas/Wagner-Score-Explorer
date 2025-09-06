import React, { useState, useRef, useEffect, useCallback } from 'react';
import { ScoreAnalyzer } from './components/ScoreAnalyzer';
import { VinylRecord } from './components/VinylRecord';
import { AudioControls } from './components/AudioControls';

const WAGNER_AUDIO_URL = 'https://upload.wikimedia.org/wikipedia/commons/2/22/Ride_of_the_Valkyries.mp3';
const EXCERPT_DURATION_SECONDS = 90; // We'll analyze the first 90 seconds.

const App: React.FC = () => {
  const [pinPosition, setPinPosition] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [isScrubbing, setIsScrubbing] = useState<boolean>(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Effect to handle play/pause functionality
  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(e => console.error("Playback failed:", e));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying]);

  const togglePlayPause = useCallback(() => {
    setIsPlaying(prev => !prev);
  }, []);

  // Handler for when the user drags the pin
  const handlePositionChange = useCallback((newPosition: number) => {
    setPinPosition(newPosition);
    if (audioRef.current) {
      const newTime = (newPosition / 100) * EXCERPT_DURATION_SECONDS;
      audioRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  }, []);

  // Handler for audio time updates
  const handleTimeUpdate = useCallback(() => {
    if (audioRef.current && !isScrubbing) {
      const newTime = audioRef.current.currentTime;
      setCurrentTime(newTime);
      setPinPosition((newTime / EXCERPT_DURATION_SECONDS) * 100);
      
      if (newTime >= EXCERPT_DURATION_SECONDS) {
        setIsPlaying(false);
        audioRef.current.currentTime = 0;
      }
    }
  }, [isScrubbing]);
  
  const handleScrubStart = useCallback(() => setIsScrubbing(true), []);
  const handleScrubEnd = useCallback(() => setIsScrubbing(false), []);

  return (
    <div 
      className="relative min-h-screen bg-gray-900 text-white font-serif bg-cover bg-center bg-fixed"
      style={{ backgroundImage: "url('https://upload.wikimedia.org/wikipedia/commons/1/1b/Peter_Nicolai_Arbo_-_The_Wild_Hunt_of_Odin.jpg')" }}
    >
      <audio 
        ref={audioRef} 
        src={WAGNER_AUDIO_URL}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={() => {
            if (audioRef.current) {
                // You could set duration from metadata here if not fixed
            }
        }}
      />
      <div className="absolute inset-0 bg-black/70 backdrop-brightness-50"></div>
      <div className="relative z-10 p-4 sm:p-8 flex flex-col items-center min-h-screen">
        <header className="w-full max-w-7xl text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-wider text-amber-300 drop-shadow-lg">Ride of the Valkyries</h1>
          <p className="text-lg sm:text-xl text-gray-300 mt-2">An Interactive Score Analysis</p>
          <p className="text-md text-gray-400 mt-1">By Richard Wagner</p>
        </header>

        <VinylRecord />

        <main className="w-full max-w-7xl flex-grow">
          <ScoreAnalyzer 
            pinPosition={pinPosition}
            onPositionChange={handlePositionChange}
            onScrubStart={handleScrubStart}
            onScrubEnd={handleScrubEnd}
          />
           <AudioControls
            isPlaying={isPlaying}
            onTogglePlay={togglePlayPause}
            currentTime={currentTime}
            duration={EXCERPT_DURATION_SECONDS}
          />
        </main>
        <footer className="w-full max-w-7xl text-center mt-12 text-gray-400 text-sm">
          <p>Click play or drag the pin across the score to explore the musical analysis.</p>
          <p>&copy; 2024 Interactive Musicology. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;