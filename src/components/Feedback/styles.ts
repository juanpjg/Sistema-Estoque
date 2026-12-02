import { StyleSheet } from "react-native";
import { COLORS } from "../../global/colors";

export const styles = StyleSheet.create({
  base: {
    marginTop: 16,
    padding: 14,
    borderRadius: 12,
    fontSize: 14,
    lineHeight: 21,
  },
  sucesso: {
    color: COLORS.primaryDark,
    backgroundColor: COLORS.primaryLight,
  },
  erro: {
    color: COLORS.error,
    backgroundColor: COLORS.errorSurface,
  },
});
