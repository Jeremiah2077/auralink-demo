import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, PerspectiveCamera, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { ObstacleData } from '../types';

const obstacles: ObstacleData[] = [
  { id: 1, type: 'danger', message: 'Manhole Missing', distance: '2m ahead', source: 'IMU/LiDAR', position: [2, 0.5, 2] },
  { id: 2, type: 'info', message: 'Bus 46A arriving in 2min', distance: 'Stop #1204', source: 'GTFS Data', position: [-3, 2, -1] },
  { id: 3, type: 'safe', message: 'Pavement Repaired', distance: 'Clear path', source: 'City API', position: [0, 0.5, -4] },
];

const RadarRing = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      const t = state.clock.getElapsedTime();
      const scale = (t * 2) % 15;
      meshRef.current.scale.set(scale, scale, 1);
      
      const opacity = 1 - (scale / 15);
      const material = meshRef.current.material as THREE.MeshBasicMaterial;
      material.opacity = opacity;
    }
  });

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.1, 0]}>
      <ringGeometry args={[0.9, 1, 64]} />
      <meshBasicMaterial color="#06b6d4" transparent side={THREE.DoubleSide} />
    </mesh>
  );
};

const CityBlock = ({ position, size, color }: { position: [number, number, number], size: [number, number, number], color: string }) => {
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} transparent opacity={0.8} />
      <lineSegments>
        <edgesGeometry args={[new THREE.BoxGeometry(...size)]} />
        <lineBasicMaterial color="#334155" />
      </lineSegments>
    </mesh>
  );
};

const ObstacleMarker = ({ data }: { data: ObstacleData }) => {
  const [hovered, setHovered] = useState(false);
  
  const colorMap = {
    danger: 'bg-red-500',
    info: 'bg-blue-500',
    safe: 'bg-emerald-500',
  };
  
  const ringColor = {
    danger: '#ef4444',
    info: '#3b82f6',
    safe: '#10b981'
  };

  return (
    <group position={data.position}>
      {/* 3D Dot */}
      <mesh 
        onClick={() => setHovered(!hovered)}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshBasicMaterial color={ringColor[data.type]} wireframe />
      </mesh>
      
      {/* HTML Label */}
      <Html distanceFactor={12} zIndexRange={[100, 0]}>
        <div className={`
          relative p-3 rounded-lg backdrop-blur-md border border-white/20 shadow-xl
          ${hovered ? 'scale-110 opacity-100' : 'scale-100 opacity-80'}
          transition-all duration-300 w-64
          ${data.type === 'danger' ? 'bg-red-950/80' : data.type === 'info' ? 'bg-slate-900/80' : 'bg-emerald-950/80'}
        `}>
          <div className="flex items-start gap-3">
            <span className={`w-2 h-2 mt-2 rounded-full ${colorMap[data.type]} animate-pulse`} />
            <div>
              <p className="text-white font-bold text-sm">{data.message}</p>
              <p className="text-xs text-slate-300 mt-1">{data.distance}</p>
              <p className="text-[10px] uppercase tracking-wider text-slate-500 mt-2 font-mono">Source: {data.source}</p>
            </div>
          </div>
          {/* Connecting Line Visual */}
          <div className="absolute top-full left-1/2 w-px h-8 bg-white/30 -translate-x-1/2"></div>
        </div>
      </Html>
    </group>
  );
};

const OmniGuardian: React.FC = () => {
  return (
    <section id="guardian" className="relative w-full h-[90vh] bg-slate-900 border-t border-slate-800">
      <div className="absolute top-10 left-6 md:left-20 z-10 pointer-events-none">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">The Omni-Guardian</h2>
        <p className="text-slate-400 max-w-md">
          A LiDAR-powered safety shield. Combining real-time point clouds with semantic understanding to detect dangers and services instantly.
        </p>
      </div>

      <Canvas shadows className="w-full h-full">
        <PerspectiveCamera makeDefault position={[8, 8, 8]} fov={50} />
        <OrbitControls 
          target={[0, 0, 0]} 
          maxPolarAngle={Math.PI / 2.2} 
          autoRotate 
          autoRotateSpeed={0.8} 
          enableZoom={false} // Disable zoom to prevent scroll hijacking
          enablePan={false}  // Disable pan to further prevent scroll issues
          rotateSpeed={0.5}
        />
        
        <ambientLight intensity={0.2} />
        <directionalLight position={[5, 10, 5]} intensity={1} castShadow />
        <pointLight position={[-5, 5, -5]} color="#22d3ee" intensity={0.5} />

        {/* Floor Grid */}
        <gridHelper args={[40, 40, '#1e293b', '#0f172a']} />
        
        {/* User Center */}
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.2, 0.2, 1, 32]} />
          <meshBasicMaterial color="white" />
        </mesh>
        <RadarRing />

        {/* Abstract Buildings */}
        <group>
          <CityBlock position={[-4, 1.5, -4]} size={[2, 3, 2]} color="#1e293b" />
          <CityBlock position={[4, 2.5, -3]} size={[3, 5, 2]} color="#0f172a" />
          <CityBlock position={[-3, 1, 3]} size={[2, 2, 2]} color="#1e293b" />
          <CityBlock position={[3, 2, 4]} size={[2, 4, 3]} color="#334155" />
          <CityBlock position={[-6, 3, 0]} size={[2, 6, 2]} color="#1e293b" />
        </group>

        {/* Data Points */}
        {obstacles.map(obs => (
          <ObstacleMarker key={obs.id} data={obs} />
        ))}

        <fog attach="fog" args={['#0f172a', 5, 25]} />
      </Canvas>
    </section>
  );
};

export default OmniGuardian;