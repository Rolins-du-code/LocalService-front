"use client";
import { useEffect } from 'react';
import dynamic from 'next/dynamic';

// Dynamically import MapContainer to avoid SSR issues
const MapContainer = dynamic(() => import('react-leaflet').then(mod => mod.MapContainer), { ssr: false });
const TileLayer = dynamic(() => import('react-leaflet').then(mod => mod.TileLayer), { ssr: false });
const Marker = dynamic(() => import('react-leaflet').then(mod => mod.Marker), { ssr: false });
const Popup = dynamic(() => import('react-leaflet').then(mod => mod.Popup), { ssr: false });

// Import CSS
import 'leaflet/dist/leaflet.css';

interface MapViewProps {
  center: [number, number];
  zoom?: number;
  markers?: Array<{
    position: [number, number];
    title: string;
    price?: string;
  }>;
  className?: string;
}

export function MapView({ center, zoom = 13, markers = [], className = '' }: MapViewProps) {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      // Dynamically import Leaflet only on client side
      import('leaflet').then((L) => {
        // Fix for default marker icons in React-Leaflet
        const DefaultIcon = L.icon({
          iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
          shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
          iconSize: [25, 41],
          iconAnchor: [12, 41],
          popupAnchor: [1, -34],
          shadowSize: [41, 41]
        });

        L.Marker.prototype.options.icon = DefaultIcon;
      });
    }
  }, []);

  return (
    <div className={`rounded-lg overflow-hidden ${className}`}>
      <MapContainer
        center={center}
        zoom={zoom}
        scrollWheelZoom={false}
        className="h-full w-full min-h-75"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {markers.length > 0 ? (
          markers.map((marker, index) => (
            <Marker key={index} position={marker.position}>
              <Popup>
                <div className="text-sm">
                  <p className="font-semibold">{marker.title}</p>
                  {marker.price && <p className="text-blue-600">{marker.price}</p>}
                </div>
              </Popup>
            </Marker>
          ))
        ) : (
          <Marker position={center}>
            <Popup>
              <div className="text-sm">
                <p className="font-semibold">Localisation</p>
              </div>
            </Popup>
          </Marker>
        )}
      </MapContainer>
    </div>
  );
}
