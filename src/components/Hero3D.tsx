'use client';

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars, Environment } from '@react-three/drei';
import * as THREE from 'three';

// A subtle glowing orb element
function GlowingOrb({ position, color, scale = 1 }: { position: [number, number, number], color: string, scale?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
      meshRef.current.rotation.y += 0.01;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1} position={position}>
      <mesh ref={meshRef} scale={scale}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.5}
          wireframe
          transparent
          opacity={0.8}
        />
      </mesh>
    </Float>
  );
}

// Abstract floating shapes to represent "services" combining
function FloatingShapes() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      <GlowingOrb position={[-3, 1, -2]} color="#60a5fa" scale={1.2} /> {/* Blue - Electrician/Tech */}
      <GlowingOrb position={[3, -1, -1]} color="#f472b6" scale={0.8} /> {/* Pink - Photography/Creative */}
      <GlowingOrb position={[-2, -2, 1]} color="#4ade80" scale={1} /> {/* Green - Gym/Health */}
      <GlowingOrb position={[2, 2, 0]} color="#fcd34d" scale={0.9} /> {/* Yellow - Tutor/Education */}
    </group>
  );
}

export default function Hero3D() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />

        <FloatingShapes />

        {/* Adds subtle background stars for depth */}
        <Stars radius={100} depth={50} count={1000} factor={4} saturation={0} fade speed={1} />

        {/* Soft studio lighting environment */}
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
