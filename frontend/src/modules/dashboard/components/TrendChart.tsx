// 仪表盘模块 - TrendChart 趋势图表组件

import { Card, Space, Tag } from 'antd'
import { ThunderboltOutlined } from '@ant-design/icons'
import { customColors } from '@/core/theme/colors'
import type { ChartData } from '../../types'

interface TrendChartProps {
  data: ChartData[]
}

export default function TrendChart({ data }: TrendChartProps) {
  const categories = [...new Set(data.map((d) => d.category))]
  const maxValue = Math.max(...data.map((d) => d.value))

  return (
    <Card
      className="chart-card-glass"
      title={
        <Space>
          <ThunderboltOutlined style={{ color: customColors.techBlue }} />
          <span>访问趋势</span>
        </Space>
      }
      extra={
        <Space>
          {categories.map((cat) => (
            <Tag key={cat} color={cat === '访问量' ? 'blue' : 'gold'}>
              {cat}
            </Tag>
          ))}
        </Space>
      }
    >
      <div className="chart-container">
        <div className="chart-y-axis">
          {[maxValue, maxValue * 0.75, maxValue * 0.5, maxValue * 0.25, 0].map((v) => (
            <span key={v}>{Math.round(v)}</span>
          ))}
        </div>
        <div className="chart-area">
          {[0, 0.25, 0.5, 0.75, 1].map((ratio) => (
            <div key={ratio} className="chart-grid-line" style={{ bottom: `${ratio * 100}%` }} />
          ))}
          <div className="chart-bars">
            {data
              .filter((d) => d.category === '访问量')
              .map((d, i) => (
                <div key={i} className="chart-bar-group">
                  <div
                    className="chart-bar primary"
                    style={{ height: `${(d.value / maxValue) * 100}%` }}
                    title={`访问量: ${d.value}`}
                  />
                  <span className="chart-label">{d.date}</span>
                </div>
              ))}
          </div>
          <svg className="chart-line-overlay" viewBox="0 0 100 100" preserveAspectRatio="none">
            <polyline
              fill="none"
              stroke={customColors.gold}
              strokeWidth="0.5"
              vectorEffect="non-scaling-stroke"
              points={data
                .filter((d) => d.category === '订单')
                .map((d, i) => {
                  const x = (i / 7) * 100
                  const y = 100 - (d.value / maxValue) * 100
                  return `${x},${y}`
                })
                .join(' ')}
            />
          </svg>
        </div>
      </div>
    </Card>
  )
}
