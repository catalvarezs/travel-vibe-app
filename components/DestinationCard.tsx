import React, { useState } from 'react';
import { Destination } from '../types';

interface DestinationCardProps {
  destination: Destination;
  index: number;
}

export const DestinationCard: React.FC<DestinationCardProps> = ({ destination, index }) => {
  const [viewMode, setViewMode] = useState<'photo' | 'map'>('photo');
  
  // Construct a dynamic image URL using the specific image prompt from Gemini.
  // We use pollinations.ai for instant, high-quality, free AI image generation via URL.
  // We append style keywords to ensure the "Minimalist/Traveler" aesthetic.
  const seed = 42 + index; // Consistent seed for same results if re-rendered
  const encodedPrompt = encodeURIComponent(
    `${destination.imagePrompt}, architectural photography, 8k, soft lighting, minimalism, award winning photography`
  );
  const imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=800&height=800&nologo=true&seed=${seed}`;
  
  // Construct Deep Links
  const flightQuery = encodeURIComponent(`flights to ${destination.city}, ${destination.country}`);
  const flightsUrl = `https://www.google.com/travel/flights?q=${flightQuery}`;
  
  const mapQuery = encodeURIComponent(`${destination.city}, ${destination.country}`);
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

  // Simple embed URL for map
  const mapEmbedUrl = `https://maps.google.com/maps?q=${mapQuery}&t=&z=13&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="group bg-white rounded-3xl overflow-hidden shadow-[0_2px_20px_rgb(0,0,0,0.04)] hover:shadow-[0_12px_40px_rgb(0,0,0,0.08)] transition-all duration-500 border border-stone-100 flex flex-col h-full relative">
      
      {/* Top Toggle (Segmented Control) */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 bg-white/90 backdrop-blur-md p-1 rounded-full shadow-sm border border-stone-200/50 flex">
        <button 
          onClick={() => setViewMode('photo')}
          className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase transition-all ${viewMode === 'photo' ? 'bg-stone-900 text-white shadow-sm' : 'text-stone-400 hover:text-stone-600'}`}
        >
          Vibe
        </button>
        <button 
          onClick={() => setViewMode('map')}
          className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase transition-all ${viewMode === 'map' ? 'bg-stone-900 text-white shadow-sm' : 'text-stone-400 hover:text-stone-600'}`}
        >
          Map
        </button>
      </div>

      {/* Match Score Badge */}
      <div className="absolute top-4 right-4 z-20 bg-white/90 backdrop-blur-md text-stone-900 px-3 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase shadow-sm border border-stone-100">
        {destination.matchScore}% Match
      </div>

      {/* Media Area */}
      <div className="h-72 overflow-hidden relative bg-stone-100">
        <div className={`absolute inset-0 transition-opacity duration-500 ${viewMode === 'photo' ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}>
          <img
            src={imageUrl}
            alt={destination.city}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />
        </div>
        
        <div className={`absolute inset-0 transition-opacity duration-500 ${viewMode === 'map' ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}>
           <iframe 
             width="100%" 
             height="100%" 
             frameBorder="0" 
             scrolling="no" 
             marginHeight={0} 
             marginWidth={0} 
             title={`Map of ${destination.city}`}
             src={mapEmbedUrl}
             className="grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
           ></iframe>
        </div>
      </div>
      
      {/* Content Area */}
      <div className="p-8 flex flex-col flex-grow relative">
        <div className="mb-6">
          <div className="flex justify-between items-baseline mb-1">
            <h3 className="text-2xl font-semibold text-stone-900 tracking-tight">{destination.city}</h3>
            <span className="text-xs font-medium text-stone-400 uppercase tracking-widest">{destination.country}</span>
          </div>
          <div className="w-10 h-0.5 bg-stone-900 mt-2 mb-4 opacity-10"></div>
          {/* Unificado a Sans-Serif: Fuente más ligera y color suave para elegancia sin cambiar de familia */}
          <p className="text-lg font-light text-stone-600 leading-relaxed">
            "{destination.reasoning}"
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-8">
          {destination.vibeTags.slice(0, 3).map((tag) => (
            <span key={tag} className="text-[10px] font-semibold text-stone-400 border border-stone-200 px-2 py-1 rounded-md uppercase tracking-wide">
              {tag}
            </span>
          ))}
        </div>

        {/* Activities List */}
        <div className="mb-8">
          <h4 className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-4">Curated Moments</h4>
          <ul className="space-y-3">
            {destination.activities.slice(0, 2).map((act, i) => (
              <li key={i} className="group/item flex items-start text-sm text-stone-600">
                <span className="mr-3 text-stone-300 group-hover/item:text-stone-900 transition-colors duration-300">•</span>
                <span>
                  <span className="font-medium text-stone-800">{act.name}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Action Bar (Deep Links) */}
        <div className="mt-auto grid grid-cols-2 gap-3 pt-6 border-t border-stone-100">
          <a 
            href={flightsUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 py-3 rounded-xl bg-stone-50 hover:bg-blue-50 text-stone-600 hover:text-blue-600 transition-colors group/btn"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
            </svg>
            <span className="text-xs font-bold uppercase tracking-wider">Flights</span>
          </a>
          
          <a 
            href={mapsUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 py-3 rounded-xl bg-stone-50 hover:bg-green-50 text-stone-600 hover:text-green-600 transition-colors group/btn"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.159.69.159 1.006 0z" />
            </svg>
            <span className="text-xs font-bold uppercase tracking-wider">Explore</span>
          </a>
        </div>
      </div>
    </div>
  );
};