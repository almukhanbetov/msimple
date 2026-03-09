import { useEffect,useState } from "react"
import { FlatList,Text,View } from "react-native"
import { getPayments } from "../services/api"

export default function Payments(){

  const [data,setData] = useState([])

  useEffect(()=>{
    load()
  },[])

  async function load(){
    const res = await getPayments()
    setData(res)
  }

  return(
    <FlatList
      data={data}
      keyExtractor={(item:any,i)=>i.toString()}
      renderItem={({item}:any)=>(
        <View style={{padding:15}}>
          <Text>Account: {item.account}</Text>
          <Text>Sum: {item.sum}</Text>
          <Text>Date: {item.created}</Text>
        </View>
      )}
    />
  )
}