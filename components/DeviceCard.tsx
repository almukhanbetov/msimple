import React from "react"
import { View, Text, StyleSheet } from "react-native"

type Device = {
  account: number
  device_name?: string
  user?: string
  wifi_signal: number
  transactions_count?: number
  transactions_sum?: number
  payments_count?: number
  payments_sum?: number
  balance: number
}

type Props = {
  device: Device
}

function formatMoney(value: number) {
  return new Intl.NumberFormat("ru-RU").format(Math.round(value))
}

function formatDeviceName(device: Device) {
  if (device.device_name && device.device_name.trim()) return device.device_name
  return `Бокс ${device.account}`
}

export default function DeviceCard({ device }: Props) {
  const online = device.wifi_signal > -60

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={{ flex: 1, paddingRight: 12 }}>
          <Text style={styles.name}>{formatDeviceName(device)}</Text>
          <Text style={styles.idText}>ID: {device.account}</Text>
        </View>

        <View style={[styles.badge, online ? styles.badgeOnline : styles.badgeOffline]}>
          <View style={[styles.dot, online ? styles.dotOnline : styles.dotOffline]} />
          <Text style={[styles.badgeText, online ? styles.textOnline : styles.textOffline]}>
            {online ? "ONLINE" : "OFFLINE"}
          </Text>
        </View>
      </View>

      <Text style={styles.balance}>{formatMoney(device.balance)} ₸</Text>

      <View style={styles.divider} />

      <View style={styles.infoRow}>
        <Text style={styles.label}>📶 Сигнал</Text>
        <Text style={[styles.value, online ? styles.signalGood : styles.signalBad]}>
          {device.wifi_signal} dBm
        </Text>
      </View>

      <View style={styles.infoRow}>
        <Text style={styles.label}>💵 Наличные</Text>
        <Text style={styles.value}>
          {formatMoney(Number(device.transactions_sum || 0))} ₸
        </Text>
      </View>

      <View style={styles.infoRow}>
        <Text style={styles.label}>💳 Безнал</Text>
        <Text style={styles.value}>
          {formatMoney(Number(device.payments_sum || 0))} ₸
        </Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    marginHorizontal: 16,
    borderRadius: 24,
    padding: 18,
    shadowColor: "#111827",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
    elevation: 3,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },
  name: {
    fontSize: 20,
    fontWeight: "900",
    color: "#101828",
  },
  idText: {
    marginTop: 4,
    fontSize: 13,
    color: "#98a2b3",
    fontWeight: "600",
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 14,
  },
  badgeOnline: {
    backgroundColor: "#ecfdf3",
  },
  badgeOffline: {
    backgroundColor: "#fef3f2",
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 999,
    marginRight: 8,
  },
  dotOnline: {
    backgroundColor: "#16a34a",
  },
  dotOffline: {
    backgroundColor: "#ef4444",
  },
  badgeText: {
    fontWeight: "800",
    fontSize: 12,
  },
  textOnline: {
    color: "#16a34a",
  },
  textOffline: {
    color: "#ef4444",
  },
  balance: {
    marginTop: 18,
    fontSize: 28,
    fontWeight: "900",
    color: "#101828",
    letterSpacing: -0.8,
  },
  divider: {
    height: 1,
    backgroundColor: "#eef2f7",
    marginVertical: 18,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 8,
  },
  label: {
    fontSize: 15,
    color: "#667085",
    fontWeight: "600",
  },
  value: {
    fontSize: 16,
    color: "#111827",
    fontWeight: "800",
  },
  signalGood: {
    color: "#10b981",
  },
  signalBad: {
    color: "#ef4444",
  },
})