import { StyleSheet } from "react-native";
import { COLORS } from "../../global/colors";

export const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    marginBottom: 28,
  },
  icon: {
    width: 54,
    height: 54,
    borderRadius: 17,
    backgroundColor: COLORS.primaryLight,
    justifyContent: "center",
    alignItems: "center",
  },
  copy: {
    flex: 1,
  },
  title: {
    fontSize: 25,
    fontWeight: "700",
    color: COLORS.primaryDark,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
});
