import StyledButton from "@/components/ui/StyledButton";
import StyledText from "@/components/ui/StyledText";
import { useRef, useState } from "react";
import { Modal, View } from "react-native";
import styles from "./styles";

interface GalleryDeleteModalProps {
	count: number;
	onCancel: () => void;
	onDelete: () => Promise<void>;
}

const GalleryDeleteModal = ({ count, onCancel, onDelete }: GalleryDeleteModalProps) => {
	const deletingRef = useRef(false);
	const [deleting, setDeleting] = useState(false);
	const [failed, setFailed] = useState(false);
	const title = count === 1 ? "Delete this image?" : `Delete ${count} images?`;

	const handleCancel = () => {
		if (!deletingRef.current) onCancel();
	};

	const handleDelete = async () => {
		if (deletingRef.current) return;
		deletingRef.current = true;
		setDeleting(true);
		setFailed(false);
		try {
			await onDelete();
		} catch (error) {
			console.error("Gallery delete failed:", error);
			setFailed(true);
		} finally {
			deletingRef.current = false;
			setDeleting(false);
		}
	};

	return (
		<Modal animationType="fade" transparent onRequestClose={handleCancel}>
			<View style={styles.backdrop}>
				<View style={styles.dialog} accessibilityViewIsModal>
					<StyledText variant="subtitle" accessibilityRole="header" center>
						{title}
					</StyledText>
					<StyledText center>This action cannot be undone.</StyledText>
					{failed && (
						<StyledText center accessibilityRole="alert" style={styles.error}>
							Deletion could not be completed. Try again.
						</StyledText>
					)}
					<View style={styles.actions}>
						<StyledButton
							title="Cancel"
							variant="muted"
							accessibilityRole="button"
							disabled={deleting}
							onPress={handleCancel}
							style={styles.button}
						/>
						<StyledButton
							title="Delete"
							variant="error"
							accessibilityRole="button"
							disabled={deleting}
							onPress={handleDelete}
							style={styles.button}
						/>
					</View>
				</View>
			</View>
		</Modal>
	);
};

export default GalleryDeleteModal;
