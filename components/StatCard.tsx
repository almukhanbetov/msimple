import React from "react"
import { StyleSheet, Text } from "react-native"
import { LinearGradient } from "expo-linear-gradient"
import AnimatedNumber from "./AnimatedNumber"

export type StatItem = {
  id: string
  title: string
  value: number
  icon: string
  colors: string[]
  accent: string
}

type Props = {
  item: StatItem
}

export default function StatCard({ item }: Props) {

  return (

    <LinearGradient
      colors={item.colors as [string, string]}
      style={styles.card}
    >

      <Text style={styles.title}>
        {item.icon} {item.title}
      </Text>

      <AnimatedNumber
        value={item.value}
        suffix=" ₸"
        style={[styles.value, { color: item.accent }]}
      />

      <Text style={[styles.line, { backgroundColor: item.accent }]} />

    </LinearGradient>

  )

}

const styles = StyleSheet.create({

  card:{
    minHeight:140,
    borderRadius:22,
    padding:18,
    justifyContent:"space-between"
  },

  title:{
    fontSize:16,
    color:"#667085",
    fontWeight:"700"
  },

  value:{
    fontSize:32,
    fontWeight:"900"
  },

  line:{
    height:4,
    borderRadius:2
  }

})