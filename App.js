import React, { useState } from "react";
import LoginScreen from "./screens/Login";
import HomePage from "./screens/Home";
import Meals from "./screens/Meals";
import { SafeAreaView } from "react-native-safe-area-context";
import './global.css';
import MealsDetails from "./screens/MealDetails";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState("login");

  return (
    <>
      <SafeAreaView className="flex-1">
        {/* {currentScreen === "login" ? (
        <LoginScreen onNavigate={() => setCurrentScreen("home")} />
      ) : (
        <HomePage onNavigate={() => setCurrentScreen("login")} />
      )} */}
        <Meals/>
        {/* <MealsDetails /> */}
      </SafeAreaView>
    </>
  );
}