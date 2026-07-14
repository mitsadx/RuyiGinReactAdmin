/**
 * 系统管理模块 - 用户管理页面（占位）
 *
 * 复制到新项目后，替换为实际的用户管理功能。
 */

import { Card, Typography } from 'antd'
import { TeamOutlined } from '@ant-design/icons'

const { Title, Paragraph } = Typography

export default function UserManagement() {
  return (
    <Card>
      <Title level={4}><TeamOutlined /> 用户管理</Title>
      <Paragraph>此页面为占位页。请根据实际业务需求实现用户列表、新增、编辑、删除等功能。</Paragraph>
    </Card>
  )
}
