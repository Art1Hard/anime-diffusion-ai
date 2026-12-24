import COLORS from "@/constants/colors";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, Switch, Text, View, ViewProps } from "react-native";
import styles from "./styles";

interface ToggleCardProps extends ViewProps {
	title: string;
	desc: string;
	switchValue: boolean;
	switchOnValueChange: (value: boolean) => void;
}

const ToggleCard = ({
	title,
	desc,
	switchValue,
	switchOnValueChange,
	children,
	style,
	...props
}: ToggleCardProps) => {
	const [expanded, setExpanded] = useState(false);

	return (
		<View style={[styles.toggleCard, style]} {...props}>
			<View style={styles.toggleRow}>
				<View style={styles.toggleInfo}>
					<Text style={styles.toggleLabel}>{title}</Text>
					<Text style={styles.toggleDesc}>{desc}</Text>
				</View>
				<Switch
					accessibilityLabel={title}
					value={switchValue}
					onValueChange={switchOnValueChange}
					trackColor={{ false: COLORS.border, true: COLORS.primary }}
					thumbColor={COLORS.textPrimary}
				/>
				{children != null && (
					<Pressable
						style={styles.expandButton}
						accessibilityRole="button"
						accessibilityLabel={`${title} settings`}
						accessibilityState={{ expanded }}
						onPress={() => setExpanded((open) => !open)}>
						<Ionicons name={expanded ? "chevron-up" : "chevron-down"} size={19} color={COLORS.primary} />
					</Pressable>
				)}
			</View>
			{expanded && children}
		</View>
	);
};

export default ToggleCard;
