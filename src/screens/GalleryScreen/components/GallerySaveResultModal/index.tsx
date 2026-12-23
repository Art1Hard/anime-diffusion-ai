import StyledButton from "@/components/ui/StyledButton";
import StyledText from "@/components/ui/StyledText";
import type { BatchSaveResult } from "@/store/gallery.store";
import { Modal, View } from "react-native";
import styles from "./styles";

interface GallerySaveResultModalProps {
	result: BatchSaveResult;
	onClose: () => void;
}

const GallerySaveResultModal = ({ result, onClose }: GallerySaveResultModalProps) => {
	return (
		<Modal animationType="fade" transparent onRequestClose={onClose}>
			<View style={styles.backdrop}>
				<View style={styles.dialog} accessibilityViewIsModal>
					<StyledText variant="subtitle" accessibilityRole="header" center>
						Save results
					</StyledText>
					<View style={styles.summary}>
						<StyledText center>Saved to gallery: {result.saved}</StyledText>
						{result.failed > 0 && (
							<StyledText center>Failed to save: {result.failed}</StyledText>
						)}
					</View>
					<StyledButton
						title="OK"
						accessibilityRole="button"
						onPress={onClose}
					/>
				</View>
			</View>
		</Modal>
	);
};

export default GallerySaveResultModal;
