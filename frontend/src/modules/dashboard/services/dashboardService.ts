// 仪表盘模块 - API 服务
// Mock 模式：直接返回 mock 数据
// 切换到真实 API 时，修改此文件即可

import { statCards, chartData, recentActivities } from '../mocks/dashboardMocks'
import type { StatCard, ChartData, Activity } from '../types'

/** 获取仪表盘统计卡片数据 */
export async function fetchStats(): Promise<StatCard[]> {
  // TODO: 替换为真实 API 调用
  // return httpClient.get('/dashboard/stats')
  await delay(300)
  return statCards
}

/** 获取仪表盘图表数据 */
export async function fetchChartData(): Promise<ChartData[]> {
  await delay(400)
  return chartData
}

/** 获取最近活动 */
export async function fetchRecentActivities(): Promise<Activity[]> {
  await delay(200)
  return recentActivities
}

/** 模拟网络延迟 */
function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}
