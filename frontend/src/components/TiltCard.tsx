/**
 * 3D 倾斜卡片组件
 *
 * 包装 useTilt + useSpotlight hook，提供开箱即用的卡片效果。
 * 内部使用 div 包裹，将 tilt/glare/spotlight 合并到内联 style。
 *
 * 用法:
 * <TiltCard>
 *   <Card>...</Card>
 * </TiltCard>
 */

import React from 'react'
import { useTilt } from '../hooks/useTilt'
import { useSpotlight } from '../hooks/useSpotlight'
import { useReducedMotion } from '../hooks/useReducedMotion'

interface TiltCardProps {
  /** 子元素（通常是 Ant Design Card） */
  children: React.ReactNode
  /** 最大倾斜角度，默认 6 */
  maxTilt?: number
  /** 透视距离 */
  perspective?: number
  /** 是否启用倾斜，默认 true */
  tiltEnabled?: boolean
  /** 是否启用聚光灯，默认 true */
  spotlightEnabled?: boolean
  /** 聚光灯颜色 */
  spotlightColor?: string
  /** 聚光灯大小 */
  spotlightSize?: number
  /** 自定义 className */
  className?: string
  /** 自定义 style */
  style?: React.CSSProperties
}

export default function TiltCard({
  children,
  maxTilt = 6,
  perspective = 1000,
  tiltEnabled = true,
  spotlightEnabled = true,
  spotlightColor = 'rgba(59, 130, 246, 0.12)',
  spotlightSize = 280,
  className,
  style,
}: TiltCardProps) {
  const reducedMotion = useReducedMotion()

  const { tiltStyle, glareStyle, tiltHandlers } = useTilt({
    maxTilt,
    perspective,
    enabled: tiltEnabled && !reducedMotion,
  })

  const { spotlightBackground, spotlightHandlers } = useSpotlight({
    color: spotlightColor,
    size: spotlightSize,
    enabled: spotlightEnabled && !reducedMotion,
  })

  // 合并事件处理器
  const mergedHandlers = reducedMotion
    ? {}
    : {
        onMouseMove: (e: React.MouseEvent<HTMLElement>) => {
          tiltHandlers.onMouseMove(e)
          spotlightHandlers.onMouseMove(e)
        },
        onMouseEnter: tiltHandlers.onMouseEnter,
        onMouseLeave: (e: React.MouseEvent<HTMLElement>) => {
          tiltHandlers.onMouseLeave()
          spotlightHandlers.onMouseLeave()
        },
      }

  // 合并 background: 原有背景 + spotlight + glare
  const layeredBackground = [spotlightBackground, glareStyle.background]
    .filter(Boolean)
    .join(', ')

  const containerStyle: React.CSSProperties = {
    ...tiltStyle,
    ...style,
    transformStyle: 'preserve-3d',
    position: 'relative',
    overflow: 'hidden',
    borderRadius: 'inherit',
  }

  return (
    <div className={className} style={containerStyle} {...mergedHandlers}>
      {/* spotlight & glare 叠加层 */}
      {!reducedMotion && layeredBackground && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            background: layeredBackground,
            borderRadius: 'inherit',
            zIndex: 1,
          }}
        />
      )}
      {/* 子元素置于 spotlight 上层，clarity 不变 */}
      <div style={{ position: 'relative', zIndex: 2, borderRadius: 'inherit' }}>
        {children}
      </div>
    </div>
  )
}
