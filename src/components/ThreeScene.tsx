import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, MeshDistortMaterial, Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

const ParticleField = ({ count = 500 }) => {
  const points = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 10;
      p[i * 3 + 1] = (Math.random() - 0.5) * 10;
      p[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return p;
  }, [count]);

  const pointsRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.02;
    }
  });

  return (
    <Points ref={pointsRef} positions={points} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#00FFA3"
        size={0.015}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.1}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
};

const SubtleSphere = () => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.1;
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.05;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
      <Sphere ref={meshRef} args={[1.2, 48, 48]}>
        <meshStandardMaterial
          color="#00FFA3"
          wireframe
          transparent
          opacity={0.15}
          roughness={0.1}
          metalness={0.9}
        />
      </Sphere>
      {/* Inner Glow Sphere */}
      <Sphere args={[1.1, 32, 32]}>
        <meshStandardMaterial
          color="#00C8FF"
          transparent
          opacity={0.03}
          roughness={1}
        />
      </Sphere>
    </Float>
  );
};

const ThreeScene: React.FC = () => {
  return (
    <div className="absolute inset-0 -z-10 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }} dpr={[1, 2]}>
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={0.8} color="#00FFA3" />
        <pointLight position={[-10, -10, -10]} intensity={0.4} color="#00C8FF" />
        
        <ParticleField count={800} />
        <SubtleSphere />
        
        <gridHelper 
          args={[20, 20, 0x1a1a1a, 0x0d0d0d]} 
          position={[0, -2.5, 0]} 
          rotation={[0, 0, 0]} 
        />
      </Canvas>
    </div>
  );
};

export default ThreeScene;
