import useUserLocation from "../lib/useUserLocation";
import { quakeDistanceKm } from "../lib/geo";

const DistanceToQuake = ({ quake, className = "" }) => {
   const location = useUserLocation();
   const distance = quakeDistanceKm(location, quake);

   if (distance === null) return null;

   return (
      <span
         className={`text-xs text-slate-500 dark:text-neutral-400 ${className}`}
      >
         ±{Math.round(distance).toLocaleString("id-ID")} km dari lokasi Anda
      </span>
   );
};

export default DistanceToQuake;
