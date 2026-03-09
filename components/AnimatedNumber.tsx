import React, { useEffect, useRef, useState } from "react"
import { Animated, TextStyle } from "react-native"

type Props = {
  value: number
  duration?: number
  style?: TextStyle | TextStyle[]
  suffix?: string
}

function formatMoney(value: number) {
  return new Intl.NumberFormat("ru-RU").format(Math.round(value))
}

export default function AnimatedNumber({
  value,
  duration = 700,
  style,
  suffix = "",
}: Props) {
  const animated = useRef(new Animated.Value(0)).current
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    const id = animated.addListener(({ value }) => {
      setDisplayValue(value)
    })

    Animated.timing(animated, {
      toValue: value,
      duration,
      useNativeDriver: false,
    }).start()

    return () => {
      animated.removeListener(id)
    }
  }, [animated, duration, value])

  return <Animated.Text style={style}>{formatMoney(displayValue)}{suffix}</Animated.Text>
}