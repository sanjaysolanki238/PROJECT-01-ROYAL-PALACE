# Royal Palace — Independent Wedding Invitation Website

**3D Palace Entrance & Imperial Chandelier Courtyard**

An independent, standalone React + Vite wedding invitation website created by **SPD Photography**.
This project uses the **Centralized Wedding Data Management System** (`src/data/weddingData.js`), so you can customize an entire client wedding website by editing **only one file**.

---

## Quick Start

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

---

## 1. Where to Edit Wedding Details

Open **`src/data/weddingData.js`** and edit the **`WEDDING_CONFIG`** object at the top:

- **Bride & Groom Names:** `brideFirstName`, `brideLastName`, `groomFirstName`, `groomLastName`
- **Parents' Names:** `brideParents`, `groomParents`
- **Wedding Date & Countdown Target:** `weddingDate`, `shortDateDisplay`, `weddingDateShort`, `festivalDates`, `targetDateIso`
- **Venue & Google Maps:** `weddingVenue`, `weddingVenueShort`, `directionsNote`, `googleMapsLink`
- **Wedding Hashtag & WhatsApp RSVP:** `weddingHashtag`, `whatsappNumber`, `whatsappButtonLabel`
- **Invitation Copy & Blessings:** `invitationMessage`, `familyHeading`, `eldersBlessing`, `sanskritShloka`, `mangalikPhrase`
- **Background Music:** `backgroundMusic` (`enabled`, `preset`: `'royal' | 'divine' | 'cinematic' | 'celebration'`, or provide `customAudioUrl` pointing to a custom audio file inside `public/audio/`, `title`, `volume`)

Changing any value in `src/data/weddingData.js` updates every section, header, monogram, event card, Google Maps button, WhatsApp RSVP link, countdown clock, browser tab title, and footer automatically.

> Note: This project has its **own independent `src/data/weddingData.js`**. Editing details here will never affect any other template project.

---

## 2. How to Replace Wedding Photos

All wedding photos are stored inside **`public/images/gour/`**:

- `bride.jpeg` — Bride portrait
- `groom.jpeg` — Groom portrait
- `couple-2.jpeg`, `couple-4.jpeg` — Couple introduction & hero photos
- `mata-pujan.jpeg`, `ganesh-pujan.jpeg` — Mata Pujan & Ganesh Pujan
- `haldi.jpeg` — Haldi Carnival
- `sangeet.jpeg` — Sangeet
- `baarat.jpeg` — Baraat Agman
- `pheres.jpeg` — Phere
- `reception.jpeg` — Reception

**Option A (Fastest):** Replace the `.jpeg` files in `public/images/gour/` using the exact same filenames.
**Option B (Custom Names/Paths):** Add new images into `public/images/...` and update the image paths in `WEDDING_CONFIG.bridePhoto`, `WEDDING_CONFIG.groomPhoto`, `WEDDING_CONFIG.couplePhotos`, `WEDDING_CONFIG.venuePhoto`, and inside `WEDDING_CONFIG.events`.

---

## 3. How to Update Event Information

Inside `src/data/weddingData.js`, edit **`WEDDING_CONFIG.events`**. Each item controls the full-width photo section, event popup dialog, RSVP toggle, date, time, location, and photo gallery:

```js
{
  id: 'haldi-carnival',
  day: 'Day One',
  date: '25 January 2027',
  shortDate: '25 Jan',
  title: 'Haldi Carnival',
  time: '2:00 PM',
  vibe: 'Sunlit Marigold Revelry',
  location: 'ParamShi Palace Marriage Garden',
  image: '/images/gour/haldi.jpeg',
  gallery: [{ src: '/images/gour/haldi.jpeg', title: '...', caption: '...' }],
  description: 'Sacred turmeric blessings...',
}
```

---

## 4. How to Create a New Wedding Website Using This Template

1. Copy this entire **`PROJECT-01-ROYAL-PALACE`** folder to a new folder for your client.
2. Open `src/data/weddingData.js` and update `WEDDING_CONFIG` with the new couple's details, events, WhatsApp number, and Google Maps link.
3. Replace the wedding photos inside `public/images/gour/` (or update their paths in `src/data/weddingData.js`).
4. Run `npm install` and `npm run dev` to preview, then `npm run build` to deploy.

---

## Project Structure
- `src/data/weddingData.js` — **Single source of truth** for all wedding details, events, and media
- `src/templates/Template01RoyalPalace.jsx` — Standalone template layout, typography & animations
- `src/components/SharedControls.jsx` — Event detail popup, photo viewer & audio/motion controls
- `src/hooks/useWeddingHooks.js` — Countdown timer, RSVP state & reduced-motion support
- `src/utils/weddingAudio.js` — Background music synthesizer & custom audio playback
- `public/images/gour/` — Original wedding photographs
