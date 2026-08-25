"use client";

import React from "react";
import { MapContainer, TileLayer, Marker as LeafletMarker, Popup } from "react-leaflet";
import L from "leaflet";
import { CoffeeShop } from "@/app/data/coffeeShops";

interface CoffeeMapProps {
  coffeeShops: CoffeeShop[];
  selectedId: number | null;
  onMarkerClick: (id: number) => void;
  theme?: "shanghai" | "baltimore";
  center?: [number, number];
  zoom?: number;
}

const createMarkerIcon = (selected: boolean, theme: "shanghai" | "baltimore") => {
  const palette = theme === "baltimore"
    ? { fill: "#1d4ed8", glow: "#93c5fd" }
    : { fill: "#b45309", glow: "#fdba74" };

  const size = selected ? 28 : 20;

  return L.divIcon({
    html: `<div style="width:${size}px;height:${size}px;border-radius:9999px;background:${palette.fill};border:3px solid white;box-shadow:0 0 0 4px ${palette.glow};"></div>`,
    className: "",
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
};

export default function CoffeeMap({
  coffeeShops,
  selectedId,
  onMarkerClick,
  theme = "shanghai",
  center = [31.2304, 121.4724],
  zoom = 12,
}: CoffeeMapProps) {
  return (
    <MapContainer
      center={center}
      zoom={zoom}
      style={{ height: "100%", width: "100%" }}
      className="rounded-lg"
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />

      {coffeeShops.map((shop) => (
        <React.Fragment key={shop.id}>
          <LeafletMarker
            key={`custom-${shop.id}`}
            position={[shop.lat, shop.lng]}
            icon={createMarkerIcon(selectedId === shop.id, theme)}
            eventHandlers={{
              click: () => onMarkerClick(shop.id),
            }}
          >
            <Popup>
              <div className="font-semibold text-sm">{shop.name}</div>
              <div className="text-xs text-gray-600">{shop.neighborhood}</div>
            </Popup>
          </LeafletMarker>

          {/* Default Leaflet marker removed — only custom themed markers remain */}
        </React.Fragment>
      ))}
    </MapContainer>
  );
}
