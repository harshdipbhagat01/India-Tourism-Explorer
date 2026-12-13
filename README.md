# India Tourism Explorer

## Project Idea

**India Tourism Explorer** is an interactive, component-based web application built with React that helps travelers, students, and explorers discover diverse destinations across India in one organized, easy-to-browse platform.

### Core Vision
India offers an extraordinary range of travel experiences—from Himalayan hill stations and desert forts to tropical beaches, wildlife sanctuaries, ancient heritage monuments, and vibrant cultural cities. Often, travel information is scattered across cluttered blogs or static directories. This project brings curated information on **100 notable destinations across India's states and union territories** into a fast, responsive, and user-friendly interface.

### Key Concepts Behind the Application
* **Effortless Discovery:** Visitors can browse destinations visually or quickly narrow down options using keyword search, regional groupings (North, South, East, West, Central, and Northeast India), state/union territory filters, and travel categories (such as *Heritage*, *Hill Station*, *Beach & Coastal*, *Wildlife*, *Cultural & Spiritual*, and *Natural & Adventure*).
* **Structured Destination Insights:** Each destination features a dedicated detail view presenting essential travel context—including its state/union territory, primary travel category, concise overview, and visual highlights—so users can compare places at a glance.
* **Modular & Scalable Architecture:** Designed as a clean, self-contained React module backed by structured destination data, the application can function smoothly as a standalone showcase or integrate seamlessly into a larger existing React project, with room for future enhancements like saved wishlists, interactive maps, or itinerary planning.

## Features

- **Destination discovery** — Browse a curated list of places with descriptions, regions, categories, ratings, recommended seasons, trip durations, highlights, and photos.
- **Search and filters** — Search destination names and descriptions; filter by category, region, state or union territory, and saved places; sort by rating or name.
- **Destination details** — View a place's photo and travel information, explore related places in the same region, and open the trip planner.
- **Trip planning** — Enter dates, traveler details, transport preferences, lodging, and budget estimates. Trip plans are stored in the browser's local storage.
- **Login and signup demo** — Create a browser-local demo account, sign in, or use the password reset flow. Passwords are hashed with PBKDF2 in the browser; this is not a production authentication service.
- **Visual preferences** — Switch between dark and light themes.
- **Travel inspiration** — Browse a rotating hero, introductory content, experience cards, and contact information.
- **Responsive interface** — Layouts adapt to smaller screens.
- **Image fallback** — If a destination image cannot load, the app displays a generated fallback illustration.

## Requirements

- Node.js and npm
- A modern browser with JavaScript enabled

## Run locally

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal (usually `http://localhost:5173`). Open that URL in a browser.

## Build

Create a production build:

```bash
npm run build
```

Vite writes the generated site to `dist/`. The build uses a relative base path (`./`) for deployment under a subpath.

## Tech stack

- React 19
- React DOM 19
- Vite 5
- Native browser APIs, including `localStorage` and Web Crypto

## Project structure

```text
.
├── App.jsx                          # App state, destination data, and page composition
├── index.html                       # HTML document and app mount point
├── index.jsx                        # React entry point
├── styles.css                       # Application and responsive styles
├── components/
│   ├── ContactForm.jsx              # Contact section
│   ├── DestinationList.jsx          # Destination card
│   ├── DestinationsCard.jsx         # Destination grid
│   ├── DestinationsGrid.jsx         # Search, filters, and destination section
│   ├── ExperienceSection.jsx        # Travel experience cards
│   ├── Hero.jsx                     # Rotating hero carousel
│   ├── IntroSection.jsx             # Introductory content
│   ├── PlaceImage.jsx               # Image loading and fallback handling
│   ├── RegionHighlights.jsx         # Region selection
│   ├── SearchAndFilterBar.jsx       # Search, category, state, and sort controls
│   ├── TripPlanner.jsx              # Trip form and local save behavior
│   └── payment/
│       └── PaymentOptions.jsx        # Demo payment selection and preview
├── pages/
│   ├── DestinationDetail.jsx        # Destination detail view
│   └── Login.jsx                    # Login, signup, and password reset demo
└── utils/
    ├── filterDestinations.js        # Destination filtering and sorting
    ├── regions.js                   # State-to-region mapping
    ├── slugify.js                   # Slug helper
    └── validationDestinations.js    # Destination data validation helpers
```

## Browser storage and demo limitations

- Demo accounts are stored in this browser's `localStorage`. They are not shared across browsers or devices.
- Password reset does not verify email ownership. Use a real authentication backend and verified recovery flow before deploying an application that handles real accounts.
- Trip plans are saved only in the current browser. Clearing site data removes them.
- Favorites are held in app state and are not persisted between page reloads.
- Payment options are visual demonstrations only. No card or UPI payment is submitted, processed, or verified. The sample QR is not scannable; do not enter real payment credentials.
- Destination photos load from external image services and require an internet connection. If a remote image is unavailable, the generated fallback is shown.
- Contact and planning forms are demo interfaces; no backend service is configured to send contact requests or bookings.

## Deployment

Run `npm run build`, then host the contents of `dist/` on a static web server. Configure the host to serve `index.html` for the application route if client-side routes are added in the future.
