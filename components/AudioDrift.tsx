import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { AudioSpot } from '../types';
import { Music, MapPin, PlayCircle } from 'lucide-react';

const spots: AudioSpot[] = [
  { id: 1, author: "Irish Blind Reading Club", type: "official", content: "Careful, 3 steps at entrance.", position: [-2, 0, 0], color: "#fbbf24" },
  { id: 2, author: "User: Sarah_Walks", type: "user", content: "This cafe has braille menus!", position: [2, 1, -1], color: "#c084fc" },
  { id: 3, author: "City Guide", type: "official", content: "Listen to the Liffey river flow here.", position: [0, -1, 2], color: "#22d3ee" },
];

const Bottle = ({ data }: { data: AudioSpot }) => {
  const meshRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const [active, setActive] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      if (hovered) {
         meshRef.current.rotation.y += 0.05;
      } else {
         meshRef.current.rotation.y += 0.01;
      }
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1}>
      <group 
        ref={meshRef} 
        position={data.position}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={() => setActive(!active)}
      >
        {/* The Capsule "Bottle" */}
        <mesh>
          <capsuleGeometry args={[0.3, 0.8, 4, 8]} />
          <meshStandardMaterial 
            color={data.color} 
            emissive={data.color}
            emissiveIntensity={hovered ? 2 : 0.5}
            transparent 
            opacity={0.8}
            roughness={0.1}
            metalness={0.8}
          />
        </mesh>
        
        {/* Glow Halo */}
        <mesh scale={1.2}>
          <capsuleGeometry args={[0.3, 0.8, 4, 8]} />
          <meshBasicMaterial color={data.color} transparent opacity={0.1} side={THREE.BackSide} />
        </mesh>

        {/* Audio Pulse Rings (Visual) */}
        {active && (
           <mesh rotation={[Math.PI/2,0,0]}>
             <ringGeometry args={[0.8, 0.9, 32]} />
             <meshBasicMaterial color={data.color} transparent opacity={0.5} />
           </mesh>
        )}

        <Html position={[0.5, 0.5, 0]} center className={`${hovered || active ? 'block' : 'hidden'} pointer-events-none`}>
          <div className="w-64 bg-slate-900/90 text-white p-4 rounded-xl border border-slate-700 shadow-2xl backdrop-blur-md transform transition-all translate-x-4">
            <div className="flex items-center gap-2 mb-2">
              {data.type === 'official' ? <MapPin className="w-4 h-4 text-amber-400" /> : <Music className="w-4 h-4 text-purple-400" />}
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">{data.type === 'official' ? 'Official Guide' : 'Community Note'}</span>
            </div>
            <p className="text-lg font-medium leading-snug mb-2">"{data.content}"</p>
            <div className="flex items-center gap-2 text-xs text-slate-500">
               <PlayCircle className="w-4 h-4 animate-pulse text-cyan-400" />
               Playing Spatial Audio...
            </div>
          </div>
        </Html>
      </group>
    </Float>
  );
};

const AudioDrift: React.FC = () => {
  return (
    <section id="bottles" className="relative w-full h-[80vh] bg-slate-950 overflow-hidden flex flex-col md:flex-row">
      {/* Description Panel */}
      <div className="w-full md:w-1/3 bg-slate-900 border-r border-slate-800 p-10 flex flex-col justify-center relative z-10">
        <div className="space-y-6">
          <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center">
             <Music className="w-6 h-6 text-purple-400" />
          </div>
          <h2 className="text-4xl font-bold text-white">Audio Drift Bottles</h2>
          <p className="text-slate-400 leading-relaxed">
            Leave a voice note in the digital twin. Spatial audio creates an immersive auditory layer over the physical world. Share warnings, history, or just a good feeling.
          </p>
          <ul className="space-y-4">
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 bg-amber-400 rounded-full shadow-[0_0_10px_orange]"></span>
              <span className="text-slate-300">Golden Capsules: Official POI Info</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 bg-purple-400 rounded-full shadow-[0_0_10px_purple]"></span>
              <span className="text-slate-300">Purple Capsules: User Drift Bottles</span>
            </li>
          </ul>
        </div>
      </div>

      {/* 3D Canvas */}
      <div className="w-full md:w-2/3 h-full relative bg-gradient-to-b from-slate-950 to-indigo-950/20">
         <Canvas camera={{ position: [0, 0, 6] }}>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} />
            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
            {spots.map(spot => <Bottle key={spot.id} data={spot} />)}
         </Canvas>
         <div className="absolute bottom-4 left-4 text-slate-600 text-xs font-mono">
            INTERACTIVE DEMO • HOVER & CLICK CAPSULES
         </div>
      </div>
    </section>
  );
};

export default AudioDrift;