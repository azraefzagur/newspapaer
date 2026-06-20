const fs = require('fs');
const path = require('path');

const eGazeteFile = path.join(__dirname, 'js/components/eGazeteMode.js');
let content = fs.readFileSync(eGazeteFile, 'utf8');

// Replace card HTML generation to include role="button" and aria-label
content = content.replace(/<article class="egazete-hero-card" data-egazete-article="\$\{escapeHtml\(String\(item.id\)\)\}" tabindex="0">/g, '<article class="egazete-hero-card" data-egazete-article="${escapeHtml(String(item.id))}" tabindex="0" role="button" aria-label="${escapeHtml(item.title)}">');

content = content.replace(/<article class="egazete-compact-card" data-egazete-article="\$\{escapeHtml\(String\(item.id\)\)\}" tabindex="0">/g, '<article class="egazete-compact-card" data-egazete-article="${escapeHtml(String(item.id))}" tabindex="0" role="button" aria-label="${escapeHtml(item.title)}">');

content = content.replace(/<article class="egazete-mini-card" data-egazete-article="\$\{escapeHtml\(String\(item.id\)\)\}" tabindex="0">/g, '<article class="egazete-mini-card" data-egazete-article="${escapeHtml(String(item.id))}" tabindex="0" role="button" aria-label="${escapeHtml(item.title)}">');

content = content.replace(/<article class="egazete-news-card" data-egazete-article="\$\{escapeHtml\(String\(item.id\)\)\}" tabindex="0">/g, '<article class="egazete-news-card" data-egazete-article="${escapeHtml(String(item.id))}" tabindex="0" role="button" aria-label="${escapeHtml(item.title)}">');

content = content.replace(/<article class="egazete-feature-banner" data-egazete-article="\$\{escapeHtml\(String\(item.id\)\)\}" tabindex="0">/g, '<article class="egazete-feature-banner" data-egazete-article="${escapeHtml(String(item.id))}" tabindex="0" role="button" aria-label="${escapeHtml(item.title)}">');

// Add Keyboard event listener for accessibility
const oldListenerBlock = `    if (!this._hasDelegatedListener) {
      container.addEventListener("click", (e) => {`;

const newListenerBlock = `    if (!this._hasDelegatedListener) {
      container.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          const card = e.target.closest("[data-egazete-article]");
          if (card) {
            e.preventDefault();
            e.stopPropagation();
            this.handleArticleOpen(card.dataset.egazeteArticle);
          }
        }
      });
      container.addEventListener("click", (e) => {`;

content = content.replace(oldListenerBlock, newListenerBlock);

fs.writeFileSync(eGazeteFile, content);
console.log('eGazeteMode.js accessibility and roles patched.');
