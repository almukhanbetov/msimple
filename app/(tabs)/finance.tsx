import React, { useEffect, useState } from "react"
import {
  ScrollView,
  StyleSheet,
  Text,
  View
} from "react-native"

import { SafeAreaView } from "react-native-safe-area-context"

import AppHeader from "../../components/AppHeader"
import RevenueMiniChart from "../../components/RevenueMiniChart"
import { getDevices } from "../../services/api"

export default function FinanceScreen(){

  const [cash,setCash] = useState(0)
  const [card,setCard] = useState(0)
  const [history,setHistory] = useState<number[]>([0,0,0,0,0])

  useEffect(()=>{

    load()

    const timer = setInterval(load,5000)

    return ()=>clearInterval(timer)

  },[])

  async function load(){

    const devices = await getDevices()

    let cashSum = 0
    let cardSum = 0

    devices.forEach((d:any)=>{

      cashSum += Number(d.transactions_sum || 0)
      cardSum += Number(d.payments_sum || 0)

    })

    setCash(cashSum)
    setCard(cardSum)

    setHistory(prev => [...prev.slice(-4), cashSum + cardSum])

  }

  const total = cash + card

  return(

    <SafeAreaView style={styles.safe}>

      <ScrollView style={styles.container}>

        <AppHeader/>

        <Text style={styles.title}>
          Finance
        </Text>

        <View style={styles.card}>

          <Text style={styles.label}>
            💵 Наличные
          </Text>

          <Text style={[styles.value,{color:"#16a34a"}]}>
            {cash.toLocaleString()} ₸
          </Text>

        </View>

        <View style={styles.card}>

          <Text style={styles.label}>
            💳 Безнал
          </Text>

          <Text style={[styles.value,{color:"#2563eb"}]}>
            {card.toLocaleString()} ₸
          </Text>

        </View>

        <View style={styles.card}>

          <Text style={styles.label}>
            💎 Итого
          </Text>

          <Text style={[styles.value,{color:"#4f6ef7"}]}>
            {total.toLocaleString()} ₸
          </Text>

        </View>

        <View style={styles.chartCard}>

          <Text style={styles.chartTitle}>
            Динамика дохода
          </Text>

          <RevenueMiniChart values={history}/>

        </View>

      </ScrollView>

    </SafeAreaView>

  )

}

const styles = StyleSheet.create({

  safe:{
    flex:1,
    backgroundColor:"#f4f6fb"
  },

  container:{
    flex:1,
    paddingHorizontal:16
  },

  title:{
    fontSize:32,
    fontWeight:"900",
    color:"#0f172a",
    marginTop:6,
    marginBottom:14
  },

  card:{
    backgroundColor:"#fff",
    borderRadius:20,
    padding:20,
    marginBottom:12,
    elevation:3
  },

  label:{
    fontSize:14,
    color:"#6b7280",
    marginBottom:6
  },

  value:{
    fontSize:30,
    fontWeight:"900"
  },

  chartCard:{
    backgroundColor:"#fff",
    borderRadius:20,
    padding:18,
    marginTop:10,
    marginBottom:30,
    elevation:3
  },

  chartTitle:{
    fontSize:18,
    fontWeight:"800",
    marginBottom:8
  }

})