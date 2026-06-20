const fs = require('fs');
const path = require('path');

const cssFile = path.join(__dirname, 'css/style.css');
let cssContent = fs.readFileSync(cssFile, 'utf8');

const newCss = `
/* ============================
   CALENDAR POPOVER REFINEMENTS
   ============================ */
.calendar-popover {
  border-radius: 20px;
  box-shadow: 0 20px 40px rgba(0,0,0,0.1), 0 1px 5px rgba(0,0,0,0.05);
}

.calendar-popover-head {
  padding: 16px 24px;
  border-bottom: 1px solid #f1f5f9;
}

.calendar-popover-head strong {
  font-size: 16px;
  font-weight: 700;
}

.upcoming-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  border-bottom: none;
}

.upcoming-header strong {
  font-size: 16px;
  font-weight: 700;
}

.add-event-btn {
  background: none;
  border: none;
  color: #e11d48;
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
}

.upcoming-list {
  padding: 0 24px 16px 24px;
}

.upcoming-event-item {
  display: flex;
  gap: 12px;
  padding: 16px;
  background: #ffffff;
  border: 1px solid #f1f5f9;
  border-radius: 12px;
  margin-bottom: 12px;
  box-shadow: none;
}

.upcoming-event-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}

.event-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #e11d48;
}

.event-dot.blue {
  background: #3b82f6;
}

.upcoming-event-content h4 {
  font-size: 15px;
  font-weight: 700;
  margin: 0;
  color: #0f172a;
}

.upcoming-event-time {
  font-size: 13px;
  color: #64748b;
  margin-left: 16px;
}

.upcoming-event-desc {
  font-size: 13px;
  color: #64748b;
  margin-left: 16px;
  margin-top: 4px;
}

.upcoming-event-actions {
  display: flex;
  gap: 8px;
  align-items: flex-start;
}

.upcoming-event-actions button.bell-btn {
  background: #ffffff;
  border: 1px solid #fca5a5;
  color: #e11d48;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.upcoming-event-actions button.menu-btn {
  background: none;
  border: none;
  color: #64748b;
  font-size: 18px;
  cursor: pointer;
  padding: 8px;
}

.reminder-status-card {
  display: flex;
  align-items: center;
  background: #fdfbfb;
  border: 1px solid #f1f5f9;
  border-radius: 12px;
  padding: 12px 16px;
  margin-top: 16px;
}

.reminder-icon-bg {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #ffe4e6;
  color: #e11d48;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 12px;
  font-size: 18px;
}

.reminder-status-content {
  flex: 1;
}

.reminder-status-content strong {
  font-size: 14px;
  display: block;
  color: #0f172a;
}

.reminder-status-content p {
  font-size: 12px;
  color: #64748b;
  margin: 0;
}

.reminder-status-badge {
  background: #dcfce7;
  color: #166534;
  padding: 6px 12px;
  border-radius: 16px;
  font-size: 12px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 4px;
}

.calendar-footer-link {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  background: #ffffff;
}

.footer-left-status {
  font-size: 13px;
  color: #64748b;
  display: flex;
  align-items: center;
  gap: 8px;
}

/* Calendar Grid Adjustments */
.cal-cell {
  width: 32px;
  height: 32px;
  margin: 0 auto;
}

.cal-cell.has-event {
  background: #fff1f2;
  color: #e11d48;
  font-weight: 600;
}

.cal-cell.has-event::after {
  background: #e11d48;
  bottom: 2px;
}

.cal-cell.selected {
  background: #991b1b;
  color: #ffffff;
}

.cal-cell.selected::after {
  display: none;
}
`;

if (!cssContent.includes('CALENDAR POPOVER REFINEMENTS')) {
  fs.appendFileSync(cssFile, '\n' + newCss);
  console.log('Appended Calendar UI refinements.');
} else {
  console.log('Calendar UI refinements already applied.');
}
