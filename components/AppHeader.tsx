import { BlurView } from "expo-blur"
import React from "react"
import { Image, StyleSheet, Text, View } from "react-native"

export default function AppHeader() {
  return (
    <View style={styles.container}>
      <BlurView 
            intensity={50} 
            tint="light" 
            style={
                styles.blur
            }
       >
        <View style={styles.row}>

          <View style={styles.profile}>
            <Image
              source={{ uri: `https://api.smart24.kz/uploads/agent.png` }}
              style={styles.avatar}
            />
            <View>
              <Text style={styles.name}>
                Асет
              </Text>

              <Text style={styles.phone}>
                8707****** 
              </Text>
            </View>
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>ASET</Text>
          </View>
        </View>
      </BlurView>

    </View>

  )
}

const styles = StyleSheet.create({

  container:{
    paddingHorizontal:16,
    marginTop:4,
    marginBottom:8
  },

  blur:{
    borderRadius:24,
    padding:18,
    overflow:"hidden"
  },

  row:{
    flexDirection:"row",
    alignItems:"center",
    justifyContent:"space-between"
  },

  profile:{
    flexDirection:"row",
    alignItems:"center"
  },

  avatar:{
    width:46,
    height:46,
    borderRadius:23,
    marginRight:12
  },

  name:{
    fontSize:18,
    fontWeight:"800",
    color:"#111827"
  },

  phone:{
    fontSize:13,
    color:"#6b7280"
  },

  badge:{
    backgroundColor:"#4f6ef7",
    paddingHorizontal:12,
    paddingVertical:6,
    borderRadius:12
  },

  badgeText:{
    color:"#fff",
    fontWeight:"700"
  }

})