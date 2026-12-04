# Karthic Raja · engineering portfolio

React + Vite portfolio, deployed on Netlify (`netlify.toml`: build `npm run build`, publish `dist`).

## Update the résumé without redeploying
1. Upload the PDF to Google Drive, share it as "Anyone with the link" (Viewer) and copy the link.
2. Paste the link into `RESUME_SHARE_URL` in `src/config.js`, then build and deploy **once**.
3. From then on, replace the file in Drive with right-click → File information → **Manage versions → Upload new version**. The link stays the same, so every résumé button on the site serves the new PDF immediately.

Leave `RESUME_SHARE_URL` empty to use the bundled `public/Karthic-Raja-Resume.pdf`.

## Edit and build
1. `npm ci`, then `npm run dev`.
2. Content (projects, jobs, snapshot, principles) is in `src/data.js`; links and the résumé setting are in `src/config.js`; layout in `src/main.jsx`; styles in `src/style.css`.
3. `npm run build` refreshes `dist/`.
