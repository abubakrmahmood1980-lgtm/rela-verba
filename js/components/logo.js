// RELA / Verba — Union Jack Inspired Academic Logo & Vector Icon Library

export function renderRelaLogo(size = 46) {
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="RELA / Verba Logo" style="flex-shrink:0;">
      <defs>
        <linearGradient id="ukNavyGrad" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#012169"/>
          <stop offset="100%" stop-color="#0A3391"/>
        </linearGradient>
        <linearGradient id="ukRedGrad" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#C8102E"/>
          <stop offset="100%" stop-color="#E31837"/>
        </linearGradient>
        <clipPath id="shieldClip">
          <path d="M40 4L70 15V41C70 59.5 57.2 71.5 40 76C22.8 71.5 10 59.5 10 41V15L40 4Z"/>
        </clipPath>
      </defs>
      <!-- Outer Academic Crest Shield -->
      <path d="M40 4L70 15V41C70 59.5 57.2 71.5 40 76C22.8 71.5 10 59.5 10 41V15L40 4Z" fill="url(#ukNavyGrad)" stroke="#FFFFFF" stroke-width="2.5"/>
      <!-- Union Jack Diagonal & Cross Geometry Clipped to Shield -->
      <g clip-path="url(#shieldClip)">
        <!-- White diagonals -->
        <line x1="6" y1="8" x2="74" y2="72" stroke="#FFFFFF" stroke-width="11"/>
        <line x1="74" y1="8" x2="6" y2="72" stroke="#FFFFFF" stroke-width="11"/>
        <!-- Crimson diagonals -->
        <line x1="6" y1="8" x2="74" y2="72" stroke="url(#ukRedGrad)" stroke-width="5.2"/>
        <line x1="74" y1="8" x2="6" y2="72" stroke="url(#ukRedGrad)" stroke-width="5.2"/>
        <!-- White Saint George cross -->
        <rect x="33" y="4" width="14" height="72" fill="#FFFFFF"/>
        <rect x="8" y="33" width="64" height="14" fill="#FFFFFF"/>
        <!-- Crimson Saint George cross -->
        <rect x="36" y="4" width="8" height="72" fill="url(#ukRedGrad)"/>
        <rect x="8" y="36" width="64" height="8" fill="url(#ukRedGrad)"/>
        <!-- Dark Navy Center Medallion for Book + Verba Voice Wave -->
        <circle cx="40" cy="40" r="20" fill="#012169" stroke="#FFFFFF" stroke-width="2.4"/>
      </g>
      <!-- Open Academic Book + Soundwave (Verba) inside medallion -->
      <path d="M27 36C31 34 36 34.5 40 37.5C44 34.5 49 34 53 36V49C49 47.2 44 47.5 40 50.5C36 47.5 31 47.2 27 49V36Z" fill="#FFFFFF"/>
      <path d="M40 37.5V50.5" stroke="#012169" stroke-width="1.8"/>
      <!-- Red & Gold Voice Wave Arcs above book -->
      <path d="M33 30.5C35.2 28 37.5 27 40 27C42.5 27 44.8 28 47 30.5" stroke="#D4AF37" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M36 33.2C37.2 31.8 38.6 31.2 40 31.2C41.4 31.2 42.8 31.8 44 33.2" stroke="#C8102E" stroke-width="2.2" stroke-linecap="round"/>
      <!-- Outer Gold Trim Accent -->
      <path d="M40 4L70 15V41C70 59.5 57.2 71.5 40 76C22.8 71.5 10 59.5 10 41V15L40 4Z" stroke="#D4AF37" stroke-width="1.3" stroke-opacity="0.85"/>
    </svg>
  `;
}

const ICONS = {
  home: '<path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  video: '<rect x="2" y="5" width="15" height="14" rx="2"/><polygon points="23 7 17 12 23 17 23 7"/>',
  headphones: '<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',
  grammar: '<path d="M4 7V4h16v3"/><path d="M9 20h6"/><path d="M12 4v16"/>',
  vocab: '<path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>',
  mic: '<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/>',
  cards: '<rect x="2" y="6" width="16" height="12" rx="2"/><path d="M6 2h14a2 2 0 0 1 2 2v10"/>',
  dumbbell: '<path d="M6.5 6.5h11"/><path d="M6.5 17.5h11"/><path d="M3 10h3v4H3z"/><path d="M18 10h3v4h-3z"/><line x1="6" y1="12" x2="18" y2="12"/>',
  award: '<circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>',
  volume: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
  play: '<polygon points="5 3 19 12 5 21 5 3"/>',
  pause: '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>',
  search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
  moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
  sun: '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>',
  menu: '<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  unlock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>',
  star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  repeat: '<polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>',
  sparkles: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/><path d="M19 3l.8 2.2L22 6l-2.2.8L19 9l-.8-2.2L16 6l2.2-.8L19 3z"/>',
  arrowLeft: '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
  arrowRight: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
  stop: '<rect x="5" y="5" width="14" height="14" rx="2"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
  x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
};

export function icon(name, size = 18) {
  const path = ICONS[name] || ICONS.book;
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
}
