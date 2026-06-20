const fs = require('fs');
const path = require('path');

const cssFile = path.join(__dirname, 'css/style.css');
let content = fs.readFileSync(cssFile, 'utf8');

const newCss = `
/* ============================
   RICH EVENTS GRID
   ============================ */
.rich-event-grid {
  display: grid !important;
  grid-template-columns: repeat(3, 1fr) !important;
  gap: 24px !important;
}

@media (max-width: 1024px) {
  .rich-event-grid { grid-template-columns: repeat(2, 1fr) !important; }
}

@media (max-width: 768px) {
  .rich-event-grid { grid-template-columns: 1fr !important; }
}

.rich-event-card {
  background: #ffffff;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
  border: 1px solid #e2e8f0;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s, box-shadow 0.2s;
}

.rich-event-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(0,0,0,0.1);
}

.rich-event-image-wrapper {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  background: #f1f5f9;
}

.rich-event-image-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.rich-event-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  background: rgba(153, 27, 27, 0.9);
  color: white;
  padding: 4px 10px;
  border-radius: 16px;
  font-size: 12px;
  font-weight: 600;
  backdrop-filter: blur(4px);
}

.rich-event-fav {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.9);
  color: #64748b;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border: none;
  backdrop-filter: blur(4px);
  transition: all 0.2s;
}

.rich-event-fav:hover {
  background: white;
  color: #e11d48;
}

.rich-event-primary-source {
  position: absolute;
  bottom: 12px;
  right: 12px;
  color: white;
  font-weight: 800;
  font-size: 16px;
  text-shadow: 0 2px 4px rgba(0,0,0,0.8);
}

.rich-event-body {
  padding: 16px;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.rich-event-main-row {
  display: flex;
  gap: 16px;
  margin-bottom: 16px;
}

.rich-event-date-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-width: 50px;
}

.rich-event-date-day {
  font-size: 24px;
  font-weight: 800;
  color: #0f172a;
  line-height: 1;
}

.rich-event-date-month {
  font-size: 12px;
  font-weight: 700;
  color: #64748b;
  text-transform: uppercase;
  margin-top: 4px;
}

.rich-event-date-dow {
  font-size: 11px;
  color: #991b1b;
  font-weight: 600;
}

.rich-event-date-time {
  font-size: 12px;
  color: #e11d48;
  font-weight: 700;
  margin-top: 4px;
}

.rich-event-info {
  flex: 1;
  min-width: 0;
}

.rich-event-title {
  font-family: var(--font-heading);
  font-size: 16px;
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 6px 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.rich-event-desc {
  font-size: 13px;
  color: #475569;
  margin-bottom: 8px;
}

.rich-event-venue {
  font-size: 12px;
  color: #64748b;
  display: flex;
  align-items: center;
  gap: 4px;
}

.rich-event-price {
  text-align: right;
  min-width: 70px;
}

.rich-event-price-label {
  font-size: 11px;
  color: #64748b;
  display: block;
}

.rich-event-price-value {
  font-size: 18px;
  font-weight: 800;
  color: #0f172a;
}

.rich-event-price-free {
  font-size: 14px;
  font-weight: 800;
  color: #059669;
}

.rich-event-sources {
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 12px 16px;
  border-top: 1px solid #f1f5f9;
  font-size: 12px;
  font-weight: 700;
  color: #0f172a;
}

.rich-event-sources span.source-badge {
  padding: 2px 8px;
  border-radius: 12px;
  background: #f1f5f9;
  color: #475569;
}

.rich-event-actions {
  display: flex;
  gap: 12px;
  padding: 16px;
  border-top: 1px solid #f1f5f9;
}

.rich-event-actions button,
.rich-event-actions a {
  flex: 1;
  text-align: center;
  padding: 10px;
  border-radius: 8px;
  font-weight: 600;
  font-size: 13px;
  cursor: pointer;
  text-decoration: none;
}

.btn-rich-outline {
  background: white;
  color: #991b1b;
  border: 1px solid #991b1b;
}

.btn-rich-primary {
  background: #991b1b;
  color: white;
  border: none;
}

.btn-rich-icon {
  flex: none !important;
  width: 40px;
  padding: 0 !important;
  display: flex;
  align-items: center;
  justify-content: center;
  background: white;
  color: #e11d48;
  border: 1px solid #fca5a5;
}

.source-chip {
  transition: all 0.2s;
}
.source-chip:hover {
  background: #f1f5f9;
}
`;

if (!content.includes('RICH EVENTS GRID')) {
  fs.appendFileSync(cssFile, '\n' + newCss);
  console.log('Appended Rich Events CSS to style.css');
} else {
  console.log('Rich Events CSS already exists.');
}
