import React, { useEffect, useState } from "react"
import {
  FlatList,
  StyleSheet,
  Text,
  View
} from "react-native"

import { SafeAreaView } from "react-native-safe-area-context"

import DeviceCard from "@/components/DeviceCard" 
import AppHeader from "@/components/AppHeader" 
import { getDevices } from "@/services/api" 

export default function DevicesScreen() {

  const [devices, setDevices] = useState<any[]>([])

  useEffect(() => {

    load()

    const timer = setInterval(load, 5000)

    return () => clearInterval(timer)

  }, [])

  async function load() {

    try{

      const data = await getDevices()

      setDevices(data)

    }catch(e){

      console.log("devices error", e)

    }

  }

  return (

    <SafeAreaView style={styles.safe}>

      <View style={styles.container}>

        <FlatList
          data={devices}
          keyExtractor={(item) => String(item.account)}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}

          ListHeaderComponent={

            <View>

              <AppHeader/>

              <Text style={styles.title}>
                Devices
              </Text>

              <Text style={styles.subtitle}>
                Live обновление каждые 5 секунд
              </Text>

            </View>

          }

          renderItem={({item}) => (
            <DeviceCard device={item}/>
          )}

          ItemSeparatorComponent={() => (
            <View style={{height:14}}/>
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
    flex:1
  },

  content:{
    paddingBottom:30
  },

  title:{
    fontSize:32,
    fontWeight:"900",
    color:"#0f172a",
    paddingHorizontal:18,
    marginTop:6
  },

  subtitle:{
    fontSize:13,
    color:"#6b7280",
    paddingHorizontal:18,
    marginTop:4,
    marginBottom:14
  }

})