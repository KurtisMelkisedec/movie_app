import { Stack } from "expo-router";
import "./global.css";
import { StatusBar } from "react-native";
import { AuthProvider } from "@/services/auth";
export default function RootLayout() {
  return (
    <AuthProvider>
    <Stack>
      
      <Stack.Screen
        name="(tabs)"
        options={{ headerShown: false }}
      ></Stack.Screen>
      <Stack.Screen
        name="movies/[id]"
        options={{ headerShown: false }}
      ></Stack.Screen>
    </Stack>
    </AuthProvider>
  );
}
