import { Canvas } from '@react-three/fiber';
import HeroScene from './HeroScene';

export default function HeroCanvas() {
  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      gl={{ antialias: false, powerPreference: 'high-performance' }}
      camera={{ position: [0, 0, 8], fov: 45 }}
    >
      <HeroScene />
    </Canvas>
  );
}
