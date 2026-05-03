# Instagram Stories

A mobile-only Instagram Stories clone built with **Angular 21**, **Tailwind CSS v4**, and no external UI libraries.

## Screenshots

<div align="center">
  <img src="screenshots/stories-list.png" alt="Stories List" width="250" />
  &nbsp;&nbsp;
  <img src="screenshots/story-viewer.png" alt="Story Viewer" width="250" />
  &nbsp;&nbsp;
</div>


## Features

- Horizontally scrollable stories list with Instagram-style gradient rings
- Full-screen story viewer with per-story progress bars
- Auto-advances to the next story after **5 seconds**
- Tap the **left half** to go to the previous story, **right half** to go to the next
- Navigating past the first or last story closes the viewer
- Loading spinner while each image loads
- Story data loaded from `public/stories.json` — swap in any images by editing that file

## Tech Stack

- Angular 21 (standalone components, signals, `inject()`)
- Tailwind CSS v4 via PostCSS
- Vitest for unit tests

## Getting Started

```bash
npm install
npm start        # dev server → http://localhost:4200
```

Open in browser DevTools with a mobile viewport (e.g. 375px) for the intended experience.

## Other Commands

```bash
npm run build    # production build → dist/
npm test         # run unit tests
```

## Adding Your Own Stories

Edit `public/stories.json`:

```json
[
  { "id": 1, "username": "yourname", "imageUrl": "https://your-image-url.jpg" }
]
```
