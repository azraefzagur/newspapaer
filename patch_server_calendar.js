const fs = require('fs');
const path = require('path');

const serverFile = path.join(__dirname, 'server.js');
let content = fs.readFileSync(serverFile, 'utf8');

// 1. Add db.calendarEvents initialization
if (!content.includes('db.calendarEvents = Array.isArray(db.calendarEvents)')) {
  content = content.replace(
    'db.eventReminders = Array.isArray(db.eventReminders) ? db.eventReminders : [];',
    'db.eventReminders = Array.isArray(db.eventReminders) ? db.eventReminders : [];\n  db.calendarEvents = Array.isArray(db.calendarEvents) ? db.calendarEvents : [];'
  );
}

// 2. Insert Calendar API Endpoints
const calendarApiCode = `
  // ===================== CALENDAR API =====================
  if (url.pathname.startsWith("/api/calendar/")) {
    if (req.method === "GET" && url.pathname === "/api/calendar/events") {
      const userEvents = (db.calendarEvents || []).filter(e => e.userId === userId);
      return json(res, 200, { success: true, events: userEvents });
    }

    if (req.method === "POST" && url.pathname === "/api/calendar/events") {
      const body = await readBody(req);
      const { eventId, title, description, location, eventDate, eventTime, source, image, category, url: eventUrl, userNote, reminderAt } = body;
      
      if (!eventId || !title) {
        return json(res, 400, { success: false, message: "Eksik bilgi." });
      }

      // Check if already exists for this user
      if ((db.calendarEvents || []).some(e => e.userId === userId && e.eventId === eventId)) {
        return json(res, 400, { success: false, message: "Bu etkinlik zaten takviminizde var." });
      }

      const newEvent = {
        id: "cal_" + crypto.randomUUID().split("-").join(""),
        userId,
        eventId,
        title,
        description: description || "",
        location: location || "",
        eventDate: eventDate || "",
        eventTime: eventTime || "",
        source: source || "",
        image: image || "",
        category: category || "",
        url: eventUrl || "",
        userNote: userNote || "",
        reminderAt: reminderAt || null,
        reminderEnabled: !!reminderAt,
        reminderSent: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      db.calendarEvents.push(newEvent);
      writeDb(db);
      return json(res, 201, { success: true, event: newEvent });
    }

    if (req.method === "PATCH" && url.pathname.match(/^\\/api\\/calendar\\/events\\/[^/]+$/)) {
      const calId = url.pathname.split("/")[4];
      const body = await readBody(req);
      const ev = (db.calendarEvents || []).find(e => e.id === calId && e.userId === userId);
      if (!ev) return json(res, 404, { success: false, message: "Takvim etkinliği bulunamadı." });
      
      if (body.userNote !== undefined) ev.userNote = body.userNote;
      if (body.reminderAt !== undefined) {
        ev.reminderAt = body.reminderAt;
        ev.reminderEnabled = !!body.reminderAt;
        ev.reminderSent = false;
      }
      ev.updatedAt = new Date().toISOString();
      writeDb(db);
      return json(res, 200, { success: true, event: ev });
    }

    if (req.method === "DELETE" && url.pathname.match(/^\\/api\\/calendar\\/events\\/[^/]+$/)) {
      const calId = url.pathname.split("/")[4];
      const index = (db.calendarEvents || []).findIndex(e => e.id === calId && e.userId === userId);
      if (index !== -1) {
        db.calendarEvents.splice(index, 1);
        writeDb(db);
      }
      return json(res, 200, { success: true });
    }

    if (req.method === "GET" && url.pathname === "/api/calendar/reminders/due") {
      const now = new Date();
      const dueReminders = (db.calendarEvents || []).filter(e => 
        e.userId === userId && 
        e.reminderEnabled && 
        !e.reminderSent && 
        e.reminderAt && 
        new Date(e.reminderAt) <= now
      );
      
      for (const ev of dueReminders) {
        ev.reminderSent = true;
        // Optionally create a notification
        const notification = {
          id: \`notif_\${Date.now()}_\${Math.random().toString(36).slice(2, 8)}\`,
          userId: ev.userId,
          type: "calendar_reminder",
          title: "Etkinlik Hatırlatıcı",
          message: \`"\${ev.title}" etkinliği yaklaşıyor.\`,
          relatedEventId: ev.eventId,
          read: false,
          createdAt: new Date().toISOString()
        };
        db.notifications = db.notifications || [];
        db.notifications.push(notification);
      }
      if (dueReminders.length > 0) writeDb(db);
      
      return json(res, 200, { success: true, reminders: dueReminders });
    }
    
    return json(res, 404, { success: false, message: "Calendar API endpoint not found" });
  }
`;

if (!content.includes('// ===================== CALENDAR API =====================')) {
  content = content.replace(
    '// ===================== ADMIN PANEL =====================',
    calendarApiCode + '\n  // ===================== ADMIN PANEL ====================='
  );
}

fs.writeFileSync(serverFile, content);
console.log('Successfully added Calendar API endpoints to server.js');
