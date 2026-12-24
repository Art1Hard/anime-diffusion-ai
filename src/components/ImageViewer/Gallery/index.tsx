import ZoomViewerImage from "../ZoomViewerImage";
import ViewerOverlay from "../Overlay";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { View } from "react-native";
import { runOnJS, useSharedValue } from "react-native-reanimated";
import { Gallery, stackTransition } from "react-native-zoom-toolkit";
import styles from "./styles";
import { Footer, Header } from "./components";
import useImageViewerModel from "./hooks/useImageViewerModel";
import { useGalleryStore } from "@/store";
import type { IImageItem } from "@/types/model-presets";

const VERTICAL_SWIPE_THRESHOLD = 120;
const imageKey = (image: IImageItem) => String(image.id);

const ImageViewerModel = () => {
	const { imageId, index } = useLocalSearchParams<{ imageId?: string; index?: string }>();
	const router = useRouter();
	const [swipedIndex, setSwipedIndex] = useState<number>();
	const closing = useSharedValue(false);

	const { progress, isDetails, hideDetails, toggleDetails } = useImageViewerModel();

	const images = useGalleryStore((s) => s.images);
	const initialIndex = imageId === undefined
		? Number(index ?? 0)
		: images.findIndex((image) => image.id === Number(imageId));
	const currentIndex = swipedIndex ?? initialIndex;

	const renderImage = useCallback(
		(image: IImageItem, index: number) => (
			<ZoomViewerImage uri={image.uri} allowDownscaling={index !== currentIndex} />
		),
		[currentIndex],
	);

	const close = useCallback(() => {
		hideDetails();
		router.back();
	}, [hideDetails, router]);

	const handleVerticalPull = useCallback((translateY: number, released: boolean) => {
		"worklet";
		if (released && Math.abs(translateY) >= VERTICAL_SWIPE_THRESHOLD && !closing.value) {
			closing.value = true;
			runOnJS(close)();
		}
	}, [close, closing]);

	const currentImage = images[currentIndex];
	if (!currentImage) {
		return null;
	}

	return (
		<View style={styles.root}>
			<Gallery
				data={images}
				keyExtractor={imageKey}
				initialIndex={initialIndex}
				windowSize={5}
				customTransition={stackTransition}
				maxScale={5}
				tapOnEdgeToItem={false}
				onIndexChange={setSwipedIndex}
				onVerticalPull={handleVerticalPull}
				onTap={toggleDetails}
				renderItem={renderImage}
			/>
			<ViewerOverlay
				progress={progress}
				visible={isDetails}
				counter={`${currentIndex + 1} / ${images.length}`}
				details={<Header image={currentImage} />}
				onClose={close}>
				<Footer image={currentImage} />
			</ViewerOverlay>
		</View>
	);
};

export default ImageViewerModel;
