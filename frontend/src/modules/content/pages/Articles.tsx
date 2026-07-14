// 内容管理模块 - 文章管理页面（占位）

import { Card, Typography } from 'antd'
import { FileTextOutlined } from '@ant-design/icons'

const { Title, Paragraph } = Typography

export default function Articles() {
  return (
    <Card>
      <Title level={4}><FileTextOutlined /> 文章管理</Title>
      <Paragraph>此页面为占位页。请实现文章列表、发布、编辑、分类等功能。</Paragraph>
    </Card>
  )
}
