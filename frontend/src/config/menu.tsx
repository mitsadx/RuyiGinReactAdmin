/**
 * 菜单配置
 *
 * 定义侧边栏菜单结构和用户下拉菜单。
 * 复制到新项目后，修改此文件即可定制导航。
 */

import type { MenuProps } from 'antd'
import {
  DashboardOutlined,
  UserOutlined,
  SettingOutlined,
  BellOutlined,
  LogoutOutlined,
  TeamOutlined,
  FileTextOutlined,
  SafetyCertificateOutlined,
} from '@ant-design/icons'

/**
 * 侧边栏主菜单
 * key 对应路由路径，icon 使用 Ant Design 图标
 */
export const menuItems: MenuProps['items'] = [
  {
    key: '/dashboard',
    icon: <DashboardOutlined />,
    label: '仪表盘',
  },
  {
    key: '/system/users',
    icon: <TeamOutlined />,
    label: '用户管理',
  },
  {
    key: '/content',
    icon: <FileTextOutlined />,
    label: '内容管理',
    children: [
      { key: '/content/articles', label: '文章管理' },
      { key: '/content/comments', label: '评论管理' },
    ],
  },
  {
    key: '/system',
    icon: <SettingOutlined />,
    label: '系统设置',
    children: [
      { key: '/system/roles', label: '角色权限' },
      { key: '/system/config', label: '系统配置' },
    ],
  },
  {
    key: '/system/audit',
    icon: <SafetyCertificateOutlined />,
    label: '安全审计',
  },
]

/**
 * 用户头像下拉菜单
 */
export const userMenuItems: MenuProps['items'] = [
  { key: 'profile', icon: <UserOutlined />, label: '个人中心' },
  { key: 'settings', icon: <SettingOutlined />, label: '个人设置' },
  { type: 'divider' },
  { key: 'logout', icon: <LogoutOutlined />, label: '退出登录', danger: true },
]
