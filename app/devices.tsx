import { useEffect, useState } from "react"
import { View, Text, FlatList } from "react-native"
import { getDevices } from "../services/api"

export default function Devices() {

  const [data,setData] = useState([])

  useEffect(()=>{
    load()
  },[])

  async function load(){
    const res = await getDevices()
    setData(res)
  }

  return (
    <FlatList
      data={data}
      keyExtractor={(item:any)=>item.account.toString()}
      renderItem={({item}:any)=>(
        <View style={{padding:15,borderBottomWidth:1}}>
          <Text>Device: {item.device_name}</Text>
          <Text>User: {item.user}</Text>
          <Text>Wifi: {item.wifi_signal}</Text>
          <Text>Balance: {item.balance}</Text>
        </View>
      )}
    />
  )
}