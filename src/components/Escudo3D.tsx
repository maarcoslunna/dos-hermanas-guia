import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sparkles, useTexture } from '@react-three/drei'
import { useReducedMotion } from 'framer-motion'
import type { Group } from 'three'
import escudo from '../assets/escudo.webp'

type Props = {
  quieto: boolean
}

function Escudo({ quieto }: Props) {
  const grupo = useRef<Group>(null)
  const textura = useTexture(escudo)

  useFrame((estado, delta) => {
    if (quieto || !grupo.current) return
    const suavizado = Math.min(delta * 4, 1)
    const giroY = estado.pointer.x * 0.5
    const giroX = -estado.pointer.y * 0.3
    grupo.current.rotation.y += (giroY - grupo.current.rotation.y) * suavizado
    grupo.current.rotation.x += (giroX - grupo.current.rotation.x) * suavizado
  })

  return (
    <Float
      speed={quieto ? 0 : 2}
      rotationIntensity={quieto ? 0 : 0.15}
      floatIntensity={quieto ? 0 : 0.6}
    >
      <group ref={grupo}>
        <mesh position={[0.1, -0.1, -0.15]}>
          <planeGeometry args={[2.2, 2.82]} />
          <meshBasicMaterial map={textura} color="#000000" transparent opacity={0.28} />
        </mesh>
        <mesh>
          <planeGeometry args={[2.2, 2.82]} />
          <meshBasicMaterial map={textura} transparent />
        </mesh>
      </group>
    </Float>
  )
}

function Escudo3D() {
  const quieto = useReducedMotion() ?? false

  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 40 }} dpr={[1, 2]}>
      <Suspense fallback={null}>
        <Escudo quieto={quieto} />
        <Sparkles
          count={30}
          scale={[4, 4, 2]}
          size={3}
          speed={quieto ? 0 : 0.5}
          color="#e8b931"
        />
      </Suspense>
    </Canvas>
  )
}

export default Escudo3D