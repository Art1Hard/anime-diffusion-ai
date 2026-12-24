import COLORS from "@/constants/colors";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
	top: {
		position: "absolute",
		top: 0,
		left: 0,
		right: 0,
		zIndex: 2,
	},
	topBar: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		paddingHorizontal: 14,
		paddingTop: 8,
	},
	iconButton: {
		width: 44,
		height: 44,
		borderRadius: 22,
		borderWidth: 1,
		borderColor: COLORS.border,
		backgroundColor: COLORS.surface,
		alignItems: "center",
		justifyContent: "center",
	},
	counter: {
		paddingHorizontal: 12,
		paddingVertical: 6,
		backgroundColor: COLORS.surface,
		borderRadius: 16,
		fontVariant: ["tabular-nums"],
	},
	bottom: {
		position: "absolute",
		left: 0,
		right: 0,
		bottom: 0,
		zIndex: 1,
	},
	sheet: {
		backgroundColor: COLORS.surface,
		borderTopLeftRadius: 22,
		borderTopRightRadius: 22,
		borderTopWidth: 1,
		borderColor: COLORS.border,
		paddingHorizontal: 16,
		paddingTop: 12,
	},
	sheetHeader: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		gap: 8,
	},
	details: {
		gap: 10,
		paddingTop: 4,
		paddingBottom: 8,
	},
	parameter: {
		gap: 3,
	},
	parameterLabel: {
		color: COLORS.textSecondary,
		fontWeight: "600",
	},
	sheetActions: {
		backgroundColor: COLORS.surface,
	},
});

export default styles;
