import { StyleSheet } from "react-native";
import { COLORS as C } from "../constants/colors";
export const styles = StyleSheet.create({
 screen: { flex: 1, backgroundColor: C.background }, grow: { flex: 1 },
 content: { padding: 24, paddingBottom: 32, width: "100%", maxWidth: 640, alignSelf: "center" },
 notice: { color: C.primaryDark, fontSize: 10, fontWeight: "700", letterSpacing: 1, marginBottom: 24 },
 label: { color: C.primaryDark, fontSize: 16, fontWeight: "600", marginBottom: 10 },
 selectGroup: { marginBottom: 24 }, select: { flexDirection: "row", alignItems: "center", borderWidth: 2, borderColor: C.border, borderRadius: 14, backgroundColor: C.white, padding: 16, minHeight: 62, gap: 12 },
 selectText: { flex: 1, fontSize: 17, color: C.text }, options: { backgroundColor: C.white, borderColor: C.border, borderWidth: 1, borderRadius: 12, marginTop: 6, overflow: "hidden" }, option: { padding: 16, flexDirection: "row", borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: "#DBE8DF" },
 help: { fontSize: 12, lineHeight: 19, color: C.textSecondary, marginTop: 18 },
 summary: { flexDirection: "row", backgroundColor: C.primaryLight, borderRadius: 16, padding: 18, gap: 12 }, summaryValue: { color: C.primaryDark, fontSize: 30, fontWeight: "700", marginBottom: 4 },
 muted: { fontSize: 12, color: C.textSecondary, lineHeight: 18 }, row: { flexDirection: "row", alignItems: "center", gap: 12 }, section: { justifyContent: "space-between", marginVertical: 20 }, sectionTitle: { fontSize: 18, fontWeight: "700", color: C.primaryDark },
 card: { borderWidth: 1, borderColor: "#DBE8DF", borderRadius: 16, backgroundColor: C.white, padding: 16, marginBottom: 12 }, itemIcon: { backgroundColor: C.primaryLight, borderRadius: 12, padding: 10 }, itemTitle: { fontSize: 16, fontWeight: "600", color: C.primaryDark, marginBottom: 2 }, cardBottom: { justifyContent: "space-between", marginTop: 14, flexWrap: "wrap" }, quantity: { fontSize: 23, fontWeight: "700", color: C.primaryDark }, unit: { fontSize: 12, fontWeight: "400", color: C.textSecondary }, badge: { borderRadius: 20, paddingVertical: 6, paddingHorizontal: 10, backgroundColor: C.primaryLight }, badgeText: { color: C.primaryDark, fontSize: 11, fontWeight: "700" }, badgeLow: { backgroundColor: "#FFF0D6" }, lowText: { color: "#8A5100" },
});
