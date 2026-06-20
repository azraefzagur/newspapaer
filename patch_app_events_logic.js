const fs = require('fs');
const path = require('path');

const appFile = path.join(__dirname, 'js/app.js');
let content = fs.readFileSync(appFile, 'utf8');

// 1. Replace loadEvents
const loadEventsRegex = /async function loadEvents\(\) \{[\s\S]*?(?=function renderEvents)/;
const newLoadEvents = `
async function loadEvents() {
  const city = document.getElementById("event-city-filter")?.value || "Tümü";
  const category = document.getElementById("event-cat-filter")?.value || "Tümü";
  const dateFilter = document.getElementById("event-date-filter")?.value || "Bu Hafta";
  const q = document.getElementById("event-search-input")?.value || "";
  
  if (!state.usingApi) {
    // Basic fallback for demo mode without backend
    state.events = state.data.briefs.map((item, index) => ({
      id: \`mock_event_\${index}\`,
      title: item.title,
      category: "Konser",
      startDate: new Date().toISOString(),
      venueName: item.sourceProvider || "Zorlu PSM",
      city: "İstanbul",
      priceMin: 500,
      imageUrl: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&q=80&w=800",
      sourceName: "Biletix",
      sources: [{ name: "Biletix", ticketUrl: "#" }]
    }));
    renderEvents();
    return;
  }

  const queryParams = new URLSearchParams({
    city,
    category,
    dateFilter,
    q
  });

  try {
    const res = await api(\`/api/events?\${queryParams.toString()}\`);
    if (res.success) {
      state.events = res.events;
    } else {
      state.events = [];
    }
  } catch (error) {
    console.warn("Etkinlikler yüklenemedi", error);
    state.events = [];
  }
  
  renderEvents();
}

// Add event listeners for filters
function initEventFilters() {
  const filters = ["event-city-filter", "event-cat-filter", "event-date-filter"];
  filters.forEach(id => {
    document.getElementById(id)?.addEventListener("change", () => loadEvents());
  });
  
  let debounceTimer;
  document.getElementById("event-search-input")?.addEventListener("input", () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(loadEvents, 300);
  });
  
  document.getElementById("event-clear-filters")?.addEventListener("click", () => {
    document.getElementById("event-city-filter").value = "Tümü";
    document.getElementById("event-cat-filter").value = "Tümü";
    document.getElementById("event-date-filter").value = "Bu Hafta";
    document.getElementById("event-search-input").value = "";
    loadEvents();
  });
}

// Ensure initEventFilters runs
setTimeout(initEventFilters, 1000);

`;
content = content.replace(loadEventsRegex, newLoadEvents);

// 2. Replace renderEvents
const renderEventsRegex = /window\.renderEvents = renderEvents;\nfunction renderEvents\(\) \{[\s\S]*?(?=function showEventDetail)/;
const newRenderEvents = `window.renderEvents = renderEvents;
function renderEvents() {
  const briefList = document.getElementById("brief-news-list");
  if (!briefList) return;

  if (state.events.length === 0) {
    briefList.innerHTML = \`
      <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; background: #f8fafc; border-radius: 16px;">
        <i class="fa-solid fa-calendar-xmark" style="font-size: 48px; color: #cbd5e1; margin-bottom: 16px;"></i>
        <h4 style="font-size: 18px; color: #0f172a; margin-bottom: 8px;">Etkinlik Bulunamadı</h4>
        <p style="color: #64748b; margin-bottom: 24px;">Bu filtrelere uygun etkinlik bulunamadı. Şehri veya tarihi değiştirerek tekrar deneyebilirsin.</p>
        <button class="btn-primary" onclick="document.getElementById('event-clear-filters')?.click()" style="padding: 10px 20px; border-radius: 8px;">Tüm Etkinlikleri Göster</button>
      </div>
    \`;
    return;
  }

  const monthNamesShort = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];
  const dayNamesShort = ["PAZ", "PZT", "SAL", "ÇAR", "PER", "CUM", "CMT"];

  briefList.innerHTML = state.events.map((item) => {
    const d = new Date(item.startDate);
    const day = d.getDate();
    const month = monthNamesShort[d.getMonth()];
    const dow = dayNamesShort[d.getDay()];
    const time = item.startDate ? d.toTimeString().slice(0, 5) : "";
    
    // Determine source info
    let mainSource = item.sources && item.sources.length > 0 ? item.sources[0].name : item.sourceName;
    let mainTicketUrl = item.sources && item.sources.length > 0 ? item.sources[0].ticketUrl : item.ticketUrl;
    let otherSourcesCount = (item.sources?.length || 1) - 1;
    
    // Formatting price
    const priceStr = item.isFree ? "Ücretsiz" : (item.priceMin ? "₺" + item.priceMin : "");

    return \`
    <article class="rich-event-card">
      <div class="rich-event-image-wrapper">
        <img src="\${escapeHtml(item.imageUrl)}" alt="\${escapeHtml(item.title)}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=800'" />
        <span class="rich-event-badge">\${escapeHtml(item.category)}</span>
        <button class="rich-event-fav" aria-label="Favoriye Ekle"><i class="fa-regular fa-heart"></i></button>
        <div class="rich-event-primary-source">\${escapeHtml(mainSource)}</div>
      </div>
      <div class="rich-event-body">
        <div class="rich-event-main-row">
          <div class="rich-event-date-box">
            <span class="rich-event-date-day">\${day}</span>
            <span class="rich-event-date-month">\${month}</span>
            <span class="rich-event-date-dow">\${dow}</span>
            <span class="rich-event-date-time">\${time !== "00:00" ? time : ""}</span>
          </div>
          <div class="rich-event-info">
            <h4 class="rich-event-title">\${escapeHtml(item.title)}</h4>
            \${item.description ? \`<div class="rich-event-desc">\${escapeHtml(item.description)}</div>\` : ""}
            <div class="rich-event-venue"><i class="fa-solid fa-location-dot"></i> \${escapeHtml(item.venueName)} \${item.city ? \`- \${escapeHtml(item.city)}\` : ""}</div>
          </div>
          <div class="rich-event-price">
            \${priceStr ? \`
              <span class="rich-event-price-label">\${item.isFree ? "Giriş" : "Fiyatlar"}</span>
              <span class="\${item.isFree ? 'rich-event-price-free' : 'rich-event-price-value'}">\${priceStr}</span>
              \${!item.isFree ? "<span class='rich-event-price-label'>'den başlayan</span>" : ""}
            \` : ""}
          </div>
        </div>
      </div>
      \${item.sources && item.sources.length > 0 ? \`
      <div class="rich-event-sources">
        \${item.sources.slice(0, 4).map(s => \`<span class="source-badge" style="\${s.name.toLowerCase() === 'biletix' ? 'color:#0f172a; font-weight:800;' : ''} \${s.name.toLowerCase() === 'biletinial' ? 'color:#1e40af; font-weight:800;' : ''} \${s.name.toLowerCase() === 'passo' ? 'color:#be123c; font-weight:800;' : ''} \${s.name.toLowerCase() === 'bubilet' ? 'color:#047857; font-weight:800;' : ''}">\${escapeHtml(s.name)}</span>\`).join('')}
        \${otherSourcesCount > 3 ? \`<span class="source-badge">+\${otherSourcesCount - 3}</span>\` : ""}
      </div>
      \` : ""}
      <div class="rich-event-actions">
        <button class="btn-rich-outline" data-event-action="detail" data-id="\${escapeHtml(item.id)}">Detayları Gör</button>
        \${mainTicketUrl ? \`<a href="\${escapeHtml(mainTicketUrl)}" target="_blank" rel="noopener" class="btn-rich-primary">Bilet Al</a>\` : ""}
        \${calendarStore.isEventInCalendarSync(item.id) 
            ? \`<button class="btn-rich-icon" disabled style="opacity:0.5; cursor:default;" title="Takvimde"><i class="fa-solid fa-check"></i></button>\`
            : \`<button class="btn-rich-icon" data-event-action="add-to-calendar" data-id="\${escapeHtml(item.id)}" title="Hatırlatıcı Kur"><i class="fa-regular fa-calendar-plus"></i></button>\`
        }
      </div>
    </article>
    \`;
  }).join("");
}

`;
content = content.replace(renderEventsRegex, newRenderEvents);

fs.writeFileSync(appFile, content);
console.log('js/app.js successfully patched for rich events.');
