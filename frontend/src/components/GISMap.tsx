import React, { useEffect, useRef } from 'react';
import L from 'leaflet';

// You MUST import the Leaflet CSS for the map to display correctly
import 'leaflet/dist/leaflet.css';

// --- Interface Definitions (same as before) ---
interface Zone {
  id: string;
  name: string;
  code: string;
  centerLat: number;
  centerLng: number;
  _count: {
    msmeUsers: number;
    infraAssets: number;
    trainingSessions: number;
  };
}

interface GISMapProps {
  zones: Zone[];
  selectedZone: Zone | null;
  onZoneSelect: (zone: Zone) => void;
}

const GISMap: React.FC<GISMapProps> = ({ zones, selectedZone, onZoneSelect }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.Layer[]>([]); // Ref to hold marker layers for easy cleanup

  // Effect to initialize the map once
  useEffect(() => {
    // Check if the map container is available and the map instance hasn't been created
    if (mapRef.current && !mapInstanceRef.current) {
      // Create map instance
      const map = L.map(mapRef.current).setView([28.6139, 77.2090], 10); // Centered on Delhi

      // Add tile layer
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(map);
      
      // Store the map instance in the ref
      mapInstanceRef.current = map;
    }
    
    // Cleanup function: remove the map when the component unmounts
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []); // Empty dependency array ensures this runs only once

  // Effect to update markers when zones or selectedZone change
  useEffect(() => {
    if (mapInstanceRef.current && zones.length > 0) {
      updateMapMarkers();
    }
  }, [zones, selectedZone]); // Reruns when data changes

  // This function is now empty as initialization is handled in useEffect
  const initializeMap = () => {};

  const updateMapMarkers = () => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // 1. Clear existing markers from the map and the ref
    markersRef.current.forEach(marker => marker.remove());
    markersRef.current = [];

    // 2. Add new markers for each zone
    zones.forEach((zone) => {
      const isSelected = selectedZone?.id === zone.id;
      
      // Create custom HTML for the icon
      const iconHtml = `
        <div class="w-8 h-8 ${isSelected ? 'bg-indigo-600 scale-125' : 'bg-blue-500'} 
             rounded-full flex items-center justify-center text-white text-xs 
             font-bold shadow-lg ring-2 ${isSelected ? 'ring-indigo-300' : 'ring-white'}">
          ${zone.code}
        </div>`;
      
      const customIcon = L.divIcon({
        html: iconHtml,
        className: 'bg-transparent border-0',
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      });

      // Create the marker and add it to the map
      const marker = L.marker([zone.centerLat, zone.centerLng], { icon: customIcon })
        .addTo(map)
        .on('click', () => {
          onZoneSelect(zone);
        });

      // Bind a popup to show info
      marker.bindPopup(`
        <div class="text-sm">
          <div class="font-bold text-gray-900">${zone.name}</div>
          <div class="text-gray-600">${zone._count.msmeUsers} MSMEs</div>
        </div>
      `);
      
      // Store the marker layer in our ref for future cleanup
      markersRef.current.push(marker);
    });
  };

  return (
    <div className="w-full h-96 bg-gray-100 rounded-lg">
      <div ref={mapRef} className="w-full h-full" />
    </div>
  );
};

export default GISMap;