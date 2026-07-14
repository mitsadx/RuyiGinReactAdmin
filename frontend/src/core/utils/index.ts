// 核心工具函数

/** 模拟网络延迟（Mock 模式用） */
export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/** 格式化数字，添加千分位分隔符 */
export function formatNumber(value: number, separator = ','): string {
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, separator)
}

/** 类名合并（简易版 clsx） */
export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ')
}
