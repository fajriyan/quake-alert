const TsunamiBadge = ({ potensi, className = "" }) => {
   if (!/tsunami/i.test(String(potensi || ""))) return null;

   return (
      <span
         className={`inline-flex items-center rounded-full bg-red-100 px-2 py-0.5 text-[11px] font-semibold text-red-700 dark:bg-red-500/20 dark:text-red-300 ${className}`}
      >
         Berpotensi Tsunami
      </span>
   );
};

export default TsunamiBadge;
