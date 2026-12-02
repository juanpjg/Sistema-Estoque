import { NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { AuthProvider } from "./context/AuthContext";
import { EstoqueProvider } from "./context/EstoqueContext";
import StackRoutes from "./routes/StackRoutes";

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <EstoqueProvider>
          <StatusBar style="dark" />
          <NavigationContainer>
            <StackRoutes />
          </NavigationContainer>
        </EstoqueProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
