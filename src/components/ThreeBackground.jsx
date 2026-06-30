import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function Particles({ count = 200 }) {
  const meshRef = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      temp.push({
        x: (Math.random() - 0.5) * 30,
        y: (Math.random() - 0.5) * 20,
        z: (Math.random() - 0.5) * 15,
        speed: 0.002 + Math.random() * 0.006,
        offset: Math.random() * Math.PI * 2,
        scale: 0.015 + Math.random() * 0.035,
      });
    }
    return temp;
  }, [count]);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    particles.forEach((particle, i) => {
      const { x, y, z, speed, offset, scale } = particle;
      dummy.position.set(
        x + Math.sin(time * speed * 50 + offset) * 0.5,
        y + Math.cos(time * speed * 30 + offset) * 0.3 + Math.sin(time * 0.1) * 0.2,
        z + Math.sin(time * speed * 20 + offset) * 0.4
      );
      dummy.scale.setScalar(scale * (0.8 + Math.sin(time * 0.5 + offset) * 0.2));
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial color="#6b7280" transparent opacity={0.25} />
    </instancedMesh>
  );
}

function FloatingGrid() {
  const gridRef = useRef();

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    gridRef.current.rotation.x = -Math.PI / 2 + Math.sin(time * 0.05) * 0.02;
    gridRef.current.position.y = -4 + Math.sin(time * 0.1) * 0.15;
  });

  const gridLines = useMemo(() => {
    const points = [];
    const size = 20;
    const divisions = 20;
    const step = size / divisions;
    const half = size / 2;

    for (let i = 0; i <= divisions; i++) {
      const pos = -half + i * step;
      points.push(new THREE.Vector3(pos, 0, -half));
      points.push(new THREE.Vector3(pos, 0, half));
      points.push(new THREE.Vector3(-half, 0, pos));
      points.push(new THREE.Vector3(half, 0, pos));
    }

    return points;
  }, []);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(gridLines.length * 3);
    gridLines.forEach((v, i) => {
      positions[i * 3] = v.x;
      positions[i * 3 + 1] = v.y;
      positions[i * 3 + 2] = v.z;
    });
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [gridLines]);

  return (
    <group ref={gridRef}>
      <lineSegments geometry={geometry}>
        <lineBasicMaterial color="#374151" transparent opacity={0.15} />
      </lineSegments>
    </group>
  );
}

function GlowOrbs() {
  const orb1Ref = useRef();
  const orb2Ref = useRef();
  const orb3Ref = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (orb1Ref.current) {
      orb1Ref.current.position.x = Math.sin(t * 0.15) * 6;
      orb1Ref.current.position.y = Math.cos(t * 0.12) * 3;
      orb1Ref.current.position.z = -5 + Math.sin(t * 0.1) * 2;
    }
    if (orb2Ref.current) {
      orb2Ref.current.position.x = Math.cos(t * 0.13) * 5;
      orb2Ref.current.position.y = Math.sin(t * 0.11) * 3 + 1;
      orb2Ref.current.position.z = -4 + Math.cos(t * 0.08) * 2;
    }
    if (orb3Ref.current) {
      orb3Ref.current.position.x = Math.sin(t * 0.1 + 2) * 7;
      orb3Ref.current.position.y = Math.cos(t * 0.09 + 1) * 2 - 1;
      orb3Ref.current.position.z = -6 + Math.sin(t * 0.07) * 3;
    }
  });

  return (
    <>
      <mesh ref={orb1Ref}>
        <sphereGeometry args={[0.8, 16, 16]} />
        <meshBasicMaterial color="#d1d5db" transparent opacity={0.04} />
      </mesh>
      <mesh ref={orb2Ref}>
        <sphereGeometry args={[0.6, 16, 16]} />
        <meshBasicMaterial color="#9ca3af" transparent opacity={0.03} />
      </mesh>
      <mesh ref={orb3Ref}>
        <sphereGeometry args={[0.7, 16, 16]} />
        <meshBasicMaterial color="#6b7280" transparent opacity={0.03} />
      </mesh>
    </>
  );
}

export default function ThreeBackground() {
  return (
    <div style={{
      position: 'absolute',
      inset: 0,
      zIndex: 0,
      pointerEvents: 'none',
    }}>
      <Canvas
        camera={{ position: [0, 0, 10], fov: 60 }}
        dpr={[1, 1.5]}
        style={{ background: 'transparent' }}
        gl={{ antialias: false, alpha: true }}
      >
        <Particles count={180} />
        <FloatingGrid />
        <GlowOrbs />
      </Canvas>
    </div>
  );
}
