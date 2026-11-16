import { useRef, useState } from "react";
import textProcessing from "../lib/textProcessing";

const ShareQuake = ({ quake }) => {
   const [copied, setCopied] = useState(false);
   const timer = useRef(null);

   if (!quake?.Magnitude) return null;

   const text = `Gempa M${quake.Magnitude} - ${textProcessing(
      quake.Wilayah,
   )} (${quake.Tanggal} ${quake.Jam})`;

   const share = async () => {
      const url = window.location.href;

      if (navigator.share) {
         try {
            await navigator.share({ title: "Info Gempa", text, url });
         } catch {
            // dibatalkan pengguna
         }
         return;
      }

      try {
         await navigator.clipboard.writeText(`${text} ${url}`);
         setCopied(true);
         clearTimeout(timer.current);
         timer.current = setTimeout(() => setCopied(false), 2000);
      } catch {
         // clipboard tidak tersedia
      }
   };

   return (
      <button
         onClick={share}
         className="rounded-md border border-purple-900 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-purple-950 hover:text-white dark:text-gray-300"
      >
         {copied ? "Tersalin" : "Bagikan"}
      </button>
   );
};

export default ShareQuake;
