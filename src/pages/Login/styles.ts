import { StyleSheet } from "react-native";
import { COLORS } from "../../global/colors";

export const styles = StyleSheet.create({
  scroll: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  panel: {
    width: "100%",
    maxWidth: 420,
    padding: 22,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.divider,
    backgroundColor: COLORS.white,
  },
});
