import React, { useState } from 'react';
import { Hero } from './components/Hero';
import { VibeInput } from './components/VibeInput';
import { DestinationCard } from './components/DestinationCard';
import { fetchDestinationsByVibe } from './services/gemini';
import { AppState, VibeResponse } from './types';

export default function App() {
  const [state, setState] = useState<AppState>(AppState.IDLE);
  const [data, setData] = useState<VibeResponse | null>(null);

  const handleVibeSubmit = async (vibe: string) => {
    setState(AppState.LOADING);
    setData(null);

    try {
      const result = await fetchDestinationsByVibe(vibe);
      setData(result);
      setState(AppState.SUCCESS);
    } catch (e) {
      console.error(e);
      setState(AppState.ERROR);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-stone-50">
      
      {/* Subtle top decoration */}
      <div className="absolute top-0 inset-x-0 h-96 bg-gradient-to-b from-white to-transparent pointer-events-none z-0 opacity-50"></div>

      <main className="relative z-10 container mx-auto px-6 py-12 md:py-24 max-w-7xl flex-grow">
        
        <div className="max-w-4xl mx-auto">
          <Hero />
          
          <div className="mb-24">
            <VibeInput onSubmit={handleVibeSubmit} isLoading={state === AppState.LOADING} />
          </div>
        </div>

        {state === AppState.ERROR && (
          <div className="text-center p-8 bg-white border border-red-100 rounded-2xl shadow-sm max-w-xl mx-auto animate-fade-in-up">
            <p className="text-stone-800 font-medium">Connection interrupted.</p>
            <p className="text-stone-400 text-sm mt-1">Please try a different description.</p>
          </div>
        )}

        {state === AppState.SUCCESS && data && (
          <div className="animate-fade-in-up space-y-16">
            <div className="text-center">
              <span className="inline-block py-1 px-3 rounded-full bg-stone-100 text-[10px] font-bold tracking-widest uppercase text-stone-500 mb-4">
                Vibe Analysis
              </span>
              {/* Tipografía unificada: Inter, Medium Weight, Tight Tracking */}
              <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-stone-900 leading-tight max-w-3xl mx-auto">
                "{data.summary}"
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-10">
              {data.destinations.map((dest, i) => (
                <DestinationCard key={i} destination={dest} index={i} />
              ))}
            </div>
            
            <div className="text-center pt-10">
               <button 
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="group inline-flex items-center gap-2 text-stone-400 hover:text-stone-900 transition-colors text-xs font-bold uppercase tracking-widest"
               >
                 <span>Start New Search</span>
                 <svg className="w-4 h-4 transform group-hover:-translate-y-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                 </svg>
               </button>
            </div>
          </div>
        )}
      </main>
      
      <footer className="py-8 text-center text-stone-400 text-xs tracking-wider uppercase border-t border-stone-100 mt-auto">
        <p>VibeQuest • Designed with Gemini 2.5</p>
      </footer>
    </div>
  );
}