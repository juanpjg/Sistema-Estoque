import { Tabs } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { COLORS } from "../constants/colors";

export default function BottomRoutes() {
  return (
    <Tabs screenOptions={{
      headerStyle: { backgroundColor: COLORS.white },
      headerTintColor: COLORS.primaryDark,
      headerTitleStyle: { fontWeight: "700" },
      headerShadowVisible: false,
      tabBarActiveTintColor: COLORS.primaryDark,
      tabBarInactiveTintColor: COLORS.textSecondary,
      tabBarActiveBackgroundColor: COLORS.primaryLight,
      tabBarStyle: { borderTopColor: "#DBE8DF" },
      tabBarLabelStyle: { fontSize: 11, fontWeight: "600" },
    }}>
      <Tabs.Screen name="index" options={{ title: "Novo Produto", tabBarLabel: "Novo produto", tabBarIcon: ({color, size}) => <MaterialCommunityIcons name="package-variant-plus" color={color} size={size} /> }} />
      <Tabs.Screen name="saida" options={{ title: "Saída de Produto", tabBarLabel: "Saída", tabBarIcon: ({color, size}) => <MaterialCommunityIcons name="tray-arrow-up" color={color} size={size} /> }} />
      <Tabs.Screen name="estoque" options={{ title: "Controle de Estoque", tabBarLabel: "Estoque", tabBarIcon: ({color, size}) => <MaterialCommunityIcons name="warehouse" color={color} size={size} /> }} />
    </Tabs>
  );
}
