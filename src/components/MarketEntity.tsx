import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export const MarketEntity = () => {
  const meshRef = useRef<THREE.Points>(null);
  
  const count = 5000;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) {
      pos[i] = (Math.random() - 0.5) * 10;
    }
    return pos;
  }, []);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();
    
    const posAttr = meshRef.current.geometry.attributes.position;
    const positions = posAttr.array as Float32Array;
    for (let i = 0; i < count; i++) {
      const x = positions[i * 3];
      const y = positions[i * 3 + 1];
      
      // Create a wave-like motion that mimics a volatile market
      positions[i * 3 + 1] += Math.sin(t + x * 0.5) * 0.01 + (Math.random() - 0.5) * 0.02;
      positions[i * 3] += Math.cos(t + y * 0.5) * 0.01;
    }
    posAttr.needsUpdate = true;
    
    meshRef.current.rotation.y += 0.002;
    meshRef.current.rotation.z += 0.001;
  });

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [positions]);

  return (
    <points ref={meshRef} geometry={geometry}>
      <pointsMaterial 
        size={0.02} 
        color="#cfff00" 
        transparent 
        opacity={0.6} 
        blending={THREE.AdditiveBlending} 
      />
    </points>
  );
};
