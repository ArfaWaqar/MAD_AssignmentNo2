import React, { useState } from "react";
  import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebaseConfig";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function SignUpScreen({ navigation }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");


const handleSignup = () => {
  if (!name || !email || !password || !phone) {
    alert("Please fill all fields");
    return;
  }

  // ✅ PHONE VALIDATION (Pakistan format: 03XXXXXXXXX)
  const phoneRegex = /^03[0-9]{9}$/;

  if (!phoneRegex.test(phone)) {
    alert("Enter a valid phone number (03XXXXXXXXX)");
    return;
  }

  createUserWithEmailAndPassword(auth, email.trim(), password.trim())
    .then(() => {
      alert("Account Created Successfully");
      navigation.navigate("Login");
    })
    .catch((err) => {
      alert(err.message);
    });
};
  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.logo}>CodeChamp.in</Text>
      </View>

      <Text style={styles.title}>Create Account Now!</Text>

      <Text style={styles.label}>Full Name</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
      />

      
      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
      />

      <Text style={styles.label}>Password</Text>
      <TextInput
        secureTextEntry
        style={styles.input}
        value={password}
        onChangeText={setPassword}
      />

      
      <Text style={styles.label}>Phone No</Text>
      <TextInput
        style={styles.input}
        value={phone}
        onChangeText={setPhone}
        keyboardType="numeric"
      />

      
      <TouchableOpacity style={styles.button} onPress={handleSignup}>
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#18345D",
    paddingTop: 50,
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
    marginBottom: 30,
  },

  label: {
    color: "#d1d5db",
    marginBottom: 5,
    marginTop: 10,
    fontSize:16
  },

  input: {
    backgroundColor: "#E5D9C8",
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 12,
  },

  button: {
    backgroundColor: "#D2B48C",
    paddingVertical: 14,
    borderRadius: 25,
    alignItems: "center",
    marginTop: 40,
  },

  buttonText: {
    color: "#000",
    fontWeight: "bold",
    fontSize: 19,
  },
});