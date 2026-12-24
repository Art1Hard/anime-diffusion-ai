import GalleryDeleteModal from "@/components/GalleryDeleteModal";
import StyledButton from "@/components/ui/StyledButton";
import COLORS from "@/constants/colors";
import { useGalleryStore } from "@/store";
import type { IImageItem } from "@/types/model-presets";
import { saveImageToGallery } from "@/utils/image-process";
import { useRouter } from "expo-router";
import { useState } from "react";
import { View } from "react-native";
import { SystemBars } from "react-native-edge-to-edge";
import styles from "./styles";

const Footer = ({ image }: { image: IImageItem }) => {
	const router = useRouter();
	const [imageIdToDelete, setImageIdToDelete] = useState<number>();
	const removeImg = useGalleryStore((gs) => gs.removeImage);
	const closeDeleteModal = () => setImageIdToDelete(undefined);

	return (
		<View style={styles.container} pointerEvents="box-none">
			<StyledButton
				title="Delete"
				variant="muted"
				icon={{ name: "trash-outline", size: 20 }}
				accessibilityRole="button"
				accessibilityLabel="Delete image"
				onPress={() => setImageIdToDelete(image.id)}
				style={styles.deleteBtn}
			/>
			<StyledButton
				title="Save image"
				textColor={COLORS.background}
				icon={{ name: "download-outline", size: 20, color: COLORS.background }}
				accessibilityRole="button"
				onPress={() => saveImageToGallery(image.uri)}
				style={styles.saveBtn}
			/>
			{imageIdToDelete !== undefined && (
				<GalleryDeleteModal
					count={1}
					onCancel={closeDeleteModal}
					onDelete={async () => {
						await removeImg(imageIdToDelete);
						closeDeleteModal();
						SystemBars.setHidden(false);
						router.back();
					}}
				/>
			)}
		</View>
	);
};

export default Footer;
