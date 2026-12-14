import { useEffect, useState } from "react";

const DISMISS_KEY = "quake_alert_install_dismissed";

const InstallPrompt = () => {
   const [promptEvent, setPromptEvent] = useState(null);

   // shortcut: hanya Chromium yang memicu beforeinstallprompt; iOS Safari butuh instruksi manual
   useEffect(() => {
      if (localStorage.getItem(DISMISS_KEY)) return;

      const onPrompt = (event) => {
         event.preventDefault();
         setPromptEvent(event);
      };
      const onInstalled = () => setPromptEvent(null);

      window.addEventListener("beforeinstallprompt", onPrompt);
      window.addEventListener("appinstalled", onInstalled);
      return () => {
         window.removeEventListener("beforeinstallprompt", onPrompt);
         window.removeEventListener("appinstalled", onInstalled);
      };
   }, []);

   if (!promptEvent) return null;

   const install = async () => {
      promptEvent.prompt();
      await promptEvent.userChoice;
      setPromptEvent(null);
   };

   const dismiss = () => {
      localStorage.setItem(DISMISS_KEY, "1");
      setPromptEvent(null);
   };

   return (
      <div className="fixed bottom-20 right-5 z-40 w-72 max-w-[calc(100vw-2.5rem)] rounded-xl border border-gray-300 bg-white p-3 shadow-lg dark:border-gray-600 dark:bg-gray-900">
         <div className="flex items-start gap-3">
            <div className="flex-1">
               <p className="text-sm font-semibold text-slate-800 dark:text-white">
                  Install Gempa
               </p>
               <p className="text-xs text-slate-500 dark:text-gray-400">
                  Akses cepat dan info gempa saat offline.
               </p>
            </div>
            <button
               onClick={dismiss}
               aria-label="Tutup"
               className="text-slate-400 hover:text-slate-600 dark:hover:text-gray-200"
            >
               ✕
            </button>
         </div>
         <button
            onClick={install}
            className="mt-3 w-full rounded-md bg-purple-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-purple-950"
         >
            Install
         </button>
      </div>
   );
};

export default InstallPrompt;
