const fs = require('fs');

const appJsPath = 'js/app.js';
let content = fs.readFileSync(appJsPath, 'utf8');

const newRenderFn = `function renderArticleCardHtml(article) {
  const category = inferArticleCategory(article);
  const subcategory = inferArticleSubcategory({ ...article, category });
  const color = categoryColor(category);
  const score = articleInterestScore(article);
  const sourceUrl = article.sourceUrl || article.url || "";
  
  // Use localized title and summary based on UI language
  const localTitle = getLocalizedText(article, "title", article.title || "Başlıksız haber");
  const localSummary = getLocalizedText(article, "summary", article.summary || article.description || "");
  const noTextLabel = state.uiLanguage === "en" ? "Text unavailable." : "Metin bulunamadı.";

  const relatedSources = article.relatedSources || getSimilarArticles(article) || [];
  const relatedCount = relatedSources.length;
  
  let relatedSourcesHtml = "";
  if (relatedCount > 0) {
    const displayedSources = relatedSources.slice(0, 5);
    const hiddenCount = relatedCount > 5 ? relatedCount - 5 : 0;
    
    relatedSourcesHtml = \`
      <div style="display: flex; gap: 4px; align-items: center; margin-left: auto;">
        \${displayedSources.map(rs => {
          const rsUrl = rs.url || rs.sourceUrl || "";
          const rsName = rs.sourceName || rs.source || "Kaynak";
          return \\\`<div title="\\\${escapeHtml(rsName)}" style="width:20px; height:20px;">\\\${renderSourceLogoHtml(rs, rsUrl, rsName, 20)}</div>\\\`;
        }).join("")}
        \${hiddenCount > 0 ? \\\`<span style="font-size: 10px; font-weight: 700; color: #64748b; background: #f1f5f9; padding: 2px 4px; border-radius: 4px;">+\\\${hiddenCount}</span>\\\` : ""}
      </div>
    \`;
  }

  const categoryIcon = articleCategoryIcon(category);

  return \`
    <article class="news-card" style="--cat-color: \${color}">
      <div class="news-card-image-wrap">
        \${article.imageUrl ? \\\`
          <img class="news-card-image" src="\\\${escapeHtml(article.imageUrl)}" alt="Haber Görseli" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
          <div class="news-card-placeholder" style="display:none;">
            <i class="fa-solid \\\${categoryIcon}"></i>
          </div>
        \\\` : \\\`
          <div class="news-card-placeholder">
            <i class="fa-solid \\\${categoryIcon}"></i>
          </div>
        \\\`}
      </div>
      <div class="news-card-body">
        <div class="news-card-meta-row">
          <span class="news-chip" style="background: \${color}15; color: \${color};">\${escapeHtml(category)}</span>
          \${subcategory && subcategory !== 'Tümü' ? \\\`<span class="news-chip" style="background: #f1f5f9; color: #475569;">\\\${escapeHtml(subcategory)}</span>\\\` : ''}
          <span class="news-chip" style="background: #fff1f2; color: #e11d48; margin-left: auto;"><i class="fa-solid fa-fire" style="margin-right:4px;"></i>%\${score}</span>
        </div>
        <h3 class="news-card-title">
          <button type="button" class="title-link" data-action="detail" data-id="\${escapeHtml(String(article.id))}">\${escapeHtml(localTitle)}</button>
        </h3>
        <p class="news-card-summary">\${escapeHtml(article.contentSnippet || trimSummary(localSummary || noTextLabel, 150))}</p>
        <div class="news-card-footer">
          <div class="news-card-source-info">
            <div style="width:24px; height:24px;">\${renderSourceLogoHtml(article, sourceUrl, article.sourceName || article.source || "Kaynak", 24)}</div>
            <span style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100px;">\${escapeHtml(article.sourceName || article.source || "Kaynak yok")}</span>
            \${relatedSourcesHtml}
          </div>
          <div class="news-card-actions">
            <span><i class="fa-regular fa-clock" style="margin-right:4px;"></i>\${escapeHtml(article.readTime || "3 dk")}</span>
            <button type="button" class="news-card-btn \${article.bookmarked ? 'bookmarked' : ''}" data-action="bookmark" data-id="\${escapeHtml(String(article.id))}" title="Kaydet">
              <i class="\${article.bookmarked ? "fa-solid" : "fa-regular"} fa-bookmark"></i>
            </button>
            <div style="display:flex; gap:6px;">
               <a href="https://api.whatsapp.com/send?text=\${encodeURIComponent((article.title || '') + ' - ' + sourceUrl)}" target="_blank" rel="noopener noreferrer" class="news-card-btn" style="color: #25D366;" title="WhatsApp'ta Paylaş"><i class="fa-brands fa-whatsapp"></i></a>
            </div>
          </div>
        </div>
      </div>
    </article>
  \`;
}`;

const startIndex = content.indexOf('function renderArticleCardHtml(article) {');
const endIndex = content.indexOf('/* ============================', startIndex);
if (startIndex !== -1 && endIndex !== -1) {
  content = content.substring(0, startIndex) + newRenderFn + '\n' + content.substring(endIndex);
  fs.writeFileSync(appJsPath, content);
  console.log('Successfully replaced in app.js');
} else {
  console.log('Failed to find replace bounds in app.js');
}

const styleCssPath = 'css/style.css';
let styleContent = fs.readFileSync(styleCssPath, 'utf8');

const newStyles = `
/* ============================
   PERSONAL NEWS CARD REDESIGN
   ============================ */
.personal-article-grid {
  display: grid !important;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)) !important;
  gap: 24px !important;
  align-items: stretch !important;
  max-width: 1280px;
  margin: 0 auto;
}

.news-card {
  display: flex;
  flex-direction: column;
  background: #fff;
  border-radius: 22px;
  overflow: hidden;
  border: 1px solid rgba(120, 80, 40, 0.12);
  box-shadow: 0 12px 32px rgba(20, 20, 20, 0.06);
  min-width: 0;
  transition: transform .2s ease, box-shadow .2s ease;
  height: 100%;
}

.news-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 18px 44px rgba(20, 20, 20, 0.10);
}

.news-card-image-wrap {
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background: linear-gradient(135deg, #fff7ed, #f7eee7);
  position: relative;
  flex-shrink: 0;
}

.news-card-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.news-card-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.5rem;
  opacity: 0.6;
  background: linear-gradient(135deg, var(--cat-color, #785028) 10%, transparent 100%), #fdfbf7;
  color: var(--cat-color, #785028);
}

.news-card-body {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px;
  min-width: 0;
  flex: 1;
}

.news-card-meta-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
}

.news-chip {
  max-width: 100%;
  font-size: 11px;
  font-weight: 700;
  padding: 5px 10px;
  border-radius: 999px;
  white-space: nowrap;
  letter-spacing: 0.3px;
  text-transform: uppercase;
}

.news-card-title {
  font-size: clamp(18px, 1.4vw, 22px);
  line-height: 1.28;
  font-weight: 800;
  color: #111827;
  margin: 0;
  font-family: 'Playfair Display', serif;
}

.news-card-title .title-link {
  color: inherit;
  text-decoration: none;
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  text-align: left;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  transition: color 0.2s ease;
}

.news-card-title .title-link:hover {
  color: var(--cat-color, #a43f2f);
}

.news-card-summary {
  font-size: 14px;
  line-height: 1.5;
  color: #64748b;
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  font-family: 'Inter', sans-serif;
}

.news-card-footer {
  margin-top: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-top: 14px;
  border-top: 1px solid #f1f5f9;
}

.news-card-source-info {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 600;
  color: #475569;
}

.news-card-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 13px;
  color: #64748b;
}

.news-card-btn {
  background: none;
  border: none;
  cursor: pointer;
  color: #94a3b8;
  padding: 4px;
  border-radius: 50%;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
}

.news-card-btn:hover {
  background: #f1f5f9;
  color: #0f172a;
}

.news-card-btn.bookmarked {
  color: #d97706;
}

@media (max-width: 1024px) {
  .personal-article-grid {
    grid-template-columns: repeat(2, 1fr) !important;
  }
}

@media (max-width: 768px) {
  .personal-article-grid {
    grid-template-columns: 1fr !important;
    gap: 18px !important;
  }
  .news-card-body {
    padding: 16px;
  }
}
`;

if (!styleContent.includes('PERSONAL NEWS CARD REDESIGN')) {
  fs.appendFileSync(styleCssPath, '\\n' + newStyles);
  console.log('Appended successfully');
} else {
  console.log('Already there');
}
