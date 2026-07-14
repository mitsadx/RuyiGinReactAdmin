/**
 * 标准化统计卡片
 *
 * 封装 TiltCard + GlassCard + CountUpStatistic 的预设组合。
 * 适用于仪表盘统计数字卡片。
 */

import { Typography } from 'antd'
import { ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons'
import TiltCard from '../TiltCard/TiltCard'
import CountUpStatistic from '../CountUpStatistic/CountUpStatistic'
import { customColors } from '../../theme/colors'

const { Text } = Typography

interface StatCardProps {
  title: string
  value: number
  prefix?: string
  trend: number
  accent: 'users' | 'active' | 'orders' | 'revenue'
  color: string
  icon: React.ReactNode
}

export default function StatCard({ title, value, prefix, trend, accent, color, icon }: StatCardProps) {
  return (
    <TiltCard maxTilt={5} perspective={800} spotlightColor="rgba(59, 130, 246, 0.10)">
      <div
        className={`stat-card glass-card accent-${accent}`}
        style={{
          borderRadius: 14, border: 'none',
          background: 'rgba(255, 255, 255, 0.55)',
          backdropFilter: 'blur(16px) saturate(140%)',
          borderTop: '1px solid rgba(255, 255, 255, 0.50)',
          boxShadow: '0 4px 16px rgba(11, 26, 48, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.55)',
          position: 'relative' as const, overflow: 'hidden',
          padding: 24, cursor: 'pointer',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', position: 'relative', zIndex: 2 }}>
          <div style={{ flex: 1 }}>
            <Text style={{ fontSize: 13, color: customColors.textSecondary }}>{title}</Text>
            <CountUpStatistic
              value={value}
              prefix={prefix}
              valueStyle={{ fontSize: 32, fontWeight: 700, color: customColors.textHeading }}
            />
            <div style={{ marginTop: 8, fontSize: 13 }}>
              {trend >= 0 ? (
                <span style={{ color: '#10B981', fontWeight: 500 }}>
                  <ArrowUpOutlined /> {trend}%
                </span>
              ) : (
                <span style={{ color: '#EF4444', fontWeight: 500 }}>
                  <ArrowDownOutlined /> {Math.abs(trend)}%
                </span>
              )}
              <Text style={{ fontSize: 12, marginLeft: 6, color: customColors.textTertiary }}>较昨日</Text>
            </div>
          </div>
          <div style={{
            width: 52, height: 52, borderRadius: 12,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 24, flexShrink: 0, marginLeft: 16,
            backgroundColor: `${color}15`, color,
          }}>
            {icon}
          </div>
        </div>
      </div>
    </TiltCard>
  )
}
