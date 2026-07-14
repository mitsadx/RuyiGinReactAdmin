// 仪表盘 Mock 数据

export interface StatCard {
  title: string
  value: number | string
  prefix?: string
  suffix?: string
  trend: number
  /** 渐变 accent 类名: 'users' | 'active' | 'orders' | 'revenue' */
  accent: 'users' | 'active' | 'orders' | 'revenue'
  color: string
}

export interface ChartData {
  date: string
  value: number
  category: string
}

export interface Activity {
  id: string
  user: string
  action: string
  target: string
  time: string
  avatar: string
}

// 统计卡片数据
export const statCards: StatCard[] = [
  {
    title: '用户总数',
    value: 12846,
    trend: 12.5,
    accent: 'users',
    color: '#2563EB',
  },
  {
    title: '今日活跃',
    value: 3421,
    trend: 8.2,
    accent: 'active',
    color: '#06B6D4',
  },
  {
    title: '订单总量',
    value: 9862,
    trend: -3.1,
    accent: 'orders',
    color: '#F59E0B',
  },
  {
    title: '营收总额',
    value: 128460,
    trend: 15.8,
    accent: 'revenue',
    color: '#C9A063',
  },
]

// 图表数据
export const chartData: ChartData[] = [
  { date: '07-07', value: 120, category: '访问量' },
  { date: '07-08', value: 185, category: '访问量' },
  { date: '07-09', value: 142, category: '访问量' },
  { date: '07-10', value: 210, category: '访问量' },
  { date: '07-11', value: 178, category: '访问量' },
  { date: '07-12', value: 235, category: '访问量' },
  { date: '07-13', value: 268, category: '访问量' },
  { date: '07-14', value: 320, category: '访问量' },
  { date: '07-07', value: 85, category: '订单' },
  { date: '07-08', value: 102, category: '订单' },
  { date: '07-09', value: 95, category: '订单' },
  { date: '07-10', value: 128, category: '订单' },
  { date: '07-11', value: 115, category: '订单' },
  { date: '07-12', value: 142, category: '订单' },
  { date: '07-13', value: 160, category: '订单' },
  { date: '07-14', value: 188, category: '订单' },
]

// 最近活动
export const recentActivities: Activity[] = [
  { id: '1', user: '张三', action: '创建了文章', target: '《2024年技术趋势报告》', time: '5 分钟前', avatar: 'ZS' },
  { id: '2', user: '李四', action: '更新了用户', target: '王五的权限设置', time: '12 分钟前', avatar: 'LS' },
  { id: '3', user: '王五', action: '上传了文件', target: 'Q3季度报表.xlsx', time: '28 分钟前', avatar: 'WW' },
  { id: '4', user: '赵六', action: '发布了公告', target: '《系统升级维护通知》', time: '1 小时前', avatar: 'ZL' },
  { id: '5', user: '管理员', action: '审核通过', target: '新用户注册申请 3 条', time: '2 小时前', avatar: 'AD' },
  { id: '6', user: '张三', action: '评论了文章', target: '《前端架构设计》', time: '3 小时前', avatar: 'ZS' },
]

// 快捷入口
export const quickActions = [
  { key: 'user', label: '新增用户', icon: 'user' },
  { key: 'article', label: '发布文章', icon: 'file' },
  { key: 'announcement', label: '发布公告', icon: 'bell' },
  { key: 'report', label: '生成报表', icon: 'chart' },
]
