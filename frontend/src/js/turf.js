// Create a radius circle GeoJSON
export function radiusGeoJSON(start, radiusValue, unit = 'm') {
  // Convert to meters
  const unitConversions = {
    'm': 1,
    'km': 1000,
    'mi': 1609.34
  };
  
  const radiusMeters = parseFloat(radiusValue) * unitConversions[unit];
  
  if (isNaN(radiusMeters) || radiusMeters <= 0) {
    throw new Error('Invalid radius value');
  }
  
  // Handle both lon/lng formats
  const lon = start.lon || start.lng;
  const lat = start.lat;
  
  // Ensure start has valid coordinates
  if (!start || typeof lon !== 'number' || typeof lat !== 'number') {
    throw new Error('Invalid start coordinates');
  }
  
  const center = [lon, lat]; // GeoJSON uses [lon, lat]
  return window.turf.circle(center, radiusMeters / 1000, { steps: 128, units: "kilometers" });
}

export function intersectFeatures(features) {
  return features.reduce((acc, f) => (acc ? window.turf.intersect(acc, f) : f));
}

export function differenceFeatures(features) {
  return features.reduce((acc, f) => (acc ? window.turf.difference(acc, f) : f));
}
