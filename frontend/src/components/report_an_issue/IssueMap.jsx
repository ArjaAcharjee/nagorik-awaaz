import { useState, useEffect } from "react";

import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents,
  useMap,
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix default marker icon
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

// Handle Map Click
function MapClickHandler({ onLocationSelect }) {
  useMapEvents({
    click(e) {
      onLocationSelect({
        latitude: e.latlng.lat,
        longitude: e.latlng.lng,
      });
    },
  });

  return null;
}

// Automatically Center Map
function MapUpdater({ position }) {
  const map = useMap();

  useEffect(() => {
    if (!position) return;

    map.flyTo(position, 16, {
      animate: true,
      duration: 1.5,
    });
  }, [position[0], position[1], map]);

  return null;
}

// Main Map Component
function IssueMap({ onLocationSelect, location }) {
  const defaultPosition = [22.7215, 88.4814];

  const [position, setPosition] = useState(defaultPosition);

  // Update Position from GPS or Location Input
  useEffect(() => {
    if (!location) return;

    const coordinates = location.split(",").map(Number);

    if (coordinates.length !== 2) return;

    const [latitude, longitude] = coordinates;

    if (
      Number.isFinite(latitude) &&
      Number.isFinite(longitude) &&
      latitude >= -90 &&
      latitude <= 90 &&
      longitude >= -180 &&
      longitude <= 180
    ) {
      setPosition([latitude, longitude]);
    }
  }, [location]);

  // Handle Manual Map Selection
  const handleLocationSelect = ({ latitude, longitude }) => {
    setPosition([latitude, longitude]);

    onLocationSelect({
      latitude,
      longitude,
    });
  };

  return (
    <div className="h-64 w-full overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700">
      <MapContainer
        center={defaultPosition}
        zoom={13}
        scrollWheelZoom={true}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Automatically Center Map */}
        <MapUpdater position={position} />

        {/* Manual Location Selection */}
        <MapClickHandler onLocationSelect={handleLocationSelect} />

        {/* Location Marker */}
        <Marker position={position} />
      </MapContainer>
    </div>
  );
}

export default IssueMap;
