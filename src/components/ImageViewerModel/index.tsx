import ZoomViewerImage from "@/components/ZoomViewerImage";
import { useRouter } from "expo-router";
import { useCallback } from "react";
import { View } from "react-native";
import { runOnJS, useSharedValue } from "react-native-reanimated";
import { Gallery } from "react-native-zoom-toolkit";
import styles from "./styles";
import { Footer, Header } from "./components";
import useImageViewerModel from "./hooks/useImageViewerModel";

const VERTICAL_SWIPE_THRESHOLD = 120;
const renderImage = (uri: string) => <ZoomViewerImage uri={uri} />;

const ImageViewerModel = () => {
	const router = useRouter();
	const closing = useSharedValue(false);

	const { image, lastImageParams, progress, hideDetails, toggleDetails } =
		useImageViewerModel();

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

	if (!image) {
		return null;
	}

	return (
		<View style={styles.root}>
			<Gallery
				data={[image]}
				windowSize={1}
				maxScale={5}
				tapOnEdgeToItem={false}
				onVerticalPull={handleVerticalPull}
				onTap={toggleDetails}
				renderItem={renderImage}
			/>
			<Header progress={progress} lastImageParams={lastImageParams} />
			<View style={styles.footer} pointerEvents="box-none">
				<Footer progress={progress} lastImageParams={lastImageParams} />
			</View>
		</View>
	);
};

export default ImageViewerModel;
