import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Text, View } from "react-native";

import { COLORS } from "../../global/colors";
import { styles } from "./styles";

interface HeaderProps {
  title: string;
  subtitle: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
}

export default function Header({ title, subtitle, icon }: HeaderProps) {
  return (
    <View style={styles.header}>
      <View style={styles.icon}>
        <MaterialCommunityIcons aria-hidden name={icon} size={28} color={COLORS.primary} />
      </View>
      <View style={styles.copy}>
        <Text accessibilityRole="header" style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
    </View>
  );
}
