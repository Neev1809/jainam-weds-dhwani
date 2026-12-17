# Jainam and Dhwani

Run npm ci and npm run dev. The development server prints the four local links: panda (all events), falcon (Sangeet and wedding), dolphin (Phoolon ki Holi and wedding), and deer (wedding only).

Run node test.cjs to build and check each audience. Deploy with npm run build and publish dist. Vercel clean URLs serve one prefiltered HTML file per link. The home page and 404 contain no schedule. Anyone with a forwarded link can see its events. Keep the source repo private because events.cjs contains the complete schedule.
