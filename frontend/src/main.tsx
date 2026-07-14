import React from 'react'
import ReactDOM from 'react-dom/client'
import { ConfigProvider } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import { ruyiTheme } from './core/theme'
import App from './App'
import './index.css'
import './core/theme/animations.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ConfigProvider theme={ruyiTheme} locale={zhCN}>
      <App />
    </ConfigProvider>
  </React.StrictMode>,
)
