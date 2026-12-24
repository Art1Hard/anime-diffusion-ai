import { Text, TouchableOpacity, View } from "react-native";
import SettingSection from "../ui/SettingSection";
import StyledTextInput from "@/components/ui/StyledTextInput";

import { Ionicons } from "@expo/vector-icons";
import styles from "./styles";
import COLORS from "@/constants/colors";
import { useGenerationSettingsStore, useGenerationStore } from "@/store";
import StyledButton from "@/components/ui/StyledButton";
import { MODEL_DEFAULT_PRESETS } from "@/constants/model-presets";
import { getAdetailerDefaults } from "@/constants/adetailer.config";
import { getHiresDefaults } from "@/constants/advanced-generation";
import AdvancedFeatureCard from "./AdvancedFeatureCard";

const AdvancedSection = () => {
	const seed = useGenerationSettingsStore((gs) => gs.seed);
	const setSeed = useGenerationSettingsStore((gs) => gs.setSeed);

	const imageInfo = useGenerationStore((s) => s.lastImageInfo);

	const isDetailedFace = useGenerationSettingsStore((gs) => gs.isDetailedFace);
	const toggleDetailedFace = useGenerationSettingsStore(
		(gs) => gs.toggleDetailedFace,
	);

	const isHires = useGenerationSettingsStore((gs) => gs.isHires);
	const toggleHires = useGenerationSettingsStore((gs) => gs.toggleHires);
	const selectedModelPath = useGenerationSettingsStore((gs) => gs.selectedModelPath);
	const model = MODEL_DEFAULT_PRESETS.find((preset) => preset.path === selectedModelPath)
		?? MODEL_DEFAULT_PRESETS[0];

	return (
		<SettingSection iconName="options-outline" title="Advanced">
			<View style={styles.paramCard}>
				<View style={styles.paramHeader}>
					<Text style={styles.paramLabel}>Seed</Text>
					<StyledButton
						variant="mutedRounded"
						icon={{
							name: seed > 0 ? "lock-closed-outline" : "lock-open-outline",
							size: 18,
						}}
						style={styles.fixedSeedBtn}
						onPress={() => {
							const targetSeed = imageInfo?.seed;

							if (!targetSeed) return;

							setSeed(targetSeed);
						}}
					/>
				</View>

				<View>
					<StyledTextInput
						style={styles.input}
						value={seed === -1 ? "" : seed.toString()}
						onChangeText={(value) =>
							setSeed(value === "" ? -1 : parseInt(value) || -1)
						}
						placeholder="-1 (random)"
						keyboardType="numeric"
					/>
					{seed > 0 && (
						<TouchableOpacity
							style={styles.resetBtn}
							onPress={() => setSeed(-1)}>
							<Ionicons
								name="close-circle-outline"
								size={18}
								color={COLORS.textMuted}
							/>
						</TouchableOpacity>
					)}
				</View>
				<Text style={styles.paramHint}>
					Пустое поле = случайное значение. Фиксированный seed = один и тот же
					результат если другие настройки не менялись.
				</Text>
			</View>

			<View style={styles.cardContainer}>
				<AdvancedFeatureCard
					group="adetailer"
					modelPath={model.path}
					title="ADetailer"
					description="Refine detected faces"
					enabled={isDetailedFace}
					onToggle={toggleDetailedFace}
					defaults={getAdetailerDefaults(model)}
				/>

				<AdvancedFeatureCard
					group="hires"
					modelPath={model.path}
					title="Hires fix"
					description="Upscale with a second pass"
					enabled={isHires}
					onToggle={toggleHires}
					defaults={getHiresDefaults(model.params)}
				/>
			</View>
		</SettingSection>
	);
};

export default AdvancedSection;
