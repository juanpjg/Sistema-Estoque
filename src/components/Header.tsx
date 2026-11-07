import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Text, View } from "react-native";

import { COLORS } from "../constants/colors";
import { styles } from "../styles/cadastroStyles";

interface HeaderProps {
  title?: string;
  subtitle?: string;
  icon?: keyof typeof MaterialCommunityIcons.glyphMap;
}
export default function Header({ title = "Novo Produto", subtitle = "Cadastre um novo item no estoque", icon = "package-variant-closed" }: HeaderProps) {
  return (
    <View style={styles.header}>
      <View style={styles.headerIcon}>
        <MaterialCommunityIcons
          name={icon}
          size={32}
          color={COLORS.primary}
        />
      </View>

      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{title}</Text>

        <Text style={styles.subtitle}>
          {subtitle}
        </Text>
      </View>
    </View>
  );
}