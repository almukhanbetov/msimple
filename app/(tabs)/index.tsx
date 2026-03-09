import React, { useEffect, useMemo, useRef, useState } from "react"
import {
  Animated,
  FlatList,
  StyleSheet,
  Text,
  View
} from "react-native"

import { SafeAreaView } from "react-native-safe-area-context"
import GradientBackground from "../../components/GradientBackground"

import StatCarousel from "@/components/StatCarousel" 
import DeviceCard from "@/components/DeviceCard" 
import RevenueMiniChart from "@/components/RevenueMiniChart" 
import { getDevices } from "@/services/api" 
import AppHeader from "@/components/AppHeader" 

type Device = {
  account: number
  device_name?: string
  wifi_signal: number
  transactions_sum?: number
  payments_sum?: number
  balance: number
}

export default function Dashboard() {

  const [devices, setDevices] = useState<Device[]>([])
  const [cash, setCash] = useState(0)
  const [card, setCard] = useState(0)
  const [history, setHistory] = useState<number[]>([0,0,0,0,0])

  const fadeAnim = useRef(new Animated.Value(0)).current

  useEffect(() => {

    load()

    const timer = setInterval(load, 5000)

    return () => clearInterval(timer)

  }, [])

  async function load(){

    try{

      const data:Device[] = await getDevices()

      setDevices(data)

      let cashSum = 0
      let cardSum = 0

      data.forEach(d=>{
        cashSum += Number(d.transactions_sum || 0)
        cardSum += Number(d.payments_sum || 0)
      })

      setCash(cashSum)
      setCard(cardSum)

      const total = cashSum + cardSum

      setHistory(prev => [...prev.slice(-4), total])

      Animated.timing(fadeAnim,{
        toValue:1,
        duration:400,
        useNativeDriver:true
      }).start()

    }catch(e){
      console.log("Dashboard load error",e)
    }

  }

  const total = cash + card

  const statsData = useMemo(()=>[

    {
      id:"cash",
      title:"Наличные",
      value:cash,
      icon:"💵",
      colors:["#ecfdf3","#ffffff"],
      accent:"#16a34a"
    },

    {
      id:"card",
      title:"Безнал",
      value:card,
      icon:"💳",
      colors:["#eef4ff","#ffffff"],
      accent:"#2563eb"
    },

    {
      id:"total",
      title:"Итого",
      value:total,
      icon:"💎",
      colors:["#eef2ff","#ffffff"],
      accent:"#4f6ef7"
    }

  ],[cash,card,total])


  return (

    <SafeAreaView style={styles.safe}>

      <Animated.View style={[styles.container,{opacity:fadeAnim}]}>

        <FlatList
          data={devices}
          keyExtractor={(item)=>String(item.account)}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}

          ListHeaderComponent={

            <View>
                <AppHeader/>
              <Text style={styles.title}>
                Dashboard
              </Text>

              <StatCarousel data={statsData} />

              <View style={styles.chartCard}>

                <Text style={styles.chartTitle}>
                  Live график дохода
                </Text>

                <RevenueMiniChart values={history} />

              </View>

              <View style={styles.headerRow}>

                <Text style={styles.sectionTitle}>
                  Устройства
                </Text>

                <Text style={styles.sectionSubTitle}>
                  Live обновление каждые 5 секунд
                </Text>

              </View>

            </View>

          }

          renderItem={({item}) => (
            <DeviceCard device={item}/>
          )}

          ItemSeparatorComponent={() => (
            <View style={{height:14}}/>
          )}

        />

      </Animated.View>

    </SafeAreaView>

  )

}

const styles = StyleSheet.create({

  safe:{
    flex:1,
    backgroundColor:"#f4f6fb"
  },

  container:{
    flex:1
  },

  content:{
    paddingBottom:30
  },

  title:{
    fontSize:34,
    fontWeight:"900",
    color:"#0f172a",
    paddingHorizontal:18,
    marginTop:6,
    marginBottom:14
  },

  chartCard:{
    backgroundColor:"rgba(255,255,255,0.85)",
    marginHorizontal:16,
    marginTop:8,
    borderRadius:24,
    padding:18,

    shadowColor:"#111827",
    shadowOffset:{width:0,height:8},
    shadowOpacity:0.06,
    shadowRadius:16,
    elevation:3
  },

  chartTitle:{
    fontSize:18,
    fontWeight:"800",
    color:"#111827",
    marginBottom:8
  },

  headerRow:{
    paddingHorizontal:16,
    marginTop:16,
    marginBottom:12
  },

  sectionTitle:{
    fontSize:22,
    fontWeight:"900",
    color:"#111827"
  },

  sectionSubTitle:{
    marginTop:4,
    fontSize:13,
    color:"#6b7280",
    fontWeight:"600"
  }

})