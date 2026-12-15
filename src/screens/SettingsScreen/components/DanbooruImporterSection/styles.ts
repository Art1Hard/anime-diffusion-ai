import COLORS from "@/constants/colors";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
	root: {
		borderRadius: 12,
		padding: 15,
		backgroundColor: COLORS.surface,
		gap: 15,
	},
	header: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		marginTop: 8,
	},
	errorInput: {
		borderColor: COLORS.errorOpacity,
	},
	errorMassage: {
		marginTop: -10,
		color: COLORS.error,
		opacity: 0.8,
	},
	subtitle: {
		fontSize: 14,
	},
	count: {
		color: "#FF963D",
		fontSize: 11,
		fontWeight: "700",
	},
	tagsInput: {
		flex: 1,
		minHeight: 180,
		color: "#E5E5E7",
		padding: 13,
		fontSize: 13,
		lineHeight: 21,
	},
});

export default styles;
