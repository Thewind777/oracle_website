import { useEffect, useRef } from 'react'
import * as THREE from 'three'

interface ParticleSystemProps {
  particleCount?: number
  color?: string
}

export function ParticleSystem({
  particleCount = 2500,
  color = '#ff6b00',
}: ParticleSystemProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mouseRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const isMobile = window.innerWidth < 768
    const count = isMobile ? 800 : particleCount

    // Scene setup
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      75,
      container.offsetWidth / container.offsetHeight,
      0.1,
      100
    )
    camera.position.z = 8

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(container.offsetWidth, container.offsetHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    // Particles on sphere surface
    const geometry = new THREE.OctahedronGeometry(0.08, 0)
    const material = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color),
      transparent: true,
      opacity: 0.8,
    })

    const sphereRadius = 5
    const particles: THREE.Mesh[] = []
    const originalPositions: THREE.Vector3[] = []

    for (let i = 0; i < count; i++) {
      const mesh = new THREE.Mesh(geometry, material.clone())
      const phi = Math.acos(2 * Math.random() - 1)
      const theta = 2 * Math.PI * Math.random()

      const x = sphereRadius * Math.sin(phi) * Math.cos(theta)
      const y = sphereRadius * Math.sin(phi) * Math.sin(theta)
      const z = sphereRadius * Math.cos(phi)

      mesh.position.set(x, y, z)
      mesh.lookAt(0, 0, 0)

      scene.add(mesh)
      particles.push(mesh)
      originalPositions.push(new THREE.Vector3(x, y, z))
    }

    // Mouse tracking
    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect()
      mouseRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
      mouseRef.current.y = -((e.clientY - rect.top) / rect.height) * 2 + 1
    }
    container.addEventListener('mousemove', handleMouseMove)

    // Animation
    const clock = new THREE.Clock()
    let frameId: number

    const animate = () => {
      frameId = requestAnimationFrame(animate)
      const elapsed = clock.getElapsedTime()

      // Continuous rotation
      const rotSpeedX = 0.4
      const rotSpeedY = 0.2
      const rotSpeedZ = 0.4

      const mouseWorld = new THREE.Vector3(
        mouseRef.current.x * 10,
        mouseRef.current.y * 10,
        0
      )

      particles.forEach((mesh, i) => {
        // Rotation
        const pos = originalPositions[i].clone()
        pos.applyAxisAngle(new THREE.Vector3(1, 0, 0), elapsed * rotSpeedX * 0.1)
        pos.applyAxisAngle(new THREE.Vector3(0, 1, 0), elapsed * rotSpeedY * 0.1)
        pos.applyAxisAngle(new THREE.Vector3(0, 0, 1), elapsed * rotSpeedZ * 0.1)

        // Mouse distortion
        const dist = pos.distanceTo(mouseWorld)
        const distortionRadius = 3
        if (dist < distortionRadius) {
          const force = (1 - dist / distortionRadius) * 1.5
          const dir = pos.clone().sub(mouseWorld).normalize()
          pos.add(dir.multiplyScalar(force))
          const mat = mesh.material as THREE.MeshBasicMaterial
          mat.opacity = 0.3 + (1 - dist / distortionRadius) * 0.5
        } else {
          const mat = mesh.material as THREE.MeshBasicMaterial
          mat.opacity = 0.8
        }

        mesh.position.copy(pos)
      })

      renderer.render(scene, camera)
    }

    animate()

    // Resize
    const handleResize = () => {
      camera.aspect = container.offsetWidth / container.offsetHeight
      camera.updateProjectionMatrix()
      renderer.setSize(container.offsetWidth, container.offsetHeight)
    }
    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(frameId)
      container.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)
      renderer.dispose()
      geometry.dispose()
      particles.forEach((p) => (p.material as THREE.Material).dispose())
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [particleCount, color])

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-0"
      style={{ background: '#000' }}
    />
  )
}
