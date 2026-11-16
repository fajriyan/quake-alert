import { driver } from "driver.js";
import HomeView from "./HomeView";
import { useBMKGsummary, useGMBKGFeel } from "../../lib/api";
import AutoRefreshToggle from "../../components/AutoRefreshToggle";
import RefreshStatus from "../../components/RefreshStatus";

const Home = () => {
  const {
    data: GT,
    isLoading: loadGT,
    isError: summaryError,
    dataUpdatedAt: summaryUpdatedAt,
    refetch: reGT,
  } = useBMKGsummary();
  const {
    data: GD,
    isLoading: loadGD,
    isError: feelError,
    refetch: reDG,
  } = useGMBKGFeel();

  const driverObj = driver({
    popoverClass: "driverjs-theme",
    showProgress: true,
    steps: [
      {
        element: "#time-is",
        popover: {
          title: "Jam Sekarang",
          description: "Waktu Setempat",
        },
      },
      {
        element: "#image-shakemap",
        popover: {
          title: "Gambar Shakemap",
          description: "Gambar Shakemap dari Lokasi Gempa",
        },
      },
      {
        element: "#highligt",
        popover: {
          title: "Highlight Gempa",
          description: "Berisi informasi data Gempa yang Terbaru",
        },
      },
      {
        element: "#table-feel",
        popover: {
          title: "Gempa Terbaru",
          description: "Data Gempa yang dirasakan ",
        },
      },
    ],
  });

  return (
    <div className="">
      <div className="container mx-auto px-3 pt-5 md:px-0">
        <RefreshStatus
          dataUpdatedAt={summaryUpdatedAt}
          isError={summaryError || feelError}
          isLoading={loadGT || loadGD}
          onRetry={async () => {
            await Promise.all([reGT(), reDG()]);
          }}
        />
      </div>
      <HomeView
        GD={GD}
        GT={GT}
        driverObj={driverObj}
        loadGD={loadGD}
        loadGT={loadGT}
      />
      <AutoRefreshToggle
        interval={60000}
        onRefresh={async () => {
          await reGT();
          await reDG();
        }}
      />
    </div>
  );
};

export default Home;
