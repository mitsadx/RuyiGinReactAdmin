/**
 * AuthLayout - 登录/注册等认证页面布局
 *
 * 居中容器，适合放置登录表单等。
 */

import React from 'react'
import { Outlet } from 'react-router-dom'

export default function AuthLayout() {
  return (
    <div style={{
      minHeight: '100vh', display: 'flex',
      alignItems: 'center', justifyContent: 'center',
      background: 'linear-gradient(135deg, #0A1628 0%, #1E3A5F 100%)',
    }}>
      <div style={{
        width: 400, padding: 40,
        background: 'rgba(255, 255, 255, 0.08)',
        backdropFilter: 'blur(24px)',
        borderRadius: 16,
        border: '1px solid rgba(255, 255, 255, 0.12)',
      }}>
        <Outlet />
      </div>
    </div>
  )
}
