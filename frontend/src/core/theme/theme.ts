/**
 * 如意国风科技蓝 - Ant Design ThemeConfig
 *
 * 设计理念：
 * - 深蓝基调体现科技的沉稳与深邃
 * - 金色点缀融入国风元素，呼应"如意"之祥瑞寓意
 * - 玻璃拟态 + 光斑渐变 + 微动效，现代科技感与古典美交融
 */

import type { ThemeConfig } from 'antd'

export const ruyiTheme: ThemeConfig = {
  token: {
    colorPrimary: '#2563EB',
    colorInfo: '#2563EB',
    colorSuccess: '#10B981',
    colorWarning: '#F59E0B',
    colorError: '#EF4444',

    borderRadius: 8,
    borderRadiusLG: 14,

    fontFamily: `-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC",
      "Hiragino Sans GB", "Microsoft YaHei", "Helvetica Neue", Helvetica, Arial, sans-serif`,
    fontSize: 14,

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
