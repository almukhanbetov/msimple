import React from "react"
import { StyleSheet, Text, View } from "react-native"
import { LinearGradient } from "expo-linear-gradient"
import AnimatedNumber from "./AnimatedNumber"

type Props = {
  item: {
    title: string
    value: number
    icon: string
    colors: string[]
    accent: string
  }
}

export default function StatCard({ item }: Props) {
  return (
    <LinearGradient
      colors={item.colors as [string, string]}
      style={styles.card}
    >
      <View style={styles.glassOverlay} />

      <Text style={styles.title}>
        {item.icon} {item.title}
      </Text>

      <AnimatedNumber
        value={item.value}
        suffix=" ₸"
        style={[styles.value, { color: item.accent }]}
      />

      <View style={[styles.line, { backgroundColor: item.accent }]} />
    </LinearGradient>
  )
}

const styles = StyleSheet.create({
  card: {
    minHeight: 142,
    borderRadius: 24,
    paddingHorizontal: 18,
    paddingVertical: 18,
    justifyContent: "space-between",
    overflow: "hidden",
    shadowColor: "#111827",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 18,
    elevation: 4,
  },
  glassOverlay: {
    position: "absolute",
    top: -20,
    right: -10,
    width: 120,
    height: 120,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.28)",
  },
  title: {
    fontSize: 16,
    color: "#667085",
    fontWeight: "800",
  },
  value: {
    fontSize: 32,
    fontWeight: "900",
    letterSpacing: -0.8,
  },
  line: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 4,
  },
})