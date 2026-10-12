"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF, Environment, Center, Bounds } from "@react-three/drei";
import { Suspense } from "react";

function Model({ url }) {
  const { scene } = useGLTF(url);
  return (
    <Center>
      <primitive object={scene} />
    </Center>
  );
}

useGLTF.preload("/glb/aa.glb");

export default function ModelViewer({ url = "/glb/aa.glb" }) {
  return (
    <div style={{ width: "100%", height: "600px", position: "relative" ,background:"#191970" }}>
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <ambientLight intensity={0.9} />
        <directionalLight position={[10, 10, 5]} intensity={1.2} />
        <Environment preset="city" />

        <Suspense fallback={null}>
          <Bounds fit clip observe margin={1.2}>
            <Model url={url} />
          </Bounds>
        </Suspense>

        {/* autoRotate = 360° spin | drag = cursor controls it */}
        <OrbitControls
          autoRotate
          autoRotateSpeed={2}
          enableZoom
          enablePan={false}
          minDistance={2}
          maxDistance={12}
        />
      </Canvas>
    </div>
  );
}