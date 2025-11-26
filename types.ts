// types.ts

export interface Activity {
  name: string;
  description: string;
}

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Destination {
  city: string;
  country: string;
  coordinates: Coordinates;
  matchScore: number; // 0-100
  reasoning: string; // Why this fits the vibe
  vibeTags: string[];
  activities: Activity[];
  imagePrompt: string; // Visual description in English for image generation
}

export interface VibeResponse {
  destinations: Destination[];
  summary: string; // A poetic summary of the vibe analyzed
}

export enum AppState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}