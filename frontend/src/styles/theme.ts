/**
 * 如意国风科技蓝 主题配置
 *
 * 设计理念：
 * - 深蓝基调体现科技的沉稳与深邃
 * - 金色点缀融入国风元素，呼应"如意"之祥瑞寓意
 * - 简洁线条与留白，营造现代与古典交融的高级感
 */

import type { ThemeConfig } from 'antd'

export const ruyiTheme: ThemeConfig = {
  token: {
    // 主色：科技蓝
    colorPrimary: '#2563EB',
    colorInfo: '#2563EB',
    colorSuccess: '#10B981',
    colorWarning: '#F59E0B',
    colorError: '#EF4444',

    // 圆角 - 圆润内敛
    borderRadius: 6,

    // 字体
    fontFamily: `-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC",
      "Hiragino Sans GB", "Microsoft YaHei", "Helvetica Neue", Helvetica, Arial, sans-serif`,
    fontSize: 14,

    // 间距
    paddingLG: 24,
    marginLG: 24,
  },
  components: {
    Layout: {
      headerBg: '#0B1A30',
      siderBg: '#0D1F3A',
      bodyBg: '#F0F4F8',
    },
    Menu: {
      darkItemBg: '#0D1F3A',
      darkItemSelectedBg: 'rgba(37, 99, 235, 0.25)',
      darkItemHoverBg: 'rgba(37, 99, 235, 0.12)',
      darkSubMenuItemBg: '#0D1F3A',
      itemBorderRadius: 8,
    },
    Card: {
      paddingLG: 24,
    },
  },
}

// 自定义配色变量（非 antd token 部分）
export const customColors = {
  // 顶部导航栏
  headerBg: '#0B1A30',
  headerBorderBottom: 'rgba(201, 160, 99, 0.3)', // 金色边框

  // 侧边栏
  sidebarBg: '#0D1F3A',
  sidebarHover: 'rgba(37, 99, 235, 0.12)',
  sidebarActive: 'rgba(37, 99, 235, 0.25)',
  sidebarText: 'rgba(255, 255, 255, 0.75)',
  sidebarTextActive: '#FFFFFF',

  // 国风金色点缀
  gold: '#C9A063',
  goldLight: '#D4B87A',
  goldSubtle: 'rgba(201, 160, 99, 0.15)',

  // 科技蓝变体
  techBlue: '#2563EB',
  techBlueLight: '#3B82F6',
  techBlueDark: '#1D4ED8',
  techBlueBg: 'rgba(37, 99, 235, 0.08)',

  // 页面内容区
  contentBg: '#F0F4F8',
  cardBg: '#FFFFFF',
}
