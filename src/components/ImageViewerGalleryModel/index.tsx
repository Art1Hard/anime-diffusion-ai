import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { View } from "react-native";
import ImageViewer from "react-native-image-zoom-viewer";
import styles from "./styles";
import { Footer, Header } from "./components";
import useImageViewerModel from "./hooks/useImageViewerModel";
import { useGalleryStore } from "@/store";
import { useLocalSearchParams } from "expo-router";
import { useState } from "react";

const ImageViewerModel = () => {
	const { imageId, index } = useLocalSearchParams<{ imageId?: string; index?: string }>();
	const router = useRouter();
	const [swipedIndex, setSwipedIndex] = useState<number>();

	const { progress, hideDetails, toggleDetails } = useImageViewerModel();

	const images = useGalleryStore((s) => s.images);
	const initialIndex = imageId === undefined
		? Number(index ?? 0)
		: images.findIndex((image) => image.id === Number(imageId));
	const currentIndex = swipedIndex ?? initialIndex;

	const imageUrls = images.map(({ uri }) => ({
		url: uri,
	}));

	const currentImage = images[currentIndex];
	if (!currentImage) {
		return null;
	}

	return (
		<View style={styles.root}>
			<ImageViewer
				minScale={0.7}
				maxScale={5}
				imageUrls={imageUrls}
				index={initialIndex}
				enableSwipeDown
				swipeDownThreshold={120}
				onCancel={() => router.back()}
				onSwipeDown={hideDetails}
				onChange={(index) => {
					if (index != null) {
						setSwipedIndex(index);
					}
				}}
				renderHeader={() => <Header progress={progress} image={currentImage} />}
				renderFooter={() => <Footer progress={progress} image={currentImage} />}
				renderImage={(props) => (
					<Image
						{...props}
						cachePolicy="disk"
						allowDownscaling={props.source?.uri !== currentImage.uri}
					/>
				)}
				maxOverflow={200}
				renderIndicator={() => <></>}
				saveToLocalByLongPress={false}
				doubleClickInterval={200}
				onClick={toggleDetails}
			/>
		</View>
	);
};

export default ImageViewerModel;
