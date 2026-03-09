import { View, Text, StyleSheet } from "react-native";
import { Link } from "expo-router";

export default function About() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Это экран About</Text>

      <Link href="/" style={styles.link}>
        Вернуться назад
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    alignItems:"center",
    justifyContent:"center"
  },
  text:{
    fontSize:24
  },
  link:{
    marginTop:20,
    color:"blue"
  }
});