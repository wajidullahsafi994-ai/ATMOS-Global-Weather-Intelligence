import { WeatherCondition } from '../../types/weather';

interface Props {
  condition: WeatherCondition;
  isDay?: boolean;
  size?: number;
  className?: string;
}

/**
 * 3D weather visualization: a glass sphere with layered, depth-sorted
 * condition elements (sun disc, drifting cloud banks, rain/snow fields,
 * lightning core). Pure CSS 3D — no external dependencies.
 */
const WeatherOrb = ({ condition, isDay = true, size = 220, className = '' }: Props) => {
  const showSun =
    condition === 'clear' || condition === 'partly-cloudy' || condition === 'hail';
  const showClouds =
    condition !== 'clear' &&
    condition !== 'partly-cloudy';
  const lightClouds = condition === 'partly-cloudy' || condition === 'cloudy' || condition === 'fog';
  const showRain =
    condition === 'rain' || condition === 'drizzle' || condition === 'thunderstorm' || condition === 'hail';
  const showSnow = condition === 'snow' || condition === 'sleet';
  const stormy = condition === 'thunderstorm';

  return (
    <div
      className={`scene relative ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {/* Halo rings (orbit rings, slight 3D tilt) */}
      <div
        className="orb-ring preserve-3d absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{
          width: size * 1.22,
          height: size * 0.5,
          transform: 'translate(-50%, -50%) rotateX(72deg)',
          opacity: 0.5,
        }}
      />
      <div
        className="orb-ring preserve-3d absolute left-1/2 top-1/2"
        style={{
          width: size * 1.34,
          height: size * 0.5,
          transform: 'translate(-50%, -50%) rotateX(76deg) rotateZ(24deg)',
          opacity: 0.25,
        }}
      />

      {/* Sphere */}
      <div
        className={`preserve-3d absolute inset-0 rounded-full ${
          showSun && isDay ? 'orb-sphere-warm' : 'orb-sphere'
        }`}
        style={{ transform: 'translateZ(0)' }}
      >
        {/* Sun disc (behind, deep layer) */}
        {showSun && (
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              width: size * 0.44,
              height: size * 0.44,
              background: isDay
                ? 'radial-gradient(circle, rgba(251,191,36,0.95), rgba(251,146,60,0.55) 70%, transparent)'
                : 'radial-gradient(circle, rgba(226,232,240,0.85), rgba(148,163,184,0.4) 70%, transparent)',
              boxShadow: isDay
                ? '0 0 44px 12px rgba(251,191,36,0.4)'
                : '0 0 34px 8px rgba(226,232,240,0.25)',
              animation: 'floatY 7s ease-in-out infinite',
            }}
          />
        )}

        {/* Lightning core */}
        {stormy && (
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{
              width: size * 0.16,
              height: size * 0.4,
              background:
                'linear-gradient(180deg, transparent, rgba(250,204,21,0.9) 30%, rgba(255,255,255,0.95) 60%, transparent)',
              filter: 'blur(1px)',
              animation: 'floatY 4s ease-in-out infinite',
              borderRadius: '50%',
            }}
          />
        )}

        {/* Cloud banks (mid layers, drifting) */}
        {(showClouds || lightClouds) && (
          <>
            <Cloud
              size={size * 0.52}
              x="18%"
              y="34%"
              opacity={lightClouds ? 0.9 : 0.75}
              delay="0s"
              duration="9s"
            />
            <Cloud
              size={size * 0.38}
              x="42%"
              y="52%"
              opacity={0.55}
              delay="-4.5s"
              duration="11s"
            />
          </>
        )}
        {condition === 'cloudy' || condition === 'fog' || showRain || showSnow ? (
          <Cloud
            size={size * 0.46}
            x="10%"
            y="56%"
            opacity={0.4}
            delay="-2s"
            duration="13s"
          />
        ) : null}

        {/* Rain field */}
        {showRain &&
          Array.from({ length: 7 }).map((_, i) => (
            <span
              key={`r${i}`}
              className="absolute rounded-full"
              style={{
                width: 2,
                height: size * 0.13,
                left: `${14 + i * 12}%`,
                top: '8%',
                background:
                  'linear-gradient(180deg, transparent, rgba(125,224,255,0.9))',
                animation: `rainFall ${0.9 + (i % 3) * 0.25}s linear ${(i * 0.17).toFixed(2)}s infinite`,
              }}
            />
          ))}

        {/* Snow field */}
        {showSnow &&
          Array.from({ length: 6 }).map((_, i) => (
            <span
              key={`s${i}`}
              className="absolute rounded-full bg-white/90"
              style={{
                width: size * 0.035,
                height: size * 0.035,
                left: `${16 + i * 13}%`,
                top: '4%',
                animation: `snowFall ${2.6 + (i % 3) * 0.7}s linear ${(i * 0.4).toFixed(2)}s infinite`,
              }}
            />
          ))}

        {/* Specular highlight */}
        <div
          className="absolute rounded-full"
          style={{
            width: size * 0.34,
            height: size * 0.2,
            left: '16%',
            top: '12%',
            background:
              'radial-gradient(ellipse, rgba(255,255,255,0.18), transparent 70%)',
            filter: 'blur(2px)',
          }}
        />
      </div>
    </div>
  );
};

const Cloud = ({
  size,
  x,
  y,
  opacity,
  delay,
  duration,
}: {
  size: number;
  x: string;
  y: string;
  opacity: number;
  delay: string;
  duration: string;
}) => (
  <div
    className="absolute"
    style={{
      width: size,
      height: size * 0.42,
      left: x,
      top: y,
      opacity,
      transform: `translateZ(${size * 0.12}px)`,
      animation: `drift ${duration} ease-in-out ${delay} infinite`,
    }}
  >
    <div
      className="relative h-full w-full rounded-full"
      style={{
        background:
          'radial-gradient(closest-side, rgba(226,232,240,0.85), rgba(148,163,184,0.45) 70%, transparent)',
        filter: 'blur(2px)',
      }}
    />
    <div
      className="absolute rounded-full"
      style={{
        width: '58%',
        height: '150%',
        left: '18%',
        top: '-52%',
        background:
          'radial-gradient(closest-side, rgba(241,245,249,0.9), transparent 70%)',
        filter: 'blur(3px)',
      }}
    />
  </div>
);

export default WeatherOrb;
