
# RefillMap (Vite + Tailwind + React + Supabase + Leaflet)

## 1) Prerequisites
- Install Node.js LTS (v18+). You already have Node v22 and npm v10 — perfect.

## 2) Setup
```bash
npm install
cp .env.example .env
# put your Supabase URL and anon key in .env
```

## 3) Run
```bash
npm run dev
```
Open http://localhost:5173

## 4) Features
- Google Sign-in with Supabase (button in the left sidebar)
- Map with markers (Leaflet + OpenStreetMap)
- Add Fountain modal form
- Base44 API integration (list/create/update)
- Simple filters and details panel

## 5) Notes
- Markers load from Base44 Fountain entity.
- When adding, we include `created_by: user.email` (if logged in).
- You can change default center in `pages/Map.tsx`.
