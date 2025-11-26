import React, { useState } from 'react';

interface VibeInputProps {
  onSubmit: (vibe: string) => void;
  isLoading: boolean;
}

const PRESETS = [
  "Brutalist architecture, rain, and black coffee",
  "Italian coast sunset, 'La Dolce Vita' style",
  "Ancient forest, silence, and pine scent",
  "Tokyo at night, neon lights but calm"
];

export const VibeInput: React.FC<VibeInputProps> = ({ onSubmit, isLoading }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) onSubmit(input);
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-8">
      <form onSubmit={handleSubmit} className="relative group z-20">
        {/* Soft Glow behind input */}
        <div className="absolute -inset-2 bg-gradient-to-r from-stone-200 to-stone-300 rounded-full blur-xl opacity-40 group-hover:opacity-60 transition duration-700"></div>
        
        <div className="relative flex items-center bg-white/80 backdrop-blur-xl rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/50 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300">
          <div className="pl-6 text-stone-400">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
          </div>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
            placeholder="Describe the vibe..."
            className="w-full py-5 px-4 text-lg bg-transparent border-none focus:ring-0 text-stone-900 placeholder-stone-400 outline-none"
          />
          <div className="pr-2">
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="px-6 py-2.5 bg-stone-900 hover:bg-stone-800 text-white text-sm font-medium rounded-full transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-md"
            >
              {isLoading ? 'Thinking...' : 'Go'}
            </button>
          </div>
        </div>
      </form>

      <div className="flex flex-wrap justify-center gap-3">
        {PRESETS.map((preset) => (
          <button
            key={preset}
            onClick={() => setInput(preset)}
            className="px-4 py-2 text-xs font-medium text-stone-500 bg-stone-100 hover:bg-stone-200 hover:text-stone-800 rounded-full transition-colors border border-stone-200/50"
          >
            {preset}
          </button>
        ))}
      </div>
    </div>
  );
};