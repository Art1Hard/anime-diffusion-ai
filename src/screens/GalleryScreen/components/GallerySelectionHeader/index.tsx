import { Pressable, View } from "react-native";
import styles from "./styles";
import StyledText from "@/components/ui/StyledText";
import GalleryDeleteModal from "@/components/GalleryDeleteModal";
import { Ionicons } from "@expo/vector-icons";
import COLORS from "@/constants/colors";
import { useSectionHeader } from "@/screens/GalleryScreen/hooks";
import GallerySaveResultModal from "../GallerySaveResultModal";

const GallerySelectionHeader = () => {
	const {
		saving,
		saveResult,
		closeSaveResult,
		enabledSelectionMode,
		selectedImageIds,
		handleCancel,
		handleSave,
		imageIdsToDelete,
		openDeleteModal,
		closeDeleteModal,
		handleDelete,
	} = useSectionHeader();

	if (saveResult) {
		return <GallerySaveResultModal result={saveResult} onClose={closeSaveResult} />;
	}

	if (!enabledSelectionMode) return null;

	return (
		<View style={styles.actionBar}>
			<Pressable onPress={handleCancel}>
				<StyledText style={styles.actionText}>Cancel</StyledText>
			</Pressable>
			<StyledText style={styles.counter}>
				{selectedImageIds.size} selected
			</StyledText>
			<View style={{ flexDirection: "row", gap: 20 }}>
				<Pressable onPress={handleSave} disabled={saving}>
					<Ionicons
						name="download-outline"
						size={22}
						color={COLORS.textPrimary}
					/>
				</Pressable>
				<Pressable
					onPress={openDeleteModal}
					disabled={saving}
					accessibilityRole="button"
					accessibilityLabel="Delete selected images">
					<Ionicons name="trash-outline" size={22} color="red" />
				</Pressable>
			</View>
			{imageIdsToDelete && (
				<GalleryDeleteModal
					count={imageIdsToDelete.size}
					onCancel={closeDeleteModal}
					onDelete={handleDelete}
				/>
			)}
		</View>
	);
};

export default GallerySelectionHeader;
