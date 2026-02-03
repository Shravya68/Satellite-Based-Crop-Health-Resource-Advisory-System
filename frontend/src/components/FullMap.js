import React from "react";
import { MapContainer, TileLayer, Marker, Circle } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix marker icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const FullMap = ({ lat, lng }) => {
  return (
    <MapContainer
      center={[lat, lng]}
      zoom={17}                 // 👈 LAND LEVEL ZOOM
      style={{ height: "100vh", width: "100%" }}
      scrollWheelZoom={true}    // 👈 farmer can zoom out
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* Farmer location marker */}
      <Marker position={[lat, lng]} />

      {/* Land radius (small) */}
      <Circle
        center={[lat, lng]}
        radius={100}            // 👈 100 meters (small farm area)
        pathOptions={{
          color: "green",
          fillColor: "green",
          fillOpacity: 0.3,
        }}
      />
    </MapContainer>
  );
};

export default FullMap;
