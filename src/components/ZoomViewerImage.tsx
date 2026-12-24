import { Image } from "expo-image";
import { useState } from "react";
import { useWindowDimensions } from "react-native";
import { fitContainer } from "react-native-zoom-toolkit";

interface ZoomViewerImageProps {
	uri: string;
	allowDownscaling?: boolean;
}

const ZoomViewerImage = ({ uri, allowDownscaling = true }: ZoomViewerImageProps) => {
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
			allowDownscaling={allowDownscaling}
			onLoad={({ source }) => {
				if (source.width > 0 && source.height > 0) {
					setAspectRatio(source.width / source.height);
				}
			}}
		/>
	);
};

export default ZoomViewerImage;
