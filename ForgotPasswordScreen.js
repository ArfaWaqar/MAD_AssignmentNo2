import React, { useState } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
  Alert,
} from "react-native";

import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../../firebaseConfig";
import { globalStyles } from "../styles/globalStyles";

export default function ForgotPasswordScreen({ navigation }) {
  const [email, setEmail] = useState("");

  // 🔹 RESET PASSWORD FUNCTION
  const resetPassword = async () => {
    if (!email.trim()) {
      Alert.alert("Error", "Please enter your email");
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email);

      Alert.alert(
        "Success",
        "Password reset email sent. Please check your inbox."
      );

      // 🔥 Navigate back to Login screen
      navigation.navigate("Login");

    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  return (
    <View style={globalStyles.container}>

      <Text style={globalStyles.logo}>CodeChamp.in</Text>

      <Text style={styles.heading}>Forgot Password?</Text>

      {/* EMAIL INPUT */}
      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your email"
        placeholderTextColor="#999"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      {/* RESET BUTTON */}
      <TouchableOpacity
        style={globalStyles.button}
        onPress={resetPassword}
      >
        <Text style={globalStyles.buttonText}>
          Send Reset Email
        </Text>
      </TouchableOpacity>

    </View>
  );
}

// 🔹 SCREEN-ONLY STYLES
const styles = StyleSheet.create({
  heading: {
    fontSize: 27,
    color: "white",
    marginBottom: 30,
    marginTop: 50,
    alignSelf: "flex-start",
  },

  label: {
    color: "white",
    fontSize: 16,
    marginBottom: 6,
    alignSelf: "flex-start",
  },

  input: {
    width: "100%",
    backgroundColor: "#d9d1c7",
    padding: 15,
    borderRadius: 30,
    marginBottom: 20,
  },
});