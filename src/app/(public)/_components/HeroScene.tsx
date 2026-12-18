"use client";

import { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function HeroScene() {
  const reducedMotion = useReducedMotion();
  const [canRender, setCanRender] = useState(false);

  useEffect(() => {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2");
    const timer = window.setTimeout(() => setCanRender(Boolean(context)), 0);
    context?.getExtension("WEBGL_lose_context")?.loseContext();
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="border-border relative isolate min-h-[23rem] overflow-hidden rounded-t-[48%] border bg-[radial-gradient(ellipse_at_center,#72503d,#271b15_58%,#150f0c_85%)]"
    >
      {/* DRAFT: Replace this abstract object with the agency hero asset. */}
      <div className="absolute inset-[21%] rounded-full border border-[#d3a785]/40" />
      {canRender && (
        <div className="absolute inset-0">
          <Canvas
            frameloop={reducedMotion ? "demand" : "always"}
            camera={{ position: [0, 0, 6.7], fov: 42 }}
            dpr={[1, 1.5]}
          >
            <ambientLight intensity={1.25} />
            <directionalLight position={[3, 4, 5]} intensity={4} color="#ffdbc4" />
            <Float
              speed={reducedMotion ? 0 : 1.2}
              rotationIntensity={reducedMotion ? 0 : 0.35}
              floatIntensity={reducedMotion ? 0 : 0.55}
            >
              <mesh rotation={[0.42, -0.55, -0.3]}>
                <torusKnotGeometry args={[1.12, 0.34, 128, 20, 2, 3]} />
                <meshStandardMaterial color="#ae7355" roughness={0.29} metalness={0.45} />
              </mesh>
            </Float>
          </Canvas>
        </div>
      )}
    </div>
  );
}
