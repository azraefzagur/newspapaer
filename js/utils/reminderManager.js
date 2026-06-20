import { calendarStore } from "./calendarStore.js";

export function initReminderManager() {
  // Check every 30 seconds
  setInterval(async () => {
    if (window.state && window.state.usingApi) {
      try {
        const res = await window.api('/api/calendar/reminders/due');
        if (res.success && res.reminders.length > 0) {
          for (const ev of res.reminders) {
            triggerNotification(ev);
            // update local state
            let events = calendarStore.getLocalEvents();
            let localEv = events.find(e => e.id === ev.id);
            if (localEv) {
              localEv.reminderSent = true;
              calendarStore.saveLocalEvents(events);
            }
          }
        }
      } catch (e) {
        checkLocalReminders();
      }
    } else {
      checkLocalReminders();
    }
  }, 30000);
}

function checkLocalReminders() {
  const events = calendarStore.getLocalEvents();
  const now = new Date();
  let changed = false;

  for (const ev of events) {
    if (ev.reminderEnabled && !ev.reminderSent && ev.reminderAt && new Date(ev.reminderAt) <= now) {
      triggerNotification(ev);
      ev.reminderSent = true;
      changed = true;
    }
  }

  if (changed) {
    calendarStore.saveLocalEvents(events);
  }
}

function triggerNotification(calendarEvent) {
  // Try to use browser notification if permitted
  if (Notification.permission === 'granted') {
    new Notification("Etkinlik Hatırlatıcı", {
      body: `"${calendarEvent.title}" etkinliği yaklaşıyor.`,
      icon: calendarEvent.image || undefined
    });
  }
  
  // Show in-app toast
  if (window.showToast) {
    window.showToast(`Hatırlatıcı: ${calendarEvent.title}`, "info");
  }

  // Reload notification list if open
  if (window.loadNotifications) {
    window.loadNotifications();
  }
}

// Request permission
if (typeof Notification !== 'undefined' && Notification.permission === 'default') {
  Notification.requestPermission();
}
