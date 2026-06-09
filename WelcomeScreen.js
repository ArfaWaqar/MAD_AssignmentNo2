import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
} from "react-native";

export default function WelcomeScreen({ navigation }) {
  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.logo}>CodeChamp.in</Text>
      </View>

      <Image
        source={require("../../assets/logo.png")} 
        style={styles.image}
        resizeMode="contain"
      />

      <Text style={styles.title}>Hello , Welcome !</Text>

      <Text style={styles.subtitle}>
        Welcome to codeChamp.in Top platform{"\n"}to coders
      </Text>

     
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Login")}
      >
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Signup")}
      >
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>

      <TouchableOpacity
      style={styles.button}
      onPress={()=>navigation.navigate("WriteNote")}
      > 
      <Text style={styles.buttonText}>WriteNote</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#18345D",
    alignItems: "center",
    paddingTop: 80,
  },

  header: {
    width: "90%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },

  logo: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "bold",
  },

  

  image: {
    width: 320,
    height: 300,
    marginVertical: 20,
  },

  title: {
    color: "#fff",
    fontSize: 29,
    fontWeight: "bold",
    marginTop: 10,
  },

  subtitle: {
    color: "#d1d5db",
    fontSize: 19,
    textAlign: "center",
    marginVertical: 10,
  },

  button: {
    width: "80%",
    backgroundColor: "#D2B48C",
    paddingVertical: 14,
    borderRadius: 25,
    marginTop: 15,
    alignItems: "center",
  },

  buttonText: {
    color: "#000",
    fontSize: 19,
    fontWeight: "bold",
  },
});