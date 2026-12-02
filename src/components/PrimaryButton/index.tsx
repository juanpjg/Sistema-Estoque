import { MaterialCommunityIcons } from "@expo/vector-icons";
import { ActivityIndicator, Pressable, Text } from "react-native";

import { COLORS } from "../../global/colors";
import { styles } from "./styles";

interface PrimaryButtonProps {
  title: string;
  onPress: () => void;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  loading?: boolean;
  disabled?: boolean;
}

export default function PrimaryButton({ title, onPress, icon, loading = false, disabled = false }: PrimaryButtonProps) {
  const bloqueado = disabled || loading;

  return (
    <Pressable
      accessibilityLabel={title}
      accessibilityRole="button"
      accessibilityState={{ busy: loading, disabled: bloqueado }}
      disabled={bloqueado}
      style={({ pressed }) => [styles.button, (pressed || bloqueado) && styles.faded]}
      onPress={onPress}
    >
      {loading ? <ActivityIndicator color={COLORS.white} /> : (
        <MaterialCommunityIcons aria-hidden name={icon} size={22} color={COLORS.white} />
      )}
      <Text style={styles.label}>{title}</Text>
    </Pressable>
  );
}
