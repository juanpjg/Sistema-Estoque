import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Text, TextInput, View, type TextInputProps } from "react-native";

import { COLORS } from "../../global/colors";
import { styles } from "./styles";

interface InputFieldProps extends Omit<TextInputProps, "style"> {
  label: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
}

export default function InputField({ label, icon, ...inputProps }: InputFieldProps) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.control}>
        <MaterialCommunityIcons aria-hidden name={icon} size={22} color={COLORS.primary} />
        <TextInput
          {...inputProps}
          accessibilityLabel={label}
          placeholderTextColor={COLORS.placeholder}
          style={styles.input}
        />
      </View>
    </View>
  );
}
