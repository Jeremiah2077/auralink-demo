import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const Hero3D: React.FC = () => {
  const pointsRef = useRef<THREE.Points>(null);
  
  // Create a stylized DNA double helix that looks like city lights
  const particlesCount = 2000;
  const positions = useMemo(() => {
    const pos = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount; i++) {
      const i3 = i * 3;
      const t = (i / particlesCount) * Math.PI * 20; // Multiple turns
      
      // Helix 1
      const radius = 3 + Math.random() * 0.5;
      const x = Math.cos(t) * radius;
      const z = Math.sin(t) * radius;
      const y = (i / particlesCount) * 16 - 8;

      // Noise/Scatter to make it look like "Pulse"
      const noise = (Math.random() - 0.5) * 0.5;
      
      pos[i3] = x + noise;
      pos[i3 + 1] = y + noise;
      pos[i3 + 2] = z + noise;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.1;
      pointsRef.current.rotation.z = Math.sin(state.clock.getElapsedTime() * 0.2) * 0.1;
      
      // Breathing effect scale
      const scale = 1 + Math.sin(state.clock.getElapsedTime()) * 0.05;
      pointsRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        color="#22d3ee" // Cyan-400
        transparent
        opacity={0.8}
        sizeAttenuation={true}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

export default Hero3D;