/**
 * 应用全局配置
 *
 * 复制到新项目后，修改此文件即可定制品牌信息。
 */

export const appConfig = {
  /** 应用标题 */
  title: '如意管理后台',

  /** 管理后台简称（显示在 Logo 图标中） */
  shortName: '如',

  /** 副标题 / 标语 */
  subtitle: 'Ruyi Admin',

  /** 默认语言 */
  locale: 'zh-CN' as const,

  /** API 基础路径 */
  apiBaseUrl: '/api',

  /** 是否启用 Mock 模式 */
  mockEnabled: true,
}
