"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function BottleModel({ horizontal }: { horizontal: boolean }) {
  const ref = useRef<THREE.Group>(null!);

  const labelMap = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 512;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#efe9dc";
    ctx.fillRect(0, 0, 1024, 512);
    ctx.fillStyle = "#2a0a10";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "600 170px Georgia, 'Times New Roman', serif";
    ctx.fillText("NAIRÍ", 512, 220);
    ctx.letterSpacing = "16px";
    ctx.font = "400 50px Georgia, serif";
    ctx.fillText("ARENI NOIR", 512, 350);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    return texture;
  }, []);

  const glass = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#7a1f2b",
        roughness: 0.3,
        metalness: 0.1,
      }),
    [],
  );

  const foil = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#c9a24b",
        metalness: 0.6,
        roughness: 0.4,
      }),
    [],
  );

  const paper = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: labelMap,
        roughness: 0.8,
        side: THREE.DoubleSide,
      }),
    [labelMap],
  );

  const goldTrim = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#c9a24b",
        metalness: 0.6,
        roughness: 0.35,
        side: THREE.DoubleSide,
      }),
    [],
  );

  useFrame((_, delta) => {
    ref.current.rotation.y += delta * 0.35;
  });

  return (
    <group rotation={[0, 0, horizontal ? -Math.PI / 2 : 0]}>
      <group
        position={[0, horizontal ? -0.8 : -0.27, 0]}
        scale={horizontal ? 1.25 : 0.85}
      >
        <group ref={ref}>
          <mesh material={glass}>
            <cylinderGeometry args={[0.52, 0.52, 2, 48]} />
          </mesh>
          <mesh material={glass} position={[0, 1.21, 0]}>
            <cylinderGeometry args={[0.17, 0.52, 0.42, 48]} />
          </mesh>
          <mesh material={glass} position={[0, 1.845, 0]}>
            <cylinderGeometry args={[0.16, 0.17, 0.85, 48]} />
          </mesh>
          <mesh material={glass} position={[0, 2.27, 0]}>
            <cylinderGeometry args={[0.19, 0.19, 0.07, 48]} />
          </mesh>
          <mesh material={foil} position={[0, 2.05, 0]}>
            <cylinderGeometry args={[0.185, 0.185, 0.46, 48]} />
          </mesh>

          <mesh material={paper} position={[0, -0.12, 0]}>
            <cylinderGeometry
              args={[0.527, 0.527, 0.82, 48, 1, true, -Math.PI / 2, Math.PI]}
            />
          </mesh>
          <mesh material={goldTrim} position={[0, 0.31, 0]}>
            <cylinderGeometry
              args={[0.53, 0.53, 0.02, 48, 1, true, -Math.PI / 2, Math.PI]}
            />
          </mesh>
          <mesh material={goldTrim} position={[0, -0.55, 0]}>
            <cylinderGeometry
              args={[0.53, 0.53, 0.02, 48, 1, true, -Math.PI / 2, Math.PI]}
            />
          </mesh>
        </group>
      </group>
    </group>
  );
}

function Bottle({ horizontal = false }: { horizontal?: boolean }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 8.5], fov: 28 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener(
          "webglcontextlost",
          (e) => e.preventDefault(),
          false,
        );
      }}
    >
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 5, 3]} intensity={1.4} />
      <directionalLight position={[-4, 1, 3]} intensity={0.5} />
      <directionalLight position={[-2, 2, -5]} intensity={2.4} color="#ffe0b0" />
      <BottleModel horizontal={horizontal} />
    </Canvas>
  );
}

export default Bottle;
