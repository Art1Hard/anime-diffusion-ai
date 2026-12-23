import COLORS from "@/constants/colors";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
	backdrop: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
		padding: 24,
		backgroundColor: COLORS.overlayOpacity,
	},
	dialog: {
		width: "100%",
		maxWidth: 360,
		gap: 16,
		padding: 20,
		borderRadius: 16,
		borderWidth: 1,
		borderColor: COLORS.border,
		backgroundColor: COLORS.surface,
	},
	summary: {
		gap: 4,
	},
});

export default styles;
