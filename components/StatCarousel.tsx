import React, { useMemo, useRef, useState } from "react"
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Animated,
  NativeScrollEvent,
  NativeSyntheticEvent,
} from "react-native"
import StatCard from "./StartCard"

const { width } = Dimensions.get("window")

const CARD_WIDTH = width * 0.72
const SPACING = 14
const SIDE_PADDING = 16

type StatItem = {
  id: string
  title: string
  value: number
  icon: string
  colors: string[]
  accent: string
}

type Props = {
  data: StatItem[]
}

export default function StatCarousel({ data }: Props) {
  const scrollX = useRef(new Animated.Value(0)).current
  const [activeIndex, setActiveIndex] = useState(0)

  const snapInterval = CARD_WIDTH + SPACING

  function onMomentumEnd(e: NativeSyntheticEvent<NativeScrollEvent>) {
    const x = e.nativeEvent.contentOffset.x
    const index = Math.round(x / snapInterval)
    setActiveIndex(index)
  }

  const dots = useMemo(
    () =>
      data.map((_, index) => {
        const inputRange = [
          (index - 1) * snapInterval,
          index * snapInterval,
          (index + 1) * snapInterval,
        ]

        const scale = scrollX.interpolate({
          inputRange,
          outputRange: [0.9, 1.15, 0.9],
          extrapolate: "clamp",
        })

        const opacity = scrollX.interpolate({
          inputRange,
          outputRange: [0.35, 1, 0.35],
          extrapolate: "clamp",
        })

        return { scale, opacity }
      }),
    [data, scrollX, snapInterval]
  )

  return (
    <View style={styles.wrapper}>
      <Animated.ScrollView
        horizontal
        pagingEnabled={false}
        snapToInterval={snapInterval}
        decelerationRate="fast"
        snapToAlignment="start"
        showsHorizontalScrollIndicator
        scrollEventThrottle={16}
        contentContainerStyle={styles.scrollContent}
        onMomentumScrollEnd={onMomentumEnd}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false }
        )}
      >
        {data.map((item, index) => {
          const inputRange = [
            (index - 1) * snapInterval,
            index * snapInterval,
            (index + 1) * snapInterval,
          ]

          const translateY = scrollX.interpolate({
            inputRange,
            outputRange: [8, 0, 8],
            extrapolate: "clamp",
          })

          const scale = scrollX.interpolate({
            inputRange,
            outputRange: [0.96, 1, 0.96],
            extrapolate: "clamp",
          })

          return (
            <Animated.View
              key={item.id}
              style={[
                styles.cardWrap,
                {
                  transform: [{ translateY }, { scale }],
                },
              ]}
            >
              <StatCard item={item} />
            </Animated.View>
          )
        })}
      </Animated.ScrollView>

      <View style={styles.hintRow}>
        <Text style={styles.hintText}>Проведите влево / вправо</Text>
      </View>

      <View style={styles.pagination}>
        {dots.map((dot, index) => (
          <Animated.View
            key={index}
            style={[
              styles.dot,
              {
                opacity: dot.opacity,
                transform: [{ scale: dot.scale }],
                backgroundColor: index === activeIndex ? "#4f6ef7" : "#cfd6e4",
              },
            ]}
          />
        ))}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 8,
  },
  scrollContent: {
    paddingLeft: SIDE_PADDING,
    paddingRight: SIDE_PADDING - 2,
  },
  cardWrap: {
    width: CARD_WIDTH,
    marginRight: SPACING,
  },
  hintRow: {
    paddingHorizontal: 16,
    marginTop: 8,
    alignItems: "flex-start",
  },
  hintText: {
    fontSize: 12,
    color: "#7b8698",
    fontWeight: "600",
  },
  pagination: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
    marginBottom: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 999,
    marginHorizontal: 4,
  },
})