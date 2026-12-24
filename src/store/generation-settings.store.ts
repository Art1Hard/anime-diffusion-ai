import { MODEL_DEFAULT_PRESETS } from "@/constants/model-presets";
import type { AdvancedSettingsDraft, AdvancedSettingsGroup } from "@/constants/advanced-generation";
import { Rating } from "@/utils/rating";
import { create } from "zustand";

type GenerationSettingsStore = {
	prompt: string;
	setPrompt: (v: string) => void;

	negativePrompt: string;
	setNegativePrompt: (v: string) => void;

	selectedModelPath: string;
	setSelectedModelPath: (v: string) => void;

	isDetailedFace: boolean;
	toggleDetailedFace: () => void;

	isHires: boolean;
	toggleHires: () => void;
	advancedSettings: Record<string, Partial<Record<AdvancedSettingsGroup, AdvancedSettingsDraft>>>;
	setAdvancedSettings: (modelPath: string, group: AdvancedSettingsGroup, draft: AdvancedSettingsDraft) => void;

	rating: Rating;
	setRating: (v: Rating) => void;

	seed: number;
	setSeed: (v: number) => void;

	orientation: "portrait" | "landscape" | "square";
	setOrientation: (o: "portrait" | "landscape" | "square") => void;
};

export const useGenerationSettingsStore = create<GenerationSettingsStore>(
	(set, get) => ({
		prompt: "",
		negativePrompt: "",
		selectedModelPath: MODEL_DEFAULT_PRESETS[0].path,
		isDetailedFace: false,
		isHires: false,
		advancedSettings: {},

		rating: "explicit",

		seed: -1,

		orientation: "portrait",

		setPrompt: (prompt) => set({ prompt }),
		setNegativePrompt: (negativePrompt) => set({ negativePrompt }),
		setSelectedModelPath: (selectedModelPath) => set({ selectedModelPath }),
		toggleDetailedFace: () => {
			const { isDetailedFace } = get();
			set({ isDetailedFace: !isDetailedFace });
		},
		toggleHires: () => {
			const { isHires } = get();
			set({ isHires: !isHires });
		},
		setAdvancedSettings: (modelPath, group, draft) =>
			set((state) => ({
				advancedSettings: {
					...state.advancedSettings,
					[modelPath]: { ...state.advancedSettings[modelPath], [group]: draft },
				},
			})),
		setRating: (rating) => set({ rating }),
		setSeed: (seed) => set({ seed }),
		setOrientation: (o) => set({ orientation: o }),
	}),
);
