import React, { useEffect, useState } from "react";
import DashboardTabs from "../components/DashboardTabs";

const Dashboard = () => {
  const [coords, setCoords] = useState(null);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
      },
      () => alert("Please allow location access 🌍")
    );
  }, []);

  if (!coords) {
    return <h2 style={{ textAlign: "center" }}>📍 Fetching location...</h2>;
  }

  return <DashboardTabs lat={coords.lat} lng={coords.lng} />;
};

export default Dashboard;
