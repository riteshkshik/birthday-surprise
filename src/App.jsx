import { Canvas } from '@react-three/fiber'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import { Suspense } from 'react'
import Experience from './Experience'

function App() {
  return (
    <div className="w-full h-screen bg-[#050505]">
      <Canvas
        gl={{ antialias: false, powerPreference: "high-performance" }}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 0], fov: 50 }}
      >
        <color attach="background" args={['#050505']} />
        <Suspense fallback={null}>
          <Experience />
          <EffectComposer disableNormalPass>
            <Bloom
              luminanceThreshold={0.1}
              mipmapBlur
              intensity={1.5}
              radius={0.6}
            />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  )
}

export default App
