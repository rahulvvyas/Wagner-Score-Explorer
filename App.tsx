import React, { useState } from 'react';
import { ScoreAnalyzer } from './components/ScoreAnalyzer';
import { VinylRecord } from './components/VinylRecord';

const App: React.FC = () => {
  const [pinPosition, setPinPosition] = useState<number>(5);

  return (
    <div 
      className="relative min-h-screen bg-gray-900 text-white font-serif bg-cover bg-center bg-fixed"
      style={{ backgroundImage: "url('https://upload.wikimedia.org/wikipedia/commons/1/1b/Peter_Nicolai_Arbo_-_The_Wild_Hunt_of_Odin.jpg')" }}
    >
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
            onPositionChange={setPinPosition}
          />
        </main>
        <footer className="w-full max-w-7xl text-center mt-12 text-gray-400 text-sm">
          <p>Click and drag the pin across the score to explore the musical analysis.</p>
          <p>&copy; 2024 Interactive Musicology. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;