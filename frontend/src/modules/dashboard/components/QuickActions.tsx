// 仪表盘模块 - QuickActions 组件

import { Button } from 'antd'
import {
  TeamOutlined, FileTextOutlined, BellOutlined, BarChartOutlined,
} from '@ant-design/icons'
import type { QuickAction } from '../../types'

const iconMap: Record<string, React.ReactNode> = {
  user: <TeamOutlined />,
  file: <FileTextOutlined />,
  bell: <BellOutlined />,
  chart: <BarChartOutlined />,
}

interface QuickActionsProps {
  actions: QuickAction[]
}

export default function QuickActions({ actions }: QuickActionsProps) {
  return (
    <div className="quick-actions">
      {actions.map((action) => (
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
  )
}
