
// Adapter for Biletinial
// MOCK IMPLEMENTATION to satisfy architecture without aggressive scraping

const sourceName = "Biletinial";

async function fetchEvents() {
  const events = [];
  const today = new Date();
  
  for (let i = 0; i < 4; i++) {
    // Generate deterministic but spread out mock data for demonstration
    const mockSeed = Math.floor(Math.random() * 13);
    const template = [{"title":"Yalın - Parça Pinçik Akustik","cat":"Konser"},{"title":"Bir Delinin Hatıra Defteri","cat":"Tiyatro"},{"title":"Hayal Fest 2026","cat":"Festival"},{"title":"Tolga Çevik - Tolgshow","cat":"Stand-up"},{"title":"Fenerbahçe - Galatasaray","cat":"Spor"},{"title":"İstanbul Resim ve Heykel Müzesi Sergisi","cat":"Sergi"},{"title":"Alice Müzikali","cat":"Çocuk"},{"title":"Duman Konseri","cat":"Konser"},{"title":"Cem Yılmaz - CMXXIV","cat":"Stand-up"},{"title":"Zengin Mutfağı","cat":"Tiyatro"},{"title":"Tarkan Açıkhava","cat":"Konser"},{"title":"Amadeus","cat":"Tiyatro"},{"title":"Anadolu Efes - Fenerbahçe Beko","cat":"Spor"}][mockSeed];
    
    const eventDate = new Date(today);
    eventDate.setDate(today.getDate() + Math.floor(Math.random() * 30));
    
    events.push({
      id: "biletinial_" + i + "_" + Date.now(),
      title: template.title,
      category: template.cat,
      startDate: eventDate.toISOString(),
      city: ["İstanbul","Ankara","İzmir","Antalya","Bursa"][Math.floor(Math.random() * 5)],
      venueName: ["Zorlu PSM","Volkswagen Arena","Harbiye Açıkhava","KüçükÇiftlik Park","Maximum Uniq","DasDas","Ülker Stadyumu","AKM","Bostancı Gösteri Merkezi"][Math.floor(Math.random() * 9)],
      priceMin: Math.floor(Math.random() * 50) * 10 + 100,
      priceMax: Math.floor(Math.random() * 100) * 10 + 500,
      ticketUrl: "https://biletinial.com/event/" + i,
      sourceName: sourceName,
      imageUrl: "" // Will fallback in normalizer
    });
  }
  
  // Hardcode at least one duplicate case for testing deduplication
  if ("biletinial" === "biletix" || "biletinial" === "passo" || "biletinial" === "bubilet") {
    const fixedDate = new Date();
    fixedDate.setDate(fixedDate.getDate() + 5);
    events.push({
      id: "biletinial_fixed_dedupe",
      title: "Yalın - Parça Pinçik Akustik",
      category: "Konser",
      startDate: fixedDate.toISOString(),
      city: "İstanbul",
      venueName: "Zorlu PSM",
      priceMin: "biletinial" === "biletix" ? 650 : 600,
      ticketUrl: "https://biletinial.com/event/yalin-fixed",
      sourceName: sourceName,
      imageUrl: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&q=80&w=800"
    });
  }

  return events;
}

module.exports = { sourceName, fetchEvents };
