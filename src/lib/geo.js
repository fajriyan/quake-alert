const EARTH_RADIUS_KM = 6371;

const toRad = (deg) => (deg * Math.PI) / 180;

export const haversineKm = (lat1, lon1, lat2, lon2) => {
   const dLat = toRad(lat2 - lat1);
   const dLon = toRad(lon2 - lon1);

   const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(lat1)) *
         Math.cos(toRad(lat2)) *
         Math.sin(dLon / 2) ** 2;

   return EARTH_RADIUS_KM * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

export const parseQuakeCoordinates = (quake) => {
   const [lat, lon] = String(quake?.Coordinates || "")
      .split(",")
      .map((part) => parseFloat(part));

   if (Number.isFinite(lat) && Number.isFinite(lon)) return { lat, lon };
   return null;
};

export const quakeDistanceKm = (location, quake) => {
   if (!location) return null;

   const coords = parseQuakeCoordinates(quake);
   if (!coords) return null;

   return haversineKm(location.lat, location.lon, coords.lat, coords.lon);
};
