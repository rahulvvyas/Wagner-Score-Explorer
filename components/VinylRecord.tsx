import React from 'react';

const VINYL_IMAGE_URL = 'https://upload.wikimedia.org/wikipedia/commons/9/98/Peter_Nicolai_Arbo_Valkyrien.jpg';

export const VinylRecord: React.FC = () => {
  return (
    <div className="my-4 sm:my-8 flex justify-center items-center" aria-hidden="true">
      <div className="w-full max-w-lg rounded-lg overflow-hidden shadow-2xl border-2 border-gray-700/60 transition-transform duration-500 ease-in-out hover:scale-105">
        <img
          src={VINYL_IMAGE_URL}
          alt="Album art for Wagner's Ride of the Valkyries"
          className="w-full h-auto pointer-events-none"
        />
      </div>
    </div>
  );
};