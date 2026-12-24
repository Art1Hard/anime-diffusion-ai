import StyledText from "@/components/ui/StyledText";
import COLORS from "@/constants/colors";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState, type ReactNode } from "react";
import { BackHandler, Pressable, ScrollView, View, useWindowDimensions } from "react-native";
import Animated, { useAnimatedStyle, type SharedValue } from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import styles from "./styles";

interface ViewerOverlayProps {
	progress: SharedValue<number>;
	visible: boolean;
	counter?: string;
	details: ReactNode;
	children: ReactNode;
	onClose: () => void;
}

export const ViewerParameter = ({ label, value }: { label: string; value: string | number }) => (
	<View style={styles.parameter}>
		<StyledText variant="small" style={styles.parameterLabel}>{label}</StyledText>
		<StyledText selectable>{value}</StyledText>
	</View>
);

const ViewerOverlay = ({ progress, visible, counter, details, children, onClose }: ViewerOverlayProps) => {
	const [detailsOpen, setDetailsOpen] = useState(false);
	const { height } = useWindowDimensions();
	const showDetails = visible && detailsOpen;
	const pointerEvents = visible ? "box-none" : "none";
	const topStyle = useAnimatedStyle(() => ({
		opacity: progress.value,
		transform: [{ translateY: (progress.value - 1) * 80 }],
	}));
	const bottomStyle = useAnimatedStyle(() => ({
		opacity: progress.value,
		transform: [{ translateY: (1 - progress.value) * 160 }],
	}));

	useEffect(() => {
		if (!visible) setDetailsOpen(false);
	}, [visible]);

	useEffect(() => {
		if (!showDetails) return;
		const subscription = BackHandler.addEventListener("hardwareBackPress", () => {
			setDetailsOpen(false);
			return true;
		});
		return () => subscription.remove();
	}, [showDetails]);

	return (
		<>
			<Animated.View
				style={[styles.top, topStyle]}
				pointerEvents={pointerEvents}
				accessibilityElementsHidden={!visible}
				importantForAccessibility={visible ? "auto" : "no-hide-descendants"}>
				<SafeAreaView edges={["top", "left", "right"]} style={styles.topBar} pointerEvents="box-none">
					<Pressable style={styles.iconButton} onPress={onClose} accessibilityRole="button" accessibilityLabel="Close viewer">
						<Ionicons name="close" size={22} color={COLORS.textPrimary} />
					</Pressable>
					{counter && <StyledText variant="small" style={styles.counter}>{counter}</StyledText>}
					<Pressable
						style={styles.iconButton}
						onPress={() => setDetailsOpen((open) => !open)}
						accessibilityRole="button"
						accessibilityLabel="Generation details"
						accessibilityState={{ expanded: showDetails }}>
						<Ionicons name="information-circle-outline" size={23} color={showDetails ? COLORS.primary : COLORS.textPrimary} />
					</Pressable>
				</SafeAreaView>
			</Animated.View>

			<Animated.View
				style={[styles.bottom, bottomStyle]}
				pointerEvents={pointerEvents}
				accessibilityElementsHidden={!visible}
				importantForAccessibility={visible ? "auto" : "no-hide-descendants"}>
				{showDetails && (
					<View style={styles.sheet}>
						<View style={styles.sheetHeader}>
							<StyledText variant="subtitle" accessibilityRole="header">Generation details</StyledText>
							<Pressable style={styles.iconButton} onPress={() => setDetailsOpen(false)} accessibilityRole="button" accessibilityLabel="Close details">
								<Ionicons name="close" size={20} color={COLORS.textPrimary} />
							</Pressable>
						</View>
						<ScrollView style={{ maxHeight: height * 0.4 }} contentContainerStyle={styles.details}>
							{details}
						</ScrollView>
					</View>
				)}
				<SafeAreaView edges={["bottom", "left", "right"]} style={showDetails ? styles.sheetActions : undefined} pointerEvents="box-none">
					{children}
				</SafeAreaView>
			</Animated.View>
		</>
	);
};

export default ViewerOverlay;
