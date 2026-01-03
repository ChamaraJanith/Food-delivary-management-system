import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Stars, Float, PerspectiveCamera, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function FloatingParticles({ count = 100 }) {
    const mesh = useRef();

    const particles = useMemo(() => {
        const temp = [];
        for (let i = 0; i < count; i++) {
            const time = Math.random() * 100;
            const factor = Math.random() * 100;
            const speed = Math.random() * 0.01 + 0.005;
            const x = Math.random() * 20 - 10;
            const y = Math.random() * 20 - 10;
            const z = Math.random() * 20 - 10;
            temp.push({ time, factor, speed, x, y, z });
        }
        return temp;
    }, [count]);

    useFrame((state) => {
        // Basic rotation
        mesh.current.rotation.x += 0.0005;
        mesh.current.rotation.y += 0.001;
    });

    return (
        <points ref={mesh}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={particles.length}
                    array={new Float32Array(particles.flatMap(p => [p.x, p.y, p.z]))}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.15}
                color="#ff6b35"
                sizeAttenuation
                transparent
                opacity={0.8}
                blending={THREE.AdditiveBlending}
            />
        </points>
    );
}

function MouseParallax() {
    const { camera } = useThree();

    useFrame((state) => {
        const { x, y } = state.mouse;
        camera.position.x = THREE.MathUtils.lerp(camera.position.x, x * 2, 0.05);
        camera.position.y = THREE.MathUtils.lerp(camera.position.y, y * 2, 0.05);
        camera.lookAt(0, 0, 0);
    });
    return null;
}

const ThreeBackground = () => {
    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            zIndex: -1,
            background: 'radial-gradient(circle at center, #1a1a2e 0%, #0f0f1a 100%)',
            pointerEvents: 'none'
        }}>
            <Canvas>
                <PerspectiveCamera makeDefault position={[0, 0, 15]} />
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} color="#ff6b35" />
                <MouseParallax />

                <Stars radius={100} depth={50} count={5000} factor={4} saturation={1} fade speed={1} />
                <Sparkles count={200} scale={12} size={4} speed={0.4} opacity={0.5} color="#ffa62e" />
                <FloatingParticles count={300} />

                <fog attach="fog" args={['#1a1a2e', 5, 30]} />
            </Canvas>
        </div>
    );
};

export default ThreeBackground;
