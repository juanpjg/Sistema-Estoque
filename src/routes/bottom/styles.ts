import { StyleSheet, type ViewStyle } from "react-native";
import { COLORS } from "../../global/colors";

export const styles = StyleSheet.create({
  tabBar: {
    borderTopColor: COLORS.divider,
    backgroundColor: COLORS.white,
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: "600",
  },
});

export function alturaBarra(insetInferior: number): ViewStyle {
  return { height: 62 + insetInferior };
}
