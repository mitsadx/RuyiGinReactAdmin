/**
 * 玻璃拟态卡片容器
 *
 * 提供开箱即用的 frosted glass 效果卡片。
 * 支持不同的玻璃深度级别（sm / md / lg）。
 */

import React from 'react'
import { Card } from 'antd'
import type { CardProps } from 'antd'

interface GlassCardProps extends CardProps {
  /** 玻璃深度级别：'sm' (浅) | 'md' (标准) | 'lg' (深) */
  depth?: 'sm' | 'md' | 'lg'
}

const depthStyles: Record<string, React.CSSProperties> = {
  sm: {
    background: 'rgba(255, 255, 255, 0.45)',
    backdropFilter: 'blur(8px) saturate(130%)',
    border: '1px solid rgba(255, 255, 255, 0.40)',
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(11, 26, 48, 0.03)',
  },
  md: {
    background: 'rgba(255, 255, 255, 0.55)',
    backdropFilter: 'blur(16px) saturate(140%)',
    border: '1px solid rgba(255, 255, 255, 0.50)',
    borderRadius: '14px',
    boxShadow: '0 4px 16px rgba(11, 26, 48, 0.05)',
  },
  lg: {
    background: 'rgba(255, 255, 255, 0.65)',
    backdropFilter: 'blur(24px) saturate(150%)',
    border: '1px solid rgba(255, 255, 255, 0.55)',
    borderRadius: '16px',
    boxShadow: '0 8px 32px rgba(11, 26, 48, 0.08)',
  },
}

export default function GlassCard({ depth = 'md', style, ...rest }: GlassCardProps) {
  return <Card style={{ ...depthStyles[depth], ...style }} {...rest} />
}
