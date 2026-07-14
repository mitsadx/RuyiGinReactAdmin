/**
 * 标准化页面标题栏
 *
 * 提供标题 + 副标题 + 操作区 的标准化布局。
 */

import { Typography, Space } from 'antd'
import { customColors } from '../../theme/colors'

const { Title, Text } = Typography

interface PageHeaderProps {
  title: string
  subtitle?: string
  actions?: React.ReactNode
}

export default function PageHeader({ title, subtitle, actions }: PageHeaderProps) {
  return (
    <div className="page-header" style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      marginBottom: 20, flexWrap: 'wrap', gap: 12,
      position: 'relative' as const, zIndex: 1,
    }}>
      <div>
        <Title level={4} style={{ margin: 0, color: customColors.textHeading }}>{title}</Title>
        {subtitle && <Text style={{ color: customColors.textTertiary }}>{subtitle}</Text>}
      </div>
      {actions && <Space>{actions}</Space>}
    </div>
  )
}
