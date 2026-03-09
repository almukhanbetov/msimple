import React, { useEffect, useRef } from "react"
import { Animated, StyleSheet, View } from "react-native"

type Props = {
  color?: string
  active?: boolean
}

export default function PulseDot({ color = "#16a34a", active = true }: Props) {
  const scale = useRef(new Animated.Value(1)).current
  const opacity = useRef(new Animated.Value(0.6)).current

  useEffect(() => {
    if (!active) return

    const loop = Animated.loop(
      Animated.parallel([
        Animated.sequence([
          Animated.timing(scale, {
            toValue: 1.9,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(scale, {
            toValue: 1,
            duration: 0,
            useNativeDriver: true,
          }),
        ]),
        Animated.sequence([
          Animated.timing(opacity, {
            toValue: 0,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(opacity, {
            toValue: 0.6,
            duration: 0,
            useNativeDriver: true,
          }),
        ]),
      ])
    )

    loop.start()
    return () => loop.stop()
  }, [active, opacity, scale])

  return (
    <View style={styles.wrap}>
      {active && (
        <Animated.View
          style={[
            styles.pulse,
            {
              backgroundColor: color,
              opacity,
              transform: [{ scale }],
            },
          ]}
        />
      )}
      <View style={[styles.dot, { backgroundColor: color }]} />
    </View>
  )
}

const styles = StyleSheet.create({
  wrap: {
    width: 14,
    height: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  pulse: {
    position: "absolute",
    width: 14,
    height: 14,
    borderRadius: 999,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 999,
  },
})