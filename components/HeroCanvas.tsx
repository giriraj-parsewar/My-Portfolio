"use client"

import { Canvas } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"
import Model from "@/components/Model"

export default function HeroCanvas() {
  return (
    <div className="w-full h-[70vh] md:h-[105vh] flex justify-center items-center">
      <Canvas camera={{ position: [0, 1, 4], fov: 45 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[2, 2, 2]} intensity={1.2} />

        {/* Centered model */}
        <Model scale={2} position={[0, -0.5, 0]} />

        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1.2} />
      </Canvas>
    </div>
  )
}
