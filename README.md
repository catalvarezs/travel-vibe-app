# TravelVibe

**Design your journey. Describe the vibe, find the place.**

travel-vibe-app flips the traditional search model. Instead of searching by location, users search by *feeling*, *aesthetic*, or *atmosphere*. The AI interprets these abstract emotions and maps them to real-world destinations.

## Features

*   **Vibe-Based Search:** Input abstract feelings like "Neon rain and sadness" or "Italian summer in the 90s".
*   **AI-Curated Destinations:** Uses Google Gemini 2.5 Flash to analyze sentiment and suggest 3 matching real-world locations.
*   **Dynamic Visuals:** Generates unique, high-quality images for every destination on-the-fly based on the vibe.
*   **Interactive Maps:** Toggle between the "Vibe" view and a real Google Map.
*   **Smart Planning:** Direct deep links to Google Flights and Google Maps for immediate action.
*   **Minimalist Design:** A polished, "Apple-style" clean interface using Tailwind CSS.

## 🛠 Tech Stack

*   **Frontend:** React 19, TypeScript
*   **Styling:** Tailwind CSS
*   **AI:** Google Gemini API (`gemini-2.5-flash`) with Structured Outputs (JSON Schema)
*   **Maps:** Google Maps Embed API
*   **Image Generation:** Pollinations.ai (Dynamic URL-based generation)

## How it Works

1.  **User Input:** The user describes a feeling.
2.  **AI Analysis:** Gemini analyzes the request, selects 3 cities, and generates a structured JSON response including a "match score", reasoning, and a specific visual prompt.
3.  **Visualization:** The app renders the destination cards. It passes the visual prompt to an image generation API to create the background photo instantly.
4.  **Action:** Users can explore the map or book flights directly via deep links.

## Architecture

This project follows a simplified **Clean Architecture**:
*   **`services/`**: Handles AI interaction and data schema.
*   **`components/`**: Pure UI components (VibeInput, DestinationCard).
*   **`types.ts`**: TypeScript definitions acting as the single source of truth.

