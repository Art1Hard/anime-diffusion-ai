import StyledButton from "@/components/ui/StyledButton";
import COLORS from "@/constants/colors";
import { useGenerationStore } from "@/store";
import type { ITxt2ImgPayload } from "@/types/model-presets";
import { saveImageToGallery } from "@/utils/image-process";
import { useRouter } from "expo-router";
import { View } from "react-native";
import { SystemBars } from "react-native-edge-to-edge";
import styles from "./styles";

const Footer = ({ lastImageParams }: { lastImageParams: ITxt2ImgPayload | null }) => {
	const router = useRouter();
	const image = useGenerationStore((gs) => gs.image);
	const generate = useGenerationStore((gs) => gs.generate);

	return (
		<View style={styles.container} pointerEvents="box-none">
			{!lastImageParams?.enableHr && (
				<StyledButton
					title="Hires fix"
					icon={{ name: "trending-up-outline", size: 20 }}
					variant="muted"
					accessibilityRole="button"
					onPress={() => {
						SystemBars.setHidden(false);
						generate(true);
						router.back();
					}}
					style={styles.hiresBtn}
				/>
			)}
			<StyledButton
				title="Save image"
				textColor={COLORS.background}
				icon={{ name: "download-outline", size: 20, color: COLORS.background }}
				accessibilityRole="button"
				onPress={() => saveImageToGallery(image)}
				style={styles.saveBtn}
			/>
		</View>
	);
};

export default Footer;
