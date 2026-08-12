"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";

interface NexusAIFaceProps {
  status?: "idle" | "thinking" | "speaking";
}

function HolographicCore({ status }: { status: "idle" | "thinking" | "speaking" }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current || !outerRingRef.current) return;
    const t = state.clock.getElapsedTime();

    // Speed up rotation when thinking/speaking
    const rotSpeed = status === "thinking" ? 1.5 : status === "speaking" ? 0.8 : 0.4;
    
    meshRef.current.rotation.x = Math.sin(t * rotSpeed) * 0.3;
    meshRef.current.rotation.y += 0.01 * (status === "thinking" ? 3 : 1);
    
    outerRingRef.current.rotation.z = Math.cos(t * rotSpeed) * 0.5;
    outerRingRef.current.rotation.y -= 0.015 * (status === "thinking" ? 4 : 1);

    // Subtle breathing pulse
    const pulse = Math.sin(t * 2) * 0.05 + 1;
    meshRef.current.scale.setScalar(pulse);
  });

  const coreColor = status === "thinking" ? "#EC4899" : status === "speaking" ? "#38BDF8" : "#00F0FF";

  return (
    <Float speed={status === "thinking" ? 4 : 2} rotationIntensity={1.5} floatIntensity={2}>
      <group>
        {/* Main Morphing Holographic Core */}
        <mesh ref={meshRef}>
          <icosahedronGeometry args={[1.2, 2]} />
          <MeshDistortMaterial
            color={coreColor}
            envMapIntensity={0.5}
            clearcoat={0.8}
            clearcoatRoughness={0.1}
            metalness={0.8}
            roughness={0.2}
            distort={status === "thinking" ? 0.6 : 0.35}
            speed={status === "speaking" ? 4 : 2}
            wireframe
          />
        </mesh>

        {/* Outer Tech Ring */}
        <mesh ref={outerRingRef} scale={1.6}>
          <torusGeometry args={[1, 0.02, 16, 100]} />
          <meshBasicMaterial color={coreColor} transparent opacity={0.4} wireframe />
        </mesh>
      </group>
    </Float>
  );
}

function ParticleField({ status }: { status: "idle" | "thinking" | "speaking" }) {
  const count = 120;
  const particles = useMemo(() => {
    const temp = [];
    let seed = 99;
    const random = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
    for (let i = 0; i < count; i++) {
      const t = random() * 100;
      const factor = 20 + random() * 100;
      const speed = 0.01 + random() / 150;
      const xFactor = -30 + random() * 60;
      const yFactor = -30 + random() * 60;
      const zFactor = -30 + random() * 60;
      temp.push({ t, factor, speed, xFactor, yFactor, zFactor });
    }
    return temp;
  }, [count]);

  const pointsRef = useRef<THREE.Points>(null);

  useFrame(() => {
    if (!pointsRef.current) return;
    const speedMult = status === "thinking" ? 2.5 : status === "speaking" ? 1.8 : 1;
    pointsRef.current.rotation.y += 0.002 * speedMult;
  });

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    particles.forEach((p, i) => {
      pos[i * 3] = p.xFactor * 0.08;
      pos[i * 3 + 1] = p.yFactor * 0.08;
      pos[i * 3 + 2] = p.zFactor * 0.08;
    });
    return pos;
  }, [count, particles]);

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color={status === "thinking" ? "#EC4899" : "#00F0FF"}
        transparent
        opacity={0.7}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export function NexusAIFace({ status = "idle" }: NexusAIFaceProps) {
  return (
    <div className="relative w-full h-full min-h-[300px] flex items-center justify-center pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 4.5], fov: 50 }}
        className="w-full h-full"
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[-10, -10, -5]} color="#00F0FF" intensity={2} />
        <HolographicCore status={status} />
        <ParticleField status={status} />
      </Canvas>
    </div>
  );
}
