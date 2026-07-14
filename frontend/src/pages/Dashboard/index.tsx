import { Card, Col, Row, Statistic, Tag, Timeline, Button, Avatar, Space, Typography } from 'antd'
import {
  TeamOutlined,
  UserOutlined,
  ShoppingCartOutlined,
  DollarOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
  FileTextOutlined,
  BellOutlined,
  BarChartOutlined,
  PlusOutlined,
  ThunderboltOutlined,
  EyeOutlined,
} from '@ant-design/icons'
import { statCards, chartData, recentActivities, quickActions } from '../../mocks/dashboard'
import { customColors } from '../../styles/theme'
import './index.css'

const { Title, Text } = Typography

// 图标映射
const iconMap: Record<string, React.ReactNode> = {
  team: <TeamOutlined />,
  user: <UserOutlined />,
  order: <ShoppingCartOutlined />,
  money: <DollarOutlined />,
  file: <FileTextOutlined />,
  bell: <BellOutlined />,
  chart: <BarChartOutlined />,
}

export default function Dashboard() {
  // 按 category 分组图表数据
  const categories = [...new Set(chartData.map((d) => d.category))]
  const maxValue = Math.max(...chartData.map((d) => d.value))

  return (
    <div className="dashboard">
      {/* ========== 页面标题 ========== */}
      <div className="dashboard-header">
        <div>
          <Title level={4} style={{ margin: 0 }}>
            仪表盘
          </Title>
          <Text type="secondary">欢迎回来，管理员。以下是系统概览。</Text>
        </div>
        <Space>
          <Button icon={<EyeOutlined />}>预览首页</Button>
          <Button type="primary" icon={<PlusOutlined />}>
            快速创建
          </Button>
        </Space>
      </div>

      {/* ========== 统计卡片 ========== */}
      <Row gutter={[20, 20]} style={{ marginBottom: 20 }}>
        {statCards.map((card) => (
          <Col xs={24} sm={12} lg={6} key={card.title}>
            <Card
              className="stat-card"
              hoverable
              style={{ borderTop: `3px solid ${card.color}` }}
            >
              <div className="stat-card-inner">
                <div className="stat-card-info">
                  <Text type="secondary" style={{ fontSize: 13 }}>
                    {card.title}
                  </Text>
                  <Statistic
                    value={card.value}
                    valueStyle={{ fontSize: 28, fontWeight: 700, color: '#1a1a2e' }}
                  />
                  <div className="stat-card-trend">
                    {card.trend >= 0 ? (
                      <span style={{ color: '#10B981' }}>
                        <ArrowUpOutlined /> {card.trend}%
                      </span>
                    ) : (
                      <span style={{ color: '#EF4444' }}>
                        <ArrowDownOutlined /> {Math.abs(card.trend)}%
                      </span>
                    )}
                    <Text type="secondary" style={{ fontSize: 12, marginLeft: 6 }}>
                      较昨日
                    </Text>
                  </div>
                </div>
                <div
                  className="stat-card-icon"
                  style={{ backgroundColor: `${card.color}15`, color: card.color }}
                >
                  {iconMap[card.icon]}
                </div>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      {/* ========== 图表区域 + 快捷操作 ========== */}
      <Row gutter={[20, 20]} style={{ marginBottom: 20 }}>
        {/* 趋势图 */}
        <Col xs={24} lg={16}>
          <Card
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
                {/* 网格线 */}
                {[0, 0.25, 0.5, 0.75, 1].map((ratio) => (
                  <div
                    key={ratio}
                    className="chart-grid-line"
                    style={{ bottom: `${ratio * 100}%` }}
                  />
                ))}

                {/* 柱状图 */}
                <div className="chart-bars">
                  {chartData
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

                {/* 折线覆盖层 */}
                <svg className="chart-line-overlay" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <polyline
                    fill="none"
                    stroke={customColors.gold}
                    strokeWidth="0.5"
                    vectorEffect="non-scaling-stroke"
                    points={chartData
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
        </Col>

        {/* 快捷操作 */}
        <Col xs={24} lg={8}>
          <Card
            title={
              <Space>
                <ThunderboltOutlined style={{ color: customColors.gold }} />
                <span>快捷操作</span>
              </Space>
            }
          >
            <div className="quick-actions">
              {quickActions.map((action) => (
                <Button
                  key={action.key}
                  className="quick-action-btn"
                  icon={iconMap[action.icon]}
                  size="large"
                >
                  {action.label}
                </Button>
              ))}
            </div>
            <div style={{ marginTop: 24 }}>
              <div className="quick-stats-item">
                <span>待审核文章</span>
                <Tag color="processing">12</Tag>
              </div>
              <div className="quick-stats-item">
                <span>待处理工单</span>
                <Tag color="warning">5</Tag>
              </div>
              <div className="quick-stats-item">
                <span>系统消息</span>
                <Tag color="error">3</Tag>
              </div>
            </div>
          </Card>
        </Col>
      </Row>

      {/* ========== 底部：最近活动 ========== */}
      <Card
        title={
          <Space>
            <BellOutlined style={{ color: customColors.techBlue }} />
            <span>最近活动</span>
          </Space>
        }
        extra={<Button type="link">查看全部</Button>}
      >
        <Timeline
          items={recentActivities.map((activity) => ({
            dot: (
              <Avatar
                size={28}
                style={{
                  backgroundColor: customColors.techBlue,
                  fontSize: 12,
                }}
              >
                {activity.avatar}
              </Avatar>
            ),
            children: (
              <div className="activity-item">
                <Space size={4}>
                  <Text strong>{activity.user}</Text>
                  <Text type="secondary">{activity.action}</Text>
                  <Text strong>{activity.target}</Text>
                </Space>
                <br />
                <Text type="secondary" style={{ fontSize: 12 }}>
                  {activity.time}
                </Text>
              </div>
            ),
          }))}
        />
      </Card>
    </div>
  )
}
