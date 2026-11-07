import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function StackRoutes() {
  return <><StatusBar style="dark" /><Stack><Stack.Screen name="(tabs)" options={{ headerShown: false }} /></Stack></>;
}
