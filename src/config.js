/*
  RÉSUMÉ LINK — update your résumé WITHOUT rebuilding or redeploying the site.

  One-time setup
  1. Upload your résumé PDF to Google Drive.
  2. Right-click it → Share → General access: "Anyone with the link" (Viewer) → Copy link.
  3. Paste that link below, then build and deploy once.

  Every update after that
  In Google Drive, right-click the same file → File information → Manage versions
  → Upload new version. The link does not change, so every "Download résumé" button
  on the site immediately serves the new PDF. No code change, no Netlify deploy.
  (Do NOT upload it as a new file — a new file gets a new link.)

  Any other direct PDF link also works (e.g. a Dropbox link ending in ?dl=1, or a raw
  GitHub URL from a separate repository). Leave it empty to use the bundled
  public/Karthic-Raja-Resume.pdf instead.
*/
export const RESUME_SHARE_URL = 'https://drive.google.com/file/d/1b9OethF2XSuioiMeZu-fqDASRWlBmfLc/view?usp=sharing';

const RESUME_FALLBACK = './Karthic-Raja-Resume.pdf';

function driveFileId(url) {
  if (!/drive\.google\.com|docs\.google\.com/.test(url)) return null;
  const m = url.match(/\/d\/([\w-]{20,})/) || url.match(/[?&]id=([\w-]{20,})/);
  return m ? m[1] : null;
}

export function resolveResume(shareUrl = RESUME_SHARE_URL) {
  const url = shareUrl.trim();
  if (!url) return {download: RESUME_FALLBACK, view: RESUME_FALLBACK, remote: false};
  const id = driveFileId(url);
  if (id) {
    return {
      download: `https://drive.google.com/uc?export=download&id=${id}`,
      view: `https://drive.google.com/file/d/${id}/view`,
      remote: true,
    };
  }
  return {download: url, view: url, remote: true};
}

export const resume = resolveResume();

export const links = {
  github: 'https://github.com/Karthicrajamo',
  linkedin: 'https://in.linkedin.com/in/karthicraja2812',
  npm: 'https://www.npmjs.com/package/%40karthicraja/react-native-simple-table',
  tableRepo: 'https://github.com/Karthicrajamo/NPM_Table_Component',
};
