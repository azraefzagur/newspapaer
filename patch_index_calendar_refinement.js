const fs = require('fs');
const path = require('path');

const indexFile = path.join(__dirname, 'index.html');
let content = fs.readFileSync(indexFile, 'utf8');

// Replace header
const oldHeader = `<div class="upcoming-header">\n                  <strong>Yaklaşan Etkinlikler</strong>\n                </div>`;
const newHeader = `<div class="upcoming-header">\n                  <strong>Yaklaşan Etkinlikler</strong>\n                  <button type="button" class="add-event-btn">+ Etkinlik Ekle</button>\n                </div>`;

content = content.replace(oldHeader, newHeader);

// Replace footer
const oldFooter = `<div class="calendar-footer-link">\n                  <button type="button" id="view-full-calendar">Takvimi Görüntüle <i class="fa-solid fa-arrow-up-right-from-square"></i></button>\n                </div>`;
const newFooter = `<div class="calendar-footer-link">\n                  <div class="footer-left-status"><i class="fa-regular fa-calendar-check"></i> Etkinlik takvimine eklendi</div>\n                  <button type="button" id="view-full-calendar" style="background: none; border: none; color: #e11d48; font-weight: 600; font-size: 13px; cursor: pointer;">Takvimi Görüntüle <i class="fa-solid fa-arrow-up-right-from-square" style="margin-left:4px;"></i></button>\n                </div>`;

content = content.replace(oldFooter, newFooter);

fs.writeFileSync(indexFile, content);
console.log('index.html calendar panel layout patched.');
