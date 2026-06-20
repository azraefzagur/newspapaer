const fs = require('fs');
const path = require('path');
const { normalizeEvent } = require('./normalizeEvent');

// Define adapters to load
const ADAPTERS = [
  'biletixAdapter',
  'biletinialAdapter',
  'bubiletAdapter',
  'passoAdapter',
  'mobiletAdapter',
  'ticketmasterAdapter',
  'eventbriteAdapter',
  'cultureIstanbulAdapter',
  'zorluPsmAdapter',
  'akmAdapter'
];

let eventCache = {
  timestamp: null,
  data: []
};

const CACHE_TTL = 6 * 60 * 60 * 1000; // 6 hours

// Helper to calculate similarity for deduplication
function jaroWinklerDistance(s1, s2) {
  if (s1 === s2) return 1.0;
  // A simplified string distance for basic deduplication:
  const str1 = s1.toLowerCase().replace(/[^a-z0-9]/g, '');
  const str2 = s2.toLowerCase().replace(/[^a-z0-9]/g, '');
  if (str1.includes(str2) || str2.includes(str1)) return 0.8;
  return 0;
}

// Deduplicate algorithm
function deduplicateEvents(events) {
  const deduped = [];
  
  for (const event of events) {
    let matched = false;
    
    for (const existing of deduped) {
      // Must be same city and date (at least same day)
      const date1 = event.startDate.slice(0, 10);
      const date2 = existing.startDate.slice(0, 10);
      
      if (event.city === existing.city && date1 === date2) {
        // Check title and venue similarity
        const titleSim = jaroWinklerDistance(event.title, existing.title);
        const venueSim = jaroWinklerDistance(event.venueName || "", existing.venueName || "");
        
        if (titleSim > 0.7 || (titleSim > 0.5 && venueSim > 0.7)) {
          // Merge them
          existing.sources = existing.sources || [];
          if (!existing.sources.some(s => s.name === event.sourceName)) {
            existing.sources.push({
              name: event.sourceName,
              logo: event.sourceLogo,
              ticketUrl: event.ticketUrl,
              priceMin: event.priceMin,
              priceMax: event.priceMax
            });
            // Update min/max price for the aggregate card
            if (event.priceMin < existing.priceMin || existing.priceMin === 0) existing.priceMin = event.priceMin;
            if (event.priceMax > existing.priceMax) existing.priceMax = event.priceMax;
            if (!existing.isFree && event.isFree) existing.isFree = true;
          }
          matched = true;
          break;
        }
      }
    }
    
    if (!matched) {
      event.sources = [{
        name: event.sourceName,
        logo: event.sourceLogo,
        ticketUrl: event.ticketUrl,
        priceMin: event.priceMin,
        priceMax: event.priceMax
      }];
      deduped.push(event);
    }
  }
  
  return deduped;
}

async function fetchFromAdapters() {
  const allEvents = [];
  
  for (const adapterName of ADAPTERS) {
    try {
      const adapterPath = path.join(__dirname, 'sources', `${adapterName}.js`);
      if (fs.existsSync(adapterPath)) {
        const adapter = require(adapterPath);
        if (typeof adapter.fetchEvents === 'function') {
          const rawEvents = await adapter.fetchEvents();
          const sourceName = adapter.sourceName || adapterName.replace('Adapter', '');
          const normalized = rawEvents.map(e => normalizeEvent(e, sourceName));
          allEvents.push(...normalized);
        }
      }
    } catch (e) {
      console.error(`[EventAggregator] Hata - ${adapterName}:`, e.message);
    }
  }
  
  return deduplicateEvents(allEvents);
}

async function getEvents(forceRefresh = false) {
  const now = Date.now();
  if (!forceRefresh && eventCache.timestamp && (now - eventCache.timestamp < CACHE_TTL)) {
    return eventCache.data;
  }
  
  console.log("[EventAggregator] Fetching fresh events from sources...");
  const freshEvents = await fetchFromAdapters();
  
  // Clean up past events
  const today = new Date().toISOString().slice(0, 10);
  const activeEvents = freshEvents.filter(e => e.startDate >= today || (e.endDate && e.endDate >= today));
  
  eventCache.timestamp = now;
  eventCache.data = activeEvents;
  
  return activeEvents;
}

module.exports = { getEvents, deduplicateEvents };
