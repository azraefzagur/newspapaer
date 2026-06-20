const fs = require('fs');
const path = require('path');

const cssFile = path.join(__dirname, 'css/egazete.css');
let content = fs.readFileSync(cssFile, 'utf8');

const regex = /\.egazete-hero-card,[\s\S]*?\{[\s\S]*?\}/;
const newCss = `.egazete-hero-card,
.egazete-compact-card,
.egazete-mini-card,
.egazete-news-card,
.egazete-feature-banner {
  cursor: pointer;
  pointer-events: auto;
  position: relative;
  z-index: 10;
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}`;

content = content.replace(regex, newCss);

fs.writeFileSync(cssFile, content);
console.log('egazete.css pointer-events and z-index patched.');
