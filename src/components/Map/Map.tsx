'use client';

import { MapContainer, TileLayer, Marker, Popup, Circle, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Truck, Sensor, TrashSpot } from '@/data/mockData';
import { useEffect, useState } from 'react';

const truckIcon = L.divIcon({
  html: `<div style="background: var(--primary); width: 12px; height: 12px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 10px var(--primary-glow);"></div>`,
  className: '',
  iconSize: [12, 12],
});

const sensorIcon = L.divIcon({
  html: `<div style="background: #ffffff; width: 10px; height: 10px; border: 2px solid #333; transform: rotate(45deg);"></div>`,
  className: '',
  iconSize: [10, 10],
});

interface MapProps {
  sensors: Sensor[];
  trucks: Truck[];
  trashSpots: TrashSpot[];
  onMapClick: (lat: number, lng: number) => void;
  isMarkingMode: boolean;
}

const MapEvents = ({ onClick, enabled }: { onClick: (lat: number, lng: number) => void; enabled: boolean }) => {
  useMapEvents({
    click(e) {
      if (enabled) onClick(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
};

const Map = ({ sensors, trucks, trashSpots, onMapClick, isMarkingMode }: MapProps) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return <div style={{ height: '100%', background: '#111' }}>Cargando Mapa...</div>;

  return (
    <MapContainer 
      center={[-12.0651, -75.2048]} 
      zoom={14} 
      scrollWheelZoom={true}
      style={{ 
        height: '100%', 
        width: '100%', 
        borderRadius: '1rem',
        cursor: isMarkingMode ? 'crosshair' : 'grab'
      }}
    >
      <MapEvents onClick={onMapClick} enabled={isMarkingMode} />
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
      />

      {/* Sensor Markers */}
      {sensors.map(s => (
        <Marker key={s.id} position={[s.lat, s.lng]} icon={sensorIcon}>
          <Popup>
            <div style={{ padding: '5px' }}>
              <h4 style={{ color: 'var(--primary)' }}>{s.name}</h4>
              <p>Metano: <strong>{s.gasLevels.methane.toFixed(1)} ppm</strong></p>
              <p>Amoníaco: <strong>{s.gasLevels.ammonia.toFixed(1)} ppm</strong></p>
              <p>Estado: <span style={{ color: s.status === 'active' ? 'var(--safe)' : 'var(--danger)' }}>{s.status}</span></p>
            </div>
          </Popup>
        </Marker>
      ))}

      {/* Truck Markers */}
      {trucks.map(t => (
        <Marker key={t.id} position={[t.lat, t.lng]} icon={truckIcon}>
          <Popup>
            <div>
              <h4>{t.name}</h4>
              <p>Estado: {t.status}</p>
            </div>
          </Popup>
        </Marker>
      ))}

      {/* Trash Hotspots / Critical Zones */}
      {trashSpots.map(z => (
        <Circle 
          key={z.id}
          center={[z.lat, z.lng]}
          radius={150}
          pathOptions={{ 
            color: z.risk === 'high' ? 'var(--danger)' : z.risk === 'medium' ? 'var(--warning)' : 'var(--safe)',
            fillColor: z.risk === 'high' ? 'var(--danger)' : z.risk === 'medium' ? 'var(--warning)' : 'var(--safe)',
            fillOpacity: 0.3
          }}
        >
          <Popup>
            <div>
              <h4 style={{ color: z.risk === 'high' ? 'var(--danger)' : 'white' }}>ZONA CRÍTICA</h4>
              <p>{z.description}</p>
              <p>Nivel de Riesgo: <strong>{z.risk.toUpperCase()}</strong></p>
              <div style={{ marginTop: '0.5rem', fontSize: '0.7rem', opacity: 0.8, borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '0.5rem' }}>
                Responsable: <br/><strong>{z.responsible}</strong>
              </div>
            </div>
          </Popup>
        </Circle>
      ))}
    </MapContainer>
  );
};

export default Map;
