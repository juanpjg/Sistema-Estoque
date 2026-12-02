import { StyleSheet } from "react-native";
import { COLORS } from "../../global/colors";

export const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: COLORS.divider,
    borderRadius: 15,
    backgroundColor: COLORS.white,
    padding: 15,
    marginBottom: 12,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  icon: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: 12,
    padding: 9,
  },
  details: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.primaryDark,
    marginBottom: 3,
  },
  muted: {
    fontSize: 13,
    fontWeight: "400",
    color: COLORS.textSecondary,
  },
  footer: {
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: 13,
  },
  quantity: {
    fontSize: 21,
    fontWeight: "700",
    color: COLORS.primaryDark,
  },
  badge: {
    borderRadius: 20,
    paddingVertical: 5,
    paddingHorizontal: 9,
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.primaryDark,
    backgroundColor: COLORS.primaryLight,
  },
  warning: {
    backgroundColor: COLORS.warningSurface,
    color: COLORS.warning,
  },
});
