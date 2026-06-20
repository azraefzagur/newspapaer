const { normalizeEvent, normalizeCategory } = require('./server/events/normalizeEvent');
const { deduplicateEvents } = require('./server/events/eventAggregator');

console.log("--- TEST NORMALIZATION ---");
const raw = {
  title: "Tarkan Konseri Harbiye",
  category: "müzik/konser",
  startDate: "2026-07-15T21:00:00.000Z",
  city: " İstanBul ",
  priceMin: "500",
  imageUrl: ""
};

const norm = normalizeEvent(raw, "Biletix");
console.log("Title:", norm.title === "Tarkan Konseri Harbiye" ? "OK" : "FAIL", norm.title);
console.log("Category:", norm.category === "Konser" ? "OK" : "FAIL", norm.category);
console.log("City:", norm.city === "İstanbul" ? "OK" : "FAIL", norm.city);
console.log("Fallback Image:", norm.imageUrl.includes("unsplash") ? "OK" : "FAIL", norm.imageUrl);
console.log("Price:", norm.priceMin === 500 ? "OK" : "FAIL", norm.priceMin);

console.log("\n--- TEST DEDUPLICATION ---");
const ev1 = normalizeEvent({ ...raw, sourceName: "Biletix", ticketUrl: "url1" });
const ev2 = normalizeEvent({ ...raw, title: "Tarkan Konseri - Harbiye", sourceName: "Passo", ticketUrl: "url2" });
const ev3 = normalizeEvent({ title: "Farklı Etkinlik", category: "Tiyatro", startDate: "2026-07-15T21:00:00.000Z", city: "Ankara" }, "Biletix");

const deduped = deduplicateEvents([ev1, ev2, ev3]);
console.log("Count should be 2:", deduped.length === 2 ? "OK" : "FAIL", deduped.length);

const tarkanEvent = deduped.find(e => e.title.includes("Tarkan"));
console.log("Tarkan sources should be 2:", tarkanEvent.sources.length === 2 ? "OK" : "FAIL", tarkanEvent.sources.length);
console.log("Sources are Biletix and Passo:", tarkanEvent.sources.map(s => s.name).join(', ') === "Biletix, Passo" ? "OK" : "FAIL");
