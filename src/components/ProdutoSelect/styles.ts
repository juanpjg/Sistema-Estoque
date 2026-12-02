import { StyleSheet } from "react-native";
import { COLORS } from "../../global/colors";

export const styles = StyleSheet.create({
  group: {
    marginBottom: 18,
  },
  label: {
    marginBottom: 8,
    fontSize: 15,
    fontWeight: "600",
    color: COLORS.primaryDark,
  },
  select: {
    minHeight: 56,
    borderWidth: 1,
    borderColor: COLORS.divider,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: 10,
    gap: 12,
  },
  title: {
    flex: 1,
    fontSize: 16,
    color: COLORS.text,
  },
  options: {
    maxHeight: 185,
    marginTop: 6,
    borderWidth: 1,
    borderColor: COLORS.divider,
    borderRadius: 12,
    backgroundColor: COLORS.white,
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    padding: 13,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.divider,
  },
  name: {
    fontWeight: "600",
    color: COLORS.primaryDark,
  },
  meta: {
    marginTop: 3,
    color: COLORS.textSecondary,
    fontSize: 13,
  },
  empty: {
    color: COLORS.textSecondary,
    padding: 13,
  },
});
