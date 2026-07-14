/**
 * 粒子网络背景组件
 *
 * 使用 Canvas + requestAnimationFrame 实现粒子网络动画。
 * - ~100 个粒子，每个有独立速度和方向
 * - 近距离粒子之间连线，距离越近线条越亮
 * - 粒子颜色使用科技蓝色系
 * - GPU 加速：使用 Canvas 2D 本身即 GPU 加速
 * - 尊重 prefers-reduced-motion
 * - 使用 ResizeObserver 自适应容器大小
 */

import { useRef, useEffect, useCallback } from 'react'
import { customColors } from '../styles/theme'

// ---------- 类型 ----------
interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  opacity: number
}

interface ParticlesBackgroundProps {
  /** 粒子数量，默认 80 */
  particleCount?: number
  /** 连线最大距离，默认 120 */
  maxDistance?: number
  /** 粒子颜色 */
  particleColor?: string
  /** 连线颜色 */
  lineColor?: string
  /** 是否启用，默认 true */
  enabled?: boolean
  /** Canvas 的 opacity，默认 0.6 */
  opacity?: number
  /** z-index，默认 0 */
  zIndex?: number
}

// ---------- 组件 ----------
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

  // 创建粒子
  const initParticles = useCallback(
    (width: number, height: number) => {
      const particles: Particle[] = []
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.6, // 慢速移动
          vy: (Math.random() - 0.5) * 0.6,
          radius: Math.random() * 2 + 1,   // 1-3px
          opacity: Math.random() * 0.5 + 0.3,
        })
      }
      particlesRef.current = particles
    },
    [particleCount]
  )

  // 动画循环
  const animate = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const { width, height } = dimensionsRef.current
    const particles = particlesRef.current

    // 清空画布
    ctx.clearRect(0, 0, width, height)

    // 更新 + 绘制每个粒子
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i]

      // 更新位置
      p.x += p.vx
      p.y += p.vy

      // 边界反弹
      if (p.x < 0 || p.x > width) p.vx *= -1
      if (p.y < 0 || p.y > height) p.vy *= -1
      p.x = Math.max(0, Math.min(width, p.x))
      p.y = Math.max(0, Math.min(height, p.y))

      // 绘制粒子（小圆点）
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
      ctx.fillStyle = particleColor
      ctx.globalAlpha = p.opacity
      ctx.fill()

      // 检查与其他粒子的距离，绘制连线
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j]
        const dx = p.x - p2.x
        const dy = p.y - p2.y
        const dist = Math.sqrt(dx * dx + dy * dy)

        if (dist < maxDistance) {
          // 距离越近线条越亮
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

  // 主动画循环 RAF
  useEffect(() => {
    if (!enabled) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    if (prefersReducedMotion) return

    const loop = () => {
      animate()
      animFrameRef.current = requestAnimationFrame(loop)
    }
    animFrameRef.current = requestAnimationFrame(loop)

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current)
      }
    }
  }, [enabled, animate])

  // ResizeObserver 自适应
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

      // 初次 resize 时初始化粒子
      if (particlesRef.current.length === 0) {
        initParticles(w, h)
      }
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
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        opacity,
        zIndex,
      }}
    />
  )
}
