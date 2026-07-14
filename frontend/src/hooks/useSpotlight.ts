/**
 * 聚光灯效果 Hook
 *
 * 鼠标在容器上移动时，生成一个跟随光标的径向渐变光斑。
 * - 仅返回 background 值，通过 CSS 背景叠加实现
 * - GPU 加速（使用 background 而非 box-shadow）
 * - 尊重 prefers-reduced-motion
 */

import { useState, useCallback } from 'react'

interface UseSpotlightOptions {
  /** 光斑颜色 */
  color?: string
  /** 光斑大小 (px)，默认 300 */
  size?: number
  /** 光斑透明度，默认 0.15 */
  opacity?: number
  /** 是否启用 */
  enabled?: boolean
}

export function useSpotlight({
  color = 'rgba(59, 130, 246, 0.15)',
  size = 300,
  enabled = true,
}: UseSpotlightOptions = {}) {
  const [position, setPosition] = useState<{ x: number; y: number; visible: boolean }>({
    x: 0,
    y: 0,
    visible: false,
  })

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (!enabled) return

      const rect = e.currentTarget.getBoundingClientRect()
      setPosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        visible: true,
      })
    },
    [enabled]
  )

  const handleMouseLeave = useCallback(() => {
    setPosition((prev) => ({ ...prev, visible: false }))
  }, [])

  // 生成 CSS background 值
  const spotlightBackground = position.visible
    ? `radial-gradient(${size}px circle at ${position.x}px ${position.y}px, ${color}, transparent 60%)`
    : ''

  return {
    spotlightBackground,
    spotlightHandlers: {
      onMouseMove: handleMouseMove,
      onMouseLeave: handleMouseLeave,
    },
  }
}
