// 仪表盘模块 - DashboardPage

import { Card, Col, Row, Statistic, Tag, Timeline, Button, Avatar, Space, Typography } from 'antd'
import {
  ArrowUpOutlined, ArrowDownOutlined, BellOutlined,
  PlusOutlined, EyeOutlined, UserOutlined, ShoppingCartOutlined, DollarOutlined, TeamOutlined,
} from '@ant-design/icons'
import { customColors } from '@/core/theme/colors'
import { TiltCard, CountUpStatistic, ParticlesBackground } from '@/core/components'
import { statCards, chartData, recentActivities, quickActionItems } from '../mocks/dashboardMocks'
import TrendChart from '../components/TrendChart'
import QuickActions from '../components/QuickActions'
import type { StatCard } from '../types'
import './DashboardPage.css'

const { Title, Text } = Typography

const iconMap: Record<string, React.ReactNode> = {
  team: <TeamOutlined />, user: <UserOutlined />,
  order: <ShoppingCartOutlined />, money: <DollarOutlined />,
}

function renderStatValue(card: StatCard) {
  if (typeof card.value === 'number') {
    return (
      <CountUpStatistic
        value={card.value}
        prefix={card.accent === 'revenue' ? '¥ ' : undefined}
        valueStyle={{ fontSize: 32, fontWeight: 700, color: customColors.textHeading }}
      />
    )
  }
  return (
    <Statistic
      value={card.value}
      valueStyle={{ fontSize: 32, fontWeight: 700, color: customColors.textHeading }}
    />
  )
}

export default function DashboardPage() {
  return (
    <div className="dashboard">
      <ParticlesBackground particleCount={70} maxDistance={130} zIndex={0} opacity={0.5} />

      {/* 页面标题 */}
      <div className="dashboard-header">
        <div>
          <Title level={4} style={{ margin: 0, color: customColors.textHeading }}>仪表盘</Title>
          <Text style={{ color: customColors.textTertiary }}>欢迎回来，管理员。以下是系统概览。</Text>
        </div>
        <Space>
          <Button icon={<EyeOutlined />}>预览首页</Button>
          <Button type="primary" icon={<PlusOutlined />}>快速创建</Button>
        </Space>
      </div>

      {/* 统计卡片 */}
      <Row gutter={[20, 20]} style={{ marginBottom: 24, position: 'relative', zIndex: 1 }}>
        {statCards.map((card) => (
          <Col xs={24} sm={12} lg={6} key={card.title}>
            <TiltCard maxTilt={5} perspective={800} spotlightColor="rgba(59, 130, 246, 0.10)">
              <Card className={`stat-card stat-card-glass accent-${card.accent}`} hoverable>
                <div className="stat-card-inner">
                  <div className="stat-card-info">
                    <Text style={{ fontSize: 13, color: customColors.textSecondary }}>{card.title}</Text>
                    {renderStatValue(card)}
                    <div className="stat-card-trend">
                      {card.trend >= 0 ? (
                        <span style={{ color: '#10B981', fontWeight: 500 }}>
                          <ArrowUpOutlined /> {card.trend}%
                        </span>
                      ) : (
                        <span style={{ color: '#EF4444', fontWeight: 500 }}>
                          <ArrowDownOutlined /> {Math.abs(card.trend)}%
                        </span>
                      )}
                      <Text style={{ fontSize: 12, marginLeft: 6, color: customColors.textTertiary }}>较昨日</Text>
                    </div>
                  </div>
                  <div className="stat-card-icon"
                    style={{ backgroundColor: `${card.color}15`, color: card.color }}>
                    {iconMap[card.icon]}
                  </div>
                </div>
              </Card>
            </TiltCard>
          </Col>
        ))}
      </Row>

      {/* 图表 + 快捷操作 */}
      <Row gutter={[20, 20]} style={{ marginBottom: 24, position: 'relative', zIndex: 1 }}>
        <Col xs={24} lg={16}>
          <TrendChart data={chartData} />
        </Col>
        <Col xs={24} lg={8}>
          <Card
            className="chart-card-glass"
            title={<Space><BellOutlined style={{ color: customColors.gold }} /><span>快捷操作</span></Space>}
          >
            <QuickActions actions={quickActionItems} />
            <div style={{ marginTop: 24 }}>
              {[
                { label: '待审核文章', count: 12, color: 'processing' as const },
                { label: '待处理工单', count: 5, color: 'warning' as const },
                { label: '系统消息', count: 3, color: 'error' as const },
              ].map((item) => (
                <div key={item.label} className="quick-stats-item">
                  <span>{item.label}</span>
                  <Tag color={item.color}>{item.count}</Tag>
                </div>
              ))}
            </div>
          </Card>
        </Col>
      </Row>

      {/* 最近活动 */}
      <Card
        className="chart-card-glass"
        style={{ position: 'relative', zIndex: 1 }}
        title={<Space><BellOutlined style={{ color: customColors.techBlue }} /><span>最近活动</span></Space>}
        extra={<Button type="link">查看全部</Button>}
      >
        <Timeline
          items={recentActivities.map((activity) => ({
            dot: <Avatar size={28} style={{ backgroundColor: customColors.techBlue, fontSize: 12 }}>
              {activity.avatar}
            </Avatar>,
            children: (
              <div className="activity-item">
                <Space size={4}>
                  <Text strong style={{ color: customColors.textPrimary }}>{activity.user}</Text>
                  <Text style={{ color: customColors.textSecondary }}>{activity.action}</Text>
                  <Text strong style={{ color: customColors.textPrimary }}>{activity.target}</Text>
                </Space>
                <br />
                <Text style={{ fontSize: 12, color: customColors.textDisabled }}>{activity.time}</Text>
              </div>
            ),
          }))}
        />
      </Card>
    </div>
  )
}
