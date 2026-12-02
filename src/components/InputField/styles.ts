import { StyleSheet } from "react-native";
import { COLORS } from "../../global/colors";

export const styles = StyleSheet.create({
  field: {
    marginBottom: 20,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    color: COLORS.primaryDark,
    marginBottom: 8,
  },
  control: {
    minHeight: 56,
    borderWidth: 1,
    borderColor: COLORS.divider,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 15,
  },
  input: {
    flex: 1,
    minWidth: 0,
    minHeight: 54,
    fontSize: 16,
    color: COLORS.text,
    paddingVertical: 10,
  },
});
