import { useState } from "react";
import { View, Text, TextInput, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useDanbooruServiceStore } from "@/store/danbooru-service.store";
import formatDanbooruTags from "@/utils/danbooru/format-danbooru-tags";
import styles from "./styles";
import SettingSection from "../ui/SettingSection";
import StyledTextInput from "@/components/ui/StyledTextInput";
import StyledButton from "@/components/ui/StyledButton";
import StyledText from "@/components/ui/StyledText";

export default function DanbooruImporterSection() {
	const [url, setUrl] = useState("");

	const fetchPostByUrl = useDanbooruServiceStore((s) => s.fetchPostByUrl);
	const danbooruPost = useDanbooruServiceStore((s) => s.post);
	const errorMassage = useDanbooruServiceStore((s) => s.error);

	return (
		<SettingSection
			title="Danbooru Post Importer"
			iconName="file-tray-full-outline">
			<View style={styles.root}>
				<StyledTextInput
					value={url}
					onChangeText={setUrl}
					placeholder="https://danbooru.domnmai.us..."
					style={errorMassage && styles.errorInput}
				/>

				{errorMassage && (
					<StyledText variant="micro" style={styles.errorMassage}>
						{errorMassage}
					</StyledText>
				)}

				<StyledButton
					title="Extract tags"
					icon={{ name: "download-outline", size: 18 }}
					onPress={() => {
						fetchPostByUrl(url);
					}}
				/>

				<View style={styles.header}>
					<StyledText variant="subtitle" style={styles.subtitle}>
						Extracted tags
					</StyledText>
					<Text style={styles.count}>
						{danbooruPost?.tagStringGeneral.trim().split(/\s+/).length} TAGS
					</Text>
				</View>

				<StyledTextInput
					value={formatDanbooruTags(danbooruPost?.tagStringGeneral ?? "")}
					placeholder="here will be extracted tags..."
					multiline
					textAlignVertical="top"
					style={styles.tagsInput}
				/>
			</View>
		</SettingSection>
	);
}
