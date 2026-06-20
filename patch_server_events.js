const fs = require('fs');
const path = require('path');

const serverFile = path.join(__dirname, 'server.js');
let content = fs.readFileSync(serverFile, 'utf8');

// 1. Add requirement at the top
if (!content.includes("const eventAggregator = require('./server/events/eventAggregator');")) {
  content = content.replace(
    'const crypto = require("crypto");',
    'const crypto = require("crypto");\nconst eventAggregator = require("./server/events/eventAggregator");'
  );
}

// 2. Add API routes in handleApi
// We will insert right before CALENDAR API or ADMIN PANEL
const eventsApiCode = `
  // ===================== NEW EVENTS API =====================
  if (url.pathname.startsWith("/api/events")) {
    if (req.method === "GET" && url.pathname === "/api/events") {
      const city = url.searchParams.get("city") || "";
      const category = url.searchParams.get("category") || "";
      const dateFilter = url.searchParams.get("dateFilter") || "";
      const q = (url.searchParams.get("q") || "").toLowerCase();
      
      let events = await eventAggregator.getEvents();
      
      if (city && city !== "Tümü") {
        events = events.filter(e => e.city.toLowerCase() === city.toLowerCase());
      }
      if (category && category !== "Tümü") {
        events = events.filter(e => e.category === category);
      }
      if (q) {
        events = events.filter(e => 
          e.title.toLowerCase().includes(q) || 
          (e.venueName && e.venueName.toLowerCase().includes(q))
        );
      }
      
      const today = new Date();
      today.setHours(0,0,0,0);
      
      if (dateFilter) {
        if (dateFilter === "Bugün") {
          const todayStr = today.toISOString().slice(0, 10);
          events = events.filter(e => e.startDate.startsWith(todayStr));
        } else if (dateFilter === "Bu Hafta") {
          const endOfWeek = new Date(today);
          endOfWeek.setDate(today.getDate() + (7 - today.getDay()));
          events = events.filter(e => new Date(e.startDate) <= endOfWeek);
        } else if (dateFilter === "Bu Hafta Sonu") {
          const saturday = new Date(today);
          saturday.setDate(today.getDate() + (6 - today.getDay()));
          const sunday = new Date(today);
          sunday.setDate(today.getDate() + (7 - today.getDay()));
          const satStr = saturday.toISOString().slice(0, 10);
          const sunStr = sunday.toISOString().slice(0, 10);
          events = events.filter(e => e.startDate.startsWith(satStr) || e.startDate.startsWith(sunStr));
        } else if (dateFilter === "Bu Ay") {
          const monthStr = today.toISOString().slice(0, 7); // YYYY-MM
          events = events.filter(e => e.startDate.startsWith(monthStr));
        }
      }
      
      // Sort by date
      events.sort((a, b) => new Date(a.startDate) - new Date(b.startDate));
      
      return json(res, 200, { success: true, events, total: events.length });
    }

    if (req.method === "POST" && url.pathname === "/api/events/refresh") {
      const freshEvents = await eventAggregator.getEvents(true);
      return json(res, 200, { success: true, message: "Etkinlikler güncellendi", total: freshEvents.length });
    }

    if (req.method === "GET" && url.pathname.match(/^\\/api\\/events\\/[^/]+$/)) {
      const id = url.pathname.split("/")[3];
      const events = await eventAggregator.getEvents();
      const ev = events.find(e => e.id === id);
      if (ev) return json(res, 200, { success: true, event: ev });
      return json(res, 404, { success: false, message: "Etkinlik bulunamadı." });
    }
  }
`;

if (!content.includes('// ===================== NEW EVENTS API =====================')) {
  content = content.replace(
    '// ===================== CALENDAR API =====================',
    eventsApiCode + '\n  // ===================== CALENDAR API ====================='
  );
}

fs.writeFileSync(serverFile, content);
console.log('Successfully added NEW EVENTS API to server.js');
