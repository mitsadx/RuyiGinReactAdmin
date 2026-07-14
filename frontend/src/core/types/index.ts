// 框架级类型定义

/** 分页请求参数 */
export interface PaginationParams {
  page: number
  pageSize: number
}

/** 分页响应 */
export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
}

/** API 响应包装 */
export interface ApiResponse<T = unknown> {
  code: number
  message: string
  data: T
}

/** 菜单项配置 */
export interface MenuConfig {
  key: string
  label: string
  icon?: string
  children?: MenuConfig[]
  authority?: string
}

/** 路由元信息 */
export interface RouteMeta {
  title: string
  icon?: string
  authority?: string
  hideInMenu?: boolean
}
