/**
 * 粒子网络背景组件
 *
 * 使用 Canvas + requestAnimationFrame 实现粒子网络动画。
 * - ~80 个粒子，每个有独立速度和方向
 * - 近距离粒子之间连线，距离越近线条越亮
 * - 粒子颜色使用科技蓝色系
 * - 使用 ResizeObserver 自适应容器大小
 * - 尊重 prefers-reduced-motion
 */

import { useRef, useEffect, useCallback } from 'react'
import { customColors } from '../../theme/colors'

interface Particle {
  x: number; y: number; vx: number; vy: number
  radius: number; opacity: number
}

interface ParticlesBackgroundProps {
  particleCount?: number
  maxDistance?: number
  particleColor?: string
  lineColor?: string
  enabled?: boolean
  opacity?: number
  zIndex?: number
}

export default function ParticlesBackground({
  particleCount = 80,
  maxDistance = 120,
  particleColor = customColors.techBlue,
  lineColor = 'rgba(37, 99, 235, 0.15)',
  enabled = true,
  opacity = 0.6,
  zIndex = 0,
}: ParticlesBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animFrameRef = useRef<number>(0)
  const particlesRef = useRef<Particle[]>([])
  const dimensionsRef = useRef({ width: 0, height: 0 })

  const initParticles = useCallback(
    (width: number, height: number) => {
      const particles: Particle[] = []
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.6,
          vy: (Math.random() - 0.5) * 0.6,
          radius: Math.random() * 2 + 1,
          opacity: Math.random() * 0.5 + 0.3,
        })
      }
      particlesRef.current = particles
    },
    [particleCount]
  )

  const animate = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const { width, height } = dimensionsRef.current
    const particles = particlesRef.current

    ctx.clearRect(0, 0, width, height)

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i]
      p.x += p.vx
      p.y += p.vy
      if (p.x < 0 || p.x > width) p.vx *= -1
      if (p.y < 0 || p.y > height) p.vy *= -1
      p.x = Math.max(0, Math.min(width, p.x))
      p.y = Math.max(0, Math.min(height, p.y))

      ctx.beginPath()
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
      ctx.fillStyle = particleColor
      ctx.globalAlpha = p.opacity
      ctx.fill()

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j]
        const dx = p.x - p2.x
        const dy = p.y - p2.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < maxDistance) {
          const alpha = (1 - dist / maxDistance) * 0.3
          ctx.beginPath()
          ctx.moveTo(p.x, p.y)
          ctx.lineTo(p2.x, p2.y)
          ctx.strokeStyle = lineColor
          ctx.globalAlpha = alpha
          ctx.lineWidth = 0.5
          ctx.stroke()
        }
      }
      ctx.globalAlpha = 1
    }
  }, [particleColor, lineColor, maxDistance])

  useEffect(() => {
    if (!enabled) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const loop = () => {
      animate()
      animFrameRef.current = requestAnimationFrame(loop)
    }
    animFrameRef.current = requestAnimationFrame(loop)

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current)
    }
  }, [enabled, animate])

  useEffect(() => {
    if (!enabled) return
    const canvas = canvasRef.current
    if (!canvas) return
    const parent = canvas.parentElement
    if (!parent) return

    const resize = () => {
      const rect = parent.getBoundingClientRect()
      const dpr = window.devicePixelRatio || 1
      const w = rect.width
      const h = rect.height
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      const ctx = canvas.getContext('2d')
      if (ctx) ctx.scale(dpr, dpr)
      dimensionsRef.current = { width: w, height: h }
      if (particlesRef.current.length === 0) initParticles(w, h)
    }

    const observer = new ResizeObserver(resize)
    observer.observe(parent)
    resize()
    return () => observer.disconnect()
  }, [enabled, initParticles])

  if (!enabled) return null

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute', top: 0, left: 0,
        width: '100%', height: '100%',
        pointerEvents: 'none', opacity, zIndex,
      }}
    />
  )
}
