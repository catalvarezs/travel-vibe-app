import React from 'react';

export const Hero: React.FC = () => {
  return (
    <div className="text-center mb-12 md:mb-16 pt-10">
      <h1 className="text-5xl md:text-7xl font-semibold text-stone-900 tracking-tight mb-6">
        Design your journey.
      </h1>
      <p className="text-lg md:text-xl text-stone-500 max-w-xl mx-auto font-normal leading-relaxed">
        Describe the vibe, find the place.
      </p>
    </div>
  );
};