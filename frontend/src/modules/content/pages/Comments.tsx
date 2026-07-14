// 内容管理模块 - 评论管理页面（占位）

import { Card, Typography } from 'antd'
import { MessageOutlined } from '@ant-design/icons'

const { Title, Paragraph } = Typography

export default function Comments() {
  return (
    <Card>
      <Title level={4}><MessageOutlined /> 评论管理</Title>
      <Paragraph>此页面为占位页。请实现评论审核、回复、举报处理等功能。</Paragraph>
    </Card>
  )
}
