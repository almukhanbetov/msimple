import React from "react"
import { StyleSheet } from "react-native"
import { LinearGradient } from "expo-linear-gradient"

export default function GradientBackground({children}:any){

  return(

    <LinearGradient
      colors={["#eef2ff","#f8fafc","#ffffff"]}
      style={styles.bg}
    >

      {children}

    </LinearGradient>

  )

}

const styles = StyleSheet.create({

  bg:{
    flex:1
  }

})