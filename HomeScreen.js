import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
} from "react-native";

import { auth } from "../../firebaseConfig";

export default function HomeScreen() {
  const [userEmail, setUserEmail] = useState("");

  useEffect(() => {
    const user = auth.currentUser;
    if (user) {
      setUserEmail(user.email);
    }
  }, []);

  return (
    <View style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>CodeChamp.in</Text>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.title}>
          Hi {userEmail} 👋
        </Text>

        <Text style={styles.paragraph}>
          Welcome to CodeChamp Academy! 🚀{"\n\n"}
          We are here to help you learn coding in the easiest and most practical way.
          In our academy, we teach Web Development, App Development, Data Structures,
          and many more modern technologies to help you become a skilled developer.
          
          {"\n\n"}Keep learning, keep building, and become a Code Champion!
        </Text>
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
    marginBottom: 50,
  },

  logo: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "bold",
  },

  content: {
    flex: 1,
    justifyContent: "center",
  },

  title: {
    position: "absolute",
    top: 50,
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 30,
  },

  paragraph: {
    position: "absolute",
    top: 110,
    color: "#d1d5db",
    fontSize: 16,
    lineHeight: 22,
  },
});