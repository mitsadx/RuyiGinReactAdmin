/**
 * 路由配置
 *
 * 定义所有应用路由。
 * 复制到新项目后，修改此文件即可定制页面路由和权限。
 */

import type { RouteObject } from 'react-router-dom'
import { Navigate } from 'react-router-dom'
import { MainLayout } from '@/core/layout'
import { lazy } from 'react'

// 业务模块页面 — 懒加载
const DashboardPage = lazy(() => import('@/modules/dashboard/pages/DashboardPage'))
const UserManagementPage = lazy(() => import('@/modules/system/pages/UserManagement'))
const RoleManagementPage = lazy(() => import('@/modules/system/pages/RoleManagement'))
const SystemConfigPage = lazy(() => import('@/modules/system/pages/SystemConfig'))
const ArticlesPage = lazy(() => import('@/modules/content/pages/Articles'))
const CommentsPage = lazy(() => import('@/modules/content/pages/Comments'))

export const appRoutes: RouteObject[] = [
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: 'dashboard', element: <DashboardPage /> },

      // 系统管理
      { path: 'system/users', element: <UserManagementPage /> },
      { path: 'system/roles', element: <RoleManagementPage /> },
      { path: 'system/config', element: <SystemConfigPage /> },
      { path: 'system/audit', element: <SystemConfigPage /> },

      // 内容管理
      { path: 'content/articles', element: <ArticlesPage /> },
      { path: 'content/comments', element: <CommentsPage /> },

      // 404
      { path: '*', element: <DashboardPage /> },
    ],
  },
]
