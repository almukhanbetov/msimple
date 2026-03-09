import React, { useEffect, useState } from "react"
import {
  FlatList,
  StyleSheet,
  Text,
  View
} from "react-native"

import { SafeAreaView } from "react-native-safe-area-context"

import AppHeader from "../../components/AppHeader"
import { getDevices } from "../../services/api"

export default function PaymentsScreen(){

  const [payments,setPayments] = useState<any[]>([])

  useEffect(()=>{

    load()

    const timer = setInterval(load,5000)

    return ()=>clearInterval(timer)

  },[])

  async function load(){

    const devices = await getDevices()

    const list:any[] = []

    devices.forEach((d:any)=>{

      list.push({
        id:`cash-${d.account}`,
        type:"cash",
        title:`Бокс ${d.account}`,
        sum:Number(d.transactions_sum || 0)
      })

      list.push({
        id:`card-${d.account}`,
        type:"card",
        title:`Бокс ${d.account}`,
        sum:Number(d.payments_sum || 0)
      })

    })

    setPayments(list)

  }

  return(

    <SafeAreaView style={styles.safe}>

      <View style={styles.container}>

        <FlatList
          data={payments}
          keyExtractor={(item)=>item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{paddingBottom:30}}

          ListHeaderComponent={

            <View>

              <AppHeader/>

              <Text style={styles.title}>
                Payments
              </Text>

            </View>

          }

          renderItem={({item})=>(

            <View style={styles.card}>

              <Text style={styles.type}>
                {item.type === "cash" ? "💵 Cash" : "💳 Card"}
              </Text>

              <Text style={styles.name}>
                {item.title}
              </Text>

              <Text style={styles.sum}>
                {item.sum.toLocaleString()} ₸
              </Text>

            </View>

          )}

        />

      </View>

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
    borderRadius:18,
    padding:18,
    marginBottom:12,
    elevation:3
  },

  type:{
    fontSize:13,
    color:"#6b7280"
  },

  name:{
    fontSize:16,
    fontWeight:"700",
    marginTop:6
  },

  sum:{
    fontSize:24,
    fontWeight:"900",
    marginTop:6
  }

})