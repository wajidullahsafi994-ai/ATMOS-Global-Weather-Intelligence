import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { useWeatherStore } from '../../store/weatherStore';
import Temperature from '../common/Temperature';

const GlobalWeatherMap = () => {
  const city = useWeatherStore((s) => s.selectedCity);
  const data = useWeatherStore((s) => s.data);

  if (!city || !data) return null;

  const { current } = data;

  return (
    <div className="bg-navy-900/60 backdrop-blur-sm border border-navy-800/50 rounded-3xl p-6 flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">Global Weather Map</h3>
        <Link
          to="/map"
          className="flex items-center gap-1 text-sm text-primary hover:text-primary-light transition-colors"
        >
          Explore Map
          <ArrowRight className="w-4 h-4" strokeWidth={2} />
        </Link>
      </div>

      {/* Map visualization */}
      <div className="flex-1 relative bg-navy-950/50 rounded-2xl overflow-hidden">
        {/* Simplified world map with heat colors */}
        <div className="absolute inset-0 flex items-center justify-center">
          {/* Map illustration - simplified continents with temperature overlay */}
          <svg
            viewBox="0 0 400 200"
            className="w-full h-full"
            style={{ filter: 'drop-shadow(0 0 20px rgba(0, 168, 255, 0.3))' }}
          >
            {/* Ocean background */}
            <rect width="400" height="200" fill="#0D1B30" />
            
            {/* Temperature gradient overlay - simulating heat map */}
            <defs>
              <radialGradient id="heatGradient1" cx="30%" cy="40%">
                <stop offset="0%" stopColor="#E94B4B" stopOpacity="0.6" />
                <stop offset="50%" stopColor="#FDB462" stopOpacity="0.3" />
                <stop offset="100%" stopColor="transparent" />
              </radialGradient>
              <radialGradient id="heatGradient2" cx="70%" cy="45%">
                <stop offset="0%" stopColor="#FDB462" stopOpacity="0.5" />
                <stop offset="50%" stopColor="#5FB3DA" stopOpacity="0.3" />
                <stop offset="100%" stopColor="transparent" />
              </radialGradient>
              <radialGradient id="heatGradient3" cx="50%" cy="60%">
                <stop offset="0%" stopColor="#E94B4B" stopOpacity="0.7" />
                <stop offset="50%" stopColor="#FDB462" stopOpacity="0.4" />
                <stop offset="100%" stopColor="transparent" />
              </radialGradient>
            </defs>

            {/* Heat zones */}
            <ellipse cx="120" cy="80" rx="80" ry="50" fill="url(#heatGradient1)" />
            <ellipse cx="280" cy="90" rx="70" ry="45" fill="url(#heatGradient2)" />
            <ellipse cx="200" cy="120" rx="90" ry="40" fill="url(#heatGradient3)" />

            {/* Simplified continent outlines */}
            <path
              d="M 50,80 Q 70,70 90,75 T 130,80 Q 140,85 145,95 L 140,110 Q 130,115 120,110 L 100,115 Q 80,110 70,100 Z"
              fill="#16294A"
              opacity="0.6"
            />
            <path
              d="M 180,60 Q 200,55 220,60 L 240,70 Q 250,80 245,95 L 230,105 Q 210,110 190,105 L 175,95 Q 170,80 180,60 Z"
              fill="#16294A"
              opacity="0.6"
            />
            <path
              d="M 260,100 Q 280,95 300,100 L 320,110 Q 330,120 325,135 L 310,145 Q 290,150 270,145 L 255,135 Q 250,120 260,100 Z"
              fill="#16294A"
              opacity="0.6"
            />

            {/* Current city marker */}
            <g>
              {/* Pulsing circle */}
              <circle cx="200" cy="90" r="8" fill="#00A8FF" opacity="0.3">
                <animate
                  attributeName="r"
                  values="8;12;8"
                  dur="2s"
                  repeatCount="indefinite"
                />
              </circle>
              <circle cx="200" cy="90" r="4" fill="#00A8FF" />
              
              {/* Location pin */}
              <path
                d="M 200,80 L 200,88"
                stroke="#00A8FF"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>
          </svg>
        </div>

        {/* City marker overlay */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="flex items-center gap-2 bg-navy-900/90 backdrop-blur-md border border-primary/50 rounded-full px-4 py-2">
            <MapPin className="w-4 h-4 text-primary" strokeWidth={2} />
            <span className="text-white font-medium text-sm">{city.name}</span>
            <Temperature 
              celsius={current.temperature}
              className="text-sm font-semibold text-primary"
            />
          </div>
        </div>
      </div>

      {/* Temperature scale */}
      <div className="mt-4 flex items-center gap-3">
        <div className="flex-1 h-2 rounded-full bg-gradient-to-r from-heat-cold via-heat-cool via-heat-warm to-heat-hot" />
        <div className="flex gap-4 text-xs text-gray-500">
          <span>0°</span>
          <span>30°</span>
        </div>
      </div>
    </div>
  );
};

export default GlobalWeatherMap;
