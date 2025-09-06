import React from 'react';

const VINYL_IMAGE_URL = 'https://i.scdn.co/image/ab67616d0000b273e4cb035914a8c109a1506b9b';

export const VinylRecord: React.FC = () => {
  return (
    <div className="my-4 sm:my-8 flex justify-center items-center" aria-hidden="true">
      <div className="w-full max-w-lg rounded-lg overflow-hidden shadow-2xl border-2 border-gray-700/60">
        <img
          src={VINYL_IMAGE_URL}
          alt="Album art for Wagner's Ride of the Valkyries"
          className="w-full h-auto pointer-events-none"
        />
      </div>
    </div>
  );
};
