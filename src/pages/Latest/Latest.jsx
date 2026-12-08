import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import LatestView from "./LatestView";
import { useGMBKGTerkini } from "../../lib/api";
import AutoRefreshToggle from "../../components/AutoRefreshToggle";
import RefreshStatus from "../../components/RefreshStatus";
import { exportRowsToCSV, exportRowsToJSON } from "../../lib/exportData";
import { buildHotspots } from "../../lib/hotspotCluster";
import { filterGempa } from "../../lib/filterGempa";
import useUserLocation from "../../lib/useUserLocation";
import { quakeDistanceKm } from "../../lib/geo";

const exportHeaders = [
   "Tanggal",
   "Jam",
   "Lintang",
   "Bujur",
   "Magnitude",
   "Kedalaman",
   "Wilayah",
   "Potensi",
];

const Latest = () => {
   const {
      data: GD,
      isLoading: loadGD,
      isError,
      dataUpdatedAt,
      refetch: reGD,
   } = useGMBKGTerkini();
   const [isOpen, setIsOpen] = useState(false);
   const [open, setOpen] = useState(false);
   const [params] = useSearchParams();

   const location = useUserLocation();
   const filtered = filterGempa(GD, params);
   const rows =
      params.get("dekat") === "1" && location
         ? [...filtered].sort(
              (a, b) =>
                 (quakeDistanceKm(location, a) ?? Infinity) -
                 (quakeDistanceKm(location, b) ?? Infinity),
           )
         : filtered;
   const hotspots = buildHotspots(rows, 30);

   return (
      <div className="">
         <div className="container mx-auto px-3 pt-4 md:px-0">
            <RefreshStatus
               dataUpdatedAt={dataUpdatedAt}
               isError={isError}
               isLoading={loadGD}
               onRetry={reGD}
            />
         </div>
         <LatestView
            GD={rows}
            total={GD?.length ?? 0}
            exportToCSV={() =>
               exportRowsToCSV(
                  rows.map((g) => [
                     g.Tanggal,
                     g.Jam,
                     g.Lintang,
                     g.Bujur,
                     g.Magnitude,
                     g.Kedalaman,
                     g.Wilayah,
                     g.Potensi,
                  ]) || [],
                  exportHeaders,
               )
            }
            exportToJSON={() => exportRowsToJSON(rows)}
            isOpen={isOpen}
            loadGD={loadGD}
            setIsOpen={setIsOpen}
            setOpen={setOpen}
            open={open}
            hotspots={hotspots}
         />
         <AutoRefreshToggle
            interval={60000}
            onRefresh={async () => {
               await reGD();
            }}
         />
      </div>
   );
};

export default Latest;
