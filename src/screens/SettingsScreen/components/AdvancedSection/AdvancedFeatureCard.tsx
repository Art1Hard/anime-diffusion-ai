import StyledButton from "@/components/ui/StyledButton";
import StyledText from "@/components/ui/StyledText";
import StyledTextInput from "@/components/ui/StyledTextInput";
import {
	ADVANCED_FIELDS,
	parseAdvancedSetting,
	type AdvancedSettingsGroup,
} from "@/constants/advanced-generation";
import { useGenerationSettingsStore } from "@/store";
import { View } from "react-native";
import ToggleCard from "../ui/ToggleCard";
import styles from "./styles";
import UpscalerPicker from "./UpscalerPicker";

interface AdvancedFeatureCardProps {
	group: AdvancedSettingsGroup;
	modelPath: string;
	title: string;
	description: string;
	enabled: boolean;
	onToggle: () => void;
	defaults: Record<string, string | number | boolean | null | undefined>;
}

const AdvancedFeatureCard = ({
	group, modelPath, title, description, enabled, onToggle, defaults,
}: AdvancedFeatureCardProps) => {
	const draft = useGenerationSettingsStore((state) => state.advancedSettings[modelPath]?.[group]);
	const setAdvancedSettings = useGenerationSettingsStore((state) => state.setAdvancedSettings);

	return (
		<ToggleCard title={title} desc={description} switchValue={enabled} switchOnValueChange={onToggle}>
			<View style={styles.featureOptions}>
				<StyledText variant="small" style={styles.featureHint}>
					{group === "hires"
						? "Leave a field empty or choose Use preset to use the model preset."
						: "Leave a field empty to use the preset."}
				</StyledText>
				{ADVANCED_FIELDS[group].map((field) => {
					const value = draft?.[field.key] ?? "";
					if (field.key === "hrUpscaler") {
						return (
							<View key={field.key} style={styles.featureField}>
								<StyledText variant="small">{field.label}</StyledText>
								<UpscalerPicker
									value={value}
									preset={String(defaults.hrUpscaler ?? "Not set")}
									onChange={(name) => setAdvancedSettings(modelPath, group, { ...draft, hrUpscaler: name })}
								/>
							</View>
						);
					}
					const range = "range" in field ? field.range : undefined;
					const invalid = value.trim() !== "" && parseAdvancedSetting(field, value) === undefined;
					return (
						<View key={field.key} style={styles.featureField}>
							<StyledText variant="small">{field.label}</StyledText>
							<StyledTextInput
								accessibilityLabel={`${title} ${field.label}`}
								autoCapitalize="none"
								autoCorrect={false}
								keyboardType={range ? ("integer" in range ? "number-pad" : "decimal-pad") : "default"}
								placeholder={`Preset: ${defaults[field.key] ?? "Not set"}`}
								value={value}
								onChangeText={(text) => setAdvancedSettings(modelPath, group, { ...draft, [field.key]: text })}
							/>
							{invalid && range && (
								<StyledText variant="micro" style={styles.featureError}>
									{"integer" in range ? "Whole number" : "Number"} from {range.min} to {range.max}. Using preset for now.
								</StyledText>
							)}
						</View>
					);
				})}
				<StyledButton
					title="Reset to preset"
					variant="muted"
					accessibilityRole="button"
					disabled={!Object.values(draft ?? {}).some((value) => value?.trim())}
					onPress={() => setAdvancedSettings(modelPath, group, {})}
				/>
			</View>
		</ToggleCard>
	);
};

export default AdvancedFeatureCard;
