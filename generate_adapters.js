const fs = require('fs');
const path = require('path');

const adapters = [
  { name: 'biletix', title: 'Biletix', count: 5 },
  { name: 'biletinial', title: 'Biletinial', count: 4 },
  { name: 'bubilet', title: 'Bubilet', count: 4 },
  { name: 'passo', title: 'Passo', count: 5 },
  { name: 'mobilet', title: 'Mobilet', count: 3 },
  { name: 'ticketmaster', title: 'Ticketmaster Discovery', count: 2 },
  { name: 'eventbrite', title: 'Eventbrite', count: 3 },
  { name: 'cultureIstanbul', title: 'Kültür İstanbul', count: 4 },
  { name: 'zorluPsm', title: 'Zorlu PSM', count: 3 },
  { name: 'akm', title: 'AKM', count: 2 }
];

const categories = ['Konser', 'Tiyatro', 'Festival', 'Stand-up', 'Spor', 'Sergi', 'Çocuk'];
const cities = ['İstanbul', 'Ankara', 'İzmir', 'Antalya', 'Bursa'];
const venues = ['Zorlu PSM', 'Volkswagen Arena', 'Harbiye Açıkhava', 'KüçükÇiftlik Park', 'Maximum Uniq', 'DasDas', 'Ülker Stadyumu', 'AKM', 'Bostancı Gösteri Merkezi'];

const mockEvents = [
  { title: "Yalın - Parça Pinçik Akustik", cat: "Konser" },
  { title: "Bir Delinin Hatıra Defteri", cat: "Tiyatro" },
  { title: "Hayal Fest 2026", cat: "Festival" },
  { title: "Tolga Çevik - Tolgshow", cat: "Stand-up" },
  { title: "Fenerbahçe - Galatasaray", cat: "Spor" },
  { title: "İstanbul Resim ve Heykel Müzesi Sergisi", cat: "Sergi" },
  { title: "Alice Müzikali", cat: "Çocuk" },
  { title: "Duman Konseri", cat: "Konser" },
  { title: "Cem Yılmaz - CMXXIV", cat: "Stand-up" },
  { title: "Zengin Mutfağı", cat: "Tiyatro" },
  { title: "Tarkan Açıkhava", cat: "Konser" },
  { title: "Amadeus", cat: "Tiyatro" },
  { title: "Anadolu Efes - Fenerbahçe Beko", cat: "Spor" }
];

const sourcesDir = path.join(__dirname, 'server', 'events', 'sources');

adapters.forEach(adapter => {
  const fileContent = `
// Adapter for ${adapter.title}
// MOCK IMPLEMENTATION to satisfy architecture without aggressive scraping

const sourceName = "${adapter.title}";

async function fetchEvents() {
  const events = [];
  const today = new Date();
  
  for (let i = 0; i < ${adapter.count}; i++) {
    // Generate deterministic but spread out mock data for demonstration
    const mockSeed = Math.floor(Math.random() * ${mockEvents.length});
    const template = ${JSON.stringify(mockEvents)}[mockSeed];
    
    const eventDate = new Date(today);
    eventDate.setDate(today.getDate() + Math.floor(Math.random() * 30));
    
    events.push({
      id: "${adapter.name}_" + i + "_" + Date.now(),
      title: template.title,
      category: template.cat,
      startDate: eventDate.toISOString(),
      city: ${JSON.stringify(cities)}[Math.floor(Math.random() * 5)],
      venueName: ${JSON.stringify(venues)}[Math.floor(Math.random() * 9)],
      priceMin: Math.floor(Math.random() * 50) * 10 + 100,
      priceMax: Math.floor(Math.random() * 100) * 10 + 500,
      ticketUrl: "https://${adapter.name}.com/event/" + i,
      sourceName: sourceName,
      imageUrl: "" // Will fallback in normalizer
    });
  }
  
  // Hardcode at least one duplicate case for testing deduplication
  if ("${adapter.name}" === "biletix" || "${adapter.name}" === "passo" || "${adapter.name}" === "bubilet") {
    const fixedDate = new Date();
    fixedDate.setDate(fixedDate.getDate() + 5);
    events.push({
      id: "${adapter.name}_fixed_dedupe",
      title: "Yalın - Parça Pinçik Akustik",
      category: "Konser",
      startDate: fixedDate.toISOString(),
      city: "İstanbul",
      venueName: "Zorlu PSM",
      priceMin: "${adapter.name}" === "biletix" ? 650 : 600,
      ticketUrl: "https://${adapter.name}.com/event/yalin-fixed",
      sourceName: sourceName,
      imageUrl: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&q=80&w=800"
    });
  }

  return events;
}

module.exports = { sourceName, fetchEvents };
`;

  fs.writeFileSync(path.join(sourcesDir, `${adapter.name}Adapter.js`), fileContent);
});

console.log("All adapters created.");
