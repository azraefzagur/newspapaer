const fs = require('fs');
const path = require('path');

const cssFile = path.join(__dirname, 'css/egazete.css');
let content = fs.readFileSync(cssFile, 'utf8');

const additionalCss = `

/* Event pointer overrides as requested */
.egazete-hero-card *,
.egazete-compact-card *,
.egazete-mini-card *,
.egazete-news-card *,
.egazete-feature-banner * {
  pointer-events: auto;
}

.egazete-decoration,
.egazete-shadow,
.page-glow,
.paper-texture,
.newspaper-overlay,
.flip-shadow {
  pointer-events: none;
}

.source-icon,
[data-source-url] {
  cursor: pointer;
  pointer-events: auto;
  position: relative;
  z-index: 10;
}
`;

if (!content.includes('.egazete-decoration')) {
  fs.appendFileSync(cssFile, additionalCss);
}

const jsFile = path.join(__dirname, 'js/components/eGazeteMode.js');
let jsContent = fs.readFileSync(jsFile, 'utf8');

if (!jsContent.includes('sourceButton')) {
  const oldClick = `      container.addEventListener("click", (e) => {
        // Prevent click if clicking a specific action button (e.g. share, bookmark)
        if (e.target.closest('button') && !e.target.closest('.egazete-hero-card, .egazete-compact-card, .egazete-mini-card, .egazete-news-card, .egazete-feature-banner')) {
          return;
        }`;
        
  const newClick = `      container.addEventListener("click", (e) => {
        const sourceButton = e.target.closest('[data-source-url], .source-icon');
        if (sourceButton) {
          e.preventDefault();
          e.stopPropagation();
          const url = sourceButton.dataset.sourceUrl;
          if (url && typeof window.open === 'function') {
            window.open(url, '_blank', 'noopener,noreferrer');
          }
          return;
        }

        // Prevent click if clicking a specific action button (e.g. share, bookmark)
        if (e.target.closest('button') && !e.target.closest('.egazete-hero-card, .egazete-compact-card, .egazete-mini-card, .egazete-news-card, .egazete-feature-banner')) {
          // If it's a "Daha fazla içerik" button
          if (e.target.closest('.egazete-panel-more')) {
             if (typeof window.showToast === 'function') window.showToast("Bu kategori için tüm içerikler yakında eklenecek.", "info");
          }
          return;
        }`;
        
  jsContent = jsContent.replace(oldClick, newClick);
  fs.writeFileSync(jsFile, jsContent);
}

console.log('Final fixes for eGazete applied.');
