import { fetchUpscalers } from "@/api/upscalers";
import StyledButton from "@/components/ui/StyledButton";
import StyledText from "@/components/ui/StyledText";
import COLORS from "@/constants/colors";
import { Picker } from "@react-native-picker/picker";
import { useEffect, useState } from "react";
import { View } from "react-native";
import styles from "./styles";

interface UpscalerPickerProps {
	value: string;
	preset: string;
	onChange: (value: string) => void;
}

const UpscalerPicker = ({ value, preset, onChange }: UpscalerPickerProps) => {
	const [names, setNames] = useState<string[]>([]);
	const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");
	const [attempt, setAttempt] = useState(0);

	useEffect(() => {
		const controller = new AbortController();
		setStatus("loading");
		fetchUpscalers(controller.signal)
			.then((items) => {
				if (controller.signal.aborted) return;
				setNames(items);
				setStatus("ready");
			})
			.catch(() => {
				if (!controller.signal.aborted) setStatus("failed");
			});
		return () => controller.abort();
	}, [attempt]);

	return (
		<>
			<View style={styles.featurePicker}>
				<Picker
					selectedValue={value}
					onValueChange={onChange}
					accessibilityLabel="Hires fix upscaler"
					dropdownIconColor={COLORS.primary}
					mode="dropdown">
					<Picker.Item label={`Use preset (${preset})`} value="" color={COLORS.textPrimary} style={styles.featurePickerItem} />
					{value !== "" && !names.includes(value) && (
						<Picker.Item label={value} value={value} color={COLORS.textPrimary} style={styles.featurePickerItem} />
					)}
					{names.map((name) => (
						<Picker.Item key={name} label={name} value={name} color={COLORS.textPrimary} style={styles.featurePickerItem} />
					))}
				</Picker>
			</View>
			{status === "loading" && <StyledText variant="micro">Loading upscalers from Forge…</StyledText>}
			{(status === "failed" || (status === "ready" && names.length === 0)) && (
				<>
					<StyledText variant="micro" style={styles.featureHint}>
						{status === "failed" ? "Could not load upscalers from Forge." : "Forge returned no upscalers."}
					</StyledText>
					<StyledButton title="Retry" variant="muted" onPress={() => setAttempt((previous) => previous + 1)} />
				</>
			)}
		</>
	);
};

export default UpscalerPicker;
