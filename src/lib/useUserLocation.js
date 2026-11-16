import { useEffect, useState } from "react";

let cachedLocation = null;
let pendingRequest = null;

const requestLocation = () => {
   if (pendingRequest) return pendingRequest;

   pendingRequest = new Promise((resolve) => {
      if (!navigator.geolocation) {
         resolve(null);
         return;
      }

      navigator.geolocation.getCurrentPosition(
         (position) =>
            resolve({
               lat: position.coords.latitude,
               lon: position.coords.longitude,
            }),
         () => resolve(null),
         { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
      );
   });

   return pendingRequest;
};

const useUserLocation = () => {
   const [location, setLocation] = useState(cachedLocation);

   useEffect(() => {
      if (cachedLocation) return;

      let active = true;
      requestLocation().then((next) => {
         cachedLocation = next;
         if (active) setLocation(next);
      });

      return () => {
         active = false;
      };
   }, []);

   return location;
};

export default useUserLocation;
