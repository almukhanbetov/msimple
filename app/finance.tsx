import { useEffect, useState } from "react"
import { View, Text } from "react-native"
import { getFinance } from "../services/api"

export default function Finance(){

  const [data,setData] = useState<any>(null)

  useEffect(()=>{
    load()
  },[])

  async function load(){
    const res = await getFinance()
    setData(res)
  }

  if(!data) return <Text>Loading...</Text>

  return(
    <View style={{padding:20}}>
      <Text>Devices: {data.devices}</Text>
      <Text>Transactions: {data.transactions}</Text>
      <Text>Revenue: {data.revenue}</Text>
    </View>
  )
}