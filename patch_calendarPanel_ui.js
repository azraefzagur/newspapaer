const fs = require('fs');
const path = require('path');

const panelFile = path.join(__dirname, 'js/components/calendarPanel.js');
let content = fs.readFileSync(panelFile, 'utf8');

const regex = /upcomingList\.innerHTML = upcomingEvents\.map\(e => \`[\s\S]*?\}\)/;
const replacement = `
    const colors = ["", "blue"];
    upcomingList.innerHTML = upcomingEvents.map((e, index) => \`
      <div class="upcoming-event-item">
        <div class="upcoming-event-content" style="flex:1;">
          <div class="upcoming-event-title-row">
            <div class="event-dot \${colors[index % 2]}"></div>
            <h4>\${escapeHtml(e.title)}</h4>
          </div>
          <div class="upcoming-event-time">
            \${e.eventDate ? new Date(e.eventDate).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }) : ''} 
            \${e.eventTime ? '- ' + e.eventTime : ''}
          </div>
          \${e.description ? \`<div class="upcoming-event-desc">\${escapeHtml(e.description)}</div>\` : ""}
        </div>
        <div class="upcoming-event-actions">
          \${e.reminderEnabled ? \`<button class="bell-btn" title="Hatırlatıcı Açık"><i class="fa-solid fa-bell"></i></button>\` : \`<button class="bell-btn" style="border-color:#e2e8f0; color:#94a3b8;" title="Hatırlatıcı Kapalı"><i class="fa-regular fa-bell"></i></button>\`}
          <button class="menu-btn remove-event-btn" data-cal-id="\${e.id}" title="Kaldır"><i class="fa-solid fa-ellipsis-vertical"></i></button>
        </div>
      </div>
    \`).join("");

    // Append the reminder status card
    const reminderCard = \`
      <div class="reminder-status-card">
        <div class="reminder-icon-bg"><i class="fa-regular fa-bell"></i></div>
        <div class="reminder-status-content">
          <strong>Hatırlatıcı</strong>
          <p>Tüm etkinlikler için hatırlatıcılar 30 dakika önce aktif olacak.</p>
        </div>
        <div class="reminder-status-badge">
          <i class="fa-solid fa-check"></i> Hatırlatıcılar aktif
        </div>
      </div>
    \`;
    upcomingList.innerHTML += reminderCard;
    
    // Attach remove listeners
    upcomingList.querySelectorAll('.remove-event-btn').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        const id = e.currentTarget.getAttribute('data-cal-id');
        await calendarStore.removeEvent(id);
        renderCalendarView();
        if (window.renderEvents) window.renderEvents();
      });
    })
`;

content = content.replace(regex, replacement.trim());

fs.writeFileSync(panelFile, content);
console.log('js/components/calendarPanel.js patched for UI exact matching.');
