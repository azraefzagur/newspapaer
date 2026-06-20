const crypto = require("crypto");

/**
 * Normalizes an event from any source into the standard schema.
 */
function normalizeEvent(rawEvent, sourceName) {
  return {
    id: rawEvent.id || crypto.randomUUID(),
    title: String(rawEvent.title || "").trim(),
    description: String(rawEvent.description || "").trim(),
    category: normalizeCategory(rawEvent.category),
    startDate: rawEvent.startDate ? new Date(rawEvent.startDate).toISOString() : new Date().toISOString(),
    endDate: rawEvent.endDate ? new Date(rawEvent.endDate).toISOString() : null,
    city: normalizeCity(rawEvent.city),
    district: String(rawEvent.district || "").trim(),
    venueName: String(rawEvent.venueName || "").trim(),
    venueAddress: String(rawEvent.venueAddress || "").trim(),
    latitude: parseFloat(rawEvent.latitude) || null,
    longitude: parseFloat(rawEvent.longitude) || null,
    priceMin: parseFloat(rawEvent.priceMin) || 0,
    priceMax: parseFloat(rawEvent.priceMax) || parseFloat(rawEvent.priceMin) || 0,
    currency: rawEvent.currency || "TRY",
    ticketUrl: rawEvent.ticketUrl || "",
    sourceName: sourceName || rawEvent.sourceName || "Bilinmiyor",
    sourceLogo: getSourceLogo(sourceName || rawEvent.sourceName),
    sourceEventId: String(rawEvent.sourceEventId || rawEvent.id || ""),
    imageUrl: rawEvent.imageUrl || getFallbackImage(rawEvent.category),
    imageAlt: rawEvent.imageAlt || rawEvent.title || "",
    imageCredit: rawEvent.imageCredit || sourceName || "",
    isFree: rawEvent.isFree || (parseFloat(rawEvent.priceMin) === 0),
    tags: Array.isArray(rawEvent.tags) ? rawEvent.tags : [],
    popularityScore: parseInt(rawEvent.popularityScore, 10) || Math.floor(Math.random() * 100),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    sources: [] // used later for deduplication
  };
}

function normalizeCategory(cat) {
  if (!cat) return "Diğer";
  const lower = String(cat).toLowerCase();
  if (lower.includes("konser") || lower.includes("müzik") || lower.includes("music") || lower.includes("concert")) return "Konser";
  if (lower.includes("tiyatro") || lower.includes("theatre") || lower.includes("oyun") || lower.includes("sahne")) return "Tiyatro";
  if (lower.includes("festival")) return "Festival";
  if (lower.includes("stand") || lower.includes("komedi") || lower.includes("comedy") || lower.includes("standup")) return "Stand-up";
  if (lower.includes("spor") || lower.includes("sport") || lower.includes("futbol") || lower.includes("basketbol")) return "Spor";
  if (lower.includes("sergi") || lower.includes("exhibition") || lower.includes("sanat") || lower.includes("müze")) return "Sergi";
  if (lower.includes("çocuk") || lower.includes("kids") || lower.includes("aile")) return "Çocuk";
  if (lower.includes("eğitim") || lower.includes("workshop") || lower.includes("atölye")) return "Atölye";
  return "Diğer";
}

function normalizeCity(city) {
  if (!city) return "İstanbul";
  const c = String(city).trim().toUpperCase();
  if (c.includes("İSTANBUL") || c.includes("ISTANBUL")) return "İstanbul";
  if (c.includes("ANKARA")) return "Ankara";
  if (c.includes("İZMİR") || c.includes("IZMIR")) return "İzmir";
  if (c.includes("ANTALYA")) return "Antalya";
  if (c.includes("BURSA")) return "Bursa";
  // Capitalize first letter logic
  return city.charAt(0).toUpperCase() + city.slice(1).toLowerCase();
}

function getSourceLogo(sourceName) {
  const logos = {
    "Biletix": "/assets/logos/biletix.svg",
    "Biletinial": "/assets/logos/biletinial.svg",
    "Bubilet": "/assets/logos/bubilet.svg",
    "Passo": "/assets/logos/passo.svg",
    "Mobilet": "/assets/logos/mobilet.svg",
    "Ticketmaster": "/assets/logos/ticketmaster.svg",
    "Eventbrite": "/assets/logos/eventbrite.svg",
    "Kültür İstanbul": "/assets/logos/kulturistanbul.svg",
    "Zorlu PSM": "/assets/logos/zorlu.svg",
    "AKM": "/assets/logos/akm.svg",
    "Meetup": "/assets/logos/meetup.svg"
  };
  return logos[sourceName] || "/assets/logos/default-ticket.svg";
}

function getFallbackImage(category) {
  const cat = normalizeCategory(category);
  const fallbacks = {
    "Konser": "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&q=80&w=800",
    "Tiyatro": "https://images.unsplash.com/photo-1507676184212-d0330a151f96?auto=format&fit=crop&q=80&w=800",
    "Festival": "https://images.unsplash.com/photo-1533174000228-db624c9c2295?auto=format&fit=crop&q=80&w=800",
    "Stand-up": "https://images.unsplash.com/photo-1585699324551-f6c309eedeca?auto=format&fit=crop&q=80&w=800",
    "Spor": "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=800",
    "Sergi": "https://images.unsplash.com/photo-1536924940846-227afb31e2a5?auto=format&fit=crop&q=80&w=800",
    "Çocuk": "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=80&w=800",
    "Atölye": "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800"
  };
  return fallbacks[cat] || "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=800";
}

module.exports = { normalizeEvent, normalizeCategory, normalizeCity };
