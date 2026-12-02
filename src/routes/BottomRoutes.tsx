import { MaterialCommunityIcons } from "@expo/vector-icons";
import { createBottomTabNavigator, type BottomTabNavigationOptions } from "@react-navigation/bottom-tabs";

import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useAuth } from "../context/AuthContext";
import { COLORS } from "../global/colors";
import ControleEstoque from "../pages/ControleEstoque";
import NovoProduto from "../pages/NovoProduto";
import SaidaProduto from "../pages/SaidaProduto";
import { alturaBarra, styles } from "./bottom/styles";

type BottomParamList = {
  Cadastro: undefined;
  Estoque: undefined;
  Saida: undefined;
};

const Tabs = createBottomTabNavigator<BottomParamList>();

function aba(title: string, icon: keyof typeof MaterialCommunityIcons.glyphMap): BottomTabNavigationOptions {
  return {
    title,
    tabBarIcon: ({ color, size }) => <MaterialCommunityIcons aria-hidden name={icon} color={color} size={size} />,
  };
}

export default function BottomRoutes() {
  const { autenticado } = useAuth();
  const { bottom } = useSafeAreaInsets();
  if (!autenticado) return null;

  return (
    <Tabs.Navigator
      initialRouteName="Cadastro"
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.primaryDark,
        tabBarInactiveTintColor: COLORS.textSecondary,
        tabBarActiveBackgroundColor: COLORS.primaryLight,
        tabBarStyle: [styles.tabBar, alturaBarra(bottom)],
        tabBarLabelStyle: styles.tabLabel,
      }}
    >
      <Tabs.Screen name="Cadastro" component={NovoProduto} options={aba("Cadastro", "package-variant-plus")} />
      <Tabs.Screen name="Estoque" component={ControleEstoque} options={aba("Estoque", "warehouse")} />
      <Tabs.Screen name="Saida" component={SaidaProduto} options={aba("Saída", "tray-arrow-up")} />
    </Tabs.Navigator>
  );
}
