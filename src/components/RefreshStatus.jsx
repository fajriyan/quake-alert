import { useState } from "react";
import dayjs from "../lib/dayjsConfig";

const RefreshStatus = ({ dataUpdatedAt, isError, isLoading, onRetry }) => {
   const [retrying, setRetrying] = useState(false);

   const handleRetry = async () => {
      if (typeof onRetry !== "function") return;

      setRetrying(true);
      try {
         await onRetry();
      } finally {
         setRetrying(false);
      }
   };

   const busy = retrying || isLoading;

   return (
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-slate-200 px-3 py-2 text-xs dark:border-gray-600">
         <span
            className={
               isError
                  ? "text-red-600 dark:text-red-400"
                  : "text-slate-500 dark:text-neutral-400"
            }
         >
            {isError
               ? "Gagal memuat data gempa."
               : dataUpdatedAt
                 ? `Terakhir diperbarui ${dayjs(dataUpdatedAt)
                      .tz("Asia/Jakarta")
                      .format("HH:mm:ss")} WIB`
                 : "Belum ada data."}
         </span>
         <button
            onClick={handleRetry}
            disabled={busy}
            className="rounded-md border border-purple-900 px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-purple-950 hover:text-white disabled:opacity-50 dark:text-gray-300"
         >
            {busy ? "Memuat..." : "Muat ulang"}
         </button>
      </div>
   );
};

export default RefreshStatus;
