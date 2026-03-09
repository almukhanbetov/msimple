import { Tabs } from "expo-router"
import { Ionicons } from "@expo/vector-icons"

export default function TabLayout() {

  return (

    <Tabs
      screenOptions={{

        headerShown:false,

        tabBarActiveTintColor:"#4f6ef7",

        tabBarItemStyle:{
          paddingVertical:10
        },

        tabBarStyle:{
          position:"absolute",
          height:80,
          borderRadius:22,
          marginHorizontal:16,
          bottom:14,
          paddingTop:8,
          paddingBottom:12,
          elevation:12,
          backgroundColor:"#ffffff"
        },

        tabBarLabelStyle:{
          fontSize:12,
          fontWeight:"600"
        }

      }}
    >

      <Tabs.Screen
        name="index"
        options={{
          title:"Dashboard",
          tabBarIcon:({color,size})=>(
            <Ionicons name="grid" size={26} color={color}/>
          )
        }}
      />

      <Tabs.Screen
        name="devices"
        options={{
          title:"Devices",
          tabBarIcon:({color,size})=>(
            <Ionicons name="hardware-chip" size={26} color={color}/>
          )
        }}
      />

      <Tabs.Screen
        name="finance"
        options={{
          title:"Finance",
          tabBarIcon:({color,size})=>(
            <Ionicons name="cash" size={26} color={color}/>
          )
        }}
      />

      <Tabs.Screen
        name="payments"
        options={{
          title:"Payments",
          tabBarIcon:({color,size})=>(
            <Ionicons name="card" size={26} color={color}/>
          )
        }}
      />

    </Tabs>

  )

}