function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function stripHtml(value = "") {
  return String(value).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function clampText(value = "", max = 170) {
  const clean = stripHtml(value);
  if (clean.length <= max) return clean;
  return clean.slice(0, max).replace(/\s+\S*$/, "") + "...";
}

function formatDate(date = new Date()) {
  return new Intl.DateTimeFormat("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    weekday: "long"
  }).format(date);
}

function issueNumber(date = new Date()) {
  const start = new Date(date.getFullYear(), 0, 0);
  const day = Math.floor((date - start) / 86400000);
  return String(date.getFullYear()).slice(2) + String(day).padStart(3, "0");
}

function getWeatherLabel() {
  try {
    const raw = localStorage.getItem("smart_newspaper_weather");
    if (!raw) return "Parçalı bulutlu · 22°C";
    const weather = JSON.parse(raw);
    const city = weather.city ? `${weather.city} · ` : "";
    const temp = weather.temp != null ? `${weather.temp}°C` : "22°C";
    const labels = {
      Clear: "Açık",
      Clouds: "Bulutlu",
      Rain: "Yağışlı",
      Snow: "Karlı",
      Thunderstorm: "Fırtınalı",
      Mist: "Sisli",
      Fog: "Sisli",
      Haze: "Puslu"
    };
    return `${city}${labels[weather.main] || "Parçalı bulutlu"} · ${temp}`;
  } catch {
    return "Parçalı bulutlu · 22°C";
  }
}

function articleImage(article, index = 0) {
  const fromArticle = article?.imageUrl || article?.image || article?.urlToImage || "";
  if (fromArticle) return fromArticle;
  const fallback = [
    "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80"
  ];
  return fallback[index % fallback.length];
}

const SAMPLE_NEWS = [
  {
    category: "Gündem",
    title: "Yeni düzenleme mecliste kabul edildi",
    summary: "Kamu hizmetlerinde sadeleşme sağlayacak düzenleme için uygulama takvimi ve geçiş adımları duyuruldu.",
    meta: "Sayfa 3 · 4 dk okuma"
  },
  {
    category: "Teknoloji",
    title: "Uzay görevlerinde yeni dönem başladı",
    summary: "Yeni nesil görev planları, gözlem verilerinin daha hızlı işlenmesine ve araştırma takvimlerinin kısalmasına odaklanıyor.",
    meta: "Sayfa 8 · 5 dk okuma"
  },
  {
    category: "Ekonomi",
    title: "Piyasalar güne dengeli başladı",
    summary: "Küresel veri akışı ve iç talep beklentileri, günün ilk işlemlerinde temkinli bir görünüm oluşturdu.",
    meta: "Sayfa 5 · 3 dk okuma"
  },
  {
    category: "Sağlık",
    title: "Uzmanlardan mevsim geçişi uyarısı",
    summary: "Koruyucu alışkanlıklar, düzenli uyku ve dengeli beslenmenin günlük dayanıklılık üzerindeki etkisi vurgulandı.",
    meta: "Sayfa 11 · 4 dk okuma"
  },
  {
    category: "Dünya",
    title: "Küresel iklim toplantısında yeni başlıklar",
    summary: "Enerji verimliliği, şehir planlaması ve çevresel izleme sistemleri gündemin öne çıkan maddeleri arasında yer aldı.",
    meta: "Sayfa 7 · 6 dk okuma"
  },
  {
    category: "Kültür",
    title: "Festival programı açıklandı",
    summary: "Kent genelindeki etkinlikler, sergiler ve açık hava gösterimleri için kapsamlı bir takvim paylaşıldı.",
    meta: "Sayfa 14 · 4 dk okuma"
  },
  {
    category: "Bilim",
    title: "Araştırmalarda veri paylaşımı hızlanıyor",
    summary: "Yeni dijital arşivler, araştırma ekiplerinin bulgulara daha erken erişmesini sağlayacak şekilde düzenleniyor.",
    meta: "Sayfa 9 · 5 dk okuma"
  },
  {
    category: "Yaşam",
    title: "Kent içi ulaşımda yeni planlama dönemi",
    summary: "Yaya alanları, bisiklet hatları ve toplu taşıma bağlantıları daha bütünlüklü bir modelle ele alınıyor.",
    meta: "Sayfa 12 · 3 dk okuma"
  },
  {
    category: "Eğitim",
    title: "Dijital öğrenme araçları yaygınlaşıyor",
    summary: "Sınıf içi destek sistemleri, ölçme değerlendirme süreçlerini daha görünür ve takip edilebilir hale getiriyor.",
    meta: "Sayfa 10 · 4 dk okuma"
  },
  {
    category: "Çevre",
    title: "Yeşil dönüşüm projeleri genişliyor",
    summary: "Yerel ölçekte başlatılan verimlilik programları, enerji tüketimini düşürmeyi ve atık yönetimini iyileştirmeyi hedefliyor.",
    meta: "Sayfa 15 · 5 dk okuma"
  }
];

function buildNewsData(articles = []) {
  return SAMPLE_NEWS.map((item, index) => ({
    ...item,
    id: articles[index]?.id || `egazete-placeholder-${index}`,
    image: articleImage(articles[index], index)
  }));
}

function readingTime(news) {
  const words = news.reduce((sum, item) => sum + `${item.title} ${item.summary}`.split(/\s+/).length, 0);
  return Math.max(6, Math.round(words / 110));
}

function iconForCategory(category = "") {
  const key = category.toLocaleLowerCase("tr-TR");
  if (key.includes("teknoloji")) return "fa-microchip";
  if (key.includes("bilim")) return "fa-atom";
  if (key.includes("kültür")) return "fa-masks-theater";
  if (key.includes("ekonomi")) return "fa-chart-line";
  if (key.includes("sağlık")) return "fa-heart-pulse";
  if (key.includes("çevre")) return "fa-seedling";
  if (key.includes("dünya")) return "fa-globe";
  if (key.includes("eğitim")) return "fa-graduation-cap";
  return "fa-newspaper";
}

function uniqueCategories(news) {
  return ["Anasayfa", ...new Set(news.map((item) => item.category))].slice(0, 8);
}

export class EGazeteMode {
  constructor(options = {}) {
    this.getArticles = options.getArticles || (() => []);
    this.getProfile = options.getProfile || (() => ({}));
    this.onArticleAction = options.onArticleAction || (() => {});
    this.container = null;
    this.news = [];
  }

  open() {
    if (typeof window.showPage === "function") window.showPage("egazete");
    const target = document.getElementById("egazete-dashboard-section") || this.container;
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  close() {
    if (typeof window.showPage === "function") window.showPage("feed");
  }

  renderDashboard(container) {
    if (!container) return;
    this.container = container;
    const sourceArticles = Array.isArray(this.getArticles()) ? this.getArticles() : [];
    this.news = buildNewsData(sourceArticles);
    const activeCategories = uniqueCategories(this.news);
    const hero = this.news[0];
    const side = this.news.slice(1, 3);
    const highlights = this.news.slice(2, 6);
    const science = this.news.filter((item) => ["Teknoloji", "Bilim", "Çevre", "Eğitim"].includes(item.category)).slice(0, 6);
    const culture = this.news.filter((item) => ["Kültür", "Yaşam", "Sağlık", "Dünya"].includes(item.category)).slice(0, 5);
    const readMinutes = readingTime(this.news);

    container.innerHTML = `
      <section class="egazete-mode" aria-label="Modern E-Gazete Modu">
        ${this.renderHeader(readMinutes)}
        ${this.renderTabs(activeCategories)}
        <div class="egazete-layout">
          ${this.renderMainPanel(hero, side, highlights)}
          ${this.renderCategoryPanel({
            title: "Bilim ve Teknoloji",
            kicker: "Araştırma · Dijital Dönüşüm",
            icon: "fa-atom",
            tone: "indigo",
            articles: science
          })}
          ${this.renderCategoryPanel({
            title: "Kültür ve Yaşam",
            kicker: "Kent · Etkinlik · Toplum",
            icon: "fa-masks-theater",
            tone: "violet",
            articles: culture,
            banner: true
          })}
        </div>
        <div class="egazete-more-strip">
          <div>
            <span>Sonraki sayılar</span>
            <strong>Arşiv ve seçki görünümü hazırlanıyor</strong>
          </div>
          <button type="button" id="egazete-print-cta">
            <i class="fa-solid fa-file-arrow-down"></i>
            PDF al
          </button>
        </div>
      </section>
    `;

    const newspaperRoot = container;
    
    if (newspaperRoot && !newspaperRoot.dataset.clickBound) {
      newspaperRoot.dataset.clickBound = 'true';
      console.log("E-Gazete interaktif tıklama sistemi (v3) aktif edildi.");

      newspaperRoot.addEventListener('click', (event) => {
        const sourceButton = event.target.closest('[data-source-url], .source-icon');
        if (sourceButton) {
          event.preventDefault();
          event.stopPropagation();
          const url = sourceButton.dataset.sourceUrl;
          const articleId = sourceButton.dataset.articleId || sourceButton.dataset.egazeteArticle;
          if (url && typeof window.open === 'function') {
            window.open(url, '_blank', 'noopener,noreferrer');
          }
          return;
        }

        // Prevent panel more button from erroring
        if (event.target.closest('.egazete-panel-more')) {
           if (typeof window.showToast === 'function') window.showToast("Bu kategori için tüm içerikler yakında eklenecek.", "info");
           return;
        }

        const articleCard = event.target.closest('[data-article-id], [data-egazete-article], .egazete-news-card, .newspaper-article-card');
        if (!articleCard) return;

        event.preventDefault();
        
        const articleId = articleCard.dataset.articleId || articleCard.dataset.egazeteArticle;
        if (!articleId) return;

        this.handleArticleOpen(articleId);
      });

      newspaperRoot.addEventListener('keydown', (event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        const articleCard = event.target.closest('[data-article-id], [data-egazete-article], .egazete-news-card, .newspaper-article-card');
        if (!articleCard) return;
        event.preventDefault();
        const articleId = articleCard.dataset.articleId || articleCard.dataset.egazeteArticle;
        if (articleId) {
          this.handleArticleOpen(articleId);
        }
      });
    }
    container.querySelector("#egazete-print-cta")?.addEventListener("click", () => this.printPdf());
  }

  renderHeader(readMinutes) {
    return `
      <header class="egazete-topbar">
        <div class="egazete-brandline">
          <button type="button" class="egazete-icon-btn" aria-label="Menü">
            <i class="fa-solid fa-bars"></i>
          </button>
          <div>
            <p>Premium dijital baskı</p>
            <h1>e-Gazete</h1>
          </div>
        </div>
        <div class="egazete-meta-row" aria-label="Baskı bilgileri">
          <span><i class="fa-solid fa-sun"></i>${escapeHtml(getWeatherLabel())}</span>
          <span><i class="fa-regular fa-calendar"></i>${escapeHtml(formatDate())}</span>
          <span><i class="fa-regular fa-newspaper"></i>Sayı: ${issueNumber()}</span>
          <span><i class="fa-regular fa-clock"></i>${readMinutes} dk seçki</span>
        </div>
        <div class="egazete-actions">
          <label class="egazete-search">
            <i class="fa-solid fa-magnifying-glass"></i>
            <input type="search" aria-label="E-Gazete içinde ara" placeholder="Ara">
          </label>
          <button type="button" class="egazete-icon-btn" aria-label="Yer imi">
            <i class="fa-regular fa-bookmark"></i>
          </button>
        </div>
      </header>
    `;
  }

  renderTabs(categories) {
    return `
      <nav class="egazete-tabs" aria-label="E-Gazete kategorileri">
        ${categories.map((category, index) => `
          <button type="button" class="${index === 0 ? "is-active" : ""}">
            ${escapeHtml(category)}
          </button>
        `).join("")}
      </nav>
    `;
  }

  renderMainPanel(hero, side, highlights) {
    return `
      <section class="egazete-panel egazete-front-page" aria-label="Ana e-gazete sayfası">
        <div class="egazete-section-title-row">
          <div>
            <span>Günün sayfası</span>
            <h2>Manşet ve öne çıkanlar</h2>
          </div>
          <i class="fa-regular fa-newspaper"></i>
        </div>
        <div class="egazete-lead-grid">
          ${this.renderHero(hero)}
          <div class="egazete-side-stack">
            ${side.map((item, index) => this.renderCompactCard(item, index + 1)).join("")}
          </div>
        </div>
        <section class="egazete-highlights" aria-label="Günün öne çıkanları">
          <div class="egazete-subhead">
            <h3>Günün Öne Çıkanları</h3>
            <button type="button">Tümünü gör <i class="fa-solid fa-arrow-right"></i></button>
          </div>
          <div class="egazete-highlight-row">
            ${highlights.map((item, index) => this.renderMiniCard(item, index + 2)).join("")}
          </div>
        </section>
        ${this.renderAuthors()}
      </section>
    `;
  }

  renderHero(item) {
    return `
      <article class="egazete-hero-card" data-egazete-article="${escapeHtml(String(item.id))}" tabindex="0" role="button" aria-label="${escapeHtml(item.title)}">
        <img src="${escapeHtml(item.image)}" alt="" loading="lazy">
        <div class="egazete-hero-overlay">
          <span>${escapeHtml(item.category)}</span>
          <h2>${escapeHtml(item.title)}</h2>
          <p>${escapeHtml(item.summary)}</p>
          <small>${escapeHtml(item.meta)}</small>
        </div>
      </article>
    `;
  }

  renderCompactCard(item, index) {
    return `
      <article class="egazete-compact-card" data-egazete-article="${escapeHtml(String(item.id))}" tabindex="0" role="button" aria-label="${escapeHtml(item.title)}">
        <img src="${escapeHtml(item.image)}" alt="" loading="lazy">
        <div>
          <span>${escapeHtml(item.category)}</span>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(clampText(item.summary, 96))}</p>
          <small>${escapeHtml(item.meta || `Sayfa ${index + 4} · 4 dk okuma`)}</small>
        </div>
      </article>
    `;
  }

  renderMiniCard(item, index) {
    return `
      <article class="egazete-mini-card" data-egazete-article="${escapeHtml(String(item.id))}" tabindex="0" role="button" aria-label="${escapeHtml(item.title)}">
        <img src="${escapeHtml(item.image)}" alt="" loading="lazy">
        <span>${escapeHtml(item.category)}</span>
        <h3>${escapeHtml(item.title)}</h3>
        <small>${escapeHtml(item.meta || `Sayfa ${index + 5} · 3 dk okuma`)}</small>
      </article>
    `;
  }

  renderAuthors() {
    const columns = [
      ["Gündem Notu", "Kısa analiz"],
      ["Ekonomi Yorumu", "Piyasa özeti"],
      ["Bilim Defteri", "Haftalık bakış"],
      ["Kültür Ajandası", "Etkinlik seçkisi"]
    ];
    return `
      <section class="egazete-authors" aria-label="Köşe alanı">
        <div class="egazete-subhead">
          <h3>Yazarlar</h3>
          <button type="button">Tüm yazılar <i class="fa-solid fa-arrow-right"></i></button>
        </div>
        <div class="egazete-author-row">
          ${columns.map(([title, label], index) => `
            <article class="egazete-author-chip">
              <div>${index + 1}</div>
              <strong>${escapeHtml(title)}</strong>
              <span>${escapeHtml(label)}</span>
            </article>
          `).join("")}
        </div>
      </section>
    `;
  }

  renderCategoryPanel({ title, kicker, icon, tone, articles, banner = false }) {
    const items = articles.length ? articles : this.news.slice(0, 4);
    return `
      <section class="egazete-panel egazete-category-panel is-${tone}" aria-label="${escapeHtml(title)}">
        <div class="egazete-category-head">
          <div>
            <span>${escapeHtml(kicker)}</span>
            <h2><i class="fa-solid ${icon}"></i>${escapeHtml(title)}</h2>
          </div>
        </div>
        <div class="egazete-card-grid">
          ${items.slice(0, 4).map((item, index) => this.renderNewsCard(item, index)).join("")}
        </div>
        ${banner ? this.renderFeatureBanner(items[4] || items[0]) : this.renderMoreButton()}
      </section>
    `;
  }

  renderNewsCard(item, index) {
    return `
      <article class="egazete-news-card" data-egazete-article="${escapeHtml(String(item.id))}" tabindex="0" role="button" aria-label="${escapeHtml(item.title)}">
        <div class="egazete-news-image">
          <img src="${escapeHtml(item.image)}" alt="" loading="lazy">
          <span><i class="fa-solid ${iconForCategory(item.category)}"></i>${escapeHtml(item.category)}</span>
        </div>
        <div class="egazete-news-body">
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(clampText(item.summary, index === 0 ? 140 : 112))}</p>
          <small>${escapeHtml(item.meta || `Sayfa ${index + 6} · 4 dk okuma`)}</small>
        </div>
      </article>
    `;
  }

  renderFeatureBanner(item) {
    return `
      <article class="egazete-feature-banner" data-egazete-article="${escapeHtml(String(item.id))}" tabindex="0" role="button" aria-label="${escapeHtml(item.title)}">
        <div>
          <span>Haftanın dosyası</span>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(clampText(item.summary, 130))}</p>
        </div>
        <i class="fa-solid ${iconForCategory(item.category)}"></i>
      </article>
    `;
  }

  renderMoreButton() {
    return `
      <button type="button" class="egazete-panel-more">
        Daha fazla içerik
        <i class="fa-solid fa-arrow-right"></i>
      </button>
    `;
  }

  handleArticleOpen(id) {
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
  }

  legacyPrintPdf() {
    const selected = this.news?.length ? this.news : buildNewsData(this.getArticles());
    const html = `
      <!doctype html>
      <html lang="tr">
      <head>
        <meta charset="utf-8">
        <title>e-Gazete Seçkisi</title>
        <style>
          body { font-family: Georgia, "Times New Roman", serif; color: #111827; margin: 32px; }
          h1 { font-size: 34px; margin: 0 0 6px; }
          .meta { color: #64748b; border-bottom: 2px solid #312e81; padding-bottom: 12px; margin-bottom: 20px; }
          article { break-inside: avoid; border-bottom: 1px solid #e5e7eb; padding: 16px 0; }
          h2 { font-size: 22px; margin: 5px 0; }
          span { color: #4f46e5; font-weight: 700; font-family: Arial, sans-serif; font-size: 12px; text-transform: uppercase; }
          p { font-size: 14px; line-height: 1.55; }
          small { color: #6b7280; font-family: Arial, sans-serif; }
        </style>
      </head>
      <body>
        <h1>e-Gazete</h1>
        <div class="meta">${escapeHtml(formatDate())} · Sayı ${issueNumber()}</div>
        ${selected.map((item) => `
          <article>
            <span>${escapeHtml(item.category)}</span>
            <h2>${escapeHtml(item.title)}</h2>
            <p>${escapeHtml(item.summary)}</p>
            <small>${escapeHtml(item.meta)}</small>
          </article>
        `).join("")}
      </body>
      </html>
    `;

    this.downloadPdfFromServer(html).catch(() => {
      const printWindow = window.open("", "_blank", "noopener");
      if (!printWindow) return;
      printWindow.document.write(html);
      printWindow.document.close();
      printWindow.focus();
      printWindow.print();
    });
  }

  async downloadPdfFromServer(html) {
    const authToken = localStorage.getItem("newspaperAuthToken") || "";
    const response = await fetch("/api/export/pdf", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(authToken ? { Authorization: `Bearer ${authToken}` } : {})
      },
      body: JSON.stringify({ html, layout: "egazete" })
    });
    if (!response.ok) throw new Error(`PDF sunucu hatası: ${response.status}`);
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `e-gazete-${issueNumber()}.pdf`;
    document.body.appendChild(link);
    link.click();
    setTimeout(() => {
      link.remove();
      URL.revokeObjectURL(url);
    }, 500);
  }

  printPdf() {
    const params = new URLSearchParams({
      mode: "inline",
      personalized: "true",
      includeUserSources: "true",
      layout: "egazete",
      language: "tr"
    });
    if (typeof window.showToast === "function") {
      window.showToast("PDF hazırlanıyor, yeni sekmede açılacak...", "info");
    }
    window.open(`/api/export/pdf?${params.toString()}`, "_blank", "noopener,noreferrer");
  }
}
