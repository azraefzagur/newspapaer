const fs = require('fs');
const path = require('path');

const cssFile = path.join(__dirname, 'css/style.css');
let content = fs.readFileSync(cssFile, 'utf8');

const calendarCss = `
/* ============================
   CALENDAR POPOVER & UI
   ============================ */
.calendar-popover {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  width: 700px;
  max-width: calc(100vw - 32px);
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1), 0 1px 3px rgba(0,0,0,0.05);
  border: 1px solid #e2e8f0;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transform-origin: top right;
  animation: popover-in 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.calendar-popover[hidden] {
  display: none;
}

.calendar-popover-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 1px solid #f1f5f9;
}

.calendar-popover-head strong {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-heading);
  font-size: 1.1rem;
  color: #0f172a;
}

.calendar-popover-body {
  display: flex;
  flex-direction: row;
  height: 380px;
}

.calendar-mini-view {
  flex: 1;
  padding: 20px;
  border-right: 1px solid #f1f5f9;
  display: flex;
  flex-direction: column;
}

.calendar-header-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.calendar-header-row button {
  background: none;
  border: none;
  cursor: pointer;
  color: #64748b;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.calendar-header-row button:hover {
  background: #f1f5f9;
  color: #0f172a;
}

.cal-today-btn {
  font-size: 12px;
  font-weight: 600;
  color: #0f172a !important;
  background: #f1f5f9 !important;
  border-radius: 16px !important;
  width: auto !important;
  padding: 0 12px !important;
}

.calendar-grid-days {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  text-align: center;
  font-size: 12px;
  font-weight: 600;
  color: #64748b;
  margin-bottom: 8px;
}

.calendar-grid-cells {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
}

.cal-cell {
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  color: #0f172a;
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.2s;
  position: relative;
}

.cal-cell:hover:not(.empty) {
  background: #f1f5f9;
}

.cal-cell.empty {
  cursor: default;
}

.cal-cell.today {
  background: #fef2f2;
  color: #991b1b;
  font-weight: 700;
}

.cal-cell.has-event::after {
  content: "";
  position: absolute;
  bottom: 4px;
  width: 4px;
  height: 4px;
  background: #e11d48;
  border-radius: 50%;
}

.cal-cell.selected {
  background: #991b1b;
  color: #ffffff;
}

.cal-cell.selected::after {
  background: #ffffff;
}

.calendar-upcoming-view {
  flex: 1.2;
  display: flex;
  flex-direction: column;
  background: #fcfcfc;
}

.upcoming-header {
  padding: 16px 20px;
  border-bottom: 1px solid #f1f5f9;
}

.upcoming-header strong {
  font-size: 14px;
  color: #0f172a;
}

.upcoming-list {
  flex: 1;
  overflow-y: auto;
  padding: 12px 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.upcoming-event-item {
  display: flex;
  gap: 12px;
  padding: 12px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  box-shadow: 0 1px 2px rgba(0,0,0,0.02);
}

.upcoming-event-item.has-reminder {
  border-left: 3px solid #991b1b;
}

.upcoming-event-bullet {
  color: #991b1b;
  font-size: 10px;
  margin-top: 4px;
}

.upcoming-event-content {
  flex: 1;
}

.upcoming-event-content h4 {
  font-size: 14px;
  margin: 0 0 4px 0;
  color: #0f172a;
}

.upcoming-event-time {
  font-size: 12px;
  color: #64748b;
  margin-bottom: 4px;
}

.upcoming-event-desc {
  font-size: 12px;
  color: #475569;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.upcoming-event-actions {
  display: flex;
  align-items: center;
  justify-content: center;
}

.upcoming-event-actions button {
  background: #fef2f2;
  color: #e11d48;
  border: none;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.upcoming-event-actions button:hover {
  background: #ffe4e6;
}

.calendar-footer-link {
  padding: 12px 20px;
  border-top: 1px solid #f1f5f9;
  text-align: right;
  background: #ffffff;
}

.calendar-footer-link button {
  background: none;
  border: none;
  color: #e11d48;
  font-weight: 600;
  font-size: 13px;
  cursor: pointer;
}

.calendar-footer-link button i {
  margin-left: 4px;
}

@media (max-width: 768px) {
  .calendar-popover {
    position: fixed;
    top: auto;
    bottom: 0;
    left: 0;
    width: 100%;
    max-width: 100%;
    height: 85vh;
    border-radius: 24px 24px 0 0;
    transform-origin: bottom center;
    animation: slide-up 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  }
  .calendar-popover-body {
    flex-direction: column;
    height: 100%;
    overflow-y: auto;
  }
  .calendar-mini-view {
    border-right: none;
    border-bottom: 1px solid #f1f5f9;
    flex: none;
  }
}

.calendar-nav-btn.active {
  color: #991b1b !important;
}

.calendar-nav-btn.active::after {
  content: "";
  position: absolute;
  bottom: -1px;
  left: 0;
  width: 100%;
  height: 3px;
  background: #991b1b;
  border-radius: 3px 3px 0 0;
}
`;

if (!content.includes('CALENDAR POPOVER & UI')) {
  fs.appendFileSync(cssFile, '\n' + calendarCss);
  console.log('Appended Calendar CSS to style.css');
} else {
  console.log('Calendar CSS already exists.');
}
