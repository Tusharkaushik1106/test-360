Test360

 It integrates [Pannellum](https://pannellum.org/) for panoramic image viewing, [Three.js](https://threejs.org/) (via A-Frame) for 360° video, and the [Google Street View API](https://developers.google.com/maps/documentation/javascript/streetview) for real-world location experiences.

## Features

- Browse monasteries and upcoming events
- View monastery details with:
  - **360° panoramic images** (Pannellum)
  - **360° video tours** (A-Frame/Three.js)
  - **Google Street View** integration
- Simple client-side login/profile (no real authentication)
- Data served via Next.js API routes from local JSON files

## Tech Stack

- [Next.js](https://nextjs.org/) (App Router)
- [React](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Pannellum](https://pannellum.org/) (panorama viewer)
- [A-Frame](https://aframe.io/) (Three.js-based 360° video)
- [Google Maps JavaScript API](https://developers.google.com/maps/documentation/javascript/streetview) (Street View)

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment:**
   - Add your Google Maps API key to `.env.local`:
     ```
     NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_api_key_here
     ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open [http://localhost:3000](http://localhost:3000) in your browser.**

## Project Structure

- `app/` – Next.js app pages and components
- `data/` – Local JSON data for monasteries and events
- `pages/api/` – API routes serving JSON data
- `public/monasteries/` – Static assets for panoramas/videos

## Adding 360° Content

- **Panorama:** Place a 2:1 equirectangular image in `public/monasteries/<id>/panorama.webp`
- **Video:** Place a 360° video in `public/monasteries/<id>/tour.mp4`
- **Street View:** Add `streetView` coordinates to the monastery JSON entry

## Credits

- [Pannellum](https://pannellum.org/)
- [A-Frame](https://aframe.io/) / [Three.js](https://threejs.org/)
- [Google Maps JavaScript API](https://developers.google.com/maps/documentation/javascript/streetview)

---

