# Yashvi & Megh wedding invitation (React + Vite)

## Run it
```
npm install
npm run dev        # opens a local preview
npm run build      # makes the finished site in the dist/ folder
npm run preview    # test the built site locally
```
Upload the contents of `dist/` to any host (Netlify, Vercel, GitHub Pages, your own server).

## Change things
- **Names, dates, venue, wording:** `src/data.js`
- **Photos:** put images in `src/assets/photos/` (jpg, png or webp). They appear in the
  "Pre-wedding shoot" carousel in file-name order. Any number works.
- **Music:** replace `src/assets/music.mp3` with your own mp3 (keep the same name).
- **Look and colours:** `src/styles.css`

## Notes
- Music tries to start when the page loads. Phones and many browsers block that, so it
  starts on the visitor's first touch, scroll or key press. The Play/Pause button always works.
- "Add to calendar" opens Google Calendar with the event filled in.
- Fonts load from Google Fonts. Without internet the page falls back to a plain serif font.
