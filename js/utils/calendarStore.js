export const calendarStore = {
  getLocalEvents() {
    try {
      return JSON.parse(localStorage.getItem('smart_newspaper_calendar') || '[]');
    } catch {
      return [];
    }
  },
  saveLocalEvents(events) {
    localStorage.setItem('smart_newspaper_calendar', JSON.stringify(events));
  },
  
  async getEvents() {
    if (window.state && window.state.usingApi) {
      try {
        const res = await window.api('/api/calendar/events');
        if (res.success) {
          this.saveLocalEvents(res.events); // update local cache
          return res.events;
        }
      } catch (e) {
        console.warn('Backend calendar fetch failed, using local cache', e);
      }
    }
    return this.getLocalEvents();
  },

  async addEvent(eventData) {
    const events = this.getLocalEvents();
    if (events.some(e => e.eventId === eventData.eventId)) return null;

    if (window.state && window.state.usingApi) {
      try {
        const res = await window.api('/api/calendar/events', {
          method: 'POST',
          body: JSON.stringify(eventData)
        });
        if (res.success) {
          events.push(res.event);
          this.saveLocalEvents(events);
          return res.event;
        }
      } catch (e) {
        console.warn('Backend calendar save failed', e);
      }
    }
    
    // Fallback or demo mode
    const newEvent = {
      id: "local_" + Date.now(),
      userId: "local",
      ...eventData,
      reminderEnabled: !!eventData.reminderAt,
      reminderSent: false,
      createdAt: new Date().toISOString()
    };
    events.push(newEvent);
    this.saveLocalEvents(events);
    return newEvent;
  },

  async removeEvent(calendarId) {
    let events = this.getLocalEvents();
    events = events.filter(e => e.id !== calendarId);
    this.saveLocalEvents(events);

    if (window.state && window.state.usingApi && !calendarId.startsWith('local_')) {
      try {
        await window.api(`/api/calendar/events/${calendarId}`, { method: 'DELETE' });
      } catch (e) {
        console.warn('Backend calendar delete failed', e);
      }
    }
  },

  async updateReminder(calendarId, reminderAt) {
    let events = this.getLocalEvents();
    const ev = events.find(e => e.id === calendarId);
    if (ev) {
      ev.reminderAt = reminderAt;
      ev.reminderEnabled = !!reminderAt;
      ev.reminderSent = false;
      this.saveLocalEvents(events);
    }

    if (window.state && window.state.usingApi && !calendarId.startsWith('local_')) {
      try {
        await window.api(`/api/calendar/events/${calendarId}`, {
          method: 'PATCH',
          body: JSON.stringify({ reminderAt })
        });
      } catch (e) {
        console.warn('Backend calendar update failed', e);
      }
    }
  },

  isEventInCalendarSync(eventId) {
    return this.getLocalEvents().some(e => e.eventId === String(eventId));
  },
  
  getCalendarIdForEventSync(eventId) {
    const ev = this.getLocalEvents().find(e => e.eventId === String(eventId));
    return ev ? ev.id : null;
  }
};
