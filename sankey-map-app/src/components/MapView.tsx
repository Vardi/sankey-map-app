import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import type { Location, FlowData } from '../types';
import { SankeyOverlay } from './SankeyOverlay';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icons in React-Leaflet
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
import iconRetina from 'leaflet/dist/images/marker-icon-2x.png';

const DefaultIcon = L.icon({
  iconUrl: icon,
  iconRetinaUrl: iconRetina,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

// Custom icons for cities and hospitals
const cityIcon = L.divIcon({
  className: 'city-marker',
  html: '<div class="marker-icon city-icon">📍</div>',
  iconSize: [30, 30],
  iconAnchor: [15, 30],
});

const hospitalIcon = L.divIcon({
  className: 'hospital-marker',
  html: '<div class="marker-icon hospital-icon">🏥</div>',
  iconSize: [35, 35],
  iconAnchor: [17, 35],
});

interface MapViewProps {
  locations: Location[];
  flows: FlowData[];
  selectedFlow: FlowData | null;
  onLocationClick?: (location: Location) => void;
  onFlowHover?: (flow: FlowData | null) => void;
  onFlowClick?: (flow: FlowData) => void;
}

// Component to handle map viewport updates
const MapController: React.FC<{ flows: FlowData[] }> = ({ flows }) => {
  const map = useMap();

  useEffect(() => {
    if (flows.length > 0) {
      const bounds = L.latLngBounds(
        flows.flatMap(f => [
          [f.source.lat, f.source.lng],
          [f.target.lat, f.target.lng]
        ])
      );
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [flows, map]);

  return null;
};

export const MapView: React.FC<MapViewProps> = ({
  locations,
  flows,
  selectedFlow,
  onLocationClick,
  onFlowHover,
  onFlowClick,
}) => {
  const mapRef = useRef<L.Map | null>(null);

  // Calculate statistics for each location
  const getLocationStats = (location: Location) => {
    if (location.type === 'hospital') {
      const incoming = flows
        .filter(f => f.target.name === location.name)
        .reduce((sum, f) => sum + f.value, 0);
      return { incoming, outgoing: 0 };
    } else {
      const outgoing = flows
        .filter(f => f.source.name === location.name)
        .reduce((sum, f) => sum + f.value, 0);
      return { incoming: 0, outgoing };
    }
  };

  return (
    <div className="map-container">
      <MapContainer
        center={[68.5, 17.0]} // Center on Northern Norway
        zoom={6}
        style={{ height: '100%', width: '100%' }}
        ref={mapRef}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {flows.length > 0 && <MapController flows={flows} />}

        <SankeyOverlay
          flows={flows}
          selectedFlow={selectedFlow}
          onFlowHover={onFlowHover}
          onFlowClick={onFlowClick}
        />

        {locations.map((location, idx) => {
          const stats = getLocationStats(location);
          const hasData = stats.incoming > 0 || stats.outgoing > 0;

          return hasData ? (
            <Marker
              key={`${location.name}-${idx}`}
              position={[location.lat, location.lng]}
              icon={location.type === 'hospital' ? hospitalIcon : cityIcon}
              eventHandlers={{
                click: () => onLocationClick?.(location),
              }}
            >
              <Popup>
                <div className="location-popup">
                  <h3>{location.name}</h3>
                  <p className="location-type">
                    {location.type === 'hospital' ? '🏥 Hospital' : '📍 City'}
                  </p>
                  {stats.incoming > 0 && (
                    <p>Incoming patients: <strong>{stats.incoming}</strong></p>
                  )}
                  {stats.outgoing > 0 && (
                    <p>Outgoing patients: <strong>{stats.outgoing}</strong></p>
                  )}
                </div>
              </Popup>
            </Marker>
          ) : null;
        })}
      </MapContainer>
    </div>
  );
};
