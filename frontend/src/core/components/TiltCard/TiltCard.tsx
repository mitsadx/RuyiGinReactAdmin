/**
 * 3D 倾斜卡片组件
 *
 * 包装 useTilt + useSpotlight hook，提供开箱即用的卡片效果。
 * 内部使用 div 包裹，将 tilt/glare/spotlight 合并到内联 style。
 */

import React from 'react'
import { useTilt } from '../../hooks/useTilt'
import { useSpotlight } from '../../hooks/useSpotlight'
import { useReducedMotion } from '../../hooks/useReducedMotion'

interface TiltCardProps {
  children: React.ReactNode
  maxTilt?: number
  perspective?: number
  tiltEnabled?: boolean
  spotlightEnabled?: boolean
  spotlightColor?: string
  spotlightSize?: number
  className?: string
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

  const mergedHandlers = reducedMotion
    ? {}
    : {
        onMouseMove: (e: React.MouseEvent<HTMLElement>) => {
          tiltHandlers.onMouseMove(e)
          spotlightHandlers.onMouseMove(e)
        },
        onMouseEnter: tiltHandlers.onMouseEnter,
        onMouseLeave: () => {
          tiltHandlers.onMouseLeave()
          spotlightHandlers.onMouseLeave()
        },
      }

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
      <div style={{ position: 'relative', zIndex: 2, borderRadius: 'inherit' }}>
        {children}
      </div>
    </div>
  )
}
