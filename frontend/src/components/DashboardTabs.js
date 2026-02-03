import React, { useState } from "react";
import FullMap from "./FullMap";
import NDVIChart from "./NDVIChart";
import NDWIChart from "./NDWIChart";
import AdvisoryTable from "./AdvisoryTable";


const DashboardTabs = ({ lat, lng }) => {
  const [tab, setTab] = useState("map");

  return (
    <div style={{ height: "100vh" }}>
      {/* Tabs */}
      <div style={styles.tabs}>
        <button onClick={() => setTab("map")}>🗺 Map</button>
        <button onClick={() => setTab("ndvi")}>📊 NDVI</button>
        <button onClick={() => setTab("ndwi")}>💧 NDWI</button>
        <button onClick={() => setTab("advisory")}>📋 Advisory</button>
      </div>

      {/* Content */}
      <div style={{ height: "calc(100vh - 60px)" }}>
        {tab === "map" && <FullMap lat={lat} lng={lng} />}
        {tab === "ndvi" && <NDVIChart />}
        {tab === "ndwi" && <NDWIChart />}
        {tab === "advisory" && <AdvisoryTable />}
      </div>
    </div>
  );
};

const styles = {
  tabs: {
    height: "60px",
    display: "flex",
    justifyContent: "space-around",
    alignItems: "center",
    background: "#1b5e20",
  },
};

export default DashboardTabs;
