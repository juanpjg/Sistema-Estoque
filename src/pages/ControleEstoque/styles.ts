import { StyleSheet } from "react-native";
import { COLORS } from "../../global/colors";

export const styles = StyleSheet.create({
  summary: {
    flexDirection: "row",
    backgroundColor: COLORS.primaryLight,
    borderRadius: 15,
    padding: 16,
    gap: 14,
  },
  metric: {
    flex: 1,
  },
  value: {
    color: COLORS.primaryDark,
    fontSize: 29,
    fontWeight: "700",
    marginBottom: 2,
  },
  warning: {
    color: COLORS.warning,
  },
  muted: {
    color: COLORS.textSecondary,
    fontSize: 13,
    lineHeight: 19,
  },
  section: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 18,
  },
  sectionTitle: {
    color: COLORS.primaryDark,
    fontSize: 18,
    fontWeight: "700",
  },
  empty: {
    color: COLORS.textSecondary,
    fontSize: 14,
    lineHeight: 22,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.divider,
    padding: 16,
  },
});
