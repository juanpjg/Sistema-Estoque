import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Text, TouchableOpacity } from "react-native";

import { COLORS } from "../constants/colors";
import { styles } from "../styles/cadastroStyles";

interface PrimaryButtonProps {
  title: string;
  onPress: () => void;
}

export default function PrimaryButton({
  title,
  onPress,
}: PrimaryButtonProps) {
  return (
    <TouchableOpacity
      style={styles.button}
      activeOpacity={0.8}
      onPress={onPress}
    >
      <MaterialCommunityIcons
        name="content-save-outline"
        size={28}
        color={COLORS.white}
      />

      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
}