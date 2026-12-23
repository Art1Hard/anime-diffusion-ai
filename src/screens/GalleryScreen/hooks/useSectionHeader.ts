import { useGalleryStore } from "@/store";
import type { BatchSaveResult } from "@/store/gallery.store";
import { useCallback, useEffect, useState } from "react";
import { BackHandler } from "react-native";

const useSectionHeader = () => {
	const [saving, setSaving] = useState(false);
	const [saveResult, setSaveResult] = useState<BatchSaveResult>();
	const selectedImageIds = useGalleryStore((s) => s.selectedImageIds);
	const enabledSelectionMode = useGalleryStore((s) => s.enabledSelectionMode);

	const removeImages = useGalleryStore((s) => s.removeImages);
	const saveImages = useGalleryStore((s) => s.saveImages);

	const disableSelectionMode = useGalleryStore((s) => s.disableSelectionMode);

	const handleDelete = useCallback(() => {
		removeImages(selectedImageIds);
		disableSelectionMode();
	}, [selectedImageIds, removeImages, disableSelectionMode]);

	const handleSave = useCallback(async () => {
		if (saving) return;
		setSaving(true);
		disableSelectionMode();
		try {
			setSaveResult(await saveImages(selectedImageIds));
		} finally {
			setSaving(false);
		}
	}, [selectedImageIds, saveImages, disableSelectionMode, saving]);

	const closeSaveResult = () => setSaveResult(undefined);

	const handleCancel = useCallback(
		() => disableSelectionMode(),
		[disableSelectionMode],
	);

	// ─── Перехват Android кнопки "Назад" ───
	useEffect(() => {
		if (!enabledSelectionMode) return;

		const backHandler = BackHandler.addEventListener(
			"hardwareBackPress",
			() => {
				disableSelectionMode();
				return true; // перехватили — не уходим назад
			},
		);

		return () => backHandler.remove();
	}, [enabledSelectionMode, disableSelectionMode]);

	return {
		saving,
		saveResult,
		closeSaveResult,
		enabledSelectionMode,
		selectedImageIds,
		handleCancel,
		handleSave,
		handleDelete,
	};
};

export default useSectionHeader;
