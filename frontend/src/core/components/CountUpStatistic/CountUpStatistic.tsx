/**
 * 数字滚动统计组件
 *
 * 包装 Ant Design Statistic + useCountUp hook。
 * 自动检测是否包含非数字前缀/后缀，提取纯数字部分做动画。
 */

import { Statistic } from 'antd'
import type { StatisticProps } from 'antd'
import { useCountUp } from '../../hooks/useCountUp'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useState, useEffect, useRef } from 'react'

interface CountUpStatisticProps extends Omit<StatisticProps, 'value'> {
  value: number
  duration?: number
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

  useEffect(() => {
    const timer = setTimeout(() => setShouldAnimate(true), 100)
    return () => clearTimeout(timer)
  }, [])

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
