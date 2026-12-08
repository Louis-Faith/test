# Kondwani & Fortune — A Love Story in Chapters

A fresh, responsive wedding website concept with a layered photo-deck slideshow and chapter-based navigation.

## What's new
- Chapter navigation: vertical numbered navigation on desktop and a compact bottom navigation on mobile.
- Interactive photo deck: overlapping photo cards, tap-to-bring-forward behaviour, arrows and progress.
- New midnight-blue, warm-paper and champagne visual direction.
- Countdown to 26 December 2026.
- Wedding ceremony and reception details with directions.
- RSVP and guest-wishes forms, ready to connect to Supabase.
- Floating music player with play/pause, next, previous and repeat controls.

## Preview
Open `index.html` in a browser, or run a local server from this folder:
`python -m http.server 8000`

## Add the music
Create/add these files inside `music/` (the audio files are not included in this ZIP):
- `Running-Mate-Onesimus.mp3`
- `Heaven-Baby-Ayra-Starr.mp3`
- `Third-Song.mp3`

The player is configured in `config.js`. You can change the track titles and filenames there. The music player has repeat, pause/play, next and previous controls. Browsers require a visitor to press Play before audio can begin.

## Activate RSVP and wishes
The forms are ready for Supabase:
1. Create a Supabase project.
2. Run your existing `supabase/schema.sql` in the Supabase SQL Editor.
3. Put your project URL and anon/publishable key in `config.js`.
4. Never put a Supabase service-role key in browser code.

Until configured, the form will explain that Supabase needs to be connected. The uploaded website's original schema can be copied into this project's `supabase/` folder if you want to retain the exact existing backend setup.

## Deployment
This is a static site with no build step. Upload the contents of this folder to Cloudflare Pages or any static hosting provider.
