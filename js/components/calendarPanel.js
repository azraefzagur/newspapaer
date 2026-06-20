import { calendarStore } from "../utils/calendarStore.js";

let currentDate = new Date();

export function initCalendarPanel() {
  const toggleBtn = document.getElementById("calendar-toggle-btn");
  const popover = document.getElementById("calendar-popover");
  const closeBtn = document.getElementById("close-calendar-popover");

  if (!toggleBtn || !popover) return;

  toggleBtn.addEventListener("click", async (e) => {
    e.stopPropagation();
    const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
    
    // Close other popovers
    document.querySelectorAll('[aria-expanded="true"]').forEach(btn => {
      if (btn !== toggleBtn) {
        btn.setAttribute("aria-expanded", "false");
        const targetId = btn.getAttribute("aria-controls");
        if (targetId) {
          const target = document.getElementById(targetId);
          if (target) target.hidden = true;
        }
      }
    });

    if (isExpanded) {
      popover.hidden = true;
      toggleBtn.setAttribute("aria-expanded", "false");
    } else {
      popover.hidden = false;
      toggleBtn.setAttribute("aria-expanded", "true");
      await renderCalendarView();
    }
  });

  closeBtn?.addEventListener("click", () => {
    popover.hidden = true;
    toggleBtn.setAttribute("aria-expanded", "false");
  });

  document.addEventListener("click", (e) => {
    if (!popover.hidden && !popover.contains(e.target) && !toggleBtn.contains(e.target)) {
      popover.hidden = true;
      toggleBtn.setAttribute("aria-expanded", "false");
    }
  });

  document.getElementById("cal-prev-month")?.addEventListener("click", () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendarView();
  });

  document.getElementById("cal-next-month")?.addEventListener("click", () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendarView();
  });

  document.getElementById("cal-today-btn")?.addEventListener("click", () => {
    currentDate = new Date();
    renderCalendarView();
  });
  
  // Also initialize Add Calendar Modal logic
  initAddCalendarModal();
}

export async function renderCalendarView() {
  const cellsContainer = document.getElementById("calendar-grid-cells");
  const monthYearLabel = document.getElementById("cal-month-year");
  const upcomingList = document.getElementById("calendar-upcoming-list");
  if (!cellsContainer || !monthYearLabel || !upcomingList) return;

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthNames = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
  monthYearLabel.textContent = `${monthNames[month]} ${year}`;

  const firstDay = new Date(year, month, 1).getDay(); // 0 is Sunday
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  
  // Adjust so Monday is first
  let startOffset = firstDay === 0 ? 6 : firstDay - 1;

  // Fetch events
  const userEvents = await calendarStore.getEvents();
  
  let html = "";
  for (let i = 0; i < startOffset; i++) {
    html += `<div class="cal-cell empty"></div>`;
  }

  const today = new Date();

  for (let d = 1; d <= daysInMonth; d++) {
    const isToday = d === today.getDate() && month === today.getMonth() && year === today.getFullYear();
    const cellDateStr = new Date(year, month, d).toISOString().slice(0, 10);
    
    const hasEvent = userEvents.some(e => e.eventDate && e.eventDate.startsWith(cellDateStr));

    html += `<div class="cal-cell ${isToday ? 'today' : ''} ${hasEvent ? 'has-event' : ''}" data-date="${cellDateStr}">${d}</div>`;
  }
  
  cellsContainer.innerHTML = html;

  // Render upcoming events list
  const upcomingEvents = userEvents.filter(e => {
    if (!e.eventDate) return true;
    return new Date(e.eventDate) >= new Date(new Date().setHours(0,0,0,0));
  }).sort((a, b) => new Date(a.eventDate || "9999") - new Date(b.eventDate || "9999")).slice(0, 5);

  if (upcomingEvents.length === 0) {
    upcomingList.innerHTML = `<div style="text-align:center; color:#64748b; padding:20px; font-size:13px;">Henüz takvimine etkinlik eklemedin.</div>`;
  } else {
    const colors = ["", "blue"];
    upcomingList.innerHTML = upcomingEvents.map((e, index) => `
      <div class="upcoming-event-item">
        <div class="upcoming-event-content" style="flex:1;">
          <div class="upcoming-event-title-row">
            <div class="event-dot ${colors[index % 2]}"></div>
            <h4>${escapeHtml(e.title)}</h4>
          </div>
          <div class="upcoming-event-time">
            ${e.eventDate ? new Date(e.eventDate).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }) : ''} 
            ${e.eventTime ? '- ' + e.eventTime : ''}
          </div>
          ${e.description ? `<div class="upcoming-event-desc">${escapeHtml(e.description)}</div>` : ""}
        </div>
        <div class="upcoming-event-actions">
          ${e.reminderEnabled ? `<button class="bell-btn" title="Hatırlatıcı Açık"><i class="fa-solid fa-bell"></i></button>` : `<button class="bell-btn" style="border-color:#e2e8f0; color:#94a3b8;" title="Hatırlatıcı Kapalı"><i class="fa-regular fa-bell"></i></button>`}
          <button class="menu-btn remove-event-btn" data-cal-id="${e.id}" title="Kaldır"><i class="fa-solid fa-ellipsis-vertical"></i></button>
        </div>
      </div>
    `).join("");

    // Append the reminder status card
    const reminderCard = `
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
    `;
    upcomingList.innerHTML += reminderCard;
    
    // Attach remove listeners
    upcomingList.querySelectorAll('.remove-event-btn').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        const id = e.currentTarget.getAttribute('data-cal-id');
        await calendarStore.removeEvent(id);
        renderCalendarView();
        if (window.renderEvents) window.renderEvents();
      });
    });
  }
}

// Global escapeHtml fallback
function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

let pendingEventData = null;

function initAddCalendarModal() {
  const modal = document.getElementById("add-calendar-modal");
  const closeBtn = document.getElementById("add-calendar-close");
  const cancelBtn = document.getElementById("add-calendar-cancel");
  const saveBtn = document.getElementById("add-calendar-save");
  const backdrop = document.getElementById("add-calendar-backdrop");

  if (!modal) return;

  const closeModal = () => {
    modal.hidden = true;
    pendingEventData = null;
  };

  closeBtn?.addEventListener("click", closeModal);
  cancelBtn?.addEventListener("click", closeModal);
  backdrop?.addEventListener("click", closeModal);

  saveBtn?.addEventListener("click", async () => {
    if (!pendingEventData) return;

    const reminderVal = document.getElementById("add-calendar-reminder").value;
    const note = document.getElementById("add-calendar-note").value;

    let reminderAt = null;
    if (reminderVal !== "none" && pendingEventData.eventDate) {
      const eventDateTime = new Date(pendingEventData.eventDate);
      if (pendingEventData.eventTime) {
        const [hh, mm] = pendingEventData.eventTime.split(":");
        eventDateTime.setHours(parseInt(hh, 10), parseInt(mm, 10));
      }
      const minutesToSubtract = parseInt(reminderVal, 10);
      eventDateTime.setMinutes(eventDateTime.getMinutes() - minutesToSubtract);
      reminderAt = eventDateTime.toISOString();
    }

    pendingEventData.userNote = note;
    pendingEventData.reminderAt = reminderAt;

    await calendarStore.addEvent(pendingEventData);
    
    if (window.showToast) window.showToast("Etkinlik takvimine eklendi.", "success");
    closeModal();
    
    // Re-render calendar if open, and re-render events list
    renderCalendarView();
    if (window.renderEvents) window.renderEvents();
  });
}

// Global function to trigger modal
window.openAddCalendarModal = function(eventData) {
  pendingEventData = eventData;
  const modal = document.getElementById("add-calendar-modal");
  if (!modal) return;
  
  document.getElementById("add-calendar-title").textContent = eventData.title;
  document.getElementById("add-calendar-date").innerHTML = `<i class="fa-regular fa-clock"></i> ${eventData.eventDate ? new Date(eventData.eventDate).toLocaleDateString('tr-TR') : ''} ${eventData.eventTime || ''}`;
  document.getElementById("add-calendar-reminder").value = "none";
  document.getElementById("add-calendar-note").value = "";
  
  modal.hidden = false;
};
