// 系统管理模块 - 角色权限页面（占位）

import { Card, Typography } from 'antd'
import { SafetyCertificateOutlined } from '@ant-design/icons'

const { Title, Paragraph } = Typography

export default function RoleManagement() {
  return (
    <Card>
      <Title level={4}><SafetyCertificateOutlined /> 角色权限</Title>
      <Paragraph>此页面为占位页。请实现角色管理、权限分配等功能。</Paragraph>
    </Card>
  )
}
