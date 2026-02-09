import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import type { CityItem } from './SlidingSidebar';

// Fix for default marker icon in Leaflet
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

const defaultCenter: [number, number] = [36.5, 127.5];

interface MapUpdaterProps {
  selectedCity: CityItem | null;
}

// 지도 중심을 업데이트하는 컴포넌트
function MapUpdater({ selectedCity }: MapUpdaterProps) {
  const map = useMap();

  useEffect(() => {
    if (selectedCity) {
      map.flyTo([selectedCity.lat, selectedCity.lng], 12, {
        duration: 1.5,
      });
    }
  }, [selectedCity, map]);

  return null;
}

interface LeafletMapComponentProps {
  selectedCity: CityItem | null;
}

export function LeafletMapComponent({ selectedCity }: LeafletMapComponentProps) {
  return (
    <MapContainer
      center={defaultCenter}
      zoom={7}
      scrollWheelZoom={true}
      style={{ width: '100%', height: '100%' }}
      className="z-0"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      
      {selectedCity && (
        <Marker position={[selectedCity.lat, selectedCity.lng]}>
          <Popup>
            <div className="text-center">
              <p className="font-semibold text-base">{selectedCity.name}</p>
              <p className="text-xs text-gray-600 mt-1">
                위도: {selectedCity.lat.toFixed(4)}
                <br />
                경도: {selectedCity.lng.toFixed(4)}
              </p>
            </div>
          </Popup>
        </Marker>
      )}
      
      <MapUpdater selectedCity={selectedCity} />
    </MapContainer>
  );
}
