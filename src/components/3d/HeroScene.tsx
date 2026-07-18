"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, MeshDistortMaterial, Stars, ContactShadows, Sparkles } from "@react-three/drei";
import { useRef, useEffect } from "react";
import * as THREE from "three";

// ─── Mouse Target State (shared across components) ───
const mouseTarget = { x: 0, y: 0, currentX: 0, currentY: 0, active: false };

function useMouseTracker(containerRef: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouse = (e: MouseEvent) => {
      if (!mouseTarget.active) return;
      mouseTarget.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseTarget.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleTouch = (e: TouchEvent) => {
      if (!mouseTarget.active && e.touches.length > 0) return;
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        mouseTarget.x = (touch.clientX / window.innerWidth) * 2 - 1;
        mouseTarget.y = -(touch.clientY / window.innerHeight) * 2 + 1;
      }
    };

    const handleEnter = () => { mouseTarget.active = true; };
    const handleLeave = () => {
      mouseTarget.active = false;
      // Smoothly return to center
      mouseTarget.x = 0;
      mouseTarget.y = 0;
    };

    container.addEventListener("mouseenter", handleEnter);
    container.addEventListener("mouseleave", handleLeave);
    window.addEventListener("mousemove", handleMouse, { passive: true });
    window.addEventListener("touchmove", handleTouch, { passive: true });

    // If user is already hovering on mount (e.g. from a reload), activate
    if (container.matches(":hover")) {
      mouseTarget.active = true;
    }

    return () => {
      container.removeEventListener("mouseenter", handleEnter);
      container.removeEventListener("mouseleave", handleLeave);
      window.removeEventListener("mousemove", handleMouse);
      window.removeEventListener("touchmove", handleTouch);
      mouseTarget.active = false;
      mouseTarget.x = 0;
      mouseTarget.y = 0;
      mouseTarget.currentX = 0;
      mouseTarget.currentY = 0;
    };
  }, [containerRef]);
}

// ─── Abstract Luxury Shape with Mouse Parallax ───
function AbstractLuxuryShape() {
  const groupRef = useRef<THREE.Group>(null!);
  const glowRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    if (!groupRef.current) return;

    const elapsed = state.clock.getElapsedTime();

    // Smoothly interpolate mouse values — slower return-to-center when inactive
    const lerpFactor = mouseTarget.active ? 0.06 : 0.03;
    mouseTarget.currentX += (mouseTarget.x - mouseTarget.currentX) * lerpFactor;
    mouseTarget.currentY += (mouseTarget.y - mouseTarget.currentY) * lerpFactor;

    const mx = mouseTarget.currentX;
    const my = mouseTarget.currentY;

    // ── Auto-rotation base ──
    const autoRotX = Math.sin(elapsed * 0.08) * 0.3;
    const autoRotY = elapsed * 0.12;

    // ── Mouse-driven rotation offsets (dramatic) ──
    const mouseRotY = mx * 0.8;
    const mouseRotX = my * 0.5;

    // ── Apply combined rotation ──
    groupRef.current.rotation.x = autoRotX + mouseRotX;
    groupRef.current.rotation.y = autoRotY + mouseRotY;

    // ── Mouse-driven position offset ──
    groupRef.current.position.x = mx * 0.3;
    groupRef.current.position.y = my * 0.2;

    // ── Subtle scale pulse ──
    const scale = 1.0 + Math.sin(elapsed * 0.3) * 0.02;
    groupRef.current.scale.set(scale, scale, scale);

    // ── Glow ring follows mouse ──
    if (glowRef.current) {
      glowRef.current.position.x = mx * 0.15;
      glowRef.current.position.y = my * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.2} rotationIntensity={0} floatIntensity={1.2}>
        <mesh scale={1.3}>
          <torusKnotGeometry args={[1.2, 0.4, 128, 64]} />
          <MeshDistortMaterial
            color="#d4af37"
            envMapIntensity={3}
            clearcoat={1}
            clearcoatRoughness={0.05}
            metalness={0.95}
            roughness={0.08}
            distort={0.15}
            speed={2}
          />
        </mesh>
      </Float>

      {/* Inner glow ring */}
      <mesh ref={glowRef} scale={1.0}>
        <ringGeometry args={[1.6, 1.8, 64]} />
        <meshBasicMaterial color="#d4af37" transparent opacity={0.08} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function GoldParticles() {
  return (
    <Sparkles
      count={80}
      scale={15}
      size={0.8}
      speed={0.3}
      opacity={0.6}
      color="#d4af37"
    />
  );
}

// ─── Camera mover for subtle parallax ───
function CameraParallax() {
  const { camera } = useThree();

  useFrame(() => {
    if (!mouseTarget.active) return;
    const mx = mouseTarget.currentX;
    const my = mouseTarget.currentY;
    camera.position.x += (mx * 0.15 - camera.position.x) * 0.02;
    camera.position.y += (my * 0.1 - camera.position.y) * 0.02;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

export function HeroScene() {
  const containerRef = useRef<HTMLDivElement>(null!);
  useMouseTracker(containerRef);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full z-0"
    >
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 2]}>
        <ambientLight intensity={0.3} />
        <directionalLight position={[10, 10, 5]} intensity={1.2} color="#e6c762" />
        <directionalLight position={[-10, -5, -5]} intensity={0.4} color="#ffffff" />
        <spotLight position={[-10, 10, -5]} intensity={0.6} color="#ffffff" />
        <pointLight position={[0, 0, 3]} intensity={0.5} color="#d4af37" />
        
        <AbstractLuxuryShape />
        <GoldParticles />
        <CameraParallax />

        <Stars 
          radius={120} 
          depth={60} 
          count={3000} 
          factor={4} 
          saturation={0} 
          fade 
          speed={0.5} 
        />
        
        <Environment preset="city" />
        <ContactShadows position={[0, -2.8, 0]} opacity={0.5} scale={20} blur={3} far={5} color="#d4af37" />
      </Canvas>
    </div>
  );
}
