/**
 * 如意国风科技蓝 主题配置 v2
 *
 * 设计理念：
 * - 深蓝基调体现科技的沉稳与深邃
 * - 金色点缀融入国风元素，呼应"如意"之祥瑞寓意
 * - 玻璃拟态 + 光斑渐变 + 微动效，现代科技感与古典美交融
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

    // 圆角
    borderRadius: 8,
    borderRadiusLG: 14,

    // 字体层级
    fontFamily: `-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC",
      "Hiragino Sans GB", "Microsoft YaHei", "Helvetica Neue", Helvetica, Arial, sans-serif`,
    fontSize: 14,

    // 间距
    paddingLG: 24,
    marginLG: 24,
  },
  components: {
    Layout: {
      headerBg: '#0A1628',
      siderBg: '#0A1628',
      bodyBg: '#F4F6FA',
    },
    Menu: {
      darkItemBg: 'transparent',
      darkItemSelectedBg: 'rgba(37, 99, 235, 0.30)',
      darkItemHoverBg: 'rgba(37, 99, 235, 0.15)',
      darkSubMenuItemBg: 'transparent',
      itemBorderRadius: 8,
    },
    Card: {
      paddingLG: 24,
      borderRadiusLG: 14,
    },
  },
}

// ============================================================
// 自定义配色变量
// ============================================================
export const customColors = {
  // ========== 深色区域（统一为 #0A1628） ==========
  headerBg: '#0A1628',
  sidebarBg: '#0A1628',
  headerBorderBottom: 'rgba(201, 160, 99, 0.15)',

  // ========== 侧边栏 ==========
  sidebarHover: 'rgba(37, 99, 235, 0.12)',
  sidebarActive: 'rgba(37, 99, 235, 0.25)',
  sidebarText: 'rgba(255, 255, 255, 0.75)',
  sidebarTextActive: '#FFFFFF',
  sidebarAccent: '#C9A063',

  // ========== 国风金色 ==========
  gold: '#C9A063',
  goldLight: '#D4B87A',
  goldDark: '#B8903F',
  goldSubtle: 'rgba(201, 160, 99, 0.15)',

  // ========== 科技蓝变体 ==========
  techBlue: '#2563EB',
  techBlueLight: '#3B82F6',
  techBlueDark: '#1D4ED8',
  techBlueBg: 'rgba(37, 99, 235, 0.08)',
  techCyan: '#06B6D4',
  techPurple: '#7C3AED',

  // ========== 内容区 ==========
  contentBg: '#F4F6FA',
  cardBg: '#FFFFFF',

  // ========== 文字层级 ==========
  textHeading: '#0B1A30',
  textPrimary: '#1E293B',
  textBody: '#334155',
  textSecondary: '#64748B',
  textTertiary: '#94A3B8',
  textDisabled: '#9CA3AF',

  // ========== 阴影系统（5 级） ==========
  shadowXs: '0 1px 2px rgba(11, 26, 48, 0.04)',
  shadowSm: '0 2px 6px rgba(11, 26, 48, 0.06)',
  shadowMd: '0 4px 12px rgba(11, 26, 48, 0.06)',
  shadowLg: '0 8px 24px rgba(11, 26, 48, 0.10)',
  shadowXl: '0 16px 48px rgba(11, 26, 48, 0.14)',
  glowBlue: '0 0 20px rgba(37, 99, 235, 0.15)',
  glowGold: '0 0 20px rgba(201, 160, 99, 0.12)',

  // ========== 渐变 ==========
  gradientBlueGold: 'linear-gradient(135deg, #2563EB 0%, #C9A063 100%)',
  gradientBlueCyan: 'linear-gradient(135deg, #2563EB 0%, #06B6D4 100%)',
  gradientBluePurple: 'linear-gradient(135deg, #2563EB 0%, #7C3AED 100%)',
  gradientGoldAmber: 'linear-gradient(135deg, #C9A063 0%, #D4B87A 100%)',

  // ========== 玻璃拟态 ==========
  glassCardBg: 'rgba(255, 255, 255, 0.55)',
  glassCardBgHover: 'rgba(255, 255, 255, 0.72)',
  glassCardBorder: 'rgba(255, 255, 255, 0.50)',
  glassCardBlur: '16px',
  darkGlassBg: 'rgba(10, 22, 40, 0.85)',
  darkGlassHeaderBg: 'rgba(10, 22, 40, 0.90)',
  darkGlassBlur: '22px',

  // ========== 统计卡片渐变色 ==========
  accentUsers: '#2563EB',
  accentUsersEnd: '#3B82F6',
  accentActive: '#06B6D4',
  accentActiveEnd: '#10B981',
  accentOrders: '#F59E0B',
  accentOrdersEnd: '#FBBF24',
  accentRevenue: '#C9A063',
  accentRevenueEnd: '#D4B87A',
}
