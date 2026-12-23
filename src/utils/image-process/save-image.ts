import { Alert, Platform, ToastAndroid } from "react-native";
import * as MediaLibrary from "expo-media-library";
import requestLibraryPermissionAsync from "@/utils/request-library-permission";

const saveImage = async (fileUri: string | null, showSuccessToast = true) => {
	if (!fileUri) {
		ToastAndroid.show("Not found image for save", ToastAndroid.SHORT);
		return false;
	}

	try {
		const canSaveWithoutPermission =
			Platform.OS === "android" && Platform.Version >= 33;
		if (!canSaveWithoutPermission) {
			const hasPermission = await requestLibraryPermissionAsync();
			if (!hasPermission) {
				Alert.alert(
					"Нужно разрешение",
					"Разрешите доступ к медиатеке для сохранения",
				);
				return false;
			}
		}

		await MediaLibrary.createAssetAsync(fileUri);

		if (showSuccessToast && Platform.OS === "android") {
			ToastAndroid.show("Image saved to gallery", ToastAndroid.SHORT);
		}
		return true;
	} catch (error) {
		console.error("Save error:", error);
		// ToastAndroid.show("Failed to save ❌", ToastAndroid.SHORT);
		return false;
	}
};

export default saveImage;
