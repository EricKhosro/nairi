"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

const BottleModel = () => {
  const ref = useRef<THREE.Group>(null!);
  useFrame((state, delta) => {
    ref.current.rotation.y += delta * 0.4;
  });

  return (
    <group ref={ref}>
      <mesh position={[0, 1.9, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 1, 32]} />
        <meshStandardMaterial color="#7a1f2b" />
      </mesh>
      <mesh position={[0, 1.2, 0]}>
        <cylinderGeometry args={[0.2, 0.6, 0.4, 32]} />
        <meshStandardMaterial color="#7a1f2b" />
      </mesh>
      <mesh>
        <cylinderGeometry args={[0.6, 0.6, 2, 32]} />
        <meshStandardMaterial color="#7a1f2b" />
      </mesh>
      <mesh>
        <cylinderGeometry
          args={[0.605, 0.605, 1, 32, 1, true, 0, Math.PI / 2]}
        />
        <meshStandardMaterial color="white" side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
};

const Bottle = () => {
  return (
    <Canvas camera={{ position: [0, 0.7, 6] }}>
      <ambientLight intensity={0.4} />
      <directionalLight position={[2, 3, 2]} intensity={2} />
      <BottleModel />
    </Canvas>
  );
};

export default Bottle;
