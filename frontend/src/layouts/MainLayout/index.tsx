import { useState } from 'react'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { Layout, Menu, Button, Avatar, Dropdown, Badge, Space } from 'antd'
import type { MenuProps } from 'antd'
import {
  DashboardOutlined,
  UserOutlined,
  SettingOutlined,
  BellOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  LogoutOutlined,
  TeamOutlined,
  FileTextOutlined,
  SafetyCertificateOutlined,
} from '@ant-design/icons'
import { customColors } from '../../styles/theme'
import './index.css'

const { Header, Sider, Content } = Layout

// 侧边栏菜单配置
const menuItems: MenuProps['items'] = [
  {
    key: '/dashboard',
    icon: <DashboardOutlined />,
    label: '仪表盘',
  },
  {
    key: '/users',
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
      { key: '/system/role', label: '角色权限' },
      { key: '/system/config', label: '系统配置' },
    ],
  },
  {
    key: '/security',
    icon: <SafetyCertificateOutlined />,
    label: '安全审计',
  },
]

// 用户下拉菜单
const userMenuItems: MenuProps['items'] = [
  { key: 'profile', icon: <UserOutlined />, label: '个人中心' },
  { key: 'settings', icon: <SettingOutlined />, label: '个人设置' },
  { type: 'divider' },
  { key: 'logout', icon: <LogoutOutlined />, label: '退出登录', danger: true },
]

export default function MainLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  const handleMenuClick: MenuProps['onClick'] = ({ key }) => {
    navigate(key)
  }

  // 根据当前路径计算选中的菜单项
  const selectedKey = '/' + location.pathname.split('/').filter(Boolean).join('/')
  const openKeys = menuItems
    .filter((item) => 'children' in item && item.children)
    .flatMap((item) =>
      'children' in item && item.children
        ? item.children.filter((c) => c?.key === selectedKey).map(() => item.key as string)
        : [],
    )

  return (
    <Layout style={{ height: '100vh', width: '100vw', overflow: 'hidden' }}>
      {/* ========== 顶部导航 - 玻璃拟态 ========== */}
      <Header
        className="ruyi-header"
        style={{
          height: 56,
          lineHeight: '56px',
          padding: '0 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
        }}
      >
        {/* 左侧：收起按钮 + Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{ color: '#fff', fontSize: 18 }}
          />
          <div className="ruyi-logo" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                background: `linear-gradient(135deg, ${customColors.techBlue} 0%, ${customColors.gold} 100%)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 18,
                fontWeight: 700,
                color: '#fff',
              }}
            >
              如
            </div>
            <span
              style={{
                fontSize: 18,
                fontWeight: 600,
                color: '#fff',
                letterSpacing: 2,
              }}
            >
              如意管理后台
            </span>
          </div>
        </div>

        {/* 右侧：通知 + 用户 */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <Badge count={5} size="small">
            <BellOutlined
              className="header-bell-icon"
              style={{ color: 'rgba(255,255,255,0.8)', fontSize: 18, cursor: 'pointer' }}
            />
          </Badge>
          <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
            <Space style={{ cursor: 'pointer', color: '#fff' }}>
              <Avatar
                size={32}
                icon={<UserOutlined />}
                style={{ backgroundColor: customColors.techBlue }}
              />
              <span style={{ color: 'rgba(255,255,255,0.85)', fontSize: 14 }}>管理员</span>
            </Space>
          </Dropdown>
        </div>
      </Header>

      <Layout style={{ marginTop: 56 }}>
        {/* ========== 左侧边栏 - 深色玻璃 ========== */}
        <Sider
          className="ruyi-sider"
          collapsible
          collapsed={collapsed}
          trigger={null}
          width={220}
          collapsedWidth={64}
          style={{
            overflow: 'hidden',
            height: 'calc(100vh - 56px)',
            position: 'fixed',
            left: 0,
            top: 56,
            bottom: 0,
            zIndex: 99,
          }}
        >
          <Menu
            theme="dark"
            mode="inline"
            selectedKeys={[selectedKey]}
            defaultOpenKeys={openKeys}
            items={menuItems}
            onClick={handleMenuClick}
            style={{
              borderInlineEnd: 'none',
              paddingTop: 8,
              paddingInline: 8,
            }}
          />
        </Sider>

        {/* ========== 内容区 ========== */}
        <Layout
          style={{
            marginLeft: collapsed ? 64 : 220,
            transition: 'margin-left 0.2s',
            minHeight: 'calc(100vh - 56px)',
            background: customColors.contentBg,
          }}
        >
          <Content
            style={{
              padding: 24,
              height: 'calc(100vh - 56px)',
              overflowY: 'auto',
              overflowX: 'hidden',
              position: 'relative',
            }}
          >
            {/* Aurora 极光渐变背景 */}
            <div className="aurora-bg" />
            <div style={{ position: 'relative', zIndex: 1 }}>
              <Outlet />
            </div>
          </Content>
        </Layout>
      </Layout>
    </Layout>
  )
}
