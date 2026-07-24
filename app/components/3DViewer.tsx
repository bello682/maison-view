"use client";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stage, useGLTF } from "@react-three/drei";
import { Suspense } from "react";

function Model({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} />;
}

export default function ArchitecturalViewer({
  modelUrl,
}: {
  modelUrl: string;
}) {
  return (
    <div className="h-[500px] w-full bg-brand-subtle border border-brand-white/10 rounded-lg overflow-hidden relative">
      <Canvas shadows camera={{ position: [0, 0, 15], fov: 45 }}>
        <Suspense fallback={null}>
          <Stage environment="city" intensity={0.6}>
            <Model url={modelUrl} />
          </Stage>
        </Suspense>
        <OrbitControls autoRotate enableZoom={true} />
      </Canvas>
      <div className="absolute bottom-4 left-4 text-xs tracking-widest text-brand-white/60 uppercase">
        Drag to rotate • Scroll to zoom
      </div>
    </div>
  );
}
