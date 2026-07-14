/**
 * 数字滚动动画 Hook
 *
 * 使用 requestAnimationFrame 实现从 0 到目标值的平滑滚动。
 * - easeOutCubic 缓动函数，先快后慢
 * - 支持格式化输出（千分位等）
 * - 尊重 prefers-reduced-motion
 */

import { useState, useEffect, useRef } from 'react'

interface UseCountUpOptions {
  /** 目标值 */
  endValue: number
  /** 动画时长 (ms)，默认 1500 */
  duration?: number
  /** 是否开启动画，默认 true */
  animate?: boolean
  /** 小数点位数 */
  decimals?: number
  /** 千分位分隔符 */
  separator?: string
  /** 前缀（如 ¥） */
  prefix?: string
  /** 后缀（如 %） */
  suffix?: string
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3)
}

function formatNumber(value: number, decimals: number, separator: string): string {
  const fixed = value.toFixed(decimals)
  const [intPart, decimalPart] = fixed.split('.')
  const formatted = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, separator)
  return decimalPart ? `${formatted}.${decimalPart}` : formatted
}

export function useCountUp({
  endValue,
  duration = 1500,
  animate = true,
  decimals = 0,
  separator = ',',
  prefix = '',
  suffix = '',
}: UseCountUpOptions): string {
  const [displayValue, setDisplayValue] = useState<string>(
    `${prefix}${formatNumber(0, decimals, separator)}${suffix}`
  )
  const frameRef = useRef<number>(0)
  const startTimeRef = useRef<number>(0)
  const startValueRef = useRef<number>(0)

  useEffect(() => {
    // 检测用户是否偏好减少动画
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (!animate || prefersReducedMotion) {
      setDisplayValue(
        `${prefix}${formatNumber(endValue, decimals, separator)}${suffix}`
      )
      return
    }

    // 重置
    startTimeRef.current = 0
    startValueRef.current = 0

    const animateFrame = (timestamp: number) => {
      if (!startTimeRef.current) {
        startTimeRef.current = timestamp
      }

      const elapsed = timestamp - startTimeRef.current
      const progress = Math.min(elapsed / duration, 1)
      const easedProgress = easeOutCubic(progress)
      const currentValue = startValueRef.current + (endValue - startValueRef.current) * easedProgress

      setDisplayValue(
        `${prefix}${formatNumber(currentValue, decimals, separator)}${suffix}`
      )

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animateFrame)
      }
    }

    frameRef.current = requestAnimationFrame(animateFrame)

    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current)
      }
    }
  }, [endValue, duration, animate, decimals, separator, prefix, suffix])

  return displayValue
}
