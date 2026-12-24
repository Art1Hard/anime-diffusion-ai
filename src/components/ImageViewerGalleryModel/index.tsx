import { Image } from "expo-image";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { View, useWindowDimensions } from "react-native";
import { runOnJS, useSharedValue } from "react-native-reanimated";
import { Gallery, fitContainer, stackTransition } from "react-native-zoom-toolkit";
import styles from "./styles";
import { Footer, Header } from "./components";
import useImageViewerModel from "./hooks/useImageViewerModel";
import { useGalleryStore } from "@/store";
import type { IImageItem } from "@/types/model-presets";

const VERTICAL_SWIPE_THRESHOLD = 120;
const imageKey = (image: IImageItem) => String(image.id);

const GalleryImage = ({ uri, active }: { uri: string; active: boolean }) => {
	const { width, height } = useWindowDimensions();
	const [aspectRatio, setAspectRatio] = useState<number>();
	const viewport = { width, height };
	const size = aspectRatio ? fitContainer(aspectRatio, viewport) : viewport;

	return (
		<Image
			source={{ uri }}
			style={size}
			contentFit="contain"
			cachePolicy="disk"
			allowDownscaling={!active}
			onLoad={({ source }) => {
				if (source.width > 0 && source.height > 0) {
					setAspectRatio(source.width / source.height);
				}
			}}
		/>
	);
};

const ImageViewerModel = () => {
	const { imageId, index } = useLocalSearchParams<{ imageId?: string; index?: string }>();
	const router = useRouter();
	const [swipedIndex, setSwipedIndex] = useState<number>();
	const closing = useSharedValue(false);

	const { progress, hideDetails, toggleDetails } = useImageViewerModel();

	const images = useGalleryStore((s) => s.images);
	const initialIndex = imageId === undefined
		? Number(index ?? 0)
		: images.findIndex((image) => image.id === Number(imageId));
	const currentIndex = swipedIndex ?? initialIndex;

	const renderImage = useCallback(
		(image: IImageItem, index: number) => (
			<GalleryImage uri={image.uri} active={index === currentIndex} />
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
			<Header progress={progress} image={currentImage} />
			<View style={styles.footer} pointerEvents="box-none">
				<Footer progress={progress} image={currentImage} />
			</View>
		</View>
	);
};

export default ImageViewerModel;
