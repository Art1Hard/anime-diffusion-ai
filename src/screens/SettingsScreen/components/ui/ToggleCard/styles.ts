import COLORS from "@/constants/colors";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
	toggleCard: {
		backgroundColor: COLORS.surface,
		borderRadius: 12,
		padding: 16,
	},
	toggleRow: {
		flexDirection: "row",
		alignItems: "center",
	},
	expandButton: {
		minWidth: 44,
		minHeight: 44,
		alignItems: "center",
		justifyContent: "center",
	},
	toggleInfo: {
		flex: 1,
	},
	toggleLabel: {
		fontSize: 15,
		fontWeight: "600",
		color: COLORS.textPrimary,
		marginBottom: 4,
	},
	toggleDesc: {
		fontSize: 13,
		color: COLORS.textSecondary,
	},
});

export default styles;
