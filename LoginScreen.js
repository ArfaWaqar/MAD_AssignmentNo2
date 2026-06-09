import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebaseConfig";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
  if (!email || !password) {
    alert("Please fill all fields");
    return;
  }

  signInWithEmailAndPassword(auth, email.trim(), password.trim())
    .then(() => {
      navigation.replace("Home"); 
    })
    .catch((err) => {
      alert(err.message);
    });
};

  return (
    <View style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>CodeChamp.in</Text>
      </View>

      {/* Title */}
      <Text style={styles.title}>Welcome Back!</Text>
      <Text style={styles.subtitle}>Login to continue</Text>

      {/* Username */}
      <Text style={styles.label}>Username</Text>
      <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
      />

      {/* Password */}
      <Text style={styles.label}>Password</Text>
      <TextInput
        secureTextEntry
        style={styles.input}
        value={password}
        onChangeText={setPassword}
      />

      {/* Remember + Forgot */}
      <View style={styles.rowBetween}>
        <Text style={styles.smallText}>☐ Remember me</Text>

        <TouchableOpacity onPress={() => navigation.navigate("Forgot")}>
          <Text style={styles.smallText}>Forget password?</Text>
        </TouchableOpacity>
      </View>

      {/* Login Button */}
      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>
 
      {/* Footer */}
      <View style={styles.bottomRow}>
        <Text style={styles.smallText}>
          Don't have an account?{" "}
        </Text>

        <TouchableOpacity onPress={() => navigation.navigate("Signup")}>
          <Text style={styles.link}>Sign Up</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#18345D",
    paddingTop: 80,
    paddingHorizontal: 20,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  logo: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "bold",
  },

  
  title: {
    color: "#fff",
    fontSize: 29,
    fontWeight: "bold",
    marginTop: 40,
  },

  subtitle: {
    color: "#cbd5e1",
    marginBottom: 30,
    fontSize:19
  },

  label: {
    color: "#d1d5db",
    marginTop: 15,
    marginBottom: 5,
    fontSize:16
  },

  input: {
    backgroundColor: "#E5D9C8",
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 12,
  },

  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },

  smallText: {
    color: "#cbd5e1",
    fontSize: 16,
  },

  button: {
    backgroundColor: "#D2B48C",
    paddingVertical: 14,
    borderRadius: 25,
    alignItems: "center",
    marginTop: 30,
  },

  buttonText: {
    color: "#000",
    fontWeight: "bold",
    fontSize: 19,
  },

  bottomRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
  },

  link: {
    color: "#D2B48C",
    fontWeight: "bold",
  },
});