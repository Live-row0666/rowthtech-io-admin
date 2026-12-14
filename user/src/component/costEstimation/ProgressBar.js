import React, { useEffect, useState } from 'react';

const MOBILE_BAR_HEIGHT = 8;
const DESKTOP_BAR_HEIGHT = 12;
const MOBILE_ROCKET_WIDTH = 36;
const MOBILE_ROCKET_HEIGHT = 48;
const DESKTOP_ROCKET_WIDTH = 59;
const DESKTOP_ROCKET_HEIGHT = 79;
const MOBILE_GLOW_RADIUS = 24;
const DESKTOP_GLOW_RADIUS = 32;
const MOBILE_SIDE_PADDING = 18;
const DESKTOP_SIDE_PADDING = 32;

const ProgressBar = ({ progress }) => {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Clamp progress between 0 and 100
  const pct = Math.max(0, Math.min(progress, 100));

  // Responsive values
  const isMobile = windowWidth <= 600;
  const BAR_WIDTH = isMobile ? windowWidth * 0.9 : 900;
  const BAR_HEIGHT = isMobile ? MOBILE_BAR_HEIGHT : DESKTOP_BAR_HEIGHT;
  const ROCKET_WIDTH = isMobile ? MOBILE_ROCKET_WIDTH : DESKTOP_ROCKET_WIDTH;
  const ROCKET_HEIGHT = isMobile ? MOBILE_ROCKET_HEIGHT : DESKTOP_ROCKET_HEIGHT;
  const GLOW_RADIUS = isMobile ? MOBILE_GLOW_RADIUS : DESKTOP_GLOW_RADIUS;
  const SIDE_PADDING = isMobile ? MOBILE_SIDE_PADDING : DESKTOP_SIDE_PADDING;

  const barStart = SIDE_PADDING;
  const barEnd = BAR_WIDTH - SIDE_PADDING;
  const barLength = barEnd - barStart;
  const rocketX = barStart + (barLength * (pct / 100));
  const rocketY = isMobile ? 18 : 22;

  return (
    <div
      className="progressbar-outer d-flex flex-column align-items-center justify-content-center w-100 mb-3 "
      style={{
        maxWidth: isMobile ? '100vw' : 900,
        padding: `0 ${SIDE_PADDING}px`,
        boxSizing: 'border-box',
      }}
    >
      <div
        className="progressbar-inner position-relative w-100"
        style={{ height: isMobile ? 40 : 60, width: '100%', maxWidth: BAR_WIDTH }}
      >
        <svg
          width="100%"
          height={ROCKET_HEIGHT}
          viewBox={`0 0 ${BAR_WIDTH} ${ROCKET_HEIGHT}`}
          style={{
            display: 'block',
            position: 'absolute',
            top: 0,
            left: 0,
            pointerEvents: 'none',
          }}
        >
          <defs>
            <radialGradient id="glow" cx="50%" cy="50%" r="50%">
              {/* <stop offset="0%" stopColor="#FFA800" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#FFA800" stopOpacity="0" /> */}
            </radialGradient>
            <linearGradient id="bar-gradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#FFA800" />
              <stop offset="100%" stopColor="#F3F3F3" />
            </linearGradient>
          </defs>
          <circle cx={rocketX} cy={rocketY} r={GLOW_RADIUS} fill="url(#glow)" />
          <rect
            x={barStart}
            y={rocketY - BAR_HEIGHT / 2}
            width={barLength}
            height={BAR_HEIGHT}
            rx={BAR_HEIGHT / 2}
            fill="#F3F3F3"
          />
          <rect
            x={barStart}
            y={rocketY - BAR_HEIGHT / 2}
            width={rocketX - barStart}
            height={BAR_HEIGHT}
            rx={BAR_HEIGHT / 2}
            fill="url(#bar-gradient)"
          />
          <image
            href="/rocket.png"
            x={rocketX - ROCKET_WIDTH / 2}
            y={rocketY - ROCKET_HEIGHT / 2}
            width={ROCKET_WIDTH}
            height={ROCKET_HEIGHT}
          />
        </svg>
        <span
          className="progressbar-label-start"
          style={{
            position: 'absolute',
            left: 0,
            top: isMobile ? 28 : 44,
            color: '#0A1744',
            fontWeight: 700,
            fontSize: isMobile ? 13 : 16,
          }}
        >
          Start
        </span>
        <span
          className="progressbar-label-end"
          style={{
            position: 'absolute',
            right: 0,
            top: isMobile ? 28 : 44,
            color: '#B0B0B0',
            fontWeight: 500,
            fontSize: isMobile ? 13 : 16,
          }}
        >
          {pct}%
        </span>
      </div>
    </div>
  );
};

export default ProgressBar;
