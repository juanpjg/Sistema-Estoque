import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Text, TextInput, View } from "react-native";

import { COLORS } from "../constants/colors";
import { styles } from "../styles/cadastroStyles";

interface InputFieldProps {
  label: string;
  placeholder: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  value: string;
  onChangeText: (text: string) => void;
  keyboardType?: "default" | "numeric" | "decimal-pad";
}

export default function InputField({
  label,
  placeholder,
  icon,
  value,
  onChangeText,
  keyboardType = "default",
}: InputFieldProps) {
  return (
    <View style={styles.fieldContainer}>
      <Text style={styles.label}>{label}</Text>

      <View style={styles.inputContainer}>
        <MaterialCommunityIcons
          name={icon}
          size={30}
          color={COLORS.primary}
        />

        <TextInput
          style={styles.input}
          accessibilityLabel={label}
          placeholder={placeholder}
          placeholderTextColor={COLORS.placeholder}
          value={value}
          onChangeText={onChangeText}
          keyboardType={keyboardType}
        />
      </View>
    </View>
  );
}