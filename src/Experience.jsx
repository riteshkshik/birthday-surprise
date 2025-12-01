import { ScrollControls, Scroll, useScroll, Image, Stars, Sparkles, Float, useVideoTexture } from '@react-three/drei'
import { useThree, useFrame } from '@react-three/fiber'
import { useRef, useState, useMemo } from 'react'
import * as THREE from 'three'

function Rig() {
    const { camera } = useThree()
    const scroll = useScroll()

    useFrame(() => {
        // Move camera along -Z axis based on scroll
        // Total distance: 80 units
        camera.position.z = -scroll.offset * 80

        // Add subtle camera sway
        camera.position.x = Math.sin(scroll.offset * Math.PI * 2) * 0.5
        camera.rotation.z = Math.sin(scroll.offset * Math.PI * 2) * 0.1
    })
    return null
}

function VideoScreen({ position }) {
    // Using a placeholder video or a solid color if it fails to load
    // Note: Autoplay video with audio usually requires user interaction. Muted is safer.
    const texture = useVideoTexture("https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4", {
        muted: true,
        loop: true,
        start: true,
        crossOrigin: "Anonymous"
    })

    return (
        <mesh position={position}>
            <planeGeometry args={[16, 9]} />
            <meshBasicMaterial map={texture} toneMapped={false} />
        </mesh>
    )
}

export default function Experience() {
    const { width, height } = useThree((state) => state.viewport)

    // Zone 1: Chaos Images (Random)
    const chaosImages = useMemo(() => {
        return [...Array(6)].map((_, i) => ({
            position: [
                (Math.random() - 0.5) * width * 0.8,
                (Math.random() - 0.5) * height * 0.8,
                -Math.random() * 15 // Z: 0 to -15
            ],
            rotation: [0, 0, (Math.random() - 0.5) * 0.5],
            url: `https://picsum.photos/seed/chaos${i}/600/800`
        }))
    }, [width, height])

    // Zone 2: Spiral Images
    const spiralImages = useMemo(() => {
        return [...Array(10)].map((_, i) => {
            const angle = (i / 10) * Math.PI * 4
            const radius = width * 0.3
            const z = -20 - (i / 10) * 30 // Z: -20 to -50
            return {
                position: [Math.cos(angle) * radius, Math.sin(angle) * radius, z],
                rotation: [0, 0, angle],
                url: `https://picsum.photos/seed/spiral${i}/600/800`
            }
        })
    }, [width])

    // Zone 3: Monoliths
    const monoliths = useMemo(() => {
        return [...Array(4)].map((_, i) => ({
            position: [
                (i % 2 === 0 ? -1 : 1) * (width * 0.25),
                0,
                -55 - i * 5 // Z: -55 to -70
            ],
            url: `https://picsum.photos/seed/monolith${i}/800/1200`
        }))
    }, [width])

    return (
        <>
            {/* Environment */}
            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
            <Sparkles count={300} scale={[width * 2, height * 2, 100]} size={4} speed={0.4} opacity={0.5} color="#ffffff" />

            {/* Scroll System */}
            <ScrollControls pages={9} damping={0.4}>
                <Rig />

                {/* 3D Content */}
                <Scroll>
                    {/* Zone 1: Chaos */}
                    <Float speed={2} rotationIntensity={1} floatIntensity={1}>
                        {chaosImages.map((img, i) => (
                            <Image
                                key={`chaos-${i}`}
                                url={img.url}
                                position={img.position}
                                scale={[3, 4, 1]}
                                rotation={img.rotation}
                                toneMapped={false}
                                transparent
                                opacity={0.9}
                            />
                        ))}
                    </Float>

                    {/* Zone 2: Spiral */}
                    {spiralImages.map((img, i) => (
                        <Image
                            key={`spiral-${i}`}
                            url={img.url}
                            position={img.position}
                            scale={[2.5, 3.5, 1]}
                            rotation={img.rotation}
                            toneMapped={false}
                        />
                    ))}

                    {/* Zone 3: Monoliths */}
                    {monoliths.map((img, i) => (
                        <group key={`monolith-${i}`} position={img.position}>
                            <Image
                                url={img.url}
                                scale={[4, 6, 1]}
                                toneMapped={false}
                            />
                            {/* Point light to make them pop */}
                            <pointLight distance={5} intensity={2} color="#ccaaff" position={[0, 0, 2]} />
                        </group>
                    ))}

                    {/* Zone 4: Finale Video */}
                    <group position={[0, 0, -80]}>
                        <VideoScreen position={[0, 0, 0]} />
                        <pointLight position={[0, 5, 5]} intensity={2} color="white" />
                    </group>
                </Scroll>

                {/* HTML Overlays */}
                <Scroll html>
                    <div className="w-screen h-full pointer-events-none">

                        {/* Zone 1 Text */}
                        <div className="absolute top-[30vh] left-[10vw] w-[80vw]">
                            <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-purple-400 drop-shadow-lg"
                                style={{ fontFamily: 'Inter, sans-serif' }}>
                                We started with chaos...
                            </h1>
                        </div>

                        {/* Zone 2 Text */}
                        <div className="absolute top-[250vh] right-[10vw] w-[80vw] text-right">
                            <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-200 to-rose-400 drop-shadow-lg">
                                ...and built a galaxy of connection.
                            </h1>
                        </div>

                        {/* Zone 3 Text */}
                        <div className="absolute top-[550vh] left-1/2 -translate-x-1/2 text-center w-full">
                            <h1 className="text-5xl md:text-7xl font-bold text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]">
                                Until the day we made it forever.
                            </h1>
                        </div>

                        {/* Zone 4 Text */}
                        <div className="absolute top-[820vh] left-1/2 -translate-x-1/2 text-center w-full flex flex-col items-center gap-8 pointer-events-auto">
                            <h1 className="text-6xl md:text-8xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-amber-100 to-amber-500 drop-shadow-2xl">
                                Happy Birthday, My Love.
                            </h1>
                            <a
                                href="#"
                                className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-xl text-white hover:bg-white/20 transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]"
                            >
                                🎬 Watch the Full Engagement Movie
                            </a>
                        </div>

                    </div>
                </Scroll>
            </ScrollControls>
        </>
    )
}
