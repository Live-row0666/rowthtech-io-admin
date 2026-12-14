import React, { useRef, useEffect, useState, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Stars, useTexture } from "@react-three/drei";
import * as THREE from "three";
 
// ---------- Constants ----------
const INDIA_COORDS = { lat: 27.5937, lng: 102.9629 };
const DESTINATIONS = [
  { name: "USA", lat: 143.5937, lng: 100.9629 },
  { name: "Newyork", lat: 138.5937, lng: 74.9629 },
  { name: "Australia - Sydney", lat: -33.493, lng: 29.9629 },
  { name: "UAE", lat: 23.5937, lng: 126.9629 },
  { name: "New Zealand", lat: -44.493, lng: 9.9629 },
  { name: "Germany", lat: 128.5937, lng: -8.9629 },
  { name: "Canada", lat: 128.5937, lng: 105.9629 },
  { name: "Italy", lat: 137.5937, lng: -13.9629 },
  { name: "Hong Kong", lat: 22.5937, lng: 65.9629 },
  { name: "Japan", lat: 31.5937, lng: 58.9629 },
  { name: "Singapore", lat: 1.5937, lng: 75.9629 },
  { name: "India, Pune", lat: 18.5937, lng: 105.9629 },
];
 
// Convert lat/lng to 3D position
const latLngToVec3 = (lat, lng, radius) => {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
};
 
// ---------- Earth Component ----------
const Earth = ({ onStop, children }) => {
  const earthRef = useRef();
  const texture = useTexture("/earth_daymap.jpg");
 
  const targetRotationX = useMemo(() => (25.5937 * Math.PI) / 180, []);
  const targetRotationY = useMemo(() => (108 * Math.PI) / 180, []); // Rotate 108° to right
 
  const startTime = useRef(null);
  const stoppedRef = useRef(false);
 
  useEffect(() => {
    if (earthRef.current) {
      earthRef.current.rotation.set(0, 0, 0); // Always start at 0
    }
  }, []);
 
  useFrame(({ clock }) => {
    const elapsed = clock.getElapsedTime();
    if (!startTime.current) startTime.current = elapsed;
 
    const timeSinceStart = elapsed - startTime.current;
 
    if (timeSinceStart <= 5) {
      const progress = timeSinceStart / 5;
      // Always rotate right (positive direction)
      earthRef.current.rotation.y = progress * targetRotationY;
      earthRef.current.rotation.x = progress * targetRotationX;
    } else {
      if (!stoppedRef.current) {
        earthRef.current.rotation.set(targetRotationX, targetRotationY, 0);
        stoppedRef.current = true;
        onStop();
      }
      earthRef.current.rotation.y += 0.002; // Continuous right spin
    }
  });
 
  return (
    <group ref={earthRef}>
      <mesh>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial map={texture} />
      </mesh>
      {children}
    </group>
  );
};
 
// ---------- Camera Zoom ----------
const CameraZoom = ({ zoomIn }) => {
  const { camera } = useThree();
  useFrame(() => {
    if (zoomIn) {
      const target = new THREE.Vector3(0, 0, 2.5);
      camera.position.lerp(target, 0.0);
      camera.lookAt(0, 0, 0);
    }
  });
  return null;
};
 
// ---------- Flight Arc ----------
const FlightArc = ({ from, to, radius = 1.01 }) => {
  const curve = useMemo(() => {
    const start = latLngToVec3(from.lat, from.lng, radius);
    const end = latLngToVec3(to.lat, to.lng, radius);
    const mid = start.clone().add(end).multiplyScalar(0.9).normalize().multiplyScalar(radius + 0.3);
    return new THREE.CatmullRomCurve3([start, mid, end]);
  }, [from, to, radius]);
 
  return (
    <line>
      <bufferGeometry setFromPoints={curve.getPoints(50)} />
      <lineBasicMaterial color="rgb(249, 160, 4)" />
    </line>
  );
};
 
// ---------- Wave Marker ----------
const WaveMarker = ({ position }) => {
  const meshRef = useRef();
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() % 1.5;
    const scale = 0.9 + t;
    const opacity = 1 - t / 1.5;
    meshRef.current.scale.set(scale, scale, scale);
    meshRef.current.material.opacity = opacity;
  });
  return (
    <mesh position={position} ref={meshRef}>
      <ringGeometry args={[0.01, 0.015, 16]} />
      <meshBasicMaterial color="rgb(249, 160, 4)" transparent side={THREE.DoubleSide} />
    </mesh>
  );
};
 
// ---------- Marker ----------
const Marker = ({ position }) => (
  <mesh position={position}>
    <sphereGeometry args={[0.008, 8, 8]} />
    <meshBasicMaterial color="rgb(249, 160, 4)" />
  </mesh>
);
 
// ---------- Markers ----------
const Markers = ({ locations }) => {
  const positions = useMemo(
    () => locations.map(loc => latLngToVec3(loc.lat, loc.lng, 1.01)),
    [locations]
  );
  return positions.map((pos, idx) => (
    <group key={idx}>
      <Marker position={pos} />
      <WaveMarker position={pos} />
    </group>
  ));
};
 
// ---------- Main Scene ----------
const EarthScene = () => {
  const [zoomTrigger, setZoomTrigger] = useState(false);
  const [visibleArcIndex, setVisibleArcIndex] = useState(-1);
 
  useEffect(() => {
    const sequence = async () => {
      await new Promise(res => setTimeout(res, 3000));
      setZoomTrigger(true);
      for (let i = 0; i < DESTINATIONS.length; i++) {
        setVisibleArcIndex(i);
        await new Promise(res => setTimeout(res, 900));
      }
    };
    sequence();
  }, []);
 
  return (
    <div className="add_height_earth">
      <Canvas camera={{ position: [0, 0, 3.5], fov: 50 }}>
        <ambientLight intensity={1} />
        <pointLight position={[2, 2, 2]} intensity={1.5} />
        <Stars radius={200} depth={50} count={500} factor={4} />
 
        <Earth onStop={() => setZoomTrigger(true)}>
          {visibleArcIndex >= 0 && <Markers locations={[INDIA_COORDS, ...DESTINATIONS]} />}
        </Earth>
 
        <CameraZoom zoomIn={zoomTrigger} />
 
        {DESTINATIONS.map((dest, idx) =>
          idx <= visibleArcIndex ? <FlightArc key={idx} from={INDIA_COORDS} to={dest} /> : null
        )}
 
        <OrbitControls enableZoom={false} />
      </Canvas>
    </div>
  );
};
 
export default EarthScene;
 
 