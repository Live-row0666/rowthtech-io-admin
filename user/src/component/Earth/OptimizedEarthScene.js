import React, { useRef, useEffect, useState, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Stars, useTexture } from "@react-three/drei";
import * as THREE from "three";

// Performance detection
const isLowPerformance = () => {
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  if (connection) {
    return connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g';
  }
  return window.innerWidth < 768; // Mobile devices
};

// Convert lat/lng to 3D position on globe
const latLngToVec3 = (lat, lng, radius) => {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  const x = radius * Math.sin(phi) * Math.cos(theta);
  const y = radius * Math.cos(phi);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  return new THREE.Vector3(x, y, z);
};

// Optimized Earth component
const Earth = ({ onStop, children, lowPerformance = false }) => {
  const earthRef = useRef();
  const texture = useTexture("/earth_daymap.jpg");
  const targetRotationY = -((78.9629 + 90) * Math.PI) / 180;
  const targetRotationX = (25.5937 * Math.PI) / 180;
  const startTime = useRef(null);
  const [stopped, setStopped] = useState(false);

  useFrame(({ clock }) => {
    const elapsed = clock.getElapsedTime();
    if (startTime.current === null) startTime.current = elapsed;
    const timeSinceStart = elapsed - startTime.current;

    if (timeSinceStart <= 5) {
      const progress = timeSinceStart / 5;
      earthRef.current.rotation.y = THREE.MathUtils.lerp(0, targetRotationY, progress);
      earthRef.current.rotation.x = THREE.MathUtils.lerp(0, targetRotationX, progress);
    } else {
      if (!stopped) {
        earthRef.current.rotation.y = targetRotationY;
        earthRef.current.rotation.x = targetRotationX;
        setStopped(true);
        onStop();
      }
      // Reduce rotation speed for better performance
      earthRef.current.rotation.y += lowPerformance ? 0.001 : 0.002;
    }
  });

  return (
    <group ref={earthRef}>
      <mesh>
        <sphereGeometry args={[1, lowPerformance ? 32 : 64, lowPerformance ? 32 : 64]} />
        <meshStandardMaterial map={texture} />
      </mesh>
      {children}
    </group>
  );
};

// Optimized camera component
const OptimizedCamera = ({ zoomIn, lowPerformance = false }) => {
  const { camera } = useThree();
  const [zooming, setZooming] = useState(false);

  useEffect(() => {
    if (zoomIn) setZooming(false);
  }, [zoomIn]);

  useFrame(() => {
    if (zooming) {
      const target = new THREE.Vector3(0, 0, 2.5);
      camera.position.lerp(target, lowPerformance ? 0.01 : 0.02);
      camera.lookAt(0, 0, 0);
      if (camera.position.distanceTo(target) < 0.01) {
        camera.position.copy(target);
        setZooming(false);
      }
    }
  });

  return null;
};

// Simplified flight arc for low performance
const SimpleFlightArc = ({ from, to, radius = 1.01, lowPerformance = false }) => {
  const pointRef = useRef();
  const [positions, setPositions] = useState([]);

  useEffect(() => {
    const start = latLngToVec3(from.lat, from.lng, radius);
    const end = latLngToVec3(to.lat, to.lng, radius);
    const mid = start.clone().add(end).multiplyScalar(0.9).normalize().multiplyScalar(radius + 0.3);
    
    const curve = new THREE.CatmullRomCurve3([start, mid, end]);
    const points = curve.getPoints(lowPerformance ? 20 : 100);
    setPositions(points);
  }, [from, to, radius, lowPerformance]);

  useFrame(({ clock }) => {
    if (pointRef.current && positions.length > 0) {
      const t = (clock.getElapsedTime() % 5) / 5;
      const index = Math.floor(t * (positions.length - 1));
      const pos = positions[index];
      pointRef.current.position.copy(pos);
    }
  });

  return (
    <mesh ref={pointRef}>
      <sphereGeometry args={[0.02, 8, 8]} />
      <meshBasicMaterial color="yellow" />
    </mesh>
  );
};

// Optimized markers
const OptimizedMarkers = ({ locations, lowPerformance = false }) => {
  return locations.map((location, index) => {
    const position = latLngToVec3(location.lat, location.lng, 1.01);
    return (
      <mesh key={index} position={position}>
        <sphereGeometry args={[0.02, lowPerformance ? 4 : 8, lowPerformance ? 4 : 8]} />
        <meshBasicMaterial color="red" />
      </mesh>
    );
  });
};

// Loading fallback
const EarthLoading = () => (
  <div style={{ 
    width: '100%', 
    height: '400px', 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center',
    backgroundColor: '#f0f0f0',
    borderRadius: '8px'
  }}>
    <div>Loading Earth...</div>
  </div>
);

// Main optimized component
const OptimizedEarthScene = () => {
  const [lowPerformance] = useState(isLowPerformance());
  const [isLoaded, setIsLoaded] = useState(false);

  const DESTINATIONS = [
    { lat: 40.7128, lng: -74.0060, name: "New York" },
    { lat: 51.5074, lng: -0.1278, name: "London" },
    { lat: 35.6762, lng: 139.6503, name: "Tokyo" },
    { lat: -33.8688, lng: 151.2093, name: "Sydney" },
  ];

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => setIsLoaded(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  if (!isLoaded) {
    return <EarthLoading />;
  }

  return (
    <div style={{ width: '100%', height: '400px' }}>
      <Canvas
        camera={{ position: [0, 0, 3], fov: 60 }}
        style={{ background: 'linear-gradient(to bottom, #000428, #004e92)' }}
        gl={{ 
          antialias: !lowPerformance,
          powerPreference: "high-performance",
          alpha: false,
          stencil: false,
          depth: true
        }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          
          <Earth onStop={() => {}} lowPerformance={lowPerformance}>
            <OptimizedMarkers locations={DESTINATIONS} lowPerformance={lowPerformance} />
            <SimpleFlightArc 
              from={DESTINATIONS[0]} 
              to={DESTINATIONS[1]} 
              lowPerformance={lowPerformance} 
            />
          </Earth>
          
          {!lowPerformance && <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade />}
          
          <OrbitControls 
            enableZoom={!lowPerformance}
            enablePan={!lowPerformance}
            enableRotate={!lowPerformance}
            autoRotate={false}
          />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default OptimizedEarthScene; 