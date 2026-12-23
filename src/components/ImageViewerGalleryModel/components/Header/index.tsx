import COLORS from "@/constants/colors";
import type { IImageItem } from "@/types/model-presets";
import { ScrollView, Text, ViewProps } from "react-native";
import Animated, {
	SharedValue,
	useAnimatedStyle,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import styles from "./styles";
import StyledText from "@/components/ui/StyledText";

interface HeaderProps extends ViewProps {
	progress: SharedValue<number>;
	image: IImageItem;
}

const Header = ({
	progress,
	image,
	style,
	...props
}: HeaderProps) => {
	const headerStyle = useAnimatedStyle(() => ({
		opacity: progress.value,
		transform: [{ translateY: (1 - progress.value) * -80 }],
	}));
	const fields = [
		{ label: "Prompt", value: image.prompt?.trim() || "Not set" },
		{ label: "Negative prompt", value: image.negativePrompt?.trim() || "Not set" },
		{ label: "Seed", value: image.seed ?? "Not set" },
	];

	return (
		<Animated.View style={[styles.root, headerStyle, style]} {...props}>
			<SafeAreaView edges={["top"]} style={styles.container}>
				<ScrollView nestedScrollEnabled contentContainerStyle={styles.scroll}>
					<StyledText variant="subtitle" style={{ marginBottom: 10 }}>
						Generation parameters
					</StyledText>
					{fields.map(({ label, value }) => (
						<StyledText variant="micro" key={label} style={{ marginBottom: 5 }}>
							<Text style={{ color: COLORS.primary, fontWeight: "700" }}>
								{label}:{" "}
							</Text>
							{value}
						</StyledText>
					))}
				</ScrollView>
			</SafeAreaView>
		</Animated.View>
	);
};

export default Header;
