import { StyleSheet } from "react-native";
import { COLORS } from "../../global/colors";

export const styles = StyleSheet.create({
  button: {
    minHeight: 54,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 14,
    gap: 9,
  },
  faded: {
    opacity: 0.7,
  },
  label: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: "700",
  },
});
