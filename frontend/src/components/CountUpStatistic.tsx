/**
 * 数字滚动统计组件
 *
 * 包装 Ant Design Statistic + useCountUp hook。
 * 自动检测是否包含非数字前缀/后缀，提取纯数字部分做动画。
 *
 * 用法:
 * <CountUpStatistic
 *   value={12846}
 *   prefix="¥ "
 *   valueStyle={{ fontSize: 28, fontWeight: 700 }}
 * />
 */

import { Statistic } from 'antd'
import type { StatisticProps } from 'antd'
import { useCountUp } from '../hooks/useCountUp'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useState, useEffect, useRef } from 'react'

interface CountUpStatisticProps extends Omit<StatisticProps, 'value'> {
  /** 目标数值 */
  value: number
  /** 动画时长 (ms)，默认 1500 */
  duration?: number
  /** 是否在 value 变化时重新播放动画，默认 true */
  animate?: boolean
}

export default function CountUpStatistic({
  value,
  duration = 1500,
  animate = true,
  prefix,
  suffix,
  ...restProps
}: CountUpStatisticProps) {
  const reducedMotion = useReducedMotion()
  const [shouldAnimate, setShouldAnimate] = useState(false)
  const prevValueRef = useRef(value)

  // 延迟触发动画，确保组件已挂载
  useEffect(() => {
    const timer = setTimeout(() => setShouldAnimate(true), 100)
    return () => clearTimeout(timer)
  }, [])

  // value 变化时重新触发
  useEffect(() => {
    if (prevValueRef.current !== value) {
      prevValueRef.current = value
      setShouldAnimate(false)
      requestAnimationFrame(() => setShouldAnimate(true))
    }
  }, [value])

  const displayValue = useCountUp({
    endValue: value,
    duration: reducedMotion ? 0 : duration,
    animate: shouldAnimate && animate,
    decimals: 0,
    separator: ',',
    prefix: '',
    suffix: '',
  })

  return (
    <Statistic
      value={displayValue}
      prefix={prefix}
      suffix={suffix}
      {...restProps}
    />
  )
}
