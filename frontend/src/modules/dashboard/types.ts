// 仪表盘模块 - 类型定义

export interface StatCard {
  title: string
  value: number | string
  prefix?: string
  suffix?: string
  trend: number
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

export interface QuickAction {
  key: string
  label: string
  icon: string
}
