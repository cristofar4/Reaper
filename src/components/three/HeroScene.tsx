"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import {
  EffectComposer,
  Bloom,
  Vignette,
  Noise,
} from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import * as THREE from "three";
import { gsap } from "@/lib/gsap";

const GLOBE_RADIUS = 5;
const PLASMA = new THREE.Color("#3DF0E4");
const DEEP = new THREE.Color("#0EA89D");
const SIGNAL = new THREE.Color("#FF4D4D");

/** Evenly distribute points on a sphere using the Fibonacci method. */
function fibonacciSphere(samples: number, radius: number) {
  const points: THREE.Vector3[] = [];
  const phi = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < samples; i++) {
    const y = 1 - (i / (samples - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = phi * i;
    points.push(
      new THREE.Vector3(
        Math.cos(theta) * r * radius,
        y * radius,
        Math.sin(theta) * r * radius,
      ),
    );
  }
  return points;
}

function PointGlobe() {
  const ref = useRef<THREE.Points>(null);

  const { geometry } = useMemo(() => {
    const pts = fibonacciSphere(2200, GLOBE_RADIUS);
    const positions = new Float32Array(pts.length * 3);
    const colors = new Float32Array(pts.length * 3);
    const c = new THREE.Color();
    pts.forEach((p, i) => {
      positions[i * 3] = p.x;
      positions[i * 3 + 1] = p.y;
      positions[i * 3 + 2] = p.z;
      const roll = Math.random();
      c.copy(roll > 0.97 ? SIGNAL : roll > 0.6 ? PLASMA : DEEP);
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return { geometry: geo };
  }, []);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.05;
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        size={0.07}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.95}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function GlowSphere() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.05;
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[GLOBE_RADIUS * 0.985, 48, 48]} />
      <meshBasicMaterial
        color="#021b1a"
        transparent
        opacity={0.85}
      />
    </mesh>
  );
}

type ArcData = {
  points: THREE.Vector3[];
  curve: THREE.QuadraticBezierCurve3;
  speed: number;
  offset: number;
};

function OrbitalArcs() {
  const groupRef = useRef<THREE.Group>(null);
  const pulseRefs = useRef<(THREE.Mesh | null)[]>([]);

  const arcs = useMemo<ArcData[]>(() => {
    const surface = fibonacciSphere(60, GLOBE_RADIUS);
    const list: ArcData[] = [];
    for (let i = 0; i < 14; i++) {
      const a = surface[Math.floor(Math.random() * surface.length)];
      const b = surface[Math.floor(Math.random() * surface.length)];
      if (a.distanceTo(b) < GLOBE_RADIUS * 0.6) continue;
      const mid = a.clone().add(b).multiplyScalar(0.5);
      const lift = 1 + a.distanceTo(b) / (GLOBE_RADIUS * 2);
      mid.normalize().multiplyScalar(GLOBE_RADIUS * lift);
      const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
      list.push({
        points: curve.getPoints(50),
        curve,
        speed: 0.15 + Math.random() * 0.35,
        offset: Math.random(),
      });
    }
    return list;
  }, []);

  useFrame((state, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.05;
    const t = state.clock.elapsedTime;
    arcs.forEach((arc, i) => {
      const mesh = pulseRefs.current[i];
      if (!mesh) return;
      const p = (t * arc.speed + arc.offset) % 1;
      const pos = arc.curve.getPointAt(p);
      mesh.position.copy(pos);
    });
  });

  return (
    <group ref={groupRef}>
      {arcs.map((arc, i) => (
        <group key={i}>
          <Line
            points={arc.points}
            color="#3DF0E4"
            lineWidth={1}
            transparent
            opacity={0.28}
            dashed={false}
          />
          <mesh
            ref={(el) => {
              pulseRefs.current[i] = el;
            }}
          >
            <sphereGeometry args={[0.045, 8, 8]} />
            <meshBasicMaterial color="#9bfff7" />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function OrbitRing({
  radius,
  tilt,
  speed,
  color,
}: {
  radius: number;
  tilt: [number, number, number];
  speed: number;
  color: string;
}) {
  const satRef = useRef<THREE.Mesh>(null);
  const points = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 128; i++) {
      const a = (i / 128) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius));
    }
    return pts;
  }, [radius]);

  useFrame((state) => {
    if (satRef.current) {
      const a = state.clock.elapsedTime * speed;
      satRef.current.position.set(
        Math.cos(a) * radius,
        0,
        Math.sin(a) * radius,
      );
    }
  });

  return (
    <group rotation={tilt}>
      <Line points={points} color={color} lineWidth={1} transparent opacity={0.18} />
      <mesh ref={satRef}>
        <boxGeometry args={[0.12, 0.12, 0.12]} />
        <meshBasicMaterial color={color} />
      </mesh>
    </group>
  );
}

function Starfield() {
  const ref = useRef<THREE.Points>(null);
  const geometry = useMemo(() => {
    const count = 2400;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 30 + Math.random() * 40;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y -= delta * 0.01;
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        size={0.12}
        sizeAttenuation
        color="#cfeeff"
        transparent
        opacity={0.7}
        depthWrite={false}
      />
    </points>
  );
}

function Rig({ children }: { children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  useFrame(() => {
    if (!group.current) return;
    group.current.rotation.y +=
      (pointer.x * 0.35 - group.current.rotation.y) * 0.04;
    group.current.rotation.x +=
      (-pointer.y * 0.25 - group.current.rotation.x) * 0.04;
  });

  return <group ref={group}>{children}</group>;
}

function SceneContent() {
  const introRef = useRef<THREE.Group>(null);

  // GSAP intro on the whole scene group.
  useEffect(() => {
    if (!introRef.current) return;
    const tween = gsap.fromTo(
      introRef.current.scale,
      { x: 0.5, y: 0.5, z: 0.5 },
      { x: 1, y: 1, z: 1, duration: 2.4, ease: "expo.out" },
    );
    return () => {
      tween.kill();
    };
  }, []);

  return (
    <group ref={introRef}>
      <Starfield />
      <Rig>
        <GlowSphere />
        <PointGlobe />
        <OrbitalArcs />
        <OrbitRing
          radius={6.4}
          tilt={[0.5, 0, 0.3]}
          speed={0.4}
          color="#3DF0E4"
        />
        <OrbitRing
          radius={7.2}
          tilt={[-0.4, 0.4, -0.2]}
          speed={-0.3}
          color="#15D6C8"
        />
        <OrbitRing
          radius={8}
          tilt={[0.9, 0.2, 0.1]}
          speed={0.22}
          color="#FF4D4D"
        />
      </Rig>
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 1.5, 16], fov: 42 }}
      dpr={[1, 1.5]}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "default",
        failIfMajorPerformanceCaveat: false,
      }}
      className="!absolute inset-0"
    >
      <fog attach="fog" args={["#06070A", 18, 40]} />
      <ambientLight intensity={0.4} />
      <SceneContent />
      <EffectComposer>
        <Bloom
          intensity={1.1}
          luminanceThreshold={0.1}
          luminanceSmoothing={0.4}
          mipmapBlur
        />
        <Vignette eskil={false} offset={0.25} darkness={0.85} />
        <Noise
          premultiply
          blendFunction={BlendFunction.SOFT_LIGHT}
          opacity={0.25}
        />
      </EffectComposer>
    </Canvas>
  );
}
