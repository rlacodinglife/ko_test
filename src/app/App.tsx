import { useState } from 'react';
import { SlidingSidebar } from './components/SlidingSidebar';
import { LeafletMapComponent } from './components/LeafletMapComponent';
import type { CityItem } from './components/SlidingSidebar';

export default function App() {
  const [selectedCity, setSelectedCity] = useState<CityItem | null>(null);

  const handleCityClick = (city: CityItem) => {
    setSelectedCity(city);
    console.log(`${city.name} 선택됨 - 위도: ${city.lat}, 경도: ${city.lng}`);
  };

  return (
    <div className="size-full flex items-center justify-center bg-gray-100 relative">
      <SlidingSidebar onCityClick={handleCityClick} />
      
      {/* Map container */}
      <div className="w-full h-full">
        <LeafletMapComponent selectedCity={selectedCity} />
      </div>

      {/* Selected city info */}
      {selectedCity && (
        <div className="absolute top-4 right-4 bg-white px-4 py-2 rounded-lg shadow-lg z-10">
          <p className="font-semibold text-lg">{selectedCity.name}</p>
          <p className="text-sm text-gray-600">
            위도: {selectedCity.lat.toFixed(4)}, 경도: {selectedCity.lng.toFixed(4)}
          </p>
        </div>
      )}
    </div>
  );
}