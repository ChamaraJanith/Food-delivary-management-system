import React, { useRef, useState } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { Float, ContactShadows, PresentationControls, Environment, Text, Sparkles, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { TextureLoader } from 'three';

// --- 3D Components ---

function ImagePlane({ url, position, rotation, scale = 1.5, transparent = true }) {
    const mesh = useRef();
    const texture = useLoader(TextureLoader, url);
    const [hovered, setHover] = useState(false);

    useFrame((state, delta) => {
        // Subtle continuous float is handled by parent <Float> but we can add micro-movements
        if (hovered) {
            mesh.current.scale.lerp(new THREE.Vector3(scale * 1.1, scale * 1.1, 1), 0.1);
            mesh.current.material.opacity = THREE.MathUtils.lerp(mesh.current.material.opacity, 1, 0.1);
        } else {
            mesh.current.scale.lerp(new THREE.Vector3(scale, scale, 1), 0.1);
            mesh.current.material.opacity = THREE.MathUtils.lerp(mesh.current.material.opacity, 0.9, 0.1);
        }
    });

    return (
        <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
            <mesh
                ref={mesh}
                position={position}
                rotation={rotation}
                onPointerOver={() => setHover(true)}
                onPointerOut={() => setHover(false)}
            >
                <planeGeometry args={[3, 3]} />
                <meshStandardMaterial
                    map={texture}
                    transparent={transparent}
                    side={THREE.DoubleSide}
                    alphaTest={0.5}
                    opacity={0.9}
                    toneMapped={false}
                />
            </mesh>
        </Float>
    );
}

const Hero3DScene = () => {
    return (
        <div style={{ width: '100%', height: '100%', pointerEvents: 'auto' }}>
            <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
                <ambientLight intensity={0.5} />
                <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} color="#ff6b35" />
                <pointLight position={[-10, -10, -10]} intensity={1} color="#00e5ff" />

                <Stars radius={50} count={1000} factor={4} fade speed={1} />
                <Sparkles count={50} scale={10} size={5} speed={0.4} opacity={0.5} color="#ffa62e" />

                <PresentationControls
                    global
                    config={{ mass: 2, tension: 500 }}
                    snap={{ mass: 4, tension: 1500 }}
                    rotation={[0, 0.3, 0]}
                    polar={[-Math.PI / 4, Math.PI / 4]}
                    azimuth={[-Math.PI / 4, Math.PI / 4]}
                >
                    <group position={[0, 0, 0]}>

                        {/* 3D Text Element */}
                        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
                            <Text
                                font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff"
                                fontSize={1.5}
                                position={[-3, 2, -2]}
                                rotation={[0, 0.2, 0]}
                                color="#ffffff"
                                anchorX="center"
                                anchorY="middle"
                                outlineWidth={0.05}
                                outlineColor="#ff6b35"
                            >
                                YUM!
                            </Text>
                        </Float>

                        {/* Main Hub - Burger */}
                        <ImagePlane
                            url="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80"
                            position={[0, 0.5, 1]}
                            rotation={[0, 0, 0]}
                            scale={2.8}
                        />

                        {/* Side Elements - Pizza */}
                        <ImagePlane
                            url="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=500&q=80"
                            position={[-3.5, -1, -1]}
                            rotation={[0, 0.5, 0.2]}
                            scale={2}
                        />

                        {/* Coffee */}
                        <ImagePlane
                            url="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=500&q=80"
                            position={[3.5, 1.5, -2]}
                            rotation={[0, -0.5, -0.1]}
                            scale={1.8}
                        />

                        {/* Dessert/Fries */}
                        <ImagePlane
                            url="https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=500&q=80"
                            position={[2.5, -2, 0.5]}
                            rotation={[0, -0.2, 0.1]}
                            scale={1.7}
                        />

                        {/* Background Floating Elements */}
                        <ImagePlane
                            url="https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=500&q=80"
                            position={[-2, 2.5, -1]}
                            rotation={[0, 0, 0.5]}
                            scale={1}
                        />

                        <ImagePlane
                            url="https://images.unsplash.com/photo-1615486511484-92e172cc4fe0?auto=format&fit=crop&w=500&q=80"
                            position={[2, 2, -1]}
                            rotation={[0, 0, -0.5]}
                            scale={0.8}
                        />

                    </group>
                </PresentationControls>

                <ContactShadows resolution={1024} scale={20} blur={2} opacity={0.4} far={10} color="#000000" />
                <Environment preset="night" />
            </Canvas>
        </div>
    );
};

export default Hero3DScene;
