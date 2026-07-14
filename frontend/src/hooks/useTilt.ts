/**
 * 3D 卡片倾斜 Hook
 *
 * 鼠标 hover 时，卡片跟随鼠标位置在 X/Y 轴微倾斜（tilt effect）。
 * - 使用 CSS perspective + rotateX/rotateY（GPU 加速属性）
 * - 最大倾斜角度可配置
 * - 支持 glare（光泽）效果
 * - 鼠标离开时平滑复位
 * - 尊重 prefers-reduced-motion
 */

import { useState, useCallback, useRef } from 'react'

interface UseTiltOptions {
  /** 最大倾斜角度 (deg)，默认 8 */
  maxTilt?: number
  /** perspective 距离，默认 1000px */
  perspective?: number
  /** 复位过渡时间 (ms)，默认 400 */
  resetTransition?: number
  /** 是否启用 tilt，默认 true */
  enabled?: boolean
  /** 缩放系数，默认 1.02 */
  scale?: number
}

interface TiltState {
  rotateX: number
  rotateY: number
  /** glare 渐变位置百分比 */
  glarePosition: { x: number; y: number }
}

export function useTilt({
  maxTilt = 8,
  perspective = 1000,
  resetTransition = 400,
  enabled = true,
  scale = 1.02,
}: UseTiltOptions = {}) {
  const [isHovering, setIsHovering] = useState(false)
  const [tilt, setTilt] = useState<TiltState>({
    rotateX: 0,
    rotateY: 0,
    glarePosition: { x: 50, y: 50 },
  })
  const reducedMotionRef = useRef(false)

  // 初始化时检测 prefers-reduced-motion
  const checkReducedMotion = useCallback(() => {
    reducedMotionRef.current = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
  }, [])

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (!enabled || reducedMotionRef.current) return

      if (!reducedMotionRef.current && !isHovering) {
        checkReducedMotion()
      }

      const rect = e.currentTarget.getBoundingClientRect()
      const x = e.clientX - rect.left // 鼠标在元素内的 X 坐标
      const y = e.clientY - rect.top  // 鼠标在元素内的 Y 坐标

      // 计算相对中心点的偏移比例 (-1 到 1)
      const centerX = rect.width / 2
      const centerY = rect.height / 2
      const rotateY = ((x - centerX) / centerX) * maxTilt
      const rotateX = -((y - centerY) / centerY) * maxTilt

      // glare 位置（百分比）
      const glareX = (x / rect.width) * 100
      const glareY = (y / rect.height) * 100

      setTilt({ rotateX, rotateY, glarePosition: { x: glareX, y: glareY } })
    },
    [enabled, maxTilt, isHovering, checkReducedMotion]
  )

  const handleMouseEnter = useCallback(() => {
    checkReducedMotion()
    if (reducedMotionRef.current) return
    setIsHovering(true)
  }, [checkReducedMotion])

  const handleMouseLeave = useCallback(() => {
    setIsHovering(false)
    setTilt({ rotateX: 0, rotateY: 0, glarePosition: { x: 50, y: 50 } })
  }, [])

  // 组合内联 style
  const tiltStyle: React.CSSProperties = {
    transform: isHovering
      ? `perspective(${perspective}px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale(${scale})`
      : `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale(1)`,
    transition: isHovering
      ? 'none'
      : `transform ${resetTransition}ms cubic-bezier(0.23, 1, 0.32, 1)`,
    willChange: isHovering ? 'transform' : 'auto',
  }

  const glareStyle: React.CSSProperties = isHovering
    ? {
        background: `radial-gradient(
          circle at ${tilt.glarePosition.x}% ${tilt.glarePosition.y}%,
          rgba(255, 255, 255, 0.12) 0%,
          rgba(255, 255, 255, 0.03) 40%,
          transparent 70%
        )`,
        transition: 'none',
      }
    : {
        background: 'transparent',
        transition: `background ${resetTransition}ms cubic-bezier(0.23, 1, 0.32, 1)`,
      }

  return {
    tiltStyle,
    glareStyle,
    isHovering,
    tiltHandlers: {
      onMouseMove: handleMouseMove,
      onMouseEnter: handleMouseEnter,
      onMouseLeave: handleMouseLeave,
    },
  }
}
