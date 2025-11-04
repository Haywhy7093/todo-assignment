
import React, { useEffect, useState } from "react";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native";
import { TailwindProvider } from "nativewind";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Home from "./src/screens/Home";

export type Theme = "light" | "dark";

export const ThemeContext = React.createContext({
  theme: "dark" as Theme,
  toggle: () => {}
});

export default function App() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    (async () => {
      try {
        const t = await AsyncStorage.getItem("@theme");
        if (t === "light" || t === "dark") setTheme(t);
      } catch (e) {
        console.warn("Failed to load theme", e);
      }
    })();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem("@theme", theme).catch(() => {});
  }, [theme]);

  const toggle = () => setTheme((s) => (s === "dark" ? "light" : "dark"));

  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      <TailwindProvider>
        <SafeAreaView className={theme === "dark" ? "flex-1 bg-[#0f1724]" : "flex-1 bg-white"}>
          <StatusBar style={theme === "dark" ? "light" : "dark"} />
          <Home />
        </SafeAreaView>
      </TailwindProvider>
    </ThemeContext.Provider>
  );
}
