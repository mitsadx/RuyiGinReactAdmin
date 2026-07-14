import { Suspense } from 'react'
import { BrowserRouter, useRoutes } from 'react-router-dom'
import { Spin } from 'antd'
import { appRoutes } from './config/routes'

/** 路由渲染组件（支持 useRoutes 方式） */
function AppRoutes() {
  return useRoutes(appRoutes)
}

export default function App() {
  return (
    <BrowserRouter>
      <Suspense
        fallback={
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            height: '100vh', background: '#0A1628',
          }}>
            <Spin size="large" />
          </div>
        }
      >
        <AppRoutes />
      </Suspense>
    </BrowserRouter>
  )
}
