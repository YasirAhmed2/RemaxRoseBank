/**
 * Precision Workshop style reminder: Use technical-futurist forms, graphite materials,
 * restrained Rose Signal highlights, and calm cinematic movement.
 */
import { Float, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

function RoseAssembly() {
  const assembly = useRef<THREE.Group>(null);
  const orbit = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (assembly.current) {
      assembly.current.rotation.y += delta * 0.22;
      assembly.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.45) * 0.1;
    }
    if (orbit.current) {
      orbit.current.rotation.z -= delta * 0.36;
      orbit.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.36) * 0.3;
    }
  });

  return (
    <group ref={assembly} rotation={[0.28, -0.65, -0.18]}>
      <Float speed={1.35} rotationIntensity={0.18} floatIntensity={0.36}>
        <mesh castShadow>
          <icosahedronGeometry args={[1.12, 3]} />
          <MeshDistortMaterial
            color="#e83e48"
            emissive="#7c111a"
            emissiveIntensity={1.65}
            roughness={0.22}
            metalness={0.28}
            distort={0.32}
            speed={1.45}
          />
        </mesh>
        <mesh scale={1.28}>
          <sphereGeometry args={[1, 40, 40]} />
          <meshPhysicalMaterial
            color="#ffb0b4"
            transparent
            opacity={0.08}
            roughness={0.04}
            metalness={0.2}
            clearcoat={1}
          />
        </mesh>
        <group ref={orbit}>
          <mesh rotation={[0.42, 0.08, 0.25]}>
            <torusGeometry args={[1.62, 0.035, 12, 120]} />
            <meshStandardMaterial color="#f47d84" emissive="#c32734" emissiveIntensity={1.35} />
          </mesh>
          <mesh rotation={[-0.82, 0.52, -0.32]}>
            <torusGeometry args={[1.92, 0.022, 8, 120]} />
            <meshStandardMaterial color="#f1e9e7" emissive="#e83e48" emissiveIntensity={0.45} />
          </mesh>
        </group>
      </Float>
      <Sparkles count={36} scale={5.3} size={1.7} speed={0.2} color="#ff8790" />
    </group>
  );
}

export default function DeviceCore() {
  return (
    <div className="device-core" aria-hidden="true">
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 5.6], fov: 38 }} gl={{ alpha: true, antialias: true }}>
        <ambientLight intensity={0.95} />
        <pointLight position={[2.8, 2.6, 3.8]} intensity={20} color="#ff7d86" />
        <pointLight position={[-3.8, -2, 2.4]} intensity={8} color="#f3f0ee" />
        <RoseAssembly />
      </Canvas>
    </div>
  );
}
