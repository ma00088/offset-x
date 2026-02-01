
import { useState, useEffect, useRef } from "react";
import { MapPin, Filter, Calendar } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type * as Leaflet from 'leaflet';

declare global {
  interface Window {
    L;
  }
}

// ─────────────────────────────────────────────
// NO API KEY NEEDED. Fully free.
// ─────────────────────────────────────────────

const hotspots = [
  { id: 1, name: "Muharraq Coast", severity: "high", lat: 26.25, lng: 50.62 },
  { id: 2, name: "Hidd Industrial", severity: "medium", lat: 26.22, lng: 50.65 },
  { id: 3, name: "Tubli Bay", severity: "high", lat: 26.18, lng: 50.55 },
  { id: 4, name: "Amwaj Islands", severity: "low", lat: 26.28, lng: 50.68 },
  { id: 5, name: "Sitra Coast", severity: "medium", lat: 26.15, lng: 50.62 },
];

const severityColors = {
  high: { bg: "bg-red-500", hex: "#ef4444" },
  medium: { bg: "bg-yellow-500", hex: "#eab308" },
  low: { bg: "bg-green-500", hex: "#22c55e" },
};

// ─────────────────────────────────────────────
// Loads Leaflet's CSS and JS dynamically.
// Resolves once window.L (Leaflet) is available.
// ─────────────────────────────────────────────
function loadLeaflet(): Promise<typeof Leaflet> {
  return new Promise((resolve, reject) => {
    if ((window).L) {
      resolve((window).L);
      return;
    }

    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    document.head.appendChild(link);

    const script = document.createElement("script");
    script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    script.async = true;

    script.onload = () => resolve((window).L);
    script.onerror = () => reject(new Error("Failed to load Leaflet"));

    document.head.appendChild(script);
  });
}
// ─────────────────────────────────────────────
// Creates an SVG pin icon for a given severity
// ─────────────────────────────────────────────
function createMarkerIcon(L, severity) {
  const color = severityColors[severity].hex;
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="40" viewBox="0 0 32 40">
      <defs>
        <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#000" flood-opacity="0.4"/>
        </filter>
      </defs>
      <path d="M16 0C7.16 0 0 7.16 0 16c0 11.25 16 24 16 24s16-12.75 16-24C32 7.16 24.84 0 16 0z" fill="${color}" filter="url(#shadow)"/>
      <circle cx="16" cy="16" r="7" fill="white" opacity="0.9"/>
    </svg>
  `;
  return L.divIcon({
    html: svg,
    iconSize: [32, 40],
    iconAnchor: [16, 40],
    popupAnchor: [0, -36],
    className: "",
  });
}

export default function HeatMap() {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [selectedTimePeriod, setSelectedTimePeriod] = useState("30days");
  const [mapError, setMapError] = useState(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const layersRef = useRef([]);

  // ─── Initialize map once on mount ───────────────────────────────────
  useEffect(() => {
    if (!mapRef.current) return;
    let cancelled = false;

    async function init() {
      try {
        const L = await loadLeaflet();
        if (cancelled) return;

        const map = L.map(mapRef.current, {
          center: [26.21, 50.61],
          zoom: 10,
          zoomControl: true,
        });

        // OpenStreetMap tiles — free, no key required
        L.tileLayer(
          "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
          {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            maxZoom: 19,
          }
        ).addTo(map);

        mapInstanceRef.current = map;
        setMapLoaded(true);
      } catch (err) {
        if (!cancelled) setMapError(err.message);
      }
    }

    init();

    return () => {
      cancelled = true;
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // ─── Render / update markers when filter changes ─────────────────────
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !window.L) return;
    const L = window.L;

    // Clear previous layers
    layersRef.current.forEach((layer) => map.removeLayer(layer));
    layersRef.current = [];

    const filtered = hotspots.filter(
      (spot) => selectedFilter === "all" || spot.severity === selectedFilter
    );

    filtered.forEach((spot) => {
      const color = severityColors[spot.severity];

      // Glow circle
      const circle = L.circle([spot.lat, spot.lng], {
        radius: 800,
        color: color.hex,
        fillColor: color.hex,
        fillOpacity: 0.15,
        opacity: 0.4,
        weight: 2,
      }).addTo(map);

      // Pin marker + popup
      const marker = L.marker([spot.lat, spot.lng], {
        icon: createMarkerIcon(L, spot.severity),
      })
        .addTo(map)
        .bindPopup(
          `<div style="font-family: system-ui, sans-serif; padding: 4px 2px; min-width: 130px;">
            <p style="margin: 0 0 4px; font-weight: 600; font-size: 14px; color: #1e293b;">${spot.name}</p>
            <p style="margin: 0; font-size: 12px; color: #64748b; text-transform: capitalize;">
              <span style="display:inline-block; width:8px; height:8px; border-radius:50%; background:${color.hex}; margin-right:6px;"></span>
              ${spot.severity} density
            </p>
          </div>`,
          { maxWidth: 200 }
        );

      layersRef.current.push(circle, marker);
    });
  }, [selectedFilter, mapLoaded]);

  return (
    <div className="container py-8">
      {/* Header */}
      <div className="mb-8 animate-fade-in">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
          Algae <span className="text-primary">Heat Map</span>
        </h1>
        <p className="text-foreground/70 max-w-2xl">
          Satellite-tracked algae bloom hotspots across Bahrain's coastal regions.
          Monitor density and frequency in real-time.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-6 animate-fade-in" style={{ animationDelay: "100ms" }}>
        <Select value={selectedFilter} onValueChange={setSelectedFilter}>
          <SelectTrigger className="w-[180px] bg-card border-foreground/20 text-foreground">
            <Filter className="h-4 w-4 mr-2 text-foreground/60" />
            <SelectValue placeholder="Filter by severity" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Severities</SelectItem>
            <SelectItem value="high">High Density</SelectItem>
            <SelectItem value="medium">Medium Density</SelectItem>
            <SelectItem value="low">Low Density</SelectItem>
          </SelectContent>
        </Select>

        <Select value={selectedTimePeriod} onValueChange={setSelectedTimePeriod}>
          <SelectTrigger className="w-[180px] bg-card border-foreground/20 text-foreground">
            <Calendar className="h-4 w-4 mr-2 text-foreground/60" />
            <SelectValue placeholder="Time period" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7days">Last 7 Days</SelectItem>
            <SelectItem value="30days">Last 30 Days</SelectItem>
            <SelectItem value="90days">Last 90 Days</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Map + Sidebar */}
      <div className="grid gap-6 lg:grid-cols-4">
        {/* Map Panel */}
        <div
          className="lg:col-span-3 glass-card rounded-2xl overflow-hidden animate-fade-in"
          style={{ animationDelay: "200ms" }}
        >
          {/* Error */}
          {mapError && (
            <div className="h-[500px] flex flex-col items-center justify-center bg-red-950/40 p-6 text-center">
              <p className="text-red-400 font-semibold mb-2">Map failed to load</p>
              <p className="text-foreground/60 text-sm max-w-sm">
                Make sure you have a stable internet connection. The map loads tiles from OpenStreetMap.
              </p>
              <p className="text-foreground/40 text-xs mt-2">{mapError}</p>
            </div>
          )}

          {/* Loading */}
          {!mapLoaded && !mapError && (
            <div className="h-[500px] flex items-center justify-center bg-gradient-to-br from-ocean-green/50 to-dark-green/50">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/10 mb-4 animate-spin">
                  <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                  </svg>
                </div>
                <p className="text-foreground/60 text-sm">Loading map...</p>
              </div>
            </div>
          )}

          {/* Leaflet container */}
          <div
            ref={mapRef}
            className="w-full"
            style={{ height: "500px", display: mapLoaded ? "block" : "none" }}
          />
        </div>

        {/* Hotspots Sidebar */}
        <div
          className="glass-card rounded-2xl p-6 animate-fade-in"
          style={{ animationDelay: "300ms" }}
        >
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Active Hotspots
          </h3>

          <div className="space-y-3">
            {hotspots
              .filter((spot) => selectedFilter === "all" || spot.severity === selectedFilter)
              .map((spot) => (
                <div
                  key={spot.id}
                  className="flex items-center gap-3 p-3 rounded-xl bg-background/30 hover:bg-background/50 transition-colors cursor-pointer group"
                  onClick={() => {
                    if (mapInstanceRef.current) {
                      mapInstanceRef.current.setView([spot.lat, spot.lng], 13, {
                        pan: { animate: true },
                        zoom: { animate: true },
                      });
                    }
                  }}
                >
                  <div className={`h-3 w-3 rounded-full ${severityColors[spot.severity].bg}`} />
                  <div className="flex-1">
                    <p className="font-medium text-foreground group-hover:text-primary transition-colors">
                      {spot.name}
                    </p>
                    <p className="text-xs text-foreground/60 capitalize">
                      {spot.severity} density
                    </p>
                  </div>
                  <MapPin className="h-4 w-4 text-foreground/40 group-hover:text-primary transition-colors" />
                </div>
              ))}
          </div>

          {/* Legend */}
          <div className="mt-6 pt-4 border-t border-foreground/10">
            <span className="text-sm text-foreground/60">Legend</span>
            <div className="mt-3 space-y-2">
              {Object.entries(severityColors).map(([severity, color]) => (
                <div key={severity} className="flex items-center gap-2">
                  <div className={`h-2 w-2 rounded-full ${color.bg}`} />
                  <span className="text-sm text-foreground/70 capitalize">
                    {severity} Density
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}