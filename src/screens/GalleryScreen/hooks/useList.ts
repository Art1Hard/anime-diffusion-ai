import { ROUTES } from "@/constants/routes";
import { useGalleryStore } from "@/store";
import { IImageItem } from "@/types/model-presets";
import { useRouter } from "expo-router";
import { useCallback, useEffect, useMemo, useRef } from "react";
import { FlatList } from "react-native";

const COLUMN_COUNT = 3;

export type GalleryListRow =
	| { type: "date"; key: string; date: Date }
	| { type: "images"; key: string; images: IImageItem[] };

const groupImagesByDate = (images: IImageItem[]) => {
	const rows: GalleryListRow[] = [];
	let currentDay: number | undefined;
	let currentRow: IImageItem[] = [];

	for (const image of images) {
		const date = new Date(image.createdAt);
		const day = date.setHours(0, 0, 0, 0);
		if (day !== currentDay) {
			currentDay = day;
			currentRow = [];
			rows.push({ type: "date", key: `date-${day}`, date });
		}
		if (currentRow.length === 0 || currentRow.length === COLUMN_COUNT) {
			currentRow = [];
			rows.push({ type: "images", key: `row-${image.id}`, images: currentRow });
		}
		currentRow.push(image);
	}

	return rows;
};

const useList = () => {
	const images = useGalleryStore((s) => s.images);
	const rows = useMemo(() => groupImagesByDate(images), [images]);

	const selectedImageIds = useGalleryStore((s) => s.selectedImageIds);
	const enabledSelectionMode = useGalleryStore((s) => s.enabledSelectionMode);

	const scrollToTopTrigger = useGalleryStore((s) => s.scrollToTopTrigger);
	const listRef = useRef<FlatList<GalleryListRow>>(null);

	const toggleSelectedStateImage = useGalleryStore(
		(s) => s.toggleSelectedStateImage,
	);

	const route = useRouter();

	const handlePress = useCallback(
		(item: IImageItem) => {
			if (enabledSelectionMode) toggleSelectedStateImage(item.id);
			else
				route.push({
					pathname: ROUTES.IMAGE_VIEWER_GALLERY,
					params: { imageId: item.id },
				});
		},
		[enabledSelectionMode, toggleSelectedStateImage, route],
	);

	const handleLongPress = useCallback(
		(item: IImageItem) => {
			toggleSelectedStateImage(item.id);
		},
		[toggleSelectedStateImage],
	);

	useEffect(() => {
		listRef.current?.scrollToOffset({ offset: 0, animated: true });
	}, [scrollToTopTrigger]);

	return {
		rows,
		selectedImageIds,
		enabledSelectionMode,
		listRef,
		handlePress,
		handleLongPress,
	};
};

export default useList;
