import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

export default function HeroScene() {
    const { viewport } = useThree();
    const groupRef = useRef<THREE.Group>(null);
    const mouse = useRef({ x: 0, y: 0 });
    const gyro = useRef({ x: 0, y: 0 });

    useEffect(() => {
        const handleDeviceOrientation = (event: DeviceOrientationEvent) => {
            if (event.beta !== null && event.gamma !== null) {
                const x = THREE.MathUtils.clamp(event.gamma, -45, 45) / 45;
                const y = THREE.MathUtils.clamp(event.beta - 45, -45, 45) / 45;
                gyro.current = { x, y };
            }
        };
        const handleMouseMove = (event: MouseEvent) => {
            mouse.current = {
                x: (event.clientX / window.innerWidth) * 2 - 1,
                y: -(event.clientY / window.innerHeight) * 2 + 1,
            };
        };

        if ('DeviceOrientationEvent' in window) {
            window.addEventListener('deviceorientation', handleDeviceOrientation);
        }
        window.addEventListener('mousemove', handleMouseMove);

        return () => {
            window.removeEventListener('deviceorientation', handleDeviceOrientation);
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    useFrame((_state, delta) => {
        if (!groupRef.current) return;

        const targetX = gyro.current.y !== 0 ? gyro.current.y * 0.3 : mouse.current.y * 0.2;
        const targetY = gyro.current.x !== 0 ? gyro.current.x * 0.3 : mouse.current.x * 0.2;
        groupRef.current.rotation.x = THREE.MathUtils.damp(groupRef.current.rotation.x, targetX, 4, delta);
        groupRef.current.rotation.y = THREE.MathUtils.damp(groupRef.current.rotation.y, targetY, 4, delta);
    });

    return (
        <>
            <ambientLight intensity={0.15} color="#ffffff" />
            <directionalLight position={[5, 10, 5]} intensity={2} color="#A68945" castShadow />
            <pointLight position={[-10, -5, -5]} intensity={1} color="#C5A967" />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} castShadow />

            <group ref={groupRef}>
                <Float
                    speed={1.5}
                    rotationIntensity={0.8}
                    floatIntensity={1.5}
                    floatingRange={[-0.1, 0.1]}
                >
                    <mesh castShadow receiveShadow scale={Math.min(viewport.width / 4, 2.5)}>
                        <torusKnotGeometry args={[1, 0.25, 128, 32]} />
                        <MeshDistortMaterial
                            color="#A68945"
                            roughness={0.1}
                            metalness={0.9}
                            distort={0.2}
                            speed={1.5}
                            clearcoat={1}
                            clearcoatRoughness={0.05}
                        />
                    </mesh>
                </Float>

                <Sparkles
                    count={40}
                    scale={12}
                    size={1.2}
                    speed={0.3}
                    opacity={0.4}
                    color="#C5A967"
                />
            </group>
        </>
    );
}
