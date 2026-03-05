"use client";

import { useEffect, useRef } from "react";
import { FoodSpot } from "@/types";
import { getTypeLabel } from "@/lib/utils";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

interface MapViewProps {
  spots: FoodSpot[];
}

const KARACHI_CENTER: [number, number] = [24.8607, 67.0011];

const emojiIcon = (emoji: string) =>
  L.divIcon({
    html: `<div style="font-size:28px;line-height:1;filter:drop-shadow(0 2px 4px rgba(0,0,0,0.2))">${emoji}</div>`,
    className: "bg-transparent border-none",
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -20],
  });

export default function MapView({ spots }: MapViewProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current) return;

    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
    }

    const map = L.map(mapRef.current).setView(KARACHI_CENTER, 12);
    mapInstanceRef.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 18,
    }).addTo(map);

    spots.forEach((spot) => {
      if (spot.latitude && spot.longitude) {
        const marker = L.marker([spot.latitude, spot.longitude], {
          icon: emojiIcon(spot.image || "🍽️"),
        }).addTo(map);

        marker.bindPopup(`
          <div style="min-width:200px;font-family:system-ui,sans-serif">
            <div style="font-size:14px;font-weight:700;color:#1f2937;margin-bottom:4px">${spot.name}</div>
            <div style="font-size:12px;color:#6b7280;margin-bottom:4px">${getTypeLabel(spot.type)} • ${spot.area}</div>
            <div style="font-size:12px;color:#d97706;font-weight:600;margin-bottom:4px">⭐ ${spot.rating} • ${spot.priceRange}</div>
            <div style="font-size:11px;color:#9ca3af;background:#fffbeb;padding:4px 8px;border-radius:6px;margin-top:4px">
              🍴 Must try: <strong style="color:#1f2937">${spot.popularDish}</strong>
            </div>
          </div>
        `);
      }
    });

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [spots]);

  return (
    <div className="w-full rounded-2xl overflow-hidden border border-gray-200 shadow-lg">
      <div ref={mapRef} className="w-full h-[500px] md:h-[600px]" />
    </div>
  );
}
