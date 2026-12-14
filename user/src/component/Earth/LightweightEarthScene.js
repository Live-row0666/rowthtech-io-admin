import React, { useState, useEffect } from "react";

// Simple 2D Earth component for mobile/performance
const SimpleEarth = () => {
  return (
    <div style={{
      width: '100%',
      height: '400px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{
        width: '200px',
        height: '200px',
        borderRadius: '50%',
        background: 'url(/earth_daymap.jpg)',
        backgroundSize: 'cover',
        boxShadow: '0 0 50px rgba(0,0,0,0.3)',
        animation: 'rotate 20s linear infinite'
      }} />
      <style jsx>{`
        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

// Performance detection
const isLowPerformance = () => {
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  if (connection) {
    return connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g';
  }
  return window.innerWidth < 768; // Mobile devices
};

// Lazy load the heavy 3D component
const HeavyEarthScene = React.lazy(() => import('./EarthScene'));

const LightweightEarthScene = () => {
  const [shouldLoad3D, setShouldLoad3D] = useState(false);
  const [isLowPerf] = useState(isLowPerformance());

  useEffect(() => {
    // Only load 3D on desktop after a delay
    if (!isLowPerf) {
      const timer = setTimeout(() => {
        setShouldLoad3D(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isLowPerf]);

  // Always show simple version on mobile/low performance
  if (isLowPerf) {
    return <SimpleEarth />;
  }

  // Show simple version initially, then load 3D
  if (!shouldLoad3D) {
    return <SimpleEarth />;
  }

  return (
    <React.Suspense fallback={<SimpleEarth />}>
      <HeavyEarthScene />
    </React.Suspense>
  );
};

export default LightweightEarthScene; 