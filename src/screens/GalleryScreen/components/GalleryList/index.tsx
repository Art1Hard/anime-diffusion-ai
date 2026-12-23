import StyledText from "@/components/ui/StyledText";
import { useCallback } from "react";
import { FlatList, type ListRenderItemInfo, View } from "react-native";
import GalleryItem from "../GalleryItem";
import styles from "./styles";
import { useList } from "@/screens/GalleryScreen/hooks";
import type { GalleryListRow } from "../../hooks/useList";

const dateFormatter = new Intl.DateTimeFormat("en-US", { dateStyle: "long" });
const keyExtractor = (row: GalleryListRow) => row.key;

const GalleryList = () => {
	const {
		selectedImageIds,
		rows,
		enabledSelectionMode,
		listRef,
		handlePress,
		handleLongPress,
	} = useList();
	const today = new Date();
	const todayTime = today.setHours(0, 0, 0, 0);
	const yesterdayTime = today.setDate(today.getDate() - 1);

	const renderItem = useCallback(
		({ item }: ListRenderItemInfo<GalleryListRow>) => {
			if (item.type === "date") {
				const time = item.date.getTime();
				let title = dateFormatter.format(item.date);
				if (time === todayTime) title = "Today";
				if (time === yesterdayTime) title = "Yesterday";
				return (
					<StyledText variant="subtitle" accessibilityRole="header" style={styles.date}>
						{title}
					</StyledText>
				);
			}

			return (
				<View style={styles.row}>
					{item.images.map((image) => (
						<GalleryItem
							key={image.id}
							item={image}
							isSelected={selectedImageIds.has(image.id)}
							selectionMode={enabledSelectionMode}
							onPress={handlePress}
							onLongPress={handleLongPress}
						/>
					))}
				</View>
			);
		},
		[selectedImageIds, enabledSelectionMode, handlePress, handleLongPress, todayTime, yesterdayTime],
	);

	return (
		<FlatList
			ref={listRef}
			data={rows}
			showsVerticalScrollIndicator={false}
			keyExtractor={keyExtractor}
			contentContainerStyle={styles.list}
			renderItem={renderItem}
			extraData={selectedImageIds}
			removeClippedSubviews={true}
			maxToRenderPerBatch={10}
			windowSize={5}
		/>
	);
};

export default GalleryList;
