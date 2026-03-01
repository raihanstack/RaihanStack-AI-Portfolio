import React, { useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Plane } from '@react-three/drei';
import * as THREE from 'three';

const WireframeGrid = () => {
  const gridRef = useRef<THREE.Group>(null);
  const { mouse } = useThree();

  useFrame((state) => {
    if (gridRef.current) {
      // Slow forward movement (infinite loop feel)
      const time = state.clock.getElapsedTime() * 0.1;
      gridRef.current.position.z = (time % 2); 
      
      // Subtle mouse tilt for perspective depth
      gridRef.current.rotation.x = THREE.MathUtils.lerp(gridRef.current.rotation.x, -Math.PI / 2.5 + (mouse.y * 0.05), 0.05);
      gridRef.current.rotation.y = THREE.MathUtils.lerp(gridRef.current.rotation.y, mouse.x * 0.05, 0.05);
    }
  });

  return (
    <group ref={gridRef} position={[0, -2, 0]}>
      {/* Large Grid Plane */}
      <gridHelper 
        args={[100, 50, 0x00FFA3, 0x111111]} 
        rotation={[0, 0, 0]} 
        onUpdate={(self) => {
          if (self.material instanceof THREE.LineBasicMaterial) {
            self.material.transparent = true;
            self.material.opacity = 0.08;
          }
        }}
      />
      
      {/* Secondary Grid for depth */}
      <gridHelper 
        args={[100, 25, 0x00C8FF, 0x0a0a0a]} 
        position={[0, -0.01, 0]}
        onUpdate={(self) => {
          if (self.material instanceof THREE.LineBasicMaterial) {
            self.material.transparent = true;
            self.material.opacity = 0.04;
          }
        }}
      />
    </group>
  );
};

const Background: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden bg-brand-bg">
      {/* Mesh Gradient Overlay */}
      <div className="absolute inset-0 mesh-gradient opacity-30"></div>
      
      {/* Noise Texture Overlay */}
      <div className="absolute inset-0 noise-overlay"></div>
      
      {/* 3D Wireframe Scene */}
      <div className="absolute inset-0 pointer-events-none opacity-60">
        <Canvas camera={{ position: [0, 0, 5], fov: 60 }} dpr={[1, 2]}>
          <WireframeGrid />
          {/* Fog for depth fading */}
          <fog attach="fog" args={['#0B0F19', 2, 15]} />
        </Canvas>
      </div>
      
      {/* Radial Glows */}
      <div className="absolute top-0 left-1/4 w-[1000px] h-[1000px] bg-brand-accent/5 rounded-full blur-[150px] -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-1/4 w-[800px] h-[800px] bg-brand-secondary/5 rounded-full blur-[120px] translate-y-1/2"></div>
      
      {/* Vignette Effect */}
      <div className="absolute inset-0 bg-radial-gradient(circle at center, transparent 0%, rgba(11, 15, 25, 0.4) 100%) pointer-events-none"></div>
    </div>
  );
};

export default Background;
