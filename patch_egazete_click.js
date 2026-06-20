const fs = require('fs');
const path = require('path');

const eGazeteFile = path.join(__dirname, 'js/components/eGazeteMode.js');
let content = fs.readFileSync(eGazeteFile, 'utf8');

// Replace the event listener part in renderDashboard
const oldListener = `    container.querySelectorAll("[data-egazete-article]").forEach((card) => {
      card.addEventListener("click", () => this.handleArticleOpen(card.dataset.egazeteArticle));
    });`;

const newListener = `    // Use event delegation for all clickable article cards to fix non-clickable issue
    // Ensure we don't attach multiple listeners if called again
    if (!this._hasDelegatedListener) {
      container.addEventListener("click", (e) => {
        // Prevent click if clicking a specific action button (e.g. share, bookmark)
        if (e.target.closest('button') && !e.target.closest('.egazete-hero-card, .egazete-compact-card, .egazete-mini-card, .egazete-news-card, .egazete-feature-banner')) {
          return;
        }
        
        const card = e.target.closest("[data-egazete-article]");
        if (card) {
          e.preventDefault();
          e.stopPropagation();
          this.handleArticleOpen(card.dataset.egazeteArticle);
        }
      });
      this._hasDelegatedListener = true;
    }`;

content = content.replace(oldListener, newListener);

// Also we need to fix handleArticleOpen
const oldHandler = `  handleArticleOpen(id) {
    const article = Array.isArray(this.getArticles())
      ? this.getArticles().find((item) => String(item.id) === String(id))
      : null;
    if (article) {
      this.onArticleAction("detail", id);
      return;
    }
    if (typeof window.showToast === "function") {
      window.showToast("Bu örnek e-gazete kartı yalnızca yerleşim önizlemesi için hazırlandı.", "info");
    }
  }`;

const newHandler = `  handleArticleOpen(id) {
    let article = Array.isArray(this.getArticles())
      ? this.getArticles().find((item) => String(item.id) === String(id))
      : null;
      
    // If not found in real articles, try to find it in this.news (mock data)
    if (!article && this.news) {
      const mockNews = this.news.find(item => String(item.id) === String(id));
      if (mockNews) {
        article = {
          id: mockNews.id,
          title: mockNews.title,
          summary: mockNews.summary || mockNews.description,
          description: mockNews.summary,
          content: mockNews.content || mockNews.summary,
          imageUrl: mockNews.image,
          category: mockNews.category,
          sourceProvider: "e-Gazete",
          publishedAt: new Date().toISOString()
        };
      }
    }

    if (article) {
      // Create a global fallback function if this.onArticleAction doesn't handle it
      if (typeof window.handleArticleAction === 'function') {
        window.handleArticleAction("detail", article);
      } else {
        this.onArticleAction("detail", id);
      }
      return;
    }
    
    if (typeof window.showToast === "function") {
      window.showToast("Bu haberin detayı bulunamadı.", "warning");
    } else {
      console.warn("articleId bulunamadı:", id);
    }
  }`;

content = content.replace(oldHandler, newHandler);

fs.writeFileSync(eGazeteFile, content);
console.log('eGazeteMode.js event delegation and handler patched.');
