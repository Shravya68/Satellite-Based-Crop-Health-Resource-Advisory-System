import { MapContainer, TileLayer, Circle, Marker } from "react-leaflet";
import { useEffect, useState } from "react";
import "leaflet/dist/leaflet.css";

const MapView = () => {
  const [pos, setPos] = useState(null);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition((loc) => {
      setPos([loc.coords.latitude, loc.coords.longitude]);
    });
  }, []);

  if (!pos) return <p>Fetching location...</p>;

  return (
    <MapContainer center={pos} zoom={13} style={{ height: "400px" }}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <Marker position={pos} />
      <Circle center={pos} radius={5000} />
    </MapContainer>
  );
};

export default MapView;
