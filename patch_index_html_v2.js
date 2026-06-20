const fs = require('fs');
const path = require('path');

const indexFile = path.join(__dirname, 'index.html');
let content = fs.readFileSync(indexFile, 'utf8');

// Insert Calendar Popover before </header>
if (!content.includes('id="calendar-popover"')) {
  const popoverHtml = `
          <div class="calendar-popover" id="calendar-popover" hidden>
            <div class="calendar-popover-head">
              <strong><i class="fa-regular fa-calendar"></i> Benim Takvimim</strong>
              <button class="icon-btn" id="close-calendar-popover" type="button" aria-label="Kapat"><i class="fa-solid fa-xmark"></i></button>
            </div>
            <div class="calendar-popover-body">
              <div class="calendar-mini-view">
                <div class="calendar-header-row">
                  <button type="button" id="cal-prev-month"><i class="fa-solid fa-chevron-left"></i></button>
                  <strong id="cal-month-year">Haziran 2025</strong>
                  <button type="button" id="cal-next-month"><i class="fa-solid fa-chevron-right"></i></button>
                  <button type="button" id="cal-today-btn" class="cal-today-btn">Bugün</button>
                </div>
                <div class="calendar-grid-days">
                  <span>Pzt</span><span>Sal</span><span>Çar</span><span>Per</span><span>Cum</span><span>Cmt</span><span>Paz</span>
                </div>
                <div class="calendar-grid-cells" id="calendar-grid-cells">
                </div>
              </div>
              <div class="calendar-upcoming-view">
                <div class="upcoming-header">
                  <strong>Yaklaşan Etkinlikler</strong>
                </div>
                <div class="upcoming-list" id="calendar-upcoming-list">
                </div>
                <div class="calendar-footer-link">
                  <button type="button" id="view-full-calendar">Takvimi Görüntüle <i class="fa-solid fa-arrow-up-right-from-square"></i></button>
                </div>
              </div>
            </div>
          </div>
`;
  const target = `            <div id="notification-list" class="notification-list"></div>\n          </div>`;
  content = content.replace(target, target + '\n' + popoverHtml);
}

// Insert Add Calendar Modal before <!-- PAGE LOAD OVERLAY -->
if (!content.includes('id="add-calendar-modal"')) {
  const modalHtml = `
  <div id="add-calendar-modal" class="interest-info-modal recommendation-reason-modal" role="dialog" aria-modal="true" hidden>
    <div class="interest-info-backdrop" id="add-calendar-backdrop"></div>
    <div class="interest-info-dialog recommendation-reason-dialog" role="document" tabindex="-1">
      <button class="interest-info-close" type="button" id="add-calendar-close">
        <i class="fa-solid fa-xmark" aria-hidden="true"></i>
      </button>
      <p class="kicker">Kişisel Takvim</p>
      <h3>Takvime Ekle</h3>
      <div style="margin: 16px 0;">
        <strong id="add-calendar-title" style="display:block; margin-bottom: 8px;">Etkinlik Adı</strong>
        <p id="add-calendar-date" style="font-size: 13px; color: #64748b; margin-bottom: 16px;"><i class="fa-regular fa-clock"></i> 20 Haziran 2025</p>
        
        <label style="display:block; margin-bottom: 8px; font-weight: 500; font-size: 14px;">Hatırlatıcı Kur</label>
        <select id="add-calendar-reminder" class="standard-input" style="width: 100%; padding: 8px; border-radius: 8px; border: 1px solid #cbd5e1; margin-bottom: 16px;">
          <option value="none">Hatırlatıcı Yok</option>
          <option value="0">Etkinlik saatinde</option>
          <option value="15">15 dakika önce</option>
          <option value="60">1 saat önce</option>
          <option value="1440">1 gün önce</option>
        </select>
        
        <label style="display:block; margin-bottom: 8px; font-weight: 500; font-size: 14px;">Not Ekle (İsteğe Bağlı)</label>
        <textarea id="add-calendar-note" class="standard-input" rows="2" style="width: 100%; padding: 8px; border-radius: 8px; border: 1px solid #cbd5e1; resize: none;" placeholder="Kendime not..."></textarea>
      </div>
      <div style="display:flex; justify-content: flex-end; gap: 12px; margin-top: 24px;">
        <button type="button" class="btn-secondary" id="add-calendar-cancel" style="padding: 8px 16px; border-radius: 8px; background: #f1f5f9; color: #475569; font-weight: 600;">İptal</button>
        <button type="button" class="btn-primary" id="add-calendar-save" style="padding: 8px 16px; border-radius: 8px; background: #991b1b; color: white; font-weight: 600; border: none; cursor: pointer;">Kaydet</button>
      </div>
    </div>
  </div>
`;
  content = content.replace('  <!-- PAGE LOAD OVERLAY -->', modalHtml + '\n  <!-- PAGE LOAD OVERLAY -->');
}

fs.writeFileSync(indexFile, content);
console.log('index.html properly patched!');
