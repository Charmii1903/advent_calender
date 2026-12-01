# A Little Christmas Magic — Advent Calendar

A React + Vite Christmas Advent Calendar with a rose townhouse theme, 25 daily surprises, animated windows, responsive layout, date unlocking, and local progress storage.

## Run locally
1. Install Node.js (LTS).
2. Extract this folder.
3. Open the folder in VS Code.
4. Run `npm install`.
5. Run `npm run dev`.
6. Open the localhost URL shown in the terminal.

## Build for deployment
Run `npm run build`. The production site is generated in `dist/`. Deploy the `dist` folder to Vercel, Netlify, or another static host.

## Personalise the calendar
Edit `src/data/personalContent.js`. Replace sample text, names, memories, questions, compliments and bucket-list entries with your own content. Add your media to `public/media/` and reference it with paths such as `/media/our-photo.jpg`.

## Calendar settings
Edit `src/data/settings.js`:
- `testMode: true` allows every door to open during development.
- Set `testMode: false` before sharing to enable December 1–25 unlocking.
- `year` controls the calendar year.
- `recipientName` and `senderName` customise the greeting.

## Progress
Opened doors and selected game progress are stored in the visitor's browser using localStorage. Progress does not sync between different devices or browsers.

## Music
Add a royalty-free or personally owned audio file to `public/media/christmas.mp3`, then use the music button. Browser autoplay is intentionally not used; visitors must start music themselves.

## Notes
This project uses placeholder personal content. Replace it before sharing. The map day is a stylised memory-map panel; it does not require a third-party map API.