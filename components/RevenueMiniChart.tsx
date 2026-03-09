import React from "react"
import { Dimensions, StyleSheet, View } from "react-native"
import { LineChart } from "react-native-chart-kit"

const screenWidth = Dimensions.get("window").width

type Props = {
  values: number[]
}

export default function RevenueMiniChart({ values }: Props) {
  const safeValues = values.length ? values : [0, 0, 0, 0, 0]

  return (
    <View style={styles.wrap}>
      <LineChart
        data={{
          labels: ["", "", "", "", ""],
          datasets: [{ data: safeValues }],
        }}
        width={screenWidth - 64}
        height={140}
        withDots={false}
        withInnerLines={false}
        withOuterLines={false}
        withVerticalLabels={false}
        withHorizontalLabels={false}
        withShadow={false}
        bezier
        chartConfig={{
          backgroundGradientFrom: "#ffffff",
          backgroundGradientTo: "#ffffff",
          decimalPlaces: 0,
          color: (opacity = 1) => `rgba(79, 110, 247, ${opacity})`,
          labelColor: () => "#ffffff",
          propsForBackgroundLines: {
            strokeWidth: 0,
          },
        }}
        style={styles.chart}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  wrap: {
    marginTop: 8,
    borderRadius: 20,
    overflow: "hidden",
  },
  chart: {
    borderRadius: 20,
  },
})