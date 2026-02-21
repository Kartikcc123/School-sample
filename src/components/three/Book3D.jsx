import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';

const Book = () => {
  const ref = useRef();
  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.6;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.6) * 0.06;
  });

  return (
    <group ref={ref} dispose={null}>
      {/* book cover */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.2, 0.08, 0.9]} />
        <meshStandardMaterial color="#b8860b" metalness={0.2} roughness={0.5} />
      </mesh>

      {/* pages */}
      <mesh position={[0, 0.04, 0]}>
        <boxGeometry args={[1.08, 0.06, 0.78]} />
        <meshStandardMaterial color="#f8f7f0" metalness={0} roughness={0.9} />
      </mesh>

      {/* left cover edge */}
      <mesh position={[-0.61, 0, 0]} rotation={[0, 0.18, 0]}>
        <boxGeometry args={[0.02, 0.12, 0.9]} />
        <meshStandardMaterial color="#704b03" />
      </mesh>

      {/* right cover edge */}
      <mesh position={[0.61, 0, 0]} rotation={[0, -0.18, 0]}>
        <boxGeometry args={[0.02, 0.12, 0.9]} />
        <meshStandardMaterial color="#704b03" />
      </mesh>
    </group>
  );
};

export default function Book3D({ className, style }) {
  return (
    <div className={className} style={{ width: 96, height: 96, ...style }}>
      <Canvas camera={{ position: [0, 1.2, 2.4], fov: 40 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <directionalLight position={[-5, -3, -5]} intensity={0.3} />
        <Book />
      </Canvas>
    </div>
  );
}
