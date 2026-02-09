import { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { ChevronUp, ChevronDown } from 'lucide-react';

interface CityItem {
  id: string;
  name: string;
  image: string;
  lat: number;
  lng: number;
}

const cities: CityItem[] = [
  {
    id: 'seoul',
    name: '서울',
    image: 'https://images.unsplash.com/photo-1734828812812-35d9d06ddd06?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZW91bCUyMG4lMjB0b3dlciUyMGxhbmRtYXJrfGVufDF8fHx8MTc3MDU5NjA4NXww&ixlib=rb-4.1.0&q=80&w=1080',
    lat: 37.5665,
    lng: 126.9780,
  },
  {
    id: 'busan',
    name: '부산',
    image: 'https://images.unsplash.com/photo-1700277841528-3bb0633675f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNhbiUyMGhhZXVuZGFlJTIwYmVhY2glMjBrb3JlYXxlbnwxfHx8fDE3NzA1OTYwODV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    lat: 35.1796,
    lng: 129.0756,
  },
  {
    id: 'gyeongju',
    name: '경주',
    image: 'https://images.unsplash.com/photo-1668850444065-d3df7e3eb8ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxneWVvbmdqdSUyMGJ1bGd1a3NhJTIwdGVtcGxlfGVufDF8fHx8MTc3MDU5NjA4Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    lat: 35.8562,
    lng: 129.2247,
  },
  {
    id: 'jeju',
    name: '제주',
    image: 'https://images.unsplash.com/photo-1740329289196-8112014596c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqZWp1JTIwaGFsbGFzYW4lMjBtb3VudGFpbiUyMGtvcmVhfGVufDF8fHx8MTc3MDU5Njc1N3ww&ixlib=rb-4.1.0&q=80&w=1080',
    lat: 33.4996,
    lng: 126.5312,
  },
  {
    id: 'incheon',
    name: '인천',
    image: 'https://images.unsplash.com/photo-1638198800371-32341c84beba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmNoZW9uJTIwc29uZ2RvJTIwa29yZWF8ZW58MXx8fHwxNzcwNTk2NzU3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    lat: 37.4563,
    lng: 126.7052,
  },
  {
    id: 'jeonju',
    name: '전주',
    image: 'https://images.unsplash.com/photo-1653230676634-eab0cd6c56b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqZW9uanUlMjBoYW5vayUyMHZpbGxhZ2UlMjBrb3JlYXxlbnwxfHx8fDE3NzA1OTY3NTd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    lat: 35.8242,
    lng: 127.1480,
  },
  {
    id: 'gangneung',
    name: '강릉',
    image: 'https://images.unsplash.com/photo-1644373653266-edcc0e58cc4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW5nbmV1bmclMjBiZWFjaCUyMGtvcmVhfGVufDF8fHx8MTc3MDU5Njc1OHww&ixlib=rb-4.1.0&q=80&w=1080',
    lat: 37.7519,
    lng: 128.8761,
  },
  {
    id: 'daegu',
    name: '대구',
    image: 'https://images.unsplash.com/photo-1655187694561-311cf6921ca8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYWVndSUyMGtvcmVhJTIwY2l0eXxlbnwxfHx8fDE3NzA1OTY3NTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    lat: 35.8714,
    lng: 128.6014,
  },
  {
    id: 'gwangju',
    name: '광주',
    image: 'https://images.unsplash.com/photo-1703825864851-b5f379b9e3fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnd2FuZ2p1JTIwa29yZWF8ZW58MXx8fHwxNzcwNTk2NzU5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    lat: 35.1595,
    lng: 126.8526,
  },
  {
    id: 'sokcho',
    name: '속초',
    image: 'https://images.unsplash.com/photo-1721999575258-d9427f6abd14?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2tjaG8lMjBzZW9yYWtzYW4lMjBtb3VudGFpbnxlbnwxfHx8fDE3NzA1OTY3NTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    lat: 38.2070,
    lng: 128.5918,
  },
];

interface SlidingSidebarProps {
  onCityClick: (city: CityItem) => void;
}

export function SlidingSidebar({ onCityClick }: SlidingSidebarProps) {
  const [isHovered, setIsHovered] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScrollUp = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ top: -120, behavior: 'smooth' });
    }
  };

  const handleScrollDown = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ top: 120, behavior: 'smooth' });
    }
  };

  const handleCityClick = (city: CityItem) => {
    onCityClick(city);
  };

  return (
    <div
      className="fixed left-0 top-0 h-screen z-50"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Hover trigger area */}
      <div className="absolute left-0 top-0 w-[50px] h-full" />

      {/* Sliding sidebar */}
      <motion.div
        initial={{ x: '-100%' }}
        animate={{ x: isHovered ? 0 : '-100%' }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="relative h-full bg-gradient-to-b from-slate-800 to-slate-900 shadow-2xl"
        style={{ width: '10vh', height: '100vh' }}
      >
        {/* Scroll up button */}
        <button
          onClick={handleScrollUp}
          className="absolute left-1/2 -translate-x-1/2 z-10 bg-white hover:bg-gray-100 rounded-full p-2 transition-colors shadow-lg"
          style={{ top: '2vh' }}
          aria-label="위로 스크롤"
        >
          <ChevronUp className="w-5 h-5 text-gray-800" />
        </button>

        {/* Cities list */}
        <div
          ref={scrollRef}
          className="absolute left-0 right-0 overflow-y-auto overflow-x-hidden scrollbar-hide"
          style={{ top: '8vh', bottom: '8vh' }}
        >
          <div className="flex flex-col items-center gap-6 w-full" style={{ paddingTop: '2vh', paddingBottom: '2vh' }}>
            {cities.map((city) => (
              <button
                key={city.id}
                onClick={() => handleCityClick(city)}
                className="flex flex-col items-center gap-2 group cursor-pointer"
              >
                {/* Circle image */}
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white/30 group-hover:border-white/80 transition-all group-hover:scale-110 mx-auto">
                  <img
                    src={city.image}
                    alt={city.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* City name */}
                <span className="text-black group-hover:text-blue-600 transition-colors text-center" style={{ fontSize: '12px' }}>
                  {city.name}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Scroll down button */}
        <button
          onClick={handleScrollDown}
          className="absolute left-1/2 -translate-x-1/2 z-10 bg-white hover:bg-gray-100 rounded-full p-2 transition-colors shadow-lg"
          style={{ bottom: '2vh' }}
          aria-label="아래로 스크롤"
        >
          <ChevronDown className="w-5 h-5 text-gray-800" />
        </button>
      </motion.div>
    </div>
  );
}

export { cities };
export type { CityItem };