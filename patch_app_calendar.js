const fs = require('fs');
const path = require('path');

const appFile = path.join(__dirname, 'js/app.js');
let content = fs.readFileSync(appFile, 'utf8');

// 1. Add imports at the top
if (!content.includes('import { initCalendarPanel }')) {
  content = content.replace(
    '/* ============================',
    'import { initCalendarPanel } from "./components/calendarPanel.js";\nimport { initReminderManager } from "./utils/reminderManager.js";\nimport { calendarStore } from "./utils/calendarStore.js";\n\n/* ============================'
  );
}

// 2. Add to initialization
if (!content.includes('initCalendarPanel()')) {
  content = content.replace(
    '  renderMarketSummary();',
    '  renderMarketSummary();\n  initCalendarPanel();\n  initReminderManager();'
  );
}

// 3. Modify renderEvents HTML
if (!content.includes('data-event-action="add-to-calendar"')) {
  // We need to replace the event-actions block inside renderEvents
  // The block looks like:
  //         <div class="event-actions">
  //           <button data-event-action="detail" data-id="${escapeHtml(item.id)}">Detay</button>
  //           ${item.ticketUrl ? \`<a class="ticket-link" href="\${escapeHtml(item.ticketUrl)}" target="_blank" rel="noopener">Bilet Al</a>\` : ""}
  //           <button data-event-action="read" data-id="${escapeHtml(item.id)}">${item.read ? "Okundu" : "Okundu İşaretle"}</button>
  //           <button data-event-action="reminder" data-id="${escapeHtml(item.id)}">${item.reminder ? "Hatırlatıcı Açık" : "Hatırlat"}</button>
  //           <button data-event-action="dismiss" data-id="${escapeHtml(item.id)}">Gizle</button>
  //         </div>
  
  const searchPattern = /<div class="event-actions">[\s\S]*?<\/div>/;
  const newActions = `<div class="event-actions">
          <button data-event-action="detail" data-id="\${escapeHtml(item.id)}">Detay</button>
          \${item.ticketUrl ? \`<a class="ticket-link" href="\${escapeHtml(item.ticketUrl)}" target="_blank" rel="noopener">Bilet Al</a>\` : ""}
          \${calendarStore.isEventInCalendarSync(item.id) 
            ? \`<button class="btn-in-calendar" disabled><i class="fa-solid fa-check"></i> Takvimde</button>\`
            : \`<button data-event-action="add-to-calendar" data-id="\${escapeHtml(item.id)}"><i class="fa-regular fa-calendar-plus"></i> Takvime Ekle</button>\`
          }
          <button data-event-action="reminder" data-id="\${escapeHtml(item.id)}">\${item.reminder ? "Hatırlatıcı Açık" : "Hatırlat"}</button>
          <button data-event-action="dismiss" data-id="\${escapeHtml(item.id)}">Gizle</button>
        </div>`;
  
  content = content.replace(searchPattern, newActions);
}

// 4. Modify handleEventAction to handle 'add-to-calendar'
if (!content.includes('action === "add-to-calendar"')) {
  content = content.replace(
    '  if (action === "detail") { showEventDetail(event.id); return; }',
    `  if (action === "detail") { showEventDetail(event.id); return; }
  if (action === "add-to-calendar") {
    if (window.openAddCalendarModal) {
      window.openAddCalendarModal({
        eventId: String(event.id),
        title: event.title,
        description: event.description || event.summary,
        location: event.venue + (event.city ? ", " + event.city : ""),
        eventDate: event.date,
        eventTime: event.date ? new Date(event.date).toTimeString().slice(0, 5) : "",
        source: event.sourceProvider || event.notificationStatus,
        image: event.imageUrl,
        category: event.category,
        url: event.ticketUrl
      });
    }
    return;
  }`
  );
}

fs.writeFileSync(appFile, content);
console.log('Successfully patched js/app.js for calendar integration');
