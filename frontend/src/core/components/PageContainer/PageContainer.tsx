/**
 * 标准页面容器
 *
 * 组合 PageHeader + 内容区，提供面包屑 + 标题 + 内容 的标准化页面外壳。
 */

import React from 'react'

interface PageContainerProps {
  title: string
  subtitle?: string
  actions?: React.ReactNode
  children: React.ReactNode
}

// Re-uses PageHeader directly to avoid circular dependency with layout
export default function PageContainer({ title, subtitle, actions, children }: PageContainerProps) {
  return (
    <div>
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        marginBottom: 20, flexWrap: 'wrap', gap: 12, position: 'relative', zIndex: 1,
      }}>
        <div>
          <h4 style={{ margin: 0, fontSize: 20, fontWeight: 600, color: '#0B1A30' }}>{title}</h4>
          {subtitle && <span style={{ fontSize: 14, color: '#94A3B8' }}>{subtitle}</span>}
        </div>
        {actions && <div style={{ display: 'flex', gap: 8 }}>{actions}</div>}
      </div>
      {children}
    </div>
  )
}
