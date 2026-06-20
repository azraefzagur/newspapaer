const fs = require('fs');
const path = require('path');

const indexFile = path.join(__dirname, 'index.html');
let content = fs.readFileSync(indexFile, 'utf8');

const searchPattern = /<section class="feed-section events-overview" id="events-section" hidden>[\s\S]*?<div id="brief-news-list" class="brief-news-list">/g;

const newEventsHtml = `<section class="feed-section events-overview" id="events-section" hidden>
          <div class="feed-section-header" style="justify-content: space-between; align-items: flex-end;">
            <div>
              <h3 style="font-size: 24px; color: #0f172a; margin-bottom: 8px;">Şehrindeki Etkinlikler <span style="color: #991b1b;">•</span></h3>
              <p class="section-desc" style="font-size: 14px; color: #475569;">Konser, tiyatro, festival ve daha fazlasını güvenilir kaynaklardan keşfet.</p>
            </div>
            <div>
              <button class="btn-secondary" id="calendar-view-btn" style="display:flex; align-items:center; gap:8px; border-radius:8px; padding: 10px 16px; font-weight: 600; color: #991b1b; border: 1px solid #fca5a5; background: #fef2f2;">
                <i class="fa-regular fa-calendar-days"></i> Takvime Görünüm
              </button>
            </div>
          </div>

          <div class="event-filters-bar" style="display: flex; gap: 16px; margin-top: 24px; flex-wrap: wrap; align-items: center;">
            <div class="filter-group" style="flex: 1; min-width: 150px;">
              <label style="display:block; font-size:12px; color:#64748b; margin-bottom:4px;"><i class="fa-solid fa-location-dot"></i> Şehir</label>
              <select id="event-city-filter" class="standard-input" style="width: 100%; border-radius: 8px; border: 1px solid #cbd5e1; padding: 10px;">
                <option value="Tümü">Tüm Şehirler</option>
                <option value="İstanbul" selected>İstanbul</option>
                <option value="Ankara">Ankara</option>
                <option value="İzmir">İzmir</option>
                <option value="Antalya">Antalya</option>
                <option value="Bursa">Bursa</option>
              </select>
            </div>
            <div class="filter-group" style="flex: 1; min-width: 150px;">
              <label style="display:block; font-size:12px; color:#64748b; margin-bottom:4px;"><i class="fa-solid fa-layer-group"></i> Kategori</label>
              <select id="event-cat-filter" class="standard-input" style="width: 100%; border-radius: 8px; border: 1px solid #cbd5e1; padding: 10px;">
                <option value="Tümü">Tümü</option>
                <option value="Konser">Konser</option>
                <option value="Tiyatro">Tiyatro</option>
                <option value="Festival">Festival</option>
                <option value="Stand-up">Stand-up</option>
                <option value="Spor">Spor</option>
                <option value="Sergi">Sergi</option>
                <option value="Çocuk">Çocuk</option>
              </select>
            </div>
            <div class="filter-group" style="flex: 1; min-width: 150px;">
              <label style="display:block; font-size:12px; color:#64748b; margin-bottom:4px;"><i class="fa-regular fa-clock"></i> Tarih</label>
              <select id="event-date-filter" class="standard-input" style="width: 100%; border-radius: 8px; border: 1px solid #cbd5e1; padding: 10px;">
                <option value="Tümü">Tüm Zamanlar</option>
                <option value="Bugün">Bugün</option>
                <option value="Bu Hafta">Bu Hafta</option>
                <option value="Bu Hafta Sonu">Bu Hafta Sonu</option>
                <option value="Bu Ay">Bu Ay</option>
              </select>
            </div>
            <div class="filter-group" style="flex: 2; min-width: 250px;">
              <div style="position:relative; margin-top: 20px;">
                <input type="text" id="event-search-input" class="standard-input" placeholder="Etkinlik, sanatçı veya mekan ara..." style="width: 100%; border-radius: 8px; border: 1px solid #cbd5e1; padding: 10px 10px 10px 40px;" />
                <i class="fa-solid fa-magnifying-glass" style="position:absolute; left:14px; top:12px; color:#94a3b8;"></i>
              </div>
            </div>
            <div class="filter-group" style="margin-top: 20px;">
              <button id="event-clear-filters" style="background:none; border:none; color:#64748b; cursor:pointer; font-weight:600; padding:10px;"><i class="fa-solid fa-filter-circle-xmark"></i> Filtreleri Temizle</button>
            </div>
          </div>

          <div class="source-logos-bar" style="display: flex; gap: 24px; overflow-x: auto; padding: 24px 0; align-items: center; border-bottom: 1px solid #f1f5f9; margin-bottom: 24px; white-space: nowrap;">
            <button class="source-chip active" style="padding: 8px 16px; border-radius: 20px; background: #991b1b; color: white; border: none; font-weight: 600; cursor: pointer;">Tüm Kaynaklar</button>
            <span style="font-weight:700; color:#0f172a; font-size:16px;">biletix</span>
            <span style="font-weight:700; color:#1e40af; font-size:16px;">biletinial</span>
            <span style="font-weight:700; color:#047857; font-size:16px;">Bubilet</span>
            <span style="font-weight:700; color:#be123c; font-size:16px;">PASSO</span>
            <span style="font-weight:700; color:#f97316; font-size:16px;">mobilet</span>
            <span style="font-weight:700; color:#1d4ed8; font-size:16px;">ticketmaster</span>
            <span style="font-weight:700; color:#ea580c; font-size:16px;">eventbrite</span>
            <span style="font-weight:700; color:#0f172a; font-size:16px;">KÜLTÜR İSTANBUL</span>
            <span style="font-weight:700; color:#0f172a; font-size:16px;">ZORLU PSM</span>
            <span style="font-weight:700; color:#0f172a; font-size:16px;">AKM</span>
            <button style="border: 1px solid #e2e8f0; background: #fff; width: 32px; height: 32px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; color: #64748b; cursor: pointer;"><i class="fa-solid fa-chevron-right"></i></button>
          </div>

          <div id="brief-news-list" class="brief-news-list rich-event-grid">`;

content = content.replace(searchPattern, newEventsHtml);

fs.writeFileSync(indexFile, content);
console.log('index.html event UI patched!');
