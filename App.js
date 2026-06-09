import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import WelcomeScreen from "./frontend/screens/WelcomeScreen";
import LoginScreen from "./frontend/screens/LoginScreen";
import SignupScreen from "./frontend/screens/SignupScreen";
import ForgotPasswordScreen from "./frontend/screens/ForgotPasswordScreen";
import HomeScreen from "./frontend/screens/HomeScreen";
import NotesScreen from "./frontend/screens/NotesScreen"



const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Signup" component={SignupScreen} />
        <Stack.Screen name="Forgot" component={ForgotPasswordScreen} />
        <Stack.Screen name="WriteNote" component={NotesScreen}/>
        </Stack.Navigator>
    </NavigationContainer>
  );
}