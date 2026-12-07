import { Canvas } from '@react-three/fiber';
import { Stars, PerspectiveCamera } from '@react-three/drei';

export default function Scene3D() {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none bg-[#131314] [.light_&]:opacity-0 transition-opacity duration-300">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={60} />
        <Stars
          radius={110}
          depth={45}
          count={850}
          factor={2.4}
          saturation={0}
          fade
          speed={0.25}
        />
      </Canvas>
    </div>
  );
}
