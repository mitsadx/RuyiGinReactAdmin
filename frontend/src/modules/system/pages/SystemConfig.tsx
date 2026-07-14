// 系统管理模块 - 系统配置页面（占位）

import { Card, Typography } from 'antd'
import { SettingOutlined } from '@ant-design/icons'

const { Title, Paragraph } = Typography

export default function SystemConfig() {
  return (
    <Card>
      <Title level={4}><SettingOutlined /> 系统配置</Title>
      <Paragraph>此页面为占位页。请实现系统参数配置、基础设置等功能。</Paragraph>
    </Card>
  )
}
